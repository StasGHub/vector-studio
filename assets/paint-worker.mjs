import {DOMParser,Element} from './xml.mjs?v=35s5-afa59a899c';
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

"use strict";var svgpath=(()=>{var S=(t,a)=>()=>{try{return a||t((a={exports:{}}).exports,a),a.exports}catch(e){throw a=0,e}};var T=S((Ct,B)=>{"use strict";var y={a:7,c:6,h:1,l:2,m:2,r:4,q:4,s:4,t:2,v:1,z:0},tt=[5760,6158,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288,65279];function rt(t){return t===10||t===13||t===8232||t===8233||t===32||t===9||t===11||t===12||t===160||t>=5760&&tt.indexOf(t)>=0}function et(t){switch(t|32){case 109:case 122:case 108:case 104:case 118:case 99:case 115:case 113:case 116:case 97:case 114:return!0}return!1}function at(t){return(t|32)===97}function q(t){return t>=48&&t<=57}function it(t){return t>=48&&t<=57||t===43||t===45||t===46}function nt(t){this.index=0,this.path=t,this.max=t.length,this.result=[],this.param=0,this.err="",this.segmentStart=0,this.data=[]}function I(t){for(;t.index<t.max&&rt(t.path.charCodeAt(t.index));)t.index++}function ht(t){var a=t.path.charCodeAt(t.index);if(a===48){t.param=0,t.index++;return}if(a===49){t.param=1,t.index++;return}t.err="SvgPath: arc flag can be 0 or 1 only (at pos "+t.index+")"}function ut(t){var a=t.index,e=a,r=t.max,n=!1,u=!1,i=!1,h=!1,s;if(e>=r){t.err="SvgPath: missed param (at pos "+e+")";return}if(s=t.path.charCodeAt(e),(s===43||s===45)&&(e++,s=e<r?t.path.charCodeAt(e):0),!q(s)&&s!==46){t.err="SvgPath: param should start with 0..9 or `.` (at pos "+e+")";return}if(s!==46){if(n=s===48,e++,u=!0,s=e<r?t.path.charCodeAt(e):0,n&&e<r&&s&&q(s)){t.err="SvgPath: numbers started with `0` such as `09` are illegal (at pos "+a+")";return}for(;e<r&&q(t.path.charCodeAt(e));)e++,u=!0;s=e<r?t.path.charCodeAt(e):0}if(s===46){for(h=!0,e++;q(t.path.charCodeAt(e));)e++,i=!0;s=e<r?t.path.charCodeAt(e):0}if(s===101||s===69){if(h&&!u&&!i){t.err="SvgPath: invalid float exponent (at pos "+e+")";return}if(e++,s=e<r?t.path.charCodeAt(e):0,(s===43||s===45)&&e++,e<r&&q(t.path.charCodeAt(e)))for(;e<r&&q(t.path.charCodeAt(e));)e++;else{t.err="SvgPath: invalid float exponent (at pos "+e+")";return}}t.index=e,t.param=parseFloat(t.path.slice(a,e))+0}function R(t){var a,e;a=t.path[t.segmentStart],e=a.toLowerCase();var r=t.data;if(e==="m"&&r.length>2&&(t.result.push([a,r[0],r[1]]),r=r.slice(2),e="l",a=a==="m"?"l":"L"),e==="r")t.result.push([a].concat(r));else for(;r.length>=y[e]&&(t.result.push([a].concat(r.splice(0,y[e]))),!!y[e]););}function st(t){var a=t.max,e,r,n,u,i;if(t.segmentStart=t.index,e=t.path.charCodeAt(t.index),r=at(e),!et(e)){t.err="SvgPath: bad command "+t.path[t.index]+" (at pos "+t.index+")";return}if(u=y[t.path[t.index].toLowerCase()],t.index++,I(t),t.data=[],!u){R(t);return}for(n=!1;;){for(i=u;i>0;i--){if(r&&(i===3||i===4)?ht(t):ut(t),t.err.length){R(t);return}t.data.push(t.param),I(t),n=!1,t.index<a&&t.path.charCodeAt(t.index)===44&&(t.index++,I(t),n=!0)}if(!n&&(t.index>=t.max||!it(t.path.charCodeAt(t.index))))break}R(t)}B.exports=function(a){var e=new nt(a),r=e.max;for(I(e);e.index<r&&!e.err.length;)st(e);return e.result.length&&("mM".indexOf(e.result[0][0])<0?(e.err="SvgPath: string should start with `M` or `m`",e.result=[]):e.result[0][0]="M"),{err:e.err,segments:e.result}}});var z=S((At,U)=>{"use strict";function ot(t,a){return[t[0]*a[0]+t[2]*a[1],t[1]*a[0]+t[3]*a[1],t[0]*a[2]+t[2]*a[3],t[1]*a[2]+t[3]*a[3],t[0]*a[4]+t[2]*a[5]+t[4],t[1]*a[4]+t[3]*a[5]+t[5]]}function _(){if(!(this instanceof _))return new _;this.queue=[],this.cache=null}_.prototype.matrix=function(t){return t[0]===1&&t[1]===0&&t[2]===0&&t[3]===1&&t[4]===0&&t[5]===0?this:(this.cache=null,this.queue.push(t),this)};_.prototype.translate=function(t,a){return(t!==0||a!==0)&&(this.cache=null,this.queue.push([1,0,0,1,t,a])),this};_.prototype.scale=function(t,a){return(t!==1||a!==1)&&(this.cache=null,this.queue.push([t,0,0,a,0,0])),this};_.prototype.rotate=function(t,a,e){var r,n,u;return t!==0&&(this.translate(a,e),r=t*Math.PI/180,n=Math.cos(r),u=Math.sin(r),this.queue.push([n,u,-u,n,0,0]),this.cache=null,this.translate(-a,-e)),this};_.prototype.skewX=function(t){return t!==0&&(this.cache=null,this.queue.push([1,0,Math.tan(t*Math.PI/180),1,0,0])),this};_.prototype.skewY=function(t){return t!==0&&(this.cache=null,this.queue.push([1,Math.tan(t*Math.PI/180),0,1,0,0])),this};_.prototype.toArray=function(){if(this.cache)return this.cache;if(!this.queue.length)return this.cache=[1,0,0,1,0,0],this.cache;if(this.cache=this.queue[0],this.queue.length===1)return this.cache;for(var t=1;t<this.queue.length;t++)this.cache=ot(this.cache,this.queue[t]);return this.cache};_.prototype.calc=function(t,a,e){var r;return this.queue.length?(this.cache||(this.cache=this.toArray()),r=this.cache,[t*r[0]+a*r[2]+(e?0:r[4]),t*r[1]+a*r[3]+(e?0:r[5])]):[t,a]};U.exports=_});var H=S((St,V)=>{"use strict";var ct=z(),ft={matrix:!0,scale:!0,rotate:!0,translate:!0,skewX:!0,skewY:!0},lt=/\s*(matrix|translate|scale|rotate|skewX|skewY)\s*\(\s*(.+?)\s*\)[\s,]*/,vt=/[\s,]+/;V.exports=function(a){var e=new ct,r,n;return a.split(lt).forEach(function(u){if(u.length){if(typeof ft[u]<"u"){r=u;return}switch(n=u.split(vt).map(function(i){return+i||0}),r){case"matrix":n.length===6&&e.matrix(n);return;case"scale":n.length===1?e.scale(n[0],n[0]):n.length===2&&e.scale(n[0],n[1]);return;case"rotate":n.length===1?e.rotate(n[0],0,0):n.length===3&&e.rotate(n[0],n[1],n[2]);return;case"translate":n.length===1?e.translate(n[0],0):n.length===2&&e.translate(n[0],n[1]);return;case"skewX":n.length===1&&e.skewX(n[0]);return;case"skewY":n.length===1&&e.skewY(n[0]);return}}}),e}});var O=S((qt,K)=>{"use strict";var b=Math.PI*2,pt=Math.pow(Math.sin(Math.PI/2e6),2);function J(t,a,e,r){var n=t*r-a*e<0?-1:1,u=t*e+a*r;return u>1&&(u=1),u<-1&&(u=-1),n*Math.acos(u)}function xt(t,a,e,r,n,u,i,h,s,c){var o=c*(t-e)/2+s*(a-r)/2,f=-s*(t-e)/2+c*(a-r)/2,l=i*i,d=h*h,M=o*o,p=f*f,x=l*d-l*p-d*M;x<0&&(x=0),x/=l*p+d*M,x=Math.sqrt(x)*(n===u?-1:1);var C=x*i/h*f,m=x*-h/i*o,D=c*C-s*m+(t+e)/2,Y=s*C+c*m+(a+r)/2,X=(o-C)/i,g=(f-m)/h,w=(-o-C)/i,P=(-f-m)/h,F=J(1,0,X,g),A=J(X,g,w,P);return u===0&&A>0&&(A-=b),u===1&&A<0&&(A+=b),[D,Y,F,A]}function gt(t,a){var e=1.3333333333333333*Math.tan(a/4),r=Math.cos(t),n=Math.sin(t),u=Math.cos(t+a),i=Math.sin(t+a);return[r,n,r-n*e,n+r*e,u+i*e,i-u*e,u,i]}K.exports=function(a,e,r,n,u,i,h,s,c){var o=Math.sin(c*b/360),f=Math.cos(c*b/360),l=f*(a-r)/2+o*(e-n)/2,d=-o*(a-r)/2+f*(e-n)/2;if(l===0&&d===0)return[];if(h===0||s===0)return[];h=Math.abs(h),s=Math.abs(s);var M=l*l/(h*h)+d*d/(s*s);if(M>1&&(h*=Math.sqrt(M),s*=Math.sqrt(M)),!u&&M<pt)return[];var p=xt(a,e,r,n,u,i,h,s,o,f),x=[],C=p[2],m=p[3],D=Math.max(Math.ceil(Math.abs(m)/(b/4)),1);m/=D;for(var Y=0;Y<D;Y++)x.push(gt(C,m)),C+=m;var X=x[x.length-1];return x.map(function(g){for(var w=0;w<g.length;w+=2){var P=g[w+0],F=g[w+1];P*=h,F*=s;var A=f*P-o*F,$=o*P+f*F;g[w+0]=A+p[0],g[w+1]=$+p[1]}return g===X&&(g[6]=r,g[7]=n),g})}});var j=S((Pt,Z)=>{"use strict";var L=1e-10,Q=Math.PI/180;function E(t,a,e){if(!(this instanceof E))return new E(t,a,e);this.rx=t,this.ry=a,this.ax=e}E.prototype.transform=function(t){var a=Math.cos(this.ax*Q),e=Math.sin(this.ax*Q),r=[this.rx*(t[0]*a+t[2]*e),this.rx*(t[1]*a+t[3]*e),this.ry*(-t[0]*e+t[2]*a),this.ry*(-t[1]*e+t[3]*a)],n=r[0]*r[0]+r[2]*r[2],u=r[1]*r[1]+r[3]*r[3],i=((r[0]-r[3])*(r[0]-r[3])+(r[2]+r[1])*(r[2]+r[1]))*((r[0]+r[3])*(r[0]+r[3])+(r[2]-r[1])*(r[2]-r[1])),h=(n+u)/2;if(i<L*h)return this.rx=this.ry=Math.sqrt(h),this.ax=0,this;var s=r[0]*r[1]+r[2]*r[3];i=Math.sqrt(i);var c=h+i/2,o=h-i/2;return this.ax=Math.abs(s)<L&&Math.abs(c-u)<L?90:Math.atan(Math.abs(s)>Math.abs(c-u)?(c-n)/s:s/(c-u))*180/Math.PI,this.ax>=0?(this.rx=Math.sqrt(c),this.ry=Math.sqrt(o)):(this.ax+=90,this.rx=Math.sqrt(o),this.ry=Math.sqrt(c)),this};E.prototype.isDegenerate=function(){return this.rx<L*this.ry||this.ry<L*this.rx};Z.exports=E});var G=S((Ft,N)=>{"use strict";var _t=T(),dt=H(),k=z(),Mt=O(),mt=j();function v(t){if(!(this instanceof v))return new v(t);var a=_t(t);this.segments=a.segments,this.err=a.err,this.__stack=[]}v.from=function(t){if(typeof t=="string")return new v(t);if(t instanceof v){var a=new v("");return a.err=t.err,a.segments=t.segments.map(function(e){return e.slice()}),a.__stack=t.__stack.map(function(e){return k().matrix(e.toArray())}),a}throw new Error("SvgPath.from: invalid param type "+t)};v.prototype.__matrix=function(t){var a=this,e;t.queue.length&&this.iterate(function(r,n,u,i){var h,s,c,o;switch(r[0]){case"v":h=t.calc(0,r[1],!0),s=h[0]===0?["v",h[1]]:["l",h[0],h[1]];break;case"V":h=t.calc(u,r[1],!1),s=h[0]===t.calc(u,i,!1)[0]?["V",h[1]]:["L",h[0],h[1]];break;case"h":h=t.calc(r[1],0,!0),s=h[1]===0?["h",h[0]]:["l",h[0],h[1]];break;case"H":h=t.calc(r[1],i,!1),s=h[1]===t.calc(u,i,!1)[1]?["H",h[0]]:["L",h[0],h[1]];break;case"a":case"A":var f=t.toArray(),l=mt(r[1],r[2],r[3]).transform(f);if(f[0]*f[3]-f[1]*f[2]<0&&(r[5]=r[5]?0:1),h=t.calc(r[6],r[7],r[0]==="a"),r[0]==="A"&&r[6]===u&&r[7]===i||r[0]==="a"&&r[6]===0&&r[7]===0){s=[r[0]==="a"?"l":"L",h[0],h[1]];break}l.isDegenerate()?s=[r[0]==="a"?"l":"L",h[0],h[1]]:s=[r[0],l.rx,l.ry,l.ax,r[4],r[5],h[0],h[1]];break;case"m":o=n>0,h=t.calc(r[1],r[2],o),s=["m",h[0],h[1]];break;default:for(c=r[0],s=[c],o=c.toLowerCase()===c,e=1;e<r.length;e+=2)h=t.calc(r[e],r[e+1],o),s.push(h[0],h[1])}a.segments[n]=s},!0)};v.prototype.__evaluateStack=function(){var t,a;if(this.__stack.length){if(this.__stack.length===1){this.__matrix(this.__stack[0]),this.__stack=[];return}for(t=k(),a=this.__stack.length;--a>=0;)t.matrix(this.__stack[a].toArray());this.__matrix(t),this.__stack=[]}};v.prototype.toString=function(){var t="",a="",e=!1;this.__evaluateStack();for(var r=0,n=this.segments.length;r<n;r++){var u=this.segments[r],i=u[0];i!==a||i==="m"||i==="M"?(i==="m"&&a==="z"&&(t+=" "),t+=i,e=!1):e=!0;for(var h=1;h<u.length;h++){var s=u[h];h===1?e&&s>=0&&(t+=" "):s>=0&&(t+=" "),t+=s}a=i}return t};v.prototype.translate=function(t,a){return this.__stack.push(k().translate(t,a||0)),this};v.prototype.scale=function(t,a){return this.__stack.push(k().scale(t,!a&&a!==0?t:a)),this};v.prototype.rotate=function(t,a,e){return this.__stack.push(k().rotate(t,a||0,e||0)),this};v.prototype.skewX=function(t){return this.__stack.push(k().skewX(t)),this};v.prototype.skewY=function(t){return this.__stack.push(k().skewY(t)),this};v.prototype.matrix=function(t){return this.__stack.push(k().matrix(t)),this};v.prototype.transform=function(t){return t.trim()?(this.__stack.push(dt(t)),this):this};v.prototype.round=function(t){var a=0,e=0,r=0,n=0,u;return t=t||0,this.__evaluateStack(),this.segments.forEach(function(i){var h=i[0].toLowerCase()===i[0];switch(i[0]){case"H":case"h":h&&(i[1]+=r),r=i[1]-i[1].toFixed(t),i[1]=+i[1].toFixed(t);return;case"V":case"v":h&&(i[1]+=n),n=i[1]-i[1].toFixed(t),i[1]=+i[1].toFixed(t);return;case"Z":case"z":r=a,n=e;return;case"M":case"m":h&&(i[1]+=r,i[2]+=n),r=i[1]-i[1].toFixed(t),n=i[2]-i[2].toFixed(t),a=r,e=n,i[1]=+i[1].toFixed(t),i[2]=+i[2].toFixed(t);return;case"A":case"a":h&&(i[6]+=r,i[7]+=n),r=i[6]-i[6].toFixed(t),n=i[7]-i[7].toFixed(t),i[1]=+i[1].toFixed(t),i[2]=+i[2].toFixed(t),i[3]=+i[3].toFixed(t+2),i[6]=+i[6].toFixed(t),i[7]=+i[7].toFixed(t);return;default:if(u=i.length,h)for(var s=1;s<u;s++)i[s]+=s%2?r:n;r=i[u-2]-i[u-2].toFixed(t),n=i[u-1]-i[u-1].toFixed(t),i.forEach(function(c,o){o&&(i[o]=+i[o].toFixed(t))});return}}),this};v.prototype.iterate=function(t,a){var e=this.segments,r={},n=!1,u=0,i=0,h=0,s=0,c,o,f;if(a||this.__evaluateStack(),e.forEach(function(l,d){var M=t(l,d,u,i);Array.isArray(M)&&(r[d]=M,n=!0);var p=l[0]===l[0].toLowerCase();switch(l[0]){case"m":case"M":u=l[1]+(p?u:0),i=l[2]+(p?i:0),h=u,s=i;return;case"h":case"H":u=l[1]+(p?u:0);return;case"v":case"V":i=l[1]+(p?i:0);return;case"z":case"Z":u=h,i=s;return;default:u=l[l.length-2]+(p?u:0),i=l[l.length-1]+(p?i:0)}}),!n)return this;for(f=[],c=0;c<e.length;c++)if(typeof r[c]<"u")for(o=0;o<r[c].length;o++)f.push(r[c][o]);else f.push(e[c]);return this.segments=f,this};v.prototype.abs=function(){return this.iterate(function(t,a,e,r){var n=t[0],u=n.toUpperCase(),i;if(n!==u)switch(t[0]=u,n){case"v":t[1]+=r;return;case"a":t[6]+=e,t[7]+=r;return;default:for(i=1;i<t.length;i++)t[i]+=i%2?e:r}},!0),this};v.prototype.rel=function(){return this.iterate(function(t,a,e,r){var n=t[0],u=n.toLowerCase(),i;if(n!==u&&!(a===0&&n==="M"))switch(t[0]=u,n){case"V":t[1]-=r;return;case"A":t[6]-=e,t[7]-=r;return;default:for(i=1;i<t.length;i++)t[i]-=i%2?e:r}},!0),this};v.prototype.unarc=function(){var t=this.segments;return this.iterate(function(a,e,r,n){var u,i,h,s=[],c=a[0],o;return c!=="A"&&c!=="a"?null:(c==="a"?(i=r+a[6],h=n+a[7]):(i=a[6],h=a[7]),u=Mt(r,n,i,h,a[4],a[5],a[1],a[2],a[3]),u.length===0?[[a[0]==="a"?"l":"L",a[6],a[7]]]:(u.forEach(function(f){s.push(["C",f[2],f[3],f[4],f[5],f[6],f[7]])}),e+1<t.length&&(o=t[e+1],o[0]==="S"?t[e+1]=["C",i,h,o[1],o[2],o[3],o[4]]:o[0]==="s"&&(t[e+1]=["c",0,0,o[1],o[2],o[3],o[4]])),s))}),this};v.prototype.unshort=function(){var t=this.segments,a,e,r,n,u;return this.iterate(function(i,h,s,c){var o=i[0],f=o.toUpperCase(),l;h&&(f==="T"?(l=o==="t",r=t[h-1],r[0]==="Q"?(a=r[1]-s,e=r[2]-c):r[0]==="q"?(a=r[1]-r[3],e=r[2]-r[4]):(a=0,e=0),n=-a,u=-e,l||(n+=s,u+=c),t[h]=[l?"q":"Q",n,u,i[1],i[2]]):f==="S"&&(l=o==="s",r=t[h-1],r[0]==="C"?(a=r[3]-s,e=r[4]-c):r[0]==="c"?(a=r[3]-r[5],e=r[4]-r[6]):(a=0,e=0),n=-a,u=-e,l||(n+=s,u+=c),t[h]=[l?"c":"C",n,u,i[1],i[2],i[3],i[4]]))}),this};N.exports=v});var wt=S((bt,W)=>{W.exports=G()});return wt();})();
function deformation({type,power,reverse}){
 const q=power/100,pi=Math.PI,tau=2*pi,sin=Math.sin;
 return (u,v)=>{
  let x=reverse?1-u:u,y=v,X=x,Y=y;
  switch(type){
   case 'gentle':Y+=q*(.088*sin(tau*x)-.18*(y-.5));break;
   case 'classic':X+=q*.024*sin(tau*x);Y+=q*(-.164*sin(tau*x+.26)-.335*(y-.5));break;
   case 'double':Y+=q*(-.116*sin(2*tau*x)-.24*(y-.5));break;
   case 'wind':X+=q*.02*sin(2*tau*x);Y+=q*((.085+.12*x)*sin(3.6*pi*x-.24)-(.26+.166*x)*(y-.5));break;
   case 'flying':Y+=q*x*(.252*sin(tau*x+.93)-.52*(y-.5));break;
   case 'up':Y+=q*(.29*(2*x-1)**2-.29*y);break;
   case 'down':Y+=q*(.29*(1-(2*x-1)**2)-.29*y);break;
   case 's':Y+=q*(.218*Math.tanh(5*(x-.5))-.44*(y-.5));break;
   case 'perspective':{const z=1+.86*q*x;X=x*(1+.86*q)/z;Y=.5+(v-.5)/z;break}
   case 'fold':{const f=x<1/3?3*x:x<2/3?2-3*x:3*x-2;Y+=q*.245*(f-y);X+=q*.058*(f-x);break}
   case 'ribbon':X+=q*(.11*(y-x)+.028*sin(tau*x));Y+=q*(.198*sin(tau*x+.1)-.42*(y-.5));break;
   case 'bulge':case 'pinch':{const s=(type==='bulge'?1:-1)*q*.26*sin(pi*x)*sin(pi*y);X+=(x-.5)*s;Y+=(y-.5)*s;break}
   case 'arc':Y+=q*.28*(1-sin(pi*x)-y);break;
   case 'iso':X+=q*(.34*(y-x));Y+=q*(.5*(1-x-y));break;
  }
  return [reverse?1-X:X,Y];
 }
}

const pathCache=new Map();
function parsed(d){
 if(pathCache.has(d))return pathCache.get(d);
 const source=svgpath(d).abs().unshort().unarc();
 if(source.err)throw Error(source.err.slice(0,110));
 const parts=[];let x=0,y=0,x0=0,y0=0;
 for(const cmd of source.segments){
  const [op,a,b,c,e,f,g]=cmd;
  if(op==='M'){x=x0=a;y=y0=b;parts.push(['M',x,y]);continue}
  let X,Y;
  if(op==='Z'){X=x0;Y=y0}
  else if(op==='C'){X=f;Y=g}
  else if(op==='Q'){X=c;Y=e}
  else if(op==='V'){X=x;Y=a}
  else if(op==='H'){X=a;Y=y}
  else if(op==='L'){X=a;Y=b}
  else throw Error('Unsupported SVG command '+op);
  if(op==='C')parts.push(['C',x,y,a,b,c,e,X,Y]);
  else if(op==='Q')parts.push(['C',x,y,(x+2*a)/3,(y+2*b)/3,(X+2*a)/3,(Y+2*b)/3,X,Y]);
  else if(x!==X||y!==Y)parts.push(['L',x,y,X,Y]);
  if(op==='Z')parts.push(['Z']);
  x=X;y=Y;
 }
 if(pathCache.size>16000)pathCache.clear();
 pathCache.set(d,parts);return parts;
}
function basicPath(el){
 const n=k=>parseFloat(el.getAttribute(k))||0;
 switch(el.localName){
 case 'path':return el.getAttribute('d')||'';
 case 'line':return 'M'+[n('x1'),n('y1')]+'L'+[n('x2'),n('y2')];
 case 'polyline':return 'M'+el.getAttribute('points');
 case 'polygon':return 'M'+el.getAttribute('points')+'Z';
 case 'circle':case 'ellipse':{
   const x=n('cx'),y=n('cy'),a=n('r')||n('rx'),b=n('r')||n('ry');
   return 'M'+[x-a,y]+'A'+[a,b,0,1,0,x+a,y]+'A'+[a,b,0,1,0,x-a,y]+'Z';
 }
 case 'rect':{
   const x=n('x'),y=n('y'),w=n('width'),h=n('height'),r=Math.min(w/2,n('rx')||n('ry')),s=Math.min(h/2,n('ry')||n('rx'));
   if(!r||!s)return 'M'+[x,y]+'h'+w+'v'+h+'h'+(-w)+'Z';
   return 'M'+[x+r,y]+'h'+(w-2*r)+'a'+[r,s,0,0,1,r,s]+'v'+(h-2*s)+'a'+[r,s,0,0,1,-r,s]+'h'+(2*r-w)+'a'+[r,s,0,0,1,-r,-s]+'v'+(2*s-h)+'a'+[r,s,0,0,1,r,-s]+'Z';
 }
 default:return null;
 }
}
// Expand straight stripes so their two edges follow the deformation independently.
function stripeContours(parts,breadth){
 let out='';
 for(const p of parts){
  if(p[0]==='M')continue;
  if(p[0]!=='L')return '';
  const [,a,b,c,d]=p,dx=c-a,dy=d-b,len=Math.hypot(dx,dy);
  if(!len)continue;
  const nx=-dy*breadth/(2*len),ny=dx*breadth/(2*len);
  out+='M'+[a+nx,b+ny,c+nx,d+ny,c-nx,d-ny,a-nx,b-ny]+'Z'
 }
 return out;
}
// Interpolate cubics in flag coordinates, splitting until the residual is small.
function bendPath(parts,m,w,h,warp,kind){
 const inv=m.inverse();
 if(!Number.isFinite(inv.a))return '';
 const uv=(x,y)=>[(m.a*x+m.c*y+m.e)/w,(m.b*x+m.d*y+m.f)/h];
 const num=n=>+n.toFixed(5);
 const xy=([u,v])=>num(inv.a*w*u+inv.c*h*v+inv.e)+' '+num(inv.b*w*u+inv.d*h*v+inv.f);
 let out='';
 const poly=(a,b,c,d,t)=>{let j=1-t;return j*j*j*a+3*j*j*t*b+3*j*t*t*c+t*t*t*d};
 for(const part of parts){
  const [op,x,y,a,b,c,d,e,f]=part;
  if(op==='Z'){out+='Z';continue}
  const A=uv(x,y);
  if(op==='M'){out+='M'+xy(warp(...A));continue}
  const B=uv(a,b),line=op==='L',C=line?null:uv(c,d),D=line?B:uv(e,f);
  const at=line?t=>warp(A[0]+(D[0]-A[0])*t,A[1]+(D[1]-A[1])*t):
   t=>warp(poly(A[0],B[0],C[0],D[0],t),poly(A[1],B[1],C[1],D[1],t));
  const span=line?Math.abs(A[0]-D[0]):Math.max(A[0],B[0],C[0],D[0])-Math.min(A[0],B[0],C[0],D[0]);
  function emit(l,r,start,end,depth){
   const dt=r-l;
   if(line&&(span<1e-10||kind==='iso'||kind==='perspective'||kind==='fold')){out+='L'+xy(end);return}
   const mid=(l+r)/2,half=at(mid);
   const split=()=>{emit(l,mid,start,half,depth+1);emit(mid,r,half,end,depth+1)};
   if(depth<9&&dt*Math.min(span,8)>.20&&['double','wind','ribbon','classic','flying','gentle'].includes(kind)){split();return}
   const p=at(l+dt/3),q=at(l+2*dt/3),s=[],t=[];
   for(let j=0;j<2;j++){
    s[j]=3*p[j]-1.5*q[j]-(5*start[j]-2*end[j])/6;
    t[j]=3*q[j]-1.5*p[j]-(5*end[j]-2*start[j])/6;
   }
   if(depth<11){
    for(const u of [.5,.14645,.85355]){
     const pt=u===.5?half:at(l+u*dt);
     if(Math.abs(poly(start[0],s[0],t[0],end[0],u)-pt[0])>.00020||Math.abs(poly(start[1],s[1],t[1],end[1],u)-pt[1])>.00020){split();return}
    }
   }
   out+='C'+xy(s)+' '+xy(t)+' '+xy(end);
  }
  const stops=[0,1];
  if((kind==='fold'||kind==='pleat')&&span>1e-10&&line){
   for(const x of (kind==="pleat"?[.25,.5,.75]:[1/3,2/3])){const t=(x-A[0])/(D[0]-A[0]);if(t>0&&t<1)stops.push(t)}
   stops.sort((a,b)=>a-b)
  }
  for(let j=1;j<stops.length;j++)emit(stops[j-1],stops[j],at(stops[j-1]),at(stops[j]),0)
 }
 return out;
}
function bendArtwork(xml,w,h,fx,code){
 const doc=new DOMParser().parseFromString(svg(w,h,xml),'image/svg+xml'),root=doc.documentElement.firstElementChild;
 if(!root||doc.querySelector('parsererror'))throw Error(code+' SVG');
 const baseMap=deformation(fx);
 const rawMap=(u,v)=>{
  const [x,y]=baseMap(u,v);
  if(!fx.pleat)return [x,y];
  const t=Math.abs(((x*4%2+2)%2)-1);
  return [x,y+.146*fx.pleat*(t-y)]
 };
 const warp=(u,v)=>{
  if(u>=0&&u<=1)return rawMap(u,v);
  const edge=u<0?0:1,inside=u<0 ? .0001:.9999;
  const a=rawMap(edge,v),b=rawMap(inside,v),k=(u-edge)/(inside-edge);
  return [a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1])];
 };
 const defs=doc.createElementNS(svgNS,'defs');
 const refs=new Map([...root.querySelectorAll('[id]')].map(n=>[n.id,n]));
 let seq=0;
 const omit=new Set(['id','d','x','y','x1','x2','y1','y2','cx','cy','r','rx','ry','height','width','points','href','clip-path','filter','data-paper-data','nodetypes']);
 function attributes(src,dst){
  for(const a of src.attributes)if(!omit.has(a.localName)&&!a.namespaceURI)dst.setAttribute(a.name,a.value)
 }
 function walk(n,parent,base,depth=0){
  if(depth>70)throw Error('SVG recursion '+code);
  const tag=n.localName;
  if(['defs','title','desc','linearGradient','radialGradient','marker','clipPath'].includes(tag))return;
  const local=n.transform?.baseVal.consolidate()?.matrix;
  const m=local?base.multiply(local):base;
  let out;
  if(tag==='use'||tag==='g'){
   out=doc.createElementNS(svgNS,'g');attributes(n,out);
   if(tag==='use'){
    const key=(n.getAttribute('xlink:href')||n.getAttribute('href')||'').slice(1);
    const ref=refs.get(key);if(!ref)throw Error('SVG reference '+key);
    const x=parseFloat(n.getAttribute('x'))||0,y=parseFloat(n.getAttribute('y'))||0;
    const inner=doc.createElementNS(svgNS,'g');
    if(x||y)inner.setAttribute('transform','translate('+x+' '+y+')');
    out.appendChild(inner);walk(ref,inner,m.translate(x,y),depth+1);
   }else for(const child of n.children)walk(child,out,m,depth+1);
  }else{
   const d=basicPath(n);if(!d)return;
   out=doc.createElementNS(svgNS,'path');attributes(n,out);
   let parts=parsed(d);
   const stroke=n.getAttribute('stroke'),width=parseFloat(n.getAttribute('stroke-width')||1);
   if((fx.type!=="expand"||look.tone==='outline')&&stroke&&stroke!=='none'&&width>0&&!n.hasAttribute('stroke-dasharray')&&n.getAttribute('stroke-linecap')!=='round'&&parts.every((seg,j)=>seg[0]==='M'||(seg[0]==='L'&&parts[j-1]?.[0]==='M'))){
    const stripes=stripeContours(parts,width);
    if(stripes){parts=parsed(stripes);out.setAttribute('stroke','none');out.setAttribute('fill',stroke)}
   }
   const bent=fx.type==="expand"?d:bendPath(parts,m,w,h,warp,fx.pleat?'pleat':fx.type);
   if(!bent)return;
   out.setAttribute('d',bent);
  }
  const cp=n.getAttribute('clip-path');
  if(cp&&cp.startsWith('url(#')){
   const old=refs.get(cp.slice(5,-1));
   if(!old)throw Error('Unknown clip '+cp);
   const clip=doc.createElementNS(svgNS,'clipPath'),id='warp_'+code+'_'+seq++;
   clip.setAttribute('id',id);
   for(const child of old.children)walk(child,clip,m,depth+1);
   defs.appendChild(clip);out.setAttribute('clip-path','url(#'+id+')')
  }
  parent.appendChild(out);
 }
 const newRoot=doc.createElementNS(svgNS,'g');
 newRoot.setAttribute('id','flag_'+code);
 const title=root.querySelector('title');if(title)newRoot.appendChild(title.cloneNode(true));
 for(const item of root.querySelectorAll('linearGradient,radialGradient,marker'))defs.appendChild(item.cloneNode(true));
 newRoot.appendChild(defs);
 for(const el of root.children)if(el.id!=='label_'+code)walk(el,newRoot,new DOMMatrix());
 const label=root.querySelector('[id="label_'+code+'"]');
 if(label)newRoot.appendChild(label.cloneNode(true));
 const result=new XMLSerializer().serializeToString(newRoot);
 if(result.includes('NaN')||result.includes('Infinity'))throw Error('Numerical error '+code);
 return result;
}
const swatches10={
 '0057b7':['8fb8eb','3b627b','304757'],'ffd700':['ffdf8c','e8b34f','b4c0c8'],'bc002d':['f598ac','a94335','4c606d'],
 '009246':['91d8b2','467768','738993'],'ce2b37':['f58e84','bf5740','3c5261'],'005293':['89a7d3','304e61','203945'],
 'fecb00':['ffdb87','d5a148','a4b7c2'],'ff0000':['f58990','af4032','455b69'],'ffffff':['fffdf8','f6e5c3','fafcfb']
};
function tint10(c){
 const {tone,a}=look;
 if(!a||!c||/^(none|url|inherit|currentcolor|transparent|var)/i.test(c)||!CSS.supports('color',c))return c;
 const key=tone+a+c;if(colorMemo.has(key))return colorMemo.get(key);
 pigment.fillStyle=c;const hex=pigment.fillStyle.slice(1);
 if(!/^[0-9a-f]{6}$/i.test(hex))return c;
 const rgb=h=>h.match(/../g).map(x=>parseInt(x,16)),src=rgb(hex),[r,g,b]=src,y=.26*r+.65*g+.09*b;
 const pal=swatches10[hex],ix=['pastel','vintage','mono'].indexOf(tone);
 let dst;
 if(pal&&ix>=0)dst=rgb(pal[ix]);
 else if(tone==='pastel')dst=src.map((v,i)=>.46*v+.54*[255,249,243][i]);
 else if(tone==='vintage')dst=src.map((v,i)=>.52*v+.25*y+[47,41,29][i]);
 else if(tone==='mono')dst=[25+.88*y,45+.81*y,55+.77*y];
 else dst=[22,47,54];
 const value='#'+src.map((v,i)=>Math.min(255,Math.max(0,Math.round(v+(dst[i]-v)*a))).toString(16).padStart(2,'0')).join('');
 if(colorMemo.size>50000)colorMemo.clear();colorMemo.set(key,value);return value
}
function styleFlag(xml,w,h,code){
 const doc=new DOMParser().parseFromString(svg(w,h,xml),'image/svg+xml'),root=doc.documentElement.firstElementChild;
 const {tone,a,finish,b}=look,defs=root.querySelector('defs'),base=[...root.children].find(n=>n.hasAttribute('clip-path'));
 const boundary=basicPath(doc.getElementById(base.getAttribute('clip-path').slice(5,-1)).firstElementChild);
 const make=(name,attrs,parent)=>{let n=doc.createElementNS(svgNS,name);for(let k in attrs)n.setAttribute(k,attrs[k]);if(parent)parent.append(n);return n};
 const path=(parent,d,fill,attrs={})=>make('path',{d,fill,...attrs},parent);
 const edge=(parent,fill,stroke,width,x=0,y=0)=>path(parent,boundary,fill,{stroke,'stroke-width':width,'stroke-linejoin':'round',transform:'translate('+x+' '+y+')'});
 const attr=(n,k)=>n.style.getPropertyValue(k)||n.getAttribute(k);
 const set=(n,k,v)=>{n.style.removeProperty(k);n.setAttribute(k,v)};
 const L=Math.min(w,h),ink10='#162f36';
 if(a){
  base.setAttribute('fill','black');
  for(const n of [...base.querySelectorAll('*'),base,...defs.querySelectorAll('stop,marker path')]){
   for(const k of ['fill','stroke','color','stop-color']){
    let col=attr(n,k);if(col)set(n,k,tint10(col))
   }
  }
 }
 if(tone==='outline'){
  const dense=base.querySelectorAll('path').length;
  function trace(n,scale,fill,stroke,opacity,width){
   const m=n.transform?.baseVal.consolidate()?.matrix;if(m)scale*=Math.sqrt(Math.abs(m.a*m.d-m.b*m.c));
   fill=attr(n,'fill')||fill;stroke=attr(n,'stroke')||stroke;opacity=attr(n,'fill-opacity')||opacity;width=attr(n,'stroke-width')||width;
   if(n.localName==='path'&&scale>0){
    const weight=L*(dense>80?.003:dense>20?.008:.026)*a/scale;
    if(fill!=='none'){
     if(a===1)set(n,'fill','none');else set(n,'fill-opacity',Number(opacity)*(1-a));
     if(stroke==='none'){set(n,'stroke',ink10);set(n,'stroke-opacity',a);set(n,'stroke-width',weight);set(n,'stroke-linejoin','round')}
    }
    if(stroke!=='none')set(n,'stroke-width',parseFloat(width)*(1-a)+Math.min(weight,parseFloat(width))*a)
   }else for(const ch of n.children)trace(ch,scale,fill,stroke,opacity,width)
  }
  trace(base,1,'black','none',1,1)
 }
 const frame=make('g',{});base.before(frame);
 let room=0,ox=0,oy=0;
 if(finish==='shadow'){
  const step=L*.132*b;room=step;
  const flat=shape23(code)==='rect'&&currentFx.type==='off'&&base.querySelector('g')&&boundary==='M0,0h'+w+'v'+h+'h-'+w+'Z';
  if(flat)path(frame,'M0 '+h+'l'+step+' '+step+'H'+(w+step)+'V'+step+'L'+w+' 0H0Z','#98aeb3');
  else for(let j=8;j>0;j--)edge(frame,'#98aeb3','#98aeb3',step/6,step*j/8,step*j/8)
 }else if(finish==='sticker'){
  const r=.079*L*b;room=r*2.55;ox=oy=r*1.08;
  edge(frame,'#c1cdd0','#c1cdd0',2*r,.26*r,.44*r);
  edge(frame,'white','white',2*r)
 }else if(finish==='badge'){
  room=.19*L*b;ox=oy=room/2;
  edge(frame,ink10,ink10,.18*L*b);edge(frame,'white','white',.106*L*b);edge(frame,ink10,ink10,.026*L*b)
 }
 if(['paper','enamel','register'].includes(finish)){
  const r=L*.065*b;room=3*r;ox=oy=room/2;
  if(finish==='paper'){
   for(const [shift,color] of [[1,'#916c51'],[.5,'#ceb08a'],[0,'#fff3da']])
    edge(frame,color,color,.8*r,shift*.8*r,shift*r)
  }else if(finish==='enamel'){
   for(const [width,color] of [[2.6,'#765128'],[2.1,'#f6df93'],[1.3,'#c19144'],[.5,'#493a32']])
    edge(frame,color,color,width*r)
  }else{
   edge(frame,'#168e9d','#168e9d',.6*r,-r,-.5*r);
   edge(frame,'#c62f69','#c62f69',.6*r,r,.5*r)
  }
 }
 if(room){
  const k=L/(L+room);
  frame.setAttribute('transform','translate('+((w*(1-k)-room*k)/2+ox*k)+' '+((h*(1-k)-room*k)/2+oy*k)+') scale('+k+')')
 }
 frame.append(base);
 if(tone==='outline')path(base,boundary,'none',{stroke:ink10,'stroke-width':.05*L*a,'stroke-opacity':a,'stroke-linejoin':'round'});
 if(finish==='folded'){
  for(let i=0;i<4;i++)path(base,'M'+(w*i/4)+' 0h'+(w/4)+'V'+h+'h'+(-w/4)+'Z',i%2?'#081d36':'#ffffff',{'fill-opacity':[.13,.26,.05,.17][i]*b})
 }
 if(finish==='screen'){
  const dots=[],step=L/13;
  for(let row=0;row<6;row++){
   const r=step*(row+1)*.055;
   for(let x=(row%2)*step/2;x<w+r;x+=step){
    const y=h-(5.5-row)*step;
    dots.push('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z')
   }
  }
  path(base,dots.join(''),'#19283b',{'fill-opacity':.65*b})
 }
 if(finish==='satin'){
  for(const [x,width,alpha] of [[.04,.2,.34],[.29,.045,.48]]){
   path(base,'M'+w*x+' '+h+'l'+w*.44+' '+(-h)+'h'+w*width+'l'+(-w*.44)+' '+h+'Z','white',{'fill-opacity':alpha*b})
  }
 }
 if(finish==='glossy'){
  // Shade the actual paint instead of compositing transparent highlight overlays.
  const gradients=new Map(),toneCache=new Map();
  function shine(color,amount){
   const target=amount>0?[255,255,255]:[7,30,55];
   return '#'+color.map((v,i)=>Math.round(v+(target[i]-v)*Math.abs(amount)*b).toString(16).padStart(2,'0')).join('')
  }
  function paint(value,m){
   if(!value||value==='none'||!CSS.supports('color',value))return value;
   if(!toneCache.has(value)){
    pigment.fillStyle=value;
    const match=/^#([0-9a-f]{6})$/i.exec(pigment.fillStyle);
    toneCache.set(value,match?match[1].match(/../g).map(v=>parseInt(v,16)):null)
   }
   const rgb=toneCache.get(value);if(!rgb)return value;
   const matrix=m.inverse();if(!Number.isFinite(matrix.a))return value;
   const transform='matrix('+[matrix.a,matrix.b,matrix.c,matrix.d,matrix.e,matrix.f].join(' ')+')';
   const key=rgb.join(',')+transform;
   if(!gradients.has(key)){
    const id='gloss_'+code+'_'+gradients.size;
    const grad=make('linearGradient',{id,gradientUnits:'userSpaceOnUse',x1:w*.46,y1:0,x2:w*.54,y2:h,gradientTransform:transform},defs);
    for(const [offset,amount] of [[0,.69],[.18,.47],[.43,.22],[.444,.20],[.449,.015],[.66,-.035],[1,-.32]])
     make('stop',{offset,'stop-color':shine(rgb,amount)},grad);
    gradients.set(key,'url(#'+id+')')
   }
   return gradients.get(key)
  }
  function shade(node,parent,fill,stroke){
   if(['defs','clipPath','mask','pattern','title','desc'].includes(node.localName))return;
   const local=node.transform?.baseVal.consolidate()?.matrix,m=local?parent.multiply(local):parent;
   fill=attr(node,'fill')||fill;stroke=attr(node,'stroke')||stroke;
   if(basicPath(node)){
    for(const [k,v] of [['fill',fill],['stroke',stroke]]){
     const val=paint(v,m);if(val!==v)set(node,k,val)
    }
   }else for(const child of [...node.children])shade(child,m,fill,stroke)
  }
  shade(base,new DOMMatrix(),'black','none')
 }
 return new XMLSerializer().serializeToString(root)
}

function neonArt29(art,w,h,o,id){
 const doc=new DOMParser().parseFromString(svg(w,h,art),'image/svg+xml');
 const root=doc.documentElement,serializer=new XMLSerializer();
 const make=(name)=>doc.createElementNS(svgNS,name);
 const pigment=document.createElement('canvas').getContext('2d');
 function color(value){
  if(!CSS.supports('color',value)||value==='none'||value==='transparent')return null;
  pigment.fillStyle=value;
  const hex=pigment.fillStyle;
  return /^#[\da-f]{6}$/i.test(hex)?hex.slice(1).match(/../g).map(v=>parseInt(v,16)):null
 }
 const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
 const hex=a=>'#'+a.map(v=>v.toString(16).padStart(2,'0')).join('');
 const tint=color(o.tint),core=mix(tint,[255,255,255],.64);
 const tube=Math.min(w,h)*(.0025+.013*o.width),halo=Math.min(w,h)*.045*o.halo;
 const defs=make('defs');root.prepend(defs);let seq=0;
 function visit(n,m,parent){
  if(['clipPath','mask','filter','pattern','style','title','desc','metadata'].includes(n.localName))return;
  if(n.localName==='defs'){for(const child of [...n.children])visit(child,m,parent);return}
  const t=n.transform?.baseVal?.consolidate()?.matrix;
  if(t)m=m.multiply(t);
  const attr=(key,fallback)=>n.style?.getPropertyValue(key)||n.getAttribute(key)||fallback;
  const state={fill:attr('fill',parent.fill),stroke:attr('stroke',parent.stroke),width:attr('stroke-width',parent.width),rule:attr('fill-rule',parent.rule),fillAlpha:attr('fill-opacity',parent.fillAlpha),strokeAlpha:attr('stroke-opacity',parent.strokeAlpha)};
  const d=basicPath(n);
  if(!d){for(const child of [...n.children])visit(child,m,state);return}
  const solid=color(state.fill),ink=color(state.stroke),line=n.localName==='line'||state.fill==='none'||Number(state.fillAlpha)===0;
  if(line&&(!ink||Number(state.strokeAlpha)===0))return;
  const group=make('g');n.replaceWith(group);group.append(n);
  for(const key of ['id','transform','opacity','clip-path','mask','filter','display','visibility']){
   if(n.hasAttribute(key)){group.setAttribute(key,n.getAttribute(key));n.removeAttribute(key)}
   if(n.style.getPropertyValue(key)){group.style.setProperty(key,n.style.getPropertyValue(key));n.style.removeProperty(key)}
  }
  const scale=Math.sqrt(Math.abs(m.a*m.d-m.b*m.c))||1;
  const base=solid||ink||[68,68,68],dark=mix(base,[7,9,14],.74*o.power);
  if(solid&&!line){n.style.removeProperty('fill');n.setAttribute('fill',hex(dark))}
  const glow=make('g');group.append(glow);
  const alpha=line?state.strokeAlpha:state.fillAlpha;
  if(alpha!=='1')glow.setAttribute('opacity',alpha);
  // Reuse long curves across the glow bands to keep detailed flag sets compact.
  let ref='';
  if(d.length>180){
   const source=make('path');ref='neon_curve_'+prefix+'_'+(++seq);
   while(doc.getElementById(ref))ref+='_';
   source.id=ref;source.setAttribute('d',d);defs.append(source)
  }
  function curve(){
   const node=make(ref?'use':'path');
   if(ref)node.setAttribute('xlink:href','#'+ref);
   else node.setAttribute('d',d);
   return node
  }
  if(!line){
   const clip=make('clipPath'),shape=curve();let key;
   do{key='neon_'+prefix+'_'+(++seq)}while(doc.getElementById(key));
   clip.id=key;shape.setAttribute('clip-rule',state.rule);
   clip.append(shape);defs.append(clip);glow.setAttribute('clip-path','url(#'+key+')')
  }
  const radius=tube/scale,spread=halo/scale;
  const layers=Array.from({length:7},(_,i)=>[radius+spread*2*(1-i/6),.10+.90*(i/6)**1.45]).concat([[radius*.37,1]]);
  for(const [i,[width,amount]] of layers.entries()){
   if(!halo&&i<6)continue;
   const path=curve(),target=i===7?core:tint;
   path.setAttribute('fill','none');
   path.setAttribute('stroke',hex(mix(dark,target,amount*o.power)));
   path.setAttribute('stroke-width',String(line?Math.min(2*width,(parseFloat(state.width)||1)*(1-i*.11)):2*width));
   path.setAttribute('stroke-linejoin','round');path.setAttribute('stroke-linecap',attr('stroke-linecap','round'));
   glow.append(path)
  }
 }
 const prefix=String(id).replace(/[^\w-]/g,'_');
 for(const child of [...root.children])if(child!==defs)visit(child,new DOMMatrix(),{fill:'black',stroke:'none',width:1,rule:'nonzero',fillAlpha:'1',strokeAlpha:'1'});
 return [...root.children].map(n=>serializer.serializeToString(n)).join('')
}

