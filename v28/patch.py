from pathlib import Path
import json, random, sys
p=Path(sys.argv[1])
s=p.read_text()
def replace(old,new):
    global s
    assert s.count(old)==1,old
    s=s.replace(old,new)
catalog=[]
rect='M0 0H300V180H0Z'
def mask(group,key,title,outline,holes=''):
    catalog.append(dict(id='preset-'+key,name=title,family=group,xml=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180"><path fill="#000" fill-rule="evenodd" d="{outline}{holes}"/></svg>'))
mask('Мазки','bristles','Жёсткая щетина','M4 23L83 14 47 10 246 6 286 11 259 19 297 16 280 39 293 43 270 56 295 54 286 95 269 107 295 103 282 139 297 144 258 156 283 159 88 173 112 166 3 173 17 151 5 148 27 126 2 130 13 86 4 83 22 51 2 54Z','M26 43l85 -9 -67 12ZM166 141l96 -12 -52 12Z')
mask('Мазки','sweep','Дуговой мазок','M3 103Q82 18 240 4L220 13 298 5 266 29 292 22 269 64 287 55 254 100Q130 103 36 171L46 150 8 175 22 142 2 153 22 120Z','M64 103Q106 67 177 46Q106 73 64 103Z')
mask('Мазки','roller','Малярный валик','M5 8L30 11 49 6 81 9 103 5 151 10 182 5 218 8 244 4 294 8 291 44 297 67 292 105 296 132 291 169 260 166 239 173 204 167 173 174 131 169 117 175 85 169 59 173 33 166 5 169 9 138 3 119 8 79 4 58Z','M19 24l5 1 -3 55 -3 6ZM276 94l4 -12 -3 66 -4 8Z')
mask('Трещины','fault','Каменный разлом',rect,'M40 2L95 45 88 61 130 77 124 100 177 127 182 145 224 177 177 148 171 131 117 103 122 81 82 64 90 47Z')
mask('Трещины','lightning','Встречные трещины',rect,'M13 5L63 48 56 64 99 84 93 103 128 121 88 106 93 87 50 66 57 49ZM288 176L245 138 253 115 211 107 222 84 191 63 228 82 217 104 259 112 251 136Z')
mask('Трещины','star','Лучевой скол',rect,'M39 38L106 66 143 83 132 60 119 23 137 59 150 80 196 54 237 38 198 59 155 87 200 103 241 139 198 109 154 94 161 126 151 164 155 127 146 96 99 116 47 125 98 111 139 89 104 71Z')
def slash(x,y,dx,dy,width):
    return f'M{x} {y}l{dx*.48:.1f} {dy*.48-width:.1f} {dx*.52:.1f} {dy*.52+width:.1f} {-dx*.55:.1f} {-dy*.55+width:.1f}Z'
mask('Царапины','claw','След когтей',rect,''.join(slash(x,y,100,-107,3) for x,y in [(44,144),(78,151),(114,152)]))
mask('Царапины','hairline','Тонкие риски',rect,''.join(slash(x,y,dx,dy,1.5) for x,y,dx,dy in [(8,39,121,-20),(101,56,158,-34),(22,89,81,-17),(78,115,177,-31),(175,139,108,-18),(30,163,143,-30)]))
mask('Царапины','scuff','След наждачки',rect,''.join(slash(18+(i*47)%112,21+i*12,70+(i*23)%86,-9,2) for i in range(12)))
def specks(seed,rows,cols,edge=False):
    rng=random.Random(seed); parts=[]
    for j in range(rows):
        for i in range(cols):
            if edge and 0<i<cols-1 and 0<j<rows-1:continue
            x=round((i+rng.uniform(.3,.7))*300/cols);y=round((j+rng.uniform(.3,.7))*180/rows)
            r=rng.randint(2,5)
            parts.append(f'M{x-r} {y}l{r} {-r} {r+2} 1 1 {r} {-r-1} 2Z')
    return ''.join(parts)
mask('Потёртости','fleck','Зерно печати',rect,specks(72,7,12))
mask('Потёртости','rim','Оббитые края','M0 0H42l4 6 13 -6H161l9 9 16 -9H300V51l-9 8 9 11V148l-7 4 7 8V180H221l-10 -6 -14 6H75l-12 -9 -16 9H0V107l7 -8 -7 -9Z',specks(85,6,10,True))
mask('Потёртости','peel','Слезшая краска',rect,'M12 13l26 -6 19 4 -9 5 -14 1 -9 7 -12 -2ZM48 26l12 -6 7 2 -11 6ZM201 146l29 -11 18 2 -7 7 -24 7 -13 9 -14 -2ZM247 131l22 -11 12 2 -10 9 -18 4ZM93 87l21 -6 7 2 -13 7 -16 3Z')
replace('function get135(id){return brushState.list.find', 'const bundledMasks28='+json.dumps(catalog,ensure_ascii=False)+';\nfunction get135(id){return bundledMasks28.find(m=>m.id===id)||brushState.list.find')
replace(" for(const m of list)$('mask135').add(new Option(m.name,m.id))",""" const groups=new Map();
 for(const m of [...bundledMasks28,...list]){
  const family=m.family&&bundledMasks28.includes(m)?m.family:'Мои SVG';
  if(!groups.has(family)){
   const group=document.createElement('optgroup');group.label=family;
   $('mask135').append(group);groups.set(family,group)
  }
  groups.get(family).append(new Option(m.name,m.id))
 }""")
replace(" $('config135').hidden=", " const editable=brushState.list.some(m=>m.id===$('mask135').value);\n $('rename135').disabled=$('delete135').disabled=!editable;\n $('config135').hidden=")
replace("...brushState.list]){","...bundledMasks28,...brushState.list]){")
replace("brushState.list.findIndex(m=>m.id===j.brush)+1","[...brushState.list,...bundledMasks28].findIndex(m=>m.id===j.brush)+1")
replace("['glossy','10 · Глянец']]", """['glossy','10 · Глянец'],['paper','11 · Слои бумаги'],['enamel','12 · Эмалевая окантовка'],['register','13 · Смещение красок'],['screen','14 · Печатный растр'],['satin','15 · Сатиновая лента']]""")
replace("const notes={badge:","const notes={paper:'Три слоя тёплой бумаги под силуэтом.',enamel:'Тонкий золотистый ободок вокруг формы.',register:'Бирюзовый и малиновый оттиски смещены в разные стороны.',screen:'Точки растра нарастают к нижнему краю.',satin:'Две диагональные полосы света проходят по рисунку.',badge:")
replace(" if(room){\n  const k=L/(L+room);",""" if(['paper','enamel','register'].includes(finish)){
  const r=L*.065*b;room=3*r;ox=oy=room/2;
  if(finish==='paper'){
   for(const [shift,color] of [[1,'#916c51'],[.5,'#ceb08a'],[0,'#fff3da']])
    edge(frame,color,color,.8*r,shift*.8*r,shift*r)
  }else if(finish==='enamel'){
   for(const [width,color] of [[2.6,'#765128'],[2.1,'#f6df93'],[1.3,'#c19144'],[.5,'#493a32']])
    edge(frame,color,color,width*r)
  }else{
   edge(frame,'#168e9d','#168e9d',.6*r,-r,-.5*r);
   edge(frame,'#c62f69','#c62f69',.6*r,r,.5*r)
  }
 }
 if(room){
  const k=L/(L+room);""")
replace(" if(finish==='glossy'){\n  function gradient",""" if(finish==='screen'){
  const dots=[],step=L/13;
  for(let row=0;row<6;row++){
   const r=step*(row+1)*.055;
   for(let x=(row%2)*step/2;x<w+r;x+=step){
    const y=h-(5.5-row)*step;
    dots.push('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z')
   }
  }
  path(base,dots.join(''),'#19283b',{'fill-opacity':.65*b})
 }
 if(finish==='satin'){
  for(const [x,width,alpha] of [[.04,.2,.34],[.29,.045,.48]]){
   path(base,'M'+w*x+' '+h+'l'+w*.44+' '+(-h)+'h'+w*width+'l'+(-w*.44)+' '+h+'Z','white',{'fill-opacity':alpha*b})
  }
 }
 if(finish==='glossy'){
  function gradient""")
replace("el.f[12]&&look.finish==='sticker'","el.f[12]&&['sticker','paper','enamel','register','screen','satin'].includes(look.finish)")
replace("const looks={sticker:", "const looks={paper:'layered paper',enamel:'enamel',register:'offset print',screen:'halftone',satin:'satin',sticker:")
replace('<small>27.0</small>','<small>28.0</small>')
p.write_text(s)
