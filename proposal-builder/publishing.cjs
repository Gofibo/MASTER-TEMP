'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { UserError } = require('./library.cjs');
function file(root) { return path.join(typeof root === 'string' ? root : root.workspace, '.proposal-publishing.json'); }
function read(root) { try { return JSON.parse(fs.readFileSync(file(root), 'utf8')); } catch (e) { if (e.code === 'ENOENT') return { settings: {}, links: [] }; throw e; } }
function write(root, data) { const target = file(root); fs.writeFileSync(target + '.tmp', JSON.stringify(data, null, 2), { mode: 0o600 }); fs.renameSync(target + '.tmp', target); return data; }
function url(value) { if (!value) return ''; let u; try { u = new URL(value); } catch { throw new UserError('Địa chỉ website không hợp lệ.',400); } if (u.protocol !== 'https:' || u.username || u.password || u.search || u.hash) throw new UserError('Địa chỉ phải dùng HTTPS, không chứa mật khẩu, query hoặc hash.', 400); return u.href.replace(/\/$/, ''); }
function settings(root, input) {
 const data=read(root), repo=String(input.repo||'').trim();
 if(repo && !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo))throw new UserError('Repository phải có dạng owner/repo.',400);
 const branch=String(input.branch||'').trim();
 if(branch && (!/^[A-Za-z0-9_./-]+$/.test(branch)||branch.includes('..')))throw new UserError('Tên nhánh không hợp lệ.',400);
 const publishFolder=String(input.publishFolder||'public').trim();
 if(!/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(publishFolder))throw new UserError('Thư mục xuất bản không hợp lệ.',400);
 data.settings={repo,branch,publishFolder,website:url(input.website),worker:url(input.worker),adminToken:input.adminToken||data.settings.adminToken||'',githubToken:input.githubToken||data.settings.githubToken||''};
 return write(root,data);
}
function link(root, input) {
 const data = read(root);
 const proposalId=String(input.proposalId||'');
 if (!/^[A-Za-z0-9_-]+$/.test(proposalId))throw new UserError('Mã proposal không hợp lệ.',400);
 const addressInput=input.url || (data.settings.website ? data.settings.website+'/'+encodeURIComponent(proposalId)+'/' : '');
 if (!input.proposalId || !String(input.recipient||'').trim() || !addressInput) throw new UserError('Chọn proposal và nhập người nhận.', 400);
 data.links.unshift({ id: randomUUID(), proposalId: String(input.proposalId), recipient: String(input.recipient).slice(0,200), url: url(addressInput), createdAt: new Date().toISOString(), sentAt: null });
 const item=data.links[0]; const address=new URL(item.url); address.searchParams.set('r',item.id); item.url=address.href;
 return write(root, data);
}
function sent(root, input) { const data = read(root); const item = data.links.find(x => x.id === input.id); if (!item) throw new UserError('Không tìm thấy link.',404); item.sentAt = new Date().toISOString(); return write(root,data); }
function disconnect(root) { const data=read(root); data.settings={}; return write(root,data); }
module.exports = { read, write, settings, link, sent, disconnect };

function publicRead(root) { const data=read(root); return {...data,settings:{...data.settings,githubToken:undefined,hasGithubToken:Boolean(data.settings.githubToken),adminToken:undefined,hasToken:Boolean(data.settings.adminToken)}}; }
async function stats(root,input) {
 const data=read(root); if(!data.links.some(x=>x.id===input.get('id')))throw new UserError('Không tìm thấy link.',404);
 if(!data.settings.worker||!data.settings.adminToken)throw new UserError('Hãy cấu hình Worker và khóa đọc thống kê trong Cài đặt.',400);
 const response=await fetch(data.settings.worker+'/stats?link='+encodeURIComponent(input.get('id'))+'&days='+encodeURIComponent(input.get('days')||30),{headers:{Authorization:'Bearer '+data.settings.adminToken},signal:AbortSignal.timeout(10000),redirect:'error'});
 if(!response.ok)throw new UserError('Không đọc được tracking. Kiểm tra kết nối và khóa truy cập ('+response.status+').',400);
 return response.json();
}
module.exports.publicRead=publicRead;module.exports.stats=stats;

async function health(root) {
 const data=read(root);
 if(!data.settings.worker||!data.settings.adminToken)throw new UserError('Lưu địa chỉ Worker và khóa đọc thống kê trước.',400);
 const response=await fetch(data.settings.worker+'/stats?link=00000000-0000-0000-0000-000000000000',{headers:{Authorization:'Bearer '+data.settings.adminToken},signal:AbortSignal.timeout(10000),redirect:'error'});
 if(!response.ok)throw new UserError('Không kết nối được. Kiểm tra Worker, database và khóa truy cập ('+response.status+').',400);
 return {ok:true};
}
module.exports.health=health;
