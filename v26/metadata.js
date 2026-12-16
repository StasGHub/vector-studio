const categories26=['Animals','Buildings and Architecture','Business','Drinks','The Environment','States of Mind','Food','Graphic Resources','Hobbies and Leisure','Industry','Landscapes','Lifestyle','People','Plants and Flowers','Culture and Religion','Science','Social Issues','Sports','Technology','Transport','Travel'];
const groups26={W:'warning',P:'prohibition',M:'mandatory action',F:'fire equipment',E:'emergency'};
const known26={W001:'General warning',P002:'No smoking',M004:'Wear eye protection',M005:'Connect an earth terminal to the ground',E003:'First aid',F001:'Fire extinguisher'};
function metadata26(){
 const rows=items.map(e=>e.f),n=rows.length,set=active20(),single=n===1,first=rows[0];
 if(!n)throw Error('На листе нет объектов');
 let title,words=[],review=false;
 if(set){
  const codes=rows.map(f=>{
   const code=(f[13]+' '+f[1]).toUpperCase().match(/\b[EFMPW]\d{3}\b/)?.[0];
   return /ISO[\s_-]*7010/i.test(set.name+' '+f[1])?code:null
  });
  if(codes.every(Boolean)){
   const kinds=[...new Set(codes.map(c=>groups26[c[0]]))],type=kinds.length===1?kinds[0]+' ':'';
   title=single?(known26[codes[0]]||type.trim()||'Safety')+' sign '+codes[0]:'Set of '+n+' '+type+'safety signs';
   words=[...(single?[known26[codes[0]],codes[0]]:[]),'safety signs',...kinds.map(k=>k+' sign'),'safety symbols','pictogram','workplace safety']
  }else{title=single?'Vector illustration':'Collection of '+n+' vector illustrations';words=['vector illustration',single?'graphic':'collection'];review=true}
 }else{
  const all=p=>rows.every(p),us=all(f=>meta14[f[0]]?.parent==='US'),world=all(f=>meta14[f[0]]?.kind==='world'&&!f[3]),region=all(f=>f[2]===first[2])&&first[2]<7?en[first[2]].replaceAll('-',' '):'';
  const parent=meta14[first[0]]?.parent,regional=parent&&all(f=>meta14[f[0]]?.parent===parent&&meta14[f[0]]?.kind==='region'),country=regional&&by14.get(parent)?.[1];
  const subject=us?'US state flags':world?'national flags':country?'regional flags':'flags';
  title=single?(us?first[1]+' state flag':'Flag of '+first[1]):us?'Set of '+n+' US state flags':country?'Set of '+n+' regional flags of '+country:(region?'Flags of '+region:'Flag collection')+' with '+n+' '+(world?'national flags':'flags');
  words=[single?first[1]:subject,us?'United States':country||region,us?'state flags':world?'national flag':'flag',n===50&&us?'50 states':'',single?'flag':'flag collection',single?'symbol':'flag set',us||world?'geography':'symbols',...(!single&&n<=6?rows.map(f=>f[1]):[])]
 }
 const looks={sticker:'sticker',glossy:'glossy',shadow:'shadow',badge:'badge',folded:'folded',vintage:'vintage',mono:'monochrome',pastel:'pastel',outline:'outline'};
 const styles=[looks[look.finish],looks[look.tone],brushActive()&&/brush|grunge|worn|distress|пот[её]рт/i.test(get135($('mask135').value)?.name||'')?'textured':'',drawing.power&&drawing.mode==='neon'?'neon':''].filter(Boolean);
 if(styles.length&&title.length+styles[0].length+10<=70)title+=' in '+styles[0]+' style';
 if($('labels').checked&&title.length+12<=70)title+=' with labels';
 const shapeNames={circle:'circular',triangle:'triangular',square:'square',round:'rounded',soft:'rounded square',shield:'shield shape',hex:'hexagonal',star:'star shape'};
 const shapeIds=[...new Set(rows.map(f=>shape23(f[0])))];
 const uniform=shapeIds.length===1&&(!set||rows.every(f=>assigned23(f[0]))||shapeIds[0]!=='rect')?shapeNames[shapeIds[0]]:'';
 words.push(...styles,uniform,$('labels').checked?'labeled':'',single?'':'collection','vector');
 title=title.replace(/[,;\r\n]+/g,' ').replace(/\s+/g,' ').trim();
 if(title.length>70)title=title.slice(0,71).replace(/\s+\S*$/,'').slice(0,70);
 title=title[0].toUpperCase()+title.slice(1);
 const key=JSON.stringify([set14.value,rows.map(f=>f[0]),title,words,$('shape').value]);
 const base={title,category:8,words:unique26(words),review};
 let saved;try{saved=JSON.parse(localStorage.getItem('metadata26:'+hash26(key)));if(saved?.key!==key)saved=null}catch{}
 return {...base,...saved?.data,key}
}
function unique26(list){const seen=new Set();return list.filter(Boolean).map(s=>s.trim()).filter(s=>{const k=s.toLowerCase();if(!k||seen.has(k))return false;seen.add(k);return true})}
function hash26(text){let h=2166136261;for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);return (h>>>0).toString(36)}
function stem26(raw){return /^[A-Za-z0-9][A-Za-z0-9_-]{0,25}$/.test(raw)?raw:(raw.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,18)||'vector')+'-'+hash26(raw)}
function record26(file,m){return [file,m.title,m.words.join(', '),m.category,'']}
function csv26(rows){return '\uFEFFFilename,Title,Keywords,Category,Releases\r\n'+rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n'}
function packRows26(pack,o,m){
 const names=pack.files.map(([name])=>name.split('/').pop()).filter(n=>!n.endsWith('.svg')||o.svg);
 if(pack.jsx)names.push(pack.job[0].split('/').pop().replace(/\.svg$/,'.eps'));
 return names.map(n=>record26(n,m))
}
async function writeCsv26(write,rows){
 let block=[],bytes=100,part=1;
 const flush=async()=>{await write(part===1?'AdobeStock.csv':'AdobeStock_'+part+'.csv',csv26(block));part++;bytes=100;block=[]};
 for(const row of rows){const size=new Blob([csv26([row])]).size;if(block.length&&(bytes+size>999000||block.length>=4999))await flush();block.push(row);bytes+=size}
 if(block.length)await flush()
}
function download26(name,body){const a=document.createElement('a'),url=URL.createObjectURL(body);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),60000)}
;(()=>{
 const dlg=document.createElement('dialog');dlg.id='metaDialog26';dlg.style.cssText='width:min(520px,94vw);max-width:94vw;max-height:90dvh;overflow:auto';
 dlg.innerHTML='<h2>Атрибуция Adobe Stock</h2><p role="status"></p><label>Название на английском<input id="mt26" maxlength="70"></label><label>Категория<select id="mc26"></select></label><label>Ключевые слова по важности<textarea id="mk26" rows="4"></textarea></label><label>Файл для загрузки<select id="mf26"><option value="eps">EPS 10</option><option value="svg">SVG</option></select></label><label>Имя без расширения<input id="mn26" maxlength="26"></label><p>Слова разделяются запятыми. В комплект EPS входит сценарий Illustrator.</p><button id="csv26">Скачать CSV</button> <button id="zip26">Комплект + CSV</button> <button id="done26">Готово</button>';
 document.body.append(dlg);for(const el of dlg.querySelectorAll('label'))el.style.cssText='display:grid;gap:3px;margin:10px 0';for(const el of dlg.querySelectorAll('input,textarea,select'))el.style.cssText='width:100%;padding:7px;margin:0;font:inherit';
 categories26.forEach((v,i)=>$('mc26').add(new Option((i+1)+' · '+v,i+1)));
 const btn=document.createElement('button');btn.textContent='Атрибуция Adobe Stock';btn.id='meta26';$('exportList').append(btn);
 let meta;
 btn.onclick=()=>{if(!items.length||cleaning||batch12.running)return;$('exportMenu').open=false;meta=metadata26();$('mt26').value=meta.title;$('mc26').value=meta.category;$('mk26').value=meta.words.join(', ');$('mn26').value=meta.stem||stem26(meta.title);dlg.querySelector('p').textContent=meta.review?'Проверь тему импортированного SVG и уточни описание.':'';dlg.showModal()};
 async function finish(action){
  const title=$('mt26').value.trim(),words=unique26($('mk26').value.split(',')),category=+$('mc26').value,stem=$('mn26').value.trim(),ext=$('mf26').value,status=dlg.querySelector('p');
  if(!title||title.length>70||/[,\r\n]/.test(title)||!/[a-z]/i.test(title)||/\p{Script=Cyrillic}/u.test(title+' '+words.join(' '))){status.textContent='Введи английское название до 70 символов без запятых и английские ключевые слова.';return}
  if(!words.length||words.length>50){status.textContent='Нужно от 1 до 50 разных ключевых слов.';return}
  if(!/^[A-Za-z0-9][A-Za-z0-9_-]{0,25}$/.test(stem)||fileStem13(stem)!==stem){status.textContent='Имя: до 26 латинских букв, цифр, дефисов или подчёркиваний.';return}
  const data={title,words,category,stem},name=stem+'.'+ext,csv=csv26([record26(name,data)]);
  try{localStorage.setItem('metadata26:'+hash26(meta.key),JSON.stringify({key:meta.key,data}))}catch{}
  if(action==='done'){dlg.close();return}
  if(action==='csv'){download26('AdobeStock.csv',new Blob([csv],{type:'text/csv;charset=utf-8'}));status.textContent='CSV для '+name;return}
  dlg.inert=true;status.textContent='Готовлю комплект…';
  try{const v=await exportSheet();if(!v)throw Error('Проверь отчёт об экспорте');
   if(ext==='eps'&&Math.max(W,H)>16300)throw Error('Сторона артборда превышает предел EPS 10');
   const zip=new Zip12();await zip.add(stem+'.svg',v);await zip.add('AdobeStock.csv',csv);
   if(ext==='eps')await zip.add('Convert-EPS10.jsx',script12([[stem+'.svg',W,H,true]]));
   download26(stem+'.zip',zip.blob());status.textContent='Готово · '+name
  }catch(e){status.textContent=e.message}finally{dlg.inert=false}
 }
 $('done26').onclick=()=>finish('done');$('csv26').onclick=()=>finish('csv');$('zip26').onclick=()=>finish('zip');
})();
