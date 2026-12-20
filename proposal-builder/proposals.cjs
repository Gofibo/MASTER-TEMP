'use strict';
// PROPOSAL: mỗi khách một thư mục output/<mã>/, vừa là bản giao vừa là bản sửa tiếp.
// - proposal.json và sections/ được tự lưu liên tục. index.html chỉ ghi khi Xuất, nên bản đã xuất không đổi theo bản đang làm.
// - HTML của section chỉ được chép một lần khi thêm vào. Không bước nào sau đó ghi đè lên.
// - output/_noi-bo/<mã>/ giữ bản lần xuất trước và các phần đang tắt, để không lẫn vào thư mục giao khách.
const fs = require('node:fs');
const path = require('node:path');
const { file: workspaceFile } = require('./workspace.cjs');
const crypto = require('node:crypto');
const { fail, TYPES, readJson, writeJson, listModules, findModule, isApproved, readGroups, readTags } = require('./library.cjs');

const SLUG = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;
const DIR = /^[a-z0-9][a-z0-9-]*$/;
const LOGO = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/svg+xml': 'svg' };
const slugify = (value) => value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50).replace(/-+$/, '');

const folderOf = (root, id) => workspaceFile(root, 'output', id);
const innerOf = (root, id, ...rest) => workspaceFile(root, 'output', '_noi-bo', id, ...rest);
const liveDir = (root, id, dir) => path.join(folderOf(root, id), 'sections', dir);
const parkedDir = (root, id, dir) => innerOf(root, id, 'dang-tat', dir);
const sectionDir = (root, id, dir) => [liveDir(root, id, dir), parkedDir(root, id, dir)].find((folder) => fs.existsSync(folder)) || liveDir(root, id, dir);
const flowDir = (root, id, section, flow) => path.join(sectionDir(root, id, section.dir), 'flows', flow.dir);

function move(from, to) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.rmSync(to, { recursive: true, force: true });
  fs.renameSync(from, to);
}

function load(root, id) {
  if (typeof id !== 'string' || !SLUG.test(id)) fail('Không tìm thấy proposal.', 404);
  const file = path.join(folderOf(root, id), 'proposal.json');
  if (!fs.existsSync(file)) fail('Không tìm thấy proposal.', 404);
  const proposal = readJson(file);
  const good = Array.isArray(proposal.sections) && proposal.sections.every((item) => DIR.test(item.dir) && TYPES[item.type] && (item.flows || []).every((flow) => DIR.test(flow.dir)));
  if (!good) fail('Thư mục này không phải proposal của Builder bản hiện tại.', 404);
  return { ...proposal, id };
}
function store(root, proposal) {
  proposal.updatedAt = new Date().toISOString();
  writeJson(path.join(folderOf(root, proposal.id), 'proposal.json'), proposal);
}
function listProposals(root) {
  const base = workspaceFile(root, 'output');
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && SLUG.test(entry.name) && fs.existsSync(path.join(base, entry.name, 'proposal.json')))
    .flatMap((entry) => { try { return [load(root, entry.name)]; } catch { return []; } })
    .map(({ id, customer, sections, updatedAt, exportedAt }) => ({ id, name: customer?.name || id, updatedAt, exportedAt,
      modules: sections.flatMap((item) => [item.module, ...(item.flows || []).map((flow) => flow.module)]) }))
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}
const findSection = (proposal, dir) => proposal.sections.find((item) => item.dir === dir) || fail('Không tìm thấy phần này trong proposal.', 404);
const findFlow = (section, dir) => section.flows?.find((item) => item.dir === dir) || fail('Không tìm thấy luồng này trong proposal.', 404);

/* CHÉP MODULE VÀO PROPOSAL */
// Gắn cầu nối section.js trước script đầu tiên của trang.
const attachBridge = (html, master) => html.replace(/<script\b|<\/head>/i, (tag) => `<script src="${master}/section.js"></script>\n${tag}`);

// Tờ khai, ghi chú và file xem thử là chuyện nội bộ, không đưa cho khách.
const internal = (name) => /^(module\.json|preview\..+|sources\.json)$|\.(md|txt)$|^\./i.test(name);
function copyModule(module, target, master) {
  const visit = (from, to) => {
    fs.mkdirSync(to, { recursive: true });
    for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
      if (internal(entry.name)) continue;
      const source = path.join(from, entry.name), copy = path.join(to, entry.name);
      if (entry.isDirectory()) visit(source, copy);
      else if (!entry.isFile()) fail('Module chứa đường dẫn liên kết, không chép được.');
      else if (/\.html$/i.test(entry.name)) {
        let html = fs.readFileSync(source, 'utf8').replaceAll('../../../master/', `${master}/`).replaceAll('../_shared/', `${master}/shared/`);
        if (module.type !== 'FLOW') html = attachBridge(html, master);
        fs.writeFileSync(copy, html);
      } else fs.copyFileSync(source, copy);
    }
  };
  try { visit(module.directory, target); } catch (error) { fs.rmSync(target, { recursive: true, force: true }); throw error; }
}
// Dấu vân tay của thư mục lúc vừa chép. Khác đi nghĩa là đã sửa tay.
function fingerprint(folder) {
  const hash = crypto.createHash('sha1');
  const visit = (dir, prefix) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      if (entry.name.startsWith('.') || (!prefix && entry.name === 'flows')) continue;
      const name = `${prefix}${entry.name}`;
      if (entry.isDirectory()) visit(path.join(dir, entry.name), `${name}/`);
      else hash.update(`${name}\0`).update(fs.readFileSync(path.join(dir, entry.name)));
    }
  };
  if (fs.existsSync(folder)) visit(folder, '');
  return hash.digest('hex');
}
function freeName(base, taken) {
  for (let n = 1; ; n += 1) { const name = n === 1 ? base : `${base}-${n}`; if (!taken(name)) return name; }
}
function usable(root, id) {
  return findModule(root, id);
}
function newSection(root, proposal, module) {
  const dir = freeName(TYPES[module.type].dir, (name) => proposal.sections.some((item) => item.dir === name) || fs.existsSync(liveDir(root, proposal.id, name)) || fs.existsSync(parkedDir(root, proposal.id, name)));
  const target = liveDir(root, proposal.id, dir);
  copyModule(module, target, '../../master');
  return { dir, type: module.type, module: module.id, version: module.version, html: module.html, hash: fingerprint(target) };
}
function newFlow(root, proposal, section, module) {
  const base = path.join(sectionDir(root, proposal.id, section.dir), 'flows');
  const dir = freeName('luong', (name) => section.flows.some((item) => item.dir === name) || fs.existsSync(path.join(base, name)));
  copyModule(module, path.join(base, dir), '../../../../master');
  return { dir, module: module.id, version: module.version, name: module.name, description: module.description, type: module.flowType, tags: module.tags, html: module.html, hash: fingerprint(path.join(base, dir)) };
}

/* CÁC VIỆC NGƯỜI DÙNG LÀM */
function create(root, { name, consultant, email, zalo, logoType, logoData }) {
  const clean = String(name || '').trim().slice(0, 120);
  const contactName = String(consultant || '').trim().slice(0, 120);
  const contactZalo = String(zalo || '').trim().slice(0, 40);
  const slug = slugify(clean);
  if (!slug) fail('Hãy điền tên khách hàng.');
  const overview = listModules(root).find((item) => item.type === 'OVERVIEW') || fail('Thư viện chưa có trang Tổng quan.');
  fs.mkdirSync(workspaceFile(root, 'output'), { recursive: true });
  const id = freeName(slug, (value) => fs.existsSync(folderOf(root, value)) || fs.existsSync(innerOf(root, value)));
  const consultantInfo = { name: contactName, email: String(email || '').trim().slice(0, 254), zalo: contactZalo, logo: '' };
  if (logoData !== undefined) {
    if (!LOGO[logoType] || typeof logoData !== 'string') fail('Logo cần là ảnh PNG, JPG, WEBP hoặc SVG.');
    const content = Buffer.from(logoData, 'base64');
    if (!content.length || content.length > 5 * 1024 * 1024) fail('Logo cần dưới 5 MB.');
    const assets = path.join(folderOf(root, id), 'assets');
    fs.mkdirSync(assets, { recursive: true });
    const logoName = `consultant-logo.${LOGO[logoType]}`;
    fs.writeFileSync(path.join(assets, logoName), content);
    consultantInfo.logo = `assets/${logoName}`;
  }
  const proposal = { id, customer: { name: clean, logo: '' }, consultant: consultantInfo, sections: [] };
  fs.mkdirSync(path.join(folderOf(root, id), 'sections'), { recursive: true });
  proposal.sections.push({ ...newSection(root, proposal, overview), label: TYPES.OVERVIEW.label, enabled: true });
  store(root, proposal);
  return { id };
}

// Tự lưu: chỉ nhận tên khách, thứ tự, bật tắt và tên tab. Không đụng tới nội dung section.
function save(root, { id, name, sections }) {
  const proposal = load(root, id);
  if (typeof name === 'string') proposal.customer.name = name.trim().slice(0, 120);
  const arrange = (current, wanted) => {
    if (!Array.isArray(wanted)) return current;
    const order = new Map(wanted.map((dir, index) => [dir, index]));
    return current.map((item, index) => [order.get(item.dir) ?? 1000 + index, item]).sort((a, b) => a[0] - b[0]).map((pair) => pair[1]);
  };
  if (Array.isArray(sections)) {
    for (const input of sections) {
      const section = proposal.sections.find((item) => item.dir === input?.dir);
      if (!section) continue;
      if (typeof input.label === 'string') section.label = input.label.trim().slice(0, 80);
      if (typeof input.enabled === 'boolean') section.enabled = input.enabled || section.type === 'OVERVIEW';
      if (section.flows) section.flows = arrange(section.flows, input.flows);
      if (section.enabled && !fs.existsSync(liveDir(root, id, section.dir)) && fs.existsSync(parkedDir(root, id, section.dir))) move(parkedDir(root, id, section.dir), liveDir(root, id, section.dir));
    }
    proposal.sections = arrange(proposal.sections, sections.map((item) => item?.dir));
  }
  store(root, proposal);
  return { id };
}

// Thay bằng bản thư viện. Bản cũ vẫn nằm trong thư mục tới lần xuất sau, rồi chuyển sang _noi-bo.
function askBeforeReplace(root, id, item, folder, confirm) {
  if (!confirm && fingerprint(folder) !== item.hash) fail('Phần này đã được sửa tay. Thay bằng bản thư viện sẽ mất phần sửa đó.', 409, { confirm: true });
}
function add(root, { id, module: moduleId, confirm }) {
  const proposal = load(root, id);
  const module = usable(root, moduleId);
  let section;
  if (module.type === 'FLOW') {
    section = proposal.sections.find((item) => item.type === 'LOYALTY');
    if (!section) {
      const frame = listModules(root).find((item) => item.type === 'LOYALTY') || fail('Thư viện chưa có khung Loyalty.');
      section = { ...newSection(root, proposal, frame), label: TYPES.LOYALTY.label, enabled: true, flows: [] };
      proposal.sections.push(section);
    }
    if (section.flows.some((flow) => flow.module === module.id)) fail('Luồng này đã có trong proposal.');
    section.flows.push(newFlow(root, proposal, section, module));
  } else {
    const same = proposal.sections.find((item) => item.type === module.type);
    if (module.type === 'LOYALTY' && same) fail('Mỗi proposal chỉ có một phần Loyalty.');
    if (module.type === 'OVERVIEW' && same) return replace(root, { id, dir: same.dir, module: moduleId, confirm });
    section = { ...newSection(root, proposal, module), label: TYPES[module.type].label, enabled: true,
      ...(module.type === 'LOYALTY' ? { flows: [] } : {}) };
    proposal.sections.push(section);
  }
  store(root, proposal);
  return { id, dir: section.dir };
}
function replace(root, { id, dir, flow: flowName, module: moduleId, confirm }) {
  const proposal = load(root, id);
  const section = findSection(proposal, dir);
  const target = flowName ? findFlow(section, flowName) : section;
  const module = usable(root, moduleId || target.module);
  if (module.type !== (flowName ? 'FLOW' : section.type)) fail('Chỉ thay được bằng module cùng loại.');
  askBeforeReplace(root, id, target, flowName ? flowDir(root, id, section, target) : sectionDir(root, id, dir), confirm);
  const fresh = flowName ? newFlow(root, proposal, section, module) : newSection(root, proposal, module);
  if (section.flows && !flowName) { // Đổi khung Loyalty thì mang theo các luồng đang có.
    const flows = path.join(sectionDir(root, id, dir), 'flows');
    if (fs.existsSync(flows)) fs.cpSync(flows, path.join(liveDir(root, id, fresh.dir), 'flows'), { recursive: true });
  }
  Object.assign(target, fresh);
  store(root, proposal);
  return { id, dir: section.dir };
}
function remove(root, { id, dir, flow: flowName, confirm }) {
  const proposal = load(root, id);
  const section = findSection(proposal, dir);
  if (flowName) {
    const flow = findFlow(section, flowName);
    askBeforeReplace(root, id, flow, flowDir(root, id, section, flow), confirm);
    section.flows = section.flows.filter((item) => item !== flow);
  } else {
    if (section.type === 'OVERVIEW') fail('Proposal luôn cần trang Tổng quan.');
    const edited = [[section, sectionDir(root, id, dir)], ...(section.flows || []).map((flow) => [flow, flowDir(root, id, section, flow)])];
    for (const [item, folder] of edited) askBeforeReplace(root, id, item, folder, confirm);
    proposal.sections = proposal.sections.filter((item) => item !== section);
  }
  store(root, proposal);
  return { id };
}

// Thông tin người làm proposal: sửa được sau khi tạo, như "Cập nhật bản mới" của module thư viện.
function setConsultant(root, { id, consultant, email, zalo, logoType, logoData }) {
  const proposal = load(root, id);
  proposal.consultant ||= { name: '', email: '', zalo: '', logo: '' };
  if (typeof consultant === 'string') proposal.consultant.name = consultant.trim().slice(0, 120);
  if (typeof email === 'string') proposal.consultant.email = email.trim().slice(0, 254);
  if (typeof zalo === 'string') proposal.consultant.zalo = zalo.trim().slice(0, 40);
  if (logoData !== undefined) {
    if (!LOGO[logoType] || typeof logoData !== 'string') fail('Logo cần là ảnh PNG, JPG, WEBP hoặc SVG.');
    const content = Buffer.from(logoData, 'base64');
    if (!content.length || content.length > 5 * 1024 * 1024) fail('Logo cần dưới 5 MB.');
    const assets = path.join(folderOf(root, id), 'assets');
    fs.mkdirSync(assets, { recursive: true });
    for (const name of fs.readdirSync(assets)) if (/^consultant-logo\.\w+$/.test(name)) fs.rmSync(path.join(assets, name));
    const logoName = `consultant-logo.${LOGO[logoType]}`;
    fs.writeFileSync(path.join(assets, logoName), content);
    proposal.consultant.logo = `assets/${logoName}`;
  }
  store(root, proposal);
  return { id };
}

function setLogo(root, { id, type, data }) {
  const proposal = load(root, id);
  if (data === null) proposal.customer.logo = '';
  else {
    if (!LOGO[type] || typeof data !== 'string') fail('Logo cần là ảnh PNG, JPG, WEBP hoặc SVG.');
    const content = Buffer.from(data, 'base64');
    if (!content.length || content.length > 5 * 1024 * 1024) fail('Logo cần dưới 5 MB.');
    const assets = path.join(folderOf(root, id), 'assets');
    fs.mkdirSync(assets, { recursive: true });
    const name = `${freeName('logo', (value) => fs.readdirSync(assets).some((file) => path.parse(file).name === value))}.${LOGO[type]}`;
    fs.writeFileSync(path.join(assets, name), content);
    proposal.customer.logo = `assets/${name}`;
  }
  store(root, proposal);
  return { id };
}

/* KIỂM TRA NGẦM */
function missingFiles(root, id, folder, html) {
  if (!fs.existsSync(path.join(folder, html))) return [html];
  const missing = new Set();
  const home = folderOf(root, id);
  const visit = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { if (entry.name !== 'flows') visit(file); continue; }
      if (!/\.(html|css)$/i.test(entry.name)) continue;
      const source = fs.readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, '');
      const links = [...source.matchAll(/url\(\s*["']?([^"')\s]+)/gi), ...(/html$/i.test(entry.name) ? source.matchAll(/<(?:script|img|source|video|audio|iframe|link)\b[^>]*?\b(?:src|href|poster)\s*=\s*["'](.*?)["']/gi) : [])];
      for (const [, raw] of links) {
        const link = raw.trim().split(/[?#]/)[0];
        if (!link || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(link)) continue;
        let target = link;
        try { target = decodeURIComponent(link); } catch { /* Giữ nguyên. */ }
        // Thư mục đang tắt nằm ở chỗ khác, nhưng đường dẫn vẫn tính như khi nằm trong sections/.
        const inside = path.relative(home, path.resolve(dir, target)).split(path.sep).join('/');
        const real = inside.startsWith('master/')
          ? workspaceFile(root, inside.replace(/^master\/shared\//, 'library/sections/_shared/'))
          : path.resolve(dir, target);
        if (!fs.existsSync(real)) missing.add(link);
      }
    }
  };
  visit(folder);
  return [...missing];
}
function findIssues(root, proposal) {
  const issues = [];
  const { id } = proposal;
  if (!proposal.customer.name) issues.push({ where: 'customer', text: 'Chưa có tên khách hàng.' });
  const on = proposal.sections.filter((item) => item.enabled);
  if (!on.some((item) => item.type === 'OVERVIEW')) issues.push({ where: 'sections', text: 'Thiếu trang Tổng quan.' });
  for (const section of on) {
    const check = (item, name, folder, flow) => {
      const missing = missingFiles(root, id, folder, item.html);
      if (missing.length) issues.push({ dir: section.dir, flow, text: `“${name}” thiếu file: ${missing.slice(0, 3).join(', ')}.` });
      if (!isApproved(root, item.module, item.version)) issues.push({ dir: section.dir, flow, text: `“${name}” chưa được duyệt.`, approve: { id: item.module, version: item.version } });
    };
    if (!section.label) issues.push({ dir: section.dir, text: 'Chưa có tên tab.' });
    check(section, section.label || TYPES[section.type].name, sectionDir(root, id, section.dir));
    if (section.type !== 'LOYALTY') continue;
    if (!section.flows.length) issues.push({ dir: section.dir, text: 'Loyalty đang bật nhưng chưa có luồng nào. Thêm luồng hoặc tắt phần này.' });
    for (const flow of section.flows) check(flow, flow.name, flowDir(root, id, section, flow), flow.dir);
  }
  return issues;
}

// Mốc thời gian mới nhất của các file, để khung xem trước tự tải lại khi file vừa được sửa.
function stamp(root, id) {
  const proposal = load(root, id);
  let latest = 0, count = 0;
  const visit = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue;
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) visit(file);
      else { count += 1; latest = Math.max(latest, fs.statSync(file).mtimeMs); }
    }
  };
  for (const section of proposal.sections) { const folder = sectionDir(root, id, section.dir); if (fs.existsSync(folder)) visit(folder); }
  return { stamp: `${latest}:${count}` };
}
function describe(root, id) {
  const proposal = load(root, id);
  const modules = new Map(listModules(root).map((item) => [item.id, item]));
  const extend = (item, folder) => ({ ...item, edited: fingerprint(folder) !== item.hash, approved: isApproved(root, item.module, item.version),
    moduleName: modules.get(item.module)?.name || '', newVersion: modules.get(item.module)?.version !== item.version ? modules.get(item.module)?.version : undefined });
  return { ...proposal, ...stamp(root, id), issues: findIssues(root, proposal), hasPrevious: fs.existsSync(innerOf(root, id, 'ban-truoc')),
    sections: proposal.sections.map((section) => ({ ...extend(section, sectionDir(root, id, section.dir)),
      ...(section.flows ? { flows: section.flows.map((flow) => extend(flow, flowDir(root, id, section, flow))) } : {}) })) };
}

/* TRANG CHÍNH: khung index.html với dữ liệu proposal nhúng sẵn */
function renderIndex(root, proposal) {
  const { customer } = proposal;
  const display = new Map(readTags(root).map((item) => [item.tag, item.display]));
  const sections = proposal.sections.filter((item) => item.enabled)
    .map((section) => {
      const entry = { id: section.dir, kind: section.type, label: section.label || TYPES[section.type].label, src: `sections/${section.dir}/${section.html}` };
      if (section.type !== 'LOYALTY') return entry;
      const flows = section.flows.flatMap((flow) => {
        const file = path.join(flowDir(root, proposal.id, section, flow), flow.html);
        if (!fs.existsSync(file)) return [];
        return [{ name: flow.name, description: flow.description, type: flow.type, url: `sections/${section.dir}/flows/${flow.dir}/${flow.html}`,
          programs: [...new Set((flow.tags || []).map((tag) => display.get(tag)).filter(Boolean))], html: fs.readFileSync(file, 'utf8') }];
      });
      return { ...entry, flows, programs: readGroups(root).filter((group) => flows.some((flow) => flow.programs.includes(group.id))) };
    });
  const title = `CNVCDP — Đề xuất giải pháp${customer.name ? ` | ${customer.name}` : ''}`;
  const data = JSON.stringify({ title, customer, consultant: proposal.consultant || { name: '', zalo: '' }, sections }).replace(/</g, '\\u003c');
  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return fs.readFileSync(workspaceFile(root, 'index.html'), 'utf8')
    .replace(/<title>.*?<\/title>/, () => `<title>${safeTitle}</title>`)
    .replace('<!-- DỮ LIỆU PROPOSAL -->', () => `<script>window.CNV_PROPOSAL = ${data};</script>`);
}

function exportProposal(root, { id }) {
  const proposal = load(root, id);
  const issues = findIssues(root, proposal);
  if (issues.length) fail('Chưa xuất được. Hãy xử lý các mục đang báo.', 409, { issues });
  const home = folderOf(root, id);
  let index = renderIndex(root, proposal);
  const publishing = require('./publishing.cjs').read(root);
  if (publishing.settings.worker) {
    const config = JSON.stringify({endpoint: publishing.settings.worker, proposal: id}).replace(/</g, '\\u003c');
    index = index.replace('</body>', `<script>window.CNV_TRACKING=${config};</script><script src="master/tracking.js"></script></body>`);
  }

  // Khung: chép mới hoàn toàn vào thư mục tạm rồi đổi chỗ.
  const staging = fs.mkdtempSync(path.join(home, '.khung-'));
  try {
    fs.cpSync(workspaceFile(root, 'master'), staging, { recursive: true, filter: (source) => !/^\.|\.md$/.test(path.basename(source)) && (path.basename(source) !== 'tracking.js' || Boolean(publishing.settings.worker)) });
    fs.cpSync(workspaceFile(root, 'library', 'sections', '_shared'), path.join(staging, 'shared'), { recursive: true, filter: (source) => !path.basename(source).startsWith('.') });
    fs.rmSync(path.join(home, 'master'), { recursive: true, force: true });
    fs.renameSync(staging, path.join(home, 'master'));
  } catch (error) { fs.rmSync(staging, { recursive: true, force: true }); throw error; }
  fs.writeFileSync(path.join(home, 'index.html.tmp'), index);
  fs.renameSync(path.join(home, 'index.html.tmp'), path.join(home, 'index.html'));

  // Dọn khỏi bản giao những gì proposal không dùng. Section và luồng được cất đi, không xóa.
  const on = new Map(proposal.sections.filter((item) => item.enabled).map((item) => [item.dir, item]));
  for (const entry of fs.readdirSync(path.join(home, 'sections'), { withFileTypes: true })) {
    if (entry.isDirectory() && !on.has(entry.name)) move(liveDir(root, id, entry.name), parkedDir(root, id, entry.name));
  }
  for (const section of on.values()) {
    const flows = path.join(liveDir(root, id, section.dir), 'flows');
    if (!section.flows || !fs.existsSync(flows)) continue;
    for (const name of fs.readdirSync(flows)) if (!section.flows.some((flow) => flow.dir === name)) move(path.join(flows, name), innerOf(root, id, 'luong-da-bo', name));
  }
  const assets = path.join(home, 'assets');
  if (fs.existsSync(assets)) for (const name of fs.readdirSync(assets)) if (/^logo(-\d+)?\.\w+$/.test(name) && `assets/${name}` !== proposal.customer.logo) fs.rmSync(path.join(assets, name));

  store(root, proposal);
  proposal.exportedAt = proposal.updatedAt;
  writeJson(path.join(home, 'proposal.json'), proposal);

  // Giữ đúng bản đã giao lần trước: bản sao của lần xuất trước đó lùi thành ban-truoc.
  const latest = innerOf(root, id, 'ban-vua-xuat');
  if (fs.existsSync(latest)) move(latest, innerOf(root, id, 'ban-truoc'));
  fs.mkdirSync(path.dirname(latest), { recursive: true });
  fs.cpSync(home, latest, { recursive: true });
  return { id, url: `/output/${id}/index.html`, path: home };
}

// Đường dẫn để mở trên máy: chỉ nhận mã đã có, tự suy ra và kiểm nằm trong output/.
function resolveOpen(root, { id, dir, flow: flowName, what }) {
  const proposal = load(root, id);
  let target = folderOf(root, id);
  if (what === 'previous') target = innerOf(root, id, 'ban-truoc');
  else if (what === 'file') {
    const section = findSection(proposal, dir);
    const flow = flowName && findFlow(section, flowName);
    target = flow ? path.join(flowDir(root, id, section, flow), flow.html) : path.join(sectionDir(root, id, dir), section.html);
  } else if (what !== 'folder') fail('Không rõ cần mở gì.');
  if (!fs.existsSync(target)) fail('Không tìm thấy file trên máy.', 404);
  const real = fs.realpathSync(target);
  if (!real.startsWith(fs.realpathSync(workspaceFile(root, 'output')) + path.sep)) fail('Đường dẫn nằm ngoài thư mục proposal.', 403);
  return real;
}

module.exports = { attachBridge, listProposals, load, create, save, add, replace, remove, setLogo, setConsultant, stamp, describe, renderIndex, exportProposal, resolveOpen, findIssues };
