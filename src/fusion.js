const modes35=[['vertical','Вертикаль'],['horizontal','Горизонталь'],['diagonal','Диагональ'],['sectors','Сектора'],['quarters','Четверти'],['heart','Сердце'],['badge','Значок'],['puzzle','Пазл'],['bands','Полосы'],['checks','Шашка'],['mosaic','Мозаика'],['flying','На ветру'],['poles','На древках'],['steps','Ступени'],['chevron','Шеврон']];
function fusion35(rows,mode){
 const n=rows.length,W=360,H=240,defs=[],art=[],parents=rows.map(f=>({...source35(f),name:f[1]}));
 const poly=ps=>'M'+ps.map(([x,y])=>[x*W,y*H].join(' ')).join('L')+'Z',rect=(x,y,w,h)=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
 function mask(i){
 const a=i/n,b=(i+1)/n;
 if(mode==='vertical')return rect(a,0,1/n,1);
 if(mode==='horizontal')return rect(0,a,1,1/n);
 if(mode==='diagonal')return poly([[a*1.7-.7,0],[b*1.7-.7,0],[b*1.7,1],[a*1.7,1]]);
 if(mode==='chevron')return poly([[a*1.3-.3,0],[b*1.3-.3,0],[b*1.3,.5],[b*1.3-.3,1],[a*1.3-.3,1],[a*1.3,.5]]);
 if(mode==='sectors'){const start=-Math.PI/2+a*Math.PI*2,end=-Math.PI/2+b*Math.PI*2;return poly([[.5,.5],...Array.from({length:9},(_,j)=>[.5+2*Math.cos(start+(end-start)*j/8),.5+2*Math.sin(start+(end-start)*j/8)])])}
 if(mode==='puzzle'){const edge=k=>k===0||k===n?'L'+(k*W/n)+' '+H:'L'+(k*W/n)+' 95C'+(k*W/n+42)+' 66 '+(k*W/n+42)+' 176 '+(k*W/n)+' 145V240';const x=a*W;return 'M'+x+' 0H'+b*W+edge(i+1)+'H'+x+(i?'V145C'+(x+42)+' 176 '+(x+42)+' 66 '+x+' 95':'')+'Z'}
 const cols=mode==='quarters'?2:mode==='bands'?n*4:mode==='steps'?24:8,r=mode==='quarters'?2:mode==='bands'?1:mode==='steps'?12:6,out=[];
 for(let y=0;y<r;y++)for(let x=0;x<cols;x++){
 if(mode==='mosaic'){if((x+y)%n===i)out.push(poly([[x/cols,y/r],[(x+1)/cols,y/r],[x/cols,(y+1)/r]]));if((x+y+1)%n===i)out.push(poly([[(x+1)/cols,y/r],[(x+1)/cols,(y+1)/r],[x/cols,(y+1)/r]]));continue}
 const pick=mode==='steps'?Math.min(n-1,Math.max(0,Math.floor(n*(x/cols+.22*y/r-.10)))):mode==='quarters'?(y*2+x)%n:(x+y)%n;
 if(pick===i)out.push(rect(x/cols,y/r,1/cols,1/r))
 }return out.join('')
 }
 const floating=['flying','poles'].includes(mode);
 for(const [i,f] of rows.entries()){
 const [,,,,x,y,w,h]=f,c='cut'+i;let d=['heart','badge'].includes(mode)?rect(i/n,0,1/n,1):floating?rect(0,0,1,1):mask(i);
 defs.push('<clipPath id="'+c+'"><path d="'+d+'"/></clipPath>');
 let content=f[9],tx=0,ty=0;
 if(f[10]&&Array.isArray(f[10])&&['vertical','heart','badge','puzzle'].includes(mode))content=transformSymbols(f[10],x,y,w,h,W,H,[Math.min(.75,1.25/n),(i+.5)/n-.5,0]);
 if(floating){tx=12+i*165/Math.max(1,n-1);ty=30+Math.abs(i-(n-1)/2)*14}
 const transform=floating?'translate('+tx+' '+ty+') rotate('+((i-(n-1)/2)*16)+' 0 120) scale(.45 .54)':'';
 art.push('<g transform="'+transform+'">'+(mode==='poles'?'<path fill="#544b42" d="M-5 0H0V344H-5Z"/>':'')+'<g clip-path="url(#'+c+')"><g transform="scale('+W/w+' '+H/h+') translate('+(-x)+' '+(-y)+')">'+content+'</g></g></g>')
 }
 let body=art.join('');if(['heart','badge'].includes(mode)){defs.push('<clipPath id="emblem"><path d="'+outline(mode==='heart'?'heart':'shield',W,H)+'"/></clipPath>');body='<g clip-path="url(#emblem)">'+body+'</g>'}
 const license=parents.map(s=>s.license||'Unknown').join(' + ');
 return {name:parents.map(p=>p.name).join(' and ')+' friendship '+mode,license,author:parents.map(p=>p.author).filter(Boolean).join(', '),page:parents.map(p=>p.page).filter(Boolean).join(' '),parents,read:async()=>svg(W,H,'<defs>'+defs.join('')+'</defs>'+body)}
}
document.addEventListener('DOMContentLoaded',()=>{
 const button=document.createElement('button');button.textContent='Объединить 2–4 работы…';$('openImport').after(button);
 const dlg=document.createElement('dialog');dlg.style.cssText='width:min(480px,92vw)';dlg.innerHTML='<h2>Дружба</h2><select multiple size="8" style="width:100%" aria-label="Работы"></select><p><select aria-label="Способ"></select></p><button data-one>Создать</button> <button data-all>Все способы</button> <button data-close>Закрыть</button><p role="status"></p>';document.body.append(dlg);
 const [pick,mode]=dlg.querySelectorAll('select');for(const [v,t] of modes35)mode.add(new Option(t,v));
 let rows=[];button.onclick=async()=>{if(!await finishPreview())return;rows=items.map(e=>e.f);pick.replaceChildren(...rows.map((r,i)=>new Option(r[1],i)));dlg.showModal()};dlg.querySelector('[data-close]').onclick=()=>dlg.close();
 async function build(all){const selected=Array.from(pick.selectedOptions,o=>rows[+o.value]),status=dlg.querySelector('p[role]');if(selected.length<2||selected.length>4){status.textContent='Выбери от двух до четырёх работ.';return}
 dlg.inert=true;try{const entries=(all?modes35.map(m=>m[0]):[mode.value]).map(m=>fusion35(selected,m));await activate20('Friendship · '+selected.map(f=>f[1]).join(' and '),entries);dlg.close()}catch(e){status.textContent=e.message}finally{dlg.inert=false}}
 dlg.querySelector('[data-one]').onclick=()=>build(false);dlg.querySelector('[data-all]').onclick=()=>build(true)
});
