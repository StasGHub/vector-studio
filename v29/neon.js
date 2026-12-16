// Draw each tube inside its source shape so transparent margins stay clear.
function neonArt29(art,w,h,o,id){
 const doc=new DOMParser().parseFromString(svg(w,h,art),'image/svg+xml');
 const root=doc.documentElement,serializer=new XMLSerializer();
 const make=(name)=>doc.createElementNS(svgNS,name);
 const pigment=document.createElement('canvas').getContext('2d');
 function color(value){
  if(!CSS.supports('color',value)||value==='none'||value==='transparent')return null;
  pigment.fillStyle=value;
  const hex=pigment.fillStyle;
  return /^#[\da-f]{6}$/i.test(hex)?hex.slice(1).match(/../g).map(v=>parseInt(v,16)):null
 }
 const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
 const hex=a=>'#'+a.map(v=>v.toString(16).padStart(2,'0')).join('');
 const tint=color(o.tint),core=mix(tint,[255,255,255],.64);
 const tube=Math.min(w,h)*(.0025+.013*o.width),halo=Math.min(w,h)*.045*o.halo;
 const defs=make('defs');root.prepend(defs);let seq=0;
 function visit(n,m,parent){
  if(['clipPath','mask','filter','pattern','style','title','desc','metadata'].includes(n.localName))return;
  if(n.localName==='defs'){for(const child of [...n.children])visit(child,m,parent);return}
  const t=n.transform?.baseVal?.consolidate()?.matrix;
  if(t)m=m.multiply(t);
  const attr=(key,fallback)=>n.style?.getPropertyValue(key)||n.getAttribute(key)||fallback;
  const state={fill:attr('fill',parent.fill),stroke:attr('stroke',parent.stroke),width:attr('stroke-width',parent.width),rule:attr('fill-rule',parent.rule),fillAlpha:attr('fill-opacity',parent.fillAlpha),strokeAlpha:attr('stroke-opacity',parent.strokeAlpha)};
  const d=basicPath(n);
  if(!d){for(const child of [...n.children])visit(child,m,state);return}
  const solid=color(state.fill),ink=color(state.stroke),line=n.localName==='line'||state.fill==='none'||Number(state.fillAlpha)===0;
  if(line&&(!ink||Number(state.strokeAlpha)===0))return;
  const group=make('g');n.replaceWith(group);group.append(n);
  for(const key of ['id','transform','opacity','clip-path','mask','filter','display','visibility']){
   if(n.hasAttribute(key)){group.setAttribute(key,n.getAttribute(key));n.removeAttribute(key)}
   if(n.style.getPropertyValue(key)){group.style.setProperty(key,n.style.getPropertyValue(key));n.style.removeProperty(key)}
  }
  const scale=Math.sqrt(Math.abs(m.a*m.d-m.b*m.c))||1;
  const base=solid||ink||[68,68,68],dark=mix(base,[7,9,14],.74*o.power);
  if(solid&&!line){n.style.removeProperty('fill');n.setAttribute('fill',hex(dark))}
  const glow=make('g');group.append(glow);
  const alpha=line?state.strokeAlpha:state.fillAlpha;
  if(alpha!=='1')glow.setAttribute('opacity',alpha);
  // Reuse long curves across the glow bands to keep detailed flag sets compact.
  let ref='';
  if(d.length>180){
   const source=make('path');ref='neon_curve_'+prefix+'_'+(++seq);
   while(doc.getElementById(ref))ref+='_';
   source.id=ref;source.setAttribute('d',d);defs.append(source)
  }
  function curve(){
   const node=make(ref?'use':'path');
   if(ref)node.setAttributeNS(xlinkNS,'xlink:href','#'+ref);
   else node.setAttribute('d',d);
   return node
  }
  if(!line){
   const clip=make('clipPath'),shape=curve();let key;
   do{key='neon_'+prefix+'_'+(++seq)}while(doc.getElementById(key));
   clip.id=key;shape.setAttribute('clip-rule',state.rule);
   clip.append(shape);defs.append(clip);glow.setAttribute('clip-path','url(#'+key+')')
  }
  const radius=tube/scale,spread=halo/scale;
  const layers=[[radius+spread*2,.14],[radius+spread*1.15,.32],[radius+spread*.5,.62],[radius,1],[radius*.37,1]];
  for(const [i,[width,amount]] of layers.entries()){
   if(!halo&&i<3)continue;
   const path=curve(),target=i===4?core:tint;
   path.setAttribute('fill','none');
   path.setAttribute('stroke',hex(mix(dark,target,amount*o.power)));
   path.setAttribute('stroke-width',String(line?Math.min(2*width,(parseFloat(state.width)||1)*(1-i*.18)):2*width));
   path.setAttribute('stroke-linejoin','round');path.setAttribute('stroke-linecap',attr('stroke-linecap','round'));
   glow.append(path)
  }
 }
 const prefix=String(id).replace(/[^\w-]/g,'_');
 for(const child of [...root.children])if(child!==defs)visit(child,new DOMMatrix(),{fill:'black',stroke:'none',width:1,rule:'nonzero',fillAlpha:'1',strokeAlpha:'1'});
 return [...root.children].map(n=>serializer.serializeToString(n)).join('')
}
