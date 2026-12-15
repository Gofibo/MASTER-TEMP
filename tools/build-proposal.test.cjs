'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {buildProposal, BuildError} = require('../proposal-builder/build-proposal.cjs');

const root = path.resolve(__dirname, '..');
const demo = JSON.parse(fs.readFileSync(path.join(root, 'proposals', 'demo', 'proposal.json'), 'utf8'));

test('Build exports only selected packages and preserves working references', () => {
  const slug = `builder-test-${process.pid}-${Date.now()}`;
  const destination = path.join(root, 'output', slug);
  const proposal = JSON.parse(JSON.stringify(demo));
  proposal.id = slug;
  proposal.sections = proposal.sections.filter(section => ['overview', 'loyalty'].includes(section.id));
  proposal.loyaltyPrograms = proposal.loyaltyPrograms.filter(program => program.flows.some(flow => flow.id === 'LOY-001'));
  try {
    const result = buildProposal(proposal);
    assert.equal(result.sections, 2);
    assert.equal(result.flows, 1);
    assert.ok(fs.existsSync(path.join(destination, 'index.html')));
    assert.ok(fs.existsSync(path.join(destination, 'sections', 'overview', '01-overview.html')));
    assert.ok(fs.existsSync(path.join(destination, 'sections', 'loyalty', 'gallery.js')));
    assert.ok(!fs.existsSync(path.join(destination, 'sections', 'crm')));
    assert.ok(fs.existsSync(path.join(destination, 'loyalty-flows', 'LOY-001-point-redemption', 'flow.html')));
    assert.ok(!fs.existsSync(path.join(destination, 'loyalty-flows', 'LOY-002-earn-points')));
    const built = JSON.parse(fs.readFileSync(path.join(destination, 'proposal.json'), 'utf8'));
    assert.equal(built.loyaltyPrograms[0].flows[0].metadata, 'loyalty-flows/LOY-001-point-redemption/metadata.json');
    assert.equal(built.customer.logo, 'assets/customer-logo.png');
    assert.match(fs.readFileSync(path.join(destination, 'sections', 'overview', '01-overview.html'), 'utf8'), /"\.\.\/\.\.\/master\/tokens\.css"/);
    assert.match(fs.readFileSync(path.join(destination, 'index.html'), 'utf8'), /CNV_BUILDER_OUTPUT = true/);
    for (const file of ['tokens.css', 'visual/fonts.css', 'features/start.js', 'assets/cnv-cdp-logo.png']) {
      assert.ok(fs.existsSync(path.join(destination, 'master', file)), `Thiếu master/${file}`);
    }
    for (const relative of ['index.html', 'sections/overview/01-overview.html', 'sections/loyalty/index.html',
      'loyalty-flows/LOY-001-point-redemption/flow.html']) {
      const file = path.join(destination, relative);
      const html = fs.readFileSync(file, 'utf8');
      for (const match of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
        const link = match[1];
        if (!link || link.startsWith('#') || /^(?:https?:|data:|blob:|javascript:)/i.test(link)) continue;
        const target = path.resolve(path.dirname(file), link.split(/[?#]/)[0]);
        assert.ok(fs.existsSync(target), `${relative} references missing ${link}`);
      }
    }
    assert.throws(() => buildProposal(proposal), error => error instanceof BuildError && error.status === 409);
  } finally {
    fs.rmSync(destination, {recursive: true, force: true});
  }
});

test('Build rejects unsafe project identifiers', () => {
  assert.throws(() => buildProposal({...demo, id: '../escape'}), BuildError);
});

test('Build rejects draft packages outside simulation mode', () => {
  assert.throws(() => buildProposal({...demo, id: `approval-test-${process.pid}`, simulation: false}),
    error => error instanceof BuildError && /chưa được duyệt/.test(error.message));
});

test('Build rejects flows without a unique published ID', () => {
  const proposal = JSON.parse(JSON.stringify(demo));
  proposal.id = `pending-test-${process.pid}`;
  proposal.loyaltyPrograms[0].flows[0].id = 'PENDING';
  assert.throws(() => buildProposal(proposal),
    error => error instanceof BuildError && /ID chính thức/.test(error.message));
});
