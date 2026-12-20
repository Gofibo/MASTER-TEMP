'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { promisify } = require('node:util');
const execFile = promisify(require('node:child_process').execFile);
const { UserError } = require('./library.cjs');

// Keep GitHub credentials on the local server; no shell, git checkout or force-push.
async function credential(settings) {
  if (settings.githubToken) return settings.githubToken;
  const candidates=['gh',...(process.platform==='darwin'?['/opt/homebrew/bin/gh','/usr/local/bin/gh']:[])];
  for(const executable of candidates){
    try { return (await execFile(executable, ['auth','token'], {timeout:10000})).stdout.trim(); }
    catch(error){ if(error.code!=='ENOENT')break; }
  }
  throw new UserError('Kết nối GitHub trong Cài đặt bằng token riêng cho repo, hoặc đăng nhập gh trên máy này.',400);
}
function githubClient(token, fetcher = fetch) {
  return async (endpoint, method = 'GET', body) => {
    let response;
    try {
      response = await fetcher('https://api.github.com' + endpoint, {
        method, headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'Proposal-Builder' },
        body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(45000), redirect: 'error',
      });
    } catch { throw new UserError('Không kết nối được GitHub. Kiểm tra mạng rồi thử lại.', 502); }
    if (!response.ok) {
      const explanations = {401:'Token GitHub không hợp lệ hoặc đã hết hạn.',403:'Token chưa có quyền Contents: Read and write cho repo, hoặc GitHub đang giới hạn yêu cầu.',404:'Không tìm thấy repo/nhánh. Kiểm tra tên repo và quyền token.',422:'Nhánh đã thay đổi hoặc đang được bảo vệ. Tải lại và thử xuất bản lại.'};
      throw new UserError(explanations[response.status] || `GitHub chưa thực hiện được yêu cầu (${response.status}).`, response.status === 422 ? 409 : 400);
    }
    return response.json();
  };
}
async function connection(settings, options = {}) {
  const token = options.token || await credential(settings);
  const client = githubClient(token, options.fetcher);
  const repo = await client(`/repos/${settings.repo}`);
  if (repo.permissions && !repo.permissions.push) throw new UserError('Tài khoản GitHub chưa có quyền ghi repo.', 403);
  return { repo: repo.full_name, branch: settings.branch || repo.default_branch };
}
function collect(directory) {
  const files = [];
  let total = 0;
  function walk(dir, prefix = '') {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
      if (item.name.startsWith('.') || /\.md$/i.test(item.name) || item.name === 'proposal.json') continue;
      if (item.isSymbolicLink()) throw new UserError('Bản xuất chứa symlink. Hãy xuất lại proposal.', 400);
      const name = prefix + item.name, file = path.join(dir, item.name);
      if (item.isDirectory()) walk(file, name + '/');
      else if (item.isFile()) {
        const buffer = fs.readFileSync(file);
        if (buffer.length > 25 * 1024 * 1024) throw new UserError(`File ${name} vượt 25 MiB, không phù hợp Cloudflare Pages.`, 400);
        total += buffer.length;
        if (total > 100 * 1024 * 1024 || files.length >= 5000) throw new UserError('Bản xuất quá lớn (tối đa 100 MiB / 5000 file).', 400);
        files.push({ path: name, buffer });
      }
    }
  }
  walk(directory);
  if (!files.some(x => x.path === 'index.html')) throw new UserError('Bản xuất chưa có index.html.', 400);
  return files;
}
function gitBlob(buffer) {
  return crypto.createHash('sha1').update(`blob ${buffer.length}\0`).update(buffer).digest('hex');
}
async function push(settings, directory, proposalId, marker, progress = () => {}, options = {}) {
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(settings.repo || '')) throw new UserError('Lưu repo GitHub trong Cài đặt trước.',400);
  if (!/^[a-zA-Z0-9_-]+$/.test(proposalId)) throw new UserError('Mã proposal không hợp lệ.',400);
  const folder = settings.publishFolder || 'public';
  if (!/^[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(folder)) throw new UserError('Thư mục xuất bản không hợp lệ.',400);
  const files = collect(directory);
  files.push({ path:'publish-status.json', buffer:Buffer.from(JSON.stringify({ publication:marker })) });
  const client = githubClient(options.token || await credential(settings),options.fetcher);
  const base = `/repos/${settings.repo}`;
  const repo = await client(base);
  const branch = settings.branch || repo.default_branch;
  const refPath = `${base}/git/ref/heads/${branch.split('/').map(encodeURIComponent).join('/')}`;
  const head = await client(refPath);
  const commit = await client(`${base}/git/commits/${head.object.sha}`);
  const old = await client(`${base}/git/trees/${commit.tree.sha}?recursive=1`);
  if (old.truncated) throw new UserError('Repo quá lớn để cập nhật an toàn. Dùng repo chỉ chứa proposal.',400);
  const existing = new Map(old.tree.map(x => [x.path,x.sha]));
  const prefix = `${folder}/${proposalId}/`, tree = [];
  let done=0;
  // Bounded concurrency; unchanged blobs reuse GitHub objects.
  for (let offset=0;offset<files.length;offset+=4) {
    await Promise.all(files.slice(offset,offset+4).map(async file=>{
      const local = gitBlob(file.buffer);
      const sha = existing.get(prefix+file.path) === local ? local : (await client(`${base}/git/blobs`,'POST',{content:file.buffer.toString('base64'),encoding:'base64'})).sha;
      tree.push({path:file.path,mode:'100644',type:'blob',sha});
      progress(`Đang tải lên GitHub (${++done}/${files.length} file)…`);
    }));
  }
  const proposalTree = await client(`${base}/git/trees`,'POST',{tree});
  // Replacing exactly this subtree removes stale assets, preserves all other proposals.
  const nextTree = await client(`${base}/git/trees`,'POST',{base_tree:commit.tree.sha,tree:[{path:`${folder}/${proposalId}`,mode:'040000',type:'tree',sha:proposalTree.sha}]});
  const nextCommit = await client(`${base}/git/commits`,'POST',{message:`Publish proposal ${proposalId}`,tree:nextTree.sha,parents:[head.object.sha]});
  await client(`${base}/git/refs/heads/${branch.split('/').map(encodeURIComponent).join('/')}`,'PATCH',{sha:nextCommit.sha,force:false});
  return { commit:nextCommit.sha, branch, marker };
}
async function waitForDeployment(website, proposalId, marker, options = {}) {
  const fetcher=options.fetcher || fetch;
  const deadline=Date.now()+(options.timeout || 300000);
  while (Date.now()<deadline) {
    try {
      const response=await fetcher(`${website}/${encodeURIComponent(proposalId)}/publish-status.json?publication=${encodeURIComponent(marker)}`,{cache:'no-store',signal:AbortSignal.timeout(15000),redirect:'error'});
      if(response.ok && (await response.json()).publication===marker)return;
    } catch { /* DNS/build can be pending. A stale deployment never counts as ready. */ }
    await (options.sleep || (ms=>new Promise(resolve=>setTimeout(resolve,ms))))(options.interval || 3000);
  }
  throw new UserError('Đã push GitHub nhưng hosting chưa xác nhận bản mới sau 5 phút. Kiểm tra build Cloudflare; chưa tạo link mới. Có thể xuất bản lại để thử tiếp.',504);
}
module.exports={connection,push,waitForDeployment,collect,githubClient,gitBlob};
