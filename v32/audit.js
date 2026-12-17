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
 function unpack(s,final){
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
  if(final&&digits){var n=digits;if(n===1)throw Error("ASCII85 tail");while(digits++<5)word=word*85+84;emit(n-1)}
  if(bytes.length||final){if(!inflater.ended&&!inflater.push(bytes,final))throw Error("Flate");bytes=[]}
  if(final){if(!inflater.ended||inflater.err)throw Error("Incomplete Flate");ended=true}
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
