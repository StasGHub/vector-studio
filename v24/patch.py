from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
rep('<small>23.0</small>','<small>24.0</small>')
a=s.index(" if(!flag)throw Error(el.f[1]");b=s.index(' return flag',a)
s=s[:a]+""" if(!flag){
  // Keep the rendered vector, including its local definitions and label.
  const doc=new DOMParser().parseFromString(svg(el.w,el.h,el.ready),'image/svg+xml');
  const root=doc.documentElement.firstElementChild;
  if(doc.querySelector('parsererror,image,feImage')||root?.id!=='flag_'+el.f[0])throw Error(el.f[1]+' · Некорректный вектор предпросмотра');
  const points=[...root.querySelectorAll('path')].reduce((sum,n)=>sum+(n.getAttribute('d')?.match(/[mlhvcsqta]/ig)?.length||0),0);
  return {result:el.ready,previewFallback:true,merged:false,limited:true,stats:{fixed:record9(),masks:0,joins:0,before:points,after:points}}
 }
"""+s[b:]
rep("function positioned(str,x,y){return str.replace('<g ','<g transform=\"translate('+x+' '+y+')\" ')}","function positioned(str,x,y){return '<g transform=\"translate('+x+' '+y+')\">'+str+'</g>'}")
rep("let kept=0;","let kept=0;const preserved=[];")
rep("if(!flag.merged)simple.push(code);","if(flag.previewFallback)preserved.push(el.f[1]);else if(!flag.merged)simple.push(code);")
rep("filename=filename.replace(/\\.svg$/,kept?'-masked.svg':'-clean.svg');","""if(preserved.length)info.textContent+=' Из предпросмотра без очистки: '+preserved.length+' ('+preserved.slice(0,6).join(', ')+(preserved.length>6?'…':'')+').';
  filename=filename.replace(/\\.svg$/,preserved.length?'-mixed.svg':kept?'-masked.svg':'-clean.svg');""")
rep("fallback:'Щадящий режим'", "fallback:'Щадящий режим',preview:'Сохранено из предпросмотра'")
rep("if(!a.merged||a.limited)row.left.fallback++","if(a.previewFallback)row.left.preview++;else if(!a.merged||a.limited)row.left.fallback++")
p.write_text(s)
