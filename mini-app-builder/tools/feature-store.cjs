'use strict';
const fs = require('node:fs');
const path = require('node:path');
const workspace = require('../../proposal-builder/workspace.cjs');
const schema = require('./data-schema.cjs');
const { writeJson } = require('../../proposal-builder/library.cjs');
const VERSION = /^\d+\.\d+\.\d+$/;
const validId = (id) => typeof id === 'string' && /^[a-z][a-z0-9-]*$/.test(id);
const compare = (a, b) => { const aa = a.split('.').map(Number), bb = b.split('.').map(Number); for (let i = 0; i < 3; i++) if (aa[i] !== bb[i]) return aa[i] - bb[i]; return 0; };
function inRange(version, range = { min: '1.0.0', maxExclusive: '2.0.0' }) {
  if (!range || typeof range !== 'object' || !VERSION.test(range.min || '') || (range.maxExclusive !== undefined && !VERSION.test(range.maxExclusive))) return false;
  return compare(version, range.min) >= 0 && (!range.maxExclusive || compare(version, range.maxExclusive) < 0);
}
function createStore(root) {
  const home = workspace.file(root, 'mini-app-builder', 'features');
  const clients = workspace.file(root, 'mini-app-builder', 'clients');
  const system = typeof root === 'string' ? root : root.system;
  const contract = JSON.parse(fs.readFileSync(path.join(system, 'mini-app-builder/core/contract.json'), 'utf8'));
  const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
  const ids = () => fs.readdirSync(home).filter((id) => validId(id) && fs.existsSync(path.join(home, id, 'feature.json')));
  function folder(id, version) {
    if (!validId(id) || (version !== undefined && !VERSION.test(version))) throw new Error('Mã hoặc phiên bản tính năng không hợp lệ.');
    const current = path.join(home, id);
    if (!version) return current;
    const archived = path.join(home, '.versions', id, version);
    if (fs.existsSync(path.join(archived, 'feature.json'))) return archived;
    if (fs.existsSync(path.join(current, 'feature.json')) && read(path.join(current, 'feature.json')).version === version) return current;
    throw new Error(`Không tìm thấy ${id} phiên bản ${version}.`);
  }
  function preserve(id, from = folder(id)) {
    const manifest = read(path.join(from, 'feature.json'));
    if (manifest.id !== id || !VERSION.test(manifest.version)) throw new Error('Tờ khai tính năng không hợp lệ.');
    const dest = path.join(home, '.versions', id, manifest.version);
    if (fs.existsSync(dest)) return dest;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const staging = fs.mkdtempSync(path.join(path.dirname(dest), '.version-'));
    try { fs.cpSync(from, staging, { recursive: true }); fs.renameSync(staging, dest); }
    catch (error) { fs.rmSync(staging, { recursive: true, force: true }); throw error; }
    return dest;
  }
  function recover(directory) {
    const journal=path.join(directory,'feature-change.pending.json');
    if(!fs.existsSync(journal)) return;
    const transaction=read(journal);
    if(transaction.format!==1 || !Array.isArray(transaction.files) || transaction.files.some((item)=>!['features.lock.json','feature-history.json','client.json'].includes(item.name) && !/^data\/[a-z][a-z0-9-]*\.json$/.test(item.name))) throw new Error('Không đọc được bản phục hồi thay đổi tính năng.');
    for(const item of transaction.files) {
      const file=path.join(directory,item.name);
      if(item.data===null) fs.rmSync(file,{force:true});
      else {fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,Buffer.from(item.data,'base64'));}
    }
    fs.rmSync(journal);
  }
  function lock(directory, client) {
    recover(directory);
    const file = path.join(directory, 'features.lock.json');
    const result = fs.existsSync(file) ? read(file) : { format: 1, versions: {} };
    if (result.format !== 1 || !result.versions || typeof result.versions !== 'object') throw new Error('Bản ghi phiên bản của khách không hợp lệ.');
    let changed = !fs.existsSync(file);
    const visit = (id, seen = new Set()) => {
      if (seen.has(id)) return;
      seen.add(id);
      if (!result.versions[id]) { const from = preserve(id); result.versions[id] = read(path.join(from, 'feature.json')).version; changed = true; }
      const manifest = read(path.join(folder(id, result.versions[id]), 'feature.json'));
      for (const need of manifest.requires || []) visit(need, seen);
    };
    for (const id of client.features) visit(id);
    if (changed) writeJson(file, result);
    return result;
  }
  function initialize() {
    for (const id of ids()) preserve(id);
    if (!fs.existsSync(clients)) return;
    for (const slug of fs.readdirSync(clients)) {
      const directory = path.join(clients, slug), file = path.join(directory, 'client.json');
      if (fs.existsSync(file) || fs.existsSync(path.join(directory,'feature-change.pending.json'))) {recover(directory);lock(directory, read(file));}
    }
  }
  function versions(id) {
    const current = read(path.join(folder(id), 'feature.json'));
    const base = path.join(home, '.versions', id);
    const values = new Set([current.version, ...(fs.existsSync(base) ? fs.readdirSync(base).filter((name) => VERSION.test(name)) : [])]);
    return [...values].sort((a,b) => compare(b,a)).map((version) => read(path.join(folder(id,version), 'feature.json')));
  }
  return { home, clients, contract, ids, folder, preserve, lock, initialize, versions, recover };
}
function graphIssues(features, contract, catalog = features) {
  const errors = [], byId = new Map(features.map((feature) => [feature.id, feature.manifest]));
  const used = new Map((contract.screens || []).map((name)=>[`screens:${name}`,'lõi']));
  const styles=new Map();
  for (const { id, manifest: item, css='' } of features) {
    for(const match of css.matchAll(/\.([a-z][\w-]*-[\w-]+)/gi)) {
      const owner=styles.get(match[1]);
      if(owner && owner!==id) errors.push(`${item.name}: kiểu .${match[1]} trùng với ${owner}.`);
      styles.set(match[1],id);
    }
    if(contract.reservedIds?.includes(id)) errors.push(`${item.name}: mã ${id} đã dành cho lõi.`);
    if (!inRange(contract.version, item.engine)) errors.push(`${item.name}: cần phiên bản lõi khác (${JSON.stringify(item.engine)}), lõi hiện tại ${contract.version}. Cần cập nhật hệ thống.`);
    for (const need of item.requires || []) if (!byId.has(need)) errors.push(`${item.name}: thiếu tính năng bắt buộc ${need}.`);
    for (const [need, range] of Object.entries(item.requiresVersions || {})) if (byId.has(need) && !inRange(byId.get(need).version, range)) errors.push(`${item.name}: phiên bản ${need} không tương thích.`);
    for (const name of item.slots || []) {
      if (contract.opens.includes(name)) continue;
      const owner = [...byId].find(([other, manifest]) => other !== id && manifest.opens?.includes(name));
      if (!owner) {
        const optionalOwner = catalog.find((feature) => feature.manifest.opens?.includes(name) && item.uses?.includes(feature.id));
        if (optionalOwner) continue;
        errors.push(`${item.name}: chưa có chỗ ghép ${name}. Cần bổ sung chỗ ghép trong lõi hoặc tính năng sở hữu.`);
      } else if (![...item.requires || [], ...item.uses || []].includes(owner[0])) errors.push(`${item.name}: chỗ ghép ${name} thuộc ${owner[0]}, cần khai báo requires hoặc uses.`);
    }
    for (const kind of ['screens', 'provides', 'handles']) for (const name of item[kind] || []) {
      const key = `${kind}:${name}`;
      if (used.has(key)) errors.push(`${item.name} và ${used.get(key)} cùng khai báo ${kind} ${name}.`);
      used.set(key, item.name);
    }
    if (item.replaces && byId.has(item.replaces)) errors.push(`${item.name}: không bật cùng ${item.replaces}.`);
  }
  const visit = (id, stack = [], done = new Set()) => {
    if (stack.includes(id)) { errors.push(`Phụ thuộc vòng: ${[...stack, id].join(' → ')}.`); return; }
    if (done.has(id)) return;
    done.add(id);
    for (const need of byId.get(id)?.requires || []) visit(need,[...stack,id],done);
  };
  for (const id of byId.keys()) visit(id);
  return [...new Set(errors)];
}
module.exports = { createStore, graphIssues, inRange, VERSION, validId, compare, ...schema };
