const perEffect35=new Map();
function effectOptions35(code){
 return perEffect35.get(code)||{wear:$('wear35')?.value||'',medium:$('medium35')?.value||'',strength:Number($('strength35')?.value||2),layers:$('layers35')?.value||'all',bottom:$('bottom35')?.value||''}
}
document.addEventListener('DOMContentLoaded',()=>{
 const group=document.createElement('fieldset');group.innerHTML='<legend>Векторные потёртости и штрих</legend>';
 $('drawPanel').append(group);
 function select(id,label,opts){const l=document.createElement('label'),s=document.createElement('select');s.id=id;l.append(label,' ',s);group.append(l);for(const [k,t] of opts)s.add(new Option(t,k));return s}
 const media=[['','Без штриха'],['pencil','Карандаш'],['chalk','Мелок'],['paint','Краска']];
 select('wear35','Текстура',[['','Без потёртости'],['cracks','Трещины'],['scratches','Царапины'],['edges','Стёртые края'],['dust','Пыль'],['chips','Сколы'],['peeling','Облупившаяся краска'],['worn','Общий износ']]);
 select('strength35','Сила',[[1,'Лёгкая'],[2,'Средняя'],[3,'Сильная']]).value='2';
 select('medium35','Штрих',media);select('bottom35','Нижний цвет',media);
 select('layers35','Слои',[['all','По всей работе'],['top','Только верхний цвет'],['each','Отдельно по цветам']]);
 const pick=select('effectItem35','Объект',[['','Выбери объект']]);
 pick.onfocus=()=>{const value=pick.value;pick.replaceChildren(new Option('Выбери объект',''),...items.map(e=>new Option(e.f[1],e.f[0])));pick.value=value};
 for(const [title,clear] of [['Запомнить для объекта',false],['Вернуть общие настройки',true]]){const b=document.createElement('button');b.textContent=title;b.onclick=()=>{if(!pick.value)return;clear?perEffect35.delete(pick.value):perEffect35.set(pick.value,{...effectOptions35('')});render()};group.append(b)}
});
document.addEventListener('DOMContentLoaded',()=>{
 const host=$('layers35').closest('fieldset'),label=document.createElement('label'),palette=document.createElement('select'),btn=document.createElement('button'),remove=document.createElement('button');
 palette.id='layerColor35';label.append('Цвет слоя ',palette);btn.textContent='Применить к цвету';remove.textContent='Сбросить цвет';host.append(label,btn,remove);
 const colors=new Map();function refresh(){
 const el=items.find(e=>e.f[0]===$('effectItem35').value);if(!el)return;
 const source=el.f[9];let list=colors.get(source);if(!list){
 const doc=new DOMParser().parseFromString(svg(el.w,el.h,source),'image/svg+xml'),set=new Set(['#000000']);
 for(const n of doc.querySelectorAll('[fill],[stroke],[style]'))for(const k of ['fill','stroke']){const c=n.style?.getPropertyValue(k)||n.getAttribute(k);if(c&&CSS.supports('color',c)){pigment.fillStyle=c;if(/^#[a-f0-9]{6}$/i.test(pigment.fillStyle))set.add(pigment.fillStyle)}}
 list=[...set];if(colors.size>12)colors.clear();colors.set(source,list)}
 palette.replaceChildren(...list.map(c=>new Option(c,c)));palette.style.borderColor=palette.value
 }
 palette.onfocus=refresh;palette.onchange=()=>palette.style.borderColor=palette.value;$('effectItem35').addEventListener('change',refresh);
 btn.onclick=()=>{const code=$('effectItem35').value;if(!code||!palette.value)return;const saved=effectOptions35(code),colorRules={...saved.colorRules,[palette.value]:{medium:$('medium35').value,wear:$('wear35').value,strength:+$('strength35').value}};perEffect35.set(code,{...saved,layers:'each',colorRules});render()};
 remove.onclick=()=>{const code=$('effectItem35').value,saved=perEffect35.get(code);if(saved?.colorRules)delete saved.colorRules[palette.value];render()}
});
