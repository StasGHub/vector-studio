from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def r(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
r('<small>25.0</small>','<small>26.0</small>')
r('new ResizeObserver(resize).observe',Path('metadata.js').read_text()+'\nnew ResizeObserver(resize).observe')
r("jobs=[],rows=[],file='',warnings=0","jobs=[],rows=[],adobeRows=[],file='',warnings=0")
r("await write('Manifest.csv',csv12([header,...rows]));","await write('Manifest.csv',csv12([header,...rows]));await writeCsv26(write,adobeRows);adobeRows=[];")
r("pack=await prepare13(content,options,file.slice(0,-4),signal12);","""const raw=file.slice(0,-4),slash=raw.lastIndexOf('/');
    const path=options.profile==='adobe'?raw.slice(0,slash+1)+stem26(raw.slice(slash+1)):raw;
    pack=await prepare13(content,options,path,signal12);""")
r("if(pack.jsx)jobs.push(pack.job);ok++;","if(options.profile==='adobe')adobeRows.push(...packRows26(pack,options,metadata26()));\n    if(pack.jsx)jobs.push(pack.job);ok++;")
r("const stem=fileStem13($('stem13').value||filename.slice(0,-4));","const rawStem=fileStem13($('stem13').value||filename.slice(0,-4)),stem=o.profile==='adobe'?stem26(rawStem):rawStem;")
r("if(pack.files.length===1&&!pack.jsx)[file,body]","if(pack.files.length===1&&!pack.jsx&&o.profile!=='adobe')[file,body]")
r("await zip.add('Export.csv',","if(o.profile==='adobe')await writeCsv26((name,text)=>zip.add(name,text),packRows26(pack,o,metadata26()));\n   await zip.add('Export.csv',")
p.write_text(s)
