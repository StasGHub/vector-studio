from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
a=s.index(' function categoryName(input)');b=s.index(' const visible=',a)
s=s[:a]+Path('source.js').read_text()+s[b:]
a=s.index(' async function scan(signal){\n  const title=categoryName');b=s.index(' const escape=value',a);s=s[:a]+s[b:]
def rep(old,new):
 global s
 assert s.count(old)==1,old
 s=s.replace(old,new)
rep('Библиотека Wikimedia Commons','Библиотека Wikimedia')
a=s.index('<input id="wmCategory"');b=s.index('<button id="wmScan"',a)
s=s[:a]+'''<textarea id="wmCategory" rows="2" style="flex:1;min-width:220px" aria-label="Ссылки Wikimedia, по одной на строку">https://commons.wikimedia.org/wiki/Category:ISO_7010_safety_signs_(vector_drawings)</textarea>'''+s[b:]
rep('<p id="wmStatus"', '''<div class="bar"><label>Сортировка <select id="wmSort"><option value="name">По названию</option><option value="cards">Колода → масть → достоинство</option><option value="source">По источнику</option></select></label><select id="wmGroup" hidden aria-label="Группа"></select></div><p id="wmStatus"''')
rep('<div class="bar"><input id="wmFind"', '''<div class="bar"><span>Примеры</span> <button id="wmCardExample">Страница с картами</button> <button id="wmSearchExample">Поиск карт Commons</button></div><div class="bar"><input id="wmFind"''')
rep("el('wmOpen').onclick=", '''for(const [id,url] of [['wmCardExample','https://en.wikipedia.org/wiki/Template:Card'],['wmSearchExample','https://commons.wikimedia.org/w/index.php?search=All+Available+Cards&title=Special%3AMediaSearch&type=image&filemime=svg']])el(id).onclick=()=>{el('wmCategory').value=url;el('wmCategory').focus()};
 el('wmOpen').onclick=''')
rep('Вставь ссылку на категорию, чтобы увидеть доступные SVG.','Вставь страницы Wikipedia, категории или ссылки MediaSearch Commons. Можно несколько, по одной на строку.')
rep("rows.filter(r=>(r.name+' '+r.code+' '+r.license)","rows.filter(r=>(!el('wmGroup').value||group33(r)===el('wmGroup').value)&&(r.name+' '+r.code+' '+r.license+' '+(r.card?.kind||''))")
rep("caption.textContent=[r.code,r.license]","caption.textContent=[r.card?.deck,r.card?.kind,r.code,r.license]")
s=s.replace("'wmAll','wmNone','wmCols'","'wmAll','wmNone','wmCols','wmSort','wmGroup','wmCardExample','wmSearchExample'")
rep("const path='SVG/'+row.id+'-'+row.name.replace(/[^\\p{L}\\p{N} _-]/gu,'').slice(0,80)+'.svg';","""const safe=s=>s.replace(/[^\\p{L}\\p{N} _-]/gu,'').trim().slice(0,80)||'Collection';
   const path=['SVG',...folder33(row).map(safe),String(index).padStart(4,'0')+'-'+safe(row.name)+'.svg'].join('/');""")
rep("el('wmFind').oninput=grid;", "el('wmSort').onchange=()=>{sort33();filters33();grid()};el('wmGroup').onchange=grid;el('wmFind').oninput=grid;")
rep("license:obj.license||'',page:obj.page||''","license:obj.license||'',licenseUrl:obj.licenseUrl||'',page:obj.page||''")
rep('<small>32.0</small>','<small>33.0</small>')
p.write_text(s)
