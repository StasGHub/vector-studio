from pathlib import Path
p=Path('index.html')
s=p.read_text()
def rep(old,new):
 global s
 assert s.count(old)==1, old[:160]
 s=s.replace(old,new)
rep('async function exportSheet(){',Path('v34/cut.js').read_text()+'\nasync function exportSheet(){')
a=s.index('  if(!clean){',s.index('async function exportSheet'))
b=s.index(' }catch(e){if(batch12.running||busy13)',a)
s=s[:a]+'''  $('save').disabled=$('eps').disabled=true;
  const K=await getKit(), map=new Map();
  for(const [i,el] of items.entries()){
   code=el.f[1];
   if(batch12.running)await gate12();
   status.textContent='Вырезание контуров · '+(i+1)+' / '+items.length+' · '+code;
   map.set(el.f[0],await cutObject34(el))
  }
  const content=svg(W,H,assembled(map)),audit=await review9(K,content,null);
  filename=filename.replace(/\\.svg$/,'-cut.svg');
  return finish9(checked9={...audit,clean:true,key,content,file:filename,text:'Маски вырезаны · объектов: '+items.length});
'''+s[b:]
rep("s.flags.map(el=>drawing.power?", "s.flags.map(el=>cleanMap?positioned(cleanMap.get(el.f[0]),el.x,el.y):drawing.power?")
rep('async function iconArt27(el,index){','async function iconArt27(el,index){\n el={...el,ready:await cutObject34(el)};')
rep("if(icons){const result=await iconArt27(el,index);","if(!icons){const cut=await cutObject34(el);const parsed=new DOMParser().parseFromString(svg(w,h,cut),'image/svg+xml');if(!hasCaption)parsed.getElementById('label_'+el.f[0])?.remove();art=new XMLSerializer().serializeToString(parsed.documentElement.firstElementChild)}\n if(icons){const result=await iconArt27(el,index);")
rep('<small>33.0</small>','<small>34.0</small>')
rep('<label><input id="clean" type="checkbox" checked> Очистка при экспорте</label>', '<p>При экспорте обтравки вырезаются, одноцветные детали объединяются.</p><input id="clean" type="checkbox" checked hidden>')
s=s.replace('<option value="keep">Сохранить векторную маску · быстро</option>','')
rep('</style></html>','</style><style>#maskExportRow,#maskKeepHint,#opt9 label:has(#outline9),label:has(#compound135),label:has(#merge135){display:none!important}</style></html>')
rep(" const trimmed=new DOMParser().parseFromString(svg(w,h,art)", " const verifiedArt=art;\n const trimmed=new DOMParser().parseFromString(svg(w,h,art)")
rep("const reference=await sample31(place(original),W,H)", "const reference=await sample31(place(verifiedArt),W,H)")
p.write_text(s)
