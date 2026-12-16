from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
rep('<small>21.0</small>','<small>22.0</small>')
rep('<div id="opt9">','''<label id="maskExportRow" hidden>Потёртость при экспорте<select id="maskExport"><option value="keep">Сохранить векторную маску · быстро</option><option value="cut">Вырезать маску в контурах · медленно</option></select></label><div id="opt9">''')
rep("n.type!=='file'&&!n.closest('#batch12", "n.type!=='file'&&n.id!=='maskExport'&&!n.closest('#batch12")
rep('const defaults=inputs.map',"""try{$('maskExport').value=localStorage.getItem('maskExport22')==='cut'?'cut':'keep'}catch{}
$('maskExport').addEventListener('change',()=>{try{localStorage.setItem('maskExport22',$('maskExport').value)}catch{}});
const defaults=inputs.map""")
rep("brushOpts();$('cost135').textContent='';","brushOpts();$('maskExportRow').hidden=!brushActive()||!$('clean').checked;$('cost135').textContent='';")
rep("clean=$('clean').checked,key=JSON.stringify([W,H,filename,inputs", "clean=$('clean').checked,keepMask=$('maskExport').value==='keep',key=JSON.stringify([W,H,filename,keepMask,inputs")
rep("items.map(e=>[e.f[0],e.x,e.y,e.ready])","items.map(e=>[e.f[0],e.x,e.y,urls.get(e.f[0])?.url])")
rep("if(el.f[12]){map.set(code,el.ready);simple.push(el.f[1]);continue}", """if(el.brush&&keepMask){
    map.set(code,el.ready);kept++;
    if(batch12.running)await gate12();
    if(map.size%5===1){status.textContent='Сборка с векторной маской · '+map.size+' / '+items.length;await pause22()}
    continue
   }
   if(el.f[12]){map.set(code,el.ready);simple.push(el.f[1]);continue}""")
rep("for(let el of items){\n   code=el.f[0];","let kept=0;\n  for(let el of items){\n   code=el.f[0];")
rep("filename=filename.replace(/\\.svg$/,'-clean.svg');","""if(kept)info.textContent='Сохранено с векторной маской: '+kept+' из '+items.length+'. '+(kept===items.length?'':info.textContent);
  filename=filename.replace(/\\.svg$/,kept?'-masked.svg':'-clean.svg');""")
rep("function review9(K,source,map){","async function review9(K,source,map){")
rep('audit=review9(K,bridge,null)','audit=await review9(K,bridge,null)')
rep('audit=review9(K,content,auditFlags)','audit=await review9(K,content,auditFlags)')
rep("function inspect9(K,root,repair=false,counts=record9(),byFlag=null,extent=null){","""const pause22=()=>new Promise(resolve=>setTimeout(resolve,0));
function* inspect9(K,root,repair=false,counts=record9(),byFlag=null,extent=null){""")
rep("function walk(n,m,parent,alpha,hidden,rec,seen){","function* walk(n,m,parent,alpha,hidden,rec,seen){\n  yield n;")
rep("for(const child of [...n.children])walk(child,m,s,alpha,hidden,rec,set);","for(const child of [...n.children])yield* walk(child,m,s,alpha,hidden,rec,set);")
rep("walk(root,new DOMMatrix(),defaults,1,false,counts,new Map());","yield* walk(root,new DOMMatrix(),defaults,1,false,counts,new Map());")
rep("inspect9(K,doc.documentElement,false,rows.get('sheet').left,rows,extent);","""let tick=performance.now(),index=0;
 for(const node of inspect9(K,doc.documentElement,false,rows.get('sheet').left,rows,extent)){
  if(node.id?.startsWith('flag_'))++index;
  if(performance.now()-tick>22){
   $('paintStatus').textContent='Проверка листа · '+Math.min(index,items.length)+' / '+items.length;
   await pause22();if(batch12.running)await gate12();tick=performance.now()
  }
 }""")
rep('result.push(...part)','if(repair)for(const segment of part)result.push(segment)')
rep('if(!result.length){if(repair)n.remove();return}',"if(repair&&!result.length){n.remove();return}")
rep('const p=K.FromSVGString(parsed.toString());',"const pathData=parsed.toString();\n  const p=K.FromSVGString(pathData);")
rep('JSON.stringify([parsed.toString(),m.a','JSON.stringify([pathData,m.a')
rep('function cleanFlag(K,el,','async function cleanFlag(K,el,')
rep('const flag=cleanFlag(K,{...el,ready:el.beforeBrush}', 'const flag=await cleanFlag(K,{...el,ready:el.beforeBrush}')
rep('function walk(n,m,mask,parent){','function* walk(n,m,mask,parent){\n  yield;')
rep('for(const child of [...n.children])walk(child,m,mask,style);','for(const child of [...n.children])yield* walk(child,m,mask,style);')
rep("  walk(root,new DOMMatrix(),null,{fill:'black'", "  let tick=performance.now();\n  for(const ignored of walk(root,new DOMMatrix(),null,{fill:'black'")
rep("opacity:1});\n  root.querySelectorAll", """opacity:1})){
   if(performance.now()-tick>22){await pause22();tick=performance.now()}
  }
  root.querySelectorAll""")
rep('inspect9(K,root,true,stats.fixed);',"for(const ignored of inspect9(K,root,true,stats.fixed)){if(performance.now()-tick>22){await pause22();tick=performance.now()}}")
rep("const xml=!el.f[12]&&!el.brush", "const xml=!el.f[12]&&!el.brush") 
rep('finally{URL.revokeObjectURL(url)}\n }\n const [a,b]', 'finally{URL.revokeObjectURL(url);canvas.width=canvas.height=0}\n }\n const [a,b]')
rep('· медленно</option></select></label>','· медленно</option></select></label><div id="maskKeepHint" class="muted" hidden>Группы сохраняются как в предпросмотре. Для удаления масок и очистки контуров выбери вырезание.</div>')
rep("$('maskExportRow').hidden=!brushActive()||!$('clean').checked;", """$('maskExportRow').hidden=!brushActive()||!$('clean').checked;
 $('maskKeepHint').hidden=$('maskExportRow').hidden||$('maskExport').value!=='keep';
 if(!$('maskKeepHint').hidden)$('opt9').hidden=true;""")
rep('const K=await getKit(),all=[...items].sort',"""if($('maskExport').value==='keep'&&items.length&&items.every(el=>el.brush)){
   const bytes=blob(svg(W,H,assembled())).size;
   status.textContent='Лист с векторными масками · '+items.length+' объектов · SVG '+(bytes/1e6).toFixed(2)+' МБ';return
  }
  const K=await getKit(),all=[...items].sort""")
rep("const strings=[];\n for(let pos=0;pos<content.length;){","const strings=[];let packTick=performance.now();\n for(let pos=0;pos<content.length;){")
rep("strings.push(JSON.stringify(encodeURIComponent(content.slice(pos,next))));pos=next", "strings.push(JSON.stringify(encodeURIComponent(content.slice(pos,next))));pos=next;\n  if(performance.now()-packTick>24){await pause22();packTick=performance.now()}")
p.write_text(s)
