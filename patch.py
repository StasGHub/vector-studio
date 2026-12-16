from pathlib import Path
import json,hashlib,tarfile
p=Path('index.html')
s=p.read_text()
a=s.index('const engine=')+len('const engine=');b=s.index(';\n',a)
jsx=json.loads(s[a:b])
assert jsx.count('var written=new File(dest.fsName), bytes=written.length;')==1
assert hashlib.sha256(Path('pako.tgz').read_bytes()).hexdigest()=='0d4028dc0352a740c30cbfd772917f2744986d42bfa0b06ec7642bffe7ad3941'
with tarfile.open('pako.tgz') as t:
 vendor=t.extractfile('package/dist/pako_deflate.min.js').read().decode()
 license=t.extractfile('package/LICENSE').read().decode()
helper=Path('pack.jsx').read_text()+'\nfunction epsDeflater(){/*\n'+license+'\n*/\nvar module={exports:{}},exports=module.exports;\n'+vendor+'\nreturn module.exports.Deflate;\n}\n'
jsx=jsx.replace('  var written=new File(dest.fsName), bytes=written.length;', '''  doc.close(SaveOptions.DONOTSAVECHANGES);doc=null;
  var detail="";
  if(new File(dest.fsName).length>40000000){
   try{detail=packPrintingData(new File(dest.fsName));}
   catch(packError){detail="Сжатие не выполнено: "+String(packError);}
  }
  var written=new File(dest.fsName), bytes=written.length;''').replace(' | "+expectedW+" × "+expectedH+" px";',' | "+expectedW+" × "+expectedH+" px"+(detail?" | "+detail:"");')
assert '+(detail?' in jsx
jsx=jsx.replace('})();\n',helper+'})();\n')
Path('test-functions.js').write_text(helper)
s=s[:a]+json.dumps(jsx,ensure_ascii=True)+s[b:]
s=s.replace('<small>18.0','<small>19.0').replace('Вес EPS измеряется в Illustrator после записи.', 'EPS свыше 40 МБ автоматически сжимается без потерь. Итоговый вес показывается после сохранения.')
p.write_text(s)
