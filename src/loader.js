const data=catalog35.map(entry=>entry[0]), baseLetters=Object.fromEntries(catalog35.map(([r,m])=>[r[0],m]));
const chunkById35=new Map(catalog35.map(([row,,chunk])=>[row[0],chunk]));
const assets35=new Map(), readyChunks35=new Set(), baseHeadings={},atlas11={};
let loading35, loadingKey35;
const asset35=name=>'assets/'+name+'?v=35sSTAGE';
function once35(key,run){
 if(!assets35.has(key))assets35.set(key,Promise.resolve().then(run).catch(e=>{assets35.delete(key);throw e}));
 return assets35.get(key)
}
async function response35(name){const r=await fetch(asset35(name));if(!r.ok)throw Error(name+' · HTTP '+r.status);return r}
const wasm35=()=>once35('wasm',async()=>new Uint8Array(await (await response35('pathkit.wasm')).arrayBuffer()));
const jsx35=()=>once35('jsx',async()=>(await response35('illustrator.jsx')).text());
const loadKit35=()=>once35('kit',()=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=asset35('pathkit.js');script.onload=resolve;script.onerror=()=>reject(Error('PathKit'));document.head.append(script)}));
function assetsReady35(){
 const {list}=update14(),chunks=[...new Set(list.map(r=>chunkById35.get(r[0])).filter(Boolean))].filter(k=>!readyChunks35.has(k));
 const fonts=!!active20()||$('headFont11').value!=='Inter'||$('font11').value!=='Inter';
 const headFiles=[];if(!active20()&&($('titles').checked||$('counts').checked)){headFiles.push('titles.json');if($('counts').checked){const counts=new Map();for(const f of list)counts.set(f[2],(counts.get(f[2])||0)+1);for(const n of new Set(counts.values()))if(n<=349)headFiles.push('counts-'+Math.floor(n/16)+'.json')}}
 const files=[...chunks.map(k=>'flags-'+k+'.json'),...headFiles.filter(k=>!readyChunks35.has(k)),...(fonts&&!Object.keys(atlas11).length?['fonts.json']:[])];
 if(!files.length)return true;
 const key=files.join('|');if(key===loadingKey35)return false;
 loadingKey35=key;$('paintStatus').textContent='Загрузка набора…';$('save').disabled=$('eps').disabled=true;
 loading35=Promise.all(files.map(name=>once35(name,async()=>{
  const value=await (await response35(name)).json();
  if(name==='fonts.json')Object.assign(atlas11,value);
  else if(!name.startsWith('flags-')){Object.assign(baseHeadings,value);readyChunks35.add(name);headerBanks11.clear()}
  else{for(const [id,art,label] of value){by14.get(id).splice(9,3,...art);baseLetters[id]=label}readyChunks35.add(name.slice(6,-5));labelBanks11.clear()}
 }))).then(()=>{if(key===loadingKey35){loadingKey35='';render()}}).catch(e=>{loadingKey35='';$('paintStatus').textContent='Ошибка загрузки · '+e.message;throw e});
 loading35.catch(()=>{});return false
}
async function chunk35(key){
 const name='flags-'+key+'.json';await once35(name,async()=>{
 const rows=await (await response35(name)).json();for(const [id,art,label] of rows){by14.get(id).splice(9,3,...art);baseLetters[id]=label}
 readyChunks35.add(key);labelBanks11.clear()
 })
}
