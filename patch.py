from pathlib import Path
s=Path('index.html').read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
def slider(id,label,value,high=100):
 return f'<label>{label} <output>{value}</output><input id="draw{id}" aria-label="{label}" type="range" min="0" max="{high}" value="{value}" oninput="this.previousElementSibling.value=this.value"></label>'
ui='<section id="drawPanel"><h2>Карандаш и неон</h2><label>Эффект <select id="drawMode"><option value="off">Выключен</option><option value="pencil">Карандаш</option><option value="neon">Неон</option></select></label><div id="drawSettings">'+slider('Power','Интенсивность эффекта',85)+'<div id="drawPencil">'+slider('Density','Плотность штрихов',55)+slider('Angle','Наклон штрихов, °',145,180)+slider('Colour','Сохранение цвета',22)+'</div><div id="drawNeon"><label>Цвет свечения <input type="color" id="drawTint" value="#24dfff"></label>'+slider('Width','Толщина контура',45)+slider('Halo','Радиус свечения',50)+'</div></div></section>'
replace('<section id="glassPanel">',ui+'<section id="glassPanel">')
replace('...glassInputs);const defaults','...glassInputs);const drawInputs=inputs.filter(n=>n.closest("#drawPanel"));inputs.splice(0,inputs.length,...inputs.filter(n=>!drawInputs.includes(n)),...drawInputs);const defaults')
replace('let glass;',Path('effects.js').read_text()+'\nlet glass,drawing;')
replace('glass=glassSettings();for(const n of glassInputs)',"""drawing=readDrawing();$('drawSettings').hidden=drawing.mode==='off';$('drawPencil').hidden=drawing.mode!=='pencil';$('drawNeon').hidden=drawing.mode!=='neon';
 glass=glassSettings();for(const n of [...glassInputs,...drawInputs])""")
replace('JSON.stringify([glass,geometry','JSON.stringify([drawing,glass,geometry')
replace('(active||glass.power)','(active||glass.power||drawing.power)')
replace('s.flags.map(el=>glass.power?', 's.flags.map(el=>(glass.power||drawing.power)?')
replace('if(!glass.power)return source;', 'if(!glass.power&&!drawing.power)return source;')
replace("const art=glass.icon?", "const art=glass.power&&glass.icon?")
replace("return '<g id=\"flag_'+el.f[0]+'\">'+glassLayer(art,", "return '<g id=\"flag_'+el.f[0]+'\">'+drawingLayer(glassLayer(art,")
replace("el.mode==='smart'),el.f[8])+(label?", "el.mode==='smart'),el.f[8]),el.f[0],el.w,el.h,drawing)+(label?")
replace(' if(glass.power)filename',' if(drawing.power)filename=filename.slice(0,-4)+"-"+drawing.mode+".svg";\n if(glass.power)filename')
replace('const settings=glassSettings();let styled=file;','const settings=glassSettings(),drawing=readDrawing(),icon=settings.power&&settings.icon;let styled=file;')
replace('if(settings.power){','if(settings.power||drawing.power){')
replace('w=settings.icon?128:128*ratio,h=128,scale=settings.icon?', 'w=icon?128:128*ratio,h=128,scale=icon?')
replace('svg(w,h,glassLayer(image,','svg(w,h,drawingLayer(glassLayer(image,')
replace('settings,true,ratio))]',"settings,true,ratio),'wm'+row.id,w,h,drawing))]")
replace('<small>16.0','<small>17.0')
Path('index.html').write_text(s)
