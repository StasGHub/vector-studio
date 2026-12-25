change("['stamp','Почтовая марка']", "['stamp','Почтовая марка'],['pentagon','Пятиугольник',1],['tag','Бирка'],['arch','Арка'],['ticket','Билет'],['cross','Крест',1],['kite','Воздушный змей',1]")
change(" if(id==='stamp'){", """ if(id==='pentagon')return poly([[.5,0],[1,.38],[.82,1],[.18,1],[0,.38]]);
 if(id==='tag')return poly([[0,.5],[.23,0],[1,0],[1,1],[.23,1]]);
 if(id==='kite')return poly([[.5,0],[1,.35],[.5,1],[0,.35]]);
 if(id==='cross')return poly([[.32,0],[.68,0],[.68,.32],[1,.32],[1,.68],[.68,.68],[.68,1],[.32,1],[.32,.68],[0,.68],[0,.32],[.32,.32]]);
 if(id==='arch')return path('M',0,h,'V',h*.5,'A',w*.5,h*.5,0,0,1,w,h*.5,'V',h,'Z');
 if(id==='ticket')return poly([[0,0],[1,0],[1,.35],[.94,.5],[1,.65],[1,1],[0,1],[0,.65],[.06,.5],[0,.35]]);
 if(id==='stamp'){""")
change("['iso','Изометрия']","['iso','Изометрия'],['bulge','Вздутие'],['pinch','Сжатие'],['arc','Дуга']")
change("   case 'iso':", """   case 'bulge':case 'pinch':{const s=(type==='bulge'?1:-1)*q*.26*sin(pi*x)*sin(pi*y);X+=(x-.5)*s;Y+=(y-.5)*s;break}
   case 'arc':Y+=q*.28*(1-sin(pi*x)-y);break;
   case 'iso':""")
change("async function activate20(name,entries,signal){",part('shape.js')+"\nasync function activate20(name,entries,signal){")
change("imported20.set(id,record);menus14(id);","imported20.set(id,record);autoShapes35(record);menus14(id);")
change("else mode=mask&&!active20()?'cover':'contain';","else if(active20()){art=smart35(f,w,h,mask);mode='stretch'}else mode=mask?'cover':'contain';")
change("const l=(w-sw)/2,t=(h-sh)/2;", "const l=(w-sw)*({left:0,right:1}[$('align35')?.value]??.5),t=(h-sh)/2;")
change("id=[shape23(key),w,h,mode", "id=[JSON.stringify(overrides35.get(key)||{}),$('align35')?.value,shape23(key),w,h,mode")
change("const layeredSticker=el.f[12]", "const localFx=overrides35.get(key)?.type?{type:overrides35.get(key).type,power:overrides35.get(key).power,reverse:currentFx.reverse}:currentFx;\n    const layeredSticker=el.f[12]")
change("if(active&&!el.f[12]){","if((active||localFx.type!=='off')&&!el.f[12]){")
change("currentFx.type==='off'?{type:'expand'}:currentFx;", "localFx.type==='off'?{type:'expand'}:localFx;")
change("if(maskId){\n     el.beforeBrush", "if(overrides35.get(key)?.sticker)ready=await sticker35(ready,el);\n    if(maskId){\n     el.beforeBrush")
change("return id?(id==='triangle'&&active20()?f[8]:fixed23.get(id)||f[8])", "return id?(active20()&&/ISO[\\s_-]*7010/i.test(active20().name+' '+f[1])?1:fixed23.get(id)||f[8])")
change("im.loading='lazy';im.src=images.get(code);", "im.loading='lazy';im.src=images.get(code);")
change("const align=document.createElement('select');", """const formatPanel=document.createElement('fieldset');formatPanel.innerHTML='<legend>Форматы</legend>';const formats=document.createElement('select');formats.setAttribute('aria-label','Формат объекта');
 for(const [v,t] of [['0','Оригинал'],['3:2','3:2'],['2:1','2:1'],['4:3','4:3'],['16:9','16:9'],['1:1','1:1'],['circle','Круг'],['square','Квадрат'],['triangle','Треугольник'],['stamp','Марка'],['custom','Свой']])formats.add(new Option(t,v));
 $('shapeName').before(formatPanel);formatPanel.append(formats);formats.onchange=()=>{const v=formats.value;if(['circle','square','triangle','stamp'].includes(v))$('shape').value=v;else{$('shape').value='rect';if(!Array.from($('ratio').options,o=>o.value).includes(v))$('ratio').add(new Option(v,v));$('ratio').value=v}render()};
 const align=document.createElement('select');""")
change("if(active&&el.f[12]&&!layeredSticker&&(look.active||currentFx.type!=='off'))throw Error('Для этого сложного SVG отключи деформацию и стилизацию контуров');","""const normalizeComplex=el.f[12]&&!layeredSticker&&(look.active||localFx.type!=='off');
    if(normalizeComplex){
     const normalized=await cutObject34({...el,ready},{prepare:true});
     const root=new DOMParser().parseFromString(svg(w,h,normalized),'image/svg+xml').documentElement.firstElementChild;
     const label=root.querySelector('[id="label_'+key+'"]'),defs=root.querySelector('defs');label?.remove();defs?.remove();
     const boundary=shapeMask(w,h,key)||'M0 0H'+w+'V'+h+'H0Z';
     ready='<g id="flag_'+key+'"><defs>'+(defs?.innerHTML||'')+'<clipPath id="bounds_'+key+'"><path d="'+boundary+'"/></clipPath></defs><g clip-path="url(#bounds_'+key+')">'+root.innerHTML+'</g>'+(label?new XMLSerializer().serializeToString(label):'')+'</g>'
    }""")
change("if((active||localFx.type!=='off')&&!el.f[12])", "if((active||localFx.type!=='off')&&(!el.f[12]||normalizeComplex))")
change("const pad=Math.min(contentW,contentH)*.035,frameW=x1-x0+2*pad,frameH=y1-y0+2*pad;", """const pad=Math.min(contentW,contentH)*.035;let frameW=x1-x0+2*pad,frameH=y1-y0+2*pad;
 if(active20()&&/ISO[\\s_-]*7010/i.test(active20().name+' '+el.f[1]))frameW=frameH=Math.max(frameW,frameH);""")
