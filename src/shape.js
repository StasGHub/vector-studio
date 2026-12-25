const overrides35=new Map(),smartCache35=new Map();
function autoShapes35(set){
 const map=new Map();for(const f of set.rows){const text=(set.name+' '+f[1]+' '+f[13]).toUpperCase();if(!/ISO[\s_-]*7010/.test(text))continue;
 const code=text.match(/\b([WPEMF])\s?\d{3}\b/)?.[1];if(code)map.set(f[0],code==='W'?'triangle':['M','P'].includes(code)?'circle':'square')}
 if(map.size)assignments23.set(set.id,map)
}
function smart35(f,w,h,mask){
 const key=[f[0],w,h,shape23(f[0])].join('/');if(smartCache35.has(key))return smartCache35.get(key);
 const [, ,,,x,y,u,v,,art]=f,root=new DOMParser().parseFromString(svg(u,v,art),'image/svg+xml').documentElement;
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-100000px;visibility:hidden';document.body.append(host);host.append(root);
 try{const layers=root.firstElementChild,fit=Math.min(w/u,h/v),scale=mask? .76:1;
 function visit(n){if(n.closest('defs,clipPath,mask')||!n.getBBox)return;const b=n.getBBox(),m=n.getCTM(),p1=new DOMPoint(b.x,b.y).matrixTransform(m),p2=new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m);
 const edge=Math.min(p1.x,p2.x)<=x+u*.015||Math.max(p1.x,p2.x)>=x+u*.985||Math.min(p1.y,p2.y)<=y+v*.015||Math.max(p1.y,p2.y)>=y+v*.985;
 if(edge){if(n.localName==='g')Array.from(n.children).forEach(visit);return}
 const cx=(p1.x+p2.x)/2,cy=(p1.y+p2.y)/2,ax=fit/(w/u)*scale,ay=fit/(h/v)*scale,tx=mask?(x+u*.5-cx)*.23:0,ty=mask?(y+v*(shape23(f[0])==='triangle'?.63:.5)-cy)*.23:0;
 const parent=n.parentNode.getCTM(),local=parent.inverse().multiply(new DOMMatrix().translate(cx+tx,cy+ty).scale(ax,ay).translate(-cx,-cy)).multiply(parent);
 n.setAttribute('transform','matrix('+[local.a,local.b,local.c,local.d,local.e,local.f].join(' ')+') '+(n.getAttribute('transform')||''))}
 Array.from(layers.children).forEach(visit);const result=new XMLSerializer().serializeToString(layers);if(smartCache35.size>80)smartCache35.clear();smartCache35.set(key,result);return result
 }finally{host.remove()}
}
async function sticker35(ready,el){
 const art=new DOMParser().parseFromString(svg(el.w,el.box,ready),'image/svg+xml');art.getElementById('label_'+el.f[0])?.remove();
 const bare=new XMLSerializer().serializeToString(art.documentElement.firstElementChild),cut=await cutObject34({...el,ready:bare});
 const group=new DOMParser().parseFromString(svg(el.w,el.h,cut),'image/svg+xml'),paths=Array.from(group.querySelectorAll('path'),n=>'<path d="'+n.getAttribute('d')+'" fill-rule="'+(n.getAttribute('fill-rule')||'nonzero')+'"/>');
 const skeleton=new DOMParser().parseFromString(svg(el.w,el.box,ready),'image/svg+xml').documentElement.firstElementChild;
 const label=skeleton.querySelector('[id="label_'+el.f[0]+'"]');label?.remove();const content=skeleton.innerHTML;
 const stroke=Math.min(el.w,el.h)*.045,k=Math.min(el.w/(el.w+stroke),el.h/(el.h+stroke));
 return '<g id="flag_'+el.f[0]+'"><g transform="translate('+((1-k)*el.w/2)+' '+((1-k)*el.h/2)+') scale('+k+')"><g fill="white" stroke="white" stroke-linejoin="round" stroke-width="'+stroke+'">'+paths.join('')+'</g>'+content+'</g>'+(label?new XMLSerializer().serializeToString(label):'')+'</g>'

}
document.addEventListener('DOMContentLoaded',()=>{
 const align=document.createElement('select');align.id='align35';for(const [v,t] of [['center','Центр'],['left','Слева'],['right','Справа']])align.add(new Option(t,v));$('mode').after(align);
 const dlg=$('shapes23'),bar=dlg.querySelector('[data-apply]').parentNode,fx=document.createElement('select'),power=document.createElement('input'),stick=document.createElement('input');
 fx.add(new Option('Общая деформация',''));for(const [v,t] of effects)fx.add(new Option(t,v));power.type='number';power.min=0;power.max=100;power.value=70;stick.type='checkbox';
 const button=document.createElement('button');button.textContent='Применить эффекты к отмеченным';const label=document.createElement('label');label.append(stick,' Наклейка по силуэту');
 bar.after(label,fx,power,button);button.onclick=()=>{const rows=select14(set14.value);for(const n of dlg.querySelectorAll('.grid label'))if(n.querySelector('input')?.checked){const text=n.querySelector('span')?.textContent,f=rows.find(f=>text===f[1]||text?.startsWith(f[1]+' ·'));if(f)overrides35.set(f[0],{type:fx.value,power:Math.min(100,Math.max(0,+power.value)),sticker:stick.checked})}render()}
});
