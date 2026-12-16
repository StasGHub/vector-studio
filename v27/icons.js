function iconLayout27(entries){
 const n=entries.length,ratios=entries.map(e=>e.w/e.h);
 if(!n||ratios.some(r=>!Number.isFinite(r)||r<=0))throw Error('Неверные размеры объекта');
 const aspect=Math.max(...ratios);
 if(n===1){
  const w=Math.max(50,Math.round(1500*Math.min(1,aspect))),h=Math.max(50,Math.round(1500*Math.min(1,1/aspect)));
  const pad=Math.max(2,Math.min(w,h)*.035);
  return {w,h,cols:1,rows:1,cw:w,ch:h,pad}
 }
 const cols=Math.max(1,Math.min(n,Math.round(Math.sqrt(n*1.4/aspect)))),rows=Math.ceil(n/cols);
 const ratio=cols*aspect/rows,w=Math.max(1000,Math.round(3600*Math.min(1,ratio))),h=Math.max(1000,Math.round(3600*Math.min(1,1/ratio)));
 const cw=w/cols,ch=h/rows;
 return {w,h,cols,rows,cw,ch,pad:Math.min(cw,ch)*.07}
}
// Expand ordinary strokes in local coordinates; keep unsupported paint semantics intact.
function outlineStroke27(node,K){
 const attr=(k,fallback)=>{for(let el=node;el;el=el.parentElement){const v=el.style?.getPropertyValue(k)||el.getAttribute(k);if(v&&v!=='inherit')return v}return fallback};
 const paint=attr('stroke','none');if(paint==='none')return true;
 const width=Number(attr('stroke-width',1)),join=K.StrokeJoin[attr('stroke-linejoin','miter').toUpperCase()],cap=K.StrokeCap[attr('stroke-linecap','butt').toUpperCase()];
 if(!width||!Number.isFinite(width)||join===undefined||cap===undefined||attr('stroke-dasharray','none')!=='none'||attr('vector-effect','none')!=='none'||paint.includes('url(')||['marker-start','marker-mid','marker-end'].some(k=>attr(k,'none')!=='none'))return false;
 const path=K.FromSVGString(basicPath(node));if(!path)return false;
 const pool=[path];
 try{
  if(!path.stroke({width,join,cap,miter_limit:Number(attr('stroke-miterlimit',4))}))return false;
  const outline=strokeCurves9(K,path,p=>{pool.push(p);return p});
  const doc=node.ownerDocument,g=doc.createElementNS(svgNS,'g'),edge=doc.createElementNS(svgNS,'path');
  edge.setAttribute('d',compactPath(outline.toCmds(),0,{points:0}));
  edge.setAttribute('fill',paint);edge.setAttribute('fill-rule',outline.getFillTypeString());edge.setAttribute('fill-opacity',attr('stroke-opacity',1));edge.setAttribute('stroke','none');
  const first=attr('paint-order','').startsWith('stroke');
  for(const k of ['id','transform','opacity','clip-path','mask','filter','display','visibility','color']){
   if(node.hasAttribute(k)){g.setAttribute(k,node.getAttribute(k));node.removeAttribute(k)}
   if(node.style.getPropertyValue(k)){g.style.setProperty(k,node.style.getPropertyValue(k));node.style.removeProperty(k)}
  }
  node.before(g);node.style.removeProperty('stroke');node.setAttribute('stroke','none');g.append(node);if(first)g.prepend(edge);else g.append(edge);
  return true
 }finally{for(const p of pool)if(p)p.delete()}
}
async function iconArt27(el,index){
 const code=el.f[0],doc=new DOMParser().parseFromString(svg(el.w,el.h,el.ready),'image/svg+xml');
 if(doc.querySelector('parsererror'))throw Error(el.f[1]+' · ошибка чтения SVG');
 doc.getElementById('label_'+code)?.remove();
 const root=doc.documentElement.firstElementChild;
 if(!root)throw Error(el.f[1]+' · отсутствует рисунок');
 if(root.querySelector('image,feImage,text,foreignObject'))throw Error(el.f[1]+' · исходный рисунок содержит изображение или текст. Подготовь версию в кривых.');
 // Source files may use the same names for local paint servers and clip paths.
 const ids=new Map(),prefix='icon'+(index+1)+'_';
 for(const node of [root,...root.querySelectorAll('[id]')])if(node.id){ids.set(node.id,prefix+node.id);node.id=prefix+node.id}
 for(const node of [root,...root.querySelectorAll('*')]){

  for(const a of [...node.attributes]){
   const v=a.value;
   if(a.localName==='href'&&v[0]==='#'&&ids.has(v.slice(1)))a.value='#'+ids.get(v.slice(1));
   else if(v.includes('url('))a.value=v.replace(/url\(\s*['"]?#([^'")\s]+)['"]?\s*\)/g,(old,id)=>ids.has(id)?'url(#'+ids.get(id)+')':old)
  }
 }
 const serializer=new XMLSerializer(),original=serializer.serializeToString(root);
 let strokes=false,converted=false;
 if(root.querySelector('[stroke],[style*="stroke"]')||root.hasAttribute('stroke')){
  const K=await getKit();
  for(const node of [...root.querySelectorAll('path,rect,polygon,polyline,circle,ellipse,line')]){
   if(node.closest('clipPath'))continue;
   const parent=node.parentNode;if(!outlineStroke27(node,K))strokes=true;else if(parent!==node.parentNode)converted=true
  }
  for(const use of root.querySelectorAll('use'))if(use.closest('[stroke]:not([stroke="none"]),[style*="stroke"]'))strokes=true
 }
 const body=serializer.serializeToString(root);
 if(converted){
  const [mean,strong,block]=await difference({...el,ready:original},body,320);
  if(mean>.7||strong>.0018||block)return {body:original,strokes:true}
 }
 return {body,strokes}
}
async function iconPack27(entries,status){
 const layout=iconLayout27(entries),{w,h,cols,rows,cw,ch,pad}=layout,parts=[],strokeNames=[];
 let tick=performance.now();
 for(const [i,el] of entries.entries()){
  const art=await iconArt27(el,i);if(art.strokes)strokeNames.push(el.f[1]);
  const k=Math.min((cw-2*pad)/el.w,(ch-2*pad)/el.h),width=el.w*k,height=el.h*k;
  const row=Math.floor(i/cols),used=row===rows-1?entries.length-row*cols:cols;
  const x=(i%cols+(cols-used)/2)*cw+(cw-width)/2,y=row*ch+(ch-height)/2;
  parts.push('<g transform="translate('+fmt(x)+' '+fmt(y)+') scale('+k+')">'+art.body+'</g>');
  if(performance.now()-tick>25){status('Подготовка иконок · '+(i+1)+' / '+entries.length);await pause22();tick=performance.now()}
 }
 const meta=metadata26(entries,true),stem=stem26(meta.title);
 const src=active20()?.sources,byCode=src?new Map(active20().rows.map((r,i)=>[r[0],src[i]])):null;
 const sources=byCode?'<metadata>'+esc(JSON.stringify(entries.map(e=>byCode.get(e.f[0]))))+'</metadata>':'';
 const zip=new Zip12();await zip.add(stem+'.svg',svg(w,h,sources+parts.join('\n')));await zip.add('AdobeStock.csv',csv26([record26(stem+'.svg',meta)]));
 return {zip,name:stem+'.zip',strokeNames,review:meta.review}
}
;(()=>{
 const menu=$('exportList'),btn=document.createElement('button');btn.id='icons27';btn.textContent='Иконки для Adobe Stock';menu.insertBefore(btn,$('meta26'));
 const dlg=document.createElement('dialog');dlg.id='iconDialog27';dlg.style.cssText='width:min(440px,94vw);max-width:94vw';
 dlg.innerHTML='<h2>Иконки для Adobe Stock</h2><label>Экспортировать<select id="scope27"><option value="sheet">Весь набор на одном листе</option><option value="single">Один объект</option></select></label><label id="pick27">Объект<select id="item27"></select></label><p id="size27"></p><p role="status" id="status27"></p><button id="save27">Скачать SVG + CSV</button> <button id="close27">Закрыть</button>';document.body.append(dlg);
 for(const l of dlg.querySelectorAll('label'))l.style.cssText='display:grid;margin:12px 0;gap:3px';
 let available=[],busy=false;
 const selected=()=> $('scope27').value==='sheet'?available:available.filter(el=>el.f[0]===$('item27').value);
 function refresh(){
  $('pick27').hidden=$('scope27').value!=='single';const entries=selected();$('save27').disabled=!entries.length;if(!entries.length)return;
  const l=iconLayout27(entries);$('size27').textContent=l.w+' × '+l.h+' px · '+l.cols+' × '+l.rows+' · прозрачный фон';$('status27').textContent=''
 }
 btn.onclick=async()=>{
  if(cleaning||batch12.running||busy)return;$('exportMenu').open=false;
  if(!await finishPreview())return;
  available=items.slice();$('item27').replaceChildren(...available.map(el=>new Option(el.f[1]+' · '+(el.f[13]||el.f[0]),el.f[0])));
  $('scope27').value=available.length===1?'single':'sheet';refresh();dlg.showModal()
 };
 $('scope27').onchange=$('item27').onchange=refresh;$('close27').onclick=()=>dlg.close();
 dlg.oncancel=e=>{if(busy)e.preventDefault()};dlg.onclose=()=>{available=[]};
 $('save27').onclick=async()=>{
  if(busy)return;busy=true;for(const n of dlg.querySelectorAll('button,select'))n.disabled=true;
  const status=t=>$('status27').textContent=t;
  try{status('Подготовка…');const result=await iconPack27(selected(),status);download26(result.name,result.zip.blob());
   status('ZIP готов.'+(result.strokeNames.length?' Проверь обводки в Illustrator и переведи их в заливки. Объектов с обводками: '+result.strokeNames.length+' ('+result.strokeNames.slice(0,8).join(', ')+(result.strokeNames.length>8?'…':'')+').':'')+(result.review?' Уточни описание импортированных объектов в CSV.':''))
  }catch(e){status(e.message)}finally{busy=false;for(const n of dlg.querySelectorAll('button,select'))n.disabled=false}
 }
})();
