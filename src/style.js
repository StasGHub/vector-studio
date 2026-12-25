function sheetDecor35(){
 const mode=$('header35')?.value||'off',bg=$('pattern35')?.value||'none';
 const fill=items[0]?.f[9]?.match(/fill=["'](#[0-9a-f]{6})["']/i)?.[1]||'#377c67',out=[];
 if(bg==='gradient'&&$('gradient35')?.checked)out.push('<defs><linearGradient id="sheetGradient"><stop stop-color="#ffffff"/><stop offset="1" stop-color="'+fill+'"/></linearGradient></defs><rect width="'+W+'" height="'+H+'" fill="url(#sheetGradient)"/>');
 if(['dots','stripes','grid'].includes(bg)){
 const step=Math.max(W,H)/42,t=step*.045;let d='';
 for(let x=0;x<W;x+=step){if(bg!=='dots')d+='M'+x+' 0h'+t+'v'+H+'h-'+t+'Z';else for(let y=0;y<H;y+=step)d+='M'+x+' '+y+'h'+(3*t)+'v'+(3*t)+'h-'+(3*t)+'Z'}
 if(bg==='grid')for(let y=0;y<H;y+=step)d+='M0 '+y+'h'+W+'v'+t+'H0Z';
 out.push('<path fill="#dde4e1" d="'+d+'"/>')
 }
 if(mode!=='off'&&Object.keys(atlas11).length){
 const maxH=canvas11.y*.78,left=W*.04,wide=W*.91;
 function line(text,bold,height,y){const name='Montserrat',safe=[...text].filter(c=>atlas11[name+(bold?'7':'4')][c]).join('');if(!safe)return '';
 const [width,d]=createText11(name,bold,safe,10),k=Math.min(height/950,wide/width),x=mode==='center'?(W-width*k)/2:mode==='right'?W-left-width*k:left;
 return '<path fill="'+(mode==='banner'?'#ffffff':fill)+'" transform="translate('+x+' '+y+') scale('+k+')" d="'+d+'"/>'}
 if(mode==='banner')out.push('<rect width="'+W+'" height="'+maxH+'" fill="#243c35"/>');
 if(mode==='rule'||mode==='double')out.push('<rect x="'+left+'" y="'+maxH+'" width="'+wide+'" height="'+(maxH*.025)+'" fill="'+fill+'"/>');
 if(mode==='double')out.push('<rect x="'+left+'" y="'+maxH*.91+'" width="'+wide+'" height="'+(maxH*.015)+'" fill="'+fill+'"/>');
 out.push(line($('title35').value,true,maxH*.55,maxH*.55),line($('subtitle35').value,false,maxH*.23,maxH*.84))
 }
 return out.join('')
}
function styleState35(){const result={};for(const n of [...inputs,...document.querySelectorAll('#design35 input,#design35 select')])if(n.id&&!['presets35','obj35'].includes(n.id)&&!n.closest('dialog:not(#design35)')&&n.type!=='file')result[n.id]=n.type==='checkbox'?n.checked:n.value;return result}
function applyStyle35(obj){if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error('Неверный стиль');for(const [id,v] of Object.entries(obj)){if(!Object.hasOwn(styleState35(),id))continue;const n=$(id);if(n.type==='checkbox')n.checked=v===true;else if(typeof v==='string'){const old=n.value;n.value=v;if(!n.checkValidity()||n.tagName==='SELECT'&&n.selectedIndex<0)n.value=old}}render()}
document.addEventListener('DOMContentLoaded',()=>{
 const dlg=document.createElement('dialog');dlg.id='design35';dlg.style.cssText='width:min(620px,93vw);max-height:85vh;overflow:auto';dlg.innerHTML='<h2>Оформление листа</h2><label>Шапка <select id="header35"></select></label><label>Заголовок <input id="title35" value="Collection"></label><label>Подзаголовок <input id="subtitle35" value=""></label><label>Фон <select id="pattern35"></select></label><fieldset><legend>Варианты сетки</legend><div id="layouts35"></div></fieldset><label>Стили <select id="presets35"></select></label><div><button id="saveStyle35">Сохранить стиль</button> <button id="delStyle35">Удалить</button> <button id="outStyle35">Скачать JSON</button> <button id="inStyle35">Открыть JSON</button></div><p><button data-close>Готово</button></p>';document.body.append(dlg);
 for(const n of dlg.querySelectorAll('label'))n.style.cssText='display:block;margin:8px 0';
 for(const [id,values] of [['header35',[['off','Выключена'],['left','Слева'],['center','По центру'],['right','Справа'],['rule','С линией'],['double','Две линии'],['banner','Плашка']]],['pattern35',[['none','Цвет листа'],['dots','Точки'],['grid','Сетка'],['stripes','Полосы'],['gradient','Градиент']]]])for(const [k,v] of values)$(id).add(new Option(v,k));
 const btn=document.createElement('button');btn.textContent='Оформление листа и стили…';$('theme11').after(btn);
 let styles;try{styles=JSON.parse(localStorage.getItem('styles35')||'{}')}catch{styles={}}
 const refresh=()=>{$('presets35').replaceChildren(new Option('Выбери стиль',''),...Object.keys(styles).map(k=>new Option(k,k)))};
 btn.onclick=()=>{refresh();const host=$('layouts35');host.replaceChildren();
 for(const ratio of [.6,.85,1.12,1.55,2.1]){const cols=Math.max(1,Math.min(50,Math.ceil(Math.sqrt(Math.max(1,items.length))*ratio))),rows=Math.ceil(Math.max(1,items.length)/cols),b=document.createElement('button');b.style.height='auto';b.title=cols+' колонок';let d='';for(let i=0;i<items.length;i++)d+='M'+(i%cols*4)+' '+(Math.floor(i/cols)*3)+'h3v2h-3Z';b.innerHTML='<svg width="64" height="40" viewBox="0 0 '+cols*4+' '+rows*3+'"><path fill="#357b64" d="'+d+'"/></svg><br>'+cols+' × '+rows;b.onclick=()=>{$('optimize11').checked=false;$('cols').value=cols;render()};host.append(b)}dlg.showModal()};
 dlg.querySelector('[data-close]').onclick=()=>dlg.close();dlg.onchange=e=>{if(e.target===$('presets35')){if(e.target.value)applyStyle35(styles[e.target.value])}else{if($('pattern35').value==='gradient')$('gradient35').checked=true;render()}};
 $('saveStyle35').onclick=()=>{const k=prompt('Название стиля')?.trim();if(!k||['__proto__','constructor','prototype'].includes(k))return;styles[k]=styleState35();localStorage.setItem('styles35',JSON.stringify(styles));refresh();$('presets35').value=k};
 $('delStyle35').onclick=()=>{delete styles[$('presets35').value];localStorage.setItem('styles35',JSON.stringify(styles));refresh()};
 $('outStyle35').onclick=()=>download26('Style.json',new Blob([JSON.stringify(styleState35(),null,2)]));
 $('inStyle35').onclick=()=>{const f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=async()=>{try{applyStyle35(JSON.parse(await f.files[0].text()))}catch(e){alert(e.message)}};f.click()}
});
