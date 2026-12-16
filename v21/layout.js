;(()=>{
 const by=id=>document.getElementById(id), sidebar=by('controls');
 const sections=new Map([...sidebar.querySelectorAll(':scope > section')].map(s=>[s.querySelector('h2').textContent.trim(),s]));
 const groups=[
  ['Объекты',[['Коллекция','Коллекция'],['Континенты','Континенты']]],
  ['Макет',[['Сетка','Сетка и интервалы'],['Артборд','Артборд и фон'],['Группировка по континентам','Заголовки групп'],['Подписи','Подписи']]],
  ['Оформление',[['Форма флага','Форма объекта'],['Пропорции флагов','Пропорции'],['Стилизация','Стилизация'],['Карандаш и неон','Неон'],['Деформация','Деформация'],['Мои маски','Мои маски']]]
 ];
 const nav=document.createElement('div');nav.className='studioTabs';nav.setAttribute('role','tablist');nav.setAttribute('aria-label','Настройки редактора');sidebar.prepend(nav);
 const tabs=[],panels=[];
 function select(i,focus=false){
  tabs.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;panels[j].hidden=i!==j});
  sidebar.scrollTop=0;if(focus)tabs[i].focus()
 }
 function fold(section,title,open){
  const h=section.querySelector('h2');h.remove();
  const details=document.createElement('details'),summary=document.createElement('summary');
  details.className='studioFold';details.open=open;summary.textContent=title;
  const body=document.createElement('div');body.className='studioBody';
  body.append(...section.childNodes);details.append(summary,body);section.append(details)
 }
 groups.forEach(([title,list],i)=>{
  const tab=document.createElement('button'),panel=document.createElement('div');
  tab.type='button';tab.textContent=title;tab.id='studioTab'+i;panel.id='studioPanel'+i;
  tab.setAttribute('role','tab');tab.setAttribute('aria-controls',panel.id);
  panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);
  tab.onclick=()=>select(i);tab.onkeydown=e=>{
   const j={ArrowLeft:(i+groups.length-1)%groups.length,ArrowRight:(i+1)%groups.length,Home:0,End:groups.length-1}[e.key];
   if(j!==undefined){e.preventDefault();select(j,true)}
  };
  tabs.push(tab);panels.push(panel);nav.append(tab);sidebar.append(panel);
  list.forEach(([key,name],j)=>{const section=sections.get(key);panel.append(section);fold(section,name,j===0)})
 });
 const source=by('openImport');
 source.after(by('wmOpen'));by('wmOpen').textContent='Из Wikimedia';by('wmOpen').className='main14';
 const menu=by('exportMenu'),box=by('exportList');
 for(const [id,title] of [['save','Сохранить SVG'],['compactEPS','Компактный EPS 10'],['eps','EPS 10'],['open13','Экспорт для стоков'],['open12','Пакетная генерация']]){
  const b=by(id);b.textContent=title;b.classList.remove('primary');box.append(b);
  b.addEventListener('click',()=>{menu.open=false})
 }
 const qa=sections.get('Проверка и очистка вектора');
 panels[1].append(qa);fold(qa,'Проверка и очистка вектора',false);
 const reset=by('reset');panels[1].append(reset);reset.textContent='Сбросить настройки';
 document.addEventListener('pointerdown',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
 select(0)
})();
