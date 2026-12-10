'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {importPackage, ImportError} = require('./import-package.cjs');

const library = path.resolve(__dirname, '..', 'library');
const encode = (content) => Buffer.from(content).toString('base64');
const unique = () => `TEST-${process.pid}-${Date.now()}`;
const baseInput = (id, kind = 'flow') => ({
  kind, id, name: 'Imported example', version: '1.0.0', description: 'A local package',
  type: 'Mobile Journey', scope: 'shared', html: 'flow.html',
  files: [
    {path: 'flow.html', data: encode('<!doctype html><html><body><main>Example</main></body></html>')},
    {path: 'assets/image.png', data: Buffer.from([137, 80, 78, 71]).toString('base64')}
  ]
});

test('imports flow files and generates draft metadata', () => {
  const id = unique();
  let target;
  try {
    const result = importPackage(baseInput(id));
    target = path.join(library, 'loyalty-flows', result.folder);
    assert.equal(result.id, id);
    assert.equal(result.path, `library/loyalty-flows/${result.folder}/metadata.json`);
    assert.ok(fs.existsSync(path.join(target, 'flow.html')));
    assert.ok(fs.existsSync(path.join(target, 'assets', 'image.png')));
    const metadata = JSON.parse(fs.readFileSync(path.join(target, 'metadata.json'), 'utf8'));
    assert.equal(metadata.status, 'draft');
    assert.equal(metadata.html, 'flow.html');
    assert.deepEqual(metadata.assets, ['assets/image.png']);
    assert.throws(() => importPackage(baseInput(id)), error => error instanceof ImportError && error.status === 409);
  } finally {
    if (target && fs.existsSync(target)) fs.rmSync(target, {recursive: true, force: true});
  }
});

test('imports a section with printSrc defaulting to its HTML', () => {
  const id = `test-section-${process.pid}-${Date.now()}`;
  let target;
  try {
    const input = baseInput(id, 'section');
    input.html = 'index.html';
    input.files[0].path = 'index.html';
    const result = importPackage(input);
    target = path.join(library, 'sections', result.folder);
    const metadata = JSON.parse(fs.readFileSync(path.join(target, 'metadata.json'), 'utf8'));
    assert.equal(metadata.printSrc, 'index.html');
    assert.equal(metadata.id, id);
  } finally {
    if (target && fs.existsSync(target)) fs.rmSync(target, {recursive: true, force: true});
  }
});

test('rejects traversal and invalid package data', () => {
  const id = unique();
  const traversal = baseInput(id);
  traversal.files[1].path = '../outside.png';
  assert.throws(() => importPackage(traversal), ImportError);
  const metadata = baseInput(id);
  metadata.files.push({path: 'metadata.json', data: encode('{}')});
  assert.throws(() => importPackage(metadata), ImportError);
  const missing = baseInput(id);
  missing.html = 'missing.html';
  assert.throws(() => importPackage(missing), ImportError);
  const pending = baseInput('PENDING');
  assert.throws(() => importPackage(pending), ImportError);
  const missingAsset = baseInput(id);
  missingAsset.files[0].data = encode('<html><body><main><img src="assets/missing.png"></main></body></html>');
  assert.throws(() => importPackage(missingAsset),
    error => error instanceof ImportError && /tham chiếu file chưa có/.test(error.message));
  const hiddenFile = baseInput(id);
  hiddenFile.files.push({path: '.DS_Store', data: encode('junk')});
  assert.throws(() => importPackage(hiddenFile),
    error => error instanceof ImportError && /\.DS_Store/.test(error.message));
});
