from pathlib import Path
import sys
p=Path(sys.argv[1])
s=p.read_text()
def rep(old,new):
 global s
 assert s.count(old)==1,old
 s=s.replace(old,new)
rep('<small>19.0</small>','<small>21.0</small>')
rep('<button id="wmOpen">','<details id="exportMenu"><summary>Экспорт</summary><div id="exportList"></div></details><button id="wmOpen">')
rep('<section id="glassPanel">','<section id="glassPanel" hidden inert>')
rep("const enabled=document.getElementById('glassOn').checked;","const enabled=false;")
rep('<option value="pencil">Карандаш</option>','')
rep("const mode=$('drawMode').value,number=", "const mode=$('drawMode').value==='neon'?'neon':'off',number=")
rep("drawing=readDrawing();$('drawSettings')","$('glassOn').checked=false;if($('drawMode').value!=='neon')$('drawMode').value='off';drawing=readDrawing();$('drawSettings')")
rep('new ResizeObserver(resize).observe',Path('layout.js').read_text()+'\nnew ResizeObserver(resize).observe')
rep('</script>\n</html>', '</script>'+'<style>'+Path('layout.css').read_text()+'</style></html>')
p.write_text(s)
