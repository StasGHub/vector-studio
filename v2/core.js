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
  let vb = flat.vb;
  const focus = focusOf(flat.shapes, vb);
  if (opt.smart && opt.smart.ratio > 0) vb = smartFit(flat.shapes, vb, opt.smart.ratio, opt.smart.shape, opt.smart.radius);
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
  return { vb, groups: out, stats: st, stacked: opt.stack !== false, focus, smart: opt.smart || null };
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
  let tail = ''; // last character written (reading d's end would flatten the growing string every time)
  const out = (cmd, nums) => {
    let s = '';
    if (cmd !== lastCmd || cmd === 'm') { s += cmd; lastCmd = cmd === 'm' ? 'l' : cmd; if (cmd === 'm') lastCmd = 'm!'; }
    for (const nv of nums) {
      const t = fmt(nv, dec);
      const prev = s.length ? s[s.length - 1] : tail;
      if (prev && t[0] !== '-' && /[\d.]/.test(prev)) s += ' ';
      s += t;
    }
    if (s.length) { d += s; tail = s[s.length - 1]; }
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
    if (first) { const y0 = fmt(ct.start[1], dec); d += 'M' + fmt(ct.start[0], dec) + (ct.start[1] < 0 ? '' : ' ') + y0; tail = y0[y0.length - 1]; lastCmd = 'M!'; first = false; }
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
    d += 'z'; tail = 'z'; lastCmd = 'z';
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
function tiledMask(tile, scale, ox, oy, r, noClip) {
  const tw = tile.w * scale, th = tile.h * scale;
  const p = PK.NewPath();
  p.setFillType(tile.mask.getFillType()); // copies never overlap, so the tile's own rule holds
  const i0 = Math.floor((r[0] - ox) / tw), i1 = Math.floor((r[2] - ox) / tw);
  const j0 = Math.floor((r[1] - oy) / th), j1 = Math.floor((r[3] - oy) / th);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) p.addPath(tile.mask, scale, 0, 0, scale, ox + i * tw, oy + j * th);
  if (noClip) return p; // only ever cut away: the parts outside r do no harm
  const rect = PK.NewPath(); rect.rect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
  p.op(rect, PK.PathOp.INTERSECT); rect.delete();
  return p;
}
VS.tiledMask = tiledMask;



/* ---------------- stage 3: per-file texture variation and similarity ---------------- */
/** Points of every contour of a path (curves flattened), with the path's fill rule. */
function contoursOf(p, steps) {
  steps = steps || 6;
  const out = [];
  let cur = null, x = 0, y = 0;
  for (const c of p.toCmds()) {
    const v = c[0];
    if (v === 0) { cur = [c[1], c[2]]; out.push(cur); x = c[1]; y = c[2]; continue; }
    if (!cur) continue;
    if (v === 1) { cur.push(c[1], c[2]); x = c[1]; y = c[2]; }
    else if (v === 2 || v === 3) { // quad or conic (approximated as quad: fine for coverage tests)
      for (let i = 1; i <= steps; i++) { const t = i / steps, u = 1 - t; cur.push(u * u * x + 2 * u * t * c[1] + t * t * c[3], u * u * y + 2 * u * t * c[2] + t * t * c[4]); }
      x = c[3]; y = c[4];
    } else if (v === 4) {
      for (let i = 1; i <= steps; i++) { const t = i / steps, u = 1 - t; cur.push(u * u * u * x + 3 * u * u * t * c[1] + 3 * u * t * t * c[3] + t * t * t * c[5], u * u * u * y + 3 * u * u * t * c[2] + 3 * u * t * t * c[4] + t * t * t * c[6]); }
      x = c[5]; y = c[6];
    }
  }
  return out;
}
/** Coverage of path p over rect r on an N×N grid (pixel centres), 1 = inside. */
function rasterize(p, r, N) {
  N = N || 48;
  const img = new Uint8Array(N * N);
  const W = r[2] - r[0], H = r[3] - r[1];
  if (!(W > 0 && H > 0)) return img;
  const evenodd = p.getFillType() === PK.FillType.EVENODD;
  const polys = contoursOf(p, 4);
  for (let j = 0; j < N; j++) {
    const yy = r[1] + (j + 0.5) * H / N;
    const xs = [];
    for (const q of polys) {
      const n = q.length / 2;
      for (let i = 0; i < n; i++) {
        const x1 = q[2 * i], y1 = q[2 * i + 1], k = (i + 1) % n, x2 = q[2 * k], y2 = q[2 * k + 1];
        if ((y1 <= yy) !== (y2 <= yy)) xs.push([x1 + (yy - y1) * (x2 - x1) / (y2 - y1), y2 > y1 ? 1 : -1]);
      }
    }
    if (!xs.length) continue;
    xs.sort((a, b) => a[0] - b[0]);
    let w = 0;
    for (let t = 0; t < xs.length - 1; t++) {
      w = evenodd ? w ^ 1 : w + xs[t][1];
      if (!w) continue;
      const a = Math.max(0, Math.ceil((xs[t][0] - r[0]) * N / W - 0.5)), b = Math.min(N - 1, Math.floor((xs[t + 1][0] - r[0]) * N / W - 0.5));
      for (let i = a; i <= b; i++) img[j * N + i] = 1;
    }
  }
  return img;
}
VS.rasterize = rasterize;
/** Likeness of two texture rasters: both blurred a little, then the cosine of the two. 1 = same marks. */
function iou(a, b) {
  const N = Math.round(Math.sqrt(a.length));
  const blur = img => { const o = new Float32Array(img.length); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0; for (let y = Math.max(0, j - 1); y <= Math.min(N - 1, j + 1); y++) for (let x = Math.max(0, i - 1); x <= Math.min(N - 1, i + 1); x++) s += img[y * N + x]; o[j * N + i] = s; } return o; };
  const A = blur(a), B = blur(b);
  let ab = 0, aa = 0, bb = 0;
  for (let k = 0; k < A.length; k++) { ab += A[k] * B[k]; aa += A[k] * A[k]; bb += B[k] * B[k]; }
  return aa && bb ? ab / Math.sqrt(aa * bb) : 0;
}
VS.iou = iou;
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
VS.hashStr = hashStr;
/** Splits a tile into pieces (an outer contour with its holes), once per tile. */
function tilePieces(tile) {
  if (tile._pieces) return tile._pieces;
  const cmds = tile.mask.toCmds();
  const conts = [];
  let cur = null;
  for (const c of cmds) { if (c[0] === 0) { cur = [c]; conts.push(cur); } else if (cur) cur.push(c); }
  const info = conts.map(cs => {
    const q = PK.FromCmds(cs);
    const pts = contoursOf(q, 3)[0] || [];
    q.delete();
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < pts.length; i += 2) { x0 = Math.min(x0, pts[i]); x1 = Math.max(x1, pts[i]); y0 = Math.min(y0, pts[i + 1]); y1 = Math.max(y1, pts[i + 1]); }
    return { cs, pts, b: [x0, y0, x1, y1], area: (x1 - x0) * (y1 - y0) };
  });
  const inside = (px, py, pts) => { let c = false; for (let i = 0, n = pts.length / 2, j = n - 1; i < n; j = i++) { const xi = pts[2 * i], yi = pts[2 * i + 1], xj = pts[2 * j], yj = pts[2 * j + 1]; if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c; } return c; };
  // nesting depth by containment of the first point; even depth = outer piece
  const parent = info.map(() => -1), depth = info.map(() => 0);
  for (let i = 0; i < info.length; i++) {
    const a = info[i]; if (!a.pts.length) continue;
    let best = -1;
    for (let j = 0; j < info.length; j++) {
      if (i === j) continue; const b = info[j];
      if (b.area <= a.area || a.b[0] < b.b[0] || a.b[2] > b.b[2] || a.b[1] < b.b[1] || a.b[3] > b.b[3]) continue;
      if (inside(a.pts[0], a.pts[1], b.pts)) { depth[i]++; if (best < 0 || info[j].area < info[best].area) best = j; }
    }
    parent[i] = best;
  }
  const pieces = [];
  const owner = info.map(() => -1);
  info.forEach((a, i) => { if (depth[i] % 2 === 0) { owner[i] = pieces.length; pieces.push([i]); } });
  info.forEach((a, i) => { if (depth[i] % 2 === 1 && parent[i] >= 0 && owner[parent[i]] >= 0) pieces[owner[parent[i]]].push(i); });
  tile._pieces = { info, pieces };
  return tile._pieces;
}
/** The tile with a share of its pieces left out (seeded). */
function thinnedTile(tile, rnd, drop) {
  const { info, pieces } = tilePieces(tile);
  const cmds = [];
  for (const pc of pieces) { if (rnd() < drop) continue; for (const i of pc) for (const c of info[i].cs) cmds.push(c); }
  const m = cmds.length ? PK.FromCmds(cmds) : PK.NewPath();
  m.setFillType(tile.mask.getFillType());
  return { mask: m, w: tile.w, h: tile.h, side: tile.side };
}
/**
 * Texture mask over rect r, varied by tex.variant.seed: quarter turn plus a small tilt, mirror,
 * scale 0.85–1.15, a random window of the tile and 10–25 % of its pieces left out.
 */
function variantMask(tex, r) {
  const rnd = mulberry32(tex.variant.seed);
  const rot = Math.floor(rnd() * 4) * 90 + (rnd() - 0.5) * 16;
  const fx = rnd() < 0.5 ? -1 : 1, fy = rnd() < 0.5 ? -1 : 1;
  const sc = tex.scale * (0.85 + rnd() * 0.3);
  const drop = 0.1 + rnd() * 0.15;
  const cx = (r[0] + r[2]) / 2, cy = (r[1] + r[3]) / 2, half = Math.hypot(r[2] - r[0], r[3] - r[1]) / 2 + 2;
  const ox = cx - rnd() * tex.tile.w * sc, oy = cy - rnd() * tex.tile.h * sc;
  const thin = thinnedTile(tex.tile, rnd, drop);
  const p = tiledMask(thin, sc, ox, oy, [cx - half, cy - half, cx + half, cy + half]);
  thin.mask.delete();
  const a = rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  const A = c * fx, B = s * fx, C = -s * fy, D = c * fy;
  pkT(p, [A, B, C, D, cx - (A * cx + C * cy), cy - (B * cx + D * cy)]);
  const rect = PK.NewPath(); rect.rect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
  const out = opR(p, rect, PK.PathOp.INTERSECT) || p; rect.delete();
  return out;
}
VS.variantMask = variantMask;
function maskFor(tex, r) { return tex.variant ? variantMask(tex, r) : tiledMask(tex.tile, tex.scale, tex.ox || 0, tex.oy || 0, r); }
VS.maskFor = maskFor;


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
/** Outlined text with baseline y, centred on x (or starting at x when align is 'left'); shrinks to fit maxW. */
function textPath(text, cx, y, size, maxW, align) {
  text = (text || '').trim();
  if (!text || !FONTS.length) return null;
  let w = measure(text, size);
  if (maxW && w > maxW) { size *= maxW / w; w = maxW; }
  let x = align === 'left' ? cx : cx - w / 2, prev = null, d = '';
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
const captionPath = textPath;
VS.captionPath = textPath; VS.textPath = textPath; VS.measureText = measure;

/* ---------------- stage 4: shapes ---------------- */
/** [id, name, fixed width/height ratio or 0]. The first 20 come from Vector Studio 34.1. */
const CROPS = [
  ['rect', 'Как есть', 0], ['square', 'Квадрат', 1], ['circle', 'Круг', 1], ['oval', 'Овал', 0], ['round', 'Скруглённые углы', 0],
  ['soft', 'Скруглённый квадрат', 1], ['squircle', 'Сквиркл', 1], ['pill', 'Капсула', 0], ['hex', 'Шестиугольник', 1], ['oct', 'Восьмиугольник', 1],
  ['diamond', 'Ромб', 1], ['triangle', 'Треугольник', 1.1547], ['shield', 'Щит', 0.9], ['heart', 'Сердце', 1], ['pin', 'Метка на карте', 0.78],
  ['pennant', 'Вымпел', 0], ['ribbon', 'Лента с вырезом', 0], ['star', 'Звезда', 1], ['bubble', 'Облачко сообщения', 0], ['stamp', 'Почтовая марка', 0],
  ['shield2', 'Гербовый щит', 0.85], ['rosette', 'Розетка с зубцами', 1], ['banner', 'Лента с двумя вырезами', 0], ['arch', 'Арка', 0.8],
  ['drop', 'Капля', 0.75], ['tridown', 'Треугольник вершиной вниз', 1.1547],
];
const SHAPE_RATIO = Object.fromEntries(CROPS.map(s => [s[0], s[2]]));
const normShape = id => id === 'rounded' ? 'round' : (SHAPE_RATIO[id] !== undefined ? id : 'rect');
VS.SHAPES = CROPS; VS.normShape = normShape;
/** SVG path data of a shape in a w×h box at 0,0 (geometry of 34.1 for the old shapes). */
function shapeD(id, w, h, r) {
  const f = n => +n.toFixed(4);
  const P = (...a) => a.map(v => typeof v === 'number' ? f(v) : v).join(' ');
  const poly = ps => 'M' + ps.map(([x, y]) => f(x * w) + ' ' + f(y * h)).join(' L') + ' Z';
  const side = Math.min(w, h);
  switch (id) {
    case 'rect': return P('M', 0, 0, 'H', w, 'V', h, 'H', 0, 'Z');
    case 'circle': case 'oval': return P('M', 0, h / 2, 'A', w / 2, h / 2, 0, 1, 1, w, h / 2, 'A', w / 2, h / 2, 0, 1, 1, 0, h / 2, 'Z');
    case 'square': case 'round': case 'soft': case 'squircle': case 'pill': {
      let a = id === 'pill' ? side / 2 : id === 'squircle' ? side / 2 : id === 'soft' ? Math.min(side / 2, r || side * 0.18) : Math.min(side / 2, r || 0);
      if (a <= 0.01) return P('M', 0, 0, 'H', w, 'V', h, 'H', 0, 'Z');
      const k = id === 'squircle' ? 0.087 : 0.44771525;
      return P('M', a, 0, 'H', w - a, 'C', w - k * a, 0, w, k * a, w, a, 'V', h - a, 'C', w, h - k * a, w - k * a, h, w - a, h, 'H', a, 'C', k * a, h, 0, h - k * a, 0, h - a, 'V', a, 'C', 0, k * a, k * a, 0, a, 0, 'Z');
    }
    case 'hex': return poly([[.5, 0], [1, .25], [1, .75], [.5, 1], [0, .75], [0, .25]]);
    case 'oct': return poly([[.293, 0], [.707, 0], [1, .293], [1, .707], [.707, 1], [.293, 1], [0, .707], [0, .293]]);
    case 'diamond': return poly([[.5, 0], [1, .5], [.5, 1], [0, .5]]);
    case 'triangle': return poly([[.5, 0], [1, 1], [0, 1]]);
    case 'tridown': return poly([[0, 0], [1, 0], [.5, 1]]);
    case 'shield': return P('M', 0, 0, 'H', w, 'V', .39 * h, 'C', w, .69 * h, .83 * w, .865 * h, .5 * w, h, 'C', .17 * w, .865 * h, 0, .69 * h, 0, .39 * h, 'Z');
    case 'shield2': return P('M', 0, 0, 'H', w, 'V', .55 * h, 'C', w, .83 * h, .78 * w, h, .5 * w, h, 'C', .22 * w, h, 0, .83 * h, 0, .55 * h, 'Z');
    case 'heart': return P('M', .5 * w, h, 'C', .4 * w, .87 * h, 0, .63 * h, 0, .30 * h, 'C', 0, .008 * h, .30 * w, -.114 * h, .5 * w, .137 * h, 'C', .70 * w, -.114 * h, w, .008 * h, w, .30 * h, 'C', w, .63 * h, .60 * w, .87 * h, .5 * w, h, 'Z');
    case 'pin': return P('M', w / 2, h, 'C', .398 * w, .9 * h, 0, .615 * h, 0, .39 * h, 'A', w / 2, .39 * h, 0, 0, 1, w, .39 * h, 'C', w, .615 * h, .602 * w, .90 * h, w / 2, h, 'Z');
    case 'pennant': return poly([[0, 0], [1, .5], [0, 1]]);
    case 'ribbon': return poly([[0, 0], [1, 0], [.81, .5], [1, 1], [0, 1]]);
    case 'banner': return poly([[0, 0], [1, 0], [.88, .5], [1, 1], [0, 1], [.12, .5]]);
    case 'star': return poly(Array.from({ length: 10 }, (_, i) => { const a = Math.PI * (i / 5 - .5), rr = i % 2 ? .254 : .5; return [.5 + Math.cos(a) * rr / .951056516, (.5 + Math.sin(a) * rr) / .904508498]; }));
    case 'bubble': { const q = side * .155, v = h * .818; return P('M', q, 0, 'H', w - q, 'Q', w, 0, w, q, 'V', v - q, 'Q', w, v, w - q, v, 'H', w * .424, 'L', w * .196, h, w * .238, v, 'H', q, 'Q', 0, v, 0, v - q, 'V', q, 'Q', 0, 0, q, 0, 'Z'); }
    case 'stamp': {
      let d = 'M0 0';
      for (const [x, y, dx, dy, L] of [[0, 0, 1, 0, w], [w, 0, 0, 1, h], [w, h, -1, 0, w], [0, h, 0, -1, h]]) {
        const count = Math.min(24, Math.max(6, Math.round(9 * L / side))), step = L / count, rr = Math.min(step * .32, side * .036);
        for (let i = 0; i < count; i++) { const mid = (i + .5) * step; d += ' ' + P('L', x + dx * (mid - rr), y + dy * (mid - rr), 'A', rr, rr, 0, 0, 0, x + dx * (mid + rr), y + dy * (mid + rr)); }
        d += ' ' + P('L', x + dx * L, y + dy * L);
      }
      return d + ' Z';
    }
    case 'rosette': {
      const n = 24, pts = [];
      for (let i = 0; i < n * 8; i++) { const a = 2 * Math.PI * i / (n * 8), rr = .5 * (.93 + .07 * Math.cos(n * a)); pts.push([.5 + rr * Math.cos(a), .5 + rr * Math.sin(a)]); }
      return poly(pts);
    }
    case 'arch': { const a = Math.min(w / 2, h); return P('M', 0, h, 'V', a, 'A', w / 2, a, 0, 0, 1, w, a, 'V', h, 'Z'); }
    case 'drop': return P('M', .5 * w, 0, 'C', .62 * w, .2 * h, w, .45 * h, w, .66 * h, 'A', .5 * w, .34 * h, 0, 0, 1, 0, .66 * h, 'C', 0, .45 * h, .38 * w, .2 * h, .5 * w, 0, 'Z');
  }
  return P('M', 0, 0, 'H', w, 'V', h, 'H', 0, 'Z');
}
VS.shapeD = shapeD;
/** Shape outline as a path over box [x,y,w,h]; r = corner radius in px for the rounded ones. */
function shapeOutline(id, box, r) {
  id = normShape(id);
  const [x, y, w, h] = box;
  if (id === 'round' || id === 'square' || id === 'rect') return roundRect(x, y, w, h, id === 'rect' ? 0 : r || 0);
  const p = PK.FromSVGString(shapeD(id, w, h, r));
  p.setFillType(PK.FillType.WINDING);
  if (x || y) p.transform(1, 0, x, 0, 1, y, 0, 0, 1);
  return p;
}
VS.shapeOutline = shapeOutline;

/* ---------------- stage 4: deformations ---------------- */
/** [id, name]: 12 from Vector Studio 34.1 and three new ones. */
const EFFECTS = [['off', 'Без деформации'], ['gentle', 'Лёгкая волна'], ['classic', 'Классическая волна'], ['double', 'Двойная волна'], ['wind', 'Сильный ветер'],
  ['flying', 'Свободный край'], ['up', 'Изгиб вверх'], ['down', 'Изгиб вниз'], ['s', 'S-образный изгиб'], ['perspective', 'Перспектива'], ['fold', 'Складка'],
  ['ribbon', 'Волна ленты'], ['iso', 'Изометрия'], ['bulge', 'Выпуклость'], ['pinch', 'Вогнутость'], ['arc', 'Дуга']];
VS.EFFECTS = EFFECTS;
/** Map of unit coordinates for an effect, fitted back into the unit box. A = box width / height. */
function warpFn(fx, A) {
  const q = (fx.power ?? 50) / 100, rev = !!fx.reverse, pi = Math.PI, tau = 2 * pi, sin = Math.sin, type = fx.type;
  const base = (u, v) => {
    let x = rev ? 1 - u : u, y = v, X = x, Y = y;
    switch (type) {
      case 'gentle': Y += q * (.088 * sin(tau * x) - .18 * (y - .5)); break;
      case 'classic': X += q * .024 * sin(tau * x); Y += q * (-.164 * sin(tau * x + .26) - .335 * (y - .5)); break;
      case 'double': Y += q * (-.116 * sin(2 * tau * x) - .24 * (y - .5)); break;
      case 'wind': X += q * .02 * sin(2 * tau * x); Y += q * ((.085 + .12 * x) * sin(3.6 * pi * x - .24) - (.26 + .166 * x) * (y - .5)); break;
      case 'flying': Y += q * x * (.252 * sin(tau * x + .93) - .52 * (y - .5)); break;
      case 'up': Y += q * (.29 * (2 * x - 1) ** 2 - .29 * y); break;
      case 'down': Y += q * (.29 * (1 - (2 * x - 1) ** 2) - .29 * y); break;
      case 's': Y += q * (.218 * Math.tanh(5 * (x - .5)) - .44 * (y - .5)); break;
      case 'perspective': { const z = 1 + .86 * q * x; X = x * (1 + .86 * q) / z; Y = .5 + (v - .5) / z; break; }
      case 'fold': { const f = x < 1 / 3 ? 3 * x : x < 2 / 3 ? 2 - 3 * x : 3 * x - 2; Y += q * .245 * (f - y); X += q * .058 * (f - x); break; }
      case 'ribbon': X += q * (.11 * (y - x) + .028 * sin(tau * x)); Y += q * (.198 * sin(tau * x + .1) - .42 * (y - .5)); break;
      case 'iso': X += q * (.34 * (y - x)); Y += q * (.5 * (1 - x - y)); break;
      case 'bulge': case 'pinch': {
        const dx = (x - .5) * A, dy = y - .5, R2 = (A * A + 1) / 4, r2 = Math.min(1, (dx * dx + dy * dy) / R2);
        const f = 1 + (type === 'bulge' ? .5 : -.35) * q * (1 - r2) * (1 - r2);
        X = .5 + dx * f / A; Y = .5 + dy * f; break;
      }
      case 'arc': {
        const th = Math.max(1e-3, q * 2.2), Rc = A / th, ang = (x - .5) * th, rad = Rc + (.5 - y);
        X = .5 + rad * sin(ang) / A; Y = .5 + Rc - rad * Math.cos(ang); break;
      }
    }
    return [rev ? 1 - X : X, Y];
  };
  // fit the result back into the box, keeping its proportions
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i <= 24; i++) for (const [u, v] of [[i / 24, 0], [i / 24, 1], [0, i / 24], [1, i / 24], [i / 24, .5]]) {
    const [X, Y] = base(u, v); x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y);
  }
  const s = Math.min(1, 1 / (x1 - x0), 1 / (y1 - y0)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  if (s >= 0.999 && x0 >= -0.001 && y0 >= -0.001 && x1 <= 1.001 && y1 <= 1.001) return base;
  return (u, v) => { const [X, Y] = base(u, v); return [.5 + (X - cx) * s, .5 + (Y - cy) * s]; };
}
VS.warpFn = warpFn;
/** The path bent by fn (unit coordinates of box). Curves are split so the bend stays smooth. */
function warpPath(p, box, fn) {
  const [bx, by, bw, bh] = box, L = Math.max(bw, bh) / 40;
  const out = PK.NewPath(); out.setFillType(p.getFillType());
  const map = (x, y) => { const r = fn((x - bx) / bw, (y - by) / bh); return [bx + r[0] * bw, by + r[1] * bh]; };
  let cx = 0, cy = 0;
  const cubic = (x0, y0, x1, y1, x2, y2, x3, y3) => {
    const len = Math.hypot(x1 - x0, y1 - y0) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(x3 - x2, y3 - y2);
    const n = Math.max(1, Math.min(48, Math.ceil(len / L)));
    let a = [x0, y0, x1, y1, x2, y2, x3, y3];
    for (let i = 0; i < n; i++) {
      const t = 1 / (n - i); // split the rest at t
      const [ax, ay, bx1, by1, cx1, cy1, dx, dy] = a;
      const abx = ax + (bx1 - ax) * t, aby = ay + (by1 - ay) * t, bcx = bx1 + (cx1 - bx1) * t, bcy = by1 + (cy1 - by1) * t, cdx = cx1 + (dx - cx1) * t, cdy = cy1 + (dy - cy1) * t;
      const abcx = abx + (bcx - abx) * t, abcy = aby + (bcy - aby) * t, bcdx = bcx + (cdx - bcx) * t, bcdy = bcy + (cdy - bcy) * t;
      const mx = abcx + (bcdx - abcx) * t, my = abcy + (bcdy - abcy) * t;
      const P1 = map(abx, aby), P2 = map(abcx, abcy), P3 = map(mx, my);
      out.cubicTo(P1[0], P1[1], P2[0], P2[1], P3[0], P3[1]);
      a = [mx, my, bcdx, bcdy, cdx, cdy, dx, dy];
    }
  };
  for (const c of p.toCmds()) {
    const v = c[0];
    if (v === 0) { cx = c[1]; cy = c[2]; const m = map(cx, cy); out.moveTo(m[0], m[1]); }
    else if (v === 1) { cubic(cx, cy, cx + (c[1] - cx) / 3, cy + (c[2] - cy) / 3, cx + 2 * (c[1] - cx) / 3, cy + 2 * (c[2] - cy) / 3, c[1], c[2]); cx = c[1]; cy = c[2]; }
    else if (v === 2) { cubic(cx, cy, cx + 2 / 3 * (c[1] - cx), cy + 2 / 3 * (c[2] - cy), c[3] + 2 / 3 * (c[1] - c[3]), c[4] + 2 / 3 * (c[2] - c[4]), c[3], c[4]); cx = c[3]; cy = c[4]; }
    else if (v === 3) { const k = 4 * c[5] / (3 * (1 + c[5])); cubic(cx, cy, cx + k * (c[1] - cx), cy + k * (c[2] - cy), c[3] + k * (c[1] - c[3]), c[4] + k * (c[2] - c[4]), c[3], c[4]); cx = c[3]; cy = c[4]; }
    else if (v === 4) { cubic(cx, cy, c[1], c[2], c[3], c[4], c[5], c[6]); cx = c[5]; cy = c[6]; }
    else if (v === 5) out.close();
  }
  return out;
}
VS.warpPath = warpPath;

/** Point-in-path test on the flattened contours (PathKit has none). */
function inside(p, cache) {
  const polys = cache || contoursOf(p, 6), eo = p.getFillType() === PK.FillType.EVENODD;
  return (x, y) => {
    let w = 0;
    for (const q of polys) {
      const n = q.length / 2;
      for (let i = 0; i < n; i++) {
        const x1 = q[2 * i], y1 = q[2 * i + 1], k = (i + 1) % n, x2 = q[2 * k], y2 = q[2 * k + 1];
        if ((y1 <= y) !== (y2 <= y)) { const xi = x1 + (y - y1) * (x2 - x1) / (y2 - y1); if (xi > x) w += y2 > y1 ? 1 : -1; }
      }
    }
    return eo ? (w & 1) === 1 : w !== 0;
  };
}
VS.inside = inside;

/* ---------------- stage 4: smart fit ---------------- */
/** Splits painter-ordered shapes into fields (touch the edge, stretch) and symbols (inside, keep proportions). */
function classify(shapes, vb) {
  const [x0, y0, W, H] = vb, eps = 0.004 * Math.max(W, H);
  return shapes.map(s => {
    const b = boundsOf(s.path), bw = b[2] - b[0], bh = b[3] - b[1];
    if (b[0] <= x0 + eps || b[2] >= x0 + W - eps || b[1] <= y0 + eps || b[3] >= y0 + H - eps) return { b, field: true };
    if ((bw > .5 * W || bh > .5 * H) && areaOf(s.path) > .95 * bw * bh) return { b, field: true };
    return { b, field: false };
  });
}
function clusters(info, eps) {
  const idx = info.map((x, i) => x.field ? -1 : i).filter(i => i >= 0);
  const parent = new Map(idx.map(i => [i, i]));
  const find = i => { while (parent.get(i) !== i) { parent.set(i, parent.get(parent.get(i))); i = parent.get(i); } return i; };
  for (let a = 0; a < idx.length; a++) for (let b = a + 1; b < idx.length; b++) {
    const A = info[idx[a]].b, B = info[idx[b]].b;
    if (A[0] - eps < B[2] && B[0] - eps < A[2] && A[1] - eps < B[3] && B[1] - eps < A[3]) parent.set(find(idx[a]), find(idx[b]));
  }
  const groups = new Map();
  for (const i of idx) { const r = find(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(i); }
  return [...groups.values()];
}
/**
 * Re-proportions the artwork to width/height R: fields stretch, every cluster of symbols keeps
 * its proportions around its moved centre and, inside a shape, shrinks and moves in until it fits.
 */
function smartFit(shapes, vb, R, shapeId, radius) {
  const [x0, y0, W, H] = vb, Hn = H, Wn = R * H, sx = Wn / W, sy = 1;
  const info = classify(shapes, vb);
  const T = (s, m) => { pkT(s.path, m); s.m = mul(m, s.m); };
  const stretch = [sx, 0, 0, sy, -x0 * sx, -y0 * sy];
  info.forEach((x, i) => { if (x.field) T(shapes[i], stretch); });
  const sid = normShape(shapeId || 'rect');
  const outline = sid !== 'rect' ? shapeOutline(sid, [0, 0, Wn, Hn], radius) : null;
  const isIn = outline ? inside(outline) : null;
  for (const cl of clusters(info, 0.002 * Math.max(W, H))) {
    let b = null;
    for (const i of cl) { const q = info[i].b; b = b ? [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])] : q.slice(); }
    const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    let s = Math.min(sx, sy), nx = (cx - x0) * sx, ny = (cy - y0) * sy;
    if (outline) {
      // sample points of the cluster outline
      const pts = [];
      for (const i of cl) for (const c of contoursOf(shapes[i].path, 2)) for (let k = 0; k < c.length; k += 2) pts.push(c[k], c[k + 1]);
      const stride = Math.max(1, Math.floor(pts.length / 2 / 160)) * 2;
      const inside = () => { let out = 0, n = 0; for (let k = 0; k < pts.length; k += stride) { n++; if (!isIn(nx + (pts[k] - cx) * s, ny + (pts[k + 1] - cy) * s)) out++; } return n ? out / n : 0; };
      for (let it = 0; it < 14 && inside() > 0.01; it++) { s *= 0.92; nx += (Wn / 2 - nx) * 0.12; ny += (Hn / 2 - ny) * 0.12; }
    }
    const m = [s, 0, 0, s, nx - s * cx, ny - s * cy];
    for (const i of cl) T(shapes[i], m);
  }
  if (outline) outline.delete();
  return [0, 0, Wn, Hn];
}
/** Bounds of the symbols (what the eye looks at), for the smart crop position. */
function focusOf(shapes, vb) {
  let b = null;
  classify(shapes, vb).forEach(x => { if (!x.field) b = b ? [Math.min(b[0], x.b[0]), Math.min(b[1], x.b[1]), Math.max(b[2], x.b[2]), Math.max(b[3], x.b[3])] : x.b.slice(); });
  return b;
}

/* ---------------- stage 4: shape of a sign ---------------- */
/**
 * Finds what a sign really looks like inside its artboard: background colour (the one under all
 * four corners) left out, holes filled, then compared with circle, triangles, diamond, octagon, square.
 */
function detectShape(prep) {
  const vb = prep.vb, r = [vb[0], vb[1], vb[0] + vb[2], vb[1] + vb[3]];
  const ins = Math.min(vb[2], vb[3]) * 0.01;
  const corners = [[r[0] + ins, r[1] + ins], [r[2] - ins, r[1] + ins], [r[0] + ins, r[3] - ins], [r[2] - ins, r[3] - ins]];
  const light = g => g.hex && luminance(parseColor(g.hex)) > 0.85;
  const content = prep.groups.filter(g => { if (!light(g)) return true; const f = inside(g.vis || g.path); return !corners.every(([x, y]) => f(x, y)); });
  if (!content.length) return { shape: 'rect', box: null, score: 0 };
  const u = unionAll(content.map(g => (g.vis || g.path).copy()));
  const fill = (img, N) => { // fill holes: whatever the border cannot reach is inside
    const seen = new Uint8Array(N * N), st = [];
    for (let i = 0; i < N; i++) for (const k of [i, (N - 1) * N + i, i * N, i * N + N - 1]) if (!img[k] && !seen[k]) { seen[k] = 1; st.push(k); }
    while (st.length) { const k = st.pop(), x = k % N, y = (k / N) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= N || Y >= N) continue; const j = Y * N + X; if (!img[j] && !seen[j]) { seen[j] = 1; st.push(j); } } }
    const o = new Uint8Array(N * N); for (let k = 0; k < N * N; k++) o[k] = seen[k] ? 0 : 1; return o;
  };
  const N0 = 96, a = fill(rasterize(u, r, N0), N0);
  let bx0 = N0, by0 = N0, bx1 = -1, by1 = -1;
  for (let k = 0; k < a.length; k++) if (a[k]) { const x = k % N0, y = (k / N0) | 0; bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y); }
  if (bx1 < 0) { u.delete(); return { shape: 'rect', box: null, score: 0 }; }
  const px = vb[2] / N0, py = vb[3] / N0;
  const box = [vb[0] + bx0 * px, vb[1] + by0 * py, (bx1 - bx0 + 1) * px, (by1 - by0 + 1) * py];
  const rb = [box[0], box[1], box[0] + box[2], box[1] + box[3]];
  const N = 64, c = fill(rasterize(u, rb, N), N);
  u.delete();
  let best = 'rect', score = 0;
  for (const id of ['circle', 'triangle', 'tridown', 'diamond', 'oct', 'square']) {
    const t = shapeOutline(id, box, 0), tr = rasterize(t, rb, N); t.delete();
    let i = 0, un = 0; for (let k = 0; k < N * N; k++) { if (tr[k] & c[k]) i++; if (tr[k] | c[k]) un++; }
    const s = un ? i / un : 0;
    if (s > score) { score = s; best = id; }
  }
  // a plain full-artboard picture is not a sign
  const full = box[2] > vb[2] * 0.97 && box[3] > vb[3] * 0.97;
  const asp = box[2] / box[3];
  if (score < 0.86 || (best === 'square' && (full || asp < 0.9 || asp > 1.11))) return { shape: 'rect', box: null, score };
  return { shape: best, box, score };
}
VS.detectShape = detectShape;

/* ---------------- layout ---------------- */
/** Numbers of the style that decide the geometry (all in base px, at cell width 600). */
function styleDims(p) {
  const st = p.style || {};
  const shape = normShape(st.shape || 'rect');
  const fixed = SHAPE_RATIO[shape] || 0;
  const fr = st.frame && st.frame.on ? Math.max(0, +st.frame.width || 0) : 0;
  const card = !!(st.card && st.card.on);
  const pad = card ? Math.max(0, st.card.pad ?? 24) : 0;
  const sh = st.shadow && st.shadow.on ? Math.max(Math.abs(+st.shadow.dx || 0), Math.abs(+st.shadow.dy || 0)) : 0;
  const stk = Math.max(st.sticker && st.sticker.on ? Math.max(0, +st.sticker.width || 0) : 0, p.stickerMax || 0);
  const h = st.header || {};
  const title = h.on ? String(h.title || '').trim() : '', sub = h.on ? String(h.sub || '').trim() : '';
  const tS = h.size || 180, sS = h.subSize || 76;
  const deco = (title || sub) ? (h.deco || 'none') : 'none';
  const decoH = { stripes: 56, parade: 190, wave: 140, frame: 130, confetti: 40 }[deco] || 0;
  const headH = (title ? tS * 1.2 : 0) + (sub ? sS * 1.45 : 0) + (title && h.band === 'line' ? 30 : 0) + decoH;
  return { st, shape, fixed, square: fixed > 0, fr, card, pad, sh, stk, inset: pad + fr + stk + (card ? 0 : sh), head: (title || sub) ? { title, sub, tS, sS, headH, deco, band: h.band || 'none', align: h.align || 'center' } : null };
}
/** Width/height of the cells: the shape's own proportion for fixed shapes, else the format (0 = 3:2 cells, artworks as they are). */
function cellRatio(p, S) { return S.fixed || (p.ratio > 0 ? p.ratio : 1.5); }
/** Proportion of the box an artwork of this shape fills: what the smart fit re-proportions to. */
function targetRatio(p, shapeId) {
  const S = styleDims(p), id = normShape(shapeId || S.shape), g = SHAPE_RATIO[id];
  if (g) return g;
  const cw = p.cellW || 600, bh = cw / cellRatio(p, S), ins = S.inset;
  return Math.max(1, cw - 2 * ins) / Math.max(1, bh - 2 * ins);
}
VS.targetRatio = targetRatio;
const ALIGN = { center: [.5, .5], left: [0, .5], right: [1, .5], top: [.5, 0], bottom: [.5, 1] };
/**
 * items: [{vb:[x,y,w,h], shape?, box?, focus?, mode?}]. Returns sheet size and a cell per item.
 * p: {cols, cellW, ratio (format, 0 = original), mode, align, gap, margin, captions, capSize, capGap, centerLast, fit, minMP, maxMP, style}
 */
function layout(items, p) {
  const n = items.length;
  const S = styleDims(p);
  const ratio = cellRatio(p, S);
  let cols = p.cols > 0 ? p.cols : Math.max(1, Math.round(Math.sqrt(n * 1.1 * (ratio < 1.2 ? 1.5 : 1))));
  cols = Math.min(cols, Math.max(1, n));
  const rows = Math.max(1, Math.ceil(n / cols));
  const base = { cellW: p.cellW || 600, gap: p.gap ?? 60, margin: p.margin ?? 120, capSize: p.capSize || 40, capGap: p.capGap ?? 18 };
  const dims = k => {
    const cw = base.cellW * k, bh = cw / ratio, gap = base.gap * k, m = base.margin * k;
    const capH = p.captions ? (base.capGap + base.capSize * 1.15) * k : 0;
    const ch = bh + capH + (S.card ? S.pad * k : 0);
    let top = m, head = null;
    if (S.head) {
      const hh = S.head.headH * k;
      if (S.head.band === 'band') { const bp = Math.max(m * 0.55, 30 * k); head = { y0: 0, y1: hh + 2 * bp, ty: bp }; top = head.y1 + m * 0.75; }
      else { head = { y0: m, y1: m + hh, ty: m }; top = m + hh + Math.max(gap * 1.3, 50 * k); }
    }
    const W = 2 * m + cols * cw + (cols - 1) * gap;
    return { k, cw, bh, gap, m, capH, ch, top, head, W, H: top + rows * ch + (rows - 1) * gap + m };
  };
  let d = dims(1);
  const mp = d.W * d.H / 1e6;
  if (p.fit !== false) {
    const lo = p.minMP || 16, hi = p.maxMP || 60;
    if (mp < lo) d = dims(Math.sqrt(lo / mp));
    else if (mp > hi) d = dims(Math.sqrt(hi / mp));
    // the header does not scale with the square root exactly: correct once more
    const mp2 = d.W * d.H / 1e6;
    if (mp2 < lo || mp2 > hi) d = dims(d.k * Math.sqrt((mp2 < lo ? lo : hi) / mp2));
  }
  // round the artboard to whole pixels
  const W = Math.ceil(d.W), H = Math.ceil(d.H);
  const cells = [];
  const ins = S.inset * d.k;
  const gmode = p.ratio > 0 ? (p.mode || 'contain') : 'contain';
  for (let i = 0; i < n; i++) {
    const it = items[i];
    const r = Math.floor(i / cols), c = i % cols;
    const inRow = r === rows - 1 ? n - r * cols : cols;
    const shift = p.centerLast !== false && inRow < cols ? (cols - inRow) * (d.cw + d.gap) / 2 : 0;
    const x = d.m + c * (d.cw + d.gap) + shift, y = d.top + r * (d.ch + d.gap);
    const vb = it.box || it.vb;
    const bx = x + ins, by = y + ins, bw = Math.max(1, d.cw - 2 * ins), bb = Math.max(1, d.bh - 2 * ins);
    const shape = normShape(it.shape || S.shape), g = SHAPE_RATIO[shape];
    // box of the shape
    let sb = [bx, by, bw, bb];
    if (g) { const sw = Math.min(bw, bb * g), sh = sw / g; sb = [bx + (bw - sw) / 2, by + (bb - sh) / 2, sw, sh]; }
    let mode = it.mode || gmode;
    if (it.box && mode === 'smart') mode = 'contain';
    if (mode === 'contain' && g) mode = 'cover'; // a fixed shape is always filled
    const al = p.align || 'center';
    let kx, ky, fx, fy, fw, fh;
    if (mode === 'stretch' || mode === 'smart') { kx = sb[2] / vb[2]; ky = sb[3] / vb[3]; fx = sb[0]; fy = sb[1]; fw = sb[2]; fh = sb[3]; }
    else {
      const k = mode === 'cover' ? Math.max(sb[2] / vb[2], sb[3] / vb[3]) : Math.min(sb[2] / vb[2], sb[3] / vb[3]);
      kx = ky = k; fw = vb[2] * k; fh = vb[3] * k;
      let [ax, ay] = ALIGN[al] || ALIGN.center;
      if (al === 'smart' && mode === 'cover' && it.focus) {
        // keep the symbols in view: centre on them, as far as the artwork allows
        const fcx = (it.focus[0] + it.focus[2]) / 2 - vb[0], fcy = (it.focus[1] + it.focus[3]) / 2 - vb[1];
        const ox = Math.min(0, Math.max(sb[2] - fw, sb[2] / 2 - fcx * k)), oy = Math.min(0, Math.max(sb[3] - fh, sb[3] / 2 - fcy * k));
        fx = sb[0] + ox; fy = sb[1] + oy;
      } else { if (al === 'smart') { ax = .5; ay = .5; } fx = sb[0] + (sb[2] - fw) * ax; fy = sb[1] + (sb[3] - fh) * ay; }
    }
    // the shape follows the artwork when it is only contained, else the shape box
    const clipBox = mode === 'contain' ? [fx, fy, fw, fh] : sb;
    const needClip = shape !== 'rect' || mode === 'cover';
    cells.push({ x, y, w: d.cw, h: d.bh, ch: d.ch, fx, fy, fw, fh, k: Math.min(kx, ky), shape, mode, sbox: clipBox, needClip,
      m: [kx, 0, 0, ky, fx - vb[0] * kx, fy - vb[1] * ky],
      capX: x + d.cw / 2, capY: y + d.bh + d.capH * 0.78, capSize: base.capSize * d.k });
  }
  return { W, H, cols, rows, scale: d.k, cells, mp: W * H / 1e6, head: d.head, margin: d.m, style: S };
}
VS.layout = layout;

/* ---------------- sheet ---------------- */
function safeId(name, used) {
  const TR = 'а:a б:b в:v г:h ґ:g д:d е:e є:ye ё:yo ж:zh з:z и:y і:i ї:yi й:y к:k л:l м:m н:n о:o п:p р:r с:s т:t у:u ф:f х:kh ц:ts ч:ch ш:sh щ:shch ы:y э:e ю:yu я:ya';
  const map = safeId.map || (safeId.map = Object.fromEntries(TR.split(' ').map(x => x.split(':'))));
  let id = String(name || 'item').replace(/[\u0400-\u04ff]/g, ch => { const l = ch.toLowerCase(), t = map[l] ?? ''; return ch === l ? t : t.charAt(0).toUpperCase() + t.slice(1); }).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 60) || 'item';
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
/* ---------------- style pieces (all plain filled shapes: no strokes, no transparency) ---------------- */
const KAPPA = 0.5522847498;
function roundRect(x, y, w, h, r) {
  const p = PK.NewPath();
  r = Math.max(0, Math.min(r || 0, w / 2, h / 2));
  if (r <= 0.01) { p.rect(x, y, w, h); return p; }
  const k = KAPPA * r;
  p.moveTo(x + r, y); p.lineTo(x + w - r, y);
  p.cubicTo(x + w - r + k, y, x + w, y + r - k, x + w, y + r); p.lineTo(x + w, y + h - r);
  p.cubicTo(x + w, y + h - r + k, x + w - r + k, y + h, x + w - r, y + h); p.lineTo(x + r, y + h);
  p.cubicTo(x + r - k, y + h, x, y + h - r + k, x, y + h - r); p.lineTo(x, y + r);
  p.cubicTo(x, y + r - k, x + r - k, y, x + r, y);
  p.close();
  return p;
}
VS.roundRect = roundRect;
/** Outline of the whole artwork in its own units (cached on the prepared item). */
function silOf(prep) {
  if (!prep.sil || prep.sil.isDeleted?.()) prep.sil = unionAll(prep.groups.map(g => g.path.copy()));
  return prep.sil;
}
VS.silOf = silOf;
/** Main colours of a set, biggest and most saturated first: used to suggest bright styles. */
function palette(preps) {
  const acc = new Map();
  for (const p of preps) {
    if (!p._areas) {
      const tot = p.vb[2] * p.vb[3] || 1;
      p._areas = p.groups.filter(g => g.hex).map(g => ({ hex: g.hex, a: areaOf(g.vis || g.path) / tot }));
    }
    for (const { hex, a } of p._areas) acc.set(hex, (acc.get(hex) || 0) + a);
  }
  const out = [];
  for (const [hex, a] of acc) {
    const c = parseColor(hex); if (!c) continue;
    const mx = Math.max(c.r, c.g, c.b) / 255, mn = Math.min(c.r, c.g, c.b) / 255;
    const sat = mx ? (mx - mn) / mx : 0;
    out.push({ hex, a, sat, lum: luminance(c) });
  }
  out.sort((x, y) => y.a * (0.25 + y.sat) - x.a * (0.25 + x.sat));
  return out.slice(0, 12);
}
VS.palette = palette;
/** The path pulled in by e on every side: neighbours drawn up to it overlap a little, so no hairline seam shows. */
function shrunk(p, e) {
  const s = p.copy();
  s.stroke({ width: 2 * e, join: PK.StrokeJoin.ROUND, cap: PK.StrokeCap.BUTT });
  s.setFillType(PK.FillType.WINDING);
  const r = opNew(p, s, PK.PathOp.DIFFERENCE); s.delete();
  return r || p.copy();
}
function translated(p, dx, dy) { const q = p.copy(); q.transform(1, 0, dx, 0, 1, dy, 0, 0, 1); return q; }
/** Background: solid, opaque two-colour gradient or a flat pattern, one named group. */
function background(L, bg, S, defs, dec) {
  if (!bg || !bg.kind || bg.kind === 'none') return '';
  const W = L.W, H = L.H, c1 = bg.color || '#ffffff', c2 = bg.color2 || '#e8e8e8';
  if (bg.kind === 'solid') return `<g id="background"><rect width="${W}" height="${H}" fill="${c1}"/></g>`;
  if (bg.kind === 'gradient') {
    const diag = bg.dir === 'diag';
    defs.push(`<linearGradient id="bgGrad" x1="0" y1="0" x2="${diag ? 1 : 0}" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`);
    return `<g id="background"><rect width="${W}" height="${H}" fill="url(#bgGrad)"/></g>`;
  }
  const s = 60 * S * (bg.scale || 1);
  let d = '';
  if (bg.kind === 'dots') {
    const r = s * 0.15, k = KAPPA * r, q = Math.pow(10, dec), R = v => Math.round(v * q) / q;
    const parts = [];
    for (let j = 0, y = s / 2; y + r < H; j++, y += s * 0.866) {
      for (let x = s / 2 + (j % 2 ? s / 2 : 0); x + r < W; x += s) {
        const X = R(x - r), Y = R(y);
        parts.push(`M${X} ${Y}c0 ${fmt(-k, dec)} ${fmt(r - k, dec)} ${fmt(-r, dec)} ${fmt(r, dec)} ${fmt(-r, dec)}s${fmt(r, dec)} ${fmt(r - k, dec)} ${fmt(r, dec)} ${fmt(r, dec)}s${fmt(k - r, dec)} ${fmt(r, dec)} ${fmt(-r, dec)} ${fmt(r, dec)}s${fmt(-r, dec)} ${fmt(k - r, dec)} ${fmt(-r, dec)} ${fmt(-r, dec)}z`);
      }
    }
    d = parts.join('');
  } else {
    const p = PK.NewPath();
    if (bg.kind === 'stripes') {
      const w = s * 0.36;
      for (let t = -H; t < W + s; t += s) { p.moveTo(t, 0); p.lineTo(t + w, 0); p.lineTo(t + w + H, H); p.lineTo(t + H, H); p.close(); }
    } else if (bg.kind === 'grid') {
      const w = Math.max(1, s * 0.06);
      for (let y = s; y < H; y += s) p.rect(0, y - w / 2, W, w);
      for (let x = s; x < W; x += s) p.rect(x - w / 2, 0, w, H);
    }
    p.setFillType(PK.FillType.WINDING);
    const box = PK.NewPath(); box.rect(0, 0, W, H);
    const r = opR(p, box, PK.PathOp.INTERSECT) || p;
    box.delete();
    d = serialize(r, I, dec, 0).d; r.delete();
  }
  return `<g id="background"><rect width="${W}" height="${H}" fill="${c1}"/>` + (d ? `<path fill="${c2}" fill-rule="evenodd" d="${d}"/>` : '') + `</g>`;
}
/** Sheet title and subtitle in curves, with an optional band or accent line. */
/** Colours of the set for decorations: bright ones first, never more than five. */
function decoColors(preps) {
  const pal = palette(preps);
  const bright = pal.filter(c => c.sat > 0.25 && c.lum > 0.05 && c.lum < 0.92).map(c => c.hex);
  const rest = pal.map(c => c.hex).filter(h => !bright.includes(h));
  const out = bright.concat(rest).slice(0, 5);
  return out.length ? out : ['#1d3557', '#e63946', '#f1c453'];
}
/**
 * Sheet header: title, subtitle, accent and an optional decoration made from the set itself
 * (its colours, or small copies of its artworks).
 */
function header(L, o, count, dec, entries) {
  const H = L.head, S = L.style.head, h = (o.style && o.style.header) || {};
  if (!H || !S) return { svg: '', segs: 0 };
  const k = L.scale, m = L.margin, W = L.W;
  const fill = s => String(s).replace(/\{n\}/g, count);
  const left = S.align === 'left';
  const x = left ? m : W / 2, maxW = W - 2 * m;
  const deco = S.deco || 'none';
  const cols = deco !== 'none' ? decoColors((entries || []).map(e => e.prep)) : [];
  let y = H.ty + (deco === 'frame' ? 65 * k : 0), body = '', segs = 0, text = '';
  const rect = (rx, ry, rw, rh, c, r) => `<rect x="${fmt(rx, dec)}" y="${fmt(ry, dec)}" width="${fmt(rw, dec)}" height="${fmt(rh, dec)}"${r ? ` rx="${fmt(r, dec)}"` : ''} fill="${c}"/>`;
  const path = (p, c) => { const r = serialize(p, I, dec, 0.05); p.delete(); if (!r.d) return ''; segs += r.segs; return `<path fill="${c}" fill-rule="evenodd" d="${r.d}"/>`; };
  if (S.band === 'band') body += `<rect width="${W}" height="${Math.ceil(H.y1)}" fill="${h.bandColor || '#1d3557'}"/>`;
  const put = (t, size, color) => {
    const p = textPath(fill(t), x, y + size * 0.95, size, maxW, left ? 'left' : 'center');
    y += size * 1.2;
    if (!p) return null;
    const b = boundsOf(p);
    text += path(p, color);
    return b;
  };
  let tb = null, sb = null;
  if (S.title) tb = put(S.title, S.tS * k, h.color || '#1a1a1a');
  if (S.title && S.band === 'line') {
    const lw = Math.max(120 * k, tb ? (tb[2] - tb[0]) * 0.35 : 0), lh = 8 * k;
    const lx = left ? x : W / 2 - lw / 2;
    text += rect(lx, y + 6 * k, lw, lh, h.bandColor || '#e63946');
    y += 30 * k;
  }
  if (S.sub) { y += S.sS * k * 0.12; sb = put(S.sub, S.sS * k, h.subColor || h.color || '#555555'); }
  const tbx = [tb, sb].filter(Boolean).reduce((a, b) => a ? [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])] : b.slice(), null);
  const rnd = mulberry32(hashStr(String(S.title) + count));
  if (deco === 'stripes') {
    // a ribbon of the set's colours under the text
    const bw = Math.min(maxW, Math.max(600 * k, tbx ? (tbx[2] - tbx[0]) * 0.8 : 600 * k)), bh = 22 * k, bx = left ? x : W / 2 - bw / 2, by = y + 18 * k;
    const seg = bw / cols.length;
    cols.forEach((c, i) => { body += rect(bx + i * seg, by, seg + (i < cols.length - 1 ? 0.6 : 0), bh, c, 0); });
  } else if (deco === 'wave') {
    // waves of the set's colours along the bottom of the header
    const y0 = S.band === 'band' ? H.y1 - 120 * k : y + 34 * k, amp = 20 * k, band = 28 * k;
    cols.slice(0, 4).forEach((c, i) => {
      const p = PK.NewPath(), yy = y0 + i * band, n = 8, step = W / n;
      p.moveTo(0, yy);
      for (let j = 0; j < n; j++) { const xa = j * step, ph = i * 0.7; p.cubicTo(xa + step / 3, yy - amp * Math.cos(ph), xa + 2 * step / 3, yy + amp * Math.cos(ph), xa + step, yy); }
      p.lineTo(W, yy + band + 0.8); p.lineTo(0, yy + band + 0.8); p.close();
      body += path(p, c);
    });
  } else if (deco === 'frame' && tbx) {
    const pad = 70 * k, fx = (left ? x : (tbx[0] + tbx[2]) / 2 - Math.min(maxW, tbx[2] - tbx[0] + 2 * pad) / 2) - (left ? pad : 0);
    const fw = Math.min(maxW + (left ? pad : 0), tbx[2] - tbx[0] + 2 * pad), fy = tbx[1] - pad * 0.9, fh = tbx[3] - tbx[1] + pad * 1.8;
    const outer = roundRect(fx, fy, fw, fh, 24 * k), inner = roundRect(fx + 8 * k, fy + 8 * k, fw - 16 * k, fh - 16 * k, 18 * k);
    const ring = opNew(outer, inner, PK.PathOp.DIFFERENCE); outer.delete(); inner.delete();
    if (ring) body += path(ring, cols[0]);
    const o2 = roundRect(fx + 16 * k, fy + 16 * k, fw - 32 * k, fh - 32 * k, 14 * k), i2 = roundRect(fx + 20 * k, fy + 20 * k, fw - 40 * k, fh - 40 * k, 11 * k);
    const ring2 = opNew(o2, i2, PK.PathOp.DIFFERENCE); o2.delete(); i2.delete();
    if (ring2) body += path(ring2, cols[1] || cols[0]);
  } else if ((deco === 'confetti' || deco === 'blocks') && tbx) {
    // shapes in the set's colours around the title, never over it
    const y0 = H.y0 + 10 * k, y1 = H.y1 - 10 * k, n = deco === 'confetti' ? 46 : 10;
    const kinds = ['circle', 'diamond', 'star', 'triangle', 'square'];
    const placed = [];
    for (let t = 0, made = 0; t < n * 30 && made < n; t++) {
      const sz = (deco === 'confetti' ? 18 + rnd() * 34 : 60 + rnd() * 50) * k;
      let px, py;
      if (deco === 'blocks') { const side = made % 2 ? 1 : -1; px = (side < 0 ? tbx[0] - 60 * k - rnd() * 260 * k : tbx[2] + 60 * k + rnd() * 260 * k); py = y0 + rnd() * (y1 - y0 - sz); }
      else { px = m * 0.3 + rnd() * (W - m * 0.6 - sz); py = y0 + rnd() * (y1 - y0 - sz); }
      const bb = [px, py, px + sz, py + sz];
      if (px < 0 || px + sz > W || (bb[0] < tbx[2] + 30 * k && bb[2] > tbx[0] - 30 * k && bb[1] < tbx[3] + 20 * k && bb[3] > tbx[1] - 20 * k)) continue;
      if (placed.some(q => bb[0] < q[2] + 6 * k && bb[2] > q[0] - 6 * k && bb[1] < q[3] + 6 * k && bb[3] > q[1] - 6 * k)) continue;
      placed.push(bb);
      const id = kinds[Math.floor(rnd() * kinds.length)], sp = shapeOutline(id, [px, py, sz, id === 'triangle' ? sz * 0.87 : sz], sz * 0.2);
      if (rnd() < 0.5 && id !== 'circle') { const a = (rnd() - 0.5) * 0.8, c = Math.cos(a), si = Math.sin(a), cx = px + sz / 2, cy = py + sz / 2; sp.transform(c, -si, cx - c * cx + si * cy, si, c, cy - si * cx - c * cy, 0, 0, 1); }
      body += path(sp, cols[made % cols.length]);
      made++;
    }
  } else if (deco === 'parade' && entries && entries.length) {
    // small round copies of the set's own artworks in a row under the text
    const D = 120 * k, gap = 26 * k, nMax = Math.max(1, Math.floor((maxW + gap) / (D + gap)));
    const pick = entries.length <= nMax ? entries : Array.from({ length: nMax }, (_, i) => entries[Math.floor(i * entries.length / nMax)]);
    const total = pick.length * D + (pick.length - 1) * gap;
    let px = left ? x : W / 2 - total / 2;
    const py = y + 30 * k;
    for (const e of pick) {
      const vb = e.prep.vb, sc = Math.max(D / vb[2], D / vb[3]);
      const m2 = [sc, 0, 0, sc, px + D / 2 - (vb[0] + vb[2] / 2) * sc, py + D / 2 - (vb[1] + vb[3] / 2) * sc];
      const circ = shapeOutline('circle', [px, py, D, D]);
      const ring = shapeOutline('circle', [px - 5 * k, py - 5 * k, D + 10 * k, D + 10 * k]);
      body += path(ring, h.bandColor && S.band === 'band' ? '#ffffff' : (cols[0] || '#ffffff'));
      for (const g of e.prep.groups) {
        if (!g.hex) continue;
        const q = g.path.copy(); pkT(q, m2);
        const t = opR(q, circ, PK.PathOp.INTERSECT);
        if (t) body += path(t, g.hex); else q.delete();
      }
      circ.delete();
      px += D + gap;
    }
  }
  return { svg: `<g id="header">${body}${text}</g>`, segs };
}
/**
 * Build one sheet.
 * entries: [{id, caption, prep}] (prep from prepare)
 * o: layout params + {dec, minArea, bg, capColor, texture:{tile, scale, ox, oy}, cutCaptions, style}
 * Returns {svg, report}
 */
/* ---------------- stage 5: drawn looks, glow and wear (flat fills only) ---------------- */
/** The path widened by e on every side. */
function grow(p, e) {
  const s = p.copy(); s.stroke({ width: 2 * e, join: PK.StrokeJoin.ROUND, cap: PK.StrokeCap.ROUND }); s.setFillType(PK.FillType.WINDING);
  const r = opNew(s, p, PK.PathOp.UNION); s.delete();
  return r || p.copy();
}
/** Closed polygons (flat x,y lists) as one path. */
function polysPath(polys, rule) {
  const p = PK.NewPath();
  for (const pts of polys) {
    if (!pts || pts.length < 6) continue;
    p.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) p.lineTo(pts[i], pts[i + 1]);
    p.close();
  }
  p.setFillType(rule ?? PK.FillType.WINDING);
  return p;
}
/** Smooth value noise, periodic on [0,1). */
function noiseLoop(rnd, knots) {
  const v = Array.from({ length: knots }, () => rnd() * 2 - 1);
  return t => { const x = (t - Math.floor(t)) * knots, i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return v[i % knots] * (1 - u) + v[(i + 1) % knots] * u; };
}
/** Points spaced evenly along a closed polyline. */
function resampleLoop(c, L, m) {
  const n = c.length / 2, out = new Array(2 * m);
  let seg = 0, segStart = 0, segLen = Math.hypot(c[2 % c.length] - c[0], c[3 % c.length] - c[1]);
  for (let k = 0; k < m; k++) {
    const d = k * L / m;
    while (segStart + segLen < d && seg < n - 1) { segStart += segLen; seg++; const j = (seg + 1) % n; segLen = Math.hypot(c[2 * j] - c[2 * seg], c[2 * j + 1] - c[2 * seg + 1]); }
    const j = (seg + 1) % n, f = segLen ? (d - segStart) / segLen : 0;
    out[2 * k] = c[2 * seg] + (c[2 * j] - c[2 * seg]) * f; out[2 * k + 1] = c[2 * seg + 1] + (c[2 * j + 1] - c[2 * seg + 1]) * f;
  }
  return out;
}
const perimeter = c => { let L = 0; const n = c.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n; L += Math.hypot(c[2 * j] - c[2 * i], c[2 * j + 1] - c[2 * i + 1]); } return L; };
/** Hand-drawn edge: every contour moved along its normal by smooth noise (amp px, bumps about wave px apart). */
function rough(p, amp, wave, rnd, minD) {
  if (!(amp > 0)) return p.copy();
  const out = [], sp = Math.max(1.5, Math.min(wave / 4, 5));
  // original commands per contour: contours left alone keep their curves
  const cmds = p.toCmds(), orig = [];
  for (const cm of cmds) { if (cm[0] === 0) orig.push([]); if (orig.length) orig[orig.length - 1].push(cm); }
  const keep = [];
  let ci = -1;
  for (const c of contoursOf(p, 8)) {
    ci++;
    let n = c.length / 2;
    if (n > 1 && c[0] === c[2 * n - 2] && c[1] === c[2 * n - 1]) n--; // closing point
    if (n < 3) { if (orig[ci]) keep.push(orig[ci]); continue; }
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < n; i++) { const x = c[2 * i], y = c[2 * i + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const diag = Math.hypot(x1 - x0, y1 - y0);
    if (diag < Math.max(wave * 0.8, minD || 0) || n > 600) { keep.push(orig[ci]); continue; } // small or intricate details keep their shape
    { let P = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n; P += Math.hypot(c[2 * j] - c[2 * i], c[2 * j + 1] - c[2 * i + 1]); } if (n > 0.3 * P / sp + 40) { keep.push(orig[ci]); continue; } }
    // keep every vertex (fine detail stays), add points only along long edges
    const pts = [], at = [];
    let L = 0;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, ax = c[2 * i], ay = c[2 * i + 1], bx = c[2 * j], by = c[2 * j + 1];
      const d = Math.hypot(bx - ax, by - ay), m = Math.max(1, Math.ceil(d / sp));
      for (let k = 0; k < m; k++) { pts.push(ax + (bx - ax) * k / m, ay + (by - ay) * k / m); at.push(L + d * k / m); }
      L += d;
    }
    const m = at.length, a = Math.min(amp, diag / 25);
    const n1 = noiseLoop(rnd, Math.max(3, Math.round(L / wave))), n2 = noiseLoop(rnd, Math.max(5, Math.round(L / (wave * 0.3))));
    const q = new Array(2 * m);
    for (let k = 0; k < m; k++) {
      const k0 = (k - 1 + m) % m, k1 = (k + 1) % m;
      let tx = pts[2 * k1] - pts[2 * k0], ty = pts[2 * k1 + 1] - pts[2 * k0 + 1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const u = at[k] / L, d = a * (n1(u) * 0.75 + n2(u) * 0.25);
      q[2 * k] = pts[2 * k] - ty * d; q[2 * k + 1] = pts[2 * k + 1] + tx * d;
    }
    out.push(q);
  }
  const r = polysPath(out, p.getFillType());
  if (keep.length) { const k = PK.FromCmds(keep.flat()); if (k) { r.addPath(k); k.delete(); } }
  if (out.length) { try { r.simplify(); } catch (e) {} }
  return r;
}
VS.rough = rough;
/** A tapered band along a polyline (pts flat), width w at the middle. */
function band(pts, w, taper) {
  const n = pts.length / 2; if (n < 2) return null;
  const L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
    let tx = pts[2 * b] - pts[2 * a], ty = pts[2 * b + 1] - pts[2 * a + 1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
    const f = taper === false ? 1 : Math.min(1, 0.15 + 3 * Math.min(i, n - 1 - i) / (n - 1));
    const hw = (Array.isArray(w) ? w[i] : w) * f / 2;
    L.push(pts[2 * i] - ty * hw, pts[2 * i + 1] + tx * hw); R.unshift(pts[2 * i] + ty * hw, pts[2 * i + 1] - tx * hw);
  }
  for (let i = 0; i < R.length; i += 2) L.push(R[i], R[i + 1]);
  return L;
}
/** A wobbly line from (x,y) heading ang: steps of len px, turning up to turn rad each. */
function walk(rnd, x, y, ang, steps, len, turn) {
  const pts = [x, y];
  for (let i = 0; i < steps; i++) { ang += (rnd() - 0.5) * 2 * turn; x += Math.cos(ang) * len; y += Math.sin(ang) * len; pts.push(x, y); }
  return pts;
}
/** An irregular blob: r with ragged radius, k corners. */
function blob(rnd, x, y, r, k, rag) {
  const pts = [], a0 = rnd() * Math.PI * 2;
  for (let i = 0; i < k; i++) { const a = a0 + i / k * Math.PI * 2 + (rnd() - 0.5) * 0.5 / k * 6; const rr = r * (1 - rag + rag * 2 * rnd()); pts.push(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  return pts;
}
/** Points along the edges of a path, every step px, with outward-ish normals. */
function edgePoints(p, step, minLen) {
  const out = [];
  for (const c of contoursOf(p, 6)) {
    if (c.length < 6) continue;
    const L = perimeter(c); if (L < minLen) continue;
    const m = Math.max(4, Math.round(L / step)), pts = resampleLoop(c, L, m);
    for (let k = 0; k < m; k++) {
      const k0 = (k - 1 + m) % m, k1 = (k + 1) % m;
      let tx = pts[2 * k1] - pts[2 * k0], ty = pts[2 * k1 + 1] - pts[2 * k0 + 1]; const tl = Math.hypot(tx, ty) || 1;
      out.push([pts[2 * k], pts[2 * k + 1], ty / tl, -tx / tl, k / m]);
    }
  }
  return out;
}
/** Closed polygons pushed out by d along their vertex normals (no path operations; fine for bands and blobs). */
function inflate(pts, d) {
  const n = pts.length / 2; if (n < 3) return pts;
  let A = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n; A += pts[2 * i] * pts[2 * j + 1] - pts[2 * j] * pts[2 * i + 1]; }
  const sg = A > 0 ? 1 : -1, out = new Array(2 * n);
  for (let i = 0; i < n; i++) {
    const h = (i - 1 + n) % n, j = (i + 1) % n;
    let ax = pts[2 * i] - pts[2 * h], ay = pts[2 * i + 1] - pts[2 * h + 1], bx = pts[2 * j] - pts[2 * i], by = pts[2 * j + 1] - pts[2 * i + 1];
    const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1; ax /= la; ay /= la; bx /= lb; by /= lb;
    let nx = (ay + by) * sg, ny = -(ax + bx) * sg; const ln = Math.hypot(nx, ny);
    if (ln < 1e-6) { nx = ay * sg; ny = -ax * sg; } else { nx /= ln; ny /= ln; }
    const cosh = Math.max(0.35, nx * ay * sg - ny * ax * sg);
    out[2 * i] = pts[2 * i] + nx * d / cosh; out[2 * i + 1] = pts[2 * i + 1] + ny * d / cosh;
  }
  return out;
}
const WEAR = ['cracks', 'scratches', 'edges', 'dust', 'chips', 'peel', 'grunge'];
/**
 * Realistic wear as a cut mask over box b around the shape `on` (its edges matter for worn edges, chips, peel).
 * k: scale against a 600 px cell; s: strength 1–3.
 */
function wearMask(kind, s, b, on, k, rnd, wideBy) {
  s = Math.max(1, Math.min(3, Math.round(s || 2)));
  const polys = [];
  const W = b[2] - b[0], H = b[3] - b[1], rx = () => b[0] + rnd() * W, ry = () => b[1] + rnd() * H;
  const area = W * H / (600 * 400 * k * k);
  const edges = () => on ? edgePoints(on, 5 * k, 40 * k) : [];
  const pick = (E) => E[Math.floor(rnd() * E.length)];
  const cracks = (n) => {
    const E = edges();
    const one = (x, y, ang, len, w0, depth) => {
      const steps = Math.max(3, Math.round(len / (9 * k)));
      const pts = walk(rnd, x, y, ang, steps, len / steps, 0.45);
      const ws = []; for (let i = 0; i <= steps; i++) ws.push(Math.max(0.35 * k, w0 * (1 - i / (steps + 1)) * (0.7 + rnd() * 0.6)));
      polys.push(band(pts, ws, false));
      if (depth < 2) for (let i = 2; i < steps; i++) if (rnd() < 0.22) {
        const a2 = Math.atan2(pts[2 * i + 1] - pts[2 * i - 1], pts[2 * i] - pts[2 * i - 2]) + (rnd() < 0.5 ? -1 : 1) * (0.4 + rnd() * 0.6);
        one(pts[2 * i], pts[2 * i + 1], a2, len * (0.25 + rnd() * 0.35), ws[i] * 0.8, depth + 1);
      }
    };
    for (let i = 0; i < n; i++) {
      let x, y, ang;
      if (E.length && rnd() < 0.75) { const e = pick(E); x = e[0]; y = e[1]; ang = Math.atan2(-e[3], -e[2]) + (rnd() - 0.5) * 1.2; }
      else { x = rx(); y = ry(); ang = rnd() * Math.PI * 2; }
      one(x, y, ang, (110 + rnd() * 230) * k, (2.6 + rnd() * 2.4) * k, 0);
    }
  };
  const scratches = (n) => {
    const main = rnd() * Math.PI;
    for (let i = 0; i < n; i++) {
      const ang = rnd() < 0.7 ? main + (rnd() - 0.5) * 0.5 : rnd() * Math.PI, len = (60 + rnd() * 420) * k;
      const steps = Math.max(3, Math.round(len / (25 * k)));
      const x = rx() - Math.cos(ang) * len / 2, y = ry() - Math.sin(ang) * len / 2;
      polys.push(band(walk(rnd, x, y, ang, steps, len / steps, 0.05), (0.5 + rnd() * 1.3) * k));
      if (rnd() < 0.3) { // a parallel twin, as left by one stroke of grit
        const o = (2 + rnd() * 4) * k;
        polys.push(band(walk(rnd, x - Math.sin(ang) * o, y + Math.cos(ang) * o, ang, steps, len / steps * 0.7, 0.05), (0.4 + rnd() * 0.6) * k));
      }
    }
  };
  const specks = (n, r0, r1, where) => {
    for (let i = 0; i < n; i++) {
      let x, y; if (where && where.length && rnd() < 0.8) { const e = pick(where); const d = rnd() * 14 * k; x = e[0] - e[2] * d; y = e[1] - e[3] * d; } else { x = rx(); y = ry(); }
      polys.push(blob(rnd, x, y, (r0 + rnd() * (r1 - r0)) * k, 5 + Math.floor(rnd() * 3), 0.45));
    }
  };
  const wornEdges = (lvl) => {
    const E = edges(); if (!E.length) return;
    const nz = noiseLoop(rnd, 23), nz2 = noiseLoop(rnd, 61), th = [0.45, 0.3, 0.15][lvl - 1];
    for (let i = 0; i < E.length; i++) {
      const e = E[i], v = nz(e[4]) * 0.65 + nz2(e[4]) * 0.35;
      if (v > th) { const r = (2 + (v - th) * 30) * k; polys.push(blob(rnd, e[0] + e[2] * r * 0.3, e[1] + e[3] * r * 0.3, r, 7, 0.5)); }
    }
    specks(Math.round([40, 90, 160][lvl - 1] * area), 0.5, 2, E);
  };
  const chips = (n) => {
    const E = edges();
    for (let i = 0; i < n; i++) {
      let x, y; if (E.length && rnd() < 0.7) { const e = pick(E); x = e[0] - e[2] * rnd() * 4 * k; y = e[1] - e[3] * rnd() * 4 * k; } else { x = rx(); y = ry(); }
      const r = (4 + rnd() * 15) * k; polys.push(blob(rnd, x, y, r, 4 + Math.floor(rnd() * 3), 0.35));
      if (rnd() < 0.5) polys.push(blob(rnd, x + (rnd() - .5) * r * 3, y + (rnd() - .5) * r * 3, r * 0.3, 4, 0.3));
    }
  };
  const peel = (n) => {
    const E = edges();
    for (let i = 0; i < n; i++) {
      let x, y; if (E.length && rnd() < 0.6) { const e = pick(E); x = e[0] - e[2] * 15 * k; y = e[1] - e[3] * 15 * k; } else { x = rx(); y = ry(); }
      const r = (18 + rnd() * 50) * k, m = 26, nz = noiseLoop(rnd, 7), nz2 = noiseLoop(rnd, 19), pts = [];
      for (let j = 0; j < m; j++) { const a = j / m * Math.PI * 2, rr = r * (0.7 + 0.25 * nz(j / m) + 0.12 * nz2(j / m) + (rnd() < 0.15 ? -0.2 * rnd() : 0)); pts.push(x + Math.cos(a) * rr, y + Math.sin(a) * rr * (0.6 + 0.4 * Math.abs(Math.sin(a + i)))); }
      polys.push(pts);
      for (let j = 0, f = 3 + Math.floor(rnd() * 6); j < f; j++) { const a = rnd() * Math.PI * 2, d = r * (1.05 + rnd() * 0.6); polys.push(blob(rnd, x + Math.cos(a) * d, y + Math.sin(a) * d, (1.5 + rnd() * 6) * k, 5, 0.4)); }
    }
  };
  const n = (a, b, c) => Math.max(1, Math.round([a, b, c][s - 1] * Math.max(0.3, area)));
  if (kind === 'cracks') cracks(n(4, 8, 14));
  else if (kind === 'scratches') scratches(n(10, 20, 36));
  else if (kind === 'edges') wornEdges(s);
  else if (kind === 'dust') { specks(n(160, 360, 700), 0.5, 2.2); for (let i = 0, h = n(2, 5, 9); i < h; i++) { const len = (10 + rnd() * 30) * k; polys.push(band(walk(rnd, rx(), ry(), rnd() * 6.3, 6, len / 6, 0.5), 0.6 * k)); } }
  else if (kind === 'chips') chips(n(12, 26, 46));
  else if (kind === 'peel') peel(n(3, 6, 10));
  else if (kind === 'grunge') { wornEdges(s); scratches(n(6, 12, 20)); specks(n(80, 180, 340), 0.5, 1.8); if (s > 1) chips(n(0, 5, 10)); }
  const m = polysPath(polys);
  try { m.simplify(); } catch (e) {}
  if (!(wideBy > 0)) return m;
  // the same marks a little wider, for colours that lie under other colours
  const w = polysPath(polys.filter(Boolean).map(p => inflate(p, wideBy)));
  try { w.simplify(); } catch (e) {}
  return [m, w];
}
VS.wearMask = wearMask; VS.WEAR = WEAR;
/** Paper grain for crayon: short slanted dashes in a 400×400 tile (cached by seed and density). */
const toothCache = new Map();
function toothTile(seed, dens, wide) {
  const key = seed + '|' + dens + '|' + (wide || 0);
  if (toothCache.has(key)) return toothCache.get(key);
  const rnd = mulberry32(seed), T = 400, polys = [];
  const n = Math.round(380 * dens);
  for (let i = 0; i < n; i++) {
    const x = rnd() * T, y = rnd() * T, len = 3 + rnd() * 9, w = 0.8 + rnd() * 1.8, a = -0.75 + (rnd() - 0.5) * 0.6;
    const c = Math.cos(a) * len / 2, s = Math.sin(a) * len / 2, nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2;
    const pg = [x - c, y - s, x - c * 0.3 + nx, y - s * 0.3 + ny, x + c * 0.4 + nx * 0.8, y + s * 0.4 + ny * 0.8, x + c, y + s, x + c * 0.3 - nx, y + s * 0.3 - ny, x - c * 0.4 - nx * 0.8, y - s * 0.4 - ny * 0.8];
    polys.push(wide ? inflate(pg, wide) : pg);
  }
  const m = polysPath(polys); try { m.simplify(); } catch (e) {}
  const t = clipTile(m, T, T);
  if (toothCache.size > 12) { const [k0, v0] = toothCache.entries().next().value; v0.mask.delete(); toothCache.delete(k0); }
  toothCache.set(key, t);
  return t;
}
/**
 * Paper grain for crayon drawn on top, without path operations: short slanted dashes over box b,
 * kept only where every corner lies inside `inside` (a coverage raster of the shape, grown by `grow` cells).
 */
function paperSpecks(seed, dens, b, inside, k, grow) {
  const N = 220, W = b[2] - b[0], H = b[3] - b[1];
  let img = rasterize(inside, b, N);
  for (let g = 0; g < (grow || 0); g++) { // grow the covered area by one cell each round
    const o = img.slice();
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (!img[j * N + i] && ((i && img[j * N + i - 1]) || (i < N - 1 && img[j * N + i + 1]) || (j && img[(j - 1) * N + i]) || (j < N - 1 && img[(j + 1) * N + i]))) o[j * N + i] = 1;
    img = o;
  }
  const at = (x, y) => { const i = Math.floor((x - b[0]) / W * N), j = Math.floor((y - b[1]) / H * N); return i >= 0 && j >= 0 && i < N && j < N && img[j * N + i]; };
  const rnd = mulberry32(seed), polys = [], n = Math.round(380 * dens * W * H / (160000 * k * k));
  for (let t = 0; t < n; t++) {
    const x = b[0] + rnd() * W, y = b[1] + rnd() * H, len = (3 + rnd() * 9) * k, w = (0.8 + rnd() * 1.8) * k, a = -0.75 + (rnd() - 0.5) * 0.6;
    const c = Math.cos(a) * len / 2, s = Math.sin(a) * len / 2, nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2;
    const pg = [x - c, y - s, x - c * 0.3 + nx, y - s * 0.3 + ny, x + c * 0.4 + nx * 0.8, y + s * 0.4 + ny * 0.8, x + c, y + s, x + c * 0.3 - nx, y + s * 0.3 - ny, x - c * 0.4 - nx * 0.8, y - s * 0.4 - ny * 0.8];
    let ok = true; for (let i = 0; i < pg.length && ok; i += 2) ok = at(pg[i], pg[i + 1]);
    if (ok) polys.push(pg);
  }
  return polysPath(polys);
}
/** Hatching over box b: broken, slightly wavy strokes at angle ang, gap px apart. */
function hatch(b, ang, gap, w, rnd) {
  const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, R = Math.hypot(b[2] - b[0], b[3] - b[1]) / 2 + gap;
  const ca = Math.cos(ang), sa = Math.sin(ang), polys = [];
  for (let s = -R; s <= R; s += gap * (0.8 + rnd() * 0.4)) {
    let t = -R - rnd() * R * 0.3;
    while (t < R) {
      const t1 = Math.min(R + gap, t + R * (0.35 + rnd() * 1.1)), seg = Math.max(2, Math.round((t1 - t) / 28));
      const off = s + (rnd() - 0.5) * gap * 0.3, pts = [];
      for (let k = 0; k <= seg; k++) { const tt = t + (t1 - t) * k / seg, o = off + (rnd() - 0.5) * gap * 0.15; pts.push(cx + ca * tt - sa * o, cy + sa * tt + ca * o); }
      polys.push(band(pts, w * (0.6 + rnd() * 0.7)));
      t = t1 + gap * (0.6 + rnd() * 2.5);
    }
  }
  return polysPath(polys);
}
/** Only the contours of a path whose bounds reach minD across (curves kept): fine details are left out. */
function bigContours(p, minD, maxCmds) {
  const out = []; let cur = null, bb = null;
  const flush = () => { if (cur && bb && Math.hypot(bb[2] - bb[0], bb[3] - bb[1]) >= minD && !(cur.length > maxCmds)) out.push(...cur); };
  for (const c of p.toCmds()) {
    if (c[0] === 0) { flush(); cur = []; bb = [Infinity, Infinity, -Infinity, -Infinity]; }
    if (!cur) continue;
    cur.push(c);
    const n = c[0] === 3 ? 5 : c.length; // a conic's last number is its weight
    for (let i = 1; i + 1 < n; i += 2) { const x = c[i], y = c[i + 1]; if (x < bb[0]) bb[0] = x; if (y < bb[1]) bb[1] = y; if (x > bb[2]) bb[2] = x; if (y > bb[3]) bb[3] = y; }
  }
  flush();
  const r = out.length ? PK.FromCmds(out) : PK.NewPath();
  r.setFillType(p.getFillType());
  return r;
}
/**
 * Hatching inside a shape without path operations: each line is cut where it crosses the
 * shape's (flattened) edges, using the shape's fill rule, then broken into slightly wavy dashes.
 */
function hatchIn(shape, ang, gap, w, rnd) {
  const ca = Math.cos(ang), sa = Math.sin(ang), even = shape.getFillType() === PK.FillType.EVENODD;
  // rotate so hatch lines run along x
  const cs = contoursOf(shape, 6).map(c => { const r = new Float64Array(c.length); for (let i = 0; i < c.length; i += 2) { r[i] = c[i] * ca + c[i + 1] * sa; r[i + 1] = -c[i] * sa + c[i + 1] * ca; } return r; });
  let y0 = Infinity, y1 = -Infinity;
  for (const c of cs) for (let i = 1; i < c.length; i += 2) { if (c[i] < y0) y0 = c[i]; if (c[i] > y1) y1 = c[i]; }
  const polys = [];
  const back = (x, y) => [x * ca - y * sa, x * sa + y * ca];
  for (let y = y0 + gap * rnd(); y < y1; y += gap * (0.8 + rnd() * 0.4)) {
    const xs = [];
    for (const c of cs) {
      const n = c.length / 2;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, ay = c[2 * i + 1], by = c[2 * j + 1];
        if ((ay <= y) === (by <= y)) continue;
        const t = (y - ay) / (by - ay);
        xs.push([c[2 * i] + t * (c[2 * j] - c[2 * i]), by > ay ? 1 : -1]);
      }
    }
    if (xs.length < 2) continue;
    xs.sort((p, q) => p[0] - q[0]);
    let wn = 0;
    for (let i = 0; i < xs.length - 1; i++) {
      wn += xs[i][1];
      const inside = even ? (i % 2 === 0) : wn !== 0;
      if (!inside) continue;
      const xa = xs[i][0] + w * 0.6, xb = xs[i + 1][0] - w * 0.6;
      if (xb - xa < gap * 1.2) continue; // slivers between fine details stay plain
      let x = xa - rnd() * gap * 2;
      while (x < xb) {
        const len = gap * (4 + rnd() * 14), e0 = Math.max(xa, x), e1 = Math.min(xb, x + len);
        if (e1 - e0 > w * 2) {
          const seg = Math.max(1, Math.round((e1 - e0) / (gap * 2))), pts = [];
          const o = (rnd() - 0.5) * gap * 0.25;
          for (let k = 0; k <= seg; k++) pts.push(...back(e0 + (e1 - e0) * k / seg, y + o + (rnd() - 0.5) * gap * 0.12));
          polys.push(band(pts, w * (0.65 + rnd() * 0.6)));
        }
        x += len + gap * (0.4 + rnd() * 2.2);
      }
    }
  }
  return polysPath(polys);
}
/** Long brush streaks over box b (for the paint look), mostly along angle ang. */
function streaks(b, ang, k, rnd, n) {
  const W = b[2] - b[0], H = b[3] - b[1], polys = [];
  for (let i = 0; i < n; i++) {
    const a = ang + (rnd() - 0.5) * 0.25, len = (40 + rnd() * 220) * k, steps = Math.max(3, Math.round(len / (18 * k)));
    const x = b[0] + rnd() * W - Math.cos(a) * len / 2, y = b[1] + rnd() * H - Math.sin(a) * len / 2;
    const pts = walk(rnd, x, y, a, steps, len / steps, 0.06), ws = [];
    const w0 = (2 + rnd() * 7) * k; for (let j = 0; j <= steps; j++) ws.push(w0 * (0.6 + 0.4 * Math.sin(Math.PI * j / steps)) * (0.8 + rnd() * 0.4));
    polys.push(band(pts, ws));
  }
  const m = polysPath(polys); try { m.simplify(); } catch (e) {}
  return m;
}
const mixC = (a, b, f) => ({ r: a.r * f + b.r * (1 - f), g: a.g * f + b.g * (1 - f), b: a.b * f + b.b * (1 - f), a: 1 });
const FX_WHITE = { r: 255, g: 255, b: 255 }, FX_BLACK = { r: 0, g: 0, b: 0 }, NEON_DARK = { r: 14, g: 16, b: 26 };
/** The look of one item: global effects with the item's own choices over them; null when nothing is on. */
function fxOf(o, ov) {
  const g = o.fx || {};
  const draw = ov.draw ? (ov.draw === 'none' ? 'none' : ov.draw) : (g.draw || 'none');
  const wear = ov.wear ? (ov.wear === 'none' ? 'none' : ov.wear) : (g.wear || 'none');
  const F = { draw, drawBase: g.drawBase || 'same', wear, pow: +g.pow || 2, wearPow: +g.wearPow || 2, layers: g.layers || 'same', outline: g.outline || 'none', outW: +g.outW || 6,
    outColor: g.outColor || '', glow: g.glow || 'none', glowColor: g.glowColor || '', glowSize: +g.glowSize || 36, seed: (+g.seed || 1) * 7919 };
  if (F.draw === 'none' && F.wear === 'none' && F.outline === 'none' && F.glow === 'none') return null;
  return F;
}
VS.fxOf = fxOf;
const DRAW = { pencil: { amp: 1.1, wave: 16 }, crayon: { amp: 2.0, wave: 9 }, paint: { amp: 3.4, wave: 38 } };

function buildSheet(entries, o, progress) {
  const L = layout(entries.map(e => ({ vb: e.prep.vb, shape: e.ov && e.ov.shape, box: e.ov && e.ov.box, focus: e.prep.focus, mode: e.ov && e.ov.mode })), o);
  const dec = o.dec ?? 1, minArea = o.minArea ?? 0.5;
  const used = new Set(['background', 'header']);
  const defs = [];
  const parts = [];
  let segs = 0, paths = 0, dropped = 0, gradCount = 0, cutFail = 0;
  GRID = 0.01;
  const per = [];
  const tex = o.texture && o.texture.tile ? o.texture : null;
  const S = L.style, st = S.st, K = L.scale;
  const frameOn = S.fr > 0, shadowOn = S.sh > 0 || !!(st.shadow && st.shadow.on);
  const SEAM = 0.6; // px of overlap between touching style pieces and the artwork
  const sdx = shadowOn ? (+st.shadow.dx || 0) * K : 0, sdy = shadowOn ? (+st.shadow.dy || 0) * K : 0;
  let bend = null; // {box, fn} while the pieces of a bent artwork are written
  const emit = (p, fill, m, area) => {
    let r;
    if (bend) { const q = p.copy(); pkT(q, m || I); const w = warpPath(q, bend.box, bend.fn); q.delete(); r = serialize(w, I, dec, area ?? minArea); w.delete(); }
    else r = serialize(p, m || I, dec, area ?? minArea);
    dropped += r.dropped;
    if (!r.d) return '';
    segs += r.segs; paths++;
    return `<path fill="${fill}" fill-rule="evenodd" d="${r.d}"/>`;
  };
  const gSticker = st.sticker && st.sticker.on ? st.sticker : null;
  const bgStyle = st.bg && st.bg.kind ? st.bg : (o.bg && o.bg !== 'none' ? { kind: 'solid', color: o.bg } : null);
  // the colour right under the artworks: glow fades into it
  const bgUnder = (S.card ? parseColor(st.card.color || '#ffffff') : null) ||
    (bgStyle && (bgStyle.kind === 'solid' || bgStyle.kind === 'gradient') ? parseColor(bgStyle.color || '#ffffff') : null) ||
    (bgStyle && bgStyle.kind !== 'none' ? parseColor(bgStyle.color || '#ffffff') : null) || FX_WHITE;
  const gWarp = o.warp && o.warp.type && o.warp.type !== 'off' ? o.warp : null;
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i], c = L.cells[i], ov = e.ov || {};
    const gid = safeId(e.caption || e.name || e.id, used);
    const seg0 = segs;
    let body = '';
    // crop shape
    const radius = (c.shape === 'round' ? (st.radius ?? 36) : (st.radius ?? 0)) * K;
    let clip = c.needClip ? shapeOutline(c.shape, c.sbox, radius) : null;
    // sticker under the artwork, frame around it, shadow under both
    const stk = ov.sticker === false ? null : ov.sticker === true ? (gSticker || { on: true, width: 14, color: '#ffffff' }) : gSticker;
    const fx = ov.warp ? (ov.warp.type === 'off' ? null : ov.warp) : gWarp;
    let sil = null, outer = null, ring = null, sticker = null;
    if (frameOn || stk || (shadowOn && !S.card)) {
      sil = silOf(e.prep).copy(); pkT(sil, c.m);
      if (clip) sil = opR(sil, clip, PK.PathOp.INTERSECT) || sil;
      if (frameOn) {
        const st2 = sil.copy();
        st2.stroke({ width: 2 * S.fr * K, join: c.shape === 'rect' ? PK.StrokeJoin.MITER : PK.StrokeJoin.ROUND, cap: PK.StrokeCap.BUTT, miter_limit: 4 });
        st2.setFillType(PK.FillType.WINDING);
        outer = opNew(st2, sil, PK.PathOp.UNION); st2.delete();
        if (outer) { const inner = shrunk(sil, SEAM); ring = opNew(outer, inner, PK.PathOp.DIFFERENCE); inner.delete(); }
      }
      if (stk) {
        // die-cut outline: grown twice as far, then pulled back, so small notches close up
        const t = Math.max(1, (+stk.width || 14) * K), base = outer || sil;
        const g = base.copy(); g.stroke({ width: 4 * t, join: PK.StrokeJoin.ROUND, cap: PK.StrokeCap.ROUND }); g.setFillType(PK.FillType.WINDING);
        const grown = opNew(g, base, PK.PathOp.UNION); g.delete();
        if (grown) { sticker = shrunk(grown, t); grown.delete(); }
      }
    }
    // stage 5 look of this artwork
    const F = fxOf(o, ov), kk = c.fw / 600;
    const fseed = F ? (F.seed ^ hashStr(String(e.id || e.name || i))) >>> 0 : 0, frnd = F ? mulberry32(fseed) : null;
    if (F && !sil && (F.glow !== 'none' || F.outline === 'sil' || F.wear !== 'none' || F.draw === 'crayon')) {
      sil = silOf(e.prep).copy(); pkT(sil, c.m);
      if (clip) sil = opR(sil, clip, PK.PathOp.INTERSECT) || sil;
    }
    // card and its shadow (the card itself is never bent)
    if (S.card) {
      const cardP = roundRect(c.x, c.y, c.w, c.ch, (st.card.radius ?? 24) * K);
      if (shadowOn) { const sp = translated(cardP, sdx, sdy), inner = shrunk(cardP, SEAM); const t = opR(sp, inner, PK.PathOp.DIFFERENCE); inner.delete(); if (t) body += emit(t, st.shadow.color || '#1a1a1a'); (t || sp).delete(); }
      body += emit(cardP, st.card.color || '#ffffff'); cardP.delete();
    }
    if (fx) { const bx = c.sbox; bend = { box: bx, fn: warpFn(fx, bx[2] / bx[3]) }; }
    if (!S.card && shadowOn && sil) {
      const base = sticker || outer || sil;
      const sp = translated(base, sdx, sdy), inner = shrunk(base, SEAM); const t = opR(sp, inner, PK.PathOp.DIFFERENCE); inner.delete();
      if (t) body += emit(t, st.shadow.color || '#1a1a1a'); (t || sp).delete();
    }
    // glow: solid rings fading from the glow colour into the background, widest first
    const neon = F && F.glow === 'neon';
    if (F && F.glow !== 'none' && sil) {
      // the brightest colour that covers a real part of the artwork, so a white flag still glows
      const pal = palette([e.prep]).filter(x => x.a > 0.04).sort((x, y) => y.sat * (0.4 + y.lum) - x.sat * (0.4 + x.lum));
      const dom = parseColor((pal[0] && pal[0].sat > 0.15 ? pal[0].hex : null) || '#ffc629');
      const gc = parseColor(F.glowColor) || dom;
      const base = sticker || outer || sil, n = 6, G = Math.max(2, Math.min(F.glowSize * kk, c.fw * 0.12));
      for (let s = n; s >= 1; s--) {
        const gp = grow(base, G * s / n), f = 0.1 + 0.7 * Math.pow((n - s) / (n - 1), 1.3);
        body += emit(gp, toHex(mixC(gc, bgUnder, f))); gp.delete();
      }
    }
    // texture mask over the shown part
    let mask = null;
    const area = sticker || outer || sil || clip;
    const mb = area ? boundsOf(area) : [c.fx, c.fy, c.fx + c.fw, c.fy + c.fh];
    if (tex) mask = maskFor(tex, mb);
    const look = mask && o.maskRaster ? rasterize(mask, mb, o.maskRaster) : null;
    // crayon on every colour alike: paper grain shows through all of them
    const toothOf = (lay, b, wide, dens) => tiledMask(toothTile(F.seed + lay * 131, dens || [0.55, 0.9, 1.35][Math.max(1, Math.min(3, Math.round(F.pow))) - 1], wide), kk, c.fx, c.fy, b, true);
    const allCrayon = F && F.draw === 'crayon' && F.layers === 'same' && (!F.drawBase || F.drawBase === 'same' || F.drawBase === 'crayon');
    let wide = null;
    // Colours that lie under other colours keep wide holes where they are hidden,
    // so no thin rim of them shows inside scratches of the colour on top.
    if (mask && e.prep.groups.some(g => g.vis)) {
      wide = mask.copy();
      wide.stroke({ width: Math.max(6, c.fw / 120), join: PK.StrokeJoin.ROUND, cap: PK.StrokeCap.ROUND });
      const t = opR(wide, mask, PK.PathOp.UNION);
      if (t) wide = t; else { wide.delete(); wide = null; }
    }
    // wear: one cut for every colour (wider where a colour is hidden), or per colour below
    let wearM = null;
    if (F && F.wear !== 'none') {
      const layered = e.prep.groups.some(g => g.vis);
      if (F.layers === 'same' && layered) {
        const [m, w] = wearMask(F.wear, F.wearPow, mb, sil, kk, frnd, Math.max(3, c.fw / 240));
        wearM = m;
        if (mask) { const t = opR(mask, m, PK.PathOp.UNION); if (t) mask = t; else cutFail++; } else mask = m.copy();
        if (wide) { const t = opR(wide, w, PK.PathOp.UNION); if (t) wide = t; else cutFail++; w.delete(); } else wide = w;
      } else {
        wearM = wearMask(F.wear, F.wearPow, mb, sil, kk, frnd);
        if (F.layers === 'same') { if (mask) { const t = opR(mask, wearM, PK.PathOp.UNION); if (t) mask = t; else cutFail++; } else mask = wearM.copy(); }
      }
    }
    if (sticker) {
      let sp = sticker.copy();
      const inner = shrunk(outer || sil, SEAM), t0 = opR(sp, inner, PK.PathOp.DIFFERENCE); inner.delete(); if (t0) sp = t0;
      if (mask) { const t = opR(sp, mask, PK.PathOp.DIFFERENCE); if (t) sp = t; else cutFail++; }
      body += emit(sp, stk.color || '#ffffff'); sp.delete();
    }
    const tubes = [];
    for (let gi = 0; gi < e.prep.groups.length; gi++) {
      const g = e.prep.groups[gi];
      const gc = g.color || parseColor(g.hex) || FX_BLACK;
      const look = !F ? 'none' : (gi === 0 && F.drawBase && F.drawBase !== 'same' ? F.drawBase : F.draw);
      let q = null;
      if (mask || clip || F) {
        q = g.path.copy(); pkT(q, c.m);
        if (clip) { const t = opR(q, clip, PK.PathOp.INTERSECT); if (t) q = t; else cutFail++; }
      }
      // per-colour line: taken from the clean shape (big contours only), drawn with its own wobble
      const edgeSrc = F && F.outline === 'each' && !g.grad ? bigContours(q, 30 * kk, 160) : null;
      if (look !== 'none' && DRAW[look]) { const d = DRAW[look], r = rough(q, d.amp * (0.55 + 0.3 * F.pow) * kk, d.wave * kk, frnd, 80 * kk); q.delete(); q = r; }
      // the part of this colour that shows (lower colours are hidden under upper ones)
      let shown = null;
      const shownOf = () => {
        if (shown) return shown;
        if (g.vis) { shown = g.vis.copy(); pkT(shown, c.m); if (clip) shown = opR(shown, clip, PK.PathOp.INTERSECT) || shown; }
        else shown = q.copy();
        return shown;
      };
      if (mask) {
        let done = false;
        if (g.vis && wide) {
          let q2 = q.copy(), v = g.vis.copy(); pkT(v, c.m);
          if (clip) v = opR(v, clip, PK.PathOp.INTERSECT) || v;
          if (look !== 'none') v = opR(v, q, PK.PathOp.INTERSECT) || v; // keep the drawn edge
          let t;
          if ((t = opR(q2, wide, PK.PathOp.DIFFERENCE))) { q2 = t;
            if ((t = opR(v, mask, PK.PathOp.DIFFERENCE))) { v = t;
              if ((t = opR(q2, v, PK.PathOp.UNION))) { q2 = t; q.delete(); q = q2; q2 = null; done = true; } } }
          if (q2) q2.delete();
          v.delete();
        }
        if (!done) { const t = opR(q, mask, PK.PathOp.DIFFERENCE); if (t) q = t; else cutFail++; }
      }
      if (wearM && F.layers !== 'same') {
        // 'top': the bottom colour stays whole and shows through; 'each': every colour has its own wear
        const own = F.layers === 'each' ? wearMask(F.wear, F.wearPow, mb, q, kk, mulberry32((fseed + (gi + 1) * 977) >>> 0)) : (gi === 0 ? null : wearM.copy());
        if (own) { const t = opR(q, own, PK.PathOp.DIFFERENCE); if (t) q = t; else cutFail++; own.delete(); }
      }
      if (look === 'crayon' && !allCrayon) {
        let t = toothOf(F.layers === 'each' ? gi + 1 : 0, boundsOf(q)); const sh = shownOf();
        const ti = opR(t, sh, PK.PathOp.INTERSECT);
        if (ti) { t = ti; const u = opR(q, t, PK.PathOp.DIFFERENCE); if (u) q = u; else cutFail++; }
        t.delete(); if (shown) { shown.delete(); shown = null; }
      }
      let fill = g.hex;
      if (g.grad) { const id = 'gr' + (++gradCount); defs.push(gradDef(g.grad, c.m, id)); fill = `url(#${id})`; }
      const flat = !g.grad;
      if (neon && flat) fill = toHex(mixC(gc, NEON_DARK, 0.28));
      if (look === 'pencil' && flat) fill = toHex(mixC(gc, bgUnder, 0.2 + 0.08 * F.pow));
      body += q ? emit(q, fill) : emit(g.path, fill, c.m);
      if (F && q && flat && !neon) {
        const pw = Math.max(1, Math.min(3, Math.round(F.pow)));
        if (look === 'pencil') {
          const sh = shownOf(), ang = 0.85 + (F.layers === 'same' ? 0 : gi * 0.6);
          const h = hatchIn(sh, ang, (8 - 1.6 * pw) * kk, 1.5 * kk, frnd);
          body += emit(h, g.hex, I, 0.05); h.delete();
          if (pw > 1) { // cross-hatching, darker, for strong pencil
            const h2 = hatchIn(sh, ang + 1.25, (13 - 2.5 * pw) * kk, 1.1 * kk, frnd);
            body += emit(h2, toHex(mixC(gc, FX_BLACK, 0.85)), I, 0.05); h2.delete();
          }
          const ed = bigContours(q, 40 * kk); ed.stroke({ width: 1.5 * kk, join: PK.StrokeJoin.ROUND, cap: PK.StrokeCap.ROUND }); ed.setFillType(PK.FillType.WINDING);
          body += emit(ed, toHex(mixC(gc, FX_BLACK, 0.75)), I, 0.05); ed.delete();
        } else if (look === 'paint') {
          const sh = shownOf(), b = boundsOf(sh), ang = (frnd() - 0.5) * 0.5 + (F.layers === 'same' ? 0 : gi * 0.4);
          const n = Math.round((5 + 6 * pw) * Math.max(0.3, (b[2] - b[0]) * (b[3] - b[1]) / (360000 * kk * kk)));
          for (const [mix, to] of [[0.8, FX_WHITE], [0.84, FX_BLACK]]) {
            let st2 = streaks(b, ang, kk, frnd, n); const t = opR(st2, sh, PK.PathOp.INTERSECT);
            if (t) { st2 = t; body += emit(st2, toHex(mixC(gc, to, mix)), I, 0.05); }
            st2.delete();
          }
        }
        if (F.outline === 'each') {
          const d = DRAW[look] || DRAW.crayon, ed = rough(edgeSrc, d.amp * 0.9 * kk, d.wave * kk, frnd, 30 * kk);
          ed.stroke({ width: F.outW * 0.45 * kk, join: PK.StrokeJoin.ROUND, cap: PK.StrokeCap.ROUND }); ed.setFillType(PK.FillType.WINDING);
          body += emit(ed, toHex(parseColor(F.outColor) || mixC(gc, FX_BLACK, 0.5))); ed.delete();
        }
      }
      if (neon && flat && q) tubes.push([shownOf().copy(), gc]);
      if (shown) shown.delete();
      if (edgeSrc) edgeSrc.delete();
      if (q) q.delete();
    }
    // neon tubes along the edges of every colour, a bright core inside each
    if (tubes.length) {
      const tw = Math.max(2, 11 * kk * F.glowSize / 36);
      for (const [sh, gc] of tubes) {
        for (const [w, mix] of [[tw, 0.85], [tw * 0.38, 0.3]]) {
          let t = sh.copy(); t.stroke({ width: w, join: PK.StrokeJoin.ROUND, cap: PK.StrokeCap.ROUND }); t.setFillType(PK.FillType.WINDING);
          if (clip) t = opR(t, clip, PK.PathOp.INTERSECT) || t;
          body += emit(t, toHex(mixC(gc, FX_WHITE, mix))); t.delete();
        }
        sh.delete();
      }
    }
    // a hand-drawn line round the whole artwork
    if (F && F.outline === 'sil' && sil) {
      const d = DRAW[F.draw] || DRAW.crayon; let r = rough(sil, d.amp * 1.2 * kk, d.wave * kk, frnd);
      r.stroke({ width: F.outW * kk, join: PK.StrokeJoin.ROUND, cap: PK.StrokeCap.ROUND }); r.setFillType(PK.FillType.WINDING);
      if (F.draw === 'none' || (F.draw === 'crayon' && !allCrayon)) { const t = toothOf(9, boundsOf(r), 0, 0.45); r = opR(r, t, PK.PathOp.DIFFERENCE) || r; t.delete(); }
      let oc = parseColor(F.outColor);
      if (!oc) { const cs = e.prep.groups.map(g => g.color || parseColor(g.hex)).filter(Boolean).sort((a, b) => luminance(a) - luminance(b)); oc = mixC(cs[0] || FX_BLACK, FX_BLACK, 0.55); }
      body += emit(r, toHex(oc)); r.delete();
    }
    // crayon on every colour: paper grain in the colour under the artwork (sticker, card or background), drawn on top once
    if (allCrayon && sil) {
      const base = sticker || sil, bb = boundsOf(base), pad = F.outline === 'sil' ? F.outW * kk : 0;
      const box = [bb[0] - pad, bb[1] - pad, bb[2] + pad, bb[3] + pad];
      const g = pad ? Math.ceil(pad / ((box[2] - box[0]) / 220)) : 0;
      const sp = paperSpecks(F.seed + 17, [0.55, 0.9, 1.35][Math.max(1, Math.min(3, Math.round(F.pow))) - 1], box, base, kk, g);
      body += emit(sp, toHex(stk ? (parseColor(stk.color || '#ffffff') || FX_WHITE) : bgUnder), I, 0.05); sp.delete();
    }
    if (ring) {
      if (mask) { const t = opR(ring, mask, PK.PathOp.DIFFERENCE); if (t) ring = t; else cutFail++; }
      body += emit(ring, st.frame.color || '#ffffff');
    }
    bend = null;
    if (o.captions && e.caption) {
      const cp = textPath(e.caption, c.capX, c.capY, c.capSize, c.w - (S.card ? 2 * S.pad * K : 0));
      if (cp) {
        if (mask && o.cutCaptions) { const mm = maskFor(tex, boundsOf(cp)); cp.op(mm, PK.PathOp.DIFFERENCE); mm.delete(); }
        body += emit(cp, o.capColor || '#1a1a1a', I, 0.05); cp.delete();
      }
    }
    for (const p of [mask, wide, clip, sil, outer, ring, sticker, wearM]) if (p) safeDelete(p);
    parts.push(`<g id="${gid}">${body}</g>`);
    per.push({ id: e.id, gid, segs: segs - seg0, look });
    if (progress) progress(i + 1, entries.length);
  }
  // background: stage 2 style object, or the plain colour of stage 1
  const bg = background(L, bgStyle, K, defs, dec);
  const hd = header(L, o, entries.length, dec, entries);
  segs += hd.segs;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${L.W}" height="${L.H}" viewBox="0 0 ${L.W} ${L.H}">` +
    (defs.length ? `<defs>${defs.join('')}</defs>` : '') + bg + hd.svg + parts.join('\n') + `</svg>\n`;
  const gradients = gradCount + (bgStyle && bgStyle.kind === 'gradient' ? 1 : 0);
  return { svg, report: { W: L.W, H: L.H, mp: L.mp, cols: L.cols, rows: L.rows, scale: L.scale, segs, paths, dropped, gradients, cutFail, bytes: svg.length, per } };
}
VS.buildSheet = buildSheet;


/* ---------------- stage 3: one file per artwork ---------------- */
/**
 * One artwork as its own file. o.single: { keepStyle, captions, margin, minMP, maxMP };
 * o.texture: { tile, rel } (tile width as a share of the artwork width).
 * prior: rasters of texture masks already used; the seed is moved on while the new mask
 * is too close to one of them (IoU over o.simLimit).
 */
function buildSingle(entry, o, prior, seedBase) {
  const sg = o.single || {};
  const st = sg.keepStyle === false ? {} : Object.assign({}, o.style || {});
  st.header = null;
  const ov = entry.ov || {}, vb = ov.box || entry.prep.vb;
  const own = (o.mode || 'contain') === 'contain' || !(o.ratio > 0) || ov.box;
  const q = Object.assign({}, o, {
    style: st, cols: 1, captions: !!sg.captions, ratio: own ? vb[2] / vb[3] : o.ratio, margin: sg.margin ?? 60, gap: 0,
    minMP: sg.minMP || 16, maxMP: sg.maxMP || 24, fit: true, centerLast: false,
  });
  let tex = null;
  if (o.texture && o.texture.tile) {
    const L = layout([{ vb: entry.prep.vb, shape: ov.shape, box: ov.box, focus: entry.prep.focus, mode: ov.mode }], q);
    const c = L.cells[0];
    tex = { tile: o.texture.tile, scale: c.fw * (o.texture.rel || 1) / o.texture.tile.w, ox: c.fx, oy: c.fy };
  }
  const limit = o.simLimit ?? 0.5, tries = o.simTries ?? 6;
  const F0 = fxOf(o, ov), wearOn = !!(F0 && F0.wear !== 'none'), vary = tex || wearOn;
  let best = null;
  for (let t = 0; t < (vary ? tries : 1); t++) {
    const seed = (seedBase + Math.imul(t, 0x9E3779B1)) >>> 0;
    const res = buildSheet([entry], Object.assign({}, q, {
      texture: tex ? Object.assign({}, tex, { variant: { seed } }) : null, maskRaster: vary ? 40 : 0,
      fx: wearOn ? Object.assign({}, o.fx, { seed: ((+(o.fx && o.fx.seed) || 1) + t * 101) }) : o.fx,
    }));
    const look = res.report.per[0] && res.report.per[0].look;
    let sim = 0, with_ = -1;
    if (look) prior.forEach((p, i) => { const v = iou(look, p.look); if (v > sim) { sim = v; with_ = i; } });
    const cand = { svg: res.svg, report: res.report, seed: vary ? seed : 0, sim, simWith: with_, look, tries: t + 1 };
    if (!best || sim < best.sim) best = cand;
    if (sim <= limit) break;
  }
  if (best.look) prior.push({ id: entry.id, look: best.look });
  delete best.report.per;
  return best;
}
VS.buildSingle = buildSingle;

/* ---------------- stage 6: merging 2–4 works ---------------- */
/** [id, name, kind of layout]. */
const MERGES = [
  ['halves', 'Пополам по вертикали', 'cut'], ['rows', 'Пополам по горизонтали', 'cut'], ['diag', 'По диагонали', 'cut'], ['cross', 'Крест-накрест', 'cut'],
  ['pie', 'Вертушка из секторов', 'cut'], ['quarters', 'Четверти', 'cut'],
  ['heart', 'Сердце из половинок', 'shape'], ['badge', 'Круглый значок из половинок', 'shape'], ['puzzle', 'Кусочки пазла', 'shape'],
  ['stripes', 'Чередование полос', 'alt'], ['checks', 'Клетка', 'alt'], ['mosaic', 'Мозаика из треугольников', 'alt'],
  ['overlap', 'Внахлёст, развеваются', 'over'], ['crossed', 'Скрещённые на древках', 'over'],
  ['blend', 'Ступенчатый переход', 'blend'],
];
VS.MERGES = MERGES;
const rectPts = (x, y, w, h) => [x, y, x + w, y, x + w, y + h, x, y + h];
/** The part of a convex polygon where nx*x + ny*y <= c. */
function clipHalf(pts, nx, ny, c) {
  const out = [], n = pts.length / 2;
  for (let i = 0; i < n; i++) {
    const ax = pts[2 * i], ay = pts[2 * i + 1], j = (i + 1) % n, bx = pts[2 * j], by = pts[2 * j + 1];
    const da = nx * ax + ny * ay - c, db = nx * bx + ny * by - c;
    if (da <= 0) out.push(ax, ay);
    if ((da <= 0) !== (db <= 0)) { const t = da / (da - db); out.push(ax + (bx - ax) * t, ay + (by - ay) * t); }
  }
  return out;
}
function sectorPts(cx, cy, R, a0, a1) {
  const pts = [cx, cy], n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / (Math.PI / 36)));
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push(cx + R * Math.cos(a), cy + R * Math.sin(a)); }
  return pts;
}
/** Puzzle edge from p0 to p1 with a knob on side dir (+1/-1): points after p0, ending at p1. */
function knobEdge(p0, p1, dir) {
  const ux = p1[0] - p0[0], uy = p1[1] - p0[1], L = Math.hypot(ux, uy), ax = ux / L, ay = uy / L, nx = -ay * dir, ny = ax * dir;
  const P = (a, b) => [p0[0] + ax * a + nx * b, p0[1] + ay * a + ny * b];
  const R = 0.08 * L, w = 0.042 * L, c = 0.11 * L, s = Math.sqrt(R * R - w * w), t0 = Math.asin(w / R), out = [];
  out.push(...P(0.5 * L - w, 0), ...P(0.5 * L - w, c - s));
  const N = 18;
  for (let k = 1; k < N; k++) { const t = -t0 - k * (2 * Math.PI - 2 * t0) / N; out.push(...P(0.5 * L + R * Math.sin(t), c - R * Math.cos(t))); }
  out.push(...P(0.5 * L + w, c - s), ...P(0.5 * L + w, 0), ...p1);
  return out;
}
/** Where each source goes: canvas size, slots (polygon + source), outline, gap and placement rule. */
function mergeLayout(kind, n) {
  let W = 1500, H = 1000, slots = [], outline = null, gap = 0, place = 'shift', perSlot = false;
  const add = (pts, src, box, grow) => slots.push({ pts, src, box, grow });
  const cx = () => W / 2, cy = () => H / 2;
  switch (kind) {
    case 'halves': for (let k = 0; k < n; k++) add(rectPts(k * W / n, 0, W / n, H), k); break;
    case 'rows': for (let k = 0; k < n; k++) add(rectPts(0, k * H / n, W, H / n), k); break;
    case 'diag': {
      // bands along the rising diagonal, of equal area: s = x/W + y/H
      const cAt = f => f <= 0.5 ? Math.sqrt(2 * f) : 2 - Math.sqrt(2 * (1 - f));
      for (let k = 0; k < n; k++) {
        let p = rectPts(0, 0, W, H);
        if (k < n - 1) p = clipHalf(p, 1 / W, 1 / H, cAt((k + 1) / n));
        if (k > 0) p = clipHalf(p, -1 / W, -1 / H, -cAt(k / n));
        add(p, k);
      }
      break;
    }
    case 'cross': {
      const map = n === 2 ? [0, 1, 0, 1] : n === 3 ? [0, 1, 0, 2] : [0, 1, 2, 3];
      [[0, 0, W, 0], [W, 0, W, H], [W, H, 0, H], [0, H, 0, 0]].forEach((e, i) => add([e[0], e[1], e[2], e[3], cx(), cy()], map[i]));
      break;
    }
    case 'pie': {
      const S = n === 4 ? 8 : 6, R = Math.hypot(W, H);
      for (let k = 0; k < S; k++) add(sectorPts(cx(), cy(), R, -Math.PI / 2 + k * 2 * Math.PI / S, -Math.PI / 2 + (k + 1) * 2 * Math.PI / S), k % n);
      place = 'cover';
      break;
    }
    case 'quarters': {
      const w = W / 2, h = H / 2;
      if (n === 2) { add(rectPts(0, 0, w, h), 0); add(rectPts(w, 0, w, h), 1); add(rectPts(0, h, w, h), 1); add(rectPts(w, h, w, h), 0); }
      else if (n === 3) { add(rectPts(0, 0, w, h), 0); add(rectPts(w, 0, w, h), 1); add(rectPts(0, h, W, h), 2); }
      else { add(rectPts(0, 0, w, h), 0); add(rectPts(w, 0, w, h), 1); add(rectPts(0, h, w, h), 2); add(rectPts(w, h, w, h), 3); }
      perSlot = true; // like quartered arms: every quarter holds the whole work
      break;
    }
    case 'heart': case 'badge': {
      W = H = 1200;
      outline = shapeOutline(kind === 'heart' ? 'heart' : 'circle', [0, 0, W, H], 0);
      if (kind === 'heart' && n < 4) for (let k = 0; k < n; k++) add(rectPts(k * W / n, 0, W / n, H), k);
      else if (kind === 'heart') { add(rectPts(0, 0, W / 2, H / 2), 0); add(rectPts(W / 2, 0, W / 2, H / 2), 1); add(rectPts(0, H / 2, W / 2, H / 2), 2); add(rectPts(W / 2, H / 2, W / 2, H / 2), 3); }
      else {
        const a0 = { 2: Math.PI / 2, 3: -Math.PI / 2, 4: Math.PI }[n], R = W;
        for (let k = 0; k < n; k++) add(sectorPts(cx(), cy(), R, a0 + k * 2 * Math.PI / n, a0 + (k + 1) * 2 * Math.PI / n), k);
      }
      break;
    }
    case 'puzzle': {
      gap = 0.006 * W;
      if (n < 4) {
        const xs = Array.from({ length: n + 1 }, (_, k) => k * W / n);
        const edges = xs.map((x, k) => k > 0 && k < n ? knobEdge([x, 0], [x, H], k % 2 ? 1 : -1) : [x, H]);
        for (let k = 0; k < n; k++) {
          const right = edges[k + 1], left = edges[k];
          const p = [xs[k], 0, xs[k + 1], 0, ...right];
          // left edge back up: the neighbour's edge reversed
          if (k > 0) { const pts = [xs[k], 0, ...left]; for (let i = pts.length - 2; i >= 2; i -= 2) p.push(pts[i], pts[i + 1]); }
          else p.push(xs[k], H);
          add(p, k, [xs[k], 0, W / n, H], [0.2 * H, 0]);
        }
      } else {
        const w = W / 2, h = H / 2;
        const vT = knobEdge([w, 0], [w, h], 1), vB = knobEdge([w, h], [w, H], -1), hL = knobEdge([0, h], [w, h], -1), hR = knobEdge([w, h], [W, h], 1);
        const rev = (start, e) => { const pts = [...start, ...e], out = []; for (let i = pts.length - 2; i >= 0; i -= 2) out.push(pts[i], pts[i + 1]); return out; };
        add([0, 0, w, 0, ...vT, ...rev([0, h], hL)], 0, [0, 0, w, h], [0.2 * h, 0.2 * w]);
        add([w, 0, W, 0, W, h, ...rev([w, h], hR), ...rev([w, 0], vT).slice(0, -2)], 1, [w, 0, w, h], [0.2 * h, 0.2 * w]);
        add([0, h, ...hL, ...vB, 0, H], 2, [0, h, w, h], [0.2 * h, 0.2 * w]);
        add([w, h, ...hR, W, H, ...rev([w, h], vB).slice(0, -2)], 3, [w, h, w, h], [0.2 * h, 0.2 * w]);
      }
      break;
    }
    case 'stripes': { const S = n === 4 ? 8 : n * 3; for (let k = 0; k < S; k++) add(rectPts(k * W / S, 0, W / S, H), k % n); place = 'cover'; break; }
    case 'checks': {
      const C = 6, R = 4, w = W / C, h = H / R;
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) add(rectPts(c * w, r * h, w, h), n === 2 ? (r + c) % 2 : n === 3 ? (c + 2 * r) % 3 : (c % 2) + 2 * (r % 2));
      place = 'cover'; break;
    }
    case 'mosaic': {
      const C = 6, R = 4, w = W / C, h = H / R;
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const x = c * w, y = r * h, A = (r + c) % 2 ? [[x, y, x + w, y, x, y + h], [x + w, y, x + w, y + h, x, y + h]] : [[x, y, x + w, y, x + w, y + h], [x, y, x + w, y + h, x, y + h]];
        A.forEach((p, t) => add(p, n === 2 ? (r + c + t) % 2 : (2 * (r * C + c) + t) % n));
      }
      place = 'cover'; break;
    }
  }
  return { W, H, slots, outline, gap, place, perSlot };
}
VS.mergeLayout = mergeLayout;
/** Matrix that puts a prepared artwork over box, its symbols moved toward target and kept whole if they fit. */
function placeOver(prep, box, target, canvas, slack) {
  const [vx, vy, vw, vh] = prep.vb, [bx, by, bw, bh] = box;
  const cover = Math.max(canvas[2] / vw, canvas[3] / vh), coverBox = Math.max(bw / vw, bh / vh);
  const f = prep.focus;
  let s = Math.max(coverBox, cover * (slack || 1));
  // keep the emblem inside its part when the part is big enough for it
  if (f && f[2] > f[0] && f[3] > f[1]) s = Math.max(coverBox, Math.min(s, 0.8 * Math.min(bw * (slack > 1 ? 0.7 : 1) / (f[2] - f[0]), bh * (slack > 1 ? 0.7 : 1) / (f[3] - f[1]))));
  const fx = f ? (f[0] + f[2]) / 2 : vx + vw / 2, fy = f ? (f[1] + f[3]) / 2 : vy + vh / 2;
  let tx = target[0] - (fx - vx) * s, ty = target[1] - (fy - vy) * s;
  tx = Math.min(bx, Math.max(bx + bw - vw * s, tx)); ty = Math.min(by, Math.max(by + bh - vh * s, ty));
  return [s, 0, 0, s, tx - vx * s, ty - vy * s];
}
function polyCentroid(list) {
  let A = 0, X = 0, Y = 0;
  for (const p of list) {
    const n = p.length / 2;
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, x0 = p[2 * i], y0 = p[2 * i + 1], x1 = p[2 * j], y1 = p[2 * j + 1], c = x0 * y1 - x1 * y0; A += c; X += (x0 + x1) * c; Y += (y0 + y1) * c; }
  }
  return Math.abs(A) > 1e-9 ? [X / (3 * A), Y / (3 * A), Math.abs(A) / 2] : null;
}
const visOf = g => g.vis || g.path;
const hexOf = g => g.hex || toHex(g.color);
/** Paths of a prepared artwork through matrix m (copies, painter order). */
function placedGroups(prep, m) { return prep.groups.map(g => { const q = g.path.copy(); pkT(q, m); return { hex: hexOf(g), color: g.color, path: q }; }); }
function boxOfPaths(list) {
  let b = null;
  for (const x of list) { if (isEmpty(x.path)) continue; const q = boundsOf(x.path); b = b ? [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])] : q; }
  return b;
}
/**
 * A new artwork from 2–4 prepared ones. Returns { svg, w, h } with flat filled paths only.
 * kind: one of MERGES.
 */
function mergeSVG(preps, kind, opt) {
  opt = opt || {};
  const fit = (i, R) => (opt.fit && opt.fit(i, R)) || preps[i];
  const n = Math.max(2, Math.min(4, preps.length)); preps = preps.slice(0, n);
  const out = []; // { hex, path } painter order
  let W = 1500, H = 1000, vbox = null;
  const kindOf = (MERGES.find(m => m[0] === kind) || [])[2];
  if (kindOf === 'cut' || kindOf === 'shape' || kindOf === 'alt') {
    const L = mergeLayout(kind, n);
    W = L.W; H = L.H;
    const canvas = [0, 0, W, H], frame = PK.NewPath(); frame.rect(0, 0, W, H);
    const units = L.perSlot ? L.slots.map(s => [s]) : preps.map((p, i) => L.slots.filter(s => s.src === i));
    for (const mine of units) {
      if (!mine.length) continue;
      const i = mine[0].src;
      let region = polysPath(mine.map(s => s.pts));
      region = opR(region, frame, PK.PathOp.INTERSECT) || region;
      if (L.outline) region = opR(region, L.outline, PK.PathOp.INTERSECT) || region;
      if (L.gap) { const r2 = shrunk(region, L.gap); region.delete(); region = r2; }
      if (isEmpty(region)) { region.delete(); continue; }
      const rb = boundsOf(region);
      // the nominal part (a puzzle piece without its knobs) when there is one
      const nb = mine.length === 1 && mine[0].box, gr = (nb && mine[0].grow) || [0, 0];
      const box = nb ? [nb[0] - gr[0], nb[1] - gr[1], nb[2] + 2 * gr[0], nb[3] + 2 * gr[1]] : [rb[0], rb[1], rb[2] - rb[0], rb[3] - rb[1]];
      let m;
      let src = preps[i];
      if (L.place === 'cover') { src = fit(i, W / H); m = placeOver(src, canvas, [W / 2, H / 2], canvas, 1); }
      else {
        const c = polyCentroid(mine.map(s => s.pts)) || [box[0] + box[2] / 2, box[1] + box[3] / 2, box[2] * box[3]];
        const fill = c[2] / Math.max(1, nb ? nb[2] * nb[3] : box[2] * box[3]);
        // a part close to a rectangle gets the whole work re-proportioned to it (stripes stretch, emblems keep their shape);
        // a triangle or wedge gets the work moved so its emblem sits in the wedge
        if (fill >= 0.7) { src = fit(i, box[2] / box[3]); m = placeOver(src, box, [box[0] + box[2] / 2, box[1] + box[3] / 2], box, 1); }
        else { src = fit(i, W / H); m = placeOver(src, box, [c[0], c[1]], canvas, 1.3); }
      }
      for (const g of placedGroups(src, m)) {
        const r = opNew(g.path, region, PK.PathOp.INTERSECT); g.path.delete();
        if (r && !isEmpty(r)) out.push({ hex: g.hex, path: r }); else if (r) r.delete();
      }
      region.delete();
    }
    frame.delete(); if (L.outline) L.outline.delete();
    vbox = [0, 0, W, H];
    if (L.outline) { const b = boxOfPaths(out); if (b) vbox = [b[0], b[1], b[2] - b[0], b[3] - b[1]]; }
  } else if (kind === 'blend') {
    const canvas = [0, 0, W, H], per = n > 2 ? 4 : 5, K = (n - 1) * per + 1, bw = W / K;
    const placed = preps.map((p0, i) => { const p = fit(i, W / H), m = placeOver(p, canvas, [W / 2, H / 2], canvas, 1); return p.groups.map(g => { const q = visOf(g).copy(); pkT(q, m); return { color: g.color, hex: hexOf(g), path: q, b: boundsOf(q) }; }); });
    const band = k => { const p = PK.NewPath(); p.rect(k * bw - (k ? 0.3 : 0), 0, bw + (k ? 0.3 : 0) + (k < K - 1 ? 0.3 : 0), H); return p; };
    for (let k = 0; k < K; k++) {
      const seg = Math.min(n - 2, Math.floor(k / per)), t = (k - seg * per) / per; // 0 = first of the pair, 1 = second
      const bp = band(k), bb = boundsOf(bp);
      const cut = list => list.filter(g => overlap(g.b, bb)).map(g => { const r = opNew(g.path, bp, PK.PathOp.INTERSECT); return r && !isEmpty(r) ? { color: g.color, hex: g.hex, path: r, b: boundsOf(r) } : (r && r.delete(), null); }).filter(Boolean);
      if (t <= 0 || t >= 1) { for (const g of cut(placed[t >= 1 ? seg + 1 : seg])) out.push({ hex: g.hex, path: g.path }); bp.delete(); continue; }
      const A = cut(placed[seg]), B = cut(placed[seg + 1]);
      for (const a of A) {
        for (const b of B) {
          if (!overlap(a.b, b.b)) continue;
          const r = opNew(a.path, b.path, PK.PathOp.INTERSECT);
          if (r && !isEmpty(r)) out.push({ hex: toHex(mixC(b.color, a.color, t)), path: r }); else if (r) r.delete();
        }
      }
      A.concat(B).forEach(g => g.path.delete()); bp.delete();
    }
    placed.flat().forEach(g => g.path.delete());
    vbox = [0, 0, W, H];
  } else if (kind === 'overlap') {
    const FW = 1000, dx = 0.6 * FW;
    let y = 0;
    preps.forEach((p, i) => {
      const r = Math.max(1, Math.min(2, p.vb[2] / p.vb[3])), fh = FW / r, box = [i * dx, i * 0.36 * 667, FW, fh];
      const m = placeOver(p, box, [box[0] + FW / 2, box[1] + fh / 2], box, 1);
      const fn = warpFn({ type: 'classic', power: 55 }, FW / fh);
      const list = placedGroups(p, m).map(g => { const clipBox = PK.NewPath(); clipBox.rect(box[0], box[1], box[2], box[3]); const c = opNew(g.path, clipBox, PK.PathOp.INTERSECT) || g.path.copy(); clipBox.delete(); g.path.delete(); const w = warpPath(c, box, fn); c.delete(); return { hex: g.hex, path: w }; });
      const sil = unionAll(list.map(g => g.path.copy())), rim = grow(sil, 14); sil.delete();
      out.push({ hex: '#ffffff', path: rim });
      list.forEach(g => out.push(g));
      y = Math.max(y, box[1] + fh);
    });
    const b = boxOfPaths(out); vbox = b ? [b[0], b[1], b[2] - b[0], b[3] - b[1]] : [0, 0, W, H];
  } else if (kind === 'crossed') {
    const PL = 1500, PW = 26, FR = 28, FW = 760;
    const angles = { 2: [-24, 24], 3: [-30, 0, 30], 4: [-38, -13, 13, 38] }[n];
    const order = angles.map((a, i) => i).sort((a, b) => Math.abs(angles[b]) - Math.abs(angles[a]));
    const poles = [], knobs = [];
    for (const i of order) {
      const a = angles[i] * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), px = Math.cos(a), py = Math.sin(a);
      const len = PL * (angles[i] === 0 ? 1.12 : 1), B = [-0.22 * PL * ux, -0.22 * PL * uy], T = [B[0] + len * ux, B[1] + len * uy];
      poles.push(polysPath([[B[0] - px * PW / 2, B[1] - py * PW / 2, B[0] + px * PW / 2, B[1] + py * PW / 2, T[0] + px * PW / 2, T[1] + py * PW / 2, T[0] - px * PW / 2, T[1] - py * PW / 2]]));
      const k = PK.NewPath(); k.ellipse(T[0] + ux * FR * 0.8, T[1] + uy * FR * 0.8, FR, FR, 0, 0, Math.PI * 2, false); knobs.push(k);
      const p = preps[i], r = Math.max(1.2, Math.min(2, p.vb[2] / p.vb[3])), fh = FW / r, box = [0, 0, FW, fh];
      const m0 = placeOver(p, box, [FW / 2, fh / 2], box, 1), fn = warpFn({ type: 'gentle', power: 45 }, r);
      const side = angles[i] < 0 ? -1 : 1, A = [T[0] - ux * FR * 0.4 + px * side * PW / 2, T[1] - uy * FR * 0.4 + py * side * PW / 2];
      const M = [side * px, side * py, -ux, -uy, A[0], A[1]];
      for (const g of placedGroups(p, m0)) {
        const clipBox = PK.NewPath(); clipBox.rect(0, 0, FW, fh);
        const c = opNew(g.path, clipBox, PK.PathOp.INTERSECT) || g.path.copy(); clipBox.delete(); g.path.delete();
        const w = warpPath(c, box, fn); c.delete(); pkT(w, M);
        out.push({ hex: g.hex, path: w });
      }
    }
    poles.forEach(q => out.push({ hex: '#6b4a2b', path: q }));
    knobs.forEach(q => out.push({ hex: '#d4a62a', path: q }));
    const b = boxOfPaths(out); vbox = b ? [b[0], b[1], b[2] - b[0], b[3] - b[1]] : [0, 0, W, H];
  } else throw new Error('Неизвестный способ слияния');
  // margin around shapes that do not fill a rectangle
  if (kind === 'overlap' || kind === 'crossed' || kind === 'heart' || kind === 'badge') { const e = 0.02 * Math.max(vbox[2], vbox[3]); vbox = [vbox[0] - e, vbox[1] - e, vbox[2] + 2 * e, vbox[3] + 2 * e]; }
  const k = 1500 / Math.max(vbox[2], vbox[3]), m = [k, 0, 0, k, -vbox[0] * k, -vbox[1] * k];
  const w = +(vbox[2] * k).toFixed(2), h = +(vbox[3] * k).toFixed(2);
  let body = '';
  for (const x of out) {
    const s = serialize(x.path, m, 2, 0.05);
    if (s.d) body += `<path fill="${x.hex}"${x.path.getFillType() === PK.FillType.EVENODD ? ' fill-rule="evenodd"' : ''} d="${s.d}"/>`;
    x.path.delete();
  }
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`, w, h };
}
VS.mergeSVG = mergeSVG;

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

VS.prepare = prepare; VS.PK = () => PK; VS.flatten = flatten; VS.isEmpty = isEmpty; VS.boundsOf = boundsOf; VS.pkT = pkT; VS.luminance = luminance; VS.blend = blend;

if (typeof module !== 'undefined' && module.exports) module.exports = VS; else root.VS = VS;
})(typeof self !== 'undefined' ? self : this);
