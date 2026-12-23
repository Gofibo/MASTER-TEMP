'use strict';
// TẠO GÓI: ghép lõi, khung và các tính năng đang bật của một khách thành thư mục hoàn chỉnh.
const fs = require('node:fs');
const path = require('node:path');

const workspace = require('../../proposal-builder/workspace.cjs');
const featureStore = require('./feature-store.cjs');
const vm = require('node:vm');

function createEngine(context = workspace.fromEnvironment(path.resolve(__dirname, '../..'))) {
  const REPO = typeof context === 'string' ? context : context.system;
  const HOME = path.join(REPO, 'mini-app-builder');
  const store = featureStore.createStore(context);
  const location = (...parts) => workspace.file(context, 'mini-app-builder', ...parts);
  const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
  const read = (...parts) => fs.readFileSync(path.join(HOME, ...parts), 'utf8');

  const DEFAULT_MEMBER = { name: 'Minh Anh', phone: '0931310xxx', birth: '2000-07-28', gender: 'Nữ', email: '' };

  // Đọc bộ icon từ thư mục visual/icons/ (nếu có), dùng core/icons.js làm dự phòng.
  function loadIcons() {
    const fallbackSrc = read('core', 'icons.js');
    const icons = {};
    for (const match of fallbackSrc.matchAll(/^\s*([a-zA-Z0-9_-]+):'([^']+)'/gm)) icons[match[1]] = match[2];
    const dirs = [...new Set([path.join(HOME, 'visual', 'icons'), location('visual', 'icons')])];
    for (const dir of dirs) {
      if (!fs.existsSync(dir)) continue;
      for (const file of fs.readdirSync(dir).filter((name) => name.endsWith('.svg')).sort()) {
        const name = file.slice(0, -4);
        if (!/^[a-zA-Z0-9_-]+$/.test(name)) continue;
        const raw = fs.readFileSync(path.join(dir, file), 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
        const match = raw.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
        if (match && match[1].trim()) icons[name] = match[1].trim();
      }
    }
    return icons;
  }

  // ---- Tính năng ----
  const FEATURES = location('features');
  const CLIENTS = location('clients');
  // Khu 3: hồ sơ demo dùng để phát triển tính năng và chạy kiểm thử. Khu clients/ là khách thật, kiểm thử lõi không quét.
  const DEMOS = path.join(HOME, 'demo');
  const DIST = location('dist');
  function resolveFeatureFile(folder, primary, legacy) {
    const first = path.join(folder, primary);
    if (fs.existsSync(first)) return first;
    const second = path.join(folder, legacy);
    if (fs.existsSync(second)) return second;
    return null;
  }
  function loadFeature(id, folder = store.folder(id)) {
    if (!/^[a-z][a-z0-9-]*$/.test(id) || !fs.existsSync(path.join(folder, 'feature.json'))) throw new Error(`Thư viện chưa có tính năng "${id}".`);
    const manifest = readJson(path.join(folder, 'feature.json'));
    if (manifest.id !== id) throw new Error(`Tờ khai của "${id}" ghi sai mã: ${manifest.id}.`);
    const jsFile = resolveFeatureFile(folder, 'screen.js', 'feature.js');
    if (!jsFile) throw new Error(`Tính năng "${id}" thiếu screen.js (hoặc feature.js).`);
    const cssFile = resolveFeatureFile(folder, 'styles.css', 'feature.css');
    const sampleFile = resolveFeatureFile(folder, 'data.sample.json', 'sample.json');
    return { id, folder, manifest, js: fs.readFileSync(jsFile, 'utf8'), css: cssFile ? fs.readFileSync(cssFile, 'utf8') : '', sampleFile,
      check(data, info) {
        const errors = featureStore.validate(manifest.dataSchema, data);
        if (errors.length) return { errors, warnings: [] };
        if (!fs.existsSync(path.join(folder, 'check.cjs'))) return { errors: [], warnings: [] };
        const code = fs.readFileSync(path.join(folder, 'check.cjs'), 'utf8');
        const sandbox = vm.createContext({ dataText:JSON.stringify(data), infoText:JSON.stringify({...info,on:[...info.on]}) }, { codeGeneration: { strings: false, wasm: false } });
        const setup="const module={exports:{}};const data=JSON.parse(dataText);const info=JSON.parse(infoText);info.on=new Set(info.on);\n";
        const result = JSON.parse(new vm.Script(setup+code + '\n;JSON.stringify(module.exports(data, info))').runInContext(sandbox, { timeout: 1000 }));
        if (!Array.isArray(result?.errors) || !Array.isArray(result?.warnings)) throw new Error(`${id}: check.cjs phải trả về errors và warnings.`);
        return { errors: [...result.errors], warnings: [...result.warnings] };
      } };
  }
  const listFeatures = () => store.ids();

  // Tính năng thiếu thứ nó cần thì tự tắt theo, có ghi lại lý do.
  function resolve(features) {
    const on = new Map(features.map((feature) => [feature.id, feature])), dropped = [];
    for (let changed = true; changed;) {
      changed = false;
      for (const [id, { manifest }] of on) {
        const missing = (manifest.requires || []).find((need) => !on.has(need));
        if (!missing) continue;
        on.delete(id); dropped.push({ id, missing }); changed = true;
      }
    }
    return { list: [...on.values()], dropped };
  }

  // ---- Màu: chữ trên nền nhấn và chữ nhấn trên nền trắng luôn đọc được (tối thiểu 4,5:1) ----
  const rgb = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
  const hex = (color) => `#${color.map((part) => Math.round(part).toString(16).padStart(2, '0')).join('')}`;
  const mix = (a, b, share) => a.map((part, index) => Math.round(part + (b[index] - part) * share));
  const light = (color) => { const [r, g, b] = color.map((part) => { const value = part / 255; return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const contrast = (a, b) => { const [low, high] = [light(a), light(b)].sort((x, y) => x - y); return (high + .05) / (low + .05); };
  const CORNERS = { sharp: [2, 4, 6], soft: [8, 12, 16], round: [14, 20, 24] };

  function themeOf(client) {
    const theme = client.theme || {};
    for (const name of ['brand', 'soft', 'background']) if (theme[name] && !/^#[0-9a-f]{6}$/i.test(theme[name])) throw new Error(`Màu "${name}" phải ở dạng #RRGGBB.`);
    const brand = rgb(theme.brand || '#2f5d50'), white = [255, 255, 255], ink = [17, 17, 17];
    const soft = theme.soft ? rgb(theme.soft) : mix(brand, white, .9);
    let text = brand;
    for (let share = .05; share <= 1 && Math.min(contrast(text, white), contrast(text, soft)) < 4.5; share += .05) text = mix(brand, [0, 0, 0], share);
    const corners = CORNERS[theme.corners || 'soft'];
    if (!corners) throw new Error('Kiểu bo góc chỉ nhận sharp, soft hoặc round.');
    return { brand: hex(brand), onBrand: contrast(brand, white) >= 4.5 ? '#ffffff' : hex(contrast(brand, ink) > contrast(brand, white) ? ink : white),
      brandText: hex(text), soft: hex(soft), screen: theme.background || '#f4f5f6', font: theme.font || "'Be Vietnam Pro', Arial, sans-serif", corners };
  }
  const themeCss = (theme) => `.mini .sab { --brand:${theme.brand}; --on-brand:${theme.onBrand}; --brand-text:${theme.brandText}; --soft:${theme.soft}; --screen:${theme.screen}; --bg:var(--screen); --app-font:${theme.font}; --font:var(--app-font); --ink:#111; --muted:#5f5f5f; --line:#e6e6e6; --fs-xs:11px; --fs-s:12px; --fs-m:14px; --fs-l:16px; --fs-xl:19px; --r-s:${theme.corners[0]}px; --r-m:${theme.corners[1]}px; --r-l:${theme.corners[2]}px; --radius:var(--r-m); }\n`;

  // Thêm ".mini .sab" trước mọi bộ chọn, nhờ vậy CSS của tính năng không lọt ra khung bên ngoài.
  function scopeCss(css) {
    const splitSelectors = (text) => { const parts = ['']; let depth = 0; for (const char of text) { if (char === '(') depth++; if (char === ')') depth--; if (char === ',' && !depth) parts.push(''); else parts[parts.length - 1] += char; } return parts; };
    const walk = (text) => {
      let out = '', at = 0;
      while (at < text.length) {
        const open = text.indexOf('{', at);
        if (open < 0) return out + text.slice(at);
        let depth = 1, end = open + 1;
        for (; end < text.length && depth; end++) depth += text[end] === '{' ? 1 : text[end] === '}' ? -1 : 0;
        const head = text.slice(at, open).trim(), body = text.slice(open + 1, end - 1);
        if (head.startsWith('@keyframes')) out += `${head} {${body}}\n`;
        else if (head.startsWith('@')) out += `${head} {\n${walk(body)}}\n`;
        else out += `${splitSelectors(head).map((part) => part.trim() === '&' ? '.mini .sab' : `.mini .sab ${part.trim()}`).join(', ')} {${body}}\n`;
        at = end;
      }
      return out;
    };
    return walk(css.replace(/\/\*[\s\S]*?\*\//g, '')).trim() + '\n';
  }

  // ---- Hồ sơ khách ----
  function loadClient(slug, { only, brand, demo = false } = {}) {
    const folder = path.join(demo ? DEMOS : CLIENTS, slug);
    if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(path.join(folder, 'client.json'))) throw new Error(`Chưa có hồ sơ khách "${slug}".`);
    if (!demo) store.recover(folder);
    const client = readJson(path.join(folder, 'client.json'));
    if (only) client.features = only;
    if (brand) client.theme = { ...client.theme, brand, soft: undefined };
    const data = {};
    for (const id of client.features) {
      const file = path.join(folder, 'data', `${id}.json`);
      if (fs.existsSync(file)) data[id] = readJson(file);
    }
    // Hồ sơ demo luôn dùng bản mới nhất của tính năng, không ghim phiên bản và không ghi gì vào thư mục demo.
    const featureVersions = demo ? {} : store.lock(folder, client).versions;
    return { slug, folder, client, data, featureVersions };
  }

  const assetsIn = (value, found = new Set()) => {
    if (typeof value === 'string') { if (value.startsWith('assets/')) found.add(value); } else if (value && typeof value === 'object') Object.values(value).forEach((part) => assetsIn(part, found));
    return found;
  };
  const embed = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

  const prune = (value, on) => Array.isArray(value) ? value.filter((part) => !part?.needs || on.has(part.needs)).map((part) => prune(part, on))
    : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, part]) => [key, prune(part, on)])) : value;

  // Trả về các file của gói trong bộ nhớ, chưa ghi xuống máy.
  function bundle({ folder, client, data, featureVersions = {} }, features = client.features.map((id) => loadFeature(id, store.folder(id, featureVersions[id])))) {
    const { list, dropped } = resolve(features);
    const catalog = listFeatures().map((id) => loadFeature(id));
    const errors = featureStore.graphIssues(list, store.contract, [...catalog.filter((feature) => !list.some((selected) => selected.id === feature.id)), ...list]), warnings = [...(client.needsConfirm || []).map((note) => `Cần xác nhận: ${note}`)];
    for (const { id, missing } of dropped) warnings.push(`Đã tắt thêm "${id}" vì "${missing}" đang tắt.`);
    if (!client.brand?.name) errors.push('Hồ sơ khách thiếu tên thương hiệu.');
    const effectiveMember = { ...DEFAULT_MEMBER, ...(client.member?.birth && !['2000-01-15', '1994-12-06'].includes(client.member.birth) ? { birth: client.member.birth } : {}) };
    const effectiveClient = { ...client, member: effectiveMember };

    // Nội dung ghi "needs": "offers" chỉ giữ lại khi tính năng đó đang bật.
    const on = new Set(list.map(({ id }) => id));
    data = prune(data, on);

    const handled = new Map();
    for (const feature of list) {
      const { id, manifest, check } = feature;
      if (manifest.replaces && list.some((other) => other.id === manifest.replaces)) errors.push(`"${id}" thay cho "${manifest.replaces}", chỉ bật một trong hai.`);
      for (const intent of manifest.handles || []) { if (handled.has(intent)) errors.push(`"${id}" và "${handled.get(intent)}" cùng nhận việc "${intent}".`); handled.set(intent, id); }
      const result = check(data[id], { client: effectiveClient, data, on });
      errors.push(...result.errors.map((text) => `${manifest.name}: ${text}`));
      warnings.push(...result.warnings.map((text) => `${manifest.name}: ${text}`));
      if (manifest.status !== 'approved') warnings.push(`${manifest.name}: tính năng đang ở trạng thái Nháp.`);
    }

    const manifests = Object.fromEntries(list.map(({ id, manifest }) => [id, { name: manifest.name, icon: manifest.icon, panel: manifest.panel, options: manifest.options }]));
    const usedData = Object.fromEntries(list.filter(({ id }) => data[id]).map(({ id }) => [id, data[id]]));
    const { needsConfirm = [], theme: _, features: __, ...publicClient } = effectiveClient;
    const theme = themeOf(client);
    const frame = (name) => { const own = path.join(folder, 'frame', name); return fs.existsSync(own) ? fs.readFileSync(own, 'utf8') : read('frame', name); };
    const fonts = fs.readFileSync(path.join(REPO, 'master/visual/fonts.css'), 'utf8').replaceAll('../assets/fonts/', 'fonts/');

    const files = new Map();
    // Gói xem riêng không có proposal bao ngoài, nên logo khách điền sẵn ở góc trang.
    const safe = (text) => String(text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'), name = safe(client.brand.name);
    files.set('index.html', frame('index.html').replaceAll('{{name}}', () => name).replace('{{logo}}', () => client.brand.logo ? `<img src="${safe(client.brand.logo)}" alt="${name}">` : `<strong>${name}</strong>`));
    files.set('mini-app.css', fonts + frame('mini-app.css'));
    files.set('mini-app.js', frame('mini-app.js'));
    files.set('client.css', themeCss(theme) + scopeCss(read('core', 'base.css')) + list.map(({ css }) => scopeCss(css)).join(''));
    files.set('demo.js', [
      "(() => {\n'use strict';",
      `const CLIENT = ${embed({ ...publicClient, needsConfirm: needsConfirm.map((note) => note.split(':')[0]) })};`,
      `const DATA = ${embed(usedData)};`, `const MANIFESTS = ${embed(manifests)};`, `const THEME = ${embed(theme)};`,
      `const ICONS = ${embed(loadIcons())};`, read('core', 'core.js'), read('core', 'screens.js'),
      ...list.map(({ js }) => `(() => {\n${js}})();`), read('core', 'end.js'), '})();\n'
    ].join('\n'));
    for (const name of ['mini-app.css', 'client.css', 'demo.js', 'mini-app.js']) if (!files.get('index.html').includes(`"${name}"`)) errors.push(`Trang khung chưa gọi ${name}.`);
    for (const name of fonts.matchAll(/url\('fonts\/([^']+)'\)/g)) files.set(`fonts/${name[1]}`, fs.readFileSync(path.join(REPO, 'master/assets/fonts', name[1])));
    for (const asset of assetsIn([publicClient, usedData])) {
      const file = path.join(folder, ...asset.split('/'));
      if (asset.includes('..') || !fs.existsSync(file)) errors.push(`Thiếu ảnh ${asset}.`); else files.set(asset, fs.readFileSync(file));
    }
    return { files, errors, warnings, list, theme, data: usedData };
  }

  function writeOut(files, target) {
    fs.rmSync(target, { recursive: true, force: true });
    for (const [name, content] of files) { const file = path.join(target, ...name.split('/')); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, content); }
  }

  // Khách trung tính dùng dữ liệu mẫu của từng tính năng: để thử tính năng khi chưa có khách nào dùng.
  const sampleClient = (features, more = {}) => ({ slug: 'mau', folder: path.join(CLIENTS, 'mau'),
    client: { brand: { name: 'Thương hiệu Mẫu' }, member: { ...DEFAULT_MEMBER }, contact: { hotline: '1900 0000' }, features: features.map(({ id }) => id), ...more },
    data: Object.fromEntries(features.map(({ id, folder }) => {
      const samplePath = resolveFeatureFile(folder, 'data.sample.json', 'sample.json');
      if (!samplePath) throw new Error(`Tính năng "${id}" thiếu data.sample.json (hoặc sample.json).`);
      return [id, readJson(samplePath)];
    })) });

  return { context, store, HOME, REPO, FEATURES, CLIENTS, DEMOS, DIST, DEFAULT_MEMBER, loadIcons, resolveFeatureFile, sampleClient, loadFeature, listFeatures, loadClient, resolve, bundle, writeOut, scopeCss, themeOf, contrast, rgb, readJson };

}
module.exports = { ...createEngine(), createEngine };
