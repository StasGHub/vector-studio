s=s.replace('localStorage.','settingsStorage35.')
change("const data=catalog35", """const settingsStorage35={
 getItem(key){const own=localStorage.getItem('studio35:'+key);return own===null?localStorage.getItem(key):own},
 setItem(key,value){localStorage.setItem('studio35:'+key,value)},
 removeItem(key){localStorage.setItem('studio35:'+key,'')}
};
const data=catalog35""")
change("indexedDB.open('vector-studio-imports',1)", "indexedDB.open('vector-studio-imports-v35',1)")
change("async function init14(){", """async function init14(){
 try{
 if(!settingsStorage35.getItem('migration35')&&typeof indexedDB.databases==='function'){
 const known=await indexedDB.databases();if(known.some(db=>db.name==='vector-studio-imports')){
 const rows=await new Promise((resolve,reject)=>{const req=indexedDB.open('vector-studio-imports');req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result;const read=db.transaction('collections').objectStore('collections').getAll();read.onsuccess=()=>{db.close();resolve(read.result)};read.onerror=()=>{db.close();reject(read.error)}}});
 for(const row of rows)await records20('put',row)
 }
 settingsStorage35.setItem('migration35','done')
 }
 }catch{}""")
