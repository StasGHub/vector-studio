// Materialize all visible paint in object coordinates, before laying objects on a sheet.
async function cutObject34(el){
 const K=await getKit(),ns=svgNS,doc=new DOMParser().parseFromString(svg(el.w,el.box,el.ready),'image/svg+xml');
 const outer=doc.documentElement,refs=new Map([...outer.querySelectorAll('[id]')].map(n=>[n.id,n])),root=outer.firstElementChild,make=t=>doc.createElementNS(ns,t);
 const group=make('g'),defs=make('defs'),pool=new Set(),paints=new Map(),stack=new Set();
 group.id='flag_'+el.f[0];group.append(defs);
 const attr=(n,k)=>n.style?.getPropertyValue(k)||n.getAttribute(k);
 const fail=msg=>{throw Error(el.f[1]+' · '+msg)};
 const hold=p=>{if(!p)fail('Ошибка геометрии');pool.add(p);return p};
 const world=(p,m)=>p.transform(m.a,m.c,m.e,m.b,m.d,m.f,0,0,1);
 const matrix=(n,m)=>{const t=n.transform?.baseVal.consolidate()?.matrix;return t?m.multiply(t):m};
 const op=(p,q,k)=>{if(!p.op(q,K.PathOp[k]))fail('Не удалось вычислить пересечение контуров');return p};
 function geom(n,rule){
  let d=basicPath(n);if(!d)return null;
  if(/[Aa]/.test(d))d=svgpath(d).abs().unshort().unarc().toString();
  const p=hold(K.FromSVGString(d));if(rule==='evenodd')p.setFillType(K.FillType.EVENODD);return p
 }
 function ref(value){
  const id=(value||'').match(/^url\(\s*['"]?#([^'")]+)['"]?\s*\)$/)?.[1]||(value||'').replace(/^#/,'');
  const target=refs.get(id);if(!target)fail('Не найдена ссылка '+id);return target
 }
 function using(n,fn){if(stack.has(n)||stack.size>80)fail('Циклическая ссылка в SVG');stack.add(n);try{return fn()}finally{stack.delete(n)}}
 const linked=n=>ref(n.getAttribute('href')||n.getAttributeNS(xlinkNS,'href'));
 const offset=(n,m)=>m.translate(parseFloat(n.getAttribute('x'))||0,parseFloat(n.getAttribute('y'))||0);
 function clipTree(n,m,rule){
  m=matrix(n,m);rule=attr(n,'clip-rule')||rule;
  let p;
  if(n.localName==='use'){const to=linked(n);p=using(to,()=>clipTree(to,offset(n,m),rule))}
  else if(['clipPath','g'].includes(n.localName)){
   for(const c of n.children){if(['title','desc','defs'].includes(c.localName))continue;
    const q=clipTree(c,m,rule);p=p?op(p,q,'UNION'):q}
  }else{p=geom(n,rule);if(!p)fail('Неизвестная фигура обтравки: '+n.localName);world(p,m)}
  p=p||hold(K.NewPath());
  const nested=attr(n,'clip-path');return nested&&nested!=='none'?op(p,clipFor(n,nested,m),'INTERSECT'):p
 }
 function bounds(n){
  // Browser SVG object bounding boxes exclude strokes and account for child transforms.
  if(!host.contains(outer))host.append(outer);
  const r=n.getBBox();return [r.x,r.y,r.width,r.height]
 }
 function clipFor(n,url,m){
  const t=ref(url);
  if(t.localName!=='clipPath')fail('Ожидался обтравочный контур');
  if(t.getAttribute('clipPathUnits')==='objectBoundingBox'){const [x,y,w,h]=bounds(n);m=m.translate(x,y).scale(w,h)}
  return using(t,()=>clipTree(t,m,'nonzero'))
 }
 function hardMask(node,mask,m){
  const [x,y,w,h]=bounds(node),content=mask.getAttribute('maskContentUnits')==='objectBoundingBox'?m.translate(x,y).scale(w,h):m;
  const result=hold(K.NewPath()),alpha=attr(mask,'mask-type')==='alpha';
  function draw(n,m,fill){
   if(['defs','title','desc'].includes(n.localName)||attr(n,'display')==='none')return;
   if(attr(n,'opacity')==='0'||attr(n,'fill-opacity')==='0')return;
   if(['filter','mask','clip-path','stroke'].some(k=>attr(n,k)&&attr(n,k)!=='none')||['opacity','fill-opacity'].some(k=>attr(n,k)&&Number(attr(n,k))!==1))fail('Мягкая SVG-маска требует ручного преобразования');
   m=matrix(n,m);fill=attr(n,'fill')||fill;
   if(n.localName==='g'){for(const c of n.children)draw(c,m,fill);return}
   if(n.localName==='use'){const t=linked(n);using(t,()=>draw(t,offset(n,m),fill));return}
   if(fill==='none')return;
   if(!CSS.supports('color',fill))fail('Градиентная маска требует ручного преобразования');
   pigment.fillStyle=fill;const color=pigment.fillStyle;
   if(alpha?!/^#[\da-f]{6}$/i.test(color):!['#000000','#ffffff'].includes(color))fail('Полутоновая маска требует ручного преобразования');
   const path=geom(n,attr(n,'fill-rule')||'nonzero');if(!path)fail('Неизвестная фигура маски');
   op(result,world(path,m),alpha||color==='#ffffff'?'UNION':'DIFFERENCE')
  }
  for(const child of mask.children)draw(child,content,'black');
  const relative=mask.getAttribute('maskUnits')!=='userSpaceOnUse';
  const len=(k,def,origin,extent,port)=>{const v=mask.getAttribute(k)||def;
   return relative?origin+extent*(v.endsWith('%')?parseFloat(v)/100:parseFloat(v)):v.endsWith('%')?port*parseFloat(v)/100:parseFloat(v)};
  const rect=hold(K.NewPath());rect.rect(len('x','-10%',x,w,el.w),len('y','-10%',y,h,el.box),len('width','120%',0,w,el.w),len('height','120%',0,h,el.box));
  return op(result,world(rect,m),'INTERSECT')
 }
 function gradient(n,value,m,box){
  const target=ref(value),kind=target.localName;
  if(!['linearGradient','radialGradient'].includes(kind))fail('Заливка требует отдельной обработки: '+kind);
  const chain=[target];let g=target;
  while(g.hasAttribute('href')||g.hasAttributeNS(xlinkNS,'href')){
   g=linked(g);if(chain.includes(g))fail('Циклический градиент');chain.push(g)
  }
  const read=k=>chain.find(v=>v.hasAttribute(k))?.getAttribute(k);
  const relative=read('gradientUnits')!=='userSpaceOnUse';
  if(relative)m=m.translate(box.fLeft,box.fTop).scale(box.fRight-box.fLeft,box.fBottom-box.fTop);
  const key=[value,m.a,m.b,m.c,m.d,m.e,m.f].join('|');
  if(!paints.has(key)){
   const grad=make(kind);grad.id='grad34_'+el.f[0]+'_'+paints.size;grad.setAttribute('gradientUnits','userSpaceOnUse');
   const transform='matrix('+[m.a,m.b,m.c,m.d,m.e,m.f].join(' ')+') '+(read('gradientTransform')||'');
   grad.setAttribute('gradientTransform',transform.trim());
   for(const k of ['spreadMethod','color-interpolation'])if(read(k))grad.setAttribute(k,read(k));
   const coords=kind==='linearGradient'?{x1:'0%',x2:'100%',y1:'0%',y2:'0%'}:{cx:'50%',cy:'50%',r:'50%',fx:read('cx')||'50%',fy:read('cy')||'50%',fr:'0%'};
   for(const [k,d] of Object.entries(coords)){
    let v=read(k)||d;if(v.endsWith('%'))v=parseFloat(v)/100*(relative?1:/x/.test(k)?el.w:/y/.test(k)?el.box:Math.hypot(el.w,el.box)/Math.SQRT2);
    grad.setAttribute(k,v)
   }
   const stops=chain.find(v=>v.querySelector('stop'));if(stops)for(const stop of stops.children)if(stop.localName==='stop')grad.append(stop.cloneNode(true));
   defs.append(grad);paints.set(key,'url(#'+grad.id+')')
  }
  return paints.get(key)
 }
 const atom=(p,key,alpha)=>({p,key,alpha,box:p.computeTightBounds()});
 const overlap=(a,b)=>a.fLeft<b.fRight&&b.fLeft<a.fRight&&a.fTop<b.fBottom&&b.fTop<a.fBottom;
 function emit(list,p,key,alpha){
  if(alpha<=0||!p.toCmds().length)return;
  const a=atom(p,key,alpha);
  if(alpha===1&&/^#[\da-f]{6}$/i.test(key)){
   for(let i=list.length-1;i>=0;i--){
    const prev=list[i];if(prev.node)break;
    if(prev.alpha===1&&prev.key===key){
     const union=hold(prev.p.copy());if(union.op(p,K.PathOp.UNION)){list[i]=atom(union,key,1);return}break
    }
    if(overlap(a.box,prev.box))break
   }
  }
  list.push(a)
 }
 function flush(list,parent){
  for(const a of list){
   if(a.node){parent.append(a.node);continue}
   const p=strokeCurves9(K,a.p,hold),n=make('path');
   n.setAttribute('d',compactPath(p.toCmds(),0,{points:0}));n.setAttribute('fill',a.key);
   n.setAttribute('fill-rule',p.getFillTypeString());if(a.alpha!==1)n.setAttribute('fill-opacity',a.alpha);parent.append(n)
  }
 }
 const defaults={fill:'black',stroke:'none',color:'black','fill-rule':'nonzero','fill-opacity':'1','stroke-opacity':'1','stroke-width':'1','stroke-linecap':'butt','stroke-linejoin':'miter','stroke-miterlimit':'4','stroke-dasharray':'none','stroke-dashoffset':'0','paint-order':'normal',visibility:'visible'};
 let tick=performance.now();
 async function walk(n,m,clip,state,list){
  if(performance.now()-tick>28){await pause22();tick=performance.now()}
  if(['defs','clipPath','title','desc','metadata','linearGradient','radialGradient'].includes(n.localName)||attr(n,'display')==='none')return;
  if(['filter','marker-start','marker-mid','marker-end'].some(k=>attr(n,k)&&attr(n,k)!=='none'))fail('Мягкая маска, фильтр или маркер требует преобразования в кривые');
  m=matrix(n,m);const style={...state};for(const k in style){const v=attr(n,k);if(v&&v!=='inherit')style[k]=v}
  const mask=attr(n,'mask');
  if(mask&&mask!=='none'){const c=hardMask(n,ref(mask),m);clip=clip?op(c,clip,'INTERSECT'):c}
  const cp=attr(n,'clip-path');if(cp&&cp!=='none'){const c=clipFor(n,cp,m);clip=clip?op(c,clip,'INTERSECT'):c}
  const opacity=Number(attr(n,'opacity')??1);if(!opacity)return;
  const container=n.id==='label_'+el.f[0]||opacity!==1;
  const out=container?[]:list;
  if(n.localName==='use'){
   const t=linked(n);if(stack.has(t))fail('Циклический use');stack.add(t);try{await walk(t,offset(n,m),clip,style,out)}finally{stack.delete(t)}
  }else if(n.localName==='g'){for(const child of n.children)await walk(child,m,clip,style,out)}
  else if(style.visibility!=='hidden'&&style.visibility!=='collapse'){
   const base=geom(n,style['fill-rule']);if(!base)fail('Нужна версия в кривых: '+n.localName);
   const box=base.computeTightBounds();
   for(const k of style['paint-order'].startsWith('stroke')?['stroke','fill']:['fill','stroke']){
    let paint=style[k];if(paint==='none')continue;if(paint==='currentColor')paint=style.color;
    const p=hold(base.copy());
    if(k==='stroke'){
     if(parseFloat(style['stroke-width'])===0)continue;
     if(attr(n,'vector-effect')==='non-scaling-stroke')fail('Преобразуй немасштабируемую обводку в кривые');
     if(style['stroke-dasharray']!=='none'){
      const d=style['stroke-dasharray'].split(/[\s,]+/).map(Number);
      if(!d.length||d.length>2||!p.dash(d[0],d[1]??d[0],parseFloat(style['stroke-dashoffset'])))fail('Преобразуй нестандартный пунктир в кривые')
     }
     if(!p.stroke({width:parseFloat(style['stroke-width']),join:K.StrokeJoin[style['stroke-linejoin'].toUpperCase()],cap:K.StrokeCap[style['stroke-linecap'].toUpperCase()],miter_limit:+style['stroke-miterlimit']}))fail('Ошибка обводки')
    }
    let q=world(strokeCurves9(K,p,hold),m);if(clip)q=op(q,clip,'INTERSECT');
    if(paint.startsWith('url('))paint=gradient(n,paint,m,box);
    else if(CSS.supports('color',paint)){pigment.fillStyle=paint;paint=pigment.fillStyle}
    emit(out,q,paint,Number(style[k+'-opacity']))
   }
  }
  if(container&&out.length){const wrapped=make('g');if(n.id==='label_'+el.f[0])wrapped.id=n.id;if(opacity!==1)wrapped.setAttribute('opacity',opacity);flush(out,wrapped);list.push({node:wrapped})}
 }
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-100000px;top:0;visibility:hidden;pointer-events:none';document.body.append(host);
 try{
  const list=[];await walk(root,new DOMMatrix(),null,defaults,list);flush(list,group);if(!defs.children.length)defs.remove();
  const result=new XMLSerializer().serializeToString(group);
  const h=el.box||el.h,[mean,strong,block]=await difference({...el,h},result,Math.max(16,Math.min(320,Math.round(420*h/el.w))));
  if(mean>2||strong>.009||block>24)fail('После вырезания вид отличается от предпросмотра');
  return result
 }finally{host.remove();for(const p of pool)p.delete()}
}