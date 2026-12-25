function seed35(name){return parseInt(hash26(String(name).normalize('NFC')),36)>>>0}
function random35(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function sampleScratches35(shapes,seed){
 if(seed==null)return shapes;const r=random35(seed),fraction=.10+.15*r(),result=[];
 for(const [i,shape] of shapes.entries()){
 const parts=shape.d.match(/M[^M]*/g)||[];
 if(parts.length>=6){const ordered=parts.map((p,j)=>({p,j}));const removable=ordered.slice(1);for(let j=removable.length-1;j>0;j--){const k=Math.floor(r()*(j+1));[removable[j],removable[k]]=[removable[k],removable[j]]}
 const skipped=new Set(removable.slice(0,Math.round(removable.length*fraction)).map(o=>o.j));result.push({...shape,d:ordered.filter(o=>!skipped.has(o.j)).map(o=>o.p).join('')})
 }else if(i===0||shapes.length<6||r()>fraction)result.push(shape)
 }return result
}
function description35(m){const w=m.words.filter(k=>!['eps','svg','vector'].includes(k.toLowerCase())).slice(0,5);return m.title.replace(/[., ]+$/,'')+'. '+(w.length?'Subject and details include '+w.join(', ')+'.':'Designed as an editable illustration.')}
async function signature35(path,el){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=48;const ctx=canvas.getContext('2d',{willReadFrequently:true}),im=new Image();
 const artwork=wrap135(el.beforeBrush,el.f[0],path),url=URL.createObjectURL(blob(svg(el.w,el.h,artwork)));
 try{im.src=url;await im.decode();ctx.drawImage(im,0,0,48,48);return ctx.getImageData(0,0,48,48).data}finally{URL.revokeObjectURL(url)}
}
function similar35(a,b){let diff=0,total=0;
 for(let i=0;i<a.length;i+=4){const x=a[i+3]/255,y=b[i+3]/255;total+=4*Math.max(x,y)*255;diff+=Math.abs(a[i+3]-b[i+3]);for(let k=0;k<3;k++)diff+=Math.abs(x*a[i+k]-y*b[i+k])}
 return total>0&&diff/total<.022
}
async function variant35(id,opts,el,generation,seen){
 let seed=seed35(el.f[1]),path;
 for(let attempt=0;attempt<6;attempt++){
 const r=random35(seed),selected=get135(id),variants=bundledMasks28.filter(m=>m.family===selected.family&&m.id!==id);
 const candidates=[selected,...variants.slice(0,2)],choice=candidates[Math.floor(r()*candidates.length)];
 const settings={...opts,seed35:seed,angle:opts.angle+90*(1+Math.floor(r()*2))+16*r()-8,flipX:opts.flipX!==(r()<.5),flipY:opts.flipY!==(r()<.5),x:opts.x+12*r()-6,y:opts.y+12*r()-6,zoom:opts.zoom*(.85+.30*r())};
 path=await placed135(choice.id,settings,el.w,el.h,generation);if(generation!==paintNumber)return {path:'',seed};
 const sig=await signature35(path,el);
 const similar=seen.some(prev=>similar35(prev,sig));
 if(!similar||attempt===5){seen.push(sig);if(similar)visualFlags35.set(el.f[0],el.f[1]+' · похожая работа после шести вариантов текстуры');return {path,seed,sig}}
 seed=(seed+2654435761)>>>0
 }
}
