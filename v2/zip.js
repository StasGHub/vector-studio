/* Vector Studio v2 — small ZIP writer (from Vector Studio 34.1). Deflate through CompressionStream where the browser has it. */
const ZIP_UTF=new TextEncoder();
const ZIP_CRC=Uint32Array.from({length:256},(_,n)=>{
 for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;
 return n>>>0
});
function zipCrc(bytes){
 let value=0xffffffff;
 for(let i=0;i<bytes.length;i++)value=(value>>>8)^ZIP_CRC[(value^bytes[i])&255];
 return (value^0xffffffff)>>>0
}
function zipRecord(...values){
 const bytes=new Uint8Array(values.reduce((n,v)=>n+(Array.isArray(v)?4:2),0)),view=new DataView(bytes.buffer);
 let i=0;
 for(const v of values)if(Array.isArray(v)){view.setUint32(i,v[0],true);i+=4}else{view.setUint16(i,v,true);i+=2}
 return bytes
}
class Zip{
 constructor(){this.local=[];this.index=[];this.offset=0;this.entries=0}
 async add(name,text){
  const key=ZIP_UTF.encode(name),raw=text instanceof Blob?new Uint8Array(await text.arrayBuffer()):ZIP_UTF.encode(text),date=new Date();
  let method=0,data=new Blob([raw]);
  if(!/\.(jpg|png)$/i.test(name)&&typeof CompressionStream==='function'){
   try{data=await new Response(data.stream().pipeThrough(new CompressionStream('deflate-raw'))).blob();method=8}catch{}
  }
  const time=date.getHours()<<11|date.getMinutes()<<5|date.getSeconds()>>1;
  const day=(date.getFullYear()-1980)<<9|(date.getMonth()+1)<<5|date.getDate();
  const shared=[20,2048,method,time,day,[zipCrc(raw)],[data.size],[raw.length],key.length,0];
  const head=zipRecord([0x04034b50],...shared);
  this.local.push(head,key,data);
  this.index.push(zipRecord([0x02014b50],20,...shared,0,0,0,[0],[this.offset]),key);
  this.offset+=head.length+key.length+data.size;this.entries++
 }
 blob(){
  const size=this.index.reduce((s,p)=>s+p.length,0);
  return new Blob([...this.local,...this.index,zipRecord([0x06054b50],0,0,this.entries,this.entries,[size],[this.offset],0)],{type:'application/zip'})
 }
}
self.Zip = Zip;
