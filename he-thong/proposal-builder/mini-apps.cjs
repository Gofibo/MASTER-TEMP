'use strict';
// MINI APP BUILDER: hồ sơ khách, bật tắt tính năng, xem trước, xuất bản riêng và đưa vào thư viện.
// Phần ghép app nằm ở mini-app-builder/; file này chỉ đọc, ghi hồ sơ khách và gọi phần ghép đó.
const fs = require('node:fs');
const path = require('node:path');
const workspace = require('./workspace.cjs');
const { file: workspaceFile } = workspace;
const crypto = require('node:crypto');
const library = require('./library.cjs');
const { checkPackage, saveModule } = require('./import-library.cjs');
const featureRules = require('../mini-app-builder/tools/feature-store.cjs');

const { fail, readJson, writeJson } = library;
const IMAGE = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/svg+xml': 'svg' };
// Bộ tính năng mặc định cho ngành bán lẻ: Sản phẩm, Giỏ hàng và Thanh toán đi cùng nhau. Ngành khác sẽ có bộ mặc định riêng.
const START = ['membership', 'zalo-oa', 'products', 'cart', 'checkout', 'news'];
const DEFAULT_MEMBER = { name: 'Minh Anh', phone: '0931310xxx', birth: '2000-07-28', gender: 'Nữ', email: '' };
const TEXT = { brand: { name: 120, tagline: 160, industry: 120, intro: 600 }, contact: { hotline: 40, address: 240 } };
// Tính năng có nội dung sửa được ở màn "Nội dung", với tên mảng chứa các món và trường ảnh của mỗi món.
const DATA_FEATURES = {
  products: { list: 'products', image: 'image' },
  'flash-sale': { list: 'items' },
  offers: { list: 'vouchers' },
  news: { list: 'articles', image: 'image' },
  'zalo-oa': { list: 'messages', image: 'cover', optionalList: true }
};

const homeOf = (root) => path.join(typeof root === 'string' ? root : root.system, 'mini-app-builder');
const miniPath = (root, ...parts) => workspaceFile(root, 'mini-app-builder', ...parts);
// Phần ghép app vừa được cập nhật (ví dụ mới pull về) thì nạp lại, không phải mở lại Builder.
const engineTimes = new Map();
function engine(root) {
  const home = homeOf(root), files = [...fs.readdirSync(path.join(home, 'tools')).map((name) => path.join(home, 'tools', name)), ...fs.readdirSync(miniPath(root, 'features')).map((id) => miniPath(root, 'features', id, 'check.cjs')).filter((file) => fs.existsSync(file))];
  const now = Math.max(...files.map((file) => fs.statSync(file).mtimeMs));
  if (engineTimes.has(root) && now !== engineTimes.get(root)) { for (const name of Object.keys(require.cache)) if (name.startsWith(home + path.sep) || name.startsWith(miniPath(root, 'features') + path.sep)) delete require.cache[name]; built.clear(); engines.clear(); }
  engineTimes.set(root, now);
  return loadEngine(root);
}
const engines = new Map();
function loadEngine(root) {
  if (!engines.has(root)) {
    const built = require(path.join(homeOf(root), 'tools/build.cjs')).createEngine(root);
    const checks = require(path.join(homeOf(root), 'tools/check.cjs')).createChecker(built);
    engines.set(root, { ...built, ...checks });
  }
  return engines.get(root);
}
const slugify = (value) => value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50).replace(/-+$/, '');
function folderOf(root, slug) {
  if (!/^[a-z0-9-]+$/.test(slug || '')) fail('Không tìm thấy khách này.', 404);
  const folder = miniPath(root, 'clients', String(slug));
  if(fs.existsSync(folder)) engine(root).store.recover(folder);
  if (!fs.existsSync(path.join(folder, 'client.json'))) fail('Không tìm thấy khách này.', 404);
  return folder;
}
const clientFile = (folder) => path.join(folder, 'client.json');
const dataFile = (folder, id) => path.join(folder, 'data', `${id}.json`);
// Việc đã làm với hồ sơ (xuất, đưa vào thư viện) ghi riêng, không lẫn vào nội dung giao cho khách.
const readStatus = (folder) => { const file = path.join(folder, 'status.json'); return fs.existsSync(file) ? readJson(file) : {}; };
const writeStatus = (folder, change) => writeJson(path.join(folder, 'status.json'), { ...readStatus(folder), ...change });

const fingerprint = (files) => { const hash = crypto.createHash('sha1'); for (const [name, content] of files) hash.update(name).update('\0').update(content).update('\0'); return hash.digest('hex'); };
function stampOf(root, slug) {
  const hash = crypto.createHash('sha256');
  const visit = (dir) => { for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a,b)=>a.name.localeCompare(b.name))) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) visit(file);
    else if (entry.name !== 'status.json' && !/^preview\.(png|webp|jpg)$/i.test(entry.name)) hash.update(file).update(String(fs.statSync(file).mtimeMs)).update(String(fs.statSync(file).size));
  } };
  for (const dir of [folderOf(root, slug), ...['features', 'core', 'frame', 'tools', 'visual'].map((name) => miniPath(root, name))]) if (fs.existsSync(dir)) visit(dir);
  return hash.digest('hex');
}

/* GHÉP APP: giữ bản vừa ghép trong bộ nhớ, hồ sơ đổi thì ghép lại. */
const built = new Map();
function build(root, slug) {
  const stamp = stampOf(root, slug), old = built.get(slug);
  if (old?.stamp === stamp && old.root === root) return old;
  const { loadClient, bundle } = engine(root);
  let next;
  try {
    const source = loadClient(slug), result = bundle(source);
    next = { root, stamp, source, result, hash: fingerprint(result.files) };
  } catch (error) { fail(error.message); }
  built.set(slug, next);
  return next;
}
// Chỉ trong lúc xem trước: giữ nguyên màn hình đang xem mỗi khi khung tải lại; ở cỡ điện thoại chỉ hiện chiếc điện thoại.
function frameWrap(content) {
  return content.replace('</head>', `<style>@media (max-width: 767px) { html.is-frame :is(.intro, .pager, #expand, #reset) { display: none !important; } html.is-frame .section-inner { padding-block: 12px !important; } html.is-frame .workspace { margin-top: 0 !important; gap: 12px !important; } }</style><script>if (parent !== window) document.documentElement.classList.add('is-frame')</script></head>`).replace('</body>', `<script>(() => {
    const at = decodeURIComponent(location.hash.slice(1));
    if (at) document.querySelector('.feature-nav [data-unit="' + CSS.escape(at) + '"]')?.click();
    addEventListener('click', ({ target }) => { const unit = target.closest?.('[data-unit^="feature:"]')?.dataset.unit; if (unit && parent !== window) parent.postMessage({ type: 'cnv:mini', unit }, '*'); });
  })();</script></body>`);
}
function previewFile(root, slug, name) {
  const content = build(root, slug).result.files.get(name);
  if (content === undefined) {
    if(/^assets\/[\w.-]+$/.test(name)) {const file=path.join(folderOf(root,slug),name);if(fs.existsSync(file)) return fs.readFileSync(file);}
    return null;
  }
  return name === 'index.html' ? frameWrap(content) : content;
}
// Xem trước riêng 1 tính năng trong thư viện: dựng khách mẫu chỉ gồm tính năng đó và những gì nó cần.
function collectFeature(loadFeature, id, seen = new Map()) {
  if (seen.has(id)) return seen;
  const feature = loadFeature(id);
  seen.set(id, feature);
  for (const need of feature.manifest.requires || []) collectFeature(loadFeature, need, seen);
  return seen;
}
function previewFeature(root, id, name = 'index.html', version) {
  const { loadFeature, sampleClient, bundle } = engine(root);
  let list;
  try { list = [...collectFeature((key)=>loadFeature(key,key===id && version ? engine(root).store.folder(key,version) : undefined), id).values()]; } catch { fail('Không tìm thấy tính năng này.', 404); }
  const content = bundle(sampleClient(list),list).files.get(name);
  if (content === undefined) return null;
  return name === 'index.html' ? frameWrap(content) : content;
}

/* ĐỌC */
function listClients(root) {
  const base = miniPath(root, 'clients');
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base).filter((slug) => !slug.startsWith('_') && !slug.startsWith('.') && fs.existsSync(clientFile(path.join(base, slug)))).map((slug) => {
    const folder = path.join(base, slug), client = readJson(clientFile(folder)), status = readStatus(folder);
    return { slug, name: client.brand.name, logo: client.brand.logo || '', color: client.theme?.brand || '#2f5d50', features: client.features.length, updatedAt: fs.statSync(clientFile(folder)).mtime.toISOString(), exportedAt: status.exported?.at || null, module: status.library?.id || null };
  }).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
/* APP MẪU: các hồ sơ trong mini-app-builder/demo/ (đi kèm bộ cài, chỉ đọc). Tạo dự án mới thì chép từ một app mẫu. */
const templateBase = (root) => path.join(homeOf(root), 'demo');
function templateFolder(root, slug) {
  const folder = path.join(templateBase(root), String(slug || ''));
  if (!/^[a-z0-9-]+$/.test(slug || '') || !fs.existsSync(clientFile(folder))) fail('Không tìm thấy app mẫu này.', 404);
  return folder;
}
function listTemplates(root) {
  const base = templateBase(root);
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base).filter((slug) => !slug.startsWith('_') && !slug.startsWith('.') && fs.existsSync(clientFile(path.join(base, slug)))).sort().map((slug) => {
    const client = readJson(clientFile(path.join(base, slug)));
    return { slug, name: client.brand.name, description: client.brand.tagline || '', industry: client.brand.industry || '', color: client.theme?.brand || '#2f5d50', logo: client.brand.logo ? `assets/${path.basename(client.brand.logo)}` : '', features: client.features };
  });
}
const templateBuilt = new Map();
function previewTemplate(root, slug, name) {
  const folder = templateFolder(root, slug);
  if (!templateBuilt.has(slug) || templateBuilt.get(slug).root !== root) {
    const { loadClient, bundle } = engine(root);
    try { templateBuilt.set(slug, { root, files: bundle(loadClient(slug, { demo: true })).files }); } catch (error) { fail(error.message); }
  }
  const content = templateBuilt.get(slug).files.get(name);
  if (content === undefined) {
    if (/^assets\/[\w.-]+$/.test(name)) { const file = path.join(folder, name); if (fs.existsSync(file)) return fs.readFileSync(file); }
    return null;
  }
  return name === 'index.html' ? frameWrap(content) : content;
}
const FEATURE_THUMBNAIL_FILES = ['preview.png', 'preview.webp', 'preview.jpg'];
function detectFeatureThumbnail(root, id) {
  const folder = miniPath(root, 'features', id);
  for (const fileName of FEATURE_THUMBNAIL_FILES) {
    const full = path.join(folder, fileName);
    if (!fs.existsSync(full)) continue;
    try {
      const stat = fs.statSync(full);
      if (stat.isFile()) return `/api/feature-thumbnail?id=${encodeURIComponent(id)}&v=${Math.round(stat.mtimeMs)}`;
    } catch { /* ignore */ }
  }
  return null;
}

function listFeatures(root, slug) {
  const { listFeatures: all, loadFeature } = engine(root);
  const source = slug ? engine(root).loadClient(slug) : null;
  const historyFile = source && path.join(source.folder, 'feature-history.json');
  const history = historyFile && fs.existsSync(historyFile) ? readJson(historyFile) : {};
  const order = ['membership', 'zalo-oa', 'products', 'cart', 'checkout', 'flash-sale', 'offers', 'points', 'tiers', 'booking', 'news'];
  const rank = (id) => (order.includes(id) ? order.indexOf(id) : order.length);
  return all().map((id) => {
    const latest = loadFeature(id).manifest;
    const manifest = source?.featureVersions[id] ? loadFeature(id, engine(root).store.folder(id,source.featureVersions[id])).manifest : latest;
    const {name,version,status,requires=[],replaces,options={},panel,hint,dataSchema} = manifest;
    const thumbnail = detectFeatureThumbnail(root, id);
    const oaSubs = (panel?.subsFor?.['zalo-oa'] || []).map((sub) => ({
      subId: sub.id,
      id: String(sub.id || '').replace(/^msg-/, ''),
      name: sub.name || sub.id,
      intro: sub.intro || '',
      purpose: sub.purpose || ''
    }));
    return {id,name,version,latestVersion:latest.version,tab:Boolean(manifest.slots?.includes('tab')),approved:status==='approved',requires,replaces:replaces || null,options,about:hint || panel?.purpose || '',dataSchema:dataSchema || null,
      compatible:featureRules.inRange(engine(root).store.contract.version,manifest.engine), engine:manifest.engine || {min:'1.0.0',maxExclusive:'2.0.0'},
      versions:engine(root).store.versions(id).map((entry)=>({version:entry.version,approved:entry.status==='approved',dataSchema:entry.dataSchema || null})),canRollback:Boolean(history[id]?.length),
      ...(oaSubs.length ? { oaSubs } : {}),
      ...(thumbnail ? { thumbnail } : {})};
  }).sort((a,b)=>rank(a.id)-rank(b.id));
}
function describe(root, slug) {
  const folder = folderOf(root, slug), client = readJson(clientFile(folder)), status = readStatus(folder);
  const data = {};
  const features = listFeatures(root, slug);
  for (const id of client.features) if ((DATA_FEATURES[id] || features.find((item)=>item.id===id)?.dataSchema) && fs.existsSync(dataFile(folder, id))) data[id] = readJson(dataFile(folder, id));
  const answer = { slug, client, features, data, stamp: stampOf(root, slug), updatedAt: fs.statSync(clientFile(folder)).mtime.toISOString(), errors: [], exported: null, library: null };
  let hash = '';
  try { const { result, hash: now } = build(root, slug); answer.errors = result.errors; answer.active = result.list.map(({ id }) => id); hash = now; } catch (error) { answer.errors = [error.message]; answer.active = client.features; }
  if (status.exported) answer.exported = { at: status.exported.at, draft: status.exported.draft, same: status.exported.hash === hash, exists: fs.existsSync(miniPath(root, 'dist', status.exported.dir)) };
  const module = status.library && library.listModules(root).find((item) => item.id === status.library.id);
  if (module) answer.library = { id: module.id, version: module.version, approved: module.status === 'approved', same: status.library.hash === hash && status.library.version === module.version };
  return answer;
}

/* NỘI DUNG MẪU: tính năng chưa có nội dung riêng thì dùng mẫu, kèm lời nhắc cần thay. */
const NOTE = 'đang dùng nội dung mẫu, cần thay bằng nội dung của khách';
function ensureData(root, folder, client, ids) {
  const { loadFeature, store } = engine(root);
  const versions = store.lock(folder,client).versions;
  const pending = [...ids].sort((a, b) => (b === 'products') - (a === 'products'));
  for (const id of pending) {
    // Flash Sale bật lúc chưa món nào có giá thì còn trống; có giá rồi thì tạo lại.
    if (fs.existsSync(dataFile(folder, id)) && !(id === 'flash-sale' && !readJson(dataFile(folder, id)).items?.length)) continue;
    const featureFolder = loadFeature(id, store.folder(id, versions[id])).folder;
    const samplePath = fs.existsSync(path.join(featureFolder, 'data.sample.json')) ? path.join(featureFolder, 'data.sample.json') : path.join(featureFolder, 'sample.json');
    let text = fs.readFileSync(samplePath, 'utf8');
    // Mẫu trỏ tới món mẫu; đổi sang một món có thật của khách, ưu tiên món đã có giá.
    const items = fs.existsSync(dataFile(folder, 'products')) ? readJson(dataFile(folder, 'products')).products || [] : [];
    const item = items.find(({ price }) => price > 0) || items[0];
    if (item && id !== 'products') text = text.replaceAll('"mau-01"', () => JSON.stringify(item.id));
    const data = JSON.parse(text);
    if (id === 'flash-sale') data.items = item?.price > 0 ? [{ ...data.items[0], price: Math.max(1, Math.round(item.price * .75 / 1000) * 1000) }] : [];
    if (id === 'zalo-oa') { data.name = client.brand.name; delete data.category; delete data.intro; } // Ngành hàng, giới thiệu lấy thẳng từ Thông tin khách.
    fs.mkdirSync(path.join(folder, 'data'), { recursive: true });
    writeJson(dataFile(folder, id), data);
    if (Object.keys(data).length && data.items?.length !== 0) client.needsConfirm = [...(client.needsConfirm || []).filter((note) => note !== `${id}: ${NOTE}`), `${id}: ${NOTE}`];
  }
}

/* TẠO MỚI, NHÂN BẢN */
function rename(value, from, name) {
  if (Array.isArray(value)) return value.map((part) => rename(part, from, name));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, part]) => [key, rename(part, from, name)]));
  if (typeof value !== 'string' || value.startsWith('assets/')) return value;
  let text = value.replaceAll(from.name, () => name);
  if (from.shortName && !name.includes(from.shortName) && text.includes(from.shortName)) {
    const short = from.shortName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Đứng riêng thì thay tên; dính trong mã voucher thì bỏ đi.
    text = text.replace(new RegExp(`(?<![\\p{L}\\p{N}])${short}(?![\\p{L}\\p{N}])`, 'gu'), () => name).replaceAll(from.shortName, '');
  }
  return text;
}
// Tính năng của app mẫu còn Nháp thì khách mới dùng bản đã duyệt gần nhất; chưa có bản duyệt thì không mang theo.
function approvedSnapshot(root, id) {
  const folder = miniPath(root, 'features', '.versions', id);
  if (!fs.existsSync(folder)) return null;
  const found = fs.readdirSync(folder).filter((version) => { const file = path.join(folder, version, 'feature.json'); return fs.existsSync(file) && readJson(file).status === 'approved'; }).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  return found.pop() || null;
}
function create(root, { name, from, template }) {
  const clean = String(name || '').trim().slice(0, 120), slug = slugify(clean);
  if (!slug) fail('Hãy điền tên khách hàng.');
  const origin = template ? templateFolder(root, template) : from ? folderOf(root, from) : null;
  const base = miniPath(root, 'clients'), taken = (value) => ['clients', 'dist'].some((dir) => fs.existsSync(miniPath(root, dir, value)));
  let id = slug;
  for (let n = 2; taken(id); n += 1) id = `${slug}-${n}`;
  const folder = path.join(base, id);
  fs.mkdirSync(folder, { recursive: true });
  try {
    let client;
    if (origin) {
      client = engine(root).loadClient(template || from, { demo: Boolean(template) }).client;
      if (template) {
        const { loadFeature } = engine(root), versions = {};
        client.features = client.features.filter((id) => {
          if (loadFeature(id).manifest.status === 'approved') return true;
          const version = approvedSnapshot(root, id);
          if (version) versions[id] = version;
          return Boolean(version);
        });
        client.shortcuts = (client.shortcuts || []).filter((id) => id === 'account' || client.features.includes(id));
        writeJson(path.join(folder, 'features.lock.json'), { format: 1, versions });
      } else fs.copyFileSync(path.join(origin, 'features.lock.json'), path.join(folder, 'features.lock.json'));
      const old = client.brand;
      for (const part of ['assets', 'data']) if (fs.existsSync(path.join(origin, part))) fs.cpSync(path.join(origin, part), path.join(folder, part), { recursive: true });
      if (template && fs.existsSync(path.join(folder, 'data'))) for (const file of fs.readdirSync(path.join(folder, 'data'))) if (!client.features.includes(file.replace(/\.json$/, ''))) fs.rmSync(path.join(folder, 'data', file));
      if (fs.existsSync(path.join(folder, 'data'))) for (const file of fs.readdirSync(path.join(folder, 'data'))) writeJson(path.join(folder, 'data', file), rename(readJson(path.join(folder, 'data', file)), old, clean));
      // Dấu hiệu nhận diện và liên hệ của khách cũ không mang theo.
      client.brand = { name: clean, industry: old.industry || '' };
      client.contact = { hotline: '', address: '' };
      client.needsConfirm = ['Nội dung và ảnh: đang sao chép từ khách khác, cần thay bằng của khách này', ...(client.needsConfirm || []).filter((note) => /^[a-z]/.test(note) && !note.startsWith('contact.'))];
    } else {
      client = { brand: { name: clean }, theme: { brand: '#2F5D50', background: '#F4F5F6', corners: 'soft' }, contact: { hotline: '', address: '' },
        member: { ...DEFAULT_MEMBER }, banners: [], shortcuts: ['products', 'cart', 'news', 'zalo-oa'], features: START, options: {}, needsConfirm: [] };
    }
    ensureData(root, folder, client, client.features);
    writeJson(clientFile(folder), client);
  } catch (error) { fs.rmSync(folder, { recursive: true, force: true }); throw error; }
  return { slug: id };
}

/* TỰ LƯU */
function save(root, input) {
  const folder = folderOf(root, input.slug), client = readJson(clientFile(folder)), before = JSON.stringify(client), oldName = client.brand.name;
  for (const [part, keys] of Object.entries(TEXT)) for (const [key, limit] of Object.entries(keys)) {
    const value = input[part]?.[key];
    if (typeof value !== 'string' || value.trim() === (client[part]?.[key] || '')) continue;
    client[part] = { ...client[part], [key]: value.trim().slice(0, limit) };
    if (key === 'hotline') client.needsConfirm = (client.needsConfirm || []).filter((note) => !note.startsWith('contact.hotline'));
  }
  if (!client.brand.name) fail('Hãy điền tên khách hàng.');
  for (const key of ['brand', 'background']) {
    const value = input.theme?.[key];
    if (value === undefined || value.toLowerCase() === client.theme?.[key]?.toLowerCase()) continue;
    if (!/^#[0-9a-f]{6}$/i.test(value)) fail('Mã màu gồm dấu # và 6 ký tự, ví dụ #B5446B.');
    client.theme = { ...client.theme, [key]: value.toUpperCase() };
    if (key === 'brand') delete client.theme.soft; // Màu nhạt đi kèm tự tính lại theo màu mới.
  }
  if (input.theme?.corners && input.theme.corners !== client.theme?.corners) {
    if (!['sharp', 'soft', 'round'].includes(input.theme.corners)) fail('Kiểu góc chưa đúng.');
    client.theme = { ...client.theme, corners: input.theme.corners };
  }
  const known = listFeatures(root, input.slug);
  if (Array.isArray(input.features)) {
    if (input.features.some((id) => !known.some((feature) => feature.id === id))) fail('Có tính năng không nằm trong thư viện.');
    // Giữ thứ tự cũ, tính năng mới bật xếp sau.
    const wanted = new Set(input.features);
    client.features = [...client.features.filter((id) => wanted.has(id)), ...[...wanted].filter((id) => !client.features.includes(id))];
  }
  if (Array.isArray(input.banners)) {
    const cleaned = [];
    for (const item of input.banners.slice(0, 3)) {
      if (!item || typeof item !== 'object') continue;
      const image = String(item.image || '').trim();
      if (!image || !/^assets\/[\w./-]+$/.test(image) || image.includes('..')) continue;
      const target = String(item.target || '').trim();
      const url = String(item.url || '').trim();
      if (url && !/^https?:\/\//i.test(url)) fail('Đường link ngoài của banner cần bắt đầu bằng https:// hoặc http://.');
      cleaned.push({ image, ...(target ? { target } : {}), ...(!target && url ? { url: url.slice(0, 500) } : {}) });
    }
    client.banners = cleaned;
    delete client.brand.banner;
    delete client.brand.bannerAlt;
  }
  if (Array.isArray(input.shortcuts)) {
    const allowed = new Set([...known.map((f) => f.id), 'account']);
    const seen = new Set();
    const cleaned = [];
    for (const entry of input.shortcuts) {
      const id = typeof entry === 'string' ? entry : String(entry?.id || '').trim();
      if (!id || !allowed.has(id) || seen.has(id)) continue;
      seen.add(id);
      const label = typeof entry === 'object' && entry?.label ? String(entry.label).trim().slice(0, 14) : '';
      cleaned.push(label ? { id, label } : id);
      if (cleaned.length >= 8) break;
    }
    if (cleaned.length) client.shortcuts = cleaned;
  }
  // Thanh chân trang: 5 vị trí theo thứ tự trái sang phải, '' là để trống. 'home' (Trang chủ) và 'account' (Tài khoản) chọn được như tính năng.
  // Dạng cũ (tối đa 3 nút giữa) vẫn đọc được. Mảng rỗng là dùng mặc định.
  if (Array.isArray(input.tabs)) {
    const cleaned = [];
    for (const id of input.tabs.slice(0, 5)) {
      const ok = id === '' || id === 'home' || id === 'account' || known.some((item) => item.id === id);
      cleaned.push(ok && (id === '' || !cleaned.includes(id)) ? id : '');
    }
    if (cleaned.some(Boolean)) client.tabs = input.tabs.length >= 5 || cleaned.some((id) => id === 'home' || id === 'account') ? Array.from({ length: 5 }, (_, at) => cleaned[at] || '') : cleaned.filter(Boolean).slice(0, 3);
    else delete client.tabs;
  }
  ensureData(root, folder, client, client.features);
  for (const { id, options } of known) for (const [key, rule] of Object.entries(options)) {
    const value = input.options?.[id]?.[key];
    if (value === undefined) continue;
    const mine = { ...client.options?.[id] }, text = String(value).trim().slice(0, 60);
    if (rule.type === 'boolean') mine[key] = value === true;
    else if (!text) delete mine[key];
    else if (rule.type === 'number') { const number = Number(text); if (!Number.isInteger(number) || number < 1 || number > 50) fail(`${rule.note}: điền số từ 1 đến 50.`); mine[key] = number; } else mine[key] = text;
    if (String(mine[key] ?? rule.default) === String(rule.default) && client.options?.[id]?.[key] === undefined) continue;
    client.options = { ...client.options, [id]: mine };
  }
  if (typeof input.confirmed === 'string') client.needsConfirm = (client.needsConfirm || []).filter((note) => note !== input.confirmed);
  if (client.brand.name !== oldName && fs.existsSync(dataFile(folder, 'zalo-oa'))) {
    const oa = readJson(dataFile(folder, 'zalo-oa'));
    if (oa.name === oldName) writeJson(dataFile(folder, 'zalo-oa'), { ...oa, name: client.brand.name });
  }
  if (JSON.stringify(client) !== before) writeJson(clientFile(folder), client);
  return { slug: input.slug };
}

/* NỘI DUNG: sản phẩm, Flash Sale, voucher, bài viết — mỗi tính năng tự lưu nguyên khối dữ liệu của mình. */
function saveData(root, { slug, id, data }) {
  const feature = listFeatures(root,slug).find((item)=>item.id===id);
  const shape = DATA_FEATURES[id];
  if (!shape && !feature?.dataSchema) fail('Tính năng này không có nội dung để sửa ở đây.');
  const folder = folderOf(root, slug), client = readJson(clientFile(folder));
  if (!client.features.includes(id)) fail('Hãy bật tính năng này trước.');
  if (!data || typeof data !== 'object' || Array.isArray(data) || (shape && !shape.optionalList && !feature?.dataSchema && !Array.isArray(data[shape.list]))) fail('Dữ liệu không đúng khuôn.');
  if (Buffer.byteLength(JSON.stringify(data)) > 2 * 1024 * 1024) fail('Nội dung quá lớn.');
  const errors = featureRules.validate(feature?.dataSchema,data);
  if(errors.length) fail('Nội dung chưa đúng khuôn.',422,{issues:errors});
  fs.mkdirSync(path.join(folder, 'data'), { recursive: true });
  writeJson(dataFile(folder, id), data);
  const note = `${id}: ${NOTE}`;
  if (client.needsConfirm?.includes(note)) { client.needsConfirm = client.needsConfirm.filter((item) => item !== note); writeJson(clientFile(folder), client); }
  return { slug };
}
function setDataImage(root, { slug, id, itemId, type, data, fieldPath, field, imageIndex }) {
  if (fieldPath) {
    const feature = listFeatures(root,slug).find((item)=>item.id===id);
    if (!feature?.dataSchema || !Array.isArray(fieldPath) || !fieldPath.length || fieldPath.length>12) fail('Trường ảnh không hợp lệ.');
    const folder=folderOf(root,slug), client=readJson(clientFile(folder));
    if(!client.features.includes(id)) fail('Hãy bật tính năng này trước.');
    const value=readJson(dataFile(folder,id)); let at=value, rule=feature.dataSchema;
    for (let i=0;i<fieldPath.length;i++) {
      const key=fieldPath[i];
      if(rule.type==='array') {if(!Number.isInteger(key) || key<0 || !Array.isArray(at) || key>=at.length) fail('Mục ảnh không hợp lệ.'); rule=rule.items;}
      else {if(!featureRules.safeKey(key) || !rule.properties?.[key]) fail('Trường ảnh không hợp lệ.'); rule=rule.properties[key];}
      if(i<fieldPath.length-1) {at=at[key]; if(!at || typeof at!=='object') fail('Nhóm dữ liệu ảnh không tồn tại.');}
    }
    if(rule.format!=='image') fail('Trường này không nhận ảnh.');
    const key=fieldPath.at(-1); let created;
    if(data===null) at[key]='';
    else {
      if(!IMAGE[type] || typeof data!=='string') fail('Cần ảnh PNG, JPG, WEBP hoặc SVG.');
      const content=Buffer.from(data,'base64');
      if(!content.length || content.length>5*1024*1024) fail('Ảnh cần dưới 5 MB.');
      created=`assets/${id}-${crypto.randomBytes(8).toString('hex')}.${IMAGE[type]}`;
      fs.mkdirSync(path.join(folder,'assets'),{recursive:true}); fs.writeFileSync(path.join(folder,created),content); at[key]=created;
    }
    try {saveData(root,{slug,id,data:value});} catch(error) {if(created) fs.rmSync(path.join(folder,created),{force:true}); throw error;}
    return {slug};
  }
  const shape = DATA_FEATURES[id];
  if (!shape?.image) fail('Tính năng này không có ảnh để sửa.');
  const folder = folderOf(root, slug), client = readJson(clientFile(folder));
  if (!client.features.includes(id)) fail('Hãy bật tính năng này trước.');
  if (!fs.existsSync(dataFile(folder, id))) fail('Chưa có nội dung để gắn ảnh.');
  const content = readJson(dataFile(folder, id)), item = content[shape.list]?.find((row) => row.id === itemId);
  if (!item) fail('Không tìm thấy món này.');
  if (id === 'products' && field === 'images') {
    const list = Array.isArray(item.images) ? [...item.images] : (item.image ? [item.image] : []);
    if (data === null) {
      if (Number.isInteger(imageIndex) && imageIndex >= 0 && imageIndex < list.length) list.splice(imageIndex, 1);
    } else {
      if (list.length >= 6 && !Number.isInteger(imageIndex)) fail('Mỗi sản phẩm tối đa 6 ảnh.');
      if (!IMAGE[type] || typeof data !== 'string') fail('Cần ảnh PNG, JPG, WEBP hoặc SVG.');
      const content2 = Buffer.from(data, 'base64');
      if (!content2.length || content2.length > 5 * 1024 * 1024) fail('Ảnh cần dưới 5 MB.');
      const name = `assets/${id}-${itemId}-${crypto.createHash('sha1').update(content2).digest('hex').slice(0, 8)}.${IMAGE[type]}`;
      fs.mkdirSync(path.join(folder, 'assets'), { recursive: true });
      fs.writeFileSync(path.join(folder, name), content2);
      if (Number.isInteger(imageIndex) && imageIndex >= 0 && imageIndex < list.length) list[imageIndex] = name;
      else list.push(name);
    }
    item.images = list.slice(0, 6);
    item.image = item.images[0] || '';
    writeJson(dataFile(folder, id), content);
    return { slug };
  }
  const old = item[shape.image];
  if (data === null) {
    delete item[shape.image];
    if (id === 'products' && Array.isArray(item.images)) item.images = item.images.filter((img) => img !== old);
  } else {
    if (!IMAGE[type] || typeof data !== 'string') fail('Cần ảnh PNG, JPG, WEBP hoặc SVG.');
    const content2 = Buffer.from(data, 'base64');
    if (!content2.length || content2.length > 5 * 1024 * 1024) fail('Ảnh cần dưới 5 MB.');
    const name = `assets/${id}-${itemId}-${crypto.createHash('sha1').update(content2).digest('hex').slice(0, 8)}.${IMAGE[type]}`;
    fs.mkdirSync(path.join(folder, 'assets'), { recursive: true });
    fs.writeFileSync(path.join(folder, name), content2);
    item[shape.image] = name;
    if (id === 'products') {
      const rest = (Array.isArray(item.images) ? item.images : []).filter((img) => img && img !== old && img !== name);
      item.images = [name, ...rest].slice(0, 6);
    }
  }
  const historyFile=path.join(folder,'feature-history.json');
  const historical=fs.existsSync(historyFile) && JSON.stringify(readJson(historyFile)).includes(JSON.stringify(old));
  if (!historical && old && old !== item[shape.image] && new RegExp(`^assets/${id}-[^/]+-[0-9a-f]{8}\\.\\w+$`).test(old)) fs.rmSync(path.join(folder, old), { force: true });
  writeJson(dataFile(folder, id), content);
  return { slug };
}

function uploadBanner(root, { slug, type, data, index }) {
  const folder = folderOf(root, slug), client = readJson(clientFile(folder));
  if (!Array.isArray(client.banners)) {
    client.banners = client.brand?.banner ? [{ image: client.brand.banner }] : [];
    delete client.brand.banner;
    delete client.brand.bannerAlt;
  }
  if (data === null) {
    if (Number.isInteger(index) && index >= 0 && index < client.banners.length) client.banners.splice(index, 1);
  } else {
    if (!Number.isInteger(index) && client.banners.length >= 3) fail('Tối đa 3 banner cho mỗi Mini App.');
    if (!IMAGE[type] || typeof data !== 'string') fail('Cần ảnh PNG, JPG, WEBP hoặc SVG.');
    const content = Buffer.from(data, 'base64');
    if (!content.length || content.length > 5 * 1024 * 1024) fail('Ảnh cần dưới 5 MB.');
    const name = `assets/banner-${crypto.createHash('sha1').update(content).digest('hex').slice(0, 8)}.${IMAGE[type]}`;
    fs.mkdirSync(path.join(folder, 'assets'), { recursive: true });
    fs.writeFileSync(path.join(folder, name), content);
    if (Number.isInteger(index) && index >= 0 && index < client.banners.length) client.banners[index] = { ...client.banners[index], image: name };
    else client.banners.push({ image: name });
  }
  client.banners = client.banners.slice(0, 3);
  writeJson(clientFile(folder), client);
  return { slug, banners: client.banners };
}

function featureAsset(root,{slug,id,type,data}) {
  const folder=folderOf(root,slug), client=readJson(clientFile(folder));
  if(!featureRules.validId(id) || !client.features.includes(id)) fail('Tính năng không có trong hồ sơ khách.');
  if(!IMAGE[type] || typeof data!=='string') fail('Cần ảnh PNG, JPG, WEBP hoặc SVG.');
  const content=Buffer.from(data,'base64');
  if(!content.length || content.length>5*1024*1024) fail('Ảnh cần dưới 5 MB.');
  const name=`assets/${id}-${crypto.randomBytes(8).toString('hex')}.${IMAGE[type]}`;
  fs.mkdirSync(path.join(folder,'assets'),{recursive:true});fs.writeFileSync(path.join(folder,name),content);
  return {path:name};
}
function setImage(root, { slug, kind, type, data }) {
  if (!['logo', 'banner'].includes(kind)) fail('Không rõ ảnh này dùng ở đâu.');
  const folder = folderOf(root, slug), client = readJson(clientFile(folder)), old = client.brand[kind];
  if (data === null) { delete client.brand[kind]; } else {
    if (!IMAGE[type] || typeof data !== 'string') fail('Cần ảnh PNG, JPG, WEBP hoặc SVG.');
    const content = Buffer.from(data, 'base64');
    if (!content.length || content.length > 5 * 1024 * 1024) fail('Ảnh cần dưới 5 MB.');
    const name = `assets/${kind}-${crypto.createHash('sha1').update(content).digest('hex').slice(0, 8)}.${IMAGE[type]}`;
    fs.mkdirSync(path.join(folder, 'assets'), { recursive: true });
    fs.writeFileSync(path.join(folder, name), content);
    client.brand[kind] = name;
  }
  if (kind === 'banner') delete client.brand.bannerAlt;
  // Chỉ dọn ảnh do chính màn này tải lên trước đó.
  if (old && old !== client.brand[kind] && /^assets\/(logo|banner)-[0-9a-f]{8}\.\w+$/.test(old)) fs.rmSync(path.join(folder, old), { force: true });
  writeJson(clientFile(folder), client);
  return { slug };
}

/* HAI ĐƯỜNG RA: thư mục riêng gửi khách, hoặc một phần trong thư viện proposal. */
function checked(root, slug) {
  const { source, result, hash } = build(root, slug);
  const report = engine(root).checkBundle(result, source);
  if (report.errors.length) fail('Còn lỗi cần xử lý trước.', 422, { issues: report.errors });
  return { source, result, hash, report, draft: result.list.filter(({ manifest }) => manifest.status !== 'approved').map(({ manifest }) => manifest.name) };
}
function exportClient(root, { slug }) {
  const folder = folderOf(root, slug), { result, hash, report, draft } = checked(root, slug);
  const dir = draft.length ? `${slug}-xem-thu` : slug;
  engine(root).writeOut(result.files, miniPath(root, 'dist', dir));
  writeStatus(folder, { exported: { at: new Date().toISOString(), dir, hash, draft: draft.length > 0 } });
  return { clicks: report.clicks, draft };
}
function toLibrary(root, { slug }) {
  const folder = folderOf(root, slug), { source, result, hash, draft } = checked(root, slug);
  if (draft.length) fail(`Tính năng còn Nháp, chưa đưa vào thư viện được: ${draft.join(', ')}.`);
  const last = readStatus(folder).library, module = last && library.listModules(root).find((item) => item.id === last.id);
  if (module && last.hash === hash && last.version === module.version) fail(`Thư viện đang có đúng bản này rồi (${module.id} · ${module.version}).`);
  const files = [...result.files].map(([name, content]) => ({ path: name, data: Buffer.from(content).toString('base64') }));
  const ready = checkPackage(root, module ? { id: module.id, files } : { type: 'MINIAPP', files });
  if (ready.errors.length) fail('Còn lỗi cần xử lý trước.', 422, { issues: ready.errors });
  const saved = saveModule(root, ready, module ? { name: module.name, description: module.description, tags: module.tags }
    : { name: `Mini App ${source.client.brand.name}`, description: `Mô phỏng Zalo Mini App: ${result.list.map(({ manifest }) => manifest.name).join(', ')}.`, tags: [] });
  writeStatus(folder, { library: { id: saved.id, version: saved.version, hash } });
  return { ...saved, updated: Boolean(module) };
}
function exportedFolder(root, { slug }) {
  const status = readStatus(folderOf(root, slug)).exported, target = status && miniPath(root, 'dist', status.dir);
  if (!target || !fs.existsSync(target)) fail('Chưa có bản xuất trên máy này. Hãy bấm Xuất bản gửi khách.', 404);
  return target;
}

function deleteClient(root, { slug }) {
  const folder = folderOf(root, slug);
  const trashBase = miniPath(root, 'clients', '_da-xoa');
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  let trashName = `${slug}-${stamp}`;
  for (let n = 2; fs.existsSync(path.join(trashBase, trashName)); n += 1) trashName = `${slug}-${stamp}-${n}`;
  const trashDir = path.join(trashBase, trashName);
  fs.mkdirSync(trashBase, { recursive: true });
  fs.renameSync(folder, trashDir);
  built.delete(slug);
  return { slug, deleted: true, trashedTo: trashDir };
}

module.exports = { featureAsset, listClients, listTemplates, previewTemplate, describe, create, save, deleteClient, setImage, uploadBanner, saveData, setDataImage, exportClient, toLibrary, exportedFolder, previewFile, previewFeature, listFeatures, stampOf };
