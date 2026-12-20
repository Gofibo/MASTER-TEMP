'use strict';
const fs=require('node:fs'),path=require('node:path');
const {UserError}=require('./library.cjs');
const apiBase='https://api.cloudflare.com/client/v4';
// Names documented by Cloudflare's API token template URL reference.
function tokenURL(){const u=new URL('https://dash.cloudflare.com/profile/api-tokens');u.searchParams.set('permissionGroupKeys',JSON.stringify([{key:'account_settings',type:'read'},{key:'page',type:'edit'},{key:'workers_scripts',type:'edit'},{key:'d1',type:'edit'}]));u.searchParams.set('accountId','*');u.searchParams.set('zoneId','all');u.searchParams.set('name','Proposal Builder setup & publishing');return u.href;}
function client(token,fetcher=fetch){return async(endpoint,method='GET',body,allow404=false)=>{
 let response;try{response=await fetcher(apiBase+endpoint,{method,headers:{Authorization:'Bearer '+token,...(body instanceof FormData?{}:{'Content-Type':'application/json'})},body:body===undefined?undefined:body instanceof FormData?body:JSON.stringify(body),signal:AbortSignal.timeout(60000),redirect:'error'});}catch{throw new UserError('Không kết nối được Cloudflare. Kiểm tra mạng rồi bấm Tiếp tục; các tài nguyên đã tạo được giữ nguyên.',502);}
 let data;try{data=await response.json();}catch{throw new UserError('Cloudflare chưa trả kết quả hợp lệ. Hãy thử lại.',502);}
 if(response.status===404&&allow404)return null;
 if(!response.ok||data.success===false){const area=endpoint.includes('/pages')?'Cloudflare Pages: Edit':endpoint.includes('/d1/')?'D1: Edit':endpoint.includes('/workers')?'Workers Scripts: Edit':'Account Settings: Read';const error=new UserError(response.status===401||response.status===403?'Cloudflare chưa cho phép bước này. Mở lại trang cấp quyền và bổ sung '+area+' cho đúng tài khoản.':response.status===429?'Cloudflare đang giới hạn yêu cầu. Chờ một chút rồi bấm Tiếp tục.':`Cloudflare chưa hoàn tất bước này (${response.status}). Kiểm tra hạn mức/tên tài nguyên rồi thử lại.`,response.status===401||response.status===403?403:502);error.providerCodes=(data.errors||[]).map(x=>x.code);throw error;}
 return data.result;
};}
async function accounts(token,fetcher){const api=client(token,fetcher);const rows=await api('/accounts?per_page=50');if(!Array.isArray(rows)||!rows.length)throw new UserError('Mã chưa truy cập được tài khoản Cloudflare nào. Chọn đúng tài khoản khi tạo mã và kiểm tra quyền Account Settings: Read.',403);return rows.map(x=>({id:x.id,name:x.name}));}
async function probe(api,account){const base='/accounts/'+account;await api(base+'/pages/projects');await api(base+'/d1/database?per_page=1');await api(base+'/workers/scripts');return true;}
function normalizeOrigins(list){
 const items=Array.isArray(list)?list:[list];
 const seen=new Set();
 for(const entry of items){
  if(!entry||typeof entry!=='string')continue;
  for(const part of entry.split(',')){
   const trimmed=part.trim();if(!trimmed)continue;
   let u;try{u=new URL(trimmed);}catch{continue;}
   if(u.protocol!=='https:'||u.username||u.password)continue;
   seen.add(u.origin);
  }
 }
 return [...seen].join(',');
}
function workerParts(resources,adminToken,siteOrigins){
 const base=path.resolve(__dirname,'../cloudflare-tracking');
 const form=new FormData();
 const originText=normalizeOrigins(siteOrigins)||String(siteOrigins||'').trim();
 const metadata={main_module:'worker.mjs',compatibility_date:'2026-12-01',bindings:[{type:'d1',name:'DB',id:resources.databaseId},{type:'plain_text',name:'SITE_ORIGIN',text:originText},{type:'secret_text',name:'ADMIN_TOKEN',text:adminToken}]};
 form.set('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
 for(const name of ['worker.mjs','statistics.mjs','mobile-api.mjs'])form.set(name,new Blob([fs.readFileSync(path.join(base,name))],{type:'application/javascript+module'}),name);
 // Keep onboarding deployment independent of a local npm/wrangler installation.
 const assets={};const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webmanifest':'application/manifest+json'};
 for(const file of fs.readdirSync(path.join(base,'mobile'))){if(file.startsWith('.'))continue;const ext=path.extname(file);if(!types[ext])continue;assets[file]={type:types[ext],content:fs.readFileSync(path.join(base,'mobile',file)).toString('base64')};}
 const source=`const files=${JSON.stringify(assets)};\nexport function assetResponse(path){const name=path==='/'?'index.html':path.replace(/^\\//,'');const file=files[name];if(!file)return new Response('Not found',{status:404});return new Response(Uint8Array.from(atob(file.content),x=>x.charCodeAt(0)),{headers:{'Content-Type':file.type,'Cache-Control':name==='sw.js'?'no-cache':'public, max-age=0, must-revalidate'}});}`;
 form.set('embedded-assets.mjs',new Blob([source],{type:'application/javascript+module'}),'embedded-assets.mjs');return form;
}
const schema=()=>fs.readFileSync(path.resolve(__dirname,'../cloudflare-tracking/schema.sql'),'utf8').split(';').map(x=>x.trim()).filter(Boolean);
module.exports={client,tokenURL,accounts,probe,normalizeOrigins,workerParts,schema};
