/* Vector Studio v2 — file names, Adobe Stock metadata and CSV files for single artworks.
 * Titles: long commercial titles with only periods and commas, no format words.
 * Keywords: exactly 50, by relevance, with "vector" and "eps" near the end. */
(function (root) {
'use strict';
const M = {};

const CATEGORIES = ['Animals', 'Buildings and Architecture', 'Business', 'Drinks', 'The Environment', 'States of Mind', 'Food', 'Graphic Resources', 'Hobbies and Leisure', 'Industry', 'Landscapes', 'Lifestyle', 'People', 'Plants and Flowers', 'Culture and Religion', 'Science', 'Social Issues', 'Sports', 'Technology', 'Transport', 'Travel'];
M.CATEGORIES = CATEGORIES;

const FORMAT = /\b(vector|vectors|eps|svg|ai|png|jpe?g|pdf|file|files)\b/gi;
const STOP = new Set('a an the of and or for with in on at to by from de la le du des el y svg png file files image images commons wikimedia wikipedia version old new edit edited variant alt'.split(' '));

/* ---------- names ---------- */
const TR = { а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: 'ye', ё: 'yo', ж: 'zh', з: 'z', и: 'y', і: 'i', ї: 'yi', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' };
function translit(s) {
  return String(s || '').split('').map(ch => { const l = ch.toLowerCase(); return TR[l] != null ? (ch === l ? TR[l] : TR[l].charAt(0).toUpperCase() + TR[l].slice(1)) : ch; }).join('');
}
M.translit = translit;
/** Safe lowercase file stem, unique within `used`. */
function stem(caption, used) {
  let s = translit(caption).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/\.(svg|png|jpe?g)$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '') || 'artwork';
  let k = s, i = 2;
  while (used.has(k)) k = s + '-' + i++;
  used.add(k);
  return k;
}
M.stem = stem;
/** The caption to describe: a caption with "Flag of" cut off gets it back when the source file was a flag. */
function subject(caption, name) {
  const c = String(caption || '').trim(), n = String(name || '').replace(/^(file|image):/i, '').replace(/_/g, ' ');
  if (c && !/\bflag\b/i.test(c) && /^flag of /i.test(n)) return 'Flag of ' + (/^the /i.test(n.slice(8)) && !/^the /i.test(c) ? 'the ' : '') + c;
  return c || n.replace(/\.svg$/i, '');
}
M.subject = subject;

/* ---------- colours ---------- */
function hexRgb(hex) { const h = hex.replace('#', ''); const v = parseInt(h.length === 3 ? h.replace(/./g, c => c + c) : h, 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; }
/** Plain English name of a colour. */
function colorName(hex) {
  const [r, g, b] = hexRgb(hex).map(v => v / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  if (l > 0.93 || (s < 0.12 && l > 0.8)) return 'white';
  if (l < 0.1 || (s < 0.15 && l < 0.2)) return 'black';
  if (s < 0.15) return 'gray';
  let h = 0;
  if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  if (h < 15 || h >= 340) return l < 0.3 ? 'maroon' : 'red';
  if (h < 40) return l < 0.35 ? 'brown' : 'orange';
  if (h < 68) return l < 0.35 ? 'olive' : (l > 0.7 ? 'gold' : 'yellow');
  if (h < 165) return 'green';
  if (h < 195) return 'turquoise';
  if (h < 255) return l > 0.6 ? 'light blue' : 'blue';
  if (h < 290) return 'purple';
  return 'pink';
}
M.colorName = colorName;
function colorList(colors) {
  const seen = new Set(), out = [];
  for (const c of colors || []) { if (c.a != null && c.a < 0.03) continue; const n = colorName(c.hex); if (!seen.has(n)) { seen.add(n); out.push(n); } }
  return out.slice(0, 4);
}
function andList(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }

/* ---------- metadata ---------- */
const POOL_FLAG = ['national flag', 'flag', 'country', 'nation', 'national', 'symbol', 'patriotic', 'patriotism', 'banner', 'emblem', 'sign', 'state', 'government', 'independence', 'independence day', 'nationality', 'culture', 'identity', 'travel', 'tourism', 'geography', 'world', 'international', 'official', 'politics', 'democracy', 'pride', 'freedom', 'celebration', 'holiday', 'ensign', 'history', 'sport', 'election', 'design', 'graphic', 'illustration', 'isolated', 'element', 'background', 'colors', 'icon', 'concept', 'education', 'unity'];
const POOL_ANY = ['design', 'graphic', 'illustration', 'symbol', 'element', 'isolated', 'decoration', 'art', 'icon', 'sign', 'abstract', 'shape', 'modern', 'creative', 'background', 'template', 'print', 'web', 'banner', 'clipart', 'artwork', 'simple', 'colorful', 'style', 'concept', 'emblem', 'drawing', 'object', 'decorative', 'detailed', 'image', 'picture', 'visual', 'layout', 'poster', 'card', 'sticker', 'pattern', 'creativity', 'identity', 'culture', 'collection', 'retro', 'classic', 'bright'];
const TEX_WORDS = ['grunge', 'texture', 'scratched', 'distressed', 'worn', 'textured', 'old', 'vintage', 'retro', 'damaged', 'rough', 'aged', 'dirty', 'weathered', 'scratches', 'rustic'];
const FLAT_WORDS = ['flat', 'flat design', 'clean', 'simple', 'minimal'];

function words(s) { return translit(s).toLowerCase().replace(FORMAT, ' ').split(/[^a-z0-9'-]+/).filter(w => w.length > 1 && !STOP.has(w) && !/^\d+$/.test(w)); }
function cleanCaption(c) { return translit(c || '').replace(/\.(svg|png|jpe?g)$/i, '').replace(/[_]+/g, ' ').replace(FORMAT, ' ').replace(/[;:!?()[\]{}"«»|/\\]+/g, ' ').replace(/\s+/g, ' ').trim(); }
function titleCase(s) { return s.replace(/\b([a-z])/g, (m, c, i) => (i && /\b(of|and|the|de|la|du|in|on|for)\b/.test(s.slice(i, i + 4)) ? c : c.toUpperCase())); }
function sentence(s) { s = s.replace(/[^A-Za-z0-9.,' -]+/g, ' ').replace(/\s+/g, ' ').replace(/\s+([.,])/g, '$1').replace(/,+/g, ',').replace(/\.+/g, '.').trim(); return s.charAt(0).toUpperCase() + s.slice(1); }
function clip(s, n) { if (s.length <= n) return s; s = s.slice(0, n + 1).replace(/[\s,]+\S*$/, ''); while (/\s(and|or|for|with|of|in|on|the|a|an|to|as)$/i.test(s)) s = s.replace(/\s+\S+$/, ''); s = s.replace(/[,\s]+$/, ''); return s + (/[.]$/.test(s) ? '' : '.'); }

/**
 * Metadata for one artwork.
 * a: { caption, colors:[{hex,a}], categories:'Flags of Japan|...', texture:bool, shape, card, frame, shadow, captioned }
 * opt: { extra: 'words, to add', category: 8 }
 */
function metadata(a, opt) {
  opt = opt || {};
  const cap = cleanCaption(a.caption);
  const flag = /^(?:the\s+)?flag\s+of\s+(the\s+)?(.+)$/i.exec(cap);
  const isFlag = !!flag || /\bflag\b/i.test(cap);
  const place = flag ? (flag[1] ? 'the ' : '') + titleCase(flag[2]).replace(/^The\s+/, 'the ') : '';
  const placeKw = place.replace(/^the\s+/i, '');
  const cols = colorList(a.colors);
  const colPhrase = cols.length ? andList(cols) + (cols.length > 1 ? ' colors' : ' color') : '';
  const round = a.shape === 'circle', square = a.shape === 'square', rounded = a.shape === 'rounded' || a.shape === 'round';
  const waving = /^(gentle|classic|double|wind|flying|ribbon)$/.test(a.warp || '');
  const SHAPEW = { shield: 'shield', shield2: 'shield', heart: 'heart', star: 'star', hex: 'hexagon', oct: 'octagon', diamond: 'diamond', triangle: 'triangle', tridown: 'triangle', stamp: 'postage stamp', rosette: 'rosette', pin: 'map pin', bubble: 'speech bubble', pennant: 'pennant', ribbon: 'ribbon', banner: 'ribbon banner', drop: 'drop', arch: 'arch' };
  const shapeWord = SHAPEW[a.shape] || '';
  const look = [round ? 'round badge' : square ? 'square badge' : rounded ? 'rounded corners' : shapeWord ? shapeWord + ' shape' : '', a.sticker ? 'sticker style' : '', a.frame ? 'with frame' : '', a.shadow ? 'and shadow' : ''].filter(Boolean).join(' ');
  // stage 5 looks: drawn style, glow, wear
  const fx = a.fx || {};
  const DRAWW = { pencil: ['Hand drawn colored pencil sketch with hatching', 'drawn by hand with colored pencil hatching', ['pencil', 'sketch', 'hand drawn', 'colored pencil', 'hatching', 'drawing']],
    crayon: ['Hand drawn crayon style with paper grain', 'drawn by hand with wax crayons and a visible paper grain', ['crayon', 'hand drawn', 'childish', 'chalk', 'doodle', 'kids drawing']],
    paint: ['Hand painted style with brush strokes', 'painted by hand with visible brush strokes', ['paint', 'painted', 'brush strokes', 'brush', 'acrylic', 'artistic']] };
  const WEARW = { cracks: ['cracked old paint', ['cracked', 'cracks', 'old', 'aged', 'weathered']], scratches: ['scratched worn surface', ['scratched', 'scratches', 'worn', 'old']],
    edges: ['worn torn edges', ['worn edges', 'torn', 'distressed', 'damaged']], dust: ['dusty aged surface', ['dusty', 'dust', 'aged', 'grain']],
    chips: ['chipped paint', ['chipped', 'chipped paint', 'damaged', 'old']], peel: ['peeling paint', ['peeling paint', 'peeled', 'weathered', 'old']],
    grunge: ['grunge distressed look', ['grunge', 'distressed', 'worn', 'vintage']] };
  const GLOWW = { glow: ['with a glowing light halo', ['glow', 'glowing', 'light', 'shine']], neon: ['Neon light style', ['neon', 'neon light', 'glow', 'night', 'electric']] };
  const dw = DRAWW[fx.draw], ww = WEARW[fx.wear], gw = GLOWW[fx.glow];
  const fxTitle = [gw && fx.glow === 'neon' ? gw[0] : '', dw ? dw[0] : '', ww ? ww[0] : '', gw && fx.glow === 'glow' ? gw[0] : '', fx.outline && fx.outline !== 'none' ? 'hand drawn outline' : ''].filter(Boolean).join(', ');
  const fxDesc = [dw ? dw[1] : '', ww ? 'with ' + ww[0] + ' for an aged look' : '', gw ? (fx.glow === 'neon' ? 'glowing like neon tubes' : gw[0]) : ''].filter(Boolean).join(', ');
  // stage 6: works merged from 2–4 others
  const MERGEW = { halves: ['split in vertical halves', 'joined side by side in vertical halves', ['split', 'half', 'side by side']],
    rows: ['split in horizontal halves', 'stacked in horizontal halves', ['split', 'half', 'stacked']], diag: ['split diagonally', 'split along a diagonal line', ['diagonal', 'split', 'half']],
    cross: ['in a diagonal cross split', 'split by a diagonal cross', ['diagonal cross', 'split', 'combined']], pie: ['in a pinwheel of sectors', 'cut into alternating sectors like a pinwheel', ['pinwheel', 'sectors', 'combined']],
    quarters: ['quartered like a coat of arms', 'set in quarters like a quartered coat of arms', ['quartered', 'quarters', 'combined']],
    heart: ['in a heart made of halves', 'forming one heart made of their halves', ['heart', 'love', 'heart shape']], badge: ['in a round badge made of halves', 'forming one round badge from their halves', ['badge', 'round', 'circle']],
    puzzle: ['as connected puzzle pieces', 'as puzzle pieces locked together', ['puzzle', 'puzzle pieces', 'teamwork', 'connection']],
    stripes: ['in alternating stripes', 'woven together in alternating stripes', ['stripes', 'striped', 'mixed']], checks: ['in a checkered pattern', 'mixed in a checkered pattern', ['checkered', 'checks', 'pattern']],
    mosaic: ['in a triangle mosaic', 'mixed in a geometric mosaic of triangles', ['mosaic', 'geometric', 'triangles']],
    overlap: ['waving together, overlapping', 'waving side by side and overlapping', ['waving flags', 'waving', 'fabric']],
    crossed: ['crossed on flagpoles', 'crossed on wooden flagpoles', ['crossed flags', 'flagpole', 'flagpoles']], blend: ['blending in color steps', 'blending into each other in solid color steps', ['blend', 'transition', 'gradient steps']] };
  let mg = null;
  if (a.merge && Array.isArray(a.merge.parts) && a.merge.parts.length > 1) {
    const parts = a.merge.parts.map(p => { const c = cleanCaption(p), f = /^(?:the\s+)?flag\s+of\s+(the\s+)?(.+)$/i.exec(c); return f ? { flag: true, name: (f[1] ? 'the ' : '') + titleCase(f[2]).replace(/^The\s+/, 'the ') } : { flag: /\bflag\b/i.test(c), name: titleCase(c) }; });
    let w = MERGEW[a.merge.kind] || ['combined', 'combined into one design', ['combined']];
    if (parts.length > 2) w = [w[0].replace('halves', 'parts'), w[1].replace('halves', 'parts'), w[2]];
    mg = { flags: parts.every(p => p.flag), names: parts.map(p => p.name), w, n: parts.length };
  }
  let title, desc;
  if (mg) {
    const list = andList(mg.names), what = mg.flags ? 'Flags of ' + list : list;
    title = `${what} ${mg.w[0]}, symbol of friendship and partnership between ${list}.`;
    title += fxTitle ? ' ' + fxTitle[0].toUpperCase() + fxTitle.slice(1) + (a.texture ? ', grunge texture' : '') : a.texture ? ' Grunge scratched texture, worn distressed design' : ' Flat design' + (colPhrase ? ' in ' + colPhrase : '');
    if (look) title += ', ' + look;
    title += '. International relations and cooperation concept.';
    desc = `The ${mg.flags ? 'national flags of ' + list : list} ${mg.w[1]}, a symbol of friendship and cooperation between ${list}` + (colPhrase ? ', in ' + colPhrase : '') + (fxDesc ? ', ' + fxDesc : '') + (a.texture ? ', with a grunge texture' : '') + (look ? ', shown as a ' + look : '') +
      '. For news, politics, diplomacy, business, sport, travel and international designs.';
  } else if (flag) {
    title = `${waving ? 'Waving flag' : 'Flag'} of ${place}, national symbol of ${place} in ${colPhrase || 'national colors'}.`;
    title += fxTitle ? ' ' + fxTitle[0].toUpperCase() + fxTitle.slice(1) + (a.texture ? ', grunge texture' : '') : a.texture ? ' Grunge scratched texture, worn distressed retro design' : ' Flat design, clean shapes and national colors';
    if (look) title += ', ' + look;
    title += '. Patriotic banner for travel, geography and independence day.';
    desc = `The flag of ${place} ${dw ? 'in' : 'drawn as clean shapes in'} ${colPhrase || 'its national colors'}` + (fxDesc ? ', ' + fxDesc : '') + (a.texture ? ', covered with a grunge scratched texture for a worn, distressed, vintage look' : fxDesc ? '' : ', in a flat style without effects') +
      (look ? ', shown as a ' + look : '') + `. A patriotic national symbol of ${place} for travel and tourism, geography lessons, news, elections, sport events, holidays and independence day designs.`;
  } else {
    const subj = titleCase(cap || 'Graphic element');
    title = `${subj}, ${colPhrase ? colPhrase + ' ' : ''}graphic design element.` + (fxTitle ? ' ' + fxTitle[0].toUpperCase() + fxTitle.slice(1) : a.texture ? ' Grunge scratched texture, worn distressed retro style' : ' Flat design, clean simple shapes') + (look ? ', ' + look : '') + '. Isolated artwork for print, web and decoration.';
    desc = `${subj}${dw ? '' : ' drawn as clean shapes'}${colPhrase ? ' in ' + colPhrase : ''}` + (fxDesc ? ', ' + fxDesc : '') + (a.texture ? ', with a grunge scratched texture for a worn, distressed, vintage look' : fxDesc ? '' : ', in a flat style without effects') + (look ? ', shown as a ' + look : '') + '. An isolated graphic element for posters, cards, web pages, presentations, stickers and decoration.';
  }
  title = clip(sentence(title.replace(FORMAT, '')), 200);
  desc = clip(sentence(desc.replace(FORMAT, '')), 200);
  if (desc.length <= title.length) desc = clip(sentence(desc + ' Ready to use in any design project, easy to edit and scale.'), 200);

  // keywords by relevance
  const k = [];
  const add = w => { w = String(w || '').toLowerCase().replace(FORMAT, ' ').replace(/[^a-z0-9' -]+/g, ' ').replace(/\s+/g, ' ').trim(); if (w && w.length > 1 && w.length <= 40) k.push(w); };
  for (const w of String(opt.extra || '').split(/[,;\n]+/)) add(w);
  if (mg) {
    for (const nm of mg.names) { const p = nm.replace(/^the\s+/i, ''); add(p); if (mg.flags) { add('flag of ' + p); add(p + ' flag'); } }
    ['friendship', 'partnership', 'cooperation'].forEach(add); mg.w[2].forEach(add);
    if (mg.flags) ['flags', 'national flags'].forEach(add);
    ['relations', 'alliance', 'diplomacy', 'international relations', mg.n === 2 ? 'bilateral' : 'multilateral', 'together', 'unity', 'agreement', 'union', 'support', 'solidarity'].forEach(add);
  } else if (flag) { add(placeKw); add('flag of ' + placeKw); add(placeKw + ' flag'); add('national flag'); add('flag'); }
  for (const w of words(cap)) add(w);
  cols.forEach(add);
  if (gw && fx.glow === 'neon') gw[1].forEach(add);
  if (dw) dw[2].forEach(add);
  if (ww) ww[1].forEach(add);
  if (gw && fx.glow === 'glow') gw[1].forEach(add);
  if (fx.outline && fx.outline !== 'none') add('outline');
  if (a.texture || ww) TEX_WORDS.slice(0, ww ? 4 : 8).forEach(add); else if (!dw && !gw) FLAT_WORDS.slice(0, 2).forEach(add);
  if (round) ['circle', 'round', 'badge', 'button'].forEach(add);
  if (square) ['square', 'badge'].forEach(add);
  if (rounded) ['rounded', 'rounded corners'].forEach(add);
  if (a.card) add('card');
  if (waving) ['waving flag', 'waving', 'wind', 'fabric'].forEach(add);
  if (shapeWord) add(shapeWord);
  if (a.sticker) add('sticker');
  if (a.frame) add('frame');
  if (a.shadow) add('shadow');
  if (a.captioned) add('label');
  for (const cat of String(a.categories || '').split('|')) for (const w of words(cat)) if (!/^(flags?|uploaded|bot|license|cc|pd|by|sa|self|published|created|with|inkscape|valid|invalid|images?|media|location|needing|categories|svgs?)$/.test(w)) add(w);
  (isFlag || (mg && mg.flags) ? POOL_FLAG : POOL_ANY).forEach(add);
  if (a.texture || ww) TEX_WORDS.slice(8).forEach(add); else if (!dw && !gw) FLAT_WORDS.slice(2).forEach(add);
  POOL_ANY.forEach(add);
  const seen = new Set(), list = [];
  for (const w of k) { if (w === 'vector' || w === 'eps' || seen.has(w)) continue; seen.add(w); list.push(w); }
  const kw = list.slice(0, 47).concat(['vector', 'eps']);
  for (const w of list.slice(47)) { if (kw.length >= 50) break; kw.push(w); }
  let pad = 1; while (kw.length < 50) kw.push('design ' + pad++); // never needed with the pools above
  return { title, description: desc, keywords: kw, category: opt.category || 8, english: !/[\u0400-\u04ff]/.test(a.caption || '') };
}
M.metadata = metadata;

/* ---------- CSV ---------- */
const cell = v => { const s = String(v ?? ''); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const row = a => a.map(cell).join(',');
/** Adobe Stock CSV; split at Adobe's limits (5000 rows, 1 MB), first file is AdobeStock.csv. */
function adobeCsv(items) {
  const head = 'Filename,Title,Keywords,Category,Releases';
  const files = [];
  let cur = [head], size = head.length;
  for (const it of items) {
    const line = row([it.file, it.meta.title, it.meta.keywords.join(', '), it.meta.category, '']);
    if (cur.length >= 5000 || size + line.length + 2 > 999000) { files.push(cur); cur = [head]; size = head.length; }
    cur.push(line); size += line.length + 2;
  }
  files.push(cur);
  return files.map((f, i) => ({ name: i ? `AdobeStock_${i + 1}.csv` : 'AdobeStock.csv', text: '\ufeff' + f.join('\r\n') + '\r\n' }));
}
M.adobeCsv = adobeCsv;
function shutterCsv(items) {
  return '\ufeff' + ['Filename,Description,Keywords,Categories', ...items.map(it => row([it.file, it.meta.description, it.meta.keywords.join(','), '']))].join('\r\n') + '\r\n';
}
M.shutterCsv = shutterCsv;
function attributionCsv(items) {
  const head = 'Filename,Caption,Source page,File URL,Author,License,License URL,Restrictions,License check,Texture seed,Texture likeness';
  return '\ufeff' + [head, ...items.map(it => {
    const m = it.source || {};
    return row([it.file, it.caption, m.page || '', m.url || '', m.author || '', m.license || '', m.licenseUrl || '', m.restrictions || '', it.licCheck || '', it.seed || '', it.sim != null ? it.sim.toFixed(2) : '']);
  })].join('\r\n') + '\r\n';
}
M.attributionCsv = attributionCsv;

if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.VSMeta = M;
})(typeof self !== 'undefined' ? self : this);
