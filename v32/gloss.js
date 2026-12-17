 if(finish==='glossy'){
  // Shade the actual paint instead of compositing transparent highlight overlays.
  const gradients=new Map(),toneCache=new Map();
  function shine(color,amount){
   const target=amount>0?[255,255,255]:[7,30,55];
   return '#'+color.map((v,i)=>Math.round(v+(target[i]-v)*Math.abs(amount)*b).toString(16).padStart(2,'0')).join('')
  }
  function paint(value,m){
   if(!value||value==='none'||!CSS.supports('color',value))return value;
   if(!toneCache.has(value)){
    pigment.fillStyle=value;
    const match=/^#([0-9a-f]{6})$/i.exec(pigment.fillStyle);
    toneCache.set(value,match?match[1].match(/../g).map(v=>parseInt(v,16)):null)
   }
   const rgb=toneCache.get(value);if(!rgb)return value;
   const matrix=m.inverse();if(!Number.isFinite(matrix.a))return value;
   const transform='matrix('+[matrix.a,matrix.b,matrix.c,matrix.d,matrix.e,matrix.f].join(' ')+')';
   const key=rgb.join(',')+transform;
   if(!gradients.has(key)){
    const id='gloss_'+code+'_'+gradients.size;
    const grad=make('linearGradient',{id,gradientUnits:'userSpaceOnUse',x1:w*.46,y1:0,x2:w*.54,y2:h,gradientTransform:transform},defs);
    for(const [offset,amount] of [[0,.69],[.18,.47],[.43,.22],[.444,.20],[.449,.015],[.66,-.035],[1,-.32]])
     make('stop',{offset,'stop-color':shine(rgb,amount)},grad);
    gradients.set(key,'url(#'+id+')')
   }
   return gradients.get(key)
  }
  function shade(node,parent,fill,stroke){
   if(['defs','clipPath','mask','pattern','title','desc'].includes(node.localName))return;
   const local=node.transform?.baseVal.consolidate()?.matrix,m=local?parent.multiply(local):parent;
   fill=attr(node,'fill')||fill;stroke=attr(node,'stroke')||stroke;
   if(basicPath(node)){
    for(const [k,v] of [['fill',fill],['stroke',stroke]]){
     const val=paint(v,m);if(val!==v)set(node,k,val)
    }
   }else for(const child of [...node.children])shade(child,m,fill,stroke)
  }
  shade(base,new DOMMatrix(),'black','none')
 }
