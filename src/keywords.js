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
