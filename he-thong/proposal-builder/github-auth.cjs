'use strict';
const fs=require('node:fs'),path=require('node:path');
const {spawn,execFile}=require('node:child_process');
const {promisify}=require('node:util');
const run=promisify(execFile);
const {UserError}=require('./library.cjs');
const sessions=new Map(),children=new Map();
function candidates(){const bin=process.platform==='win32'?'gh.exe':'gh';return [path.resolve(__dirname,`../tools/github-cli/${process.platform}-${process.arch}/${bin}`),path.resolve(__dirname,`../desktop-app/vendor/github-cli/${process.platform}-${process.arch}/${bin}`),bin,...(process.platform==='darwin'?['/opt/homebrew/bin/gh','/usr/local/bin/gh']:[])];}
async function binary(){for(const file of candidates()){try{await run(file,['--version'],{timeout:10000});return file;}catch(error){if(error.code!=='ENOENT')continue;}}throw new UserError('Bản app thiếu thành phần đăng nhập GitHub. Hãy dùng bộ cài đầy đủ; người chạy mã nguồn cần chạy npm run prepare:tools trong desktop-app.',400);}
function safeEnv(extra={}){const env={...process.env,...extra};delete env.GH_TOKEN;delete env.GITHUB_TOKEN;return env;}
async function existingToken(){for(const file of candidates()){try{return(await run(file,['auth','token','--hostname','github.com'],{timeout:10000})).stdout.trim();}catch(error){if(error.code!=='ENOENT')continue;}}return '';}
function key(root){return typeof root==='string'?root:root.workspace;}
async function begin(root,onComplete){
 const previous=sessions.get(key(root));if(previous?.phase==='waiting'||previous?.phase==='starting')return status(root);
 const marker={phase:'starting'};sessions.set(key(root),marker);
 const exe=await binary().catch(error=>{if(sessions.get(key(root))===marker)sessions.delete(key(root));throw error;});if(sessions.get(key(root))!==marker||marker.cancelled)throw new UserError('Đã hủy đăng nhập GitHub.',409);const directory=path.join(key(root),'.proposal-github-login');fs.mkdirSync(directory,{recursive:true,mode:0o700});
 const info={phase:'starting',code:'',url:'https://github.com/login/device',expires:Date.now()+900000,message:'Đang tạo mã đăng nhập…'};
 sessions.set(key(root),info);
 const env=safeEnv({GH_CONFIG_DIR:directory,GH_PROMPT_DISABLED:'1',GH_BROWSER:process.platform==='win32'?'cmd /c exit 0':'/usr/bin/true',NO_COLOR:'1',CLICOLOR:'0',LANG:'en_US.UTF-8'});
 const child=spawn(exe,['auth','login','--hostname','github.com','--git-protocol','https','--web','--scopes','repo,workflow','--insecure-storage'],{env,stdio:['pipe','pipe','pipe']});
 children.set(key(root),child);
 let output='';
 const inspect=chunk=>{if(sessions.get(key(root))!==info||info.cancelled)return;output=(output+chunk.toString()).slice(-8000);const match=output.match(/(?:one-time code|code)[\s:(]+([A-Z0-9]{4}-[A-Z0-9]{4})/i);if(match&&!info.code){info.code=match[1];info.phase='waiting';info.message='Mở GitHub, nhập mã này và đồng ý cấp quyền. App sẽ tự nhận kết quả.';child.stdin.write('\n');}};
 child.stdout.on('data',inspect);child.stderr.on('data',inspect);
 const timeout=setTimeout(()=>{child.kill('SIGTERM');info.phase='error';info.message='Mã đăng nhập đã hết hạn. Bấm Kết nối GitHub để lấy mã mới.';},900000);timeout.unref();
 child.on('error',()=>{clearTimeout(timeout);info.phase='error';info.message='Không mở được kết nối GitHub. Thử lại hoặc dùng bộ cài đầy đủ.';});
 child.on('close',async code=>{if(children.get(key(root))===child)children.delete(key(root));clearTimeout(timeout);if(sessions.get(key(root))!==info||info.cancelled)return;if(code!==0){info.phase='error';info.message='Chưa hoàn tất đăng nhập GitHub. Bạn có thể thử lại, không cần tạo lại tài nguyên.';return;}
  try{const token=(await run(exe,['auth','token','--hostname','github.com'],{env,timeout:10000})).stdout.trim();if(sessions.get(key(root))!==info||info.cancelled)return;await onComplete(token);info.phase='ready';info.code='';info.message='Đã kết nối GitHub.';if(process.platform!=='win32'){try{fs.chmodSync(path.join(directory,'hosts.yml'),0o600);}catch{}}}
  catch(error){info.phase='error';info.message=error instanceof UserError?error.message:'Đã đăng nhập nhưng chưa xác minh được tài khoản. Hãy thử kết nối lại.';}
 });
 return status(root);
}
function status(root){return sessions.get(key(root))||{phase:'idle'};}
async function secret(repo,name,value,token){const exe=await binary();return new Promise((resolve,reject)=>{const env=safeEnv({GH_TOKEN:token});env.GH_TOKEN=token;const child=spawn(exe,['secret','set',name,'--repo',repo],{env,stdio:['pipe','pipe','pipe']});const timer=setTimeout(()=>child.kill('SIGTERM'),45000);child.stdout.resume();child.stderr.resume();child.once('error',()=>{clearTimeout(timer);reject(new UserError('Không kết nối được GitHub Secrets.',502));});child.once('close',code=>{clearTimeout(timer);code===0?resolve():reject(new UserError('Chưa lưu được quyền triển khai vào GitHub Secrets. Kết nối GitHub lại với quyền quản lý repo hoặc chọn repo bạn sở hữu.',403));});child.stdin.end(value);});}
function cancel(root){const child=children.get(key(root));const info=sessions.get(key(root));if(info){info.cancelled=true;info.phase='error';info.code='';info.message='Đã hủy chờ đăng nhập. Có thể kết nối lại.';}if(child)child.kill('SIGTERM');}
async function reset(root){const child=children.get(key(root));cancel(root);sessions.delete(key(root));if(child&&child.exitCode===null&&child.signalCode===null)await new Promise(resolve=>{const timer=setTimeout(()=>child.kill('SIGKILL'),2000);child.once('close',()=>{clearTimeout(timer);resolve();});});fs.rmSync(path.join(key(root),'.proposal-github-login'),{recursive:true,force:true});}
module.exports={binary,existingToken,begin,status,secret,cancel,reset};
