'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const publishing=require('./publishing.cjs'),github=require('./github-publisher.cjs'),auth=require('./github-auth.cjs'),cloudflare=require('./cloudflare-setup.cjs');
const {UserError}=require('./library.cjs');
const STEP_NAMES=['repo','hosting','database','tracking','pipeline','verify'];
const workflowVersion={checkout:'11d5960a326750d5838078e36cf38b85af677262',node:'49933ea5288caeca8642d1e84afbd3f7d6820020',wrangler:'4.176.0'};
const rootDir=root=>typeof root==='string'?root:root.workspace;
function createService(options={}) {
 const fetcher=options.fetcher||fetch,ghAuth=options.auth||auth,running=new Set(),epochs=new Map();
 const epoch=root=>epochs.get(rootDir(root))||0;
 function unchanged(root,value){if(epoch(root)!==value)throw new UserError('Kết nối đã được hủy. Hãy đăng nhập lại từ đầu.',409);}
 const file=root=>path.join(rootDir(root),'.proposal-setup.json');
 function read(root){try{return JSON.parse(fs.readFileSync(file(root),'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;return {version:1,id:crypto.randomUUID().replaceAll('-','').slice(0,12),step:0,github:{},cloudflare:{},choice:{repoMode:'create',repoName:'proposals'},resources:{},completed:[],phase:'idle',message:''};}}
 function write(root,data){fs.writeFileSync(file(root)+'.tmp',JSON.stringify(data,null,2),{mode:0o600});fs.renameSync(file(root)+'.tmp',file(root));return data;}
 function status(root){const s=read(root),configured=publishing.publicRead(root).settings;return {step:s.step,id:s.id,deferred:!!s.deferred,phase:s.phase==='running'&&!running.has(rootDir(root))?'paused':s.phase,message:s.message,failedStep:s.failedStep||'',completed:s.completed,github:{login:s.github.login||'',connected:!!s.github.token},cloudflare:{connected:!!s.cloudflare.token,accounts:s.cloudflare.accounts||[],accountId:s.choice.accountId||'',accountName:s.cloudflare.accountName||'',verified:!!s.cloudflare.verified,tokenURL:cloudflare.tokenURL()},choice:s.choice,resources:{repo:s.resources.repo,website:s.resources.website,worker:s.resources.worker,...(s.resources.customWebsite?{customWebsite:s.resources.customWebsite}:{}),...(s.resources.origins?{origins:s.resources.origins}:{})},configured:Boolean(configured.repo&&configured.website&&configured.worker&&configured.hasToken),finished:s.phase==='ready'};}
 const gh=s=>github.githubClient(s.github.token,fetcher);
 const cf=s=>cloudflare.client(s.cloudflare.token,fetcher);
 async function githubToken(root,token){if(running.has(rootDir(root)))throw new UserError('Chờ thiết lập hoàn tất rồi đổi kết nối GitHub.',409);const version=epoch(root);const user=await github.githubClient(token,fetcher)('/user');unchanged(root,version);if(!user.login)throw new UserError('Chưa xác minh được GitHub.',400);const s=read(root);if(s.completed.length&&s.github.login&&s.github.login!==user.login)throw new UserError('Đang có thiết lập dở với tài khoản khác. Hoàn tất thiết lập hiện tại trước khi đổi tài khoản.',409);s.github={token,login:user.login};if(s.completed.length){s.completed=s.completed.filter(x=>!['pipeline','verify'].includes(x));s.phase='idle';}s.step=Math.max(s.step,1);write(root,s);return status(root);}
 async function detectGithub(root){if(read(root).freshLogin)return {available:false};try{const token=publishing.read(root).settings.githubToken||await ghAuth.existingToken();if(!token)return {available:false};const user=await github.githubClient(token,fetcher)('/user');return {available:true,login:user.login};}catch{return {available:false};}}
 async function useGithub(root){if(read(root).freshLogin)throw new UserError('Hãy bấm Kết nối GitHub và đăng nhập tài khoản muốn dùng.',400);const token=publishing.read(root).settings.githubToken||await ghAuth.existingToken();if(!token)throw new UserError('Chưa có tài khoản GitHub trên máy. Bấm Kết nối GitHub.',400);return githubToken(root,token);}
 async function login(root){if(running.has(rootDir(root)))throw new UserError('Chờ thiết lập đang chạy hoàn tất.',409);const version=epoch(root);return ghAuth.begin(root,token=>{unchanged(root,version);return githubToken(root,token);});}
 async function repositories(root){const s=read(root);if(!s.github.token)throw new UserError('Kết nối GitHub trước.',400);const items=await gh(s)('/user/repos?per_page=100&sort=updated&affiliation=owner,collaborator');return items.filter(x=>x.permissions?.admin).map(x=>({name:x.full_name,branch:x.default_branch,private:x.private}));}
 async function cloudToken(root,input){const version=epoch(root),s=read(root);if(running.has(rootDir(root)))throw new UserError('Không đổi tài khoản khi đang thiết lập.',409);const token=String(input.token||s.cloudflare.token||'').trim();if(!token)throw new UserError('Dán mã cấp quyền Cloudflare để tiếp tục.',400);const rows=await cloudflare.accounts(token,fetcher);unchanged(root,version);const oldAccount=s.choice.accountId;if(s.completed.length&&oldAccount&&!rows.some(x=>x.id===oldAccount))throw new UserError('Mã mới phải có quyền trên tài khoản Cloudflare đang thiết lập.',409);s.cloudflare={token,accounts:rows,verified:false};s.choice.accountId=s.completed.length?oldAccount:rows.length===1?rows[0].id:'';s.completed=s.completed.filter(x=>!['pipeline','verify'].includes(x));s.phase='idle';s.step=2;write(root,s);if(s.choice.accountId)await selectAccount(root,{accountId:s.choice.accountId});return status(root);}
 async function selectAccount(root,input){if(running.has(rootDir(root)))throw new UserError('Đang thiết lập hoặc hủy kết nối. Vui lòng chờ.',409);const version=epoch(root),s=read(root),account=s.cloudflare.accounts?.find(x=>x.id===input.accountId);if(!account)throw new UserError('Chọn tài khoản trong danh sách Cloudflare đã xác minh.',400);if(s.completed.length&&s.choice.accountId!==account.id)throw new UserError('Không đổi tài khoản giữa một lượt thiết lập đang dở.',409);await cloudflare.probe(cf(s),account.id);unchanged(root,version);s.choice.accountId=account.id;s.cloudflare.accountName=account.name;s.cloudflare.verified=true;write(root,s);return status(root);}
 function choose(root,input){const s=read(root);if(running.has(rootDir(root)))throw new UserError('Đang thiết lập. Vui lòng chờ.',409);if(s.completed.length)throw new UserError('Đã tạo tài nguyên; dùng Tiếp tục để hoàn tất cấu hình này.',409);const mode=input.repoMode==='existing'?'existing':'create';const repoName=String(input.repoName||'proposals').trim();const repo=String(input.repo||'');if(mode==='create'&&!/^[A-Za-z0-9_.-]{1,80}$/.test(repoName))throw new UserError('Tên nơi lưu chỉ dùng chữ, số, dấu gạch ngang, chấm hoặc gạch dưới.',400);if(mode==='existing'&&!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo))throw new UserError('Chọn repo có sẵn.',400);s.choice={...s.choice,repoMode:mode,repoName,repo};s.resources={};write(root,s);return status(root);}
 function step(root,input){const s=read(root);s.deferred=false;const n=Number(input.step);if(!Number.isInteger(n)||n<0||n>4)throw new UserError('Bước không hợp lệ.',400);if(running.has(rootDir(root)))return status(root);if(n>=2&&!s.github.token)throw new UserError('Kết nối GitHub trước.',400);if(n>=3&&!s.cloudflare.verified)throw new UserError('Kiểm tra kết nối Cloudflare trước.',400);if(n===4&&s.phase!=='ready')throw new UserError('Chưa hoàn tất thiết lập.',400);s.step=n;write(root,s);return status(root);}
 async function ensureRepo(root){let s=read(root),api=gh(s);if(s.resources.repo)return;
  let repo;
  if(s.choice.repoMode==='existing'){repo=await api('/repos/'+s.choice.repo);if(!repo.permissions?.admin)throw new UserError('Cần chọn repo bạn có quyền quản trị để lưu quyền triển khai và tạo workflow.',403);if(repo.size===0){try{await api('/repos/'+repo.full_name+'/git/ref/heads/'+(repo.default_branch||'main'));}catch(error){if(!/Không tìm thấy/.test(error.message))throw error;await api('/repos/'+repo.full_name+'/contents/public/index.html','PUT',{message:'Initialize proposal website',content:Buffer.from('<!doctype html><html lang="vi"><meta charset="utf-8"><title>Proposal</title><p>Mở link proposal được gửi riêng cho bạn.</p></html>').toString('base64'),branch:repo.default_branch||'main'});}}}
  else{let name=s.resources.repoName;if(!name){name=s.choice.repoName;try{await api(`/repos/${s.github.login}/${name}`);name+='-'+s.id.slice(0,6);}catch(error){if(!/Không tìm thấy/.test(error.message))throw error;}s.resources.repoName=name;write(root,s);}
   // A response lost after creation can be reconciled using the saved planned name.
   try{repo=await api(`/repos/${s.github.login}/${name}`);if(!repo.description?.includes('Proposal Builder setup '+s.id))throw new UserError('Tên nơi lưu đã tồn tại. Chọn tên khác để tránh thay đổi repo không thuộc lượt thiết lập này.',409);}
   catch(error){if(!/Không tìm thấy/.test(error.message))throw error;repo=await api('/user/repos','POST',{name,private:true,auto_init:true,description:'Proposal Builder setup '+s.id});}
  }
  s=read(root);s.resources.repo=repo.full_name;s.resources.branch=repo.default_branch||'main';write(root,s);
 }
 async function ensureHosting(root){let s=read(root),api=cf(s),base=`/accounts/${s.choice.accountId}`;if(!s.resources.projectName){s.resources.projectName=('proposal-'+s.github.login.toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,25)+'-'+s.id).slice(0,58);write(root,s);}
  const name=s.resources.projectName;let project=await api(base+'/pages/projects/'+name,'GET',undefined,true);
  if(!project)project=await api(base+'/pages/projects','POST',{name,production_branch:s.resources.branch});
  if(project.source)throw new UserError('Tên dự án hosting đã thuộc một nguồn khác. Không thay đổi dự án đó.',409);
  s=read(root);s.resources.website='https://'+project.subdomain;write(root,s);
 }
 async function ensureDatabase(root){let s=read(root),api=cf(s),base=`/accounts/${s.choice.accountId}/d1/database`;if(!s.resources.databaseName){s.resources.databaseName='proposal-tracking-'+s.id;write(root,s);}
  if(!s.resources.databaseId){const rows=await api(base+'?per_page=100');let db=rows.find(x=>x.name===s.resources.databaseName);if(!db)db=await api(base,'POST',{name:s.resources.databaseName});s=read(root);s.resources.databaseId=db.uuid||db.id;write(root,s);}
  for(const sql of cloudflare.schema())await api(base+'/'+s.resources.databaseId+'/query','POST',{sql});
 }
 async function ensureTracking(root){let s=read(root),api=cf(s),base=`/accounts/${s.choice.accountId}`;if(!s.resources.workerName){s.resources.workerName='proposal-tracking-'+s.id.slice(0,10);s.resources.adminToken=crypto.randomBytes(32).toString('hex');write(root,s);}
  let sub=await api(base+'/workers/subdomain','GET',undefined,true);
  if(!sub?.subdomain)sub=await api(base+'/workers/subdomain','PUT',{subdomain:'proposal-'+s.github.login.toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,20)+'-'+s.id.slice(0,6)});
  const origins=cloudflare.normalizeOrigins([s.resources.website,s.resources.customWebsite]);
  await api(base+'/workers/scripts/'+s.resources.workerName,'PUT',cloudflare.workerParts(s.resources,s.resources.adminToken,origins));
  await api(base+'/workers/scripts/'+s.resources.workerName+'/subdomain','POST',{enabled:true,previews_enabled:false});
  s=read(root);s.resources.worker=`https://${s.resources.workerName}.${sub.subdomain}.workers.dev`;s.resources.origins=origins;write(root,s);
 }
 function workflow(s){const r=s.resources;return `# Managed by Proposal Builder setup ${s.id}\nname: Publish proposals\non:\n  push:\n    branches: [${JSON.stringify(r.branch)}]\n    paths: ["public/**", ".github/workflows/proposal-builder-${s.id.slice(0,6)}.yml"]\n  workflow_dispatch:\npermissions:\n  contents: read\nconcurrency:\n  group: proposal-hosting-${s.id}\n  cancel-in-progress: false\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@${workflowVersion.checkout}\n      - uses: actions/setup-node@${workflowVersion.node}\n        with:\n          node-version: '22'\n      - name: Publish to Cloudflare Pages\n        env:\n          CLOUDFLARE_API_TOKEN: \${{ secrets.PROPOSAL_CLOUDFLARE_${s.id.toUpperCase()} }}\n          CLOUDFLARE_ACCOUNT_ID: ${JSON.stringify(s.choice.accountId)}\n        run: npx --yes wrangler@${workflowVersion.wrangler} pages deploy public --project-name ${r.projectName} --branch ${JSON.stringify(r.branch)} --commit-hash \"\${{ github.sha }}\"\n`;}
 async function ensurePipeline(root){let s=read(root),api=gh(s),repo=s.resources.repo;
  const permissions=await api('/repos/'+repo+'/actions/permissions');if(!permissions.enabled)throw new UserError('GitHub Actions đang tắt cho repo này. Mở Settings → Actions để cho phép workflow, rồi bấm Tiếp tục. App không tự thay đổi chính sách bảo mật của repo.',403);
  await ghAuth.secret(repo,'PROPOSAL_CLOUDFLARE_'+s.id.toUpperCase(),s.cloudflare.token,s.github.token);
  const workflowPath='.github/workflows/proposal-builder-'+s.id.slice(0,6)+'.yml';
  s.resources.checkMarker=crypto.randomUUID();write(root,s);
  const files={[workflowPath]:workflow(s),[`public/proposal-setup-${s.id}.json`]:JSON.stringify({setup:s.resources.checkMarker})};
  // Preserve an existing homepage; do not publish a directory of customer links.
  let hasIndex=false;try{await api(`/repos/${repo}/contents/public/index.html?ref=${encodeURIComponent(s.resources.branch)}`);hasIndex=true;}catch(error){if(!/Không tìm thấy/.test(error.message))throw error;}
  if(!hasIndex)files['public/index.html']='<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Proposal</title><body style="font:16px system-ui;padding:40px"><h1>Proposal</h1><p>Mở đường dẫn được gửi riêng cho bạn.</p></body></html>';
  const base='/repos/'+repo,branch=s.resources.branch.split('/').map(encodeURIComponent).join('/');const head=await api(base+'/git/ref/heads/'+branch),commit=await api(base+'/git/commits/'+head.object.sha);
  const tree=[];for(const [file,content]of Object.entries(files))tree.push({path:file,mode:'100644',type:'blob',content});
  const nextTree=await api(base+'/git/trees','POST',{base_tree:commit.tree.sha,tree});const next=await api(base+'/git/commits','POST',{message:'Set up proposal hosting and automatic publishing',tree:nextTree.sha,parents:[head.object.sha]});
  await api(base+'/git/refs/heads/'+branch,'PATCH',{sha:next.sha,force:false});s=read(root);s.resources.pipelineCommit=next.sha;write(root,s);
 }
 async function verify(root){let s=read(root);const wait=options.wait||waitFor;
  await wait(async()=>{const r=await fetcher(s.resources.website+`/proposal-setup-${s.id}.json?setup=`+s.resources.checkMarker,{cache:'no-store',signal:AbortSignal.timeout(15000),redirect:'error'});return r.ok&&(await r.json()).setup===s.resources.checkMarker;},'GitHub đã nhận cấu hình nhưng website chưa sẵn sàng. Kiểm tra tab Actions trong repo rồi bấm Tiếp tục.');
  const worker=s.resources.worker,token=s.resources.adminToken;
  await wait(async()=>{const r=await fetcher(worker+'/health',{signal:AbortSignal.timeout(15000)});return r.ok&&(await r.json()).ok;},'Dịch vụ tracking chưa sẵn sàng. Chờ một chút rồi bấm Tiếp tục.');
  if(!s.resources.testLink){s.resources.testLink=crypto.randomUUID();write(root,s);}
  const r=await fetcher(worker+'/events',{method:'POST',headers:{Origin:new URL(s.resources.website).origin,'Content-Type':'application/json'},body:JSON.stringify({link:s.resources.testLink,session:crypto.randomUUID(),seq:0,kind:'open',proposal:'setup-check',section:'setup',seconds:0,depth:0}),signal:AbortSignal.timeout(15000)});if(!r.ok)throw new UserError('Website hoạt động nhưng chưa gửi được lượt xem thử. Kiểm tra quyền tracking rồi bấm Tiếp tục.',502);
  const stats=await fetcher(worker+'/stats?link='+s.resources.testLink,{headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(15000),redirect:'error'});if(!stats.ok||(await stats.json()).summary.views<1)throw new UserError('Đã gửi lượt xem thử nhưng chưa đọc lại được thống kê. Bấm Tiếp tục để kiểm tra lại.',502);
  await cf(s)(`/accounts/${s.choice.accountId}/d1/database/${s.resources.databaseId}/query`,'POST',{sql:'DELETE FROM events WHERE link=?',params:[s.resources.testLink]});
  publishing.settings(root,{repo:s.resources.repo,branch:s.resources.branch,publishFolder:'public',website:s.resources.website,worker:s.resources.worker,adminToken:token,githubToken:s.github.token});
 }
 async function waitFor(check,message){const deadline=Date.now()+360000;while(Date.now()<deadline){try{if(await check())return;}catch{}await new Promise(r=>setTimeout(r,4000));}throw new UserError(message,504);}
 const handlers={repo:ensureRepo,hosting:ensureHosting,database:ensureDatabase,tracking:ensureTracking,pipeline:ensurePipeline,verify};
 const messages={repo:'Đang tạo nơi lưu proposal trên GitHub…',hosting:'Đang tạo website Cloudflare…',database:'Đang chuẩn bị nơi lưu thống kê…',tracking:'Đang triển khai dịch vụ tracking…',pipeline:'Đang kết nối GitHub với hosting…',verify:'Đang xuất bản trang kiểm tra và thử tracking…'};
 function start(root,input={}){const s=read(root);if(status(root).configured&&s.phase!=='ready'&&!input.replaceExisting)throw new UserError('Workspace đã có cấu hình xuất bản. Xác nhận thay kết nối khi bắt đầu thiết lập mới.',409);if(running.has(rootDir(root)))return status(root);if(!s.github.token||!s.cloudflare.verified||!s.choice.accountId)throw new UserError('Hoàn tất kết nối GitHub và Cloudflare trước.',400);if(s.phase==='ready')return status(root);if(s.phase==='error'&&s.failedStep==='verify')s.completed=s.completed.filter(x=>!['pipeline','verify'].includes(x));s.phase='running';s.step=3;s.message='Đang bắt đầu thiết lập…';s.failedStep='';write(root,s);running.add(rootDir(root));
  (async()=>{try{for(const name of STEP_NAMES){let current=read(root);if(current.completed.includes(name))continue;current.message=messages[name];current.failedStep=name;write(root,current);await handlers[name](root);current=read(root);current.completed.push(name);write(root,current);}const current=read(root);current.phase='ready';current.step=4;current.message='Đã kiểm tra website và tracking thành công.';current.failedStep='';write(root,current);}catch(error){const current=read(root);current.phase='error';current.message=error instanceof UserError?error.message:'Chưa hoàn tất do kết nối hoặc tài khoản. Kiểm tra lại rồi bấm Tiếp tục; tài nguyên đã tạo được giữ nguyên.';write(root,current);}finally{running.delete(rootDir(root));}})();return status(root);
 }
 function defer(root){const s=read(root);s.deferred=true;write(root,s);return status(root);}
 async function reset(root,input={}){
  if(input.confirm!==true)throw new UserError('Xác nhận hủy kết nối trước khi thiết lập lại.',400);
  if(running.has(rootDir(root)))throw new UserError('Đang tạo website và tracking. Chờ hoàn tất rồi hủy kết nối.',409);
  epochs.set(rootDir(root),epoch(root)+1);
  running.add(rootDir(root));
  try{const cleanup=ghAuth.reset(root);
  publishing.disconnect(root);
  for(const target of [file(root),file(root)+'.tmp'])fs.rmSync(target,{force:true});
  const fresh=read(root);fresh.freshLogin=true;write(root,fresh);
  await cleanup;return status(root);
  }finally{running.delete(rootDir(root));}
 }
 async function syncOrigins(root,website){
  const s=read(root);
  if(running.has(rootDir(root)))return {syncedWorker:false};
  const hasWorker=Boolean(s.cloudflare?.token&&s.choice?.accountId&&s.resources?.workerName&&s.resources?.databaseId&&s.resources?.adminToken);
  if(!hasWorker||!website)return {syncedWorker:false};
  const cleanUrl=publishing.url(String(website).trim());
  const combinedOrigins=cloudflare.normalizeOrigins([s.resources.website,s.resources.customWebsite,cleanUrl]);
  if(!combinedOrigins)return {syncedWorker:false};
  const version=epoch(root);
  running.add(rootDir(root));
  try{
   const base=`/accounts/${s.choice.accountId}`;
   await cf(s)(base+'/workers/scripts/'+s.resources.workerName,'PUT',cloudflare.workerParts(s.resources,s.resources.adminToken,combinedOrigins));
   unchanged(root,version);
   const latest=read(root);
   latest.resources.customWebsite=cleanUrl;
   latest.resources.origins=combinedOrigins;
   write(root,latest);
   return {syncedWorker:true,origins:combinedOrigins};
  }finally{running.delete(rootDir(root));}
 }
 async function setCustomDomain(root,input={}){
  if(running.has(rootDir(root)))throw new UserError('Đang tạo website và tracking. Chờ hoàn tất rồi đổi tên miền.',409);
  const raw=String(input?.website||'').trim();
  if(!raw)throw new UserError('Nhập địa chỉ tên miền HTTPS (ví dụ: https://proposal.tenmien.vn).',400);
  const cleanUrl=publishing.url(raw);
  const version=epoch(root);
  const s=read(root);
  const combinedOrigins=cloudflare.normalizeOrigins([s.resources?.website,s.resources?.customWebsite,cleanUrl]);
  const hasWorker=Boolean(s.cloudflare?.token&&s.choice?.accountId&&s.resources?.workerName&&s.resources?.databaseId&&s.resources?.adminToken);
  running.add(rootDir(root));
  try{
   if(hasWorker){
    const base=`/accounts/${s.choice.accountId}`;
    await cf(s)(base+'/workers/scripts/'+s.resources.workerName,'PUT',cloudflare.workerParts(s.resources,s.resources.adminToken,combinedOrigins));
    unchanged(root,version);
    const pubData=publishing.read(root);
    pubData.settings={...pubData.settings,website:cleanUrl};
    publishing.write(root,pubData);
    const latest=read(root);
    latest.resources.customWebsite=cleanUrl;
    latest.resources.origins=combinedOrigins;
    write(root,latest);
    return {ok:true,syncedWorker:true,origins:combinedOrigins,settings:publishing.publicRead(root).settings,message:'Đã lưu tên miền mới và tự động cập nhật SITE_ORIGIN trên Worker.'};
   }
   unchanged(root,version);
   const pubData=publishing.read(root);
   pubData.settings={...pubData.settings,website:cleanUrl};
   publishing.write(root,pubData);
   return {ok:true,syncedWorker:false,origins:combinedOrigins,settings:publishing.publicRead(root).settings,message:'Đã lưu tên miền mới. Nếu dùng Worker cài thủ công, hãy thêm origin này vào biến SITE_ORIGIN trên Cloudflare.'};
  }finally{running.delete(rootDir(root));}
 }
 return {status,read,write,defer,reset,githubToken,detectGithub,useGithub,login,loginStatus:root=>ghAuth.status(root),cancelLogin:root=>{ghAuth.cancel(root);return ghAuth.status(root);},repositories,cloudToken,selectAccount,choose,step,start,setCustomDomain,syncOrigins};
}
module.exports={createService,STEP_NAMES};
