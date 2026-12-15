'use strict';
// THẺ AUTOMATION VÀ MẪU TIN ZNS: đọc danh mục thẻ và lưu thẻ vào tờ khai của luồng.
const fs = require('node:fs');
const path = require('node:path');
const { ImportError } = require('./import-library.cjs');

const fail = (message, status) => { throw new ImportError(message, status); };

// Danh mục là các bảng trong library/use-cases/automation-tags.md.
function readTags(root) {
  const file = path.join(root, 'library', 'use-cases', 'automation-tags.md');
  const tags = [];
  let group = '';
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (line.startsWith('### ')) group = line.slice(4).replace(/ \(\d+\)$/, '');
    const row = /^\| `((?:LOY-automation\.|MES-)[a-z0-9_]+)` \| (.+?) \|/.exec(line);
    if (row) tags.push({ tag: row[1], name: row[2], group });
  }
  return tags;
}

function saveTags(root, input) {
  const { flow, tags } = input || {};
  const base = path.join(root, 'library', 'loyalty-flows');
  const folder = fs.readdirSync(base, { withFileTypes: true })
    .find((entry) => entry.isDirectory() && entry.name.normalize('NFC') === flow);
  const file = folder && path.join(base, folder.name, 'metadata.json');
  if (!file || !fs.existsSync(file)) fail('Không tìm thấy luồng trong thư viện.', 404);
  const known = readTags(root).map((item) => item.tag);
  if (!Array.isArray(tags) || tags.some((tag) => !known.includes(tag))) fail('Có thẻ không nằm trong danh mục.');
  const meta = JSON.parse(fs.readFileSync(file, 'utf8'));
  meta.automations = known.filter((tag) => tags.includes(tag));
  fs.writeFileSync(file, JSON.stringify(meta, null, 2) + '\n');
  return { flow, automations: meta.automations };
}

module.exports = { readTags, saveTags };
