from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
rep('function drawingLayer(art,id,w,h,o){',Path('neon.js').read_text()+'\nfunction drawingLayer(art,id,w,h,o){\n if(o.mode==="neon"&&o.power)return neonArt29(art,w,h,o,id);')
rep('const url=URL.createObjectURL(blob(svg(w,box,glassFlag(el,ready))));','if(drawing.power)ready=glassFlag(el,ready);\n    const url=URL.createObjectURL(blob(svg(w,box,drawing.power?ready:glassFlag(el,ready))));')
rep('s.flags.map(el=>(glass.power||drawing.power)?','s.flags.map(el=>drawing.power?positioned(el.ready,el.x,el.y):glass.power?')
rep('if(el.brush&&keepMask){','if(drawing.power){map.set(code,el.ready);if(map.size%5===1)await pause22();continue}\n   if(el.brush&&keepMask){')
a=s.index(' }else{\n  const edge=size*',s.index('function drawingLayer'))
b=s.index(' return',a)
s=s[:a]+' }\n'+s[b:]
rep('[el.f[0],!el.brush&&!look.active','[el.f[0],!drawing.power&&!el.brush&&!look.active')
rep("const image='<image x=", """const image=drawing.power&&!settings.power?'<g transform="scale('+w/(v[2]||parseFloat(root.getAttribute('width'))||w)+' '+h/(v[3]||parseFloat(root.getAttribute('height'))||h)+') translate('+(-(v[0]||0))+' '+(-(v[1]||0))+')">'+new XMLSerializer().serializeToString(root).replace(/^<svg\\b/,'<g').replace(/<\\/svg>$/,'</g>')+'</g>':'<image x=""")
rep('<small>28.0</small>','<small>29.0</small>')
p.write_text(s)
