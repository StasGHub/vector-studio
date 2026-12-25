importScripts('pathkit.js?v=35s5-afa59a899c');
const xlinkNS='http://www.w3.org/1999/xlink', pigment=new OffscreenCanvas(1,1).getContext('2d'),pause22=()=>Promise.resolve();
let kit;
const getKit=()=>kit??=fetch('pathkit.wasm?v=35s5-afa59a899c').then(r=>r.arrayBuffer()).then(wasmBinary=>PathKitInit({wasmBinary}));
function validColor(s){pigment.fillStyle='#010203';pigment.fillStyle=s;const a=pigment.fillStyle;pigment.fillStyle='#040506';pigment.fillStyle=s;return a===pigment.fillStyle}
const escapeXML=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
class VNode{
 constructor(tag,attrs={}){this.localName=tag;this.attrs=attrs;this.children=[]}
 get id(){return this.attrs.id} set id(v){this.attrs.id=v}
 getAttribute(k){return this.attrs[k]??null} hasAttribute(k){return Object.hasOwn(this.attrs,k)}
 getAttributeNS(ns,k){return this.getAttribute('xlink:'+k)} hasAttributeNS(ns,k){return this.hasAttribute('xlink:'+k)}
 setAttribute(k,v){this.attrs[k]=v} append(n){this.children.push(n);n.parent=this}
 remove(){this.parent.children=this.parent.children.filter(c=>c!==this)}
 querySelector(k){return this.children.find(c=>c.localName===k)||this.children.map(c=>c.querySelector(k)).find(Boolean)}
 cloneNode(){const n=new VNode(this.localName,{...this.attrs});this.children.forEach(c=>n.append(c.cloneNode()));return n}
 xml(){return '<'+this.localName+Object.entries(this.attrs).map(([k,v])=>' '+k+'="'+escapeXML(v)+'"').join('')+'>'+this.children.map(c=>c.xml()).join('')+'</'+this.localName+'>'}
}
function hydrate(raw){const [tag,attrs,mat,box,children]=raw,n=new VNode(tag,attrs);n.mat=mat;n.box=box;children.forEach(c=>n.append(hydrate(c)));return n}
onmessage=async({data})=>{try{postMessage({id:data.id,result:await cutObject34(data.el)})}catch(e){postMessage({id:data.id,error:e.message})}};

"use strict";var svgpath=(()=>{var S=(t,a)=>()=>{try{return a||t((a={exports:{}}).exports,a),a.exports}catch(e){throw a=0,e}};var T=S((Ct,B)=>{"use strict";var y={a:7,c:6,h:1,l:2,m:2,r:4,q:4,s:4,t:2,v:1,z:0},tt=[5760,6158,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288,65279];function rt(t){return t===10||t===13||t===8232||t===8233||t===32||t===9||t===11||t===12||t===160||t>=5760&&tt.indexOf(t)>=0}function et(t){switch(t|32){case 109:case 122:case 108:case 104:case 118:case 99:case 115:case 113:case 116:case 97:case 114:return!0}return!1}function at(t){return(t|32)===97}function q(t){return t>=48&&t<=57}function it(t){return t>=48&&t<=57||t===43||t===45||t===46}function nt(t){this.index=0,this.path=t,this.max=t.length,this.result=[],this.param=0,this.err="",this.segmentStart=0,this.data=[]}function I(t){for(;t.index<t.max&&rt(t.path.charCodeAt(t.index));)t.index++}function ht(t){var a=t.path.charCodeAt(t.index);if(a===48){t.param=0,t.index++;return}if(a===49){t.param=1,t.index++;return}t.err="SvgPath: arc flag can be 0 or 1 only (at pos "+t.index+")"}function ut(t){var a=t.index,e=a,r=t.max,n=!1,u=!1,i=!1,h=!1,s;if(e>=r){t.err="SvgPath: missed param (at pos "+e+")";return}if(s=t.path.charCodeAt(e),(s===43||s===45)&&(e++,s=e<r?t.path.charCodeAt(e):0),!q(s)&&s!==46){t.err="SvgPath: param should start with 0..9 or `.` (at pos "+e+")";return}if(s!==46){if(n=s===48,e++,u=!0,s=e<r?t.path.charCodeAt(e):0,n&&e<r&&s&&q(s)){t.err="SvgPath: numbers started with `0` such as `09` are illegal (at pos "+a+")";return}for(;e<r&&q(t.path.charCodeAt(e));)e++,u=!0;s=e<r?t.path.charCodeAt(e):0}if(s===46){for(h=!0,e++;q(t.path.charCodeAt(e));)e++,i=!0;s=e<r?t.path.charCodeAt(e):0}if(s===101||s===69){if(h&&!u&&!i){t.err="SvgPath: invalid float exponent (at pos "+e+")";return}if(e++,s=e<r?t.path.charCodeAt(e):0,(s===43||s===45)&&e++,e<r&&q(t.path.charCodeAt(e)))for(;e<r&&q(t.path.charCodeAt(e));)e++;else{t.err="SvgPath: invalid float exponent (at pos "+e+")";return}}t.index=e,t.param=parseFloat(t.path.slice(a,e))+0}function R(t){var a,e;a=t.path[t.segmentStart],e=a.toLowerCase();var r=t.data;if(e==="m"&&r.length>2&&(t.result.push([a,r[0],r[1]]),r=r.slice(2),e="l",a=a==="m"?"l":"L"),e==="r")t.result.push([a].concat(r));else for(;r.length>=y[e]&&(t.result.push([a].concat(r.splice(0,y[e]))),!!y[e]););}function st(t){var a=t.max,e,r,n,u,i;if(t.segmentStart=t.index,e=t.path.charCodeAt(t.index),r=at(e),!et(e)){t.err="SvgPath: bad command "+t.path[t.index]+" (at pos "+t.index+")";return}if(u=y[t.path[t.index].toLowerCase()],t.index++,I(t),t.data=[],!u){R(t);return}for(n=!1;;){for(i=u;i>0;i--){if(r&&(i===3||i===4)?ht(t):ut(t),t.err.length){R(t);return}t.data.push(t.param),I(t),n=!1,t.index<a&&t.path.charCodeAt(t.index)===44&&(t.index++,I(t),n=!0)}if(!n&&(t.index>=t.max||!it(t.path.charCodeAt(t.index))))break}R(t)}B.exports=function(a){var e=new nt(a),r=e.max;for(I(e);e.index<r&&!e.err.length;)st(e);return e.result.length&&("mM".indexOf(e.result[0][0])<0?(e.err="SvgPath: string should start with `M` or `m`",e.result=[]):e.result[0][0]="M"),{err:e.err,segments:e.result}}});var z=S((At,U)=>{"use strict";function ot(t,a){return[t[0]*a[0]+t[2]*a[1],t[1]*a[0]+t[3]*a[1],t[0]*a[2]+t[2]*a[3],t[1]*a[2]+t[3]*a[3],t[0]*a[4]+t[2]*a[5]+t[4],t[1]*a[4]+t[3]*a[5]+t[5]]}function _(){if(!(this instanceof _))return new _;this.queue=[],this.cache=null}_.prototype.matrix=function(t){return t[0]===1&&t[1]===0&&t[2]===0&&t[3]===1&&t[4]===0&&t[5]===0?this:(this.cache=null,this.queue.push(t),this)};_.prototype.translate=function(t,a){return(t!==0||a!==0)&&(this.cache=null,this.queue.push([1,0,0,1,t,a])),this};_.prototype.scale=function(t,a){return(t!==1||a!==1)&&(this.cache=null,this.queue.push([t,0,0,a,0,0])),this};_.prototype.rotate=function(t,a,e){var r,n,u;return t!==0&&(this.translate(a,e),r=t*Math.PI/180,n=Math.cos(r),u=Math.sin(r),this.queue.push([n,u,-u,n,0,0]),this.cache=null,this.translate(-a,-e)),this};_.prototype.skewX=function(t){return t!==0&&(this.cache=null,this.queue.push([1,0,Math.tan(t*Math.PI/180),1,0,0])),this};_.prototype.skewY=function(t){return t!==0&&(this.cache=null,this.queue.push([1,Math.tan(t*Math.PI/180),0,1,0,0])),this};_.prototype.toArray=function(){if(this.cache)return this.cache;if(!this.queue.length)return this.cache=[1,0,0,1,0,0],this.cache;if(this.cache=this.queue[0],this.queue.length===1)return this.cache;for(var t=1;t<this.queue.length;t++)this.cache=ot(this.cache,this.queue[t]);return this.cache};_.prototype.calc=function(t,a,e){var r;return this.queue.length?(this.cache||(this.cache=this.toArray()),r=this.cache,[t*r[0]+a*r[2]+(e?0:r[4]),t*r[1]+a*r[3]+(e?0:r[5])]):[t,a]};U.exports=_});var H=S((St,V)=>{"use strict";var ct=z(),ft={matrix:!0,scale:!0,rotate:!0,translate:!0,skewX:!0,skewY:!0},lt=/\s*(matrix|translate|scale|rotate|skewX|skewY)\s*\(\s*(.+?)\s*\)[\s,]*/,vt=/[\s,]+/;V.exports=function(a){var e=new ct,r,n;return a.split(lt).forEach(function(u){if(u.length){if(typeof ft[u]<"u"){r=u;return}switch(n=u.split(vt).map(function(i){return+i||0}),r){case"matrix":n.length===6&&e.matrix(n);return;case"scale":n.length===1?e.scale(n[0],n[0]):n.length===2&&e.scale(n[0],n[1]);return;case"rotate":n.length===1?e.rotate(n[0],0,0):n.length===3&&e.rotate(n[0],n[1],n[2]);return;case"translate":n.length===1?e.translate(n[0],0):n.length===2&&e.translate(n[0],n[1]);return;case"skewX":n.length===1&&e.skewX(n[0]);return;case"skewY":n.length===1&&e.skewY(n[0]);return}}}),e}});var O=S((qt,K)=>{"use strict";var b=Math.PI*2,pt=Math.pow(Math.sin(Math.PI/2e6),2);function J(t,a,e,r){var n=t*r-a*e<0?-1:1,u=t*e+a*r;return u>1&&(u=1),u<-1&&(u=-1),n*Math.acos(u)}function xt(t,a,e,r,n,u,i,h,s,c){var o=c*(t-e)/2+s*(a-r)/2,f=-s*(t-e)/2+c*(a-r)/2,l=i*i,d=h*h,M=o*o,p=f*f,x=l*d-l*p-d*M;x<0&&(x=0),x/=l*p+d*M,x=Math.sqrt(x)*(n===u?-1:1);var C=x*i/h*f,m=x*-h/i*o,D=c*C-s*m+(t+e)/2,Y=s*C+c*m+(a+r)/2,X=(o-C)/i,g=(f-m)/h,w=(-o-C)/i,P=(-f-m)/h,F=J(1,0,X,g),A=J(X,g,w,P);return u===0&&A>0&&(A-=b),u===1&&A<0&&(A+=b),[D,Y,F,A]}function gt(t,a){var e=1.3333333333333333*Math.tan(a/4),r=Math.cos(t),n=Math.sin(t),u=Math.cos(t+a),i=Math.sin(t+a);return[r,n,r-n*e,n+r*e,u+i*e,i-u*e,u,i]}K.exports=function(a,e,r,n,u,i,h,s,c){var o=Math.sin(c*b/360),f=Math.cos(c*b/360),l=f*(a-r)/2+o*(e-n)/2,d=-o*(a-r)/2+f*(e-n)/2;if(l===0&&d===0)return[];if(h===0||s===0)return[];h=Math.abs(h),s=Math.abs(s);var M=l*l/(h*h)+d*d/(s*s);if(M>1&&(h*=Math.sqrt(M),s*=Math.sqrt(M)),!u&&M<pt)return[];var p=xt(a,e,r,n,u,i,h,s,o,f),x=[],C=p[2],m=p[3],D=Math.max(Math.ceil(Math.abs(m)/(b/4)),1);m/=D;for(var Y=0;Y<D;Y++)x.push(gt(C,m)),C+=m;var X=x[x.length-1];return x.map(function(g){for(var w=0;w<g.length;w+=2){var P=g[w+0],F=g[w+1];P*=h,F*=s;var A=f*P-o*F,$=o*P+f*F;g[w+0]=A+p[0],g[w+1]=$+p[1]}return g===X&&(g[6]=r,g[7]=n),g})}});var j=S((Pt,Z)=>{"use strict";var L=1e-10,Q=Math.PI/180;function E(t,a,e){if(!(this instanceof E))return new E(t,a,e);this.rx=t,this.ry=a,this.ax=e}E.prototype.transform=function(t){var a=Math.cos(this.ax*Q),e=Math.sin(this.ax*Q),r=[this.rx*(t[0]*a+t[2]*e),this.rx*(t[1]*a+t[3]*e),this.ry*(-t[0]*e+t[2]*a),this.ry*(-t[1]*e+t[3]*a)],n=r[0]*r[0]+r[2]*r[2],u=r[1]*r[1]+r[3]*r[3],i=((r[0]-r[3])*(r[0]-r[3])+(r[2]+r[1])*(r[2]+r[1]))*((r[0]+r[3])*(r[0]+r[3])+(r[2]-r[1])*(r[2]-r[1])),h=(n+u)/2;if(i<L*h)return this.rx=this.ry=Math.sqrt(h),this.ax=0,this;var s=r[0]*r[1]+r[2]*r[3];i=Math.sqrt(i);var c=h+i/2,o=h-i/2;return this.ax=Math.abs(s)<L&&Math.abs(c-u)<L?90:Math.atan(Math.abs(s)>Math.abs(c-u)?(c-n)/s:s/(c-u))*180/Math.PI,this.ax>=0?(this.rx=Math.sqrt(c),this.ry=Math.sqrt(o)):(this.ax+=90,this.rx=Math.sqrt(o),this.ry=Math.sqrt(c)),this};E.prototype.isDegenerate=function(){return this.rx<L*this.ry||this.ry<L*this.rx};Z.exports=E});var G=S((Ft,N)=>{"use strict";var _t=T(),dt=H(),k=z(),Mt=O(),mt=j();function v(t){if(!(this instanceof v))return new v(t);var a=_t(t);this.segments=a.segments,this.err=a.err,this.__stack=[]}v.from=function(t){if(typeof t=="string")return new v(t);if(t instanceof v){var a=new v("");return a.err=t.err,a.segments=t.segments.map(function(e){return e.slice()}),a.__stack=t.__stack.map(function(e){return k().matrix(e.toArray())}),a}throw new Error("SvgPath.from: invalid param type "+t)};v.prototype.__matrix=function(t){var a=this,e;t.queue.length&&this.iterate(function(r,n,u,i){var h,s,c,o;switch(r[0]){case"v":h=t.calc(0,r[1],!0),s=h[0]===0?["v",h[1]]:["l",h[0],h[1]];break;case"V":h=t.calc(u,r[1],!1),s=h[0]===t.calc(u,i,!1)[0]?["V",h[1]]:["L",h[0],h[1]];break;case"h":h=t.calc(r[1],0,!0),s=h[1]===0?["h",h[0]]:["l",h[0],h[1]];break;case"H":h=t.calc(r[1],i,!1),s=h[1]===t.calc(u,i,!1)[1]?["H",h[0]]:["L",h[0],h[1]];break;case"a":case"A":var f=t.toArray(),l=mt(r[1],r[2],r[3]).transform(f);if(f[0]*f[3]-f[1]*f[2]<0&&(r[5]=r[5]?0:1),h=t.calc(r[6],r[7],r[0]==="a"),r[0]==="A"&&r[6]===u&&r[7]===i||r[0]==="a"&&r[6]===0&&r[7]===0){s=[r[0]==="a"?"l":"L",h[0],h[1]];break}l.isDegenerate()?s=[r[0]==="a"?"l":"L",h[0],h[1]]:s=[r[0],l.rx,l.ry,l.ax,r[4],r[5],h[0],h[1]];break;case"m":o=n>0,h=t.calc(r[1],r[2],o),s=["m",h[0],h[1]];break;default:for(c=r[0],s=[c],o=c.toLowerCase()===c,e=1;e<r.length;e+=2)h=t.calc(r[e],r[e+1],o),s.push(h[0],h[1])}a.segments[n]=s},!0)};v.prototype.__evaluateStack=function(){var t,a;if(this.__stack.length){if(this.__stack.length===1){this.__matrix(this.__stack[0]),this.__stack=[];return}for(t=k(),a=this.__stack.length;--a>=0;)t.matrix(this.__stack[a].toArray());this.__matrix(t),this.__stack=[]}};v.prototype.toString=function(){var t="",a="",e=!1;this.__evaluateStack();for(var r=0,n=this.segments.length;r<n;r++){var u=this.segments[r],i=u[0];i!==a||i==="m"||i==="M"?(i==="m"&&a==="z"&&(t+=" "),t+=i,e=!1):e=!0;for(var h=1;h<u.length;h++){var s=u[h];h===1?e&&s>=0&&(t+=" "):s>=0&&(t+=" "),t+=s}a=i}return t};v.prototype.translate=function(t,a){return this.__stack.push(k().translate(t,a||0)),this};v.prototype.scale=function(t,a){return this.__stack.push(k().scale(t,!a&&a!==0?t:a)),this};v.prototype.rotate=function(t,a,e){return this.__stack.push(k().rotate(t,a||0,e||0)),this};v.prototype.skewX=function(t){return this.__stack.push(k().skewX(t)),this};v.prototype.skewY=function(t){return this.__stack.push(k().skewY(t)),this};v.prototype.matrix=function(t){return this.__stack.push(k().matrix(t)),this};v.prototype.transform=function(t){return t.trim()?(this.__stack.push(dt(t)),this):this};v.prototype.round=function(t){var a=0,e=0,r=0,n=0,u;return t=t||0,this.__evaluateStack(),this.segments.forEach(function(i){var h=i[0].toLowerCase()===i[0];switch(i[0]){case"H":case"h":h&&(i[1]+=r),r=i[1]-i[1].toFixed(t),i[1]=+i[1].toFixed(t);return;case"V":case"v":h&&(i[1]+=n),n=i[1]-i[1].toFixed(t),i[1]=+i[1].toFixed(t);return;case"Z":case"z":r=a,n=e;return;case"M":case"m":h&&(i[1]+=r,i[2]+=n),r=i[1]-i[1].toFixed(t),n=i[2]-i[2].toFixed(t),a=r,e=n,i[1]=+i[1].toFixed(t),i[2]=+i[2].toFixed(t);return;case"A":case"a":h&&(i[6]+=r,i[7]+=n),r=i[6]-i[6].toFixed(t),n=i[7]-i[7].toFixed(t),i[1]=+i[1].toFixed(t),i[2]=+i[2].toFixed(t),i[3]=+i[3].toFixed(t+2),i[6]=+i[6].toFixed(t),i[7]=+i[7].toFixed(t);return;default:if(u=i.length,h)for(var s=1;s<u;s++)i[s]+=s%2?r:n;r=i[u-2]-i[u-2].toFixed(t),n=i[u-1]-i[u-1].toFixed(t),i.forEach(function(c,o){o&&(i[o]=+i[o].toFixed(t))});return}}),this};v.prototype.iterate=function(t,a){var e=this.segments,r={},n=!1,u=0,i=0,h=0,s=0,c,o,f;if(a||this.__evaluateStack(),e.forEach(function(l,d){var M=t(l,d,u,i);Array.isArray(M)&&(r[d]=M,n=!0);var p=l[0]===l[0].toLowerCase();switch(l[0]){case"m":case"M":u=l[1]+(p?u:0),i=l[2]+(p?i:0),h=u,s=i;return;case"h":case"H":u=l[1]+(p?u:0);return;case"v":case"V":i=l[1]+(p?i:0);return;case"z":case"Z":u=h,i=s;return;default:u=l[l.length-2]+(p?u:0),i=l[l.length-1]+(p?i:0)}}),!n)return this;for(f=[],c=0;c<e.length;c++)if(typeof r[c]<"u")for(o=0;o<r[c].length;o++)f.push(r[c][o]);else f.push(e[c]);return this.segments=f,this};v.prototype.abs=function(){return this.iterate(function(t,a,e,r){var n=t[0],u=n.toUpperCase(),i;if(n!==u)switch(t[0]=u,n){case"v":t[1]+=r;return;case"a":t[6]+=e,t[7]+=r;return;default:for(i=1;i<t.length;i++)t[i]+=i%2?e:r}},!0),this};v.prototype.rel=function(){return this.iterate(function(t,a,e,r){var n=t[0],u=n.toLowerCase(),i;if(n!==u&&!(a===0&&n==="M"))switch(t[0]=u,n){case"V":t[1]-=r;return;case"A":t[6]-=e,t[7]-=r;return;default:for(i=1;i<t.length;i++)t[i]-=i%2?e:r}},!0),this};v.prototype.unarc=function(){var t=this.segments;return this.iterate(function(a,e,r,n){var u,i,h,s=[],c=a[0],o;return c!=="A"&&c!=="a"?null:(c==="a"?(i=r+a[6],h=n+a[7]):(i=a[6],h=a[7]),u=Mt(r,n,i,h,a[4],a[5],a[1],a[2],a[3]),u.length===0?[[a[0]==="a"?"l":"L",a[6],a[7]]]:(u.forEach(function(f){s.push(["C",f[2],f[3],f[4],f[5],f[6],f[7]])}),e+1<t.length&&(o=t[e+1],o[0]==="S"?t[e+1]=["C",i,h,o[1],o[2],o[3],o[4]]:o[0]==="s"&&(t[e+1]=["c",0,0,o[1],o[2],o[3],o[4]])),s))}),this};v.prototype.unshort=function(){var t=this.segments,a,e,r,n,u;return this.iterate(function(i,h,s,c){var o=i[0],f=o.toUpperCase(),l;h&&(f==="T"?(l=o==="t",r=t[h-1],r[0]==="Q"?(a=r[1]-s,e=r[2]-c):r[0]==="q"?(a=r[1]-r[3],e=r[2]-r[4]):(a=0,e=0),n=-a,u=-e,l||(n+=s,u+=c),t[h]=[l?"q":"Q",n,u,i[1],i[2]]):f==="S"&&(l=o==="s",r=t[h-1],r[0]==="C"?(a=r[3]-s,e=r[4]-c):r[0]==="c"?(a=r[3]-r[5],e=r[4]-r[6]):(a=0,e=0),n=-a,u=-e,l||(n+=s,u+=c),t[h]=[l?"c":"C",n,u,i[1],i[2],i[3],i[4]]))}),this};N.exports=v});var wt=S((bt,W)=>{W.exports=G()});return wt();})();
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
function strokeCurves9(K,world,hold){
 const cmds=world.toCmds();if(!cmds.some(c=>c[0]===3))return world;
 const out=[];let prev,first;
 const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
 function arc(a,b,c,w,depth){
  if(!(w>0))throw Error('Некорректная дуга');
  let k=4*w/(3*(1+w));
  if(depth<8&&w<.86){
   const l=mix(a,b,w/(1+w)),r=mix(c,b,w/(1+w)),mid=mix(l,r,.5),v=Math.sqrt((1+w)/2);
   arc(a,l,mid,v,depth+1);arc(mid,r,c,v,depth+1)
  }else out.push([4,...mix(a,b,k),...mix(c,b,k),...c])
 }
 for(const cmd of cmds){
  if(cmd[0]===3){arc(prev,cmd.slice(1,3),cmd.slice(3,5),cmd[5],0);prev=cmd.slice(3,5)}
  else{out.push(cmd);prev=cmd[0]===5?first:cmd.slice(-2);if(cmd[0]===0)first=prev}
 }
 const path=hold(K.FromSVGString(out.map(c=>'MLQ?CZ'[c[0]]+c.slice(1).join(' ')).join('')));
 path.setFillType(world.getFillType());return path
}

function compactPath(commands,eps,stats){
 const out=[],end=c=>c.slice(-2);
 let start;
 function straight(a,b,p){
  const dx=b[0]-a[0],dy=b[1]-a[1],x=p[0]-a[0],y=p[1]-a[1],dot=x*dx+y*dy;
  return dot>=0&&dot<=dx*dx+dy*dy&&Math.abs(x*dy-y*dx)<=eps*Math.hypot(dx,dy)&&(dx||dy)
 }
 for(let c of commands){
  const last=out.at(-1),prev=out.at(-2);
  if(!c[0])start=end(c);
  if(c[0]===5&&last?.[0]===1&&Math.hypot(last[1]-start[0],last[2]-start[1])<=eps){out.pop();stats.points++}
  if((c[0]===4||c[0]===2)&&last&&last[0]!==5&&straight(end(last),end(c),c.slice(1,3))&&(c[0]===2||straight(end(last),end(c),c.slice(3,5))))c=[1,...end(c)];
  if(c[0]===1&&last?.[0]===1&&prev&&prev[0]!==5&&straight(end(prev),end(c),end(last))){out.pop();stats.points++}
  out.push(c)
 }
 return out.map(c=>'MLQ?CZ'[c[0]]+c.slice(1).map(v=>+v.toFixed(2)).join(' ')).join('')
}
async function cutObject34(el){
 const K=await getKit(), root=hydrate(el.tree), refs=new Map();
 function collect(n){if(n.id)refs.set(n.id,n);n.children.forEach(collect)}collect(root);
 const make=tag=>new VNode(tag);
 const group=make('g'),defs=make('defs'),pool=new Set(),paints=new Map(),stack=new Set();
 group.id='flag_'+el.f[0];group.append(defs);
 const attr=(n,k)=>n.style?.getPropertyValue(k)||n.getAttribute(k);
 const fail=msg=>{throw Error(el.f[1]+' · '+msg)};
 const hold=p=>{if(!p)fail('Ошибка геометрии');pool.add(p);return p};
 const world=(p,m)=>p.transform(m.a,m.c,m.e,m.b,m.d,m.f,0,0,1);
 const matrix=(n,m)=>{const t=n.mat&&new DOMMatrix(n.mat);return t?m.multiply(t):m};
const rectangles=new WeakMap();
 function rectBounds(path){
 if(rectangles.has(path))return rectangles.get(path);
 const c=path.toCmds(),p=c.filter(c=>c[0]!==5).map(a=>a.slice(1)),b=path.computeTightBounds();
 const corners=new Set(p.map(([x,y])=>x+','+y));
 const isRect=(c.length===5||c.length===6)&&c[0][0]===0&&c.slice(1,-1).every(a=>a[0]===1)&&c.at(-1)[0]===5&&corners.size===4&&p.every(([x,y],i)=>(x===b.fLeft||x===b.fRight)&&(y===b.fTop||y===b.fBottom)&&(x===p[(i+1)%p.length][0]||y===p[(i+1)%p.length][1]));
 rectangles.set(path,isRect?b:null);return rectangles.get(path)
 }
 function op(p,q,k){
 if(k==='INTERSECT'){
 const r=rectBounds(q),a=p.computeTightBounds();
 if(r&&a.fLeft>=r.fLeft&&a.fTop>=r.fTop&&a.fRight<=r.fRight&&a.fBottom<=r.fBottom)return p
 }
 rectangles.delete(p);
 if(p.op(q,K.PathOp[k]))return p;
 const b=p.computeTightBounds(),cx=(b.fRight+b.fLeft)/2,cy=(b.fTop+b.fBottom)/2,scale=512/Math.max(1,b.fRight-b.fLeft,b.fBottom-b.fTop);
 const u=hold(p.copy()),v=hold(q.copy());for(const n of [u,v]){n.transform(scale,0,-cx*scale,0,scale,-cy*scale,0,0,1);n.simplify()}
 if(!u.op(v,K.PathOp[k]))fail('Не удалось вычислить пересечение контуров');
 u.transform(1/scale,0,cx,0,1/scale,cy,0,0,1);return u
 }

 function geom(n,rule){
  let d=basicPath(n);if(!d)return null;
  if(/[Aa]/.test(d))d=svgpath(d).abs().unshort().unarc().toString();
  const p=hold(K.FromSVGString(d));if(rule==='evenodd')p.setFillType(K.FillType.EVENODD);return p
 }
 function ref(value){
  const id=(value||'').match(/^url\(\s*['"]?#([^'")]+)['"]?\s*\)$/)?.[1]||(value||'').replace(/^#/,'');
  const target=refs.get(id);if(!target)fail('Не найдена ссылка '+id);return target
 }
 function using(n,fn){if(stack.has(n)||stack.size>80)fail('Циклическая ссылка в SVG');stack.add(n);try{return fn()}finally{stack.delete(n)}}
 const linked=n=>ref(n.getAttribute('href')||n.getAttributeNS(xlinkNS,'href'));
 const offset=(n,m)=>m.translate(parseFloat(n.getAttribute('x'))||0,parseFloat(n.getAttribute('y'))||0);
 function clipTree(n,m,rule){
  m=matrix(n,m);rule=attr(n,'clip-rule')||rule;
  let p;
  if(n.localName==='use'){const to=linked(n);p=using(to,()=>clipTree(to,offset(n,m),rule))}
  else if(['clipPath','g'].includes(n.localName)){
   for(const c of n.children){if(['title','desc','defs'].includes(c.localName))continue;
    const q=clipTree(c,m,rule);p=p?op(p,q,'UNION'):q}
  }else{p=geom(n,rule);if(!p)fail('Неизвестная фигура обтравки: '+n.localName);world(p,m)}
  p=p||hold(K.NewPath());
  const nested=attr(n,'clip-path');return nested&&nested!=='none'?op(p,clipFor(n,nested,m),'INTERSECT'):p
 }
 function bounds(n){
  // Browser SVG object bounding boxes exclude strokes and account for child transforms.
  return n.box;
 }
 function clipFor(n,url,m){
  const t=ref(url);
  if(t.localName!=='clipPath')fail('Ожидался обтравочный контур');
  if(t.getAttribute('clipPathUnits')==='objectBoundingBox'){const [x,y,w,h]=bounds(n);m=m.translate(x,y).scale(w,h)}
  return using(t,()=>clipTree(t,m,'nonzero'))
 }
 function hardMask(node,mask,m){
  const [x,y,w,h]=bounds(node),content=mask.getAttribute('maskContentUnits')==='objectBoundingBox'?m.translate(x,y).scale(w,h):m;
  const result=hold(K.NewPath()),alpha=attr(mask,'mask-type')==='alpha';
  function draw(n,m,fill){
   if(['defs','title','desc'].includes(n.localName)||attr(n,'display')==='none')return;
   if(attr(n,'opacity')==='0'||attr(n,'fill-opacity')==='0')return;
   if(['filter','mask','clip-path','stroke'].some(k=>attr(n,k)&&attr(n,k)!=='none')||['opacity','fill-opacity'].some(k=>attr(n,k)&&Number(attr(n,k))!==1))fail('Мягкая SVG-маска требует ручного преобразования');
   m=matrix(n,m);fill=attr(n,'fill')||fill;
   if(n.localName==='g'){for(const c of n.children)draw(c,m,fill);return}
   if(n.localName==='use'){const t=linked(n);using(t,()=>draw(t,offset(n,m),fill));return}
   if(fill==='none')return;
   if(!validColor(fill))fail('Градиентная маска требует ручного преобразования');
   pigment.fillStyle=fill;const color=pigment.fillStyle;
   if(alpha?!/^#[\da-f]{6}$/i.test(color):!['#000000','#ffffff'].includes(color))fail('Полутоновая маска требует ручного преобразования');
   const path=geom(n,attr(n,'fill-rule')||'nonzero');if(!path)fail('Неизвестная фигура маски');
   op(result,world(path,m),alpha||color==='#ffffff'?'UNION':'DIFFERENCE')
  }
  for(const child of mask.children)draw(child,content,'black');
  const relative=mask.getAttribute('maskUnits')!=='userSpaceOnUse';
  const len=(k,def,origin,extent,port)=>{const v=mask.getAttribute(k)||def;
   return relative?origin+extent*(v.endsWith('%')?parseFloat(v)/100:parseFloat(v)):v.endsWith('%')?port*parseFloat(v)/100:parseFloat(v)};
  const rect=hold(K.NewPath());rect.rect(len('x','-10%',x,w,el.w),len('y','-10%',y,h,el.box),len('width','120%',0,w,el.w),len('height','120%',0,h,el.box));
  return op(result,world(rect,m),'INTERSECT')
 }
const gradientNodes=new Map(),flatBackground='#ffffff';
 function rgb(value){pigment.fillStyle=value;const s=pigment.fillStyle;if(!/^#[a-f0-9]{6}$/i.test(s))fail('Нужна непрозрачная RGB-заливка');return s.slice(1).match(/../g).map(x=>parseInt(x,16))}
 function mixed(a,b,t){return '#'+a.map((x,i)=>Math.round(x+(b[i]-x)*t).toString(16).padStart(2,'0')).join('')}
 function expandGradient(a,grad){
  const get=k=>Number(grad.getAttribute(k)),radial=grad.localName==='radialGradient',stops=grad.children.map(n=>{
   let v=n.getAttribute('offset')||0;return {t:Math.max(0,Math.min(1,parseFloat(v)/(String(v).endsWith('%')?100:1))),c:rgb(n.getAttribute('stop-color')||'black'),alpha:Number(n.getAttribute('stop-opacity')??1)}
  });if(!stops.length)return [];
  if(el.gradients&&stops.every(s=>s.alpha===1)&&a.alpha===1)return [a];
  if(!['pad',null].includes(grad.getAttribute('spreadMethod')))fail('Повторяющийся градиент требует преобразования');
  const matrix=transform35(grad.getAttribute('gradientTransform')),inv=matrix.inverse();
  const bounds=a.box,pts=[[bounds.fLeft,bounds.fTop],[bounds.fLeft,bounds.fBottom],[bounds.fRight,bounds.fTop],[bounds.fRight,bounds.fBottom]].map(([x,y])=>({x:inv.a*x+inv.c*y+inv.e,y:inv.b*x+inv.d*y+inv.f}));
  const x=radial?get('cx'):get('x1'),y=radial?get('cy'):get('y1'),dx=get('x2')-x,dy=get('y2')-y,r=radial?get('r'):Math.hypot(dx,dy);
  function sample(t){let j=stops.findIndex(s=>s.t>=t);if(j<0)j=stops.length-1;const b=stops[j],a=stops[Math.max(0,j-1)],f=Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t||1)));return [mixed(a.c,b.c,f),a.alpha+(b.alpha-a.alpha)*f]}
  if(!r||!Number.isFinite(inv.a)){const [color,alpha]=sample(1);return [atom(a.p,color,a.alpha*alpha)]}
  const far=Math.max(...pts.map(p=>Math.hypot(p.x-x,p.y-y)))+r+2,ux=dx/r,uy=dy/r;
  const steps=[...new Set([0,1,...stops.map(s=>s.t),...Array.from({length:11},(_,i)=>(i+1)/12)])].sort((a,b)=>a-b);
  const result=[];let previous=null;
  for(let i=0;i<=steps.length;i++){
   const last=i===steps.length,t=last?1:steps[i],from=i===0?0:steps[i-1];
   let clip;
   if(last&&radial){clip=hold(a.p.copy());if(previous)clip=op(clip,previous,'DIFFERENCE')}
   else{
    if(radial&&t===0)continue;
    let d;
    if(radial){const radius=get('fr')+(r-get('fr'))*t,cx=get('fx')+(x-get('fx'))*t,cy=get('fy')+(y-get('fy'))*t;d='M'+(cx-radius)+' '+cy+'a'+[radius,radius,0,1,0,2*radius,0]+'a'+[radius,radius,0,1,0,-2*radius,0]+'Z'}
    else{const left=i===0?-far:from*r,right=last?far:t*r;const pt=(distance,offset)=>[x+distance*ux-offset*uy,y+distance*uy+offset*ux].join(' ');d='M'+[pt(left,-far),pt(right,-far),pt(right,far),pt(left,far)].join('L')+'Z'}
    let band=hold(K.FromSVGString(d));world(band,matrix);
    if(radial){const outer=hold(band.copy());if(previous)band=op(band,previous,'DIFFERENCE');previous=outer}
    clip=op(band,a.p,'INTERSECT')
   }
   if(clip.toCmds().length){const [color,alpha]=sample((from+t)/2);result.push(atom(clip,color,a.alpha*alpha))}
  }return result
 }
 function flattened(list){
  const output=[];
  for(const item of list){
   if(item.node){output.push(item);continue}
   for(const a of (gradientNodes.has(item.key)?expandGradient(item,gradientNodes.get(item.key)):[item])){
    if(a.alpha===1){output.push(a);continue}
    if(a.alpha<=0)continue;
    let remaining=hold(a.p.copy());const pieces=[],fg=rgb(a.key);
    for(let j=output.length-1;j>=0;j--){const old=output[j];if(old.node||!overlap(a.box,old.box))continue;
     const common=op(hold(remaining.copy()),old.p,'INTERSECT');if(!common.toCmds().length)continue;
     let paint;
     if(old.key.startsWith('url')){
      const key=old.key+'|'+a.key+'|'+a.alpha;
      if(!paints.has(key)){const grad=gradientNodes.get(old.key).cloneNode(true);grad.id='mix35_'+el.f[0]+'_'+paints.size;
       for(const stop of grad.children)stop.setAttribute('stop-color',mixed(rgb(stop.getAttribute('stop-color')||'black'),fg,a.alpha));
       const url='url(#'+grad.id+')';defs.append(grad);gradientNodes.set(url,grad);paints.set(key,url)}
      paint=paints.get(key)
     }else paint=mixed(rgb(old.key),fg,a.alpha);
     pieces.push(atom(common,paint,1));remaining=op(remaining,common,'DIFFERENCE');if(!remaining.toCmds().length)break
    }
    if(remaining.toCmds().length)pieces.push(atom(remaining,mixed(rgb(flatBackground),fg,a.alpha),1));output.push(...pieces)
   }
  }return output
 }

 function gradient(n,value,m,box){
  const target=ref(value),kind=target.localName;
  if(!['linearGradient','radialGradient'].includes(kind))fail('Заливка требует отдельной обработки: '+kind);
  const chain=[target];let g=target;
  while(g.hasAttribute('href')||g.hasAttributeNS(xlinkNS,'href')){
   g=linked(g);if(chain.includes(g))fail('Циклический градиент');chain.push(g)
  }
  const read=k=>chain.find(v=>v.hasAttribute(k))?.getAttribute(k);
  const relative=read('gradientUnits')!=='userSpaceOnUse';
  if(relative)m=m.translate(box.fLeft,box.fTop).scale(box.fRight-box.fLeft,box.fBottom-box.fTop);
  const key=[value,m.a,m.b,m.c,m.d,m.e,m.f].join('|');
  if(!paints.has(key)){
   const grad=make(kind);grad.id='grad34_'+el.f[0]+'_'+paints.size;grad.setAttribute('gradientUnits','userSpaceOnUse');
   const transform='matrix('+[m.a,m.b,m.c,m.d,m.e,m.f].join(' ')+') '+(read('gradientTransform')||'');
   grad.setAttribute('gradientTransform',transform.trim());
   for(const k of ['spreadMethod','color-interpolation'])if(read(k))grad.setAttribute(k,read(k));
   const coords=kind==='linearGradient'?{x1:'0%',x2:'100%',y1:'0%',y2:'0%'}:{cx:'50%',cy:'50%',r:'50%',fx:read('cx')||'50%',fy:read('cy')||'50%',fr:'0%'};
   for(const [k,d] of Object.entries(coords)){
    let v=read(k)||d;if(v.endsWith('%'))v=parseFloat(v)/100*(relative?1:/x/.test(k)?el.w:/y/.test(k)?el.box:Math.hypot(el.w,el.box)/Math.SQRT2);
    grad.setAttribute(k,v)
   }
   const stops=chain.find(v=>v.querySelector('stop'));if(stops)for(const stop of stops.children)if(stop.localName==='stop')grad.append(stop.cloneNode(true));
   if(el.gradients)defs.append(grad);gradientNodes.set('url(#'+grad.id+')',grad);paints.set(key,'url(#'+grad.id+')')
  }
  return paints.get(key)
 }
 const atom=(p,key,alpha)=>({p,key,alpha,box:p.computeTightBounds()});
 const overlap=(a,b)=>a.fLeft<b.fRight&&b.fLeft<a.fRight&&a.fTop<b.fBottom&&b.fTop<a.fBottom;
 function emit(list,p,key,alpha){
  if(alpha<=0||!p.toCmds().length)return;
  const a=atom(p,key,alpha);
  if(alpha===1&&/^#[\da-f]{6}$/i.test(key)){
   for(let i=list.length-1;i>=0;i--){
    const prev=list[i];if(prev.node)break;
    if(prev.alpha===1&&prev.key===key){
     const union=hold(prev.p.copy());if(union.op(p,K.PathOp.UNION)){list[i]=atom(union,key,1);return}break
    }
    if(overlap(a.box,prev.box))break
   }
  }
  list.push(a)
 }
function packedList(list){
 if(el.ordered||list.some(a=>!a.node&&(a.alpha!==1||!/^#[\da-f]{6}$/i.test(a.key))))return list;
 // Captions and transparency groups form independent stacking contexts.
 const output=[],range=[];function finish(){
 const start=performance.now();const colors=new Map();if(range.length>90||new Set(range.map(a=>a.key)).size===range.length){output.push(...range);range.length=0;return}
 for(let i=range.length-1;i>=0;i--){
 if(performance.now()-start>160){output.push(...range);range.length=0;return}
 const a=range[i],p=hold(a.p.copy());
 // Upper colors occupy disjoint visible regions. Ignore the same color and
 // disjoint bounding boxes before invoking a PathKit boolean operation.
 for(const [key,upper] of colors){
 if(key===a.key||!overlap(a.box,upper.box))continue;
 if(!p.op(upper.p,K.PathOp.DIFFERENCE)){output.push(...range);range.length=0;return}
 }
 if(!p.toCmds().length)continue;
 const prev=colors.get(a.key);
 if(prev){if(!prev.p.op(p,K.PathOp.UNION)){output.push(...range);range.length=0;return}prev.box=prev.p.computeTightBounds()}
 else colors.set(a.key,atom(p,a.key,1))
 }
 output.push(...[...colors.values()].reverse());range.length=0
 }
 for(const a of list){if(a.node){finish();output.push(a)}else range.push(a)}finish();return output
 }

 const textures=new Map();
 function flush(list,parent){list=packedList(flattened(list));
  for(const a of list){
   if(a.node){parent.append(a.node);continue}
   const styled=wearPath35(K,a,list,parent,el,hold,textures),p=strokeCurves9(K,styled,hold),n=make('path');
   const cmds=p.toCmds();if(!cmds.length)continue;const digits=el.ordered?2:1,d=compactPath(cmds,el.ordered?0:.025,{points:0}),abs=svgpath(d).round(digits).toString(),rel=svgpath(d).rel().round(digits).toString();n.setAttribute('d',abs.length<=rel.length?abs:rel);n.setAttribute('fill',a.key);
   n.setAttribute('fill-rule',p.getFillTypeString());if(a.alpha!==1)n.setAttribute('fill-opacity',a.alpha);parent.append(n)
  }
 }
 function hasAlphaGroup(n){if(n.hasAttribute('opacity')||n.id?.startsWith('label_'))return true;return n.children.some(hasAlphaGroup)}
 const defaults={fill:'black',stroke:'none',color:'black','fill-rule':'nonzero','fill-opacity':'1','stroke-opacity':'1','stroke-width':'1','stroke-linecap':'butt','stroke-linejoin':'miter','stroke-miterlimit':'4','stroke-dasharray':'none','stroke-dashoffset':'0','paint-order':'normal',visibility:'visible'};
 let tick=performance.now();
 async function walk(n,m,clip,state,list){
  if(performance.now()-tick>28){await pause22();tick=performance.now()}
  if(['defs','clipPath','title','desc','metadata','linearGradient','radialGradient'].includes(n.localName)||attr(n,'display')==='none')return;
  if(['filter','marker-start','marker-mid','marker-end'].some(k=>attr(n,k)&&attr(n,k)!=='none'))fail('Мягкая маска, фильтр или маркер требует преобразования в кривые');
  m=matrix(n,m);const style={...state};for(const k in style){const v=attr(n,k);if(v&&v!=='inherit')style[k]=v}
  const mask=attr(n,'mask');
  if(mask&&mask!=='none'){const c=hardMask(n,ref(mask),m);clip=clip?op(c,clip,'INTERSECT'):c}
  const cp=attr(n,'clip-path'),defer=n.localName==='g'&&/^url\(#brush_/.test(cp)&&!hasAlphaGroup(n);
  if(!defer&&cp&&cp!=='none'){const c=clipFor(n,cp,m);clip=clip?op(c,clip,'INTERSECT'):c}
  const opacity=Number(attr(n,'opacity')??1);if(!opacity)return;
  const leaf=!['g','use'].includes(n.localName)&&style.stroke==='none';const container=n.id==='label_'+el.f[0]||opacity!==1&&!leaf;
  const out=container||defer?[]:list;
  if(n.localName==='use'){
   const t=linked(n);if(stack.has(t))fail('Циклический use');stack.add(t);try{await walk(t,offset(n,m),clip,style,out)}finally{stack.delete(t)}
  }else if(n.localName==='g'){for(const child of n.children)await walk(child,m,clip,style,out)}
  else if(style.visibility!=='hidden'&&style.visibility!=='collapse'){
   const base=geom(n,style['fill-rule']);if(!base)fail('Нужна версия в кривых: '+n.localName);
   const box=base.computeTightBounds();
   for(const k of style['paint-order'].startsWith('stroke')?['stroke','fill']:['fill','stroke']){
    let paint=style[k];if(paint==='none')continue;if(paint==='currentColor')paint=style.color;
    const p=hold(base.copy());
    if(k==='stroke'){
     if(parseFloat(style['stroke-width'])===0)continue;
     if(attr(n,'vector-effect')==='non-scaling-stroke')fail('Преобразуй немасштабируемую обводку в кривые');
     if(style['stroke-dasharray']!=='none'){
      const d=style['stroke-dasharray'].split(/[\s,]+/).map(Number);
      if(!d.length||d.length>2||!p.dash(d[0],d[1]??d[0],parseFloat(style['stroke-dashoffset'])))fail('Преобразуй нестандартный пунктир в кривые')
     }
     if(!p.stroke({width:parseFloat(style['stroke-width']),join:K.StrokeJoin[style['stroke-linejoin'].toUpperCase()],cap:K.StrokeCap[style['stroke-linecap'].toUpperCase()],miter_limit:+style['stroke-miterlimit']}))fail('Ошибка обводки')
    }
    let q=world(strokeCurves9(K,p,hold),m);if(clip)q=op(q,clip,'INTERSECT');
    if(paint.startsWith('url('))paint=gradient(n,paint,m,box);
    else if(validColor(paint)){pigment.fillStyle=paint;paint=pigment.fillStyle}
    emit(out,q,paint,Number(style[k+'-opacity'])*(leaf?opacity:1))
   }
  }
  if(defer){const texture=clipFor(n,cp,m);for(const a of packedList(out)){const p=op(a.p,texture,'INTERSECT');emit(list,p,a.key,a.alpha)}return}
  if(container&&out.length){const wrapped=make('g');if(n.id==='label_'+el.f[0])wrapped.id=n.id;if(opacity!==1)wrapped.setAttribute('opacity',opacity);flush(out,wrapped);list.push({node:wrapped})}
 }

 try{
  const list=[];await walk(root,new DOMMatrix(),null,defaults,list);flush(list,group);if(!defs.children.length)defs.remove();
  return group.xml();
 }finally{for(const p of pool)p.delete()}
}

function wearPath35(K,atom,list,parent,el,hold,textures){
 let o=el.custom;if(!o||o.prepare||parent.id?.startsWith('label_'))return atom.p;if(o.colorRules?.[atom.key])o={...o,...o.colorRules[atom.key]};
 const colors=[...new Set(list.filter(a=>!a.node).map(a=>a.key))],index=colors.indexOf(atom.key);
 if(o.layers==='top'&&index!==colors.length-1)return atom.p;
 const medium=index===0&&o.bottom?o.bottom:o.medium,kind=o.wear,w=el.w,h=el.h,unit=Math.min(w,h),strength=o.strength||2;
 const seedText=el.f[1]+(o.layers==='each'?atom.key:'')+kind+medium;
 let seed=2166136261;for(const ch of seedText)seed=Math.imul(seed^ch.charCodeAt(0),16777619);
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 if(!textures.has(seedText)){
 const paths=[];
 function poly(points){paths.push('M'+points.map(p=>p.join(' ')).join('L')+'Z')}
 function scatter(type,count){
 for(let i=0;i<count;i++){
 let x=random()*w,y=random()*h;
 if(type==='edges'){const band=random()*.045;if(random()<.5)x=(random()<.5?band:1-band)*w;else y=(random()<.5?band:1-band)*h}
 if(['scratches','pencil','cracks','chalk'].includes(type)){
 const length=unit*(type==='chalk'?.015:type==='pencil'?.10:.02+random()*.16),angle=type==='pencil'?-.72+random()*.10:random()*6.28,dx=Math.cos(angle)*length,dy=Math.sin(angle)*length,t=unit*(type==='chalk'?.0024:.0013)*(1+random());
 const mx=x+dx*.48+(type==='cracks'?unit*.018:0),my=y+dy*.54;poly([[x,y],[mx,my],[x+dx,y+dy],[mx+t,my+t]]);if(type==='cracks')poly([[mx,my],[mx+dy*.24,my-dx*.33],[mx+t,my]]);continue}
 const r=unit*(type==='dust'?.0015:type==='peeling'?.012:type==='paint'?.007:.004)*(1+random()*2);
 poly(Array.from({length:7},(_,j)=>{const a=j*Math.PI*2/7,z=r*(.55+.45*random());return [x+z*Math.cos(a),y+z*Math.sin(a)]}))
 }}
 if(kind==='worn'){scatter('edges',35*strength);scatter('scratches',12*strength);scatter('dust',28*strength)}
 else if(kind)scatter(kind,(kind==='dust'?85:kind==='edges'?65:24)*strength);
 if(medium)scatter(medium,55*strength);
 if(paths.length){const p=hold(K.FromSVGString(paths.join('')));p.simplify();textures.set(seedText,p)}else textures.set(seedText,null)
 }
 if(medium==='chalk'){
 // Distress the outline using a narrow expanded contour. Whole-object mode
 // reuses the combined silhouette, preserving interior boundaries.
 const bandKey='outline|'+(o.layers==='all'?'whole':atom.key);
 if(!textures.has(bandKey)){
 let outline=null;for(const a of list){if(a.node||o.layers!=='all'&&a.key!==atom.key)continue;if(!outline)outline=hold(a.p.copy());else if(!outline.op(a.p,K.PathOp.UNION))throw Error('Не удалось собрать силуэт мелка')}
 if(outline)outline.stroke({width:unit*.012*strength,join:K.StrokeJoin.ROUND,cap:K.StrokeCap.ROUND});
 textures.set(bandKey,outline)
 }
 const border=textures.get(bandKey),dots=[];
 if(border){const b=atom.box;for(let j=0;j<240*strength;j++){const x=b.fLeft+random()*(b.fRight-b.fLeft),y=b.fTop+random()*(b.fBottom-b.fTop),r=unit*(.002+random()*.005);dots.push('M'+x+' '+y+'q'+[r,-r,2*r,0]+'q'+[-r,2*r,-2*r,0]+'Z')}
 const dust=hold(K.FromSVGString(dots.join('')));dust.op(border,K.PathOp.INTERSECT);const chalk=hold(atom.p.copy());chalk.op(dust,K.PathOp.DIFFERENCE);atom={...atom,p:chalk}}
 }
 const wear=textures.get(seedText);if(!wear)return atom.p;const p=hold(atom.p.copy());
 if(!p.op(wear,K.PathOp.DIFFERENCE))throw Error('Не удалось вырезать текстуру');return p
}

function transform35(s){
 let m=new DOMMatrix();for(const [,kind,raw] of (s||'').matchAll(/(translate|scale|rotate|skewX|skewY|matrix)\s*\(([^)]*)\)/g)){
 const [a,b,c,d,e,f]=raw.match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi).map(Number);
 if(kind==='matrix')m=m.multiply(new DOMMatrix([a,b,c,d,e,f]));else if(kind==='translate')m=m.translate(a,b||0);else if(kind==='scale')m=m.scale(a,b??a);else if(kind==='rotate')m=m.translate(b||0,c||0).rotate(a).translate(-(b||0),-(c||0));else if(kind==='skewX')m=m.skewX(a);else m=m.skewY(a)
 }return m
}
