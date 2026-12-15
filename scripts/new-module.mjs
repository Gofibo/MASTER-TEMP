#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const flowTypes = new Set(['Static Image', 'Motion', 'Code-based', 'Mobile Journey']);

function usage() {
  console.error('Usage:\n  node scripts/new-module.mjs section <slug> --name "Name"\n  node scripts/new-module.mjs flow <slug> --name "Name" --type "Mobile Journey"');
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
  if (!options.name || (kind === 'flow' && !flowTypes.has(options.type))) return null;
  if (kind === 'section' && options.type) return null;
  const cleanSlug = slug.toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) return null;
  return { kind, slug: cleanSlug, ...options };
}

function readJson(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (error) { throw new Error(`Không đọc được metadata ${path.relative(root, file)}: ${error.message}`); }
}

function nextFlowId() {
  const base = path.join(root, 'library', 'loyalty-flows');
  let highest = 0;
  function visit(folder) {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
      const child = path.join(folder, entry.name);
      const metadata = path.join(child, 'metadata.json');
      if (fs.existsSync(metadata)) {
        const id = readJson(metadata).id;
        const match = typeof id === 'string' && /^LOY-(\d{3,})$/.exec(id);
        if (match) highest = Math.max(highest, Number(match[1]));
      }
      visit(child);
    }
  }
  visit(base);
  return `LOY-${String(highest + 1).padStart(3, '0')}`;
}

function copyTemplate(templateDir, destination, substitutions) {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(templateDir, { withFileTypes: true })) {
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

const input = parseArgs(process.argv.slice(2));
if (!input) { usage(); process.exitCode = 2; }
else {
  const isFlow = input.kind === 'flow';
  const id = isFlow ? nextFlowId() : input.slug;
  const folder = isFlow ? `${id}-${input.slug}` : input.slug;
  const library = path.join(root, 'library', isFlow ? 'loyalty-flows' : 'sections');
  const destination = path.join(library, folder);
  if (fs.existsSync(destination)) {
    console.error(`Package đã tồn tại: ${path.relative(root, destination)}`);
    process.exitCode = 1;
  } else {
    const template = path.join(root, 'templates', 'modules', isFlow ? 'flow' : 'section');
    const substitutions = { ID: id, NAME: input.name, SLUG: input.slug, TYPE: input.type || '' };
    try {
      copyTemplate(template, destination, substitutions);
      console.log(`Đã tạo ${input.kind}: ${path.relative(root, destination)}`);
      console.log(`ID: ${id} · version 1.0.0 · status draft`);
      console.log('Tiếp theo: cập nhật metadata, nội dung/asset, rồi chạy node scripts/validate-library.mjs.');
    } catch (error) {
      fs.rmSync(destination, { recursive: true, force: true });
      console.error(error.message);
      process.exitCode = 1;
    }
  }
}
