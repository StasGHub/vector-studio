/* Vector Studio v2 — background worker: all geometry happens here, the page stays responsive. */
importScripts('vendor/pathkit.js', 'vendor/opentype.min.js', 'core.js?v=6a');

let ready = null;
const cache = new Map();   // key -> prepared item
const textures = new Map(); // id -> tile
const srcs = new Map(); // id -> svg text, for re-proportioned copies

function init() {
  if (ready) return ready;
  ready = (async () => {
    const PK = await PathKitInit({ locateFile: f => 'vendor/' + f });
    VS.setPathKit(PK);
    const fonts = [];
    for (const f of ['vendor/fonts/inter-latin-700-normal.woff', 'vendor/fonts/inter-latin-ext-700-normal.woff', 'vendor/fonts/inter-cyrillic-700-normal.woff']) {
      try { const buf = await (await fetch(f)).arrayBuffer(); fonts.push(opentype.parse(buf)); } catch (e) { /* captions fall back to latin only */ }
    }
    VS.setFonts(fonts);
    return true;
  })();
  return ready;
}

const keyOf = (id, grad) => id + (grad ? '|g' : '');
/** Prepared artwork as plain data, so the page can keep it and skip the work next time (flat colours only). */
const plainStats = s => Object.fromEntries(Object.entries(s || {}).filter(([, v]) => typeof v !== 'object'));
function pack(p) {
  if (p.groups.some(g => g.grad)) return null;
  const ft = q => q.getFillType() === VS.PK().FillType.EVENODD ? 1 : 0;
  return JSON.stringify({ v: 1, vb: p.vb, focus: p.focus, stats: plainStats(p.stats), stacked: p.stacked,
    groups: p.groups.map(g => ({ key: g.key, hex: g.hex, c: g.color, d: g.path.toSVGString(), f: ft(g.path), vd: g.vis ? g.vis.toSVGString() : null, vf: g.vis ? ft(g.vis) : 0 })) });
}
function unpack(txt) {
  const o = JSON.parse(txt), PK = VS.PK();
  if (o.v !== 1) throw new Error('old pack');
  const mk = (d, f) => { const q = PK.FromSVGString(d); q.setFillType(f ? PK.FillType.EVENODD : PK.FillType.WINDING); return q; };
  return { vb: o.vb, focus: o.focus, stats: o.stats, stacked: o.stacked, smart: null,
    groups: o.groups.map(g => ({ key: g.key, color: g.c, hex: g.hex, grad: null, path: mk(g.d, g.f), vis: g.vd ? mk(g.vd, g.vf) : null })) };
}
/** The prepared artwork to draw: the plain one, or a copy re-proportioned for the smart fit. */
const fresh = [];
function prepFor(e, o, ratioFor) {
  const base = cache.get(keyOf(e.id, o.gradients));
  if (!base) return null;
  const ov = e.ov || {};
  const mode = ov.mode || (o.ratio > 0 ? o.mode : 'contain');
  if (mode !== 'smart' || ov.box || !srcs.has(e.id)) return base;
  const shape = ov.shape || (o.style && o.style.shape) || 'rect';
  const R = ratioFor(shape);
  const radius = 0;
  // rectangles with or without rounded corners share one re-proportioned copy
  const sid = ['rect', 'round', 'square', 'soft', 'squircle'].includes(VS.normShape(shape)) ? 'rect' : VS.normShape(shape);
  const suffix = '|s' + R.toFixed(3) + '|' + sid, key = keyOf(e.id, o.gradients) + suffix;
  if (!cache.has(key)) {
    // quick previews do not wait for the smart fit: the plain artwork is stretched instead
    if (o.preview) return base;
    const p = VS.prepare(srcs.get(e.id), { gradients: !!o.gradients, smart: { ratio: R, shape: sid, radius } });
    p.focus = base.focus;
    cache.set(key, p);
    // handed back to the page, which keeps it so the next visit skips this work
    if (!o.gradients) { try { const packed = pack(p); if (packed) fresh.push({ id: e.id, suffix, packed }); } catch (err) {} }
  }
  return cache.get(key);
}
function drop(key) {
  const p = cache.get(key);
  if (!p) return;
  for (const g of p.groups) { try { g.path.delete(); } catch (e) {} if (g.vis) try { g.vis.delete(); } catch (e) {} }
  if (p.sil) try { p.sil.delete(); } catch (e) {}
  cache.delete(key);
}
function tilePreview(t) {
  const k = 240 / Math.max(t.w, t.h);
  const s = VS.serialize(t.mask, [k, 0, 0, k, 0, 0], 1, 0.3);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.round(t.w * k)} ${Math.round(t.h * k)}"><rect width="100%" height="100%" fill="#fff"/><path fill-rule="evenodd" fill="#222" d="${s.d}"/></svg>`;
}

onmessage = async ev => {
  const m = ev.data, reply = (o, tr) => postMessage(Object.assign({ rid: m.rid }, o), tr || []);
  try {
    await init();
    if (m.type === 'init') return reply({ ok: true });
    if (m.type === 'prepare') {
      srcs.set(m.id, m.svg);
      const key = keyOf(m.id, m.gradients);
      if (!cache.has(key)) {
        VS.resetOpFailures();
        const t0 = Date.now();
        const p = VS.prepare(m.svg, { gradients: !!m.gradients });
        p.ms = Date.now() - t0;
        p.opFail = VS.opFailures();
        cache.set(key, p);
      }
      const p = cache.get(key);
      // small preview of the processed artwork, compared with the original on the page
      const [x, y, w, h] = p.vb, k = 160 / w;
      let body = '';
      for (const g of p.groups) { const r = VS.serialize(g.path, [k, 0, 0, k, -x * k, -y * k], 2, 0); if (r.d) body += `<path fill="${g.hex || VS.toHex(g.color)}" fill-rule="evenodd" d="${r.d}"/>`; }
      const preview = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="${+(h * k).toFixed(2)}" viewBox="0 0 160 ${+(h * k).toFixed(2)}">${body}</svg>`;
      return reply({ ok: true, id: m.id, vb: p.vb, colors: p.groups.length, stats: plainStats(p.stats), ms: p.ms, opFail: p.opFail, preview, packed: m.gradients ? null : pack(p) });
    }
    if (m.type === 'restore') {
      const bad = [];
      for (const it of m.items) {
        try {
          srcs.set(it.id, it.svg); const key = keyOf(it.id, false); if (!cache.has(key)) cache.set(key, unpack(it.packed));
          for (const [suffix, txt] of Object.entries(it.smart || {})) { try { if (!cache.has(key + suffix)) cache.set(key + suffix, unpack(txt)); } catch (err) {} }
        }
        catch (e) { bad.push(it.id); }
      }
      return reply({ ok: true, bad });
    }
    if (m.type === 'forget') { for (const id of m.ids) { for (const k of [...cache.keys()]) if (k === id || k.startsWith(id + '|')) drop(k); srcs.delete(id); } return reply({ ok: true }); }
    if (m.type === 'detect') {
      const out = [];
      for (const id of m.ids) { const p = cache.get(keyOf(id, m.gradients)); if (!p) continue; const d = VS.detectShape(p); out.push({ id, shape: d.shape, box: d.box, score: d.score }); }
      return reply({ ok: true, shapes: out });
    }
    if (m.type === 'texture') {
      const old = textures.get(m.id);
      if (old) { old.mask.delete(); textures.delete(m.id); }
      let t;
      if (m.kind === 'procedural') t = VS.proceduralTexture(m.seed || 7, m.density || 1.5);
      else if (m.kind === 'svg') t = VS.svgTexture(m.svg, m.side);
      else if (m.kind === 'raster') t = VS.rasterTexture(m.image, m.side, m.threshold);
      else throw new Error('Неизвестный тип текстуры');
      textures.set(m.id, t);
      const parts = t.mask.toCmds().filter(c => c[0] === 0).length;
      return reply({ ok: true, id: m.id, w: t.w, h: t.h, side: t.side, parts, preview: tilePreview(t) });
    }
    if (m.type === 'merge') {
      const preps = m.ids.map(id => cache.get(keyOf(id, m.gradients)));
      if (preps.some(p => !p)) throw new Error('Работы ещё обрабатываются');
      // the work re-proportioned to a part (stripes stretch, emblems keep their shape), shared with the smart fit
      const fit = (i, R) => {
        const id = m.ids[i], base = preps[i];
        if (!srcs.has(id) || Math.abs(R - base.vb[2] / base.vb[3]) < 0.01) return base;
        const key = keyOf(id, m.gradients) + '|s' + R.toFixed(3) + '|rect';
        if (!cache.has(key)) {
          const p = VS.prepare(srcs.get(id), { gradients: !!m.gradients, smart: { ratio: R, shape: 'rect', radius: 0 } });
          p.focus = base.focus;
          cache.set(key, p);
        }
        const p = cache.get(key), f = base.focus;
        if (!f) return { vb: p.vb, groups: p.groups, focus: null };
        // symbols keep their size and move with the stretched fields
        const sx = p.vb[2] / base.vb[2], hw = (f[2] - f[0]) / 2, hh = (f[3] - f[1]) / 2, cx = ((f[0] + f[2]) / 2 - base.vb[0]) * sx, cy = (f[1] + f[3]) / 2 - base.vb[1];
        return { vb: p.vb, groups: p.groups, focus: [cx - hw, cy - hh, cx + hw, cy + hh] };
      };
      const out = [];
      for (let k = 0; k < m.kinds.length; k++) {
        VS.resetOpFailures();
        try { const r = VS.mergeSVG(preps, m.kinds[k], { fit }); out.push({ kind: m.kinds[k], svg: r.svg }); }
        catch (err) { out.push({ kind: m.kinds[k], error: err && err.message || String(err) }); }
        postMessage({ rid: m.rid, progress: (k + 1) / m.kinds.length });
      }
      return reply({ ok: true, results: out });
    }
    if (m.type === 'palette') {
      const preps = m.ids.map(id => cache.get(keyOf(id, m.gradients))).filter(Boolean);
      return reply({ ok: true, palette: VS.palette(preps) });
    }
    if (m.type === 'build') {
      const o = m.options;
      const entries = [];
      const ratios = new Map(), ratioFor = sh => { if (!ratios.has(sh)) ratios.set(sh, VS.targetRatio(o, sh)); return ratios.get(sh); };
      for (let i = 0; i < m.entries.length; i++) {
        const e = m.entries[i];
        const p = prepFor(e, o, ratioFor);
        if (p) entries.push({ id: e.id, caption: e.caption, name: e.name, prep: p, ov: e.ov });
        postMessage({ rid: m.rid, progress: 0.3 * (i + 1) / m.entries.length });
      }
      if (!entries.length) throw new Error('В наборе нет готовых работ');
      let texture = null, rotated = null;
      if (o.texture && textures.has(o.texture.id)) {
        let tile = textures.get(o.texture.id);
        if (o.texture.rotate) { rotated = VS.rotateTile(tile, o.texture.rotate); tile = rotated; }
        // scale: tile width as a share of one cell width
        texture = { tile, scale: 1, ox: 0, oy: 0, _rel: o.texture.size || 1 };
      }
      // first pass for layout to know the cell size
      const L = VS.layout(entries.map(e => ({ vb: e.prep.vb, shape: e.ov && e.ov.shape, box: e.ov && e.ov.box, mode: e.ov && e.ov.mode })), o);
      if (texture) {
        const cellW = L.cells[0] ? L.cells[0].w : 600;
        texture.scale = cellW * texture._rel / texture.tile.w;
        texture.ox = L.cells[0] ? L.cells[0].x : 0; texture.oy = L.cells[0] ? L.cells[0].y : 0;
      }
      VS.resetOpFailures();
      const t0 = Date.now();
      let last = 0;
      const res = VS.buildSheet(entries, Object.assign({}, o, { texture }), (i, n) => {
        const now = Date.now(); if (now - last > 150 || i === n) { last = now; postMessage({ rid: m.rid, progress: 0.3 + 0.7 * i / n }); }
      });
      if (rotated) rotated.mask.delete();
      res.report.ms = Date.now() - t0;
      res.report.opFail = VS.opFailures();
      const audit = VS.audit(res.svg, res.report);
      return reply({ ok: true, svg: res.svg, report: res.report, audit, smart: fresh.splice(0) });
    }
    if (m.type === 'singles') {
      const o = m.options;
      let texture = null, rotated = null;
      if (o.texture && textures.has(o.texture.id)) {
        let tile = textures.get(o.texture.id);
        if (o.texture.rotate) { rotated = VS.rotateTile(tile, o.texture.rotate); tile = rotated; }
        texture = { tile, rel: o.texture.size || 1 };
      }
      const prior = [];
      const out = [];
      const t0 = Date.now();
      for (let i = 0; i < m.entries.length; i++) {
        const e = m.entries[i];
        const sq = Object.assign({}, o, { cols: 1, margin: 60, gap: 0, captions: !!(o.single && o.single.captions), style: o.single && o.single.keepStyle === false ? {} : Object.assign({}, o.style, { header: null }) });
        const p = prepFor(e, o, sh => VS.targetRatio(sq, sh));
        if (!p) { out.push({ id: e.id, error: 'не обработана' }); continue; }
        VS.resetOpFailures();
        try {
          const seedBase = o.vary === false ? 1 : VS.hashStr(e.stem || e.id);
          const r = VS.buildSingle({ id: e.id, caption: e.caption, name: e.name, prep: p, ov: e.ov },
            Object.assign({}, o, { texture, simLimit: o.vary === false ? 1 : o.simLimit }), o.vary === false ? [] : prior, seedBase);
          const audit = VS.audit(r.svg, r.report);
          out.push({ id: e.id, stem: e.stem, svg: r.svg, W: r.report.W, H: r.report.H, bytes: r.report.bytes, cutFail: r.report.cutFail, opFail: VS.opFailures(),
            gradients: r.report.gradients, bad: audit.filter(a => !a.ok).map(a => a.label), seed: r.seed, sim: texture ? r.sim : null, tries: r.tries,
            colors: VS.palette([p]).slice(0, 5).map(c => ({ hex: c.hex, a: c.a })) });
        } catch (err) { out.push({ id: e.id, error: err && err.message || String(err) }); }
        postMessage({ rid: m.rid, progress: (i + 1) / m.entries.length });
      }
      if (rotated) rotated.mask.delete();
      return reply({ ok: true, files: out, ms: Date.now() - t0, smart: fresh.splice(0) });
    }
    throw new Error('Неизвестная команда ' + m.type);
  } catch (e) {
    reply({ ok: false, error: e && e.message || String(e) });
  }
};
