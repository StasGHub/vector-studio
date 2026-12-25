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
