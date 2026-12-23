'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {makePackage} = require('./build.cjs');
const root = path.resolve(__dirname, '..');
const configDir = path.join(__dirname, 'configs');
const assetDir = path.join(configDir, 'assets');
const port = Number(process.env.MINI_APP_BUILDER_PORT || 8767);
const types = {'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif'};
fs.mkdirSync(assetDir,{recursive:true});
function send(res,code,body,type='application/json; charset=utf-8'){res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store'});res.end(Buffer.isBuffer(body)||typeof body==='string'?body:JSON.stringify(body));}
function readBody(req){return new Promise((resolve,reject)=>{let data='';req.on('data',chunk=>{data+=chunk;if(data.length>12_000_000){reject(new Error('Dữ liệu quá lớn'));req.destroy()}});req.on('end',()=>{try{resolve(JSON.parse(data))}catch{reject(new Error('JSON không hợp lệ'))}});req.on('error',reject)})}
const server=http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,`http://127.0.0.1:${port}`);
    if(req.method==='GET'&&url.pathname==='/api/sample')return send(res,200,JSON.parse(fs.readFileSync(path.join(__dirname,'sample.json'),'utf8')));
    if(req.method==='GET'&&url.pathname==='/api/config'){
      const slug=url.searchParams.get('slug')||'';
      if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))return send(res,400,{error:'Mã khách hàng không hợp lệ.'});
      const file=path.join(configDir,slug+'.json');
      if(!fs.existsSync(file))return send(res,404,{error:'Chưa có cấu hình đã lưu.'});
      return send(res,200,JSON.parse(fs.readFileSync(file,'utf8')));
    }
    if(req.method==='POST'&&url.pathname==='/api/asset'){
      const body=await readBody(req);
      const match=String(body.data||'').match(/^data:image\/(png|jpeg|webp|avif);base64,([A-Za-z0-9+/=]+)$/);
      if(!match)return send(res,400,{error:'Chỉ hỗ trợ PNG, JPEG, WebP hoặc AVIF.'});
      const buffer=Buffer.from(match[2],'base64');
      if(buffer.length>5_000_000)return send(res,400,{error:'Ảnh vượt quá 5 MB.'});
      const ext={png:'.png',jpeg:'.jpg',webp:'.webp',avif:'.avif'}[match[1]];
      const name=`image-${Date.now()}-${Math.random().toString(36).slice(2,8)}${ext}`;
      fs.writeFileSync(path.join(assetDir,name),buffer);
      return send(res,200,{path:`assets/${name}`});
    }
    if(req.method==='POST'&&url.pathname==='/api/build'){
      const body=await readBody(req);
      const slug=String(body.slug||'');
      if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))return send(res,400,{error:'Mã khách hàng chỉ gồm chữ thường, số và gạch ngang.'});
      const file=path.join(configDir,slug+'.json');
      const output=makePackage(body,file);
      fs.writeFileSync(file,JSON.stringify(body,null,2));
      return send(res,200,{folder:output,preview:`/customers/${slug}/index.html`,print:`/customers/${slug}/print.html`});
    }
    if(req.method!=='GET')return send(res,405,{error:'Phương thức không hỗ trợ.'});
    const relative=url.pathname==='/'?'mini-app-builder/index.html':decodeURIComponent(url.pathname).replace(/^\//,'');
    const file=path.resolve(root,relative);
    if(file!==root&&!file.startsWith(root+path.sep))return send(res,403,'Forbidden','text/plain');
    if(!fs.existsSync(file)||!fs.statSync(file).isFile())return send(res,404,'Not found','text/plain');
    return send(res,200,fs.readFileSync(file),types[path.extname(file).toLowerCase()]||'application/octet-stream');
  }catch(error){return send(res,400,{error:error.message})}
});
server.listen(port,'127.0.0.1',()=>process.stdout.write(`Mini App Builder: http://127.0.0.1:${port}/\n`));
