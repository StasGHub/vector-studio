function wearPath35(K,atom,list,parent,el,hold,textures){
 const o=el.custom;if(!o||o.prepare||parent.id?.startsWith('label_'))return atom.p;
 const colors=[...new Set(list.filter(a=>!a.node).map(a=>a.key))],index=colors.indexOf(atom.key);
 if(o.layers==='top'&&index!==colors.length-1)return atom.p;
 const medium=index===0&&o.bottom?o.bottom:o.medium,kind=o.wear,w=el.w,h=el.h,unit=Math.min(w,h),strength=o.strength||2;
 const seedText=el.f[1]+(o.layers==='each'?atom.key:'')+kind+medium;
 let seed=2166136261;for(const ch of seedText)seed=Math.imul(seed^ch.charCodeAt(0),16777619);
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 if(!textures.has(seedText)){
 const paths=[];
 function poly(points){paths.push('M'+points.map(p=>p.join(' ')).join('L')+'Z')}
 function scatter(type,count){
 for(let i=0;i<count;i++){
 let x=random()*w,y=random()*h;
 if(type==='edges'){const band=random()*.045;if(random()<.5)x=(random()<.5?band:1-band)*w;else y=(random()<.5?band:1-band)*h}
 if(['scratches','pencil','cracks','chalk'].includes(type)){
 const length=unit*(type==='chalk'?.015:type==='pencil'?.10:.02+random()*.16),angle=type==='pencil'?-.72+random()*.10:random()*6.28,dx=Math.cos(angle)*length,dy=Math.sin(angle)*length,t=unit*(type==='chalk'?.0024:.0013)*(1+random());
 const mx=x+dx*.48+(type==='cracks'?unit*.018:0),my=y+dy*.54;poly([[x,y],[mx,my],[x+dx,y+dy],[mx+t,my+t]]);if(type==='cracks')poly([[mx,my],[mx+dy*.24,my-dx*.33],[mx+t,my]]);continue}
 const r=unit*(type==='dust'?.0015:type==='peeling'?.012:type==='paint'?.007:.004)*(1+random()*2);
 poly(Array.from({length:7},(_,j)=>{const a=j*Math.PI*2/7,z=r*(.55+.45*random());return [x+z*Math.cos(a),y+z*Math.sin(a)]}))
 }}
 if(kind==='worn'){scatter('edges',35*strength);scatter('scratches',12*strength);scatter('dust',28*strength)}
 else if(kind)scatter(kind,(kind==='dust'?85:kind==='edges'?65:24)*strength);
 if(medium)scatter(medium,55*strength);
 if(paths.length){const p=hold(K.FromSVGString(paths.join('')));p.simplify();textures.set(seedText,p)}else textures.set(seedText,null)
 }
 const wear=textures.get(seedText);if(!wear)return atom.p;const p=hold(atom.p.copy());
 if(!p.op(wear,K.PathOp.DIFFERENCE))throw Error('Не удалось вырезать текстуру');return p
}
