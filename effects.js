function readDrawing(){
 const mode=$('drawMode').value,number=id=>Number($(id).value);
 return {mode,power:mode==='off'?0:number('drawPower')/100,density:number('drawDensity')/100,
  angle:number('drawAngle'),colour:number('drawColour')/100,width:number('drawWidth')/100,
  halo:number('drawHalo')/100,tint:$('drawTint').value};
}
function drawingLayer(art,id,w,h,o){
 if(!o.power)return art;
 const pre='drawing_'+id+'_',size=Math.min(w,h),url=k=>'url(#'+pre+k+')';
 const filter=(k,body)=>'<filter id="'+pre+k+'" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width="'+w+'" height="'+h+'" color-interpolation-filters="sRGB">'+body+'</filter>';
 const use=(attrs='')=>'<use xlink:href="#'+pre+'original" '+attrs+'/>';
 const rect=(fill)=>'<rect width="'+w+'" height="'+h+'" fill="'+fill+'"/>';
 const defs='<g id="'+pre+'original">'+art+'</g>';
 let effects,styled;
 if(o.mode==='pencil'){
  const spacing=size*(.018+.063*(1-o.density)),stroke=spacing*.21;
  effects=filter('paper','<feColorMatrix type="saturate" values="'+o.colour+'"/><feComponentTransfer>'+['R','G','B'].map(c=>'<feFunc'+c+' type="linear" slope=".76" intercept=".21"/>').join('')+'</feComponentTransfer>')+
   filter('graphite','<feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.28 -.55 -.17 0 .96"/><feComposite in2="SourceAlpha" operator="in"/>')+
   '<mask id="'+pre+'tones" maskUnits="userSpaceOnUse" x="0" y="0" width="'+w+'" height="'+h+'">'+use('filter="'+url('graphite')+'"')+'</mask>'+
   '<pattern id="'+pre+'hatch" patternUnits="userSpaceOnUse" width="'+spacing+'" height="'+spacing+'" patternTransform="rotate('+o.angle+')"><path d="M0 0 Q'+spacing/2+' '+stroke*.5+' '+spacing+' 0 M0 '+spacing+' Q'+spacing/2+' '+(spacing+stroke*.5)+' '+spacing+' '+spacing+'" fill="none" stroke="#332e2c" stroke-width="'+stroke+'"/></pattern>';
  styled=use('filter="'+url('paper')+'"')+'<g mask="'+url('tones')+'">'+rect(url('hatch'))+'</g>';
 }else{
  const edge=size*(.0025+.013*o.width),blur=size*(.004+.045*o.halo);
  const bands=['1 0 0 0','0 1 0 0','0 0 1 0','0 0 0 1'];
  const edges=bands.map((channel,i)=>'<feColorMatrix in="SourceGraphic" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  '+channel+' 0" result="band"/><feMorphology in="band" operator="dilate" radius="'+edge+'" result="high"/><feMorphology in="band" operator="erode" radius="'+edge+'" result="low"/><feComposite in="high" in2="low" operator="arithmetic" k2="1" k3="-1" result="e'+i+'"/>').join('');
  effects=filter('light',edges+'<feMerge result="edge"><feMergeNode in="e0"/><feMergeNode in="e1"/><feMergeNode in="e2"/><feMergeNode in="e3"/></feMerge><feFlood flood-color="'+o.tint+'"/><feComposite in2="edge" operator="in" result="tube"/><feGaussianBlur stdDeviation="'+blur+'" result="halo"/><feComponentTransfer><feFuncA type="linear" slope="'+(2+4*o.halo)+'"/></feComponentTransfer><feComposite in2="SourceAlpha" operator="in" result="glow"/><feColorMatrix in="SourceGraphic" type="matrix" values=".26 0 0 0 .025  0 .26 0 0 .029  0 0 .26 0 .045  0 0 0 1 0" result="base"/><feComponentTransfer in="tube"><feFuncR type="linear" slope=".55" intercept=".45"/><feFuncG type="linear" slope=".55" intercept=".45"/><feFuncB type="linear" slope=".55" intercept=".45"/></feComponentTransfer><feComposite in2="SourceAlpha" operator="in" result="core"/><feMerge><feMergeNode in="base"/><feMergeNode in="glow"/><feMergeNode in="core"/></feMerge>');
  styled=use('filter="'+url('light')+'"');
 }
 return '<defs>'+defs+effects+'</defs>'+(o.power<1?use():'')+'<g opacity="'+o.power+'">'+styled+'</g>';
}
