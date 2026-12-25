change("const layers=[[radius+spread*2,.14],[radius+spread*1.15,.32],[radius+spread*.5,.62],[radius,1],[radius*.37,1]];", "const layers=Array.from({length:7},(_,i)=>[radius+spread*2*(1-i/6),.10+.90*(i/6)**1.45]).concat([[radius*.37,1]]);")
change("if(!halo&&i<3)continue;","if(!halo&&i<6)continue;")
change("target=i===4?core:tint;","target=i===7?core:tint;")
change("1-i*.18","1-i*.11")
change("id=[JSON.stringify(overrides35", "id=[JSON.stringify(effectOptions35(key)),JSON.stringify(overrides35")
change("if(drawing.power)ready=glassFlag(el,ready);","if(drawing.power)ready=glassFlag(el,ready);\n    const custom=effectOptions35(key);if(custom.wear||custom.medium||custom.bottom||Object.keys(custom.colorRules||{}).length)ready=await cutObject34({...el,ready},custom);")
change("new ResizeObserver(resize)",part('effects.js')+'\nnew ResizeObserver(resize)')
workerFile=a/'cut-worker.js'
t=workerFile.read_text().replace(" function flush(list,parent){"," const textures=new Map();\n function flush(list,parent){")
t=t.replace("const p=strokeCurves9(K,a.p,hold),n=make('path');","const styled=wearPath35(K,a,list,parent,el,hold,textures),p=strokeCurves9(K,styled,hold),n=make('path');")
workerFile.write_text(t+'\n'+part('wear-worker.js'))
# Store the actual SVG code on the picker, independent of its translated caption.
change("check.checked=picked.has(code);","check.dataset.object=code;check.checked=picked.has(code);")
change("const text=n.querySelector('span')?.textContent,f=rows.find(f=>text===f[1]||text?.startsWith(f[1]+' ·'));","const f=rows.find(f=>f[0]===n.querySelector('input').dataset.object);")
