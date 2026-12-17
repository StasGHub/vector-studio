from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
rep('function assembled(cleanMap){',Path('layers.js').read_text()+'\nfunction assembled(cleanMap){')
rep('   info.textContent=record.text;',"""   if(!record.organized){
    record.content=organizeLayers30(record.content,items);
    if(record.bridge)record.bridge=organizeLayers30(record.bridge,items);
    record.organized=true
   }
   info.textContent=record.text;""")
rep("stem+'.svg',svg(w,h,sources+parts.join('\\n'))","stem+'.svg',organizeLayers30(svg(w,h,sources+parts.join('\\n')),entries)")
rep("elements.forEach((el,i)=>{if(el.hasAttribute('id'))ids.set(el.id,code+'d'+i)});","""elements.forEach((el,i)=>{
  if(el.localName==='g'){
   const name=el.getAttribute('data-name')||el.getAttribute('aria-label')||el.querySelector(':scope > title')?.textContent||el.id;
   if(name&&!/^(?:g|group|layer|path|svg|clip|rect|shape|object)[ _-]*[\\d_-]*$/i.test(name)&&!/^I[0-9a-f]{32}/i.test(name))
    el.setAttribute('data-source-name',name.trim().slice(0,100))
  }
  if(el.hasAttribute('id'))ids.set(el.id,code+'d'+i)
 });""")
rep('<small>29.0</small>','<small>30.0</small>')
p.write_text(s)
