import {DOMParser,Element} from './xml.mjs?v=35sSTAGE';
const svgNS='http://www.w3.org/2000/svg',xlinkNS='http://www.w3.org/1999/xlink';
const svg=(w,h,body)=>'<svg xmlns="'+svgNS+'" xmlns:xlink="'+xlinkNS+'" width="'+w+'" height="'+h+'">'+body+'</svg>';
class XMLSerializer{serializeToString(n){return n.toString()}}
const pigment=new OffscreenCanvas(1,1).getContext('2d'),document={createElement:()=>new OffscreenCanvas(1,1)},colorMemo=new Map();
const CSS={supports:(_,s)=>{pigment.fillStyle='#123456';pigment.fillStyle=s;const a=pigment.fillStyle;pigment.fillStyle='#654321';pigment.fillStyle=s;return a===pigment.fillStyle}};
function transform35(s){
 let m=new DOMMatrix();for(const [,kind,raw] of (s||'').matchAll(/(translate|scale|rotate|skewX|skewY|matrix)\s*\(([^)]*)\)/g)){
 const [a,b,c,d,e,f]=raw.match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi).map(Number);
 if(kind==='matrix')m=m.multiply(new DOMMatrix([a,b,c,d,e,f]));else if(kind==='translate')m=m.translate(a,b||0);else if(kind==='scale')m=m.scale(a,b??a);else if(kind==='rotate')m=m.translate(b||0,c||0).rotate(a).translate(-(b||0),-(c||0));else if(kind==='skewX')m=m.skewX(a);else m=m.skewY(a)
 }return m
}
Object.defineProperty(Element.prototype,'transform',{get(){const value=this.getAttribute('transform');return {baseVal:{consolidate:()=>value?{matrix:transform35(value)}:null}}}});
let look,currentFx,shape;const shape23=()=>shape,fmt=n=>+n.toFixed(6);
self.onmessage=({data})=>{
 const {id,xml,w,h,fx,style,code,neon}=data;look=data.look;currentFx=fx||{type:'off'};shape=data.shape;
 try{
 let result=fx?bendArtwork(xml,w,h,fx,code):xml;
 if(style)result=styleFlag(result,w,h,code);
 if(neon){const root=new DOMParser().parseFromString(svg(w,h,result),'image/svg+xml').documentElement.firstElementChild;const label=root.querySelector('[id="label_'+code+'"]');label?.remove();result='<g id="flag_'+code+'">'+neonArt29(root.innerHTML,w,h,neon,code)+(label?.toString()||'')+'</g>'}
 self.postMessage({id,result})
 }catch(e){self.postMessage({id,error:e.message})}
};
