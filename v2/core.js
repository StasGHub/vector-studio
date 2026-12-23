/* Vector Studio v2 — geometry core.
   Runs inside a Web Worker (and in Node for tests). No DOM needed.
   SVG → flat shapes → visible regions per colour → placed, cut, rounded paths. */
(function (root) {
'use strict';
let PK = null;
const VS = {};
VS.setPathKit = p => { PK = p; };

/* ---------------- XML ---------------- */
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
function decodeEnt(s) {
  if (s.indexOf('&') < 0) return s;
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENT[e] !== undefined ? ENT[e] : m;
  });
}
function parseXML(src) {
  const rootNode = { tag: '#root', attrs: {}, children: [], parent: null };
  let cur = rootNode, i = 0;
  const n = src.length;
  // custom entities from DOCTYPE (Illustrator exports use them)
  const custom = {};
  const dt = src.match(/<!DOCTYPE[\s\S]*?\[([\s\S]*?)\]\s*>/i);
  if (dt) dt[1].replace(/<!ENTITY\s+(\S+)\s+"([^"]*)"\s*>/g, (m, k, v) => { custom[k] = v; });
  const expand = s => s.replace(/&([a-zA-Z_][\w.-]*);/g, (m, k) => custom[k] !== undefined ? custom[k] : m);
  while (i < n) {
    const lt = src.indexOf('<', i);
    if (lt < 0) { if (cur.tag !== '#root') cur.text = (cur.text || '') + src.slice(i); break; }
    if (lt > i) { const t = src.slice(i, lt); if (cur.tag !== '#root') cur.text = (cur.text || '') + decodeEnt(t); }
    if (src.startsWith('<!--', lt)) { const e = src.indexOf('-->', lt + 4); i = e < 0 ? n : e + 3; continue; }
    if (src.startsWith('<![CDATA[', lt)) { const e = src.indexOf(']]>', lt); cur.text = (cur.text || '') + src.slice(lt + 9, e < 0 ? n : e); i = e < 0 ? n : e + 3; continue; }
    if (src[lt + 1] === '?') { const e = src.indexOf('?>', lt); i = e < 0 ? n : e + 2; continue; }
    if (src[lt + 1] === '!') { // DOCTYPE, possibly with internal subset
      let depth = 0, j = lt;
      for (; j < n; j++) { const c = src[j]; if (c === '[') depth++; else if (c === ']') depth--; else if (c === '>' && depth <= 0) break; }
      i = j + 1; continue;
    }
    if (src[lt + 1] === '/') { const e = src.indexOf('>', lt); if (cur.parent) cur = cur.parent; i = e < 0 ? n : e + 1; continue; }
    // start tag
    let j = lt + 1;
    while (j < n && !/[\s/>]/.test(src[j])) j++;
    const tag = src.slice(lt + 1, j);
    const node = { tag: tag.replace(/^svg:/, ''), attrs: {}, children: [], parent: cur };
    // attributes
    const attrRe = /\s*([^\s=/>]+)\s*(?:=\s*("([^"]*)"|'([^']*)'|[^\s>]+))?/y;
    let selfClose = false;
    for (;;) {
      while (j < n && /\s/.test(src[j])) j++;
      if (src[j] === '/') { selfClose = true; j++; continue; }
      if (src[j] === '>' || j >= n) { j++; break; }
      attrRe.lastIndex = j;
      const m = attrRe.exec(src);
      if (!m || m[0].length === 0) { j++; continue; }
      const v = m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : (m[2] || '');
      node.attrs[m[1]] = decodeEnt(expand(v));
      j = attrRe.lastIndex;
    }
    cur.children.push(node);
    if (!selfClose) cur = node;
    i = j;
  }
  return rootNode;
}
VS.parseXML = parseXML;

/* ---------------- colours ---------------- */
const NAMED = 'aliceblue:f0f8ff,antiquewhite:faebd7,aqua:00ffff,aquamarine:7fffd4,azure:f0ffff,beige:f5f5dc,bisque:ffe4c4,black:000000,blanchedalmond:ffebcd,blue:0000ff,blueviolet:8a2be2,brown:a52a2a,burlywood:deb887,cadetblue:5f9ea0,chartreuse:7fff00,chocolate:d2691e,coral:ff7f50,cornflowerblue:6495ed,cornsilk:fff8dc,crimson:dc143c,cyan:00ffff,darkblue:00008b,darkcyan:008b8b,darkgoldenrod:b8860b,darkgray:a9a9a9,darkgreen:006400,darkgrey:a9a9a9,darkkhaki:bdb76b,darkmagenta:8b008b,darkolivegreen:556b2f,darkorange:ff8c00,darkorchid:9932cc,darkred:8b0000,darksalmon:e9967a,darkseagreen:8fbc8f,darkslateblue:483d8b,darkslategray:2f4f4f,darkslategrey:2f4f4f,darkturquoise:00ced1,darkviolet:9400d3,deeppink:ff1493,deepskyblue:00bfff,dimgray:696969,dimgrey:696969,dodgerblue:1e90ff,firebrick:b22222,floralwhite:fffaf0,forestgreen:228b22,fuchsia:ff00ff,gainsboro:dcdcdc,ghostwhite:f8f8ff,gold:ffd700,goldenrod:daa520,gray:808080,green:008000,greenyellow:adff2f,grey:808080,honeydew:f0fff0,hotpink:ff69b4,indianred:cd5c5c,indigo:4b0082,ivory:fffff0,khaki:f0e68c,lavender:e6e6fa,lavenderblush:fff0f5,lawngreen:7cfc00,lemonchiffon:fffacd,lightblue:add8e6,lightcoral:f08080,lightcyan:e0ffff,lightgoldenrodyellow:fafad2,lightgray:d3d3d3,lightgreen:90ee90,lightgrey:d3d3d3,lightpink:ffb6c1,lightsalmon:ffa07a,lightseagreen:20b2aa,lightskyblue:87cefa,lightslategray:778899,lightslategrey:778899,lightsteelblue:b0c4de,lightyellow:ffffe0,lime:00ff00,limegreen:32cd32,linen:faf0e6,magenta:ff00ff,maroon:800000,mediumaquamarine:66cdaa,mediumblue:0000cd,mediumorchid:ba55d3,mediumpurple:9370db,mediumseagreen:3cb371,mediumslateblue:7b68ee,mediumspringgreen:00fa9a,mediumturquoise:48d1cc,mediumvioletred:c71585,midnightblue:191970,mintcream:f5fffa,mistyrose:ffe4e1,moccasin:ffe4b5,navajowhite:ffdead,navy:000080,oldlace:fdf5e6,olive:808000,olivedrab:6b8e23,orange:ffa500,orangered:ff4500,orchid:da70d6,palegoldenrod:eee8aa,palegreen:98fb98,paleturquoise:afeeee,palevioletred:db7093,papayawhip:ffefd5,peachpuff:ffdab9,peru:cd853f,pink:ffc0cb,plum:dda0dd,powderblue:b0e0e6,purple:800080,rebeccapurple:663399,red:ff0000,rosybrown:bc8f8f,royalblue:4169e1,saddlebrown:8b4513,salmon:fa8072,sandybrown:f4a460,seagreen:2e8b57,seashell:fff5ee,sienna:a0522d,silver:c0c0c0,skyblue:87ceeb,slateblue:6a5acd,slategray:708090,slategrey:708090,snow:fffafa,springgreen:00ff7f,steelblue:4682b4,tan:d2b48c,teal:008080,thistle:d8bfd8,tomato:ff6347,turquoise:40e0d0,violet:ee82ee,wheat:f5deb3,white:ffffff,whitesmoke:f5f5f5,yellow:ffff00,yellowgreen:9acd32'
  .split(',').reduce((o, s) => { const [k, v] = s.split(':'); o[k] = v; return o; }, {});
function hsl2rgb(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
  const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
}
/** returns {r,g,b,a} or null for none */
function parseColor(v) {
  if (v == null) return null;
  v = String(v).trim().toLowerCase();
  if (!v || v === 'none' || v === 'transparent') return null;
  let m;
  if (v[0] === '#') {
    let h = v.slice(1);
    if (h.length === 3 || h.length === 4) h = h.split('').map(c => c + c).join('');
    if (!/^[0-9a-f]{6}([0-9a-f]{2})?$/.test(h)) return { r: 0, g: 0, b: 0, a: 1 };
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
  }
  if ((m = v.match(/^rgba?\(([^)]*)\)/))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean);
    const c = k => p[k] && p[k].endsWith('%') ? parseFloat(p[k]) * 2.55 : parseFloat(p[k]);
    const a = p[3] === undefined ? 1 : p[3].endsWith('%') ? parseFloat(p[3]) / 100 : parseFloat(p[3]);
    return { r: c(0) || 0, g: c(1) || 0, b: c(2) || 0, a: isNaN(a) ? 1 : a };
  }
  if ((m = v.match(/^hsla?\(([^)]*)\)/))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean);
    const [r, g, b] = hsl2rgb(parseFloat(p[0]) || 0, (parseFloat(p[1]) || 0) / 100, (parseFloat(p[2]) || 0) / 100);
    const a = p[3] === undefined ? 1 : p[3].endsWith('%') ? parseFloat(p[3]) / 100 : parseFloat(p[3]);
    return { r, g, b, a: isNaN(a) ? 1 : a };
  }
  if (NAMED[v]) return parseColor('#' + NAMED[v]);
  return { r: 0, g: 0, b: 0, a: 1 };
}
const hex2 = x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0');
function toHex(c) {
  const h = hex2(c.r) + hex2(c.g) + hex2(c.b);
  return '#' + (h[0] === h[1] && h[2] === h[3] && h[4] === h[5] ? h[0] + h[2] + h[4] : h);
}
function blend(top, a, under) { // colours as {r,g,b}
  return { r: top.r * a + under.r * (1 - a), g: top.g * a + under.g * (1 - a), b: top.b * a + under.b * (1 - a), a: 1 };
}
const luminance = c => (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b) / 255;
VS.parseColor = parseColor; VS.toHex = toHex;

/* ---------------- matrices [a,b,c,d,e,f] ---------------- */
const I = [1, 0, 0, 1, 0, 0];
const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const isIdent = m => m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1 && m[4] === 0 && m[5] === 0;
function parseTransform(s) {
  let m = I;
  if (!s) return m;
  const re = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g;
  let r;
  while ((r = re.exec(s))) {
    const a = (r[2].match(/[-+]?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/gi) || []).map(Number);
    let t = I;
    switch (r[1]) {
      case 'matrix': if (a.length >= 6) t = a.slice(0, 6); break;
      case 'translate': t = [1, 0, 0, 1, a[0] || 0, a[1] || 0]; break;
      case 'scale': t = [a[0] ?? 1, 0, 0, a[1] ?? a[0] ?? 1, 0, 0]; break;
      case 'rotate': {
        const k = (a[0] || 0) * Math.PI / 180, c = Math.cos(k), sn = Math.sin(k);
        t = [c, sn, -sn, c, 0, 0];
        if (a.length >= 3) t = mul(mul([1, 0, 0, 1, a[1], a[2]], t), [1, 0, 0, 1, -a[1], -a[2]]);
        break;
      }
      case 'skewX': t = [1, 0, Math.tan((a[0] || 0) * Math.PI / 180), 1, 0, 0]; break;
      case 'skewY': t = [1, Math.tan((a[0] || 0) * Math.PI / 180), 0, 1, 0, 0]; break;
    }
    m = mul(m, t);
  }
  return m;
}
const pkT = (p, m) => { if (!isIdent(m)) p.transform(m[0], m[2], m[4], m[1], m[3], m[5], 0, 0, 1); return p; };
VS.mul = mul; VS.parseTransform = parseTransform;

/* ---------------- lengths ---------------- */
function len(v, ref) {
  if (v == null || v === '') return NaN;
  const m = String(v).trim().match(/^([-+]?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?)\s*([a-z%]*)$/i);
  if (!m) return parseFloat(v);
  const n = parseFloat(m[1]);
  switch (m[2].toLowerCase()) {
    case 'pt': return n * 4 / 3; case 'pc': return n * 16; case 'mm': return n * 96 / 25.4;
    case 'cm': return n * 96 / 2.54; case 'in': return n * 96; case 'em': return n * 16; case 'ex': return n * 8;
    case '%': return ref ? n / 100 * ref : n; default: return n;
  }
}

/* ---------------- CSS ---------------- */
function parseDecls(s) {
  const o = {};
  if (!s) return o;
  s.split(';').forEach(d => { const k = d.indexOf(':'); if (k > 0) { const p = d.slice(0, k).trim().toLowerCase(); const v = d.slice(k + 1).replace(/!important/i, '').trim(); if (p) o[p] = v; } });
  return o;
}
function parseCSS(text) {
  const rules = [];
  text = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@[^{;]+;/g, '');
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m, order = 0;
  while ((m = re.exec(text))) {
    const decls = parseDecls(m[2]);
    m[1].split(',').forEach(sel => {
      sel = sel.trim();
      if (!sel || sel.startsWith('@')) return;
      const last = sel.split(/\s+|>|\+|~/).filter(Boolean).pop();
      if (!last || /[:[]/.test(last)) return;
      const tm = last.match(/^([a-zA-Z*][\w-]*)?/);
      const tag = tm && tm[1] && tm[1] !== '*' ? tm[1] : null;
      const ids = [...last.matchAll(/#([\w-]+)/g)].map(x => x[1]);
      const cls = [...last.matchAll(/\.([\w-]+)/g)].map(x => x[1]);
      rules.push({ tag, ids, cls, decls, spec: ids.length * 100 + cls.length * 10 + (tag ? 1 : 0), order: order++ });
    });
  }
  rules.sort((a, b) => a.spec - b.spec || a.order - b.order);
  return rules;
}


/* ---------------- path data normaliser ---------------- */
// Skia's parser misses compact arc flags ("a1 1 0 01 5 5") and some number forms,
// so every d is rewritten to plain absolute commands first.
function normalizeD(d) {
  const re = /([MmZzLlHhVvCcSsQqTtAa])|([-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?)/g;
  const toks = [];
  let m;
  while ((m = re.exec(d))) toks.push(m[1] || +m[2]);
  let i = 0, cmd = '', out = '', cx = 0, cy = 0, sx = 0, sy = 0, lc = null, lq = null, prev = '';
  const nums = k => { const r = []; for (let j = 0; j < k; j++) { if (typeof toks[i] !== 'number') return null; r.push(toks[i++]); } return r; };
  const flag = () => { // arc flags may be glued: "11" or "01"
    const t = toks[i];
    if (typeof t !== 'number') return null;
    return t;
  };
  // re-tokenise arcs with glued flags
  const fixArcs = s => s.replace(/([Aa])([^MmZzLlHhVvCcSsQqTtAa]*)/g, (all, c, body) => {
    const nre = /[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g;
    let out2 = '', k = 0, mm;
    // walk char by char so that flags can be single digits
    let pos = 0; const parts = [];
    while (pos < body.length) {
      const ch = body[pos];
      if (/[\s,]/.test(ch)) { pos++; continue; }
      const slot = k % 7;
      if (slot === 3 || slot === 4) { if (ch === '0' || ch === '1') { parts.push(ch); pos++; k++; continue; } }
      nre.lastIndex = pos; mm = nre.exec(body);
      if (!mm || mm.index !== pos) { pos++; continue; }
      parts.push(mm[0]); pos += mm[0].length; k++;
    }
    return c + parts.join(' ');
  });
  d = fixArcs(d);
  toks.length = 0; re.lastIndex = 0;
  while ((m = re.exec(d))) toks.push(m[1] || +m[2]);
  const f = v => +v.toFixed(6);
  while (i < toks.length) {
    if (typeof toks[i] === 'string') cmd = toks[i++];
    else if (!cmd) { i++; continue; }
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
    let a;
    if (C === 'Z') { out += 'Z'; cx = sx; cy = sy; lc = lq = null; prev = 'Z'; if (typeof toks[i] === 'number') cmd = ''; continue; }
    if (C === 'M') { if (!(a = nums(2))) { i++; continue; } cx = rel ? cx + a[0] : a[0]; cy = rel ? cy + a[1] : a[1]; sx = cx; sy = cy; out += `M${f(cx)} ${f(cy)}`; cmd = rel ? 'l' : 'L'; lc = lq = null; continue; }
    if (C === 'L') { if (!(a = nums(2))) { i++; continue; } cx = rel ? cx + a[0] : a[0]; cy = rel ? cy + a[1] : a[1]; out += `L${f(cx)} ${f(cy)}`; lc = lq = null; continue; }
    if (C === 'H') { if (!(a = nums(1))) { i++; continue; } cx = rel ? cx + a[0] : a[0]; out += `L${f(cx)} ${f(cy)}`; lc = lq = null; continue; }
    if (C === 'V') { if (!(a = nums(1))) { i++; continue; } cy = rel ? cy + a[0] : a[0]; out += `L${f(cx)} ${f(cy)}`; lc = lq = null; continue; }
    if (C === 'C' || C === 'S') {
      let x1, y1, x2, y2, x, y;
      if (C === 'C') { if (!(a = nums(6))) { i++; continue; } [x1, y1, x2, y2, x, y] = rel ? [cx + a[0], cy + a[1], cx + a[2], cy + a[3], cx + a[4], cy + a[5]] : a; }
      else { if (!(a = nums(4))) { i++; continue; } x1 = lc ? 2 * cx - lc[0] : cx; y1 = lc ? 2 * cy - lc[1] : cy; [x2, y2, x, y] = rel ? [cx + a[0], cy + a[1], cx + a[2], cy + a[3]] : a; }
      out += `C${f(x1)} ${f(y1)} ${f(x2)} ${f(y2)} ${f(x)} ${f(y)}`; lc = [x2, y2]; lq = null; cx = x; cy = y; continue;
    }
    if (C === 'Q' || C === 'T') {
      let x1, y1, x, y;
      if (C === 'Q') { if (!(a = nums(4))) { i++; continue; } [x1, y1, x, y] = rel ? [cx + a[0], cy + a[1], cx + a[2], cy + a[3]] : a; }
      else { if (!(a = nums(2))) { i++; continue; } x1 = lq ? 2 * cx - lq[0] : cx; y1 = lq ? 2 * cy - lq[1] : cy; [x, y] = rel ? [cx + a[0], cy + a[1]] : a; }
      out += `Q${f(x1)} ${f(y1)} ${f(x)} ${f(y)}`; lq = [x1, y1]; lc = null; cx = x; cy = y; continue;
    }
    if (C === 'A') {
      if (!(a = nums(7))) { i++; continue; }
      const x = rel ? cx + a[5] : a[5], y = rel ? cy + a[6] : a[6];
      if (a[0] === 0 || a[1] === 0) out += `L${f(x)} ${f(y)}`;
      else out += `A${f(Math.abs(a[0]))} ${f(Math.abs(a[1]))} ${f(a[2])} ${a[3] ? 1 : 0} ${a[4] ? 1 : 0} ${f(x)} ${f(y)}`;
      cx = x; cy = y; lc = lq = null; continue;
    }
    i++;
  }
  return out;
}
VS.normalizeD = normalizeD;

/* ---------------- SVG → shapes ---------------- */
const INHERIT = ['fill', 'fill-rule', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-linejoin', 'stroke-linecap', 'stroke-miterlimit', 'stroke-opacity', 'stroke-dasharray', 'stroke-dashoffset', 'color', 'visibility', 'clip-rule'];
const OWN = ['opacity', 'display', 'clip-path', 'mask', 'stop-color', 'stop-opacity'];
const PROPS = new Set(INHERIT.concat(OWN));
const SHAPES = new Set(['path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon']);
const NO_RENDER = new Set(['defs', 'clipPath', 'mask', 'pattern', 'marker', 'linearGradient', 'radialGradient', 'symbol', 'style', 'title', 'desc', 'metadata', 'script', 'filter', 'font', 'font-face', 'glyph', 'foreignObject', 'sodipodi:namedview', 'inkscape:perspective']);

function Doc(xml) {
  this.ids = {};
  this.css = [];
  const walk = n => {
    if (n.attrs && n.attrs.id) this.ids[n.attrs.id] = n;
    if (n.tag === 'style' && n.text) this.css = this.css.concat(parseCSS(n.text));
    n.children.forEach(walk);
  };
  walk(xml);
  for (const id in this.ids) { const n = this.ids[id]; if (/Gradient$/.test(n.tag)) { const h = href(n); if (h) n._hrefNode = this.ref(h); } }
  this.css.sort((a, b) => a.spec - b.spec || a.order - b.order);
}
Doc.prototype.own = function (n) {
  if (n._own) return n._own;
  const o = {};
  for (const k in n.attrs) if (PROPS.has(k)) o[k] = n.attrs[k];
  if (this.css.length) {
    const cls = (n.attrs.class || '').split(/\s+/).filter(Boolean), id = n.attrs.id;
    for (const r of this.css) {
      if (r.tag && r.tag !== n.tag) continue;
      if (r.ids.length && !r.ids.every(x => x === id)) continue;
      if (r.cls.length && !r.cls.every(c => cls.includes(c))) continue;
      if (!r.tag && !r.ids.length && !r.cls.length) { /* universal */ }
      Object.assign(o, r.decls);
    }
  }
  if (n.attrs.style) Object.assign(o, parseDecls(n.attrs.style));
  n._own = o;
  return o;
};
Doc.prototype.ref = function (v) {
  if (!v) return null;
  const m = String(v).match(/url\(\s*['"]?#([^'")\s]+)['"]?\s*\)/) || String(v).match(/^#(.+)$/);
  return m ? this.ids[m[1]] || null : null;
};
const href = n => n.attrs['xlink:href'] || n.attrs.href || '';

function num(a, k, d = 0, ref) { const v = len(a[k], ref); return isNaN(v) ? d : v; }
function pointsStr(s) { const a = (s || '').match(/[-+]?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/gi) || []; let d = ''; for (let i = 0; i + 1 < a.length; i += 2) d += (i ? 'L' : 'M') + a[i] + ' ' + a[i + 1]; return d; }

/** local geometry of a basic shape as SkPath (or null) */
function shapePath(n, vp) {
  const a = n.attrs;
  let p = null;
  try {
    switch (n.tag) {
      case 'path': if (a.d && a.d.trim()) { const nd = normalizeD(a.d); if (nd) p = PK.FromSVGString(nd); } break;
      case 'rect': {
        const x = num(a, 'x', 0, vp.w), y = num(a, 'y', 0, vp.h), w = num(a, 'width', 0, vp.w), h = num(a, 'height', 0, vp.h);
        if (w <= 0 || h <= 0) return null;
        let rx = len(a.rx, vp.w), ry = len(a.ry, vp.h);
        if (isNaN(rx) && !isNaN(ry)) rx = ry; if (isNaN(ry) && !isNaN(rx)) ry = rx;
        rx = Math.min(Math.max(rx || 0, 0), w / 2); ry = Math.min(Math.max(ry || 0, 0), h / 2);
        if (rx > 0 && ry > 0) p = PK.FromSVGString(`M${x + rx} ${y}H${x + w - rx}A${rx} ${ry} 0 0 1 ${x + w} ${y + ry}V${y + h - ry}A${rx} ${ry} 0 0 1 ${x + w - rx} ${y + h}H${x + rx}A${rx} ${ry} 0 0 1 ${x} ${y + h - ry}V${y + ry}A${rx} ${ry} 0 0 1 ${x + rx} ${y}Z`);
        else { p = PK.NewPath(); p.rect(x, y, w, h); }
        break;
      }
      case 'circle': case 'ellipse': {
        const cx = num(a, 'cx', 0, vp.w), cy = num(a, 'cy', 0, vp.h);
        const rx = n.tag === 'circle' ? num(a, 'r', 0, Math.hypot(vp.w, vp.h) / Math.SQRT2) : num(a, 'rx', 0, vp.w);
        const ry = n.tag === 'circle' ? rx : num(a, 'ry', 0, vp.h);
        if (rx <= 0 || ry <= 0) return null;
        p = PK.FromSVGString(`M${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}Z`);
        break;
      }
      case 'line': p = PK.FromSVGString(`M${num(a, 'x1')} ${num(a, 'y1')}L${num(a, 'x2')} ${num(a, 'y2')}`); break;
      case 'polyline': { const d = pointsStr(a.points); if (d) p = PK.FromSVGString(d); break; }
      case 'polygon': { const d = pointsStr(a.points); if (d) p = PK.FromSVGString(d + 'Z'); break; }
    }
  } catch (e) { p = null; }
  return p || null;
}

const isEmpty = p => { if (!p) return true; const b = p.getBounds(); return !(b.fRight - b.fLeft > 1e-9 && b.fBottom - b.fTop > 1e-9); };
const boundsOf = p => { const b = p.getBounds(); return [b.fLeft, b.fTop, b.fRight, b.fBottom]; };
const overlap = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
let OPFAIL = 0, GRID = 0.01;
VS.opFailures = () => OPFAIL;
VS.resetOpFailures = () => { OPFAIL = 0; };
/** Boolean op with retries: path ops can fail on near-degenerate input; snapping usually fixes it. */
function opNew(a, b, op) {
  let r = null;
  try { r = PK.MakeFromOp(a, b, op); } catch (e) { r = null; }
  if (r) return r;
  for (const k of [1, 10, 100]) {
    const a2 = snapPath(a.copy(), GRID * k), b2 = snapPath(b.copy(), GRID * k);
    a2.simplify(); b2.simplify();
    try { r = PK.MakeFromOp(a2, b2, op); } catch (e) { r = null; }
    a2.delete(); b2.delete();
    if (r) return r;
  }
  OPFAIL++;
  return null;
}
/** In-place op with retries. Returns the resulting path (a itself or a replacement; a is then deleted),
 *  or null if every retry failed (a is then left unchanged). */
function opR(a, b, op) {
  try { if (a.op(b, op)) return a; } catch (e) {}
  const r = opNew(a, b, op);
  if (!r) return null;
  a.delete();
  return r;
}
VS.opR = opR; VS.opNew = opNew;
/** Snap all points to a grid (kills near-degenerate slivers that upset path ops). */
function snapPath(p, q) {
  const cmds = p.toCmds();
  const S = v => Math.round(v / q) * q;
  for (const c of cmds) {
    const v = c[0];
    const n = v === 0 || v === 1 ? 2 : v === 2 ? 4 : v === 3 ? 4 : v === 4 ? 6 : 0;
    for (let i = 1; i <= n; i++) c[i] = S(c[i]);
  }
  const r = PK.FromCmds(cmds);
  r.setFillType(p.getFillType());
  p.delete();
  return r;
}
/** Union of many paths (consumed). Balanced pairwise merge; SkOpBuilder drops even-odd holes. */
function unionAll(list) {
  let arr = list.filter(p => p && !isEmpty(p));
  list.forEach(p => { if (p && !arr.includes(p)) safeDelete(p); });
  if (!arr.length) return PK.NewPath();
  while (arr.length > 1) {
    const next = [];
    for (let i = 0; i < arr.length; i += 2) {
      if (i + 1 >= arr.length) { next.push(arr[i]); continue; }
      const r = opNew(arr[i], arr[i + 1], PK.PathOp.UNION);
      if (r) { arr[i].delete(); arr[i + 1].delete(); next.push(r); }
      else { next.push(arr[i]); arr[i + 1].delete(); }
    }
    arr = next;
  }
  const r = arr[0];
  r.simplify();
  return r;
}
VS.unionAll = unionAll;

/** Flatten an SVG document into an ordered list of painted regions (root user units). */
function flatten(svgText, opt) {
  opt = opt || {};
  const xml = parseXML(svgText);
  const svg = findFirst(xml, 'svg');
  if (!svg) throw new Error('Не найден тег <svg>');
  const doc = new Doc(xml);
  const st = { shapes: [], text: 0, image: 0, pattern: 0, strokes: 0, gradients: 0, translucent: 0, mask: 0, filter: 0 };
  const a = svg.attrs;
  let vb = (a.viewBox || a.viewbox || '').trim().split(/[\s,]+/).map(Number);
  const W = len(a.width), H = len(a.height);
  if (vb.length !== 4 || vb.some(isNaN) || vb[2] <= 0 || vb[3] <= 0) vb = (W > 0 && H > 0) ? [0, 0, W, H] : null;
  const vp = { w: vb ? vb[2] : (W || 100), h: vb ? vb[3] : (H || 100) };
  const baseStyle = { fill: 'black', 'fill-rule': 'nonzero', 'fill-opacity': '1', stroke: 'none', 'stroke-width': '1', 'stroke-linejoin': 'miter', 'stroke-linecap': 'butt', 'stroke-miterlimit': '4', 'stroke-opacity': '1', color: 'black', visibility: 'visible' };
  // the root <svg> may carry presentation attributes too (fill="…" on the root is common on Commons)
  const rootStyle = computeStyle(doc, svg, baseStyle).s;
  const ro = parseFloat(doc.own(svg).opacity ?? '1');
  const ctx = { m: I, style: rootStyle, op: isNaN(ro) ? 1 : ro, clip: null, vp };
  for (const c of svg.children) render(doc, c, ctx, st, opt, 0);
  if (!vb) { // derive from content
    let bb = null;
    for (const s of st.shapes) { const b = boundsOf(s.path); bb = bb ? [Math.min(bb[0], b[0]), Math.min(bb[1], b[1]), Math.max(bb[2], b[2]), Math.max(bb[3], b[3])] : b; }
    vb = bb ? [bb[0], bb[1], bb[2] - bb[0], bb[3] - bb[1]] : [0, 0, 100, 100];
  }
  if (ctx.clip) ctx.clip.delete();
  return { vb, shapes: st.shapes, stats: st };
}
function findFirst(n, tag) { if (n.tag === tag) return n; for (const c of n.children) { const r = findFirst(c, tag); if (r) return r; } return null; }

function computeStyle(doc, n, parent) {
  const own = doc.own(n);
  const s = Object.assign({}, parent);
  for (const k of INHERIT) if (own[k] !== undefined && own[k] !== 'inherit') s[k] = own[k];
  return { s, own };
}

function clipFor(doc, ref, ctxM, st, depth) {
  // union of clipPath children in clip coordinates (userSpaceOnUse assumed)
  if (!ref || depth > 6) return null;
  const cm = mul(ctxM, parseTransform(ref.attrs.transform));
  const pieces = [];
  let any = false;
  const addNode = (n, m) => {
    if (n.tag === 'use') { const r = doc.ref(href(n)); if (r) addNode(r, mul(mul(m, parseTransform(n.attrs.transform)), [1, 0, 0, 1, num(n.attrs, 'x'), num(n.attrs, 'y')])); return; }
    if (n.tag === 'g') { n.children.forEach(c => addNode(c, mul(m, parseTransform(c.attrs.transform)))); return; }
    if (!SHAPES.has(n.tag)) return;
    const own = doc.own(n);
    if (own.display === 'none') return;
    const p = shapePath(n, { w: 100, h: 100 });
    if (!p) return;
    const rule = own['clip-rule'] || ref.attrs['clip-rule'];
    if (rule === 'evenodd') p.setFillType(PK.FillType.EVENODD);
    pkT(p, mul(m, n.tag === 'use' ? I : parseTransform(n.attrs.transform)));
    pieces.push(p); any = true;
  };
  ref.children.forEach(c => addNode(c, cm));
  let res = unionAll(pieces);
  // nested clip on the clipPath element itself
  const nested = doc.ref(doc.own(ref)['clip-path']);
  if (nested && nested !== ref) { const c2 = clipFor(doc, nested, ctxM, st, depth + 1); if (c2) { res.op(c2, PK.PathOp.INTERSECT); c2.delete(); } }
  return res;
}

function paintOf(doc, val, style, opacity, st) {
  // returns {color:{r,g,b}, alpha, grad?} or null
  if (val == null) return null;
  val = String(val).trim();
  if (val === 'none' || val === 'transparent') return null;
  let fallback = null, ref = null;
  if (val.startsWith('url(')) {
    ref = doc.ref(val);
    const rest = val.replace(/url\([^)]*\)/, '').trim();
    fallback = rest || null;
    if (!ref) return fallback ? paintOf(doc, fallback, style, opacity, st) : null;
    if (ref.tag === 'linearGradient' || ref.tag === 'radialGradient') {
      const stops = gradStops(doc, ref);
      if (!stops.length) return null;
      st.gradients++;
      if (stops.length === 1) return { color: stops[0].c, alpha: stops[0].a * opacity };
      // average colour weighted by offset spans
      let r = 0, g = 0, b = 0, w = 0, al = 0;
      for (let i = 0; i < stops.length; i++) {
        const lo = i ? (stops[i].o + stops[i - 1].o) / 2 : 0, hi = i < stops.length - 1 ? (stops[i].o + stops[i + 1].o) / 2 : 1;
        const k = Math.max(hi - lo, 0.0001);
        r += stops[i].c.r * k; g += stops[i].c.g * k; b += stops[i].c.b * k; al += stops[i].a * k; w += k;
      }
      return { color: { r: r / w, g: g / w, b: b / w }, alpha: (al / w) * opacity, grad: ref, stops };
    }
    st.pattern++;
    return { color: { r: 128, g: 128, b: 128 }, alpha: opacity };
  }
  if (val === 'currentColor' || val === 'currentcolor') val = style.color || 'black';
  const c = parseColor(val);
  if (!c) return null;
  return { color: c, alpha: c.a * opacity };
}
function gradStops(doc, g, depth = 0) {
  let stops = g.children.filter(c => c.tag === 'stop');
  if (!stops.length && depth < 5) { const r = doc.ref(href(g)); if (r) return gradStops(doc, r, depth + 1); }
  let last = 0;
  return stops.map(s => {
    const own = doc.own(s);
    let o = s.attrs.offset || '0';
    o = o.endsWith('%') ? parseFloat(o) / 100 : parseFloat(o);
    o = Math.max(last, Math.min(1, isNaN(o) ? 0 : o)); last = o;
    const c = parseColor(own['stop-color'] || 'black') || { r: 0, g: 0, b: 0, a: 1 };
    const so = parseFloat(own['stop-opacity'] ?? '1');
    return { o, c, a: (isNaN(so) ? 1 : so) * (c.a ?? 1) };
  });
}

function render(doc, n, ctx, st, opt, depth) {
  if (depth > 40 || !n.tag || NO_RENDER.has(n.tag) || n.tag.includes(':')) {
    if (n.tag === 'text') st.text++;
    return;
  }
  const { s, own } = computeStyle(doc, n, ctx.style);
  if (own.display === 'none') return;
  if (n.tag === 'switch') { const c = n.children.find(c => c.tag && !c.tag.includes(':') && !c.attrs.requiredExtensions); if (c) render(doc, c, ctx, st, opt, depth + 1); return; }
  if (n.tag === 'text' || n.tag === 'flowRoot' || n.tag === 'textPath') { st.text++; return; }
  if (n.tag === 'image') { st.image++; return; }
  if (own.filter && own.filter !== 'none') st.filter++;
  let m = mul(ctx.m, parseTransform(n.attrs.transform));
  const o = parseFloat(own.opacity ?? '1');
  const op = ctx.op * (isNaN(o) ? 1 : o);
  if (op <= 0.003) return;
  // clipping
  let clip = ctx.clip, ownClip = false;
  const cref = doc.ref(own['clip-path']);
  const mref = doc.ref(own.mask);
  const addClip = c => {
    if (!c) return;
    if (clip) { const nc = opNew(clip, c, PK.PathOp.INTERSECT); c.delete(); if (ownClip) clip.delete(); clip = nc || PK.NewPath(); }
    else clip = c;
    ownClip = true;
  };
  if (cref && cref.tag === 'clipPath') {
    if (cref.attrs.clipPathUnits === 'objectBoundingBox') { /* rarely used in flags */ }
    else addClip(clipFor(doc, cref, m, st, 0));
  }
  if (mref && mref.tag === 'mask') { st.mask++; addClip(clipFor(doc, mref, m, st, 0)); }
  const sub = { m, style: s, op, clip, vp: ctx.vp };
  try {
    if (n.tag === 'g' || n.tag === 'a') { for (const c of n.children) render(doc, c, sub, st, opt, depth + 1); }
    else if (n.tag === 'svg') {
      const x = num(n.attrs, 'x'), y = num(n.attrs, 'y'), w = len(n.attrs.width, ctx.vp.w), h = len(n.attrs.height, ctx.vp.h);
      let vb = (n.attrs.viewBox || '').trim().split(/[\s,]+/).map(Number);
      let mm = mul(m, [1, 0, 0, 1, x, y]);
      if (vb.length === 4 && !vb.some(isNaN) && vb[2] > 0 && w > 0 && h > 0) {
        const k = Math.min(w / vb[2], h / vb[3]);
        mm = mul(mm, [k, 0, 0, k, (w - vb[2] * k) / 2 - vb[0] * k, (h - vb[3] * k) / 2 - vb[1] * k]);
      }
      sub.m = mm;
      for (const c of n.children) render(doc, c, sub, st, opt, depth + 1);
    } else if (n.tag === 'use') {
      const r = doc.ref(href(n));
      if (r && r !== n) {
        sub.m = mul(m, [1, 0, 0, 1, num(n.attrs, 'x'), num(n.attrs, 'y')]);
        if (r.tag === 'symbol') {
          const vb = (r.attrs.viewBox || '').trim().split(/[\s,]+/).map(Number);
          const w = len(n.attrs.width), h = len(n.attrs.height);
          if (vb.length === 4 && !vb.some(isNaN) && w > 0 && h > 0) { const k = Math.min(w / vb[2], h / vb[3]); sub.m = mul(sub.m, [k, 0, 0, k, -vb[0] * k, -vb[1] * k]); }
          for (const c of r.children) render(doc, c, sub, st, opt, depth + 1);
        } else {
          // referenced element inherits from <use>, not from its own parents
          const saved = r._own; render(doc, r, sub, st, opt, depth + 1); r._own = saved;
        }
      }
    } else if (SHAPES.has(n.tag)) {
      emitShape(doc, n, s, sub, st, opt);
    }
  } finally {
    if (ownClip && clip) clip.delete();
  }
}

function emitShape(doc, n, s, ctx, st, opt) {
  if (s.visibility === 'hidden' || s.visibility === 'collapse') return;
  const local = shapePath(n, ctx.vp);
  if (!local) return;
  const clipAndPush = (p, paint, isStroke) => {
    if (ctx.clip) { p.op(ctx.clip, PK.PathOp.INTERSECT); }
    if (isEmpty(p)) { p.delete(); return; }
    st.shapes.push({ path: p, paint, stroke: isStroke, m: ctx.m });
  };
  // fill
  if (n.tag !== 'line') {
    const fp = paintOf(doc, s.fill, s, ctx.op * clamp01(parseFloat(s['fill-opacity'])), st);
    if (fp && fp.alpha > 0.003) {
      const p = local.copy();
      p.setFillType(s['fill-rule'] === 'evenodd' ? PK.FillType.EVENODD : PK.FillType.WINDING);
      pkT(p, ctx.m);
      clipAndPush(p, fp, false);
    }
  }
  // stroke → outline
  const sp = paintOf(doc, s.stroke, s, ctx.op * clamp01(parseFloat(s['stroke-opacity'])), st);
  const sw = len(s['stroke-width'], Math.hypot(ctx.vp.w, ctx.vp.h) / Math.SQRT2);
  if (sp && sp.alpha > 0.003 && sw > 0) {
    let p = local.copy();
    const dash = (s['stroke-dasharray'] || 'none').split(/[\s,]+/).map(Number).filter(x => !isNaN(x));
    if (dash.length >= 2 && dash.some(x => x > 0)) { try { p.dash(dash[0], dash[1], parseFloat(s['stroke-dashoffset']) || 0); } catch (e) {} }
    const J = PK.StrokeJoin, C = PK.StrokeCap;
    try {
      p.stroke({
        width: sw,
        join: s['stroke-linejoin'] === 'round' ? J.ROUND : s['stroke-linejoin'] === 'bevel' ? J.BEVEL : J.MITER,
        cap: s['stroke-linecap'] === 'round' ? C.ROUND : s['stroke-linecap'] === 'square' ? C.SQUARE : C.BUTT,
        miter_limit: parseFloat(s['stroke-miterlimit']) || 4,
      });
      p.setFillType(PK.FillType.WINDING);
      pkT(p, ctx.m);
      st.strokes++;
      clipAndPush(p, sp, true);
    } catch (e) { p.delete(); }
  }
  local.delete();
}
const clamp01 = v => isNaN(v) ? 1 : Math.max(0, Math.min(1, v));

/* --------- visible regions per colour --------- */
const WHITE = { r: 255, g: 255, b: 255 };
/**
 * Turns the painter-ordered shape list into non-overlapping regions, one per colour.
 * Flat mode: gradients become their average colour, transparency is blended exactly
 * with the colours underneath (or white where nothing is below).
 */
function prepare(svgText, opt) {
  opt = opt || {};
  const flat = flatten(svgText, opt);
  const vb = flat.vb;
  const frame = PK.NewPath(); frame.rect(vb[0], vb[1], vb[2], vb[3]);
  const shapes = flat.shapes;
  const st = flat.stats;
  const keepGrad = !!opt.gradients;
  // key/colour for each shape
  const q = Math.max(vb[2], vb[3]) / 20000;
  GRID = q;
  for (const s of shapes) {
    s.path = snapPath(s.path, q);
    s.path.op(frame, PK.PathOp.INTERSECT);
    const p = s.paint;
    if (keepGrad && p.grad) {
      s.key = 'g:' + (p.grad.attrs.id || '') + ':' + s.m.map(v => +v.toFixed(5)).join(',');
      s.alpha = 1; s.color = p.color; s.grad = { node: p.grad, m: s.m, stops: p.stops };
    } else {
      s.alpha = Math.min(1, p.alpha); s.color = p.color;
    }
    if (s.alpha < 0.999) st.translucent++;
  }
  const groups = new Map(); // key -> {color, grad, path(builder pieces), bounds}
  const coverage = topDown(shapes, groups);
  let ordered = [...groups.values()];
  if (opt.stack !== false) ordered = stack(groups, coverage, groups.size <= (opt.stackAll || 4) ? groups.size : 1);
  coverage.delete();
  shapes.forEach(s => s.path && !s.path.isDeleted?.() && safeDelete(s.path));
  frame.delete();
  const out = [];
  const keyOf = new Map([...groups].map(([k, g]) => [g, k]));
  for (const g of ordered) {
    if (!g.path || isEmpty(g.path)) { if (g.path) g.path.delete(); continue; }
    out.push({ key: keyOf.get(g), color: g.color, hex: g.grad ? null : toHex(g.color), grad: g.grad || null, path: g.path, vis: g.vis || null });
  }
  return { vb, groups: out, stats: st, stacked: opt.stack !== false };
}
function safeDelete(p) { try { p.delete(); } catch (e) {} }
function keyFor(s) { return s.key || toHex(s.color); }

/**
 * Painter's order resolved top-down: each shape keeps only what nothing above hides.
 * Translucent shapes become overlays that tint whatever lies below them (exact flat blending);
 * overlay parts with nothing below are blended with white.
 */
function topDown(shapes, groups) {
  let covered = null, cb = null;
  const lists = new Map();
  const emit = (k, color, grad, p) => {
    if (!p || isEmpty(p)) { if (p) p.delete(); return; }
    let g = lists.get(k);
    if (!g) { g = { list: [], color, grad }; lists.set(k, g); }
    g.list.push(p);
  };
  const overlays = [];
  for (let i = shapes.length - 1; i >= 0; i--) {
    const s = shapes[i];
    const b = boundsOf(s.path);
    let vis = (covered && overlap(b, cb)) ? opNew(s.path, covered, PK.PathOp.DIFFERENCE) : s.path.copy();
    if (!vis) vis = s.path.copy(); // keep the shape rather than lose it
    if (isEmpty(vis)) { vis.delete(); continue; }
    const vb = boundsOf(vis);
    const opaque = s.alpha >= 0.999;
    for (const o of overlays) {
      if (o.dead || !overlap(vb, o.bb)) continue;
      const part = opNew(vis, o.path, PK.PathOp.INTERSECT);
      if (!part || isEmpty(part)) { if (part) part.delete(); continue; }
      vis.op(o.path, PK.PathOp.DIFFERENCE);
      o.path.op(part, PK.PathOp.DIFFERENCE); o.bb = boundsOf(o.path); if (isEmpty(o.path)) o.dead = true;
      if (opaque) { const c = blend(o.color, o.alpha, s.color); emit(toHex(c), c, null, part); }
      else {
        const A = o.alpha + s.alpha * (1 - o.alpha);
        const c = { r: (o.color.r * o.alpha + s.color.r * s.alpha * (1 - o.alpha)) / A, g: (o.color.g * o.alpha + s.color.g * s.alpha * (1 - o.alpha)) / A, b: (o.color.b * o.alpha + s.color.b * s.alpha * (1 - o.alpha)) / A };
        overlays.push({ path: part, color: c, alpha: A, bb: boundsOf(part) });
      }
    }
    if (opaque) {
      emit(keyFor(s), s.color, s.grad, vis);
      if (!covered) { covered = s.path.copy(); covered.simplify(); cb = b; }
      else { covered = opR(covered, s.path, PK.PathOp.UNION) || covered; cb = [Math.min(cb[0], b[0]), Math.min(cb[1], b[1]), Math.max(cb[2], b[2]), Math.max(cb[3], b[3])]; }
    } else if (!isEmpty(vis)) overlays.push({ path: vis, color: s.color, alpha: s.alpha, bb: boundsOf(vis) });
    else vis.delete();
  }
  let coverage = covered || PK.NewPath();
  for (const o of overlays) {
    if (o.dead) { o.path.delete(); continue; }
    coverage.op(o.path, PK.PathOp.UNION);
    const c = blend(o.color, o.alpha, WHITE); emit(toHex(c), c, null, o.path);
  }
  for (const k of [...lists.keys()].reverse()) { const g = lists.get(k); groups.set(k, { color: g.color, grad: g.grad, path: unionAll(g.list) }); }
  return coverage;
}
function areaOf(p) {
  let a = 0, sx = 0, sy = 0, px = 0, py = 0;
  for (const c of p.toCmds()) {
    const v = c[0];
    if (v === 0) { a += px * sy - sx * py; sx = px = c[1]; sy = py = c[2]; continue; }
    if (v === 5) continue;
    const n = v === 1 ? 2 : v === 4 ? 6 : 4;
    const x = c[n - 1], y = c[n];
    a += px * y - x * py; px = x; py = y;
  }
  a += px * sy - sx * py;
  return Math.abs(a) / 2;
}
/**
 * Stacked output: biggest colour first, each later colour on top. Every colour fills the
 * artwork minus the colours below it, so neighbours overlap instead of touching:
 * no hairline seams and each shared edge is stored once.
 */
function stack(groups, coverage, depth) {
  const arr = [...groups.values()].filter(g => g.path && !isEmpty(g.path));
  arr.forEach(g => { g.area = areaOf(g.path); });
  arr.sort((a, b) => b.area - a.area);
  let below = null;
  // keep underlays away from the outer edge of the artwork: there nothing sits beside them,
  // and a hidden underlay would only show as a thin rim when the image is scaled down
  const cb = boundsOf(coverage);
  const band = coverage.copy();
  band.stroke({ width: Math.max(cb[2] - cb[0], cb[3] - cb[1]) / 60, join: PK.StrokeJoin.MITER, cap: PK.StrokeCap.BUTT });
  for (const g of arr.slice(0, depth)) {
    const vis = g.path;
    let ext = below ? (opNew(coverage, below, PK.PathOp.DIFFERENCE) || vis.copy()) : coverage.copy();
    ext = opR(ext, band, PK.PathOp.DIFFERENCE) || ext;
    ext = opR(ext, vis, PK.PathOp.UNION) || ext;
    g.path = ext;
    g.vis = vis; // own visible part, needed for clean texture cuts
    if (below) below = opR(below, vis, PK.PathOp.UNION) || below; else below = vis.copy();
  }
  if (below) below.delete();
  band.delete();
  // the top colour of a full stack is exactly its visible part
  const last = arr[Math.min(depth, arr.length) - 1];
  if (last && depth >= arr.length && last.vis) { last.vis.delete(); last.vis = null; }
  return arr;
}

/* ---------------- serialisation ---------------- */
function fmt(v, dec) {
  let s = v.toFixed(dec);
  if (dec > 0) s = s.replace(/\.?0+$/, '');
  if (s === '-0') s = '0';
  if (s.startsWith('0.')) s = s.slice(1); else if (s.startsWith('-0.')) s = '-' + s.slice(2);
  return s;
}
/**
 * SkPath → compact relative path data. Applies matrix m, rounds to `dec` decimals,
 * drops sub-paths smaller than minArea (px²). Conics are written as cubics.
 */
function serialize(path, m, dec, minArea) {
  const cmds = path.toCmds();
  m = m || I;
  const q = Math.pow(10, dec);
  const R = v => Math.round(v * q) / q;
  const T = (x, y) => [R(m[0] * x + m[2] * y + m[4]), R(m[1] * x + m[3] * y + m[5])];
  const contours = [];
  let cur = null, last = null;
  for (const c of cmds) {
    const v = c[0];
    if (v === 0) { cur = { start: T(c[1], c[2]), segs: [] }; contours.push(cur); last = [c[1], c[2]]; }
    else if (!cur) continue;
    else if (v === 1) { cur.segs.push(['L', T(c[1], c[2])]); last = [c[1], c[2]]; }
    else if (v === 2) { cur.segs.push(['Q', T(c[1], c[2]), T(c[3], c[4])]); last = [c[3], c[4]]; }
    else if (v === 4) { cur.segs.push(['C', T(c[1], c[2]), T(c[3], c[4]), T(c[5], c[6])]); last = [c[5], c[6]]; }
    else if (v === 3) { // conic → cubic
      const w = c[5], k = 4 * w / (3 * (1 + w));
      const p0 = last, p1 = [c[1], c[2]], p2 = [c[3], c[4]];
      cur.segs.push(['C', T(p0[0] + k * (p1[0] - p0[0]), p0[1] + k * (p1[1] - p0[1])), T(p2[0] + k * (p1[0] - p2[0]), p2[1] + k * (p1[1] - p2[1])), T(p2[0], p2[1])]);
      last = p2;
    } else if (v === 5) { cur.closed = true; }
  }
  let d = '', segCount = 0, dropped = 0, kept = 0;
  let pen = [0, 0], first = true, lastCmd = '';
  const out = (cmd, nums) => {
    let s = '';
    if (cmd !== lastCmd || cmd === 'm') { s += cmd; lastCmd = cmd === 'm' ? 'l' : cmd; if (cmd === 'm') lastCmd = 'm!'; }
    for (const nv of nums) {
      const t = fmt(nv, dec);
      if (s.length || d.length) {
        const prev = s.length ? s[s.length - 1] : d[d.length - 1];
        if (t[0] !== '-' && /[\d.]/.test(prev)) s += ' ';
      }
      s += t;
    }
    d += s;
  };
  for (const ct of contours) {
    // area (shoelace over all points) + collapse check
    const pts = [ct.start];
    for (const sg of ct.segs) for (let i = 1; i < sg.length; i++) pts.push(sg[i]);
    let area = 0;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }
    area = Math.abs(area) / 2;
    if (pts.length < 3 || area < minArea) { dropped++; continue; }
    kept++;
    // move
    if (first) { d += 'M' + fmt(ct.start[0], dec) + (ct.start[1] < 0 ? '' : ' ') + fmt(ct.start[1], dec); lastCmd = 'M!'; first = false; }
    else out('m', [ct.start[0] - pen[0], ct.start[1] - pen[1]]);
    pen = ct.start.slice();
    const start = ct.start;
    for (let si = 0; si < ct.segs.length; si++) {
      const sg = ct.segs[si];
      const end = sg[sg.length - 1];
      const dx = end[0] - pen[0], dy = end[1] - pen[1];
      if (sg[0] === 'L') {
        if (dx === 0 && dy === 0) continue;
        // skip final line that returns to start (z closes it)
        if (si === ct.segs.length - 1 && end[0] === start[0] && end[1] === start[1]) { pen = end; continue; }
        if (dy === 0) out('h', [dx]); else if (dx === 0) out('v', [dy]); else out('l', [dx, dy]);
      } else if (sg[0] === 'Q') {
        if (dx === 0 && dy === 0 && sg[1][0] === pen[0] && sg[1][1] === pen[1]) continue;
        out('q', [sg[1][0] - pen[0], sg[1][1] - pen[1], dx, dy]);
      } else {
        if (dx === 0 && dy === 0 && sg[1][0] === pen[0] && sg[1][1] === pen[1] && sg[2][0] === pen[0] && sg[2][1] === pen[1]) continue;
        out('c', [sg[1][0] - pen[0], sg[1][1] - pen[1], sg[2][0] - pen[0], sg[2][1] - pen[1], dx, dy]);
      }
      segCount++;
      pen = end;
    }
    d += 'z'; lastCmd = 'z';
    pen = start.slice();
  }
  return { d, segs: segCount, contours: kept, dropped };
}
VS.serialize = serialize;

/* ---------------- textures ---------------- */
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
VS.rng = mulberry32;

/** Test texture: thin scratches in a 1000×1000 tile. */
function proceduralTexture(seed, density) {
  const rnd = mulberry32(seed || 7);
  const T = 1000, b = [];
  const n = Math.round(60 * (density || 1));
  for (let i = 0; i < n; i++) {
    const x = rnd() * T, y = rnd() * T, ang = rnd() * Math.PI, L = 40 + rnd() * 260;
    const steps = 4 + Math.floor(rnd() * 4);
    let d = `M${x} ${y}`, cx = x, cy = y, a = ang;
    for (let k = 0; k < steps; k++) { a += (rnd() - .5) * .35; cx += Math.cos(a) * L / steps; cy += Math.sin(a) * L / steps; d += `L${cx} ${cy}`; }
    const p = PK.FromSVGString(d);
    p.stroke({ width: 1.2 + rnd() * 3.2, join: PK.StrokeJoin.ROUND, cap: PK.StrokeCap.ROUND });
    p.simplify(); b.push(p);
    if (rnd() < .5) { // specks
      const s = PK.NewPath(), r = .8 + rnd() * 2.5; s.ellipse(rnd() * T, rnd() * T, r, r * (.5 + rnd() * .5), 0, 0, Math.PI * 2, false);
      b.push(s);
    }
  }
  const mask = unionAll(b);
  return clipTile(mask, T, T);
}
function clipTile(mask, w, h) {
  const r = PK.NewPath(); r.rect(0, 0, w, h);
  mask.op(r, PK.PathOp.INTERSECT); r.delete();
  return { mask, w, h };
}
/** Vector texture from an SVG: dark or light regions become the cut mask. */
function svgTexture(svgText, which) {
  const prep = prepare(svgText, {});
  const [x, y, w, h] = prep.vb;
  let area = { dark: 0, light: 0 };
  const parts = prep.groups.map(g => {
    const lum = luminance(g.color);
    const bb = boundsOf(g.path);
    const a = (bb[2] - bb[0]) * (bb[3] - bb[1]);
    const side = lum < 0.5 ? 'dark' : 'light';
    area[side] += a;
    return { side, path: g.path };
  });
  let side = which === 'dark' || which === 'light' ? which : (area.dark <= area.light ? 'dark' : 'light');
  if (!parts.some(p => p.side === side)) side = side === 'dark' ? 'light' : 'dark';
  const mask = unionAll(parts.map(p => { if (p.side === side) return p.path; p.path.delete(); return null; }));
  pkT(mask, [1, 0, 0, 1, -x, -y]);
  const t = clipTile(mask, w, h);
  t.side = side;
  return t;
}
/** Raster texture: threshold + boundary tracing + simplification. data: {width,height,data(RGBA)} */
function rasterTexture(img, which, threshold) {
  const { width: W, height: H, data } = img;
  const thr = threshold == null ? 0.5 : threshold;
  const lum = new Float32Array(W * H);
  let darkCount = 0, opaque = 0;
  for (let i = 0; i < W * H; i++) {
    const a = data[i * 4 + 3] / 255;
    const l = (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255;
    lum[i] = a < 0.5 ? -1 : l; // -1 = transparent
    if (a >= 0.5) { opaque++; if (l < thr) darkCount++; }
  }
  const hasAlpha = opaque < W * H * 0.98;
  let side = which;
  if (side !== 'dark' && side !== 'light') side = hasAlpha ? 'opaque' : (darkCount <= opaque - darkCount ? 'dark' : 'light');
  const inside = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const l = lum[i];
    inside[i] = side === 'opaque' ? (l >= 0 ? 1 : 0) : l < 0 ? 0 : side === 'dark' ? (l < thr ? 1 : 0) : (l >= thr ? 1 : 0);
  }
  const loops = traceLoops(inside, W, H);
  let d = '';
  for (const loop of loops) {
    const simp = rdpClosed(loop, 0.8);
    if (simp.length < 3) continue;
    let a = 0; for (let i = 0; i < simp.length; i++) { const p = simp[i], q2 = simp[(i + 1) % simp.length]; a += p[0] * q2[1] - q2[0] * p[1]; }
    if (Math.abs(a) / 2 < 3) continue;
    d += 'M' + simp.map(p => p[0] + ' ' + p[1]).join('L') + 'Z';
  }
  const mask = d ? PK.FromSVGString(d) : PK.NewPath();
  mask.setFillType(PK.FillType.EVENODD);
  mask.simplify();
  const t = clipTile(mask, W, H);
  t.side = side;
  return t;
}
function traceLoops(inside, W, H) {
  // crack edges with the inside on the right, linked into closed loops (typed arrays: big images fit)
  const at = (x, y) => x >= 0 && y >= 0 && x < W && y < H ? inside[y * W + x] : 0;
  const VW = W + 1;
  let count = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (inside[y * W + x]) count += (!at(x, y - 1)) + (!at(x + 1, y)) + (!at(x, y + 1)) + (!at(x - 1, y));
  const from = new Int32Array(count), to = new Int32Array(count), link = new Int32Array(count), used = new Uint8Array(count);
  const head = new Int32Array(VW * (H + 1)).fill(-1);
  let n = 0;
  const addE = (x0, y0, x1, y1) => { const a = y0 * VW + x0; from[n] = a; to[n] = y1 * VW + x1; link[n] = head[a]; head[a] = n; n++; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!inside[y * W + x]) continue;
    if (!at(x, y - 1)) addE(x, y, x + 1, y);
    if (!at(x + 1, y)) addE(x + 1, y, x + 1, y + 1);
    if (!at(x, y + 1)) addE(x + 1, y + 1, x, y + 1);
    if (!at(x - 1, y)) addE(x, y + 1, x, y);
  }
  const loops = [];
  for (let i = 0; i < n; i++) {
    if (used[i]) continue;
    const loop = [];
    let e = i;
    while (e >= 0 && !used[e]) {
      used[e] = 1;
      const v = from[e]; loop.push([v % VW, (v / VW) | 0]);
      let c = head[to[e]];
      while (c >= 0 && used[c]) c = link[c];
      e = c;
    }
    if (loop.length >= 4) loops.push(loop);
  }
  return loops;
}
function rdp(pts, eps) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let md = 0, mi = -1;
    const [x1, y1] = pts[a], [x2, y2] = pts[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    for (let i = a + 1; i < b; i++) { const dd = Math.abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / L; if (dd > md) { md = dd; mi = i; } }
    if (md > eps && mi > 0) { keep[mi] = 1; stack.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
function rdpClosed(loop, eps) {
  // split at the farthest point from the first to keep shape
  let fi = 0, fd = -1;
  for (let i = 1; i < loop.length; i++) { const d = (loop[i][0] - loop[0][0]) ** 2 + (loop[i][1] - loop[0][1]) ** 2; if (d > fd) { fd = d; fi = i; } }
  const a = rdp(loop.slice(0, fi + 1), eps), b = rdp(loop.slice(fi).concat([loop[0]]), eps);
  return a.slice(0, -1).concat(b.slice(0, -1));
}
VS.proceduralTexture = proceduralTexture; VS.svgTexture = svgTexture; VS.rasterTexture = rasterTexture;

/** Rotate a tile mask by 0/90/180/270 degrees. */
function rotateTile(t, deg) {
  deg = ((deg % 360) + 360) % 360;
  if (!deg) return t;
  const m = t.mask.copy();
  let w = t.w, h = t.h, M;
  if (deg === 90) { M = [0, 1, -1, 0, h, 0]; [w, h] = [h, w]; }
  else if (deg === 180) M = [-1, 0, 0, -1, w, h];
  else { M = [0, -1, 1, 0, 0, w]; [w, h] = [h, w]; }
  pkT(m, M);
  return { mask: m, w, h, side: t.side, rotated: true };
}
VS.rotateTile = rotateTile;

/** Mask covering rect r=[x0,y0,x1,y1] (sheet px) from a tile of size scale*w × scale*h. */
function tiledMask(tile, scale, ox, oy, r) {
  const tw = tile.w * scale, th = tile.h * scale;
  const p = PK.NewPath();
  p.setFillType(tile.mask.getFillType()); // copies never overlap, so the tile's own rule holds
  const i0 = Math.floor((r[0] - ox) / tw), i1 = Math.floor((r[2] - ox) / tw);
  const j0 = Math.floor((r[1] - oy) / th), j1 = Math.floor((r[3] - oy) / th);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) p.addPath(tile.mask, scale, 0, 0, scale, ox + i * tw, oy + j * th);
  const rect = PK.NewPath(); rect.rect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
  p.op(rect, PK.PathOp.INTERSECT); rect.delete();
  return p;
}
VS.tiledMask = tiledMask;


/* ---------------- captions ---------------- */
let FONTS = [];
VS.setFonts = f => { FONTS = f.filter(Boolean); };
function glyphFor(ch) {
  for (const f of FONTS) { const g = f.charToGlyph(ch); if (g && g.index > 0) return { f, g }; }
  return FONTS.length ? { f: FONTS[0], g: FONTS[0].charToGlyph(ch) } : null;
}
function measure(text, size) {
  let w = 0, prev = null;
  for (const ch of text) {
    const r = glyphFor(ch); if (!r) continue;
    if (prev && prev.f === r.f) w += r.f.getKerningValue(prev.g, r.g) * size / r.f.unitsPerEm;
    w += (r.g.advanceWidth || 0) * size / r.f.unitsPerEm; prev = r;
  }
  return w;
}
/** Outlined caption centred on cx with baseline y; shrinks to fit maxW. */
function captionPath(text, cx, y, size, maxW) {
  text = (text || '').trim();
  if (!text || !FONTS.length) return null;
  let w = measure(text, size);
  if (maxW && w > maxW) { size *= maxW / w; w = maxW; }
  let x = cx - w / 2, prev = null, d = '';
  for (const ch of text) {
    const r = glyphFor(ch); if (!r) continue;
    if (prev && prev.f === r.f) x += r.f.getKerningValue(prev.g, r.g) * size / r.f.unitsPerEm;
    d += r.g.getPath(x, y, size).toPathData(3);
    x += (r.g.advanceWidth || 0) * size / r.f.unitsPerEm; prev = r;
  }
  if (!d) return null;
  const p = PK.FromSVGString(d);
  p.setFillType(PK.FillType.WINDING);
  p.simplify();
  return p;
}
VS.captionPath = captionPath; VS.measureText = measure;

/* ---------------- layout ---------------- */
/**
 * items: [{vb:[x,y,w,h]}]. Returns sheet size and a cell per item.
 * p: {cols, cellW, ratio, gap, margin, captions, capSize, capGap, centerLast, fit, minMP, maxMP}
 */
function layout(items, p) {
  const n = items.length;
  const ratio = p.ratio || 1.5;
  let cols = p.cols > 0 ? p.cols : Math.max(1, Math.round(Math.sqrt(n * 1.1)));
  cols = Math.min(cols, Math.max(1, n));
  const rows = Math.max(1, Math.ceil(n / cols));
  const base = { cellW: p.cellW || 600, gap: p.gap ?? 60, margin: p.margin ?? 120, capSize: p.capSize || 40, capGap: p.capGap ?? 18 };
  const dims = k => {
    const cw = base.cellW * k, bh = cw / ratio, gap = base.gap * k, m = base.margin * k;
    const capH = p.captions ? (base.capGap + base.capSize * 1.15) * k : 0;
    const ch = bh + capH;
    return { k, cw, bh, gap, m, capH, ch, W: 2 * m + cols * cw + (cols - 1) * gap, H: 2 * m + rows * ch + (rows - 1) * gap };
  };
  let d = dims(1);
  const mp = d.W * d.H / 1e6;
  if (p.fit !== false) {
    const lo = p.minMP || 16, hi = p.maxMP || 60;
    if (mp < lo) d = dims(Math.sqrt(lo / mp));
    else if (mp > hi) d = dims(Math.sqrt(hi / mp));
  }
  // round the artboard to whole pixels
  const W = Math.ceil(d.W), H = Math.ceil(d.H);
  const cells = [];
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), c = i % cols;
    const inRow = r === rows - 1 ? n - r * cols : cols;
    const shift = p.centerLast !== false && inRow < cols ? (cols - inRow) * (d.cw + d.gap) / 2 : 0;
    const x = d.m + c * (d.cw + d.gap) + shift, y = d.m + r * (d.ch + d.gap);
    const vb = items[i].vb;
    const k = Math.min(d.cw / vb[2], d.bh / vb[3]);
    const fw = vb[2] * k, fh = vb[3] * k;
    const fx = x + (d.cw - fw) / 2, fy = y + (d.bh - fh) / 2;
    cells.push({ x, y, w: d.cw, h: d.bh, fx, fy, fw, fh, k, m: [k, 0, 0, k, fx - vb[0] * k, fy - vb[1] * k],
      capX: x + d.cw / 2, capY: y + d.bh + d.capH * 0.78, capSize: base.capSize * d.k });
  }
  return { W, H, cols, rows, scale: d.k, cells, mp: W * H / 1e6 };
}
VS.layout = layout;

/* ---------------- sheet ---------------- */
function safeId(name, used) {
  let id = String(name || 'item').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 60) || 'item';
  if (!/^[A-Za-z_]/.test(id)) id = '_' + id;
  let k = id, i = 2;
  while (used.has(k)) k = id + '_' + i++;
  used.add(k);
  return k;
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
function gradDef(g, P, id, doc) {
  // collect attributes along the href chain
  const node = g.node;
  const chain = [];
  let cur = node, guard = 0;
  while (cur && guard++ < 6) { chain.push(cur); cur = cur._hrefNode; }
  const attrs = {};
  for (let i = chain.length - 1; i >= 0; i--) Object.assign(attrs, chain[i].attrs);
  const keep = ['x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'fx', 'fy', 'gradientUnits', 'spreadMethod'];
  let a = keep.filter(k => attrs[k] != null).map(k => `${k}="${esc(attrs[k])}"`).join(' ');
  let gt = parseTransform(attrs.gradientTransform);
  if (attrs.gradientUnits === 'userSpaceOnUse') gt = mul(mul(P, g.m), gt);
  if (!isIdent(gt)) a += ` gradientTransform="matrix(${gt.map(v => +v.toFixed(5)).join(' ')})"`;
  const stops = g.stops.map(st => `<stop offset="${+st.o.toFixed(4)}" stop-color="${toHex(st.c)}"/>`).join('');
  return `<${node.tag} id="${id}" ${a}>${stops}</${node.tag}>`;
}
/**
 * Build one sheet.
 * entries: [{id, caption, prep}] (prep from prepare)
 * o: layout params + {dec, minArea, bg, capColor, texture:{tile, scale, ox, oy}, cutCaptions}
 * Returns {svg, report}
 */
function buildSheet(entries, o, progress) {
  const L = layout(entries.map(e => e.prep), o);
  const dec = o.dec ?? 1, minArea = o.minArea ?? 0.5;
  const used = new Set();
  const defs = [];
  const parts = [];
  let segs = 0, paths = 0, dropped = 0, gradCount = 0, cutFail = 0;
  GRID = 0.01;
  const per = [];
  const tex = o.texture && o.texture.tile ? o.texture : null;
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i], c = L.cells[i];
    const gid = safeId(e.caption || e.name || e.id, used);
    let body = '';
    let mask = null;
    if (tex) mask = tiledMask(tex.tile, tex.scale, tex.ox || 0, tex.oy || 0, [c.fx, c.fy, c.fx + c.fw, c.fy + c.fh]);
    let iseg = 0, wide = null;
    // Colours that lie under other colours keep wide holes where they are hidden,
    // so no thin rim of them shows inside scratches of the colour on top.
    if (mask && e.prep.groups.some(g => g.vis)) {
      wide = mask.copy();
      wide.stroke({ width: Math.max(6, c.fw / 120), join: PK.StrokeJoin.ROUND, cap: PK.StrokeCap.ROUND });
      const t = opR(wide, mask, PK.PathOp.UNION);
      if (t) wide = t; else { wide.delete(); wide = null; }
    }
    for (let gi = 0; gi < e.prep.groups.length; gi++) {
      const g = e.prep.groups[gi];
      let res;
      if (mask) {
        let q = g.path.copy(); pkT(q, c.m);
        let done = false;
        if (g.vis && wide) {
          let q2 = q.copy(), v = g.vis.copy(); pkT(v, c.m);
          let t;
          if ((t = opR(q2, wide, PK.PathOp.DIFFERENCE))) { q2 = t;
            if ((t = opR(v, mask, PK.PathOp.DIFFERENCE))) { v = t;
              if ((t = opR(q2, v, PK.PathOp.UNION))) { q2 = t; q.delete(); q = q2; q2 = null; done = true; } } }
          if (q2) q2.delete();
          v.delete();
        }
        if (!done) { const t = opR(q, mask, PK.PathOp.DIFFERENCE); if (t) q = t; else cutFail++; }
        res = serialize(q, I, dec, minArea); q.delete();
      } else res = serialize(g.path, c.m, dec, minArea);
      dropped += res.dropped;
      if (!res.d) continue;
      let fill = g.hex;
      if (g.grad) { const id = 'gr' + (++gradCount); defs.push(gradDef(g.grad, c.m, id)); fill = `url(#${id})`; }
      body += `<path fill="${fill}" fill-rule="evenodd" d="${res.d}"/>`;
      segs += res.segs; iseg += res.segs; paths++;
    }
    if (o.captions && e.caption) {
      const cp = captionPath(e.caption, c.capX, c.capY, c.capSize, c.w);
      if (cp) {
        if (mask && o.cutCaptions) { const mm = tiledMask(tex.tile, tex.scale, tex.ox || 0, tex.oy || 0, boundsOf(cp)); cp.op(mm, PK.PathOp.DIFFERENCE); mm.delete(); }
        const r = serialize(cp, I, dec, 0.05); cp.delete();
        if (r.d) { body += `<path fill="${o.capColor || '#1a1a1a'}" fill-rule="evenodd" d="${r.d}"/>`; segs += r.segs; iseg += r.segs; paths++; }
      }
    }
    if (mask) mask.delete();
    if (wide) wide.delete();
    parts.push(`<g id="${gid}">${body}</g>`);
    per.push({ id: e.id, gid, segs: iseg });
    if (progress) progress(i + 1, entries.length);
  }
  const bg = o.bg && o.bg !== 'none' ? `<rect id="background" width="${L.W}" height="${L.H}" fill="${o.bg}"/>` : '';
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${L.W}" height="${L.H}" viewBox="0 0 ${L.W} ${L.H}">` +
    (defs.length ? `<defs>${defs.join('')}</defs>` : '') + bg + parts.join('\n') + `</svg>\n`;
  return { svg, report: { W: L.W, H: L.H, mp: L.mp, cols: L.cols, rows: L.rows, scale: L.scale, segs, paths, dropped, gradients: gradCount, cutFail, bytes: svg.length, per } };
}
VS.buildSheet = buildSheet;

/** Static checks against Adobe Stock vector rules on the final SVG text. */
function audit(svg, rep) {
  const has = re => re.test(svg);
  const openPaths = (svg.match(/ d="[^"]*"/g) || []).filter(d => !/z"$/i.test(d)).length;
  return [
    { id: 'mp', ok: rep.mp >= 15 && rep.mp <= 65, label: 'Размер артборда 15–65 МП', value: rep.W + '×' + rep.H + ' px, ' + rep.mp.toFixed(1) + ' МП' },
    { id: 'bytes', ok: rep.bytes < 45 * 1024 * 1024, label: 'Файл меньше 45 МБ', value: (rep.bytes / 1048576).toFixed(2) + ' МБ' },
    { id: 'stroke', ok: !has(/\sstroke(-width)?=/), label: 'Нет обводок', value: has(/\sstroke=/) ? 'есть' : 'нет' },
    { id: 'open', ok: openPaths === 0, label: 'Нет открытых контуров', value: openPaths ? openPaths + ' шт.' : 'нет' },
    { id: 'raster', ok: !has(/<image\b/), label: 'Нет растра', value: has(/<image\b/) ? 'есть' : 'нет' },
    { id: 'text', ok: !has(/<text\b/), label: 'Текст в кривых', value: has(/<text\b/) ? 'есть живой текст' : 'да' },
    { id: 'alpha', ok: !has(/opacity=|rgba\(/), label: 'Нет прозрачности', value: has(/opacity=/) ? 'есть' : 'нет' },
    { id: 'origin', ok: true, label: 'Артборд от точки 0,0, RGB', value: 'да' },
  ];
}
VS.audit = audit;

VS.prepare = prepare; VS.flatten = flatten; VS.isEmpty = isEmpty; VS.boundsOf = boundsOf; VS.pkT = pkT; VS.luminance = luminance; VS.blend = blend;

if (typeof module !== 'undefined' && module.exports) module.exports = VS; else root.VS = VS;
})(typeof self !== 'undefined' ? self : this);
