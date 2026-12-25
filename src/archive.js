function source35(row){
 const set=active20();return set?.sources[set.rows.indexOf(row)]||{name:row[1],license:'',author:'',page:''}
}
document.addEventListener('DOMContentLoaded',()=>{
 const label=document.createElement('label');label.innerHTML='<input type="checkbox" id="gradient35"> Непрозрачные градиенты';$('clean').closest('section').append(label);
 const btn=document.createElement('button');btn.textContent='Сохранить набор .vsset';$('openImport').after(btn);
 btn.onclick=async()=>{try{
 if(!await finishPreview())return;const zip=new Zip12(),files=[];
 for(const [i,{f}] of items.entries()){
 const path='SVG/'+String(i+1).padStart(4,'0')+'.svg';
 await zip.add(path,'<svg xmlns="'+svgNS+'" xmlns:xlink="'+xlinkNS+'" viewBox="'+f.slice(4,8).join(' ')+'">'+f[9]+'</svg>');
 files.push({...source35(f),path,name:f[1],code:f[13]||f[0]})
 }
 await zip.add('Sources.json',JSON.stringify({category:active20()?.name||'Vector Studio',files}));download26('Collection.vsset',zip.blob())
 }catch(e){msg(e.message)}};
});
