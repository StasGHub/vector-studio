# Use the same opaque paint geometry for export and preview.
p=a/'cut-worker.js';t=p.read_text()
t=t.replace(" function gradient(n,value,m,box){",part('flatten.js')+"\n function gradient(n,value,m,box){")
t=t.replace("defs.append(grad);paints.set", "if(el.gradients)defs.append(grad);gradientNodes.set('url(#'+grad.id+')',grad);paints.set")
t=t.replace("list=packedList(list);","list=packedList(flattened(list));")
# A leaf opacity is its paint alpha. Preserve group opacity semantics for multi-paint groups.
t=t.replace("const container=n.id==='label_'+el.f[0]||opacity!==1;", "const leaf=!['g','use'].includes(n.localName)&&style.stroke==='none';const container=n.id==='label_'+el.f[0]||opacity!==1&&!leaf;")
t=t.replace("Number(style[k+'-opacity']))","Number(style[k+'-opacity'])*(leaf?opacity:1))")
transform=part('paint-worker.js').split('function transform35(s){')[1].split("Object.defineProperty")[0]
p.write_text(t+'\nfunction transform35(s){'+transform)
change('const tree=snapshot35(el);',"const tree=snapshot35(el),gradients=!!$('gradient35')?.checked;")
change('tree,ordered,custom,w:el.w','tree,ordered,custom,gradients,w:el.w')
change('el.w,h,el.ready,custom]',"el.w,h,el.ready,custom,!!$('gradient35')?.checked]")
change('state=JSON.stringify([drawing,glass,geometry', "state=JSON.stringify([!!$('gradient35')?.checked,drawing,glass,geometry")
change('const url=URL.createObjectURL(blob(svg(w,box,drawing.power?ready:glassFlag(el,ready))));',"""if(/<(?:linearGradient|radialGradient)\\b|(?:fill-opacity|stroke-opacity|opacity)=["'](?:0?\\.\\d+)/.test(ready)){
     ready=await cutObject34({...el,ready},{prepare:true});
    }
    if(generation!==paintNumber)return false;
    const url=URL.createObjectURL(blob(svg(w,box,drawing.power?ready:glassFlag(el,ready))));""")
t=p.read_text().replace("const cp=attr(n,'clip-path');if(cp&&cp!=='none')", """const cp=attr(n,'clip-path'),defer=n.localName==='g'&&/^url\\(#brush_/.test(cp)&&!hasAlphaGroup(n);
  if(!defer&&cp&&cp!=='none')""")
t=t.replace("const out=container?[]:list;","const out=container||defer?[]:list;")
t=t.replace("  if(container&&out.length){","""  if(defer){const texture=clipFor(n,cp,m);for(const a of packedList(out)){const p=op(a.p,texture,'INTERSECT');emit(list,p,a.key,a.alpha)}return}
  if(container&&out.length){""")
t=t.replace(" const defaults={fill:", """ function hasAlphaGroup(n){if(n.hasAttribute('opacity')||n.id?.startsWith('label_'))return true;return n.children.some(hasAlphaGroup)}
 const defaults={fill:""")
p.write_text(t)
change("let ready=group({...el,x:0,y:0});","status.textContent='Обработка · '+(j+1)+' / '+pending.length+' · '+el.f[1];\n    let ready=group({...el,x:0,y:0});")
