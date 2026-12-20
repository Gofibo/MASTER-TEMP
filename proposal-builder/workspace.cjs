'use strict';
// Một nơi quyết định file thuộc hệ thống, thư viện hay hồ sơ khách.
// Root dạng chuỗi giữ cách chạy cũ; context tách dữ liệu khỏi bộ cài.
const fs = require('node:fs');
const path = require('node:path');
const FORMAT = 1;
const MARKER = 'workspace.json';
const CONFIG = '.cnv-workspace.json';
const ROUTES = [
  ['library/sections/_shared', null],
  ['library/use-cases', null],
  ['library/knowledge', null],
  ['library', 'library'],
  ['output', 'customers/proposals'],
  ['mini-app-builder/features', 'library/mini-app-features'],
  ['mini-app-builder/clients', 'customers/mini-apps'],
  ['mini-app-builder/dist', 'customers/mini-app-exports'],
  ['proposal-builder/quotes', 'customers/quotes'],
  ['quote-builder/clients', 'customers/quote-builder'],
];
const inside = (parent, child) => child === parent || child.startsWith(parent + path.sep);
// Resolve existing ancestors too, so symlink aliases cannot bypass overlap checks.
function canonical(value) {
  const absolute = path.resolve(value);
  if (fs.existsSync(absolute)) return fs.realpathSync(absolute);
  return path.join(canonical(path.dirname(absolute)), path.basename(absolute));
}
function context(system, workspace) {
  system = canonical(system);
  workspace = canonical(workspace);
  if (inside(system, workspace) || inside(workspace, system)) throw new Error('Thư mục làm việc phải nằm ngoài thư mục hệ thống, không chứa lẫn nhau.');
  return Object.freeze({ system, workspace });
}
function open(system, workspace) {
  const root = context(system, workspace);
  const manifest = JSON.parse(fs.readFileSync(path.join(root.workspace, MARKER), 'utf8'));
  if (manifest.kind !== 'cnv-proposal-workspace' || manifest.format !== FORMAT) throw new Error('Thư mục làm việc không đúng định dạng hoặc cần chuyển đổi phiên bản.');
  for (const directory of ['library/sections', 'library/loyalty-flows', 'library/mini-app-features', 'customers/proposals', 'customers/mini-apps', 'customers/mini-app-exports', 'customers/quotes']) {
    if (!fs.statSync(path.join(root.workspace, directory)).isDirectory()) throw new Error(`Thiếu thư mục làm việc: ${directory}`);
  }
  return root;
}
function fromEnvironment(system) {
  const envDir = process.env.CNV_WORKSPACE_DIR;
  if (typeof envDir === 'string' && envDir.trim().toLowerCase() === 'legacy') return path.resolve(system);
  const config = path.join(system, CONFIG);
  const selected = envDir || (fs.existsSync(config) ? JSON.parse(fs.readFileSync(config, 'utf8')).workspace : null);
  if (selected !== null && (typeof selected !== 'string' || !path.isAbsolute(selected))) throw new Error('Đường dẫn thư mục làm việc phải là đường dẫn tuyệt đối.');
  return selected ? open(system, selected) : path.resolve(system);
}
function locate(root, ...parts) {
  const logical = parts.join('/').split(path.sep).join('/');
  if (path.isAbsolute(logical) || logical.split('/').some((part) => part === '..' || part.includes('\\') || part.includes('\0'))) throw new Error('Đường dẫn không hợp lệ.');
  if (typeof root === 'string') return { base: root, file: path.join(root, logical) };
  const route = ROUTES.find(([prefix]) => logical === prefix || logical.startsWith(prefix + '/'));
  if (!route || route[1] === null) return { base: root.system, file: path.join(root.system, logical) };
  const base = path.join(root.workspace, route[1]);
  return { base, file: path.join(base, logical.slice(route[0].length)) };
}
const file = (root, ...parts) => locate(root, ...parts).file;
// Used by HTTP servers: resolve symlinks inside the selected resource tree only.
function canServe(root, target, ...parts) {
  const { base } = locate(root, ...parts);
  return inside(canonical(base), canonical(target));
}
module.exports = { FORMAT, MARKER, CONFIG, ROUTES, context, open, fromEnvironment, file, locate, canServe, canonical, inside };
