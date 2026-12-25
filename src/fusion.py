change("new ResizeObserver(resize)",part('fusion.js')+'\nnew ResizeObserver(resize)')
change("page:obj.page||''}","page:obj.page||'',parents:obj.parents||null}")
change("const base={title,category:8,words:unique26([...words", """const parents=single&&source35(first)?.parents;
 if(parents?.length){title=parents.map(p=>p.name).join(' and ')+' friendship emblem';review=false;words=['friendship',...parents.map(p=>p.name),'cooperation','partnership','unity','combined flags',...words]}
 const base={title,category:8,words:unique26([...words""")
change("art.push('<g transform=\"'+transform", """if(mode==='flying'){
   const key='flutter'+i,withFrame='<g id="flag_'+key+'"><defs><clipPath id="edge_'+key+'"><rect width="'+W+'" height="'+H+'"/></clipPath></defs><g clip-path="url(#edge_'+key+')"><g transform="scale('+W/w+' '+H/h+') translate('+(-x)+' '+(-y)+')">'+content+'</g></g></g>';
   art.push(async()=>'<g transform="'+transform+'">'+await paintJob35(withFrame,W,H,key,{type:'flying',power:68,reverse:i%2===1},false,null)+'</g>');continue
  }
  art.push('<g transform="'+transform""")
change("let body=art.join('');if(['heart','badge'].includes(mode))","let wrap=body=>body;if(['heart','badge'].includes(mode))")
change("body='<g clip-path=\"url(#emblem)\">'+body+'</g>'","wrap=body=>'<g clip-path=\"url(#emblem)\">'+body+'</g>'")
change("read:async()=>svg(W,H,'<defs>'+defs.join('')+'</defs>'+body)","read:async()=>svg(W,H,'<defs>'+defs.join('')+'</defs>'+wrap((await Promise.all(art.map(p=>typeof p==='function'?p():p))).join('')))")
change("files.push({...source35(f),path,name:f[1],code:f[13]||f[0]})", "files.push({...source35(f),path,name:f[1],code:f[13]||f[0],shape35:assigned23(f[0]),geometry35:overrides35.get(f[0]),effect35:perEffect35.get(f[0])})")
change("JSON.stringify({category:active20()?.name||'Vector Studio',files})", "JSON.stringify({category:active20()?.name||'Vector Studio',files,style35:styleState35()})")
change(" let archiveKey='';", " let archiveKey='',archivedStyle=null;")
change("if(files.length===1&&data?.category)","if(archiveKey)archivedStyle=data?.style35;\n  if(files.length===1&&data?.category)")
change("await activate20(name,entries);if(archiveKey)await cached35(archiveKey,active20().id)", """await activate20(name,entries);if(archiveKey){
 const set=active20();set.style35=archivedStyle;
 set.perItem35=entries.map(e=>({shape:e.shape35,fx:e.geometry35,effect:e.effect35}));
 await records20('put',set);applyArchive35(set);await cached35(archiveKey,set.id)
 }""")
change("if(rec){menus14(rec.id);areas14(rec.id);render();", "if(rec){menus14(rec.id);areas14(rec.id);applyArchive35(rec);render();")
change("const modes35=", """function applyArchive35(set){
 if(set.style35)applyStyle35(set.style35);
 const shapesMap=assignments23.get(set.id)||new Map();
 for(const [i,f] of set.rows.entries()){
 const r=set.perItem35?.[i];if(!r)continue;
 if(shapes.some(s=>s[0]===r.shape))shapesMap.set(f[0],r.shape);
 if(r.fx&&typeof r.fx==='object')overrides35.set(f[0],r.fx);
 if(r.effect&&typeof r.effect==='object')perEffect35.set(f[0],r.effect)
 }
 assignments23.set(set.id,shapesMap);areas14(set.id);render()
}
const modes35=""")
change("function smart35(f,w,h,mask){", "function smart35(f,w,h,mask,zone=null){")
change("[f[0],w,h,shape23(f[0])].join('/')", "[f[0],w,h,shape23(f[0]),zone].join('/')")
change("const a=fit", "const a=fit") if 'const a=fit' in s else None
change("fit=Math.min(w/u,h/v),scale=mask? .76:1;", "fit=Math.min(w/u,h/v),scale=zone?zone[2]:mask?.76:1;")
change("tx=mask?(x+u*.5-cx)*.23:0,ty=mask?", "tx=zone?(zone[0]-.5)*u:mask?(x+u*.5-cx)*.23:0,ty=zone?(zone[1]-.5)*v:mask?")
change("if(floating){tx=12", """if(!floating&&!f[10]&&['vertical','horizontal','heart','badge','puzzle','diagonal','sectors','quarters'].includes(mode)){
 const angle=Math.PI*2*(i+.5)/n-Math.PI*.5,zone=mode==='horizontal'?[.5,(i+.5)/n]:mode==='sectors'?[.5+.28*Math.cos(angle),.5+.28*Math.sin(angle)]:mode==='quarters'?[.25+.5*(i%2),.25+.5*Math.floor(i/2)]:[(i+.5)/n,.5];
 content=smart35(f,W,H,true,[...zone,Math.min(.78,1.4/n)])
 }
 if(floating){tx=12""")
change("let wrap=body=>body;", """if(mode==='steps')art.push(async()=>{
  const samples=await Promise.all(rows.map(async f=>{
   const c=document.createElement('canvas');c.width=48;c.height=32;const ctx=c.getContext('2d',{willReadFrequently:true}),im=new Image(),url=URL.createObjectURL(blob('<svg xmlns="'+svgNS+'" xmlns:xlink="'+xlinkNS+'" viewBox="'+f.slice(4,8).join(' ')+'">'+f[9]+'</svg>'));
   try{im.src=url;await im.decode();ctx.drawImage(im,0,0,48,32);return ctx.getImageData(0,0,48,32).data}finally{URL.revokeObjectURL(url)}
  }));const bands=new Map();
  for(let i=1;i<n;i++)for(let row=0;row<12;row++)for(let j=0;j<5;j++){
   const center=(Math.ceil(24*(i/n-.22*row/12+.10)))/24,width=.18/n,xx=center-width/2+width*j/5,yy=row/12;if(xx<0||xx+width/5>1)continue;
   const at=4*(Math.min(31,Math.floor((yy+1/24)*32))*48+Math.min(47,Math.floor((xx+width/10)*48))),v=(j+1)/6;
   if(samples[i-1][at+3]<128||samples[i][at+3]<128)continue;
   const color='#'+[0,1,2].map(k=>Math.round(samples[i-1][at+k]*(1-v)+samples[i][at+k]*v).toString(16).padStart(2,'0')).join('');
   bands.set(color,(bands.get(color)||'')+rect(xx,yy,width/5,1/12))
  }return [...bands].map(([color,d])=>'<path fill="'+color+'" d="'+d+'"/>').join('')
 });
 let wrap=body=>body;""")
