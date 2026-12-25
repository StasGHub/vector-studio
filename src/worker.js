importScripts('pathkit.js?v=35sSTAGE');
const xlinkNS='http://www.w3.org/1999/xlink', pigment=new OffscreenCanvas(1,1).getContext('2d'),pause22=()=>Promise.resolve();
let kit;
const getKit=()=>kit??=fetch('pathkit.wasm?v=35sSTAGE').then(r=>r.arrayBuffer()).then(wasmBinary=>PathKitInit({wasmBinary}));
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
