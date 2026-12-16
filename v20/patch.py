from pathlib import Path
import sys,tarfile
p=Path(sys.argv[1])
s=p.read_text()
def rep(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b,1)
def lib(tgz,path):
 with tarfile.open(tgz) as t:return t.extractfile(path).read().decode()
rep('<div id="detail14">','<button id="openImport" class="main14" type="button">Открыть SVG / ZIP с компьютера</button><input hidden multiple type="file" id="importFile" accept=".svg,.zip"><div role="status" id="importStatus"></div><div id="detail14">')
rep('const set14=',Path('import.js').read_text()+'\nconst set14=')
rep('const imported20',lib('purify.tgz','package/dist/purify.min.js')+'\n'+lib('zip.tgz','package/dist/jszip.min.js')+'\nconst imported20')
rep("const named=mine14.find", "if(active20())return fileStem13(active20().name)+'-';\n const named=mine14.find")
rep(' let rows=data.filter(f=>base14',' if(imported20.has(s))return imported20.get(s).rows.filter(f=>!area||area.includes(f[2]));\n let rows=data.filter(f=>base14')
rep(' if(mine14.length)opts',' if(imported20.size)opts(set14,"Импортированные SVG",Object.fromEntries([...imported20].map(([id,set])=>[id,set.name])));\n if(mine14.length)opts')
rep('function update14(){','''function update14(){
 const external=!!active20();
 $('regions').closest('section').hidden=external;
 for(const k of ['nohist14','nospecial14','dedup14'])$(k).parentElement.hidden=external;
 $('manage14').hidden=external;''')
rep('async function init14(){',"async function init14(){\n try{for(const r of await records20('getAll'))imported20.set(r.id,r)}catch{}")
rep("||'classic')\n }catch{loadError14","||'classic');if(active20())areas14(set14.value)\n }catch{loadError14")
rep(" $('hint').textContent='Английский"," fonts20(label,title);\n $('hint').textContent='Английский")
rep(" const key=types14[set14.value]?", " const key=active20()?'importTitle':types14[set14.value]?")
rep("?(types14[set14.value]?'sub'","?(active20()?'importTitle':types14[set14.value]?'sub'")
rep("const count=counters?'n'+s.flags.length:null","const count=counters?(active20()?'importCount':'n'+s.flags.length):null")
rep("if(!runs.length)return '';","if(!runs.length)return '';\n if(active20())return '<g id=\"label_'+code+'\">'+runs.map(([i,x,y,s])=>glyph20(letters[code][i],ink[i],x,y,s)).join('')+'</g>';")
rep("ops.map(([k,x,y,w,c,h,r])=>k?", "ops.map(([k,x,y,w,c,h,r])=>k&&active20()?glyph20(headingData[k],palette[c],x,y,w):k?")
rep("return wrap11(decorations(decor)+sections.map", """return wrap11((active20()?'<metadata>'+esc(JSON.stringify(active20().sources))+'</metadata>':'')+decorations(decor)+sections.map""")
rep("en[s.id].replaceAll('-','_')","(active20()?'Imported':en[s.id].replaceAll('-','_'))")
rep("filename=prefix14()+(isWorld?", "filename=prefix14()+(active20()?'Objects':isWorld?")
rep("'Флагов: '+list.length","(active20()?'Объектов: ':'Флагов: ')+list.length")
rep("else mode=mask?'cover':'contain';","else mode=mask&&!active20()?'cover':'contain';")
rep('    if(active){\n     const fx=',"    if(active&&el.f[12]&&(look.active||currentFx.type!=='off'))throw Error('Для этого сложного SVG отключи деформацию и стилизацию контуров');\n    if(active&&!el.f[12]){\n     const fx=")
rep('!el.brush&&!look.active&&currentFx.type', '!el.f[12]&&!el.brush&&!look.active&&currentFx.type')
rep('   if(map.size%5', '   if(el.f[12]){map.set(code,el.ready);simple.push(el.f[1]);continue}\n   if(map.size%5')
rep('id="wmSave" disabled','id="wmUse" disabled>Открыть на листе</button><button id="wmSave" disabled')
rep("el('wmSave').disabled=!!controller","el('wmUse').disabled=el('wmSave').disabled=!!controller")
rep("el('wmSave').onclick=()=>job(save);","""el('wmSave').onclick=()=>job(save);
 el('wmUse').onclick=()=>job(async signal=>{
  const list=rows.filter(r=>selected.has(r.id));let i=0;
  await activate20(category.replace(/^Category:/,''),list.map(row=>({...row,read:async()=>{
   status('Открываю '+(++i)+' / '+list.length+' · '+row.name);
   const r=await fetch(row.url,{signal});if(!r.ok)throw Error('HTTP '+r.status);return r.text()
  }})),signal);el('commons15').close()
 });""")
rep("'Флагов: '+items.length","(active20()?'Объектов: ':'Флагов: ')+items.length")
rep("a[0].localeCompare(b[0])","String(a[13]||a[0]).localeCompare(String(b[13]||b[0]),undefined,{numeric:true})")
p.write_text(s)
