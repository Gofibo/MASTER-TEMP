'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const net = require('node:net');
const { spawn, spawnSync } = require('node:child_process');
const workspace = require('../proposal-builder/workspace.cjs');
const { migrate, inventory } = require('../proposal-builder/migrate-workspace.cjs');
const library = require('../proposal-builder/library.cjs');
const proposals = require('../proposal-builder/proposals.cjs');
const minis = require('../proposal-builder/mini-apps.cjs');
const quotes = require('../proposal-builder/quote-builder.cjs');
const pricing = require('../proposal-builder/pricing.cjs');
const quoteStore = require('../quote-builder/store.cjs');
const quoteEngine = require('../quote-builder/quote-engine.cjs');
const system = path.resolve(__dirname, '..');
function temporary(t) {
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'cnv-workspaces-')));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  return home;
}
function fixture(home) {
  const source = path.join(home, 'source');
  for (const name of ['library/sections', 'library/loyalty-flows', 'library/pricing', 'mini-app-builder/features']) fs.mkdirSync(path.join(source, name), { recursive: true });
  fs.writeFileSync(path.join(source, 'library/module-codes.json'), '{}');
  return source;
}
async function server(t, workspaceDir, script = 'proposal-builder/server.js', variable = 'CNV_BUILDER_PORT') {
  const probe = net.createServer();
  await new Promise((resolve) => probe.listen(0, '127.0.0.1', resolve));
  const port = probe.address().port;
  await new Promise((resolve) => probe.close(resolve));
  const child = spawn(process.execPath, [path.join(system, script)], { env: { ...process.env, CNV_WORKSPACE_DIR: workspaceDir, CNV_BUILDER_NO_OPEN: '1', [variable]: String(port) }, stdio: ['ignore', 'pipe', 'pipe'] });
  t.after(async () => { if (child.exitCode === null) { const stopped = new Promise((resolve) => child.once('exit', resolve)); child.kill(); await stopped; } });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Server không khởi động')), 10000);
    child.stdout.on('data', () => { clearTimeout(timer); resolve(); });
    child.once('exit', (code) => { clearTimeout(timer); reject(new Error(`Server thoát ${code}`)); });
    child.stderr.on('data', (data) => { clearTimeout(timer); reject(new Error(String(data))); });
  });
  return `http://127.0.0.1:${port}`;
}

test('Chuyển dữ liệu thật, sửa và xuất ở workspace; bản gốc và workspace khác giữ nguyên', async (t) => {
  const home = temporary(t), target = path.join(home, 'workspace một');
  const before = inventory(system);
  const report = migrate(system, target);
  assert.equal(report.files, before.entries.length);
  const root = workspace.open(system, target);
  assert.equal(library.listModules(root).length, library.listModules(system).length);
  assert.equal(minis.listFeatures(root).length, minis.listFeatures(system).length);
  assert.equal(minis.listClients(root).length, minis.listClients(system).length);
  assert.equal(quotes.list(root).length, quotes.list(system).length);
  assert.equal(proposals.listProposals(root).length, proposals.listProposals(system).length);
  assert.equal(quoteStore.listClients(root).length, quoteStore.listClients(system).length);
  for (const entry of before.entries) {
    assert.deepEqual(fs.readFileSync(workspace.file(root, entry.source)), fs.readFileSync(path.join(report.backup, entry.source)));
  }
  const cli = (script, args = []) => spawnSync(process.execPath, [path.join(system, script), ...args], { env: { ...process.env, CNV_WORKSPACE_DIR: target }, encoding: 'utf8' });
  const validation = cli('scripts/validate-library.mjs');
  assert.equal(validation.status, 0, validation.stderr);
  const newModule = cli('scripts/new-module.mjs', ['CRM', '--name', 'Module Workspace']);
  assert.equal(newModule.status, 0, newModule.stderr);
  assert.ok(library.listModules(root).some((module) => module.name === 'Module Workspace'));

  const second = path.join(home, 'workspace hai');
  migrate(system, second);
  const other = workspace.open(system, second);
  // Same customer id, separate data and engine caches within the same process.
  const firstMini = minis.create(root, { name: 'Khách Workspace' });
  const secondMini = minis.create(other, { name: 'Khách Workspace' });
  assert.equal(firstMini.slug, secondMini.slug);
  minis.save(root, { slug: firstMini.slug, brand: { name: 'Khách Riêng Một' } });
  assert.equal(minis.describe(other, secondMini.slug).client.brand.name, 'Khách Workspace');
  const miniOut = minis.exportClient(root, firstMini);
  assert.ok(miniOut.clicks > 0);
  assert.ok(minis.exportedFolder(root, firstMini).startsWith(path.join(target, 'customers/mini-app-exports')));
  const miniModule = minis.toLibrary(root, firstMini);
  const q = quotes.create(root, { name: 'Khách Workspace' });
  const quoteModule = quotes.toLibrary(root, q);
  const custom = pricing.addCustomItem(root, { name: 'Hạng mục Workspace', price: 123 });
  assert.equal(pricing.findItem(root, custom.id).price, 123);
  assert.equal(pricing.findItem(other, custom.id), undefined);
  const quote = quoteStore.createQuote(root, 'Khách Workspace');
  assert.ok(quoteStore.loadQuote(root, quote.slug));
  assert.ok(quoteEngine.loadModules(root).size > 0);
  const p = proposals.create(root, { name: 'Khách Workspace' });
  proposals.add(root, { id: p.id, module: miniModule.id });
  proposals.add(root, { id: p.id, module: quoteModule.id });
  for (const module of library.listModules(root)) library.approve(root, module);
  const out = proposals.exportProposal(root, p).path;
  assert.ok(out.startsWith(path.join(target, 'customers/proposals')));
  assert.ok(fs.existsSync(path.join(out, 'master/tokens.css')));
  const edited = path.join(out, 'sections/overview/index.html');
  fs.appendFileSync(edited, '\n<!-- chỉnh tay -->');
  proposals.exportProposal(root, p);
  assert.match(fs.readFileSync(edited, 'utf8'), /chỉnh tay/);
  assert.deepEqual(inventory(system), before, 'nguồn không bị ghi bởi các thao tác workspace');
  assert.equal(library.listModules(other).length, library.listModules(system).length);
  const url = await server(t, target);
  const state = await (await fetch(url + '/api/state')).json();
  assert.equal((await (await fetch(url + '/api/workspace')).json()).directory, target);
  assert.ok(state.modules.some((module) => module.id === miniModule.id));
  for (const route of ['/proposal-builder/', '/master/tokens.css', '/library/sections/_shared/dialog.js', `/mini/${firstMini.slug}/`, `/xem/${p.id}/`, `/xem/${p.id}/master/tokens.css`, `/output/${p.id}/index.html`, `/bao-gia/${q.id}/`, '/tinh-nang/booking/']) {
    assert.equal((await fetch(url + route)).status, 200, route);
  }
  assert.equal((await fetch(url + '/workspace.json')).status, 404);
  assert.equal((await fetch(url + '/backups/before-migration/library/module-codes.json')).status, 404);
  const quoteUrl = await server(t, target, 'quote-builder/server.js', 'CNV_QUOTE_PORT');
  assert.equal((await fetch(quoteUrl + '/quote-builder/')).status, 200);
  assert.ok((await (await fetch(quoteUrl + '/api/clients')).json()).some((client) => client.slug === quote.slug));
});

test('Chuyển dữ liệu từ chối ghi đè, thư mục lồng nhau, symlink và định dạng sai', (t) => {
  const home = temporary(t), source = fixture(home), target = path.join(home, 'data');
  assert.ok(migrate(source, target, { dryRun: true }).dryRun);
  assert.ok(!fs.existsSync(target));
  assert.throws(() => migrate(source, path.join(source, 'data')), /nằm ngoài/);
  assert.throws(() => migrate(source, home), /chứa lẫn nhau/);
  const alias = path.join(home, 'alias');
  fs.symlinkSync(source, alias, 'dir');
  assert.throws(() => migrate(source, path.join(alias, 'data')), /nằm ngoài/);
  migrate(source, target);
  assert.throws(() => migrate(source, target), /đã tồn tại/);
  fs.writeFileSync(path.join(target, 'workspace.json'), '{"kind":"cnv-proposal-workspace","format":999}');
  assert.throws(() => workspace.open(source, target), /định dạng/);
  fs.symlinkSync(path.join(source, 'library/module-codes.json'), path.join(source, 'library/pricing/alias.json'));
  assert.throws(() => migrate(source, path.join(home, 'other')), /liên kết/);
  assert.throws(() => workspace.file(source, 'output', '..', 'secret'), /không hợp lệ/);
});

test('Sao chép hỏng bị phát hiện, dọn bản dở dang và giữ nguồn', (t) => {
  const home = temporary(t), source = fixture(home), target = path.join(home, 'data');
  const original = fs.copyFileSync;
  t.mock.method(fs, 'copyFileSync', (from, to, flags) => {
    original(from, to, flags);
    fs.appendFileSync(to, 'hỏng');
  });
  assert.throws(() => migrate(source, target), /không khớp/);
  assert.equal(fs.readFileSync(path.join(source, 'library/module-codes.json'), 'utf8'), '{}');
  assert.ok(!fs.existsSync(target));
  assert.deepEqual(fs.readdirSync(home), ['source']);
});


test('Chọn thư mục được nhớ theo máy, biến môi trường ưu tiên và quay về giữ dữ liệu', (t) => {
  const home = temporary(t), source = fixture(home), target = path.join(home, 'data');
  migrate(source, target);
  for (const relative of ['scripts/use-workspace.cjs', 'proposal-builder/workspace.cjs']) {
    fs.mkdirSync(path.dirname(path.join(source, relative)), { recursive: true });
    fs.copyFileSync(path.join(system, relative), path.join(source, relative));
  }
  const env = { ...process.env };
  delete env.CNV_WORKSPACE_DIR;
  const run = (...args) => spawnSync(process.execPath, args, { env, encoding: 'utf8' });
  const script = path.join(source, 'scripts/use-workspace.cjs');
  assert.equal(run(script, target).status, 0);
  const inspect = `console.log(JSON.stringify(require(${JSON.stringify(path.join(source, 'proposal-builder/workspace.cjs'))}).fromEnvironment(${JSON.stringify(source)})))`;
  const selected = run('-e', inspect);
  assert.equal(JSON.parse(selected.stdout).workspace, target);
  const override = spawnSync(process.execPath, ['-e', inspect], { env: { ...env, CNV_WORKSPACE_DIR: path.join(home, 'missing') }, encoding: 'utf8' });
  assert.notEqual(override.status, 0, 'không âm thầm dùng repo khi workspace chỉ định bị mất');
  assert.equal(run(script, '--legacy').status, 0);
  assert.equal(JSON.parse(run('-e', inspect).stdout), source);
  assert.ok(fs.existsSync(path.join(target, 'workspace.json')));
});
