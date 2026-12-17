// Organize only the export copy. The editor and its geometry audit keep their own IDs.
function organizeLayers30(source,entries){
 const doc=new DOMParser().parseFromString(source,'image/svg+xml'),root=doc.documentElement;
 if(root.localName!=='svg')throw Error('Не удалось подготовить слои SVG');
 const editorNS='http://www.inkscape.org/namespaces/inkscape';
 const used=new Set([...root.querySelectorAll('[id]')].map(n=>n.id));
 const refs=new Set();
 for(const m of source.matchAll(/(?:url\(\s*['"]?#|(?:xlink:)?href=["']#)([^)"'\s]+)/g))refs.add(m[1]);
 const keep=new Set(),counts=new Map();
 function label(node,name){
  node.setAttribute('data-name',name);
  node.setAttributeNS(editorNS,'inkscape:label',name);
  if(!refs.has(node.id)){
   const base=name.normalize('NFC').replace(/[^\p{L}\p{N}_.-]+/gu,'_').replace(/^([^\p{L}_])/u,'_$1')||'Object';
   let id=base,n=1;while(used.has(id))id=base+'_'+(++n);
   node.id=id;used.add(id)
  }
  keep.add(node)
 }
 function objectName(el){
  const name=String(el.f[1]).replace(/\.svg$/i,'').replace(/_/g,' ').trim()||'Object';
  const n=(counts.get(name)||0)+1;counts.set(name,n);
  return n===1?name:name+' ('+n+')'
 }
 const groups=[...root.querySelectorAll('g')];
 const objects=new Map(entries.map(el=>[el.f[0],el]));
 for(const g of groups){
  const id=g.id.replace(/^icon\d+_/,'');
  if(id.startsWith('flag_')&&objects.has(id.slice(5))){
   const name=objectName(objects.get(id.slice(5)));label(g,name);
   let title=[...g.children].find(n=>n.localName==='title');
   if(!title){title=doc.createElementNS(svgNS,'title');g.prepend(title)}
   title.textContent=name
  }else if(id.startsWith('label_')&&objects.has(id.slice(6)))label(g,'Caption');
  else if(g.hasAttribute('data-source-name')){label(g,g.getAttribute('data-source-name'));g.removeAttribute('data-source-name')}
 }
 const regions=groups.filter(g=>g.id.startsWith('Region_'));
 if(regions.length>1)for(const g of regions)label(g,g.id.slice(7).replace(/_/g,' '));
 for(const container of [...regions,doc.getElementById('Composition')].filter(Boolean)){
  const decorations=[...container.children].filter(n=>['path','rect','text'].includes(n.localName));
  if(decorations.length){
   const header=doc.createElementNS(svgNS,'g');decorations[0].before(header);
   for(const n of decorations)header.append(n);label(header,'Layout')
  }
 }
 for(const node of root.querySelectorAll('[id]')){
  if(!refs.has(node.id)&&/^I[0-9a-f]{32}_\d+d\d+$/i.test(node.id)&&!keep.has(node))node.removeAttribute('id')
 }
 const bg=doc.getElementById('Artboard_background');
 if(bg)bg.setAttribute('data-name','Background');
 // A transform-only wrapper can be distributed over its children. Compositing,
 // clipping and referenced groups must retain their original coordinate system.
 for(const g of groups.reverse()){
  if(keep.has(g)||refs.has(g.id)||g.closest('defs,clipPath,mask,filter,pattern,symbol,marker'))continue;
  g.removeAttribute('id');
  const attrs=[...g.attributes].filter(a=>a.namespaceURI!=='http://www.w3.org/2000/xmlns/');
  if(attrs.some(a=>a.name!=='transform')){
   if(g.hasAttribute('clip-path')||g.hasAttribute('mask'))g.setAttribute('data-name','Masked artwork');
   continue
  }
  const matrix=g.getAttribute('transform');
  if(matrix&&[...g.children].some(c=>c.id&&refs.has(c.id)))continue;
  for(const child of [...g.children]){
   if(matrix&&!['defs','metadata','title','desc'].includes(child.localName)){
    child.setAttribute('transform',matrix+(child.hasAttribute('transform')?' '+child.getAttribute('transform'):''))
   }
  }
  g.replaceWith(...g.childNodes)
 }
 return new XMLSerializer().serializeToString(root)
}
