 function wikiSource33(input){
  const raw=input.trim().replace(/\\&/g,'&');
  let host='commons.wikimedia.org',title=raw,search=null,link=false;
  if(/^https?:\/\//i.test(raw)){
   const url=new URL(raw);link=true;host=url.hostname.toLowerCase().replace(/\.m\.wikipedia\.org$/,'.wikipedia.org');
   if(!(host==='commons.wikimedia.org'||/^[a-z0-9-]+\.wikipedia\.org$/.test(host))||url.port||url.username||url.password)throw Error('Поддерживаются ссылки Wikipedia и Wikimedia Commons');
   if(url.pathname.startsWith('/wiki/'))title=decodeURIComponent(url.pathname.slice(6));
   else if(url.pathname==='/w/index.php')title=url.searchParams.get('title')||'Special:Search';
   else throw Error('Нужна ссылка на страницу, категорию или поиск Wikimedia');
   if(/^Special:(?:MediaSearch|Search)$/i.test(title)){
    search=url.searchParams.get('search')?.trim();if(!search)throw Error('Пустой поисковый запрос')
   }
  }
  title=title.replace(/_/g,' ').trim();
  if(!title||/[|<>\r\n]/.test(title))throw Error('Проверь название страницы');
  if(!link&&!/^Category:/i.test(title))title='Category:'+title;
  const name=search||title,key=host+'|'+title+'|'+(search||'');
  const queries=search?[{generator:'search',gsrnamespace:'6',gsrsearch:search+' filetype:drawing',gsrlimit:'50'}]:
   /^Category:/i.test(title)?[{generator:'categorymembers',gcmtitle:title,gcmtype:'file',gcmlimit:'50'}]:
   /^File:/i.test(title)?[{titles:title,redirects:'1'}]:
   [{generator:'images',titles:title,redirects:'1',gimlimit:'50'},{generator:'links',titles:title,redirects:'1',gplnamespace:'6',gpllimit:'50'}];
  return {host,name,key,queries}
 }
 const suits33=[['spades?','Пики','Spades'],['hearts?','Червы','Hearts'],['diamonds?','Бубны','Diamonds'],['clubs?','Трефы','Clubs'],['coppe|copas','Кубки','Cups'],['denari|oros','Монеты','Coins'],['spade|espadas','Мечи','Swords'],['bastoni|bastos','Жезлы','Batons']];
 function card33(name){
  const n=name.toLowerCase().replace(/[_-]+/g,' ').trim(),latin=/^(?:asso|re|cavallo|fante|0?\d+) (?:coppe|denari|spade|bastoni)\b/.test(n);
  const compact=n.match(/^(.+?) ([shdc]) (a|[2-9]|10|j|q|k)$/);
  const suit=compact?'shdc'.indexOf(compact[2]):suits33.findIndex(([re],i)=>(!latin||i>=4)&&new RegExp('\\b(?:'+re+')\\b').test(n));
  const joker=/\bjokers?\b/.test(n),back=/\b(?:card back|back of (?:a )?card|cardback)\b/.test(n);
  const ranks={ace:1,asso:1,a:1,jack:11,fante:11,j:11,queen:12,cavallo:12,q:12,king:13,re:13,k:13};
  const token=compact?compact[3]:n.match(/\b(ace|asso|king|re|queen|cavallo|jack|fante|[ajqk]|0?[1-9]|1[0-4])\b/)?.[1];
  if(!joker&&!back&&(suit<0||!token))return null;
  const deck=compact?compact[1]:latin?'Italian cards':/^english (pattern|border)/.test(n)?'English pattern':/^atlas deck/.test(n)?'Atlas deck':
   (n.split(/\b(?:ace|king|queen|jack|of|hearts?|spades?|clubs?|diamonds?|[ajqk]|\d+|jokers?|card back)\b/)[0]||'').trim()||'Playing cards';
  const group=deck[0].toUpperCase()+deck.slice(1),i=joker?8:back?9:suit;
  return {deck:group,suit:i,rank:ranks[token]||Number(token)||99,kind:joker?'Джокеры':back?'Рубашки':suits33[i][1],folder:joker?'Jokers':back?'Backs':suits33[i][2]}
 }
 const collator33=new Intl.Collator(undefined,{numeric:true,sensitivity:'base'});
 function sort33(){
  const mode=el('wmSort').value,cmp=(a,b)=>collator33.compare(a,b);
  rows.sort((a,b)=>{
   if(mode==='source'){const diff=cmp(a.sources[0],b.sources[0]);if(diff)return diff}
   if(mode==='cards'){
    const x=a.card,y=b.card;
    if(x&&y)return cmp(x.deck,y.deck)||x.suit-y.suit||x.rank-y.rank||cmp(a.name,b.name);
    if(x||y)return x?-1:1
   }
   return cmp(a.name,b.name)
  })
 }
 function folder33(r){
  const mode=el('wmSort').value;
  return mode==='cards'?(r.card?[r.card.deck,r.card.folder]:['Other']):mode==='source'?[r.sources[0]]:[]
 }
 function group33(r){return el('wmSort').value==='cards'?r.card?.deck||'Прочие SVG':el('wmSort').value==='source'?r.sources[0]:''}
 function filters33(){
  const select=el('wmGroup');select.replaceChildren(new Option('Все группы',''));
  for(const group of [...new Set(rows.map(group33).filter(Boolean))])select.add(new Option(group,group));
  select.hidden=select.options.length<2
 }
 async function api33(host,query,signal){
  const params=new URLSearchParams({action:'query',format:'json',formatversion:2,origin:'*',prop:'imageinfo',iiprop:'url|mime|extmetadata|sha1',iiurlwidth:'128',iiextmetadatafilter:'Artist|LicenseShortName|LicenseUrl',...query});
  for(let attempt=0;;attempt++){
   signal.throwIfAborted();
   const response=await fetch('https://'+host+'/w/api.php?'+params,{signal});
   const result=response.ok?await response.json():{};
   if(response.ok&&!result.error)return result;
   const transient=[429,502,503,504].includes(response.status)||['maxlag','ratelimited','cirrussearch-too-busy-error'].includes(result.error?.code);
   if(!transient||attempt>=3)throw Error(result.error?.info||'Wikimedia HTTP '+response.status);
   const delay=Math.min(30,Number(response.headers.get('retry-after'))||2**attempt)*1000;
   status('Wikimedia занята · повтор запроса…');
   await new Promise((resolve,reject)=>{const abort=()=>{clearTimeout(timer);reject(signal.reason)};const timer=setTimeout(()=>{signal.removeEventListener('abort',abort);resolve()},delay);signal.addEventListener('abort',abort,{once:true})})
  }
 }
 async function scan(signal){
  const inputs=el('wmCategory').value.trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  if(!inputs.length)throw Error('Вставь ссылку или название категории');
  const sources=[...new Map(inputs.map(input=>{const s=wikiSource33(input);return [s.key,s]})).values()],found=new Map();
  rows=[];selected.clear();filters33();grid();
  for(const src of sources)for(const query of src.queries){
   let continuation={};
   do{
    status(src.name+' · найдено SVG '+found.size);
    const result=await api33(src.host,{...query,...continuation},signal);
    for(const p of result.query?.pages||[]){
     const i=p.imageinfo?.[0];if(i?.mime!=='image/svg+xml'||!i.url)continue;
     const key=i.sha1||i.descriptionurl||i.url,prev=found.get(key);
     if(prev){if(!prev.sources.includes(src.name))prev.sources.push(src.name);continue}
     const name=p.title.replace(/^[^:]+:/,'').replace(/\.svg$/i,''),m=i.extmetadata||{},card=card33(name);
     found.set(key,{id:i.sha1||'url'+hash26(i.url)+'_'+found.size,name,code:name.match(/\b[EFMPW]\d{3}\b/i)?.[0]?.toUpperCase()||'',card,sources:[src.name],url:i.url,page:i.descriptionurl,thumb:i.thumburl,author:detail(m.Artist?.value),license:detail(m.LicenseShortName?.value)||'Лицензия не указана',licenseUrl:m.LicenseUrl?.value||'',sha1:i.sha1})
    }
    continuation=result.continue
   }while(continuation)
  }
  rows=[...found.values()];category=sources.map(s=>s.name).join(' + ');
  el('wmSort').value=rows.some(r=>r.card)?'cards':sources.length>1?'source':'name';sort33();filters33();selected.clear();grid();
  status('Источников: '+sources.length+' · уникальных SVG: '+rows.length)
 }
