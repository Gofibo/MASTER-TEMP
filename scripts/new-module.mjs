#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import library from '../proposal-builder/import-library.cjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const flowTypes = new Set(['Static Image', 'Motion', 'Code-based', 'Mobile Journey']);

function usage() {
  console.error('Usage:\n  node scripts/new-module.mjs section <slug> --name "Name"\n  node scripts/new-module.mjs flow "Tên thư mục" --type "Mobile Journey"');
}

function parseArgs(args) {
  const [kind, slug, ...rest] = args;
  if (!['section', 'flow'].includes(kind) || !slug) return null;
  const options = {};
  for (let i = 0; i < rest.length; i += 1) {
    const key = rest[i];
    if (!['--name', '--type'].includes(key) || !rest[i + 1] || rest[i + 1].startsWith('--')) return null;
    options[key.slice(2)] = rest[++i];
  }
  if (kind === 'flow') {
    if (!flowTypes.has(options.type)) return null;
    const folder = library.flowFolder(slug);
    return { kind, folder, slug: library.slugify(folder), name: options.name || folder, type: options.type };
  }
  if (!options.name) return null;
  if (options.type) return null;
  const cleanSlug = slug.toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) return null;
  return { kind, folder: cleanSlug, slug: cleanSlug, ...options };
}

function copyTemplate(templateDir, destination, substitutions) {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(templateDir, { withFileTypes: true })) {
    if (entry.name.endsWith('.md')) continue;
    const source = path.join(templateDir, entry.name);
    const target = path.join(destination, entry.name);
    if (entry.isDirectory()) copyTemplate(source, target, substitutions);
    else {
      let contents = fs.readFileSync(source, 'utf8');
      for (const [key, value] of Object.entries(substitutions)) contents = contents.replaceAll(`__${key}__`, value);
      fs.writeFileSync(target, contents, { flag: 'wx' });
    }
  }
}

let input = null;
try { input = parseArgs(process.argv.slice(2)); } catch (error) { console.error(error.message); }
if (!input) { usage(); process.exitCode = 2; }
else {
  const isFlow = input.kind === 'flow';
  const { folder } = input;
  const library = path.join(root, 'library', isFlow ? 'loyalty-flows' : 'sections');
  const destination = path.join(library, folder);
  if (fs.existsSync(destination)) {
    console.error(`Package đã tồn tại: ${path.relative(root, destination)}`);
    process.exitCode = 1;
  } else {
    const template = path.join(root, 'templates', 'modules', isFlow ? 'flow' : 'section');
    const substitutions = { ID: folder, NAME: input.name, SLUG: input.slug, TYPE: input.type || '' };
    try {
      copyTemplate(template, destination, substitutions);
      console.log(`Đã tạo ${input.kind}: ${path.relative(root, destination)}`);
      if (isFlow) console.log('Gắn thẻ automation: mở Proposal Builder, bấm nút Thẻ cạnh tên luồng.');
      console.log('Tiếp theo: cập nhật metadata, nội dung/asset, rồi chạy node scripts/validate-library.mjs.');
    } catch (error) {
      fs.rmSync(destination, { recursive: true, force: true });
      console.error(error.message);
      process.exitCode = 1;
    }
  }
}
