const assignments23=new Map();
try{
 const stored=JSON.parse(localStorage.getItem('objectShapes23')||'[]');
 for(const [set,rows] of stored)assignments23.set(set,new Map(rows.filter(([,v])=>shapes.some(s=>s[0]===v))))
}catch{}
function assigned23(code){return assignments23.get(set14.value)?.get(code)}
function shape23(code){return assigned23(code)||geometry.id}
const fixed23=new Map(shapes.map(([id,,fixed])=>[id,fixed]));
function ratio23(f,ratio){
 const id=assigned23(f[0]);
 return id?(id==='triangle'&&active20()?f[8]:fixed23.get(id)||f[8]):ratio||f[8]
}
;(()=>{
 const button=document.createElement('button');button.type='button';button.textContent='Форма отдельных объектов…';button.id='objectShapes23';
 $('shapeName').after(button);
 const dlg=document.createElement('dialog');dlg.id='shapes23';
 dlg.innerHTML='<h2>Форма отдельных объектов</h2><label>Найти объект<input type="search" placeholder="Название или код"></label><div class="bar"><button data-all>Выбрать найденные</button><button data-none>Снять выбор</button></div><div class="grid"></div><div class="bar"><label>Форма<select></select></label><button data-apply>Применить</button><button data-close>Готово</button></div><div role="status"></div>';
 document.body.append(dlg);
 const q=s=>dlg.querySelector(s),search=q('input'),grid=q('.grid'),choice=q('select'),picked=new Set(),images=new Map();
 choice.add(new Option('Общая форма',''));for(const [id,title] of shapes)choice.add(new Option(title,id));
 let rows=[],visible=[];
 function status(s=''){q('[role=status]').textContent=s||'Выбрано: '+picked.size;q('[data-apply]').disabled=!picked.size}
 function show(){
  const filter=search.value.toLocaleLowerCase().trim(),frag=document.createDocumentFragment();
  visible=rows.filter(f=>[f[1],f[13]||f[0]].join(' ').toLocaleLowerCase().includes(filter));
  for(const f of visible){
   const [code,name,,,x,y,w,h,,art]=f,label=document.createElement('label'),check=document.createElement('input'),im=new Image(),caption=document.createElement('span'),shape=document.createElement('small');
   check.type='checkbox';check.checked=picked.has(code);check.onchange=()=>{if(check.checked)picked.add(code);else picked.delete(code);status()};
   if(!images.has(code))images.set(code,URL.createObjectURL(blob('<svg xmlns="'+svgNS+'" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="'+[x,y,w,h].join(' ')+'">'+art+'</svg>')));
   im.loading='lazy';im.src=images.get(code);im.alt='';caption.textContent=name;shape.textContent=shapes.find(s=>s[0]===assigned23(code))?.[1]||'Общая форма';
   caption.append(shape);label.append(check,im,caption);frag.append(label)
  }
  grid.replaceChildren(frag);status()
 }
 button.onclick=()=>{rows=items.map(e=>e.f);picked.clear();search.value='';choice.value='';dlg.showModal();show()};
 dlg.onclose=()=>{grid.replaceChildren();for(const url of images.values())URL.revokeObjectURL(url);images.clear();rows=[];visible=[]};
 q('[data-close]').onclick=()=>dlg.close();search.oninput=show;
 q('[data-all]').onclick=()=>{visible.forEach(f=>picked.add(f[0]));show()};q('[data-none]').onclick=()=>{picked.clear();show()};
 q('[data-apply]').onclick=()=>{
  const set=set14.value,changes=assignments23.get(set)||new Map(),count=picked.size;
  for(const code of picked){if(choice.value)changes.set(code,choice.value);else changes.delete(code)}
  if(changes.size)assignments23.set(set,changes);else assignments23.delete(set);
  let warning='';try{localStorage.setItem('objectShapes23',JSON.stringify([...assignments23].map(([k,v])=>[k,[...v]])))}catch{warning=' · До закрытия страницы'}
  picked.clear();show();render();status('Применено к объектам: '+count+warning)
 }
})();
