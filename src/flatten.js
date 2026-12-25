const gradientNodes=new Map(),flatBackground='#ffffff';
 function rgb(value){pigment.fillStyle=value;const s=pigment.fillStyle;if(!/^#[a-f0-9]{6}$/i.test(s))fail('Нужна непрозрачная RGB-заливка');return s.slice(1).match(/../g).map(x=>parseInt(x,16))}
 function mixed(a,b,t){return '#'+a.map((x,i)=>Math.round(x+(b[i]-x)*t).toString(16).padStart(2,'0')).join('')}
 function expandGradient(a,grad){
  const get=k=>Number(grad.getAttribute(k)),radial=grad.localName==='radialGradient',stops=grad.children.map(n=>{
   let v=n.getAttribute('offset')||0;return {t:Math.max(0,Math.min(1,parseFloat(v)/(String(v).endsWith('%')?100:1))),c:rgb(n.getAttribute('stop-color')||'black'),alpha:Number(n.getAttribute('stop-opacity')??1)}
  });if(!stops.length)return [];
  if(el.gradients&&stops.every(s=>s.alpha===1)&&a.alpha===1)return [a];
  if(!['pad',null].includes(grad.getAttribute('spreadMethod')))fail('Повторяющийся градиент требует преобразования');
  const matrix=transform35(grad.getAttribute('gradientTransform')),inv=matrix.inverse();
  const bounds=a.box,pts=[[bounds.fLeft,bounds.fTop],[bounds.fLeft,bounds.fBottom],[bounds.fRight,bounds.fTop],[bounds.fRight,bounds.fBottom]].map(([x,y])=>({x:inv.a*x+inv.c*y+inv.e,y:inv.b*x+inv.d*y+inv.f}));
  const x=radial?get('cx'):get('x1'),y=radial?get('cy'):get('y1'),dx=get('x2')-x,dy=get('y2')-y,r=radial?get('r'):Math.hypot(dx,dy);
  function sample(t){let j=stops.findIndex(s=>s.t>=t);if(j<0)j=stops.length-1;const b=stops[j],a=stops[Math.max(0,j-1)],f=Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t||1)));return [mixed(a.c,b.c,f),a.alpha+(b.alpha-a.alpha)*f]}
  if(!r||!Number.isFinite(inv.a)){const [color,alpha]=sample(1);return [atom(a.p,color,a.alpha*alpha)]}
  const far=Math.max(...pts.map(p=>Math.hypot(p.x-x,p.y-y)))+r+2,ux=dx/r,uy=dy/r;
  const steps=[...new Set([0,1,...stops.map(s=>s.t),...Array.from({length:11},(_,i)=>(i+1)/12)])].sort((a,b)=>a-b);
  const result=[];let previous=null;
  for(let i=0;i<=steps.length;i++){
   const last=i===steps.length,t=last?1:steps[i],from=i===0?0:steps[i-1];
   let clip;
   if(last&&radial){clip=hold(a.p.copy());if(previous)clip=op(clip,previous,'DIFFERENCE')}
   else{
    if(radial&&t===0)continue;
    let d;
    if(radial){const radius=get('fr')+(r-get('fr'))*t,cx=get('fx')+(x-get('fx'))*t,cy=get('fy')+(y-get('fy'))*t;d='M'+(cx-radius)+' '+cy+'a'+[radius,radius,0,1,0,2*radius,0]+'a'+[radius,radius,0,1,0,-2*radius,0]+'Z'}
    else{const left=i===0?-far:from*r,right=last?far:t*r;const pt=(distance,offset)=>[x+distance*ux-offset*uy,y+distance*uy+offset*ux].join(' ');d='M'+[pt(left,-far),pt(right,-far),pt(right,far),pt(left,far)].join('L')+'Z'}
    let band=hold(K.FromSVGString(d));world(band,matrix);
    if(radial){const outer=hold(band.copy());if(previous)band=op(band,previous,'DIFFERENCE');previous=outer}
    clip=op(band,a.p,'INTERSECT')
   }
   if(clip.toCmds().length){const [color,alpha]=sample((from+t)/2);result.push(atom(clip,color,a.alpha*alpha))}
  }return result
 }
 function flattened(list){
  const output=[];
  for(const item of list){
   if(item.node){output.push(item);continue}
   for(const a of (gradientNodes.has(item.key)?expandGradient(item,gradientNodes.get(item.key)):[item])){
    if(a.alpha===1){output.push(a);continue}
    if(a.alpha<=0)continue;
    let remaining=hold(a.p.copy());const pieces=[],fg=rgb(a.key);
    for(let j=output.length-1;j>=0;j--){const old=output[j];if(old.node||!overlap(a.box,old.box))continue;
     const common=op(hold(remaining.copy()),old.p,'INTERSECT');if(!common.toCmds().length)continue;
     let paint;
     if(old.key.startsWith('url')){
      const key=old.key+'|'+a.key+'|'+a.alpha;
      if(!paints.has(key)){const grad=gradientNodes.get(old.key).cloneNode(true);grad.id='mix35_'+el.f[0]+'_'+paints.size;
       for(const stop of grad.children)stop.setAttribute('stop-color',mixed(rgb(stop.getAttribute('stop-color')||'black'),fg,a.alpha));
       const url='url(#'+grad.id+')';defs.append(grad);gradientNodes.set(url,grad);paints.set(key,url)}
      paint=paints.get(key)
     }else paint=mixed(rgb(old.key),fg,a.alpha);
     pieces.push(atom(common,paint,1));remaining=op(remaining,common,'DIFFERENCE');if(!remaining.toCmds().length)break
    }
    if(remaining.toCmds().length)pieces.push(atom(remaining,mixed(rgb(flatBackground),fg,a.alpha),1));output.push(...pieces)
   }
  }return output
 }
