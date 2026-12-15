'use strict';
const fs = require('node:fs');
const path = require('node:path');
const MAX_BYTES = 40 * 1024 * 1024;
const TYPES = ['Static Image', 'Motion', 'Code-based', 'Mobile Journey'];
const EXT = new Set(['.html','.css','.js','.mjs','.json','.svg','.png','.jpg','.jpeg','.webp','.avif','.gif','.ico','.woff','.woff2','.ttf','.otf','.mp4','.webm','.ogg','.mp3','.wav','.vtt','.txt','.md']);
class ImportError extends Error { constructor(message, status = 400) { super(message); this.status = status; } }
const { BASE, checkFlow } = require('./flow-rules.cjs');
const { ENTRY, BASES, checkOverview } = require('./overview-rules.cjs');

const fail = (message, status) => { throw new ImportError(message, status); };
const text = (v, max = 200) => typeof v === 'string' ? v.trim().slice(0,max) : '';
const slugify = v => v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60).replace(/-+$/,'');
function safePath(v) {
  if (typeof v !== 'string' || !v || v.length > 240 || v.includes('\\') || v.split('/').some(p => !p || p.startsWith('.') || /[<>:"|?*\x00-\x1f]/.test(p) || /[. ]$/.test(p) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(p))) fail('Đường dẫn file không hợp lệ: ' + v);
  return v;
}
// Luồng Loyalty nhận diện bằng tên thư mục do người dùng đặt, giữ nguyên dấu và khoảng trắng.
function flowFolder(v) {
  const folder = text(v,100).normalize('NFC');
  if (!slugify(folder) || /[/#%]/.test(folder)) fail('Tên luồng không dùng được các ký tự / # % và không để trống.');
  return safePath(folder);
}
function importLibrary(root, input) {
  if (!input || !['section','flow','overview'].includes(input.kind)) fail('Chọn Loyalty Flow, Tổng quan hoặc Section.');
  const isFlow = input.kind === 'flow', isOverview = input.kind === 'overview';
  const name = text(input.name), slug = slugify(name);
  if (!name || !slug) fail('Tên module không hợp lệ.');
  const version = text(input.version) || '1.0.0';
  if (!/^\d+\.\d+\.\d+$/.test(version)) fail('Version cần dạng 1.0.0.');
  const scope = input.scope === 'customer-specific' ? 'customer-specific' : 'shared';
  const customer = text(input.customer);
  if (scope === 'customer-specific' && !customer) fail('Nhập tên khách hàng.');
  if (isFlow && !TYPES.includes(input.type)) fail('Loại Loyalty Flow không hợp lệ.');
  const base = path.join(root,'library',isFlow?'loyalty-flows':'sections');
  if (!fs.existsSync(base) || fs.realpathSync(base) !== base) fail('Thư mục Library không hợp lệ.');
  const ids = new Set();
  function scan(dir) {
    for (const e of fs.readdirSync(dir,{withFileTypes:true})) {
      if (!e.isDirectory() || e.name.startsWith('.')) continue;
      const child = path.join(dir,e.name), m = path.join(child,'metadata.json');
      if (fs.existsSync(m)) { try { ids.add(JSON.parse(fs.readFileSync(m,'utf8')).id.toLowerCase()); } catch { fail('Metadata hiện có không hợp lệ: '+e.name); } }
    }
  }
  if (!isFlow) scan(base);
  let id = slug;
  if (isFlow) id = flowFolder(name);
  else if (ids.has(id)) fail('Section đã tồn tại: '+id,409);
  const folder = id;
  const dest = path.join(base,folder);
  if (fs.readdirSync(base).some(n=>n.normalize('NFC').toLowerCase()===folder.toLowerCase())) fail('Thư mục đã tồn tại.',409);
  if (!Array.isArray(input.files) || !input.files.length || input.files.length > 2000) fail('Chọn từ 1 đến 2000 file.');
  const files = new Map(), lower = new Set(); let bytes = 0;
  for (const item of input.files) {
    const rel = safePath(item.path);
    if (rel.toLowerCase() === 'metadata.json') continue;
    if (rel.split('/').some(p=>p.toLowerCase()==='metadata.json')) fail('Không hỗ trợ package lồng metadata.');
    if (!EXT.has(path.extname(rel).toLowerCase())) fail('Định dạng chưa hỗ trợ: '+rel);
    if (lower.has(rel.toLowerCase())) fail('Trùng tên file: '+rel);
    if (typeof item.data !== 'string' || (item.data.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(item.data))) fail('Dữ liệu file không hợp lệ: '+rel);
    const data = Buffer.from(item.data,'base64'); bytes += data.length;
    if (bytes > MAX_BYTES) fail('Package vượt 40 MB.',413);
    lower.add(rel.toLowerCase()); files.set(rel,data);
  }
  // Luồng Loyalty: thay khung bằng bản chuẩn, tự nối bảng màu, rồi kiểm điều kiện bắt buộc.
  if (isFlow) {
    const source = new Map([...files].filter(([rel])=>/\.(html|css)$/i.test(rel)).map(([rel,data])=>[rel,data.toString('utf8')]));
    const errors = checkFlow(source,[...files.keys()]);
    if (errors.length) fail('Luồng chưa đạt điều kiện nhập. Chép phần dưới đây gửi lại cho AI để sửa:\n'+errors.map((e,i)=>`${i+1}. ${e}`).join('\n'));
    files.set(BASE,fs.readFileSync(path.join(root,'templates','modules','flow',BASE)));
    const html = source.get('flow.html');
    if (!html.includes('../../../master/tokens.css')) files.set('flow.html',Buffer.from(html.replace(/([ \t]*)<link\b[^>]*flow-base\.css/i,'$1<link rel="stylesheet" href="../../../master/tokens.css">\n$&')));
  }
  // Tổng quan: so khung với trang mẫu, thay file khung bằng bản chuẩn, tự nối bảng màu.
  if (isOverview) {
    const source = new Map([...files].filter(([rel])=>/\.(html|css)$/i.test(rel)).map(([rel,data])=>[rel,data.toString('utf8')]));
    const sample = fs.readFileSync(path.join(base,'overview',ENTRY),'utf8');
    const errors = checkOverview(source,[...files.keys()],sample);
    if (errors.length) fail('Trang Tổng quan chưa đạt điều kiện nhập. Chép phần dưới đây gửi lại cho AI để sửa:\n'+errors.map((e,i)=>`${i+1}. ${e}`).join('\n'));
    for (const file of BASES) files.set(file,fs.readFileSync(path.join(root,'templates','modules','overview',file)));
    const html = source.get(ENTRY);
    if (!html.includes('../../../master/tokens.css')) files.set(ENTRY,Buffer.from(html.replace(/([ \t]*)<link\b[^>]*overview-base\.css/i,'$1<link rel="stylesheet" href="../../../master/tokens.css">\n$&')));
  }
  const entry = isFlow ? 'flow.html' : isOverview ? ENTRY : safePath(input.html);
  const print = isFlow || isOverview ? entry : safePath(input.printSrc || entry);
  for (const f of [entry,print]) {
    if (!/\.html$/i.test(f) || !files.has(f)) fail('Không tìm thấy HTML: '+f);
    const html = files.get(f).toString('utf8');
    if (!/<html\b/i.test(html) || !/<body\b/i.test(html)) fail('HTML cần là tài liệu hoàn chỉnh, không phải fragment: '+f);
    if (isFlow && !/<(?:article|main)\b/i.test(html)) fail('Loyalty Flow cần có thẻ article hoặc main để Gallery hiển thị.');
  }
  // Source-relative dependencies. Build Engine rewrites master/tokens.css in HTML only.
  const deps = new Set();
  const warnings = new Set();
  function reference(raw, from) {
    const ref = raw.trim().split(/[?#]/)[0];
    if (!ref || /^(data:|blob:|mailto:|tel:|javascript:)/i.test(ref)) return;
    if (/^(https?:|\/\/)/i.test(ref)) { warnings.add('Tài nguyên ngoài package: '+ref); return; }
    if (ref.startsWith('/')) fail('Dùng đường dẫn tương đối thay cho: '+ref);
    let decoded; try { decoded = decodeURIComponent(ref); } catch { fail('URL không hợp lệ: '+ref); }
    const relative = path.posix.normalize(path.posix.join(path.posix.dirname(from),decoded));
    if (files.has(relative)) return;
    if (relative === '../../../master/tokens.css' && /\.html$/i.test(from) && fs.existsSync(path.join(dest,relative))) { deps.add(relative); return; }
    if (!isFlow && relative.startsWith('../_shared/') && fs.existsSync(path.join(dest,relative))) { deps.add(relative); return; }
    fail(`Thiếu tài nguyên hoặc dependency chưa được Build hỗ trợ: ${from} → ${raw}`);
  }
  for (const [rel,data] of files) {
    if (!/\.(html|css)$/i.test(rel)) continue;
    const source = data.toString('utf8');
    if (/\.html$/i.test(rel)) {
      for (const m of source.matchAll(/<(?:script|img|source|video|audio|iframe|link)\b[^>]*?\b(?:src|href|poster)\s*=\s*(["'])(.*?)\1/gi)) reference(m[2],rel);
    }
    for (const m of source.matchAll(/url\(\s*(?:["']([^"']*)["']|([^)'"\s]+))\s*\)/gi)) reference(m[1] ?? m[2],rel);
  }
  if (!isOverview && [...files.keys()].some(p=>/\.(js|mjs)$/i.test(p))) warnings.add('Kiểm tra thêm tài nguyên được JavaScript nạp động trong Preview và bản Build.');
  const list = v=>text(v,2000).split(',').map(s=>s.trim()).filter(Boolean);
  const meta = {...(isFlow?{}:{id}),...(isOverview?{module:'overview'}:{}),name,version,status:'draft',simulation:true,language:'vi',scope,...(scope==='customer-specific'?{customer}:{}),description:text(input.description,2000),html:entry,assets:[...files.keys()].filter(p=>p!==entry&&p!==print),dependencies:[...deps]};
  if (isFlow) Object.assign(meta,{automations:[],type:input.type,tags:list(input.tags)});
  else meta.printSrc = print;
  const staging = fs.mkdtempSync(path.join(base,'.import-'));
  try {
    for (const [rel,data] of files) { const out=path.join(staging,...rel.split('/')); fs.mkdirSync(path.dirname(out),{recursive:true}); fs.writeFileSync(out,data,{flag:'wx'}); }
    fs.writeFileSync(path.join(staging,'metadata.json'),JSON.stringify(meta,null,2)+'\n',{flag:'wx'});
    if (fs.existsSync(dest)) fail('Thư mục đã tồn tại.',409);
    fs.renameSync(staging,dest);
  } catch(e) { fs.rmSync(staging,{recursive:true,force:true}); throw e; }
  return {id,name,version,path:path.relative(root,dest).split(path.sep).join('/'),warnings:[...warnings]};
}
module.exports={importLibrary,ImportError,flowFolder,slugify};
