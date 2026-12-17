from pathlib import Path
import sys,json
p=Path(sys.argv[1]);s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
a=s.index(" if(finish==='glossy'){\n  function gradient");b=s.index(' return new XMLSerializer()',a);s=s[:a]+Path('gloss.js').read_text()+s[b:]
audit=Path('audit.js').read_text()
src=Path('inflate.min.js').read_text()
license=Path('license.txt').read_text()
src='var module={exports:{}},exports=module.exports;\n'+src+'\nreturn module.exports.Inflate;'
inflate='function inflate32(){/*'+license.replace('*/','')+'*/\nreturn (new Function(['+',\n'.join(json.dumps(src[i:i+250]) for i in range(0,len(src),250))+'].join("")))();\n}'
a=s.index('const engine=')+len('const engine=');e,n=json.JSONDecoder().raw_decode(s[a:])
e=e.replace('  if(compact){\n   opt.preview=EPSPreview.None;', '  opt.compatibleGradientPrinting=false;\n  opt.postScript=EPSPostScriptLevelEnum.LEVEL3;\n  if(compact){\n   opt.preview=EPSPreview.None;')
e=e.replace('  if(!compact)return "OK";','').replace('if(new File(dest.fsName).length>40000000)','if(compact&&new File(dest.fsName).length>40000000)')
a1=e.index('  var verdict=');a2=e.index(' }catch(e)',a1)
e=e[:a1]+'''  written.encoding="BINARY";if(!written.open("r"))throw Error("Cannot inspect saved EPS");
  var audit;try{audit=inspectEPS32(function(pos,n){if(!written.seek(pos,0))throw Error("EPS seek failed");return written.read(n)},bytes)}finally{written.close()}
  var ok=audit.status==="clear"&&bytes<=45000000;
  return (ok?"OK":"CHECK")+" | "+auditText32(audit,bytes)+" | "+expectedW+" × "+expectedH+" px"+(detail?" | "+detail:"");
'''+e[a2:]
e=e.replace('function packPrintingData(file)',audit+'\n'+inflate+'\nfunction packPrintingData(file)')
s=s[:a]+json.dumps(e,ensure_ascii=False)+s[a+n:]
rep("if(notes.length&&' + String(entries.some(job=>job[3])) + ')", "if(notes.length)")
rep(" if(live&&!compact){\n  $('eps').disabled=true;", " if(false){\n  $('eps').disabled=true;")
a=s.index(" if(false){\n  $('eps').disabled=true;");b=s.index(" const strings=[];",a);s=s[:a]+s[b:]
rep("Для автоматического экспорта запусти полную версию через START-WINDOWS.cmd.","После записи Illustrator проверит вес и печатную часть EPS.")
rep("live?'EPS 10':'EPS 10 · JSX'","'EPS 10 · JSX'")
rep("live?'Сохранить через Illustrator':'Скачать сценарий для Illustrator с текущим макетом'","'Сохранить и проверить готовый EPS через сценарий Illustrator'")
ui=Path('ui.js').read_text()
rep('function script12(entries){',audit+'\n'+inflate+'\n'+ui+'\nfunction script12(entries){')
rep('<small>31.0</small>','<small>32.0</small>')
p.write_text(s)
