const rectangles=new WeakMap();
 function rectBounds(path){
 if(rectangles.has(path))return rectangles.get(path);
 const c=path.toCmds(),p=c.filter(c=>c[0]!==5).map(a=>a.slice(1)),b=path.computeTightBounds();
 const corners=new Set(p.map(([x,y])=>x+','+y));
 const isRect=(c.length===5||c.length===6)&&c[0][0]===0&&c.slice(1,-1).every(a=>a[0]===1)&&c.at(-1)[0]===5&&corners.size===4&&p.every(([x,y],i)=>(x===b.fLeft||x===b.fRight)&&(y===b.fTop||y===b.fBottom)&&(x===p[(i+1)%p.length][0]||y===p[(i+1)%p.length][1]));
 rectangles.set(path,isRect?b:null);return rectangles.get(path)
 }
 function op(p,q,k){
 if(k==='INTERSECT'){
 const r=rectBounds(q),a=p.computeTightBounds();
 if(r&&a.fLeft>=r.fLeft&&a.fTop>=r.fTop&&a.fRight<=r.fRight&&a.fBottom<=r.fBottom)return p
 }
 rectangles.delete(p);
 if(p.op(q,K.PathOp[k]))return p;
 const b=p.computeTightBounds(),cx=(b.fRight+b.fLeft)/2,cy=(b.fTop+b.fBottom)/2,scale=512/Math.max(1,b.fRight-b.fLeft,b.fBottom-b.fTop);
 const u=hold(p.copy()),v=hold(q.copy());for(const n of [u,v]){n.transform(scale,0,-cx*scale,0,scale,-cy*scale,0,0,1);n.simplify()}
 if(!u.op(v,K.PathOp[k]))fail('Не удалось вычислить пересечение контуров');
 u.transform(1/scale,0,cx,0,1/scale,cy,0,0,1);return u
 }
