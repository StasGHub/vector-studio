const assert=require('node:assert/strict'),pup=require('puppeteer-core');
(async()=>{const b=await pup.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});try{
const p=await b.newPage();p.on('pageerror',e=>console.log('browser error',e.message));await p.goto('http://localhost:8877');await p.waitForSelector('#sheet img');
const out=await p.evaluate(async()=>{
 const source='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60"><defs><clipPath id="holes"><path clip-rule="evenodd" d="M0 0H100V60H0Z M20 12V34H37V12Z"/></clipPath><linearGradient id="gr"><stop stop-color="blue"/><stop offset="1" stop-color="yellow"/></linearGradient><path id="bar" d="M0 0h18v10H0Z"/></defs><g clip-path="url(#holes)"><rect fill="url(#gr)" width="100" height="60"/><path fill="red" d="M0 40h20v10H0Z"/><use href="#bar" x="50" y="40" fill="red"/><path fill="black" d="M70 2h5v12h-5Z"/></g></svg>';
 await activate20('Shapes',[{name:'Colour card',read:()=>source}]);$('labels').checked=false;$('mask135').value='preset-claw';await finishPreview();
 const check=(s,name)=>{if(!s||/<(?:clipPath|mask)\b| (?:clip-path|mask)=/.test(s))throw Error(name+' retains clipping: '+$('report').textContent);return new DOMParser().parseFromString(s,'image/svg+xml')};
 const sheet=await exportSheet(),doc=check(sheet,'sheet');
 if(!doc.getElementById('Colour_card')||!doc.querySelector('linearGradient'))throw Error('missing group/gradient');
 const red=[...doc.querySelectorAll('path')].filter(n=>n.getAttribute('fill')==='#ff0000');if(red.length!==1)throw Error('expected one red compound; got '+red.length);
 const el=items[0],single=await singleArt31(el,0,{profile:'both',labels:false,bg:null},metadata26([el]),null);
 check(single.xml,'single');check((await iconArt27(el,0)).body,'icons');
 let href;HTMLAnchorElement.prototype.click=function(){href=this.href};await saveEPS(true);
 const script=await(await fetch(href)).text(),chunks=script.match(/var chunks=\[([\s\S]*?)\];for\(var j/)[1];check(JSON.parse('['+chunks+']').map(decodeURIComponent).join(''),'EPS source');$('dialog').close();
 $('mask135').value='';await activate20('Mono',[{name:'Mono',read:()=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 10"><path d="M0 0h5v10H0Z"/><circle cx="15" cy="5" r="4"/></svg>'}]);await finishPreview();const mono=check(await cutObject34(items[0]),'mono');
 if(mono.querySelectorAll('path').length!==1)throw Error('mono not merged');
 return 'PASS: grouped sheet, true clipping, holes, compound fills, gradient, EPS payload, individual SVG and icons'
});console.log(out)
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
