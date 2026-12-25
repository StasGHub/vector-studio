const cuts35=new Map();let worker35,seq35=0;
const db35=new Promise(resolve=>{const r=indexedDB.open('vector-studio-cuts-35sSTAGE',1);r.onupgradeneeded=()=>r.result.createObjectStore('paths');r.onsuccess=()=>resolve(r.result);r.onerror=()=>resolve(null)});
async function cached35(key,value){
 try{const db=await db35;if(!db)return;return await new Promise((resolve,reject)=>{const tx=db.transaction('paths',value===undefined?'readonly':'readwrite'),s=tx.objectStore('paths'),r=value===undefined?s.get(key):s.put(value,key);tx.oncomplete=()=>resolve(r.result);tx.onerror=tx.onabort=()=>reject(tx.error)})}catch{}
}
function snapshot35(el){
 const outer=new DOMParser().parseFromString(svg(el.w,el.box,el.ready),'image/svg+xml').documentElement;
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-100000px;visibility:hidden';document.body.append(host);host.append(outer);
 for(const f of outer.querySelectorAll('filter')){if(f.children.length===1&&f.firstElementChild.localName==='feGaussianBlur'&&!parseFloat(f.firstElementChild.getAttribute('stdDeviation')||0)&&f.getAttribute('width')==='1'&&f.getAttribute('height')==='1'&&f.getAttribute('x')==='0'&&f.getAttribute('y')==='0'){
 for(const n of outer.querySelectorAll('[filter]'))if(n.getAttribute('filter')==='url(#'+f.id+')')n.removeAttribute('filter')
 }}
 const needsBox=!!outer.querySelector('mask,[clipPathUnits="objectBoundingBox"]');
 function read(n){const attrs=Object.fromEntries([...n.attributes].map(a=>[a.name,a.value]));if(n.style)for(const k of n.style)attrs[k]=n.style.getPropertyValue(k);
 for(const k of ['fill','stroke','color'])if(attrs[k]&&!CSS.supports(k,attrs[k]))delete attrs[k];
 const m=n.transform?.baseVal.consolidate()?.matrix,b=needsBox&&n.getBBox?.();
 return [n.localName,attrs,m?[m.a,m.b,m.c,m.d,m.e,m.f]:null,b?[b.x,b.y,b.width,b.height]:null,Array.from(n.children,read)]}
 try{return read(outer.firstElementChild)}finally{host.remove()}
}
async function cutObject34(el,custom=null){
 const h=el.box||el.h,bytes=new TextEncoder().encode(JSON.stringify([el.f[0],el.w,h,el.ready,custom]));
 const key=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
 const saved=await cached35(key);if(saved)return saved;
 if(!worker35){worker35=new Worker(asset35('cut-worker.js'));worker35.onmessage=({data:r})=>{const p=cuts35.get(r.id);if(!p)return;cuts35.delete(r.id);r.error?p.reject(Error(r.error)):p.resolve(r.result)};
 worker35.onerror=e=>{for(const p of cuts35.values())p.reject(Error(e.message));cuts35.clear();worker35.terminate();worker35=null}}
 const tree=snapshot35(el);
 async function attempt(ordered){const id=++seq35;return new Promise((resolve,reject)=>{cuts35.set(id,{resolve,reject});worker35.postMessage({id,el:{tree,ordered,custom,w:el.w,h:el.h,box:h,f:el.f.slice(0,2)}})})}
 async function matches(result){const [mean,strong,block]=await difference({...el,h},result,Math.max(16,Math.min(320,Math.round(420*h/el.w))));return mean<=2&&strong<=.009&&block<=24}
 let result=await attempt(false);
 if(!custom&&!await matches(result)){result=await attempt(true);if(!await matches(result))throw Error(el.f[1]+' · После вырезания вид отличается от предпросмотра')}
 await cached35(key,result);return result
}
