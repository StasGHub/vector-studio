
/*(The MIT License)

Copyright (C) 2013-2015 by Vitaly Puzrin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
"use strict";var svgpath=(()=>{var S=(t,a)=>()=>{try{return a||t((a={exports:{}}).exports,a),a.exports}catch(e){throw a=0,e}};var T=S((Ct,B)=>{"use strict";var y={a:7,c:6,h:1,l:2,m:2,r:4,q:4,s:4,t:2,v:1,z:0},tt=[5760,6158,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288,65279];function rt(t){return t===10||t===13||t===8232||t===8233||t===32||t===9||t===11||t===12||t===160||t>=5760&&tt.indexOf(t)>=0}function et(t){switch(t|32){case 109:case 122:case 108:case 104:case 118:case 99:case 115:case 113:case 116:case 97:case 114:return!0}return!1}function at(t){return(t|32)===97}function q(t){return t>=48&&t<=57}function it(t){return t>=48&&t<=57||t===43||t===45||t===46}function nt(t){this.index=0,this.path=t,this.max=t.length,this.result=[],this.param=0,this.err="",this.segmentStart=0,this.data=[]}function I(t){for(;t.index<t.max&&rt(t.path.charCodeAt(t.index));)t.index++}function ht(t){var a=t.path.charCodeAt(t.index);if(a===48){t.param=0,t.index++;return}if(a===49){t.param=1,t.index++;return}t.err="SvgPath: arc flag can be 0 or 1 only (at pos "+t.index+")"}function ut(t){var a=t.index,e=a,r=t.max,n=!1,u=!1,i=!1,h=!1,s;if(e>=r){t.err="SvgPath: missed param (at pos "+e+")";return}if(s=t.path.charCodeAt(e),(s===43||s===45)&&(e++,s=e<r?t.path.charCodeAt(e):0),!q(s)&&s!==46){t.err="SvgPath: param should start with 0..9 or `.` (at pos "+e+")";return}if(s!==46){if(n=s===48,e++,u=!0,s=e<r?t.path.charCodeAt(e):0,n&&e<r&&s&&q(s)){t.err="SvgPath: numbers started with `0` such as `09` are illegal (at pos "+a+")";return}for(;e<r&&q(t.path.charCodeAt(e));)e++,u=!0;s=e<r?t.path.charCodeAt(e):0}if(s===46){for(h=!0,e++;q(t.path.charCodeAt(e));)e++,i=!0;s=e<r?t.path.charCodeAt(e):0}if(s===101||s===69){if(h&&!u&&!i){t.err="SvgPath: invalid float exponent (at pos "+e+")";return}if(e++,s=e<r?t.path.charCodeAt(e):0,(s===43||s===45)&&e++,e<r&&q(t.path.charCodeAt(e)))for(;e<r&&q(t.path.charCodeAt(e));)e++;else{t.err="SvgPath: invalid float exponent (at pos "+e+")";return}}t.index=e,t.param=parseFloat(t.path.slice(a,e))+0}function R(t){var a,e;a=t.path[t.segmentStart],e=a.toLowerCase();var r=t.data;if(e==="m"&&r.length>2&&(t.result.push([a,r[0],r[1]]),r=r.slice(2),e="l",a=a==="m"?"l":"L"),e==="r")t.result.push([a].concat(r));else for(;r.length>=y[e]&&(t.result.push([a].concat(r.splice(0,y[e]))),!!y[e]););}function st(t){var a=t.max,e,r,n,u,i;if(t.segmentStart=t.index,e=t.path.charCodeAt(t.index),r=at(e),!et(e)){t.err="SvgPath: bad command "+t.path[t.index]+" (at pos "+t.index+")";return}if(u=y[t.path[t.index].toLowerCase()],t.index++,I(t),t.data=[],!u){R(t);return}for(n=!1;;){for(i=u;i>0;i--){if(r&&(i===3||i===4)?ht(t):ut(t),t.err.length){R(t);return}t.data.push(t.param),I(t),n=!1,t.index<a&&t.path.charCodeAt(t.index)===44&&(t.index++,I(t),n=!0)}if(!n&&(t.index>=t.max||!it(t.path.charCodeAt(t.index))))break}R(t)}B.exports=function(a){var e=new nt(a),r=e.max;for(I(e);e.index<r&&!e.err.length;)st(e);return e.result.length&&("mM".indexOf(e.result[0][0])<0?(e.err="SvgPath: string should start with `M` or `m`",e.result=[]):e.result[0][0]="M"),{err:e.err,segments:e.result}}});var z=S((At,U)=>{"use strict";function ot(t,a){return[t[0]*a[0]+t[2]*a[1],t[1]*a[0]+t[3]*a[1],t[0]*a[2]+t[2]*a[3],t[1]*a[2]+t[3]*a[3],t[0]*a[4]+t[2]*a[5]+t[4],t[1]*a[4]+t[3]*a[5]+t[5]]}function _(){if(!(this instanceof _))return new _;this.queue=[],this.cache=null}_.prototype.matrix=function(t){return t[0]===1&&t[1]===0&&t[2]===0&&t[3]===1&&t[4]===0&&t[5]===0?this:(this.cache=null,this.queue.push(t),this)};_.prototype.translate=function(t,a){return(t!==0||a!==0)&&(this.cache=null,this.queue.push([1,0,0,1,t,a])),this};_.prototype.scale=function(t,a){return(t!==1||a!==1)&&(this.cache=null,this.queue.push([t,0,0,a,0,0])),this};_.prototype.rotate=function(t,a,e){var r,n,u;return t!==0&&(this.translate(a,e),r=t*Math.PI/180,n=Math.cos(r),u=Math.sin(r),this.queue.push([n,u,-u,n,0,0]),this.cache=null,this.translate(-a,-e)),this};_.prototype.skewX=function(t){return t!==0&&(this.cache=null,this.queue.push([1,0,Math.tan(t*Math.PI/180),1,0,0])),this};_.prototype.skewY=function(t){return t!==0&&(this.cache=null,this.queue.push([1,Math.tan(t*Math.PI/180),0,1,0,0])),this};_.prototype.toArray=function(){if(this.cache)return this.cache;if(!this.queue.length)return this.cache=[1,0,0,1,0,0],this.cache;if(this.cache=this.queue[0],this.queue.length===1)return this.cache;for(var t=1;t<this.queue.length;t++)this.cache=ot(this.cache,this.queue[t]);return this.cache};_.prototype.calc=function(t,a,e){var r;return this.queue.length?(this.cache||(this.cache=this.toArray()),r=this.cache,[t*r[0]+a*r[2]+(e?0:r[4]),t*r[1]+a*r[3]+(e?0:r[5])]):[t,a]};U.exports=_});var H=S((St,V)=>{"use strict";var ct=z(),ft={matrix:!0,scale:!0,rotate:!0,translate:!0,skewX:!0,skewY:!0},lt=/\s*(matrix|translate|scale|rotate|skewX|skewY)\s*\(\s*(.+?)\s*\)[\s,]*/,vt=/[\s,]+/;V.exports=function(a){var e=new ct,r,n;return a.split(lt).forEach(function(u){if(u.length){if(typeof ft[u]<"u"){r=u;return}switch(n=u.split(vt).map(function(i){return+i||0}),r){case"matrix":n.length===6&&e.matrix(n);return;case"scale":n.length===1?e.scale(n[0],n[0]):n.length===2&&e.scale(n[0],n[1]);return;case"rotate":n.length===1?e.rotate(n[0],0,0):n.length===3&&e.rotate(n[0],n[1],n[2]);return;case"translate":n.length===1?e.translate(n[0],0):n.length===2&&e.translate(n[0],n[1]);return;case"skewX":n.length===1&&e.skewX(n[0]);return;case"skewY":n.length===1&&e.skewY(n[0]);return}}}),e}});var O=S((qt,K)=>{"use strict";var b=Math.PI*2,pt=Math.pow(Math.sin(Math.PI/2e6),2);function J(t,a,e,r){var n=t*r-a*e<0?-1:1,u=t*e+a*r;return u>1&&(u=1),u<-1&&(u=-1),n*Math.acos(u)}function xt(t,a,e,r,n,u,i,h,s,c){var o=c*(t-e)/2+s*(a-r)/2,f=-s*(t-e)/2+c*(a-r)/2,l=i*i,d=h*h,M=o*o,p=f*f,x=l*d-l*p-d*M;x<0&&(x=0),x/=l*p+d*M,x=Math.sqrt(x)*(n===u?-1:1);var C=x*i/h*f,m=x*-h/i*o,D=c*C-s*m+(t+e)/2,Y=s*C+c*m+(a+r)/2,X=(o-C)/i,g=(f-m)/h,w=(-o-C)/i,P=(-f-m)/h,F=J(1,0,X,g),A=J(X,g,w,P);return u===0&&A>0&&(A-=b),u===1&&A<0&&(A+=b),[D,Y,F,A]}function gt(t,a){var e=1.3333333333333333*Math.tan(a/4),r=Math.cos(t),n=Math.sin(t),u=Math.cos(t+a),i=Math.sin(t+a);return[r,n,r-n*e,n+r*e,u+i*e,i-u*e,u,i]}K.exports=function(a,e,r,n,u,i,h,s,c){var o=Math.sin(c*b/360),f=Math.cos(c*b/360),l=f*(a-r)/2+o*(e-n)/2,d=-o*(a-r)/2+f*(e-n)/2;if(l===0&&d===0)return[];if(h===0||s===0)return[];h=Math.abs(h),s=Math.abs(s);var M=l*l/(h*h)+d*d/(s*s);if(M>1&&(h*=Math.sqrt(M),s*=Math.sqrt(M)),!u&&M<pt)return[];var p=xt(a,e,r,n,u,i,h,s,o,f),x=[],C=p[2],m=p[3],D=Math.max(Math.ceil(Math.abs(m)/(b/4)),1);m/=D;for(var Y=0;Y<D;Y++)x.push(gt(C,m)),C+=m;var X=x[x.length-1];return x.map(function(g){for(var w=0;w<g.length;w+=2){var P=g[w+0],F=g[w+1];P*=h,F*=s;var A=f*P-o*F,$=o*P+f*F;g[w+0]=A+p[0],g[w+1]=$+p[1]}return g===X&&(g[6]=r,g[7]=n),g})}});var j=S((Pt,Z)=>{"use strict";var L=1e-10,Q=Math.PI/180;function E(t,a,e){if(!(this instanceof E))return new E(t,a,e);this.rx=t,this.ry=a,this.ax=e}E.prototype.transform=function(t){var a=Math.cos(this.ax*Q),e=Math.sin(this.ax*Q),r=[this.rx*(t[0]*a+t[2]*e),this.rx*(t[1]*a+t[3]*e),this.ry*(-t[0]*e+t[2]*a),this.ry*(-t[1]*e+t[3]*a)],n=r[0]*r[0]+r[2]*r[2],u=r[1]*r[1]+r[3]*r[3],i=((r[0]-r[3])*(r[0]-r[3])+(r[2]+r[1])*(r[2]+r[1]))*((r[0]+r[3])*(r[0]+r[3])+(r[2]-r[1])*(r[2]-r[1])),h=(n+u)/2;if(i<L*h)return this.rx=this.ry=Math.sqrt(h),this.ax=0,this;var s=r[0]*r[1]+r[2]*r[3];i=Math.sqrt(i);var c=h+i/2,o=h-i/2;return this.ax=Math.abs(s)<L&&Math.abs(c-u)<L?90:Math.atan(Math.abs(s)>Math.abs(c-u)?(c-n)/s:s/(c-u))*180/Math.PI,this.ax>=0?(this.rx=Math.sqrt(c),this.ry=Math.sqrt(o)):(this.ax+=90,this.rx=Math.sqrt(o),this.ry=Math.sqrt(c)),this};E.prototype.isDegenerate=function(){return this.rx<L*this.ry||this.ry<L*this.rx};Z.exports=E});var G=S((Ft,N)=>{"use strict";var _t=T(),dt=H(),k=z(),Mt=O(),mt=j();function v(t){if(!(this instanceof v))return new v(t);var a=_t(t);this.segments=a.segments,this.err=a.err,this.__stack=[]}v.from=function(t){if(typeof t=="string")return new v(t);if(t instanceof v){var a=new v("");return a.err=t.err,a.segments=t.segments.map(function(e){return e.slice()}),a.__stack=t.__stack.map(function(e){return k().matrix(e.toArray())}),a}throw new Error("SvgPath.from: invalid param type "+t)};v.prototype.__matrix=function(t){var a=this,e;t.queue.length&&this.iterate(function(r,n,u,i){var h,s,c,o;switch(r[0]){case"v":h=t.calc(0,r[1],!0),s=h[0]===0?["v",h[1]]:["l",h[0],h[1]];break;case"V":h=t.calc(u,r[1],!1),s=h[0]===t.calc(u,i,!1)[0]?["V",h[1]]:["L",h[0],h[1]];break;case"h":h=t.calc(r[1],0,!0),s=h[1]===0?["h",h[0]]:["l",h[0],h[1]];break;case"H":h=t.calc(r[1],i,!1),s=h[1]===t.calc(u,i,!1)[1]?["H",h[0]]:["L",h[0],h[1]];break;case"a":case"A":var f=t.toArray(),l=mt(r[1],r[2],r[3]).transform(f);if(f[0]*f[3]-f[1]*f[2]<0&&(r[5]=r[5]?0:1),h=t.calc(r[6],r[7],r[0]==="a"),r[0]==="A"&&r[6]===u&&r[7]===i||r[0]==="a"&&r[6]===0&&r[7]===0){s=[r[0]==="a"?"l":"L",h[0],h[1]];break}l.isDegenerate()?s=[r[0]==="a"?"l":"L",h[0],h[1]]:s=[r[0],l.rx,l.ry,l.ax,r[4],r[5],h[0],h[1]];break;case"m":o=n>0,h=t.calc(r[1],r[2],o),s=["m",h[0],h[1]];break;default:for(c=r[0],s=[c],o=c.toLowerCase()===c,e=1;e<r.length;e+=2)h=t.calc(r[e],r[e+1],o),s.push(h[0],h[1])}a.segments[n]=s},!0)};v.prototype.__evaluateStack=function(){var t,a;if(this.__stack.length){if(this.__stack.length===1){this.__matrix(this.__stack[0]),this.__stack=[];return}for(t=k(),a=this.__stack.length;--a>=0;)t.matrix(this.__stack[a].toArray());this.__matrix(t),this.__stack=[]}};v.prototype.toString=function(){var t="",a="",e=!1;this.__evaluateStack();for(var r=0,n=this.segments.length;r<n;r++){var u=this.segments[r],i=u[0];i!==a||i==="m"||i==="M"?(i==="m"&&a==="z"&&(t+=" "),t+=i,e=!1):e=!0;for(var h=1;h<u.length;h++){var s=u[h];h===1?e&&s>=0&&(t+=" "):s>=0&&(t+=" "),t+=s}a=i}return t};v.prototype.translate=function(t,a){return this.__stack.push(k().translate(t,a||0)),this};v.prototype.scale=function(t,a){return this.__stack.push(k().scale(t,!a&&a!==0?t:a)),this};v.prototype.rotate=function(t,a,e){return this.__stack.push(k().rotate(t,a||0,e||0)),this};v.prototype.skewX=function(t){return this.__stack.push(k().skewX(t)),this};v.prototype.skewY=function(t){return this.__stack.push(k().skewY(t)),this};v.prototype.matrix=function(t){return this.__stack.push(k().matrix(t)),this};v.prototype.transform=function(t){return t.trim()?(this.__stack.push(dt(t)),this):this};v.prototype.round=function(t){var a=0,e=0,r=0,n=0,u;return t=t||0,this.__evaluateStack(),this.segments.forEach(function(i){var h=i[0].toLowerCase()===i[0];switch(i[0]){case"H":case"h":h&&(i[1]+=r),r=i[1]-i[1].toFixed(t),i[1]=+i[1].toFixed(t);return;case"V":case"v":h&&(i[1]+=n),n=i[1]-i[1].toFixed(t),i[1]=+i[1].toFixed(t);return;case"Z":case"z":r=a,n=e;return;case"M":case"m":h&&(i[1]+=r,i[2]+=n),r=i[1]-i[1].toFixed(t),n=i[2]-i[2].toFixed(t),a=r,e=n,i[1]=+i[1].toFixed(t),i[2]=+i[2].toFixed(t);return;case"A":case"a":h&&(i[6]+=r,i[7]+=n),r=i[6]-i[6].toFixed(t),n=i[7]-i[7].toFixed(t),i[1]=+i[1].toFixed(t),i[2]=+i[2].toFixed(t),i[3]=+i[3].toFixed(t+2),i[6]=+i[6].toFixed(t),i[7]=+i[7].toFixed(t);return;default:if(u=i.length,h)for(var s=1;s<u;s++)i[s]+=s%2?r:n;r=i[u-2]-i[u-2].toFixed(t),n=i[u-1]-i[u-1].toFixed(t),i.forEach(function(c,o){o&&(i[o]=+i[o].toFixed(t))});return}}),this};v.prototype.iterate=function(t,a){var e=this.segments,r={},n=!1,u=0,i=0,h=0,s=0,c,o,f;if(a||this.__evaluateStack(),e.forEach(function(l,d){var M=t(l,d,u,i);Array.isArray(M)&&(r[d]=M,n=!0);var p=l[0]===l[0].toLowerCase();switch(l[0]){case"m":case"M":u=l[1]+(p?u:0),i=l[2]+(p?i:0),h=u,s=i;return;case"h":case"H":u=l[1]+(p?u:0);return;case"v":case"V":i=l[1]+(p?i:0);return;case"z":case"Z":u=h,i=s;return;default:u=l[l.length-2]+(p?u:0),i=l[l.length-1]+(p?i:0)}}),!n)return this;for(f=[],c=0;c<e.length;c++)if(typeof r[c]<"u")for(o=0;o<r[c].length;o++)f.push(r[c][o]);else f.push(e[c]);return this.segments=f,this};v.prototype.abs=function(){return this.iterate(function(t,a,e,r){var n=t[0],u=n.toUpperCase(),i;if(n!==u)switch(t[0]=u,n){case"v":t[1]+=r;return;case"a":t[6]+=e,t[7]+=r;return;default:for(i=1;i<t.length;i++)t[i]+=i%2?e:r}},!0),this};v.prototype.rel=function(){return this.iterate(function(t,a,e,r){var n=t[0],u=n.toLowerCase(),i;if(n!==u&&!(a===0&&n==="M"))switch(t[0]=u,n){case"V":t[1]-=r;return;case"A":t[6]-=e,t[7]-=r;return;default:for(i=1;i<t.length;i++)t[i]-=i%2?e:r}},!0),this};v.prototype.unarc=function(){var t=this.segments;return this.iterate(function(a,e,r,n){var u,i,h,s=[],c=a[0],o;return c!=="A"&&c!=="a"?null:(c==="a"?(i=r+a[6],h=n+a[7]):(i=a[6],h=a[7]),u=Mt(r,n,i,h,a[4],a[5],a[1],a[2],a[3]),u.length===0?[[a[0]==="a"?"l":"L",a[6],a[7]]]:(u.forEach(function(f){s.push(["C",f[2],f[3],f[4],f[5],f[6],f[7]])}),e+1<t.length&&(o=t[e+1],o[0]==="S"?t[e+1]=["C",i,h,o[1],o[2],o[3],o[4]]:o[0]==="s"&&(t[e+1]=["c",0,0,o[1],o[2],o[3],o[4]])),s))}),this};v.prototype.unshort=function(){var t=this.segments,a,e,r,n,u;return this.iterate(function(i,h,s,c){var o=i[0],f=o.toUpperCase(),l;h&&(f==="T"?(l=o==="t",r=t[h-1],r[0]==="Q"?(a=r[1]-s,e=r[2]-c):r[0]==="q"?(a=r[1]-r[3],e=r[2]-r[4]):(a=0,e=0),n=-a,u=-e,l||(n+=s,u+=c),t[h]=[l?"q":"Q",n,u,i[1],i[2]]):f==="S"&&(l=o==="s",r=t[h-1],r[0]==="C"?(a=r[3]-s,e=r[4]-c):r[0]==="c"?(a=r[3]-r[5],e=r[4]-r[6]):(a=0,e=0),n=-a,u=-e,l||(n+=s,u+=c),t[h]=[l?"c":"C",n,u,i[1],i[2],i[3],i[4]]))}),this};N.exports=v});var wt=S((bt,W)=>{W.exports=G()});return wt();})();


const settingsStorage35={
 getItem(key){const own=localStorage.getItem('studio35:'+key);return own===null?localStorage.getItem(key):own},
 setItem(key,value){localStorage.setItem('studio35:'+key,value)},
 removeItem(key){localStorage.setItem('studio35:'+key,'')}
};
const data=catalog35.map(entry=>entry[0]), baseLetters=Object.fromEntries(catalog35.map(([r,m])=>[r[0],m]));
const chunkById35=new Map(catalog35.map(([row,,chunk])=>[row[0],chunk]));
const assets35=new Map(), readyChunks35=new Set(), baseHeadings={},atlas11={};
let loading35, loadingKey35;
const asset35=name=>'assets/'+name+'?v=35s6-afa59a899c';
function once35(key,run){
 if(!assets35.has(key))assets35.set(key,Promise.resolve().then(run).catch(e=>{assets35.delete(key);throw e}));
 return assets35.get(key)
}
async function response35(name){const r=await fetch(asset35(name));if(!r.ok)throw Error(name+' · HTTP '+r.status);return r}
const wasm35=()=>once35('wasm',async()=>new Uint8Array(await (await response35('pathkit.wasm')).arrayBuffer()));
const jsx35=()=>once35('jsx',async()=>(await response35('illustrator.jsx')).text());
const loadKit35=()=>once35('kit',()=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=asset35('pathkit.js');script.onload=resolve;script.onerror=()=>reject(Error('PathKit'));document.head.append(script)}));
function assetsReady35(){
 const {list}=update14(),chunks=[...new Set(list.map(r=>chunkById35.get(r[0])).filter(Boolean))].filter(k=>!readyChunks35.has(k));
 const fonts=!!$('header35')&&$('header35').value!=='off'||!!active20()||$('headFont11').value!=='Inter'||$('font11').value!=='Inter';
 const headFiles=[];if(!active20()&&($('titles').checked||$('counts').checked)){headFiles.push('titles.json');if($('counts').checked){const counts=new Map();for(const f of list)counts.set(f[2],(counts.get(f[2])||0)+1);for(const n of new Set(counts.values()))if(n<=349)headFiles.push('counts-'+Math.floor(n/16)+'.json')}}
 const files=[...chunks.map(k=>'flags-'+k+'.json'),...headFiles.filter(k=>!readyChunks35.has(k)),...(fonts&&!Object.keys(atlas11).length?['fonts.json']:[])];
 if(!files.length)return true;
 const key=files.join('|');if(key===loadingKey35)return false;
 loadingKey35=key;$('paintStatus').textContent='Загрузка набора…';$('save').disabled=$('eps').disabled=true;
 loading35=Promise.all(files.map(name=>once35(name,async()=>{
  const value=await (await response35(name)).json();
  if(name==='fonts.json')Object.assign(atlas11,value);
  else if(!name.startsWith('flags-')){Object.assign(baseHeadings,value);readyChunks35.add(name);headerBanks11.clear()}
  else{for(const [id,art,label] of value){by14.get(id).splice(9,3,...art);baseLetters[id]=label}readyChunks35.add(name.slice(6,-5));labelBanks11.clear()}
 }))).then(()=>{if(key===loadingKey35){loadingKey35='';render()}}).catch(e=>{loadingKey35='';$('paintStatus').textContent='Ошибка загрузки · '+e.message;throw e});
 loading35.catch(()=>{});return false
}
async function chunk35(key){
 const name='flags-'+key+'.json';await once35(name,async()=>{
 const rows=await (await response35(name)).json();for(const [id,art,label] of rows){by14.get(id).splice(9,3,...art);baseLetters[id]=label}
 readyChunks35.add(key);labelBanks11.clear()
 })
}

const $=id=>document.getElementById(id), names=['Европа','Азия','Африка','Северная Америка','Южная Америка','Океания','Антарктида','Международные'], en=['Europe','Asia','Africa','North-America','South-America','Oceania','Antarctica','International'];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
$('regions').innerHTML=names.map((n,i)=>'<label><input type="checkbox" id="c'+i+'" '+(i===0?'checked':'')+'>'+n+'<small id="n'+i+'"></small></label>').join('');
const shapes=[
 ['rect','Прямоугольник'],['square','Квадрат',1],['circle','Круг',1],['oval','Овал'],['round','Скруглённый прямоугольник'],
 ['soft','Скруглённый квадрат',1],['squircle','Сквиркл',1],['pill','Капсула'],['hex','Шестиугольник',1],['oct','Восьмиугольник',1],
 ['diamond','Ромб',1],['triangle','Треугольник',1],['shield','Щит',.9],['heart','Сердце',1],['pin','Метка на карте',.78],
 ['pennant','Вымпел'],['ribbon','Лента с вырезом'],['star','Звезда',1],['bubble','Облачко сообщения'],['stamp','Почтовая марка'],['pentagon','Пятиугольник',1],['tag','Бирка'],['arch','Арка'],['ticket','Билет'],['cross','Крест',1],['kite','Воздушный змей',1]
];
const fmt=n=>+n.toFixed(6);
function outline(id,w,h,radii=[18,18,18,18],unit='pct',smooth=false){
 const side=Math.min(w,h);
 const path=(...arr)=>arr.map(n=>typeof n==='number'?fmt(n):n).join(' ');
 const poly=ps=>'M'+ps.map(([x,y])=>path(x*w,y*h)).join(' L')+' Z';
 if(id==='rect'||id==='square')return '';
 if(id==='circle'||id==='oval')return path('M',0,h/2,'A',w/2,h/2,0,1,1,w,h/2,'A',w/2,h/2,0,1,1,0,h/2,'Z');
 if(['round','soft','squircle','pill'].includes(id)){
  const [a,b,c,d]=radii.map(r=>['pill','squircle'].includes(id)?side/2:Math.min(side/2,unit==='pct'?side*r/100:r));
  const k=id==='squircle' ? .087:smooth&&id!=='pill' ? .21:.44771525;
  return path('M',a,0,'H',w-b,'C',w-k*b,0,w,k*b,w,b,'V',h-c,'C',w,h-k*c,w-k*c,h,w-c,h,'H',d,'C',k*d,h,0,h-k*d,0,h-d,'V',a,'C',0,k*a,k*a,0,a,0,'Z');
 }
 if(id==='hex')return poly([[.5,0],[1,.25],[1,.75],[.5,1],[0,.75],[0,.25]]);
 if(id==='oct')return poly([[.293,0],[.707,0],[1,.293],[1,.707],[.707,1],[.293,1],[0,.707],[0,.293]]);
 if(id==='diamond')return poly([[.5,0],[1,.5],[.5,1],[0,.5]]);
 if(id==='triangle')return poly([[.5,0],[1,1],[0,1]]);
 if(id==='shield')return path('M',0,0,'H',w,'V',.39*h,'C',w,.69*h,.83*w,.865*h,.5*w,h,'C',.17*w,.865*h,0,.69*h,0,.39*h,'Z');
 if(id==='heart')return path('M',.5*w,h,'C',.4*w,.87*h,0,.63*h,0,.30*h,'C',0,.008*h,.30*w,-.114*h,.5*w,.137*h,'C',.70*w,-.114*h,w,.008*h,w,.30*h,'C',w,.63*h,.60*w,.87*h,.5*w,h,'Z');
 if(id==='pin')return path('M',w/2,h,'C',.398*w,.9*h,0,.615*h,0,.39*h,'A',w/2,.39*h,0,0,1,w,.39*h,'C',w,.615*h,.602*w,.90*h,w/2,h,'Z');
 if(id==='pennant')return poly([[0,0],[1,.5],[0,1]]);
 if(id==='ribbon')return poly([[0,0],[1,0],[.81,.5],[1,1],[0,1]]);
 if(id==='star')return poly(Array.from({length:10},(_,i)=>{const a=Math.PI*(i/5-.5),r=i%2 ? .254:.5;return [.5+Math.cos(a)*r/.951056516,(.5+Math.sin(a)*r)/.904508498]}));
 if(id==='bubble'){
  const r=side*.155,v=h*.818;
  return path('M',r,0,'H',w-r,'Q',w,0,w,r,'V',v-r,'Q',w,v,w-r,v,'H',w*.424,'L',w*.196,h,w*.238,v,'H',r,'Q',0,v,0,v-r,'V',r,'Q',0,0,r,0,'Z')
 }
 if(id==='pentagon')return poly([[.5,0],[1,.38],[.82,1],[.18,1],[0,.38]]);
 if(id==='tag')return poly([[0,.5],[.23,0],[1,0],[1,1],[.23,1]]);
 if(id==='kite')return poly([[.5,0],[1,.35],[.5,1],[0,.35]]);
 if(id==='cross')return poly([[.32,0],[.68,0],[.68,.32],[1,.32],[1,.68],[.68,.68],[.68,1],[.32,1],[.32,.68],[0,.68],[0,.32],[.32,.32]]);
 if(id==='arch')return path('M',0,h,'V',h*.5,'A',w*.5,h*.5,0,0,1,w,h*.5,'V',h,'Z');
 if(id==='ticket')return poly([[0,0],[1,0],[1,.35],[.94,.5],[1,.65],[1,1],[0,1],[0,.65],[.06,.5],[0,.35]]);
 if(id==='stamp'){
  let d='M0 0';
  for(const [x,y,dx,dy,len] of [[0,0,1,0,w],[w,0,0,1,h],[w,h,-1,0,w],[0,h,0,-1,h]]){
   const count=Math.min(24,Math.max(6,Math.round(9*len/side))),step=len/count,r=Math.min(step*.32,side*.036);
   for(let i=0;i<count;i++){
    const mid=(i+.5)*step;
    d+=' '+path('L',x+dx*(mid-r),y+dy*(mid-r),'A',r,r,0,0,0,x+dx*(mid+r),y+dy*(mid+r));
   }
   d+=' '+path('L',x+dx*len,y+dy*len);
  }
  return d+' Z'
 }
 throw Error('Unknown shape')
}
$('shapes').innerHTML=shapes.map(([id,name,ratio])=>{
 const w=(ratio||1.5)*24,h=24,d=outline(id,w,h)||'M0 0H'+w+'V24H0Z';
 return '<button type="button" data-shape="'+id+'" title="'+name+'" aria-label="'+name+'"><svg width="34" height="27" viewBox="-1 -1 '+(w+2)+' 26"><path d="'+d+'" fill="currentColor"/></svg></button>'
}).join('');
const cornerIds=['tl','tr','bl','br'];
$('corners').innerHTML=['Верхний левый','Верхний правый','Нижний левый','Нижний правый'].map((s,i)=>'<label>'+s+'<input type="number" min="0" max="50" value="18" id="'+cornerIds[i]+'"></label>').join('');
const pick=id=>{$('shape').value=id;clearTimeout(timer);render()};
$('shapes').onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.shape)};
$('plain').onclick=()=>{for(const k of ['radius','slider',...cornerIds])$(k).value=18;$('units').value='pct';$('linked').checked=true;$('smooth').checked=false;pick('rect')};
function limits(){
 const max=$('units').value==='pct'?50:Math.floor(num('height')/2);
 for(const id of ['radius','slider',...cornerIds]){$(id).max=max;if(+$(id).value>max)$(id).value=max}
}
function syncCorners(e){
 const id=e.target.id;
 if(id==='units'){
  const scale=$('units').value==='pct'?100/num('height'):num('height')/100;
  const vals=['radius',...cornerIds].map(k=>Math.round(+$(k).value*scale));limits();
  ['radius',...cornerIds].forEach((k,i)=>$(k).value=vals[i]);
 }
 if(id==='slider')$('radius').value=$('slider').value;
 if(id==='linked'&&!$('linked').checked)cornerIds.forEach(k=>$(k).value=$('radius').value);
 $('slider').value=$('radius').value;
}
function currentShape(){
 const def=shapes.find(s=>s[0]===(look.finish==='badge'?'circle':$('shape').value))||shapes[0], [id,title,fixed]=def;
 const corners=id==='soft'||id==='round';
 limits();
 $('shapeName').textContent=title;
 for(const b of $('shapes').children)b.setAttribute('aria-pressed',b.dataset.shape===id);
 $('cornerBox').hidden=!corners;
 $('corners').hidden=$('linked').checked;
 $('radius').disabled=$('slider').disabled=!$('linked').checked;
 $('ratio').disabled=!!fixed;
 $('shapeHelp').textContent=(fixed?'Пропорции заданы формой. ':'')+(corners?'Радиус до половины короткой стороны. ':'')+(id!=='rect'?'Края рисунка скрывает векторная маска.':'');
 const radii=$('linked').checked?Array(4).fill(num('radius')):['tl','tr','br','bl'].map(num);
 return {id,fixed,radii,unit:$('units').value,smooth:$('smooth').checked}
}
function shapeMask(w,h,code){
 const {radii,unit,smooth}=geometry,id=shape23(code);
 return outline(id,w,h,radii,unit,smooth)
}

let geometry;
function placement(code){
 if(code!=='JP'&&code!=='BR')return [1,0,0];
 return ({star:[.57,0,.03],pin:[.86,0,-.11],triangle:[.60,0,.17],heart:[.76,0,-.055],pennant:[.57,-.2,0],bubble:[.86,0,-.09],diamond:[.86,0,0],ribbon:[.86,-.07,0],shield:[.91,0,-.06]})[shape23(code)]||[1,0,0]
}
const tests9={open:'Открытые подконтуры',empty:'Пустые объекты',hidden:'Невидимые объекты',point:'Одиночные точки',dup:'Возможные дубли',stroke:'Обводки',raster:'Растровые вставки',outside:'Выход за артборд',alpha:'Прозрачность',gradient:'Градиентные заливки',mask:'Маски',fallback:'Щадящий режим',preview:'Сохранено из предпросмотра'};
function record9(){return Object.fromEntries(Object.keys(tests9).map(k=>[k,0]))}
const pause22=()=>new Promise(resolve=>setTimeout(resolve,0));
function* inspect9(K,root,repair=false,counts=record9(),byFlag=null,extent=null){
 const doc=root.ownerDocument,defaults={fill:'black',stroke:'none','stroke-width':'1','fill-opacity':'1','stroke-opacity':'1',visibility:'visible','fill-rule':'nonzero',color:'black'};
 const hiddenColor=c=>/^(none|transparent)$/i.test(c)||/^rgba\(.*[,/]\s*0\s*\)$/.test(c);
 function* walk(n,m,parent,alpha,hidden,rec,seen){
  yield n;
  const tag=n.localName;
  if(['title','desc','defs','marker','clipPath','linearGradient','radialGradient','metadata'].includes(tag))return;
  if(byFlag&&n.id.startsWith('flag_'))rec=byFlag.get(n.id.slice(5)).left;
  let attr=k=>n.style?.getPropertyValue(k)||n.getAttribute(k);
  let s={...parent};for(const k in parent){let v=attr(k);if(v&&v!=='inherit')s[k]=v}
  const list=n.transform?.baseVal;for(let i=0;i<(list?.numberOfItems||0);i++)m=m.multiply(list.getItem(i).matrix);
  alpha*=Number(attr('opacity')||1);hidden=hidden||attr('display')==='none'||alpha===0;
  if(!repair&&(attr('clip-path')||attr('mask')))rec.mask++;
  if(tag==='g'||tag==='svg'){
   const set=new Map();
   for(const child of [...n.children])yield* walk(child,m,s,alpha,hidden,rec,set);
   if(tag==='g'&&!n.querySelector('g,path,rect,circle,ellipse,polygon,polyline,line,use,image')&&!n.id){
    rec.empty++;if(repair)n.remove()
   }
   return
  }
  if(tag==='image'||tag==='feImage'){rec.raster++;return}
  const d=basicPath(n);
  if(d==null)return;
  const stroke=!hiddenColor(s.stroke)&&parseFloat(s['stroke-width'])>0&&+s['stroke-opacity']>0;
  const fill=!hiddenColor(s.fill)&&+s['fill-opacity']>0;
  const remove=k=>{rec[k]++;if(repair)n.remove()};
  if(!d.trim())return remove('empty');
  if(hidden||s.visibility==='hidden'||s.visibility==='collapse'||(!stroke&&!fill))return remove('hidden');
  const parsed=svgpath(d).abs().unshort();
  if(parsed.err)throw Error('Недопустимый контур SVG');
  const paths=[];let run=[];
  for(const c of parsed.segments){if(c[0]==='M'&&run.length){paths.push(run);run=[]}run.push(c)}
  if(run.length)paths.push(run);
  const result=[];let changed=false;
  for(const part of paths){
   const moveOnly=part.every(c=>c[0]==='M'||c[0]==='Z');
   if(moveOnly){rec.point++;if(repair){changed=true;continue}}
   else if(part.at(-1)[0]!=='Z'){
    if(!repair)rec.open++;
    else if(!stroke&&fill&&tag==='path'&&$('close9').checked){part.push(['Z']);rec.open++;changed=true}
   }
   if(repair)for(const segment of part)result.push(segment)
  }
  if(repair&&!result.length){n.remove();return}
  if(changed){parsed.segments=result;n.setAttribute('d',parsed.toString())}
  const pathData=parsed.toString();
  const p=K.FromSVGString(pathData);
  if(!p)throw Error('Не удалось прочитать кривую');
  let b;
  try{
   p.transform(m.a,m.c,m.e,m.b,m.d,m.f,0,0,1);
   b=p.computeTightBounds();
   if(!stroke&&(b.fBottom===b.fTop||b.fLeft===b.fRight)){
    if(b.fBottom===b.fTop&&b.fLeft===b.fRight){if(!paths.every(a=>a.every(c=>['M','Z'].includes(c[0]))))remove('point')}
    else remove('empty');return
   }
  }finally{p.delete()}
  const paints=[fill?s.fill:'',stroke?s.stroke:''];
  const grad=paints.some(c=>c.includes('url('));
  const transparent=alpha<1||(fill&&+s['fill-opacity']<1)||(stroke&&+s['stroke-opacity']<1)||paints.some(c=>/rgba\(|^#[\da-f]{8}$/i.test(c))||
   paints.some(c=>[...(doc.getElementById(c.match(/#([^)'"]+)/)?.[1]||'')?.querySelectorAll('stop')||[])].some(stop=>Number(stop.style.stopOpacity||stop.getAttribute('stop-opacity')||1)<1));
  const key=JSON.stringify([pathData,m.a,m.b,m.c,m.d,m.e,m.f,s,alpha]);
  if(seen.has(key)){
   if(!repair)rec.dup++;
   else if($('duplicates9').checked&&seen.get(key)===n.previousElementSibling&&!stroke&&!grad&&!transparent&&n.isEqualNode(seen.get(key))){remove('dup');return}
  }
  seen.set(key,n);
  if(repair)return;
  if(grad)rec.gradient++;
  if(transparent)rec.alpha++;
  if(stroke)rec.stroke++;
  const pad=stroke?parseFloat(s['stroke-width'])/2:0,dx=pad*Math.hypot(m.a,m.c),dy=pad*Math.hypot(m.b,m.d);
  if(extent&&n.id!=='Artboard_background'){
   extent[0]=Math.min(extent[0],b.fLeft-dx);extent[1]=Math.min(extent[1],b.fTop-dy);
   extent[2]=Math.max(extent[2],b.fRight+dx);extent[3]=Math.max(extent[3],b.fBottom+dy)
  }
  if(b.fLeft-dx<-.01||b.fTop-dy<-.01||b.fBottom+dy>H+.01||b.fRight+dx>W+.01)rec.outside++
 }
 yield* walk(root,new DOMMatrix(),defaults,1,false,counts,new Map());
 return counts
}
let checked9=null;
async function review9(K,source,map){
 const doc=new DOMParser().parseFromString(source,'image/svg+xml');
 if(doc.querySelector('parsererror'))throw Error('Ошибка проверки разметки');
 const rows=new Map([['sheet',{name:'Оформление листа',left:record9(),fixed:record9()}]]);
 for(let el of items){
  const code=el.f[0],a=map?.get(code);
  const row={name:code+' · '+el.f[1],fixed:a?.stats.fixed||record9(),left:record9()};
  if(a){row.fixed.mask=a.stats.masks;if(a.previewFallback)row.left.preview++;else if(!a.merged||a.limited)row.left.fallback++}
  rows.set(code,row)
 }
 const extent=[W,H,0,0];
 let tick=performance.now(),index=0;
 for(const node of inspect9(K,doc.documentElement,false,rows.get('sheet').left,rows,extent)){
  if(node.id?.startsWith('flag_'))++index;
  if(performance.now()-tick>22){
   $('paintStatus').textContent='Проверка листа · '+Math.min(index,items.length)+' / '+items.length;
   await pause22();if(batch12.running)await gate12();tick=performance.now()
  }
 }
 const bounds13=[Math.max(0,extent[0]),Math.max(0,extent[1]),Math.min(W,extent[2]),Math.min(H,extent[3])];
 const summary={name:'Весь лист',fixed:record9(),left:record9()};
 for(const row of rows.values())for(let k in tests9)for(let type of ['fixed','left'])summary[type][k]+=row[type][k];
 return {rows:[...rows.values()],summary,bounds13}
}
function present9(){
 const {rows,summary}=checked9;
 const list=(o)=>Object.entries(o).filter(([,v])=>v).map(([k,v])=>tests9[k]+' · '+v).join(', ')||'—';
 const flagged=rows.filter(row=>Object.values(row.left).some(Boolean));
 $('qaTitle').textContent='Проверка вектора · '+(rows.length-1)+' флагов';
 $('qaMeta').textContent=W+' × '+H+' px · '+(checked9.clean?'После очистки':'Без исправлений')+' · '+(flagged.length?'Разделов с замечаниями — '+flagged.length:'Замечаний нет');
 $('qaGrid').innerHTML=Object.entries(tests9).map(([k,v])=>'<div tabindex="0" role="button" aria-pressed="false" data-key="'+k+'" class="'+(summary.left[k]?'warn':'')+'"><b>'+summary.left[k]+'</b> '+v+(summary.fixed[k]?'<small>Исправлено '+summary.fixed[k]+'</small>':'')+'</div>').join('');
 $('qaRows').replaceChildren();$('qaFilter').textContent='';
 const cards=[...$('qaGrid').children];
 for(const card of cards){
  card.onclick=()=>{
   const active=card.getAttribute('aria-pressed')!=='true',k=card.dataset.key;
   cards.forEach(x=>x.setAttribute('aria-pressed',String(x===card&&active)));
   let count=0;
   for(const tr of $('qaRows').children){tr.hidden=active&&!tr.row9.left[k]&&!tr.row9.fixed[k];if(!tr.hidden)count++}
   $('qaFilter').textContent=active?tests9[k]+' · показано разделов — '+count+' · повторный выбор снимает фильтр':''
  };
  card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click()}}
 }
 for(let row of [...flagged,...rows.filter(r=>!flagged.includes(r))]){
  const tr=document.createElement('tr');tr.row9=row;
  for(let value of [row.name,list(row.fixed),list(row.left)]){let td=document.createElement('td');td.textContent=value;tr.append(td)}
  $('qaRows').append(tr)
 }
 $('qa').showModal()
}
$('csv9').onclick=()=>{
 const rows=[['Раздел','Проверка','Исправлено','Осталось']];
 for(const r of [checked9.summary,...checked9.rows])for(const k in tests9)rows.push([r.name,tests9[k],r.fixed[k],r.left[k]]);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(row=>row.map(s=>'"'+String(s).replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 a.download=filename.replace(/\.svg$/,'-audit.csv');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)
};
$('audit9').onclick=async()=>{if(await exportSheet())present9()};
// Rational quadratic arcs produced by the stroke expander. Match the endpoint
// tangents and midpoint, splitting large sweeps before conversion to cubics.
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

let skia;
async function getKit(){await loadKit35();return skia??=PathKitInit({wasmBinary:await wasm35()})}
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
 return out.map(c=>'MLQ?CZ'[c[0]]+c.slice(1).map(v=>+v.toPrecision(9)).join(' ')).join('')
}
async function cleanFlag(K,el,merge=true,retry=0,limited=false){
 const {w,h,ready,f}=el,code=f[0],stats={fixed:record9(),masks:0,joins:0,points:0},pool=[];
 const xml=!el.f[12]&&!el.brush&&!look.active&&currentFx.type==='off'?bendArtwork(ready,w,h,{type:'expand'},code):ready;
 const doc=new DOMParser().parseFromString(svg(w,h,xml),'image/svg+xml'),root=doc.documentElement.firstElementChild;
 const hold=p=>{if(!p)throw Error('Некорректная геометрия');pool.push(p);return p};
 const apply=(p,m)=>p.transform(m.a,m.c,m.e,m.b,m.d,m.f,0,0,1);
 const mat=(n,m)=>{let t=n.transform?.baseVal.consolidate()?.matrix;return t?m.multiply(t):m};
 const path=(n,rule)=>{
  let d=n.getAttribute('d');if(/[aA]/.test(d))d=svgpath(d).abs().unshort().unarc().toString();
  let p=hold(K.FromSVGString(d));if(rule==='evenodd')p.setFillType(K.FillType.EVENODD);return p
 };
 const op=(p,b,k)=>{if((!retry||k!=="INTERSECT")&&p.op(b,K.PathOp[k]))return p;
  const z=p.computeTightBounds(),u=-(z.fLeft+z.fRight)/2,v=-(z.fTop+z.fBottom)/2;
  for(let scale of [retry||3.21,17.37,104.1]){
   const m=new DOMMatrix().scale(scale).translate(u,v);
   let a=apply(hold(p.copy()),m),c=apply(hold(b.copy()),m);
   if(a.op(c,K.PathOp[k]))return apply(a,m.inverse())
  }
  throw Error('Ошибка контуров')};
 function clip(n,m,rule){
  m=mat(n,m);rule=n.getAttribute('clip-rule')||rule;
  if(n.localName==='path')return apply(path(n,rule),m);
  let p;for(let child of n.children){let q=clip(child,m,rule);p=p?op(p,q,'UNION'):q}return p
 }
 function inside(p,mask,pad){
  const b=p.computeTightBounds(),x=b.fLeft-pad,y=b.fTop-pad,r=b.fRight+pad,t=b.fBottom+pad;
  let box=hold(K.NewPath());box.rect(x,y,r-x,t-y);
  return !op(box,mask,'DIFFERENCE').toCmds().length
 }
 let last=null;
 function emit(n,p,m,color,canMerge){
  if(!p.toCmds().length){n.remove();return}
  if(canMerge&&merge&&last&&last.color===color){
   const together=hold(last.p.copy());
   if(together.op(p,K.PathOp.UNION)&&together.toCmds().length&&together.toCmds().length<=last.p.toCmds().length+p.toCmds().length+2){
    n.remove();n=last.n;m=last.m;p=together;stats.joins++
   }
  }
  last=canMerge?{p,m,n,color}:null;
  const local=apply(hold(p.copy()),m.inverse());
  stats.points-=Number(n._saved||0);const before=stats.points;
  const d=compactPath(local.toCmds(),h*.0000006/Math.max(Math.hypot(m.a,m.b),Math.hypot(m.c,m.d)),stats);
  if(/[?]|NaN|Infinity/.test(d))throw Error('Ошибка кривой');
  n._saved=stats.points-before;n.setAttribute('d',d);n.style.removeProperty('fill-rule');n.setAttribute('fill-rule',p.getFillTypeString())
 }
 function* walk(n,m,mask,parent){
  yield;
  if(!['path','g'].includes(n.localName)||n.id==='label_'+code)return;
  m=mat(n,m);
  const style={...parent};
  for(let k of Object.keys(parent)){const v=n.style.getPropertyValue(k)||n.getAttribute(k);if(v&&v!=='inherit')style[k]=v}
  if(+parent.opacity!==1)style.opacity=0;
  const cp=n.getAttribute('clip-path');
  if(cp){
   const c=clip(doc.getElementById(cp.slice(5,-1)),m);
   mask=mask?op(c,mask,'INTERSECT'):c;n.removeAttribute('clip-path');stats.masks++
  }
  if(n.localName==='g'){for(const child of [...n.children])yield* walk(child,m,mask,style);return}
  let p=path(n,style['fill-rule']),q=apply(hold(p.copy()),m);
  const stroke=style.stroke!=='none'&&parseFloat(style['stroke-width'])>0;
  const width=parseFloat(style['stroke-width']),pad=stroke?width*Math.hypot(m.a,m.b,m.c,m.d)*Math.max(1,+style['stroke-miterlimit'])/2:0;
  const safe=!mask||inside(q,mask,pad);
  const expand=stroke&&!limited&&$('outline9').checked&&!style.stroke.includes('url(')&&!n.style.markerStart&&!n.style.markerEnd&&(!n.style.strokeDasharray||n.style.strokeDasharray==='none')&&Number(n.style.opacity||n.getAttribute('opacity')||1)===1;
  if(safe&&!expand&&(stroke||!merge||/[aA]/.test(n.getAttribute('d')))){last=null;return}
  const flat=style.opacity==1&&style['fill-opacity']==1&&/^(#[\da-f]+|white|black|red|blue|green)$/i.test(style.fill);
  if(stroke){
   last=null;
   const line=hold(p.copy());
   if(!line.stroke({width,join:K.StrokeJoin[style['stroke-linejoin'].toUpperCase()],cap:K.StrokeCap[style['stroke-linecap'].toUpperCase()],miter_limit:+style['stroke-miterlimit']}))throw Error('Обводка');
   const part=n.cloneNode(false);
   if(style['paint-order'].startsWith('stroke'))n.before(part);else n.after(part);
   for(const a of [n,part]){a.style.removeProperty('stroke');a.setAttribute('stroke','none')}
   part.style.removeProperty('fill');part.setAttribute('fill',style.stroke);part.style.removeProperty('fill-opacity');part.setAttribute('fill-opacity',style['stroke-opacity']);
   const world=apply(line,m);
   // Skia strokes may include rational arcs. Convert only the stroke outline.
   const outline=strokeCurves9(K,world,hold);
   stats.fixed.stroke++;
   emit(part,safe?outline:op(outline,mask,'INTERSECT'),m,style.stroke,false)
  }
  if(style.fill==='none'){n.remove();return}
  emit(n,safe?q:op(q,mask,'INTERSECT'),m,style.fill,!stroke&&flat)
 }
 function anchors(){
  let count=0;
  for(const n of root.querySelectorAll('path')){
   if(n.closest('defs,[id^="label_"]'))continue;
   for(const c of svgpath(n.getAttribute('d')).segments)if(c[0].toUpperCase()!=='Z')count++
  }
  return count
 }
 try{
  stats.before=anchors();
  let tick=performance.now();
  for(const ignored of walk(root,new DOMMatrix(),null,{fill:'black',stroke:'none','stroke-width':1,'stroke-miterlimit':4,'stroke-linecap':'butt','stroke-linejoin':'miter','paint-order':'normal','fill-rule':'nonzero','fill-opacity':1,'stroke-opacity':1,opacity:1})){
   if(performance.now()-tick>22){await pause22();tick=performance.now()}
  }
  root.querySelectorAll('clipPath').forEach(n=>n.remove());
  for(let n of [...root.querySelectorAll('g,defs')].reverse())if(!n.children.length)n.remove();
  for(const ignored of inspect9(K,root,true,stats.fixed)){if(performance.now()-tick>22){await pause22();tick=performance.now()}}
  const result=new XMLSerializer().serializeToString(root);
  if(/clip-path|clipPath|<mask|NaN|Infinity/.test(result))throw Error('Маска не удалена');
  stats.after=anchors();return {result,stats}
 }finally{for(let p of pool)p.delete()}
}
async function difference(el,result,size=440){
 const w=Math.ceil(size*el.w/el.h),h=size;
 async function pixels(body){
  const canvas=document.createElement('canvas');canvas.width=w+12;canvas.height=h+12;
  const ctx=canvas.getContext('2d',{willReadFrequently:true}),img=new Image(),url=URL.createObjectURL(blob(svg(w+12,h+12,'<g transform="translate(6 6) scale('+w/el.w+' '+h/el.h+')">'+body+'</g>')));
  try{img.src=url;await img.decode();ctx.drawImage(img,0,0);return ctx.getImageData(0,0,w+12,h+12).data}finally{URL.revokeObjectURL(url);canvas.width=canvas.height=0}
 }
 const [a,b]=await Promise.all([pixels(el.ready),pixels(result)]);
 let total=0,strong=0,block=0;const stride=w+12,diff=new Uint8Array(a.length/4);
 for(let i=0;i<a.length;i+=4){
  const x=a[i+3],y=b[i+3],d=Math.max(Math.abs(x-y),Math.abs(x*a[i]-y*b[i])/255,Math.abs(x*a[i+1]-y*b[i+1])/255,Math.abs(x*a[i+2]-y*b[i+2])/255);
  total+=d;if(d>100){
   strong++;const j=i>>2;diff[j]=1;
   if(diff[j-1]&&diff[j-2]&&diff[j-stride]&&diff[j-stride-1]&&diff[j-stride-2]&&diff[j-stride*2]&&diff[j-stride*2-1]&&diff[j-stride*2-2])block++
  }
 }
 return [total/(w*h),strong/(w*h),block]
}
let cleaning=false;
// Materialize all visible paint in object coordinates, before laying objects on a sheet.
const visualFlags35=new Map(),cuts35=new Map();let worker35,seq35=0;
const db35=new Promise(resolve=>{const r=indexedDB.open('vector-studio-cuts-35s6-afa59a899c',1);r.onupgradeneeded=()=>r.result.createObjectStore('paths');r.onsuccess=()=>resolve(r.result);r.onerror=()=>resolve(null)});
async function cached35(key,value){
 try{const db=await db35;if(!db)return;return await new Promise((resolve,reject)=>{const tx=db.transaction('paths',value===undefined?'readonly':'readwrite'),s=tx.objectStore('paths'),r=value===undefined?s.get(key):s.put(value,key);tx.oncomplete=()=>resolve(r.result);tx.onerror=tx.onabort=()=>reject(tx.error)})}catch{}
}
function snapshot35(el){
 const outer=new DOMParser().parseFromString(svg(el.w,el.box,el.ready),'image/svg+xml').documentElement;
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-100000px;visibility:hidden';document.body.append(host);host.append(outer);
 for(const f of outer.querySelectorAll('filter')){if(f.children.length===1&&f.firstElementChild.localName==='feGaussianBlur'&&!parseFloat(f.firstElementChild.getAttribute('stdDeviation')||0)&&f.getAttribute('width')==='1'&&f.getAttribute('height')==='1'&&f.getAttribute('x')==='0'&&f.getAttribute('y')==='0'){
 for(const n of outer.querySelectorAll('[filter]'))if(n.getAttribute('filter')==='url(#'+f.id+')')n.removeAttribute('filter')
 }}
 const needsBox=!!outer.querySelector('mask,[clipPathUnits="objectBoundingBox"]');
 function read(n){const attrs=Object.fromEntries([...n.attributes].map(a=>[a.name,a.value]));if(n.style)for(const k of n.style)attrs[k]=n.style.getPropertyValue(k);
 for(const k of ['fill','stroke','color'])if(attrs[k]&&!CSS.supports(k,attrs[k]))delete attrs[k];
 const m=n.transform?.baseVal.consolidate()?.matrix,b=needsBox&&n.getBBox?.();
 return [n.localName,attrs,m?[m.a,m.b,m.c,m.d,m.e,m.f]:null,b?[b.x,b.y,b.width,b.height]:null,Array.from(n.children,read)]}
 try{return read(outer.firstElementChild)}finally{host.remove()}
}
async function cutObject34(el,custom=null){
 const h=el.box||el.h,bytes=new TextEncoder().encode(JSON.stringify([el.f[0],el.w,h,el.ready,custom,!!$('gradient35')?.checked]));
 const key=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
 const saved=await cached35(key);if(saved){if(saved.warning)visualFlags35.set(el.f[0],saved.warning);return saved.result||saved}
 if(!worker35){worker35=new Worker(asset35('cut-worker.js'));worker35.onmessage=({data:r})=>{const p=cuts35.get(r.id);if(!p)return;cuts35.delete(r.id);r.error?p.reject(Error(r.error)):p.resolve(r.result)};
 worker35.onerror=e=>{for(const p of cuts35.values())p.reject(Error(e.message));cuts35.clear();worker35.terminate();worker35=null}}
 const tree=snapshot35(el),gradients=!!$('gradient35')?.checked;
 async function attempt(ordered){const id=++seq35;return new Promise((resolve,reject)=>{cuts35.set(id,{resolve,reject});worker35.postMessage({id,el:{tree,ordered,custom,gradients,w:el.w,h:el.h,box:h,f:el.f.slice(0,2)}})})}
 async function matches(result){const [mean,strong,block]=await difference({...el,h},result,Math.max(16,Math.min(320,Math.round(420*h/el.w))));return mean<=2&&strong<=.009&&block<=24}
 let result=await attempt(false);
 if(!custom&&!await matches(result)){result=await attempt(true);if(!await matches(result))throw Error(el.f[1]+' · После вырезания вид отличается от предпросмотра')}
 let warning='';
 if(custom?.prepare&&!await matches(result)){warning=el.f[1]+' · проверь цвета после преобразования в непрозрачные заливки';visualFlags35.set(el.f[0],warning)}
 await cached35(key,{result,warning});return result
}

async function exportSheet(){
 if(cleaning)return;
 cleaning=true;
 const info=$('report'),status=$('paintStatus'),controls=$('controls');
 controls.inert=true;$('reset').disabled=true;
 let code='';
 try{
  if(!await finishPreview())return;
  const clean=$('clean').checked,keepMask=$('maskExport').value==='keep',key=JSON.stringify([W,H,filename,keepMask,inputs.map(i=>i.type==='checkbox'?i.checked:i.value),items.map(e=>[e.f[0],e.x,e.y,urls.get(e.f[0])?.url])]);
  function finish9(record){
   if(!record.organized){
    record.content=organizeLayers30(record.content,items);
    if(record.bridge)record.bridge=organizeLayers30(record.bridge,items);
    record.organized=true
   }
   info.textContent=record.text+(items.some(el=>visualFlags35.has(el.f[0]))?' · Проверь цвета: '+items.filter(el=>visualFlags35.has(el.f[0])).map(el=>el.f[1]).join(', '):'');$('audit9').textContent='Открыть отчёт';filename=record.file;return record.content
  }
  if(checked9?.key===key)return finish9(checked9);
  checked9=null;
  $('save').disabled=$('eps').disabled=true;
  const K=await getKit(), map=new Map();
  for(const [i,el] of items.entries()){
   code=el.f[1];
   if(batch12.running)await gate12();
   status.textContent='Вырезание контуров · '+(i+1)+' / '+items.length+' · '+code;
   map.set(el.f[0],await cutObject34(el))
  }
  const content=preflight35(svg(W,H,assembled(map))),audit=await review9(K,content,null);
  filename=filename.replace(/\.svg$/,'-cut.svg');
  return finish9(checked9={...audit,clean:true,key,content,file:filename,text:'Вектор проверен · '+(new Blob([content]).size/1e6).toFixed(2)+' МБ · объектов: '+items.length});
 }catch(e){if(batch12.running||busy13)throw Error(code+' '+e.message);console.error(e);info.textContent='Очистка остановлена · '+code;msg('Экспорт остановлен '+code+'\n'+e.message)}
 finally{cleaning=false;controls.inert=false;$('reset').disabled=false;$('save').disabled=$('eps').disabled=!items.length;status.textContent=''}
}

// All effects use the same map on artwork, frame and nested clipping paths.
// Coordinates are expressed in units of the flag (excluding the label).
const effects=[
 ['off','Без деформации'],['gentle','Лёгкая волна'],['classic','Классическая волна'],
 ['double','Двойная волна'],['wind','Сильный ветер'],['flying','Свободный край'],
 ['up','Изгиб вверх'],['down','Изгиб вниз'],['s','S-образный изгиб'],
 ['perspective','Перспектива'],['fold','Складка'],['ribbon','Волна ленты'],['iso','Изометрия'],['bulge','Вздутие'],['pinch','Сжатие'],['arc','Дуга']
];
const warpType=$('effect'),strength=$('amount');
warpType.innerHTML=effects.map(([key,text],i)=>'<option value="'+key+'">'+(i?String(i).padStart(2,'0')+' · ':'')+text+'</option>').join('');
function readEffect(){
 const power=num('amount'),type=warpType.value;
 $('ampRead').textContent=power+'%';
 $('effectOptions').hidden=type==='off';
 return {type:power?type:'off',power,reverse:$('reverse').checked}
}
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
const svgNS='http://www.w3.org/2000/svg',xlinkNS='http://www.w3.org/1999/xlink';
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
    const key=(n.getAttributeNS(xlinkNS,'href')||n.getAttribute('href')||'').slice(1);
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
let currentFx={type:'off'},paintNumber=0,renderDone=Promise.resolve(true);
function positioned(str,x,y){return '<g transform="translate('+x+' '+y+')">'+str+'</g>'}
let paintWorker35,paintSeq35=0;const pending35=new Map();
function paintJob35(xml,w,h,code,fx,style,neon){
 if(!paintWorker35){paintWorker35=new Worker(asset35('paint-worker.mjs'),{type:'module'});paintWorker35.onmessage=({data})=>{const p=pending35.get(data.id);if(!p)return;pending35.delete(data.id);data.error?p.reject(Error(data.error)):p.resolve(data.result)};
 paintWorker35.onerror=e=>{for(const p of pending35.values())p.reject(Error(e.message));pending35.clear();paintWorker35.terminate();paintWorker35=null}}
 const id=++paintSeq35;return new Promise((resolve,reject)=>{pending35.set(id,{resolve,reject});paintWorker35.postMessage({id,xml,w,h,code,fx,style,look,shape:shape23(code),neon})})
}

function paintFlags(style){
 const maskId=$('mask135').value,settings=maskId?brushOpts():null;
 const generation=++paintNumber,active=!!maskId||look.active||currentFx.type!=='off',state=JSON.stringify([!!$('gradient35')?.checked,drawing,glass,geometry,currentFx,look,board.font,board.size,ink,maskId,settings]);
 const frag=document.createDocumentFragment(),pending=[];
 const status=$('paintStatus');
 for(const el of items){
  const {f,x,y,w,h,mode}=el,im=new Image(),key=f[0],id=[JSON.stringify(effectOptions35(key)),JSON.stringify(overrides35.get(key)||{}),$('align35')?.value,shape23(key),w,h,mode,style,el.box,state].join('_');
  const prev=urls.get(key);
  im.alt=im.title=f[1]+' · '+letters[key][4][2];
  Object.assign(im.style,{left:(canvas11.x+x*canvas11.k)/W*100+'%',top:(canvas11.y+y*canvas11.k)/H*100+'%',width:w*canvas11.k/W*100+'%',height:el.box*canvas11.k/H*100+'%'});
  if(prev?.id===id){im.src=prev.url;el.ready=prev.ready;el.beforeBrush=prev.beforeBrush;el.brush=prev.brush;el.textureSeed=prev.textureSeed}
  else{im.style.visibility='hidden';pending.push({el,im,id,key})}
  frag.appendChild(im)
 }
 $('sheet').append(frag);resize();
 async function compute(){
  const signatures=items.map(e=>urls.get(e.f[0])).filter(r=>r?.signature35&&!pending.some(p=>p.key===r.key)).map(r=>r.signature35);let tick=performance.now();
  try{
   for(let j=0;j<pending.length;j++){
    if(batch12.running){if(batch12.stop)return false;if(batch12.paused)await gate12()}
    if(generation!==paintNumber)return false;
    const {el,im,id,key}=pending[j],{w,h,box}=el;
    status.textContent='Обработка · '+(j+1)+' / '+pending.length+' · '+el.f[1];
    let ready=group({...el,x:0,y:0});
    const localFx=overrides35.get(key)?.type?{type:overrides35.get(key).type,power:overrides35.get(key).power,reverse:currentFx.reverse}:currentFx;
    const layeredSticker=el.f[12]&&['sticker','paper','enamel','register','screen','satin'].includes(look.finish)&&look.tone==='original'&&currentFx.type==='off';
    if(layeredSticker)ready=await paintJob35(ready.replace(' transform="translate(0 0)"',''),w,h,key,null,true,null);
    const normalizeComplex=el.f[12]&&!layeredSticker&&(look.active||localFx.type!=='off');
    if(normalizeComplex){
     const normalized=await cutObject34({...el,ready},{prepare:true});
     const root=new DOMParser().parseFromString(svg(w,h,normalized),'image/svg+xml').documentElement.firstElementChild;
     const label=root.querySelector('[id="label_'+key+'"]'),defs=root.querySelector('defs');label?.remove();defs?.remove();
     const boundary=shapeMask(w,h,key)||'M0 0H'+w+'V'+h+'H0Z';
     ready='<g id="flag_'+key+'"><defs>'+(defs?.innerHTML||'')+'<clipPath id="bounds_'+key+'"><path d="'+boundary+'"/></clipPath></defs><g clip-path="url(#bounds_'+key+')">'+root.innerHTML+'</g>'+(label?new XMLSerializer().serializeToString(label):'')+'</g>'
    }
    if((active||localFx.type!=='off')&&(!el.f[12]||normalizeComplex)){
     const fx=look.finish==='folded'?{...currentFx,pleat:look.b}:localFx.type==='off'?{type:'expand'}:localFx;
     ready=await paintJob35(ready,w,h,key,fx,look.active,null)
    }
    if(overrides35.get(key)?.sticker)ready=await sticker35(ready,el);
    if(maskId){
     el.beforeBrush=ready;
     const variant=await variant35(maskId,settings,el,generation,signatures);el.brush=variant.path;el.textureSeed=variant.seed;el.signature35=variant.sig;
     if(generation!==paintNumber)return false;
     ready=wrap135(ready,key,el.brush)
    }
    if(drawing.power)ready=await paintJob35(ready,w,h,key,null,false,drawing);
    const custom=effectOptions35(key);if(custom.wear||custom.medium||custom.bottom||Object.keys(custom.colorRules||{}).length)ready=await cutObject34({...el,ready},custom);
    if(/<(?:linearGradient|radialGradient)\b|(?:fill-opacity|stroke-opacity|opacity)=["'](?:0?\.\d+)/.test(ready)){
     ready=await cutObject34({...el,ready},{prepare:true});
    }
    if(generation!==paintNumber)return false;
    const url=URL.createObjectURL(blob(svg(w,box,drawing.power?ready:glassFlag(el,ready))));
    const prev=urls.get(key);if(prev)URL.revokeObjectURL(prev.url);
    urls.set(key,{key,id,url,ready,signature35:el.signature35,textureSeed:el.textureSeed,brush:el.brush,beforeBrush:el.beforeBrush});el.ready=ready;im.src=url;im.style.visibility='';
    if((active||glass.power||drawing.power)&&performance.now()-tick>40&&j+1<pending.length){
     status.textContent='Отрисовка '+(j+1)+' / '+pending.length;
     await new Promise(r=>setTimeout(r,0));tick=performance.now()
    }
   }
   if(generation===paintNumber)status.textContent='';
   return true
  }catch(err){if(generation!==paintNumber)return false;if(maskId)$('problem135').textContent=err.message;console.error(err);status.textContent='Сбой отрисовки: '+err.message;return false}
 }
 renderDone=compute()
}
async function finishPreview(){
 clearTimeout(timer);while(!assetsReady35())await loading35;render();const ticket=paintNumber;
 const ok=await renderDone;
 if(ticket!==paintNumber||!items.length)return false;
 if(!ok){if(batch12.running)throw Error($('paintStatus').textContent);alert($('paintStatus').textContent);return false}
 return true
}

const toneList=[['original','01 · Оригинал'],['pastel','02 · Пастель'],['vintage','03 · Винтаж'],['mono','04 · Монохром'],['outline','05 · Контур']];
const finishList=[['none','Без оформления'],['shadow','06 · Плоская тень'],['sticker','07 · Наклейка'],['badge','08 · Значок'],['folded','09 · Складки'],['glossy','10 · Глянец'],['paper','11 · Слои бумаги'],['enamel','12 · Эмалевая окантовка'],['register','13 · Смещение красок'],['screen','14 · Печатный растр'],['satin','15 · Сатиновая лента']];
for(const [name,list] of [['tone',toneList],['finish',finishList]])for(const [key,title] of list)$(name).add(new Option(title,key));
let look={active:false};
$('resetLook').onclick=()=>{$('tone').value='original';$('finish').value='none';$('toneLevel').value=$('finishLevel').value=100;clearTimeout(timer);render()};
function readLook(){
 let tone=$('tone').value,finish=$('finish').value;
 const a=tone==='original'?0:+$('toneLevel').value/100,b=finish==='none'?0:+$('finishLevel').value/100;
 for(const [name,on] of [['tone',tone!=='original'],['finish',finish!=='none']]){
  $(name+'Pct').textContent=on?$(name+'Level').value+'%':'—';$(name+'Level').disabled=!on
 }
 if(!a)tone='original';if(!b)finish='none';
 const notes={paper:'Три слоя тёплой бумаги под силуэтом.',enamel:'Тонкий золотистый ободок вокруг формы.',register:'Бирюзовый и малиновый оттиски смещены в разные стороны.',screen:'Точки растра нарастают к нижнему краю.',satin:'Две диагональные полосы света проходят по рисунку.',badge:'Значок временно задаёт круглую форму.',folded:'Складки изгибают рисунок и добавляют свет и тени.',glossy:'Блик создаёт градиент и прозрачность.',sticker:'Белая обводка с тенью внутри ячейки.',shadow:'Глубина тени регулируется ползунком.'};
 $('lookNote').textContent=(notes[finish]||'0% отключает выбранный эффект.')+(tone==='outline'?' Проверь мелкие линии на гербах.':'');
 $('plain').disabled=finish==='badge';$('shapes').inert=finish==='badge';$('shapes').style.opacity=finish==='badge'?'.5':'1';
 return {tone,finish,a,b,active:!!(a||b),corner:finish==='glossy'?13*b:finish==='sticker'?4*b:0,suffix:(a?'-'+tone+'-'+$('toneLevel').value:'')+(b?'-'+finish+'-'+$('finishLevel').value:'')}
}
const pigment=document.createElement('canvas').getContext('2d'),colorMemo=new Map();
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

$('undoEffect').onclick=()=>{warpType.value='off';strength.value=60;$('reverse').checked=false;clearTimeout(timer);render()};

const themes11={
 classic:['free','','Inter','Inter',100,100,'#18272a','#596974','#184b44','#657973','#bccfc9',2,'D'],
 paper:['3:2','#ffffff','Inter','Montserrat',95,112,'#162739','#4a647a','#164776','#55718a','#b8c9db',2,'D'],
 navy:['16:9','#11253a','Montserrat','Oswald',93,128,'#f5f8ff','#adc6de','#81ead0','#acc6d8','#48617b',2,'F'],
 sand:['2:3','#fbf0dc','Lora','Lora',104,125,'#402d25','#885436','#873e26','#815337','#ceae8c',3,'A'],
 mint:['1:1','#e0f1eb','Montserrat','Montserrat',90,105,'#133630','#38685c','#105445','#496e64','#a6cac1',4,'E'],
 mono:['4:5','#e6e9ec','DMMono','Oswald',87,130,'#172231','#3b4b5a','#172231','#3b4b5a','#9facbb',1,'B']
};
const colorIds11=['names11','codes11','heads11','nums11','rules11'];
const fieldIds11=['top11','right11','bottom11','left11'];
$('edges11').innerHTML=fieldIds11.map((k,i)=>'<label>'+['Сверху','Справа','Снизу','Слева'][i]+'<input type="number" min="0" max="10000" value="64" id="'+k+'"></label>').join('');
for(const id of ['font11','headFont11'])for(const font of ['Inter','Montserrat','Lora','Oswald','DMMono'])$(id).add(new Option(font==='DMMono'?'DM Mono':font,font));
for(const c of ['#ffffff','#f3f5f7','#fbf0dc','#e0f1eb','#d6e5f7','#11253a','#222629','#000000']){
 const btn=document.createElement('button');btn.type='button';btn.title=c;btn.setAttribute('aria-label','Фон '+c);btn.style.background=c;
 btn.onclick=()=>{$('theme11').value='';$('bg11').value=c;$('paint11').checked=true;matchColors11();render()};
 $('colors11').append(btn)
}
function dark11(){return $('paint11').checked&&$('bg11').value.slice(1).match(/../g).reduce((v,c,i)=>v+parseInt(c,16)*[.299,.587,.114][i],0)<144}
function matchColors11(){const colors=(dark11()?themes11.navy:themes11.classic).slice(6,11);colorIds11.forEach((id,i)=>$(id).value=colors[i])}
$('contrast11').onclick=()=>{$('theme11').value='';matchColors11();render()};
$('swap11').onclick=()=>{[$('width11').value,$('height11').value]=[$('height11').value,$('width11').value];render()};
function theme11(name,reset=false){
 const t=themes11[name];if(!t)return;
 $('board11').value=t[0];$('paint11').checked=!!t[1];$('bg11').value=t[1]||'#ffffff';
 ['font11','headFont11','size11','headSize11',...colorIds11].forEach((k,i)=>$(k).value=t[i+2]);
 $('anchor11').value='11';$('optimize11').checked=$('center11').checked=name!=='classic';
 if(reset||name!=='classic'){$('margin').value=64;$('separate11').checked=false}
 if(!reset){
  $('layout').value=t[11];$('variant').value=t[12];$('labels').checked=true;
  for(let id of switches)$(id).checked=true
 }
}
$('resetBoard').onclick=()=>{theme11('classic',true);$('theme11').value='';render()};
const labelBanks11=new Map(),headerBanks11=new Map();
function createText11(name,bold,str,space){
 const glyphs=atlas11[name+(bold&&name!=='DMMono'?'7':'4')];
 let x=0,d='';
 for(const ch of str){
  const [advance,shape]=glyphs[ch];
  if(shape)d+=svgpath(shape).translate(x,0).toString();
  x+=advance+space
 }
 return [Math.max(0,x-space),d,str]
}
function fonts11(){
 const label=$('font11').value,title=$('headFont11').value;
 if(label!=='Inter'&&!labelBanks11.has(label)){
  const rows={};
  for(const [code,original] of Object.entries(baseLetters)){
   const row=original.map((part,i)=>createText11(label,![2,3,4].includes(i),part[2],i>=1&&i<=5?54:0));
   const w=row[5][0]+850;row[6]=[w,'M0 -1040H'+w+'V310H0Z',''];rows[code]=row
  }
  labelBanks11.set(label,rows)
 }
 if(title!=='Inter'&&!headerBanks11.has(title)){
  const rows={};for(const [key,value] of Object.entries(baseHeadings))rows[key]=createText11(title,!key.startsWith('n'),value[2],12);
  headerBanks11.set(title,rows)
 }
 letters=labelBanks11.get(label)||baseLetters;headingData=headerBanks11.get(title)||baseHeadings;
 fonts20(label,title);
 $('hint').textContent='Английский · '+$('font11').selectedOptions[0].textContent+' · Текст в кривых'
}
let board,canvas11;
function settings11(){
 const separate=$('separate11').checked,format=$('board11').value,exact=format==='px',auto=$('optimize11').checked;
 $('margin').parentElement.hidden=separate;$('edges11').hidden=!separate;$('dimensions11').hidden=!exact;
 $('cols').disabled=auto;$('cols').hidden=auto;$('liveCols11').hidden=!auto;$('back').disabled=$('paint11').checked;
 $('anchor11').disabled=format==='free';
 let [top,right,bottom,left]=separate?fieldIds11.map(num):Array(4).fill(num('margin'));
 if($('header35')?.value&&$('header35').value!=='off')top+=150;
 const [width,height]=exact?[num('width11'),num('height11')]:format==='free'?[0,0]:format.split(':').map(Number);
 const bg=$('paint11').checked?$('bg11').value:'';
 fonts11();
 const [country,code,head,number,line]=colorIds11.map(id=>$(id).value);
 const dark=dark11(),panel=dark?['#20354b','#243d4d','#26394a']:['#edf4f8','#f8f4ed','#edf5f0'];
 ink=[country,code,code,code,code,code,dark?'#344956':'#e8edf1',country,country];
 palette=[head,head,head,number,line,...panel];
 return {top,right,bottom,left,format,width,height,exact,bg,auto,center:$('center11').checked,anchor:$('anchor11').value,
 size:num('size11')/100,title:num('headSize11')/100,font:$('font11').value,invalid:exact&&(width<=left+right||height<=top+bottom)}
}
function size11(w,h){
 const {left,right,top,bottom,format,exact,width,height,anchor}=board;
 const dx=left+right,dy=top+bottom;
 let cw=w+dx,ch=h+dy,k=1;
 if(exact){cw=width;ch=height;k=Math.min((cw-dx)/w,(ch-dy)/h)}
 else if(format!=='free'){const factor=Math.ceil(Math.max(cw/width,ch/height));cw=factor*width;ch=factor*height}
 const x=left+(cw-dx-w*k)*Number(anchor[0])*.5,y=top+(ch-dy-h*k)*Number(anchor[1])*.5;
 const factor=cw*ch<15e6?Math.sqrt(16e6/(cw*ch)):cw*ch>65e6?Math.sqrt(64e6/(cw*ch)):1;
 return {x:x*factor,y:y*factor,k:k*factor,cw:Math.ceil(cw*factor),ch:Math.ceil(ch*factor),fill:w*h*k*k/((cw-dx)*(ch-dy))}
}
function wrap11(body){
 const {x,y,k}=canvas11;
 return (board.bg?'<rect id="Artboard_background" width="'+W+'" height="'+H+'" fill="'+board.bg+'"/>':'')+sheetDecor35()+'<g id="Composition" transform="translate('+x+' '+y+') scale('+k+')">'+body+'</g>'
}
function chooseColumns11(ids,list,h,cols,gap,style,mode,ratio,cell){
 let best=-1,chosen=cols;
 if(board.auto){
  const duo=$('layout').value==='4'&&ids.length>1;
  const limit=Math.min(50,Math.max(...ids.map(id=>list.filter(f=>f[2]===id).length))*(duo?2:1));
  for(let n=duo?2:1;n<=limit;n+=duo?2:1){
   const [w,d]=arrange(ids,list,h,n,gap,0,style,mode,ratio,cell,true);
   const layout=size11(w,d);
   const score=board.format==='free'?1/(Math.max(w,d)**2):layout.k**2/(layout.cw*layout.ch);
   if(score>best){best=score;chosen=n}
  }
 }
 items=[];arrange(ids,list,h,chosen,gap,0,style,mode,ratio,cell,false);
 board.selected=chosen;$('liveCols11').textContent=chosen+' · авто';
 const real=h*canvas11.k;
 $('summary11').textContent='Колонок — '+chosen+' · Высота флага — '+(+real.toFixed(1))+' px. '+(board.exact?'Сетка масштабируется целиком. ':'')+(board.bg?'Фон войдёт в файл.':'Фон прозрачный.')
}

const brushState={list:[],cache:new Map(),positions:new Map(),jobs:new Map(),seq:0,worker:null,revision:0};
const preset135={exact:[0,0,0,0],high:[9,0,0,0],medium:[28,12,0,8],low:[55,32,0,18]};
for(let [id,title,min,max,v] of [['zoom','Масштаб',10,400,100],['x','По X',-100,100,0],['y','По Y',-100,100,0],['angle','Поворот',-180,180,0],['simplify','Упрощение',0,100,9],['dust','Мелкие части',0,100,0],['gaps','Отверстия',0,100,0],['smooth','Сглаживание',0,100,0]]){
 $(min===0?'tune135':'place135').insertAdjacentHTML('beforeend','<label class="ctl">'+title+'<input type="range" id="'+id+'135" min="'+min+'" max="'+max+'" value="'+v+'"><output id="'+id+'Val"></output></label>')
}
const brushKeys=['zoom','x','y','angle','simplify','dust','gaps','smooth'];
function brushOpts(){
 const settings={};
 for(const k of brushKeys){settings[k]=+$(k+'135').value;$(k+'Val').textContent=settings[k]+(k==='angle'?'°':'%')}
 for(const k of ['flipX','flipY','inverse','holes','guard','merge','compound'])settings[k]=$(k+'135').checked;
 for(const k of ['mode','fit'])settings[k]=$(k+'135').value;
 $('gaps135').disabled=settings.holes;
 const editable=brushState.list.some(m=>m.id===$('mask135').value);
 $('rename135').disabled=$('delete135').disabled=!editable;
 $('config135').hidden=!$('mask135').value;
 return settings
}
function brushActive(){return !!$('mask135').value}
async function rpc135(input){
 const binary=await wasm35();
 const b=brushState,id=++b.seq;
 return new Promise((resolve,reject)=>{
  let wasm;
  if(!b.worker){
   wasm=binary;
   const url=asset35('brush-worker.js');
   const worker=b.worker=new Worker(url);
   worker.onmessage=({data:r})=>{const task=b.jobs.get(r.id);if(!task)return;b.jobs.delete(r.id);clearTimeout(task.time);if(r.error)task.reject(Error(r.error));else task.resolve(r.result)};
   worker.onerror=e=>abort135(e.message||'Ошибка фоновой обработки')
  }
  b.jobs.set(id,{resolve,reject,time:setTimeout(()=>abort135('Обработка маски заняла слишком долго. Упрости исходник.'),120000)});
  b.worker.postMessage({id,input,wasm})
 })
}
function abort135(message){
 const b=brushState;b.worker?.terminate();b.worker=null;
 for(const v of b.jobs.values()){clearTimeout(v.time);v.reject(Error(message))}b.jobs.clear()
}
function readSVG135(xml){
 if(typeof xml!=='string'||xml.length>6000000||/<!ENTITY|<\?xml-stylesheet/i.test(xml))throw Error('Нужен SVG до 6 МБ без внешних ресурсов.');
 const doc=new DOMParser().parseFromString(xml,'image/svg+xml'),root=doc.documentElement;
 if(root.localName!=='svg'||doc.querySelector('parsererror'))throw Error('Ошибка структуры SVG');
 if(doc.querySelector('image,script,foreignObject,filter,pattern,mask,text,animate,animateTransform')||/\bon\w+\s*=|@import|url\(\s*[^#\s]/i.test(xml))throw Error('Оставь только непрозрачные векторные заливки. Удали растр, текст, эффекты и внешние ссылки.');
 const rules=[];
 for(const n of doc.querySelectorAll('style')){
  for(const m of n.textContent.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
   const style=document.createElement('span').style;style.cssText=m[2];rules.push([m[1].trim(),style])
  }
 }
 const result=[];let visits=0;
 function walk(n,m,s,depth){
  if(++visits>30000||depth>48)throw Error('Слишком много элементов или циклическая ссылка');
  const tag=n.localName;
  if(['title','metadata','desc','defs','style'].includes(tag)||tag==='clipPath'&&depth>0)return;
  const matched=rules.filter(r=>n.matches(r[0]));
  const prop=k=>n.style?.getPropertyValue(k)||matched.map(r=>r[1].getPropertyValue(k)).filter(Boolean).pop()||n.getAttribute(k);
  if(prop('display')==='none'||prop('visibility')==='hidden'||prop('opacity')==='0')return;
  const fill=prop('fill')||s.fill,stroke=prop('stroke')||s.stroke,rule=prop('clip-rule')||prop('fill-rule')||s.rule,alpha=prop('fill-opacity')||s.alpha;
  const state={fill,stroke,rule,alpha};
  if(+alpha===0)return;
  if(+alpha!==1||+(prop('opacity')||1)!==1||prop('filter')||prop('mask')||prop('clip-path')||/url|rgba|^#(?:[a-f0-9]{4}|[a-f0-9]{8})$/i.test(fill))throw Error('Раскрой прозрачность, градиенты и вложенные маски в редакторе.');
  if(n.style?.transform)throw Error('Сохрани преобразования как SVG transform.');
  const t=n.transform?.baseVal.consolidate()?.matrix;if(t)m=m.multiply(t);
  if(tag==='use'){
   const ref=n.getAttribute('href')||n.getAttributeNS(xlinkNS,'href')||'',target=doc.getElementById(ref.slice(1));
   if(!target||!ref.startsWith('#'))throw Error('Неизвестная ссылка');
   walk(target,m.translate(+n.getAttribute('x'),+n.getAttribute('y')),state,depth+1);return
  }
  if(['svg','g','clipPath','a','symbol'].includes(tag)){for(const child of n.children)walk(child,m,state,depth+1);return}
  if(stroke!=='none'&&parseFloat(prop('stroke-width')||1)>0)throw Error('Преобразуй обводки в заливки в Illustrator.');
  if(fill==='none')return;
  const raw=tag==='polyline'?'M'+n.getAttribute('points')+'Z':basicPath(n);
  if(!raw){if(tag==='path')return;throw Error('Неподдерживаемый элемент '+tag)}
  const q=svgpath(raw).abs().unshort().unarc().matrix([m.a,m.b,m.c,m.d,m.e,m.f]);
  if(q.err)throw Error('Ошибка команды контура');
  const d=q.toString();
  if(!/^[MLCQHVZ\d.,+eE\s-]+$/.test(d)||!CSS.supports('color',fill))throw Error('Неподдерживаемая заливка или геометрия');
  pigment.fillStyle=fill;
  if(!/^#[0-9a-f]{6}$/i.test(pigment.fillStyle))throw Error('Нужны непрозрачные RGB-заливки.');
  const rgb=pigment.fillStyle.match(/[\da-f]{2}/gi);
  result.push({d,even:rule==='evenodd',color:rgb&&rgb.reduce((sum,c)=>sum+parseInt(c,16),0)>382?'white':'black'})
 }
 const cp=doc.querySelector('clipPath');
 if(cp&&doc.querySelectorAll('clipPath').length>1)throw Error('Выдели один обтравочный контур и сохрани отдельно.');
 if(cp?.getAttribute('clipPathUnits')==='objectBoundingBox')throw Error('Сохрани маску как обычные контуры.');
 walk(cp||root,new DOMMatrix(),{fill:'#000',stroke:'none',rule:'nonzero',alpha:1},0);
 if(!result.length)throw Error('Нет векторной заливки');
 return result
}
const bundledMasks28=[{"id": "preset-bristles", "name": "Жёсткая щетина", "family": "Мазки", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M4 23L83 14 47 10 246 6 286 11 259 19 297 16 280 39 293 43 270 56 295 54 286 95 269 107 295 103 282 139 297 144 258 156 283 159 88 173 112 166 3 173 17 151 5 148 27 126 2 130 13 86 4 83 22 51 2 54ZM26 43l85 -9 -67 12ZM166 141l96 -12 -52 12Z\"/></svg>"}, {"id": "preset-sweep", "name": "Дуговой мазок", "family": "Мазки", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M3 103Q82 18 240 4L220 13 298 5 266 29 292 22 269 64 287 55 254 100Q130 103 36 171L46 150 8 175 22 142 2 153 22 120ZM64 103Q106 67 177 46Q106 73 64 103Z\"/></svg>"}, {"id": "preset-roller", "name": "Малярный валик", "family": "Мазки", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M5 8L30 11 49 6 81 9 103 5 151 10 182 5 218 8 244 4 294 8 291 44 297 67 292 105 296 132 291 169 260 166 239 173 204 167 173 174 131 169 117 175 85 169 59 173 33 166 5 169 9 138 3 119 8 79 4 58ZM19 24l5 1 -3 55 -3 6ZM276 94l4 -12 -3 66 -4 8Z\"/></svg>"}, {"id": "preset-fault", "name": "Каменный разлом", "family": "Трещины", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M0 0H300V180H0ZM40 2L95 45 88 61 130 77 124 100 177 127 182 145 224 177 177 148 171 131 117 103 122 81 82 64 90 47Z\"/></svg>"}, {"id": "preset-lightning", "name": "Встречные трещины", "family": "Трещины", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M0 0H300V180H0ZM13 5L63 48 56 64 99 84 93 103 128 121 88 106 93 87 50 66 57 49ZM288 176L245 138 253 115 211 107 222 84 191 63 228 82 217 104 259 112 251 136Z\"/></svg>"}, {"id": "preset-star", "name": "Лучевой скол", "family": "Трещины", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M0 0H300V180H0ZM39 38L106 66 143 83 132 60 119 23 137 59 150 80 196 54 237 38 198 59 155 87 200 103 241 139 198 109 154 94 161 126 151 164 155 127 146 96 99 116 47 125 98 111 139 89 104 71Z\"/></svg>"}, {"id": "preset-claw", "name": "След когтей", "family": "Царапины", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M0 0H300V180H0ZM44 144l48.0 -54.4 52.0 -52.6 -55.0 61.9ZM78 151l48.0 -54.4 52.0 -52.6 -55.0 61.9ZM114 152l48.0 -54.4 52.0 -52.6 -55.0 61.9Z\"/></svg>"}, {"id": "preset-hairline", "name": "Тонкие риски", "family": "Царапины", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M0 0H300V180H0ZM8 39l58.1 -11.1 62.9 -8.9 -66.6 12.5ZM101 56l75.8 -17.8 82.2 -16.2 -86.9 20.2ZM22 89l38.9 -9.7 42.1 -7.3 -44.6 10.9ZM78 115l85.0 -16.4 92.0 -14.6 -97.4 18.6ZM175 139l51.8 -10.1 56.2 -7.9 -59.4 11.4ZM30 163l68.6 -15.9 74.4 -14.1 -78.7 18.0Z\"/></svg>"}, {"id": "preset-scuff", "name": "След наждачки", "family": "Царапины", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M0 0H300V180H0ZM18 21l33.6 -6.3 36.4 -2.7 -38.5 7.0ZM65 33l44.6 -6.3 48.4 -2.7 -51.2 7.0ZM112 45l55.7 -6.3 60.3 -2.7 -63.8 7.0ZM47 57l66.7 -6.3 72.3 -2.7 -76.5 7.0ZM94 69l36.5 -6.3 39.5 -2.7 -41.8 7.0ZM29 81l47.5 -6.3 51.5 -2.7 -54.5 7.0ZM76 93l58.6 -6.3 63.4 -2.7 -67.1 7.0ZM123 105l69.6 -6.3 75.4 -2.7 -79.8 7.0ZM58 117l39.4 -6.3 42.6 -2.7 -45.1 7.0ZM105 129l50.4 -6.3 54.6 -2.7 -57.8 7.0ZM40 141l61.4 -6.3 66.6 -2.7 -70.4 7.0ZM87 153l72.5 -6.3 78.5 -2.7 -83.1 7.0Z\"/></svg>"}, {"id": "preset-fleck", "name": "Зерно печати", "family": "Потёртости", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M0 0H300V180H0ZM5 14l3 -3 5 1 1 3 -4 2ZM32 13l4 -4 6 1 1 4 -5 2ZM58 15l3 -3 5 1 1 3 -4 2ZM88 15l4 -4 6 1 1 4 -5 2ZM108 9l2 -2 4 1 1 2 -3 2ZM137 10l2 -2 4 1 1 2 -3 2ZM160 16l2 -2 4 1 1 2 -3 2ZM183 15l5 -5 7 1 1 5 -6 2ZM212 10l4 -4 6 1 1 4 -5 2ZM232 16l3 -3 5 1 1 3 -4 2ZM258 13l3 -3 5 1 1 3 -4 2ZM282 12l4 -4 6 1 1 4 -5 2ZM6 43l3 -3 5 1 1 3 -4 2ZM31 37l2 -2 4 1 1 2 -3 2ZM58 42l3 -3 5 1 1 3 -4 2ZM80 43l5 -5 7 1 1 5 -6 2ZM103 40l5 -5 7 1 1 5 -6 2ZM133 43l5 -5 7 1 1 5 -6 2ZM155 42l5 -5 7 1 1 5 -6 2ZM184 41l4 -4 6 1 1 4 -5 2ZM210 44l2 -2 4 1 1 2 -3 2ZM229 40l4 -4 6 1 1 4 -5 2ZM256 42l4 -4 6 1 1 4 -5 2ZM289 43l2 -2 4 1 1 2 -3 2ZM10 66l2 -2 4 1 1 2 -3 2ZM37 61l2 -2 4 1 1 2 -3 2ZM58 66l3 -3 5 1 1 3 -4 2ZM81 68l3 -3 5 1 1 3 -4 2ZM108 66l3 -3 5 1 1 3 -4 2ZM135 65l5 -5 7 1 1 5 -6 2ZM164 63l2 -2 4 1 1 2 -3 2ZM184 67l4 -4 6 1 1 4 -5 2ZM210 62l5 -5 7 1 1 5 -6 2ZM236 68l2 -2 4 1 1 2 -3 2ZM263 66l3 -3 5 1 1 3 -4 2ZM286 64l5 -5 7 1 1 5 -6 2ZM12 93l4 -4 6 1 1 4 -5 2ZM36 95l5 -5 7 1 1 5 -6 2ZM58 85l3 -3 5 1 1 3 -4 2ZM87 88l2 -2 4 1 1 2 -3 2ZM113 92l2 -2 4 1 1 2 -3 2ZM132 89l2 -2 4 1 1 2 -3 2ZM154 91l4 -4 6 1 1 4 -5 2ZM189 92l2 -2 4 1 1 2 -3 2ZM211 87l2 -2 4 1 1 2 -3 2ZM233 94l2 -2 4 1 1 2 -3 2ZM260 86l4 -4 6 1 1 4 -5 2ZM283 86l2 -2 4 1 1 2 -3 2ZM7 121l2 -2 4 1 1 2 -3 2ZM38 116l2 -2 4 1 1 2 -3 2ZM61 112l2 -2 4 1 1 2 -3 2ZM87 113l5 -5 7 1 1 5 -6 2ZM104 119l5 -5 7 1 1 5 -6 2ZM134 117l4 -4 6 1 1 4 -5 2ZM161 114l3 -3 5 1 1 3 -4 2ZM190 112l2 -2 4 1 1 2 -3 2ZM204 113l5 -5 7 1 1 5 -6 2ZM231 118l4 -4 6 1 1 4 -5 2ZM262 118l5 -5 7 1 1 5 -6 2ZM288 118l3 -3 5 1 1 3 -4 2ZM11 144l2 -2 4 1 1 2 -3 2ZM36 141l4 -4 6 1 1 4 -5 2ZM56 143l5 -5 7 1 1 5 -6 2ZM83 146l2 -2 4 1 1 2 -3 2ZM113 142l4 -4 6 1 1 4 -5 2ZM134 146l2 -2 4 1 1 2 -3 2ZM156 140l4 -4 6 1 1 4 -5 2ZM189 146l3 -3 5 1 1 3 -4 2ZM208 144l5 -5 7 1 1 5 -6 2ZM229 147l5 -5 7 1 1 5 -6 2ZM256 146l3 -3 5 1 1 3 -4 2ZM284 144l4 -4 6 1 1 4 -5 2ZM9 171l4 -4 6 1 1 4 -5 2ZM37 166l2 -2 4 1 1 2 -3 2ZM56 172l5 -5 7 1 1 5 -6 2ZM87 168l2 -2 4 1 1 2 -3 2ZM111 168l3 -3 5 1 1 3 -4 2ZM135 165l3 -3 5 1 1 3 -4 2ZM163 172l3 -3 5 1 1 3 -4 2ZM186 170l5 -5 7 1 1 5 -6 2ZM208 167l5 -5 7 1 1 5 -6 2ZM238 163l2 -2 4 1 1 2 -3 2ZM264 164l2 -2 4 1 1 2 -3 2ZM278 172l5 -5 7 1 1 5 -6 2Z\"/></svg>"}, {"id": "preset-rim", "name": "Оббитые края", "family": "Потёртости", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M0 0H42l4 6 13 -6H161l9 9 16 -9H300V51l-9 8 9 11V148l-7 4 7 8V180H221l-10 -6 -14 6H75l-12 -9 -16 9H0V107l7 -8 -7 -9ZM9 16l2 -2 4 1 1 2 -3 2ZM40 20l3 -3 5 1 1 3 -4 2ZM71 18l4 -4 6 1 1 4 -5 2ZM103 17l3 -3 5 1 1 3 -4 2ZM133 16l5 -5 7 1 1 5 -6 2ZM164 10l2 -2 4 1 1 2 -3 2ZM189 16l5 -5 7 1 1 5 -6 2ZM225 15l3 -3 5 1 1 3 -4 2ZM252 12l5 -5 7 1 1 5 -6 2ZM284 10l3 -3 5 1 1 3 -4 2ZM6 46l3 -3 5 1 1 3 -4 2ZM275 49l4 -4 6 1 1 4 -5 2ZM18 78l2 -2 4 1 1 2 -3 2ZM279 74l3 -3 5 1 1 3 -4 2ZM10 106l3 -3 5 1 1 3 -4 2ZM288 102l3 -3 5 1 1 3 -4 2ZM13 131l5 -5 7 1 1 5 -6 2ZM276 130l4 -4 6 1 1 4 -5 2ZM11 171l2 -2 4 1 1 2 -3 2ZM40 170l3 -3 5 1 1 3 -4 2ZM67 161l4 -4 6 1 1 4 -5 2ZM99 161l4 -4 6 1 1 4 -5 2ZM127 168l2 -2 4 1 1 2 -3 2ZM168 166l3 -3 5 1 1 3 -4 2ZM191 165l4 -4 6 1 1 4 -5 2ZM217 168l5 -5 7 1 1 5 -6 2ZM255 170l3 -3 5 1 1 3 -4 2ZM277 167l5 -5 7 1 1 5 -6 2Z\"/></svg>"}, {"id": "preset-peel", "name": "Слезшая краска", "family": "Потёртости", "xml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M0 0H300V180H0ZM12 13l26 -6 19 4 -9 5 -14 1 -9 7 -12 -2ZM48 26l12 -6 7 2 -11 6ZM201 146l29 -11 18 2 -7 7 -24 7 -13 9 -14 -2ZM247 131l22 -11 12 2 -10 9 -18 4ZM93 87l21 -6 7 2 -13 7 -16 3Z\"/></svg>"}];
function get135(id){return bundledMasks28.find(m=>m.id===id)||brushState.list.find(m=>m.id===id)}
function loadList135(list){
 $('mask135').replaceChildren(new Option('Без маски',''));
 const groups=new Map();
 for(const m of [...bundledMasks28,...list]){
  const family=m.family&&bundledMasks28.includes(m)?m.family:'Мои SVG';
  if(!groups.has(family)){
   const group=document.createElement('optgroup');group.label=family;
   $('mask135').append(group);groups.set(family,group)
  }
  groups.get(family).append(new Option(m.name,m.id))
 }
}
async function desktopMasks135(route,body){
 const r=await fetch('/brush-'+route,{method:'POST',headers:{'X-Flag-Key':location.pathname.slice(1),'Content-Type':'application/json'},body});
 if(!r.ok)throw Error('Ошибка библиотеки');
 return ['list','collections'].includes(route)?r.json():null
}
async function restoreMasks135(){
 $('brushBox').inert=true;
 try{
  const list=await desktopMasks135('list');
  if(!Array.isArray(list)||!list.every(m=>typeof m.name==='string'&&typeof m.xml==='string'&&/^m[0-9a-f]+$/.test(m.id)))throw Error();
  brushState.list=list;loadList135(list);refreshMasks12();brushOpts();$('storage135').textContent='Масок в Masks.json — '+list.length
 }catch{brushState.noSave=true;$('storage135').textContent='Не удалось прочитать Masks.json. Используй экспорт JSON.'}
 finally{$('brushBox').inert=false}
}
function store135(){
 if(live){
  if(brushState.noSave)return;
  const body=JSON.stringify(brushState.list),n=brushState.list.length;
  $('storage135').textContent='Сохранение…';
  brushState.saving=(brushState.saving||Promise.resolve()).then(()=>desktopMasks135('save',body)).then(()=>$('storage135').textContent='Масок в Masks.json — '+n).catch(()=>$('storage135').textContent='Не удалось записать Masks.json. Сохрани копию в JSON.');
  return
 }
 const b=brushState;
 try{settingsStorage35.setItem('brushLibrary135',JSON.stringify(b.list));$('storage135').textContent='Масок в этом браузере — '+b.list.length}
 catch{$('storage135').textContent='Нет места для сохранения. Выгрузи библиотеку в JSON перед закрытием.'}
}
try{
 const entries=JSON.parse(settingsStorage35.getItem('brushLibrary135')||'[]');
 brushState.list=entries.filter(m=>typeof m.name==='string'&&typeof m.xml==='string'&&/^m[0-9a-f]+$/.test(m.id));
 loadList135(brushState.list)
}catch{}
function normalized135(m,o){
 const b=brushState,key=JSON.stringify([m.id,o.mode,o.simplify,o.dust,o.holes,o.gaps,o.smooth,o.seed35]);
 if(!b.cache.has(key)){
  if(b.cache.size>12)b.cache.clear();
  b.cache.set(key,rpc135({kind:'normalize',shapes:sampleScratches35(readSVG135(m.xml),o.seed35),opts:o}).catch(e=>{b.cache.delete(key);throw e}))
 }
 return b.cache.get(key)
}
function showMask135(result){
 if(brushState.shown===result)return;brushState.shown=result;
 const view=result.box.join(' ');
 $('compare135').innerHTML=[result.raw,result.d].map((d,i)=>'<div><svg viewBox="'+view+'" xmlns="'+svgNS+'"><path fill="#113d35" fill-rule="evenodd" d="'+d+'"/></svg>'+(i?'После':'До')+'</div>').join('');
 $('facts135').textContent=['Точки','Части','Отверстия'].map((k,i)=>k+' '+result.before[i]+' → '+result.after[i]).join(' · ')
}
function seed35(name){return parseInt(hash26(String(name).normalize('NFC')),36)>>>0}
function random35(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function sampleScratches35(shapes,seed){
 if(seed==null)return shapes;const r=random35(seed),fraction=.10+.15*r(),result=[];
 for(const [i,shape] of shapes.entries()){
 const parts=shape.d.match(/M[^M]*/g)||[];
 if(parts.length>=6){const ordered=parts.map((p,j)=>({p,j}));const removable=ordered.slice(1);for(let j=removable.length-1;j>0;j--){const k=Math.floor(r()*(j+1));[removable[j],removable[k]]=[removable[k],removable[j]]}
 const skipped=new Set(removable.slice(0,Math.round(removable.length*fraction)).map(o=>o.j));result.push({...shape,d:ordered.filter(o=>!skipped.has(o.j)).map(o=>o.p).join('')})
 }else if(i===0||shapes.length<6||r()>fraction)result.push(shape)
 }return result
}
function description35(m){const w=m.words.filter(k=>!['eps','svg','vector'].includes(k.toLowerCase())).slice(0,5);return m.title.replace(/[., ]+$/,'')+'. '+(w.length?'Subject and details include '+w.join(', ')+'.':'Designed as an editable illustration.')}
async function signature35(path,el){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=48;const ctx=canvas.getContext('2d',{willReadFrequently:true}),im=new Image();
 const artwork=wrap135(el.beforeBrush,el.f[0],path),url=URL.createObjectURL(blob(svg(el.w,el.h,artwork)));
 try{im.src=url;await im.decode();ctx.drawImage(im,0,0,48,48);return ctx.getImageData(0,0,48,48).data}finally{URL.revokeObjectURL(url)}
}
function similar35(a,b){let diff=0,total=0;
 for(let i=0;i<a.length;i+=4){const x=a[i+3]/255,y=b[i+3]/255;total+=4*Math.max(x,y)*255;diff+=Math.abs(a[i+3]-b[i+3]);for(let k=0;k<3;k++)diff+=Math.abs(x*a[i+k]-y*b[i+k])}
 return total>0&&diff/total<.022
}
async function variant35(id,opts,el,generation,seen){
 let seed=seed35(el.f[1]),path;
 for(let attempt=0;attempt<6;attempt++){
 const r=random35(seed),selected=get135(id),variants=bundledMasks28.filter(m=>m.family===selected.family&&m.id!==id);
 const candidates=[selected,...variants.slice(0,2)],choice=candidates[Math.floor(r()*candidates.length)];
 const settings={...opts,seed35:seed,angle:opts.angle+90*(1+Math.floor(r()*2))+16*r()-8,flipX:opts.flipX!==(r()<.5),flipY:opts.flipY!==(r()<.5),x:opts.x+12*r()-6,y:opts.y+12*r()-6,zoom:opts.zoom*(.85+.30*r())};
 path=await placed135(choice.id,settings,el.w,el.h,generation);if(generation!==paintNumber)return {path:'',seed};
 const sig=await signature35(path,el);
 const similar=seen.some(prev=>similar35(prev,sig));
 if(!similar||attempt===5){seen.push(sig);if(similar)visualFlags35.set(el.f[0],el.f[1]+' · похожая работа после шести вариантов текстуры');return {path,seed,sig}}
 seed=(seed+2654435761)>>>0
 }
}

async function placed135(id,o,w,h,generation){
 const b=brushState,key=JSON.stringify([id,o,w,h]);
 const norm=await normalized135(get135(id),o);
 if(generation!==paintNumber)return '';
 showMask135(norm);
 if(!b.positions.has(key)){
  if(b.positions.size>80)b.positions.clear();
  b.positions.set(key,rpc135({kind:'place',box:norm.box,d:norm.d,opts:o,w,h}).catch(e=>{b.positions.delete(key);throw e}))
 }
 return b.positions.get(key)
}
function wrap135(s,code,d){
 const id='brush_'+code,doc=new DOMParser().parseFromString(svg(1,1,s),'image/svg+xml');
 const root=doc.documentElement.firstElementChild,defs=root.querySelector('defs');
 const make=tag=>doc.createElementNS(svgNS,tag),clip=make('clipPath'),p=make('path'),frame=make('g');
 p.setAttribute('d',d);p.setAttribute('clip-rule','evenodd');p.setAttribute('fill-rule','evenodd');
 clip.id=id;clip.append(p);defs.append(clip);frame.setAttribute('clip-path','url(#'+id+')');
 for(const n of [...root.children])if(n.localName==='g'&&n.id!=='label_'+code)frame.append(n);
 root.insertBefore(frame,root.querySelector('[id="label_'+code+'"]'));
 return new XMLSerializer().serializeToString(root)
}
async function import135(list){
 const failures=[];let id='';
 $('problem135').textContent='Проверяю маски…';
 for(const row of list){
  try{
   const name=String(row.name||'Кисть').replace(/\.svg$/i,'').slice(0,70);
   const existing=brushState.list.find(k=>k.xml===row.xml);
   if(existing){id=existing.id;continue}
   const entry={id:'m'+crypto.getRandomValues(new Uint32Array(2)).join(''),name,xml:row.xml};
   await normalized135(entry,{...brushOpts(),mode:'ink',dust:0,simplify:0,smooth:0,holes:true});
   brushState.list.push(entry);id=entry.id
  }catch(e){failures.push(String(row.name).slice(0,48)+' · '+e.message)}
 }
 if(id){
  store135();loadList135(brushState.list);$('mask135').value=id;$('mode135').value='ink';resetPosition135();quality135('high');refreshMasks12();render()
 }
 $('problem135').textContent=failures.join(' / ')
}
function resetPosition135(){
 for(const k of ['zoom','x','y','angle'])$(k+'135').value=k==='zoom'?100:0;
 for(const k of ['flipX','flipY','inverse'])$(k+'135').checked=false;
 $('fit135').value='stretch'
}
function quality135(k){
 if(!preset135[k])return;
 $('quality135').value=k;
 ['simplify','dust','gaps','smooth'].forEach((key,i)=>$(key+'135').value=preset135[k][i]);
 $('holes135').checked=true
}
$('upload135').onclick=()=>$('file135').click();$('load135').onclick=()=>$('json135').click();
for(const id of ['file135','json135']){
 $(id).oninput=e=>e.stopPropagation();
 $(id).onchange=async e=>{
  e.stopPropagation();const files=[...e.target.files];e.target.value='';if(!files.length)return;
  try{
   const list=id==='file135'?await Promise.all(files.map(async f=>({name:f.name,xml:await f.text()}))):JSON.parse(await files[0].text()).masks;
   if(!Array.isArray(list)||!list.length)throw Error('Нет масок в библиотеке');await import135(list)
  }catch(err){$('problem135').textContent=err.message}
 }
}
$('demo135').onclick=()=>import135([{name:'Dry Brush',xml:"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1000 450\"><path fill-rule=\"evenodd\" d=\"M46 53 L62 48.7 L78 57.3 L94 50.0 L110 55.7 L126 53.4 L142 48.0 L158 46.7 L174 57.4 L190 54.0 L206 44.7 L222 47.4 L238 49.0 L254 51.7 L270 46.4 L286 57.0 L302 55.7 L318 46.4 L334 56.1 L350 54.7 L366 48.4 L382 54.1 L398 44.7 L414 48.4 L430 55.1 L446 49.8 L462 46.4 L478 40.1 L494 44.8 L510 42.4 L526 45.1 L542 47.8 L558 38.4 L574 38.1 L590 43.8 L606 49.5 L622 43.1 L638 43.8 L654 35.5 L670 48.1 L686 39.8 L702 45.5 L718 34.1 L734 39.8 L750 44.5 L766 44.1 L782 36.8 L798 32.5 L814 39.2 L830 46.8 L846 46.5 L862 42.2 L878 40.8 L894 35.5 L910 40.2 L852 44 L828 49 L844 54 L828 59 L878 64 L856 69 L901 74 L856 79 L936 84 L831 89 L936 94 L812 99 L912 104 L850 109 L875 114 L812 119 L910 124 L843 129 L843 134 L825 139 L842 144 L828 149 L903 154 L842 159 L954 164 L813 169 L882 174 L818 179 L899 184 L815 189 L885 194 L859 199 L914 204 L857 209 L930 214 L830 219 L910 224 L812 229 L859 234 L819 239 L854 244 L823 249 L847 254 L820 259 L926 264 L822 269 L894 274 L839 279 L928 284 L820 289 L859 294 L852 299 L897 304 L838 309 L866 314 L843 319 L863 324 L826 329 L832 334 L819 339 L878 344 L854 349 L844 354 L836 359 L925 364 L823 369 L945 374 L823 379 L951 384 L802 391 L788 409 L774 400 L760 404 L746 393 L732 402 L718 402 L704 402 L690 396 L676 400 L662 392 L648 407 L634 396 L620 405 L606 397 L592 392 L578 403 L564 402 L550 395 L536 409 L522 399 L508 396 L494 396 L480 405 L466 395 L452 394 L438 405 L424 399 L410 391 L396 403 L382 394 L368 405 L354 400 L340 396 L326 399 L312 396 L298 400 L284 391 L270 404 L256 396 L242 396 L228 393 L214 393 L200 398 L186 397 L172 408 L158 403 L144 397 L130 406 L116 396 L102 393 L88 409 L74 397 L60 406 L46 396 L10 390 L88 385 L31 380 L48 375 L51 370 L92 365 L15 360 L94 355 L9 350 L86 345 L47 340 L88 335 L26 330 L82 325 L15 320 L63 315 L46 310 L48 305 L28 300 L110 295 L12 290 L63 285 L21 280 L49 275 L49 270 L102 265 L45 260 L90 255 L24 250 L56 245 L47 240 L107 235 L31 230 L73 225 L8 220 L79 215 L8 210 L81 205 L41 200 L46 195 L21 190 L79 185 L17 180 L89 175 L29 170 L59 165 L48 160 L91 155 L50 150 L96 145 L34 140 L52 135 L35 130 L87 125 L10 120 L63 115 L8 110 L64 105 L26 100 L88 95 L45 90 L95 85 L38 80 L77 75 Z M302 80q16 -3 48 -3q-24 6 -48 3Z M412 102q8 -7 25 -7q-13 14 -25 7Z M152 124q35 -3 107 -3q-54 6 -107 3Z M559 146q32 -5 96 -5q-48 10 -96 5Z M518 168q34 -3 103 -3q-52 6 -103 3Z M240 190q42 -3 127 -3q-64 6 -127 3Z M372 212q47 -3 143 -3q-72 6 -143 3Z M421 234q56 -5 168 -5q-84 10 -168 5Z M287 256q38 -7 116 -7q-58 14 -116 7Z M133 278q43 -7 129 -7q-65 14 -129 7Z M376 300q28 -5 84 -5q-42 10 -84 5Z M514 322q40 -2 122 -2q-61 4 -122 2Z M283 344q50 -5 151 -5q-76 10 -151 5Z M278 366q60 -6 181 -6q-91 12 -181 6Z\"/><circle cx=\"57\" cy=\"31\" r=\"4\"/><circle cx=\"481\" cy=\"20\" r=\"3\"/><circle cx=\"720\" cy=\"15\" r=\"4\"/><circle cx=\"614\" cy=\"28\" r=\"6\"/><circle cx=\"348\" cy=\"18\" r=\"6\"/><circle cx=\"952\" cy=\"28\" r=\"6\"/><circle cx=\"164\" cy=\"443\" r=\"1\"/><circle cx=\"445\" cy=\"439\" r=\"6\"/><circle cx=\"579\" cy=\"30\" r=\"3\"/><circle cx=\"740\" cy=\"417\" r=\"6\"/><circle cx=\"934\" cy=\"417\" r=\"6\"/><circle cx=\"865\" cy=\"28\" r=\"5\"/><circle cx=\"438\" cy=\"438\" r=\"2\"/><circle cx=\"823\" cy=\"440\" r=\"6\"/><circle cx=\"565\" cy=\"423\" r=\"2\"/><circle cx=\"83\" cy=\"417\" r=\"3\"/><circle cx=\"366\" cy=\"433\" r=\"1\"/><circle cx=\"688\" cy=\"442\" r=\"6\"/><circle cx=\"386\" cy=\"441\" r=\"2\"/><circle cx=\"519\" cy=\"423\" r=\"3\"/><circle cx=\"954\" cy=\"429\" r=\"5\"/><circle cx=\"405\" cy=\"23\" r=\"2\"/><circle cx=\"242\" cy=\"427\" r=\"2\"/><circle cx=\"609\" cy=\"422\" r=\"5\"/><circle cx=\"709\" cy=\"21\" r=\"6\"/><circle cx=\"622\" cy=\"13\" r=\"1\"/><circle cx=\"477\" cy=\"21\" r=\"3\"/><circle cx=\"338\" cy=\"433\" r=\"5\"/><circle cx=\"901\" cy=\"15\" r=\"4\"/><circle cx=\"805\" cy=\"439\" r=\"6\"/><circle cx=\"779\" cy=\"433\" r=\"2\"/><circle cx=\"265\" cy=\"28\" r=\"2\"/><circle cx=\"584\" cy=\"439\" r=\"1\"/><circle cx=\"524\" cy=\"430\" r=\"6\"/><circle cx=\"421\" cy=\"438\" r=\"4\"/><circle cx=\"569\" cy=\"424\" r=\"4\"/><circle cx=\"288\" cy=\"19\" r=\"5\"/><circle cx=\"366\" cy=\"12\" r=\"5\"/><circle cx=\"923\" cy=\"422\" r=\"6\"/><circle cx=\"292\" cy=\"26\" r=\"4\"/><circle cx=\"980\" cy=\"338\" r=\"2\"/><circle cx=\"966\" cy=\"234\" r=\"5\"/><circle cx=\"960\" cy=\"73\" r=\"1\"/><circle cx=\"985\" cy=\"402\" r=\"5\"/><circle cx=\"967\" cy=\"375\" r=\"1\"/><circle cx=\"980\" cy=\"179\" r=\"2\"/><circle cx=\"985\" cy=\"336\" r=\"3\"/><circle cx=\"955\" cy=\"290\" r=\"4\"/><circle cx=\"963\" cy=\"139\" r=\"6\"/><circle cx=\"973\" cy=\"388\" r=\"1\"/><circle cx=\"956\" cy=\"224\" r=\"5\"/><circle cx=\"959\" cy=\"52\" r=\"6\"/></svg>"}]);
$('zero135').onclick=()=>{resetPosition135();render()};
$('off135').onclick=()=>{$('mask135').value='';$('problem135').textContent='';render()};
$('rename135').onclick=()=>{const m=get135($('mask135').value),name=prompt('Название маски',m.name);if(name?.trim()){m.name=name.trim().slice(0,70);loadList135(brushState.list);$('mask135').value=m.id;store135();refreshMasks12()}};
$('delete135').onclick=()=>{const m=get135($('mask135').value);if(confirm('Удалить «'+m.name+'» из библиотеки?')){brushState.list=brushState.list.filter(k=>k!==m);loadList135(brushState.list);store135();refreshMasks12();render()}};
$('pack135').onclick=()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,masks:brushState.list})],{type:'application/json'}));a.download='Flag-Masks.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
};
function split135(node){
 const d=node.getAttribute('d'),parts=d.match(/M[^M]+/g);
 if(!parts||parts.length<2||parts.length>2500)return;
 const groups=parts.map(s=>{
  const v=parsed(s).filter(p=>p[0]!=='Z').map(p=>p.slice(-2));
  const xs=v.map(p=>p[0]),ys=v.map(p=>p[1]);
  return {s,l:Math.min(...xs),r:Math.max(...xs),t:Math.min(...ys),b:Math.max(...ys)}
 });
 // Leave potentially nested subpaths together to retain holes.
 const outer=groups.filter(p=>!groups.some(q=>p!==q&&p.l>=q.l&&p.r<=q.r&&p.t>=q.t&&p.b<=q.b));
 if(outer.length<2)return;
 for(let p of groups)if(!outer.includes(p)){
  const owners=outer.filter(q=>p.l>=q.l&&p.r<=q.r&&p.t>=q.t&&p.b<=q.b);
  if(owners.length!==1)return;owners[0].s+=p.s
 }
 for(const p of outer){const copy=node.cloneNode(false);copy.setAttribute('d',p.s);node.before(copy)}node.remove()
}
async function makeFlag135(K,el,merge,scale,limited){
 if(!el.brush)return cleanFlag(K,el,merge,scale,limited);
 const combine=merge&&$('merge135').checked,compound=$('compound135').checked;
 // Use the full clipping pipeline for live strokes or a numerical retry.
 if(scale||limited||!$('outline9').checked)return cleanFlag(K,el,combine,scale,limited);
 const flag=await cleanFlag(K,{...el,ready:el.beforeBrush},combine,scale,limited);
 const doc=new DOMParser().parseFromString(svg(el.w,el.h,flag.result),'image/svg+xml'),root=doc.documentElement.firstElementChild;
 const parts=[],nodes=[];
 const matrix=m=>[m.a,m.b,m.c,m.d,m.e,m.f];
 let fallback=false;
 function walk(n,m,stroke){
  if(!['g','path'].includes(n.localName)||n.id.startsWith('label_'))return;
  const t=n.transform?.baseVal.consolidate()?.matrix;if(t)m=m.multiply(t);
  stroke=n.style.stroke||n.getAttribute('stroke')||stroke;
  if(n.localName==='g'){for(const c of n.children)walk(c,m,stroke);return}
  if(stroke!=='none'||!Number.isFinite(m.inverse().a)){fallback=true;return}
  const d=n.getAttribute('d');
  nodes.push(n);parts.push({d:/[aA]/.test(d)?svgpath(d).abs().unshort().unarc().toString():d,even:(n.style.fillRule||n.getAttribute('fill-rule'))==='evenodd',m:matrix(m),inv:matrix(m.inverse())})
 }
 walk(root,new DOMMatrix(),'none');
 if(fallback)return cleanFlag(K,el,combine,scale,limited);
 const values=await rpc135({kind:'cut',d:el.brush,parts});
 let count=0;
 for(const [i,n] of nodes.entries()){
  const v=values[i];if(!v){n.remove();continue}
  n.setAttribute('d',v[0]);n.style.removeProperty('fill-rule');n.setAttribute('fill-rule',v[1]);
  count+=(v[0].match(/[MLQC]/g)||[]).length;
  if(!compound)split135(n)
 }
 if(!count)throw Error('Маска полностью скрыла флаг');
 for(let n of [...root.querySelectorAll('g')].reverse())if(!n.children.length)n.remove();
 flag.stats.after=count;flag.stats.masks++;
 flag.result=new XMLSerializer().serializeToString(root);return flag
}
async function checkFlag135(K,el){
 let flag,score=Infinity;
 for(const [merge,scale,limited] of [[true,0,false],[true,3.21,false],[false,8.6,false],[true,0,true],[false,0,true]]){
  try{
   const attempt=await makeFlag135(K,el,merge,scale,limited);
   attempt.limited=limited;
   const guard=el.brush&&$('guard135').checked;
   let [mean,large,block]=await difference(el,attempt.result,guard?660:440);
   if(block||mean>.65||large>.0015){
    [mean,large,block]=await difference(el,attempt.result,guard?1200:900);
    if(block||mean>.7||large>.0018){
     // Check borderline antialiasing differences again at twice the resolution.
     // Never waive the limit on contiguous mismatches or large colour changes.
     if(mean>1.6||large>.006||block>80)continue;
     const size=guard?2400:1800;
     if(size*size*el.w/el.h>10000000)continue;
     [mean,large,block]=await difference(el,attempt.result,size);
     if(block||mean>.7||large>.0018)continue
    }
   }
   const value=mean+large*150;
   if(value<score){flag=attempt;score=value;flag.merged=merge}
   if(merge||value<.4)break
  }catch(e){console.warn(el.f[0],e.message)}
 }
 if(!flag){
  // Keep the rendered vector, including its local definitions and label.
  const doc=new DOMParser().parseFromString(svg(el.w,el.h,el.ready),'image/svg+xml');
  const root=doc.documentElement.firstElementChild;
  if(doc.querySelector('parsererror,image,feImage')||root?.id!=='flag_'+el.f[0])throw Error(el.f[1]+' · Некорректный вектор предпросмотра');
  const points=[...root.querySelectorAll('path')].reduce((sum,n)=>sum+(n.getAttribute('d')?.match(/[mlhvcsqta]/ig)?.length||0),0);
  return {result:el.ready,previewFallback:true,merged:false,limited:true,stats:{fixed:record9(),masks:0,joins:0,before:points,after:points}}
 }
 return flag
}
let estimateBusy135=false;
$('estimate135').onclick=async()=>{
 if(estimateBusy135||cleaning)return;
 const status=$('cost135');estimateBusy135=true;
 const lock=[$('controls'),...document.querySelectorAll('header button')];lock.forEach(n=>n.inert=true);
 try{
  if(!await finishPreview())throw Error('Проверь макет.');
  if($('maskExport').value==='keep'&&items.length&&items.every(el=>el.brush)){
   const bytes=blob(svg(W,H,assembled())).size;
   status.textContent='Лист с векторными масками · '+items.length+' объектов · SVG '+(bytes/1e6).toFixed(2)+' МБ';return
  }
  const K=await getKit(),all=[...items].sort((a,b)=>a.ready.length-b.ready.length),N=all.length;
  let bytes=0,points=0,ms=0;
  const k=Math.min(5,N);
  for(let i=0;i<k;i++){
   const l=Math.floor(i*N/k),r=Math.floor((i+1)*N/k),slice=all.slice(l,r),el=slice[Math.floor(slice.length/2)];
   status.textContent='Проверяю '+el.f[0]+' · '+(i+1)+' / '+k;
   const start=performance.now(),flag=await checkFlag135(K,el);
   ms+=(performance.now()-start)*slice.length;
   bytes+=blob(flag.result).size*slice.length;points+=flag.stats.after*slice.length
  }
  const mb=bytes/1e6;
  status.textContent='Прогноз после обрезки · выборка '+k+' из '+N+' · ≈ '+points.toLocaleString('ru-RU')+' точек · SVG ≈ '+mb.toFixed(1)+' МБ · ≈ '+Math.ceil(ms/1000)+' с. Нагрузка '+(mb>35||ms>90000?'высокая. Попробуй Lightweight или раздели лист.':mb>10||ms>15000?'средняя.':'низкая.')
 }catch(e){status.textContent=e.message}
 finally{lock.forEach(n=>n.inert=false);estimateBusy135=false}
};

const inputs=[...document.querySelectorAll('input,select')].filter(n=>n.type!=='file'&&n.id!=='maskExport'&&!n.closest('#batch12,#stock13,#collect14,#sets14 select')),glassInputs=inputs.filter(n=>n.closest("#glassPanel"));inputs.splice(0,inputs.length,...inputs.filter(n=>!glassInputs.includes(n)),...glassInputs);const drawInputs=inputs.filter(n=>n.closest("#drawPanel"));inputs.splice(0,inputs.length,...inputs.filter(n=>!drawInputs.includes(n)),...drawInputs);try{$('maskExport').value=settingsStorage35.getItem('maskExport22')==='cut'?'cut':'keep'}catch{}
$('maskExport').addEventListener('change',()=>{try{settingsStorage35.setItem('maskExport22',$('maskExport').value)}catch{}});
const defaults=inputs.map(i=>i.type==='checkbox'?i.checked:i.value);
function restore(arr){inputs.forEach((i,j)=>{if(arr[j]===undefined)return;if(i.type==='checkbox')i.checked=arr[j];else i.value=arr[j];if((!i.value&&i.id!=='mask135')||(!i.validity.valid&&!cornerIds.concat('radius').includes(i.id)))i.value=defaults[j]})}
try{restore(JSON.parse(settingsStorage35.getItem('fs140')||'[]'));limits();$('slider').value=$('radius').value}catch{}
const num=id=>Math.min(+$(id).max,Math.max(+$(id).min,Math.round(+$(id).value)));
let W,H,items=[],zoom=1,filename,urls=new Map(),timer;
const svg=(w,h,s)=>'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+s+'</svg>';
const blob=s=>new Blob([s],{type:'image/svg+xml;charset=utf-8'});
function transformSymbols(rule,a,b,u,v,w,h,[factor,dx,dy]){
 const sx=w/u,sy=h/v,s=Math.min(sx,sy)*factor,kx=s/sx,ky=s/sy;
 const points=Array.isArray(rule[1])?rule[1]:[[a+u*rule[1],b+v*rule[2]]];
 let out=rule[0];
 points.forEach(([cx,cy],i)=>{
   const matrix='matrix('+[kx,0,0,ky,cx*(1-kx)+dx*u,cy*(1-ky)+dy*v].join(' ')+')';
   out=out.replace('__POINT'+i+'__',matrix).replace('__SYMBOL__',matrix);
 });
 return out;
}
let letters=baseLetters;
let ink=['#18272a','#18272a','#596974','#596974','#596974','#47565f','#ecf0f2','#18272a','#18272a'];
function compose(f,w,h,style){
 if(!style)return [];
 const metrics=letters[f[0]],sz=h*.125*board.size,cap=w*.945;
 function line(ids){
   const gap=.29;
   const runs=ids.map(i=>[i,[1,1.08,.93,.92,.9,.8,.8,1,1][i]]);
   const width=runs.reduce((n,[i,s])=>n+metrics[i][0]*s/1000,0)+gap*(ids.length-1);
   return {runs,width}
 }
 const first=style==='E'?[6]:[],last=style==='C'?[2]:[];
 const whole=line([...first,0,...last]);
 let lines=[whole];
 if(style==='B')lines=[line([1])];
 else if(whole.width*sz>cap&&metrics.length>7){
  lines=[line([...first,7]),line([8,...last])];
 }
 const scale=Math.min(sz,cap/Math.max(...lines.map(l=>l.width)));
 return {lines,scale};
}
function place(el,style,two){
 if(!style)return [];
 const {w,h,f,plan:{lines,scale}}=el,arr=[],sz=h*.125*board.size,metrics=letters[f[0]];
 const middle=h+.10*h+sz*(two?1.17:.55);
 function put(i,x,y,size){arr.push([i,+x.toFixed(6),+y.toFixed(6),+(size/1000).toFixed(10)])}
 lines.forEach(({runs,width},j)=>{
  let x=(w-width*scale)/2;
  const center=middle+(j-(lines.length-1)*.5)*1.22*scale;
  for(const [i,s] of runs){
   const size=s*scale,y=center+.356*size;
   put(i,x,y,size);
   if(i===6)put(5,x+.425*size,y,size);
   x+=metrics[i][0]*size/1000+.29*scale;
  }
 });
 if(style==='D'||style==='F'){
   const i=style==='D'?3:4,unit=metrics[i][0]/1000;
   const size=Math.min(sz*.9,w*.94/unit);
   put(i,(w-size*unit)/2,h+.10*h+sz*(two?3.44:2.22),size);
 }
 return arr;
}
function caption(code,runs){
 if(!runs.length)return '';
 if(active20())return '<g id="label_'+code+'">'+runs.map(([i,x,y,s])=>glyph20(letters[code][i],ink[i],x,y,s)).join('')+'</g>';
 return '<g id="label_'+code+'">'+runs.map(([i,x,y,s])=>'<path fill="'+ink[i]+'" transform="translate('+x+' '+y+') scale('+s+')" d="'+letters[code][i][1]+'"/>').join('')+'</g>';
}

function readDrawing(){
 const mode=$('drawMode').value==='neon'?'neon':'off',number=id=>Number($(id).value);
 return {mode,power:mode==='off'?0:number('drawPower')/100,density:number('drawDensity')/100,
  angle:number('drawAngle'),colour:number('drawColour')/100,width:number('drawWidth')/100,
  halo:number('drawHalo')/100,tint:$('drawTint').value};
}
// Draw each tube inside its source shape so transparent margins stay clear.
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
   if(ref)node.setAttributeNS(xlinkNS,'xlink:href','#'+ref);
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

function drawingLayer(art,id,w,h,o){
 if(o.mode==="neon"&&o.power)return neonArt29(art,w,h,o,id);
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
 }
 return '<defs>'+defs+effects+'</defs>'+(o.power<1?use():'')+'<g opacity="'+o.power+'">'+styled+'</g>';
}

let glass,drawing;
function glassSettings(){
 const value=id=>Number(document.getElementById(id).value);
 const enabled=false;
 return {power:enabled?value('glassPower')/100:0,icon:document.getElementById('glassForm').value==='icon',
  rim:value('glassRim')/100,light:value('glassLight')/100,angle:value('glassAngle'),bend:value('glassBend')/100,radius:value('glassRadius')/100};
}
function glassLayer(art,id,w,h,contour,settings,alpha=false,artRatio=w/h){
 const {power,icon,rim,light,angle,bend,radius}=settings;
 if(!power)return art;
 const prefix='glass_'+id+'_',size=Math.min(w,h),edge=size*(.005+.072*rim);
 const tag=(kind,attrs,children='')=>'<'+kind+' '+attrs+'>'+children+'</'+kind+'>';
 const ref=name=>'url(#'+prefix+name+')';
 const use=(name,attrs='')=>'<use xlink:href="#'+prefix+name+'" '+attrs+'/>';
 const shape=icon?'<rect x="'+((w-size)/2)+'" y="'+((h-size)/2)+'" width="'+size+'" height="'+size+'" rx="'+size*radius+'"/>':contour;
 const theta=angle*Math.PI/180,dx=Math.cos(theta),dy=Math.sin(theta);
 const stops=(rows)=>rows.map(([pos,color,opacity])=>'<stop offset="'+pos+'" stop-color="'+color+'" stop-opacity="'+opacity*power+'"/>').join('');
 const gradient=(name,rows)=>tag('linearGradient','id="'+prefix+name+'" x1="'+(.5+.5*dx)+'" y1="'+(.5+.5*dy)+'" x2="'+(.5-.5*dx)+'" y2="'+(.5-.5*dy)+'"',stops(rows));
 const paint=use('shape','fill="'+ref('wash')+'"')+use('shape','fill="none" stroke="'+ref('shine')+'" stroke-width="'+edge*2+'"')+use('shape','fill="none" stroke="white" stroke-opacity="'+(.52*light*power)+'" stroke-width="'+Math.max(.004*size,edge*.14)+'"');
 const inset=Math.min(.91,1-.59*radius),innerW=Math.min(w,h*artRatio)*inset,innerH=innerW/artRatio;
 const innerRect='<rect x="'+(w-innerW)/2+'" y="'+(h-innerH)/2+'" width="'+innerW+'" height="'+innerH+'"/>';
 const rimShape=icon?innerRect:shape;
 const defs=tag('g','id="'+prefix+'shape"',shape)+tag('clipPath','id="'+prefix+'clip"',shape)+
 gradient('wash',[[0,'white',.52*light],[.33,'white',.12*light],[.60,'white',.015],[.86,'#294761',.09],[1,'white',.18*light]])+
 gradient('shine',[[0,'white',.95*light],[.23,'white',.42*light],[.5,'#27334a',.16],[.78,'white',.22*light],[1,'white',.78*light]])+
 tag('clipPath','id="'+prefix+'lens"',rimShape)+tag('mask','id="'+prefix+'edge"',rimShape.replace('/>',' fill="none" stroke="white" stroke-width="'+edge*2+'"/>'))+
 (alpha&&!icon?tag('mask','id="'+prefix+'alpha" style="mask-type:alpha"',use('art')):'');
 const zoom=1+.15*bend*power;
 const refract=bend?tag('g','clip-path="'+ref('lens')+'" mask="'+ref('edge')+'"',use('art','transform="translate('+w/2+' '+h/2+') scale('+zoom+') translate('+(-w/2)+' '+(-h/2)+')"')):'';
 return '<defs>'+defs+'</defs>'+tag('g','clip-path="'+ref('clip')+'"'+(alpha&&!icon?' mask="'+ref('alpha')+'"':''),(icon?shape.replace('/>',' fill="#d8e3ed"/>'):'')+tag('g','id="'+prefix+'art"',art)+refract+paint);
}
function glassFlag(el,source){
 if(!glass.power&&!drawing.power)return source;
 const root=new DOMParser().parseFromString(svg(el.w,el.h,source),'image/svg+xml').documentElement.firstElementChild;
 const label=Array.from(root.children).find(n=>n.id==='label_'+el.f[0]);
 if(label)label.remove();
 const serializer=new XMLSerializer(),serialize=n=>serializer.serializeToString(n);
 const original=Array.from(root.childNodes).map(serialize).join('');
 const path=el.brush||((look.corner&&shape23(el.f[0])==='rect')?outline('round',el.w,el.h,Array(4).fill(look.corner),'pct',false):shapeMask(el.w,el.h,el.f[0]));
 let w=el.w,h=el.h;
 if(!path&&el.mode==='contain'){w=Math.min(w,h*el.f[8]);h=w/el.f[8]}
 const shape=path?'<path fill-rule="evenodd" clip-rule="evenodd" d="'+path+'"/>':'<rect x="'+(el.w-w)/2+'" y="'+(el.h-h)/2+'" width="'+w+'" height="'+h+'"/>';
 const inset=Math.min(.91,1-.59*glass.radius);
 const art=glass.power&&glass.icon?'<g transform="translate('+el.w/2+' '+el.h/2+') scale('+inset+') translate('+(-el.w/2)+' '+(-el.h/2)+')">'+original+'</g>':original;
 return '<g id="flag_'+el.f[0]+'">'+drawingLayer(glassLayer(art,el.f[0],el.w,el.h,shape,glass,!glass.icon&&(look.active||currentFx.type!=='off'||el.mode==='smart'),el.f[8]),el.f[0],el.w,el.h,drawing)+(label?serialize(label):'')+'</g>';
}

function group({f,x,y,w,h,mode,runs=[]}){
 const [code,name,,,a,b,u,v,ratio,g,original,alternate]=f;
 const mask=glass.power&&glass.icon?null:look.corner&&shape23(code)==='rect'?outline('round',w,h,Array(4).fill(look.corner),'pct',false):shapeMask(w,h,code),rule=mask&&alternate?alternate:original;
 let sw=w,sh=h,art=g;
 if(mode==='smart'){
  if((!mask&&Math.abs(w/h-ratio)<1e-8)||rule==='flat')mode='stretch';
  else if(rule){art=transformSymbols(rule,a,b,u,v,w,h,placement(code));mode='stretch'}
  else if(active20()){art=smart35(f,w,h,mask);mode='stretch'}else mode=mask?'cover':'contain';
 }
 if(look.tone==='outline'){
  if(code==='CA'&&art===g)art=original[0].replace('__SYMBOL__','scale(1)');
  if(code==='SE')art='<g><path fill="#005293" d="M0 0H8V5H0Z"/><path fill="#fecb00" d="M0 2H2.5V0H3.5V2H8V3H3.5V5H2.5V3H0Z"/></g>'
 }
 if(mode!=='stretch'){sh=(mode==='cover'?Math.max:Math.min)(h,w/ratio);sw=sh*ratio}
 const l=(w-sw)*({left:0,right:1}[$('align35')?.value]??.5),t=(h-sh)/2;
 return '<g id="flag_'+code+'" transform="translate('+x+' '+y+')"><title>'+code+' — '+esc(name)+'</title><defs><clipPath id="bounds_'+code+'">'+(mask?'<path d="'+mask+'"/>':'<rect x="'+Math.max(0,l)+'" y="'+Math.max(0,t)+'" width="'+Math.min(w,sw)+'" height="'+Math.min(h,sh)+'"/>')+'</clipPath></defs><g clip-path="url(#bounds_'+code+')"><g transform="translate('+l+' '+t+') scale('+(sw/u)+' '+(sh/v)+') translate('+(-a)+' '+(-b)+')">'+art+'</g></g>'+caption(code,runs)+'</g>'
}
function resize(){
 if(!items.length)return;
 const s=Math.min(($('stage').clientWidth-48)/W,($('stage').clientHeight-48)/H)*zoom;
 Object.assign($('sheet').style,{width:W*s+'px',height:H*s+'px',background:$('back').value});
 $('zoom').textContent=Math.round(zoom*100)+'%';
}
let headingData=baseHeadings;
let palette=['#19282b','#184b44','#206858','#657973','#bccfc9','#edf4f8','#f8f4ed','#edf5f0'];
let decor=[],sections=[];
function decorations(ops){
 return ops.map(([k,x,y,w,c,h,r])=>k&&active20()?glyph20(headingData[k],palette[c],x,y,w):k?
 '<path fill="'+palette[c]+'" transform="translate('+x+' '+y+') scale('+w+')" d="'+headingData[k][1]+'"><title>'+headingData[k][2]+'</title></path>':
 '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+palette[c]+'"/>').join('');
}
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

function assembled(cleanMap){
 return wrap11((active20()?'<metadata>'+esc(JSON.stringify(active20().sources))+'</metadata>':'')+decorations(decor)+sections.map(s=>'<g id="Region_'+(active20()?'Imported':en[s.id].replaceAll('-','_'))+'">'+decorations(s.ops)+s.flags.map(el=>cleanMap?positioned(cleanMap.get(el.f[0]),el.x,el.y):drawing.power?positioned(el.ready,el.x,el.y):glass.power?positioned(glassFlag(el,cleanMap?cleanMap.get(el.f[0]):el.ready),el.x,el.y):cleanMap?positioned(cleanMap.get(el.f[0]),el.x,el.y):!brushActive()&&!look.active&&currentFx.type==='off'?group(el):positioned(el.ready,el.x,el.y)).join('\n')+'</g>').join('\n'))
}
function packageSheet(){
 const paths=[],refs=new Map();
 function index(w,h,code){const key=shape23(code)+w+'-'+h;if(!refs.has(key)){refs.set(key,paths.length);paths.push(shapeMask(w,h,code))}return refs.get(key)}
 return [W,H,items.map(({f,x,y,w,h,mode,runs})=>[f[0],x,y,w,h,mode,runs,index(w,h,f[0]),placement(f[0])]),decor,sections.map(s=>[s.id,s.ops]),paths]
}
function arrange(ids,list,h,cols,gap,m,style,mode,ratio,cell,measure){
 const kind=+$('layout').value,panels=kind===4,duo=panels&&ids.length>1;
 const titles=$('titles').checked,lines=$('lines').checked,counters=$('counts').checked;
 const pad=panels?h*.21:0,between=panels?h*.24:h*.44;
 const ncol=duo?Math.ceil(cols/2):cols;
 const blocks=ids.map(id=>{
  const flags=list.filter(f=>f[2]===id).map(f=>{
   const w=h*ratio23(f,ratio);return {f,w,h,mode:assigned23(f[0])?(active20()?'contain':'smart'):mode,plan:compose(f,w,h,style)}
  });
  const rows=[];let width=0,depth=0;
  for(let i=0;i<flags.length;i+=ncol){
    const row=flags.slice(i,i+ncol),two=style&&row.some(e=>e.plan.lines.length>1);
    const box=h+(style?Math.ceil(h*(.10+board.size*(.18+(two ? .153:0)+('DF'.includes(style) ? .15:0)+(board.font==='Inter'?0:.02)))):0);
    let x=0;
    for(const e of row){
      let cw=cell||e.w;
      e.x=x+(cw-e.w)/2;e.y=depth;e.box=box;if(!measure)e.runs=place(e,style,two);x+=cw+gap;
    }
    rows.push({row,width:x-gap});width=Math.max(width,x-gap);depth+=box+gap;
  }
  return {id,flags,rows,width,depth:depth-gap,ops:[]};
 });
 const bw=Math.max(...blocks.map(s=>s.width)),boxW=bw+pad*2;
 const inner=duo?2*boxW+between:boxW;
 W=Math.ceil(inner+2*m-1e-8);decor=[];sections=blocks;
 let top=m;
 const textW=(key,size)=>headingData[key][0]*size/1000;
 const put=(ops,key,x,y,size,c)=>ops.push([key,x,y,size/1000,c]);
 const rect=(ops,x,y,w,c,height,r=0)=>{if(w>0)ops.push([null,x,y,w,c,height,r])};
 if(kind===3&&titles){
  const key=active20()?'importTitle':types14[set14.value]?'sub'+set14.value:ids.length===1?'solo'+ids[0]:ids.length===2&&headingData['pair'+ids.join('')]?'pair'+ids.join(''):ids.length>=6?'world':'selected';
  const size=Math.min(h*.51*board.title,inner*.96/textW(key,1));
  put(decor,key,m+(inner-textW(key,size))/2,top+size*.84,size,0);top+=size*1.08+h*.29;
 }
 const edges=[top,top];
 for(const [i,s] of blocks.entries()){
   const lane=duo?i%2:0,base=edges[lane],left=m+lane*(boxW+between),x=left+pad;
   let y=base+pad;
   const name=titles&&!(kind===3&&ids.length===1)?(active20()?'importTitle':types14[set14.value]?'sub'+set14.value:'h'+kind+'_'+s.id):null;
   const count=counters?(active20()?'importCount':'n'+s.flags.length):null;
   let size=h*board.title*[0,.292,.22,.205,.264][kind],small=h*.17*board.title;
   const space=h*.16;
   const wanted=(name?textW(name,size):0)+(count?textW(count,small):0)+(name&&count?space:0)+(lines?h*.42:0);
   const f=Math.min(1,bw*.98/(wanted||1));size*=f;small*=f;
   const nw=name?textW(name,size):0,cw=count?textW(count,small):0;
   const cap=Math.max(name?size:0,count?small:0);
   if(cap||lines){
    const mid=y+(cap?cap*.5:h*.025),end=x+bw;
    const center=kind===3&&name&&nw+2*(cw+space*f)<bw;
    const nx=center?x+(bw-nw)/2:x;
    if(name)put(s.ops,name,nx,mid+.35*size,size,[0,0,1,2,0][kind]);
    if(count)put(s.ops,count,end-cw,mid+.35*small,small,3);
    const thickness=Math.min(bw*.015,h*.012);
    const rule=(a,b)=>rect(s.ops,a,mid-thickness/2,b-a,4,thickness);
    if(lines){
      if(center)rule(x,nx-space*f);
      rule(name?nx+nw+space*f:x,count?end-cw-space*f:end)
    }
    y+=cap*1.08+h*(cap ? .18:.15);
   }
   for(const row of s.rows){
     const offset=board.center||kind===3?(bw-row.width)/2:0;
     for(const e of row.row){e.x+=x+offset;e.y+=y;if(!measure)items.push(e)}
   }
   const bottom=y+s.depth+pad;
   if(panels)s.ops.unshift([null,left,base,boxW,[5,6,6,7,7,5,6,7][s.id],bottom-base,Math.min(.17*h,boxW/5)]);
   edges[lane]=bottom+between;
 }
 H=Math.ceil(Math.max(...edges)-between+m-1e-8);
 if(measure)return [W,H];
 canvas11=size11(W,H);W=canvas11.cw;H=canvas11.ch;
 $('count').textContent=(active20()?'Объектов: ':'Флагов: ')+items.length+'   ·   Групп: '+blocks.length;
 const layer=document.createElementNS('http://www.w3.org/2000/svg','svg');
 layer.setAttribute('viewBox','0 0 '+W+' '+H);layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 layer.innerHTML=wrap11(decorations(decor)+blocks.map(s=>decorations(s.ops)).join(''));
 $('sheet').append(layer);
}

const switches=['titles','lines','counts'];
let preferences={};
try{preferences=JSON.parse(settingsStorage35.getItem('fs140presets')||'{}')||{}}catch{}
function chooseLayout(){
 const k=$('layout').value;
 const opts=preferences[k]||[true,k==='2',k==='2'];
 switches.forEach((id,i)=>$(id).checked=opts[i]);
}
function render(){
 if(!assetsReady35())return;
 $('report').textContent='';$('opt9').hidden=!$('clean').checked;$('opt9').style.display=$('clean').checked?'grid':'none';$('audit9').textContent='Проверить вектор';
 $('glassOn').checked=false;if($('drawMode').value!=='neon')$('drawMode').value='off';drawing=readDrawing();$('drawSettings').hidden=drawing.mode==='off';$('drawPencil').hidden=drawing.mode!=='pencil';$('drawNeon').hidden=drawing.mode!=='neon';
 glass=glassSettings();for(const n of [...glassInputs,...drawInputs])if(n.type==='range')n.previousElementSibling.value=n.value;
 brushOpts();$('maskExportRow').hidden=!brushActive()||!$('clean').checked;
 $('maskKeepHint').hidden=$('maskExportRow').hidden||$('maskExport').value!=='keep';
 if(!$('maskKeepHint').hidden)$('opt9').hidden=true;$('cost135').textContent='';
 board=settings11();look=readLook();currentFx=readEffect();$('ampRead').textContent=strength.value+'%';
 ++paintNumber;$('paintStatus').textContent='';
 const style=$('labels').checked?$('variant').value:'';
 $('variant').disabled=!style;$('hint').hidden=!style;
 const {ids,list}=update14();current14();showRights35();
 const isWorld=ids.length>=6&&[0,1,2,3,4,5].every(i=>ids.includes(i));
 if($('sort').value==='code')list.sort((a,b)=>String(a[13]||a[0]).localeCompare(String(b[13]||b[0]),undefined,{numeric:true}));
 geometry=currentShape();
 const rv=$('ratio').value,orig=!geometry.fixed&&rv==='0',custom=!geometry.fixed&&rv==='custom',shaped=!['rect','square'].includes(geometry.id);
 const mode=glass.power&&glass.icon?'contain':look.finish==='badge'?'smart':orig?(shaped?'smart':'stretch'):$('mode').value;
 $('mode').querySelector('[value="contain"]').disabled=shaped;
 if(shaped&&mode==='contain'&&!(glass.power&&glass.icon)){$('mode').value='smart';return render()}
 $('ratio').hidden=!!geometry.fixed;
 $('custom').hidden=!custom;$('mode').hidden=orig||look.finish==='badge';
 const pair=custom?[num('rw'),num('rh')]:rv.split(':').map(Number),ratio=glass.power&&glass.icon?1:geometry.fixed||(orig?0:pair[0]/pair[1]);
 $('help').textContent=orig?'У каждого флага свои пропорции.':({smart:'Фон заполняет ячейку. Символы масштабируются пропорционально. Сложные флаги вписываются целиком.',contain:'Флаг целиком. Свободное место останется прозрачным.',cover:'Края флага могут быть обрезаны. Проверь гербы и полосы.',stretch:'Пропорции рисунка изменятся. Круги могут стать овалами.'})[mode];
 if(shaped)$('help').textContent=mode==='smart'?'Символы сохраняют пропорции там, где их можно отделить. Края сложных флагов могут обрезаться.':$('help').textContent;
 const h=num('height'),cols=num('cols'),gap=num('gap'),m=num('margin'),rows=Math.ceil(list.length/cols);
 const title=set14.value==='classic'?(isWorld?'Весь мир':ids.length===1?names[ids[0]]:'Подборка'):set14.selectedOptions[0].textContent.split(' · ')[0];
 $('title').textContent=title;$('count').textContent=(active20()?'Объектов: ':'Флагов: ')+list.length+'   ·   Рядов: '+rows;
 filename=prefix14()+(active20()?'Objects':isWorld?'World':ids.map(i=>en[i]).join('-'))+'-'+geometry.id+'-'+(orig?'original':(geometry.fixed?'fixed':pair.join('x'))+'-'+mode)+'-'+cols+'col-L'+$('layout').value+(style?'-'+style:'')+(currentFx.type==='off'?'':'-'+currentFx.type+'-'+currentFx.power+(currentFx.reverse?'-rev':''))+'.svg';
 if(drawing.power)filename=filename.slice(0,-4)+"-"+drawing.mode+".svg";
 if(glass.power)filename=filename.slice(0,-4)+"-glass-"+(glass.icon?"icon":"shape")+".svg";
 if(brushActive())filename=filename.slice(0,-4)+'-'+fileStem13(get135($('mask135').value).name).slice(0,36)+'.svg';
 if(look.active)filename=filename.slice(0,-4)+look.suffix+'.svg';
 $('eps').disabled=!list.length||$('eps').textContent==='Сохраняю…';$('sheet').replaceChildren();$('empty').hidden=!!list.length;$('sheet').hidden=$('save').disabled=!list.length;
 items=[];sections=[];decor=[];W=0;H=0;$('size').textContent='';
 if(!batch12.running)try{settingsStorage35.setItem('fs140',JSON.stringify(inputs.map(i=>i.type==='checkbox'?i.checked:i.value)))}catch{}
 const exceptions=list.filter(f=>!f[10]&&!orig&&Math.abs(ratio-f[8])>1e-8);
 $('info').hidden=mode!=='smart'||!list.length;
 $('stat').textContent='Без полей: '+(list.length-exceptions.length)+' · Вписано: '+exceptions.length;
 if(shaped)$('stat').textContent='Края могут обрезаться: '+exceptions.length;
 $('exceptions').textContent=exceptions.map(f=>f[0]+' '+f[1]).join(', ')||'Все флаги заполняют ячейки.';
 if(!list.length||board.invalid){
  $('liveCols11').textContent='—';
  $('empty').hidden=false;$('sheet').hidden=true;$('save').disabled=$('eps').disabled=true;
  $('summary11').textContent=$('empty').textContent=board.invalid?'Поля больше листа. Уменьши поля или увеличь размер.':'Нет выбранных флагов. Проверь коллекцию, фильтры и континенты.';
  return
 }
 if(board.format!=='free')filename=filename.slice(0,-4)+'-'+board.width+'x'+board.height+'.svg';
 const cell=$('align').checked?Math.max(...list.map(f=>h*ratio23(f,ratio))):0;
 chooseColumns11(ids,list,h,cols,gap,style,mode,ratio,cell);
 if(board.auto)filename=filename.replace(/-\d+col-/,'-'+board.selected+'col-auto-');
 $('size').textContent=W+' × '+H+' px  ·  '+(W*H/1e6).toFixed(1)+' Мп';
 paintFlags(style);
}
$('controls').oninput=e=>{if(e.target.closest('#brushBox')){brushOpts();++paintNumber;if(e.target.closest('#tune135'))$('quality135').value='manual'}if(['toneLevel','finishLevel'].includes(e.target.id)){readLook();++paintNumber}if(e.target===strength){$('ampRead').textContent=strength.value+'%';++paintNumber}if(e.target.id!=='units')syncCorners(e);clearTimeout(timer);timer=setTimeout(render,90)};
$('controls').onchange=e=>{
 if(e.target===set14){
  if(set14.value==='custom'&&!chosen14.length){$('manage14').click();set14.value='classic'}
  for(const k of ['dedup14','nohist14','nospecial14'])$(k).checked=false;
  areas14(set14.value);delete $('batch12').dataset.seed
 }
 if(['nohist14','nospecial14','dedup14'].includes(e.target.id)&&!names.some((_,i)=>$('c'+i).checked))areas14(set14.value);
 if(!batch12.running&&e.target.closest('#sets14,#regions'))delete $('batch12').dataset.seed;

 if(e.target.closest('#brushBox'))$('problem135').textContent='';
 if(e.target.id==='quality135')quality135(e.target.value);
 if(e.target.id==='mask135')refreshMasks12();
 if(e.target.id==='theme11')theme11(e.target.value);
 else if(e.target.closest('.design11')||['variant','labels','layout'].includes(e.target.id))$('theme11').value='';
 if(e.target.id==='separate11'&&e.target.checked)fieldIds11.forEach(k=>$(k).value=num('margin'));
 if(e.target.id==='paint11'&&$('paint11').checked)matchColors11();
 if(e.target.id==='bg11'){$('paint11').checked=true;matchColors11()}
 syncCorners(e);if(e.target.id==='layout')chooseLayout();
 if(switches.includes(e.target.id)){
   preferences[$('layout').value]=switches.map(id=>$(id).checked);
   try{settingsStorage35.setItem('fs140presets',JSON.stringify(preferences))}catch{}
 }
 if(e.target.type==='number')e.target.value=num(e.target.id);clearTimeout(timer);render()};
$('back').onchange=render;
$('all').onclick=()=>{const on=!names.every((_,i)=>$('c'+i).disabled||$('c'+i).checked);names.forEach((_,i)=>$('c'+i).checked=on&&!$('c'+i).disabled);render()};
$('reset').onclick=()=>{preferences={};try{settingsStorage35.removeItem('fs140presets')}catch{}restore(defaults);set14.value="classic";zoom=1;render()};
$('minus').onclick=()=>{zoom=Math.max(.5,zoom/1.5);resize()};
$('plus').onclick=()=>{zoom=Math.min(30,zoom*1.5);resize()};
$('fit').onclick=()=>{zoom=1;resize()};
$('save').onclick=async()=>{
 const content=await exportSheet();if(!content)return;
 if(!confirm('Проверка SVG пройдена · '+W+' × '+H+' px · '+(new Blob([content]).size/1e6).toFixed(3)+' МБ. Скачать файл?'))return;
 let a=document.createElement('a');a.download=filename;a.href=URL.createObjectURL(blob(content));
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 $('notice').textContent='SVG передан в загрузки · '+filename;$('notice').hidden=false;setTimeout(()=>$('notice').hidden=true,3500)
};

const live=location.hostname==='127.0.0.1'&&location.protocol==='http:'&&/^\/[\w-]{32}$/.test(location.pathname);
if(live)setInterval(()=>fetch('/alive',{method:'POST',headers:{'X-Flag-Key':location.pathname.slice(1)}}).catch(()=>{}),45000);
$('eps').textContent='EPS 10 · JSX';
$('eps').title='Сохранить и проверить готовый EPS через сценарий Illustrator';
function msg(s){$('message').textContent=s;$('dialog').showModal()}
$('compactEPS').onclick=()=>saveEPS(true);
$('eps').onclick=()=>saveEPS(false);
async function saveEPS(compact){
 let content=await exportSheet();if(!content)return;
 let ew=W,eh=H;
 if(live&&!compact)content=checked9?.bridge||content;
 if(Math.max(W,H)>16300){
  if(compact){msg("Для EPS 10 сторона артборда превышает 16 300 px. Размер сохранён в редакторе. Экспортируй SVG.");return}
  const k=16300/Math.max(W,H);
  ew=Math.min(16300,Math.ceil(W*k));eh=Math.min(16300,Math.ceil(H*k));
  if(!confirm('Лист '+W+' × '+H+' px превышает предел EPS 10. Уменьшить только экспортную копию до '+ew+' × '+eh+' px? Пропорции и макет в редакторе сохранятся.'))return;
  content=vector13(content,{width:ew,height:eh,x:(ew-W*k)/2,y:(eh-H*k)/2,k})
 }
 const stem=filename.slice(0,-4)+(compact?'-compact':'');
 if(!confirm('Исходный SVG проверен · '+(new Blob([content]).size/1e6).toFixed(3)+' МБ. Итоговый вес и растр EPS проверит Illustrator после записи. Скачать JSX?'))return;
 const strings=[];let packTick=performance.now();
 for(let pos=0;pos<content.length;){
  let next=Math.min(pos+5000,content.length);
  if(next<content.length&&/[\uD800-\uDBFF]/.test(content[next-1]))next--;
  strings.push(JSON.stringify(encodeURIComponent(content.slice(pos,next))));pos=next;
  if(performance.now()-packTick>24){await pause22();packTick=performance.now()}
 }
 const init='var compact='+compact+',expectedW='+ew+',expectedH='+eh+',removeTemp=true;\n'+
 'dest=new File(Folder.desktop.fsName+"/'+stem+'.eps").saveDlg("Save EPS 10","*.eps");if(!dest)return "CANCEL";if(!/\\.eps$/i.test(dest.name))dest=new File(dest.fsName+".eps");if(dest.exists&&!confirm("Replace "+dest.fsName+"?"))return "CANCEL";\n'+
 'src=new File(Folder.temp.fsName+"/flagstudio-"+new Date().getTime()+".svg");src.encoding="UTF-8";if(!src.open("w"))throw Error("Cannot create temporary SVG");\n'+
 'var chunks=[\n'+strings.join(',\n')+'];for(var j=0;j<chunks.length;j++)src.write(decodeURIComponent(chunks[j]));src.close();';
 const script=(await jsx35()).replace('/*INPUT*/',()=>init).replace('(function(){','var flagResult=(function(){')+'\nif(flagResult!=="CANCEL")alert(flagResult==="OK"?"EPS 10 saved":flagResult);';
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([script],{type:'application/octet-stream'}));a.download=stem+'.jsx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 if(compact){msg('Открой скачанный JSX в Illustrator через «Файл → Сценарии → Другой сценарий». После сохранения EPS появится отчёт с фактическим весом и сравнением с целью 40 МБ.');return}
 msg('Скачан сценарий JSX с выбранными флагами. В Illustrator открой «Файл → Сценарии → Другой сценарий…», выбери этот JSX и укажи, куда сохранить EPS. После записи Illustrator проверит вес и печатную часть EPS.');
};

const meta14={"AX": {"kind": "world", "ru": "\u0410\u043b\u0430\u043d\u0434\u0441\u043a\u0438\u0435 \u043e\u0441\u0442\u0440\u043e\u0432\u0430", "special": false, "variant": false}, "AL": {"kind": "world", "ru": "\u0410\u043b\u0431\u0430\u043d\u0438\u044f", "special": false, "variant": false}, "DZ": {"kind": "world", "ru": "\u0410\u043b\u0436\u0438\u0440", "special": false, "variant": false}, "AS": {"kind": "world", "ru": "\u0410\u043c\u0435\u0440\u0438\u043a\u0430\u043d\u0441\u043a\u0438\u0435 \u0421\u0430\u043c\u043e\u0430", "special": false, "variant": false}, "AD": {"kind": "world", "ru": "\u0410\u043d\u0434\u043e\u0440\u0440\u0430", "special": false, "variant": false}, "AO": {"kind": "world", "ru": "\u0410\u043d\u0433\u043e\u043b\u0430", "special": false, "variant": false}, "AI": {"kind": "world", "ru": "\u0410\u043d\u0433\u0432\u0438\u043b\u043b\u0430", "special": false, "variant": false}, "AG": {"kind": "world", "ru": "\u0410\u043d\u0442\u0438\u0433\u0443\u0430 \u0438 \u0411\u0430\u0440\u0431\u0443\u0434\u0430", "special": false, "variant": false}, "AR": {"kind": "world", "ru": "\u0410\u0440\u0433\u0435\u043d\u0442\u0438\u043d\u0430", "special": false, "variant": false}, "AM": {"kind": "world", "ru": "\u0410\u0440\u043c\u0435\u043d\u0438\u044f", "special": false, "variant": false}, "AW": {"kind": "world", "ru": "\u0410\u0440\u0443\u0431\u0430", "special": false, "variant": false}, "AU": {"kind": "world", "ru": "\u0410\u0432\u0441\u0442\u0440\u0430\u043b\u0438\u044f", "special": false, "variant": false}, "AT": {"kind": "world", "ru": "\u0410\u0432\u0441\u0442\u0440\u0438\u044f", "special": false, "variant": false}, "AZ": {"kind": "world", "ru": "\u0410\u0437\u0435\u0440\u0431\u0430\u0439\u0434\u0436\u0430\u043d", "special": false, "variant": false}, "BS": {"kind": "world", "ru": "\u0411\u0430\u0433\u0430\u043c\u044b", "special": false, "variant": false}, "BH": {"kind": "world", "ru": "\u0411\u0430\u0445\u0440\u0435\u0439\u043d", "special": false, "variant": false}, "BD": {"kind": "world", "ru": "\u0411\u0430\u043d\u0433\u043b\u0430\u0434\u0435\u0448", "special": false, "variant": false}, "BB": {"kind": "world", "ru": "\u0411\u0430\u0440\u0431\u0430\u0434\u043e\u0441", "special": false, "variant": false}, "BY": {"kind": "world", "ru": "\u0411\u0435\u043b\u0430\u0440\u0443\u0441\u044c", "special": false, "variant": false}, "BE": {"kind": "world", "ru": "\u0411\u0435\u043b\u044c\u0433\u0438\u044f", "special": false, "variant": false}, "BZ": {"kind": "world", "ru": "\u0411\u0435\u043b\u0438\u0437", "special": false, "variant": false}, "BJ": {"kind": "world", "ru": "\u0411\u0435\u043d\u0438\u043d", "special": false, "variant": false}, "BM": {"kind": "world", "ru": "\u0411\u0435\u0440\u043c\u0443\u0434\u044b", "special": false, "variant": false}, "BT": {"kind": "world", "ru": "\u0411\u0443\u0442\u0430\u043d", "special": false, "variant": false}, "BO": {"kind": "world", "ru": "\u0411\u043e\u043b\u0438\u0432\u0438\u044f", "special": false, "variant": false}, "BQ": {"kind": "world", "ru": "\u0411\u043e\u043d\u0430\u0439\u0440\u0435, \u0421\u0438\u043d\u0442-\u042d\u0441\u0442\u0430\u0442\u0438\u0443\u0441 \u0438 \u0421\u0430\u0431\u0430", "special": false, "variant": false}, "BA": {"kind": "world", "ru": "\u0411\u043e\u0441\u043d\u0438\u044f \u0438 \u0413\u0435\u0440\u0446\u0435\u0433\u043e\u0432\u0438\u043d\u0430", "special": false, "variant": false}, "BW": {"kind": "world", "ru": "\u0411\u043e\u0442\u0441\u0432\u0430\u043d\u0430", "special": false, "variant": false}, "BV": {"kind": "world", "ru": "\u041e\u0441\u0442\u0440\u043e\u0432 \u0411\u0443\u0432\u0435", "special": false, "variant": false}, "BR": {"kind": "world", "ru": "\u0411\u0440\u0430\u0437\u0438\u043b\u0438\u044f", "special": false, "variant": false}, "IO": {"kind": "world", "ru": "\u0411\u0440\u0438\u0442\u0430\u043d\u0441\u043a\u0430\u044f \u0442\u0435\u0440\u0440\u0438\u0442\u043e\u0440\u0438\u044f \u0418\u043d\u0434\u0438\u0439\u0441\u043a\u043e\u0433\u043e \u043e\u043a\u0435\u0430\u043d\u0430", "special": false, "variant": false}, "BN": {"kind": "world", "ru": "\u0411\u0440\u0443\u043d\u0435\u0439 \u0414\u0430\u0440\u0443\u0441\u0441\u0430\u043b\u0430\u043c", "special": false, "variant": false}, "BG": {"kind": "world", "ru": "\u0411\u043e\u043b\u0433\u0430\u0440\u0438\u044f", "special": false, "variant": false}, "BF": {"kind": "world", "ru": "\u0411\u0443\u0440\u043a\u0438\u043d\u0430-\u0424\u0430\u0441\u043e", "special": false, "variant": false}, "BI": {"kind": "world", "ru": "\u0411\u0443\u0440\u0443\u043d\u0434\u0438", "special": false, "variant": false}, "CV": {"kind": "world", "ru": "\u041a\u0430\u0431\u043e-\u0412\u0435\u0440\u0434\u0435", "special": false, "variant": false}, "KH": {"kind": "world", "ru": "\u041a\u0430\u043c\u0431\u043e\u0434\u0436\u0430", "special": false, "variant": false}, "CM": {"kind": "world", "ru": "\u041a\u0430\u043c\u0435\u0440\u0443\u043d", "special": false, "variant": false}, "CA": {"kind": "world", "ru": "\u041a\u0430\u043d\u0430\u0434\u0430", "special": false, "variant": false}, "KY": {"kind": "world", "ru": "\u041a\u0430\u0439\u043c\u0430\u043d\u043e\u0432\u044b \u043e\u0441\u0442\u0440\u043e\u0432\u0430", "special": false, "variant": false}, "CF": {"kind": "world", "ru": "\u0426\u0435\u043d\u0442\u0440\u0430\u043b\u044c\u043d\u043e-\u0430\u0444\u0440\u0438\u043a\u0430\u043d\u0441\u043a\u0430\u044f \u0440\u0435\u0441\u043f\u0443\u0431\u043b\u0438\u043a\u0430", "special": false, "variant": false}, "TD": {"kind": "world", "ru": "\u0427\u0430\u0434", "special": false, "variant": false}, "CL": {"kind": "world", "ru": "\u0427\u0438\u043b\u0438", "special": false, "variant": false}, "CN": {"kind": "world", "ru": "\u041a\u0438\u0442\u0430\u0439", "special": false, "variant": false}, "CX": {"kind": "world", "ru": "\u041e\u0441\u0442\u0440\u043e\u0432 \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430", "special": false, "variant": false}, "CC": {"kind": "world", "ru": "\u041a\u043e\u043a\u043e\u0441\u043e\u0432\u044b\u0435 \u043e\u0441\u0442\u0440\u043e\u0432\u0430", "special": false, "variant": false}, "CO": {"kind": "world", "ru": "\u041a\u043e\u043b\u0443\u043c\u0431\u0438\u044f", "special": false, "variant": false}, "KM": {"kind": "world", "ru": "\u041a\u043e\u043c\u043e\u0440\u044b", "special": false, "variant": false}, "CD": {"kind": "world", "ru": "\u0414\u0435\u043c\u043e\u043a\u0440\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0430\u044f \u0420\u0435\u0441\u043f\u0443\u0431\u043b\u0438\u043a\u0430 \u041a\u043e\u043d\u0433\u043e", "special": false, "variant": false}, "CG": {"kind": "world", "ru": "\u041a\u043e\u043d\u0433\u043e", "special": false, "variant": false}, "CK": {"kind": "world", "ru": "\u041e\u0441\u0442\u0440\u043e\u0432\u0430 \u041a\u0443\u043a\u0430", "special": false, "variant": false}, "CR": {"kind": "world", "ru": "\u041a\u043e\u0441\u0442\u0430-\u0420\u0438\u043a\u0430", "special": false, "variant": false}, "CI": {"kind": "world", "ru": "\u041a\u043e\u0442-\u0434'\u0418\u0432\u0443\u0430\u0440", "special": false, "variant": false}, "HR": {"kind": "world", "ru": "\u0425\u043e\u0440\u0432\u0430\u0442\u0438\u044f", "special": false, "variant": false}, "CU": {"kind": "world", "ru": "\u041a\u0443\u0431\u0430", "special": false, "variant": false}, "CW": {"kind": "world", "ru": "\u041a\u044e\u0440\u0430\u0441\u0430\u043e", "special": false, "variant": false}, "CY": {"kind": "world", "ru": "\u041a\u0438\u043f\u0440", "special": false, "variant": false}, "CZ": {"kind": "world", "ru": "\u0427\u0435\u0445\u0438\u044f", "special": false, "variant": false}, "DK": {"kind": "world", "ru": "\u0414\u0430\u043d\u0438\u044f", "special": false, "variant": false}, "DJ": {"kind": "world", "ru": "\u0414\u0436\u0438\u0431\u0443\u0442\u0438", "special": false, "variant": false}, "DM": {"kind": "world", "ru": "\u0414\u043e\u043c\u0438\u043d\u0438\u043a\u0430", "special": false, "variant": false}, "DO": {"kind": "world", "ru": "\u0414\u043e\u043c\u0438\u043d\u0438\u043a\u0430\u043d\u0441\u043a\u0430\u044f \u0440\u0435\u0441\u043f\u0443\u0431\u043b\u0438\u043a\u0430", "special": false, "variant": false}, "EC": {"kind": "world", "ru": "\u042d\u043a\u0432\u0430\u0434\u043e\u0440", "special": false, "variant": false}, "EG": {"kind": "world", "ru": "\u0415\u0433\u0438\u043f\u0435\u0442", "special": false, "variant": false}, "SV": {"kind": "world", "ru": "\u0421\u0430\u043b\u044c\u0432\u0430\u0434\u043e\u0440", "special": false, "variant": false}, "GQ": {"kind": "world", "ru": "\u042d\u043a\u0432\u0430\u0442\u043e\u0440\u0438\u0430\u043b\u044c\u043d\u0430\u044f \u0413\u0432\u0438\u043d\u0435\u044f", "special": false, "variant": false}, "ER": {"kind": "world", "ru": "\u042d\u0440\u0438\u0442\u0440\u0435\u044f", "special": false, "variant": false}, "EE": {"kind": "world", "ru": "\u042d\u0441\u0442\u043e\u043d\u0438\u044f", "special": false, "variant": false}, "SZ": {"kind": "world", "ru": "\u042d\u0441\u0432\u0430\u0442\u0438\u043d\u0438", "special": false, "variant": false}, "ET": {"kind": "world", "ru": "\u042d\u0444\u0438\u043e\u043f\u0438\u044f", "special": false, "variant": false}, "FK": {"kind": "world", "ru": "\u0424\u043e\u043b\u043a\u043b\u0435\u043d\u0434\u0441\u043a\u0438\u0435 (\u041c\u0430\u043b\u044c\u0432\u0438\u043d\u0441\u043a\u0438\u0435) \u043e\u0441\u0442\u0440\u043e\u0432\u0430", "special": false, "variant": false}, "FO": {"kind": "world", "ru": "\u0424\u0430\u0440\u0435\u0440\u0441\u043a\u0438\u0435 \u043e\u0441\u0442\u0440\u043e\u0432\u0430", "special": false, "variant": false}, "FJ": {"kind": "world", "ru": "\u0424\u0438\u0434\u0436\u0438", "special": false, "variant": false}, "FI": {"kind": "world", "ru": "\u0424\u0438\u043d\u043b\u044f\u043d\u0434\u0438\u044f", "special": false, "variant": false}, "FR": {"kind": "world", "ru": "\u0424\u0440\u0430\u043d\u0446\u0438\u044f", "special": false, "variant": false}, "GF": {"kind": "world", "ru": "\u0424\u0440\u0430\u043d\u0446\u0443\u0437\u0441\u043a\u0430\u044f \u0413\u0432\u0438\u0430\u043d\u0430", "special": false, "variant": false}, "PF": {"kind": "world", "ru": "\u0424\u0440\u0430\u043d\u0446\u0443\u0437\u0441\u043a\u0430\u044f \u041f\u043e\u043b\u0438\u043d\u0435\u0437\u0438\u044f", "special": false, "variant": false}, "TF": {"kind": "world", "ru": "\u0424\u0440\u0430\u043d\u0446\u0443\u0437\u0441\u043a\u0438\u0435 \u044e\u0436\u043d\u044b\u0435 \u0442\u0435\u0440\u0440\u0438\u0442\u043e\u0440\u0438\u0438", "special": false, "variant": false}, "GA": {"kind": "world", "ru": "\u0413\u0430\u0431\u043e\u043d", "special": false, "variant": false}, "GM": {"kind": "world", "ru": "\u0413\u0430\u043c\u0431\u0438\u044f", "special": false, "variant": false}, "GE": {"kind": "world", "ru": "\u0413\u0440\u0443\u0437\u0438\u044f", "special": false, "variant": false}, "DE": {"kind": "world", "ru": "\u0413\u0435\u0440\u043c\u0430\u043d\u0438\u044f", "special": false, "variant": false}, "GH": {"kind": "world", "ru": "\u0413\u0430\u043d\u0430", "special": false, "variant": false}, "GI": {"kind": "world", "ru": "\u0413\u0438\u0431\u0440\u0430\u043b\u0442\u0430\u0440", "special": false, "variant": false}, "GR": {"kind": "world", "ru": "\u0413\u0440\u0435\u0446\u0438\u044f", "special": false, "variant": false}, "GL": {"kind": "world", "ru": "\u0413\u0440\u0435\u043d\u043b\u0430\u043d\u0434\u0438\u044f", "special": false, "variant": false}, "GD": {"kind": "world", "ru": "\u0413\u0440\u0435\u043d\u0430\u0434\u0430", "special": false, "variant": false}, "GP": {"kind": "world", "ru": "\u0413\u0432\u0430\u0434\u0435\u043b\u0443\u043f\u0430", "special": false, "variant": false}, "GU": {"kind": "world", "ru": "\u0413\u0443\u0430\u043c", "special": false, "variant": false}, "GT": {"kind": "world", "ru": "\u0413\u0432\u0430\u0442\u0435\u043c\u0430\u043b\u0430", "special": false, "variant": false}, "GG": {"kind": "world", "ru": "\u0413\u0435\u0440\u043d\u0441\u0438", "special": false, "variant": false}, "GN": {"kind": "world", "ru": "\u0413\u0432\u0438\u043d\u0435\u044f", "special": false, "variant": false}, "GW": {"kind": "world", "ru": "\u0413\u0432\u0438\u043d\u0435\u044f-\u0411\u0438\u0441\u0430\u0443", "special": false, "variant": false}, "GY": {"kind": "world", "ru": "\u0413\u0430\u0439\u0430\u043d\u0430", "special": false, "variant": false}, "HT": {"kind": "world", "ru": "\u0413\u0430\u0438\u0442\u0438", "special": false, "variant": false}, "HM": {"kind": "world", "ru": "\u041e\u0441\u0442\u0440\u043e\u0432 \u0425\u0435\u0440\u0434 \u0438 \u043e\u0441\u0442\u0440\u043e\u0432\u0430 \u041c\u0430\u043a\u0414\u043e\u043d\u0430\u043b\u044c\u0434", "special": false, "variant": false}, "VA": {"kind": "world", "ru": "\u0413\u043e\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u043e-\u0433\u043e\u0440\u043e\u0434 \u0412\u0430\u0442\u0438\u043a\u0430\u043d", "special": false, "variant": false}, "HN": {"kind": "world", "ru": "\u0413\u043e\u043d\u0434\u0443\u0440\u0430\u0441", "special": false, "variant": false}, "HK": {"kind": "world", "ru": "\u0413\u043e\u043d\u043a\u043e\u043d\u0433", "special": false, "variant": false}, "HU": {"kind": "world", "ru": "\u0412\u0435\u043d\u0433\u0440\u0438\u044f", "special": false, "variant": false}, "IS": {"kind": "world", "ru": "\u0418\u0441\u043b\u0430\u043d\u0434\u0438\u044f", "special": false, "variant": false}, "IN": {"kind": "world", "ru": "\u0418\u043d\u0434\u0438\u044f", "special": false, "variant": false}, "ID": {"kind": "world", "ru": "\u0418\u043d\u0434\u043e\u043d\u0435\u0437\u0438\u044f", "special": false, "variant": false}, "IR": {"kind": "world", "ru": "\u0418\u0440\u0430\u043d", "special": false, "variant": false}, "IQ": {"kind": "world", "ru": "\u0418\u0440\u0430\u043a", "special": false, "variant": false}, "IE": {"kind": "world", "ru": "\u0418\u0440\u043b\u0430\u043d\u0434\u0438\u044f", "special": false, "variant": false}, "IM": {"kind": "world", "ru": "\u041e\u0441\u0442\u0440\u043e\u0432 \u041c\u044d\u043d", "special": false, "variant": false}, "IL": {"kind": "world", "ru": "\u0418\u0437\u0440\u0430\u0438\u043b\u044c", "special": false, "variant": false}, "IT": {"kind": "world", "ru": "\u0418\u0442\u0430\u043b\u0438\u044f", "special": false, "variant": false}, "JM": {"kind": "world", "ru": "\u042f\u043c\u0430\u0439\u043a\u0430", "special": false, "variant": false}, "JP": {"kind": "world", "ru": "\u042f\u043f\u043e\u043d\u0438\u044f", "special": false, "variant": false}, "JE": {"kind": "world", "ru": "\u0414\u0436\u0435\u0440\u0441\u0438", "special": false, "variant": false}, "JO": {"kind": "world", "ru": "\u0418\u043e\u0440\u0434\u0430\u043d\u0438\u044f", "special": false, "variant": false}, "KZ": {"kind": "world", "ru": "\u041a\u0430\u0437\u0430\u0445\u0441\u0442\u0430\u043d", "special": false, "variant": false}, "KE": {"kind": "world", "ru": "\u041a\u0435\u043d\u0438\u044f", "special": false, "variant": false}, "KI": {"kind": "world", "ru": "\u041a\u0438\u0440\u0438\u0431\u0430\u0442\u0438", "special": false, "variant": false}, "KP": {"kind": "world", "ru": "\u041a\u043e\u0440\u0435\u0439\u0441\u043a\u0430\u044f \u041d\u0430\u0440\u043e\u0434\u043d\u043e-\u0414\u0435\u043c\u043e\u043a\u0440\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0430\u044f \u0420\u0435\u0441\u043f\u0443\u0431\u043b\u0438\u043a\u0430", "special": false, "variant": false}, "KR": {"kind": "world", "ru": "\u0420\u0435\u0441\u043f\u0443\u0431\u043b\u0438\u043a\u0430 \u041a\u043e\u0440\u0435\u044f", "special": false, "variant": false}, "KW": {"kind": "world", "ru": "\u041a\u0443\u0432\u0435\u0439\u0442", "special": false, "variant": false}, "KG": {"kind": "world", "ru": "\u041a\u0438\u0440\u0433\u0438\u0437\u0438\u044f", "special": false, "variant": false}, "LA": {"kind": "world", "ru": "\u041b\u0430\u043e\u0441\u0441\u043a\u0430\u044f \u041d\u0430\u0440\u043e\u0434\u043d\u043e-\u0414\u0435\u043c\u043e\u043a\u0440\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0430\u044f \u0420\u0435\u0441\u043f\u0443\u0431\u043b\u0438\u043a\u0430", "special": false, "variant": false}, "LV": {"kind": "world", "ru": "\u041b\u0430\u0442\u0432\u0438\u044f", "special": false, "variant": false}, "LB": {"kind": "world", "ru": "\u041b\u0438\u0432\u0430\u043d", "special": false, "variant": false}, "LS": {"kind": "world", "ru": "\u041b\u0435\u0441\u043e\u0442\u043e", "special": false, "variant": false}, "LR": {"kind": "world", "ru": "\u041b\u0438\u0431\u0435\u0440\u0438\u044f", "special": false, "variant": false}, "LY": {"kind": "world", "ru": "\u041b\u0438\u0432\u0438\u044f", "special": false, "variant": false}, "LI": {"kind": "world", "ru": "\u041b\u0438\u0445\u0442\u0435\u043d\u0448\u0442\u0435\u0439\u043d", "special": false, "variant": false}, "LT": {"kind": "world", "ru": "\u041b\u0438\u0442\u0432\u0430", "special": false, "variant": false}, "LU": {"kind": "world", "ru": "\u041b\u044e\u043a\u0441\u0435\u043c\u0431\u0443\u0440\u0433", "special": false, "variant": false}, "MO": {"kind": "world", "ru": "\u041c\u0430\u043a\u0430\u043e", "special": false, "variant": false}, "MG": {"kind": "world", "ru": "\u041c\u0430\u0434\u0430\u0433\u0430\u0441\u043a\u0430\u0440", "special": false, "variant": false}, "MW": {"kind": "world", "ru": "\u041c\u0430\u043b\u0430\u0432\u0438", "special": false, "variant": false}, "MY": {"kind": "world", "ru": "\u041c\u0430\u043b\u0430\u0439\u0437\u0438\u044f", "special": false, "variant": false}, "MV": {"kind": "world", "ru": "\u041c\u0430\u043b\u044c\u0434\u0438\u0432\u044b", "special": false, "variant": false}, "ML": {"kind": "world", "ru": "\u041c\u0430\u043b\u0438", "special": false, "variant": false}, "MT": {"kind": "world", "ru": "\u041c\u0430\u043b\u044c\u0442\u0430", "special": false, "variant": false}, "MH": {"kind": "world", "ru": "\u041c\u0430\u0440\u0448\u0430\u043b\u043b\u043e\u0432\u044b \u043e\u0441\u0442\u0440\u043e\u0432\u0430", "special": false, "variant": false}, "MQ": {"kind": "world", "ru": "\u041c\u0430\u0440\u0442\u0438\u043d\u0438\u043a\u0430", "special": false, "variant": false}, "MR": {"kind": "world", "ru": "\u041c\u0430\u0432\u0440\u0438\u0442\u0430\u043d\u0438\u044f", "special": false, "variant": false}, "MU": {"kind": "world", "ru": "\u041c\u0430\u0432\u0440\u0438\u043a\u0438\u0439", "special": false, "variant": false}, "YT": {"kind": "world", "ru": "\u041c\u0430\u0439\u043e\u0442", "special": false, "variant": false}, "MX": {"kind": "world", "ru": "\u041c\u0435\u043a\u0441\u0438\u043a\u0430", "special": false, "variant": false}, "FM": {"kind": "world", "ru": "\u0424\u0435\u0434\u0435\u0440\u0430\u0442\u0438\u0432\u043d\u044b\u0435 \u0428\u0442\u0430\u0442\u044b \u041c\u0438\u043a\u0440\u043e\u043d\u0435\u0437\u0438\u0438", "special": false, "variant": false}, "MD": {"kind": "world", "ru": "\u0420\u0435\u0441\u043f\u0443\u0431\u043b\u0438\u043a\u0430 \u041c\u043e\u043b\u0434\u043e\u0432\u0430", "special": false, "variant": false}, "MC": {"kind": "world", "ru": "\u041c\u043e\u043d\u0430\u043a\u043e", "special": false, "variant": false}, "MN": {"kind": "world", "ru": "\u041c\u043e\u043d\u0433\u043e\u043b\u0438\u044f", "special": false, "variant": false}, "ME": {"kind": "world", "ru": "\u0427\u0435\u0440\u043d\u043e\u0433\u043e\u0440\u0438\u044f", "special": false, "variant": false}, "MS": {"kind": "world", "ru": "\u041c\u043e\u043d\u0442\u0441\u0435\u0440\u0440\u0430\u0442", "special": false, "variant": false}, "MA": {"kind": "world", "ru": "\u041c\u0430\u0440\u043e\u043a\u043a\u043e", "special": false, "variant": false}, "MZ": {"kind": "world", "ru": "\u041c\u043e\u0437\u0430\u043c\u0431\u0438\u043a", "special": false, "variant": false}, "MM": {"kind": "world", "ru": "\u041c\u044c\u044f\u043d\u043c\u0430", "special": false, "variant": false}, "NA": {"kind": "world", "ru": "\u041d\u0430\u043c\u0438\u0431\u0438\u044f", "special": false, "variant": false}, "NR": {"kind": "world", "ru": "\u041d\u0430\u0443\u0440\u0443", "special": false, "variant": false}, "NP": {"kind": "world", "ru": "\u041d\u0435\u043f\u0430\u043b", "special": false, "variant": false}, "NL": {"kind": "world", "ru": "\u041d\u0438\u0434\u0435\u0440\u043b\u0430\u043d\u0434\u044b", "special": false, "variant": false}, "NC": {"kind": "world", "ru": "\u041d\u043e\u0432\u0430\u044f \u041a\u0430\u043b\u0435\u0434\u043e\u043d\u0438\u044f", "special": false, "variant": false}, "NZ": {"kind": "world", "ru": "\u041d\u043e\u0432\u0430\u044f \u0417\u0435\u043b\u0430\u043d\u0434\u0438\u044f", "special": false, "variant": false}, "NI": {"kind": "world", "ru": "\u041d\u0438\u043a\u0430\u0440\u0430\u0433\u0443\u0430", "special": false, "variant": false}, "NE": {"kind": "world", "ru": "\u041d\u0438\u0433\u0435\u0440", "special": false, "variant": false}, "NG": {"kind": "world", "ru": "\u041d\u0438\u0433\u0435\u0440\u0438\u044f", "special": false, "variant": false}, "NU": {"kind": "world", "ru": "\u041d\u0438\u0443\u044d", "special": false, "variant": false}, "NF": {"kind": "world", "ru": "\u041e\u0441\u0442\u0440\u043e\u0432 \u041d\u043e\u0440\u0444\u043e\u043b\u043a", "special": false, "variant": false}, "MK": {"kind": "world", "ru": "\u0421\u0435\u0432\u0435\u0440\u043d\u0430\u044f \u041c\u0430\u043a\u0435\u0434\u043e\u043d\u0438\u044f", "special": false, "variant": false}, "MP": {"kind": "world", "ru": "\u041e\u0441\u0442\u0440\u043e\u0432\u0430 \u0441\u0435\u0432\u0435\u0440\u043d\u043e\u0439 \u041c\u0430\u0440\u0438\u0430\u043d\u044b", "special": false, "variant": false}, "NO": {"kind": "world", "ru": "\u041d\u043e\u0440\u0432\u0435\u0433\u0438\u044f", "special": false, "variant": false}, "OM": {"kind": "world", "ru": "\u041e\u043c\u0430\u043d", "special": false, "variant": false}, "PK": {"kind": "world", "ru": "\u041f\u0430\u043a\u0438\u0441\u0442\u0430\u043d", "special": false, "variant": false}, "PW": {"kind": "world", "ru": "\u041f\u0430\u043b\u0430\u0443", "special": false, "variant": false}, "PS": {"kind": "world", "ru": "\u041f\u0430\u043b\u0435\u0441\u0442\u0438\u043d\u0430", "special": true, "variant": false}, "PA": {"kind": "world", "ru": "\u041f\u0430\u043d\u0430\u043c\u0430", "special": false, "variant": false}, "PG": {"kind": "world", "ru": "\u041f\u0430\u043f\u0443\u0430 \u2014 \u041d\u043e\u0432\u0430\u044f \u0413\u0432\u0438\u043d\u0435\u044f", "special": false, "variant": false}, "PY": {"kind": "world", "ru": "\u041f\u0430\u0440\u0430\u0433\u0432\u0430\u0439", "special": false, "variant": false}, "PE": {"kind": "world", "ru": "\u041f\u0435\u0440\u0443", "special": false, "variant": false}, "PH": {"kind": "world", "ru": "\u0424\u0438\u043b\u0438\u043f\u043f\u0438\u043d\u044b", "special": false, "variant": false}, "PN": {"kind": "world", "ru": "\u041f\u0438\u0442\u043a\u044d\u0440\u043d", "special": false, "variant": false}, "PL": {"kind": "world", "ru": "\u041f\u043e\u043b\u044c\u0448\u0430", "special": false, "variant": false}, "PT": {"kind": "world", "ru": "\u041f\u043e\u0440\u0442\u0443\u0433\u0430\u043b\u0438\u044f", "special": false, "variant": false}, "PR": {"kind": "world", "ru": "\u041f\u0443\u044d\u0440\u0442\u043e-\u0420\u0438\u043a\u043e", "special": false, "variant": false}, "QA": {"kind": "world", "ru": "\u041a\u0430\u0442\u0430\u0440", "special": false, "variant": false}, "RE": {"kind": "world", "ru": "\u0420\u0435\u044e\u043d\u044c\u043e\u043d", "special": false, "variant": false}, "RO": {"kind": "world", "ru": "\u0420\u0443\u043c\u044b\u043d\u0438\u044f", "special": false, "variant": false}, "RU": {"kind": "world", "ru": "\u0420\u043e\u0441\u0441\u0438\u0439\u0441\u043a\u0430\u044f \u0424\u0435\u0434\u0435\u0440\u0430\u0446\u0438\u044f", "special": false, "variant": false}, "RW": {"kind": "world", "ru": "\u0420\u0443\u0430\u043d\u0434\u0430", "special": false, "variant": false}, "BL": {"kind": "world", "ru": "\u0421\u0435\u043d-\u0411\u0430\u0440\u0442\u0435\u043b\u044c\u043c\u0438", "special": false, "variant": false}, "SH": {"kind": "world", "ru": "\u041e\u0441\u0442\u0440\u043e\u0432 \u0421\u0432\u044f\u0442\u043e\u0439 \u0415\u043b\u0435\u043d\u044b, \u041e\u0441\u0442\u0440\u043e\u0432 \u0412\u043e\u0437\u043d\u0435\u0441\u0435\u043d\u0438\u044f \u0438 \u0422\u0440\u0438\u0441\u0442\u0430\u043d-\u0434\u0430-\u041a\u0443\u043d\u044c\u044f", "special": false, "variant": false}, "KN": {"kind": "world", "ru": "\u0421\u0435\u043d\u0442-\u041a\u0438\u0442\u0441 \u0438 \u041d\u0435\u0432\u0438\u0441", "special": false, "variant": false}, "LC": {"kind": "world", "ru": "\u0421\u0435\u043d\u0442-\u041b\u044e\u0441\u0438\u044f", "special": false, "variant": false}, "MF": {"kind": "world", "ru": "\u0421\u0435\u043d-\u041c\u0430\u0440\u0442\u0435\u043d (\u0424\u0440\u0430\u043d\u0446\u0438\u044f)", "special": false, "variant": false}, "PM": {"kind": "world", "ru": "\u0421\u0435\u043d-\u041f\u044c\u0435\u0440 \u0438 \u041c\u0438\u043a\u0435\u043b\u043e\u043d", "special": false, "variant": false}, "VC": {"kind": "world", "ru": "\u0421\u0435\u043d\u0442-\u0412\u0438\u043d\u0441\u0435\u043d\u0442 \u0438 \u0413\u0440\u0435\u043d\u0430\u0434\u0438\u043d\u044b", "special": false, "variant": false}, "WS": {"kind": "world", "ru": "\u0421\u0430\u043c\u043e\u0430", "special": false, "variant": false}, "SM": {"kind": "world", "ru": "\u0421\u0430\u043d-\u041c\u0430\u0440\u0438\u043d\u043e", "special": false, "variant": false}, "ST": {"kind": "world", "ru": "\u0421\u0430\u043d-\u0422\u043e\u043c\u0435 \u0438 \u041f\u0440\u0438\u043d\u0441\u0438\u043f\u0438", "special": false, "variant": false}, "SA": {"kind": "world", "ru": "\u0421\u0430\u0443\u0434\u043e\u0432\u0441\u043a\u0430\u044f \u0410\u0440\u0430\u0432\u0438\u044f", "special": false, "variant": false}, "SN": {"kind": "world", "ru": "\u0421\u0435\u043d\u0435\u0433\u0430\u043b", "special": false, "variant": false}, "RS": {"kind": "world", "ru": "\u0421\u0435\u0440\u0431\u0438\u044f", "special": false, "variant": false}, "SC": {"kind": "world", "ru": "\u0421\u0435\u0439\u0448\u0435\u043b\u044b", "special": false, "variant": false}, "SL": {"kind": "world", "ru": "\u0421\u044c\u0435\u0440\u0440\u0430-\u041b\u0435\u043e\u043d\u0435", "special": false, "variant": false}, "SG": {"kind": "world", "ru": "\u0421\u0438\u043d\u0433\u0430\u043f\u0443\u0440", "special": false, "variant": false}, "SX": {"kind": "world", "ru": "\u0421\u0438\u043d\u0442-\u041c\u0430\u0440\u0442\u0435\u043d (\u0433\u043e\u043b\u043b\u0430\u043d\u0434\u0441\u043a\u0430\u044f \u0447\u0430\u0441\u0442\u044c)", "special": false, "variant": false}, "SK": {"kind": "world", "ru": "\u0421\u043b\u043e\u0432\u0430\u043a\u0438\u044f", "special": false, "variant": false}, "SI": {"kind": "world", "ru": "\u0421\u043b\u043e\u0432\u0435\u043d\u0438\u044f", "special": false, "variant": false}, "SB": {"kind": "world", "ru": "\u0421\u043e\u043b\u043e\u043c\u043e\u043d\u043e\u0432\u044b \u041e\u0441\u0442\u0440\u043e\u0432\u0430", "special": false, "variant": false}, "SO": {"kind": "world", "ru": "\u0421\u043e\u043c\u0430\u043b\u0438", "special": false, "variant": false}, "ZA": {"kind": "world", "ru": "\u042e\u0436\u043d\u0430\u044f \u0410\u0444\u0440\u0438\u043a\u0430", "special": false, "variant": false}, "GS": {"kind": "world", "ru": "\u042e\u0436\u043d\u0430\u044f \u0414\u0436\u043e\u0440\u0434\u0436\u0438\u044f \u0438 \u042e\u0436\u043d\u044b\u0435 \u0421\u0430\u043d\u0434\u0432\u0438\u0447\u0435\u0432\u044b \u043e\u0441\u0442\u0440\u043e\u0432\u0430", "special": false, "variant": false}, "SS": {"kind": "world", "ru": "\u042e\u0436\u043d\u044b\u0439 \u0421\u0443\u0434\u0430\u043d", "special": false, "variant": false}, "ES": {"kind": "world", "ru": "\u0418\u0441\u043f\u0430\u043d\u0438\u044f", "special": false, "variant": false}, "LK": {"kind": "world", "ru": "\u0428\u0440\u0438-\u041b\u0430\u043d\u043a\u0430", "special": false, "variant": false}, "SD": {"kind": "world", "ru": "\u0421\u0443\u0434\u0430\u043d", "special": false, "variant": false}, "SR": {"kind": "world", "ru": "\u0421\u0443\u0440\u0438\u043d\u0430\u043c", "special": false, "variant": false}, "SJ": {"kind": "world", "ru": "\u0428\u043f\u0438\u0446\u0431\u0435\u0440\u0433\u0435\u043d \u0438 \u042f\u043d-\u041c\u0430\u0439\u0435\u043d", "special": false, "variant": false}, "SE": {"kind": "world", "ru": "\u0428\u0432\u0435\u0446\u0438\u044f", "special": false, "variant": false}, "CH": {"kind": "world", "ru": "\u0428\u0432\u0435\u0439\u0446\u0430\u0440\u0438\u044f", "special": false, "variant": false}, "SY": {"kind": "world", "ru": "\u0421\u0438\u0440\u0438\u0439\u0441\u043a\u0430\u044f \u0410\u0440\u0430\u0431\u0441\u043a\u0430\u044f \u0420\u0435\u0441\u043f\u0443\u0431\u043b\u0438\u043a\u0430", "special": false, "variant": false}, "TW": {"kind": "world", "ru": "\u041a\u0438\u0442\u0430\u0439\u0441\u043a\u0430\u044f \u043f\u0440\u043e\u0432\u0438\u043d\u0446\u0438\u044f \u0422\u0430\u0439\u0432\u0430\u043d\u044c", "special": true, "variant": false}, "TJ": {"kind": "world", "ru": "\u0422\u0430\u0434\u0436\u0438\u043a\u0438\u0441\u0442\u0430\u043d", "special": false, "variant": false}, "TZ": {"kind": "world", "ru": "\u0422\u0430\u043d\u0437\u0430\u043d\u0438\u044f", "special": false, "variant": false}, "TH": {"kind": "world", "ru": "\u0422\u0430\u0438\u043b\u0430\u043d\u0434", "special": false, "variant": false}, "TL": {"kind": "world", "ru": "\u0412\u043e\u0441\u0442\u043e\u0447\u043d\u044b\u0439 \u0422\u0438\u043c\u043e\u0440", "special": false, "variant": false}, "TG": {"kind": "world", "ru": "\u0422\u043e\u0433\u043e", "special": false, "variant": false}, "TK": {"kind": "world", "ru": "\u0422\u043e\u043a\u0435\u043b\u0430\u0443", "special": false, "variant": false}, "TO": {"kind": "world", "ru": "\u0422\u043e\u043d\u0433\u0430", "special": false, "variant": false}, "TT": {"kind": "world", "ru": "\u0422\u0440\u0438\u043d\u0438\u0434\u0430\u0434 \u0438 \u0422\u043e\u0431\u0430\u0433\u043e", "special": false, "variant": false}, "TN": {"kind": "world", "ru": "\u0422\u0443\u043d\u0438\u0441", "special": false, "variant": false}, "TR": {"kind": "world", "ru": "\u0422\u0443\u0440\u0446\u0438\u044f", "special": false, "variant": false}, "TM": {"kind": "world", "ru": "\u0422\u0443\u0440\u043a\u043c\u0435\u043d\u0438\u0441\u0442\u0430\u043d", "special": false, "variant": false}, "TC": {"kind": "world", "ru": "\u041e\u0441\u0442\u0440\u043e\u0432\u0430 \u0422\u0443\u0440\u043a\u0441 \u0438 \u041a\u0430\u0438\u043a\u043e\u0441", "special": false, "variant": false}, "TV": {"kind": "world", "ru": "\u0422\u0443\u0432\u0430\u043b\u0443", "special": false, "variant": false}, "UG": {"kind": "world", "ru": "\u0423\u0433\u0430\u043d\u0434\u0430", "special": false, "variant": false}, "UA": {"kind": "world", "ru": "\u0423\u043a\u0440\u0430\u0438\u043d\u0430 \u0423\u043a\u0440\u0430\u0457\u043d\u0430", "special": false, "variant": false}, "AE": {"kind": "world", "ru": "\u041e\u0431\u044a\u0435\u0434\u0438\u043d\u0451\u043d\u043d\u044b\u0435 \u0410\u0440\u0430\u0431\u0441\u043a\u0438\u0435 \u042d\u043c\u0438\u0440\u0430\u0442\u044b", "special": false, "variant": false}, "GB": {"kind": "world", "ru": "\u0412\u0435\u043b\u0438\u043a\u043e\u0431\u0440\u0438\u0442\u0430\u043d\u0438\u044f \u0421\u043e\u0435\u0434\u0438\u043d\u0451\u043d\u043d\u043e\u0435 \u041a\u043e\u0440\u043e\u043b\u0435\u0432\u0441\u0442\u0432\u043e", "special": false, "variant": false}, "UM": {"kind": "world", "ru": "\u0421\u043e\u0435\u0434\u0438\u043d\u0435\u043d\u043d\u044b\u0435 \u0448\u0442\u0430\u0442\u044b \u041c\u0430\u043b\u044b\u0445 \u0423\u0434\u0430\u043b\u0435\u043d\u043d\u044b\u0445 \u043e\u0441\u0442\u0440\u043e\u0432\u043e\u0432", "special": false, "variant": false}, "US": {"kind": "world", "ru": "\u0421\u0428\u0410 \u0410\u043c\u0435\u0440\u0438\u043a\u0430 \u0421\u043e\u0435\u0434\u0438\u043d\u0451\u043d\u043d\u044b\u0435 \u0428\u0442\u0430\u0442\u044b", "special": false, "variant": false}, "UY": {"kind": "world", "ru": "\u0423\u0440\u0443\u0433\u0432\u0430\u0439", "special": false, "variant": false}, "UZ": {"kind": "world", "ru": "\u0423\u0437\u0431\u0435\u043a\u0438\u0441\u0442\u0430\u043d", "special": false, "variant": false}, "VU": {"kind": "world", "ru": "\u0412\u0430\u043d\u0443\u0430\u0442\u0443", "special": false, "variant": false}, "VE": {"kind": "world", "ru": "\u0411\u043e\u043b\u0438\u0432\u0430\u0440\u0438\u0430\u043d\u0441\u043a\u0430\u044f \u0420\u0435\u0441\u043f\u0443\u0431\u043b\u0438\u043a\u0430 \u0412\u0435\u043d\u0435\u0441\u0443\u044d\u043b\u0430", "special": false, "variant": false}, "VN": {"kind": "world", "ru": "\u0412\u044c\u0435\u0442\u043d\u0430\u043c", "special": false, "variant": false}, "VG": {"kind": "world", "ru": "\u0412\u0438\u0440\u0433\u0438\u043d\u0441\u043a\u0438\u0435 \u043e\u0441\u0442\u0440\u043e\u0432\u0430 (\u0411\u0440\u0438\u0442\u0430\u043d\u0438\u044f)", "special": false, "variant": false}, "VI": {"kind": "world", "ru": "\u0412\u0438\u0440\u0433\u0438\u043d\u0441\u043a\u0438\u0435 \u043e\u0441\u0442\u0440\u043e\u0432\u0430 (\u0421\u0428\u0410)", "special": false, "variant": false}, "WF": {"kind": "world", "ru": "\u0423\u043e\u043b\u043b\u0435\u0441 \u0438 \u0424\u0443\u0442\u0430\u043d\u0430", "special": false, "variant": false}, "EH": {"kind": "world", "ru": "\u0417\u0430\u043f\u0430\u0434\u043d\u0430\u044f \u0421\u0430\u0445\u0430\u0440\u0430", "special": true, "variant": false}, "YE": {"kind": "world", "ru": "\u0419\u0435\u043c\u0435\u043d", "special": false, "variant": false}, "ZM": {"kind": "world", "ru": "\u0417\u0430\u043c\u0431\u0438\u044f", "special": false, "variant": false}, "ZW": {"kind": "world", "ru": "\u0417\u0438\u043c\u0431\u0430\u0431\u0432\u0435", "special": false, "variant": false}, "AF": {"kind": "history", "ru": "\u0410\u0444\u0433\u0430\u043d\u0438\u0441\u0442\u0430\u043d", "special": false, "variant": false}, "XK": {"kind": "world", "ru": "\u041a\u043e\u0441\u043e\u0432\u043e", "special": true, "variant": false}, "AF2": {"kind": "world", "ru": "\u0410\u0444\u0433\u0430\u043d\u0438\u0441\u0442\u0430\u043d", "special": false, "variant": true, "r": 1}, "US-AL": {"kind": "region", "r": 3, "ru": "\u0410\u043b\u0430\u0431\u0430\u043c\u0430", "parent": "US", "special": false}, "US-AK": {"kind": "region", "r": 3, "ru": "\u0410\u043b\u044f\u0441\u043a\u0430", "parent": "US", "special": false}, "US-AZ": {"kind": "region", "r": 3, "ru": "\u0410\u0440\u0438\u0437\u043e\u043d\u0430", "parent": "US", "special": false}, "US-AR": {"kind": "region", "r": 3, "ru": "\u0410\u0440\u043a\u0430\u043d\u0437\u0430\u0441", "parent": "US", "special": false}, "US-CA": {"kind": "region", "r": 3, "ru": "\u041a\u0430\u043b\u0438\u0444\u043e\u0440\u043d\u0438\u044f", "parent": "US", "special": false}, "US-CO": {"kind": "region", "r": 3, "ru": "\u041a\u043e\u043b\u043e\u0440\u0430\u0434\u043e", "parent": "US", "special": false}, "US-CT": {"kind": "region", "r": 3, "ru": "\u041a\u043e\u043d\u043d\u0435\u043a\u0442\u0438\u043a\u0443\u0442", "parent": "US", "special": false}, "US-DE": {"kind": "region", "r": 3, "ru": "\u0414\u0435\u043b\u0430\u0432\u044d\u0440", "parent": "US", "special": false}, "US-FL": {"kind": "region", "r": 3, "ru": "\u0424\u043b\u043e\u0440\u0438\u0434\u0430", "parent": "US", "special": false}, "US-GA": {"kind": "region", "r": 3, "ru": "\u0414\u0436\u043e\u0440\u0434\u0436\u0438\u044f", "parent": "US", "special": false}, "US-HI": {"kind": "region", "r": 3, "ru": "\u0413\u0430\u0432\u0430\u0439\u0438", "parent": "US", "special": false}, "US-ID": {"kind": "region", "r": 3, "ru": "\u0410\u0439\u0434\u0430\u0445\u043e", "parent": "US", "special": false}, "US-IL": {"kind": "region", "r": 3, "ru": "\u0418\u043b\u043b\u0438\u043d\u043e\u0439\u0441", "parent": "US", "special": false}, "US-IN": {"kind": "region", "r": 3, "ru": "\u0418\u043d\u0434\u0438\u0430\u043d\u0430", "parent": "US", "special": false}, "US-IA": {"kind": "region", "r": 3, "ru": "\u0410\u0439\u043e\u0432\u0430", "parent": "US", "special": false}, "US-KS": {"kind": "region", "r": 3, "ru": "\u041a\u0430\u043d\u0437\u0430\u0441", "parent": "US", "special": false}, "US-KY": {"kind": "region", "r": 3, "ru": "\u041a\u0435\u043d\u0442\u0443\u043a\u043a\u0438", "parent": "US", "special": false}, "US-LA": {"kind": "region", "r": 3, "ru": "\u041b\u0443\u0438\u0437\u0438\u0430\u043d\u0430", "parent": "US", "special": false}, "US-ME": {"kind": "region", "r": 3, "ru": "\u041c\u044d\u043d", "parent": "US", "special": false}, "US-MD": {"kind": "region", "r": 3, "ru": "Maryland", "parent": "US", "special": false}, "US-MA": {"kind": "region", "r": 3, "ru": "\u041c\u0430\u0441\u0441\u0430\u0447\u0443\u0441\u0435\u0442\u0441", "parent": "US", "special": false}, "US-MI": {"kind": "region", "r": 3, "ru": "\u041c\u0438\u0447\u0438\u0433\u0430\u043d", "parent": "US", "special": false}, "US-MN": {"kind": "region", "r": 3, "ru": "\u041c\u0438\u043d\u043d\u0435\u0441\u043e\u0442\u0430", "parent": "US", "special": false}, "US-MS": {"kind": "region", "r": 3, "ru": "\u041c\u0438\u0441\u0441\u0438\u0441\u0438\u043f\u0438", "parent": "US", "special": false}, "US-MO": {"kind": "region", "r": 3, "ru": "\u041c\u0438\u0441\u0441\u0443\u0440\u0438", "parent": "US", "special": false}, "US-MT": {"kind": "region", "r": 3, "ru": "\u041c\u043e\u043d\u0442\u0430\u043d\u0430", "parent": "US", "special": false}, "US-NE": {"kind": "region", "r": 3, "ru": "\u041d\u0435\u0431\u0440\u0430\u0441\u043a\u0430", "parent": "US", "special": false}, "US-NV": {"kind": "region", "r": 3, "ru": "\u041d\u0435\u0432\u0430\u0434\u0430", "parent": "US", "special": false}, "US-NH": {"kind": "region", "r": 3, "ru": "\u041d\u044c\u044e-\u0413\u044d\u043c\u043f\u0448\u0438\u0440", "parent": "US", "special": false}, "US-NJ": {"kind": "region", "r": 3, "ru": "\u041d\u044c\u044e-\u0414\u0436\u0435\u0440\u0441\u0438", "parent": "US", "special": false}, "US-NM": {"kind": "region", "r": 3, "ru": "\u041d\u044c\u044e-\u041c\u0435\u043a\u0441\u0438\u043a\u043e", "parent": "US", "special": false}, "US-NY": {"kind": "region", "r": 3, "ru": "\u041d\u044c\u044e-\u0419\u043e\u0440\u043a", "parent": "US", "special": false}, "US-NC": {"kind": "region", "r": 3, "ru": "\u0421\u0435\u0432\u0435\u0440\u043d\u0430\u044f \u041a\u0430\u0440\u043e\u043b\u0438\u043d\u0430", "parent": "US", "special": false}, "US-ND": {"kind": "region", "r": 3, "ru": "\u0421\u0435\u0432\u0435\u0440\u043d\u0430\u044f \u0414\u0430\u043a\u043e\u0442\u0430", "parent": "US", "special": false}, "US-OH": {"kind": "region", "r": 3, "ru": "\u041e\u0433\u0430\u0439\u043e", "parent": "US", "special": false}, "US-OK": {"kind": "region", "r": 3, "ru": "\u041e\u043a\u043b\u0430\u0445\u043e\u043c\u0430", "parent": "US", "special": false}, "US-OR": {"kind": "region", "r": 3, "ru": "\u041e\u0440\u0435\u0433\u043e\u043d", "parent": "US", "special": false}, "US-PA": {"kind": "region", "r": 3, "ru": "\u041f\u0435\u043d\u0441\u0438\u043b\u044c\u0432\u0430\u043d\u0438\u044f", "parent": "US", "special": false}, "US-RI": {"kind": "region", "r": 3, "ru": "\u0420\u043e\u0434-\u0410\u0439\u043b\u0435\u043d\u0434", "parent": "US", "special": false}, "US-SC": {"kind": "region", "r": 3, "ru": "\u042e\u0436\u043d\u0430\u044f \u041a\u0430\u0440\u043e\u043b\u0438\u043d\u0430", "parent": "US", "special": false}, "US-SD": {"kind": "region", "r": 3, "ru": "\u042e\u0436\u043d\u0430\u044f \u0414\u0430\u043a\u043e\u0442\u0430", "parent": "US", "special": false}, "US-TN": {"kind": "region", "r": 3, "ru": "\u0422\u0435\u043d\u043d\u0435\u0441\u0441\u0438", "parent": "US", "special": false}, "US-TX": {"kind": "region", "r": 3, "ru": "\u0422\u0435\u0445\u0430\u0441", "parent": "US", "special": false}, "US-UT": {"kind": "region", "r": 3, "ru": "\u042e\u0442\u0430", "parent": "US", "special": false}, "US-VT": {"kind": "region", "r": 3, "ru": "\u0412\u0435\u0440\u043c\u043e\u043d\u0442", "parent": "US", "special": false}, "US-VA": {"kind": "region", "r": 3, "ru": "\u0412\u0438\u0440\u0434\u0436\u0438\u043d\u0438\u044f", "parent": "US", "special": false}, "US-WA": {"kind": "region", "r": 3, "ru": "\u0412\u0430\u0448\u0438\u043d\u0433\u0442\u043e\u043d", "parent": "US", "special": false}, "US-WV": {"kind": "region", "r": 3, "ru": "West Virginia", "parent": "US", "special": false}, "US-WI": {"kind": "region", "r": 3, "ru": "\u0412\u0438\u0441\u043a\u043e\u043d\u0441\u0438\u043d", "parent": "US", "special": false}, "US-WY": {"kind": "region", "r": 3, "ru": "\u0412\u0430\u0439\u043e\u043c\u0438\u043d\u0433", "parent": "US", "special": false}, "CA-ON": {"kind": "region", "r": 3, "ru": "\u041e\u043d\u0442\u0430\u0440\u0438\u043e", "parent": "CA", "special": false}, "CA-QC": {"kind": "region", "r": 3, "ru": "\u041a\u0432\u0435\u0431\u0435\u043a", "parent": "CA", "special": false}, "CA-NS": {"kind": "region", "r": 3, "ru": "\u041d\u043e\u0432\u0430\u044f \u0428\u043e\u0442\u043b\u0430\u043d\u0434\u0438\u044f", "parent": "CA", "special": false}, "CA-NB": {"kind": "region", "r": 3, "ru": "\u041d\u044c\u044e-\u0411\u0440\u0430\u043d\u0441\u0443\u0438\u043a", "parent": "CA", "special": false}, "CA-MB": {"kind": "region", "r": 3, "ru": "\u041c\u0430\u043d\u0438\u0442\u043e\u0431\u0430", "parent": "CA", "special": false}, "CA-BC": {"kind": "region", "r": 3, "ru": "\u0411\u0440\u0438\u0442\u0430\u043d\u0441\u043a\u0430\u044f \u041a\u043e\u043b\u0443\u043c\u0431\u0438\u044f", "parent": "CA", "special": false}, "CA-PE": {"kind": "region", "r": 3, "ru": "\u041e\u0441\u0442\u0440\u043e\u0432 \u041f\u0440\u0438\u043d\u0446\u0430 \u042d\u0434\u0443\u0430\u0440\u0434\u0430", "parent": "CA", "special": false}, "CA-SK": {"kind": "region", "r": 3, "ru": "\u0421\u0430\u0441\u043a\u0430\u0447\u0435\u0432\u0430\u043d", "parent": "CA", "special": false}, "CA-AB": {"kind": "region", "r": 3, "ru": "\u0410\u043b\u044c\u0431\u0435\u0440\u0442\u0430", "parent": "CA", "special": false}, "CA-NL": {"kind": "region", "r": 3, "ru": "\u041d\u044c\u044e\u0444\u0430\u0443\u043d\u0434\u043b\u0435\u043d\u0434 \u0438 \u041b\u0430\u0431\u0440\u0430\u0434\u043e\u0440", "parent": "CA", "special": false}, "CA-NT": {"kind": "region", "r": 3, "ru": "\u0421\u0435\u0432\u0435\u0440\u043e-\u0417\u0430\u043f\u0430\u0434\u043d\u044b\u0435 \u0442\u0435\u0440\u0440\u0438\u0442\u043e\u0440\u0438\u0438", "parent": "CA", "special": false}, "CA-YT": {"kind": "region", "r": 3, "ru": "\u042e\u043a\u043e\u043d", "parent": "CA", "special": false}, "CA-NU": {"kind": "region", "r": 3, "ru": "\u041d\u0443\u043d\u0430\u0432\u0443\u0442", "parent": "CA", "special": false}, "DE-BW": {"kind": "region", "r": 0, "ru": "\u0411\u0430\u0434\u0435\u043d-\u0412\u044e\u0440\u0442\u0435\u043c\u0431\u0435\u0440\u0433", "parent": "DE", "special": false}, "DE-BY": {"kind": "region", "r": 0, "ru": "\u0411\u0430\u0432\u0430\u0440\u0438\u044f", "parent": "DE", "special": false}, "DE-BE": {"kind": "region", "r": 0, "ru": "\u0411\u0435\u0440\u043b\u0438\u043d", "parent": "DE", "special": false}, "DE-BB": {"kind": "region", "r": 0, "ru": "\u0411\u0440\u0430\u043d\u0434\u0435\u043d\u0431\u0443\u0440\u0433", "parent": "DE", "special": false}, "DE-HB": {"kind": "region", "r": 0, "ru": "\u0411\u0440\u0435\u043c\u0435\u043d", "parent": "DE", "special": false}, "DE-HH": {"kind": "region", "r": 0, "ru": "\u0413\u0430\u043c\u0431\u0443\u0440\u0433", "parent": "DE", "special": false}, "DE-HE": {"kind": "region", "r": 0, "ru": "\u0413\u0435\u0441\u0441\u0435\u043d", "parent": "DE", "special": false}, "DE-NI": {"kind": "region", "r": 0, "ru": "\u041d\u0438\u0436\u043d\u044f\u044f \u0421\u0430\u043a\u0441\u043e\u043d\u0438\u044f", "parent": "DE", "special": false}, "DE-MV": {"kind": "region", "r": 0, "ru": "\u041c\u0435\u043a\u043b\u0435\u043d\u0431\u0443\u0440\u0433-\u041f\u0435\u0440\u0435\u0434\u043d\u044f\u044f \u041f\u043e\u043c\u0435\u0440\u0430\u043d\u0438\u044f", "parent": "DE", "special": false}, "DE-NW": {"kind": "region", "r": 0, "ru": "\u0421\u0435\u0432\u0435\u0440\u043d\u044b\u0439 \u0420\u0435\u0439\u043d-\u0412\u0435\u0441\u0442\u0444\u0430\u043b\u0438\u044f", "parent": "DE", "special": false}, "DE-RP": {"kind": "region", "r": 0, "ru": "\u0420\u0435\u0439\u043d\u043b\u0430\u043d\u0434-\u041f\u0444\u0430\u043b\u044c\u0446", "parent": "DE", "special": false}, "DE-SL": {"kind": "region", "r": 0, "ru": "\u0421\u0430\u0430\u0440", "parent": "DE", "special": false}, "DE-SN": {"kind": "region", "r": 0, "ru": "Sachsen", "parent": "DE", "special": false}, "DE-ST": {"kind": "region", "r": 0, "ru": "\u0421\u0430\u043a\u0441\u043e\u043d\u0438\u044f-\u0410\u043d\u0445\u0430\u043b\u044c\u0442", "parent": "DE", "special": false}, "DE-SH": {"kind": "region", "r": 0, "ru": "\u0428\u043b\u0435\u0437\u0432\u0438\u0433-\u0413\u043e\u043b\u044c\u0448\u0442\u0435\u0439\u043d", "parent": "DE", "special": false}, "DE-TH": {"kind": "region", "r": 0, "ru": "\u0422\u044e\u0440\u0438\u043d\u0433\u0438\u044f", "parent": "DE", "special": false}, "IT-65": {"kind": "region", "r": 0, "ru": "\u0410\u0431\u0440\u0443\u0446\u0446\u0438", "parent": "IT", "special": false}, "IT-75": {"kind": "region", "r": 0, "ru": "\u0410\u043f\u0443\u043b\u0438\u044f", "parent": "IT", "special": false}, "IT-77": {"kind": "region", "r": 0, "ru": "\u0411\u0430\u0437\u0438\u043b\u0438\u043a\u0430\u0442\u0430", "parent": "IT", "special": false}, "IT-78": {"kind": "region", "r": 0, "ru": "\u041a\u0430\u043b\u0430\u0431\u0440\u0438\u044f", "parent": "IT", "special": false}, "IT-72": {"kind": "region", "r": 0, "ru": "\u041a\u0430\u043c\u043f\u0430\u043d\u0438\u044f", "parent": "IT", "special": false}, "IT-45": {"kind": "region", "r": 0, "ru": "\u042d\u043c\u0438\u043b\u0438\u044f-\u0420\u043e\u043c\u0430\u043d\u044c\u044f", "parent": "IT", "special": false}, "IT-62": {"kind": "region", "r": 0, "ru": "\u041b\u0430\u0446\u0438\u043e", "parent": "IT", "special": false}, "IT-42": {"kind": "region", "r": 0, "ru": "\u041b\u0438\u0433\u0443\u0440\u0438\u044f", "parent": "IT", "special": false}, "IT-25": {"kind": "region", "r": 0, "ru": "\u041b\u043e\u043c\u0431\u0430\u0440\u0434\u0438\u044f", "parent": "IT", "special": false}, "IT-57": {"kind": "region", "r": 0, "ru": "\u041c\u0430\u0440\u043a\u0435", "parent": "IT", "special": false}, "IT-67": {"kind": "region", "r": 0, "ru": "\u041c\u043e\u043b\u0438\u0437\u0435", "parent": "IT", "special": false}, "IT-21": {"kind": "region", "r": 0, "ru": "\u041f\u044c\u0435\u043c\u043e\u043d\u0442", "parent": "IT", "special": false}, "IT-52": {"kind": "region", "r": 0, "ru": "\u0422\u043e\u0441\u043a\u0430\u043d\u0430", "parent": "IT", "special": false}, "IT-55": {"kind": "region", "r": 0, "ru": "\u0423\u043c\u0431\u0440\u0438\u044f", "parent": "IT", "special": false}, "IT-34": {"kind": "region", "r": 0, "ru": "Veneto", "parent": "IT", "special": false}, "IT-23": {"kind": "region", "r": 0, "ru": "\u0412\u0430\u043b\u043b\u0435-\u0434\u2019\u0410\u043e\u0441\u0442\u0430", "parent": "IT", "special": false}, "IT-36": {"kind": "region", "r": 0, "ru": "\u0424\u0440\u0438\u0443\u043b\u0438-\u0412\u0435\u043d\u0435\u0446\u0438\u044f-\u0414\u0436\u0443\u043b\u0438\u044f", "parent": "IT", "special": false}, "IT-88": {"kind": "region", "r": 0, "ru": "\u0421\u0430\u0440\u0434\u0438\u043d\u0438\u044f", "parent": "IT", "special": false}, "IT-82": {"kind": "region", "r": 0, "ru": "\u0421\u0438\u0446\u0438\u043b\u0438\u044f", "parent": "IT", "special": false}, "IT-32": {"kind": "region", "r": 0, "ru": "\u0422\u0440\u0435\u043d\u0442\u0438\u043d\u043e-\u0410\u043b\u044c\u0442\u043e-\u0410\u0434\u0438\u0434\u0436\u0435", "parent": "IT", "special": false}, "ES-AN": {"kind": "region", "r": 0, "ru": "\u0410\u043d\u0434\u0430\u043b\u0443\u0441\u0438\u044f", "parent": "ES", "special": false}, "ES-AR": {"kind": "region", "r": 0, "ru": "\u0410\u0440\u0430\u0433\u043e\u043d", "parent": "ES", "special": false}, "ES-AS": {"kind": "region", "r": 0, "ru": "Asturias, Principado de", "parent": "ES", "special": false}, "ES-IB": {"kind": "region", "r": 0, "ru": "Illes Balears [Islas Baleares]", "parent": "ES", "special": false}, "ES-PV": {"kind": "region", "r": 0, "ru": "\u0411\u0430\u0441\u043a\u0441\u043a\u0438\u0435 \u0437\u0435\u043c\u043b\u0438", "parent": "ES", "special": false, "extended": true}, "ES-CN": {"kind": "region", "r": 0, "ru": "\u041a\u0430\u043d\u0430\u0440\u0438\u0430\u0441", "parent": "ES", "special": false}, "ES-CB": {"kind": "region", "r": 0, "ru": "\u041a\u0430\u043d\u0442\u0430\u0431\u0440\u0438\u044f", "parent": "ES", "special": false}, "ES-CM": {"kind": "region", "r": 0, "ru": "\u041a\u0430\u0441\u0442\u0438\u043b\u0438\u044f-\u041b\u0430-\u041c\u0430\u043d\u0447\u0430", "parent": "ES", "special": false}, "ES-CL": {"kind": "region", "r": 0, "ru": "\u041a\u0430\u0441\u0442\u0438\u043b\u0438\u044f-\u041b\u0435\u043e\u043d", "parent": "ES", "special": false}, "ES-CT": {"kind": "region", "r": 0, "ru": "Catalunya [Catalu\u00f1a]", "parent": "ES", "special": false, "extended": true}, "ES-EX": {"kind": "region", "r": 0, "ru": "\u042d\u0441\u0442\u0440\u0435\u043c\u0430\u0434\u0443\u0440\u0430", "parent": "ES", "special": false}, "ES-GA": {"kind": "region", "r": 0, "ru": "Galicia [Galicia]", "parent": "ES", "special": false}, "ES-RI": {"kind": "region", "r": 0, "ru": "\u0420\u0438\u043e\u0445\u0430", "parent": "ES", "special": false}, "ES-MD": {"kind": "region", "r": 0, "ru": "Madrid, Comunidad de", "parent": "ES", "special": false}, "ES-MC": {"kind": "region", "r": 0, "ru": "Murcia, Regi\u00f3n de", "parent": "ES", "special": false}, "ES-NC": {"kind": "region", "r": 0, "ru": "Nafarroako Foru Komunitatea*", "parent": "ES", "special": false}, "ES-VC": {"kind": "region", "r": 0, "ru": "Valenciana, Comunidad", "parent": "ES", "special": false}, "UA-71": {"kind": "region", "r": 0, "ru": "\u0427\u0435\u0440\u043a\u0430\u0441\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-77": {"kind": "region", "r": 0, "ru": "\u0427\u0435\u0440\u043d\u043e\u0432\u0438\u0446\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-74": {"kind": "region", "r": 0, "ru": "\u0427\u0435\u0440\u043d\u0438\u0433\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-12": {"kind": "region", "r": 0, "ru": "\u0414\u043d\u0435\u043f\u0440\u043e\u043f\u0435\u0442\u0440\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-14": {"kind": "region", "r": 0, "ru": "\u0414\u043e\u043d\u0435\u0446\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-26": {"kind": "region", "r": 0, "ru": "\u0418\u0432\u0430\u043d\u043e-\u0424\u0440\u0430\u043d\u043a\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-63": {"kind": "region", "r": 0, "ru": "\u0425\u0430\u0440\u044c\u043a\u043e\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-65": {"kind": "region", "r": 0, "ru": "\u0425\u0435\u0440\u0441\u043e\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-68": {"kind": "region", "r": 0, "ru": "\u0425\u043c\u0435\u043b\u044c\u043d\u0438\u0446\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-35": {"kind": "region", "r": 0, "ru": "\u041a\u0438\u0440\u043e\u0432\u043e\u0433\u0440\u0430\u0434\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-32": {"kind": "region", "r": 0, "ru": "\u041a\u0438\u0435\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-09": {"kind": "region", "r": 0, "ru": "\u041b\u0443\u0433\u0430\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-46": {"kind": "region", "r": 0, "ru": "\u041b\u044c\u0432\u043e\u0432 \u041b\u044c\u0432\u0456\u0432 \u041b\u044c\u0432\u043e\u0432\u0441\u043a\u0430\u044f \u041b\u044c\u0432\u0456\u0432\u0441\u044c\u043a\u0430", "parent": "UA", "special": false}, "UA-48": {"kind": "region", "r": 0, "ru": "Mykolaivska oblast", "parent": "UA", "special": false}, "UA-51": {"kind": "region", "r": 0, "ru": "\u041e\u0434\u0435\u0441\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-53": {"kind": "region", "r": 0, "ru": "\u041f\u043e\u043b\u0442\u0430\u0432\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-56": {"kind": "region", "r": 0, "ru": "\u0420\u043e\u0432\u043d\u0435\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-59": {"kind": "region", "r": 0, "ru": "\u0421\u0443\u043c\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-61": {"kind": "region", "r": 0, "ru": "\u0422\u0435\u0440\u043d\u043e\u043f\u043e\u043b\u044c\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-05": {"kind": "region", "r": 0, "ru": "\u0412\u0438\u043d\u043d\u0438\u0446\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-07": {"kind": "region", "r": 0, "ru": "\u0412\u043e\u043b\u044b\u043d\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-23": {"kind": "region", "r": 0, "ru": "\u0417\u0430\u043f\u043e\u0440\u043e\u0436\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-21": {"kind": "region", "r": 0, "ru": "\u0417\u0430\u043a\u0430\u0440\u043f\u0430\u0442\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "UA-18": {"kind": "region", "r": 0, "ru": "\u0416\u0438\u0442\u043e\u043c\u0438\u0440\u0441\u043a\u0430\u044f \u043e\u0431\u043b\u0430\u0441\u0442\u044c", "parent": "UA", "special": false}, "BR-AC": {"kind": "region", "r": 4, "ru": "\u0410\u043a\u0440", "parent": "BR", "special": false}, "BR-AL": {"kind": "region", "r": 4, "ru": "\u0410\u043b\u0430\u0433\u043e\u0430\u0441", "parent": "BR", "special": false}, "BR-AP": {"kind": "region", "r": 4, "ru": "\u0410\u043c\u0430\u043f\u0430", "parent": "BR", "special": false}, "BR-AM": {"kind": "region", "r": 4, "ru": "Amazonas", "parent": "BR", "special": false}, "BR-BA": {"kind": "region", "r": 4, "ru": "\u0411\u0430\u0438\u044f", "parent": "BR", "special": false}, "BR-CE": {"kind": "region", "r": 4, "ru": "\u0421\u0435\u0430\u0440\u0430", "parent": "BR", "special": false}, "BR-ES": {"kind": "region", "r": 4, "ru": "\u042d\u0441\u043f\u0438\u0440\u0438\u0442\u0443-\u0421\u0430\u043d\u0442\u0443", "parent": "BR", "special": false}, "BR-GO": {"kind": "region", "r": 4, "ru": "\u0413\u043e\u044f\u0441", "parent": "BR", "special": false}, "BR-MA": {"kind": "region", "r": 4, "ru": "\u041c\u0430\u0440\u0430\u043d\u044c\u044f\u043d", "parent": "BR", "special": false}, "BR-MT": {"kind": "region", "r": 4, "ru": "\u041c\u0430\u0442\u0443-\u0413\u0440\u043e\u0441\u0443", "parent": "BR", "special": false}, "BR-MS": {"kind": "region", "r": 4, "ru": "\u041c\u0430\u0442\u0443-\u0413\u0440\u043e\u0441\u0443-\u0434\u0443-\u0421\u0443\u043b", "parent": "BR", "special": false}, "BR-MG": {"kind": "region", "r": 4, "ru": "\u041c\u0438\u043d\u0430\u0441-\u0416\u0435\u0440\u0430\u0439\u0441", "parent": "BR", "special": false}, "BR-PA": {"kind": "region", "r": 4, "ru": "\u041f\u0430\u0440\u0430", "parent": "BR", "special": false}, "BR-PB": {"kind": "region", "r": 4, "ru": "\u041f\u0430\u0440\u0430\u0438\u0431\u0430", "parent": "BR", "special": false}, "BR-PR": {"kind": "region", "r": 4, "ru": "\u041f\u0430\u0440\u0430\u043d\u0430", "parent": "BR", "special": false}, "BR-PE": {"kind": "region", "r": 4, "ru": "\u041f\u0435\u0440\u043d\u0430\u043c\u0431\u0443\u043a\u0443", "parent": "BR", "special": false}, "BR-PI": {"kind": "region", "r": 4, "ru": "\u041f\u0438\u0430\u0443\u0438", "parent": "BR", "special": false}, "BR-RJ": {"kind": "region", "r": 4, "ru": "\u0420\u0438\u043e-\u0434\u0435-\u0416\u0430\u043d\u0435\u0439\u0440\u043e", "parent": "BR", "special": false}, "BR-RN": {"kind": "region", "r": 4, "ru": "\u0420\u0438\u0443-\u0413\u0440\u0430\u043d\u0434\u0438-\u0434\u0443-\u041d\u043e\u0440\u0442\u0438", "parent": "BR", "special": false}, "BR-RS": {"kind": "region", "r": 4, "ru": "\u0420\u0438\u0443-\u0413\u0440\u0430\u043d\u0434\u0438-\u0434\u0443-\u0421\u0443\u043b", "parent": "BR", "special": false}, "BR-RO": {"kind": "region", "r": 4, "ru": "\u0420\u043e\u043d\u0434\u043e\u043d\u0438\u044f", "parent": "BR", "special": false}, "BR-RR": {"kind": "region", "r": 4, "ru": "\u0420\u043e\u0440\u0430\u0439\u043c\u0430", "parent": "BR", "special": false}, "BR-SC": {"kind": "region", "r": 4, "ru": "\u0421\u0430\u043d\u0442\u0430 \u041a\u0430\u0442\u0430\u0440\u0438\u043d\u0430", "parent": "BR", "special": false}, "BR-SP": {"kind": "region", "r": 4, "ru": "\u0421\u0430\u043d-\u041f\u0430\u0443\u043b\u0443", "parent": "BR", "special": false}, "BR-SE": {"kind": "region", "r": 4, "ru": "\u0421\u0435\u0440\u0436\u0438\u043f\u0438", "parent": "BR", "special": false}, "BR-TO": {"kind": "region", "r": 4, "ru": "\u0422\u043e\u043a\u0430\u043d\u0442\u0438\u043d\u0441", "parent": "BR", "special": false}, "BR-DF": {"kind": "region", "r": 4, "ru": "Distrito Federal", "parent": "BR", "special": false}, "NL-NB": {"kind": "region", "r": 0, "ru": "Noord-Brabant", "parent": "NL", "special": false}, "NL-GE": {"kind": "region", "r": 0, "ru": "Gelderland", "parent": "NL", "special": false}, "NL-ZH": {"kind": "region", "r": 0, "ru": "Zuid-Holland", "parent": "NL", "special": false}, "NL-NH": {"kind": "region", "r": 0, "ru": "Noord-Holland", "parent": "NL", "special": false}, "NL-ZE": {"kind": "region", "r": 0, "ru": "Zeeland", "parent": "NL", "special": false}, "NL-UT": {"kind": "region", "r": 0, "ru": "Utrecht", "parent": "NL", "special": false}, "NL-FR": {"kind": "region", "r": 0, "ru": "Frysl\u00e2n", "parent": "NL", "special": false}, "NL-OV": {"kind": "region", "r": 0, "ru": "Overijssel", "parent": "NL", "special": false}, "NL-GR": {"kind": "region", "r": 0, "ru": "Groningen", "parent": "NL", "special": false}, "NL-DR": {"kind": "region", "r": 0, "ru": "Drenthe", "parent": "NL", "special": false}, "NL-LI": {"kind": "region", "r": 0, "ru": "\u041b\u0438\u043c\u0431\u0443\u0440\u0433", "parent": "NL", "special": false}, "NL-FL": {"kind": "region", "r": 0, "ru": "Flevoland", "parent": "NL", "special": false}, "JP-23": {"kind": "region", "r": 1, "ru": "Aichi", "parent": "JP", "special": false}, "JP-05": {"kind": "region", "r": 1, "ru": "\u0410\u043a\u0438\u0442\u0430", "parent": "JP", "special": false}, "JP-02": {"kind": "region", "r": 1, "ru": "\u0410\u043e\u043c\u043e\u0440\u0438", "parent": "JP", "special": false}, "JP-12": {"kind": "region", "r": 1, "ru": "\u0422\u0438\u0431\u0430", "parent": "JP", "special": false}, "JP-38": {"kind": "region", "r": 1, "ru": "\u042d\u0445\u0438\u043c\u0435", "parent": "JP", "special": false}, "JP-18": {"kind": "region", "r": 1, "ru": "\u0424\u0443\u043a\u0443\u0438", "parent": "JP", "special": false}, "JP-40": {"kind": "region", "r": 1, "ru": "\u0424\u0443\u043a\u0443\u043e\u043a\u0430", "parent": "JP", "special": false}, "JP-07": {"kind": "region", "r": 1, "ru": "\u0424\u0443\u043a\u0443\u0441\u0438\u043c\u0430", "parent": "JP", "special": false}, "JP-21": {"kind": "region", "r": 1, "ru": "Gifu", "parent": "JP", "special": false}, "JP-10": {"kind": "region", "r": 1, "ru": "Gunma", "parent": "JP", "special": false}, "JP-34": {"kind": "region", "r": 1, "ru": "\u0425\u0438\u0440\u043e\u0441\u0438\u043c\u0430", "parent": "JP", "special": false}, "JP-01": {"kind": "region", "r": 1, "ru": "\u0425\u043e\u043a\u043a\u0430\u0439\u0434\u043e", "parent": "JP", "special": false}, "JP-28": {"kind": "region", "r": 1, "ru": "\u0425\u0438\u043e\u0433\u043e", "parent": "JP", "special": false}, "JP-08": {"kind": "region", "r": 1, "ru": "Ibaraki", "parent": "JP", "special": false}, "JP-17": {"kind": "region", "r": 1, "ru": "Ishikawa", "parent": "JP", "special": false}, "JP-03": {"kind": "region", "r": 1, "ru": "\u0418\u0432\u0430\u0442\u0435", "parent": "JP", "special": false}, "JP-37": {"kind": "region", "r": 1, "ru": "\u041a\u0430\u0433\u0430\u0432\u0430", "parent": "JP", "special": false}, "JP-46": {"kind": "region", "r": 1, "ru": "\u041a\u0430\u0433\u043e\u0441\u0438\u043c\u0430", "parent": "JP", "special": false}, "JP-14": {"kind": "region", "r": 1, "ru": "\u041a\u0430\u043d\u0430\u0433\u0430\u0432\u0430", "parent": "JP", "special": false}, "JP-39": {"kind": "region", "r": 1, "ru": "Kochi", "parent": "JP", "special": false}, "JP-43": {"kind": "region", "r": 1, "ru": "\u041a\u0443\u043c\u0430\u043c\u043e\u0442\u043e", "parent": "JP", "special": false}, "JP-26": {"kind": "region", "r": 1, "ru": "\u041a\u0438\u043e\u0442\u043e", "parent": "JP", "special": false}, "JP-24": {"kind": "region", "r": 1, "ru": "Mie", "parent": "JP", "special": false}, "JP-04": {"kind": "region", "r": 1, "ru": "\u041c\u0438\u044f\u0433\u0438", "parent": "JP", "special": false}, "JP-45": {"kind": "region", "r": 1, "ru": "\u041c\u0438\u044f\u0434\u0437\u0430\u043a\u0438", "parent": "JP", "special": false}, "JP-20": {"kind": "region", "r": 1, "ru": "Nagano", "parent": "JP", "special": false}, "JP-42": {"kind": "region", "r": 1, "ru": "\u041d\u0430\u0433\u0430\u0441\u0430\u043a\u0438", "parent": "JP", "special": false}, "JP-29": {"kind": "region", "r": 1, "ru": "\u041d\u0430\u0440\u0430", "parent": "JP", "special": false}, "JP-15": {"kind": "region", "r": 1, "ru": "\u041d\u0438\u0438\u0433\u0430\u0442\u0430", "parent": "JP", "special": false}, "JP-44": {"kind": "region", "r": 1, "ru": "\u041e\u0438\u0442\u0430", "parent": "JP", "special": false}, "JP-33": {"kind": "region", "r": 1, "ru": "\u041e\u043a\u0430\u044f\u043c\u0430", "parent": "JP", "special": false}, "JP-47": {"kind": "region", "r": 1, "ru": "\u041e\u043a\u0438\u043d\u0430\u0432\u0430", "parent": "JP", "special": false}, "JP-27": {"kind": "region", "r": 1, "ru": "\u041e\u0441\u0430\u043a\u0430", "parent": "JP", "special": false}, "JP-41": {"kind": "region", "r": 1, "ru": "Saga", "parent": "JP", "special": false}, "JP-11": {"kind": "region", "r": 1, "ru": "\u0421\u0430\u0439\u0442\u0430\u043c\u0430", "parent": "JP", "special": false}, "JP-25": {"kind": "region", "r": 1, "ru": "\u0421\u0438\u0433\u0430", "parent": "JP", "special": false}, "JP-32": {"kind": "region", "r": 1, "ru": "\u0421\u0438\u043c\u0430\u043d\u0435", "parent": "JP", "special": false}, "JP-22": {"kind": "region", "r": 1, "ru": "\u0421\u0438\u0434\u0437\u0443\u043e\u043a\u0430", "parent": "JP", "special": false}, "JP-09": {"kind": "region", "r": 1, "ru": "\u0422\u043e\u0442\u0438\u0433\u0438", "parent": "JP", "special": false}, "JP-36": {"kind": "region", "r": 1, "ru": "\u0422\u043e\u043a\u0443\u0441\u0438\u043c\u0430", "parent": "JP", "special": false}, "JP-13": {"kind": "region", "r": 1, "ru": "\u0422\u043e\u043a\u0438\u043e", "parent": "JP", "special": false}, "JP-31": {"kind": "region", "r": 1, "ru": "\u0422\u043e\u0442\u0442\u043e\u0440\u0438", "parent": "JP", "special": false}, "JP-16": {"kind": "region", "r": 1, "ru": "\u0422\u043e\u044f\u043c\u0430", "parent": "JP", "special": false}, "JP-30": {"kind": "region", "r": 1, "ru": "\u0412\u0430\u043a\u0430\u044f\u043c\u0430", "parent": "JP", "special": false}, "JP-06": {"kind": "region", "r": 1, "ru": "Yamagata", "parent": "JP", "special": false}, "JP-35": {"kind": "region", "r": 1, "ru": "\u042f\u043c\u0430\u0433\u0443\u0442\u0438", "parent": "JP", "special": false}, "JP-19": {"kind": "region", "r": 1, "ru": "\u042f\u043c\u0430\u043d\u0430\u0441\u0438", "parent": "JP", "special": false}, "CH-ZH": {"kind": "region", "r": 0, "ru": "\u0426\u044e\u0440\u0438\u0445", "parent": "CH", "special": false}, "CH-BE": {"kind": "region", "r": 0, "ru": "Berne", "parent": "CH", "special": false}, "CH-LU": {"kind": "region", "r": 0, "ru": "\u041b\u044e\u0446\u0435\u0440\u043d", "parent": "CH", "special": false}, "CH-UR": {"kind": "region", "r": 0, "ru": "Uri", "parent": "CH", "special": false}, "CH-SZ": {"kind": "region", "r": 0, "ru": "Schwyz", "parent": "CH", "special": false}, "CH-OW": {"kind": "region", "r": 0, "ru": "\u041e\u0431\u0432\u0430\u043b\u044c\u0434\u0435\u043d", "parent": "CH", "special": false}, "CH-NW": {"kind": "region", "r": 0, "ru": "\u041d\u0438\u0434\u0432\u0430\u043b\u044c\u0434\u0435\u043d", "parent": "CH", "special": false}, "CH-GL": {"kind": "region", "r": 0, "ru": "\u0413\u043b\u0430\u0440\u0443\u0441", "parent": "CH", "special": false}, "CH-ZG": {"kind": "region", "r": 0, "ru": "\u0426\u0443\u0433", "parent": "CH", "special": false}, "CH-FR": {"kind": "region", "r": 0, "ru": "Fribourg", "parent": "CH", "special": false}, "CH-SO": {"kind": "region", "r": 0, "ru": "\u0417\u043e\u043b\u043e\u0442\u0443\u0440\u043d", "parent": "CH", "special": false}, "CH-BS": {"kind": "region", "r": 0, "ru": "\u0411\u0430\u0437\u0435\u043b\u044c-\u0428\u0442\u0430\u0434\u0442", "parent": "CH", "special": false}, "CH-BL": {"kind": "region", "r": 0, "ru": "\u0411\u0430\u0437\u0435\u043b\u044c-\u041b\u0430\u043d\u0434", "parent": "CH", "special": false}, "CH-SH": {"kind": "region", "r": 0, "ru": "\u0428\u0430\u0444\u0444\u0445\u0430\u0443\u0437\u0435\u043d", "parent": "CH", "special": false}, "CH-AI": {"kind": "region", "r": 0, "ru": "\u0410\u043f\u043f\u0435\u043d\u0446\u0435\u043b\u043b\u044c-\u0418\u043d\u043d\u0435\u0440\u0440\u043e\u0434\u0435\u043d", "parent": "CH", "special": false}, "CH-AR": {"kind": "region", "r": 0, "ru": "\u0410\u043f\u043f\u0435\u043d\u0446\u0435\u043b\u043b\u044c-\u0410\u0443\u0441\u0435\u0440\u0440\u043e\u0434\u0435\u043d", "parent": "CH", "special": false}, "CH-SG": {"kind": "region", "r": 0, "ru": "Sankt Gallen", "parent": "CH", "special": false}, "CH-GR": {"kind": "region", "r": 0, "ru": "\u0413\u0440\u0430\u0443\u0431\u044e\u043d\u0434\u0435\u043d", "parent": "CH", "special": false}, "CH-AG": {"kind": "region", "r": 0, "ru": "\u0410\u0440\u0433\u0430\u0443", "parent": "CH", "special": false}, "CH-TG": {"kind": "region", "r": 0, "ru": "\u0422\u0443\u0440\u0433\u0430\u0443", "parent": "CH", "special": false}, "CH-TI": {"kind": "region", "r": 0, "ru": "\u0422\u0438\u0447\u0438\u043d\u043e", "parent": "CH", "special": false}, "CH-VD": {"kind": "region", "r": 0, "ru": "Vaud", "parent": "CH", "special": false}, "CH-VS": {"kind": "region", "r": 0, "ru": "Valais", "parent": "CH", "special": false}, "CH-NE": {"kind": "region", "r": 0, "ru": "\u041d\u0435\u0432\u0448\u0430\u0442\u0435\u043b\u044c", "parent": "CH", "special": false}, "CH-GE": {"kind": "region", "r": 0, "ru": "\u0416\u0435\u043d\u0435\u0432\u0430", "parent": "CH", "special": false}, "CH-JU": {"kind": "region", "r": 0, "ru": "\u042e\u0440\u0430", "parent": "CH", "special": false}, "PL-26": {"kind": "region", "r": 0, "ru": "\u0421\u0432\u0435\u043d\u0442\u043e\u043a\u0448\u0438\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-04": {"kind": "region", "r": 0, "ru": "Kujawsko-Pomorskie", "parent": "PL", "special": false}, "PL-10": {"kind": "region", "r": 0, "ru": "\u041b\u043e\u0434\u0437\u0438\u043d\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-12": {"kind": "region", "r": 0, "ru": "\u041c\u0430\u043b\u043e\u043f\u043e\u043b\u044c\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-02": {"kind": "region", "r": 0, "ru": "\u041d\u0438\u0436\u043d\u0435\u0441\u0438\u043b\u0435\u0437\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-06": {"kind": "region", "r": 0, "ru": "\u041b\u044e\u0431\u043b\u0438\u043d\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-08": {"kind": "region", "r": 0, "ru": "\u041b\u044e\u0431\u0443\u0448\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-14": {"kind": "region", "r": 0, "ru": "\u041c\u0430\u0437\u043e\u0432\u0435\u0446\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-16": {"kind": "region", "r": 0, "ru": "\u041e\u043f\u043e\u043b\u044c\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-20": {"kind": "region", "r": 0, "ru": "\u041f\u043e\u0434\u043b\u044f\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-22": {"kind": "region", "r": 0, "ru": "\u041f\u043e\u043c\u043e\u0440\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-24": {"kind": "region", "r": 0, "ru": "\u0421\u0438\u043b\u0435\u0437\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-18": {"kind": "region", "r": 0, "ru": "\u041f\u043e\u0434\u043a\u0430\u0440\u043f\u0430\u0442\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-30": {"kind": "region", "r": 0, "ru": "\u0412\u0435\u043b\u0438\u043a\u043e\u043f\u043e\u043b\u044c\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "PL-28": {"kind": "region", "r": 0, "ru": "Warmi\u0144sko-Mazurskie", "parent": "PL", "special": false}, "PL-32": {"kind": "region", "r": 0, "ru": "\u0417\u0430\u043f\u0430\u0434\u043d\u043e-\u041f\u043e\u043c\u043e\u0440\u0441\u043a\u043e\u0435 \u0432\u043e\u0435\u0432\u043e\u0434\u0441\u0442\u0432\u043e", "parent": "PL", "special": false}, "AU-NSW": {"kind": "region", "r": 5, "ru": "\u041d\u043e\u0432\u044b\u0439 \u042e\u0436\u043d\u044b\u0439 \u0423\u044d\u043b\u044c\u0441", "parent": "AU", "special": false}, "AU-VIC": {"kind": "region", "r": 5, "ru": "\u0412\u0438\u043a\u0442\u043e\u0440\u0438\u044f", "parent": "AU", "special": false}, "AU-QLD": {"kind": "region", "r": 5, "ru": "\u041a\u0432\u0438\u043d\u0441\u043b\u0435\u043d\u0434", "parent": "AU", "special": false}, "AU-SA": {"kind": "region", "r": 5, "ru": "\u042e\u0436\u043d\u0430\u044f \u0410\u0432\u0441\u0442\u0440\u0430\u043b\u0438\u044f", "parent": "AU", "special": false}, "AU-WA": {"kind": "region", "r": 5, "ru": "\u0417\u0430\u043f\u0430\u0434\u043d\u0430\u044f \u0410\u0432\u0441\u0442\u0440\u0430\u043b\u0438\u044f", "parent": "AU", "special": false}, "AU-TAS": {"kind": "region", "r": 5, "ru": "\u0422\u0430\u0441\u043c\u0430\u043d\u0438\u044f", "parent": "AU", "special": false}, "AU-ACT": {"kind": "region", "r": 5, "ru": "\u0410\u0432\u0441\u0442\u0440\u0430\u043b\u0438\u0439\u0441\u043a\u0430\u044f \u0441\u0442\u043e\u043b\u0438\u0447\u043d\u0430\u044f \u0442\u0435\u0440\u0440\u0438\u0442\u043e\u0440\u0438\u044f", "parent": "AU", "special": false}, "AU-NT": {"kind": "region", "r": 5, "ru": "\u0421\u0435\u0432\u0435\u0440\u043d\u0430\u044f \u0442\u0435\u0440\u0440\u0438\u0442\u043e\u0440\u0438\u044f", "parent": "AU", "special": false}, "AT-1": {"kind": "region", "r": 0, "ru": "\u0411\u0443\u0440\u0433\u0435\u043d\u043b\u0430\u043d\u0434", "parent": "AT", "special": false}, "AT-2": {"kind": "region", "r": 0, "ru": "\u041a\u0430\u0440\u0438\u043d\u0442\u0438\u044f", "parent": "AT", "special": false}, "AT-3": {"kind": "region", "r": 0, "ru": "\u041d\u0438\u0436\u043d\u044f\u044f \u0410\u0432\u0441\u0442\u0440\u0438\u044f", "parent": "AT", "special": false}, "AT-5": {"kind": "region", "r": 0, "ru": "\u0417\u0430\u043b\u044c\u0446\u0431\u0443\u0440\u0433", "parent": "AT", "special": false}, "AT-6": {"kind": "region", "r": 0, "ru": "\u0428\u0442\u0438\u0440\u0438\u044f", "parent": "AT", "special": false}, "AT-7": {"kind": "region", "r": 0, "ru": "\u0422\u0438\u0440\u043e\u043b\u044c", "parent": "AT", "special": false}, "AT-4": {"kind": "region", "r": 0, "ru": "\u0412\u0435\u0440\u0445\u043d\u044f\u044f \u0410\u0432\u0441\u0442\u0440\u0438\u044f", "parent": "AT", "special": false}, "AT-9": {"kind": "region", "r": 0, "ru": "\u0412\u0435\u043d\u0430", "parent": "AT", "special": false}, "AT-8": {"kind": "region", "r": 0, "ru": "\u0424\u043e\u0440\u0430\u0440\u043b\u044c\u0431\u0435\u0440\u0433", "parent": "AT", "special": false}, "AQ": {"kind": "world", "r": 6, "ru": "\u0410\u043d\u0442\u0430\u0440\u043a\u0442\u0438\u0434\u0430", "parent": "AQ", "special": false}, "GB-NIR": {"kind": "history", "r": 0, "ru": "Northern Ireland", "parent": "GB", "special": false}, "GB-SCT": {"kind": "region", "r": 0, "ru": "Scotland", "parent": "GB", "special": false, "extended": true}, "GB-WLS": {"kind": "region", "r": 0, "ru": "Wales [Cymru GB-CYM]", "parent": "GB", "special": false, "extended": true}, "GB-ENG": {"kind": "region", "r": 0, "ru": "England", "parent": "GB", "special": false, "extended": true}, "FR-BRE": {"kind": "region", "r": 0, "ru": "\u0411\u0440\u0435\u0442\u0430\u043d\u044c", "parent": "FR", "special": false, "extended": true}, "FR-COR": {"kind": "region", "r": 0, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "FR", "special": false, "extended": true}, "ABK": {"kind": "extra", "r": 1, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "EX", "special": true}, "TRNC": {"kind": "extra", "r": 1, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "EX", "special": true}, "SML": {"kind": "extra", "r": 2, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "EX", "special": true}, "SOS": {"kind": "extra", "r": 1, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "EX", "special": true}, "PMR": {"kind": "extra", "r": 0, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "EX", "special": true}, "TIB": {"kind": "extra", "r": 1, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "TI", "special": true}, "KUR": {"kind": "extra", "r": 1, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "KU", "special": true}, "UN": {"kind": "org", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "UNESCO": {"kind": "org", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "ALIG": {"kind": "org", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "CIS": {"kind": "org", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "NATO": {"kind": "org", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "AUORG": {"kind": "org", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "CARICOM": {"kind": "org", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "MERCOSUR": {"kind": "org", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "EFTA": {"kind": "org", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "EU": {"kind": "org", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "ECSC": {"kind": "history", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "LON": {"kind": "history", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "SEATO": {"kind": "history", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "WEU": {"kind": "history", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ORG", "special": false}, "ASEAN": {"kind": "org", "r": 7, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "ASE", "special": false}, "USSR": {"kind": "history", "r": 0, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "SU", "special": false}, "GDR": {"kind": "history", "r": 0, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "DDR", "special": false}, "YUG": {"kind": "history", "r": 0, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "YU", "special": false}, "GB1707": {"kind": "history", "r": 0, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "EN", "special": false}, "CSK": {"kind": "history", "r": 0, "ru": "Project-Id-Version: iso_3166-2\nReport-Msgid-Bugs-To: https://salsa.debian.org/iso-codes-team/iso-codes/issues\nPO-Revision-Date: 2021-12-08 00:51+0000\nLast-Translator: Azamat H. Hackimov <azamat.hackimov@gmail.com>\nLanguage-Team: Russian <https://hosted.weblate.org/projects/iso-codes/iso-3166-2/ru/>\nLanguage: ru\nMIME-Version: 1.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nPlural-Forms: nplurals=3; plural=n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2;\nX-Generator: Weblate 4.10-dev\n", "parent": "CS", "special": false}},duplicate14={"AU": "AU", "CC": "AU", "HM": "AU", "BV": "BV", "NO": "BV", "SJ": "BV", "CZ": "CZ", "CSK": "CZ", "FR": "FR", "GF": "FR", "GP": "FR", "YT": "FR", "RE": "FR", "BL": "FR", "MF": "FR", "PM": "FR", "WF": "FR", "UM": "UM", "US": "UM"},by14=new Map(data.map(f=>[f[0],f]));
const types14={US:'Штаты США',CA:'Канада',UA:'Области Украины',JP:'Префектуры Японии',DE:'Земли Германии',IT:'Регионы Италии',ES:'Сообщества Испании',BR:'Бразилия',CH:'Кантоны Швейцарии',PL:'Воеводства Польши',NL:'Провинции Нидерландов',AU:'Австралия',AT:'Земли Австрии',GB:'Великобритания',FR:'Франция'};
const keys14={classic:'Классический набор',un:'UN 193',world:'World 195',plus:'World 197',iso:'ISO 249',ext:'Extended World',unique:'Unique Flags',regions:'Региональные флаги',org:'Организации',history:'Исторические',all:'Вся библиотека'};
/*! @license DOMPurify 3.3.3 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.3.3/LICENSE */
!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?module.exports=t():"function"==typeof define&&define.amd?define(t):(e="undefined"!=typeof globalThis?globalThis:e||self).DOMPurify=t()}(this,(function(){"use strict";const{entries:e,setPrototypeOf:t,isFrozen:n,getPrototypeOf:o,getOwnPropertyDescriptor:r}=Object;let{freeze:i,seal:a,create:l}=Object,{apply:c,construct:s}="undefined"!=typeof Reflect&&Reflect;i||(i=function(e){return e}),a||(a=function(e){return e}),c||(c=function(e,t){for(var n=arguments.length,o=new Array(n>2?n-2:0),r=2;r<n;r++)o[r-2]=arguments[r];return e.apply(t,o)}),s||(s=function(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),o=1;o<t;o++)n[o-1]=arguments[o];return new e(...n)});const u=D(Array.prototype.forEach),m=D(Array.prototype.lastIndexOf),p=D(Array.prototype.pop),f=D(Array.prototype.push),d=D(Array.prototype.splice),h=D(String.prototype.toLowerCase),g=D(String.prototype.toString),T=D(String.prototype.match),y=D(String.prototype.replace),E=D(String.prototype.indexOf),A=D(String.prototype.trim),_=D(Object.prototype.hasOwnProperty),b=D(RegExp.prototype.test),S=(N=TypeError,function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return s(N,t)});var N;function D(e){return function(t){t instanceof RegExp&&(t.lastIndex=0);for(var n=arguments.length,o=new Array(n>1?n-1:0),r=1;r<n;r++)o[r-1]=arguments[r];return c(e,t,o)}}function R(e,o){let r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:h;t&&t(e,null);let i=o.length;for(;i--;){let t=o[i];if("string"==typeof t){const e=r(t);e!==t&&(n(o)||(o[i]=e),t=e)}e[t]=!0}return e}function w(e){for(let t=0;t<e.length;t++){_(e,t)||(e[t]=null)}return e}function C(t){const n=l(null);for(const[o,r]of e(t)){_(t,o)&&(Array.isArray(r)?n[o]=w(r):r&&"object"==typeof r&&r.constructor===Object?n[o]=C(r):n[o]=r)}return n}function O(e,t){for(;null!==e;){const n=r(e,t);if(n){if(n.get)return D(n.get);if("function"==typeof n.value)return D(n.value)}e=o(e)}return function(){return null}}const v=i(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),k=i(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","enterkeyhint","exportparts","filter","font","g","glyph","glyphref","hkern","image","inputmode","line","lineargradient","marker","mask","metadata","mpath","part","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),x=i(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),L=i(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),I=i(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),M=i(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),U=i(["#text"]),z=i(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns","slot"]),P=i(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-rendering","textlength","type","u1","u2","unicode","values","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),F=i(["accent","accentunder","align","bevelled","close","columnsalign","columnlines","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lspace","lquote","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),H=i(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),B=a(/\{\{[\w\W]*|[\w\W]*\}\}/gm),G=a(/<%[\w\W]*|[\w\W]*%>/gm),W=a(/\$\{[\w\W]*/gm),Y=a(/^data-[\-\w.\u00B7-\uFFFF]+$/),j=a(/^aria-[\-\w]+$/),X=a(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),q=a(/^(?:\w+script|data):/i),$=a(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),K=a(/^html$/i),V=a(/^[a-z][.\w]*(-[.\w]+)+$/i);var Z=Object.freeze({__proto__:null,ARIA_ATTR:j,ATTR_WHITESPACE:$,CUSTOM_ELEMENT:V,DATA_ATTR:Y,DOCTYPE_NAME:K,ERB_EXPR:G,IS_ALLOWED_URI:X,IS_SCRIPT_OR_DATA:q,MUSTACHE_EXPR:B,TMPLIT_EXPR:W});const J=1,Q=3,ee=7,te=8,ne=9,oe=function(){return"undefined"==typeof window?null:window};var re=function t(){let n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:oe();const o=e=>t(e);if(o.version="3.3.3",o.removed=[],!n||!n.document||n.document.nodeType!==ne||!n.Element)return o.isSupported=!1,o;let{document:r}=n;const a=r,c=a.currentScript,{DocumentFragment:s,HTMLTemplateElement:N,Node:D,Element:w,NodeFilter:B,NamedNodeMap:G=n.NamedNodeMap||n.MozNamedAttrMap,HTMLFormElement:W,DOMParser:Y,trustedTypes:j}=n,q=w.prototype,$=O(q,"cloneNode"),V=O(q,"remove"),re=O(q,"nextSibling"),ie=O(q,"childNodes"),ae=O(q,"parentNode");if("function"==typeof N){const e=r.createElement("template");e.content&&e.content.ownerDocument&&(r=e.content.ownerDocument)}let le,ce="";const{implementation:se,createNodeIterator:ue,createDocumentFragment:me,getElementsByTagName:pe}=r,{importNode:fe}=a;let de={afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]};o.isSupported="function"==typeof e&&"function"==typeof ae&&se&&void 0!==se.createHTMLDocument;const{MUSTACHE_EXPR:he,ERB_EXPR:ge,TMPLIT_EXPR:Te,DATA_ATTR:ye,ARIA_ATTR:Ee,IS_SCRIPT_OR_DATA:Ae,ATTR_WHITESPACE:_e,CUSTOM_ELEMENT:be}=Z;let{IS_ALLOWED_URI:Se}=Z,Ne=null;const De=R({},[...v,...k,...x,...I,...U]);let Re=null;const we=R({},[...z,...P,...F,...H]);let Ce=Object.seal(l(null,{tagNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},allowCustomizedBuiltInElements:{writable:!0,configurable:!1,enumerable:!0,value:!1}})),Oe=null,ve=null;const ke=Object.seal(l(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let xe=!0,Le=!0,Ie=!1,Me=!0,Ue=!1,ze=!0,Pe=!1,Fe=!1,He=!1,Be=!1,Ge=!1,We=!1,Ye=!0,je=!1,Xe=!0,qe=!1,$e={},Ke=null;const Ve=R({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","style","svg","template","thead","title","video","xmp"]);let Ze=null;const Je=R({},["audio","video","img","source","image","track"]);let Qe=null;const et=R({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),tt="http://www.w3.org/1998/Math/MathML",nt="http://www.w3.org/2000/svg",ot="http://www.w3.org/1999/xhtml";let rt=ot,it=!1,at=null;const lt=R({},[tt,nt,ot],g);let ct=R({},["mi","mo","mn","ms","mtext"]),st=R({},["annotation-xml"]);const ut=R({},["title","style","font","a","script"]);let mt=null;const pt=["application/xhtml+xml","text/html"];let ft=null,dt=null;const ht=r.createElement("form"),gt=function(e){return e instanceof RegExp||e instanceof Function},Tt=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!dt||dt!==e){if(e&&"object"==typeof e||(e={}),e=C(e),mt=-1===pt.indexOf(e.PARSER_MEDIA_TYPE)?"text/html":e.PARSER_MEDIA_TYPE,ft="application/xhtml+xml"===mt?g:h,Ne=_(e,"ALLOWED_TAGS")?R({},e.ALLOWED_TAGS,ft):De,Re=_(e,"ALLOWED_ATTR")?R({},e.ALLOWED_ATTR,ft):we,at=_(e,"ALLOWED_NAMESPACES")?R({},e.ALLOWED_NAMESPACES,g):lt,Qe=_(e,"ADD_URI_SAFE_ATTR")?R(C(et),e.ADD_URI_SAFE_ATTR,ft):et,Ze=_(e,"ADD_DATA_URI_TAGS")?R(C(Je),e.ADD_DATA_URI_TAGS,ft):Je,Ke=_(e,"FORBID_CONTENTS")?R({},e.FORBID_CONTENTS,ft):Ve,Oe=_(e,"FORBID_TAGS")?R({},e.FORBID_TAGS,ft):C({}),ve=_(e,"FORBID_ATTR")?R({},e.FORBID_ATTR,ft):C({}),$e=!!_(e,"USE_PROFILES")&&e.USE_PROFILES,xe=!1!==e.ALLOW_ARIA_ATTR,Le=!1!==e.ALLOW_DATA_ATTR,Ie=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Me=!1!==e.ALLOW_SELF_CLOSE_IN_ATTR,Ue=e.SAFE_FOR_TEMPLATES||!1,ze=!1!==e.SAFE_FOR_XML,Pe=e.WHOLE_DOCUMENT||!1,Be=e.RETURN_DOM||!1,Ge=e.RETURN_DOM_FRAGMENT||!1,We=e.RETURN_TRUSTED_TYPE||!1,He=e.FORCE_BODY||!1,Ye=!1!==e.SANITIZE_DOM,je=e.SANITIZE_NAMED_PROPS||!1,Xe=!1!==e.KEEP_CONTENT,qe=e.IN_PLACE||!1,Se=e.ALLOWED_URI_REGEXP||X,rt=e.NAMESPACE||ot,ct=e.MATHML_TEXT_INTEGRATION_POINTS||ct,st=e.HTML_INTEGRATION_POINTS||st,Ce=e.CUSTOM_ELEMENT_HANDLING||{},e.CUSTOM_ELEMENT_HANDLING&&gt(e.CUSTOM_ELEMENT_HANDLING.tagNameCheck)&&(Ce.tagNameCheck=e.CUSTOM_ELEMENT_HANDLING.tagNameCheck),e.CUSTOM_ELEMENT_HANDLING&&gt(e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck)&&(Ce.attributeNameCheck=e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck),e.CUSTOM_ELEMENT_HANDLING&&"boolean"==typeof e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements&&(Ce.allowCustomizedBuiltInElements=e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements),Ue&&(Le=!1),Ge&&(Be=!0),$e&&(Ne=R({},U),Re=l(null),!0===$e.html&&(R(Ne,v),R(Re,z)),!0===$e.svg&&(R(Ne,k),R(Re,P),R(Re,H)),!0===$e.svgFilters&&(R(Ne,x),R(Re,P),R(Re,H)),!0===$e.mathMl&&(R(Ne,I),R(Re,F),R(Re,H))),_(e,"ADD_TAGS")||(ke.tagCheck=null),_(e,"ADD_ATTR")||(ke.attributeCheck=null),e.ADD_TAGS&&("function"==typeof e.ADD_TAGS?ke.tagCheck=e.ADD_TAGS:(Ne===De&&(Ne=C(Ne)),R(Ne,e.ADD_TAGS,ft))),e.ADD_ATTR&&("function"==typeof e.ADD_ATTR?ke.attributeCheck=e.ADD_ATTR:(Re===we&&(Re=C(Re)),R(Re,e.ADD_ATTR,ft))),e.ADD_URI_SAFE_ATTR&&R(Qe,e.ADD_URI_SAFE_ATTR,ft),e.FORBID_CONTENTS&&(Ke===Ve&&(Ke=C(Ke)),R(Ke,e.FORBID_CONTENTS,ft)),e.ADD_FORBID_CONTENTS&&(Ke===Ve&&(Ke=C(Ke)),R(Ke,e.ADD_FORBID_CONTENTS,ft)),Xe&&(Ne["#text"]=!0),Pe&&R(Ne,["html","head","body"]),Ne.table&&(R(Ne,["tbody"]),delete Oe.tbody),e.TRUSTED_TYPES_POLICY){if("function"!=typeof e.TRUSTED_TYPES_POLICY.createHTML)throw S('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if("function"!=typeof e.TRUSTED_TYPES_POLICY.createScriptURL)throw S('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');le=e.TRUSTED_TYPES_POLICY,ce=le.createHTML("")}else void 0===le&&(le=function(e,t){if("object"!=typeof e||"function"!=typeof e.createPolicy)return null;let n=null;const o="data-tt-policy-suffix";t&&t.hasAttribute(o)&&(n=t.getAttribute(o));const r="dompurify"+(n?"#"+n:"");try{return e.createPolicy(r,{createHTML:e=>e,createScriptURL:e=>e})}catch(e){return console.warn("TrustedTypes policy "+r+" could not be created."),null}}(j,c)),null!==le&&"string"==typeof ce&&(ce=le.createHTML(""));i&&i(e),dt=e}},yt=R({},[...k,...x,...L]),Et=R({},[...I,...M]),At=function(e){f(o.removed,{element:e});try{ae(e).removeChild(e)}catch(t){V(e)}},_t=function(e,t){try{f(o.removed,{attribute:t.getAttributeNode(e),from:t})}catch(e){f(o.removed,{attribute:null,from:t})}if(t.removeAttribute(e),"is"===e)if(Be||Ge)try{At(t)}catch(e){}else try{t.setAttribute(e,"")}catch(e){}},bt=function(e){let t=null,n=null;if(He)e="<remove></remove>"+e;else{const t=T(e,/^[\r\n\t ]+/);n=t&&t[0]}"application/xhtml+xml"===mt&&rt===ot&&(e='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+e+"</body></html>");const o=le?le.createHTML(e):e;if(rt===ot)try{t=(new Y).parseFromString(o,mt)}catch(e){}if(!t||!t.documentElement){t=se.createDocument(rt,"template",null);try{t.documentElement.innerHTML=it?ce:o}catch(e){}}const i=t.body||t.documentElement;return e&&n&&i.insertBefore(r.createTextNode(n),i.childNodes[0]||null),rt===ot?pe.call(t,Pe?"html":"body")[0]:Pe?t.documentElement:i},St=function(e){return ue.call(e.ownerDocument||e,e,B.SHOW_ELEMENT|B.SHOW_COMMENT|B.SHOW_TEXT|B.SHOW_PROCESSING_INSTRUCTION|B.SHOW_CDATA_SECTION,null)},Nt=function(e){return e instanceof W&&("string"!=typeof e.nodeName||"string"!=typeof e.textContent||"function"!=typeof e.removeChild||!(e.attributes instanceof G)||"function"!=typeof e.removeAttribute||"function"!=typeof e.setAttribute||"string"!=typeof e.namespaceURI||"function"!=typeof e.insertBefore||"function"!=typeof e.hasChildNodes)},Dt=function(e){return"function"==typeof D&&e instanceof D};function Rt(e,t,n){u(e,(e=>{e.call(o,t,n,dt)}))}const wt=function(e){let t=null;if(Rt(de.beforeSanitizeElements,e,null),Nt(e))return At(e),!0;const n=ft(e.nodeName);if(Rt(de.uponSanitizeElement,e,{tagName:n,allowedTags:Ne}),ze&&e.hasChildNodes()&&!Dt(e.firstElementChild)&&b(/<[/\w!]/g,e.innerHTML)&&b(/<[/\w!]/g,e.textContent))return At(e),!0;if(e.nodeType===ee)return At(e),!0;if(ze&&e.nodeType===te&&b(/<[/\w]/g,e.data))return At(e),!0;if(!(ke.tagCheck instanceof Function&&ke.tagCheck(n))&&(!Ne[n]||Oe[n])){if(!Oe[n]&&Ot(n)){if(Ce.tagNameCheck instanceof RegExp&&b(Ce.tagNameCheck,n))return!1;if(Ce.tagNameCheck instanceof Function&&Ce.tagNameCheck(n))return!1}if(Xe&&!Ke[n]){const t=ae(e)||e.parentNode,n=ie(e)||e.childNodes;if(n&&t){for(let o=n.length-1;o>=0;--o){const r=$(n[o],!0);r.__removalCount=(e.__removalCount||0)+1,t.insertBefore(r,re(e))}}}return At(e),!0}return e instanceof w&&!function(e){let t=ae(e);t&&t.tagName||(t={namespaceURI:rt,tagName:"template"});const n=h(e.tagName),o=h(t.tagName);return!!at[e.namespaceURI]&&(e.namespaceURI===nt?t.namespaceURI===ot?"svg"===n:t.namespaceURI===tt?"svg"===n&&("annotation-xml"===o||ct[o]):Boolean(yt[n]):e.namespaceURI===tt?t.namespaceURI===ot?"math"===n:t.namespaceURI===nt?"math"===n&&st[o]:Boolean(Et[n]):e.namespaceURI===ot?!(t.namespaceURI===nt&&!st[o])&&!(t.namespaceURI===tt&&!ct[o])&&!Et[n]&&(ut[n]||!yt[n]):!("application/xhtml+xml"!==mt||!at[e.namespaceURI]))}(e)?(At(e),!0):"noscript"!==n&&"noembed"!==n&&"noframes"!==n||!b(/<\/no(script|embed|frames)/i,e.innerHTML)?(Ue&&e.nodeType===Q&&(t=e.textContent,u([he,ge,Te],(e=>{t=y(t,e," ")})),e.textContent!==t&&(f(o.removed,{element:e.cloneNode()}),e.textContent=t)),Rt(de.afterSanitizeElements,e,null),!1):(At(e),!0)},Ct=function(e,t,n){if(ve[t])return!1;if(Ye&&("id"===t||"name"===t)&&(n in r||n in ht))return!1;if(Le&&!ve[t]&&b(ye,t));else if(xe&&b(Ee,t));else if(ke.attributeCheck instanceof Function&&ke.attributeCheck(t,e));else if(!Re[t]||ve[t]){if(!(Ot(e)&&(Ce.tagNameCheck instanceof RegExp&&b(Ce.tagNameCheck,e)||Ce.tagNameCheck instanceof Function&&Ce.tagNameCheck(e))&&(Ce.attributeNameCheck instanceof RegExp&&b(Ce.attributeNameCheck,t)||Ce.attributeNameCheck instanceof Function&&Ce.attributeNameCheck(t,e))||"is"===t&&Ce.allowCustomizedBuiltInElements&&(Ce.tagNameCheck instanceof RegExp&&b(Ce.tagNameCheck,n)||Ce.tagNameCheck instanceof Function&&Ce.tagNameCheck(n))))return!1}else if(Qe[t]);else if(b(Se,y(n,_e,"")));else if("src"!==t&&"xlink:href"!==t&&"href"!==t||"script"===e||0!==E(n,"data:")||!Ze[e]){if(Ie&&!b(Ae,y(n,_e,"")));else if(n)return!1}else;return!0},Ot=function(e){return"annotation-xml"!==e&&T(e,be)},vt=function(e){Rt(de.beforeSanitizeAttributes,e,null);const{attributes:t}=e;if(!t||Nt(e))return;const n={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:Re,forceKeepAttr:void 0};let r=t.length;for(;r--;){const i=t[r],{name:a,namespaceURI:l,value:c}=i,s=ft(a),m=c;let f="value"===a?m:A(m);if(n.attrName=s,n.attrValue=f,n.keepAttr=!0,n.forceKeepAttr=void 0,Rt(de.uponSanitizeAttribute,e,n),f=n.attrValue,!je||"id"!==s&&"name"!==s||(_t(a,e),f="user-content-"+f),ze&&b(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,f)){_t(a,e);continue}if("attributename"===s&&T(f,"href")){_t(a,e);continue}if(n.forceKeepAttr)continue;if(!n.keepAttr){_t(a,e);continue}if(!Me&&b(/\/>/i,f)){_t(a,e);continue}Ue&&u([he,ge,Te],(e=>{f=y(f,e," ")}));const d=ft(e.nodeName);if(Ct(d,s,f)){if(le&&"object"==typeof j&&"function"==typeof j.getAttributeType)if(l);else switch(j.getAttributeType(d,s)){case"TrustedHTML":f=le.createHTML(f);break;case"TrustedScriptURL":f=le.createScriptURL(f)}if(f!==m)try{l?e.setAttributeNS(l,a,f):e.setAttribute(a,f),Nt(e)?At(e):p(o.removed)}catch(t){_t(a,e)}}else _t(a,e)}Rt(de.afterSanitizeAttributes,e,null)},kt=function e(t){let n=null;const o=St(t);for(Rt(de.beforeSanitizeShadowDOM,t,null);n=o.nextNode();)Rt(de.uponSanitizeShadowNode,n,null),wt(n),vt(n),n.content instanceof s&&e(n.content);Rt(de.afterSanitizeShadowDOM,t,null)};return o.sanitize=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=null,r=null,i=null,l=null;if(it=!e,it&&(e="\x3c!--\x3e"),"string"!=typeof e&&!Dt(e)){if("function"!=typeof e.toString)throw S("toString is not a function");if("string"!=typeof(e=e.toString()))throw S("dirty is not a string, aborting")}if(!o.isSupported)return e;if(Fe||Tt(t),o.removed=[],"string"==typeof e&&(qe=!1),qe){if(e.nodeName){const t=ft(e.nodeName);if(!Ne[t]||Oe[t])throw S("root node is forbidden and cannot be sanitized in-place")}}else if(e instanceof D)n=bt("\x3c!----\x3e"),r=n.ownerDocument.importNode(e,!0),r.nodeType===J&&"BODY"===r.nodeName||"HTML"===r.nodeName?n=r:n.appendChild(r);else{if(!Be&&!Ue&&!Pe&&-1===e.indexOf("<"))return le&&We?le.createHTML(e):e;if(n=bt(e),!n)return Be?null:We?ce:""}n&&He&&At(n.firstChild);const c=St(qe?e:n);for(;i=c.nextNode();)wt(i),vt(i),i.content instanceof s&&kt(i.content);if(qe)return e;if(Be){if(Ge)for(l=me.call(n.ownerDocument);n.firstChild;)l.appendChild(n.firstChild);else l=n;return(Re.shadowroot||Re.shadowrootmode)&&(l=fe.call(a,l,!0)),l}let m=Pe?n.outerHTML:n.innerHTML;return Pe&&Ne["!doctype"]&&n.ownerDocument&&n.ownerDocument.doctype&&n.ownerDocument.doctype.name&&b(K,n.ownerDocument.doctype.name)&&(m="<!DOCTYPE "+n.ownerDocument.doctype.name+">\n"+m),Ue&&u([he,ge,Te],(e=>{m=y(m,e," ")})),le&&We?le.createHTML(m):m},o.setConfig=function(){Tt(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}),Fe=!0},o.clearConfig=function(){dt=null,Fe=!1},o.isValidAttribute=function(e,t,n){dt||Tt({});const o=ft(e),r=ft(t);return Ct(o,r,n)},o.addHook=function(e,t){"function"==typeof t&&f(de[e],t)},o.removeHook=function(e,t){if(void 0!==t){const n=m(de[e],t);return-1===n?void 0:d(de[e],n,1)[0]}return p(de[e])},o.removeHooks=function(e){de[e]=[]},o.removeAllHooks=function(){de={afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},o}();return re}));
//# sourceMappingURL=purify.min.js.map

/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/

!function(e){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=e();else if("function"==typeof define&&define.amd)define([],e);else{("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).JSZip=e()}}(function(){return function s(a,o,h){function u(r,e){if(!o[r]){if(!a[r]){var t="function"==typeof require&&require;if(!e&&t)return t(r,!0);if(l)return l(r,!0);var n=new Error("Cannot find module '"+r+"'");throw n.code="MODULE_NOT_FOUND",n}var i=o[r]={exports:{}};a[r][0].call(i.exports,function(e){var t=a[r][1][e];return u(t||e)},i,i.exports,s,a,o,h)}return o[r].exports}for(var l="function"==typeof require&&require,e=0;e<h.length;e++)u(h[e]);return u}({1:[function(e,t,r){"use strict";var d=e("./utils"),c=e("./support"),p="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";r.encode=function(e){for(var t,r,n,i,s,a,o,h=[],u=0,l=e.length,f=l,c="string"!==d.getTypeOf(e);u<e.length;)f=l-u,n=c?(t=e[u++],r=u<l?e[u++]:0,u<l?e[u++]:0):(t=e.charCodeAt(u++),r=u<l?e.charCodeAt(u++):0,u<l?e.charCodeAt(u++):0),i=t>>2,s=(3&t)<<4|r>>4,a=1<f?(15&r)<<2|n>>6:64,o=2<f?63&n:64,h.push(p.charAt(i)+p.charAt(s)+p.charAt(a)+p.charAt(o));return h.join("")},r.decode=function(e){var t,r,n,i,s,a,o=0,h=0,u="data:";if(e.substr(0,u.length)===u)throw new Error("Invalid base64 input, it looks like a data url.");var l,f=3*(e=e.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(e.charAt(e.length-1)===p.charAt(64)&&f--,e.charAt(e.length-2)===p.charAt(64)&&f--,f%1!=0)throw new Error("Invalid base64 input, bad content length.");for(l=c.uint8array?new Uint8Array(0|f):new Array(0|f);o<e.length;)t=p.indexOf(e.charAt(o++))<<2|(i=p.indexOf(e.charAt(o++)))>>4,r=(15&i)<<4|(s=p.indexOf(e.charAt(o++)))>>2,n=(3&s)<<6|(a=p.indexOf(e.charAt(o++))),l[h++]=t,64!==s&&(l[h++]=r),64!==a&&(l[h++]=n);return l}},{"./support":30,"./utils":32}],2:[function(e,t,r){"use strict";var n=e("./external"),i=e("./stream/DataWorker"),s=e("./stream/Crc32Probe"),a=e("./stream/DataLengthProbe");function o(e,t,r,n,i){this.compressedSize=e,this.uncompressedSize=t,this.crc32=r,this.compression=n,this.compressedContent=i}o.prototype={getContentWorker:function(){var e=new i(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")),t=this;return e.on("end",function(){if(this.streamInfo.data_length!==t.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),e},getCompressedWorker:function(){return new i(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},o.createWorkerFrom=function(e,t,r){return e.pipe(new s).pipe(new a("uncompressedSize")).pipe(t.compressWorker(r)).pipe(new a("compressedSize")).withStreamInfo("compression",t)},t.exports=o},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,t,r){"use strict";var n=e("./stream/GenericWorker");r.STORE={magic:"\0\0",compressWorker:function(){return new n("STORE compression")},uncompressWorker:function(){return new n("STORE decompression")}},r.DEFLATE=e("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,t,r){"use strict";var n=e("./utils");var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t){return void 0!==e&&e.length?"string"!==n.getTypeOf(e)?function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}(0|t,e,e.length,0):function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t.charCodeAt(a))];return-1^e}(0|t,e,e.length,0):0}},{"./utils":32}],5:[function(e,t,r){"use strict";r.base64=!1,r.binary=!1,r.dir=!1,r.createFolders=!0,r.date=null,r.compression=null,r.compressionOptions=null,r.comment=null,r.unixPermissions=null,r.dosPermissions=null},{}],6:[function(e,t,r){"use strict";var n=null;n="undefined"!=typeof Promise?Promise:e("lie"),t.exports={Promise:n}},{lie:37}],7:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Uint32Array,i=e("pako"),s=e("./utils"),a=e("./stream/GenericWorker"),o=n?"uint8array":"array";function h(e,t){a.call(this,"FlateWorker/"+e),this._pako=null,this._pakoAction=e,this._pakoOptions=t,this.meta={}}r.magic="\b\0",s.inherits(h,a),h.prototype.processChunk=function(e){this.meta=e.meta,null===this._pako&&this._createPako(),this._pako.push(s.transformTo(o,e.data),!1)},h.prototype.flush=function(){a.prototype.flush.call(this),null===this._pako&&this._createPako(),this._pako.push([],!0)},h.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this._pako=null},h.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var t=this;this._pako.onData=function(e){t.push({data:e,meta:t.meta})}},r.compressWorker=function(e){return new h("Deflate",e)},r.uncompressWorker=function(){return new h("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,t,r){"use strict";function A(e,t){var r,n="";for(r=0;r<t;r++)n+=String.fromCharCode(255&e),e>>>=8;return n}function n(e,t,r,n,i,s){var a,o,h=e.file,u=e.compression,l=s!==O.utf8encode,f=I.transformTo("string",s(h.name)),c=I.transformTo("string",O.utf8encode(h.name)),d=h.comment,p=I.transformTo("string",s(d)),m=I.transformTo("string",O.utf8encode(d)),_=c.length!==h.name.length,g=m.length!==d.length,b="",v="",y="",w=h.dir,k=h.date,x={crc32:0,compressedSize:0,uncompressedSize:0};t&&!r||(x.crc32=e.crc32,x.compressedSize=e.compressedSize,x.uncompressedSize=e.uncompressedSize);var S=0;t&&(S|=8),l||!_&&!g||(S|=2048);var z=0,C=0;w&&(z|=16),"UNIX"===i?(C=798,z|=function(e,t){var r=e;return e||(r=t?16893:33204),(65535&r)<<16}(h.unixPermissions,w)):(C=20,z|=function(e){return 63&(e||0)}(h.dosPermissions)),a=k.getUTCHours(),a<<=6,a|=k.getUTCMinutes(),a<<=5,a|=k.getUTCSeconds()/2,o=k.getUTCFullYear()-1980,o<<=4,o|=k.getUTCMonth()+1,o<<=5,o|=k.getUTCDate(),_&&(v=A(1,1)+A(B(f),4)+c,b+="up"+A(v.length,2)+v),g&&(y=A(1,1)+A(B(p),4)+m,b+="uc"+A(y.length,2)+y);var E="";return E+="\n\0",E+=A(S,2),E+=u.magic,E+=A(a,2),E+=A(o,2),E+=A(x.crc32,4),E+=A(x.compressedSize,4),E+=A(x.uncompressedSize,4),E+=A(f.length,2),E+=A(b.length,2),{fileRecord:R.LOCAL_FILE_HEADER+E+f+b,dirRecord:R.CENTRAL_FILE_HEADER+A(C,2)+E+A(p.length,2)+"\0\0\0\0"+A(z,4)+A(n,4)+f+b+p}}var I=e("../utils"),i=e("../stream/GenericWorker"),O=e("../utf8"),B=e("../crc32"),R=e("../signature");function s(e,t,r,n){i.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=t,this.zipPlatform=r,this.encodeFileName=n,this.streamFiles=e,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}I.inherits(s,i),s.prototype.push=function(e){var t=e.meta.percent||0,r=this.entriesCount,n=this._sources.length;this.accumulate?this.contentBuffer.push(e):(this.bytesWritten+=e.data.length,i.prototype.push.call(this,{data:e.data,meta:{currentFile:this.currentFile,percent:r?(t+100*(r-n-1))/r:100}}))},s.prototype.openedSource=function(e){this.currentSourceOffset=this.bytesWritten,this.currentFile=e.file.name;var t=this.streamFiles&&!e.file.dir;if(t){var r=n(e,t,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:r.fileRecord,meta:{percent:0}})}else this.accumulate=!0},s.prototype.closedSource=function(e){this.accumulate=!1;var t=this.streamFiles&&!e.file.dir,r=n(e,t,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(r.dirRecord),t)this.push({data:function(e){return R.DATA_DESCRIPTOR+A(e.crc32,4)+A(e.compressedSize,4)+A(e.uncompressedSize,4)}(e),meta:{percent:100}});else for(this.push({data:r.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},s.prototype.flush=function(){for(var e=this.bytesWritten,t=0;t<this.dirRecords.length;t++)this.push({data:this.dirRecords[t],meta:{percent:100}});var r=this.bytesWritten-e,n=function(e,t,r,n,i){var s=I.transformTo("string",i(n));return R.CENTRAL_DIRECTORY_END+"\0\0\0\0"+A(e,2)+A(e,2)+A(t,4)+A(r,4)+A(s.length,2)+s}(this.dirRecords.length,r,e,this.zipComment,this.encodeFileName);this.push({data:n,meta:{percent:100}})},s.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},s.prototype.registerPrevious=function(e){this._sources.push(e);var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.closedSource(t.previous.streamInfo),t._sources.length?t.prepareNextSource():t.end()}),e.on("error",function(e){t.error(e)}),this},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},s.prototype.error=function(e){var t=this._sources;if(!i.prototype.error.call(this,e))return!1;for(var r=0;r<t.length;r++)try{t[r].error(e)}catch(e){}return!0},s.prototype.lock=function(){i.prototype.lock.call(this);for(var e=this._sources,t=0;t<e.length;t++)e[t].lock()},t.exports=s},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,t,r){"use strict";var u=e("../compressions"),n=e("./ZipFileWorker");r.generateWorker=function(e,a,t){var o=new n(a.streamFiles,t,a.platform,a.encodeFileName),h=0;try{e.forEach(function(e,t){h++;var r=function(e,t){var r=e||t,n=u[r];if(!n)throw new Error(r+" is not a valid compression method !");return n}(t.options.compression,a.compression),n=t.options.compressionOptions||a.compressionOptions||{},i=t.dir,s=t.date;t._compressWorker(r,n).withStreamInfo("file",{name:e,dir:i,date:s,comment:t.comment||"",unixPermissions:t.unixPermissions,dosPermissions:t.dosPermissions}).pipe(o)}),o.entriesCount=h}catch(e){o.error(e)}return o}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,t,r){"use strict";function n(){if(!(this instanceof n))return new n;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var e=new n;for(var t in this)"function"!=typeof this[t]&&(e[t]=this[t]);return e}}(n.prototype=e("./object")).loadAsync=e("./load"),n.support=e("./support"),n.defaults=e("./defaults"),n.version="3.10.1",n.loadAsync=function(e,t){return(new n).loadAsync(e,t)},n.external=e("./external"),t.exports=n},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,t,r){"use strict";var u=e("./utils"),i=e("./external"),n=e("./utf8"),s=e("./zipEntries"),a=e("./stream/Crc32Probe"),l=e("./nodejsUtils");function f(n){return new i.Promise(function(e,t){var r=n.decompressed.getContentWorker().pipe(new a);r.on("error",function(e){t(e)}).on("end",function(){r.streamInfo.crc32!==n.decompressed.crc32?t(new Error("Corrupted zip : CRC32 mismatch")):e()}).resume()})}t.exports=function(e,o){var h=this;return o=u.extend(o||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:n.utf8decode}),l.isNode&&l.isStream(e)?i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):u.prepareContent("the loaded zip file",e,!0,o.optimizedBinaryString,o.base64).then(function(e){var t=new s(o);return t.load(e),t}).then(function(e){var t=[i.Promise.resolve(e)],r=e.files;if(o.checkCRC32)for(var n=0;n<r.length;n++)t.push(f(r[n]));return i.Promise.all(t)}).then(function(e){for(var t=e.shift(),r=t.files,n=0;n<r.length;n++){var i=r[n],s=i.fileNameStr,a=u.resolve(i.fileNameStr);h.file(a,i.decompressed,{binary:!0,optimizedBinaryString:!0,date:i.date,dir:i.dir,comment:i.fileCommentStr.length?i.fileCommentStr:null,unixPermissions:i.unixPermissions,dosPermissions:i.dosPermissions,createFolders:o.createFolders}),i.dir||(h.file(a).unsafeOriginalName=s)}return t.zipComment.length&&(h.comment=t.zipComment),h})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../stream/GenericWorker");function s(e,t){i.call(this,"Nodejs stream input adapter for "+e),this._upstreamEnded=!1,this._bindStream(t)}n.inherits(s,i),s.prototype._bindStream=function(e){var t=this;(this._stream=e).pause(),e.on("data",function(e){t.push({data:e,meta:{percent:0}})}).on("error",function(e){t.isPaused?this.generatedError=e:t.error(e)}).on("end",function(){t.isPaused?t._upstreamEnded=!0:t.end()})},s.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,t,r){"use strict";var i=e("readable-stream").Readable;function n(e,t,r){i.call(this,t),this._helper=e;var n=this;e.on("data",function(e,t){n.push(e)||n._helper.pause(),r&&r(t)}).on("error",function(e){n.emit("error",e)}).on("end",function(){n.push(null)})}e("../utils").inherits(n,i),n.prototype._read=function(){this._helper.resume()},t.exports=n},{"../utils":32,"readable-stream":16}],14:[function(e,t,r){"use strict";t.exports={isNode:"undefined"!=typeof Buffer,newBufferFrom:function(e,t){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,t);if("number"==typeof e)throw new Error('The "data" argument must not be a number');return new Buffer(e,t)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var t=new Buffer(e);return t.fill(0),t},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&"function"==typeof e.on&&"function"==typeof e.pause&&"function"==typeof e.resume}}},{}],15:[function(e,t,r){"use strict";function s(e,t,r){var n,i=u.getTypeOf(t),s=u.extend(r||{},f);s.date=s.date||new Date,null!==s.compression&&(s.compression=s.compression.toUpperCase()),"string"==typeof s.unixPermissions&&(s.unixPermissions=parseInt(s.unixPermissions,8)),s.unixPermissions&&16384&s.unixPermissions&&(s.dir=!0),s.dosPermissions&&16&s.dosPermissions&&(s.dir=!0),s.dir&&(e=g(e)),s.createFolders&&(n=_(e))&&b.call(this,n,!0);var a="string"===i&&!1===s.binary&&!1===s.base64;r&&void 0!==r.binary||(s.binary=!a),(t instanceof c&&0===t.uncompressedSize||s.dir||!t||0===t.length)&&(s.base64=!1,s.binary=!0,t="",s.compression="STORE",i="string");var o=null;o=t instanceof c||t instanceof l?t:p.isNode&&p.isStream(t)?new m(e,t):u.prepareContent(e,t,s.binary,s.optimizedBinaryString,s.base64);var h=new d(e,o,s);this.files[e]=h}var i=e("./utf8"),u=e("./utils"),l=e("./stream/GenericWorker"),a=e("./stream/StreamHelper"),f=e("./defaults"),c=e("./compressedObject"),d=e("./zipObject"),o=e("./generate"),p=e("./nodejsUtils"),m=e("./nodejs/NodejsStreamInputAdapter"),_=function(e){"/"===e.slice(-1)&&(e=e.substring(0,e.length-1));var t=e.lastIndexOf("/");return 0<t?e.substring(0,t):""},g=function(e){return"/"!==e.slice(-1)&&(e+="/"),e},b=function(e,t){return t=void 0!==t?t:f.createFolders,e=g(e),this.files[e]||s.call(this,e,null,{dir:!0,createFolders:t}),this.files[e]};function h(e){return"[object RegExp]"===Object.prototype.toString.call(e)}var n={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(e){var t,r,n;for(t in this.files)n=this.files[t],(r=t.slice(this.root.length,t.length))&&t.slice(0,this.root.length)===this.root&&e(r,n)},filter:function(r){var n=[];return this.forEach(function(e,t){r(e,t)&&n.push(t)}),n},file:function(e,t,r){if(1!==arguments.length)return e=this.root+e,s.call(this,e,t,r),this;if(h(e)){var n=e;return this.filter(function(e,t){return!t.dir&&n.test(e)})}var i=this.files[this.root+e];return i&&!i.dir?i:null},folder:function(r){if(!r)return this;if(h(r))return this.filter(function(e,t){return t.dir&&r.test(e)});var e=this.root+r,t=b.call(this,e),n=this.clone();return n.root=t.name,n},remove:function(r){r=this.root+r;var e=this.files[r];if(e||("/"!==r.slice(-1)&&(r+="/"),e=this.files[r]),e&&!e.dir)delete this.files[r];else for(var t=this.filter(function(e,t){return t.name.slice(0,r.length)===r}),n=0;n<t.length;n++)delete this.files[t[n].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(e){var t,r={};try{if((r=u.extend(e||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:i.utf8encode})).type=r.type.toLowerCase(),r.compression=r.compression.toUpperCase(),"binarystring"===r.type&&(r.type="string"),!r.type)throw new Error("No output type specified.");u.checkSupport(r.type),"darwin"!==r.platform&&"freebsd"!==r.platform&&"linux"!==r.platform&&"sunos"!==r.platform||(r.platform="UNIX"),"win32"===r.platform&&(r.platform="DOS");var n=r.comment||this.comment||"";t=o.generateWorker(this,r,n)}catch(e){(t=new l("error")).error(e)}return new a(t,r.type||"string",r.mimeType)},generateAsync:function(e,t){return this.generateInternalStream(e).accumulate(t)},generateNodeStream:function(e,t){return(e=e||{}).type||(e.type="nodebuffer"),this.generateInternalStream(e).toNodejsStream(t)}};t.exports=n},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,t,r){"use strict";t.exports=e("stream")},{stream:void 0}],17:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e);for(var t=0;t<this.data.length;t++)e[t]=255&e[t]}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data[this.zero+e]},i.prototype.lastIndexOfSignature=function(e){for(var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.length-4;0<=s;--s)if(this.data[s]===t&&this.data[s+1]===r&&this.data[s+2]===n&&this.data[s+3]===i)return s-this.zero;return-1},i.prototype.readAndCheckSignature=function(e){var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.readData(4);return t===s[0]&&r===s[1]&&n===s[2]&&i===s[3]},i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return[];var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,t,r){"use strict";var n=e("../utils");function i(e){this.data=e,this.length=e.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(e){this.checkIndex(this.index+e)},checkIndex:function(e){if(this.length<this.zero+e||e<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+e+"). Corrupted zip ?")},setIndex:function(e){this.checkIndex(e),this.index=e},skip:function(e){this.setIndex(this.index+e)},byteAt:function(){},readInt:function(e){var t,r=0;for(this.checkOffset(e),t=this.index+e-1;t>=this.index;t--)r=(r<<8)+this.byteAt(t);return this.index+=e,r},readString:function(e){return n.transformTo("string",this.readData(e))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var e=this.readInt(4);return new Date(Date.UTC(1980+(e>>25&127),(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(31&e)<<1))}},t.exports=i},{"../utils":32}],19:[function(e,t,r){"use strict";var n=e("./Uint8ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data.charCodeAt(this.zero+e)},i.prototype.lastIndexOfSignature=function(e){return this.data.lastIndexOf(e)-this.zero},i.prototype.readAndCheckSignature=function(e){return e===this.readData(4)},i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,t,r){"use strict";var n=e("./ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return new Uint8Array(0);var t=this.data.subarray(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../support"),s=e("./ArrayReader"),a=e("./StringReader"),o=e("./NodeBufferReader"),h=e("./Uint8ArrayReader");t.exports=function(e){var t=n.getTypeOf(e);return n.checkSupport(t),"string"!==t||i.uint8array?"nodebuffer"===t?new o(e):i.uint8array?new h(n.transformTo("uint8array",e)):new s(n.transformTo("array",e)):new a(e)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,t,r){"use strict";r.LOCAL_FILE_HEADER="PK",r.CENTRAL_FILE_HEADER="PK",r.CENTRAL_DIRECTORY_END="PK",r.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK",r.ZIP64_CENTRAL_DIRECTORY_END="PK",r.DATA_DESCRIPTOR="PK\b"},{}],24:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../utils");function s(e){n.call(this,"ConvertWorker to "+e),this.destType=e}i.inherits(s,n),s.prototype.processChunk=function(e){this.push({data:i.transformTo(this.destType,e.data),meta:e.meta})},t.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../crc32");function s(){n.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}e("../utils").inherits(s,n),s.prototype.processChunk=function(e){this.streamInfo.crc32=i(e.data,this.streamInfo.crc32||0),this.push(e)},t.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataLengthProbe for "+e),this.propName=e,this.withStreamInfo(e,0)}n.inherits(s,i),s.prototype.processChunk=function(e){if(e){var t=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=t+e.data.length}i.prototype.processChunk.call(this,e)},t.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataWorker");var t=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,e.then(function(e){t.dataIsReady=!0,t.data=e,t.max=e&&e.length||0,t.type=n.getTypeOf(e),t.isPaused||t._tickAndRepeat()},function(e){t.error(e)})}n.inherits(s,i),s.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,n.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(n.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var e=null,t=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":e=this.data.substring(this.index,t);break;case"uint8array":e=this.data.subarray(this.index,t);break;case"array":case"nodebuffer":e=this.data.slice(this.index,t)}return this.index=t,this.push({data:e,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(e,t,r){"use strict";function n(e){this.name=e||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}n.prototype={push:function(e){this.emit("data",e)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(e){this.emit("error",e)}return!0},error:function(e){return!this.isFinished&&(this.isPaused?this.generatedError=e:(this.isFinished=!0,this.emit("error",e),this.previous&&this.previous.error(e),this.cleanUp()),!0)},on:function(e,t){return this._listeners[e].push(t),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(e,t){if(this._listeners[e])for(var r=0;r<this._listeners[e].length;r++)this._listeners[e][r].call(this,t)},pipe:function(e){return e.registerPrevious(this)},registerPrevious:function(e){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=e.streamInfo,this.mergeStreamInfo(),this.previous=e;var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.end()}),e.on("error",function(e){t.error(e)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var e=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),e=!0),this.previous&&this.previous.resume(),!e},flush:function(){},processChunk:function(e){this.push(e)},withStreamInfo:function(e,t){return this.extraStreamInfo[e]=t,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var e in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,e)&&(this.streamInfo[e]=this.extraStreamInfo[e])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var e="Worker "+this.name;return this.previous?this.previous+" -> "+e:e}},t.exports=n},{}],29:[function(e,t,r){"use strict";var h=e("../utils"),i=e("./ConvertWorker"),s=e("./GenericWorker"),u=e("../base64"),n=e("../support"),a=e("../external"),o=null;if(n.nodestream)try{o=e("../nodejs/NodejsStreamOutputAdapter")}catch(e){}function l(e,o){return new a.Promise(function(t,r){var n=[],i=e._internalType,s=e._outputType,a=e._mimeType;e.on("data",function(e,t){n.push(e),o&&o(t)}).on("error",function(e){n=[],r(e)}).on("end",function(){try{var e=function(e,t,r){switch(e){case"blob":return h.newBlob(h.transformTo("arraybuffer",t),r);case"base64":return u.encode(t);default:return h.transformTo(e,t)}}(s,function(e,t){var r,n=0,i=null,s=0;for(r=0;r<t.length;r++)s+=t[r].length;switch(e){case"string":return t.join("");case"array":return Array.prototype.concat.apply([],t);case"uint8array":for(i=new Uint8Array(s),r=0;r<t.length;r++)i.set(t[r],n),n+=t[r].length;return i;case"nodebuffer":return Buffer.concat(t);default:throw new Error("concat : unsupported type '"+e+"'")}}(i,n),a);t(e)}catch(e){r(e)}n=[]}).resume()})}function f(e,t,r){var n=t;switch(t){case"blob":case"arraybuffer":n="uint8array";break;case"base64":n="string"}try{this._internalType=n,this._outputType=t,this._mimeType=r,h.checkSupport(n),this._worker=e.pipe(new i(n)),e.lock()}catch(e){this._worker=new s("error"),this._worker.error(e)}}f.prototype={accumulate:function(e){return l(this,e)},on:function(e,t){var r=this;return"data"===e?this._worker.on(e,function(e){t.call(r,e.data,e.meta)}):this._worker.on(e,function(){h.delay(t,arguments,r)}),this},resume:function(){return h.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(e){if(h.checkSupport("nodestream"),"nodebuffer"!==this._outputType)throw new Error(this._outputType+" is not supported by this method");return new o(this,{objectMode:"nodebuffer"!==this._outputType},e)}},t.exports=f},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,t,r){"use strict";if(r.base64=!0,r.array=!0,r.string=!0,r.arraybuffer="undefined"!=typeof ArrayBuffer&&"undefined"!=typeof Uint8Array,r.nodebuffer="undefined"!=typeof Buffer,r.uint8array="undefined"!=typeof Uint8Array,"undefined"==typeof ArrayBuffer)r.blob=!1;else{var n=new ArrayBuffer(0);try{r.blob=0===new Blob([n],{type:"application/zip"}).size}catch(e){try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(n),r.blob=0===i.getBlob("application/zip").size}catch(e){r.blob=!1}}}try{r.nodestream=!!e("readable-stream").Readable}catch(e){r.nodestream=!1}},{"readable-stream":16}],31:[function(e,t,s){"use strict";for(var o=e("./utils"),h=e("./support"),r=e("./nodejsUtils"),n=e("./stream/GenericWorker"),u=new Array(256),i=0;i<256;i++)u[i]=252<=i?6:248<=i?5:240<=i?4:224<=i?3:192<=i?2:1;u[254]=u[254]=1;function a(){n.call(this,"utf-8 decode"),this.leftOver=null}function l(){n.call(this,"utf-8 encode")}s.utf8encode=function(e){return h.nodebuffer?r.newBufferFrom(e,"utf-8"):function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=h.uint8array?new Uint8Array(o):new Array(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t}(e)},s.utf8decode=function(e){return h.nodebuffer?o.transformTo("nodebuffer",e).toString("utf-8"):function(e){var t,r,n,i,s=e.length,a=new Array(2*s);for(t=r=0;t<s;)if((n=e[t++])<128)a[r++]=n;else if(4<(i=u[n]))a[r++]=65533,t+=i-1;else{for(n&=2===i?31:3===i?15:7;1<i&&t<s;)n=n<<6|63&e[t++],i--;1<i?a[r++]=65533:n<65536?a[r++]=n:(n-=65536,a[r++]=55296|n>>10&1023,a[r++]=56320|1023&n)}return a.length!==r&&(a.subarray?a=a.subarray(0,r):a.length=r),o.applyFromCharCode(a)}(e=o.transformTo(h.uint8array?"uint8array":"array",e))},o.inherits(a,n),a.prototype.processChunk=function(e){var t=o.transformTo(h.uint8array?"uint8array":"array",e.data);if(this.leftOver&&this.leftOver.length){if(h.uint8array){var r=t;(t=new Uint8Array(r.length+this.leftOver.length)).set(this.leftOver,0),t.set(r,this.leftOver.length)}else t=this.leftOver.concat(t);this.leftOver=null}var n=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}(t),i=t;n!==t.length&&(h.uint8array?(i=t.subarray(0,n),this.leftOver=t.subarray(n,t.length)):(i=t.slice(0,n),this.leftOver=t.slice(n,t.length))),this.push({data:s.utf8decode(i),meta:e.meta})},a.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:s.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},s.Utf8DecodeWorker=a,o.inherits(l,n),l.prototype.processChunk=function(e){this.push({data:s.utf8encode(e.data),meta:e.meta})},s.Utf8EncodeWorker=l},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,t,a){"use strict";var o=e("./support"),h=e("./base64"),r=e("./nodejsUtils"),u=e("./external");function n(e){return e}function l(e,t){for(var r=0;r<e.length;++r)t[r]=255&e.charCodeAt(r);return t}e("setimmediate"),a.newBlob=function(t,r){a.checkSupport("blob");try{return new Blob([t],{type:r})}catch(e){try{var n=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return n.append(t),n.getBlob(r)}catch(e){throw new Error("Bug : can't construct the Blob.")}}};var i={stringifyByChunk:function(e,t,r){var n=[],i=0,s=e.length;if(s<=r)return String.fromCharCode.apply(null,e);for(;i<s;)"array"===t||"nodebuffer"===t?n.push(String.fromCharCode.apply(null,e.slice(i,Math.min(i+r,s)))):n.push(String.fromCharCode.apply(null,e.subarray(i,Math.min(i+r,s)))),i+=r;return n.join("")},stringifyByChar:function(e){for(var t="",r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return t},applyCanBeUsed:{uint8array:function(){try{return o.uint8array&&1===String.fromCharCode.apply(null,new Uint8Array(1)).length}catch(e){return!1}}(),nodebuffer:function(){try{return o.nodebuffer&&1===String.fromCharCode.apply(null,r.allocBuffer(1)).length}catch(e){return!1}}()}};function s(e){var t=65536,r=a.getTypeOf(e),n=!0;if("uint8array"===r?n=i.applyCanBeUsed.uint8array:"nodebuffer"===r&&(n=i.applyCanBeUsed.nodebuffer),n)for(;1<t;)try{return i.stringifyByChunk(e,r,t)}catch(e){t=Math.floor(t/2)}return i.stringifyByChar(e)}function f(e,t){for(var r=0;r<e.length;r++)t[r]=e[r];return t}a.applyFromCharCode=s;var c={};c.string={string:n,array:function(e){return l(e,new Array(e.length))},arraybuffer:function(e){return c.string.uint8array(e).buffer},uint8array:function(e){return l(e,new Uint8Array(e.length))},nodebuffer:function(e){return l(e,r.allocBuffer(e.length))}},c.array={string:s,array:n,arraybuffer:function(e){return new Uint8Array(e).buffer},uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(e)}},c.arraybuffer={string:function(e){return s(new Uint8Array(e))},array:function(e){return f(new Uint8Array(e),new Array(e.byteLength))},arraybuffer:n,uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(new Uint8Array(e))}},c.uint8array={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return e.buffer},uint8array:n,nodebuffer:function(e){return r.newBufferFrom(e)}},c.nodebuffer={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return c.nodebuffer.uint8array(e).buffer},uint8array:function(e){return f(e,new Uint8Array(e.length))},nodebuffer:n},a.transformTo=function(e,t){if(t=t||"",!e)return t;a.checkSupport(e);var r=a.getTypeOf(t);return c[r][e](t)},a.resolve=function(e){for(var t=e.split("/"),r=[],n=0;n<t.length;n++){var i=t[n];"."===i||""===i&&0!==n&&n!==t.length-1||(".."===i?r.pop():r.push(i))}return r.join("/")},a.getTypeOf=function(e){return"string"==typeof e?"string":"[object Array]"===Object.prototype.toString.call(e)?"array":o.nodebuffer&&r.isBuffer(e)?"nodebuffer":o.uint8array&&e instanceof Uint8Array?"uint8array":o.arraybuffer&&e instanceof ArrayBuffer?"arraybuffer":void 0},a.checkSupport=function(e){if(!o[e.toLowerCase()])throw new Error(e+" is not supported by this platform")},a.MAX_VALUE_16BITS=65535,a.MAX_VALUE_32BITS=-1,a.pretty=function(e){var t,r,n="";for(r=0;r<(e||"").length;r++)n+="\\x"+((t=e.charCodeAt(r))<16?"0":"")+t.toString(16).toUpperCase();return n},a.delay=function(e,t,r){setImmediate(function(){e.apply(r||null,t||[])})},a.inherits=function(e,t){function r(){}r.prototype=t.prototype,e.prototype=new r},a.extend=function(){var e,t,r={};for(e=0;e<arguments.length;e++)for(t in arguments[e])Object.prototype.hasOwnProperty.call(arguments[e],t)&&void 0===r[t]&&(r[t]=arguments[e][t]);return r},a.prepareContent=function(r,e,n,i,s){return u.Promise.resolve(e).then(function(n){return o.blob&&(n instanceof Blob||-1!==["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(n)))&&"undefined"!=typeof FileReader?new u.Promise(function(t,r){var e=new FileReader;e.onload=function(e){t(e.target.result)},e.onerror=function(e){r(e.target.error)},e.readAsArrayBuffer(n)}):n}).then(function(e){var t=a.getTypeOf(e);return t?("arraybuffer"===t?e=a.transformTo("uint8array",e):"string"===t&&(s?e=h.decode(e):n&&!0!==i&&(e=function(e){return l(e,o.uint8array?new Uint8Array(e.length):new Array(e.length))}(e))),e):u.Promise.reject(new Error("Can't read the data of '"+r+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),i=e("./utils"),s=e("./signature"),a=e("./zipEntry"),o=e("./support");function h(e){this.files=[],this.loadOptions=e}h.prototype={checkSignature:function(e){if(!this.reader.readAndCheckSignature(e)){this.reader.index-=4;var t=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+i.pretty(t)+", expected "+i.pretty(e)+")")}},isSignature:function(e,t){var r=this.reader.index;this.reader.setIndex(e);var n=this.reader.readString(4)===t;return this.reader.setIndex(r),n},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var e=this.reader.readData(this.zipCommentLength),t=o.uint8array?"uint8array":"array",r=i.transformTo(t,e);this.zipComment=this.loadOptions.decodeFileName(r)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var e,t,r,n=this.zip64EndOfCentralSize-44;0<n;)e=this.reader.readInt(2),t=this.reader.readInt(4),r=this.reader.readData(t),this.zip64ExtensibleData[e]={id:e,length:t,value:r}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var e,t;for(e=0;e<this.files.length;e++)t=this.files[e],this.reader.setIndex(t.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),t.readLocalPart(this.reader),t.handleUTF8(),t.processAttributes()},readCentralDir:function(){var e;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(e=new a({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(e);if(this.centralDirRecords!==this.files.length&&0!==this.centralDirRecords&&0===this.files.length)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var e=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(e<0)throw!this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html"):new Error("Corrupted zip: can't find end of central directory");this.reader.setIndex(e);var t=e;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(e=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(e),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var r=this.centralDirOffset+this.centralDirSize;this.zip64&&(r+=20,r+=12+this.zip64EndOfCentralSize);var n=t-r;if(0<n)this.isSignature(t,s.CENTRAL_FILE_HEADER)||(this.reader.zero=n);else if(n<0)throw new Error("Corrupted zip: missing "+Math.abs(n)+" bytes.")},prepareReader:function(e){this.reader=n(e)},load:function(e){this.prepareReader(e),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=h},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),s=e("./utils"),i=e("./compressedObject"),a=e("./crc32"),o=e("./utf8"),h=e("./compressions"),u=e("./support");function l(e,t){this.options=e,this.loadOptions=t}l.prototype={isEncrypted:function(){return 1==(1&this.bitFlag)},useUTF8:function(){return 2048==(2048&this.bitFlag)},readLocalPart:function(e){var t,r;if(e.skip(22),this.fileNameLength=e.readInt(2),r=e.readInt(2),this.fileName=e.readData(this.fileNameLength),e.skip(r),-1===this.compressedSize||-1===this.uncompressedSize)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if(null===(t=function(e){for(var t in h)if(Object.prototype.hasOwnProperty.call(h,t)&&h[t].magic===e)return h[t];return null}(this.compressionMethod)))throw new Error("Corrupted zip : compression "+s.pretty(this.compressionMethod)+" unknown (inner file : "+s.transformTo("string",this.fileName)+")");this.decompressed=new i(this.compressedSize,this.uncompressedSize,this.crc32,t,e.readData(this.compressedSize))},readCentralPart:function(e){this.versionMadeBy=e.readInt(2),e.skip(2),this.bitFlag=e.readInt(2),this.compressionMethod=e.readString(2),this.date=e.readDate(),this.crc32=e.readInt(4),this.compressedSize=e.readInt(4),this.uncompressedSize=e.readInt(4);var t=e.readInt(2);if(this.extraFieldsLength=e.readInt(2),this.fileCommentLength=e.readInt(2),this.diskNumberStart=e.readInt(2),this.internalFileAttributes=e.readInt(2),this.externalFileAttributes=e.readInt(4),this.localHeaderOffset=e.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");e.skip(t),this.readExtraFields(e),this.parseZIP64ExtraField(e),this.fileComment=e.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var e=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),0==e&&(this.dosPermissions=63&this.externalFileAttributes),3==e&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||"/"!==this.fileNameStr.slice(-1)||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var e=n(this.extraFields[1].value);this.uncompressedSize===s.MAX_VALUE_32BITS&&(this.uncompressedSize=e.readInt(8)),this.compressedSize===s.MAX_VALUE_32BITS&&(this.compressedSize=e.readInt(8)),this.localHeaderOffset===s.MAX_VALUE_32BITS&&(this.localHeaderOffset=e.readInt(8)),this.diskNumberStart===s.MAX_VALUE_32BITS&&(this.diskNumberStart=e.readInt(4))}},readExtraFields:function(e){var t,r,n,i=e.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});e.index+4<i;)t=e.readInt(2),r=e.readInt(2),n=e.readData(r),this.extraFields[t]={id:t,length:r,value:n};e.setIndex(i)},handleUTF8:function(){var e=u.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=o.utf8decode(this.fileName),this.fileCommentStr=o.utf8decode(this.fileComment);else{var t=this.findExtraFieldUnicodePath();if(null!==t)this.fileNameStr=t;else{var r=s.transformTo(e,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(r)}var n=this.findExtraFieldUnicodeComment();if(null!==n)this.fileCommentStr=n;else{var i=s.transformTo(e,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(i)}}},findExtraFieldUnicodePath:function(){var e=this.extraFields[28789];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileName)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null},findExtraFieldUnicodeComment:function(){var e=this.extraFields[25461];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileComment)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null}},t.exports=l},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,t,r){"use strict";function n(e,t,r){this.name=e,this.dir=r.dir,this.date=r.date,this.comment=r.comment,this.unixPermissions=r.unixPermissions,this.dosPermissions=r.dosPermissions,this._data=t,this._dataBinary=r.binary,this.options={compression:r.compression,compressionOptions:r.compressionOptions}}var s=e("./stream/StreamHelper"),i=e("./stream/DataWorker"),a=e("./utf8"),o=e("./compressedObject"),h=e("./stream/GenericWorker");n.prototype={internalStream:function(e){var t=null,r="string";try{if(!e)throw new Error("No output type specified.");var n="string"===(r=e.toLowerCase())||"text"===r;"binarystring"!==r&&"text"!==r||(r="string"),t=this._decompressWorker();var i=!this._dataBinary;i&&!n&&(t=t.pipe(new a.Utf8EncodeWorker)),!i&&n&&(t=t.pipe(new a.Utf8DecodeWorker))}catch(e){(t=new h("error")).error(e)}return new s(t,r,"")},async:function(e,t){return this.internalStream(e).accumulate(t)},nodeStream:function(e,t){return this.internalStream(e||"nodebuffer").toNodejsStream(t)},_compressWorker:function(e,t){if(this._data instanceof o&&this._data.compression.magic===e.magic)return this._data.getCompressedWorker();var r=this._decompressWorker();return this._dataBinary||(r=r.pipe(new a.Utf8EncodeWorker)),o.createWorkerFrom(r,e,t)},_decompressWorker:function(){return this._data instanceof o?this._data.getContentWorker():this._data instanceof h?this._data:new i(this._data)}};for(var u=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],l=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},f=0;f<u.length;f++)n.prototype[u[f]]=l;t.exports=n},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,l,t){(function(t){"use strict";var r,n,e=t.MutationObserver||t.WebKitMutationObserver;if(e){var i=0,s=new e(u),a=t.document.createTextNode("");s.observe(a,{characterData:!0}),r=function(){a.data=i=++i%2}}else if(t.setImmediate||void 0===t.MessageChannel)r="document"in t&&"onreadystatechange"in t.document.createElement("script")?function(){var e=t.document.createElement("script");e.onreadystatechange=function(){u(),e.onreadystatechange=null,e.parentNode.removeChild(e),e=null},t.document.documentElement.appendChild(e)}:function(){setTimeout(u,0)};else{var o=new t.MessageChannel;o.port1.onmessage=u,r=function(){o.port2.postMessage(0)}}var h=[];function u(){var e,t;n=!0;for(var r=h.length;r;){for(t=h,h=[],e=-1;++e<r;)t[e]();r=h.length}n=!1}l.exports=function(e){1!==h.push(e)||n||r()}}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}],37:[function(e,t,r){"use strict";var i=e("immediate");function u(){}var l={},s=["REJECTED"],a=["FULFILLED"],n=["PENDING"];function o(e){if("function"!=typeof e)throw new TypeError("resolver must be a function");this.state=n,this.queue=[],this.outcome=void 0,e!==u&&d(this,e)}function h(e,t,r){this.promise=e,"function"==typeof t&&(this.onFulfilled=t,this.callFulfilled=this.otherCallFulfilled),"function"==typeof r&&(this.onRejected=r,this.callRejected=this.otherCallRejected)}function f(t,r,n){i(function(){var e;try{e=r(n)}catch(e){return l.reject(t,e)}e===t?l.reject(t,new TypeError("Cannot resolve promise with itself")):l.resolve(t,e)})}function c(e){var t=e&&e.then;if(e&&("object"==typeof e||"function"==typeof e)&&"function"==typeof t)return function(){t.apply(e,arguments)}}function d(t,e){var r=!1;function n(e){r||(r=!0,l.reject(t,e))}function i(e){r||(r=!0,l.resolve(t,e))}var s=p(function(){e(i,n)});"error"===s.status&&n(s.value)}function p(e,t){var r={};try{r.value=e(t),r.status="success"}catch(e){r.status="error",r.value=e}return r}(t.exports=o).prototype.finally=function(t){if("function"!=typeof t)return this;var r=this.constructor;return this.then(function(e){return r.resolve(t()).then(function(){return e})},function(e){return r.resolve(t()).then(function(){throw e})})},o.prototype.catch=function(e){return this.then(null,e)},o.prototype.then=function(e,t){if("function"!=typeof e&&this.state===a||"function"!=typeof t&&this.state===s)return this;var r=new this.constructor(u);this.state!==n?f(r,this.state===a?e:t,this.outcome):this.queue.push(new h(r,e,t));return r},h.prototype.callFulfilled=function(e){l.resolve(this.promise,e)},h.prototype.otherCallFulfilled=function(e){f(this.promise,this.onFulfilled,e)},h.prototype.callRejected=function(e){l.reject(this.promise,e)},h.prototype.otherCallRejected=function(e){f(this.promise,this.onRejected,e)},l.resolve=function(e,t){var r=p(c,t);if("error"===r.status)return l.reject(e,r.value);var n=r.value;if(n)d(e,n);else{e.state=a,e.outcome=t;for(var i=-1,s=e.queue.length;++i<s;)e.queue[i].callFulfilled(t)}return e},l.reject=function(e,t){e.state=s,e.outcome=t;for(var r=-1,n=e.queue.length;++r<n;)e.queue[r].callRejected(t);return e},o.resolve=function(e){if(e instanceof this)return e;return l.resolve(new this(u),e)},o.reject=function(e){var t=new this(u);return l.reject(t,e)},o.all=function(e){var r=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var n=e.length,i=!1;if(!n)return this.resolve([]);var s=new Array(n),a=0,t=-1,o=new this(u);for(;++t<n;)h(e[t],t);return o;function h(e,t){r.resolve(e).then(function(e){s[t]=e,++a!==n||i||(i=!0,l.resolve(o,s))},function(e){i||(i=!0,l.reject(o,e))})}},o.race=function(e){var t=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var r=e.length,n=!1;if(!r)return this.resolve([]);var i=-1,s=new this(u);for(;++i<r;)a=e[i],t.resolve(a).then(function(e){n||(n=!0,l.resolve(s,e))},function(e){n||(n=!0,l.reject(s,e))});var a;return s}},{immediate:36}],38:[function(e,t,r){"use strict";var n={};(0,e("./lib/utils/common").assign)(n,e("./lib/deflate"),e("./lib/inflate"),e("./lib/zlib/constants")),t.exports=n},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,t,r){"use strict";var a=e("./zlib/deflate"),o=e("./utils/common"),h=e("./utils/strings"),i=e("./zlib/messages"),s=e("./zlib/zstream"),u=Object.prototype.toString,l=0,f=-1,c=0,d=8;function p(e){if(!(this instanceof p))return new p(e);this.options=o.assign({level:f,method:d,chunkSize:16384,windowBits:15,memLevel:8,strategy:c,to:""},e||{});var t=this.options;t.raw&&0<t.windowBits?t.windowBits=-t.windowBits:t.gzip&&0<t.windowBits&&t.windowBits<16&&(t.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new s,this.strm.avail_out=0;var r=a.deflateInit2(this.strm,t.level,t.method,t.windowBits,t.memLevel,t.strategy);if(r!==l)throw new Error(i[r]);if(t.header&&a.deflateSetHeader(this.strm,t.header),t.dictionary){var n;if(n="string"==typeof t.dictionary?h.string2buf(t.dictionary):"[object ArrayBuffer]"===u.call(t.dictionary)?new Uint8Array(t.dictionary):t.dictionary,(r=a.deflateSetDictionary(this.strm,n))!==l)throw new Error(i[r]);this._dict_set=!0}}function n(e,t){var r=new p(t);if(r.push(e,!0),r.err)throw r.msg||i[r.err];return r.result}p.prototype.push=function(e,t){var r,n,i=this.strm,s=this.options.chunkSize;if(this.ended)return!1;n=t===~~t?t:!0===t?4:0,"string"==typeof e?i.input=h.string2buf(e):"[object ArrayBuffer]"===u.call(e)?i.input=new Uint8Array(e):i.input=e,i.next_in=0,i.avail_in=i.input.length;do{if(0===i.avail_out&&(i.output=new o.Buf8(s),i.next_out=0,i.avail_out=s),1!==(r=a.deflate(i,n))&&r!==l)return this.onEnd(r),!(this.ended=!0);0!==i.avail_out&&(0!==i.avail_in||4!==n&&2!==n)||("string"===this.options.to?this.onData(h.buf2binstring(o.shrinkBuf(i.output,i.next_out))):this.onData(o.shrinkBuf(i.output,i.next_out)))}while((0<i.avail_in||0===i.avail_out)&&1!==r);return 4===n?(r=a.deflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===l):2!==n||(this.onEnd(l),!(i.avail_out=0))},p.prototype.onData=function(e){this.chunks.push(e)},p.prototype.onEnd=function(e){e===l&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=o.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Deflate=p,r.deflate=n,r.deflateRaw=function(e,t){return(t=t||{}).raw=!0,n(e,t)},r.gzip=function(e,t){return(t=t||{}).gzip=!0,n(e,t)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,t,r){"use strict";var c=e("./zlib/inflate"),d=e("./utils/common"),p=e("./utils/strings"),m=e("./zlib/constants"),n=e("./zlib/messages"),i=e("./zlib/zstream"),s=e("./zlib/gzheader"),_=Object.prototype.toString;function a(e){if(!(this instanceof a))return new a(e);this.options=d.assign({chunkSize:16384,windowBits:0,to:""},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,0===t.windowBits&&(t.windowBits=-15)),!(0<=t.windowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&0==(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new i,this.strm.avail_out=0;var r=c.inflateInit2(this.strm,t.windowBits);if(r!==m.Z_OK)throw new Error(n[r]);this.header=new s,c.inflateGetHeader(this.strm,this.header)}function o(e,t){var r=new a(t);if(r.push(e,!0),r.err)throw r.msg||n[r.err];return r.result}a.prototype.push=function(e,t){var r,n,i,s,a,o,h=this.strm,u=this.options.chunkSize,l=this.options.dictionary,f=!1;if(this.ended)return!1;n=t===~~t?t:!0===t?m.Z_FINISH:m.Z_NO_FLUSH,"string"==typeof e?h.input=p.binstring2buf(e):"[object ArrayBuffer]"===_.call(e)?h.input=new Uint8Array(e):h.input=e,h.next_in=0,h.avail_in=h.input.length;do{if(0===h.avail_out&&(h.output=new d.Buf8(u),h.next_out=0,h.avail_out=u),(r=c.inflate(h,m.Z_NO_FLUSH))===m.Z_NEED_DICT&&l&&(o="string"==typeof l?p.string2buf(l):"[object ArrayBuffer]"===_.call(l)?new Uint8Array(l):l,r=c.inflateSetDictionary(this.strm,o)),r===m.Z_BUF_ERROR&&!0===f&&(r=m.Z_OK,f=!1),r!==m.Z_STREAM_END&&r!==m.Z_OK)return this.onEnd(r),!(this.ended=!0);h.next_out&&(0!==h.avail_out&&r!==m.Z_STREAM_END&&(0!==h.avail_in||n!==m.Z_FINISH&&n!==m.Z_SYNC_FLUSH)||("string"===this.options.to?(i=p.utf8border(h.output,h.next_out),s=h.next_out-i,a=p.buf2string(h.output,i),h.next_out=s,h.avail_out=u-s,s&&d.arraySet(h.output,h.output,i,s,0),this.onData(a)):this.onData(d.shrinkBuf(h.output,h.next_out)))),0===h.avail_in&&0===h.avail_out&&(f=!0)}while((0<h.avail_in||0===h.avail_out)&&r!==m.Z_STREAM_END);return r===m.Z_STREAM_END&&(n=m.Z_FINISH),n===m.Z_FINISH?(r=c.inflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===m.Z_OK):n!==m.Z_SYNC_FLUSH||(this.onEnd(m.Z_OK),!(h.avail_out=0))},a.prototype.onData=function(e){this.chunks.push(e)},a.prototype.onEnd=function(e){e===m.Z_OK&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Inflate=a,r.inflate=o,r.inflateRaw=function(e,t){return(t=t||{}).raw=!0,o(e,t)},r.ungzip=o},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;r.assign=function(e){for(var t=Array.prototype.slice.call(arguments,1);t.length;){var r=t.shift();if(r){if("object"!=typeof r)throw new TypeError(r+"must be non-object");for(var n in r)r.hasOwnProperty(n)&&(e[n]=r[n])}}return e},r.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)};var i={arraySet:function(e,t,r,n,i){if(t.subarray&&e.subarray)e.set(t.subarray(r,r+n),i);else for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){var t,r,n,i,s,a;for(t=n=0,r=e.length;t<r;t++)n+=e[t].length;for(a=new Uint8Array(n),t=i=0,r=e.length;t<r;t++)s=e[t],a.set(s,i),i+=s.length;return a}},s={arraySet:function(e,t,r,n,i){for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){return[].concat.apply([],e)}};r.setTyped=function(e){e?(r.Buf8=Uint8Array,r.Buf16=Uint16Array,r.Buf32=Int32Array,r.assign(r,i)):(r.Buf8=Array,r.Buf16=Array,r.Buf32=Array,r.assign(r,s))},r.setTyped(n)},{}],42:[function(e,t,r){"use strict";var h=e("./common"),i=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch(e){i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(e){s=!1}for(var u=new h.Buf8(256),n=0;n<256;n++)u[n]=252<=n?6:248<=n?5:240<=n?4:224<=n?3:192<=n?2:1;function l(e,t){if(t<65537&&(e.subarray&&s||!e.subarray&&i))return String.fromCharCode.apply(null,h.shrinkBuf(e,t));for(var r="",n=0;n<t;n++)r+=String.fromCharCode(e[n]);return r}u[254]=u[254]=1,r.string2buf=function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=new h.Buf8(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t},r.buf2binstring=function(e){return l(e,e.length)},r.binstring2buf=function(e){for(var t=new h.Buf8(e.length),r=0,n=t.length;r<n;r++)t[r]=e.charCodeAt(r);return t},r.buf2string=function(e,t){var r,n,i,s,a=t||e.length,o=new Array(2*a);for(r=n=0;r<a;)if((i=e[r++])<128)o[n++]=i;else if(4<(s=u[i]))o[n++]=65533,r+=s-1;else{for(i&=2===s?31:3===s?15:7;1<s&&r<a;)i=i<<6|63&e[r++],s--;1<s?o[n++]=65533:i<65536?o[n++]=i:(i-=65536,o[n++]=55296|i>>10&1023,o[n++]=56320|1023&i)}return l(o,n)},r.utf8border=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}},{"./common":41}],43:[function(e,t,r){"use strict";t.exports=function(e,t,r,n){for(var i=65535&e|0,s=e>>>16&65535|0,a=0;0!==r;){for(r-=a=2e3<r?2e3:r;s=s+(i=i+t[n++]|0)|0,--a;);i%=65521,s%=65521}return i|s<<16|0}},{}],44:[function(e,t,r){"use strict";t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,t,r){"use strict";var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}},{}],46:[function(e,t,r){"use strict";var h,c=e("../utils/common"),u=e("./trees"),d=e("./adler32"),p=e("./crc32"),n=e("./messages"),l=0,f=4,m=0,_=-2,g=-1,b=4,i=2,v=8,y=9,s=286,a=30,o=19,w=2*s+1,k=15,x=3,S=258,z=S+x+1,C=42,E=113,A=1,I=2,O=3,B=4;function R(e,t){return e.msg=n[t],t}function T(e){return(e<<1)-(4<e?9:0)}function D(e){for(var t=e.length;0<=--t;)e[t]=0}function F(e){var t=e.state,r=t.pending;r>e.avail_out&&(r=e.avail_out),0!==r&&(c.arraySet(e.output,t.pending_buf,t.pending_out,r,e.next_out),e.next_out+=r,t.pending_out+=r,e.total_out+=r,e.avail_out-=r,t.pending-=r,0===t.pending&&(t.pending_out=0))}function N(e,t){u._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,t),e.block_start=e.strstart,F(e.strm)}function U(e,t){e.pending_buf[e.pending++]=t}function P(e,t){e.pending_buf[e.pending++]=t>>>8&255,e.pending_buf[e.pending++]=255&t}function L(e,t){var r,n,i=e.max_chain_length,s=e.strstart,a=e.prev_length,o=e.nice_match,h=e.strstart>e.w_size-z?e.strstart-(e.w_size-z):0,u=e.window,l=e.w_mask,f=e.prev,c=e.strstart+S,d=u[s+a-1],p=u[s+a];e.prev_length>=e.good_match&&(i>>=2),o>e.lookahead&&(o=e.lookahead);do{if(u[(r=t)+a]===p&&u[r+a-1]===d&&u[r]===u[s]&&u[++r]===u[s+1]){s+=2,r++;do{}while(u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&s<c);if(n=S-(c-s),s=c-S,a<n){if(e.match_start=t,o<=(a=n))break;d=u[s+a-1],p=u[s+a]}}}while((t=f[t&l])>h&&0!=--i);return a<=e.lookahead?a:e.lookahead}function j(e){var t,r,n,i,s,a,o,h,u,l,f=e.w_size;do{if(i=e.window_size-e.lookahead-e.strstart,e.strstart>=f+(f-z)){for(c.arraySet(e.window,e.window,f,f,0),e.match_start-=f,e.strstart-=f,e.block_start-=f,t=r=e.hash_size;n=e.head[--t],e.head[t]=f<=n?n-f:0,--r;);for(t=r=f;n=e.prev[--t],e.prev[t]=f<=n?n-f:0,--r;);i+=f}if(0===e.strm.avail_in)break;if(a=e.strm,o=e.window,h=e.strstart+e.lookahead,u=i,l=void 0,l=a.avail_in,u<l&&(l=u),r=0===l?0:(a.avail_in-=l,c.arraySet(o,a.input,a.next_in,l,h),1===a.state.wrap?a.adler=d(a.adler,o,l,h):2===a.state.wrap&&(a.adler=p(a.adler,o,l,h)),a.next_in+=l,a.total_in+=l,l),e.lookahead+=r,e.lookahead+e.insert>=x)for(s=e.strstart-e.insert,e.ins_h=e.window[s],e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+x-1])&e.hash_mask,e.prev[s&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=s,s++,e.insert--,!(e.lookahead+e.insert<x)););}while(e.lookahead<z&&0!==e.strm.avail_in)}function Z(e,t){for(var r,n;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!==r&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r)),e.match_length>=x)if(n=u._tr_tally(e,e.strstart-e.match_start,e.match_length-x),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=x){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,0!=--e.match_length;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask;else n=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(n&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function W(e,t){for(var r,n,i;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=x-1,0!==r&&e.prev_length<e.max_lazy_match&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r),e.match_length<=5&&(1===e.strategy||e.match_length===x&&4096<e.strstart-e.match_start)&&(e.match_length=x-1)),e.prev_length>=x&&e.match_length<=e.prev_length){for(i=e.strstart+e.lookahead-x,n=u._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-x),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=i&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!=--e.prev_length;);if(e.match_available=0,e.match_length=x-1,e.strstart++,n&&(N(e,!1),0===e.strm.avail_out))return A}else if(e.match_available){if((n=u._tr_tally(e,0,e.window[e.strstart-1]))&&N(e,!1),e.strstart++,e.lookahead--,0===e.strm.avail_out)return A}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&(n=u._tr_tally(e,0,e.window[e.strstart-1]),e.match_available=0),e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function M(e,t,r,n,i){this.good_length=e,this.max_lazy=t,this.nice_length=r,this.max_chain=n,this.func=i}function H(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=v,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new c.Buf16(2*w),this.dyn_dtree=new c.Buf16(2*(2*a+1)),this.bl_tree=new c.Buf16(2*(2*o+1)),D(this.dyn_ltree),D(this.dyn_dtree),D(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new c.Buf16(k+1),this.heap=new c.Buf16(2*s+1),D(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new c.Buf16(2*s+1),D(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function G(e){var t;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=i,(t=e.state).pending=0,t.pending_out=0,t.wrap<0&&(t.wrap=-t.wrap),t.status=t.wrap?C:E,e.adler=2===t.wrap?0:1,t.last_flush=l,u._tr_init(t),m):R(e,_)}function K(e){var t=G(e);return t===m&&function(e){e.window_size=2*e.w_size,D(e.head),e.max_lazy_match=h[e.level].max_lazy,e.good_match=h[e.level].good_length,e.nice_match=h[e.level].nice_length,e.max_chain_length=h[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=x-1,e.match_available=0,e.ins_h=0}(e.state),t}function Y(e,t,r,n,i,s){if(!e)return _;var a=1;if(t===g&&(t=6),n<0?(a=0,n=-n):15<n&&(a=2,n-=16),i<1||y<i||r!==v||n<8||15<n||t<0||9<t||s<0||b<s)return R(e,_);8===n&&(n=9);var o=new H;return(e.state=o).strm=e,o.wrap=a,o.gzhead=null,o.w_bits=n,o.w_size=1<<o.w_bits,o.w_mask=o.w_size-1,o.hash_bits=i+7,o.hash_size=1<<o.hash_bits,o.hash_mask=o.hash_size-1,o.hash_shift=~~((o.hash_bits+x-1)/x),o.window=new c.Buf8(2*o.w_size),o.head=new c.Buf16(o.hash_size),o.prev=new c.Buf16(o.w_size),o.lit_bufsize=1<<i+6,o.pending_buf_size=4*o.lit_bufsize,o.pending_buf=new c.Buf8(o.pending_buf_size),o.d_buf=1*o.lit_bufsize,o.l_buf=3*o.lit_bufsize,o.level=t,o.strategy=s,o.method=r,K(e)}h=[new M(0,0,0,0,function(e,t){var r=65535;for(r>e.pending_buf_size-5&&(r=e.pending_buf_size-5);;){if(e.lookahead<=1){if(j(e),0===e.lookahead&&t===l)return A;if(0===e.lookahead)break}e.strstart+=e.lookahead,e.lookahead=0;var n=e.block_start+r;if((0===e.strstart||e.strstart>=n)&&(e.lookahead=e.strstart-n,e.strstart=n,N(e,!1),0===e.strm.avail_out))return A;if(e.strstart-e.block_start>=e.w_size-z&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):(e.strstart>e.block_start&&(N(e,!1),e.strm.avail_out),A)}),new M(4,4,8,4,Z),new M(4,5,16,8,Z),new M(4,6,32,32,Z),new M(4,4,16,16,W),new M(8,16,32,32,W),new M(8,16,128,128,W),new M(8,32,128,256,W),new M(32,128,258,1024,W),new M(32,258,258,4096,W)],r.deflateInit=function(e,t){return Y(e,t,v,15,8,0)},r.deflateInit2=Y,r.deflateReset=K,r.deflateResetKeep=G,r.deflateSetHeader=function(e,t){return e&&e.state?2!==e.state.wrap?_:(e.state.gzhead=t,m):_},r.deflate=function(e,t){var r,n,i,s;if(!e||!e.state||5<t||t<0)return e?R(e,_):_;if(n=e.state,!e.output||!e.input&&0!==e.avail_in||666===n.status&&t!==f)return R(e,0===e.avail_out?-5:_);if(n.strm=e,r=n.last_flush,n.last_flush=t,n.status===C)if(2===n.wrap)e.adler=0,U(n,31),U(n,139),U(n,8),n.gzhead?(U(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),U(n,255&n.gzhead.time),U(n,n.gzhead.time>>8&255),U(n,n.gzhead.time>>16&255),U(n,n.gzhead.time>>24&255),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,255&n.gzhead.os),n.gzhead.extra&&n.gzhead.extra.length&&(U(n,255&n.gzhead.extra.length),U(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(e.adler=p(e.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=69):(U(n,0),U(n,0),U(n,0),U(n,0),U(n,0),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,3),n.status=E);else{var a=v+(n.w_bits-8<<4)<<8;a|=(2<=n.strategy||n.level<2?0:n.level<6?1:6===n.level?2:3)<<6,0!==n.strstart&&(a|=32),a+=31-a%31,n.status=E,P(n,a),0!==n.strstart&&(P(n,e.adler>>>16),P(n,65535&e.adler)),e.adler=1}if(69===n.status)if(n.gzhead.extra){for(i=n.pending;n.gzindex<(65535&n.gzhead.extra.length)&&(n.pending!==n.pending_buf_size||(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending!==n.pending_buf_size));)U(n,255&n.gzhead.extra[n.gzindex]),n.gzindex++;n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=73)}else n.status=73;if(73===n.status)if(n.gzhead.name){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.name.length?255&n.gzhead.name.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.gzindex=0,n.status=91)}else n.status=91;if(91===n.status)if(n.gzhead.comment){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.comment.length?255&n.gzhead.comment.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.status=103)}else n.status=103;if(103===n.status&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&F(e),n.pending+2<=n.pending_buf_size&&(U(n,255&e.adler),U(n,e.adler>>8&255),e.adler=0,n.status=E)):n.status=E),0!==n.pending){if(F(e),0===e.avail_out)return n.last_flush=-1,m}else if(0===e.avail_in&&T(t)<=T(r)&&t!==f)return R(e,-5);if(666===n.status&&0!==e.avail_in)return R(e,-5);if(0!==e.avail_in||0!==n.lookahead||t!==l&&666!==n.status){var o=2===n.strategy?function(e,t){for(var r;;){if(0===e.lookahead&&(j(e),0===e.lookahead)){if(t===l)return A;break}if(e.match_length=0,r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):3===n.strategy?function(e,t){for(var r,n,i,s,a=e.window;;){if(e.lookahead<=S){if(j(e),e.lookahead<=S&&t===l)return A;if(0===e.lookahead)break}if(e.match_length=0,e.lookahead>=x&&0<e.strstart&&(n=a[i=e.strstart-1])===a[++i]&&n===a[++i]&&n===a[++i]){s=e.strstart+S;do{}while(n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&i<s);e.match_length=S-(s-i),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=x?(r=u._tr_tally(e,1,e.match_length-x),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):h[n.level].func(n,t);if(o!==O&&o!==B||(n.status=666),o===A||o===O)return 0===e.avail_out&&(n.last_flush=-1),m;if(o===I&&(1===t?u._tr_align(n):5!==t&&(u._tr_stored_block(n,0,0,!1),3===t&&(D(n.head),0===n.lookahead&&(n.strstart=0,n.block_start=0,n.insert=0))),F(e),0===e.avail_out))return n.last_flush=-1,m}return t!==f?m:n.wrap<=0?1:(2===n.wrap?(U(n,255&e.adler),U(n,e.adler>>8&255),U(n,e.adler>>16&255),U(n,e.adler>>24&255),U(n,255&e.total_in),U(n,e.total_in>>8&255),U(n,e.total_in>>16&255),U(n,e.total_in>>24&255)):(P(n,e.adler>>>16),P(n,65535&e.adler)),F(e),0<n.wrap&&(n.wrap=-n.wrap),0!==n.pending?m:1)},r.deflateEnd=function(e){var t;return e&&e.state?(t=e.state.status)!==C&&69!==t&&73!==t&&91!==t&&103!==t&&t!==E&&666!==t?R(e,_):(e.state=null,t===E?R(e,-3):m):_},r.deflateSetDictionary=function(e,t){var r,n,i,s,a,o,h,u,l=t.length;if(!e||!e.state)return _;if(2===(s=(r=e.state).wrap)||1===s&&r.status!==C||r.lookahead)return _;for(1===s&&(e.adler=d(e.adler,t,l,0)),r.wrap=0,l>=r.w_size&&(0===s&&(D(r.head),r.strstart=0,r.block_start=0,r.insert=0),u=new c.Buf8(r.w_size),c.arraySet(u,t,l-r.w_size,r.w_size,0),t=u,l=r.w_size),a=e.avail_in,o=e.next_in,h=e.input,e.avail_in=l,e.next_in=0,e.input=t,j(r);r.lookahead>=x;){for(n=r.strstart,i=r.lookahead-(x-1);r.ins_h=(r.ins_h<<r.hash_shift^r.window[n+x-1])&r.hash_mask,r.prev[n&r.w_mask]=r.head[r.ins_h],r.head[r.ins_h]=n,n++,--i;);r.strstart=n,r.lookahead=x-1,j(r)}return r.strstart+=r.lookahead,r.block_start=r.strstart,r.insert=r.lookahead,r.lookahead=0,r.match_length=r.prev_length=x-1,r.match_available=0,e.next_in=o,e.input=h,e.avail_in=a,r.wrap=s,m},r.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,t,r){"use strict";t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(e,t,r){"use strict";t.exports=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C;r=e.state,n=e.next_in,z=e.input,i=n+(e.avail_in-5),s=e.next_out,C=e.output,a=s-(t-e.avail_out),o=s+(e.avail_out-257),h=r.dmax,u=r.wsize,l=r.whave,f=r.wnext,c=r.window,d=r.hold,p=r.bits,m=r.lencode,_=r.distcode,g=(1<<r.lenbits)-1,b=(1<<r.distbits)-1;e:do{p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=m[d&g];t:for(;;){if(d>>>=y=v>>>24,p-=y,0===(y=v>>>16&255))C[s++]=65535&v;else{if(!(16&y)){if(0==(64&y)){v=m[(65535&v)+(d&(1<<y)-1)];continue t}if(32&y){r.mode=12;break e}e.msg="invalid literal/length code",r.mode=30;break e}w=65535&v,(y&=15)&&(p<y&&(d+=z[n++]<<p,p+=8),w+=d&(1<<y)-1,d>>>=y,p-=y),p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=_[d&b];r:for(;;){if(d>>>=y=v>>>24,p-=y,!(16&(y=v>>>16&255))){if(0==(64&y)){v=_[(65535&v)+(d&(1<<y)-1)];continue r}e.msg="invalid distance code",r.mode=30;break e}if(k=65535&v,p<(y&=15)&&(d+=z[n++]<<p,(p+=8)<y&&(d+=z[n++]<<p,p+=8)),h<(k+=d&(1<<y)-1)){e.msg="invalid distance too far back",r.mode=30;break e}if(d>>>=y,p-=y,(y=s-a)<k){if(l<(y=k-y)&&r.sane){e.msg="invalid distance too far back",r.mode=30;break e}if(S=c,(x=0)===f){if(x+=u-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}}else if(f<y){if(x+=u+f-y,(y-=f)<w){for(w-=y;C[s++]=c[x++],--y;);if(x=0,f<w){for(w-=y=f;C[s++]=c[x++],--y;);x=s-k,S=C}}}else if(x+=f-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}for(;2<w;)C[s++]=S[x++],C[s++]=S[x++],C[s++]=S[x++],w-=3;w&&(C[s++]=S[x++],1<w&&(C[s++]=S[x++]))}else{for(x=s-k;C[s++]=C[x++],C[s++]=C[x++],C[s++]=C[x++],2<(w-=3););w&&(C[s++]=C[x++],1<w&&(C[s++]=C[x++]))}break}}break}}while(n<i&&s<o);n-=w=p>>3,d&=(1<<(p-=w<<3))-1,e.next_in=n,e.next_out=s,e.avail_in=n<i?i-n+5:5-(n-i),e.avail_out=s<o?o-s+257:257-(s-o),r.hold=d,r.bits=p}},{}],49:[function(e,t,r){"use strict";var I=e("../utils/common"),O=e("./adler32"),B=e("./crc32"),R=e("./inffast"),T=e("./inftrees"),D=1,F=2,N=0,U=-2,P=1,n=852,i=592;function L(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function s(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new I.Buf16(320),this.work=new I.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function a(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg="",t.wrap&&(e.adler=1&t.wrap),t.mode=P,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new I.Buf32(n),t.distcode=t.distdyn=new I.Buf32(i),t.sane=1,t.back=-1,N):U}function o(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,a(e)):U}function h(e,t){var r,n;return e&&e.state?(n=e.state,t<0?(r=0,t=-t):(r=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?U:(null!==n.window&&n.wbits!==t&&(n.window=null),n.wrap=r,n.wbits=t,o(e))):U}function u(e,t){var r,n;return e?(n=new s,(e.state=n).window=null,(r=h(e,t))!==N&&(e.state=null),r):U}var l,f,c=!0;function j(e){if(c){var t;for(l=new I.Buf32(512),f=new I.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(T(D,e.lens,0,288,l,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;T(F,e.lens,0,32,f,0,e.work,{bits:5}),c=!1}e.lencode=l,e.lenbits=9,e.distcode=f,e.distbits=5}function Z(e,t,r,n){var i,s=e.state;return null===s.window&&(s.wsize=1<<s.wbits,s.wnext=0,s.whave=0,s.window=new I.Buf8(s.wsize)),n>=s.wsize?(I.arraySet(s.window,t,r-s.wsize,s.wsize,0),s.wnext=0,s.whave=s.wsize):(n<(i=s.wsize-s.wnext)&&(i=n),I.arraySet(s.window,t,r-n,i,s.wnext),(n-=i)?(I.arraySet(s.window,t,r-n,n,0),s.wnext=n,s.whave=s.wsize):(s.wnext+=i,s.wnext===s.wsize&&(s.wnext=0),s.whave<s.wsize&&(s.whave+=i))),0}r.inflateReset=o,r.inflateReset2=h,r.inflateResetKeep=a,r.inflateInit=function(e){return u(e,15)},r.inflateInit2=u,r.inflate=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C=0,E=new I.Buf8(4),A=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&0!==e.avail_in)return U;12===(r=e.state).mode&&(r.mode=13),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,f=o,c=h,x=N;e:for(;;)switch(r.mode){case P:if(0===r.wrap){r.mode=13;break}for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(2&r.wrap&&35615===u){E[r.check=0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0),l=u=0,r.mode=2;break}if(r.flags=0,r.head&&(r.head.done=!1),!(1&r.wrap)||(((255&u)<<8)+(u>>8))%31){e.msg="incorrect header check",r.mode=30;break}if(8!=(15&u)){e.msg="unknown compression method",r.mode=30;break}if(l-=4,k=8+(15&(u>>>=4)),0===r.wbits)r.wbits=k;else if(k>r.wbits){e.msg="invalid window size",r.mode=30;break}r.dmax=1<<k,e.adler=r.check=1,r.mode=512&u?10:12,l=u=0;break;case 2:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.flags=u,8!=(255&r.flags)){e.msg="unknown compression method",r.mode=30;break}if(57344&r.flags){e.msg="unknown header flags set",r.mode=30;break}r.head&&(r.head.text=u>>8&1),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=3;case 3:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.time=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,E[2]=u>>>16&255,E[3]=u>>>24&255,r.check=B(r.check,E,4,0)),l=u=0,r.mode=4;case 4:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.xflags=255&u,r.head.os=u>>8),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=5;case 5:if(1024&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length=u,r.head&&(r.head.extra_len=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0}else r.head&&(r.head.extra=null);r.mode=6;case 6:if(1024&r.flags&&(o<(d=r.length)&&(d=o),d&&(r.head&&(k=r.head.extra_len-r.length,r.head.extra||(r.head.extra=new Array(r.head.extra_len)),I.arraySet(r.head.extra,n,s,d,k)),512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,r.length-=d),r.length))break e;r.length=0,r.mode=7;case 7:if(2048&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.name+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.name=null);r.length=0,r.mode=8;case 8:if(4096&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.comment+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.comment=null);r.mode=9;case 9:if(512&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(65535&r.check)){e.msg="header crc mismatch",r.mode=30;break}l=u=0}r.head&&(r.head.hcrc=r.flags>>9&1,r.head.done=!0),e.adler=r.check=0,r.mode=12;break;case 10:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}e.adler=r.check=L(u),l=u=0,r.mode=11;case 11:if(0===r.havedict)return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,2;e.adler=r.check=1,r.mode=12;case 12:if(5===t||6===t)break e;case 13:if(r.last){u>>>=7&l,l-=7&l,r.mode=27;break}for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}switch(r.last=1&u,l-=1,3&(u>>>=1)){case 0:r.mode=14;break;case 1:if(j(r),r.mode=20,6!==t)break;u>>>=2,l-=2;break e;case 2:r.mode=17;break;case 3:e.msg="invalid block type",r.mode=30}u>>>=2,l-=2;break;case 14:for(u>>>=7&l,l-=7&l;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if((65535&u)!=(u>>>16^65535)){e.msg="invalid stored block lengths",r.mode=30;break}if(r.length=65535&u,l=u=0,r.mode=15,6===t)break e;case 15:r.mode=16;case 16:if(d=r.length){if(o<d&&(d=o),h<d&&(d=h),0===d)break e;I.arraySet(i,n,s,d,a),o-=d,s+=d,h-=d,a+=d,r.length-=d;break}r.mode=12;break;case 17:for(;l<14;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.nlen=257+(31&u),u>>>=5,l-=5,r.ndist=1+(31&u),u>>>=5,l-=5,r.ncode=4+(15&u),u>>>=4,l-=4,286<r.nlen||30<r.ndist){e.msg="too many length or distance symbols",r.mode=30;break}r.have=0,r.mode=18;case 18:for(;r.have<r.ncode;){for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.lens[A[r.have++]]=7&u,u>>>=3,l-=3}for(;r.have<19;)r.lens[A[r.have++]]=0;if(r.lencode=r.lendyn,r.lenbits=7,S={bits:r.lenbits},x=T(0,r.lens,0,19,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid code lengths set",r.mode=30;break}r.have=0,r.mode=19;case 19:for(;r.have<r.nlen+r.ndist;){for(;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(b<16)u>>>=_,l-=_,r.lens[r.have++]=b;else{if(16===b){for(z=_+2;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u>>>=_,l-=_,0===r.have){e.msg="invalid bit length repeat",r.mode=30;break}k=r.lens[r.have-1],d=3+(3&u),u>>>=2,l-=2}else if(17===b){for(z=_+3;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=3+(7&(u>>>=_)),u>>>=3,l-=3}else{for(z=_+7;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=11+(127&(u>>>=_)),u>>>=7,l-=7}if(r.have+d>r.nlen+r.ndist){e.msg="invalid bit length repeat",r.mode=30;break}for(;d--;)r.lens[r.have++]=k}}if(30===r.mode)break;if(0===r.lens[256]){e.msg="invalid code -- missing end-of-block",r.mode=30;break}if(r.lenbits=9,S={bits:r.lenbits},x=T(D,r.lens,0,r.nlen,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid literal/lengths set",r.mode=30;break}if(r.distbits=6,r.distcode=r.distdyn,S={bits:r.distbits},x=T(F,r.lens,r.nlen,r.ndist,r.distcode,0,r.work,S),r.distbits=S.bits,x){e.msg="invalid distances set",r.mode=30;break}if(r.mode=20,6===t)break e;case 20:r.mode=21;case 21:if(6<=o&&258<=h){e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,R(e,c),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,12===r.mode&&(r.back=-1);break}for(r.back=0;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(g&&0==(240&g)){for(v=_,y=g,w=b;g=(C=r.lencode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,r.length=b,0===g){r.mode=26;break}if(32&g){r.back=-1,r.mode=12;break}if(64&g){e.msg="invalid literal/length code",r.mode=30;break}r.extra=15&g,r.mode=22;case 22:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}r.was=r.length,r.mode=23;case 23:for(;g=(C=r.distcode[u&(1<<r.distbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(0==(240&g)){for(v=_,y=g,w=b;g=(C=r.distcode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,64&g){e.msg="invalid distance code",r.mode=30;break}r.offset=b,r.extra=15&g,r.mode=24;case 24:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.offset+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}if(r.offset>r.dmax){e.msg="invalid distance too far back",r.mode=30;break}r.mode=25;case 25:if(0===h)break e;if(d=c-h,r.offset>d){if((d=r.offset-d)>r.whave&&r.sane){e.msg="invalid distance too far back",r.mode=30;break}p=d>r.wnext?(d-=r.wnext,r.wsize-d):r.wnext-d,d>r.length&&(d=r.length),m=r.window}else m=i,p=a-r.offset,d=r.length;for(h<d&&(d=h),h-=d,r.length-=d;i[a++]=m[p++],--d;);0===r.length&&(r.mode=21);break;case 26:if(0===h)break e;i[a++]=r.length,h--,r.mode=21;break;case 27:if(r.wrap){for(;l<32;){if(0===o)break e;o--,u|=n[s++]<<l,l+=8}if(c-=h,e.total_out+=c,r.total+=c,c&&(e.adler=r.check=r.flags?B(r.check,i,c,a-c):O(r.check,i,c,a-c)),c=h,(r.flags?u:L(u))!==r.check){e.msg="incorrect data check",r.mode=30;break}l=u=0}r.mode=28;case 28:if(r.wrap&&r.flags){for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(4294967295&r.total)){e.msg="incorrect length check",r.mode=30;break}l=u=0}r.mode=29;case 29:x=1;break e;case 30:x=-3;break e;case 31:return-4;case 32:default:return U}return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,(r.wsize||c!==e.avail_out&&r.mode<30&&(r.mode<27||4!==t))&&Z(e,e.output,e.next_out,c-e.avail_out)?(r.mode=31,-4):(f-=e.avail_in,c-=e.avail_out,e.total_in+=f,e.total_out+=c,r.total+=c,r.wrap&&c&&(e.adler=r.check=r.flags?B(r.check,i,c,e.next_out-c):O(r.check,i,c,e.next_out-c)),e.data_type=r.bits+(r.last?64:0)+(12===r.mode?128:0)+(20===r.mode||15===r.mode?256:0),(0==f&&0===c||4===t)&&x===N&&(x=-5),x)},r.inflateEnd=function(e){if(!e||!e.state)return U;var t=e.state;return t.window&&(t.window=null),e.state=null,N},r.inflateGetHeader=function(e,t){var r;return e&&e.state?0==(2&(r=e.state).wrap)?U:((r.head=t).done=!1,N):U},r.inflateSetDictionary=function(e,t){var r,n=t.length;return e&&e.state?0!==(r=e.state).wrap&&11!==r.mode?U:11===r.mode&&O(1,t,n,0)!==r.check?-3:Z(e,t,n,n)?(r.mode=31,-4):(r.havedict=1,N):U},r.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,t,r){"use strict";var D=e("../utils/common"),F=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],N=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],U=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],P=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,r,n,i,s,a,o){var h,u,l,f,c,d,p,m,_,g=o.bits,b=0,v=0,y=0,w=0,k=0,x=0,S=0,z=0,C=0,E=0,A=null,I=0,O=new D.Buf16(16),B=new D.Buf16(16),R=null,T=0;for(b=0;b<=15;b++)O[b]=0;for(v=0;v<n;v++)O[t[r+v]]++;for(k=g,w=15;1<=w&&0===O[w];w--);if(w<k&&(k=w),0===w)return i[s++]=20971520,i[s++]=20971520,o.bits=1,0;for(y=1;y<w&&0===O[y];y++);for(k<y&&(k=y),b=z=1;b<=15;b++)if(z<<=1,(z-=O[b])<0)return-1;if(0<z&&(0===e||1!==w))return-1;for(B[1]=0,b=1;b<15;b++)B[b+1]=B[b]+O[b];for(v=0;v<n;v++)0!==t[r+v]&&(a[B[t[r+v]]++]=v);if(d=0===e?(A=R=a,19):1===e?(A=F,I-=257,R=N,T-=257,256):(A=U,R=P,-1),b=y,c=s,S=v=E=0,l=-1,f=(C=1<<(x=k))-1,1===e&&852<C||2===e&&592<C)return 1;for(;;){for(p=b-S,_=a[v]<d?(m=0,a[v]):a[v]>d?(m=R[T+a[v]],A[I+a[v]]):(m=96,0),h=1<<b-S,y=u=1<<x;i[c+(E>>S)+(u-=h)]=p<<24|m<<16|_|0,0!==u;);for(h=1<<b-1;E&h;)h>>=1;if(0!==h?(E&=h-1,E+=h):E=0,v++,0==--O[b]){if(b===w)break;b=t[r+a[v]]}if(k<b&&(E&f)!==l){for(0===S&&(S=k),c+=y,z=1<<(x=b-S);x+S<w&&!((z-=O[x+S])<=0);)x++,z<<=1;if(C+=1<<x,1===e&&852<C||2===e&&592<C)return 1;i[l=E&f]=k<<24|x<<16|c-s|0}}return 0!==E&&(i[c+E]=b-S<<24|64<<16|0),o.bits=k,0}},{"../utils/common":41}],51:[function(e,t,r){"use strict";t.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(e,t,r){"use strict";var i=e("../utils/common"),o=0,h=1;function n(e){for(var t=e.length;0<=--t;)e[t]=0}var s=0,a=29,u=256,l=u+1+a,f=30,c=19,_=2*l+1,g=15,d=16,p=7,m=256,b=16,v=17,y=18,w=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],k=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],x=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],S=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],z=new Array(2*(l+2));n(z);var C=new Array(2*f);n(C);var E=new Array(512);n(E);var A=new Array(256);n(A);var I=new Array(a);n(I);var O,B,R,T=new Array(f);function D(e,t,r,n,i){this.static_tree=e,this.extra_bits=t,this.extra_base=r,this.elems=n,this.max_length=i,this.has_stree=e&&e.length}function F(e,t){this.dyn_tree=e,this.max_code=0,this.stat_desc=t}function N(e){return e<256?E[e]:E[256+(e>>>7)]}function U(e,t){e.pending_buf[e.pending++]=255&t,e.pending_buf[e.pending++]=t>>>8&255}function P(e,t,r){e.bi_valid>d-r?(e.bi_buf|=t<<e.bi_valid&65535,U(e,e.bi_buf),e.bi_buf=t>>d-e.bi_valid,e.bi_valid+=r-d):(e.bi_buf|=t<<e.bi_valid&65535,e.bi_valid+=r)}function L(e,t,r){P(e,r[2*t],r[2*t+1])}function j(e,t){for(var r=0;r|=1&e,e>>>=1,r<<=1,0<--t;);return r>>>1}function Z(e,t,r){var n,i,s=new Array(g+1),a=0;for(n=1;n<=g;n++)s[n]=a=a+r[n-1]<<1;for(i=0;i<=t;i++){var o=e[2*i+1];0!==o&&(e[2*i]=j(s[o]++,o))}}function W(e){var t;for(t=0;t<l;t++)e.dyn_ltree[2*t]=0;for(t=0;t<f;t++)e.dyn_dtree[2*t]=0;for(t=0;t<c;t++)e.bl_tree[2*t]=0;e.dyn_ltree[2*m]=1,e.opt_len=e.static_len=0,e.last_lit=e.matches=0}function M(e){8<e.bi_valid?U(e,e.bi_buf):0<e.bi_valid&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0}function H(e,t,r,n){var i=2*t,s=2*r;return e[i]<e[s]||e[i]===e[s]&&n[t]<=n[r]}function G(e,t,r){for(var n=e.heap[r],i=r<<1;i<=e.heap_len&&(i<e.heap_len&&H(t,e.heap[i+1],e.heap[i],e.depth)&&i++,!H(t,n,e.heap[i],e.depth));)e.heap[r]=e.heap[i],r=i,i<<=1;e.heap[r]=n}function K(e,t,r){var n,i,s,a,o=0;if(0!==e.last_lit)for(;n=e.pending_buf[e.d_buf+2*o]<<8|e.pending_buf[e.d_buf+2*o+1],i=e.pending_buf[e.l_buf+o],o++,0===n?L(e,i,t):(L(e,(s=A[i])+u+1,t),0!==(a=w[s])&&P(e,i-=I[s],a),L(e,s=N(--n),r),0!==(a=k[s])&&P(e,n-=T[s],a)),o<e.last_lit;);L(e,m,t)}function Y(e,t){var r,n,i,s=t.dyn_tree,a=t.stat_desc.static_tree,o=t.stat_desc.has_stree,h=t.stat_desc.elems,u=-1;for(e.heap_len=0,e.heap_max=_,r=0;r<h;r++)0!==s[2*r]?(e.heap[++e.heap_len]=u=r,e.depth[r]=0):s[2*r+1]=0;for(;e.heap_len<2;)s[2*(i=e.heap[++e.heap_len]=u<2?++u:0)]=1,e.depth[i]=0,e.opt_len--,o&&(e.static_len-=a[2*i+1]);for(t.max_code=u,r=e.heap_len>>1;1<=r;r--)G(e,s,r);for(i=h;r=e.heap[1],e.heap[1]=e.heap[e.heap_len--],G(e,s,1),n=e.heap[1],e.heap[--e.heap_max]=r,e.heap[--e.heap_max]=n,s[2*i]=s[2*r]+s[2*n],e.depth[i]=(e.depth[r]>=e.depth[n]?e.depth[r]:e.depth[n])+1,s[2*r+1]=s[2*n+1]=i,e.heap[1]=i++,G(e,s,1),2<=e.heap_len;);e.heap[--e.heap_max]=e.heap[1],function(e,t){var r,n,i,s,a,o,h=t.dyn_tree,u=t.max_code,l=t.stat_desc.static_tree,f=t.stat_desc.has_stree,c=t.stat_desc.extra_bits,d=t.stat_desc.extra_base,p=t.stat_desc.max_length,m=0;for(s=0;s<=g;s++)e.bl_count[s]=0;for(h[2*e.heap[e.heap_max]+1]=0,r=e.heap_max+1;r<_;r++)p<(s=h[2*h[2*(n=e.heap[r])+1]+1]+1)&&(s=p,m++),h[2*n+1]=s,u<n||(e.bl_count[s]++,a=0,d<=n&&(a=c[n-d]),o=h[2*n],e.opt_len+=o*(s+a),f&&(e.static_len+=o*(l[2*n+1]+a)));if(0!==m){do{for(s=p-1;0===e.bl_count[s];)s--;e.bl_count[s]--,e.bl_count[s+1]+=2,e.bl_count[p]--,m-=2}while(0<m);for(s=p;0!==s;s--)for(n=e.bl_count[s];0!==n;)u<(i=e.heap[--r])||(h[2*i+1]!==s&&(e.opt_len+=(s-h[2*i+1])*h[2*i],h[2*i+1]=s),n--)}}(e,t),Z(s,u,e.bl_count)}function X(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),t[2*(r+1)+1]=65535,n=0;n<=r;n++)i=a,a=t[2*(n+1)+1],++o<h&&i===a||(o<u?e.bl_tree[2*i]+=o:0!==i?(i!==s&&e.bl_tree[2*i]++,e.bl_tree[2*b]++):o<=10?e.bl_tree[2*v]++:e.bl_tree[2*y]++,s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4))}function V(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),n=0;n<=r;n++)if(i=a,a=t[2*(n+1)+1],!(++o<h&&i===a)){if(o<u)for(;L(e,i,e.bl_tree),0!=--o;);else 0!==i?(i!==s&&(L(e,i,e.bl_tree),o--),L(e,b,e.bl_tree),P(e,o-3,2)):o<=10?(L(e,v,e.bl_tree),P(e,o-3,3)):(L(e,y,e.bl_tree),P(e,o-11,7));s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4)}}n(T);var q=!1;function J(e,t,r,n){P(e,(s<<1)+(n?1:0),3),function(e,t,r,n){M(e),n&&(U(e,r),U(e,~r)),i.arraySet(e.pending_buf,e.window,t,r,e.pending),e.pending+=r}(e,t,r,!0)}r._tr_init=function(e){q||(function(){var e,t,r,n,i,s=new Array(g+1);for(n=r=0;n<a-1;n++)for(I[n]=r,e=0;e<1<<w[n];e++)A[r++]=n;for(A[r-1]=n,n=i=0;n<16;n++)for(T[n]=i,e=0;e<1<<k[n];e++)E[i++]=n;for(i>>=7;n<f;n++)for(T[n]=i<<7,e=0;e<1<<k[n]-7;e++)E[256+i++]=n;for(t=0;t<=g;t++)s[t]=0;for(e=0;e<=143;)z[2*e+1]=8,e++,s[8]++;for(;e<=255;)z[2*e+1]=9,e++,s[9]++;for(;e<=279;)z[2*e+1]=7,e++,s[7]++;for(;e<=287;)z[2*e+1]=8,e++,s[8]++;for(Z(z,l+1,s),e=0;e<f;e++)C[2*e+1]=5,C[2*e]=j(e,5);O=new D(z,w,u+1,l,g),B=new D(C,k,0,f,g),R=new D(new Array(0),x,0,c,p)}(),q=!0),e.l_desc=new F(e.dyn_ltree,O),e.d_desc=new F(e.dyn_dtree,B),e.bl_desc=new F(e.bl_tree,R),e.bi_buf=0,e.bi_valid=0,W(e)},r._tr_stored_block=J,r._tr_flush_block=function(e,t,r,n){var i,s,a=0;0<e.level?(2===e.strm.data_type&&(e.strm.data_type=function(e){var t,r=4093624447;for(t=0;t<=31;t++,r>>>=1)if(1&r&&0!==e.dyn_ltree[2*t])return o;if(0!==e.dyn_ltree[18]||0!==e.dyn_ltree[20]||0!==e.dyn_ltree[26])return h;for(t=32;t<u;t++)if(0!==e.dyn_ltree[2*t])return h;return o}(e)),Y(e,e.l_desc),Y(e,e.d_desc),a=function(e){var t;for(X(e,e.dyn_ltree,e.l_desc.max_code),X(e,e.dyn_dtree,e.d_desc.max_code),Y(e,e.bl_desc),t=c-1;3<=t&&0===e.bl_tree[2*S[t]+1];t--);return e.opt_len+=3*(t+1)+5+5+4,t}(e),i=e.opt_len+3+7>>>3,(s=e.static_len+3+7>>>3)<=i&&(i=s)):i=s=r+5,r+4<=i&&-1!==t?J(e,t,r,n):4===e.strategy||s===i?(P(e,2+(n?1:0),3),K(e,z,C)):(P(e,4+(n?1:0),3),function(e,t,r,n){var i;for(P(e,t-257,5),P(e,r-1,5),P(e,n-4,4),i=0;i<n;i++)P(e,e.bl_tree[2*S[i]+1],3);V(e,e.dyn_ltree,t-1),V(e,e.dyn_dtree,r-1)}(e,e.l_desc.max_code+1,e.d_desc.max_code+1,a+1),K(e,e.dyn_ltree,e.dyn_dtree)),W(e),n&&M(e)},r._tr_tally=function(e,t,r){return e.pending_buf[e.d_buf+2*e.last_lit]=t>>>8&255,e.pending_buf[e.d_buf+2*e.last_lit+1]=255&t,e.pending_buf[e.l_buf+e.last_lit]=255&r,e.last_lit++,0===t?e.dyn_ltree[2*r]++:(e.matches++,t--,e.dyn_ltree[2*(A[r]+u+1)]++,e.dyn_dtree[2*N(t)]++),e.last_lit===e.lit_bufsize-1},r._tr_align=function(e){P(e,2,3),L(e,m,z),function(e){16===e.bi_valid?(U(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):8<=e.bi_valid&&(e.pending_buf[e.pending++]=255&e.bi_buf,e.bi_buf>>=8,e.bi_valid-=8)}(e)}},{"../utils/common":41}],53:[function(e,t,r){"use strict";t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,t,r){(function(e){!function(r,n){"use strict";if(!r.setImmediate){var i,s,t,a,o=1,h={},u=!1,l=r.document,e=Object.getPrototypeOf&&Object.getPrototypeOf(r);e=e&&e.setTimeout?e:r,i="[object process]"==={}.toString.call(r.process)?function(e){process.nextTick(function(){c(e)})}:function(){if(r.postMessage&&!r.importScripts){var e=!0,t=r.onmessage;return r.onmessage=function(){e=!1},r.postMessage("","*"),r.onmessage=t,e}}()?(a="setImmediate$"+Math.random()+"$",r.addEventListener?r.addEventListener("message",d,!1):r.attachEvent("onmessage",d),function(e){r.postMessage(a+e,"*")}):r.MessageChannel?((t=new MessageChannel).port1.onmessage=function(e){c(e.data)},function(e){t.port2.postMessage(e)}):l&&"onreadystatechange"in l.createElement("script")?(s=l.documentElement,function(e){var t=l.createElement("script");t.onreadystatechange=function(){c(e),t.onreadystatechange=null,s.removeChild(t),t=null},s.appendChild(t)}):function(e){setTimeout(c,0,e)},e.setImmediate=function(e){"function"!=typeof e&&(e=new Function(""+e));for(var t=new Array(arguments.length-1),r=0;r<t.length;r++)t[r]=arguments[r+1];var n={callback:e,args:t};return h[o]=n,i(o),o++},e.clearImmediate=f}function f(e){delete h[e]}function c(e){if(u)setTimeout(c,0,e);else{var t=h[e];if(t){u=!0;try{!function(e){var t=e.callback,r=e.args;switch(r.length){case 0:t();break;case 1:t(r[0]);break;case 2:t(r[0],r[1]);break;case 3:t(r[0],r[1],r[2]);break;default:t.apply(n,r)}}(t)}finally{f(e),u=!1}}}}function d(e){e.source===r&&"string"==typeof e.data&&0===e.data.indexOf(a)&&c(+e.data.slice(a.length))}}("undefined"==typeof self?void 0===e?this:e:self)}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}]},{},[10])(10)});
const imported20 = new Map(), metrics20 = new Map();
const active20 = () => imported20.get(set14.value);
const limit20 = 96 * 1024 * 1024;
const importDB20 = new Promise((resolve,reject)=>{
 const req=indexedDB.open('vector-studio-imports-v35',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('collections',{keyPath:'id'});
 req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)
}).catch(()=>null);
async function records20(action,record){
 const db=await importDB20;if(!db)throw Error('Хранилище браузера недоступно');
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('collections',action==='getAll'?'readonly':'readwrite');
  const req=tx.objectStore('collections')[action](...(record===undefined?[]:[record]));
  tx.oncomplete=()=>resolve(req.result);tx.onabort=tx.onerror=()=>reject(tx.error||Error('Ошибка хранения'))
 })
}
function fonts20(label,title){
 const set=active20();if(!set)return;
 const cacheKey=[set.id,label,title].join('/');
 if(!metrics20.has(cacheKey)){
  const metric=(font,bold,str)=>{
   if(font==='Inter')font='Montserrat';
   const glyphs=atlas11[font+(bold&&font!=='DMMono'?'7':'4')];
   return [...str].every(ch=>glyphs[ch])?createText11(font,bold,str,0):[Math.max(1,[...str].length)*630,'',str]
  };
  const labels={};
  for(const f of set.rows){
   const name=metric(label,true,f[1]),code=metric(label,false,f[13]),badge=code[0]+850;
   labels[f[0]]=[name,code,code,code,code,code,[badge,'M0 -1040H'+badge+'V310H0Z','']]
  }
  metrics20.set(cacheKey,[labels,{importTitle:metric(title,true,set.name),importCount:metric(title,false,String(set.rows.length))}])
 }
 const [l,h]=metrics20.get(cacheKey);
 letters=Object.assign(Object.create(letters),l);headingData=Object.assign(Object.create(headingData),h)
}
function glyph20(part,color,x,y,scale){
 const transform=' transform="translate('+x+' '+y+') scale('+scale+')" fill="'+color+'"';
 return part[1]?'<path'+transform+' d="'+part[1]+'"/>':'<text'+transform+' font-family="sans-serif" font-size="1000">'+esc(part[2])+'</text>'
}
const cssProps20=new Set('fill fill-opacity fill-rule stroke stroke-opacity stroke-width stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset color opacity stop-color stop-opacity flood-color flood-opacity clip-path clip-rule mask filter marker-start marker-mid marker-end display visibility font-family font-size font-style font-weight text-anchor paint-order vector-effect color-interpolation-filters'.split(' '));
function svgRow20(source,info,id,index){
 const parse=s=>new DOMParser().parseFromString(s,'image/svg+xml');
 let doc=parse(source),root=doc.documentElement;
 // Older Studio ZIPs saved styled thumbnails wrapping each unmodified original.
 if(info.wrapped&&doc.querySelectorAll('image').length===1){
  const img=doc.querySelector('image'),uri=img.getAttribute('href')||img.getAttributeNS('http://www.w3.org/1999/xlink','href')||'';
  if(/^data:image\/svg\+xml;base64,/i.test(uri)){doc=parse(new TextDecoder().decode(Uint8Array.from(atob(uri.split(',')[1]),ch=>ch.charCodeAt(0))));root=doc.documentElement}
 }
 if(root.querySelector('image'))throw Error('SVG содержит вложенное изображение. Выбери исходный вектор');
 if(root.localName!=='svg'||doc.querySelector('parsererror'))throw Error('Некорректный SVG');
 const vb=(root.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number);
 const length=key=>{const m=(root.getAttribute(key)||'').match(/^\s*(\d+(?:\.\d+)?)\s*(px|pt|in|cm|mm|pc)?\s*$/);return m?+m[1]*({pt:96/72,in:96,cm:96/2.54,mm:96/25.4,pc:16}[m[2]]||1):NaN};
 const [x,y,w,h]=vb.length===4?vb:[0,0,length('width'),length('height')];
 if(![x,y,w,h].every(Number.isFinite)||w<=0||h<=0)throw Error('Нужен viewBox или размеры SVG');
 const props=(el,style)=>{for(const key of style)if(cssProps20.has(key))el.setAttribute(key,style.getPropertyValue(key))};
 for(const style of [...doc.querySelectorAll('style')]){
  const css=new CSSStyleSheet();css.replaceSync(style.textContent);
  for(const rule of css.cssRules)if(rule.selectorText&&rule.style){try{for(const el of doc.querySelectorAll(rule.selectorText))props(el,rule.style)}catch{}}
  style.remove()
 }
 for(const el of doc.querySelectorAll('[style]')){props(el,el.style);el.removeAttribute('style')}
 const clean=DOMPurify.sanitize(root,{RETURN_DOM_FRAGMENT:true,USE_PROFILES:{svg:true,svgFilters:true},FORBID_TAGS:['style','a','foreignObject','animate','set','animateTransform','animateMotion','feImage','image']}).firstElementChild;
 if(!clean||!clean.querySelector('path,rect,circle,ellipse,line,polyline,polygon,use,text'))throw Error('Нет поддерживаемых векторных объектов');
 const code=id+'_'+(index+1),ids=new Map(),elements=[clean,...clean.querySelectorAll('*')];
 elements.forEach((el,i)=>{
  if(el.localName==='g'){
   const name=el.getAttribute('data-name')||el.getAttribute('aria-label')||el.querySelector(':scope > title')?.textContent||el.id;
   if(name&&!/^(?:g|group|layer|path|svg|clip|rect|shape|object)[ _-]*[\d_-]*$/i.test(name)&&!/^I[0-9a-f]{32}/i.test(name))
    el.setAttribute('data-source-name',name.trim().slice(0,100))
  }
  if(el.hasAttribute('id'))ids.set(el.id,code+'d'+i)
 });
 for(const el of elements)for(const a of [...el.attributes]){
  const v=a.value.trim();
  if(a.localName==='id'){a.value=ids.get(v);continue}
  if(a.localName==='href'){if(v[0]==='#'&&ids.has(v.slice(1)))a.value='#'+ids.get(v.slice(1));else el.removeAttributeNode(a);continue}
  if(a.localName==='class'||/[\\@]|(?:var|image-set)\s*\(/i.test(v)){el.removeAttributeNode(a);continue}
  if(/url\s*\(/i.test(v)){const m=v.match(/^url\(\s*['"]?#([^\s'")]+)['"]?\s*\)$/i);if(m&&ids.has(m[1]))a.value='url(#'+ids.get(m[1])+')';else el.removeAttributeNode(a)}
 }
 const g=doc.createElementNS(svgNS,'g');
 for(const a of clean.attributes)if(cssProps20.has(a.name)||['transform','id'].includes(a.name))g.setAttribute(a.name,a.value);
 while(clean.firstChild)g.appendChild(clean.firstChild);
 const complex=!!g.querySelector('text,filter,mask,pattern,symbol,marker,svg,linearGradient,radialGradient');
 return [code,info.name,0,0,x,y,w,h,w/h,new XMLSerializer().serializeToString(g),null,null,complex,info.code||String(index+1)]
}
const overrides35=new Map(),smartCache35=new Map();
function autoShapes35(set){
 const map=new Map();for(const f of set.rows){const text=(set.name+' '+f[1]+' '+f[13]).toUpperCase();if(!/ISO[\s_-]*7010/.test(text))continue;
 const code=text.match(/\b([WPEMF])\s?\d{3}\b/)?.[1];if(code)map.set(f[0],code==='W'?'triangle':['M','P'].includes(code)?'circle':'square')}
 if(map.size)assignments23.set(set.id,map)
}
function smart35(f,w,h,mask,zone=null){
 const key=[f[0],w,h,shape23(f[0]),zone].join('/');if(smartCache35.has(key))return smartCache35.get(key);
 const [, ,,,x,y,u,v,,art]=f,root=new DOMParser().parseFromString(svg(u,v,art),'image/svg+xml').documentElement;
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-100000px;visibility:hidden';document.body.append(host);host.append(root);
 try{const layers=root.firstElementChild,fit=Math.min(w/u,h/v),scale=zone?zone[2]:mask?.76:1;
 function visit(n){if(n.closest('defs,clipPath,mask')||!n.getBBox)return;const b=n.getBBox(),m=n.getCTM(),p1=new DOMPoint(b.x,b.y).matrixTransform(m),p2=new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m);
 const edge=Math.min(p1.x,p2.x)<=x+u*.015||Math.max(p1.x,p2.x)>=x+u*.985||Math.min(p1.y,p2.y)<=y+v*.015||Math.max(p1.y,p2.y)>=y+v*.985;
 if(edge){if(n.localName==='g')Array.from(n.children).forEach(visit);return}
 const cx=(p1.x+p2.x)/2,cy=(p1.y+p2.y)/2,ax=fit/(w/u)*scale,ay=fit/(h/v)*scale,tx=zone?(zone[0]-.5)*u:mask?(x+u*.5-cx)*.23:0,ty=zone?(zone[1]-.5)*v:mask?(y+v*(shape23(f[0])==='triangle'?.63:.5)-cy)*.23:0;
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
 const formatPanel=document.createElement('fieldset');formatPanel.innerHTML='<legend>Форматы</legend>';const formats=document.createElement('select');formats.setAttribute('aria-label','Формат объекта');
 for(const [v,t] of [['0','Оригинал'],['3:2','3:2'],['2:1','2:1'],['4:3','4:3'],['16:9','16:9'],['1:1','1:1'],['circle','Круг'],['square','Квадрат'],['triangle','Треугольник'],['stamp','Марка'],['custom','Свой']])formats.add(new Option(t,v));
 $('shapeName').before(formatPanel);formatPanel.append(formats);formats.onchange=()=>{const v=formats.value;if(['circle','square','triangle','stamp'].includes(v))$('shape').value=v;else{$('shape').value='rect';if(!Array.from($('ratio').options,o=>o.value).includes(v))$('ratio').add(new Option(v,v));$('ratio').value=v}render()};
 const align=document.createElement('select');align.id='align35';for(const [v,t] of [['center','Центр'],['left','Слева'],['right','Справа']])align.add(new Option(t,v));$('mode').after(align);
 const dlg=$('shapes23'),bar=dlg.querySelector('[data-apply]').parentNode,fx=document.createElement('select'),power=document.createElement('input'),stick=document.createElement('input');
 fx.add(new Option('Общая деформация',''));for(const [v,t] of effects)fx.add(new Option(t,v));power.type='number';power.min=0;power.max=100;power.value=70;stick.type='checkbox';
 const button=document.createElement('button');button.textContent='Применить эффекты к отмеченным';const label=document.createElement('label');label.append(stick,' Наклейка по силуэту');
 bar.after(label,fx,power,button);button.onclick=()=>{const rows=select14(set14.value);for(const n of dlg.querySelectorAll('.grid label'))if(n.querySelector('input')?.checked){const f=rows.find(f=>f[0]===n.querySelector('input').dataset.object);if(f)overrides35.set(f[0],{type:fx.value,power:Math.min(100,Math.max(0,+power.value)),sticker:stick.checked})}render()}
});

async function activate20(name,entries,signal){
 if(!entries.length)throw Error('В наборе нет SVG');
 const id='I'+crypto.randomUUID().replaceAll('-',''),rows=[],sources=[],errors=[];let bytes=0;
 for(const obj of entries){
  signal?.throwIfAborted();const name=String(obj.name).slice(0,180);
  try{const raw=await obj.read();bytes+=raw.length;if(bytes>limit20)throw RangeError('Набор слишком большой');
   rows.push(svgRow20(raw,{...obj,name},id,rows.length));sources.push({name,author:obj.author||'',license:obj.license||'',licenseUrl:obj.licenseUrl||'',page:obj.page||'',parents:obj.parents||null})
  }catch(e){if(e instanceof RangeError||e.name==='AbortError')throw e;errors.push(name+' · '+e.message)}
 }
 signal?.throwIfAborted();if(!rows.length)throw Error(errors[0]||'Нет SVG');
 const record={id,name:String(name||'Мои SVG').slice(0,120),rows,sources};let warning='';
 try{await records20('put',record)}catch{warning=' · Только до закрытия страницы'}
 imported20.set(id,record);autoShapes35(record);menus14(id);areas14(id);delete $('batch12').dataset.seed;render();
 $('importStatus').textContent='На листе '+rows.length+warning+(errors.length?' · Пропущено '+errors.length+' · '+errors[0]:'')
}
function zipText20(entry,limit){
 return new Promise((resolve,reject)=>{
  const reader=entry.internalStream('uint8array'),decoder=new TextDecoder(),pieces=[];let size=0;
  reader.on('data',chunk=>{
   size+=chunk.length;
   if(size>limit){reader.pause();reject(Error('Превышен размер записи ZIP'));return}
   pieces.push(decoder.decode(chunk,{stream:true}))
  }).on('error',reject).on('end',()=>resolve(pieces.join('')+decoder.decode())).resume()
 })
}
async function local20(files){
 let archiveKey='',archivedStyle=null;
 if(files.length===1&&/\.vsset$/i.test(files[0].name)){
 if(files[0].size>limit20)throw Error('Слишком большой набор');
 archiveKey='vsset:'+Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await files[0].arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('');
 const saved=await cached35(archiveKey),rec=saved&&imported20.get(saved);
 if(rec){menus14(rec.id);areas14(rec.id);applyArchive35(rec);render();$('importStatus').textContent='Открыт проверенный набор из кэша · '+rec.rows.length;return}
 }
 let entries=[],name=files.length===1?files[0].name.replace(/\.(svg|zip)$/i,''):'Мои SVG',total=0;
 const add=(size,item)=>{total+=size;if(total>limit20||entries.length>=1500)throw Error('Слишком большой набор');entries.push(item)};
 for(const f of files){
  if(f.size>limit20)throw Error('Файл слишком большой');
  if(/\.svg$/i.test(f.name)){add(f.size,{name:f.name.replace(/\.svg$/i,''),read:()=>f.text()});continue}
  if(!/\.(zip|vsset)$/i.test(f.name))throw Error('Выбери SVG или ZIP с файлами SVG');
  const zip=await JSZip.loadAsync(f),manifest=zip.file('Sources.json');
  if(manifest&&manifest._data.uncompressedSize>4e6)throw Error('Слишком большой Sources.json');
  const data=manifest?JSON.parse(await zipText20(manifest,4e6)):null;
  if(archiveKey)archivedStyle=data?.style35;
  if(files.length===1&&data?.category)name=String(data.category).replace(/^Category:/,'');
  const filesInZip=data?.files||Object.values(zip.files).filter(e=>!e.dir&&!e.name.startsWith('__MACOSX/')&&/\.svg$/i.test(e.name)).map(e=>({path:e.name}));
  for(const row of filesInZip){
   const entry=zip.file(row.path);if(!entry)throw Error('Нет файла '+row.path);
   add(entry._data.uncompressedSize,{...row,name:row.name||entry.name.split('/').pop().replace(/\.svg$/i,''),wrapped:!!data,read:()=>zipText20(entry,entry._data.uncompressedSize)})
  }
 }
 await activate20(name,entries);if(archiveKey){
 const set=active20();set.style35=archivedStyle;
 set.perItem35=entries.map(e=>({shape:e.shape35,fx:e.geometry35,effect:e.effect35}));
 await records20('put',set);applyArchive35(set);await cached35(archiveKey,set.id)
 }
}
$('openImport').onclick=()=>$('importFile').click();
$('importFile').onchange=async e=>{
 e.stopPropagation();const files=[...e.target.files];e.target.value='';if(!files.length)return;
 $('openImport').disabled=true;$('importStatus').textContent='Открываю…';
 try{await local20(files)}catch(err){$('importStatus').textContent='Ошибка · '+err.message}finally{$('openImport').disabled=false}
};

const set14=$('set14'),saved14=$('saved14'),dialog14=$('collect14');
let mine14=[],draft14=new Set(),chosen14=[],visible14=[],loadError14=false,saveQueue14=Promise.resolve();
function prefix14(){
 const v=set14.value;if(v==='classic')return '';
 if(active20())return fileStem13(active20().name)+'-';
 const named=mine14.find(m=>m.id===v);
 return (named?fileStem13(named.name).slice(0,42):v)+'-'
}
function base14(f,s){
 const k=f[0],m=meta14[k],world=m.kind==='world',national=world&&!f[3]&&!['CK','NU','AQ'].includes(k);
 if(s==='classic')return (world&&k!=='AQ'||k==='AF')&&(!f[3]||$('territory').checked)&&(k!=='AF2'||$('alt').checked);
 if(s==='un')return national&&!['PS','VA','XK','TW'].includes(k);
 if(s==='world')return national&&!['XK','TW'].includes(k);
 if(s==='plus')return national;
 if(s==='iso')return world&&k!=='XK';
 if(s==='ext')return world||m.extended||m.kind==='extra';
 if(s==='regions')return m.kind==='region';
 if(s==='history'||s==='org')return m.kind===s;
 if(s==='all'||s==='unique')return true;
 if(s==='custom')return chosen14.includes(k);
 if(types14[s])return m.parent===s&&m.kind==='region';
 return mine14.find(a=>a.id===s)?.codes.includes(k)
}
function rights35(source){
 if(source?.parents?.length){const labels=source.parents.map(p=>rights35({license:p.license,licenseUrl:p.licenseUrl}));return labels.find(r=>r.level==='red')||labels.find(r=>r.level==='yellow')||labels[0]}
 const l=(source?.license||'').toLowerCase(),url=source?.licenseUrl||'';
 if(/\b(nc|nd)\b|noncommercial|non.commercial|no.deriv|all rights reserved|fair use|editorial only/.test(l+' '+url))return {level:'red',label:'🔴 Исключён'};
 if(/\bcc0\b|public domain|общественное достояние/.test(l))return {level:'green',label:'🟢 CC0 / public domain'};
 return {level:'yellow',label:'🟡 Проверить права'}
}
let rightsSet35=null;
function showRights35(){
 const set=active20(),host=$('rights35');if(!host||set===rightsSet35)return;rightsSet35=set;
 host.replaceChildren();host.hidden=!set;if(!set)return;
 const summary=document.createElement('summary');summary.textContent='Источники и лицензии · '+set.rows.length;host.append(summary);
 for(let i=0;i<set.rows.length;i++){const p=document.createElement('p'),source=set.sources[i],r=rights35(source);p.textContent=r.label+' · '+set.rows[i][1]+' · '+(source?.license||'нет сведений');host.append(p)}
 const note=document.createElement('p');note.textContent=notice35(set.name);host.prepend(note);summary.after(note)
}
function notice35(name){return (/iso[\s_-]*7010/i.test(name)?'ISO 7010 · ранее был отказ Zoonar. ':'')+'Для похожих вариантов проверь различия перед отправкой.'}
function preflight35(source,icon=false){
 const doc=new DOMParser().parseFromString(source,'image/svg+xml'),root=doc.documentElement,issues=[];
 const box=(root.getAttribute('viewBox')||'').trim().split(/[ ,]+/).map(Number);
 const mp=box[2]*box[3]/1e6;
 if(box.length!==4||box[0]!==0||box[1]!==0||!Number.isFinite(mp)||mp<=0||!icon&&(mp<15||mp>65))issues.push('Артборд 0,0 · 15–65 Мп');
 if(root.querySelector('parsererror,image,feImage,text,foreignObject,filter,mask,clipPath'))issues.push('Остались маски, растр, текст или фильтры');
 if(root.querySelector('[stroke]:not([stroke="none"])'))issues.push('Остались обводки');
 if(root.querySelector('linearGradient,radialGradient')&&!document.getElementById('gradient35')?.checked)issues.push('Для градиента включи «Непрозрачные градиенты»');
 for(const n of root.querySelectorAll('[opacity],[fill-opacity],[stop-opacity],stop[style]')){
  if(['opacity','fill-opacity','stop-opacity'].some(k=>Number(n.style?.getPropertyValue(k)||n.getAttribute(k)||1)!==1)){issues.push('Осталась прозрачность');break}
 }
 for(const n of root.querySelectorAll('metadata,desc'))n.remove();
 for(const n of [...root.querySelectorAll('g,defs')].reverse())if(!n.children.length)n.remove();
 for(const n of root.querySelectorAll('path')){
  const cmds=svgpath(n.getAttribute('d')||'').abs().segments;
  let open=false,needs=false;
  for(const [op] of cmds){if(op==='M'&&open)needs=true;open=op!=='Z'}
  if(needs||open){const out=[];let active=false;for(const c of cmds){if(c[0]==='M'&&active)out.push(['Z']);out.push(c);active=c[0]!=='Z'}if(active)out.push(['Z']);n.setAttribute('d',out.map(c=>c[0]+c.slice(1).join(' ')).join(''))}
 }
 const xml=new XMLSerializer().serializeToString(root),size=new Blob([xml]).size;
 if(size>=45000000)issues.push('Файл '+(size/1e6).toFixed(2)+' МБ · предел 45 МБ');
 if(issues.length)throw Error(issues.join(' · '));return xml
}

function select14(s,area=null,filters=true){
 if(imported20.has(s))return imported20.get(s).rows.filter((f,i)=>rights35(imported20.get(s).sources[i]).level!=='red'&&(!area||area.includes(f[2])));
 let rows=data.filter(f=>base14(f,s)&&(!area||area.includes(f[2]))&&(!filters||!$('nohist14').checked||meta14[f[0]].kind!=='history')&&(!filters||!$('nospecial14').checked||!meta14[f[0]].special));
 if(s==='unique'||filters&&$('dedup14').checked){
  const best=new Map(),rank=f=>({world:0,region:2,extra:3,org:4,history:5}[meta14[f[0]].kind]+f[3]);
  for(const f of rows){const key=duplicate14[f[0]]||f[0];if(!best.has(key)||rank(f)<rank(best.get(key)))best.set(key,f)}
  rows=rows.filter(f=>best.get(duplicate14[f[0]]||f[0])===f)
 }
 return rows
}
function menus14(s=set14.value||'classic',id=saved14.value){
 const opts=(n,title,values)=>{const g=document.createElement('optgroup');g.label=title;for(const [k,v] of Object.entries(values))g.append(new Option(v+(k==='classic'?'':' · '+select14(k,null,false).length),k));n.append(g)};
 set14.replaceChildren();opts(set14,'Основные наборы',keys14);opts(set14,'Регионы стран',types14);
 if(imported20.size)opts(set14,"Импортированные SVG",Object.fromEntries([...imported20].map(([id,set])=>[id,set.name])));
 if(mine14.length)opts(set14,'Мои коллекции',Object.fromEntries(mine14.map(m=>[m.id,m.name])));
 if(chosen14.length)set14.add(new Option('Свой выбор · '+chosen14.length,'custom'));
 set14.value=s;if(!set14.value)set14.value='classic';
 saved14.replaceChildren(new Option('Мои наборы',''),...mine14.map(a=>new Option(a.name,a.id)));saved14.value=id||'';if(saved14.selectedIndex<0)saved14.selectedIndex=0;buttons14()
}
function buttons14(){for(const k of ['rename14','del14','update14'])$(k).disabled=!saved14.value}
function areas14(s){
 const allowed=new Set(select14(s).map(f=>f[2]));
 names.forEach((_,i)=>$('c'+i).checked=allowed.has(i))
}
function update14(){
 const external=!!active20();
 $('regions').closest('section').hidden=external;
 for(const k of ['nohist14','nospecial14','dedup14'])$(k).parentElement.hidden=external;
 $('manage14').hidden=external;
 const s=set14.value;
 for(const k of ['alt','territory'])$(k).parentElement.hidden=s!=='classic';
 $('dedup14').disabled=s==='unique';
 const full=select14(s),available=names.map((_,i)=>i).filter(i=>full.some(f=>f[2]===i));
 const ids=available.filter(i=>$('c'+i).checked),list=full.filter(f=>ids.includes(f[2]));
 names.forEach((_,i)=>{const c=$('c'+i);c.parentElement.hidden=!available.includes(i);c.disabled=!available.includes(i);$('n'+i).textContent=full.filter(f=>f[2]===i).length});
 $('all').textContent=ids.length===available.length?'Снять все':'Выбрать все';
 $('detail14').textContent='На листе '+list.length+' из '+full.length+(s==='iso'?' · AQ — проект True South':s==='all'?' · крупный лист, для экспорта удобнее «Пакет»':s==='plus'||s==='world'||s==='un'?' · Афганистан — де-факто':s==='classic'?' · настройки версии 13.5':s==='org'?' · проверь права на символику':s==='unique'||$('dedup14').checked?' · сравнение по образцу SVG':'');
 return {ids:ids.filter(i=>list.some(f=>f[2]===i)),list}
}
function validate14(arr){
 if(!Array.isArray(arr)||arr.length>250)throw Error('Неверный список наборов');
 return arr.map(a=>{if(!a||typeof a.name!=='string'||!a.name.trim()||!Array.isArray(a.codes))throw Error('Ошибка формата');
 const codes=[...new Set(a.codes.filter(k=>by14.has(k)))];if(!codes.length)throw Error('Нет знакомых кодов');
 return {id:/^s\d+$/.test(a.id)?a.id:newId14(),name:a.name.trim().slice(0,65),codes}})
}
function newId14(){return 's'+crypto.getRandomValues(new Uint32Array(2)).join('')}
async function init14(){
 try{
 if(!settingsStorage35.getItem('migration35')&&typeof indexedDB.databases==='function'){
 const known=await indexedDB.databases();if(known.some(db=>db.name==='vector-studio-imports')){
 const rows=await new Promise((resolve,reject)=>{const req=indexedDB.open('vector-studio-imports');req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result;const read=db.transaction('collections').objectStore('collections').getAll();read.onsuccess=()=>{db.close();resolve(read.result)};read.onerror=()=>{db.close();reject(read.error)}}});
 for(const row of rows)await records20('put',row)
 }
 settingsStorage35.setItem('migration35','done')
 }
 }catch{}
 try{for(const r of await records20('getAll'))imported20.set(r.id,r)}catch{}
 if(live)$('manage14').disabled=true;
 try{
 const rows=live?await desktopMasks135('collections'):JSON.parse(settingsStorage35.getItem('catalog14')||'[]');
 mine14=validate14(rows);
 if(!live)chosen14=JSON.parse(settingsStorage35.getItem('selection14')||'[]').filter(k=>by14.has(k));
 menus14(!live&&settingsStorage35.getItem('current14')||'classic');if(active20())areas14(set14.value)
 }catch{loadError14=true;menus14();$('msg14').textContent='Не удалось прочесть наборы. Сохрани копию JSON.'}
 finally{$('manage14').disabled=false}
}
function save14(){
 if(loadError14)return;
 const body=JSON.stringify(mine14);$('msg14').textContent='Сохранение…';
 saveQueue14=saveQueue14.then(async()=>{if(live)await desktopMasks135('collections-save',body);else settingsStorage35.setItem('catalog14',body);$('msg14').textContent='Сохранено'}).catch(()=>$('msg14').textContent='Сохрани копию JSON')
}
function current14(){
 if(batch12.running||live)return;
 try{settingsStorage35.setItem('current14',set14.value);settingsStorage35.setItem('selection14',JSON.stringify(chosen14))}catch{}
}
const norm14=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const searchIndex14=new Map(data.map(f=>[f[0],norm14([f[0],f[1],meta14[f[0]].ru,baseLetters[f[0]][4][2],types14[meta14[f[0]].parent]||''].join(' '))]));
const stamp14=new Map();
async function thumbnail14(img){
 const key=chunkById35.get(img.dataset.flag);if(key&&!readyChunks35.has(key)){try{await chunk35(key)}catch{return}if(!img.isConnected)return}
 const f=by14.get(img.dataset.flag),[k,,,,x,y,w,h,,g]=f;
 if(!stamp14.has(k))stamp14.set(k,URL.createObjectURL(new Blob(['<svg xmlns="'+svgNS+'" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="'+[x,y,w,h].join(' ')+'">'+g+'</svg>'],{type:'image/svg+xml'})));
 img.src=stamp14.get(k)
}
const observer14=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){observer14.unobserve(e.target);thumbnail14(e.target)}},{root:$('grid14'),rootMargin:'150px'});
function counts14(){
 $('picked14').textContent='Выбрано '+draft14.size+' · найдено '+visible14.length;
 $('apply14').disabled=$('new14').disabled=!draft14.size;
}
function grid14(scroll=true){
 const q=norm14($('search14').value.trim()),area=$('area14').value,s=$('filter14').value,grid=$('grid14'),frag=document.createDocumentFragment();
 visible14=select14(s,null,false).filter(f=>(!area||f[2]===+area)&&(!$('only14').checked||draft14.has(f[0]))&&searchIndex14.get(f[0]).includes(q));
 observer14.disconnect();
 for(const f of visible14){
 const [k,n]=f,m=meta14[k],a=document.createElement('label'),b=document.createElement('input'),pic=new Image(),t=document.createElement('span'),d=document.createElement('small');
 b.type='checkbox';b.checked=draft14.has(k);pic.dataset.flag=k;pic.alt='';t.textContent=n;
 d.textContent=[k,m.kind==='history'?'История':m.kind==='org'?'Организация':m.special?'Особый статус':k==='AQ'?'Проект флага':f[3]?'Территория':names[f[2]],duplicate14[k]?'Повтор':''].filter(Boolean).join(' · ');
 t.append(d);a.append(b,pic,t);frag.append(a);observer14.observe(pic);
 b.onchange=()=>{b.checked?draft14.add(k):draft14.delete(k);if($('only14').checked)grid14(false);else counts14()}
 }
 grid.replaceChildren(frag);if(scroll)grid.scrollTop=0;if(!visible14.length)grid.textContent='Нет совпадений';counts14()
}
for(const [k,n] of Object.entries({...keys14,...types14}))if(k!=='classic')$('filter14').add(new Option(n,k));
$('area14').add(new Option('Все континенты',''));names.forEach((n,i)=>$('area14').add(new Option(n,i)));
function resetFind14(){$('filter14').value='all';$('area14').value=$('search14').value='';$('only14').checked=false}
$('manage14').onclick=()=>{draft14=new Set(items.map(e=>e.f[0]));resetFind14();menus14(set14.value,set14.value);dialog14.showModal();grid14();$('search14').focus()};
$('cancel14').onclick=()=>dialog14.close();
for(const k of ['search14','area14','filter14','only14'])$(k).oninput=()=>grid14();
$('take14').onclick=()=>{for(const f of visible14)draft14.add(f[0]);grid14(false)};
$('drop14').onclick=()=>{for(const f of visible14)draft14.delete(f[0]);grid14(false)};
$('clear14').onclick=()=>{draft14.clear();grid14(false)};
saved14.onchange=()=>{buttons14();const m=mine14.find(x=>x.id===saved14.value);if(m){draft14=new Set(m.codes);resetFind14();$('only14').checked=true;grid14()}};
function name14(old=''){return prompt('Название коллекции',old)?.trim().slice(0,65)}
$('new14').onclick=()=>{const name=name14();if(!name||!draft14.size)return;if(mine14.length>=250){$('msg14').textContent='Достигнут предел в 250 наборов';return}const id=newId14();mine14.push({id,name,codes:[...draft14]});save14();menus14(set14.value,id)};
for(const key of ['update14','rename14','del14'])$(key).onclick=()=>{
 const a=mine14.find(x=>x.id===saved14.value);if(!a)return;
 if(key==='del14'){if(!confirm('Удалить «'+a.name+'»?'))return;mine14=mine14.filter(x=>x!==a)}
 if(key==='update14'){if(!draft14.size||!confirm('Обновить «'+a.name+'»?'))return;a.codes=[...draft14]}
 if(key==='rename14'){const n=name14(a.name);if(!n)return;a.name=n}
 const active=set14.value;if(active===a.id&&key==='del14')chosen14=a.codes;
 menus14(active===a.id&&key==='del14'?'custom':active,a.id);save14();if(active===a.id){areas14(set14.value);render()}
};
$('apply14').onclick=()=>{
 chosen14=[...draft14];const exact=mine14.find(m=>m.id===saved14.value&&m.codes.length===draft14.size&&m.codes.every(k=>draft14.has(k)));
 menus14(exact?.id||'custom');for(const k of ['dedup14','nohist14','nospecial14'])$(k).checked=false;
 areas14(set14.value);delete $('batch12').dataset.seed;dialog14.close();render()
};
$('out14').onclick=()=>{const a=document.createElement('a');a.download='Flag-Collections.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,collections:mine14},null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)};
$('in14').onclick=()=>$('json14').click();
$('json14').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const rows=validate14(JSON.parse(await f.text()).collections);
 if(rows.length+mine14.length>250)throw Error('limit');for(const row of rows)if(!mine14.some(a=>a.name===row.name&&a.codes.join()===row.codes.join()))mine14.push({...row,id:newId14()});
 menus14();save14()}catch(err){$('msg14').textContent='Не удалось импортировать JSON'}finally{e.target.value=''}};

// Store compressed bytes in Blobs, one SVG at a time. Each volume is a standalone ZIP32.
const utf12=new TextEncoder();
const crcTable12=Uint32Array.from({length:256},(_,n)=>{
 for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;
 return n>>>0
});
function crc12(bytes){
 let value=0xffffffff;
 for(let i=0;i<bytes.length;i++)value=(value>>>8)^crcTable12[(value^bytes[i])&255];
 return (value^0xffffffff)>>>0
}
function record12(...values){
 const bytes=new Uint8Array(values.reduce((n,v)=>n+(Array.isArray(v)?4:2),0)),view=new DataView(bytes.buffer);
 let i=0;
 for(const v of values)if(Array.isArray(v)){view.setUint32(i,v[0],true);i+=4}else{view.setUint16(i,v,true);i+=2}
 return bytes
}
class Zip12{
 constructor(){this.local=[];this.index=[];this.offset=0;this.entries=0}
 async add(name,text){
  const key=utf12.encode(name),raw=text instanceof Blob?new Uint8Array(await text.arrayBuffer()):utf12.encode(text),date=new Date();
  let method=0,data=new Blob([raw]);
  if(!/\.(jpg|png)$/i.test(name)&&typeof CompressionStream==='function'){
   try{data=await new Response(data.stream().pipeThrough(new CompressionStream('deflate-raw'))).blob();method=8}catch{}
  }
  const time=date.getHours()<<11|date.getMinutes()<<5|date.getSeconds()>>1;
  const day=(date.getFullYear()-1980)<<9|(date.getMonth()+1)<<5|date.getDate();
  const shared=[20,2048,method,time,day,[crc12(raw)],[data.size],[raw.length],key.length,0];
  const head=record12([0x04034b50],...shared);
  this.local.push(head,key,data);
  this.index.push(record12([0x02014b50],20,...shared,0,0,0,[0],[this.offset]),key);
  this.offset+=head.length+key.length+data.size;this.entries++
 }
 blob(){
  const size=this.index.reduce((s,p)=>s+p.length,0);
  return new Blob([...this.local,...this.index,record12([0x06054b50],0,0,this.entries,this.entries,[size],[this.offset],0)],{type:'application/zip'})
 }
}
async function write12(folder,path,body){
 const dirs=path.split('/'),name=dirs.pop();
 for(const dir of dirs)folder=await folder.getDirectoryHandle(dir,{create:true});
 const file=await folder.getFileHandle(name,{create:true}),writer=await file.createWritable();
 try{await writer.write(body);await writer.close()}catch(e){try{await writer.abort()}catch{}throw e}
}
// Read Illustrator's print program as data. Never execute PostScript.
function inspectEPS32(read,size){
 var count=0,phase=0,binary=false,expectOp=false,opaque=false,reason="",tail="",packed=false,ended=false;
 var header=read(0,Math.min(size,8192)),start=0,end=size;
 function le(s,i){return s.charCodeAt(i)+256*s.charCodeAt(i+1)+65536*s.charCodeAt(i+2)+16777216*s.charCodeAt(i+3)}
 if(header.charCodeAt(0)===197&&header.charCodeAt(1)===208){
  start=le(header,4);end=start+le(header,8);if(start<28||end>size)return {status:"unknown",count:0};
  header=read(start,Math.min(8192,end-start))
 }
 if(header.indexOf("%!PS-Adobe-")!==0||!/%AI9_PrintingDataBegin/.test(header))return {status:"unknown",count:0};
 var dec="currentfile /ASCII85Decode filter /FlateDecode filter cvx exec",inflater=null,digits=0,word=0,bytes=[],expanded=0;
 function line(s){
  if(phase===0){if(/^%%Page:\s/.test(s))phase=1;return}
  if(phase===1){if(s==="%%EndPageSetup")phase=2;return}
  if(phase!==2)return;
  if(/^%AI9_PrivateDataBegin|^%%EOF/.test(s)){opaque=true;phase=3;return}
  if(binary){
   if(expectOp&&s){expectOp=false;if(/^\s*(img|image|imagemask|colorimage)\s*$/.test(s))count++;else opaque=true}
   if(/^%%EndBinary/.test(s))binary=false;
   return
  }
  if(/^%%PageTrailer\s*$/.test(s)){phase=3;return}
  if(/^%%BeginBinary:/.test(s)){binary=true;expectOp=true;return}
  if(s===dec&&!packed){packed=true;return}
  if(/^%%BeginData:/.test(s)){if(!/^%%BeginData:\s*\d+ ASCII Bytes\s*$/.test(s))opaque=true;else reason="data";return}
  if(/^%%BeginDocument/.test(s)||/\b(?:cvx\s+exec|SubFileDecode)\b/.test(s))opaque=true;
  if(/^\s*%/.test(s))return;
  if(/(?:^|\s)(?:img|image|imagemask|colorimage)\s*(?:%.*)?$/.test(s))count++
 }
 function feed(s){
  var lines=(tail+s).split(/\r\n|\r|\n/);tail=lines.pop();
  for(var i=0;i<lines.length;i++)line(lines[i])
 }
 function unpack(s,isLastChunk){
  if(!inflater){
   var Inflate=inflate32();inflater=new Inflate({chunkSize:32768});
   inflater.onData=function(data){expanded+=data.length;if(expanded>768000000)throw Error("EPS too large");var chunks=[];for(var i=0;i<data.length;i+=2048)chunks.push(String.fromCharCode.apply(null,data.subarray?data.subarray(i,i+2048):data.slice(i,i+2048)));feed(chunks.join(""))}
  }
  function emit(n){bytes.push((word>>>24)&255);if(n>1)bytes.push((word>>>16)&255);if(n>2)bytes.push((word>>>8)&255);if(n>3)bytes.push(word&255);word=0;digits=0}
  for(var j=0;j<s.length;j++){
   var c=s.charCodeAt(j);if(c<=32)continue;
   if(c===122&&!digits){word=0;emit(4);continue}
   if(c<33||c>117)throw Error("ASCII85");
   word=word*85+c-33;if(++digits===5)emit(4)
  }
  if(isLastChunk&&digits){var n=digits;if(n===1)throw Error("ASCII85 tail");while(digits++<5)word=word*85+84;emit(n-1)}
  if(bytes.length||isLastChunk){if(!inflater.ended&&!inflater.push(bytes,isLastChunk))throw Error("Flate");bytes=[]}
  if(isLastChunk){if(!inflater.ended||inflater.err)throw Error("Incomplete Flate");ended=true}
 }
 var input="";
 try{
  for(var pos=start;pos<end&&phase!==3;){
   var length=Math.min(65536,end-pos),data=read(pos,length);if(data.length!==length)throw Error("Read");pos+=length;
   var lines=(input+data).split(/\r\n|\r|\n/);input=lines.pop();
   for(var i=0;i<lines.length&&phase!==3;i++){
    var s=lines[i];
    if(packed&&!ended){var mark=s.indexOf("~>");unpack(mark<0?s:s.slice(0,mark),mark>=0)}
    else line(s)
   }
   if(input.length>1600000)throw Error("Unsupported line")
  }
  if(phase!==3)line(input)
 }catch(e){opaque=true}
 var ok=phase===3&&!binary&&!opaque&&(!reason||packed&&ended);
 return {status:count?"raster":ok?"clear":"unknown",count:count}
}
function auditText32(result,size){
 var weight=(size/1000000).toFixed(3)+" МБ ("+size+" байт)",limit=size>45000000?"выше лимита 45 МБ":size>40000000?"выше цели 40 МБ":"в пределах 40 МБ";
 var note=result.status==="raster"?"Обнаружен растр в печатной части: "+result.count:result.status==="clear"?"Растровые команды в печатной части не обнаружены":"Печатная часть не распознана полностью — требуется ручная проверка";
 return weight+" | "+limit+" | "+note
}

function inflate32(){/*(The MIT License)

Copyright (C) 2014-2017 by Vitaly Puzrin and Andrei Tuputcyn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
return (new Function(["var module={exports:{}},exports=module.exports;\n!function(e){if(\"object\"==typeof exports&&\"undefined\"!=typeof module)module.exports=e();else if(\"function\"==typeof define&&define.amd)define([],e);else{(\"undefined\"!=typeof window?window:\"undefined\"!=ty",
"peof global?global:\"undefined\"!=typeof self?self:this).pako=e()}}(function(){return function r(o,s,f){function l(t,e){if(!s[t]){if(!o[t]){var i=\"function\"==typeof require&&require;if(!e&&i)return i(t,!0);if(d)return d(t,!0);var n=new Error(\"Cannot fi",
"nd module '\"+t+\"'\");throw n.code=\"MODULE_NOT_FOUND\",n}var a=s[t]={exports:{}};o[t][0].call(a.exports,function(e){return l(o[t][1][e]||e)},a,a.exports,r,o,s,f)}return s[t].exports}for(var d=\"function\"==typeof require&&require,e=0;e<f.length;e++)l(f[e]",
");return l}({1:[function(e,t,i){\"use strict\";var n=\"undefined\"!=typeof Uint8Array&&\"undefined\"!=typeof Uint16Array&&\"undefined\"!=typeof Int32Array;i.assign=function(e){for(var t,i,n=Array.prototype.slice.call(arguments,1);n.length;){var a=n.shift();i",
"f(a){if(\"object\"!=typeof a)throw new TypeError(a+\"must be non-object\");for(var r in a)t=a,i=r,Object.prototype.hasOwnProperty.call(t,i)&&(e[r]=a[r])}}return e},i.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)}",
";var a={arraySet:function(e,t,i,n,a){if(t.subarray&&e.subarray)e.set(t.subarray(i,i+n),a);else for(var r=0;r<n;r++)e[a+r]=t[i+r]},flattenChunks:function(e){var t,i,n,a,r,o;for(t=n=0,i=e.length;t<i;t++)n+=e[t].length;for(o=new Uint8Array(n),t=a=0,i=e.",
"length;t<i;t++)r=e[t],o.set(r,a),a+=r.length;return o}},r={arraySet:function(e,t,i,n,a){for(var r=0;r<n;r++)e[a+r]=t[i+r]},flattenChunks:function(e){return[].concat.apply([],e)}};i.setTyped=function(e){e?(i.Buf8=Uint8Array,i.Buf16=Uint16Array,i.Buf32",
"=Int32Array,i.assign(i,a)):(i.Buf8=Array,i.Buf16=Array,i.Buf32=Array,i.assign(i,r))},i.setTyped(n)},{}],2:[function(e,t,i){\"use strict\";var f=e(\"./common\"),a=!0,r=!0;try{String.fromCharCode.apply(null,[0])}catch(e){a=!1}try{String.fromCharCode.apply(",
"null,new Uint8Array(1))}catch(e){r=!1}for(var l=new f.Buf8(256),n=0;n<256;n++)l[n]=252<=n?6:248<=n?5:240<=n?4:224<=n?3:192<=n?2:1;function d(e,t){if(t<65534&&(e.subarray&&r||!e.subarray&&a))return String.fromCharCode.apply(null,f.shrinkBuf(e,t));for(",
"var i=\"\",n=0;n<t;n++)i+=String.fromCharCode(e[n]);return i}l[254]=l[254]=1,i.string2buf=function(e){var t,i,n,a,r,o=e.length,s=0;for(a=0;a<o;a++)55296==(64512&(i=e.charCodeAt(a)))&&a+1<o&&56320==(64512&(n=e.charCodeAt(a+1)))&&(i=65536+(i-55296<<10)+(",
"n-56320),a++),s+=i<128?1:i<2048?2:i<65536?3:4;for(t=new f.Buf8(s),a=r=0;r<s;a++)55296==(64512&(i=e.charCodeAt(a)))&&a+1<o&&56320==(64512&(n=e.charCodeAt(a+1)))&&(i=65536+(i-55296<<10)+(n-56320),a++),i<128?t[r++]=i:(i<2048?t[r++]=192|i>>>6:(i<65536?t[",
"r++]=224|i>>>12:(t[r++]=240|i>>>18,t[r++]=128|i>>>12&63),t[r++]=128|i>>>6&63),t[r++]=128|63&i);return t},i.buf2binstring=function(e){return d(e,e.length)},i.binstring2buf=function(e){for(var t=new f.Buf8(e.length),i=0,n=t.length;i<n;i++)t[i]=e.charCo",
"deAt(i);return t},i.buf2string=function(e,t){var i,n,a,r,o=t||e.length,s=new Array(2*o);for(i=n=0;i<o;)if((a=e[i++])<128)s[n++]=a;else if(4<(r=l[a]))s[n++]=65533,i+=r-1;else{for(a&=2===r?31:3===r?15:7;1<r&&i<o;)a=a<<6|63&e[i++],r--;1<r?s[n++]=65533:a",
"<65536?s[n++]=a:(a-=65536,s[n++]=55296|a>>10&1023,s[n++]=56320|1023&a)}return d(s,n)},i.utf8border=function(e,t){var i;for((t=t||e.length)>e.length&&(t=e.length),i=t-1;0<=i&&128==(192&e[i]);)i--;return i<0?t:0===i?t:i+l[e[i]]>t?i:t}},{\"./common\":1}],",
"3:[function(e,t,i){\"use strict\";t.exports=function(e,t,i,n){for(var a=65535&e|0,r=e>>>16&65535|0,o=0;0!==i;){for(i-=o=2e3<i?2e3:i;r=r+(a=a+t[n++]|0)|0,--o;);a%=65521,r%=65521}return a|r<<16|0}},{}],4:[function(e,t,i){\"use strict\";t.exports={Z_NO_FLUS",
"H:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRE",
"SSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],5:[function(e,t,i){\"use strict\";var s=function(){for(var e,t=[],i=0;i<256;i++){e=i;for(var n=0;n<8;n++)e=1&e?3988292384^e",
">>>1:e>>>1;t[i]=e}return t}();t.exports=function(e,t,i,n){var a=s,r=n+i;e^=-1;for(var o=n;o<r;o++)e=e>>>8^a[255&(e^t[o])];return-1^e}},{}],6:[function(e,t,i){\"use strict\";t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra",
"=null,this.extra_len=0,this.name=\"\",this.comment=\"\",this.hcrc=0,this.done=!1}},{}],7:[function(e,t,i){\"use strict\";t.exports=function(e,t){var i,n,a,r,o,s,f,l,d,c,u,h,b,m,w,k,_,g,v,p,x,y,S,E,Z;i=e.state,n=e.next_in,E=e.input,a=n+(e.avail_in-5),r=e.ne",
"xt_out,Z=e.output,o=r-(t-e.avail_out),s=r+(e.avail_out-257),f=i.dmax,l=i.wsize,d=i.whave,c=i.wnext,u=i.window,h=i.hold,b=i.bits,m=i.lencode,w=i.distcode,k=(1<<i.lenbits)-1,_=(1<<i.distbits)-1;e:do{b<15&&(h+=E[n++]<<b,b+=8,h+=E[n++]<<b,b+=8),g=m[h&k];",
"t:for(;;){if(h>>>=v=g>>>24,b-=v,0===(v=g>>>16&255))Z[r++]=65535&g;else{if(!(16&v)){if(0==(64&v)){g=m[(65535&g)+(h&(1<<v)-1)];continue t}if(32&v){i.mode=12;break e}e.msg=\"invalid literal/length code\",i.mode=30;break e}p=65535&g,(v&=15)&&(b<v&&(h+=E[n+",
"+]<<b,b+=8),p+=h&(1<<v)-1,h>>>=v,b-=v),b<15&&(h+=E[n++]<<b,b+=8,h+=E[n++]<<b,b+=8),g=w[h&_];i:for(;;){if(h>>>=v=g>>>24,b-=v,!(16&(v=g>>>16&255))){if(0==(64&v)){g=w[(65535&g)+(h&(1<<v)-1)];continue i}e.msg=\"invalid distance code\",i.mode=30;break e}if(",
"x=65535&g,b<(v&=15)&&(h+=E[n++]<<b,(b+=8)<v&&(h+=E[n++]<<b,b+=8)),f<(x+=h&(1<<v)-1)){e.msg=\"invalid distance too far back\",i.mode=30;break e}if(h>>>=v,b-=v,(v=r-o)<x){if(d<(v=x-v)&&i.sane){e.msg=\"invalid distance too far back\",i.mode=30;break e}if(S=",
"u,(y=0)===c){if(y+=l-v,v<p){for(p-=v;Z[r++]=u[y++],--v;);y=r-x,S=Z}}else if(c<v){if(y+=l+c-v,(v-=c)<p){for(p-=v;Z[r++]=u[y++],--v;);if(y=0,c<p){for(p-=v=c;Z[r++]=u[y++],--v;);y=r-x,S=Z}}}else if(y+=c-v,v<p){for(p-=v;Z[r++]=u[y++],--v;);y=r-x,S=Z}for(",
";2<p;)Z[r++]=S[y++],Z[r++]=S[y++],Z[r++]=S[y++],p-=3;p&&(Z[r++]=S[y++],1<p&&(Z[r++]=S[y++]))}else{for(y=r-x;Z[r++]=Z[y++],Z[r++]=Z[y++],Z[r++]=Z[y++],2<(p-=3););p&&(Z[r++]=Z[y++],1<p&&(Z[r++]=Z[y++]))}break}}break}}while(n<a&&r<s);n-=p=b>>3,h&=(1<<(b",
"-=p<<3))-1,e.next_in=n,e.next_out=r,e.avail_in=n<a?a-n+5:5-(n-a),e.avail_out=r<s?s-r+257:257-(r-s),i.hold=h,i.bits=b}},{}],8:[function(e,t,i){\"use strict\";var z=e(\"../utils/common\"),R=e(\"./adler32\"),N=e(\"./crc32\"),O=e(\"./inffast\"),C=e(\"./inftrees\"),I",
"=1,D=2,T=0,U=-2,F=1,n=852,a=592;function L(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function r(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbit",
"s=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.ne",
"xt=null,this.lens=new z.Buf16(320),this.work=new z.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function o(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg=\"\",t.wrap&&(e.adler=1&t.wrap),",
"t.mode=F,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new z.Buf32(n),t.distcode=t.distdyn=new z.Buf32(a),t.sane=1,t.back=-1,T):U}function s(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,o(e",
")):U}function f(e,t){var i,n;return e&&e.state?(n=e.state,t<0?(i=0,t=-t):(i=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?U:(null!==n.window&&n.wbits!==t&&(n.window=null),n.wrap=i,n.wbits=t,s(e))):U}function l(e,t){var i,n;return e?(n=new r,(e.state=n).wind",
"ow=null,(i=f(e,t))!==T&&(e.state=null),i):U}var d,c,u=!0;function H(e){if(u){var t;for(d=new z.Buf32(512),c=new z.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(C(I,e.lens,0,288,d,",
"0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;C(D,e.lens,0,32,c,0,e.work,{bits:5}),u=!1}e.lencode=d,e.lenbits=9,e.distcode=c,e.distbits=5}function j(e,t,i,n){var a,r=e.state;return null===r.window&&(r.wsize=1<<r.wbits,r.wnext=0,r.whave=0,r.window=new z.",
"Buf8(r.wsize)),n>=r.wsize?(z.arraySet(r.window,t,i-r.wsize,r.wsize,0),r.wnext=0,r.whave=r.wsize):(n<(a=r.wsize-r.wnext)&&(a=n),z.arraySet(r.window,t,i-n,a,r.wnext),(n-=a)?(z.arraySet(r.window,t,i-n,n,0),r.wnext=n,r.whave=r.wsize):(r.wnext+=a,r.wnext=",
"==r.wsize&&(r.wnext=0),r.whave<r.wsize&&(r.whave+=a))),0}i.inflateReset=s,i.inflateReset2=f,i.inflateResetKeep=o,i.inflateInit=function(e){return l(e,15)},i.inflateInit2=l,i.inflate=function(e,t){var i,n,a,r,o,s,f,l,d,c,u,h,b,m,w,k,_,g,v,p,x,y,S,E,Z=",
"0,B=new z.Buf8(4),A=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&0!==e.avail_in)return U;12===(i=e.state).mode&&(i.mode=13),o=e.next_out,a=e.output,f=e.avail_out,r=e.next_in,n=e.input,s=e.avail_in,l=i.hold,d=",
"i.bits,c=s,u=f,y=T;e:for(;;)switch(i.mode){case F:if(0===i.wrap){i.mode=13;break}for(;d<16;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(2&i.wrap&&35615===l){B[i.check=0]=255&l,B[1]=l>>>8&255,i.check=N(i.check,B,2,0),d=l=0,i.mode=2;break}if(i.flags=0,i",
".head&&(i.head.done=!1),!(1&i.wrap)||(((255&l)<<8)+(l>>8))%31){e.msg=\"incorrect header check\",i.mode=30;break}if(8!=(15&l)){e.msg=\"unknown compression method\",i.mode=30;break}if(d-=4,x=8+(15&(l>>>=4)),0===i.wbits)i.wbits=x;else if(x>i.wbits){e.msg=\"i",
"nvalid window size\",i.mode=30;break}i.dmax=1<<x,e.adler=i.check=1,i.mode=512&l?10:12,d=l=0;break;case 2:for(;d<16;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(i.flags=l,8!=(255&i.flags)){e.msg=\"unknown compression method\",i.mode=30;break}if(57344&i.fl",
"ags){e.msg=\"unknown header flags set\",i.mode=30;break}i.head&&(i.head.text=l>>8&1),512&i.flags&&(B[0]=255&l,B[1]=l>>>8&255,i.check=N(i.check,B,2,0)),d=l=0,i.mode=3;case 3:for(;d<32;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}i.head&&(i.head.time=l),512&",
"i.flags&&(B[0]=255&l,B[1]=l>>>8&255,B[2]=l>>>16&255,B[3]=l>>>24&255,i.check=N(i.check,B,4,0)),d=l=0,i.mode=4;case 4:for(;d<16;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}i.head&&(i.head.xflags=255&l,i.head.os=l>>8),512&i.flags&&(B[0]=255&l,B[1]=l>>>8&25",
"5,i.check=N(i.check,B,2,0)),d=l=0,i.mode=5;case 5:if(1024&i.flags){for(;d<16;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}i.length=l,i.head&&(i.head.extra_len=l),512&i.flags&&(B[0]=255&l,B[1]=l>>>8&255,i.check=N(i.check,B,2,0)),d=l=0}else i.head&&(i.head",
".extra=null);i.mode=6;case 6:if(1024&i.flags&&(s<(h=i.length)&&(h=s),h&&(i.head&&(x=i.head.extra_len-i.length,i.head.extra||(i.head.extra=new Array(i.head.extra_len)),z.arraySet(i.head.extra,n,r,h,x)),512&i.flags&&(i.check=N(i.check,n,h,r)),s-=h,r+=h",
",i.length-=h),i.length))break e;i.length=0,i.mode=7;case 7:if(2048&i.flags){if(0===s)break e;for(h=0;x=n[r+h++],i.head&&x&&i.length<65536&&(i.head.name+=String.fromCharCode(x)),x&&h<s;);if(512&i.flags&&(i.check=N(i.check,n,h,r)),s-=h,r+=h,x)break e}e",
"lse i.head&&(i.head.name=null);i.length=0,i.mode=8;case 8:if(4096&i.flags){if(0===s)break e;for(h=0;x=n[r+h++],i.head&&x&&i.length<65536&&(i.head.comment+=String.fromCharCode(x)),x&&h<s;);if(512&i.flags&&(i.check=N(i.check,n,h,r)),s-=h,r+=h,x)break e",
"}else i.head&&(i.head.comment=null);i.mode=9;case 9:if(512&i.flags){for(;d<16;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(l!==(65535&i.check)){e.msg=\"header crc mismatch\",i.mode=30;break}d=l=0}i.head&&(i.head.hcrc=i.flags>>9&1,i.head.done=!0),e.adler",
"=i.check=0,i.mode=12;break;case 10:for(;d<32;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}e.adler=i.check=L(l),d=l=0,i.mode=11;case 11:if(0===i.havedict)return e.next_out=o,e.avail_out=f,e.next_in=r,e.avail_in=s,i.hold=l,i.bits=d,2;e.adler=i.check=1,i.mo",
"de=12;case 12:if(5===t||6===t)break e;case 13:if(i.last){l>>>=7&d,d-=7&d,i.mode=27;break}for(;d<3;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}switch(i.last=1&l,d-=1,3&(l>>>=1)){case 0:i.mode=14;break;case 1:if(H(i),i.mode=20,6!==t)break;l>>>=2,d-=2;brea",
"k e;case 2:i.mode=17;break;case 3:e.msg=\"invalid block type\",i.mode=30}l>>>=2,d-=2;break;case 14:for(l>>>=7&d,d-=7&d;d<32;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if((65535&l)!=(l>>>16^65535)){e.msg=\"invalid stored block lengths\",i.mode=30;break}if(i",
".length=65535&l,d=l=0,i.mode=15,6===t)break e;case 15:i.mode=16;case 16:if(h=i.length){if(s<h&&(h=s),f<h&&(h=f),0===h)break e;z.arraySet(a,n,r,h,o),s-=h,r+=h,f-=h,o+=h,i.length-=h;break}i.mode=12;break;case 17:for(;d<14;){if(0===s)break e;s--,l+=n[r+",
"+]<<d,d+=8}if(i.nlen=257+(31&l),l>>>=5,d-=5,i.ndist=1+(31&l),l>>>=5,d-=5,i.ncode=4+(15&l),l>>>=4,d-=4,286<i.nlen||30<i.ndist){e.msg=\"too many length or distance symbols\",i.mode=30;break}i.have=0,i.mode=18;case 18:for(;i.have<i.ncode;){for(;d<3;){if(0",
"===s)break e;s--,l+=n[r++]<<d,d+=8}i.lens[A[i.have++]]=7&l,l>>>=3,d-=3}for(;i.have<19;)i.lens[A[i.have++]]=0;if(i.lencode=i.lendyn,i.lenbits=7,S={bits:i.lenbits},y=C(0,i.lens,0,19,i.lencode,0,i.work,S),i.lenbits=S.bits,y){e.msg=\"invalid code lengths ",
"set\",i.mode=30;break}i.have=0,i.mode=19;case 19:for(;i.have<i.nlen+i.ndist;){for(;k=(Z=i.lencode[l&(1<<i.lenbits)-1])>>>16&255,_=65535&Z,!((w=Z>>>24)<=d);){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(_<16)l>>>=w,d-=w,i.lens[i.have++]=_;else{if(16===_){",
"for(E=w+2;d<E;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(l>>>=w,d-=w,0===i.have){e.msg=\"invalid bit length repeat\",i.mode=30;break}x=i.lens[i.have-1],h=3+(3&l),l>>>=2,d-=2}else if(17===_){for(E=w+3;d<E;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}d-=w,x",
"=0,h=3+(7&(l>>>=w)),l>>>=3,d-=3}else{for(E=w+7;d<E;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}d-=w,x=0,h=11+(127&(l>>>=w)),l>>>=7,d-=7}if(i.have+h>i.nlen+i.ndist){e.msg=\"invalid bit length repeat\",i.mode=30;break}for(;h--;)i.lens[i.have++]=x}}if(30===i",
".mode)break;if(0===i.lens[256]){e.msg=\"invalid code -- missing end-of-block\",i.mode=30;break}if(i.lenbits=9,S={bits:i.lenbits},y=C(I,i.lens,0,i.nlen,i.lencode,0,i.work,S),i.lenbits=S.bits,y){e.msg=\"invalid literal/lengths set\",i.mode=30;break}if(i.di",
"stbits=6,i.distcode=i.distdyn,S={bits:i.distbits},y=C(D,i.lens,i.nlen,i.ndist,i.distcode,0,i.work,S),i.distbits=S.bits,y){e.msg=\"invalid distances set\",i.mode=30;break}if(i.mode=20,6===t)break e;case 20:i.mode=21;case 21:if(6<=s&&258<=f){e.next_out=o",
",e.avail_out=f,e.next_in=r,e.avail_in=s,i.hold=l,i.bits=d,O(e,u),o=e.next_out,a=e.output,f=e.avail_out,r=e.next_in,n=e.input,s=e.avail_in,l=i.hold,d=i.bits,12===i.mode&&(i.back=-1);break}for(i.back=0;k=(Z=i.lencode[l&(1<<i.lenbits)-1])>>>16&255,_=655",
"35&Z,!((w=Z>>>24)<=d);){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(k&&0==(240&k)){for(g=w,v=k,p=_;k=(Z=i.lencode[p+((l&(1<<g+v)-1)>>g)])>>>16&255,_=65535&Z,!(g+(w=Z>>>24)<=d);){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}l>>>=g,d-=g,i.back+=g}if(l>>>=w,d-=",
"w,i.back+=w,i.length=_,0===k){i.mode=26;break}if(32&k){i.back=-1,i.mode=12;break}if(64&k){e.msg=\"invalid literal/length code\",i.mode=30;break}i.extra=15&k,i.mode=22;case 22:if(i.extra){for(E=i.extra;d<E;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}i.leng",
"th+=l&(1<<i.extra)-1,l>>>=i.extra,d-=i.extra,i.back+=i.extra}i.was=i.length,i.mode=23;case 23:for(;k=(Z=i.distcode[l&(1<<i.distbits)-1])>>>16&255,_=65535&Z,!((w=Z>>>24)<=d);){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(0==(240&k)){for(g=w,v=k,p=_;k=(Z=",
"i.distcode[p+((l&(1<<g+v)-1)>>g)])>>>16&255,_=65535&Z,!(g+(w=Z>>>24)<=d);){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}l>>>=g,d-=g,i.back+=g}if(l>>>=w,d-=w,i.back+=w,64&k){e.msg=\"invalid distance code\",i.mode=30;break}i.offset=_,i.extra=15&k,i.mode=24;cas",
"e 24:if(i.extra){for(E=i.extra;d<E;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}i.offset+=l&(1<<i.extra)-1,l>>>=i.extra,d-=i.extra,i.back+=i.extra}if(i.offset>i.dmax){e.msg=\"invalid distance too far back\",i.mode=30;break}i.mode=25;case 25:if(0===f)break ",
"e;if(h=u-f,i.offset>h){if((h=i.offset-h)>i.whave&&i.sane){e.msg=\"invalid distance too far back\",i.mode=30;break}h>i.wnext?(h-=i.wnext,b=i.wsize-h):b=i.wnext-h,h>i.length&&(h=i.length),m=i.window}else m=a,b=o-i.offset,h=i.length;for(f<h&&(h=f),f-=h,i.",
"length-=h;a[o++]=m[b++],--h;);0===i.length&&(i.mode=21);break;case 26:if(0===f)break e;a[o++]=i.length,f--,i.mode=21;break;case 27:if(i.wrap){for(;d<32;){if(0===s)break e;s--,l|=n[r++]<<d,d+=8}if(u-=f,e.total_out+=u,i.total+=u,u&&(e.adler=i.check=i.f",
"lags?N(i.check,a,u,o-u):R(i.check,a,u,o-u)),u=f,(i.flags?l:L(l))!==i.check){e.msg=\"incorrect data check\",i.mode=30;break}d=l=0}i.mode=28;case 28:if(i.wrap&&i.flags){for(;d<32;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(l!==(4294967295&i.total)){e.msg",
"=\"incorrect length check\",i.mode=30;break}d=l=0}i.mode=29;case 29:y=1;break e;case 30:y=-3;break e;case 31:return-4;case 32:default:return U}return e.next_out=o,e.avail_out=f,e.next_in=r,e.avail_in=s,i.hold=l,i.bits=d,(i.wsize||u!==e.avail_out&&i.mod",
"e<30&&(i.mode<27||4!==t))&&j(e,e.output,e.next_out,u-e.avail_out)?(i.mode=31,-4):(c-=e.avail_in,u-=e.avail_out,e.total_in+=c,e.total_out+=u,i.total+=u,i.wrap&&u&&(e.adler=i.check=i.flags?N(i.check,a,u,e.next_out-u):R(i.check,a,u,e.next_out-u)),e.data",
"_type=i.bits+(i.last?64:0)+(12===i.mode?128:0)+(20===i.mode||15===i.mode?256:0),(0===c&&0===u||4===t)&&y===T&&(y=-5),y)},i.inflateEnd=function(e){if(!e||!e.state)return U;var t=e.state;return t.window&&(t.window=null),e.state=null,T},i.inflateGetHead",
"er=function(e,t){var i;return e&&e.state?0==(2&(i=e.state).wrap)?U:((i.head=t).done=!1,T):U},i.inflateSetDictionary=function(e,t){var i,n=t.length;return e&&e.state?0!==(i=e.state).wrap&&11!==i.mode?U:11===i.mode&&R(1,t,n,0)!==i.check?-3:j(e,t,n,n)?(",
"i.mode=31,-4):(i.havedict=1,T):U},i.inflateInfo=\"pako inflate (from Nodeca project)\"},{\"../utils/common\":1,\"./adler32\":3,\"./crc32\":5,\"./inffast\":7,\"./inftrees\":9}],9:[function(e,t,i){\"use strict\";var I=e(\"../utils/common\"),D=[3,4,5,6,7,8,9,10,11,13,1",
"5,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],T=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],U=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097",
",6145,8193,12289,16385,24577,0,0],F=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,i,n,a,r,o,s){var f,l,d,c,u,h,b,m,w,k=s.bits,_=0,g=0,v=0,p=0,x=0,y=0,S=0,E=0,Z=0,B=0,A=null,z=",
"0,R=new I.Buf16(16),N=new I.Buf16(16),O=null,C=0;for(_=0;_<=15;_++)R[_]=0;for(g=0;g<n;g++)R[t[i+g]]++;for(x=k,p=15;1<=p&&0===R[p];p--);if(p<x&&(x=p),0===p)return a[r++]=20971520,a[r++]=20971520,s.bits=1,0;for(v=1;v<p&&0===R[v];v++);for(x<v&&(x=v),_=E",
"=1;_<=15;_++)if(E<<=1,(E-=R[_])<0)return-1;if(0<E&&(0===e||1!==p))return-1;for(N[1]=0,_=1;_<15;_++)N[_+1]=N[_]+R[_];for(g=0;g<n;g++)0!==t[i+g]&&(o[N[t[i+g]]++]=g);if(0===e?(A=O=o,h=19):1===e?(A=D,z-=257,O=T,C-=257,h=256):(A=U,O=F,h=-1),_=v,u=r,S=g=B=",
"0,d=-1,c=(Z=1<<(y=x))-1,1===e&&852<Z||2===e&&592<Z)return 1;for(;;){for(b=_-S,o[g]<h?(m=0,w=o[g]):o[g]>h?(m=O[C+o[g]],w=A[z+o[g]]):(m=96,w=0),f=1<<_-S,v=l=1<<y;a[u+(B>>S)+(l-=f)]=b<<24|m<<16|w|0,0!==l;);for(f=1<<_-1;B&f;)f>>=1;if(0!==f?(B&=f-1,B+=f):",
"B=0,g++,0==--R[_]){if(_===p)break;_=t[i+o[g]]}if(x<_&&(B&c)!==d){for(0===S&&(S=x),u+=v,E=1<<(y=_-S);y+S<p&&!((E-=R[y+S])<=0);)y++,E<<=1;if(Z+=1<<y,1===e&&852<Z||2===e&&592<Z)return 1;a[d=B&c]=x<<24|y<<16|u-r|0}}return 0!==B&&(a[u+B]=_-S<<24|64<<16|0)",
",s.bits=x,0}},{\"../utils/common\":1}],10:[function(e,t,i){\"use strict\";t.exports={2:\"need dictionary\",1:\"stream end\",0:\"\",\"-1\":\"file error\",\"-2\":\"stream error\",\"-3\":\"data error\",\"-4\":\"insufficient memory\",\"-5\":\"buffer error\",\"-6\":\"incompatible version",
"\"}},{}],11:[function(e,t,i){\"use strict\";t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg=\"\",this.state=null,this.data_type=2,this.adler=0}",
"},{}],\"/lib/inflate.js\":[function(e,t,i){\"use strict\";var c=e(\"./zlib/inflate\"),u=e(\"./utils/common\"),h=e(\"./utils/strings\"),b=e(\"./zlib/constants\"),n=e(\"./zlib/messages\"),a=e(\"./zlib/zstream\"),r=e(\"./zlib/gzheader\"),m=Object.prototype.toString;funct",
"ion o(e){if(!(this instanceof o))return new o(e);this.options=u.assign({chunkSize:16384,windowBits:0,to:\"\"},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,0===t.windowBits&&(t.windowBits=-15)),!(0<=t.wi",
"ndowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&0==(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg=\"\",this.ended=!1,this.chunks=[],this.strm=new a,this.strm.avail_out=0;var i=c.inflateInit2(",
"this.strm,t.windowBits);if(i!==b.Z_OK)throw new Error(n[i]);if(this.header=new r,c.inflateGetHeader(this.strm,this.header),t.dictionary&&(\"string\"==typeof t.dictionary?t.dictionary=h.string2buf(t.dictionary):\"[object ArrayBuffer]\"===m.call(t.dictiona",
"ry)&&(t.dictionary=new Uint8Array(t.dictionary)),t.raw&&(i=c.inflateSetDictionary(this.strm,t.dictionary))!==b.Z_OK))throw new Error(n[i])}function s(e,t){var i=new o(t);if(i.push(e,!0),i.err)throw i.msg||n[i.err];return i.result}o.prototype.push=fun",
"ction(e,t){var i,n,a,r,o,s=this.strm,f=this.options.chunkSize,l=this.options.dictionary,d=!1;if(this.ended)return!1;n=t===~~t?t:!0===t?b.Z_FINISH:b.Z_NO_FLUSH,\"string\"==typeof e?s.input=h.binstring2buf(e):\"[object ArrayBuffer]\"===m.call(e)?s.input=ne",
"w Uint8Array(e):s.input=e,s.next_in=0,s.avail_in=s.input.length;do{if(0===s.avail_out&&(s.output=new u.Buf8(f),s.next_out=0,s.avail_out=f),(i=c.inflate(s,b.Z_NO_FLUSH))===b.Z_NEED_DICT&&l&&(i=c.inflateSetDictionary(this.strm,l)),i===b.Z_BUF_ERROR&&!0",
"===d&&(i=b.Z_OK,d=!1),i!==b.Z_STREAM_END&&i!==b.Z_OK)return this.onEnd(i),!(this.ended=!0);s.next_out&&(0!==s.avail_out&&i!==b.Z_STREAM_END&&(0!==s.avail_in||n!==b.Z_FINISH&&n!==b.Z_SYNC_FLUSH)||(\"string\"===this.options.to?(a=h.utf8border(s.output,s.",
"next_out),r=s.next_out-a,o=h.buf2string(s.output,a),s.next_out=r,s.avail_out=f-r,r&&u.arraySet(s.output,s.output,a,r,0),this.onData(o)):this.onData(u.shrinkBuf(s.output,s.next_out)))),0===s.avail_in&&0===s.avail_out&&(d=!0)}while((0<s.avail_in||0===s",
".avail_out)&&i!==b.Z_STREAM_END);return i===b.Z_STREAM_END&&(n=b.Z_FINISH),n===b.Z_FINISH?(i=c.inflateEnd(this.strm),this.onEnd(i),this.ended=!0,i===b.Z_OK):n!==b.Z_SYNC_FLUSH||(this.onEnd(b.Z_OK),!(s.avail_out=0))},o.prototype.onData=function(e){thi",
"s.chunks.push(e)},o.prototype.onEnd=function(e){e===b.Z_OK&&(\"string\"===this.options.to?this.result=this.chunks.join(\"\"):this.result=u.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},i.Inflate=o,i.inflate=s,i.inflateRaw=",
"function(e,t){return(t=t||{}).raw=!0,s(e,t)},i.ungzip=s},{\"./utils/common\":1,\"./utils/strings\":2,\"./zlib/constants\":4,\"./zlib/gzheader\":6,\"./zlib/inflate\":8,\"./zlib/messages\":10,\"./zlib/zstream\":11}]},{},[])(\"/lib/inflate.js\")});\n\nreturn module.expor",
"ts.Inflate;"].join("")))();
}
;(()=>{
 const btn=document.createElement('button'),picker=document.createElement('input');
 btn.id='auditEPS32';btn.textContent='Проверить готовый EPS…';picker.type='file';picker.accept='.eps,.epsf';picker.hidden=true;
 $('exportList').append(btn,picker);btn.onclick=()=>{$('exportMenu').open=false;picker.value='';picker.click()};
 picker.onchange=async()=>{
  const file=picker.files[0];if(!file)return;
  const code=[inspectEPS32,inflate32].map(String).join('\n')+'\nonmessage=e=>{try{const f=e.data,r=new FileReaderSync();postMessage(inspectEPS32((pos,n)=>r.readAsBinaryString(f.slice(pos,pos+n)),f.size))}catch(err){postMessage({status:"unknown",count:0})}}';
  const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));let worker;
  btn.disabled=true;btn.textContent='Проверка EPS…';
  try{worker=new Worker(url);const r=await new Promise((resolve,reject)=>{worker.onmessage=e=>resolve(e.data);worker.onerror=reject;worker.postMessage(file)});msg(file.name+'\n'+auditText32(r,file.size))}
  catch{msg(file.name+'\n'+auditText32({status:'unknown'},file.size))}
  finally{if(worker)worker.terminate();URL.revokeObjectURL(url);btn.disabled=false;btn.textContent='Проверить готовый EPS…'}
 }
})();

async function script12(entries){const engine=await jsx35();
 const convert=engine.replace(/^#target[^\n]*\n/,'').replace('/*INPUT*/',function(){return 'var compact=!!job[3],removeTemp=false,expectedW=job[1],expectedH=job[2];src=new File(root+"/"+job[0]);dest=new File(src.fsName.replace(/\\.svg$/i,".eps"));if(!src.exists)return "Missing SVG";if(dest.exists)return "Skipped existing EPS";if(expectedW>16300||expectedH>16300)return "Artboard too large";'});
 return '#target illustrator\n(function(){var root=File($.fileName).parent.fsName, jobs='+JSON.stringify(entries).replace(/[^\x20-\x7e]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'))+',ok=0,notes=[];for(var i=0;i<jobs.length;i++){var job=jobs[i];var result='+convert+'\nif(result==="OK"||result.indexOf("OK | ")===0)ok++;if(result!=="OK")notes.push(job[0]+"  "+result)}var extra="";if(notes.length){var report=new File(root+"/EPS10-report-"+new Date().getTime()+".txt");report.encoding="UTF-8";if(report.open("w")){var saved=report.write(notes.join("\\r\\n"));report.close();extra=saved?"\\n"+report.fsName:"\\nReport write failed";}else extra="\\nReport write failed";}alert("EPS 10: "+ok+" / "+jobs.length+"\\n"+notes.slice(0,12).join("\\n")+extra);})();'
}

const batch12={running:false,stop:false,paused:false,links:[],cache:new Map(),bytes:0};
const choices12=[
 ['regions','Континенты',names.map((s,i)=>[String(i),s])],
 ['shape','Формы',shapes],
 ['mask135','Мои маски',[]],
 ['effect','Деформации',effects,'amount'],
 ['variant','Подписи',[['off','Без подписей'],...Array.from($('variant').options,o=>[o.value,o.textContent])]],
 ['layout','Группировка',[...$('layout').options].map(o=>[o.value,o.textContent])],
 ['theme','Шаблоны артборда',[...$('theme11').options].slice(1).map(o=>[o.value,o.textContent])],
 ['tone','Цветовые стили',toneList,'toneLevel'],
 ['finish','Оформление',finishList,'finishLevel'],
 ['ratio','Пропорции флагов',[...$('ratio').options].map(o=>[o.value,o.value==='custom'?'Свои из редактора':o.textContent])]
];
const inherits12=['variant','layout','theme'];
const ids12=k=>Array.from($('group12-'+k).querySelectorAll('input[type=checkbox]'));
const selected12=k=>ids12(k).filter(o=>o.checked).map(o=>o.value);
for(const [key,title,options,level] of choices12){
 const detail=document.createElement('details');detail.id='group12-'+key;detail.open=key==='regions'||key==='shape';
 detail.innerHTML='<summary>'+title+'<span></span></summary><div class="row" style="padding:0 14px 7px"><button type="button" class="link">Выбрать все</button><button type="button" class="link">'+(inherits12.includes(key)?'По макету':'Снять все')+'</button></div><div class="opts12"></div>';
 if(level)detail.insertAdjacentHTML('beforeend','<div class="level12">Интенсивность, % <input aria-label="'+title+', интенсивность" id="level12-'+key+'" type="number" min="0" max="100" value="100"></div>');
 if(inherits12.includes(key))detail.insertAdjacentHTML('beforeend','<div class="minor12" style="padding:0 14px 6px">Без отметок — как в '+(key==='theme'?'редакторе':'макете или шаблоне')+'.</div>');
 for(const [v,t] of options){
  const label=document.createElement('label'),check=document.createElement('input');
  check.type='checkbox';check.value=v;label.append(check,document.createTextNode(t));detail.querySelector('.opts12').append(label)
 }
 detail.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{ids12(key).forEach(o=>o.checked=!i&&!o.disabled);estimate12()});
 $('groups12').append(detail)
}
function seed12(){
 for(const [k,,opts,level] of choices12){
  for(const input of ids12(k))input.checked=k==='regions'?!$('c'+input.value).disabled&&$('c'+input.value).checked:!inherits12.includes(k)&&input.value===$(k).value;
  if(level)$('level12-'+k).value=$(level).value
 }
 $('clean12').checked=$('clean').checked;$('regionMode12').value='separate';estimate12()
}
function makePlan12(){
 const set={},power={};
 for(const [k,title,opts,level] of choices12){
  set[k]=selected12(k);
  if(level){
   power[k]=num('level12-'+k);
   if(!power[k]&&set[k].length)set[k]=[opts[0][0]]
  }
  if(!set[k].length&&inherits12.includes(k))set[k]=['base'];
  if(!set[k].length)return {error:'Выбери варианты в разделе «'+title+'»',total:0}
 }
 const mode=$('regionMode12').value,regions=mode==='joined'?[]:set.regions.map(v=>[v]);
 if(!regions.length||mode==='both'&&set.regions.length>1)regions.push(set.regions);
 const geometry=[];
 for(const finish of set.finish){
  for(const shape of finish==='badge'?['circle']:set.shape){
   const fixed=shapes.find(row=>row[0]===shape)[2];
   for(const ratio of fixed?['fixed']:set.ratio)geometry.push({shape,finish,ratio})
  }
 }
 const sizes=[regions,set.mask135,geometry,set.effect,set.tone,set.theme,set.layout,set.variant];
 const total=sizes.reduce((n,s)=>n*s.length,1);
 function job(index){
  const values=Array(sizes.length);
  for(let i=sizes.length-1;i>=0;i--){values[i]=sizes[i][index%sizes[i].length];index=Math.floor(index/sizes[i].length)}
  const [region,brush,geo,effect,tone,theme,layout,variant]=values;
  const group=prefix14()+(region.length>=6?'World':region.map(i=>en[i]).join('-'));
  const preset=themes11[theme];
  const label=variant!=='base'?variant:preset?preset[12]:$('labels').checked?$('variant').value:'off';
  const kind=layout!=='base'?layout:preset?preset[11]:$('layout').value;
  return {region,brush,group,...geo,effect,tone,theme,layout,variant,kind,label,power}
 }
 return {total,job,regions,geometry,set,clean:$('clean12').checked,jsx:$('jsx12').checked,folder:$('target12').value==='folder'}
}
function path12(j,i){
 const strength=(v,k,off)=>v===off?v:v+j.power[k];
 const r=j.ratio==='custom'?$('rw').value+'x'+$('rh').value:j.ratio==='0'?'orig':j.ratio.replace(':','x');
 return j.group+'/'+j.shape+'/'+(j.brush?'Mask-'+([...brushState.list,...bundledMasks28].findIndex(m=>m.id===j.brush)+1)+'/':'')+[String(i+1).padStart(5,'0'),j.group.length>35?'Group':j.group,j.shape,r,strength(j.effect,'effect','off'),strength(j.tone,'tone','original'),strength(j.finish,'finish','none'),j.theme,'L'+j.kind,j.label].join('-')+'.svg'
}
function estimate12(){
 const p=makePlan12();
 for(const [key] of choices12){
  const count=selected12(key).length;
  $('group12-'+key).querySelector('summary span').textContent=count?count+' выбрано':inherits12.includes(key)?'По макету':'Выбери'
 }
 $('start12').disabled=!p.total;
 $('count12').textContent='Листов · '+p.total.toLocaleString('ru-RU');
 $('math12').textContent=p.error||'Наборов стран — '+p.regions.length+'. Вариантов формы с оформлением и пропорциями — '+p.geometry.length+'. Фиксированные пропорции и нулевая сила учтены.';
 $('sample12').replaceChildren();
 for(let i=0;i<Math.min(2,p.total);i++){let div=document.createElement('div');div.textContent=path12(p.job(i),i);$('sample12').append(div)}
 $('advice12').textContent=(p.total>100?'Большая серия. Сначала проверь небольшой набор. ':'')+($('target12').value==='folder'?'Выбери папку в Chrome или Edge. Будет создана новая подпапка.':'Для больших серий лучше выбрать папку. ZIP делится на части примерно по 160 МБ или по 250 листов.')
}
function apply12(j,p){
 names.forEach((_,i)=>$('c'+i).checked=j.region.includes(String(i)));
 if(j.theme!=='base')theme11(j.theme);
 $('mask135').value=j.brush;
 $('shape').value=j.shape;
 if(j.ratio!=='fixed')$('ratio').value=j.ratio;
 for(const [key,,opts,level] of choices12)if(level){$(key).value=j[key];$(level).value=j.power[key]}
 if(j.layout!=='base'){$('layout').value=j.layout;chooseLayout()}
 if(j.variant!=='base'){$('labels').checked=j.variant!=='off';if($('labels').checked)$('variant').value=j.variant}
 $('clean').checked=p.clean
}
function phase12(phase){
 const busy=phase==='run',settings=phase==='edit';
 $('options12').hidden=!settings;$('running12').hidden=settings;
 $('pause12').hidden=$('stop12').hidden=!busy;
 $('back12').hidden=phase!=='done';$('start12').hidden=!settings;$('close12').disabled=busy;
 $('batch12').querySelector('.body12').scrollTop=0
}
function release12(){for(const url of batch12.links)URL.revokeObjectURL(url);batch12.links=[];$('links12').replaceChildren()}
function log12(text){
 const row=document.createElement('div');row.textContent=text;
 const box=$('log12');box.prepend(row);
 if(box.children.length>24)box.lastChild.remove()
}
const wait12=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function gate12(){
 while(batch12.paused&&!batch12.stop)await wait12(160);
 if(batch12.stop)throw Error('Остановлено')
}
function signal12(message){
 $('work12').textContent=message;
 if(batch12.paused)$('result12').textContent='На паузе'
}
function csv12(rows){
 return '\ufeff'+rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(';')).join('\r\n')
}
function publish12(zip,name){
 const link=document.createElement('a');link.href=URL.createObjectURL(zip.blob());link.download=name;link.textContent='Скачать '+name;
 batch12.links.push(link.href);$('links12').append(link);
 if(batch12.links.length===1)link.click()
}
const snapshot12=()=>inputs.map(i=>i.type==='checkbox'?i.checked:i.value);
function restore12(values){
 inputs.forEach((input,i)=>{if(input.type==='checkbox')input.checked=values[i];else input.value=values[i]})
}
async function run12(){
 if(batch12.running||cleaning)return;
 const p=makePlan12();if(!p.total)return;
 bridgeFailed13=false;const options={...many13,direct:many13.direct&&live};
 const old=snapshot12(),stamp='Flags-'+new Date().toISOString().replace(/\D/g,'').slice(0,14)+'-'+crypto.getRandomValues(new Uint16Array(1))[0].toString(16);
 let started=0,folder=null,zip=new Zip12(),part=1,ok=0,failed=0,done=0,fail='',jobs=[],rows=[],adobeRows=[],file='',warnings=0;
 const header=['№','Результат','Файл','Ширина','Высота','Флаги','Группа','Форма','Пропорции','Деформация','Деформация %','Цвет','Цвет %','Оформление','Оформление %','Шаблон','Группировка','Подпись','Очистка','Замечания','Колонки','Территории','Обратный изгиб','Цвет фона','Шрифт подписей','Шрифт заголовка','Артборд','Профиль','Файлы','EPS через JSX','Маска'];
 const write=(path,text)=>folder?write12(folder,path,text):zip.add(path,text);
 async function finishPart(){
  if(!rows.length)return;
  await write('Manifest.csv',csv12([header,...rows]));await writeCsv26(write,adobeRows);adobeRows=[];
  if(jobs.length)await write('Convert-EPS10.jsx',await script12(jobs));
  if(!folder)publish12(zip,stamp+'-'+String(part++).padStart(3,'0')+'.zip');
  zip=new Zip12();jobs=[];rows=[]
 }
 function status(){
  const remaining=done&&started?Math.round((performance.now()-started)/1000*(p.total-done)/done):0;
  $('eta12').textContent=remaining?'Осталось примерно '+(remaining>=60?Math.ceil(remaining/60)+' мин':remaining+' с'):'';
  $('bar12').value=done;$('result12').textContent=(batch12.paused?'На паузе · ':'')+done+' / '+p.total+'　·　Готово '+ok+'　·　Ошибки '+failed;
 }
 clearTimeout(timer);$('preview12').hidden=true;release12();batch12.running=true;batch12.stop=false;batch12.paused=false;batch12.bytes=0;
 $('pause12').textContent='Пауза';$('pause12').disabled=$('stop12').disabled=false;
 $('bar12').max=p.total;$('log12').replaceChildren();phase12('run');status();
 try{
  if(p.folder){
   signal12('Выбери папку для коллекции');
   const parent=await window.showDirectoryPicker({mode:'readwrite'});
   folder=await parent.getDirectoryHandle(stamp,{create:true})
  }
  started=performance.now();
  for(let i=0;i<p.total&&!batch12.stop;i++){
   await gate12();restore12(old);
   const j=p.job(i);file=path12(j,i);apply12(j,p);batch12.label=(i+1)+' / '+p.total+' · '+j.group+' · '+j.shape;
   signal12(batch12.label);status();await wait12(5);
   let content,issue='',err='',pack;
   try{
    content=await exportSheet();
    if(!content)throw Error($('empty').textContent||'Пустой лист');
    issue=Object.entries(checked9.summary.left).filter(([,v])=>v).map(([k,v])=>tests9[k]+' '+v).join(', ')
    const raw=file.slice(0,-4),slash=raw.lastIndexOf('/');
    const path=options.profile==='adobe'?raw.slice(0,slash+1)+stem26(raw.slice(slash+1)):raw;
    pack=await prepare13(content,options,path,signal12);
    issue=[issue,...pack.notes].filter(Boolean).join(' · ');
   }catch(e){err=e.message||String(e)}
   if(batch12.stop)break;
   if(!err){
    const image=$('preview12'),prior=image.dataset.url;
    const src=URL.createObjectURL(blob(content));image.src=src;image.dataset.url=src;image.hidden=false;
    if(prior)URL.revokeObjectURL(prior);
    for(const [path,body] of pack.files)await write(path,body);
    if(options.profile==='adobe')adobeRows.push(...packRows26(pack,options,metadata26()));
    if(pack.jsx)jobs.push(pack.job);ok++;if(issue)warnings++;
    log12('✓ '+pack.files.map(f=>f[0]).join(' · '))
   }else{failed++;log12('× '+file+' · '+err)}
   rows.push([i+1,err?'Ошибка':'OK',pack?.files[0][0]||file,err?'':pack.m.width,err?'':pack.m.height,err?'':items.length,j.group,j.shape,j.ratio==='custom'?$('rw').value+'x'+$('rh').value:j.ratio==='0'?'original':j.ratio,j.effect,currentFx.type==='off'?0:currentFx.power,j.tone,Math.round(look.a*100),j.finish,Math.round(look.b*100),j.theme,j.kind,j.label,p.clean?'Да':'Нет',err||issue,board.selected,$('territory').checked?'Да':'Нет',currentFx.reverse?'Да':'Нет',board.bg||'transparent',board.font,$('headFont11').value,board.format,options.profile,pack?.files.map(f=>f[0]).join(' | '),pack?.jsx?'Да':'Нет',j.brush?'SVG '+get135(j.brush).name:'—']);
   done++;status();
   if(!folder&&(zip.offset>=160*1024*1024||rows.length>=250))await finishPart()
  }
 }catch(e){if(!batch12.stop)fail=e.name==='AbortError'?'Папка не выбрана':String(e.message||e)}
 finally{
  try{await finishPart()}catch(e){fail+=' '+String(e.message||e)}
  batch12.cache.clear();batch12.bytes=0;batch12.running=false;checked9=null;restore12(old);render();
  $('eta12').textContent='';phase12('done');$('result12').textContent=(fail?'Прервано · '+fail:batch12.stop?'Остановлено':'Завершено')+' · Готово '+ok+' из '+p.total+' · Ошибки '+failed+' · С замечаниями '+warnings;
  signal12(folder?'Папка '+stamp:batch12.links.length>1?'Первая часть передана в загрузки. Скачай оставшиеся части по ссылкам ниже.':batch12.links.length?'ZIP передан в загрузки. По ссылке можно скачать повторно.':'Нет готовых файлов.')
 }
}
$('open12').onclick=()=>{
 if(cleaning||batch12.running)return;
 for(const box of ids12('regions')){box.disabled=$('c'+box.value).disabled;box.parentElement.hidden=box.disabled;if(box.disabled)box.checked=false}
 if(!$('batch12').dataset.seed){seed12();$('batch12').dataset.seed='1'}
 else estimate12();
 $('batch12').showModal()
};
$('initial12').onclick=seed12;
$('target12').options[1].disabled=typeof window.showDirectoryPicker!=='function';
$('options12').oninput=estimate12;
$('options12').onchange=e=>{if(e.target.type==='number')e.target.value=num(e.target.id);estimate12()};
$('start12').onclick=run12;
$('close12').onclick=()=>$('batch12').close();
$('batch12').oncancel=e=>{if(batch12.running)e.preventDefault()};
$('back12').onclick=()=>{phase12('edit');estimate12()};
$('pause12').onclick=()=>{batch12.paused=!batch12.paused;$('pause12').textContent=batch12.paused?'Продолжить':'Пауза';$('result12').textContent=batch12.paused?'На паузе':'Продолжаю…'};
$('stop12').onclick=()=>{batch12.stop=true;batch12.paused=false;$('stop12').disabled=$('pause12').disabled=true;signal12('Завершаю запись…')};
window.addEventListener('beforeunload',e=>{if(batch12.running){e.preventDefault();e.returnValue=''}});
function refreshMasks12(){
 const area=$('group12-mask135').querySelector('.opts12');
 area.replaceChildren();
 for(const m of [{id:'',name:'Без маски'},...bundledMasks28,...brushState.list]){
  const label=document.createElement('label'),c=document.createElement('input');
  c.type='checkbox';c.value=m.id;c.checked=m.id===$('mask135').value;
  label.append(c,document.createTextNode(m.name));area.append(label)
 }
}
refreshMasks12();

// Output is rendered from the checked vector at the requested resolution.
const fields13=['svg','eps','jpg','png','scale','value','trim','pad','q','matte','alpha','direct','compact'];
const defaults13={svg:true,eps:true,jpg:true,png:true,scale:'mp',value:20,trim:false,pad:2,q:98,matte:'#ffffff',alpha:true,direct:live,compact:false};
const presets13={universal:{},adobe:{compact:true,value:24,jpg:false,png:false},shutter:{value:16,trim:true,png:false,svg:false,q:100},jpeg:{svg:false,eps:false,png:false,q:100},png:{svg:false,eps:false,jpg:false,trim:true},editor:{scale:'original'}};
let fromBatch13=false,busy13=false,proofUrl13='',lastDownload13='',prepared13=null;
function read13(){
 const o={profile:$('profile13').value};
 for(let k of fields13){
  const f=$(k+'13');o[k]=f.type==='checkbox'?f.checked:['number','range'].includes(f.type)?num(f.id):f.value
 }
 if(o.compact&&o.eps){o.scale='original';o.trim=false;o.direct=false}
 o.direct=live&&o.direct;
 return o
}
function limits13(){
 const mode=$('scale13').value;
 $('value13').hidden=mode==='original';$('value13').max=mode==='mp'?100:16300;
 $('value13').min=mode==='mp'?1:64;
}
function set13(name,options){
 const o={...defaults13,...presets13[name],...options};
 $('profile13').value=name;
 for(const key of fields13){
  const f=$(key+'13');
  if(f.type==='checkbox')f.checked=o[key];else f.value=o[key]
 }
 limits13()
}
function formats13(o){return ['svg','eps','jpg','png'].filter(k=>o[k])}
function measure13(o,box){
 if(o.eps&&o.compact)o={...o,scale:'original',trim:false};
 const [l,t,r,b]=box||[0,0,W,H],bw=Math.max(.01,r-l),bh=Math.max(.01,b-t);
 const pad=o.trim?Math.min(bw,bh)*o.pad/100:0;
 const w=o.trim?bw+2*pad:W,h=o.trim?bh+2*pad:H;
 let k=o.scale==='original'?1:o.scale==='px'?o.value/Math.max(w,h):Math.sqrt(o.value*1e6/(w*h));
 const px=n=>Math.max(1,(o.scale==='mp'&&[25,65,100].includes(o.value)?Math.floor:Math.ceil)(n*k+(o.scale==='mp'&&[25,65,100].includes(o.value)?1e-7:-1e-7)));
 const width=px(w),height=px(h);k=Math.min(k,width/w,height/h);const mp=width*height/1e6,bounds=board.bg?mp:bw*bh*k*k/1e6;
 const x=(width-k*w)/2+(o.trim?pad-l:0)*k,y=(height-k*h)/2+(o.trim?pad-t:0)*k;
 const warnings=[];
 if(o.profile==='adobe'&&(o.svg||o.eps)&&(mp<15||mp>65))warnings.push('Adobe Stock · площадь вектора вне 15–65 Мп.');
 if(o.profile==='shutter'&&o.eps&&(bounds<4||bounds>25))warnings.push('Shutterstock · границы рисунка вне 4–25 Мп.');
 if(o.jpg&&mp<4)warnings.push('JPG меньше 4 Мп.');
 
 if(o.eps&&checked9?.summary.left.alpha)warnings.push('Прозрачность может измениться при записи EPS 10.');
 if(o.png&&o.alpha&&board.bg)warnings.push('Из PNG будет удалён только фон артборда.');
 if(o.trim&&checked9?.summary.left.mask)warnings.push('При наличии масок возможен запас по краям.');
 let error='';
 if(!formats13(o).length)error='Выбери формат.';
 if(!W||!H||!Number.isFinite(width+height))error='Нет листа для экспорта.';
 if((o.png||o.jpg)&&(mp>100.1||Math.max(width,height)>16384))error='Для растра выбери до 100 Мп и не более 16 384 px по стороне.';
 if(o.eps&&Math.max(width,height)>16300)error='Уменьши размер EPS до 16 300 px по стороне.';
 return {width,height,mp,bounds,x,y,k,warnings,error}
}
function vector13(source,m,noBG=false){
 const {width,height,x,y,k}=m;
 let core=source.slice(source.indexOf('>')+1,source.lastIndexOf('</svg>')).replace(/^<rect id="Artboard_background"[^>]*\/>/,'');
 const bg=board.bg&&!noBG?'<rect id="Artboard_background" width="'+width+'" height="'+height+'" fill="'+board.bg+'"/>':'';
 return svg(width,height,bg+'<g transform="translate('+x+' '+y+') scale('+k+')">'+core+'</g>')
}
async function raster13(source,m,type,o){
 const canvas=document.createElement('canvas'),img=new Image(),url=URL.createObjectURL(blob(source));
 const mime=type==='jpg'?'image/jpeg':'image/png';
 try{
  canvas.width=m.width;canvas.height=m.height;
  const ctx=canvas.getContext('2d',{alpha:type==='png',colorSpace:'srgb'});
  if(!ctx)throw Error('Недостаточно памяти. Уменьши размер растра.');
  if(type==='jpg'){ctx.fillStyle=o.matte;ctx.fillRect(0,0,m.width,m.height)}
  img.src=url;await img.decode();ctx.drawImage(img,0,0,m.width,m.height);
  const result=await new Promise(resolve=>canvas.toBlob(resolve,mime,o.q/100));
  if(!result||result.type!==mime||!result.size)throw Error('Браузер не создал '+type.toUpperCase()+'. Уменьши размер.');
  return result
 }finally{URL.revokeObjectURL(url);canvas.width=canvas.height=1}
}
let bridgeFailed13=false;
async function convert13(source){
 const res=await fetch('/eps13',{method:'POST',headers:{'Content-Type':'application/json','X-Flag-Key':location.pathname.slice(1)},body:JSON.stringify({vector:source})});
 if(!res.ok)throw Error((await res.text()).slice(0,200)||'Проверь Illustrator');
 const result=await res.blob();
 if(result.size<100||!res.headers.get('content-type')?.includes('postscript'))throw Error('Неверный ответ Illustrator');
 return result
}
async function prepare13(content,o,stem,signal){
 const m=measure13(o,checked9.bounds13);
 if(m.error)throw Error(m.error);
 const vector=o.profile==='adobe'?preflight35(vector13(content,m)):vector13(content,m),files=[],notes=m.warnings;
 let jsx=false;
 const add=(ext,data)=>{files.push([stem+'.'+ext,data]);const mb=data.size/1e6;
  if(['adobe','jpeg'].includes(o.profile)&&mb>45&&ext!=='png')notes.push(ext.toUpperCase()+' больше 45 МБ.');
  if(o.profile==='shutter'&&((ext==='eps'&&mb>100)||(ext==='jpg'&&mb>50)))notes.push(ext.toUpperCase()+' превышает лимит размера файла.')
 };
 if(o.eps){
  if(o.direct&&!o.compact&&!bridgeFailed13){
   signal('Конвертация EPS 10 в Illustrator…');
   try{add('eps',await convert13(checked9.bridge?vector13(checked9.bridge,m):vector))}
   catch(e){bridgeFailed13=true;notes.push('Illustrator · '+e.message);jsx=true}
  }else jsx=true;
  if(jsx)notes.push('EPS 10 ожидает запуска Convert-EPS10.jsx в Illustrator.')
 }
 if(o.svg||jsx)add('svg',blob(vector));
 for(const ext of ['jpg','png'])if(o[ext]){
  signal('Подготовка '+ext.toUpperCase()+' · '+m.width+' × '+m.height);
  add(ext,await raster13(ext==='png'&&o.alpha&&board.bg?vector13(content,m,true):vector,m,ext,o))
 }
 return {m,vector,files,notes,jsx,job:[stem+'.svg',m.width,m.height,!!o.compact]}
}
function fileStem13(s){
 let name=s.trim().replace(/[\\/:*?"<>|\x00-\x1f]/g,'-').replace(/\.(eps|svg|png|jpe?g|zip)$/i,'').replace(/^[. ]+|[. ]+$/g,'').slice(0,120);
 if(/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(name))name='Flag-'+name;
 return (/^[=+@-]/.test(name)?'Flags-'+name:name)||'Flags'
}
function status13(text){$('output13').textContent=text}
function update13(){
 const o=read13(),m=measure13(o,prepared13?checked9?.bounds13:null);
 $('padrow13').hidden=!o.trim;$('alphaRow13').hidden=!o.png;
 $('qrow13').hidden=$('matteRow13').hidden=!o.jpg;$('qval13').textContent=o.q+'%';
 const locked=o.eps&&o.compact;
 if(locked){$('scale13').value='original';$('trim13').checked=false;limits13()}
 $('compactRow13').hidden=!o.eps;$('compactHint13').hidden=!locked;
 for(const key of ['scale','value','trim'])$(key+'13').disabled=locked;
 $('directRow13').hidden=!o.eps||!live||locked;$('nameRow13').hidden=fromBatch13;
 $('epsHint13').textContent=!o.eps?'':o.direct?'Для EPS 10 потребуется Illustrator. Если конвертация недоступна, комплект получит SVG и сценарий JSX.':'EPS 10 создаётся в Illustrator. Распакуй ZIP и запусти Convert-EPS10.jsx рядом с SVG.';
 $('metrics13').textContent=m.width+' × '+m.height+' px · '+m.mp.toFixed(2)+' Мп';
 $('bounds13').textContent=fromBatch13?'Оценка для текущего листа. Каждый лист пересчитывается отдельно.':prepared13?'Границы рисунка ≈ '+m.bounds.toFixed(2)+' Мп.':'Определяю границы рисунка…';
 $('warn13').textContent=(fromBatch13?'':m.error+' ')+m.warnings.join(' ');
 $('explain13').textContent=({adobe:'Для вектора Adobe Stock · 15–65 Мп по артборду, до 45 МБ.',shutter:'Для EPS Shutterstock · 4–25 Мп по рисунку, до 100 МБ. PNG и SVG можно сохранить для себя.'})[o.profile]||'Все версии используют общую геометрию. Поле при подгонке задаётся от короткой стороны рисунка.';
 $('run13').disabled=busy13||!formats13(o).length||(!fromBatch13&&(!prepared13||!!m.error));
 $('run13').textContent=fromBatch13?'Применить к серии':formats13(o).length===1&&!o.eps?'Скачать '+formats13(o)[0].toUpperCase():'Скачать комплект';
 if(prepared13&&!m.error){
  const v=vector13(prepared13,m,o.png&&o.alpha&&!o.svg&&!o.eps&&!o.jpg);
  $('proof13').style.background=o.jpg&&!o.png&&!o.svg&&!o.eps?o.matte:'';
  if(proofUrl13)URL.revokeObjectURL(proofUrl13);
  proofUrl13=URL.createObjectURL(blob(v.replace(/^<svg [^>]*>/,'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="650" height="440" viewBox="0 0 '+m.width+' '+m.height+'">')));
  $('proof13').src=proofUrl13
 }
}
let custom13=null,one13={...defaults13,profile:'universal'},many13={...defaults13,profile:'editor',scale:'original',jpg:false,png:false,direct:false};
try{
 const saved=JSON.parse(settingsStorage35.getItem('outputs13')||'null');
 if(saved?.one){one13=saved.one;many13=saved.many;custom13=saved.custom}
}catch{}
function savePrefs13(){
 try{settingsStorage35.setItem('outputs13',JSON.stringify({one:one13,many:many13,custom:custom13}));return true}catch{return false}
}
function batchSummary13(){
 $('formats12').textContent=formats13(many13).join(' + ').toUpperCase()+' · '+(many13.scale==='original'?'Размер макета':many13.value+(many13.scale==='mp'?' Мп':' px'));
 $('jsx12').checked=many13.eps;
 $('formatNote12').textContent=many13.eps?(many13.direct&&live?'EPS через установленный Illustrator.':'Для EPS в комплект будут добавлены исходные SVG и сценарий Illustrator.'):'В комплект входит отчёт CSV.'
}
function busyStock13(active){
 busy13=active;$('close13').disabled=$('run13').disabled=active;$('settings13').inert=active;$('stem13').disabled=active
}
function resetLink13(){
 if(lastDownload13)URL.revokeObjectURL(lastDownload13);
 lastDownload13='';$('again13').hidden=true
}
async function open13(batch=false){
 if(cleaning||batch12.running||busy13)return;
 clearTimeout(timer);fromBatch13=batch;prepared13=null;resetLink13();
 const saved=batch?many13:one13;
 $('profile13').querySelector('[value=user]').disabled=!custom13;
 set13(saved.profile,saved);$('stockTitle').textContent=batch?'Форматы серии':'Экспорт для стоков';
 $('proof13').hidden=batch;$('proof13').removeAttribute('src');
 $('stock13').showModal();status13('');busyStock13(!batch);update13();
 if(batch)return;
 try{
  status13('Проверяю контуры и границы…');
  prepared13=await exportSheet();
  if(!prepared13)throw Error('Нужен готовый макет. Проверь континенты и поля листа.');
  $('stem13').placeholder=filename.slice(0,-4);
  status13($('report').textContent)
 }catch(e){status13(e.message)}
 finally{busyStock13(false);update13()}
}
$('profile13').onchange=()=>{const key=$('profile13').value;set13(key,key==='user'?custom13:null);update13()};
$('settings13').oninput=e=>{
 if(e.target.id==='scale13'){$('value13').value=e.target.value==='px'?6000:20;limits13()}
 if(e.target.id!=='profile13')update13()
};
$('settings13').onchange=e=>{if(e.target.type==='number')e.target.value=num(e.target.id);update13()};
$('remember13').onclick=()=>{
 custom13=read13();$('profile13').querySelector('[value=user]').disabled=false;
 status13(savePrefs13()?'Настройки сохранены в «Мой профиль».':'Профиль доступен до закрытия страницы.')
};
$('stock13').oncancel=e=>{if(busy13)e.preventDefault()};
$('stock13').onclose=()=>{if(proofUrl13)URL.revokeObjectURL(proofUrl13);proofUrl13='';prepared13=null};
$('close13').onclick=()=>$('stock13').close();
$('open13').onclick=()=>open13(false);
$('config12').onclick=()=>open13(true);
$('run13').onclick=async()=>{
 const o=read13();
 if(fromBatch13){many13=o;batchSummary13();savePrefs13();estimate12();$('stock13').close();return}
 one13=o;savePrefs13();busyStock13(true);resetLink13();bridgeFailed13=false;
 const rawStem=fileStem13($('stem13').value||filename.slice(0,-4)),stem=o.profile==='adobe'?stem26(rawStem):rawStem;
 try{
  const pack=await prepare13(prepared13,o,stem,status13);
  let file,body;
  if(pack.files.length===1&&!pack.jsx&&o.profile!=='adobe')[file,body]=pack.files[0];
  else{
   status13('Упаковываю файлы…');
   const zip=new Zip12();
   for(const [name,data] of pack.files)await zip.add(name,data);
   if(pack.jsx)await zip.add('Convert-EPS10.jsx',await script12([pack.job]));
   if(o.profile==='adobe')await writeCsv26((name,text)=>zip.add(name,text),packRows26(pack,o,metadata26()));
   await zip.add('Export.csv',csv12([['Файл','Байт','Ширина','Высота','Профиль','Замечания'],...pack.files.map(([n,d])=>[n,d.size,pack.m.width,pack.m.height,o.profile,pack.notes.join(' ')])]));
   file=stem+'.zip';body=zip.blob()
  }
  const a=$('again13');lastDownload13=URL.createObjectURL(body);a.href=lastDownload13;a.download=file;a.hidden=false;a.textContent='Скачать '+file;
  status13('Готово к скачиванию · '+file+'\n'+pack.files.map(([n,d])=>n.split('.').pop().toUpperCase()+' '+(d.size/1e6).toFixed(2)+' МБ').join(' · ')+'\n'+pack.notes.join(' '))
 }catch(e){status13('Не удалось сохранить комплект. '+e.message)}
 finally{busyStock13(false);update13()}
};
batchSummary13()

;(()=>{
 const by=id=>document.getElementById(id), sidebar=by('controls');
 const sections=new Map([...sidebar.querySelectorAll(':scope > section')].map(s=>[s.querySelector('h2').textContent.trim(),s]));
 const groups=[
  ['Объекты',[['Коллекция','Коллекция'],['Континенты','Континенты']]],
  ['Макет',[['Сетка','Сетка и интервалы'],['Артборд','Артборд и фон'],['Группировка по континентам','Заголовки групп'],['Подписи','Подписи']]],
  ['Оформление',[['Форма флага','Форма объекта'],['Пропорции флагов','Пропорции'],['Стилизация','Стилизация'],['Карандаш и неон','Неон'],['Деформация','Деформация'],['Мои маски','Мои маски']]]
 ];
 const nav=document.createElement('div');nav.className='studioTabs';nav.setAttribute('role','tablist');nav.setAttribute('aria-label','Настройки редактора');sidebar.prepend(nav);
 const tabs=[],panels=[];
 function select(i,focus=false){
  tabs.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;panels[j].hidden=i!==j});
  sidebar.scrollTop=0;if(focus)tabs[i].focus()
 }
 function fold(section,title,open){
  const h=section.querySelector('h2');h.remove();
  const details=document.createElement('details'),summary=document.createElement('summary');
  details.className='studioFold';details.open=open;summary.textContent=title;
  const body=document.createElement('div');body.className='studioBody';
  body.append(...section.childNodes);details.append(summary,body);section.append(details)
 }
 groups.forEach(([title,list],i)=>{
  const tab=document.createElement('button'),panel=document.createElement('div');
  tab.type='button';tab.textContent=title;tab.id='studioTab'+i;panel.id='studioPanel'+i;
  tab.setAttribute('role','tab');tab.setAttribute('aria-controls',panel.id);
  panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);
  tab.onclick=()=>select(i);tab.onkeydown=e=>{
   const j={ArrowLeft:(i+groups.length-1)%groups.length,ArrowRight:(i+1)%groups.length,Home:0,End:groups.length-1}[e.key];
   if(j!==undefined){e.preventDefault();select(j,true)}
  };
  tabs.push(tab);panels.push(panel);nav.append(tab);sidebar.append(panel);
  list.forEach(([key,name],j)=>{const section=sections.get(key);panel.append(section);fold(section,name,j===0)})
 });
 const source=by('openImport');
 source.after(by('wmOpen'));by('wmOpen').textContent='Из Wikimedia';by('wmOpen').className='main14';
 const menu=by('exportMenu'),box=by('exportList');
 for(const [id,title] of [['save','Сохранить SVG'],['compactEPS','Компактный EPS 10'],['eps','EPS 10'],['open13','Экспорт для стоков'],['open12','Пакетная генерация']]){
  const b=by(id);b.textContent=title;b.classList.remove('primary');box.append(b);
  b.addEventListener('click',()=>{menu.open=false})
 }
 const qa=sections.get('Проверка и очистка вектора');
 panels[1].append(qa);fold(qa,'Проверка и очистка вектора',false);
 const reset=by('reset');panels[1].append(reset);reset.textContent='Сбросить настройки';
 document.addEventListener('pointerdown',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
 select(0)
})();

const assignments23=new Map();
try{
 const stored=JSON.parse(settingsStorage35.getItem('objectShapes23')||'[]');
 for(const [set,rows] of stored)assignments23.set(set,new Map(rows.filter(([,v])=>shapes.some(s=>s[0]===v))))
}catch{}
function assigned23(code){return assignments23.get(set14.value)?.get(code)}
function shape23(code){return assigned23(code)||geometry.id}
const fixed23=new Map(shapes.map(([id,,fixed])=>[id,fixed]));
function ratio23(f,ratio){
 const id=assigned23(f[0]);
 return id?(active20()&&/ISO[\s_-]*7010/i.test(active20().name+' '+f[1])?1:fixed23.get(id)||f[8]):ratio||f[8]
}
;(()=>{
 const button=document.createElement('button');button.type='button';button.textContent='Форма отдельных объектов…';button.id='objectShapes23';
 $('shapeName').after(button);
 const dlg=document.createElement('dialog');dlg.id='shapes23';
 dlg.innerHTML='<h2>Форма отдельных объектов</h2><label>Найти объект<input type="search" placeholder="Название или код"></label><div class="bar"><button data-all>Выбрать найденные</button><button data-none>Снять выбор</button></div><div class="grid"></div><div class="bar"><label>Форма<select></select></label><button data-apply>Применить</button><button data-close>Готово</button></div><div role="status"></div>';
 document.body.append(dlg);
 const q=s=>dlg.querySelector(s),search=q('input'),grid=q('.grid'),choice=q('select'),picked=new Set(),images=new Map();
 choice.add(new Option('Общая форма',''));for(const [id,title] of shapes)choice.add(new Option(title,id));
 let rows=[],visible=[];
 function status(s=''){q('[role=status]').textContent=s||'Выбрано: '+picked.size;q('[data-apply]').disabled=!picked.size}
 function show(){
  const filter=search.value.toLocaleLowerCase().trim(),frag=document.createDocumentFragment();
  visible=rows.filter(f=>[f[1],f[13]||f[0]].join(' ').toLocaleLowerCase().includes(filter));
  for(const f of visible){
   const [code,name,,,x,y,w,h,,art]=f,label=document.createElement('label'),check=document.createElement('input'),im=new Image(),caption=document.createElement('span'),shape=document.createElement('small');
   check.type='checkbox';check.dataset.object=code;check.checked=picked.has(code);check.onchange=()=>{if(check.checked)picked.add(code);else picked.delete(code);status()};
   if(!images.has(code))images.set(code,URL.createObjectURL(blob('<svg xmlns="'+svgNS+'" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="'+[x,y,w,h].join(' ')+'">'+art+'</svg>')));
   im.loading='lazy';im.src=images.get(code);im.alt='';caption.textContent=name;shape.textContent=shapes.find(s=>s[0]===assigned23(code))?.[1]||'Общая форма';
   caption.append(shape);label.append(check,im,caption);frag.append(label)
  }
  grid.replaceChildren(frag);status()
 }
 button.onclick=()=>{rows=items.map(e=>e.f);picked.clear();search.value='';choice.value='';dlg.showModal();show()};
 dlg.onclose=()=>{grid.replaceChildren();for(const url of images.values())URL.revokeObjectURL(url);images.clear();rows=[];visible=[]};
 q('[data-close]').onclick=()=>dlg.close();search.oninput=show;
 q('[data-all]').onclick=()=>{visible.forEach(f=>picked.add(f[0]));show()};q('[data-none]').onclick=()=>{picked.clear();show()};
 q('[data-apply]').onclick=()=>{
  const set=set14.value,changes=assignments23.get(set)||new Map(),count=picked.size;
  for(const code of picked){if(choice.value)changes.set(code,choice.value);else changes.delete(code)}
  if(changes.size)assignments23.set(set,changes);else assignments23.delete(set);
  let warning='';try{settingsStorage35.setItem('objectShapes23',JSON.stringify([...assignments23].map(([k,v])=>[k,[...v]])))}catch{warning=' · До закрытия страницы'}
  picked.clear();show();render();status('Применено к объектам: '+count+warning)
 }
})();

const categories26=['Animals','Buildings and Architecture','Business','Drinks','The Environment','States of Mind','Food','Graphic Resources','Hobbies and Leisure','Industry','Landscapes','Lifestyle','People','Plants and Flowers','Culture and Religion','Science','Social Issues','Sports','Technology','Transport','Travel'];
const groups26={W:'warning',P:'prohibition',M:'mandatory action',F:'fire equipment',E:'emergency'};
const known26={W001:'General warning',P002:'No smoking',M004:'Wear eye protection',M005:'Connect an earth terminal to the ground',E003:'First aid',F001:'Fire extinguisher'};
function metadata26(entries=items,icons=false){
 const rows=entries.map(e=>e.f),n=rows.length,set=active20(),single=n===1,first=rows[0];
 if(!n)throw Error('На листе нет объектов');
 let title,words=[],review=false;
 if(set){
  const codes=rows.map(f=>{
   const code=(f[13]+' '+f[1]).toUpperCase().match(/\b[EFMPW]\d{3}\b/)?.[0];
   return /ISO[\s_-]*7010/i.test(set.name+' '+f[1])?code:null
  });
  if(codes.every(Boolean)){
   const kinds=[...new Set(codes.map(c=>groups26[c[0]]))],type=kinds.length===1?kinds[0]+' ':'';
   title=single?(known26[codes[0]]||type.trim()||'Safety')+' sign '+codes[0]:'Set of '+n+' '+type+'safety signs';
   words=[...(single?[known26[codes[0]],codes[0]]:[]),'safety signs',...kinds.map(k=>k+' sign'),'safety symbols','pictogram','workplace safety']
  }else{title=single?'Vector illustration':'Collection of '+n+' vector illustrations';words=['vector illustration',single?'graphic':'collection'];review=true}
 }else{
  const all=p=>rows.every(p),us=all(f=>meta14[f[0]]?.parent==='US'),world=all(f=>meta14[f[0]]?.kind==='world'&&!f[3]),region=all(f=>f[2]===first[2])&&first[2]<7?en[first[2]].replaceAll('-',' '):'';
  const parent=meta14[first[0]]?.parent,regional=parent&&all(f=>meta14[f[0]]?.parent===parent&&meta14[f[0]]?.kind==='region'),country=regional&&by14.get(parent)?.[1];
  const subject=us?'US state flags':world?'national flags':country?'regional flags':'flags';
  title=single?(us?first[1]+' state flag':'Flag of '+first[1]):us?'Set of '+n+' US state flags':country?'Set of '+n+' regional flags of '+country:(region?'Flags of '+region:'Flag collection')+' with '+n+' '+(world?'national flags':'flags');
  words=[single?first[1]:subject,us?'United States':country||region,us?'state flags':world?'national flag':'flag',n===50&&us?'50 states':'',single?'flag':'flag collection',single?'symbol':'flag set',us||world?'geography':'symbols',...(!single&&n<=6?rows.map(f=>f[1]):[])]
 }
 const looks={paper:'layered paper',enamel:'enamel',register:'offset print',screen:'halftone',satin:'satin',sticker:'sticker',glossy:'glossy',shadow:'shadow',badge:'badge',folded:'folded',vintage:'vintage',mono:'monochrome',pastel:'pastel',outline:'outline'};
 const styles=[looks[look.finish],looks[look.tone],brushActive()&&/brush|grunge|worn|distress|пот[её]рт/i.test(get135($('mask135').value)?.name||'')?'textured':'',!icons&&drawing.power&&drawing.mode==='neon'?'neon':''].filter(Boolean);
 if(styles.length&&title.length+styles[0].length+10<=70)title+=' in '+styles[0]+' style';
 if(icons){const suffix=single?' icon':' icon sheet';title=!single&&title.endsWith(' flags')?title.slice(0,-1)+' icons':title.slice(0,70-suffix.length).trimEnd()+suffix;words.splice(1,0,single?'icon':'icon sheet','iconography','symbol')}
 if(!icons&&$('labels').checked&&title.length+12<=70)title+=' with labels';
 const shapeNames={circle:'circular',triangle:'triangular',square:'square',round:'rounded',soft:'rounded square',shield:'shield shape',hex:'hexagonal',star:'star shape'};
 const shapeIds=[...new Set(rows.map(f=>shape23(f[0])))];
 const uniform=shapeIds.length===1&&(!set||rows.every(f=>assigned23(f[0]))||shapeIds[0]!=='rect')?shapeNames[shapeIds[0]]:'';
 words.push(...styles,uniform,!icons&&$('labels').checked?'labeled':'',single?'':'collection','vector');
 title=title.replace(/[,;\r\n]+/g,' ').replace(/\s+/g,' ').trim();
 if(title.length>70)title=title.slice(0,71).replace(/\s+\S*$/,'').slice(0,70);
 title=title[0].toUpperCase()+title.slice(1);
 const key=JSON.stringify([set14.value,rows.map(f=>f[0]),title,words,$('shape').value]);
 if(set&&single&&review&&/[a-z]/i.test(first[1]))title=first[1];
 title=title.replace(/\b(vector|illustration format|eps|svg)\b/gi,'').replace(/[^a-zA-Z0-9 ,.]/g,' ').replace(/\s+/g,' ').trim()||'Graphic illustration';
 const parents=single&&source35(first)?.parents;
 if(parents?.length){title=parents.map(p=>p.name).join(' and ')+' friendship emblem';review=false;words=['friendship',...parents.map(p=>p.name),'cooperation','partnership','unity','combined flags',...words]}
 const base={title,category:8,words:unique26([...words.filter(w=>w&&w!=='vector'),...(/card|joker|spades|clubs|hearts|diamonds/i.test(title)?['playing card','card game','deck','suit']:[]),'vector','eps']).slice(0,50),review};
 let saved;try{saved=JSON.parse(settingsStorage35.getItem('metadata26:'+hash26(key)));if(saved?.key!==key)saved=null}catch{}
 const result={...base,...saved?.data,key};return enrich35(result,rows,icons,!!saved?.data)
}
function enrich35(meta,rows,icons,edited){
 if(edited)return meta;
 const source=rows.map(f=>f[1]).join(' '),n=rows.length,title=meta.title.replace(/\b(vector|eps|svg)\b/gi,'').replace(/[^a-z\d .,]/gi,' ').replace(/\s+/g,' ').trim();
 const cards=/playing card|joker|clubs|hearts|diamonds|spades|deck of cards/i.test(source),flags=!active20()||/flag|friendship/i.test(title),signs=/sign|iso[ _-]?7010/i.test(title+' '+source);
 const terms=s=>s.split('|');
 let terms35=flags?terms('flag|flag design|flag illustration|flag symbol|banner|emblem|insignia|vexillology|geography|geographic symbol|territory|regional identity|culture|heritage|identity|representation|official symbol|civic symbol|patriotism|patriotic|ceremony|commemoration|celebration|public event|travel|tourism|destination|location|place|geographic reference|reference material|social studies|classroom|learning|education|educational resource|teaching aid|geography lesson|country study|atlas|map illustration|infographic|presentation|poster|print design|publication|visual identity|symbolism'):
 cards?terms('playing card|card game|deck|playing cards|card deck|suit|card face|rank|table game|tabletop game|indoor game|parlor game|gaming|game night|board game accessory|entertainment|leisure|recreation|pastime|tournament|competition|strategy|game design|casino game|poker|bridge|solitaire|card collection|traditional game|classic game|playing card design|card illustration|deck design|card symbol|face design|game piece|game asset|card artwork|tabletop accessory|printable card|printed card|deck artwork|game graphics|game illustration|card motif|tabletop design|card player|card table|game table|print design'):
 signs?terms('safety sign|signage|safety symbol|pictogram|warning|instruction|public information|visual communication|safety information|safety message|notice|sign design|sign illustration|symbol design|workplace|occupational safety|health and safety|industrial safety|safety training|training material|safety education|instruction manual|safety manual|notice board|facility|worksite|industrial facility|work environment|workplace communication|visual guide|guidance|identification|information design|wayfinding|safety awareness|prevention|risk awareness|hazard communication|precaution|protective measure|safety procedure|sign system|graphic symbol|graphical sign|facility management|sign panel|workplace poster|training guide|instructional graphic|safety marking'): [];
 const style=n>1?'collection':icons?'standalone icon':'individual illustration';
 const proposed=title.length<48?title+', '+style:title;
 meta.title=proposed.slice(0,70).replace(/[ ,]+$/,'');const names=n<6?rows.map(f=>f[1]).filter(v=>/^[a-z0-9 ,.()-]+$/i.test(v)):[];
 const palette=[...new Set(rows.slice(0,4).flatMap(f=>[...String(f[9]).matchAll(/fill="(#[a-f0-9]{6})"/gi)].slice(0,20).map(m=>m[1].toLowerCase())))];
 const swatches={'#ffffff':'white','#000000':'black','#ff0000':'red','#0000ff':'blue','#008000':'green','#ffff00':'yellow'};
 const words=unique26([...meta.words.filter(k=>!['vector','eps'].includes(k)),...names,...palette.map(k=>swatches[k]),...terms35]);
 meta.words=[...words.slice(0,48),'vector','eps'];return meta
}

function unique26(list){const seen=new Set();return list.filter(Boolean).map(s=>s.trim()).filter(s=>{const k=s.toLowerCase();if(!k||seen.has(k))return false;seen.add(k);return true})}
function hash26(text){let h=2166136261;for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);return (h>>>0).toString(36)}
function stem26(raw){return /^[A-Za-z0-9][A-Za-z0-9_-]{0,25}$/.test(raw)?raw:(raw.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,18)||'vector')+'-'+hash26(raw)}
function record26(file,m){return [file,m.title.replace(/[,;]+/g,' ').replace(/\s+/g,' ').trim().slice(0,70),m.words.slice(0,50).join(', '),m.category,'']}
function csv26(rows){return '\uFEFFFilename,Title,Keywords,Category,Releases\r\n'+rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n'}
function packRows26(pack,o,m){
 const names=pack.files.map(([name])=>name.split('/').pop()).filter(n=>!n.endsWith('.svg')||o.svg);
 if(pack.jsx)names.push(pack.job[0].split('/').pop().replace(/\.svg$/,'.eps'));
 return names.map(n=>record26(n,m))
}
async function writeCsv26(write,rows){
 let block=[],bytes=100,part=1;
 const flush=async()=>{await write(part===1?'AdobeStock.csv':'AdobeStock_'+part+'.csv',csv26(block));part++;bytes=100;block=[]};
 for(const row of rows){const size=new Blob([csv26([row])]).size;if(block.length&&(bytes+size>999000||block.length>=4999))await flush();block.push(row);bytes+=size}
 if(block.length)await flush()
}
function download26(name,body){const a=document.createElement('a'),url=URL.createObjectURL(body);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),60000)}
;(()=>{
 const dlg=document.createElement('dialog');dlg.id='metaDialog26';dlg.style.cssText='width:min(520px,94vw);max-width:94vw;max-height:90dvh;overflow:auto';
 dlg.innerHTML='<h2>Атрибуция Adobe Stock</h2><p role="status"></p><label>Название на английском<input id="mt26" maxlength="70"></label><label>Категория<select id="mc26"></select></label><label>Ключевые слова по важности<textarea id="mk26" rows="4"></textarea></label><label>Файл для загрузки<select id="mf26"><option value="eps">EPS 10</option><option value="svg">SVG</option></select></label><label>Имя без расширения<input id="mn26" maxlength="26"></label><p>Слова разделяются запятыми. В комплект EPS входит сценарий Illustrator.</p><button id="csv26">Скачать CSV</button> <button id="zip26">Комплект + CSV</button> <button id="done26">Готово</button>';
 document.body.append(dlg);for(const el of dlg.querySelectorAll('label'))el.style.cssText='display:grid;gap:3px;margin:10px 0';for(const el of dlg.querySelectorAll('input,textarea,select'))el.style.cssText='width:100%;padding:7px;margin:0;font:inherit';
 categories26.forEach((v,i)=>$('mc26').add(new Option((i+1)+' · '+v,i+1)));
 const btn=document.createElement('button');btn.textContent='Атрибуция Adobe Stock';btn.id='meta26';$('exportList').append(btn);
 let meta;
 btn.onclick=()=>{if(!items.length||cleaning||batch12.running)return;$('exportMenu').open=false;meta=metadata26();$('mt26').value=meta.title;$('mc26').value=meta.category;$('mk26').value=meta.words.join(', ');$('mn26').value=meta.stem||stem26(meta.title);dlg.querySelector('p').textContent=meta.review?'Проверь тему импортированного SVG и уточни описание.':'';dlg.showModal()};
 async function finish(action){
  const title=$('mt26').value.trim(),words=unique26($('mk26').value.split(',')),category=+$('mc26').value,stem=$('mn26').value.trim(),ext=$('mf26').value,status=dlg.querySelector('p');
  if(!title||title.length>70||/[\r\n]/.test(title)||!/[a-z]/i.test(title)||/\p{Script=Cyrillic}/u.test(title+' '+words.join(' '))){status.textContent='Введи английское название до 70 символов и английские ключевые слова.';return}
  if(!words.length||words.length>50){status.textContent='Нужно от 1 до 50 разных ключевых слов.';return}
  if(!/^[A-Za-z0-9][A-Za-z0-9_-]{0,25}$/.test(stem)||fileStem13(stem)!==stem){status.textContent='Имя: до 26 латинских букв, цифр, дефисов или подчёркиваний.';return}
  const data={title,words,category,stem},name=stem+'.'+ext,csv=csv26([record26(name,data)]);
  try{settingsStorage35.setItem('metadata26:'+hash26(meta.key),JSON.stringify({key:meta.key,data}))}catch{}
  if(action==='done'){dlg.close();return}
  if(action==='csv'){download26('AdobeStock.csv',new Blob([csv],{type:'text/csv;charset=utf-8'}));status.textContent='CSV для '+name;return}
  dlg.inert=true;status.textContent='Готовлю комплект…';
  try{const v=await exportSheet();if(!v)throw Error('Проверь отчёт об экспорте');
   if(ext==='eps'&&Math.max(W,H)>16300)throw Error('Сторона артборда превышает предел EPS 10');
   const zip=new Zip12();await zip.add(stem+'.svg',v);await zip.add('AdobeStock.csv',csv);
   if(ext==='eps')await zip.add('Convert-EPS10.jsx',await script12([[stem+'.svg',W,H,true]]));
   download26(stem+'.zip',zip.blob());status.textContent='Готово · '+name
  }catch(e){status.textContent=e.message}finally{dlg.inert=false}
 }
 $('done26').onclick=()=>finish('done');$('csv26').onclick=()=>finish('csv');$('zip26').onclick=()=>finish('zip');
})();

function iconLayout27(entries){
 const n=entries.length,ratios=entries.map(e=>e.w/e.h);
 if(!n||ratios.some(r=>!Number.isFinite(r)||r<=0))throw Error('Неверные размеры объекта');
 const aspect=Math.max(...ratios);
 if(n===1){
  const w=Math.max(50,Math.round(1500*Math.min(1,aspect))),h=Math.max(50,Math.round(1500*Math.min(1,1/aspect)));
  const pad=Math.max(2,Math.min(w,h)*.035);
  return {w,h,cols:1,rows:1,cw:w,ch:h,pad}
 }
 const cols=Math.max(1,Math.min(n,Math.round(Math.sqrt(n*1.4/aspect)))),rows=Math.ceil(n/cols);
 const ratio=cols*aspect/rows,w=Math.max(1000,Math.round(3600*Math.min(1,ratio))),h=Math.max(1000,Math.round(3600*Math.min(1,1/ratio)));
 const cw=w/cols,ch=h/rows;
 return {w,h,cols,rows,cw,ch,pad:Math.min(cw,ch)*.07}
}
// Expand ordinary strokes in local coordinates; keep unsupported paint semantics intact.
function outlineStroke27(node,K){
 const attr=(k,fallback)=>{for(let el=node;el;el=el.parentElement){const v=el.style?.getPropertyValue(k)||el.getAttribute(k);if(v&&v!=='inherit')return v}return fallback};
 const paint=attr('stroke','none');if(paint==='none')return true;
 const width=Number(attr('stroke-width',1)),join=K.StrokeJoin[attr('stroke-linejoin','miter').toUpperCase()],cap=K.StrokeCap[attr('stroke-linecap','butt').toUpperCase()];
 if(!width||!Number.isFinite(width)||join===undefined||cap===undefined||attr('stroke-dasharray','none')!=='none'||attr('vector-effect','none')!=='none'||paint.includes('url(')||['marker-start','marker-mid','marker-end'].some(k=>attr(k,'none')!=='none'))return false;
 const path=K.FromSVGString(basicPath(node));if(!path)return false;
 const pool=[path];
 try{
  if(!path.stroke({width,join,cap,miter_limit:Number(attr('stroke-miterlimit',4))}))return false;
  const outline=strokeCurves9(K,path,p=>{pool.push(p);return p});
  const doc=node.ownerDocument,g=doc.createElementNS(svgNS,'g'),edge=doc.createElementNS(svgNS,'path');
  edge.setAttribute('d',compactPath(outline.toCmds(),0,{points:0}));
  edge.setAttribute('fill',paint);edge.setAttribute('fill-rule',outline.getFillTypeString());edge.setAttribute('fill-opacity',attr('stroke-opacity',1));edge.setAttribute('stroke','none');
  const first=attr('paint-order','').startsWith('stroke');
  for(const k of ['id','transform','opacity','clip-path','mask','filter','display','visibility','color']){
   if(node.hasAttribute(k)){g.setAttribute(k,node.getAttribute(k));node.removeAttribute(k)}
   if(node.style.getPropertyValue(k)){g.style.setProperty(k,node.style.getPropertyValue(k));node.style.removeProperty(k)}
  }
  node.before(g);node.style.removeProperty('stroke');node.setAttribute('stroke','none');g.append(node);if(first)g.prepend(edge);else g.append(edge);
  return true
 }finally{for(const p of pool)if(p)p.delete()}
}
async function iconArt27(el,index){
 el={...el,ready:await cutObject34(el)};
 const code=el.f[0],doc=new DOMParser().parseFromString(svg(el.w,el.h,el.ready),'image/svg+xml');
 if(doc.querySelector('parsererror'))throw Error(el.f[1]+' · ошибка чтения SVG');
 doc.getElementById('label_'+code)?.remove();
 const root=doc.documentElement.firstElementChild;
 if(!root)throw Error(el.f[1]+' · отсутствует рисунок');
 if(root.querySelector('image,feImage,text,foreignObject'))throw Error(el.f[1]+' · исходный рисунок содержит изображение или текст. Подготовь версию в кривых.');
 // Source files may use the same names for local paint servers and clip paths.
 const ids=new Map(),prefix='icon'+(index+1)+'_';
 for(const node of [root,...root.querySelectorAll('[id]')])if(node.id){ids.set(node.id,prefix+node.id);node.id=prefix+node.id}
 for(const node of [root,...root.querySelectorAll('*')]){

  for(const a of [...node.attributes]){
   const v=a.value;
   if(a.localName==='href'&&v[0]==='#'&&ids.has(v.slice(1)))a.value='#'+ids.get(v.slice(1));
   else if(v.includes('url('))a.value=v.replace(/url\(\s*['"]?#([^'")\s]+)['"]?\s*\)/g,(old,id)=>ids.has(id)?'url(#'+ids.get(id)+')':old)
  }
 }
 const serializer=new XMLSerializer(),original=serializer.serializeToString(root);
 let strokes=false,converted=false;
 if(root.querySelector('[stroke],[style*="stroke"]')||root.hasAttribute('stroke')){
  const K=await getKit();
  for(const node of [...root.querySelectorAll('path,rect,polygon,polyline,circle,ellipse,line')]){
   if(node.closest('clipPath'))continue;
   const parent=node.parentNode;if(!outlineStroke27(node,K))strokes=true;else if(parent!==node.parentNode)converted=true
  }
  for(const use of root.querySelectorAll('use'))if(use.closest('[stroke]:not([stroke="none"]),[style*="stroke"]'))strokes=true
 }
 const body=serializer.serializeToString(root);
 if(converted){
  const [mean,strong,block]=await difference({...el,ready:original},body,320);
  if(mean>.7||strong>.0018||block)return {body:original,strokes:true}
 }
 return {body,strokes}
}
// Each object is independent. Keep definitions reachable from its visible artwork,
// including indirect references between gradients, masks, clips and symbols.
function prune31(doc){
 if(doc.querySelector('style,animate,set'))return;
 const defs=[...doc.querySelectorAll('defs')],owners=new Map(),live=new Set(),queue=[];
 for(const group of defs)for(const item of group.children){
  if(item.id)owners.set(item.id,item);
  for(const node of item.querySelectorAll('[id]'))owners.set(node.id,item)
 }
 function mark(id){const item=owners.get(id);if(item&&!live.has(item)){live.add(item);queue.push(item)}}
 function scan(node){
  if(node.localName==='defs')return;
  for(const attr of node.attributes){
   if(attr.localName==='href'&&attr.value.startsWith('#'))mark(attr.value.slice(1));
   if(attr.value.includes('url('))for(const m of attr.value.matchAll(/url\(\s*['"]?#([^)'"]+)['"]?\s*\)/g))mark(m[1].trim())
  }
  for(const child of node.children)scan(child)
 }
 scan(doc.documentElement);
 for(let i=0;i<queue.length;i++)scan(queue[i]);
 for(const group of defs){for(const item of [...group.children])if(!live.has(item))item.remove();if(!group.children.length)group.remove()}
}
async function sample31(xml,w,h){
 const canvas=document.createElement('canvas'),k=320/Math.max(w,h);
 canvas.width=Math.max(1,Math.round(w*k));canvas.height=Math.max(1,Math.round(h*k));
 const ctx=canvas.getContext('2d',{willReadFrequently:true}),im=new Image(),url=URL.createObjectURL(blob(xml));
 try{im.src=url;await im.decode();ctx.drawImage(im,0,0,canvas.width,canvas.height);
  return ctx.getImageData(0,0,canvas.width,canvas.height)
 }finally{URL.revokeObjectURL(url);canvas.width=canvas.height=0}
}
async function singleArt31(el,index,o,meta,source){
 const icons=o.profile==='icon',eps=['eps','both'].includes(o.profile);
 const doc=new DOMParser().parseFromString(svg(el.w,el.box,el.ready),'image/svg+xml');
 const caption=doc.getElementById('label_'+el.f[0]),hasCaption=!!caption&&o.labels&&!icons;
 if(caption&&!hasCaption)caption.remove();
 const h=hasCaption?el.box:el.h,w=el.w,notes=[];
 const original=new XMLSerializer().serializeToString(doc.documentElement.firstElementChild);
 let art=original;
 if(visualFlags35.has(el.f[0]))notes.push(visualFlags35.get(el.f[0]));
 if(!icons){const cut=await cutObject34(el);const parsed=new DOMParser().parseFromString(svg(w,h,cut),'image/svg+xml');if(!hasCaption)parsed.getElementById('label_'+el.f[0])?.remove();art=new XMLSerializer().serializeToString(parsed.documentElement.firstElementChild)}
 if(icons){const result=await iconArt27(el,index);art=result.body;if(result.strokes)notes.push('Проверить обводки иконки')}
 if(doc.querySelector('image,feImage,text,foreignObject'))notes.push('Проверить растр или текст перед загрузкой');
 const verifiedArt=art;
 const trimmed=new DOMParser().parseFromString(svg(w,h,art),'image/svg+xml');
 prune31(trimmed);
 art=new XMLSerializer().serializeToString(trimmed.documentElement.firstElementChild);
 const bitmap=await sample31(svg(w,h,original),w,h);
 let left=bitmap.width,right=-1,top=bitmap.height,bottom=-1;
 for(let y=0;y<bitmap.height;y++)for(let x=0;x<bitmap.width;x++){
  if(!bitmap.data[(y*bitmap.width+x)*4+3])continue;
  left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)
 }
 if(right<0)throw Error('Пустой рисунок');
 const contentW=(right-left+1)*w/bitmap.width,contentH=(bottom-top+1)*h/bitmap.height;
 // Include two extra sample pixels on each side to retain antialiased details.
 const x0=Math.max(0,(left-2)*w/bitmap.width),y0=Math.max(0,(top-2)*h/bitmap.height);
 const x1=Math.min(w,(right+3)*w/bitmap.width),y1=Math.min(h,(bottom+3)*h/bitmap.height);
 const pad=Math.min(contentW,contentH)*.035;let frameW=x1-x0+2*pad,frameH=y1-y0+2*pad;
 if(active20()&&/ISO[\s_-]*7010/i.test(active20().name+' '+el.f[1]))frameW=frameH=Math.max(frameW,frameH);
 const scale=icons?1500/Math.max(frameW,frameH):Math.sqrt(16e6/(frameW*frameH));
 const W=Math.max(icons?50:1,Math.ceil(frameW*scale)),H=Math.max(icons?50:1,Math.ceil(frameH*scale));
 const bg=!icons&&o.bg?'<rect width="'+W+'" height="'+H+'" fill="'+o.bg+'"/>':'';
 const place=body=>svg(W,H,bg+'<g transform="translate('+((W-(x0+x1)*scale)/2)+' '+((H-(y0+y1)*scale)/2)+') scale('+scale+')">'+body+'</g>');
 const metadata='<metadata>'+esc(JSON.stringify({title:meta.title,keywords:meta.words,category:meta.category,source}))+'</metadata>';
 const xml=preflight35(organizeLayers30(place(art),[el]),icons);
 const reference=await sample31(place(verifiedArt),W,H),output=await sample31(xml,W,H);
 let changed=0;
 for(let i=0;i<output.data.length;i+=4){
  const a=reference.data[i+3],b=output.data[i+3];
  if(Math.abs(a-b)>16||[0,1,2].some(c=>Math.abs(reference.data[i+c]*a-output.data[i+c]*b)>4080))changed++
 }
 if(changed>Math.max(2,output.width*output.height*.0005))throw Error('Вид отличается от объекта на листе');
 const size=new Blob([xml]).size,mp=bg?W*H/1e6:contentW*contentH*scale*scale/1e6;
 if(size>40000000)notes.push('SVG выше цели 40 МБ');
 if(size>45000000&&o.profile!=='eps')notes.push('SVG выше лимита Adobe 45 МБ');
 if(eps&&(mp<4||mp>25))notes.push('Проверить площадь рисунка для Shutterstock: '+mp.toFixed(2)+' Мп');
 if(eps&&Math.max(W,H)>16300)throw Error('Сторона превышает предел конвертера EPS 10');
 return {xml,W,H,size,notes}
}
;(()=>{
 const button=document.createElement('button');button.id='separate31';button.textContent='Каждый объект отдельно';
 $('exportList').prepend(button);
 const dlg=document.createElement('dialog');dlg.id='individual31';dlg.style.cssText='width:min(560px,94vw);max-height:90dvh;overflow:auto';
 dlg.innerHTML='<h2>Каждый объект отдельно</h2><fieldset id="opts31"><label>Формат<select id="profile31"><option value="svg">Adobe Stock · SVG</option><option value="eps">Shutterstock · EPS 10 через Illustrator</option><option value="both">Adobe SVG + Shutterstock EPS 10</option><option value="icon">Adobe Stock · отдельные SVG-иконки</option></select></label><label><input type="checkbox" id="labels31" checked> Сохранить подписи с листа</label><label><input type="checkbox" id="bg31"> Цветной фон <input type="color" value="#ffffff" id="color31"></label><label><input type="checkbox" id="sheet31"> Добавить общий лист SVG</label><details><summary id="count31"></summary><button id="all31">Выбрать все</button> <button id="none31">Снять выбор</button><div id="list31" style="max-height:32dvh;overflow:auto"></div></details></fieldset><p role="status" id="progress31"></p><div class="bar"><button id="dir31">В папку…</button><button id="zip31">Скачать ZIP</button><button id="retry31" hidden>Повторить неудачные</button><button id="stop31" hidden>Остановить</button><button id="close31">Закрыть</button></div>';
 document.body.append(dlg);
 let list=[],run=null,busy=false,stop=false;
 const status=t=>$('progress31').textContent=t;
 function count(){const n=list.filter(r=>r.check.checked).length;$('count31').textContent='Объекты · '+n+' / '+list.length;$('zip31').disabled=$('dir31').disabled=!n}
 button.onclick=async()=>{
  $('exportMenu').open=false;if(!await finishPreview())return;
  run=null;list=[];$('opts31').disabled=false;$('list31').replaceChildren();$('retry31').hidden=true;
  $('dir31').hidden=typeof showDirectoryPicker!=='function';status('');
  const names=new Set(),collection=active20(),sources=new Map(collection?.rows.map((f,i)=>[f[0],collection.sources[i]])||[]);
  for(const [i,el] of items.entries()){
   const row=document.createElement('div'),label=document.createElement('label'),check=document.createElement('input');
   check.type='checkbox';check.checked=true;check.onchange=count;label.append(check,' '+el.f[1]);row.append(label);
   const meta=metadata26([el]);let edit=null;
   if(meta.review){edit=document.createElement('input');edit.maxLength=70;edit.placeholder='Название на английском';edit.setAttribute('aria-label','Название на английском · '+el.f[1]);edit.value=meta.title.startsWith('Vector illustration')?el.f[1].replace(/\.svg$/i,''):meta.title;row.append(edit)}
   let keywords=null,category=null;
   if(edit){
    keywords=document.createElement('input');keywords.setAttribute('aria-label','Ключевые слова через запятую');keywords.placeholder='Ключевые слова на английском через запятую';row.append(keywords);
    category=document.createElement('select');category.setAttribute('aria-label','Категория Shutterstock');
    for(const name of ['Objects','Signs/Symbols','Abstract','Arts','Backgrounds/Textures','Business/Finance','Education','Industrial','Nature','Technology','Transportation'])category.add(new Option(name,name));
    row.append(category)
   }
   const raw=active20()?el.f[1]:el.f[0],base=raw.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,24)||'object';
   if(/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(base))names.add(base);
   let name=base,n=1;while(names.has(name))name=base.slice(0,19)+'-'+(++n);names.add(name);
   list.push({el,i,check,edit,name,keywords,category,source:sources.get(el.f[0])});$('list31').append(row)
  }
  $('sheet31').checked=false;$('profile31').onchange();count();dlg.showModal()
 };
 $('profile31').onchange=()=>{const icons=$('profile31').value==='icon';$('labels31').disabled=icons||!$('labels').checked;$('bg31').disabled=$('color31').disabled=icons};
 for(const [id,value] of [['all31',true],['none31',false]])$(id).onclick=()=>{for(const r of list)r.check.checked=value;count()};
 function metaFor(row,o){
  const icons=o.profile==='icon',m=metadata26([row.el],icons);
  if(!o.labels&&!icons){m.title=m.title.replace(/ with labels$/,'');m.words=m.words.filter(w=>w!=='labeled')}
  if(row.edit?.value.trim()){m.title=row.edit.value.trim();m.words=unique26([m.title,...m.words]).slice(0,50)}
  if(row.keywords?.value.trim())m.words=unique26(row.keywords.value.split(',')).slice(0,50);
  m.shutterCategory=row.category?.value||'Signs/Symbols';
  return m
 }
 async function start(folderMode,retry=false){
  if(busy)return;busy=true;stop=false;
  try{
   if(!retry){
    const tag='Vector-Studio-'+new Date().toISOString().replace(/[:.]/g,'-')+'-'+crypto.randomUUID().slice(0,4);
    const dir=folderMode?await (await showDirectoryPicker({mode:'readwrite'})).getDirectoryHandle(tag,{create:true}):null;
    run={dir,tag,payload:new Map(),done:new Map(),todo:list.filter(r=>r.check.checked),sheet:$('sheet31').checked,o:{profile:$('profile31').value,labels:!$('labels31').disabled&&$('labels31').checked,bg:$('bg31').checked?$('color31').value:null}}
   }
   const r=run,o=r.o,eps=['eps','both'].includes(o.profile);
   const write=async(path,body)=>{if(r.dir)await write12(r.dir,path,body);else{const zip=new Zip12();await zip.add(path,body);r.payload.set(path,zip)}};
   $('opts31').disabled=true;$('stop31').hidden=false;$('retry31').hidden=true;$('zip31').disabled=$('dir31').disabled=true;
   let processed=0;const failed=[];
   for(const row of r.todo){
    if(stop){failed.push(row);continue}
    status('Сохранение · '+(++processed)+' / '+r.todo.length+' · '+row.el.f[1]);await pause22();
    try{
     const meta=metaFor(row,o),a=await singleArt31(row.el,row.i,o,meta,row.source),path=row.name+'.svg';
     if(eps&&meta.words.length<7)a.notes.push('Проверить ключевые слова Shutterstock: меньше семи');
     await write(path,a.xml);
     r.done.set(row,{path,meta,job:[path,a.W,a.H,true],report:[row.el.f[1],path,a.W+' × '+a.H,a.size,...a.notes,meta.review?'Проверить атрибутацию':''].filter(Boolean).join(' | ')});row.error=''
    }catch(e){row.error=e.message;failed.push(row)}
   }
   r.todo=failed;
   if(r.sheet&&!r.sheetDone){const sheet=await exportSheet();if(!sheet)throw Error('Не удалось добавить общий лист');await write('Sheet/Collection.svg',sheet);r.sheetDone=true}
   const done=[...r.done.values()];
   await writeCsv26(write,done.map(x=>record26(o.profile==='eps'?x.path.replace(/\.svg$/,'.eps'):x.path,x.meta)));
   if(eps&&done.length){
    await write('Convert-EPS10.jsx',await script12(done.map(x=>x.job)));
   }
   const quote=v=>'"'+String(v??'').replaceAll('"','""')+'"';
   const csv=(headers,rows)=>'\uFEFF'+[headers,...rows].map(row=>row.map(quote).join(',')).join('\r\n');
   await write('Shutterstock.csv',csv(['Filename','Description','Keywords','Categories'],done.map(x=>[eps?x.path.replace(/\.svg$/,'.eps'):x.path,description35(x.meta),x.meta.words.join(', '),x.meta.shutterCategory])));
   await write('Attribution.csv',csv(['Filename','Title','Description','Author','License','Source','Seed'],[...r.done].map(([row,x])=>[x.path,x.meta.title,description35(x.meta),row.source?.author,row.source?.license,row.source?.page,row.el.textureSeed??seed35(row.el.f[1])])));
   await write('Report.txt',[...done.map(x=>x.report),...failed.map(x=>x.el.f[1]+' | '+(x.error||'Пропущен'))].join('\r\n'));
   if(!r.dir){
    const zip=new Zip12();
    for(const part of r.payload.values()){
     const central=part.index[0].slice();new DataView(central.buffer,central.byteOffset).setUint32(42,zip.offset,true);
     zip.local.push(...part.local);zip.index.push(central,part.index[1]);zip.offset+=part.offset;zip.entries++
    }
    const archive=zip.blob();if(confirm('Готово объектов: '+done.length+' · ошибок: '+failed.length+' · ZIP '+(archive.size/1e6).toFixed(3)+' МБ. Скачать?'))download26(r.tag+'.zip',archive)
   }
   status('Сохранено: '+done.length+' · Осталось: '+failed.length+(eps?' · Для EPS открой Convert-EPS10.jsx в Illustrator.':''));
   $('retry31').hidden=!failed.length
  }catch(e){status(e.name==='AbortError'?'Сохранение отменено':e.message);$('retry31').hidden=!run}
  finally{busy=false;$('stop31').hidden=true;$('opts31').disabled=false;count()}
 }
 $('zip31').onclick=()=>start(false);$('dir31').onclick=()=>start(true);$('retry31').onclick=()=>start(false,true);
 $('stop31').onclick=()=>{stop=true};$('close31').onclick=()=>{if(!busy){dlg.close();run=null}};
 dlg.oncancel=e=>{if(busy)e.preventDefault()};dlg.onclose=()=>{run=null;list=[]}
})();

async function iconPack27(entries,status){
 const layout=iconLayout27(entries),{w,h,cols,rows,cw,ch,pad}=layout,parts=[],strokeNames=[];
 let tick=performance.now();
 for(const [i,el] of entries.entries()){
  const art=await iconArt27(el,i);if(art.strokes)strokeNames.push(el.f[1]);
  const k=Math.min((cw-2*pad)/el.w,(ch-2*pad)/el.h),width=el.w*k,height=el.h*k;
  const row=Math.floor(i/cols),used=row===rows-1?entries.length-row*cols:cols;
  const x=(i%cols+(cols-used)/2)*cw+(cw-width)/2,y=row*ch+(ch-height)/2;
  parts.push('<g transform="translate('+fmt(x)+' '+fmt(y)+') scale('+k+')">'+art.body+'</g>');
  if(performance.now()-tick>25){status('Подготовка иконок · '+(i+1)+' / '+entries.length);await pause22();tick=performance.now()}
 }
 const meta=metadata26(entries,true),stem=stem26(meta.title);
 const src=active20()?.sources,byCode=src?new Map(active20().rows.map((r,i)=>[r[0],src[i]])):null;
 const sources=byCode?'<metadata>'+esc(JSON.stringify(entries.map(e=>byCode.get(e.f[0]))))+'</metadata>':'';
 const zip=new Zip12();await zip.add(stem+'.svg',preflight35(organizeLayers30(svg(w,h,sources+parts.join('\n')),entries),true));await zip.add('AdobeStock.csv',csv26([record26(stem+'.svg',meta)]));
 return {zip,name:stem+'.zip',strokeNames,review:meta.review}
}
;(()=>{
 const menu=$('exportList'),btn=document.createElement('button');btn.id='icons27';btn.textContent='Иконки для Adobe Stock';menu.insertBefore(btn,$('meta26'));
 const dlg=document.createElement('dialog');dlg.id='iconDialog27';dlg.style.cssText='width:min(440px,94vw);max-width:94vw';
 dlg.innerHTML='<h2>Иконки для Adobe Stock</h2><label>Экспортировать<select id="scope27"><option value="sheet">Весь набор на одном листе</option><option value="single">Один объект</option></select></label><label id="pick27">Объект<select id="item27"></select></label><p id="size27"></p><p role="status" id="status27"></p><button id="save27">Скачать SVG + CSV</button> <button id="close27">Закрыть</button>';document.body.append(dlg);
 for(const l of dlg.querySelectorAll('label'))l.style.cssText='display:grid;margin:12px 0;gap:3px';
 let available=[],busy=false;
 const selected=()=> $('scope27').value==='sheet'?available:available.filter(el=>el.f[0]===$('item27').value);
 function refresh(){
  $('pick27').hidden=$('scope27').value!=='single';const entries=selected();$('save27').disabled=!entries.length;if(!entries.length)return;
  const l=iconLayout27(entries);$('size27').textContent=l.w+' × '+l.h+' px · '+l.cols+' × '+l.rows+' · прозрачный фон';$('status27').textContent=''
 }
 btn.onclick=async()=>{
  if(cleaning||batch12.running||busy)return;$('exportMenu').open=false;
  if(!await finishPreview())return;
  available=items.slice();$('item27').replaceChildren(...available.map(el=>new Option(el.f[1]+' · '+(el.f[13]||el.f[0]),el.f[0])));
  $('scope27').value=available.length===1?'single':'sheet';refresh();dlg.showModal()
 };
 $('scope27').onchange=$('item27').onchange=refresh;$('close27').onclick=()=>dlg.close();
 dlg.oncancel=e=>{if(busy)e.preventDefault()};dlg.onclose=()=>{available=[]};
 $('save27').onclick=async()=>{
  if(busy)return;busy=true;for(const n of dlg.querySelectorAll('button,select'))n.disabled=true;
  const status=t=>$('status27').textContent=t;
  try{status('Подготовка…');const result=await iconPack27(selected(),status);download26(result.name,result.zip.blob());
   status('ZIP готов.'+(result.strokeNames.length?' Проверь обводки в Illustrator и переведи их в заливки. Объектов с обводками: '+result.strokeNames.length+' ('+result.strokeNames.slice(0,8).join(', ')+(result.strokeNames.length>8?'…':'')+').':'')+(result.review?' Уточни описание импортированных объектов в CSV.':''))
  }catch(e){status(e.message)}finally{busy=false;for(const n of dlg.querySelectorAll('button,select'))n.disabled=false}
 }
})();

function source35(row){
 const set=active20();return set?.sources[set.rows.indexOf(row)]||{name:row[1],license:'',author:'',page:''}
}
document.addEventListener('DOMContentLoaded',()=>{
 const rights=document.createElement('details');rights.id='rights35';rights.hidden=true;$('importStatus').after(rights);showRights35();
 const label=document.createElement('label');label.innerHTML='<input type="checkbox" id="gradient35"> Непрозрачные градиенты';$('clean').closest('section').append(label);
 const btn=document.createElement('button');btn.textContent='Сохранить набор .vsset';$('openImport').after(btn);
 btn.onclick=async()=>{try{
 if(!await finishPreview())return;const zip=new Zip12(),files=[];
 for(const [i,{f}] of items.entries()){
 const path='SVG/'+String(i+1).padStart(4,'0')+'.svg';
 await zip.add(path,'<svg xmlns="'+svgNS+'" xmlns:xlink="'+xlinkNS+'" viewBox="'+f.slice(4,8).join(' ')+'">'+f[9]+'</svg>');
 files.push({...source35(f),path,name:f[1],code:f[13]||f[0],shape35:assigned23(f[0]),geometry35:overrides35.get(f[0]),effect35:perEffect35.get(f[0])})
 }
 await zip.add('Sources.json',JSON.stringify({category:active20()?.name||'Vector Studio',files,style35:styleState35()}));download26('Collection.vsset',zip.blob())
 }catch(e){msg(e.message)}};
});

function sheetDecor35(){
 const mode=$('header35')?.value||'off',bg=$('pattern35')?.value||'none';
 const fill=items[0]?.f[9]?.match(/fill=["'](#[0-9a-f]{6})["']/i)?.[1]||'#377c67',out=[];
 if(bg==='gradient'&&$('gradient35')?.checked)out.push('<defs><linearGradient id="sheetGradient"><stop stop-color="#ffffff"/><stop offset="1" stop-color="'+fill+'"/></linearGradient></defs><rect width="'+W+'" height="'+H+'" fill="url(#sheetGradient)"/>');
 if(['dots','stripes','grid'].includes(bg)){
 const step=Math.max(W,H)/42,t=step*.045;let d='';
 for(let x=0;x<W;x+=step){if(bg!=='dots')d+='M'+x+' 0h'+t+'v'+H+'h-'+t+'Z';else for(let y=0;y<H;y+=step)d+='M'+x+' '+y+'h'+(3*t)+'v'+(3*t)+'h-'+(3*t)+'Z'}
 if(bg==='grid')for(let y=0;y<H;y+=step)d+='M0 '+y+'h'+W+'v'+t+'H0Z';
 out.push('<path fill="#dde4e1" d="'+d+'"/>')
 }
 if(mode!=='off'&&Object.keys(atlas11).length){
 const maxH=canvas11.y*.78,left=W*.04,wide=W*.91;
 function line(text,bold,height,y){const name='Montserrat',safe=[...text].filter(c=>atlas11[name+(bold?'7':'4')][c]).join('');if(!safe)return '';
 const [width,d]=createText11(name,bold,safe,10),k=Math.min(height/950,wide/width),x=mode==='center'?(W-width*k)/2:mode==='right'?W-left-width*k:left;
 return '<path fill="'+(mode==='banner'?'#ffffff':fill)+'" transform="translate('+x+' '+y+') scale('+k+')" d="'+d+'"/>'}
 if(mode==='banner')out.push('<rect width="'+W+'" height="'+maxH+'" fill="#243c35"/>');
 if(mode==='rule'||mode==='double')out.push('<rect x="'+left+'" y="'+maxH+'" width="'+wide+'" height="'+(maxH*.025)+'" fill="'+fill+'"/>');
 if(mode==='double')out.push('<rect x="'+left+'" y="'+maxH*.91+'" width="'+wide+'" height="'+(maxH*.015)+'" fill="'+fill+'"/>');
 out.push(line($('title35').value,true,maxH*.55,maxH*.55),line($('subtitle35').value,false,maxH*.23,maxH*.84))
 }
 return out.join('')
}
function styleState35(){const result={};for(const n of [...inputs,...document.querySelectorAll('#design35 input,#design35 select,#gradient35,#align35,#medium35,#wear35,#bottom35,#layers35,#strength35')])if(n.id&&!['presets35','obj35'].includes(n.id)&&!n.closest('dialog:not(#design35)')&&n.type!=='file')result[n.id]=n.type==='checkbox'?n.checked:n.value;return result}
function applyStyle35(obj){if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error('Неверный стиль');const allowed=styleState35();for(const [id,v] of Object.entries(obj)){if(!Object.hasOwn(allowed,id))continue;const n=$(id);if(n.type==='checkbox')n.checked=v===true;else if(typeof v==='string'){const old=n.value;n.value=v;if(!n.checkValidity()||n.tagName==='SELECT'&&n.selectedIndex<0)n.value=old}}render()}
document.addEventListener('DOMContentLoaded',()=>{
 const dlg=document.createElement('dialog');dlg.id='design35';dlg.style.cssText='width:min(620px,93vw);max-height:85vh;overflow:auto';dlg.innerHTML='<h2>Оформление листа</h2><label>Шапка <select id="header35"></select></label><label>Заголовок <input id="title35" value="Collection"></label><label>Подзаголовок <input id="subtitle35" value=""></label><label>Фон <select id="pattern35"></select></label><fieldset><legend>Варианты сетки</legend><div id="layouts35"></div></fieldset><label>Стили <select id="presets35"></select></label><div><button id="saveStyle35">Сохранить стиль</button> <button id="delStyle35">Удалить</button> <button id="outStyle35">Скачать JSON</button> <button id="inStyle35">Открыть JSON</button></div><p><button data-close>Готово</button></p>';document.body.append(dlg);
 for(const n of dlg.querySelectorAll('label'))n.style.cssText='display:block;margin:8px 0';
 for(const [id,values] of [['header35',[['off','Выключена'],['left','Слева'],['center','По центру'],['right','Справа'],['rule','С линией'],['double','Две линии'],['banner','Плашка']]],['pattern35',[['none','Цвет листа'],['dots','Точки'],['grid','Сетка'],['stripes','Полосы'],['gradient','Градиент']]]])for(const [k,v] of values)$(id).add(new Option(v,k));
 const btn=document.createElement('button');btn.textContent='Оформление листа и стили…';$('theme11').after(btn);
 let styles;try{styles=JSON.parse(settingsStorage35.getItem('styles35')||'{}')}catch{styles={}}
 const refresh=()=>{$('presets35').replaceChildren(new Option('Выбери стиль',''),...Object.keys(styles).map(k=>new Option(k,k)))};
 btn.onclick=()=>{refresh();const host=$('layouts35');host.replaceChildren();
 for(const ratio of [.6,.85,1.12,1.55,2.1]){const cols=Math.max(1,Math.min(50,Math.ceil(Math.sqrt(Math.max(1,items.length))*ratio))),rows=Math.ceil(Math.max(1,items.length)/cols),b=document.createElement('button');b.style.height='auto';b.title=cols+' колонок';let d='';for(let i=0;i<items.length;i++)d+='M'+(i%cols*4)+' '+(Math.floor(i/cols)*3)+'h3v2h-3Z';b.innerHTML='<svg width="64" height="40" viewBox="0 0 '+cols*4+' '+rows*3+'"><path fill="#357b64" d="'+d+'"/></svg><br>'+cols+' × '+rows;b.onclick=()=>{$('optimize11').checked=false;$('cols').value=cols;render()};host.append(b)}dlg.showModal()};
 dlg.querySelector('[data-close]').onclick=()=>dlg.close();dlg.onchange=e=>{if(e.target===$('presets35')){if(e.target.value)applyStyle35(styles[e.target.value])}else{if($('pattern35').value==='gradient')$('gradient35').checked=true;render()}};
 $('saveStyle35').onclick=()=>{const k=prompt('Название стиля')?.trim();if(!k||['__proto__','constructor','prototype'].includes(k))return;styles[k]=styleState35();settingsStorage35.setItem('styles35',JSON.stringify(styles));refresh();$('presets35').value=k};
 $('delStyle35').onclick=()=>{delete styles[$('presets35').value];settingsStorage35.setItem('styles35',JSON.stringify(styles));refresh()};
 $('outStyle35').onclick=()=>download26('Style.json',new Blob([JSON.stringify(styleState35(),null,2)]));
 $('inStyle35').onclick=()=>{const f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=async()=>{try{applyStyle35(JSON.parse(await f.files[0].text()))}catch(e){alert(e.message)}};f.click()}
});

const perEffect35=new Map();
function effectOptions35(code){
 return perEffect35.get(code)||{wear:$('wear35')?.value||'',medium:$('medium35')?.value||'',strength:Number($('strength35')?.value||2),layers:$('layers35')?.value||'all',bottom:$('bottom35')?.value||''}
}
document.addEventListener('DOMContentLoaded',()=>{
 const group=document.createElement('fieldset');group.innerHTML='<legend>Векторные потёртости и штрих</legend>';
 $('drawPanel').append(group);
 function select(id,label,opts){const l=document.createElement('label'),s=document.createElement('select');s.id=id;l.append(label,' ',s);group.append(l);for(const [k,t] of opts)s.add(new Option(t,k));return s}
 const media=[['','Без штриха'],['pencil','Карандаш'],['chalk','Мелок'],['paint','Краска']];
 select('wear35','Текстура',[['','Без потёртости'],['cracks','Трещины'],['scratches','Царапины'],['edges','Стёртые края'],['dust','Пыль'],['chips','Сколы'],['peeling','Облупившаяся краска'],['worn','Общий износ']]);
 select('strength35','Сила',[[1,'Лёгкая'],[2,'Средняя'],[3,'Сильная']]).value='2';
 select('medium35','Штрих',media);select('bottom35','Нижний цвет',media);
 select('layers35','Слои',[['all','По всей работе'],['top','Только верхний цвет'],['each','Отдельно по цветам']]);
 const pick=select('effectItem35','Объект',[['','Выбери объект']]);
 pick.onfocus=()=>{const value=pick.value;pick.replaceChildren(new Option('Выбери объект',''),...items.map(e=>new Option(e.f[1],e.f[0])));pick.value=value};
 for(const [title,clear] of [['Запомнить для объекта',false],['Вернуть общие настройки',true]]){const b=document.createElement('button');b.textContent=title;b.onclick=()=>{if(!pick.value)return;clear?perEffect35.delete(pick.value):perEffect35.set(pick.value,{...effectOptions35('')});render()};group.append(b)}
});
document.addEventListener('DOMContentLoaded',()=>{
 const host=$('layers35').closest('fieldset'),label=document.createElement('label'),palette=document.createElement('select'),btn=document.createElement('button'),remove=document.createElement('button');
 palette.id='layerColor35';label.append('Цвет слоя ',palette);btn.textContent='Применить к цвету';remove.textContent='Сбросить цвет';host.append(label,btn,remove);
 const colors=new Map();function refresh(){
 const el=items.find(e=>e.f[0]===$('effectItem35').value);if(!el)return;
 const source=el.f[9];let list=colors.get(source);if(!list){
 const doc=new DOMParser().parseFromString(svg(el.w,el.h,source),'image/svg+xml'),set=new Set(['#000000']);
 for(const n of doc.querySelectorAll('[fill],[stroke],[style]'))for(const k of ['fill','stroke']){const c=n.style?.getPropertyValue(k)||n.getAttribute(k);if(c&&CSS.supports('color',c)){pigment.fillStyle=c;if(/^#[a-f0-9]{6}$/i.test(pigment.fillStyle))set.add(pigment.fillStyle)}}
 list=[...set];if(colors.size>12)colors.clear();colors.set(source,list)}
 palette.replaceChildren(...list.map(c=>new Option(c,c)));palette.style.borderColor=palette.value
 }
 palette.onfocus=refresh;palette.onchange=()=>palette.style.borderColor=palette.value;$('effectItem35').addEventListener('change',refresh);
 btn.onclick=()=>{const code=$('effectItem35').value;if(!code||!palette.value)return;const saved=effectOptions35(code),colorRules={...saved.colorRules,[palette.value]:{medium:$('medium35').value,wear:$('wear35').value,strength:+$('strength35').value}};perEffect35.set(code,{...saved,layers:'each',colorRules});render()};
 remove.onclick=()=>{const code=$('effectItem35').value,saved=perEffect35.get(code);if(saved?.colorRules)delete saved.colorRules[palette.value];render()}
});

function applyArchive35(set){
 if(set.style35)applyStyle35(set.style35);
 const shapesMap=assignments23.get(set.id)||new Map();
 for(const [i,f] of set.rows.entries()){
 const r=set.perItem35?.[i];if(!r)continue;
 if(shapes.some(s=>s[0]===r.shape))shapesMap.set(f[0],r.shape);
 if(r.fx&&typeof r.fx==='object')overrides35.set(f[0],r.fx);
 if(r.effect&&typeof r.effect==='object')perEffect35.set(f[0],r.effect)
 }
 assignments23.set(set.id,shapesMap);areas14(set.id);render()
}
const modes35=[['vertical','Вертикаль'],['horizontal','Горизонталь'],['diagonal','Диагональ'],['sectors','Сектора'],['quarters','Четверти'],['heart','Сердце'],['badge','Значок'],['puzzle','Пазл'],['bands','Полосы'],['checks','Шашка'],['mosaic','Мозаика'],['flying','На ветру'],['poles','На древках'],['steps','Ступени'],['chevron','Шеврон']];
function fusion35(rows,mode){
 const n=rows.length,W=360,H=240,defs=[],art=[],parents=rows.map(f=>({...source35(f),name:f[1]}));
 const poly=ps=>'M'+ps.map(([x,y])=>[x*W,y*H].join(' ')).join('L')+'Z',rect=(x,y,w,h)=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
 function mask(i){
 const a=i/n,b=(i+1)/n;
 if(mode==='vertical')return rect(a,0,1/n,1);
 if(mode==='horizontal')return rect(0,a,1,1/n);
 if(mode==='diagonal')return poly([[a*1.7-.7,0],[b*1.7-.7,0],[b*1.7,1],[a*1.7,1]]);
 if(mode==='chevron')return poly([[a*1.3-.3,0],[b*1.3-.3,0],[b*1.3,.5],[b*1.3-.3,1],[a*1.3-.3,1],[a*1.3,.5]]);
 if(mode==='sectors'){const start=-Math.PI/2+a*Math.PI*2,end=-Math.PI/2+b*Math.PI*2;return poly([[.5,.5],...Array.from({length:9},(_,j)=>[.5+2*Math.cos(start+(end-start)*j/8),.5+2*Math.sin(start+(end-start)*j/8)])])}
 if(mode==='puzzle'){const edge=k=>k===0||k===n?'L'+(k*W/n)+' '+H:'L'+(k*W/n)+' 95C'+(k*W/n+42)+' 66 '+(k*W/n+42)+' 176 '+(k*W/n)+' 145V240';const x=a*W;return 'M'+x+' 0H'+b*W+edge(i+1)+'H'+x+(i?'V145C'+(x+42)+' 176 '+(x+42)+' 66 '+x+' 95':'')+'Z'}
 const cols=mode==='quarters'?2:mode==='bands'?n*4:mode==='steps'?24:8,r=mode==='quarters'?2:mode==='bands'?1:mode==='steps'?12:6,out=[];
 for(let y=0;y<r;y++)for(let x=0;x<cols;x++){
 if(mode==='mosaic'){if((x+y)%n===i)out.push(poly([[x/cols,y/r],[(x+1)/cols,y/r],[x/cols,(y+1)/r]]));if((x+y+1)%n===i)out.push(poly([[(x+1)/cols,y/r],[(x+1)/cols,(y+1)/r],[x/cols,(y+1)/r]]));continue}
 const pick=mode==='steps'?Math.min(n-1,Math.max(0,Math.floor(n*(x/cols+.22*y/r-.10)))):mode==='quarters'?(y*2+x)%n:(x+y)%n;
 if(pick===i)out.push(rect(x/cols,y/r,1/cols,1/r))
 }return out.join('')
 }
 const floating=['flying','poles'].includes(mode);
 for(const [i,f] of rows.entries()){
 const [,,,,x,y,w,h]=f,c='cut'+i;let d=['heart','badge'].includes(mode)?rect(i/n,0,1/n,1):floating?rect(0,0,1,1):mask(i);
 defs.push('<clipPath id="'+c+'"><path d="'+d+'"/></clipPath>');
 let content=f[9],tx=0,ty=0;
 if(f[10]&&Array.isArray(f[10])&&['vertical','heart','badge','puzzle'].includes(mode))content=transformSymbols(f[10],x,y,w,h,W,H,[Math.min(.75,1.25/n),(i+.5)/n-.5,0]);
 if(!floating&&!f[10]&&['vertical','horizontal','heart','badge','puzzle','diagonal','sectors','quarters'].includes(mode)){
 const angle=Math.PI*2*(i+.5)/n-Math.PI*.5,zone=mode==='horizontal'?[.5,(i+.5)/n]:mode==='sectors'?[.5+.28*Math.cos(angle),.5+.28*Math.sin(angle)]:mode==='quarters'?[.25+.5*(i%2),.25+.5*Math.floor(i/2)]:[(i+.5)/n,.5];
 content=smart35(f,W,H,true,[...zone,Math.min(.78,1.4/n)])
 }
 if(floating){tx=12+i*165/Math.max(1,n-1);ty=30+Math.abs(i-(n-1)/2)*14}
 const transform=floating?'translate('+tx+' '+ty+') rotate('+((i-(n-1)/2)*16)+' 0 120) scale(.45 .54)':'';
 if(mode==='flying'){
   const key='flutter'+i,withFrame='<g id="flag_'+key+'"><defs><clipPath id="edge_'+key+'"><rect width="'+W+'" height="'+H+'"/></clipPath></defs><g clip-path="url(#edge_'+key+')"><g transform="scale('+W/w+' '+H/h+') translate('+(-x)+' '+(-y)+')">'+content+'</g></g></g>';
   art.push(async()=>'<g transform="'+transform+'">'+await paintJob35(withFrame,W,H,key,{type:'flying',power:68,reverse:i%2===1},false,null)+'</g>');continue
  }
  art.push('<g transform="'+transform+'">'+(mode==='poles'?'<path fill="#544b42" d="M-5 0H0V344H-5Z"/>':'')+'<g clip-path="url(#'+c+')"><g transform="scale('+W/w+' '+H/h+') translate('+(-x)+' '+(-y)+')">'+content+'</g></g></g>')
 }
 if(mode==='steps')art.push(async()=>{
  const samples=await Promise.all(rows.map(async f=>{
   const c=document.createElement('canvas');c.width=48;c.height=32;const ctx=c.getContext('2d',{willReadFrequently:true}),im=new Image(),url=URL.createObjectURL(blob('<svg xmlns="'+svgNS+'" xmlns:xlink="'+xlinkNS+'" viewBox="'+f.slice(4,8).join(' ')+'">'+f[9]+'</svg>'));
   try{im.src=url;await im.decode();ctx.drawImage(im,0,0,48,32);return ctx.getImageData(0,0,48,32).data}finally{URL.revokeObjectURL(url)}
  }));const bands=new Map();
  for(let i=1;i<n;i++)for(let row=0;row<12;row++)for(let j=0;j<5;j++){
   const center=(Math.ceil(24*(i/n-.22*row/12+.10)))/24,width=.18/n,xx=center-width/2+width*j/5,yy=row/12;if(xx<0||xx+width/5>1)continue;
   const at=4*(Math.min(31,Math.floor((yy+1/24)*32))*48+Math.min(47,Math.floor((xx+width/10)*48))),v=(j+1)/6;
   if(samples[i-1][at+3]<128||samples[i][at+3]<128)continue;
   const color='#'+[0,1,2].map(k=>Math.round(samples[i-1][at+k]*(1-v)+samples[i][at+k]*v).toString(16).padStart(2,'0')).join('');
   bands.set(color,(bands.get(color)||'')+rect(xx,yy,width/5,1/12))
  }return [...bands].map(([color,d])=>'<path fill="'+color+'" d="'+d+'"/>').join('')
 });
 let wrap=body=>body;if(['heart','badge'].includes(mode)){defs.push('<clipPath id="emblem"><path d="'+outline(mode==='heart'?'heart':'shield',W,H)+'"/></clipPath>');wrap=body=>'<g clip-path="url(#emblem)">'+body+'</g>'}
 const license=parents.map(s=>s.license||'Unknown').join(' + ');
 return {name:parents.map(p=>p.name).join(' and ')+' friendship '+mode,license,author:parents.map(p=>p.author).filter(Boolean).join(', '),page:parents.map(p=>p.page).filter(Boolean).join(' '),parents,read:async()=>svg(W,H,'<defs>'+defs.join('')+'</defs>'+wrap((await Promise.all(art.map(p=>typeof p==='function'?p():p))).join('')))}
}
document.addEventListener('DOMContentLoaded',()=>{
 const button=document.createElement('button');button.textContent='Объединить 2–4 работы…';$('openImport').after(button);
 const dlg=document.createElement('dialog');dlg.style.cssText='width:min(480px,92vw)';dlg.innerHTML='<h2>Дружба</h2><select multiple size="8" style="width:100%" aria-label="Работы"></select><p><select aria-label="Способ"></select></p><button data-one>Создать</button> <button data-all>Все способы</button> <button data-close>Закрыть</button><p role="status"></p>';document.body.append(dlg);
 const [pick,mode]=dlg.querySelectorAll('select');for(const [v,t] of modes35)mode.add(new Option(t,v));
 let rows=[];button.onclick=async()=>{if(!await finishPreview())return;rows=items.map(e=>e.f);pick.replaceChildren(...rows.map((r,i)=>new Option(r[1],i)));dlg.showModal()};dlg.querySelector('[data-close]').onclick=()=>dlg.close();
 async function build(all){const selected=Array.from(pick.selectedOptions,o=>rows[+o.value]),status=dlg.querySelector('p[role]');if(selected.length<2||selected.length>4){status.textContent='Выбери от двух до четырёх работ.';return}
 dlg.inert=true;try{const entries=(all?modes35.map(m=>m[0]):[mode.value]).map(m=>fusion35(selected,m));await activate20('Friendship · '+selected.map(f=>f[1]).join(' and '),entries);dlg.close()}catch(e){status.textContent=e.message}finally{dlg.inert=false}}
 dlg.querySelector('[data-one]').onclick=()=>build(false);dlg.querySelector('[data-all]').onclick=()=>build(true)
});

new ResizeObserver(resize).observe($('stage'));menus14();init14().then(()=>{render();if(live)restoreMasks135()});
