import sys
from pathlib import Path
p=Path(sys.argv[1]);s=p.read_text()
def r(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
r('<small>26.0</small>','<small>27.0</small>')
r('function metadata26(){\n const rows=items.map(e=>e.f)', 'function metadata26(entries=items,icons=false){\n const rows=entries.map(e=>e.f)')
r("if($('labels').checked&&title.length+12<=70)", "if(icons){const suffix=single?' icon':' icon sheet';title=!single&&title.endsWith(' flags')?title.slice(0,-1)+' icons':title.slice(0,70-suffix.length).trimEnd()+suffix;words.splice(1,0,single?'icon':'icon sheet','iconography','symbol')}\n if(!icons&&$('labels').checked&&title.length+12<=70)")
r("words.push(...styles,uniform,$('labels').checked?", "words.push(...styles,uniform,!icons&&$('labels').checked?")
r('const styles=[looks[look.finish]', 'const styles=[looks[look.finish]')
r("drawing.power&&drawing.mode==='neon'?'neon':''", "!icons&&drawing.power&&drawing.mode==='neon'?'neon':''")
r('new ResizeObserver(resize).observe',Path('icons.js').read_text()+'\nnew ResizeObserver(resize).observe')
p.write_text(s)
