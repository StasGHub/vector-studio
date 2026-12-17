;(()=>{
 const btn=document.createElement('button'),picker=document.createElement('input');
 btn.id='auditEPS32';btn.textContent='Проверить готовый EPS…';picker.type='file';picker.accept='.eps,.epsf';picker.hidden=true;
 $('exportList').append(btn,picker);btn.onclick=()=>{$('exportMenu').open=false;picker.value='';picker.click()};
 picker.onchange=async()=>{
  const file=picker.files[0];if(!file)return;
  const code=[inspectEPS32,inflate32].map(String).join('\n')+'\nonmessage=e=>{try{const f=e.data,r=new FileReaderSync();postMessage(inspectEPS32((pos,n)=>r.readAsBinaryString(f.slice(pos,pos+n)),f.size))}catch(err){postMessage({status:"unknown",count:0})}}';
  const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));let worker;
  btn.disabled=true;btn.textContent='Проверка EPS…';
  try{worker=new Worker(url);const r=await new Promise((resolve,reject)=>{worker.onmessage=e=>resolve(e.data);worker.onerror=reject;worker.postMessage(file)});msg(file.name+'\n'+auditText32(r,file.size))}
  catch{msg(file.name+'\n'+auditText32({status:'unknown'},file.size))}
  finally{if(worker)worker.terminate();URL.revokeObjectURL(url);btn.disabled=false;btn.textContent='Проверить готовый EPS…'}
 }
})();
