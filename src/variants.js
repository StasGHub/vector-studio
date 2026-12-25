function seed35(name){return parseInt(hash26(String(name).normalize('NFC')),36)>>>0}
function random35(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function sampleScratches35(shapes,seed){if(seed==null||shapes.length<6)return shapes;const r=random35(seed),fraction=.10+.15*r();return shapes.filter((s,i)=>i===0||r()>fraction)}
function description35(m){const w=m.words.filter(k=>!['eps','svg','vector'].includes(k.toLowerCase())).slice(0,5);return m.title.replace(/[., ]+$/,'')+'. '+(w.length?'Subject and details include '+w.join(', ')+'.':'Designed as an editable illustration.')}
async function signature35(d,w,h){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=48;const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.scale(48/w,48/h);ctx.fill(new Path2D(d),'evenodd');const rgba=ctx.getImageData(0,0,48,48).data;
 return Uint8Array.from({length:2304},(_,i)=>rgba[4*i+3])
}
async function variant35(id,opts,el,generation,seen){
 let seed=seed35(el.f[1]),path;
 for(let attempt=0;attempt<6;attempt++){
 const r=random35(seed),selected=get135(id),variants=bundledMasks28.filter(m=>m.family===selected.family&&m.id!==id);
 const candidates=[selected,...variants.slice(0,2)],choice=candidates[Math.floor(r()*candidates.length)];
 const settings={...opts,seed35:seed,angle:opts.angle+90*(1+Math.floor(r()*2))+16*r()-8,flipX:opts.flipX!==(r()<.5),flipY:opts.flipY!==(r()<.5),x:opts.x+12*r()-6,y:opts.y+12*r()-6,zoom:opts.zoom*(.85+.30*r())};
 path=await placed135(choice.id,settings,el.w,el.h,generation);if(generation!==paintNumber)return {path:'',seed};
 const sig=await signature35(path,el.w,el.h);
 const similar=seen.some(prev=>{let distance=0,ink=0;for(let i=0;i<sig.length;i++){distance+=Math.abs(sig[i]-prev[i]);ink+=Math.max(255-sig[i],255-prev[i])}return distance/Math.max(ink,1)<.08});
 if(!similar||attempt===5){seen.push(sig);return {path,seed}}
 seed=(seed+2654435761)>>>0
 }
}
