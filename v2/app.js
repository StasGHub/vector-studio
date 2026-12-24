/* Vector Studio v2 — page logic: import, set, settings, preview, checks. Geometry lives in worker.js. */
'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

/* ---------------- worker RPC ---------------- */
const worker = new Worker('worker.js?v=6a');
let rid = 0;
const pending = new Map();
worker.onmessage = ev => {
  const m = ev.data, p = pending.get(m.rid);
  if (!p) return;
  if (m.progress != null) { p.onProgress && p.onProgress(m.progress); return; }
  pending.delete(m.rid);
  m.ok ? p.resolve(m) : p.reject(new Error(m.error));
};
worker.onerror = e => toast('Ошибка фоновой обработки: ' + (e.message || e));
function call(msg, onProgress, transfer) {
  return new Promise((resolve, reject) => {
    const id = ++rid;
    pending.set(id, { resolve, reject, onProgress });
    worker.postMessage(Object.assign({ rid: id }, msg), transfer || []);
  });
}

/* ---------------- storage (IndexedDB) ---------------- */
const DB = (() => {
  let dbp = null;
  const open = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open('vector-studio-2', 1);
    r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('items', { keyPath: 'id' }); d.createObjectStore('textures', { keyPath: 'id' }); d.createObjectStore('kv', { keyPath: 'k' }); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = async (store, mode, fn) => { const d = await open(); return new Promise((res, rej) => { const t = d.transaction(store, mode); const s = t.objectStore(store); const out = fn(s); t.oncomplete = () => res(out && out.result !== undefined ? out.result : out); t.onerror = () => rej(t.error); }); };
  return {
    all: store => tx(store, 'readonly', s => s.getAll()),
    put: (store, v) => tx(store, 'readwrite', s => s.put(v)),
    del: (store, k) => tx(store, 'readwrite', s => s.delete(k)),
    clear: store => tx(store, 'readwrite', s => s.clear()),
  };
})();

/* ---------------- state ---------------- */
const state = { items: [], results: [], selected: new Set(), picked: new Set(), textures: [], styles: [], svg: null, report: null, building: false };
// look of the sheet: saved in styles and changed by the layout suggestions
const STYLE_KEYS = ['hdOn', 'hdTitle', 'hdSub', 'hdSize', 'hdAlign', 'hdColor', 'hdSubColor', 'hdBand', 'hdBandColor', 'hdDeco', 'shape', 'radius', 'frOn', 'frW', 'frColor', 'shOn', 'shX', 'shY', 'shColor', 'cdOn', 'cdColor', 'cdPad', 'cdRadius', 'bgKind', 'bgC1', 'bgC2', 'bgDir', 'bgScale', 'stOn', 'stW', 'stColor', 'fxDraw', 'fxDrawBase', 'fxPow', 'fxOutline', 'fxOutW', 'fxOutAuto', 'fxOutColor', 'fxGlow', 'fxGlowSize', 'fxGlowAuto', 'fxGlowColor', 'fxWear', 'fxWearPow', 'fxLayers', 'fxSeed'];
const LOOK_KEYS = ['cols', 'ratio', 'rw', 'rh', 'fitMode', 'align', 'wpType', 'wpPow', 'wpRev', 'cellW', 'gap', 'margin', 'captions', 'capSize', 'capColor', 'centerLast'].concat(STYLE_KEYS);
const SETTINGS = ['cols', 'ratio', 'rw', 'rh', 'fitMode', 'align', 'wpType', 'wpPow', 'wpRev', 'cellW', 'gap', 'margin', 'captions', 'capSize', 'capColor', 'fit', 'centerLast', 'texSel', 'texSide', 'texThr', 'texSize', 'texRot', 'cutCaptions', 'gradients', 'dec', 'minArea', 'fileName', 'stripPrefix', 'styleSel', 'sgStyle', 'sgCaptions', 'sgVary', 'sgSkipRed', 'sgCat', 'sgExt', 'sgWords', 'sgShutter', 'mgKind', 'mgDrop'].concat(STYLE_KEYS);
const val = id => { const e = $(id); return e.type === 'checkbox' ? e.checked : e.value; };
function saveSettings() { const o = {}; SETTINGS.forEach(k => o[k] = val(k)); DB.put('kv', { k: 'settings', v: o }).catch(() => {}); }
function setVals(o, keys) {
  keys.forEach(k => {
    const e = $(k); if (!e || o[k] === undefined) return;
    let v = o[k];
    if (k === 'shape' && v === 'rounded') v = 'round';
    if (e.type === 'checkbox') e.checked = !!v; else e.value = v;
    if (e.tagName === 'SELECT' && e.value !== String(v) && e.options.length) e.selectedIndex = 0;
  });
  if (keys.includes('shape')) markShape();
}
/* ---------------- shapes and deformations (lists come from core.js) ---------------- */
const shapeIcon = (id, ratio) => { const w = (ratio || 1.5) * 22, h = 22, d = VS.shapeD(id, w, h, 5); return `<svg width="34" height="26" viewBox="-1 -1 ${w + 2} 24"><path d="${d}" fill="currentColor"/></svg>`; };
$('shape').innerHTML = VS.SHAPES.map(([id, name]) => `<option value="${id}">${esc(name)}</option>`).join('');
$('shapePick').innerHTML = VS.SHAPES.map(([id, name, r]) => `<button type="button" data-shape="${id}" title="${esc(name)}" aria-label="${esc(name)}">${shapeIcon(id, r)}</button>`).join('');
$('wpType').innerHTML = VS.EFFECTS.map(([id, name], i) => `<option value="${id}">${i ? String(i).padStart(2, '0') + ' · ' : ''}${esc(name)}</option>`).join('');
$('pkShape').innerHTML = '<option value="">как у всех</option>' + VS.SHAPES.map(([id, name]) => `<option value="${id}">${esc(name)}</option>`).join('');
$('pkWarp').innerHTML = '<option value="">как у всех</option>' + VS.EFFECTS.map(([id, name]) => `<option value="${id}">${esc(name)}</option>`).join('');
function markShape() { const v = $('shape').value; for (const b of $('shapePick').children) b.setAttribute('aria-pressed', b.dataset.shape === v); }
$('shapePick').onclick = e => { const b = e.target.closest('button'); if (!b) return; $('shape').value = b.dataset.shape; markShape(); syncWhen(); saveSettings(); };
const WEAR_LIST = [['none', 'Нет'], ['cracks', 'Трещины'], ['scratches', 'Тонкие царапины'], ['edges', 'Стёртые края'], ['dust', 'Пыль и крапины'], ['chips', 'Сколы'], ['peel', 'Облезлая краска'], ['grunge', 'Гранж: всё понемногу']];
const DRAW_NAME = { none: 'без эффекта', pencil: 'карандаш', crayon: 'мелки', paint: 'краски' }, WEAR_NAME = Object.fromEntries(WEAR_LIST);
$('fxWear').innerHTML = WEAR_LIST.map(([id, name]) => `<option value="${id}">${esc(name)}</option>`).join('');
$('pkWear').innerHTML = '<option value="">как у всех</option>' + WEAR_LIST.map(([id, name]) => `<option value="${id}">${id === 'none' ? 'без потёртостей' : esc(name.toLowerCase())}</option>`).join('');
const SHAPE_NAME = Object.fromEntries(VS.SHAPES.map(s => [s[0], s[1]])), EFFECT_NAME = Object.fromEntries(VS.EFFECTS.map(s => [s[0], s[1]]));
const MERGE_NAME = Object.fromEntries(VS.MERGES.map(s => [s[0], s[1]]));
const MERGE_GROUP = { cut: 'Разрезы', shape: 'Формы дружбы', alt: 'Чередование', over: 'Перекрытие', blend: 'Переход' };
$('mgKind').innerHTML = Object.entries(MERGE_GROUP).map(([g, gn]) => `<optgroup label="${gn}">` + VS.MERGES.filter(m => m[2] === g).map(([id, name]) => `<option value="${id}">${esc(name)}</option>`).join('') + '</optgroup>').join('');

function loadSettings(o) {
  if (!o) return;
  // stage 1 kept only a background colour
  if (o.bgMode && o.bgKind === undefined) { o.bgKind = o.bgMode === 'none' ? 'none' : 'solid'; o.bgC1 = o.bgMode === 'white' ? '#ffffff' : (o.bgColor || '#ffffff'); }
  setVals(o, SETTINGS);
}
const getVals = keys => { const o = {}; keys.forEach(k => o[k] = val(k)); return o; };
/** Show only the fields that matter for the current choices (data-when="id", "id=a|b", "id!=a"). */
function syncWhen() {
  document.querySelectorAll('[data-when]').forEach(el => {
    const w = el.dataset.when, m = w.match(/^(\w+)(!?=)(.+)$/);
    let on;
    if (!m) on = !!val(w);
    else { const v = String(val(m[1])), list = m[3].split('|'); on = m[2] === '=' ? list.includes(v) : !list.includes(v); }
    el.hidden = !on;
  });
}

function toast(t, ms = 3500) { const e = $('toast'); e.textContent = t; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => e.hidden = true, ms); }

/* ---------------- licences & warnings ---------------- */
const ORG = /\b(emblem|coat[_ ]of[_ ]arms|logo|seal|insignia|badge|asean|united[_ ]nations|\bUN\b|european[_ ]union|nato|olympic|red[_ ]cross|red[_ ]crescent|interpol|unesco|unicef|who)\b/i;
const LIC_RANK = { green: 0, grey: 1, yellow: 2, red: 3 };
function licence(meta, name) {
  if (meta && meta.source === 'merge' && Array.isArray(meta.parts)) {
    // a merged work is as safe as its least safe part
    const parts = meta.parts.map(p => Object.assign({ caption: p.caption }, licence(p.meta, p.name)));
    const worst = parts.reduce((a, p) => LIC_RANK[p.lic] > LIC_RANK[a] ? p.lic : a, 'green');
    return { lic: worst, note: 'Слияние: ' + parts.map(p => p.caption + ' (' + p.note + ')').join('; ') };
  }
  if (!meta || !meta.source) return { lic: 'grey', note: 'Свой файл: лицензию проверь сам' };
  const L = (meta.license || '').toLowerCase(), R = (meta.restrictions || '').toLowerCase();
  const RU = { insignia: 'государственный символ', trademarked: 'товарный знак', personality: 'права на образ человека', ngo: 'символ организации', 'coat of arms': 'герб', communist: 'коммунистический символ (в некоторых странах запрещён)', nazi: 'нацистский символ', terrorism: 'символ террористической организации', 'ddr-flag': 'символ ГДР' };
  const rList = R.split('|').map(x => x.trim()).filter(x => x && x !== 'noresize');
  const rText = rList.map(x => RU[x] || x).join(', ');
  const HARD = ['trademarked', 'personality', 'nazi', 'terrorism'];
  if (rList.some(x => HARD.includes(x))) return { lic: 'red', note: 'Ограничения на Commons: ' + rText };
  if (rList.some(x => x !== 'insignia')) return { lic: 'yellow', note: 'Пометка на Commons: ' + rText + '. Проверь, можно ли продавать' };
  if (ORG.test(name || '')) return { lic: 'red', note: 'Эмблема или знак организации: продажа на стоках рискованна' };
  const ins = rList.includes('insignia') ? '. Пометка «государственный символ»: изображай без искажений' : '';
  if (/public domain|^pd\b|^pd-|cc0|cc-zero|no restrictions/.test(L)) return { lic: 'green', note: 'Общественное достояние (' + meta.license + ')' + ins };
  if (/by-sa|gfdl|share ?alike/.test(L)) return { lic: 'yellow', note: meta.license + ': для продажи на стоках рискованно' };
  if (/cc[- ]?by|attribution/.test(L)) return { lic: 'yellow', note: meta.license + ': нужна атрибуция автора' };
  return { lic: 'red', note: 'Лицензия неясна: ' + (meta.license || 'не указана') };
}
const ISO = /iso[ _-]?7010|iso[ _-]?3864|safety[ _]sign|\b[EFMPW]\d{3}\b/i;
const isISO = (name, cats) => ISO.test(name || '') || ISO.test(cats || '');

/* ---------------- similarity (dHash of a small render) ---------------- */
/** Tiny colour thumbnail (16×10 RGB) used to spot near-identical works. */
function dhash(svgText) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(new Blob([svgText], { type: 'image/svg+xml' }));
    const img = new Image();
    img.onload = () => {
      try {
        const W = 16, H = 10, c = document.createElement('canvas'); c.width = W; c.height = H;
        const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0, W, H);
        const d = x.getImageData(0, 0, W, H).data; let out = '';
        for (let i = 0; i < W * H; i++) out += String.fromCharCode(48 + (d[i * 4] >> 4), 48 + (d[i * 4 + 1] >> 4), 48 + (d[i * 4 + 2] >> 4));
        resolve(out);
      } catch (e) { resolve(''); }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(''); };
    img.src = url;
  });
}
/** mean colour difference per channel, 0–15 scale */
const hamming = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) n += Math.abs(a.charCodeAt(i) - b.charCodeAt(i)); return n / a.length; };
async function hashText(t) {
  const b = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

/* ---------------- Wikimedia ---------------- */
function wikiSource(input) {
  const raw = input.trim().replace(/\\&/g, '&');
  let host = 'commons.wikimedia.org', title = raw, search = null, link = false;
  if (/^https?:\/\//i.test(raw)) {
    const url = new URL(raw); link = true; host = url.hostname.toLowerCase().replace(/\.m\.wikipedia\.org$/, '.wikipedia.org');
    if (host === 'upload.wikimedia.org') { title = 'File:' + decodeURIComponent(url.pathname.split('/').pop()); host = 'commons.wikimedia.org'; }
    else {
      if (!(host === 'commons.wikimedia.org' || /^[a-z0-9-]+\.wikipedia\.org$/.test(host)) || url.port || url.username) throw Error('Поддерживаются ссылки Wikipedia и Wikimedia Commons');
      if (url.pathname.startsWith('/wiki/')) title = decodeURIComponent(url.pathname.slice(6));
      else if (url.pathname === '/w/index.php') title = url.searchParams.get('title') || 'Special:Search';
      else throw Error('Нужна ссылка на страницу, категорию, файл или поиск');
      if (/^Special:(?:MediaSearch|Search)$/i.test(title)) { search = url.searchParams.get('search')?.trim(); if (!search) throw Error('Пустой поисковый запрос'); }
    }
  }
  title = title.replace(/_/g, ' ').trim();
  if (!title || /[|<>\r\n]/.test(title)) throw Error('Проверь название: ' + input);
  if (!link && !/^(Category|File|Image):/i.test(title)) title = /\.svg$/i.test(title) ? 'File:' + title : 'Category:' + title;
  const name = search || title;
  const queries = search ? [{ generator: 'search', gsrnamespace: '6', gsrsearch: search + ' filetype:drawing', gsrlimit: '50' }] :
    /^Category:/i.test(title) ? [{ generator: 'categorymembers', gcmtitle: title, gcmtype: 'file', gcmlimit: '50' }] :
    /^(File|Image):/i.test(title) ? [{ titles: title.replace(/^Image:/i, 'File:'), redirects: '1' }] :
    [{ generator: 'images', titles: title, redirects: '1', gimlimit: '50' }];
  return { host, name, key: host + '|' + title + '|' + (search || ''), queries };
}
async function wmApi(host, query, signal) {
  const params = new URLSearchParams({ action: 'query', format: 'json', formatversion: 2, origin: '*', prop: 'imageinfo', iiprop: 'url|mime|extmetadata|sha1', iiurlwidth: '160', iiextmetadatafilter: 'Artist|LicenseShortName|LicenseUrl|Restrictions|Categories|ObjectName', ...query });
  for (let attempt = 0; ; attempt++) {
    signal.throwIfAborted();
    const r = await fetch('https://' + host + '/w/api.php?' + params, { signal });
    const j = r.ok ? await r.json() : {};
    if (r.ok && !j.error) return j;
    const transient = [429, 502, 503, 504].includes(r.status) || ['maxlag', 'ratelimited'].includes(j.error?.code);
    if (!transient || attempt >= 3) throw Error(j.error?.info || 'Wikimedia HTTP ' + r.status);
    status('Wikimedia занята, повторяю запрос…');
    await new Promise(res => setTimeout(res, Math.min(30, Number(r.headers.get('retry-after')) || 2 ** attempt) * 1000));
  }
}
const plain = html => { const d = document.createElement('div'); d.innerHTML = html || ''; return d.textContent.replace(/\s+/g, ' ').trim(); };
let scanAbort = null;
const status = t => { $('wmStatus').textContent = t; };
async function scan() {
  const lines = $('wmInput').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  if (!lines.length) return toast('Вставь категорию, ссылку или имя файла');
  let sources;
  try { sources = [...new Map(lines.map(l => { const s = wikiSource(l); return [s.key, s]; })).values()]; }
  catch (e) { return toast(e.message); }
  // single files on Commons go out in batches of 50 titles per request
  const files = sources.filter(s => s.host === 'commons.wikimedia.org' && s.queries[0].titles);
  if (files.length > 1) {
    sources = sources.filter(s => !files.includes(s));
    for (let i = 0; i < files.length; i += 50) {
      const part = files.slice(i, i + 50);
      sources.push({ host: 'commons.wikimedia.org', name: 'Файлы ' + (i + 1) + '–' + (i + part.length), key: 'files' + i, queries: [{ titles: part.map(s => s.queries[0].titles).join('|'), redirects: '1' }] });
    }
  }
  scanAbort = new AbortController();
  const signal = scanAbort.signal;
  $('wmFind').disabled = true; $('wmStop').hidden = false;
  const found = new Map();
  state.results = []; state.selected.clear(); renderResults();
  try {
    for (const src of sources) for (const q of src.queries) {
      let cont = {};
      do {
        status(src.name + ' · найдено SVG: ' + found.size);
        const r = await wmApi(src.host, { ...q, ...cont }, signal);
        for (const p of r.query?.pages || []) {
          const i = p.imageinfo?.[0];
          if (i?.mime !== 'image/svg+xml' || !i.url) continue;
          const key = i.sha1 || i.url;
          if (found.has(key) || [...found.values()].some(f => f.page === i.descriptionurl)) continue;
          const m = i.extmetadata || {};
          const name = p.title.replace(/^[^:]+:/, '').replace(/\.svg$/i, '');
          found.set(key, {
            id: 'wm_' + (i.sha1 || key), name, url: i.url, page: i.descriptionurl, thumb: i.thumburl || i.url, sha1: i.sha1,
            meta: { source: 'commons', page: i.descriptionurl, url: i.url, author: plain(m.Artist?.value), license: plain(m.LicenseShortName?.value), licenseUrl: m.LicenseUrl?.value || '', restrictions: plain(m.Restrictions?.value), categories: plain(m.Categories?.value) },
          });
        }
        // only follow continuation of the listing itself, not of file history (iistart = old versions)
        cont = r.continue ? Object.fromEntries(Object.entries(r.continue).filter(([k]) => k !== 'iistart')) : null;
        if (cont && !Object.keys(cont).some(k => k !== 'continue')) cont = null;
      } while (cont);
    }
    state.results = [...found.values()].sort((a, b) => collator.compare(a.name, b.name));
    state.results.forEach(r => { Object.assign(r, licence(r.meta, r.name)); r.iso = isISO(r.name, r.meta.categories); });
    status('Найдено SVG: ' + state.results.length + '. Отметь нужные и добавь в набор.');
  } catch (e) {
    status(e.name === 'AbortError' ? 'Остановлено. Найдено: ' + found.size : 'Ошибка: ' + e.message);
    if (e.name === 'AbortError') state.results = [...found.values()];
    state.results.forEach(r => { Object.assign(r, licence(r.meta, r.name)); r.iso = isISO(r.name, r.meta.categories); });
  } finally {
    $('wmFind').disabled = false; $('wmStop').hidden = true; scanAbort = null;
    renderResults();
  }
}
function renderResults() {
  const f = $('wmFilter').value.trim().toLowerCase();
  const inSet = new Set(state.items.map(i => i.sha1).filter(Boolean));
  const list = state.results.filter(r => !f || r.name.toLowerCase().includes(f));
  $('wmBar').hidden = !state.results.length;
  $('wmGrid').innerHTML = list.map(r => `<div class="it${state.selected.has(r.id) ? ' sel' : ''}${inSet.has(r.sha1) ? ' in' : ''}" data-id="${esc(r.id)}" title="${esc(r.name + '\n' + r.note + (r.iso ? '\nЗнак ISO: Zoonar такие отклонял' : '') + (inSet.has(r.sha1) ? '\nУже в наборе' : ''))}">
    <span class="dot ${r.lic}"></span><img loading="lazy" src="${esc(r.thumb)}" alt=""><div class="nm">${r.iso ? '⚠ ' : ''}${esc(r.name)}</div></div>`).join('');
  $('wmAdd').textContent = 'Добавить в набор (' + state.selected.size + ')';
}

/* ---------------- set ---------------- */
function captionFrom(name) {
  let c = name.replace(/_/g, ' ').trim();
  if ($('stripPrefix').checked) c = c.replace(/^(flag|flags|coat of arms|emblem|map|logo)\s+of\s+(the\s+)?/i, '').replace(/\s*\((?:[^()]*)\)\s*$/, '');
  return c.charAt(0).toUpperCase() + c.slice(1);
}
async function addItems(list) {
  let added = 0;
  for (const it of list) {
    if (state.items.some(x => x.id === it.id)) continue;
    state.items.push(it); added++;
    DB.put('items', strip(it)).catch(() => {});
  }
  renderSet();
  if (added) queuePrepare();
  return added;
}
const strip = it => ({ id: it.id, name: it.name, caption: it.caption, svg: it.svg, meta: it.meta, sha1: it.sha1, lic: it.lic, note: it.note, iso: it.iso, hash: it.hash, order: it.order, ov: it.ov || null, prep: it.prep && it.prep.status === 'ok' && it.packed ? it.prep : null, packed: it.prep && it.prep.status === 'ok' ? it.packed || null : null, smart: it.packed && it.smart ? it.smart : null });
/** Keep the smart-fit copies the worker just made, so a later visit does not redo them (four per work at most). */
function keepSmart(list) {
  for (const s of list || []) {
    const it = state.items.find(i => i.id === s.id);
    if (!it || !it.packed) continue;
    const sm = Object.assign({}, it.smart || {});
    delete sm[s.suffix]; sm[s.suffix] = s.packed;
    const keys = Object.keys(sm); while (keys.length > 4) delete sm[keys.shift()];
    it.smart = sm;
    DB.put('items', strip(it)).catch(() => {});
  }
}
/** The item's own settings, as the worker reads them. */
function ovOf(it) { const o = it.ov; if (!o) return null; const r = {}; if (o.shape) r.shape = o.shape; if (o.box) r.box = o.box; if (o.sticker != null) r.sticker = o.sticker; if (o.warp) r.warp = o.warp === 'off' ? { type: 'off' } : { type: o.warp, power: +$('wpPow').value || 50, reverse: $('wpRev').checked }; if (o.draw) r.draw = o.draw; if (o.wear) r.wear = o.wear; return Object.keys(r).length ? r : null; }
async function addSelected() {
  const pick = state.results.filter(r => state.selected.has(r.id) && !state.items.some(i => i.id === r.id));
  if (!pick.length) return toast('Ничего не выбрано');
  $('wmAdd').disabled = true;
  let done = 0, fail = 0;
  const out = [];
  const queue = pick.slice();
  const workerFn = async () => {
    while (queue.length) {
      const r = queue.shift();
      try {
        const res = await fetch(r.url);
        if (!res.ok) throw Error('HTTP ' + res.status);
        const svg = await res.text();
        if (!/<svg[\s>]/i.test(svg)) throw Error('не SVG');
        out.push({ id: r.id, name: r.name, caption: captionFrom(r.name), svg, meta: r.meta, sha1: r.sha1, lic: r.lic, note: r.note, iso: r.iso, order: Date.now() + out.length });
      } catch (e) { fail++; }
      done++; status('Загружаю SVG: ' + done + ' из ' + pick.length + (fail ? ', ошибок: ' + fail : ''));
    }
  };
  await Promise.all([workerFn(), workerFn(), workerFn(), workerFn()]);
  out.sort((a, b) => collator.compare(a.name, b.name));
  out.forEach((o, i) => o.order = Date.now() + i);
  for (const o of out) o.hash = await dhash(o.svg);
  const n = await addItems(out);
  state.selected.clear(); renderResults();
  $('wmAdd').disabled = false;
  status('Добавлено в набор: ' + n + (fail ? '. Не загрузились: ' + fail : ''));
}
async function addLocal(files) {
  const out = [];
  for (const f of files) {
    const svg = await f.text();
    if (!/<svg[\s>]/i.test(svg)) { toast(f.name + ': это не SVG'); continue; }
    const sha1 = await hashText(svg);
    const name = f.name.replace(/\.svg$/i, '');
    out.push(Object.assign({ id: 'local_' + sha1, name, caption: captionFrom(name), svg, meta: null, sha1, iso: isISO(name), order: Date.now() + out.length, hash: await dhash(svg) }, licence(null, name)));
  }
  const n = await addItems(out);
  toast('Добавлено своих файлов: ' + n);
}
function findSimilar() {
  const items = state.items;
  items.forEach(i => { i.similar = null; i.dup = null; });
  for (let a = 0; a < items.length; a++) for (let b = a + 1; b < items.length; b++) {
    const A = items[a], B = items[b];
    if (A.sha1 && A.sha1 === B.sha1) { B.dup = A.caption; continue; }
    if (A.hash && B.hash && A.hash.length === 480 && B.hash.length === 480 && hamming(A.hash, B.hash) < 0.8) { B.similar = B.similar || A.caption; A.similar = A.similar || B.caption; }
  }
}
function renderSet() {
  findSimilar();
  const items = state.items;
  $('setCount').textContent = items.length ? '· ' + items.length : '';
  const c = { green: 0, yellow: 0, red: 0, grey: 0 };
  items.forEach(i => c[i.lic || 'grey']++);
  const iso = items.filter(i => i.iso).length, sim = items.filter(i => i.similar || i.dup).length, wait = items.filter(i => !i.prep || !['ok', 'error'].includes(i.prep.status)).length, errs = items.filter(i => i.prep && i.prep.status === 'error').length;
  $('setSummary').innerHTML = items.length ? `<span class="dot green"></span> ${c.green} · <span class="dot yellow"></span> ${c.yellow} · <span class="dot red"></span> ${c.red}${c.grey ? ' · <span class="dot grey"></span> ' + c.grey : ''}${iso ? ' · знаков ISO: ' + iso : ''}${sim ? ' · похожих: ' + sim : ''}${wait ? ' · в обработке: ' + wait : ''}${errs ? ' · с ошибкой: ' + errs : ''}` : 'Набор пуст';
  const ul = $('setList');
  ul.innerHTML = items.map((it, i) => {
    const b = [];
    const p = it.prep;
    if (!p) b.push('<span class="badge wait" title="Ждёт обработки">…</span>');
    else if (p.status === 'busy') b.push('<span class="badge wait" title="Обрабатывается">⏳</span>');
    else if (p.status === 'error') b.push(`<span class="badge bad" title="${esc(p.error)}">ошибка</span>`);
    else {
      const s = p.stats || {};
      const lost = [s.text && s.text + ' текст', s.image && s.image + ' растр', s.filter && s.filter + ' эффекты'].filter(Boolean);
      if (lost.length) b.push(`<span class="badge bad" title="Пропущено при обработке: ${esc(lost.join(', '))}. Сверь с оригиналом.">пропуски</span>`);
      if (s.mask) b.push('<span class="badge" title="Маски заменены обрезкой по их форме">маска</span>');
      if (p.diff != null && p.diff > 0.03) b.push(`<span class="badge bad" title="После обработки работа отличается от оригинала примерно на ${Math.round(p.diff * 100)}% площади. Сравни с оригиналом перед отправкой.">отличается</span>`);
    }
    if (it.meta && it.meta.source === 'merge') b.push(`<span class="badge merge" title="${esc('Слияние: ' + (MERGE_NAME[it.meta.kind] || '') + '. Из работ: ' + (it.meta.parts || []).map(p => p.caption).join(', '))}">${esc((MERGE_NAME[it.meta.kind] || 'слияние').toLowerCase())}</span>`);
    if (it.iso) b.push('<span class="badge" title="Знак ISO 7010: Zoonar такие отклонял, проверь правила стока">ISO</span>');
    if (it.dup) b.push(`<span class="badge bad" title="Тот же файл, что «${esc(it.dup)}»">дубль</span>`);
    else if (it.similar) b.push(`<span class="badge" title="Очень похож на «${esc(it.similar)}». Стоки отклоняют слишком похожие работы.">похож</span>`);
    if (it.ov) {
      const o = it.ov, t = [o.shape && SHAPE_NAME[o.shape], o.box && 'фон обрезан', o.sticker === true && 'наклейка', o.sticker === false && 'без наклейки', o.warp && (o.warp === 'off' ? 'без деформации' : EFFECT_NAME[o.warp]), o.draw && DRAW_NAME[o.draw], o.wear && (o.wear === 'none' ? 'без потёртостей' : WEAR_NAME[o.wear].toLowerCase())].filter(Boolean);
      if (t.length) b.push(`<span class="badge own" title="Свои настройки: ${esc(t.join(', '))}">${esc(t[0])}${t.length > 1 ? ' +' + (t.length - 1) : ''}</span>`);
    }
    const tip = [it.note, it.meta?.author && 'Автор: ' + it.meta.author, p && p.status === 'ok' && ('Цветов: ' + p.colors + ', обработка ' + (p.ms / 1000).toFixed(1) + ' с')].filter(Boolean).join('\n');
    return `<li data-i="${i}"${state.picked.has(it.id) ? ' class="on"' : ''}><input type="checkbox" class="pick" data-id="${esc(it.id)}"${state.picked.has(it.id) ? ' checked' : ''} title="Выделить, чтобы дать свои настройки"><img src="${it._url || (it._url = URL.createObjectURL(new Blob([it.svg], { type: 'image/svg+xml' })))}" alt="" title="${esc(it.name)}"><span class="dot ${it.lic || 'grey'}" title="${esc(tip)}"></span><input class="cap" value="${esc(it.caption)}" data-i="${i}" title="Подпись под работой">${b.join('')}<button class="rm" data-i="${i}" title="Убрать из набора">×</button></li>`;
  }).join('');
  renderPicks();
}
/* ---------------- own settings for picked works ---------------- */
function renderPicks() {
  for (const id of [...state.picked]) if (!state.items.some(i => i.id === id)) state.picked.delete(id);
  const n = state.picked.size;
  $('pickCount').textContent = n ? 'выбрано: ' + n : 'отметь работы, чтобы дать им свою форму';
  $('pickBar').hidden = !n;
  if (!n) return;
  const canMerge = n >= 2 && n <= 4;
  $('mgCtl').hidden = !canMerge;
  $('mgHint').textContent = canMerge ? 'Порядок как при отметке: ' + state.items.filter(i => state.picked.has(i.id)).sort((a, b) => [...state.picked].indexOf(a.id) - [...state.picked].indexOf(b.id)).map(i => i.caption).join(' → ') + '. Первая встанет слева или сверху.'
    : n > 4 ? 'Для слияния отметь не больше 4 работ.' : 'Для слияния отметь от 2 до 4 работ.';
  const sel = state.items.filter(i => state.picked.has(i.id));
  const same = f => { const v = sel.map(f); return v.every(x => x === v[0]) ? v[0] : null; };
  $('pkShape').value = same(i => (i.ov && i.ov.shape) || '') ?? '';
  const st = same(i => i.ov && i.ov.sticker != null ? (i.ov.sticker ? '1' : '0') : '');
  $('pkSticker').value = st ?? '';
  $('pkWarp').value = same(i => (i.ov && i.ov.warp) || '') ?? '';
  $('pkDraw').value = same(i => (i.ov && i.ov.draw) || '') ?? '';
  $('pkWear').value = same(i => (i.ov && i.ov.wear) || '') ?? '';
}
function setOwn(fn) {
  for (const it of state.items) {
    if (!state.picked.has(it.id)) continue;
    const o = Object.assign({}, it.ov || {}); fn(o);
    for (const k of Object.keys(o)) if (o[k] == null || o[k] === '') delete o[k];
    it.ov = Object.keys(o).length ? o : null;
    DB.put('items', strip(it)).catch(() => {});
  }
  renderSet();
}
$('setList').addEventListener('change', e => {
  if (!e.target.classList.contains('pick')) return;
  const id = e.target.dataset.id;
  if (e.target.checked) state.picked.add(id); else state.picked.delete(id);
  e.target.closest('li').classList.toggle('on', e.target.checked);
  renderPicks();
});
$('pickAll').onclick = () => { state.items.forEach(i => state.picked.add(i.id)); renderSet(); };
$('pickNone').onclick = () => { state.picked.clear(); renderSet(); };
$('pkShape').onchange = () => { const v = $('pkShape').value; setOwn(o => { o.shape = v || null; if (!v) o.box = null; }); };
$('pkSticker').onchange = () => { const v = $('pkSticker').value; setOwn(o => { o.sticker = v === '' ? null : v === '1'; }); };
$('pkWarp').onchange = () => { const v = $('pkWarp').value; setOwn(o => { o.warp = v || null; }); };
$('pkDraw').onchange = () => { const v = $('pkDraw').value; setOwn(o => { o.draw = v || null; }); };
$('pkWear').onchange = () => { const v = $('pkWear').value; setOwn(o => { o.wear = v || null; }); };
$('pkReset').onclick = () => setOwn(o => { for (const k of Object.keys(o)) delete o[k]; });
$('pkDetect').onclick = async () => {
  const ids = state.items.filter(i => state.picked.has(i.id) && i.prep && i.prep.status === 'ok').map(i => i.id);
  if (!ids.length) return toast('Выбранные работы ещё обрабатываются');
  try {
    const r = await call({ type: 'detect', ids, gradients: $('gradients').checked });
    const found = new Map(r.shapes.map(x => [x.id, x]));
    let n = 0;
    for (const it of state.items) {
      const d = found.get(it.id); if (!d) continue;
      const o = Object.assign({}, it.ov || {});
      if (d.shape !== 'rect') { o.shape = d.shape; o.box = d.box; n++; } else { delete o.shape; delete o.box; }
      it.ov = Object.keys(o).length ? o : null;
      DB.put('items', strip(it)).catch(() => {});
    }
    renderSet();
    toast(n ? `Форма найдена у ${n} из ${ids.length}: круг, треугольник или квадрат` : 'Особой формы не нашлось: работы остаются как есть');
  } catch (e) { toast('Не получилось: ' + e.message); }
};

/* ---------------- merging 2–4 works into a new one ---------------- */
const joinCaps = list => list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' & ' + list[list.length - 1];
function mergeMeta(parts, kind) {
  const all = f => parts.map(p => (p.meta && p.meta[f]) || '').filter(Boolean);
  return { source: 'merge', kind, parts: parts.map(p => ({ name: p.name, caption: p.caption, meta: p.meta || null })),
    page: all('page').join(' | '), url: all('url').join(' | '), author: all('author').join('; '), license: [...new Set(all('license'))].join('; '),
    licenseUrl: [...new Set(all('licenseUrl'))].join(' | '), restrictions: [...new Set(all('restrictions'))].join('; '), categories: all('categories').join('|') };
}
let merging = false;
async function mergePicked(kinds) {
  if (merging) return;
  const order = [...state.picked];
  const sel = state.items.filter(i => state.picked.has(i.id)).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  if (sel.length < 2 || sel.length > 4) return toast('Отметь от 2 до 4 работ');
  const grad = $('gradients').checked;
  if (sel.some(i => !i.prep || i.prep.status !== 'ok' || i.prep.grad !== grad)) { queuePrepare(); return toast('Выбранные работы ещё обрабатываются'); }
  merging = true;
  $('mgOne').disabled = $('mgAll').disabled = true; $('mgBar').hidden = false; $('mgProgress').style.width = '0';
  try {
    const r = await call({ type: 'merge', ids: sel.map(i => i.id), kinds, gradients: grad }, p => { $('mgProgress').style.width = (p * 100).toFixed(0) + '%'; });
    const parts = sel.map(i => ({ name: i.name, caption: i.caption, meta: i.meta }));
    const out = [], bad = [];
    for (const x of r.results) {
      if (x.error) { bad.push(MERGE_NAME[x.kind] + ': ' + x.error); continue; }
      const sha1 = await hashText(x.svg), meta = mergeMeta(parts, x.kind);
      const name = 'Merge of ' + sel.map(i => i.name).join(' and ') + ' (' + x.kind + ')';
      out.push(Object.assign({ id: 'merge_' + sha1, name, caption: joinCaps(sel.map(i => i.caption)), svg: x.svg, meta, sha1,
        iso: sel.some(i => i.iso), order: Date.now() + out.length, hash: await dhash(x.svg) }, licence(meta, name)));
    }
    const n = await addItems(out);
    if ($('mgDrop').checked && n) {
      const ids = new Set(sel.map(i => i.id));
      for (const it of sel) { DB.del('items', it.id).catch(() => {}); if (it._url) URL.revokeObjectURL(it._url); }
      state.items = state.items.filter(i => !ids.has(i.id));
      call({ type: 'forget', ids: [...ids] }).catch(() => {});
      ids.forEach(id => state.picked.delete(id));
      renderSet(); renderResults();
    }
    toast((n ? `Новых работ из слияния: ${n}. Они в конце набора.` : 'Такие слияния уже есть в наборе') + (bad.length ? ' Не получилось: ' + bad.join('; ') : ''), 5000);
  } catch (e) { toast('Не слилось: ' + e.message, 6000); }
  finally { merging = false; $('mgOne').disabled = $('mgAll').disabled = false; $('mgBar').hidden = true; }
}
$('mgOne').onclick = () => mergePicked([$('mgKind').value]);
$('mgAll').onclick = () => mergePicked(VS.MERGES.map(m => m[0]));
$('mgKind').onchange = $('mgDrop').onchange = saveSettings;

/* ---------------- saved processing and set archive ---------------- */
/** Hands the kept processing results back to the worker, so nothing is processed twice. */
async function restorePrepared(items) {
  items = (items || state.items).filter(i => i.prep && i.prep.status === 'ok' && i.prep.check === CHECK && !i.prep.grad && i.packed);
  for (let k = 0; k < items.length; k += 20) {
    const part = items.slice(k, k + 20);
    try {
      const r = await call({ type: 'restore', items: part.map(i => ({ id: i.id, svg: i.svg, packed: i.packed, smart: i.smart || null })) });
      for (const id of r.bad) { const it = state.items.find(i => i.id === id); if (it) { it.prep = null; it.packed = null; } }
    } catch (e) { part.forEach(i => { i.prep = null; i.packed = null; }); }
  }
  for (const it of state.items) if (it.prep && it.prep.status === 'ok' && !it.packed && !it.prep.grad) it.prep = null;
  renderSet();
}
const blobToData = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(b); });
$('setSave').onclick = async () => {
  if (!state.items.length) return toast('Набор пуст');
  if (stillBusy()) return toast('Дождись конца обработки: тогда архив откроется без ожидания');
  try {
    const textures = [];
    for (const t of state.textures) textures.push({ id: t.id, name: t.name, kind: t.kind, data: t.kind === 'svg' ? t.data : await blobToData(t.data) });
    const doc = { kind: 'vector-studio-2-set', v: 1, at: new Date().toISOString(), check: CHECK, items: state.items.map(strip), settings: getVals(SETTINGS), styles: state.styles, textures };
    const gz = await new Response(new Blob([JSON.stringify(doc)]).stream().pipeThrough(new CompressionStream('gzip'))).blob();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(gz); a.download = ($('fileName').value.trim() || 'vector-set').replace(/[^\w.-]+/g, '-') + '.vsset';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 8000);
    toast(`Архив набора сохранён (работ: ${state.items.length}), ${(gz.size / 1048576).toFixed(1)} МБ`);
  } catch (e) { toast('Не сохранилось: ' + e.message, 6000); }
};
$('setOpen').onchange = async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  try {
    const txt = await new Response(f.stream().pipeThrough(new DecompressionStream('gzip'))).text();
    const doc = JSON.parse(txt);
    if (doc.kind !== 'vector-studio-2-set' || !Array.isArray(doc.items)) throw Error('это не архив набора Vector Studio 2');
    if (state.items.length && !confirm(`Заменить текущий набор (${state.items.length}) архивом (${doc.items.length})?`)) return;
    // clear the current set
    call({ type: 'forget', ids: state.items.map(i => i.id) }).catch(() => {});
    for (const it of state.items) { DB.del('items', it.id).catch(() => {}); if (it._url) URL.revokeObjectURL(it._url); }
    state.items = doc.items.map((it, i) => Object.assign(it, { order: i }));
    state.picked.clear();
    for (const it of state.items) { Object.assign(it, licence(it.meta, it.name)); await DB.put('items', strip(it)).catch(() => {}); }
    for (const t of doc.textures || []) {
      if (state.textures.some(x => x.id === t.id)) continue;
      const data = t.kind === 'svg' ? t.data : await (await fetch(t.data)).blob();
      const tt = { id: t.id, name: t.name, kind: t.kind, data }; state.textures.push(tt); await DB.put('textures', tt).catch(() => {});
    }
    for (const st of doc.styles || []) if (st && st.name && !state.styles.some(x => x.name === st.name)) state.styles.push(st);
    saveStyles(); renderStyles(''); renderTexOptions();
    if (doc.settings) { loadSettings(doc.settings); syncWhen(); saveSettings(); }
    if ($('texSel').value) loadTexture($('texSel').value);
    await restorePrepared();
    renderSet(); renderResults();
    queuePrepare();
    toast(`Архив открыт, работ в наборе: ${state.items.length}`);
  } catch (err) { toast('Не открылся: ' + err.message, 6000); }
};

/* ---------------- background preparation ---------------- */
let preparing = false;
const CHECK = 2; // version of the self-check below; older results are redone once
async function queuePrepare() {
  if (preparing) return;
  preparing = true;
  const grad = $('gradients').checked;
  try {
    for (;;) {
      const it = state.items.find(i => !i.prep || (i.prep.status !== 'ok' && i.prep.status !== 'error') || (i.prep.grad !== grad || i.prep.check !== CHECK) && i.prep.status === 'ok');
      if (!it) break;
      it.prep = { status: 'busy', grad };
      renderSetSoon();
      try {
        const r = await call({ type: 'prepare', id: it.id, svg: it.svg, gradients: grad });
        it.prep = { status: 'ok', grad, check: CHECK, colors: r.colors, stats: r.stats, ms: r.ms, vb: r.vb };
        it.prep.diff = await compareRender(it.svg, r.preview, r.vb);
        if (!grad) { it.packed = r.packed || null; it.smart = null; DB.put('items', strip(it)).catch(() => {}); }
      } catch (e) { it.prep = { status: 'error', grad, error: e.message }; }
      renderSetSoon();
    }
  } finally { preparing = false; renderSet(); }
}
let rsTimer = null;
function renderSetSoon() { if (rsTimer) return; rsTimer = setTimeout(() => { rsTimer = null; renderSet(); }, 250); }

/* ---------------- self-check: processed artwork vs original ---------------- */
function loadImg(svgText) {
  return new Promise(res => {
    const url = URL.createObjectURL(new Blob([svgText], { type: 'image/svg+xml' }));
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); res(img); };
    img.onerror = () => { URL.revokeObjectURL(url); res(null); };
    img.src = url;
  });
}
/** Share of pixels (0–1) that clearly differ between the original and the processed version. */
async function compareRender(orig, processed, vb) {
  try {
    const W = 320, H = Math.max(16, Math.round(320 * vb[3] / vb[2]));
    // render the original through its viewBox at the same size
    const fixed = orig.replace(/<svg\b([^>]*?)(\/?)>/i, (m, a, sl) => '<svg' + a.replace(/\s(width|height|preserveAspectRatio|viewBox)\s*=\s*("[^"]*"|'[^']*')/gi, '') + ` width="${W}" height="${H}" viewBox="${vb.join(' ')}" preserveAspectRatio="none"${sl}>`);
    const [a, b] = await Promise.all([loadImg(fixed), loadImg(processed)]);
    if (!a || !b) return null;
    const px = img => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0, W, H); return x.getImageData(0, 0, W, H).data; };
    const A = px(a), B = px(b);
    // compare 16×16 block averages at 320 px: thin outlines of detailed emblems blur out,
    // real errors (a missing part, a wrong or lost colour) stay
    const S = 16;
    let bad = 0, n = 0;
    for (let by = 0; by + S <= H; by += S) for (let bx = 0; bx + S <= W; bx += S) {
      let d = [0, 0, 0];
      for (let y = by; y < by + S; y++) for (let x = bx; x < bx + S; x++) { const i = (y * W + x) * 4; d[0] += A[i] - B[i]; d[1] += A[i + 1] - B[i + 1]; d[2] += A[i + 2] - B[i + 2]; }
      n++;
      if ((Math.abs(d[0]) + Math.abs(d[1]) + Math.abs(d[2])) / (S * S) > 90) bad++;
    }
    return n ? bad / n : null;
  } catch (e) { return null; }
}

/* ---------------- textures ---------------- */
async function loadTexture(id) {
  $('texPreview').innerHTML = ''; $('texInfo').textContent = ''; $('texDelete').hidden = true;
  if (!id) return;
  $('texInfo').textContent = 'Готовлю текстуру…';
  try {
    let r;
    const side = $('texSide').value;
    if (id === 'proc') r = await call({ type: 'texture', id, kind: 'procedural', seed: 7, density: 1.5 });
    else {
      const t = state.textures.find(x => x.id === id);
      if (!t) throw Error('Текстура не найдена');
      $('texDelete').hidden = false;
      if (t.kind === 'svg') r = await call({ type: 'texture', id, kind: 'svg', svg: t.data, side });
      else {
        const img = await rasterData(t.data);
        r = await call({ type: 'texture', id, kind: 'raster', image: img, side, threshold: +$('texThr').value }, null, [img.data.buffer]);
      }
    }
    const url = URL.createObjectURL(new Blob([r.preview], { type: 'image/svg+xml' }));
    $('texPreview').innerHTML = `<img src="${url}" alt="">`;
    const sideRu = { dark: 'тёмное', light: 'светлое', opaque: 'непрозрачное' }[r.side] || '';
    $('texInfo').textContent = `Плитка ${Math.round(r.w)}×${Math.round(r.h)}, кусочков: ${r.parts}${sideRu ? ', вырезается ' + sideRu : ''}`;
  } catch (e) { $('texInfo').textContent = 'Не получилось: ' + e.message; }
}
async function rasterData(blob) {
  const bmp = await createImageBitmap(blob);
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); x.drawImage(bmp, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h);
  return { width: w, height: h, data: d.data };
}
function renderTexOptions() {
  const sel = $('texSel'), cur = sel.value;
  sel.innerHTML = '<option value="">Без текстуры</option><option value="proc">Тестовые царапины</option>' + state.textures.map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('');
  sel.value = [...sel.options].some(o => o.value === cur) ? cur : '';
}
async function addTextureFile(f) {
  const isSvg = /\.svg$/i.test(f.name) || f.type === 'image/svg+xml';
  const t = { id: 'tex_' + Date.now(), name: f.name, kind: isSvg ? 'svg' : 'raster', data: isSvg ? await f.text() : f };
  state.textures.push(t);
  await DB.put('textures', t).catch(() => {});
  renderTexOptions();
  $('texSel').value = t.id; saveSettings();
  loadTexture(t.id);
}

/* ---------------- build ---------------- */
/** Build options from field values (the page's own, or a suggested look merged over them). */
function options(v) {
  v = v || getVals(SETTINGS);
  const tex = v.texSel;
  const n = (x, d) => { const k = parseFloat(x); return isNaN(k) ? d : k; };
  return {
    cols: n(v.cols, 0), ratio: v.ratio === 'custom' ? Math.max(0.2, Math.min(5, n(v.rw, 3) / (n(v.rh, 2) || 1))) : n(v.ratio, 1.5),
    mode: v.fitMode || 'smart', align: v.align || 'smart',
    warp: v.wpType && v.wpType !== 'off' ? { type: v.wpType, power: n(v.wpPow, 50), reverse: !!v.wpRev } : null,
    stickerMax: state.items.some(i => i.ov && i.ov.sticker === true) ? n(v.stW, 16) : 0,
    cellW: n(v.cellW, 600) || 600, gap: n(v.gap, 60), margin: n(v.margin, 120),
    captions: !!v.captions, capSize: n(v.capSize, 40) || 40, capColor: v.capColor,
    fit: !!v.fit, centerLast: !!v.centerLast, cutCaptions: !!v.cutCaptions,
    gradients: !!v.gradients, dec: n(v.dec, 1), minArea: n(v.minArea, 0.5),
    texture: tex ? { id: tex, size: n(v.texSize, 1) || 1, rotate: n(v.texRot, 0) } : null,
    fx: { draw: v.fxDraw || 'none', drawBase: v.fxDrawBase || 'same', pow: n(v.fxPow, 2), outline: v.fxOutline || 'none', outW: n(v.fxOutW, 6),
      outColor: v.fxOutAuto === false ? v.fxOutColor : '', glow: v.fxGlow || 'none', glowSize: n(v.fxGlowSize, 36), glowColor: v.fxGlowAuto === false ? v.fxGlowColor : '',
      wear: v.fxWear || 'none', wearPow: n(v.fxWearPow, 2), layers: v.fxLayers || 'same', seed: n(v.fxSeed, 1) || 1 },
    style: {
      header: { on: !!v.hdOn, title: v.hdTitle, sub: v.hdSub, size: n(v.hdSize, 180), subSize: Math.round(n(v.hdSize, 180) * 0.42), align: v.hdAlign, color: v.hdColor, subColor: v.hdSubColor, band: v.hdBand, bandColor: v.hdBandColor, deco: v.hdDeco || 'none' },
      shape: v.shape, radius: n(v.radius, 30),
      frame: { on: !!v.frOn, width: n(v.frW, 12), color: v.frColor },
      shadow: { on: !!v.shOn, dx: n(v.shX, 10), dy: n(v.shY, 12), color: v.shColor },
      card: { on: !!v.cdOn, color: v.cdColor, pad: n(v.cdPad, 28), radius: n(v.cdRadius, 30) },
      bg: { kind: v.bgKind || 'none', color: v.bgC1, color2: v.bgC2, dir: v.bgDir, scale: n(v.bgScale, 1) },
      sticker: { on: !!v.stOn, width: n(v.stW, 16), color: v.stColor || '#ffffff' },
    },
  };
}
function readyItems() { return state.items.filter(i => i.prep && i.prep.status === 'ok' && i.prep.grad === $('gradients').checked); }
function stillBusy() { return readyItems().length < state.items.filter(i => !i.prep || i.prep.status !== 'error').length; }
async function build() {
  if (state.building) return;
  const ready = readyItems();
  if (!state.items.length) return toast('Набор пуст');
  if (stillBusy()) { toast('Ещё идёт обработка, подожди немного'); queuePrepare(); return; }
  state.building = true;
  $('build').disabled = true; $('progress').style.width = '0';
  $('buildInfo').textContent = 'Собираю…';
  try {
    const t0 = Date.now();
    const r = await call({ type: 'build', entries: ready.map(i => ({ id: i.id, caption: i.caption, name: i.name, ov: ovOf(i) })), options: options() }, p => { $('progress').style.width = (p * 100).toFixed(0) + '%'; });
    keepSmart(r.smart);
    state.svg = r.svg; state.report = r.report;
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
    state.previewUrl = URL.createObjectURL(new Blob([r.svg], { type: 'image/svg+xml' }));
    $('preview').src = state.previewUrl; $('preview').hidden = false; $('previewEmpty').hidden = true;
    const rep = r.report;
    $('buildInfo').textContent = `${rep.W}×${rep.H} px · ${(rep.bytes / 1048576).toFixed(2)} МБ · ${((Date.now() - t0) / 1000).toFixed(1)} с`;
    renderAudit(r.audit, rep);
    $('download').disabled = false;
  } catch (e) { $('buildInfo').textContent = ''; toast('Не собралось: ' + e.message, 6000); }
  finally { state.building = false; $('build').disabled = false; }
}
function renderAudit(audit, rep) {
  $('audit').innerHTML = audit.map(a => `<li class="${a.ok ? 'ok' : 'no'}">${esc(a.label)}<span class="v">${esc(a.value)}</span></li>`).join('');
  const w = [];
  const items = state.items;
  const red = items.filter(i => i.lic === 'red'), yellow = items.filter(i => i.lic === 'yellow'), grey = items.filter(i => i.lic === 'grey');
  if (red.length) w.push(['bad', 'Красная лицензия или эмблема: ' + red.map(i => i.caption).join(', ')]);
  if (yellow.length) w.push(['', 'Жёлтая пометка (CC BY/BY-SA с атрибуцией или особая пометка на Commons, подробности при наведении на точку): проверь перед продажей. ' + yellow.map(i => i.caption).join(', ')]);
  if (grey.length) w.push(['', 'Свои файлы, лицензию проверь сам: ' + grey.length]);
  const iso = items.filter(i => i.iso);
  if (iso.length) w.push(['bad', 'Знаки ISO 7010: Zoonar такие отклонял. ' + iso.map(i => i.caption).join(', ')]);
  const sim = items.filter(i => i.similar || i.dup);
  if (sim.length) w.push(['', 'Похожие или повторяющиеся работы: ' + sim.map(i => i.caption).join(', ')]);
  const diff = items.filter(i => i.prep && i.prep.diff != null && i.prep.diff > 0.03);
  if (diff.length) w.push(['bad', 'После обработки отличаются от оригинала, проверь их: ' + diff.map(i => i.caption).join(', ')]);
  const lost = items.filter(i => i.prep && i.prep.stats && (i.prep.stats.text || i.prep.stats.image || i.prep.stats.filter));
  if (lost.length) w.push(['bad', 'В исходниках был текст, растр или эффекты, они пропущены: ' + lost.map(i => i.caption).join(', ')]);
  if (rep.cutFail) w.push(['bad', 'Не удалось вырезать текстуру в ' + rep.cutFail + ' контурах, они оставлены целыми']);
  if (rep.gradients) w.push(['', 'Градиентов в файле: ' + rep.gradients + '. Перед отправкой проверь EPS на растровые куски.']);
  $('warnings').innerHTML = w.map(([c, t]) => `<div class="${c}">${esc(t)}</div>`).join('');
}
function download() {
  if (!state.svg) return;
  const name = ($('fileName').value.trim() || 'vector-set').replace(/[^\w.-]+/g, '-').replace(/\.svg$/i, '') + '.svg';
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([state.svg], { type: 'image/svg+xml' }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ---------------- saved styles ---------------- */
function renderStyles(sel) {
  const s = $('styleSel'), cur = sel ?? s.value;
  s.innerHTML = '<option value="">— не выбран —</option>' + state.styles.map(x => `<option value="${esc(x.name)}">${esc(x.name)}</option>`).join('');
  s.value = state.styles.some(x => x.name === cur) ? cur : '';
}
function saveStyles() { DB.put('kv', { k: 'styles', v: state.styles }).catch(() => {}); }
function applyLook(v) {
  setVals(v, LOOK_KEYS);
  syncWhen(); saveSettings();
}
$('styleSel').onchange = () => {
  const st = state.styles.find(x => x.name === $('styleSel').value);
  if (st) { applyLook(st.v); toast('Стиль «' + st.name + '» применён'); if (state.svg) build(); }
  saveSettings();
};
$('styleSave').onclick = () => {
  const name = (prompt('Название стиля', $('styleSel').value || 'Мой стиль') || '').trim().slice(0, 60);
  if (!name) return;
  const i = state.styles.findIndex(x => x.name === name);
  const st = { name, v: getVals(LOOK_KEYS), at: Date.now() };
  if (i >= 0) { if (!confirm('Стиль «' + name + '» уже есть. Заменить?')) return; state.styles[i] = st; } else state.styles.push(st);
  saveStyles(); renderStyles(name); saveSettings(); toast('Стиль «' + name + '» сохранён');
};
$('styleDel').onclick = () => {
  const name = $('styleSel').value; if (!name) return toast('Сначала выбери стиль');
  if (!confirm('Удалить стиль «' + name + '»?')) return;
  state.styles = state.styles.filter(x => x.name !== name); saveStyles(); renderStyles(''); saveSettings();
};
$('styleExport').onclick = () => {
  if (!state.styles.length) return toast('Своих стилей пока нет');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'vector-studio-2', styles: state.styles }, null, 1)], { type: 'application/json' }));
  a.download = 'vector-studio-styles.json'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
};
$('styleImport').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const j = JSON.parse(await f.text());
    const list = (Array.isArray(j) ? j : j.styles || []).filter(x => x && typeof x.name === 'string' && x.v && typeof x.v === 'object');
    let n = 0;
    for (const x of list) {
      const v = {}; LOOK_KEYS.forEach(k => { if (x.v[k] !== undefined && (typeof x.v[k] !== 'object')) v[k] = x.v[k]; });
      const name = x.name.trim().slice(0, 60) || 'Стиль';
      const i = state.styles.findIndex(y => y.name === name);
      if (i >= 0) state.styles[i] = { name, v, at: Date.now() }; else state.styles.push({ name, v, at: Date.now() });
      n++;
    }
    saveStyles(); renderStyles(); toast(n ? 'Загружено стилей: ' + n : 'В файле нет стилей');
  } catch (err) { toast('Не получилось прочитать файл стилей'); }
};

/* ---------------- layout suggestions ---------------- */
const full = h => /^#[0-9a-f]{3}$/i.test(h) ? '#' + [...h.slice(1)].map(c => c + c).join('') : h;
const h2a = h => { h = full(h); return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); };
const a2h = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const A = h2a(a), B = h2a(b); return a2h(A.map((v, i) => v + (B[i] - v) * t)); };
const hue = h => { const [r, g, b] = h2a(h).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (!d) return 0; const x = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (x * 60 + 360) % 360; };
function accents(pal) {
  const c = (pal || []).filter(p => p.sat > 0.45 && p.lum > 0.12 && p.lum < 0.75).map(p => full(p.hex));
  const a1 = c[0] ? mix(c[0], '#000000', 0.08) : '#e63946';
  const a2 = c.find(h => { const d = Math.abs(hue(h) - hue(a1)); return Math.min(d, 360 - d) > 60; }) || '#1d3557';
  return [a1, a2];
}
function looks(pal) {
  const [a1, a2] = accents(pal);
  const navy = mix(a2, '#000000', 0.55);
  const warm = '#ffd166';
  const base = { hdOn: true, cols: 0, margin: 120, captions: true };
  return [
    { name: 'Чистая классика', desc: 'Белый фон, лента из цветов набора', v: { ...base, hdDeco: 'stripes', stOn: false, hdAlign: 'center', hdColor: '#1a1a1a', hdSubColor: '#777777', hdBand: 'none', shape: 'rect', frOn: false, shOn: false, cdOn: false, bgKind: 'solid', bgC1: '#ffffff', capColor: '#1a1a1a', gap: 60 } },
    { name: 'Карточки', desc: 'Белые карточки с тенью, мягкий фон', v: { ...base, hdDeco: 'blocks', stOn: false, hdAlign: 'left', hdColor: mix(a2, '#000000', 0.35), hdSubColor: '#55606e', hdBand: 'line', hdBandColor: a1, shape: 'rounded', radius: 22, frOn: false, shOn: true, shX: 10, shY: 12, shColor: mix(mix(a1, '#ffffff', 0.86), '#000000', 0.2), cdOn: true, cdColor: '#ffffff', cdPad: 28, cdRadius: 30, bgKind: 'solid', bgC1: mix(a1, '#ffffff', 0.86), capColor: '#22313f', gap: 60 } },
    { name: 'Значки', desc: 'Круги с рамкой, фигуры вокруг заголовка', v: { ...base, hdDeco: 'confetti', stOn: false, hdAlign: 'center', hdColor: '#ffffff', hdSubColor: mix(a1, '#ffffff', 0.55), hdBand: 'none', shape: 'circle', frOn: true, frW: 14, frColor: '#ffffff', shOn: false, cdOn: false, bgKind: 'dots', bgC1: navy, bgC2: mix(navy, '#ffffff', 0.12), bgScale: 1, capColor: '#ffffff', gap: 60 } },
    { name: 'Яркий плакат', desc: 'Цветная полоса, ряд мини-работ, тени', v: { ...base, hdDeco: 'parade', stOn: false, hdAlign: 'center', hdColor: '#ffffff', hdSubColor: mix(warm, '#ffffff', 0.3), hdBand: 'band', hdBandColor: a1, shape: 'rounded', radius: 20, frOn: true, frW: 12, frColor: '#ffffff', shOn: true, shX: 12, shY: 12, shColor: '#1a1a1a', cdOn: false, bgKind: 'stripes', bgC1: mix(warm, '#ffffff', 0.75), bgC2: mix(warm, '#ffffff', 0.55), bgScale: 1.2, capColor: '#1a1a1a', gap: 80 } },
    { name: 'Наклейки', desc: 'Белый край по контуру, тень, волны в шапке', v: { ...base, hdDeco: 'wave', hdAlign: 'center', hdColor: mix(a2, '#000000', 0.4), hdSubColor: '#55606e', hdBand: 'none', shape: 'round', radius: 26, stOn: true, stW: 16, stColor: '#ffffff', frOn: false, shOn: true, shX: 8, shY: 10, shColor: mix(mix(a1, '#ffffff', 0.7), '#000000', 0.25), cdOn: false, bgKind: 'dots', bgC1: mix(a1, '#ffffff', 0.82), bgC2: mix(a1, '#ffffff', 0.7), bgScale: 1, capColor: '#22313f', gap: 70 } },
    { name: 'Рамка-герб', desc: 'Щиты с рамкой, двойная рамка у заголовка', v: { ...base, hdDeco: 'frame', hdAlign: 'center', hdColor: mix(a2, '#000000', 0.45), hdSubColor: '#666666', hdBand: 'none', shape: 'shield2', stOn: false, frOn: true, frW: 10, frColor: mix(a1, '#000000', 0.2), shOn: false, cdOn: false, bgKind: 'solid', bgC1: '#fbf8f1', capColor: '#1a1a1a', gap: 70 } },
  ];
}
let suggestRun = 0;
async function suggest() {
  if (!state.items.length) return toast('Набор пуст');
  if (stillBusy()) { toast('Ещё идёт обработка, подожди немного'); queuePrepare(); return; }
  const run = ++suggestRun;
  const ready = readyItems();
  $('suggest').hidden = false;
  $('suggestInfo').textContent = 'собираю варианты…';
  state.sugUrls?.forEach(u => URL.revokeObjectURL(u)); state.sugUrls = [];
  let pal = [];
  try { pal = (await call({ type: 'palette', ids: ready.map(i => i.id), gradients: $('gradients').checked })).palette; } catch (e) {}
  const list = looks(pal);
  state.looks = list;
  $('suggestList').innerHTML = list.map((l, i) => `<div class="sg busy" data-i="${i}" title="Нажми, чтобы применить"><div class="th"></div><div class="nm">${esc(l.name)}</div><div class="ds">${esc(l.desc)}</div></div>`).join('');
  const cur = getVals(SETTINGS);
  for (let i = 0; i < list.length; i++) {
    const o = options(Object.assign({}, cur, list[i].v));
    o.texture = null; o.dec = 0; o.minArea = 4; o.preview = true;
    try {
      const r = await call({ type: 'build', entries: ready.map(x => ({ id: x.id, caption: x.caption, name: x.name, ov: ovOf(x) })), options: o });
      if (run !== suggestRun) return;
      const url = URL.createObjectURL(new Blob([r.svg], { type: 'image/svg+xml' }));
      state.sugUrls.push(url);
      const el = $('suggestList').querySelector(`[data-i="${i}"]`);
      el.classList.remove('busy');
      el.querySelector('.th').innerHTML = `<img src="${url}" alt="">`;
    } catch (e) { const el = $('suggestList').querySelector(`[data-i="${i}"]`); if (el) { el.classList.remove('busy'); el.querySelector('.th').textContent = 'не собралось'; } }
  }
  if (run === suggestRun) $('suggestInfo').textContent = 'нажми на вариант, чтобы применить его и собрать лист';
}
$('suggestBtn').onclick = suggest;
$('suggestClose').onclick = () => { $('suggest').hidden = true; };
$('suggestList').onclick = e => {
  const el = e.target.closest('.sg'); if (!el || !state.looks) return;
  const l = state.looks[+el.dataset.i]; if (!l) return;
  applyLook(l.v);
  if (!$('hdTitle').value.trim()) $('hdTitle').value = 'Vector collection';
  $('styleSel').value = ''; saveSettings();
  build();
};

/* ---------------- single files, CSV and EPS script ---------------- */
$('sgCat').innerHTML = VSMeta.CATEGORIES.map((c, i) => `<option value="${i + 1}"${i === 7 ? ' selected' : ''}>${i + 1}. ${esc(c)}</option>`).join('');
async function singles() {
  if (state.building) return;
  if (!state.items.length) return toast('Набор пуст');
  if (stillBusy()) { toast('Ещё идёт обработка, подожди немного'); queuePrepare(); return; }
  let ready = readyItems();
  const skipped = $('sgSkipRed').checked ? ready.filter(i => i.lic === 'red') : [];
  if (skipped.length) ready = ready.filter(i => i.lic !== 'red');
  if (!ready.length) return toast('Нет файлов для сборки');
  state.building = true;
  $('singles').disabled = true; $('build').disabled = true; $('sgProgress').style.width = '0';
  $('sgInfo').textContent = 'Собираю ' + ready.length + ' файлов…'; $('sgWarn').innerHTML = '';
  try {
    const used = new Set();
    const byId = new Map();
    const entries = ready.map(i => { const subj = VSMeta.subject(i.caption, i.name), stem = VSMeta.stem(subj, used); byId.set(i.id, { it: i, stem, subj }); return { id: i.id, caption: i.caption, name: i.name, stem, ov: ovOf(i) }; });
    const o = options();
    const keep = $('sgStyle').checked;
    o.single = { keepStyle: keep, captions: $('sgCaptions').checked };
    o.vary = $('sgVary').checked; o.simLimit = 0.5;
    const r = await call({ type: 'singles', entries, options: o }, p => { $('sgProgress').style.width = (p * 100).toFixed(0) + '%'; });
    keepSmart(r.smart);
    $('sgInfo').textContent = 'Упаковываю архив…';
    const st = keep ? o.style : {};
    const ext = $('sgExt').value, extra = $('sgWords').value, category = +$('sgCat').value || 8;
    const zip = new Zip();
    const rows = [], jobs = [], fails = [], errors = [], rerolls = [], close = [], nonEn = [], yellow = [];
    let total = 0;
    for (const f of r.files) {
      const { it, stem, subj } = byId.get(f.id);
      if (f.error) { errors.push(it.caption + ': ' + f.error); continue; }
      await zip.add('files/' + stem + '.svg', f.svg);
      total += f.bytes;
      jobs.push([stem + '.svg', f.W, f.H, true]);
      const meta = VSMeta.metadata({ caption: subj, colors: f.colors, categories: it.meta && it.meta.categories, texture: !!o.texture,
        merge: it.meta && it.meta.source === 'merge' ? { kind: it.meta.kind, parts: (it.meta.parts || []).map(p => VSMeta.subject(p.caption, p.name)) } : null,
        shape: (it.ov && it.ov.shape) || st.shape, card: !!(st.card && st.card.on), frame: !!(st.frame && st.frame.on), shadow: !!(st.shadow && st.shadow.on), captioned: o.single.captions,
        sticker: it.ov && it.ov.sticker != null ? it.ov.sticker : !!(st.sticker && st.sticker.on), warp: (it.ov && it.ov.warp) || (o.warp && o.warp.type) || '', fx: Object.assign({}, o.fx, it.ov && it.ov.draw ? { draw: it.ov.draw } : null, it.ov && it.ov.wear ? { wear: it.ov.wear } : null) }, { extra, category });
      rows.push({ file: stem + '.' + ext, eps: stem + '.eps', caption: it.caption, meta, source: it.meta, licCheck: it.note, seed: f.seed, sim: f.sim });
      if (f.bad.length) fails.push(it.caption + ' (' + f.bad.join(', ') + ')');
      if (f.tries > 1) rerolls.push(it.caption);
      if (f.sim != null && f.sim > 0.5) close.push(it.caption);
      if (!meta.english) nonEn.push(it.caption);
      if (it.lic === 'yellow') yellow.push(it.caption);
    }
    if (!rows.length) throw new Error(errors[0] || 'ни один файл не собрался');
    await zip.add('files/Convert-EPS10.jsx', epsScript(jobs));
    for (const c of VSMeta.adobeCsv(rows)) await zip.add(c.name, c.text);
    if ($('sgShutter').checked) await zip.add('Shutterstock.csv', VSMeta.shutterCsv(rows.map(x => Object.assign({}, x, { file: x.eps }))));
    await zip.add('attribution.csv', VSMeta.attributionCsv(rows));
    await zip.add('README.txt', [
      'Vector Studio 2: отдельные файлы',
      '',
      'files/ - по одному SVG на работу. Adobe Stock принимает их напрямую.',
      'AdobeStock.csv - названия, 50 ключевых слов и категория; имена файлов ' + (ext === 'eps' ? '.eps' : '.svg') + '. Загрузи CSV в Adobe Stock Contributor после загрузки файлов.',
      $('sgShutter').checked ? 'Shutterstock.csv - описание и ключевые слова для EPS.' : '',
      'attribution.csv - источник, автор и лицензия каждого файла, номер текстуры (seed) и её похожесть на соседей.',
      '',
      'EPS 10: открой Illustrator, Файл - Сценарии - Другой сценарий, выбери files/Convert-EPS10.jsx.',
      'Скрипт откроет каждый SVG, сохранит EPS 10 рядом, проверит EPS на растр и размер и запишет отчёт EPS10-report в ту же папку.',
      'Уже готовые EPS он не трогает.',
    ].filter(x => x !== null).join('\r\n'));
    const blob = zip.blob();
    const name = ($('fileName').value.trim() || 'vector-set').replace(/[^\w.-]+/g, '-').replace(/\.(svg|zip)$/i, '') + '-files.zip';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    $('sgInfo').textContent = `${rows.length} файлов · SVG ${(total / 1048576).toFixed(1)} МБ, архив ${(blob.size / 1048576).toFixed(1)} МБ · ${(r.ms / 1000).toFixed(1)} с`;
    const w = [];
    if (errors.length) w.push(['bad', 'Не собрались: ' + errors.join('; ')]);
    if (fails.length) w.push(['bad', 'Не прошли проверку Adobe: ' + fails.join('; ')]);
    if (skipped.length) w.push(['', 'Пропущены из-за красной лицензии: ' + skipped.map(i => i.caption).join(', ')]);
    if (yellow.length) w.push(['', 'Жёлтая лицензия, проверь атрибуцию в attribution.csv: ' + yellow.join(', ')]);
    if (nonEn.length) w.push(['bad', 'Подписи не на английском, названия в CSV получились транслитом. Поправь подписи в наборе: ' + nonEn.join(', ')]);
    if (close.length) w.push(['bad', 'Текстура всё равно похожа на соседние файлы: ' + close.join(', ')]);
    else if (rerolls.length) w.push(['', 'Текстура была слишком похожей и подобрана заново: ' + rerolls.length + ' шт.']);
    $('sgWarn').innerHTML = w.map(([c, t]) => `<div class="${c}">${esc(t)}</div>`).join('');
  } catch (e) { $('sgInfo').textContent = ''; toast('Не собралось: ' + e.message, 6000); }
  finally { state.building = false; $('singles').disabled = false; $('build').disabled = false; }
}
$('singles').onclick = singles;

/* ---------------- events ---------------- */
$('wmFind').onclick = scan;
$('wmStop').onclick = () => scanAbort && scanAbort.abort();
$('wmInput').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) scan(); });
$('wmGrid').onclick = e => {
  const el = e.target.closest('.it'); if (!el) return;
  const id = el.dataset.id;
  state.selected.has(id) ? state.selected.delete(id) : state.selected.add(id);
  el.classList.toggle('sel'); $('wmAdd').textContent = 'Добавить в набор (' + state.selected.size + ')';
};
$('wmAll').onclick = () => { const f = $('wmFilter').value.trim().toLowerCase(); state.results.forEach(r => { if (!f || r.name.toLowerCase().includes(f)) state.selected.add(r.id); }); renderResults(); };
$('wmNone').onclick = () => { state.selected.clear(); renderResults(); };
$('wmFilter').oninput = renderResults;
$('wmAdd').onclick = addSelected;
$('localFiles').onchange = e => { addLocal([...e.target.files]); e.target.value = ''; };
$('setList').addEventListener('input', e => {
  if (!e.target.classList.contains('cap')) return;
  const it = state.items[+e.target.dataset.i]; if (!it) return;
  it.caption = e.target.value; DB.put('items', strip(it)).catch(() => {});
});
$('setList').addEventListener('click', e => {
  const b = e.target.closest('.rm'); if (!b) return;
  const it = state.items.splice(+b.dataset.i, 1)[0];
  if (it) { DB.del('items', it.id).catch(() => {}); call({ type: 'forget', ids: [it.id] }).catch(() => {}); if (it._url) URL.revokeObjectURL(it._url); }
  renderSet(); renderResults();
});
$('setSort').onclick = () => { state.items.sort((a, b) => collator.compare(a.caption, b.caption)); state.items.forEach((it, i) => { it.order = i; DB.put('items', strip(it)).catch(() => {}); }); renderSet(); };
$('setClear').onclick = async () => {
  if (!state.items.length || !confirm('Убрать все работы из набора?')) return;
  call({ type: 'forget', ids: state.items.map(i => i.id) }).catch(() => {});
  state.items.forEach(i => i._url && URL.revokeObjectURL(i._url));
  state.items = []; await DB.clear('items').catch(() => {}); renderSet(); renderResults();
};
$('build').onclick = build;
$('download').onclick = download;
$('zoomFit').onclick = () => $('previewWrap').classList.add('fit');
$('zoom100').onclick = () => { $('previewWrap').classList.remove('fit'); };
$('texFile').onchange = e => { const f = e.target.files[0]; if (f) addTextureFile(f); e.target.value = ''; };
$('texSel').onchange = () => { saveSettings(); loadTexture($('texSel').value); };
$('texSide').onchange = $('texThr').onchange = () => { saveSettings(); const id = $('texSel').value; if (id && id !== 'proc') loadTexture(id); };
$('texDelete').onclick = async () => {
  const id = $('texSel').value; if (!id || id === 'proc') return;
  state.textures = state.textures.filter(t => t.id !== id);
  await DB.del('textures', id).catch(() => {});
  $('texSel').value = ''; renderTexOptions(); saveSettings(); loadTexture('');
};
$('gradients').onchange = () => { saveSettings(); queuePrepare(); };
document.querySelectorAll('.right input, .right select, #stripPrefix, #fileName').forEach(el => { if (!el.onchange) el.addEventListener('change', () => { syncWhen(); saveSettings(); }); });

/* ---------------- start ---------------- */
(async () => {
  try {
    const [items, textures, kv] = await Promise.all([DB.all('items'), DB.all('textures'), DB.all('kv')]);
    state.styles = ((kv.find(x => x.k === 'styles') || {}).v || []).filter(x => x && x.name && x.v);
    renderStyles('');
    loadSettings((kv.find(x => x.k === 'settings') || {}).v);
    state.textures = textures || [];
    renderTexOptions();
    const s = (kv.find(x => x.k === 'settings') || {}).v;
    if (s && s.texSel) $('texSel').value = [...$('texSel').options].some(o => o.value === s.texSel) ? s.texSel : '';
    state.items = (items || []).sort((a, b) => (a.order || 0) - (b.order || 0));
    state.items.forEach(it => { Object.assign(it, licence(it.meta, it.name)); it.iso = isISO(it.name, it.meta && it.meta.categories); });
  } catch (e) { toast('Хранилище браузера недоступно: набор не сохранится после перезагрузки'); }
  syncWhen();
  renderSet();
  try { await call({ type: 'init' }); } catch (e) { toast('Не загрузилось ядро обработки: ' + e.message, 8000); return; }
  if ($('texSel').value) loadTexture($('texSel').value);
  await restorePrepared();
  queuePrepare();
  for (const it of state.items) if (!it.hash || it.hash.length !== 480) { it.hash = await dhash(it.svg); DB.put('items', strip(it)).catch(() => {}); }
  renderSet();
})();
