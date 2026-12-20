'use strict';
const { randomUUID } = require('node:crypto');
const { UserError } = require('./library.cjs');
const publishing = require('./publishing.cjs');
const proposals = require('./proposals.cjs');
const github = require('./github-publisher.cjs');
const jobs = new Map(), busy = new Set();
const workspaceKey = root => typeof root==='string'?root:root.workspace;
async function remote(root, endpoint, body) {
 const {settings}=publishing.read(root);
 if(!settings.worker||!settings.adminToken)throw new UserError('Lưu Worker và khóa tracking trước.',400);
 let response;
 try{response=await fetch(settings.worker+endpoint,{method:'POST',headers:{Authorization:'Bearer '+settings.adminToken,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(20000),redirect:'error'});}catch{throw new UserError('Không kết nối được dịch vụ tracking.',502);}
 if(!response.ok)throw new UserError(`Dịch vụ tracking chưa đồng bộ được (${response.status}). Cập nhật Worker và schema nếu đang dùng bản cũ.`,400);
 return response.json();
}
async function sync(root) {
 const data=publishing.read(root),names=new Map(proposals.listProposals(root).map(x=>[x.id,x.name]));
 if(data.links.length>1000)throw new UserError('Đồng bộ mobile hỗ trợ tối đa 1000 link.',400);
 return remote(root,'/links',{links:data.links.map(x=>({...x,name:names.get(x.proposalId)||x.proposalId}))});
}
async function pair(root) { await sync(root);return remote(root,'/mobile/pair',{}); }
function start(root,input) {
 const key=workspaceKey(root);
 if(busy.has(key))throw new UserError('Đang có một bản xuất đang xử lý. Chờ hoàn tất rồi thử lại.',409);
 const data=publishing.read(root),id=String(input.proposalId||'');
 proposals.load(root,id);
 if(!data.settings.repo||!data.settings.website||!data.settings.worker||!data.settings.adminToken)throw new UserError('Cấu hình repo, website và tracking trước khi xuất bản.',400);
 const existing=input.linkId?data.links.find(x=>x.id===input.linkId&&x.proposalId===id):null;
 if(input.linkId&&!existing)throw new UserError('Không tìm thấy link để cập nhật.',404);
 if(!existing&&!String(input.recipient||'').trim())throw new UserError('Nhập tên người nhận.',400);
 // Limit finished-job memory while preserving active work.
 for(const [jobId,job] of jobs)if(Date.now()-job.startedAt>3600000&&['ready','error'].includes(job.phase))jobs.delete(jobId);
 const job={id:randomUUID(),workspace:key,startedAt:Date.now(),phase:'exporting',message:'Đang xuất proposal…'};
 jobs.set(job.id,job);busy.add(key);
 run().finally(()=>busy.delete(key));
 async function run(){
  try {
   const exported=proposals.exportProposal(root,{id});
   job.phase='uploading';job.message='Đang kết nối GitHub…';
   const result=await github.push(data.settings,exported.path,id,randomUUID(),message=>job.message=message);
   job.commit=result.commit;job.phase='deploying';job.message='Đã push GitHub. Đang chờ hosting cập nhật…';
   await github.waitForDeployment(data.settings.website,id,result.marker);
   if(existing){const latest=publishing.read(root);const link=latest.links.find(x=>x.id===existing.id);link.publishedAt=new Date().toISOString();link.commit=result.commit;publishing.write(root,latest);job.link={...link};}
   else{const latest=publishing.link(root,{proposalId:id,recipient:String(input.recipient).trim(),url:data.settings.website+'/'+encodeURIComponent(id)+'/'});const link=latest.links[0];link.publishedAt=new Date().toISOString();link.commit=result.commit;publishing.write(root,latest);job.link={...link};}
   try{await sync(root);}catch(error){job.warning=error.message;}
   job.phase='ready';job.message='Đã xuất bản. Link sẵn sàng gửi khách.';
  }catch(error){job.phase='error';job.message=error instanceof UserError?error.message:'Chưa xuất bản được. Kiểm tra cấu hình và thử lại.';}
 }
 return {id:job.id};
}
function get(root,id){const job=jobs.get(id);if(!job||job.workspace!==workspaceKey(root))throw new UserError('Không tìm thấy lượt xuất bản. Nếu vừa khởi động lại app, hãy kiểm tra hosting trước khi thử lại.',404);const {workspace,...safe}=job;return safe;}
module.exports={start,get,sync,pair,isBusy:root=>busy.has(workspaceKey(root)),revoke:root=>remote(root,'/mobile/revoke',{})};
