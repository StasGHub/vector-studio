/* Vector Studio v2 — page logic: import, set, settings, preview, checks. Geometry lives in worker.js. */
'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

/* ---------------- worker RPC ---------------- */
const worker = new Worker('worker.js');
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
const state = { items: [], results: [], selected: new Set(), textures: [], svg: null, report: null, building: false };
const SETTINGS = ['cols', 'ratio', 'cellW', 'gap', 'margin', 'captions', 'capSize', 'capColor', 'bgMode', 'bgColor', 'fit', 'centerLast', 'texSel', 'texSide', 'texThr', 'texSize', 'texRot', 'cutCaptions', 'gradients', 'dec', 'minArea', 'fileName', 'stripPrefix'];
const val = id => { const e = $(id); return e.type === 'checkbox' ? e.checked : e.value; };
function saveSettings() { const o = {}; SETTINGS.forEach(k => o[k] = val(k)); DB.put('kv', { k: 'settings', v: o }).catch(() => {}); }
function loadSettings(o) { if (!o) return; SETTINGS.forEach(k => { const e = $(k); if (!e || o[k] === undefined) return; if (e.type === 'checkbox') e.checked = o[k]; else e.value = o[k]; }); }

function toast(t, ms = 3500) { const e = $('toast'); e.textContent = t; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => e.hidden = true, ms); }

/* ---------------- licences & warnings ---------------- */
const ORG = /\b(emblem|coat[_ ]of[_ ]arms|logo|seal|insignia|badge|asean|united[_ ]nations|\bUN\b|european[_ ]union|nato|olympic|red[_ ]cross|red[_ ]crescent|interpol|unesco|unicef|who)\b/i;
function licence(meta, name) {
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
const strip = it => ({ id: it.id, name: it.name, caption: it.caption, svg: it.svg, meta: it.meta, sha1: it.sha1, lic: it.lic, note: it.note, iso: it.iso, hash: it.hash, order: it.order });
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
  const iso = items.filter(i => i.iso).length, sim = items.filter(i => i.similar || i.dup).length, wait = items.filter(i => !i.prep || i.prep.status !== 'ok').length;
  $('setSummary').innerHTML = items.length ? `<span class="dot green"></span> ${c.green} · <span class="dot yellow"></span> ${c.yellow} · <span class="dot red"></span> ${c.red}${c.grey ? ' · <span class="dot grey"></span> ' + c.grey : ''}${iso ? ' · знаков ISO: ' + iso : ''}${sim ? ' · похожих: ' + sim : ''}${wait ? ' · в обработке: ' + wait : ''}` : 'Набор пуст';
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
    if (it.iso) b.push('<span class="badge" title="Знак ISO 7010: Zoonar такие отклонял, проверь правила стока">ISO</span>');
    if (it.dup) b.push(`<span class="badge bad" title="Тот же файл, что «${esc(it.dup)}»">дубль</span>`);
    else if (it.similar) b.push(`<span class="badge" title="Очень похож на «${esc(it.similar)}». Стоки отклоняют слишком похожие работы.">похож</span>`);
    const tip = [it.note, it.meta?.author && 'Автор: ' + it.meta.author, p && p.status === 'ok' && ('Цветов: ' + p.colors + ', обработка ' + (p.ms / 1000).toFixed(1) + ' с')].filter(Boolean).join('\n');
    return `<li data-i="${i}"><img src="${it._url || (it._url = URL.createObjectURL(new Blob([it.svg], { type: 'image/svg+xml' })))}" alt="" title="${esc(it.name)}"><span class="dot ${it.lic || 'grey'}" title="${esc(tip)}"></span><input value="${esc(it.caption)}" data-i="${i}" title="Подпись под работой">${b.join('')}<button class="rm" data-i="${i}" title="Убрать из набора">×</button></li>`;
  }).join('');
}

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
function options() {
  const bgMode = $('bgMode').value;
  const tex = $('texSel').value;
  return {
    cols: +$('cols').value || 0, ratio: +$('ratio').value, cellW: +$('cellW').value || 600, gap: +$('gap').value, margin: +$('margin').value,
    captions: $('captions').checked, capSize: +$('capSize').value || 40, capColor: $('capColor').value,
    bg: bgMode === 'none' ? 'none' : bgMode === 'white' ? '#ffffff' : $('bgColor').value,
    fit: $('fit').checked, centerLast: $('centerLast').checked, cutCaptions: $('cutCaptions').checked,
    gradients: $('gradients').checked, dec: +$('dec').value, minArea: +$('minArea').value,
    texture: tex ? { id: tex, size: +$('texSize').value || 1, rotate: +$('texRot').value || 0 } : null,
  };
}
async function build() {
  if (state.building) return;
  const ready = state.items.filter(i => i.prep && i.prep.status === 'ok' && i.prep.grad === $('gradients').checked);
  if (!state.items.length) return toast('Набор пуст');
  if (ready.length < state.items.filter(i => !i.prep || i.prep.status !== 'error').length) { toast('Ещё идёт обработка, подожди немного'); queuePrepare(); return; }
  state.building = true;
  $('build').disabled = true; $('progress').style.width = '0';
  $('buildInfo').textContent = 'Собираю…';
  try {
    const r = await call({ type: 'build', entries: ready.map(i => ({ id: i.id, caption: i.caption, name: i.name })), options: options() }, p => { $('progress').style.width = (p * 100).toFixed(0) + '%'; });
    state.svg = r.svg; state.report = r.report;
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
    state.previewUrl = URL.createObjectURL(new Blob([r.svg], { type: 'image/svg+xml' }));
    $('preview').src = state.previewUrl; $('preview').hidden = false; $('previewEmpty').hidden = true;
    const rep = r.report;
    $('buildInfo').textContent = `${rep.W}×${rep.H} px · ${(rep.bytes / 1048576).toFixed(2)} МБ · ${(rep.ms / 1000).toFixed(1)} с`;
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
  if (e.target.tagName !== 'INPUT') return;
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
const syncBg = () => { $('bgColor').hidden = $('bgMode').value !== 'color'; };
$('bgMode').addEventListener('change', syncBg);
document.querySelectorAll('.right input, .right select, #stripPrefix, #fileName').forEach(el => { if (!el.onchange) el.addEventListener('change', saveSettings); });

/* ---------------- start ---------------- */
(async () => {
  try {
    const [items, textures, kv] = await Promise.all([DB.all('items'), DB.all('textures'), DB.all('kv')]);
    loadSettings((kv.find(x => x.k === 'settings') || {}).v);
    state.textures = textures || [];
    renderTexOptions();
    const s = (kv.find(x => x.k === 'settings') || {}).v;
    if (s && s.texSel) $('texSel').value = [...$('texSel').options].some(o => o.value === s.texSel) ? s.texSel : '';
    state.items = (items || []).sort((a, b) => (a.order || 0) - (b.order || 0));
    state.items.forEach(it => { Object.assign(it, licence(it.meta, it.name)); it.iso = isISO(it.name, it.meta && it.meta.categories); });
  } catch (e) { toast('Хранилище браузера недоступно: набор не сохранится после перезагрузки'); }
  syncBg();
  renderSet();
  try { await call({ type: 'init' }); } catch (e) { toast('Не загрузилось ядро обработки: ' + e.message, 8000); return; }
  if ($('texSel').value) loadTexture($('texSel').value);
  queuePrepare();
  for (const it of state.items) if (!it.hash || it.hash.length !== 480) { it.hash = await dhash(it.svg); DB.put('items', strip(it)).catch(() => {}); }
  renderSet();
})();
