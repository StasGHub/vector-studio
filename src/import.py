change('function select14(s,area=null,filters=true){',part('rights.js')+'\nfunction select14(s,area=null,filters=true){')
change('imported20.get(s).rows.filter(f=>!area||area.includes(f[2]))',"imported20.get(s).rows.filter((f,i)=>rights35(imported20.get(s).sources[i]).level!=='red'&&(!area||area.includes(f[2])))")
change("r.code,r.license].filter(Boolean)","r.code,rights35(r).label,r.license].filter(Boolean)")
change("status('Источников: '+sources.length+' · уникальных SVG: '+rows.length)","status('Источников: '+sources.length+' · уникальных SVG: '+rows.length+' · '+notice35(category))")
change("const file=new Blob([await response.arrayBuffer()]", "const file=new Blob([await response.arrayBuffer()]")
change("const content=svg(W,H,assembled(map)),audit=", "const content=preflight35(svg(W,H,assembled(map))),audit=")
change("text:'Маски вырезаны · объектов: '+items.length","text:'Вектор проверен · '+(new Blob([content]).size/1e6).toFixed(2)+' МБ · объектов: '+items.length")
change("const xml=organizeLayers30(place(art),[el]).replace(/<\\/svg>$/,()=>metadata+'</svg>');","const xml=preflight35(organizeLayers30(place(art),[el]),icons);")
change("return {x,y,k,cw,ch,fill:","const factor=cw*ch<15e6?Math.sqrt(16e6/(cw*ch)):cw*ch>65e6?Math.sqrt(64e6/(cw*ch)):1;\n return {x:x*factor,y:y*factor,k:k*factor,cw:Math.ceil(cw*factor),ch:Math.ceil(ch*factor),fill:")
change("const layout=iconLayout27(entries),","const layout=iconLayout27(entries),")
change("organizeLayers30(svg(w,h,sources+parts.join('\\n')),entries)","preflight35(organizeLayers30(svg(w,h,sources+parts.join('\\n')),entries),true)")
change("const {list}=update14()", "const {list}=update14()")
change("document.body.append(host);host.append(outer);","document.body.append(host);host.append(outer);")
change("if(!p.toCmds().length", "if(!p.toCmds().length") if 'if(!p.toCmds().length' in s else None
change("if(!/\\.zip$/i.test(f.name))","if(!/\\.(zip|vsset)$/i.test(f.name))")
change('accept=".svg,.zip"','accept=".svg,.zip,.vsset"')
change("new ResizeObserver(resize)",part('archive.js')+'\nnew ResizeObserver(resize)')
change("async function local20(files){","""async function local20(files){
 let archiveKey='';
 if(files.length===1&&/\\.vsset$/i.test(files[0].name)){
 if(files[0].size>limit20)throw Error('Слишком большой набор');
 archiveKey='vsset:'+Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await files[0].arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('');
 const saved=await cached35(archiveKey),rec=saved&&imported20.get(saved);
 if(rec){menus14(rec.id);areas14(rec.id);render();$('importStatus').textContent='Открыт проверенный набор из кэша · '+rec.rows.length;return}
 }""")
change("await activate20(name,entries)\n}", "await activate20(name,entries);if(archiveKey)await cached35(archiveKey,active20().id)\n}")
change("const vector=vector13(content,m),files=[],notes=m.warnings;", "const vector=o.profile==='adobe'?preflight35(vector13(content,m)):vector13(content,m),files=[],notes=m.warnings;")
change("if(/\\.svg$/i.test(f.name)){","if(/\\.svg$/i.test(f.name)){")
change("const {ids,list}=update14();current14();","const {ids,list}=update14();current14();showRights35();")
change("function notice35(name){", """let rightsSet35=null;
function showRights35(){
 const set=active20(),host=$('rights35');if(!host||set===rightsSet35)return;rightsSet35=set;
 host.replaceChildren();host.hidden=!set;if(!set)return;
 const summary=document.createElement('summary');summary.textContent='Источники и лицензии · '+set.rows.length;host.append(summary);
 for(let i=0;i<set.rows.length;i++){const p=document.createElement('p'),source=set.sources[i],r=rights35(source);p.textContent=r.label+' · '+set.rows[i][1]+' · '+(source?.license||'нет сведений');host.append(p)}
 const note=document.createElement('p');note.textContent=notice35(set.name);host.prepend(note);summary.after(note)
}
function notice35(name){""")
change("const label=document.createElement('label');label.innerHTML='<input type=\"checkbox\" id=\"gradient35", """const rights=document.createElement('details');rights.id='rights35';rights.hidden=true;$('importStatus').after(rights);showRights35();
 const label=document.createElement('label');label.innerHTML='<input type="checkbox" id="gradient35""")
change("const l=(source?.license||'').toLowerCase()", """if(source?.parents?.length){const labels=source.parents.map(p=>rights35({license:p.license,licenseUrl:p.licenseUrl}));return labels.find(r=>r.level==='red')||labels.find(r=>r.level==='yellow')||labels[0]}
 const l=(source?.license||'').toLowerCase()""")
change(" let a=document.createElement('a');a.download=filename;", " if(!confirm('Проверка SVG пройдена · '+W+' × '+H+' px · '+(new Blob([content]).size/1e6).toFixed(3)+' МБ. Скачать файл?'))return;\n let a=document.createElement('a');a.download=filename;")
change(" const strings=[];let packTick=", " if(!confirm('Исходный SVG проверен · '+(new Blob([content]).size/1e6).toFixed(3)+' МБ. Итоговый вес и растр EPS проверит Illustrator после записи. Скачать JSX?'))return;\n const strings=[];let packTick=")
change("download26(r.tag+'.zip',zip.blob())", """const archive=zip.blob();if(confirm('Готово объектов: '+done.length+' · ошибок: '+failed.length+' · ZIP '+(archive.size/1e6).toFixed(3)+' МБ. Скачать?'))download26(r.tag+'.zip',archive)""")
change("a.hidden=false;a.click();\n  status13('Передано в загрузки", "a.hidden=false;a.textContent='Скачать '+file;\n  status13('Готово к скачиванию")
change("const list=rows.filter(r=>selected.has(r.id)),columns=", "const list=rows.filter(r=>selected.has(r.id)&&rights35(r).level!=='red');if(!list.length)throw Error('Нет выбранных файлов с допустимой лицензией');const columns=")
