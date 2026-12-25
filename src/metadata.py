change("async function placed135(id,o,w,h,generation){",part('variants.js')+"\nasync function placed135(id,o,w,h,generation){")
change("el.brush=await placed135(maskId,settings,w,h,generation);","const variant=await variant35(maskId,settings,el,generation,signatures);el.brush=variant.path;el.textureSeed=variant.seed;")
change("async function compute(){\n  let tick", "async function compute(){\n  const signatures=[];let tick")
change("el.brush=prev.brush}", "el.brush=prev.brush;el.textureSeed=prev.textureSeed}")
change("urls.set(key,{id,url,ready,brush:", "urls.set(key,{id,url,ready,textureSeed:el.textureSeed,brush:")
change("readSVG135(m.xml),opts:o","sampleScratches35(readSVG135(m.xml),o.seed35),opts:o")
change("o.holes,o.gaps,o.smooth]", "o.holes,o.gaps,o.smooth,o.seed35]")
change("if(o.profile!=='eps')await writeCsv26(write,done.map(x=>record26(x.path,x.meta)));","await writeCsv26(write,done.map(x=>record26(o.profile==='eps'?x.path.replace(/\\.svg$/,'.eps'):x.path,x.meta)));")
start=s.index("    const quote=v=>",s.index("const done=[...r.done.values()]"));end=s.index("   await write('Report.txt'",start)
s=s[:start]+"""   }
   const quote=v=>'"'+String(v??'').replaceAll('"','""')+'"';
   const csv=(headers,rows)=>'\\uFEFF'+[headers,...rows].map(row=>row.map(quote).join(',')).join('\\r\\n');
   await write('Shutterstock.csv',csv(['Filename','Description','Keywords','Categories'],done.map(x=>[eps?x.path.replace(/\\.svg$/,'.eps'):x.path,description35(x.meta),x.meta.words.join(', '),x.meta.shutterCategory])));
   await write('Attribution.csv',csv(['Filename','Title','Description','Author','License','Source','Seed'],[...r.done].map(([row,x])=>[x.path,x.meta.title,description35(x.meta),row.source?.author,row.source?.license,row.source?.page,row.el.textureSeed??seed35(row.el.f[1])])));
"""+s[end:]
change("const base={title,category:8,words:unique26(words),review};","""if(set&&single&&review&&/[a-z]/i.test(first[1]))title=first[1];
 title=title.replace(/\\b(vector|illustration format|eps|svg)\\b/gi,'').replace(/[^a-zA-Z0-9 ,.]/g,' ').replace(/\\s+/g,' ').trim()||'Graphic illustration';
 const base={title,category:8,words:unique26([...words.filter(w=>w&&w!=='vector'),...(/card|joker|spades|clubs|hearts|diamonds/i.test(title)?['playing card','card game','deck','suit']:[]),'vector','eps']).slice(0,50),review};""")
change("function record26(file,m){return [file,m.title,m.words.join", "function record26(file,m){return [file,m.title,m.words.slice(0,49).join")
change("m.words.slice(0,49).join", "m.words.slice(0,50).join")
change(".slice(0,49)",".slice(0,50)")
change("return {...base,...saved?.data,key}", "const result={...base,...saved?.data,key};return enrich35(result,rows,icons,!!saved?.data)")
change("function unique26(list){",part('keywords.js')+"\nfunction unique26(list){")
change("return [file,m.title,m.words", "return [file,m.title.replace(/[,;]+/g,' ').replace(/\\s+/g,' ').trim().slice(0,70),m.words")
change("/[,\\r\\n]/.test(title)","/[\\r\\n]/.test(title)")
change("без запятых и английские","и английские")
change("el.brush=variant.path;el.textureSeed=variant.seed;", "el.brush=variant.path;el.textureSeed=variant.seed;el.signature35=variant.sig;")
change("const signatures=[];let tick","const signatures=items.map(e=>urls.get(e.f[0])).filter(r=>r?.signature35&&!pending.some(p=>p.key===r.key)).map(r=>r.signature35);let tick")
change("urls.set(key,{id,url,ready,textureSeed:", "urls.set(key,{key,id,url,ready,signature35:el.signature35,textureSeed:")
