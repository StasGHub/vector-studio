let paintWorker35,paintSeq35=0;const pending35=new Map();
function paintJob35(xml,w,h,code,fx,style,neon){
 if(!paintWorker35){paintWorker35=new Worker(asset35('paint-worker.mjs'),{type:'module'});paintWorker35.onmessage=({data})=>{const p=pending35.get(data.id);if(!p)return;pending35.delete(data.id);data.error?p.reject(Error(data.error)):p.resolve(data.result)};
 paintWorker35.onerror=e=>{for(const p of pending35.values())p.reject(Error(e.message));pending35.clear();paintWorker35.terminate();paintWorker35=null}}
 const id=++paintSeq35;return new Promise((resolve,reject)=>{pending35.set(id,{resolve,reject});paintWorker35.postMessage({id,xml,w,h,code,fx,style,look,shape:shape23(code),neon})})
}
