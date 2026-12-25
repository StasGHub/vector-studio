function rights35(source){
 const l=(source?.license||'').toLowerCase(),url=source?.licenseUrl||'';
 if(/\b(nc|nd)\b|noncommercial|non.commercial|no.deriv|all rights reserved|fair use|editorial only/.test(l+' '+url))return {level:'red',label:'🔴 Исключён'};
 if(/\bcc0\b|public domain|общественное достояние/.test(l))return {level:'green',label:'🟢 CC0 / public domain'};
 return {level:'yellow',label:'🟡 Проверить права'}
}
function notice35(name){return (/iso[\s_-]*7010/i.test(name)?'ISO 7010 · ранее был отказ Zoonar. ':'')+'Для похожих вариантов проверь различия перед отправкой.'}
function preflight35(source,icon=false){
 const doc=new DOMParser().parseFromString(source,'image/svg+xml'),root=doc.documentElement,issues=[];
 const box=(root.getAttribute('viewBox')||'').trim().split(/[ ,]+/).map(Number);
 const mp=box[2]*box[3]/1e6;
 if(box.length!==4||box[0]!==0||box[1]!==0||!Number.isFinite(mp)||mp<=0||!icon&&(mp<15||mp>65))issues.push('Артборд 0,0 · 15–65 Мп');
 if(root.querySelector('parsererror,image,feImage,text,foreignObject,filter,mask,clipPath'))issues.push('Остались маски, растр, текст или фильтры');
 if(root.querySelector('[stroke]:not([stroke="none"])'))issues.push('Остались обводки');
 if(root.querySelector('linearGradient,radialGradient')&&!document.getElementById('gradient35')?.checked)issues.push('Для градиента включи «Непрозрачные градиенты»');
 for(const n of root.querySelectorAll('[opacity],[fill-opacity],[stop-opacity],stop[style]')){
  if(['opacity','fill-opacity','stop-opacity'].some(k=>Number(n.style?.getPropertyValue(k)||n.getAttribute(k)||1)!==1)){issues.push('Осталась прозрачность');break}
 }
 for(const n of root.querySelectorAll('metadata,desc'))n.remove();
 for(const n of [...root.querySelectorAll('g,defs')].reverse())if(!n.children.length)n.remove();
 for(const n of root.querySelectorAll('path')){
  const cmds=svgpath(n.getAttribute('d')||'').abs().segments;
  let open=false,needs=false;
  for(const [op] of cmds){if(op==='M'&&open)needs=true;open=op!=='Z'}
  if(needs||open){const out=[];let active=false;for(const c of cmds){if(c[0]==='M'&&active)out.push(['Z']);out.push(c);active=c[0]!=='Z'}if(active)out.push(['Z']);n.setAttribute('d',out.map(c=>c[0]+c.slice(1).join(' ')).join(''))}
 }
 const xml=new XMLSerializer().serializeToString(root),size=new Blob([xml]).size;
 if(size>=45000000)issues.push('Файл '+(size/1e6).toFixed(2)+' МБ · предел 45 МБ');
 if(issues.length)throw Error(issues.join(' · '));return xml
}
