from pathlib import Path
import json
p=Path('index.html')
s=p.read_text()
def sub(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
sub('<small>17.0','<small>18.0')
sub('<button id="eps">','<button id="compactEPS" title="EPS 10 без превью, исходный артборд, отчёт по цели 40 МБ">Компактный EPS 10</button><button id="eps">')
sub('<label id="directRow13">','<label id="compactRow13"><input type="checkbox" id="compact13"> Компактный EPS 10 · цель 40 МБ</label><small id="compactHint13">Исходный артборд для всего комплекта. Вес EPS измеряется в Illustrator после записи.</small><label id="directRow13">')
sub("'matte','alpha','direct'];","'matte','alpha','direct','compact'];")
sub("alpha:true,direct:live};","alpha:true,direct:live,compact:false};")
sub("adobe:{value:24","adobe:{compact:true,value:24")
sub(' o.direct=live&&o.direct;',""" if(o.compact&&o.eps){o.scale='original';o.trim=false;o.direct=false}
 o.direct=live&&o.direct;""")
sub(" $('directRow13').hidden=!o.eps||!live;", """ const locked=o.eps&&o.compact;
 if(locked){$('scale13').value='original';$('trim13').checked=false;limits13()}
 $('compactRow13').hidden=!o.eps;$('compactHint13').hidden=!locked;
 for(const key of ['scale','value','trim'])$(key+'13').disabled=locked;
 $('directRow13').hidden=!o.eps||!live||locked;""")
sub("if(o.direct&&!bridgeFailed13)","if(o.direct&&!o.compact&&!bridgeFailed13)")
sub("job:[stem+'.svg',m.width,m.height]","job:[stem+'.svg',m.width,m.height,!!o.compact]")
sub("function measure13(o,box){","function measure13(o,box){\n if(o.eps&&o.compact)o={...o,scale:'original',trim:false};")
a=s.index('const engine=')+len('const engine=');b=s.index(';\n',a)
engine=json.loads(s[a:b])
engine=engine.replace('opt.includeDocumentThumbnails=true;',"""opt.includeDocumentThumbnails=!compact;
  if(compact){
   opt.preview=EPSPreview.None;
   opt.compatibleGradientPrinting=false;
   opt.postScript=EPSPostScriptLevelEnum.LEVEL3;
  }""").replace('  return "OK";','''  if(!compact)return "OK";
  var written=new File(dest.fsName), bytes=written.length;
  if(bytes<100)throw Error("Cannot measure saved EPS");
  var verdict=bytes<=40000000?"цель достигнута":bytes<=45000000?"выше цели 40 МБ, в пределах 45 МБ":"выше лимита 45 МБ";
  return "OK | "+(bytes/1000000).toFixed(3)+" МБ ("+bytes+" байт) | "+verdict+" | "+expectedW+" × "+expectedH+" px";''')
s=s[:a]+json.dumps(engine,ensure_ascii=True)+s[b:]
sub("$('eps').onclick=async()=>{","$('compactEPS').onclick=()=>saveEPS(true);\n$('eps').onclick=()=>saveEPS(false);\nasync function saveEPS(compact){")
sub(" if(live)content=checked9?.bridge||content;"," if(live&&!compact)content=checked9?.bridge||content;")
sub(' if(Math.max(W,H)>16300){',' if(Math.max(W,H)>16300){\n  if(compact){msg("Для EPS 10 сторона артборда превышает 16 300 px. Размер сохранён в редакторе. Экспортируй SVG.");return}')
sub(' const stem=filename.slice(0,-4);\n if(live){'," const stem=filename.slice(0,-4)+(compact?'-compact':'');\n if(live&&!compact){")
sub("const init='var expectedW='","const init='var compact='+compact+',expectedW='")
sub(" msg('Скачан сценарий JSX", " if(compact){msg('Открой скачанный JSX в Illustrator через «Файл → Сценарии → Другой сценарий». После сохранения EPS появится отчёт с фактическим весом и сравнением с целью 40 МБ.');return}\n msg('Скачан сценарий JSX")
sub('var removeTemp=false,expectedW=job','var compact=!!job[3],removeTemp=false,expectedW=job')
sub("+'\\nif(result===\"OK\")ok++;else notes.push(job[0]+\"  \"+result)}alert(", """+'\\nif(result==="OK"||result.indexOf("OK | ")===0)ok++;if(result!=="OK")notes.push(job[0]+"  "+result)}var extra="";if(notes.length&&jobs.someCompact){var report=new File(root+"/EPS10-report-"+new Date().getTime()+".txt");report.encoding="UTF-8";if(report.open("w")){var saved=report.write(notes.join("\\\\r\\\\n"));report.close();extra=saved?"\\\\n"+report.fsName:"\\\\nReport write failed";}else extra="\\\\nReport write failed";}alert(""".replace('jobs.someCompact',"' + String(entries.some(job=>job[3])) + '"))
sub('notes.slice(0,12).join("\\\\n"));})();', 'notes.slice(0,12).join("\\\\n")+extra);})();')
p.write_text(s)
