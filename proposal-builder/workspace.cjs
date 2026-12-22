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
const AI_GUIDE_FILES = [
  ['docs/PROMPT_MAU_CHO_AI.md', 'PROMPT_MAU_CHO_AI.md'],
  ['docs/HUONG_DAN_SU_DUNG_A_DEN_Z.md', 'HUONG_DAN_SU_DUNG_A_DEN_Z.md'],
  ['docs/VISUAL_GUIDELINE.md', 'VISUAL_GUIDELINE.md'],
  ['docs/MODULE_AUTHORING.md', 'MODULE_AUTHORING.md'],
  ['docs/LOYALTY_FLOW_GUIDELINE.md', 'LOYALTY_FLOW_GUIDELINE.md'],
  ['docs/MINIAPP_UPLOAD_SPEC.md', 'MINIAPP_UPLOAD_SPEC.md'],
  ['docs/MINIAPP_FEATURE_GUIDELINE.md', 'MINIAPP_FEATURE_GUIDELINE.md'],
  ['docs/specs/mini-app-business-logic.md', 'mini-app-business-logic.md'],
  ['docs/specs/quote-builder-saas.md', 'quote-builder-saas.md'],
  ['docs/SECTION_01_OVERVIEW.md', 'SECTION_01_OVERVIEW.md'],
  ['docs/SECTION_04_POS_INTEGRATION.md', 'SECTION_04_POS_INTEGRATION.md'],
  ['docs/SECTION_05_CDP.md', 'SECTION_05_CDP.md'],
  ['docs/SECTION_06_CRM.md', 'SECTION_06_CRM.md'],
  ['docs/SECTION_07_QUOTE.md', 'SECTION_07_QUOTE.md'],
  ['master/tokens.css', 'tokens.css'],
];

function guidesDir(root) {
  return typeof root === 'string' ? path.join(root, 'docs') : path.join(root.workspace, 'huong-dan-ai');
}

// Đồng bộ bộ tài liệu tham chiếu AI ra thư mục `huong-dan-ai/` ngay trong Workspace người dùng.
// Không xóa bất kỳ file nào người dùng tự thêm vào đó; chỉ cập nhật các file hướng dẫn chuẩn đi kèm app.
function syncAiGuides(root) {
  if (typeof root === 'string') return { directory: guidesDir(root), synced: 0, mode: 'legacy' };
  const targetDir = guidesDir(root);
  fs.mkdirSync(targetDir, { recursive: true });
  let synced = 0;
  for (const [srcRel, destName] of AI_GUIDE_FILES) {
    const src = path.join(root.system, srcRel);
    if (!fs.existsSync(src)) continue;
    const dest = path.join(targetDir, destName);
    const content = fs.readFileSync(src);
    let unchanged = false;
    if (fs.existsSync(dest)) {
      try {
        const current = fs.readFileSync(dest);
        unchanged = current.length === content.length && current.equals(content);
      } catch { unchanged = false; }
    }
    if (!unchanged) {
      const tmp = `${dest}.tmp`;
      fs.writeFileSync(tmp, content);
      fs.renameSync(tmp, dest);
      synced += 1;
    }
  }
  return { directory: targetDir, synced, mode: 'workspace' };
}

// Đồng bộ các tính năng Mini App chuẩn từ bộ cài sang Workspace khi nâng cấp app.
// Không xóa tính năng người dùng tự thêm; giữ lại bản cũ trong .versions/ để vẫn có thể quay lại nếu cần.
function compareSemver(a, b) {
  const aa = String(a || '').split('.').map(Number);
  const bb = String(b || '').split('.').map(Number);
  for (let i = 0; i < 3; i++) if ((aa[i] || 0) !== (bb[i] || 0)) return (aa[i] || 0) - (bb[i] || 0);
  return 0;
}
function syncBuiltinFeatures(root) {
  if (typeof root === 'string') return { synced: [], upgradedClients: 0, mode: 'legacy' };
  const srcBase = path.join(root.system, 'mini-app-builder', 'features');
  const destBase = path.join(root.workspace, 'library', 'mini-app-features');
  if (!fs.existsSync(srcBase)) return { synced: [], upgradedClients: 0, mode: 'workspace' };
  fs.mkdirSync(destBase, { recursive: true });
  const versionRe = /^\d+\.\d+\.\d+$/;
  const idRe = /^[a-z][a-z0-9-]*$/;
  const synced = [];
  const builtinVersions = new Map();
  for (const id of fs.readdirSync(srcBase).sort()) {
    if (!idRe.test(id)) continue;
    const srcDir = path.join(srcBase, id);
    const srcManifestFile = path.join(srcDir, 'feature.json');
    if (!fs.existsSync(srcManifestFile) || !fs.statSync(srcDir).isDirectory()) continue;
    let srcManifest;
    try { srcManifest = JSON.parse(fs.readFileSync(srcManifestFile, 'utf8')); } catch { continue; }
    if (!srcManifest || srcManifest.id !== id || !versionRe.test(srcManifest.version || '')) continue;
    builtinVersions.set(id, srcManifest.version);
    const destDir = path.join(destBase, id);
    const destManifestFile = path.join(destDir, 'feature.json');
    const archiveOf = (ver) => path.join(destBase, '.versions', id, ver);
    let needCopy = false;
    if (!fs.existsSync(destManifestFile)) {
      needCopy = true;
    } else {
      let destManifest;
      try { destManifest = JSON.parse(fs.readFileSync(destManifestFile, 'utf8')); } catch { destManifest = null; }
      const destVer = destManifest?.version;
      if (!versionRe.test(destVer || '') || compareSemver(srcManifest.version, destVer) > 0) {
        if (versionRe.test(destVer || '') && !fs.existsSync(path.join(archiveOf(destVer), 'feature.json'))) {
          fs.mkdirSync(path.dirname(archiveOf(destVer)), { recursive: true });
          fs.cpSync(destDir, archiveOf(destVer), { recursive: true });
        }
        needCopy = true;
      }
    }
    if (needCopy) {
      const staging = fs.mkdtempSync(path.join(destBase, `.sync-${id}-`));
      try {
        fs.cpSync(srcDir, staging, { recursive: true });
        fs.rmSync(destDir, { recursive: true, force: true });
        fs.renameSync(staging, destDir);
      } catch (error) {
        fs.rmSync(staging, { recursive: true, force: true });
        throw error;
      }
      const verDir = archiveOf(srcManifest.version);
      fs.mkdirSync(path.dirname(verDir), { recursive: true });
      fs.rmSync(verDir, { recursive: true, force: true });
      fs.cpSync(srcDir, verDir, { recursive: true });
      synced.push(id);
    } else if (!fs.existsSync(path.join(archiveOf(srcManifest.version), 'feature.json'))) {
      fs.mkdirSync(path.dirname(archiveOf(srcManifest.version)), { recursive: true });
      fs.cpSync(destDir, archiveOf(srcManifest.version), { recursive: true });
    }
  }
  let upgradedClients = 0;
  const clientsDir = path.join(root.workspace, 'customers', 'mini-apps');
  if (fs.existsSync(clientsDir) && builtinVersions.size) {
    for (const slug of fs.readdirSync(clientsDir)) {
      const lockFile = path.join(clientsDir, slug, 'features.lock.json');
      if (!fs.existsSync(lockFile)) continue;
      try {
        const lock = JSON.parse(fs.readFileSync(lockFile, 'utf8'));
        if (lock?.format !== 1 || !lock.versions || typeof lock.versions !== 'object') continue;
        let changed = false;
        for (const [id, lockedVer] of Object.entries(lock.versions)) {
          const sysVer = builtinVersions.get(id);
          if (!sysVer || !versionRe.test(lockedVer || '')) continue;
          if (sysVer.split('.')[0] === lockedVer.split('.')[0] && compareSemver(sysVer, lockedVer) > 0) {
            lock.versions[id] = sysVer;
            changed = true;
          }
        }
        if (changed) {
          const tmp = `${lockFile}.tmp`;
          fs.writeFileSync(tmp, JSON.stringify(lock, null, 2) + '\n');
          fs.renameSync(tmp, lockFile);
          upgradedClients += 1;
        }
      } catch { /* Bỏ qua file khóa lỗi để không chặn khởi động. */ }
    }
  }
  return { synced, upgradedClients, mode: 'workspace' };
}

// Used by HTTP servers: resolve symlinks inside the selected resource tree only.
function canServe(root, target, ...parts) {
  const { base } = locate(root, ...parts);
  return inside(canonical(base), canonical(target));
}
module.exports = { FORMAT, MARKER, CONFIG, ROUTES, AI_GUIDE_FILES, context, open, fromEnvironment, file, locate, guidesDir, syncAiGuides, syncBuiltinFeatures, canServe, canonical, inside };
