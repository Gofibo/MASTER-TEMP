'use strict';
// Hook sau khi đóng gói:
// 1. Lọc thư viện demo riêng cho bộ cài (không đụng vào repo) & đổi tên SEC-QUOTE-002 thành "Báo Giá Mẫu".
// 2. Nhúng icon.ico (chữ G đỏ) và thông tin phiên bản trực tiếp vào file .exe Windows ngay trên macOS (không cần Wine).
const fs = require('node:fs');
const path = require('node:path');
const ResEdit = require('resedit');

const EXCLUDED_PACKAGE_MODULES = [
  'sections/SEC-MINIAPP-004',
  'sections/quote',
  'loyalty-flows/ELE-FLOW-004',
  'loyalty-flows/ELE-FLOW-005',
  'loyalty-flows/ELE-FLOW-006',
];

function customizePackagedLibrary(libraryDir) {
  if (!fs.existsSync(libraryDir)) throw new Error(`Missing packaged library directory: ${libraryDir}`);
  let removed = 0;
  for (const rel of EXCLUDED_PACKAGE_MODULES) {
    const target = path.join(libraryDir, rel);
    if (fs.existsSync(target)) {
      fs.rmSync(target, { recursive: true, force: true });
      removed += 1;
    }
  }
  const quoteMetaPath = path.join(libraryDir, 'sections', 'SEC-QUOTE-002', 'module.json');
  let renamed = false;
  if (fs.existsSync(quoteMetaPath)) {
    const meta = JSON.parse(fs.readFileSync(quoteMetaPath, 'utf8'));
    meta.name = 'Báo Giá Mẫu';
    meta.description = 'Báo giá mẫu dựng bằng Quote Builder.';
    meta.status = 'approved';
    fs.writeFileSync(quoteMetaPath, JSON.stringify(meta, null, 2) + '\n');
    renamed = true;
  }
  return { removed, renamed };
}

function patchWindowsExecutable(exePath, icoPath, meta = {}) {
  if (!fs.existsSync(exePath)) throw new Error(`Missing Windows executable: ${exePath}`);
  if (!fs.existsSync(icoPath)) throw new Error(`Missing Windows icon: ${icoPath}`);

  const exeData = fs.readFileSync(exePath);
  const exe = ResEdit.NtExecutable.from(exeData, { ignoreCert: true });
  const res = ResEdit.NtExecutableResource.from(exe);

  const iconFile = ResEdit.Data.IconFile.from(fs.readFileSync(icoPath));
  const existingGroups = ResEdit.Resource.IconGroupEntry.fromEntries(res.entries);
  const groupId = existingGroups[0]?.id ?? 1;
  const lang = existingGroups[0]?.lang ?? 1033;
  ResEdit.Resource.IconGroupEntry.replaceIconsForResource(
    res.entries,
    groupId,
    lang,
    iconFile.icons.map((item) => item.data)
  );

  const viList = ResEdit.Resource.VersionInfo.fromEntries(res.entries);
  if (viList.length) {
    const vi = viList[0];
    const [maj = 1, min = 0, pat = 0] = String(meta.version || '1.2.1').split('-')[0].split('.').map((n) => Number(n) || 0);
    vi.setFileVersion(maj, min, pat, 0, lang);
    vi.setProductVersion(maj, min, pat, 0, lang);
    const langs = vi.getAllLanguagesForStringValues();
    const targetLangs = langs.length ? langs : [{ lang: 1033, codepage: 1200 }];
    for (const pair of targetLangs) {
      vi.setStringValues(pair, {
        FileDescription: meta.productName || 'GOFIBO Proposal Builder',
        ProductName: meta.productName || 'GOFIBO Proposal Builder',
        CompanyName: meta.companyName || 'GOFIBO',
        OriginalFilename: path.basename(exePath),
        InternalName: meta.productName || 'GOFIBO Proposal Builder',
      });
    }
    vi.outputToResourceEntries(res.entries);
  }

  res.outputResource(exe);
  const patched = Buffer.from(exe.generate());
  fs.writeFileSync(exePath, patched);
  return { groupId, iconCount: iconFile.icons.length, bytes: patched.length };
}

async function afterPack(context) {
  const productFilename = context.packager.appInfo.productFilename || context.packager.appInfo.productName || 'GOFIBO Proposal Builder';
  const libraryDir = context.electronPlatformName === 'darwin'
    ? path.join(context.appOutDir, `${productFilename}.app`, 'Contents', 'Resources', 'app', 'library')
    : path.join(context.appOutDir, 'resources', 'app', 'library');

  const libResult = customizePackagedLibrary(libraryDir);
  console.log(`  • customized packaged library (removed=${libResult.removed}, renamed SEC-QUOTE-002=${libResult.renamed})`);

  if (context.electronPlatformName === 'win32') {
    const exePath = path.join(context.appOutDir, `${productFilename}.exe`);
    const icoPath = path.resolve(__dirname, '../build/icon.ico');
    const result = patchWindowsExecutable(exePath, icoPath, {
      productName: context.packager.appInfo.productName || 'GOFIBO Proposal Builder',
      version: context.packager.appInfo.version,
      companyName: 'GOFIBO',
    });
    console.log(`  • patched Windows exe icon (${result.iconCount} sizes, group #${result.groupId}) → ${path.basename(exePath)}`);
  }
}

module.exports = afterPack;
module.exports.customizePackagedLibrary = customizePackagedLibrary;
module.exports.patchWindowsExecutable = patchWindowsExecutable;
module.exports.EXCLUDED_PACKAGE_MODULES = EXCLUDED_PACKAGE_MODULES;
