const imported20 = new Map(), metrics20 = new Map();
const active20 = () => imported20.get(set14.value);
const limit20 = 96 * 1024 * 1024;
const importDB20 = new Promise((resolve,reject)=>{
 const req=indexedDB.open('vector-studio-imports',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('collections',{keyPath:'id'});
 req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)
}).catch(()=>null);
async function records20(action,record){
 const db=await importDB20;if(!db)throw Error('Хранилище браузера недоступно');
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('collections',action==='getAll'?'readonly':'readwrite');
  const req=tx.objectStore('collections')[action](...(record===undefined?[]:[record]));
  tx.oncomplete=()=>resolve(req.result);tx.onabort=tx.onerror=()=>reject(tx.error||Error('Ошибка хранения'))
 })
}
function fonts20(label,title){
 const set=active20();if(!set)return;
 const cacheKey=[set.id,label,title].join('/');
 if(!metrics20.has(cacheKey)){
  const metric=(font,bold,str)=>{
   if(font==='Inter')font='Montserrat';
   const glyphs=atlas11[font+(bold&&font!=='DMMono'?'7':'4')];
   return [...str].every(ch=>glyphs[ch])?createText11(font,bold,str,0):[Math.max(1,[...str].length)*630,'',str]
  };
  const labels={};
  for(const f of set.rows){
   const name=metric(label,true,f[1]),code=metric(label,false,f[13]),badge=code[0]+850;
   labels[f[0]]=[name,code,code,code,code,code,[badge,'M0 -1040H'+badge+'V310H0Z','']]
  }
  metrics20.set(cacheKey,[labels,{importTitle:metric(title,true,set.name),importCount:metric(title,false,String(set.rows.length))}])
 }
 const [l,h]=metrics20.get(cacheKey);
 letters=Object.assign(Object.create(letters),l);headingData=Object.assign(Object.create(headingData),h)
}
function glyph20(part,color,x,y,scale){
 const transform=' transform="translate('+x+' '+y+') scale('+scale+')" fill="'+color+'"';
 return part[1]?'<path'+transform+' d="'+part[1]+'"/>':'<text'+transform+' font-family="sans-serif" font-size="1000">'+esc(part[2])+'</text>'
}
const cssProps20=new Set('fill fill-opacity fill-rule stroke stroke-opacity stroke-width stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset color opacity stop-color stop-opacity flood-color flood-opacity clip-path clip-rule mask filter marker-start marker-mid marker-end display visibility font-family font-size font-style font-weight text-anchor paint-order vector-effect color-interpolation-filters'.split(' '));
function svgRow20(source,info,id,index){
 const parse=s=>new DOMParser().parseFromString(s,'image/svg+xml');
 let doc=parse(source),root=doc.documentElement;
 // Older Studio ZIPs saved styled thumbnails wrapping each unmodified original.
 if(info.wrapped&&doc.querySelectorAll('image').length===1){
  const img=doc.querySelector('image'),uri=img.getAttribute('href')||img.getAttributeNS('http://www.w3.org/1999/xlink','href')||'';
  if(/^data:image\/svg\+xml;base64,/i.test(uri)){doc=parse(new TextDecoder().decode(Uint8Array.from(atob(uri.split(',')[1]),ch=>ch.charCodeAt(0))));root=doc.documentElement}
 }
 if(root.querySelector('image'))throw Error('SVG содержит вложенное изображение. Выбери исходный вектор');
 if(root.localName!=='svg'||doc.querySelector('parsererror'))throw Error('Некорректный SVG');
 const vb=(root.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number);
 const length=key=>{const m=(root.getAttribute(key)||'').match(/^\s*(\d+(?:\.\d+)?)\s*(px|pt|in|cm|mm|pc)?\s*$/);return m?+m[1]*({pt:96/72,in:96,cm:96/2.54,mm:96/25.4,pc:16}[m[2]]||1):NaN};
 const [x,y,w,h]=vb.length===4?vb:[0,0,length('width'),length('height')];
 if(![x,y,w,h].every(Number.isFinite)||w<=0||h<=0)throw Error('Нужен viewBox или размеры SVG');
 const props=(el,style)=>{for(const key of style)if(cssProps20.has(key))el.setAttribute(key,style.getPropertyValue(key))};
 for(const style of [...doc.querySelectorAll('style')]){
  const css=new CSSStyleSheet();css.replaceSync(style.textContent);
  for(const rule of css.cssRules)if(rule.selectorText&&rule.style){try{for(const el of doc.querySelectorAll(rule.selectorText))props(el,rule.style)}catch{}}
  style.remove()
 }
 for(const el of doc.querySelectorAll('[style]')){props(el,el.style);el.removeAttribute('style')}
 const clean=DOMPurify.sanitize(root,{RETURN_DOM_FRAGMENT:true,USE_PROFILES:{svg:true,svgFilters:true},FORBID_TAGS:['style','a','foreignObject','animate','set','animateTransform','animateMotion','feImage','image']}).firstElementChild;
 if(!clean||!clean.querySelector('path,rect,circle,ellipse,line,polyline,polygon,use,text'))throw Error('Нет поддерживаемых векторных объектов');
 const code=id+'_'+(index+1),ids=new Map(),elements=[clean,...clean.querySelectorAll('*')];
 elements.forEach((el,i)=>{if(el.hasAttribute('id'))ids.set(el.id,code+'d'+i)});
 for(const el of elements)for(const a of [...el.attributes]){
  const v=a.value.trim();
  if(a.localName==='id'){a.value=ids.get(v);continue}
  if(a.localName==='href'){if(v[0]==='#'&&ids.has(v.slice(1)))a.value='#'+ids.get(v.slice(1));else el.removeAttributeNode(a);continue}
  if(a.localName==='class'||/[\\@]|(?:var|image-set)\s*\(/i.test(v)){el.removeAttributeNode(a);continue}
  if(/url\s*\(/i.test(v)){const m=v.match(/^url\(\s*['"]?#([^\s'")]+)['"]?\s*\)$/i);if(m&&ids.has(m[1]))a.value='url(#'+ids.get(m[1])+')';else el.removeAttributeNode(a)}
 }
 const g=doc.createElementNS(svgNS,'g');
 for(const a of clean.attributes)if(cssProps20.has(a.name)||['transform','id'].includes(a.name))g.setAttribute(a.name,a.value);
 while(clean.firstChild)g.appendChild(clean.firstChild);
 const complex=!!g.querySelector('text,filter,mask,pattern,symbol,marker,svg,linearGradient,radialGradient');
 return [code,info.name,0,0,x,y,w,h,w/h,new XMLSerializer().serializeToString(g),null,null,complex,info.code||String(index+1)]
}
async function activate20(name,entries,signal){
 if(!entries.length)throw Error('В наборе нет SVG');
 const id='I'+crypto.randomUUID().replaceAll('-',''),rows=[],sources=[],errors=[];let bytes=0;
 for(const obj of entries){
  signal?.throwIfAborted();const name=String(obj.name).slice(0,180);
  try{const raw=await obj.read();bytes+=raw.length;if(bytes>limit20)throw RangeError('Набор слишком большой');
   rows.push(svgRow20(raw,{...obj,name},id,rows.length));sources.push({name,author:obj.author||'',license:obj.license||'',page:obj.page||''})
  }catch(e){if(e instanceof RangeError||e.name==='AbortError')throw e;errors.push(name+' · '+e.message)}
 }
 signal?.throwIfAborted();if(!rows.length)throw Error(errors[0]||'Нет SVG');
 const record={id,name:String(name||'Мои SVG').slice(0,120),rows,sources};let warning='';
 try{await records20('put',record)}catch{warning=' · Только до закрытия страницы'}
 imported20.set(id,record);menus14(id);areas14(id);delete $('batch12').dataset.seed;render();
 $('importStatus').textContent='На листе '+rows.length+warning+(errors.length?' · Пропущено '+errors.length+' · '+errors[0]:'')
}
function zipText20(entry,limit){
 return new Promise((resolve,reject)=>{
  const reader=entry.internalStream('uint8array'),decoder=new TextDecoder(),pieces=[];let size=0;
  reader.on('data',chunk=>{
   size+=chunk.length;
   if(size>limit){reader.pause();reject(Error('Превышен размер записи ZIP'));return}
   pieces.push(decoder.decode(chunk,{stream:true}))
  }).on('error',reject).on('end',()=>resolve(pieces.join('')+decoder.decode())).resume()
 })
}
async function local20(files){
 let entries=[],name=files.length===1?files[0].name.replace(/\.(svg|zip)$/i,''):'Мои SVG',total=0;
 const add=(size,item)=>{total+=size;if(total>limit20||entries.length>=1500)throw Error('Слишком большой набор');entries.push(item)};
 for(const f of files){
  if(f.size>limit20)throw Error('Файл слишком большой');
  if(/\.svg$/i.test(f.name)){add(f.size,{name:f.name.replace(/\.svg$/i,''),read:()=>f.text()});continue}
  if(!/\.zip$/i.test(f.name))throw Error('Выбери SVG или ZIP с файлами SVG');
  const zip=await JSZip.loadAsync(f),manifest=zip.file('Sources.json');
  if(manifest&&manifest._data.uncompressedSize>4e6)throw Error('Слишком большой Sources.json');
  const data=manifest?JSON.parse(await zipText20(manifest,4e6)):null;
  if(files.length===1&&data?.category)name=String(data.category).replace(/^Category:/,'');
  const filesInZip=data?.files||Object.values(zip.files).filter(e=>!e.dir&&!e.name.startsWith('__MACOSX/')&&/\.svg$/i.test(e.name)).map(e=>({path:e.name}));
  for(const row of filesInZip){
   const entry=zip.file(row.path);if(!entry)throw Error('Нет файла '+row.path);
   add(entry._data.uncompressedSize,{...row,name:row.name||entry.name.split('/').pop().replace(/\.svg$/i,''),wrapped:!!data,read:()=>zipText20(entry,entry._data.uncompressedSize)})
  }
 }
 await activate20(name,entries)
}
$('openImport').onclick=()=>$('importFile').click();
$('importFile').onchange=async e=>{
 e.stopPropagation();const files=[...e.target.files];e.target.value='';if(!files.length)return;
 $('openImport').disabled=true;$('importStatus').textContent='Открываю…';
 try{await local20(files)}catch(err){$('importStatus').textContent='Ошибка · '+err.message}finally{$('openImport').disabled=false}
};
