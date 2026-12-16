import sys
from pathlib import Path
p=Path(sys.argv[1]);s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
rep('<small>22.0</small>','<small>23.0</small>')
rep('new ResizeObserver(resize).observe',Path('shapes.js').read_text()+'\nnew ResizeObserver(resize).observe')
rep('function shapeMask(w,h){\n const {id,radii,unit,smooth}=geometry;', 'function shapeMask(w,h,code){\n const {radii,unit,smooth}=geometry,id=shape23(code);')
rep('})[geometry.id]||[1,0,0]', '})[shape23(code)]||[1,0,0]')
rep("flat=geometry.id==='rect'", "flat=shape23(code)==='rect'")
rep("((look.corner&&geometry.id==='rect')","((look.corner&&shape23(el.f[0])==='rect')")
rep('shapeMask(el.w,el.h)','shapeMask(el.w,el.h,el.f[0])')
rep("null:look.corner&&geometry.id==='rect'","null:look.corner&&shape23(code)==='rect'")
rep('false):shapeMask(w,h),rule=', 'false):shapeMask(w,h,code),rule=')
rep('function index(w,h){const key=w+', 'function index(w,h,code){const key=shape23(code)+w+')
rep('paths.push(shapeMask(w,h))','paths.push(shapeMask(w,h,code))')
rep('runs,index(w,h),placement','runs,index(w,h,f[0]),placement')
rep('const w=h*(ratio||f[8]);return {f,w,h,mode,plan:',"const w=h*ratio23(f,ratio);return {f,w,h,mode:assigned23(f[0])?(active20()?'contain':'smart'):mode,plan:")
rep('list.map(f=>h*(ratio||f[8]))','list.map(f=>h*ratio23(f,ratio))')
rep('id=[w,h,mode,style,el.box,state]', 'id=[shape23(key),w,h,mode,style,el.box,state]')
rep("if(active&&el.f[12]&&(look.active||currentFx.type!=='off'))","""const layeredSticker=el.f[12]&&look.finish==='sticker'&&look.tone==='original'&&currentFx.type==='off';
    if(layeredSticker)ready=styleFlag(ready.replace(' transform="translate(0 0)"',''),w,h,key);
    if(active&&el.f[12]&&!layeredSticker&&(look.active||currentFx.type!=='off'))""")
rep("const boundary=doc.getElementById(base.getAttribute('clip-path').slice(5,-1)).querySelector('path').getAttribute('d');","const boundary=basicPath(doc.getElementById(base.getAttribute('clip-path').slice(5,-1)).firstElementChild);")
rep('</style></html>',"""#objectShapes23{width:100%;margin:8px 0}#shapes23{width:min(760px,94vw);max-width:94vw;max-height:90dvh;padding:16px}#shapes23 .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:6px;max-height:45dvh;overflow:auto;margin:10px 0}#shapes23 .grid label{border:1px solid var(--line);border-radius:8px;padding:6px;overflow-wrap:anywhere;cursor:pointer}#shapes23 .grid img{width:44px;height:40px;object-fit:contain}#shapes23 small{display:block}#shapes23 .bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}#shapes23 select{width:auto;margin:0}#shapes23 input[type=search]{padding:7px;min-width:0;flex:1}#shapes23>label{margin:10px 0}#shapes23 [role=status]{margin-top:6px}</style></html>""")
p.write_text(s)
