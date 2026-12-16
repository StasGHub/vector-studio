function packPrintingData(file) {
 var size=file.length, block=65536, input=new File(file.fsName), out, candidate, backup, progress, bar;
 var nl="\r\n", decoder="currentfile /ASCII85Decode filter /FlateDecode filter cvx exec"+nl;
 function read(n){var s=input.read(n);if(s.length!==n)throw Error("Incomplete EPS read");return s;}
 function seek(f,pos){if(!f.seek(pos,0))throw Error("EPS seek failed");}
 function write(s){if(!out.write(s))throw Error("EPS write failed");}
 function copy(n){while(n){var k=Math.min(block,n);write(read(k));n-=k;}}
 function marker(name,from){
  seek(input,from);
  var carry="",pos=from,rx=new RegExp("[\\r\\n]("+name+"(?:\\r\\n|\\n|\\r))");
  while(pos<size){
   var s=read(Math.min(block,size-pos)),buf=carry+s,m=rx.exec(buf);
   if(m && (m.index+m[0].length<buf.length || pos+s.length===size)){
    var start=pos-carry.length+m.index+1;return [start,start+m[1].length];
   }
   carry=buf.slice(-128);pos+=s.length;
  }
  throw Error("Unsupported EPS layout: "+name);
 }
 function ascii85(zip){
  var value=0,count=0,line="",digits=[0,0,0,0,0],buffer=[];
  function emit(text){line+=text;if(line.length>=100){buffer.push(line+"\n");line="";}}
  function group(n){
   for(var i=4;i>=0;i--){digits[i]=33+value%85;value=Math.floor(value/85);}
   emit(String.fromCharCode.apply(null,digits).slice(0,n+1));value=0;count=0;
  }
  zip.onData=function(bytes){
   for(var i=0;i<bytes.length;i++){value=value*256+bytes[i];if(++count===4)group(4);}
   if(buffer.length){write(buffer.join(""));buffer=[];}
  };
  return function(){if(count){var n=count;while(count++<4)value*=256;group(n);}
   write(buffer.join("")+line+"~>"+nl);};
 }
 function temp(tag){
  var f;
  do {f=new File(file.parent.fsName+"/.vectorstudio-"+tag+"-"+new Date().getTime()+"-"+Math.floor(Math.random()*1e9)+".eps");} while(f.exists);
  return f;
 }
 try {
  input.encoding="BINARY";if(!input.open("r"))throw Error("Cannot read saved EPS");
  var header=read(Math.min(8192,size));
  if(header.indexOf("%!PS-Adobe-")!==0 || !/%%LanguageLevel:\s*3\b/.test(header) || !/%%DocumentData:\s*Clean7Bit\b/.test(header) || !/%%Pages:\s*1\b/.test(header) || header.indexOf("%AI9_PrintingDataBegin")<0)throw Error("Unsupported EPS header");
  var begin=marker("%%EndPageSetup",0)[1],end=marker("%%PageTrailer",begin)[0];
  marker("%AI9_PrivateDataBegin",end);
  if(end<=begin)throw Error("Empty print section");
  candidate=temp("new");out=new File(candidate.fsName);out.encoding="BINARY";if(!out.open("w"))throw Error("Cannot create compact copy");
  seek(input,0);copy(begin);
  var prefix="%%BeginData: ",field="            ",suffix=" ASCII Bytes"+nl;
  write(prefix+field+suffix);var dataStart=out.tell();write(decoder);
  var Deflate=epsDeflater(),zip=new Deflate({level:9,chunkSize:16384}),finish=ascii85(zip);
  try{progress=new Window("palette","Компактный EPS 10");progress.add("statictext",undefined,"Сжатие печатной части EPS");bar=progress.add("progressbar",undefined,0,100);bar.preferredSize.width=280;progress.show();}catch(noUI){}
  for(var pos=begin;pos<end;){
   var chunk=read(Math.min(block,end-pos)),bytes=new Array(chunk.length);
   for(var j=0;j<chunk.length;j++)bytes[j]=chunk.charCodeAt(j)&255;
   pos+=chunk.length;
   if(!zip.push(bytes,pos===end)||zip.err)throw Error(zip.msg||"Deflate failed");
   var pct=Math.floor((pos-begin)*100/(end-begin));if(bar&&pct!==bar.value){bar.value=pct;progress.update();}
  }
  finish();var dataSize=out.tell()-dataStart;write("%%EndData"+nl);copy(size-end);
  var length=out.tell(),num=String(dataSize);
  seek(out,begin+prefix.length);write(field.slice(num.length)+num);
  if(!out.close())throw Error("Cannot finish compact copy");out=null;input.close();
  if(new File(candidate.fsName).length!==length)throw Error("Incomplete compact copy");
  if(length>=size)return "Сжатие не уменьшило файл";
  var original=new File(file.fsName),name=original.name;
  backup=temp("backup");
  if(!original.rename(backup.name))throw Error("Cannot replace EPS");
  var installed=new File(candidate.fsName);
  if(!installed.rename(name)){
   if(!backup.rename(name))throw Error("Original EPS: "+backup.fsName);
   throw Error("Cannot install compact copy");
  }
  candidate=null;
  if(!backup.remove())return "Копия до сжатия: "+backup.fsName;
  return "До сжатия "+(size/1e6).toFixed(3)+" МБ";
 }finally{
  if(progress)try{progress.close();}catch(ignore){}
  if(out)try{out.close();}catch(ignore){}
  if(input.opened)input.close();
  if(candidate&&candidate.exists)candidate.remove();
 }
}
