'use strict';
// Vòng đời gói tính năng: kiểm tra → xem thử → nhập Nháp → duyệt; khách tự chọn bản nâng cấp.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { createEngine } = require('../mini-app-builder/tools/build.cjs');
const rules = require('../mini-app-builder/tools/feature-store.cjs');
const { fail, readJson, writeJson } = require('./library.cjs');
const pending = new Map();
const trials = new Map();
const engine = (root) => createEngine(root);
const keyOf = (root) => typeof root === 'string' ? path.resolve(root) : root.workspace;
const ALLOWED = new Set(['feature.json', 'feature.js', 'screen.js', 'feature.css', 'styles.css', 'check.cjs', 'sample.json', 'data.sample.json']);
const resolveSample = (folder) => fs.existsSync(path.join(folder, 'data.sample.json')) ? path.join(folder, 'data.sample.json') : path.join(folder, 'sample.json');
function runCheck(input) {
  const system=typeof input.root==='string'?input.root:input.root.system;
  const result=spawnSync(process.execPath,[path.join(system,'mini-app-builder/tools/feature-check-worker.cjs')],{
    input:JSON.stringify(input),encoding:'utf8',timeout:15000,maxBuffer:2*1024*1024,
    env:{...process.env,ELECTRON_RUN_AS_NODE:'1'}
  });
  if(result.error || result.status!==0) return {errors:['Gói không hoàn tất kiểm tra trong giới hạn cho phép. Kiểm tra vòng lặp hoặc lỗi xử lý trong tính năng.']};
  try {return JSON.parse(result.stdout);} catch {return {errors:['Không đọc được kết quả kiểm tra gói.']};}
}
function initialize(root) { engine(root).store.initialize(); }
function validateManifest(manifest) {
  const errors = [];
  if(!manifest || typeof manifest!=='object' || Array.isArray(manifest)) return ['feature.json phải là một tờ khai dạng object.'];
  if (!rules.validId(manifest.id) || !rules.VERSION.test(manifest.version || '')) errors.push('Mã hoặc phiên bản phải đúng dạng, ví dụ qua-tang và 1.0.0.');
  if (typeof manifest.name !== 'string' || !manifest.name.trim()) errors.push('Thiếu tên tính năng.');
  for (const name of ['requires','uses','screens','slots','handles','listens','provides','opens','emits','words']) if (!Array.isArray(manifest[name]) || manifest[name].some((value) => typeof value !== 'string') || new Set(manifest[name]).size !== manifest[name].length) errors.push(`${name} phải là danh sách chữ, không trùng.`);
  if (manifest.replaces !== null && !rules.validId(manifest.replaces)) errors.push('replaces phải là mã tính năng hoặc null.');
  if (!manifest.engine || !rules.inRange(manifest.engine.min, manifest.engine) || (manifest.engine.maxExclusive && rules.compare(manifest.engine.min,manifest.engine.maxExclusive) >= 0)) errors.push('Khai báo engine cần min và có thể có maxExclusive, ví dụ 1.0.0 đến trước 2.0.0.');
  if (!manifest.options || typeof manifest.options !== 'object' || Array.isArray(manifest.options)) errors.push('options phải là một nhóm tùy chọn.');
  else for (const [key, rule] of Object.entries(manifest.options)) if (!rules.safeKey(key) || (!rule || !['string','text','number','boolean'].includes(rule.type))) errors.push(`Tùy chọn ${key} không hợp lệ.`);
  if (manifest.requiresVersions !== undefined) {
    if (!manifest.requiresVersions || typeof manifest.requiresVersions !== 'object' || Array.isArray(manifest.requiresVersions)) errors.push('requiresVersions không hợp lệ.');
    else for (const [id, range] of Object.entries(manifest.requiresVersions)) if (!manifest.requires?.includes(id) || !rules.inRange(range?.min, range)) errors.push(`Giới hạn phiên bản của ${id} không hợp lệ hoặc chưa khai trong requires.`);
  }
  errors.push(...rules.checkSchema(manifest.dataSchema));
  if (manifest.dataSchema?.type !== 'object') errors.push('dataSchema phải bắt đầu bằng nhóm dữ liệu object.');
  return errors;
}
function dispose(token) { const item = pending.get(token); if (item) fs.rmSync(item.folder, {recursive:true,force:true}); pending.delete(token); }
function checked(root, input) {
  for (const [token, item] of pending) if (Date.now() - item.created > 1800000) dispose(token);
  if(pending.size>=20) dispose(pending.keys().next().value);
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'cnv-feature-'));
  try {
    const names = new Set(); let size = 0;
    if (!Array.isArray(input.files) || !input.files.length || input.files.length > 5) fail('Gói cần từ 1 đến 5 file chuẩn.');
    for (const item of input.files) {
      if (!ALLOWED.has(item.path) || names.has(item.path) || typeof item.data !== 'string' || !/^[A-Za-z0-9+/]*={0,2}$/.test(item.data) || item.data.length % 4) fail(`File không hợp lệ: ${item.path}.`);
      names.add(item.path); const content = Buffer.from(item.data,'base64'); size += content.length;
      if (size > 2 * 1024 * 1024) fail('Gói tính năng vượt 2 MB.');
      fs.writeFileSync(path.join(folder,item.path), content);
    }
    if (!names.has('feature.json')) fail('Thiếu feature.json.');
    if (!names.has('screen.js') && !names.has('feature.js')) fail('Thiếu screen.js (hoặc feature.js).');
    if (names.has('screen.js') && names.has('feature.js')) fail('Chỉ dùng một trong hai file: screen.js hoặc feature.js.');
    if (!names.has('data.sample.json') && !names.has('sample.json')) fail('Thiếu data.sample.json (hoặc sample.json).');
    if (names.has('data.sample.json') && names.has('sample.json')) fail('Chỉ dùng một trong hai file: data.sample.json hoặc sample.json.');
    if (names.has('styles.css') && names.has('feature.css')) fail('Chỉ dùng một trong hai file: styles.css hoặc feature.css.');
    const manifest = readJson(path.join(folder,'feature.json'));
    let errors = validateManifest(manifest);
    const runtime = engine(root);
    if (input.id && input.id !== manifest.id) errors.push('Bản cập nhật phải giữ nguyên mã tính năng.');
    if (runtime.store.ids().includes(manifest.id) && rules.VERSION.test(manifest.version || '')) {
      const current = runtime.loadFeature(manifest.id).manifest;
      if (!input.id) errors.push('Mã này đã có. Chọn Cập nhật bản mới trên thẻ tính năng.');
      if (rules.compare(manifest.version,current.version) <= 0) errors.push(`Phiên bản mới phải lớn hơn ${current.version}.`);
      if (runtime.store.versions(manifest.id).some((item) => item.version === manifest.version)) errors.push('Phiên bản đã tồn tại, không được ghi đè.');
    } else if (input.id) errors.push('Không tìm thấy tính năng cần cập nhật.');
    if (!errors.length) {
      const feature = runtime.loadFeature(manifest.id,folder);
      errors.push(...rules.validate(manifest.dataSchema, readJson(resolveSample(folder))));
      if (!rules.inRange(runtime.store.contract.version,manifest.engine)) errors.push(`Gói cần lõi khác. Lõi hiện tại ${runtime.store.contract.version}; cần cập nhật hệ thống trước.`);
      if (!errors.length) errors.push(...runCheck({root,mode:'feature',id:feature.id,folder:feature.folder}).errors);
    }
    if (errors.length) { fs.rmSync(folder,{recursive:true,force:true}); return {errors:[...new Set(errors)]}; }
    const token = crypto.randomBytes(16).toString('hex');
    pending.set(token,{folder,root:keyOf(root),id:input.id,manifest,created:Date.now()});
    return {errors:[], token, manifest, preview:`/feature-import/${token}/index.html`};
  } catch(error) { fs.rmSync(folder,{recursive:true,force:true}); if (error.status) throw error; return {errors:[error.message]}; }
}
function getPending(root, token) {
  const item = pending.get(token);
  if (!item || item.root !== keyOf(root) || Date.now()-item.created > 1800000) fail('Gói xem thử đã hết hạn. Hãy chọn lại thư mục.',409);
  return item;
}
function sampleBundle(runtime, feature) {
  const selected = new Map();
  function add(value) { if(selected.has(value.id)) return; selected.set(value.id,value); for(const need of value.manifest.requires || []) add(runtime.loadFeature(need)); }
  add(feature);
  const list = [...selected.values()]; return runtime.bundle(runtime.sampleClient(list),list);
}
function previewPending(root, token, name) {
  const trial=trials.get(token);
  if(trial && trial.root===keyOf(root) && Date.now()-trial.created<1800000) return trial.files.get(name) ?? null;
  const item = getPending(root,token), runtime = engine(root);
  return sampleBundle(runtime,runtime.loadFeature(item.manifest.id,item.folder)).files.get(name) ?? null;
}
function save(root, {token}) {
  const item = getPending(root,token), runtime = engine(root), store = runtime.store;
  store.initialize(); // Freeze every existing customer's old version before head is changed.
  const target = store.folder(item.manifest.id);
  if (fs.existsSync(target)) {
    if (!item.id || rules.compare(item.manifest.version,runtime.loadFeature(item.manifest.id).manifest.version) <= 0) fail('Thư viện đã thay đổi. Hãy kiểm tra lại gói.',409);
  } else if (item.id) fail('Tính năng cần cập nhật không còn trong thư viện.',409);
  const staged = fs.mkdtempSync(path.join(store.home,'.incoming-'));
  const old = path.join(staged,'previous');
  const incoming = path.join(staged,'new');
  fs.cpSync(item.folder,incoming,{recursive:true});
  writeJson(path.join(incoming,'feature.json'),{...item.manifest,status:'draft'});
  try {
    if (fs.existsSync(target)) fs.renameSync(target,old);
    try { fs.renameSync(incoming,target); store.preserve(item.manifest.id); }
    catch(error) { fs.rmSync(target,{recursive:true,force:true}); if(fs.existsSync(old)) fs.renameSync(old,target); throw error; }
  } finally { fs.rmSync(staged,{recursive:true,force:true}); }
  dispose(token);
  return {id:item.manifest.id,version:item.manifest.version};
}
function check(root,{id,version}) {
  const runtime=engine(root);
  if(!rules.validId(id) || (version!==undefined && !rules.VERSION.test(version))) fail('Mã hoặc phiên bản không hợp lệ.');
  let folder;
  try {folder=runtime.store.folder(id,version);} catch(error) {fail(error.message,404);}
  return runCheck({root,mode:'feature',id,folder});
}
function approve(root,{id,version}) {
  const errors=check(root,{id,version}).errors;
  const runtime=engine(root),folder=runtime.store.folder(id,version),feature=runtime.loadFeature(id,folder);
  if(errors.length) fail('Tính năng chưa đạt kiểm tra.',422,{issues:errors});
  writeJson(path.join(folder,'feature.json'),{...feature.manifest,status:'approved'});
  const head = runtime.store.folder(id), manifest = readJson(path.join(head,'feature.json'));
  if(manifest.version===version && head!==folder) writeJson(path.join(head,'feature.json'),{...manifest,status:'approved'});
  return {id,version};
}
function versions(root,id) {
  if(!rules.validId(id) || !engine(root).store.ids().includes(id)) fail('Không tìm thấy tính năng.',404);
  return engine(root).store.versions(id).map((item)=>({id,version:item.version,name:item.name,approved:item.status==='approved',engine:item.engine || {min:'1.0.0',maxExclusive:'2.0.0'},dataSchema:item.dataSchema || null}));
}
function customer(root,slug) {
  if(!/^[a-z0-9-]+$/.test(slug || '')) fail('Không tìm thấy khách.',404);
  const runtime = engine(root), source=runtime.loadClient(slug);
  return {runtime,source};
}
function change(root,input,{rollback=false,apply=true}={}) {
  const {runtime,source}=customer(root,input.slug), {id}=input;
  if(!source.client.features.includes(id)) fail('Hãy bật tính năng này trước.');
  const lockFile=path.join(source.folder,'features.lock.json'), lock=readJson(lockFile);
  const historyFile=path.join(source.folder,'feature-history.json');
  const history=fs.existsSync(historyFile)?readJson(historyFile):{};
  const previous=(history[id] || []).at(-1);
  if(rollback && !previous) fail('Chưa có bản trước để quay lại.');
  if(input.expectedVersion && input.expectedVersion!==source.featureVersions[id]) fail('Phiên bản của khách đã thay đổi. Mở lại hộp chọn phiên bản.',409);
  const version=rollback?previous.version:input.version;
  const feature=runtime.loadFeature(id,runtime.store.folder(id,version));
  if(!rollback && source.featureVersions[id]===version) fail('Khách đang dùng phiên bản này.');
  const data=rollback?previous.data:(input.data===undefined?source.data[id]:input.data);
  const next={...source,client:structuredClone(source.client),data:{...source.data,[id]:data},featureVersions:{...source.featureVersions,[id]:version}};
  if(rollback) {
    next.client.options={...next.client.options};
    if(previous.hadOptions) next.client.options[id]=previous.options; else delete next.client.options[id];
    if(!Object.keys(next.client.options).length && previous.hadOptionsGroup===false) delete next.client.options;
  }
  const result=runtime.bundle(next), report=runCheck({root,mode:'bundle',source:next});
  if(report.errors.length) fail('Bản này chưa ghép được với dữ liệu và tính năng của khách.',422,{issues:report.errors, dataSchema:feature.manifest.dataSchema || null});
  if(!apply) {
    for(const [token,trial] of trials) if(Date.now()-trial.created>1800000) trials.delete(token);
    const token=crypto.randomBytes(16).toString('hex'); trials.set(token,{root:keyOf(root),files:result.files,created:Date.now()});
    return {version,errors:[],clicks:report.clicks,pages:report.pages,preview:`/feature-import/${token}/index.html`};
  }
  const snapshot={version:source.featureVersions[id],data:source.data[id],options:source.client.options?.[id] || {},hadOptions:Object.hasOwn(source.client.options || {},id),hadOptionsGroup:source.client.options!==undefined,at:new Date().toISOString()};
  const nextHistory={...history,[id]:rollback?(history[id] || []).slice(0,-1):[...(history[id] || []),snapshot]};
  const dataFile=path.join(source.folder,'data',`${id}.json`), clientFile=path.join(source.folder,'client.json');
  const oldFiles=new Map([lockFile,historyFile,dataFile,clientFile].map((file)=>[file,fs.existsSync(file)?fs.readFileSync(file):null]));
  const journal=path.join(source.folder,'feature-change.pending.json');
  writeJson(journal,{format:1,files:[...oldFiles].map(([file,content])=>({name:path.relative(source.folder,file).split(path.sep).join('/'),data:content===null?null:content.toString('base64')}))});
  // The journal also restores the original state after a process/power interruption.
  try {
    writeJson(historyFile,nextHistory);
    writeJson(dataFile,data);
    writeJson(clientFile,next.client);
    writeJson(lockFile,{...lock,versions:next.featureVersions});
    fs.rmSync(journal);
  } catch(error) { runtime.store.recover(source.folder); throw error; }
  return {id,version,clicks:report.clicks};
}
function starterBundle(root, input = {}) {
  const runtime = engine(root);
  const contract = runtime.store.contract;
  const id = String(input.id || 'tinh-nang-moi').trim().toLowerCase();
  if (!rules.validId(id)) fail('Mã tính năng phải dùng dạng kebab-case (chữ thường không dấu, số, gạch ngang), ví dụ: lucky-wheel.');
  if (contract.reservedIds?.includes(id)) fail(`Mã "${id}" đã dành riêng cho lõi hệ thống.`);
  const name = String(input.name || 'Tính năng mới').trim().slice(0, 80);
  if (!name) fail('Hãy nhập tên hiển thị của tính năng.');

  const parseList = (raw, fallback) => {
    if (Array.isArray(raw)) return raw.map((item) => String(item).trim()).filter(Boolean);
    if (typeof raw === 'string' && raw.trim()) return raw.split(',').map((item) => item.trim()).filter(Boolean);
    return fallback;
  };
  const slots = [...new Set(parseList(input.slots, ['home.shortcut', 'home.block']))];
  const requires = [...new Set(parseList(input.requires, []))];
  const knownFeatures = runtime.store.ids();
  for (const need of requires) {
    if (!knownFeatures.includes(need)) fail(`Tính năng phụ thuộc "${need}" không có trong thư viện.`);
  }
  const openSlots = new Set(contract.opens || []);
  for (const slot of slots) {
    if (!openSlots.has(slot)) fail(`Chỗ gắn "${slot}" chưa được lõi hỗ trợ. Các chỗ gắn chuẩn: ${[...openSlots].join(', ')}.`);
  }

  const prefix = `${id}-`;
  const manifest = {
    id,
    name,
    icon: 'star',
    version: '1.0.0',
    status: 'draft',
    engine: { min: '1.0.0', maxExclusive: '2.0.0' },
    requires,
    uses: [],
    replaces: null,
    options: {},
    screens: [id],
    slots,
    opens: [],
    handles: [],
    provides: [],
    emits: [],
    listens: [],
    words: [name],
    dataSchema: {
      type: 'object',
      title: `Nội dung ${name}`,
      required: ['title', 'items'],
      properties: {
        title: { type: 'string', title: 'Tiêu đề chương trình', minLength: 1, maxLength: 120 },
        items: {
          type: 'array',
          title: 'Danh sách mục',
          minItems: 1,
          maxItems: 30,
          items: {
            type: 'object',
            required: ['id', 'title', 'description'],
            properties: {
              id: { type: 'string', title: 'Mã mục', minLength: 1, maxLength: 60 },
              title: { type: 'string', title: 'Tiêu đề', minLength: 1, maxLength: 120 },
              description: { type: 'string', title: 'Mô tả ngắn', format: 'textarea', maxLength: 400 },
              image: { type: 'string', title: 'Ảnh minh họa', format: 'image' }
            }
          }
        }
      }
    },
    panel: {
      intro: `${name} ngay trên Zalo Mini App của {brand}.`,
      purpose: `Tăng tương tác và trải nghiệm khách hàng cho {brand}.`,
      steps: `Mở ${name} từ Trang chủ và chọn từng mục để xem chi tiết.`,
      subs: []
    }
  };

  const slotLines = slots.map((slot) => {
    if (slot === 'home.shortcut') return `    'home.shortcut': () => ({ icon: 'star', label: ${JSON.stringify(name)}, action: '${id}:open', order: 40 })`;
    if (slot === 'home.block') return `    'home.block': () => ({ order: 40, html: \`<section class="${prefix}block"><div class="sec"><b>\${esc(data().title)}</b><button type="button" \${act('${id}:open')}>Xem tất cả \${icon('chev', 12, 2)}</button></div><div class="${prefix}grid">\${(data().items || []).slice(0, 2).map((item) => \`<button type="button" class="${prefix}card" \${act('${id}:select', item.id)}><b>\${esc(item.title)}</b><span>\${esc(item.description)}</span></button>\`).join('')}</div></section>\` })`;
    if (slot === 'tab') return `    tab: () => ({ icon: 'star', label: ${JSON.stringify(name)}, screen: '${id}', action: '${id}:open' })`;
    if (slot === 'account.summary') return `    'account.summary': () => ({ order: 40, html: \`<button type="button" class="mrow" \${act('${id}:open')}><span class="gi">\${icon('star', 20, 1.6)}</span><span class="lb">\${esc(${JSON.stringify(name)})}</span>\${chevron()}</button>\` })`;
    if (slot === 'account.row') return `    'account.row': () => ({ icon: 'star', label: ${JSON.stringify(name)}, action: '${id}:open', order: 40 })`;
    if (slot === 'header.action') return `    'header.action': () => ({ order: 40, html: \`<button type="button" class="hbtn" \${act('${id}:open')} aria-label="\${esc(${JSON.stringify(name)})}">\${icon('star', 20, 1.8)}</button>\` })`;
    if (slot === 'register.benefit') return `    'register.benefit': () => ({ order: 40, text: ${JSON.stringify(name)} })`;
    return '';
  }).filter(Boolean).join(',\n');

  const screenJs = `const { esc, icon, act, chevron } = SAB.ui;
const ID = ${JSON.stringify(id)};
const data = () => SAB.data(ID) || { title: ${JSON.stringify(name)}, items: [] };

SAB.feature(ID, {
  initial: () => ({ selected: null }),
  slots: {
${slotLines}
  },
  screens: {
    [ID]() {
      const content = data();
      const items = content.items || [];
      const my = SAB.my(ID);
      const active = items.find((item) => item.id === my.selected) || null;
      return {
        title: content.title || ${JSON.stringify(name)},
        body: \`<section class="${prefix}hero"><h2>\${esc(content.title || ${JSON.stringify(name)})}</h2><p>\${esc(SAB.client.brand.name)}</p></section>
          \${active ? \`<section class="${prefix}active"><b>\${esc(active.title)}</b><p>\${esc(active.description)}</p></section>\` : ''}
          <div class="${prefix}list">\${items.map((item) => \`<button type="button" class="${prefix}item" aria-pressed="\${my.selected === item.id}" \${act('${id}:select', item.id)}>
            \${item.image ? \`<img class="${prefix}img" src="\${esc(item.image)}" alt="\${esc(item.title)}">\` : \`<span class="${prefix}ic">\${icon('star', 20, 1.8)}</span>\`}
            <span class="${prefix}body"><b>\${esc(item.title)}</b><small>\${esc(item.description)}</small></span>
            \${chevron()}
          </button>\`).join('')}</div>\`
      };
    }
  },
  actions: {
    open() { SAB.root(ID); },
    select(itemId) {
      SAB.my(ID).selected = itemId;
      SAB.root(ID);
      const found = (data().items || []).find((item) => item.id === itemId);
      if (found) SAB.toast(\`Đã chọn: \${found.title}\`);
    }
  }
});
`;

  const sampleData = {
    title: `${name} mẫu`,
    items: [
      { id: `${id}-01`, title: 'Mục trải nghiệm 1', description: 'Mô tả ngắn gọn cho mục đầu tiên.', image: '' },
      { id: `${id}-02`, title: 'Mục trải nghiệm 2', description: 'Mô tả ngắn gọn cho mục thứ hai.', image: '' }
    ]
  };

  const stylesCss = `/* Đồng bộ tự động màu, nền, bo góc và phông chữ theo hồ sơ khách */
.${prefix}block { margin: 12px 0; font-family: var(--font); }
.${prefix}grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 6px 12px; }
.${prefix}card { display: flex; flex-direction: column; gap: 4px; padding: 12px; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; text-align: left; }
.${prefix}card b { color: var(--ink); font-size: var(--fs-m); }
.${prefix}card span { color: var(--muted); font-size: var(--fs-s); }
.${prefix}hero { margin: 12px; padding: 18px 16px; border-radius: var(--radius); background: var(--brand); color: var(--on-brand); }
.${prefix}hero h2 { font-size: var(--fs-xl); font-weight: 700; }
.${prefix}hero p { margin-top: 4px; font-size: var(--fs-s); opacity: .9; }
.${prefix}active { margin: 0 12px 10px; padding: 12px 14px; border: 1px solid var(--brand); border-radius: var(--radius); background: var(--soft); color: var(--brand-text); }
.${prefix}active p { margin-top: 4px; color: var(--ink); font-size: var(--fs-s); }
.${prefix}list { display: flex; flex-direction: column; gap: 8px; padding: 0 12px 12px; background: var(--bg); }
.${prefix}item { display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; text-align: left; }
.${prefix}item[aria-pressed="true"] { border-color: var(--brand); background: var(--soft); }
.${prefix}ic { display: grid; flex: none; place-items: center; width: 40px; height: 40px; border-radius: var(--radius); background: var(--soft); color: var(--brand-text); }
.${prefix}img { flex: none; width: 44px; height: 44px; border-radius: var(--radius); object-fit: cover; }
.${prefix}body { flex: 1; min-width: 0; }
.${prefix}body b { display: block; color: var(--ink); font-size: var(--fs-m); }
.${prefix}body small { display: block; margin-top: 2px; color: var(--muted); font-size: var(--fs-s); }
`;

  const guide = [
    `HƯỚNG DẪN TÙY BIẾN TÍNH NĂNG "${name}" (${id}) BẰNG AI`,
    '================================================================',
    '',
    'Thư mục gói tính năng gồm đúng 4 file chuẩn:',
    '1. feature.json     — Tờ khai tính năng, slots và dataSchema (Builder tự sinh form nhập liệu).',
    '2. screen.js        — Mã giao diện & hành vi đăng ký qua SAB.feature(id, { ... }).',
    '3. data.sample.json — Dữ liệu mẫu hợp lệ với dataSchema để xem trước ngay.',
    '4. styles.css       — CSS riêng, hệ thống tự bọc ".mini .sab" để không ảnh hưởng khung ngoài.',
    '',
    'QUY TẮC BẮT BUỘC KHI NHỜ AI CHỈNH SỬA:',
    '- KHÔNG hard-code màu sắc/font/bo góc/tên khách. Dùng CSS tokens chuẩn:',
    '  --brand, --on-brand, --brand-text, --soft, --bg, --radius, --font, --ink, --muted, --line.',
    `- Mọi class CSS nên bắt đầu bằng tiền tố ".${prefix}" để không trùng tính năng khác.`,
    '- KHÔNG dùng fetch, XMLHttpRequest, localStorage, sessionStorage, document, import(), https:// hay onclick=.',
    '- Mọi nút <button> phải có type="button" và gắn SAB.ui.act(\'<id>:<action>\', value).',
    '- Tương tác với tính năng khác qua lõi SAB: SAB.read("products"), SAB.can("cart.add"), SAB.do("cart.add", ...), SAB.needMember(...).',
    '- Không bao giờ hiển thị chữ "undefined", "null", "NaN" hoặc giá "0đ".',
    '',
    'SAU KHI SỬA XONG:',
    '- Kiểm tra nhanh bằng lệnh: node mini-app-builder/tools/sab.cjs check-feature ' + id,
    '- Hoặc bấm "+ Nạp tính năng mới" trong Thư viện tính năng của Proposal Builder và chọn thư mục chứa 4 file này.'
  ].join('\n');

  return {
    id,
    name,
    files: [
      { path: 'feature.json', content: `${JSON.stringify(manifest, null, 2)}\n` },
      { path: 'screen.js', content: screenJs },
      { path: 'data.sample.json', content: `${JSON.stringify(sampleData, null, 2)}\n` },
      { path: 'styles.css', content: stylesCss }
    ],
    guide
  };
}

module.exports={initialize,checked,save,approve,check,versions,previewPending,change,validateManifest,starterBundle};
