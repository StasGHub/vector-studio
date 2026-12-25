import hashlib,tarfile,io,urllib.request
vendor=Path('/tmp/link35.tgz')
archive=vendor.read_bytes() if vendor.exists() else urllib.request.urlopen('https://registry.npmjs.org/linkedom/-/linkedom-0.18.12.tgz').read()
with tarfile.open(fileobj=io.BytesIO(archive),mode='r:gz') as bundle:
 xml=bundle.extractfile('package/worker.js').read()
 assert hashlib.sha256(xml).hexdigest()=='196efeb17c260e001979dbc54a3c30e701a881c6e8a3eedaddc5ad83c99ee5ff'
 emit('xml.mjs',xml);emit('linkedom-LICENSE.txt',bundle.extractfile('package/LICENSE').read())
lib=between('"use strict";var svgpath=','\n')
paint=part('paint-worker.js')+'\n'+lib+'\n'+between('function deformation(', 'let currentFx=').replace("const svgNS='http://www.w3.org/2000/svg',xlinkNS='http://www.w3.org/1999/xlink';",'')+between('const swatches10=', "$('undoEffect').onclick")+between('function neonArt29(', 'function drawingLayer(')
paint=paint.replace("n.getAttributeNS(xlinkNS,'href')||n.getAttribute('href')","n.getAttribute('xlink:href')||n.getAttribute('href')").replace("node.setAttributeNS(xlinkNS,'xlink:href'","node.setAttribute('xlink:href'")
emit('paint-worker.mjs',paint.replace('35sSTAGE','35s'+str(stage)))
change("function paintFlags(style){",part('paint.js')+'\nfunction paintFlags(style){')
change("ready=styleFlag(ready.replace(' transform=\"translate(0 0)\"',''),w,h,key)","ready=await paintJob35(ready.replace(' transform=\"translate(0 0)\"',''),w,h,key,null,true,null)")
change("ready=bendArtwork(ready,w,h,fx,key);\n     if(look.active)ready=styleFlag(ready,w,h,key)","ready=await paintJob35(ready,w,h,key,fx,look.active,null)")
change("if(drawing.power)ready=glassFlag(el,ready);","if(drawing.power)ready=await paintJob35(ready,w,h,key,null,false,drawing);")
