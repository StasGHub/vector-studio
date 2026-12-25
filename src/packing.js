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
