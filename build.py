import base64, json, re, sys
from pathlib import Path
src, dest = Path(sys.argv[1]), Path(sys.argv[2])
stage = int(sys.argv[3]) if len(sys.argv)>3 else 6
s=src.read_text()
a=dest/'assets'; a.mkdir(parents=True,exist_ok=True)
def emit(name,content):
 (a/name).write_bytes(content if isinstance(content,bytes) else content.encode())
def js(v): return json.dumps(v,ensure_ascii=False,separators=(',',':'))
def extract(key):
 global s
 match=re.search('^const '+key+'=',s,re.M)
 v,n=json.JSONDecoder().raw_decode(s[match.end():])
 s=s[:match.start()]+s[match.end()+n+1:]
 return v
def between(start,end):
 return s[s.index(start):s.index(end,s.index(start)+len(start))]
def change(old,new):
 global s
 assert old in s, old[:100]
 s=s.replace(old,new)
def part(name):return (Path(__file__).parent/'src'/name).read_text()
rows=extract('data'); labels=extract('baseLetters'); heads=extract('baseHeadings')
atlas=extract('atlas11'); emit('fonts.json',js(atlas));emit('titles.json',js({k:v for k,v in heads.items() if not re.fullmatch(r'n\d+',k)}))
countChunks={}
for k,v in heads.items():
 if re.fullmatch(r'n\d+',k):countChunks.setdefault(int(k[1:])//16,{})[k]=v
for n,entries in countChunks.items():emit('counts-'+str(n)+'.json',js(entries))
def metrics(row):return [[m[0],'',*m[2:]] for m in row]
index=[]; chunks={}; counts={}
catalogMeta=json.JSONDecoder().raw_decode(re.search(r'^const meta14=(.*)$',s,re.M)[1])[0]
for i,row in enumerate(rows):
 info=catalogMeta[row[0]];group=str(row[2])+'-'+str(info.get('parent') or info['kind']);count=counts.get(group,0);counts[group]=count+1;key=group+'-'+str(count//12)
 chunks.setdefault(key,[]).append([row[0],row[9:12],labels[row[0]]])
 index.append([row[:9]+[None,None,None]+row[12:],metrics(labels[row[0]]),key])
for key,chunk in chunks.items():emit('flags-'+key+'.json',js(chunk))
emit('catalog.js','const catalog35='+js(index)+';')
emit('illustrator.jsx',extract('engine'))
emit('pathkit.wasm',base64.b64decode(extract('kitBinary')))
kit=between('/*// Copyright (c) 2011 Google','const tests9=')
emit('pathkit.js',kit);change(kit,'')
brush=re.search(r'const url=URL.createObjectURL\(new Blob\(\[("(?:[^"\\]|\\.)*")\],\{type:\x27text/javascript\x27\}\)\);',s)
assert brush
emit('brush-worker.js',json.loads(brush[1]));change(brush[0],"const url=asset35('brush-worker.js');")
change('new Worker(url);URL.revokeObjectURL(url);','new Worker(url);')
change('function rpc135(input){','async function rpc135(input){\n const binary=await wasm35();')
change('Uint8Array.from(atob(kitBinary),c=>c.charCodeAt(0))','binary')
change('function getKit(){return skia??=PathKitInit({wasmBinary:binary})}',"async function getKit(){await loadKit35();return skia??=PathKitInit({wasmBinary:await wasm35()})}")
change('function script12(entries){','async function script12(entries){const engine=await jsx35();')
s=re.sub(r'(?<!function )script12\((jobs|\[pack|\[\[stem|done\.map)',r'await script12(\1',s)
change('const script=engine.replace','const script=(await jsx35()).replace')
change('function render(){','function render(){\n if(!assetsReady35())return;')
change('clearTimeout(timer);render();const ticket','clearTimeout(timer);while(!assetsReady35())await loading35;render();const ticket')
change('const $=id=>',part('loader.js')+'\nconst $=id=>')
# Reuse the production path boolean implementation in a worker.
cut=between('async function cutObject34(el){','async function exportSheet()')
worker=cut.replace(between(' const K=await getKit(),ns=svgNS',' const group=make('),""" const K=await getKit(), root=hydrate(el.tree), refs=new Map();
 function collect(n){if(n.id)refs.set(n.id,n);n.children.forEach(collect)}collect(root);
 const make=tag=>new VNode(tag);
""")
worker=worker.replace("n.transform?.baseVal.consolidate()?.matrix","n.mat&&new DOMMatrix(n.mat)")
worker=worker.replace(between('  if(!host.contains(outer))','\n }\n function clipFor'),"  return n.box;")
worker=re.sub(r" const host=document.createElement.*?document.body.append\(host\);",'',worker)
worker=worker[:worker.index('  const result=new XMLSerializer')]+'  return group.xml();\n }finally{for(const p of pool)p.delete()}\n}\n'
worker=worker.replace('CSS.supports(\'color\',','validColor(')
worker=worker.replace('if(!p.op(q,K.PathOp[k]))','if(!p.op(q,K.PathOp[k]))')
worker=worker.replace(between(' const op=(p,q,k)=>',' function geom(n,rule)'),part('boolean.js')+'\n')
worker=worker.replace(' function flush(list,parent){',part('packing.js')+'\n function flush(list,parent){list=packedList(list);')
worker=worker.replace("n.setAttribute('d',compactPath(p.toCmds(),0,{points:0}));", "const cmds=p.toCmds();if(!cmds.length)continue;const digits=el.ordered?2:1,d=compactPath(cmds,el.ordered?0:.025,{points:0}),abs=svgpath(d).round(digits).toString(),rel=svgpath(d).rel().round(digits).toString();n.setAttribute('d',abs.length<=rel.length?abs:rel);")
emit('cut-worker.js',part('worker.js')+'\n'+between('"use strict";var svgpath=', '\n')+'\n'+between('function basicPath(el){','// Expand straight stripes')+between('function strokeCurves9(K,world,hold){','let skia;')+between('function compactPath(commands,eps,stats){','async function cleanFlag').replace('v.toPrecision(9)','v.toFixed(2)')+worker)
change(cut,part('cut.js')+'\n')
if stage>=1:exec(part('import.py'))
if stage>=2:exec(part('style.py'))
if stage>=3:exec(part('metadata.py'))
if stage>=4:exec(part('shape.py'))
if stage>=5:exec(part('effects.py'))
if stage>=6:exec(part('fusion.py'))
exec(part('paint.py'))
exec(part('stock.py'))
change('function thumbnail14(img){', '''async function thumbnail14(img){
 const key=chunkById35.get(img.dataset.flag);if(key&&!readyChunks35.has(key)){try{await chunk35(key)}catch{return}if(!img.isConnected)return}''')
exec(part('isolate.py'))
blocks=re.findall(r'<script>(.*?)</script>',s,re.S)
for i,code in enumerate(blocks):
 name='studio'+str(i)+'.js';emit(name,code)
 s=s.replace('<script>'+code+'</script>',('<script defer src="assets/catalog.js?v=35sSTAGE"></script>' if i==0 else '')+'<script defer src="assets/'+name+'?v=35sSTAGE"></script>')
import hashlib
fingerprint=hashlib.sha256(Path(__file__).read_bytes()+b''.join(p.read_bytes() for p in sorted((Path(__file__).parent/'src').glob('*')))).hexdigest()[:10]
revision='35s'+str(stage)+'-'+fingerprint
s=s.replace('v34.1','v35 Beta').replace('35sSTAGE',revision)
for p in [*a.glob('*.js'),a/'paint-worker.mjs']:
 t=p.read_text()
 t2=t.replace('35sSTAGE',revision).replace('35s'+str(stage)+chr(39),'35s'+str(stage)+'-'+fingerprint+chr(39))
 if t!=t2:p.write_text(t2)
(dest/'index.html').write_text(s)
