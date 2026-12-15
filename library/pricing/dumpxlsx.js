const fs=require('fs'),p=require('path');const X=process.argv[2],out=process.argv[3];
const rd=f=>fs.readFileSync(p.join(X,f),'utf8');
const dec=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
let ss=[];try{const t=rd('xl/sharedStrings.xml');ss=[...t.matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m=>dec([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x=>x[1]).join('')));}catch(e){}
const wb=rd('xl/workbook.xml'),rels=rd('xl/_rels/workbook.xml.rels');
const sheets=[...wb.matchAll(/<sheet [^>]*name="([^"]+)"[^>]*r:id="([^"]+)"/g)];
fs.mkdirSync(out,{recursive:true});
for(const [,name,rid] of sheets){const tgt=new RegExp('Id="'+rid+'"[^>]*Target="([^"]+)"').exec(rels)||new RegExp('Target="([^"]+)"[^>]*Id="'+rid+'"').exec(rels);
 const x=rd('xl/'+tgt[1].replace(/^\/?xl\//,''));const rows=[];
 for(const r of x.matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)){const cells=[];
  for(const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)){const [,col,attr,inner]=c;if(!inner)continue;
   let v=(/<v>([\s\S]*?)<\/v>/.exec(inner)||[])[1];const is=/<is>([\s\S]*?)<\/is>/.exec(inner);
   if(/t="s"/.test(attr))v=ss[+v];else if(is)v=dec([...is[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x=>x[1]).join(''));else if(v!=null)v=dec(v);
   if(v!=null&&String(v).trim()!=='')cells.push(col+':'+String(v).replace(/\s+/g,' ').trim());}
  if(cells.length)rows.push(cells.join(' | '));}
 fs.writeFileSync(p.join(out,name.replace(/[^\w\- ]/g,'_')+'.txt'),rows.join('\n'));console.log(name,rows.length);}
