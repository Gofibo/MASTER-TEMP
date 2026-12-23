'use strict';
// Quy trình như trên máy khách: workspace mới, tính năng gốc của bộ cài chép vào workspace,
// khách nhập thêm tính năng làm ngoài, dùng chung với tính năng gốc, xuất gói, rồi bộ cài nâng cấp.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { featurePackage } = require('./fixtures/feature-package.cjs');
const workspace = require('../proposal-builder/workspace.cjs');
const { migrate } = require('../proposal-builder/migrate-workspace.cjs');
const features = require('../proposal-builder/mini-features.cjs');
const minis = require('../proposal-builder/mini-apps.cjs');
const { createEngine } = require('../mini-app-builder/tools/build.cjs');
const system = require('./_seed.cjs').installedSystem();

const bundledIds = () => fs.readdirSync(path.join(system, 'mini-app-builder/features'))
  .filter((id) => fs.existsSync(path.join(system, 'mini-app-builder/features', id, 'feature.json'))).sort();

test('Tính năng làm ngoài: nhập vào workspace, dùng chung với tính năng gốc, sống sót khi bộ cài nâng cấp', (t) => {
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'cnv-external-')));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const target = path.join(home, 'workspace');
  migrate(system, target);
  const root = workspace.open(system, target);
  const library = path.join(target, 'library', 'mini-app-features');

  // Bộ cài khởi động: tính năng gốc nằm trong workspace, Mini App Builder thấy đủ.
  workspace.syncBuiltinFeatures(root);
  const gốc = bundledIds();
  assert.ok(gốc.length >= 10, `bộ cài có ${gốc.length} tính năng`);
  for (const id of gốc) assert.ok(createEngine(root).listFeatures().includes(id), `thiếu tính năng gốc ${id}`);

  // Khách nhập tính năng làm ngoài, cần tính năng gốc "products".
  const external = featurePackage('1.0.0', { requires: ['products'] });
  const checked = features.checked(root, { files: external.pack() });
  assert.deepEqual(checked.errors, []);
  features.save(root, { token: checked.token });
  features.approve(root, { id: 'chi-nhanh', version: '1.0.0' });
  assert.ok(fs.existsSync(path.join(library, 'chi-nhanh', 'feature.json')), 'nằm trong workspace của khách');
  assert.ok(!fs.existsSync(path.join(system, 'mini-app-builder/features/chi-nhanh')), 'không ghi vào thư mục bộ cài');
  assert.ok(createEngine(root).listFeatures().includes('chi-nhanh'));

  // Tính năng ngoài không được trùng mã với tính năng gốc, và không làm hỏng bản gốc.
  const productsBefore = fs.readFileSync(path.join(library, 'products', 'feature.json'), 'utf8');
  const clash = featurePackage('1.0.0', { id: 'products' });
  assert.ok(features.checked(root, { files: clash.pack() }).errors.length > 0, 'phải từ chối mã trùng tính năng gốc');
  assert.equal(fs.readFileSync(path.join(library, 'products', 'feature.json'), 'utf8'), productsBefore);

  // Khách dựng app dùng cả hai loại rồi xuất gói.
  const client = minis.create(root, { name: 'Khách Dùng Tính Năng Ngoài' });
  minis.save(root, { ...client, features: ['products', 'news', 'zalo-oa', 'chi-nhanh'] });
  const loaded = createEngine(root).loadClient(client.slug);
  assert.equal(loaded.featureVersions['chi-nhanh'], '1.0.0');
  assert.equal(loaded.featureVersions.products, JSON.parse(productsBefore).version);
  minis.exportClient(root, client);
  const out = minis.exportedFolder(root, client);
  assert.ok(out.startsWith(path.join(target, 'customers', 'mini-app-exports')), 'gói xuất nằm trong workspace');
  const demo = fs.readFileSync(path.join(out, 'demo.js'), 'utf8');
  assert.ok(demo.includes("'chi-nhanh'") && demo.includes('Chi nhánh'), 'gói xuất có tính năng ngoài');
  assert.ok(fs.existsSync(path.join(out, 'index.html')));

  // Bộ cài nâng cấp (khởi động lại, chép lại tính năng gốc): tính năng ngoài và khách giữ nguyên.
  const before = { demo, lock: fs.readFileSync(path.join(loaded.folder, 'features.lock.json'), 'utf8') };
  workspace.syncBuiltinFeatures(root);
  assert.ok(createEngine(root).listFeatures().includes('chi-nhanh'), 'tính năng ngoài còn sau khi nâng cấp');
  assert.ok(fs.existsSync(path.join(library, 'chi-nhanh', 'feature.json')));
  assert.equal(fs.readFileSync(path.join(loaded.folder, 'features.lock.json'), 'utf8'), before.lock);
  minis.exportClient(root, client);
  assert.equal(fs.readFileSync(path.join(minis.exportedFolder(root, client), 'demo.js'), 'utf8'), before.demo, 'gói xuất giống hệt trước nâng cấp');
});
