'use strict';

const fs = require('node:fs');
const path = require('node:path');

const sourceRoot = path.resolve(__dirname, '..');
const outputRoot = path.join(sourceRoot, 'output');

class BuildError extends Error {
  constructor(message, status = 400) { super(message); this.status = status; }
}

function within(root, candidate) {
  return candidate === root || candidate.startsWith(root + path.sep);
}

function safeSource(candidate) {
  const resolved = path.resolve(candidate);
  if (!within(sourceRoot, resolved)) throw new BuildError('Đường dẫn nằm ngoài Master Template.');
  if (!fs.existsSync(resolved)) throw new BuildError(`Không tìm thấy file: ${path.relative(sourceRoot, resolved)}`);
  const real = fs.realpathSync(resolved);
  if (!within(sourceRoot, real)) throw new BuildError('Package chứa đường dẫn liên kết ra ngoài source.');
  return real;
}

function readMetadata(folder, recursive = false) {
  const base = safeSource(path.join(sourceRoot, folder));
  const records = [];
  function visit(directory) {
    let entries;
    try { entries = fs.readdirSync(directory, { withFileTypes: true }); }
    catch (error) {
      if (error.code === 'ENOENT' && directory !== base) return;
      throw error;
    }
    for (const entry of entries) {
      if (entry.isSymbolicLink()) throw new BuildError('Thư viện chứa symlink; không thể Build an toàn.');
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
      const child = path.join(directory, entry.name);
      const metadata = path.join(child, 'metadata.json');
      if (fs.existsSync(metadata)) {
        let real;
        let meta;
        try {
          real = fs.realpathSync(metadata);
          if (!within(sourceRoot, real)) throw new BuildError('Package chứa metadata liên kết ra ngoài source.');
          meta = JSON.parse(fs.readFileSync(real, 'utf8'));
        } catch (error) {
          if (error.code === 'ENOENT') continue;
          throw error;
        }
        records.push({meta, directory: child, name: path.relative(base, child).split(path.sep).join('/')});
      }
      if (recursive) visit(child);
    }
  }
  visit(base);
  return records;
}

function copyTree(source, target, exportRoot) {
  const real = safeSource(source);
  const stat = fs.lstatSync(real);
  if (stat.isSymbolicLink()) throw new BuildError('Package chứa symlink; không thể Build an toàn.');
  if (stat.isDirectory()) {
    fs.mkdirSync(target, {recursive: true});
    for (const entry of fs.readdirSync(real, {withFileTypes: true})) {
      if (entry.name.startsWith('.')) continue;
      if (entry.isSymbolicLink()) throw new BuildError('Package chứa symlink; không thể Build an toàn.');
      copyTree(path.join(real, entry.name), path.join(target, entry.name), exportRoot);
    }
    return;
  }
  if (!stat.isFile()) throw new BuildError('Package chứa loại file không được hỗ trợ.');
  fs.mkdirSync(path.dirname(target), {recursive: true});
  if (path.extname(real).toLowerCase() === '.html') {
    const tokenPath = path.relative(path.dirname(target), path.join(exportRoot, 'css', 'tokens.css')).split(path.sep).join('/');
    const html = fs.readFileSync(real, 'utf8').replace(/(?:\.\.\/)+master\/tokens\.css/g, tokenPath);
    fs.writeFileSync(target, html);
  } else fs.copyFileSync(real, target);
}

function selectedRecord(records, id, version, label) {
  const found = records.filter(({meta}) => meta.id === id && meta.version === version);
  if (found.length !== 1) throw new BuildError(`${label} ${id || '?'} v${version || '?'} không có package duy nhất trong thư viện.`);
  return found[0];
}

function requireFile(directory, relative, label) {
  if (typeof relative !== 'string' || !relative || path.isAbsolute(relative) || /^[a-z]+:/i.test(relative)) throw new BuildError(`${label}: đường dẫn không hợp lệ.`);
  const candidate = path.resolve(directory, relative.split('?')[0]);
  if (!within(sourceRoot, candidate)) throw new BuildError(`${label}: đường dẫn ngoài source.`);
  const file = safeSource(candidate);
  if (!fs.statSync(file).isFile()) throw new BuildError(`${label}: không phải file.`);
  return file;
}

function buildProposal(draft) {
  if (!draft || typeof draft !== 'object' || Array.isArray(draft)) throw new BuildError('Cấu hình proposal không hợp lệ.');
  const slug = draft.id;
  if (typeof slug !== 'string' || !/^[a-z0-9](?:[a-z0-9_-]{0,62}[a-z0-9])?$/.test(slug)) {
    throw new BuildError('Mã proposal chỉ dùng chữ thường, số, dấu gạch ngang hoặc gạch dưới; dài tối đa 64 ký tự.');
  }
  if (!String(draft.title || '').trim() || !String(draft.customer?.name || '').trim()) {
    throw new BuildError('Thiếu tiêu đề hoặc tên khách hàng.');
  }
  const chosenSections = Array.isArray(draft.sections) ? draft.sections.filter(item => item?.enabled) : [];
  if (!chosenSections.length) throw new BuildError('Cần chọn ít nhất một section.');
  const programs = Array.isArray(draft.loyaltyPrograms) ? draft.loyaltyPrograms : [];
  const sectionRecords = readMetadata('library/sections');
  const flowRecords = readMetadata('library/loyalty-flows', true);
  const sectionIds = new Set();
  const sectionPlan = chosenSections.map(item => {
    if (sectionIds.has(item.id)) throw new BuildError(`Section trùng ID: ${item.id}`);
    sectionIds.add(item.id);
    const record = selectedRecord(sectionRecords, item.id, item.version, 'Section');
    requireFile(record.directory, record.meta.html || record.meta.src, `Section ${item.id}`);
    requireFile(record.directory, record.meta.printSrc || record.meta.html || record.meta.src, `Bản in ${item.id}`);
    if (!draft.simulation && record.meta.status !== 'approved') throw new BuildError(`Section ${item.id} chưa được duyệt.`);
    if (!String(item.label || '').trim()) throw new BuildError(`Section ${item.id} thiếu nhãn tab.`);
    return {item, record};
  });
  const hasFlows = programs.some(program => Array.isArray(program.flows) && program.flows.length);
  if (hasFlows && !sectionIds.has('loyalty')) throw new BuildError('Đã chọn Loyalty Flow nhưng chưa bật section Loyalty.');
  const programIds = new Set();
  const flowPlan = new Map();
  const cleanPrograms = programs.map(program => {
    if (!program || !String(program.id || '').trim() || !String(program.name || '').trim()) throw new BuildError('Chương trình Loyalty thiếu mã hoặc tên.');
    if (programIds.has(program.id)) throw new BuildError(`Chương trình Loyalty trùng mã: ${program.id}`);
    programIds.add(program.id);
    const seen = new Set();
    const selectedFlows = (Array.isArray(program.flows) ? program.flows : []).map(flow => {
      if (!flow?.id || flow.id === 'PENDING') throw new BuildError('Loyalty Flow cần ID chính thức trước khi Build.');
      const record = selectedRecord(flowRecords, flow.id, flow.version, 'Flow');
      if (seen.has(flow.id)) throw new BuildError(`Flow ${flow.id} bị chọn hai lần trong ${program.id}.`);
      seen.add(flow.id);
      if (!draft.simulation && record.meta.status !== 'approved') throw new BuildError(`Flow ${flow.id} chưa được duyệt.`);
      requireFile(record.directory, record.meta.html, `HTML flow ${flow.id}`);
      flowPlan.set(record.name, record);
      return {id: flow.id, version: flow.version, metadata: `loyalty-flows/${record.name}/metadata.json`};
    });
    return {id: program.id, name: program.name, flows: selectedFlows};
  });
  const destination = path.join(outputRoot, slug);
  if (fs.existsSync(destination)) throw new BuildError(`Thư mục output/${slug} đã tồn tại. Hãy đổi mã proposal hoặc di chuyển bản cũ.`, 409);
  fs.mkdirSync(outputRoot, {recursive: true});
  if (!within(sourceRoot, fs.realpathSync(outputRoot))) throw new BuildError('Thư mục output nằm ngoài Master Template.');
  const staging = fs.mkdtempSync(path.join(outputRoot, '.build-'));
  try {
    fs.mkdirSync(path.join(staging, 'css'));
    fs.mkdirSync(path.join(staging, 'js'));
    fs.mkdirSync(path.join(staging, 'assets'));
    fs.mkdirSync(path.join(staging, 'sections'));
    fs.mkdirSync(path.join(staging, 'loyalty-flows'));
    let index = fs.readFileSync(safeSource(path.join(sourceRoot, 'index.html')), 'utf8');
    index = index.replaceAll('master/assets/', 'assets/').replaceAll('master/tokens.css', 'css/tokens.css')
      .replaceAll('master/layout.css', 'css/layout.css').replace('master/bootstrap.js', 'js/bootstrap.js')
      .replace('<script defer src="js/bootstrap.js"></script>',
        '<script>window.CNV_PROPOSAL_CONFIG_PATH = "proposal.json"; window.CNV_BUILDER_OUTPUT = true;</script>\n  <script defer src="js/bootstrap.js"></script>');
    fs.writeFileSync(path.join(staging, 'index.html'), index);
    const tokenCss = fs.readFileSync(safeSource(path.join(sourceRoot, 'master', 'tokens.css')), 'utf8').replaceAll("./assets/", "../assets/");
    fs.writeFileSync(path.join(staging, 'css', 'tokens.css'), tokenCss);
    fs.copyFileSync(safeSource(path.join(sourceRoot, 'master', 'layout.css')), path.join(staging, 'css', 'layout.css'));
    const bootstrap = fs.readFileSync(safeSource(path.join(sourceRoot, 'master', 'bootstrap.js')), 'utf8').replace("'master/app.js'", "'js/app.js'");
    fs.writeFileSync(path.join(staging, 'js', 'bootstrap.js'), bootstrap);
    const app = fs.readFileSync(safeSource(path.join(sourceRoot, 'master', 'app.js')), 'utf8').replaceAll('master/assets/', 'assets/');
    fs.writeFileSync(path.join(staging, 'js', 'app.js'), app);
    copyTree(path.join(sourceRoot, 'master', 'assets'), path.join(staging, 'assets'), staging);
    const shared = path.join(sourceRoot, 'library', 'sections', '_shared');
    if (fs.existsSync(shared)) copyTree(shared, path.join(staging, 'sections', '_shared'), staging);
    const outSections = sectionPlan.map(({item, record}) => {
      copyTree(record.directory, path.join(staging, 'sections', ...record.name.split('/')), staging);
      if (item.id === 'overview' && !sectionIds.has('mini-app')) {
        const overview = path.join(staging, 'sections', ...record.name.split('/'), record.meta.html || record.meta.src);
        const html = fs.readFileSync(overview, 'utf8').replace('href="../mini-app/index.html" data-print-hide', 'href="#" hidden data-print-hide');
        fs.writeFileSync(overview, html);
      }
      return {id: item.id, label: item.label, enabled: true, version: item.version,
        src: `sections/${record.name}/${record.meta.html || record.meta.src}`,
        printSrc: `sections/${record.name}/${record.meta.printSrc || record.meta.html || record.meta.src}`};
    });
    for (const record of flowPlan.values()) copyTree(record.directory, path.join(staging, 'loyalty-flows', ...record.name.split('/')), staging);
    const customer = {...draft.customer};
    if (customer.logo) {
      const sourceLogo = requireFile(path.join(sourceRoot, 'proposals', 'demo'), customer.logo, 'Logo khách hàng');
      const extension = path.extname(sourceLogo).toLowerCase();
      if (!['.png','.jpg','.jpeg','.webp','.svg','.avif','.gif'].includes(extension)) throw new BuildError('Logo khách hàng cần là file ảnh.');
      const logoName = `customer-logo${extension}`;
      fs.copyFileSync(sourceLogo, path.join(staging, 'assets', logoName));
      customer.logo = `assets/${logoName}`;
    }
    const proposal = {id: slug, title: draft.title, language: draft.language || 'vi', simulation: Boolean(draft.simulation),
      customer, consultant: draft.consultant || {}, loyaltyPrograms: cleanPrograms, sections: outSections};
    fs.writeFileSync(path.join(staging, 'proposal.json'), JSON.stringify(proposal, null, 2) + '\n');
    if (fs.existsSync(destination)) throw new BuildError(`Thư mục output/${slug} đã tồn tại. Hãy đổi mã proposal hoặc di chuyển bản cũ.`, 409);
    fs.renameSync(staging, destination);
    return {slug, path: destination, url: `/output/${encodeURIComponent(slug)}/index.html`,
      sections: outSections.length, flows: flowPlan.size};
  } catch (error) {
    fs.rmSync(staging, {recursive: true, force: true});
    throw error;
  }
}

module.exports = {buildProposal, BuildError};
