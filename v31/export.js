// Each object is independent. Keep definitions reachable from its visible artwork,
// including indirect references between gradients, masks, clips and symbols.
function prune31(doc){
 if(doc.querySelector('style,animate,set'))return;
 const defs=[...doc.querySelectorAll('defs')],owners=new Map(),live=new Set(),queue=[];
 for(const group of defs)for(const item of group.children){
  if(item.id)owners.set(item.id,item);
  for(const node of item.querySelectorAll('[id]'))owners.set(node.id,item)
 }
 function mark(id){const item=owners.get(id);if(item&&!live.has(item)){live.add(item);queue.push(item)}}
 function scan(node){
  if(node.localName==='defs')return;
  for(const attr of node.attributes){
   if(attr.localName==='href'&&attr.value.startsWith('#'))mark(attr.value.slice(1));
   if(attr.value.includes('url('))for(const m of attr.value.matchAll(/url\(\s*['"]?#([^)'"]+)['"]?\s*\)/g))mark(m[1].trim())
  }
  for(const child of node.children)scan(child)
 }
 scan(doc.documentElement);
 for(let i=0;i<queue.length;i++)scan(queue[i]);
 for(const group of defs){for(const item of [...group.children])if(!live.has(item))item.remove();if(!group.children.length)group.remove()}
}
async function sample31(xml,w,h){
 const canvas=document.createElement('canvas'),k=320/Math.max(w,h);
 canvas.width=Math.max(1,Math.round(w*k));canvas.height=Math.max(1,Math.round(h*k));
 const ctx=canvas.getContext('2d',{willReadFrequently:true}),im=new Image(),url=URL.createObjectURL(blob(xml));
 try{im.src=url;await im.decode();ctx.drawImage(im,0,0,canvas.width,canvas.height);
  return ctx.getImageData(0,0,canvas.width,canvas.height)
 }finally{URL.revokeObjectURL(url);canvas.width=canvas.height=0}
}
async function singleArt31(el,index,o,meta,source){
 const icons=o.profile==='icon',eps=['eps','both'].includes(o.profile);
 const doc=new DOMParser().parseFromString(svg(el.w,el.box,el.ready),'image/svg+xml');
 const caption=doc.getElementById('label_'+el.f[0]),hasCaption=!!caption&&o.labels&&!icons;
 if(caption&&!hasCaption)caption.remove();
 const h=hasCaption?el.box:el.h,w=el.w,notes=[];
 const original=new XMLSerializer().serializeToString(doc.documentElement.firstElementChild);
 let art=original;
 if(icons){const result=await iconArt27(el,index);art=result.body;if(result.strokes)notes.push('Проверить обводки иконки')}
 if(doc.querySelector('image,feImage,text,foreignObject'))notes.push('Проверить растр или текст перед загрузкой');
 const trimmed=new DOMParser().parseFromString(svg(w,h,art),'image/svg+xml');
 prune31(trimmed);
 art=new XMLSerializer().serializeToString(trimmed.documentElement.firstElementChild);
 const bitmap=await sample31(svg(w,h,original),w,h);
 let left=bitmap.width,right=-1,top=bitmap.height,bottom=-1;
 for(let y=0;y<bitmap.height;y++)for(let x=0;x<bitmap.width;x++){
  if(!bitmap.data[(y*bitmap.width+x)*4+3])continue;
  left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)
 }
 if(right<0)throw Error('Пустой рисунок');
 const contentW=(right-left+1)*w/bitmap.width,contentH=(bottom-top+1)*h/bitmap.height;
 // Include two extra sample pixels on each side to retain antialiased details.
 const x0=Math.max(0,(left-2)*w/bitmap.width),y0=Math.max(0,(top-2)*h/bitmap.height);
 const x1=Math.min(w,(right+3)*w/bitmap.width),y1=Math.min(h,(bottom+3)*h/bitmap.height);
 const pad=Math.min(contentW,contentH)*.035,frameW=x1-x0+2*pad,frameH=y1-y0+2*pad;
 const scale=icons?1500/Math.max(frameW,frameH):Math.sqrt(16e6/(frameW*frameH));
 const W=Math.max(icons?50:1,Math.ceil(frameW*scale)),H=Math.max(icons?50:1,Math.ceil(frameH*scale));
 const bg=!icons&&o.bg?'<rect width="'+W+'" height="'+H+'" fill="'+o.bg+'"/>':'';
 const place=body=>svg(W,H,bg+'<g transform="translate('+((W-(x0+x1)*scale)/2)+' '+((H-(y0+y1)*scale)/2)+') scale('+scale+')">'+body+'</g>');
 const metadata='<metadata>'+esc(JSON.stringify({title:meta.title,keywords:meta.words,category:meta.category,source}))+'</metadata>';
 const xml=organizeLayers30(place(art),[el]).replace(/<\/svg>$/,()=>metadata+'</svg>');
 const reference=await sample31(place(original),W,H),output=await sample31(xml,W,H);
 let changed=0;
 for(let i=0;i<output.data.length;i+=4){
  const a=reference.data[i+3],b=output.data[i+3];
  if(Math.abs(a-b)>16||[0,1,2].some(c=>Math.abs(reference.data[i+c]*a-output.data[i+c]*b)>4080))changed++
 }
 if(changed>Math.max(2,output.width*output.height*.0005))throw Error('Вид отличается от объекта на листе');
 const size=new Blob([xml]).size,mp=bg?W*H/1e6:contentW*contentH*scale*scale/1e6;
 if(size>40000000)notes.push('SVG выше цели 40 МБ');
 if(size>45000000&&o.profile!=='eps')notes.push('SVG выше лимита Adobe 45 МБ');
 if(eps&&(mp<4||mp>25))notes.push('Проверить площадь рисунка для Shutterstock: '+mp.toFixed(2)+' Мп');
 if(eps&&Math.max(W,H)>16300)throw Error('Сторона превышает предел конвертера EPS 10');
 return {xml,W,H,size,notes}
}
;(()=>{
 const button=document.createElement('button');button.id='separate31';button.textContent='Каждый объект отдельно';
 $('exportList').prepend(button);
 const dlg=document.createElement('dialog');dlg.id='individual31';dlg.style.cssText='width:min(560px,94vw);max-height:90dvh;overflow:auto';
 dlg.innerHTML='<h2>Каждый объект отдельно</h2><fieldset id="opts31"><label>Формат<select id="profile31"><option value="svg">Adobe Stock · SVG</option><option value="eps">Shutterstock · EPS 10 через Illustrator</option><option value="both">Adobe SVG + Shutterstock EPS 10</option><option value="icon">Adobe Stock · отдельные SVG-иконки</option></select></label><label><input type="checkbox" id="labels31" checked> Сохранить подписи с листа</label><label><input type="checkbox" id="bg31"> Цветной фон <input type="color" value="#ffffff" id="color31"></label><label><input type="checkbox" id="sheet31"> Добавить общий лист SVG</label><details><summary id="count31"></summary><button id="all31">Выбрать все</button> <button id="none31">Снять выбор</button><div id="list31" style="max-height:32dvh;overflow:auto"></div></details></fieldset><p role="status" id="progress31"></p><div class="bar"><button id="dir31">В папку…</button><button id="zip31">Скачать ZIP</button><button id="retry31" hidden>Повторить неудачные</button><button id="stop31" hidden>Остановить</button><button id="close31">Закрыть</button></div>';
 document.body.append(dlg);
 let list=[],run=null,busy=false,stop=false;
 const status=t=>$('progress31').textContent=t;
 function count(){const n=list.filter(r=>r.check.checked).length;$('count31').textContent='Объекты · '+n+' / '+list.length;$('zip31').disabled=$('dir31').disabled=!n}
 button.onclick=async()=>{
  $('exportMenu').open=false;if(!await finishPreview())return;
  run=null;list=[];$('opts31').disabled=false;$('list31').replaceChildren();$('retry31').hidden=true;
  $('dir31').hidden=typeof showDirectoryPicker!=='function';status('');
  const names=new Set(),collection=active20(),sources=new Map(collection?.rows.map((f,i)=>[f[0],collection.sources[i]])||[]);
  for(const [i,el] of items.entries()){
   const row=document.createElement('div'),label=document.createElement('label'),check=document.createElement('input');
   check.type='checkbox';check.checked=true;check.onchange=count;label.append(check,' '+el.f[1]);row.append(label);
   const meta=metadata26([el]);let edit=null;
   if(meta.review){edit=document.createElement('input');edit.maxLength=70;edit.placeholder='Название на английском';edit.setAttribute('aria-label','Название на английском · '+el.f[1]);edit.value=meta.title.startsWith('Vector illustration')?el.f[1].replace(/\.svg$/i,''):meta.title;row.append(edit)}
   let keywords=null,category=null;
   if(edit){
    keywords=document.createElement('input');keywords.setAttribute('aria-label','Ключевые слова через запятую');keywords.placeholder='Ключевые слова на английском через запятую';row.append(keywords);
    category=document.createElement('select');category.setAttribute('aria-label','Категория Shutterstock');
    for(const name of ['Objects','Signs/Symbols','Abstract','Arts','Backgrounds/Textures','Business/Finance','Education','Industrial','Nature','Technology','Transportation'])category.add(new Option(name,name));
    row.append(category)
   }
   const raw=active20()?el.f[1]:el.f[0],base=raw.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,24)||'object';
   if(/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(base))names.add(base);
   let name=base,n=1;while(names.has(name))name=base.slice(0,19)+'-'+(++n);names.add(name);
   list.push({el,i,check,edit,name,keywords,category,source:sources.get(el.f[0])});$('list31').append(row)
  }
  $('sheet31').checked=false;$('profile31').onchange();count();dlg.showModal()
 };
 $('profile31').onchange=()=>{const icons=$('profile31').value==='icon';$('labels31').disabled=icons||!$('labels').checked;$('bg31').disabled=$('color31').disabled=icons};
 for(const [id,value] of [['all31',true],['none31',false]])$(id).onclick=()=>{for(const r of list)r.check.checked=value;count()};
 function metaFor(row,o){
  const icons=o.profile==='icon',m=metadata26([row.el],icons);
  if(!o.labels&&!icons){m.title=m.title.replace(/ with labels$/,'');m.words=m.words.filter(w=>w!=='labeled')}
  if(row.edit?.value.trim()){m.title=row.edit.value.trim();m.words=unique26([m.title,...m.words]).slice(0,49)}
  if(row.keywords?.value.trim())m.words=unique26(row.keywords.value.split(',')).slice(0,49);
  m.shutterCategory=row.category?.value||'Signs/Symbols';
  return m
 }
 async function start(folderMode,retry=false){
  if(busy)return;busy=true;stop=false;
  try{
   if(!retry){
    const tag='Vector-Studio-'+new Date().toISOString().replace(/[:.]/g,'-')+'-'+crypto.randomUUID().slice(0,4);
    const dir=folderMode?await (await showDirectoryPicker({mode:'readwrite'})).getDirectoryHandle(tag,{create:true}):null;
    run={dir,tag,payload:new Map(),done:new Map(),todo:list.filter(r=>r.check.checked),sheet:$('sheet31').checked,o:{profile:$('profile31').value,labels:!$('labels31').disabled&&$('labels31').checked,bg:$('bg31').checked?$('color31').value:null}}
   }
   const r=run,o=r.o,eps=['eps','both'].includes(o.profile);
   const write=async(path,body)=>{if(r.dir)await write12(r.dir,path,body);else{const zip=new Zip12();await zip.add(path,body);r.payload.set(path,zip)}};
   $('opts31').disabled=true;$('stop31').hidden=false;$('retry31').hidden=true;$('zip31').disabled=$('dir31').disabled=true;
   let processed=0;const failed=[];
   for(const row of r.todo){
    if(stop){failed.push(row);continue}
    status('Сохранение · '+(++processed)+' / '+r.todo.length+' · '+row.el.f[1]);await pause22();
    try{
     const meta=metaFor(row,o),a=await singleArt31(row.el,row.i,o,meta,row.source),path=row.name+'.svg';
     if(eps&&meta.words.length<7)a.notes.push('Проверить ключевые слова Shutterstock: меньше семи');
     await write(path,a.xml);
     r.done.set(row,{path,meta,job:[path,a.W,a.H,true],report:[row.el.f[1],path,a.W+' × '+a.H,a.size,...a.notes,meta.review?'Проверить атрибутацию':''].filter(Boolean).join(' | ')});row.error=''
    }catch(e){row.error=e.message;failed.push(row)}
   }
   r.todo=failed;
   if(r.sheet&&!r.sheetDone){const sheet=await exportSheet();if(!sheet)throw Error('Не удалось добавить общий лист');await write('Sheet/Collection.svg',sheet);r.sheetDone=true}
   const done=[...r.done.values()];
   if(o.profile!=='eps')await writeCsv26(write,done.map(x=>record26(x.path,x.meta)));
   if(eps&&done.length){
    await write('Convert-EPS10.jsx',script12(done.map(x=>x.job)));
    const quote=v=>'"'+String(v).replaceAll('"','""')+'"';
    await write('Shutterstock.csv','\uFEFFFilename,Description,Keywords,Categories\r\n'+done.map(x=>[x.path.replace(/\.svg$/,'.eps'),x.meta.title,x.meta.words.join(', '),x.meta.shutterCategory].map(quote).join(',')).join('\r\n'))
   }
   await write('Report.txt',[...done.map(x=>x.report),...failed.map(x=>x.el.f[1]+' | '+(x.error||'Пропущен'))].join('\r\n'));
   if(!r.dir){
    const zip=new Zip12();
    for(const part of r.payload.values()){
     const central=part.index[0].slice();new DataView(central.buffer,central.byteOffset).setUint32(42,zip.offset,true);
     zip.local.push(...part.local);zip.index.push(central,part.index[1]);zip.offset+=part.offset;zip.entries++
    }
    download26(r.tag+'.zip',zip.blob())
   }
   status('Сохранено: '+done.length+' · Осталось: '+failed.length+(eps?' · Для EPS открой Convert-EPS10.jsx в Illustrator.':''));
   $('retry31').hidden=!failed.length
  }catch(e){status(e.name==='AbortError'?'Сохранение отменено':e.message);$('retry31').hidden=!run}
  finally{busy=false;$('stop31').hidden=true;$('opts31').disabled=false;count()}
 }
 $('zip31').onclick=()=>start(false);$('dir31').onclick=()=>start(true);$('retry31').onclick=()=>start(false,true);
 $('stop31').onclick=()=>{stop=true};$('close31').onclick=()=>{if(!busy){dlg.close();run=null}};
 dlg.oncancel=e=>{if(busy)e.preventDefault()};dlg.onclose=()=>{run=null;list=[]}
})();
