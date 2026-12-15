// Chụp màn hình các trạng thái của demo bằng Edge headless.
//
//   node shots.js <thư mục dự án> <thư mục ảnh ra> <variants.json|.js> [rộng=1500] [cao=1000]
//
// Biến môi trường:
//   PHONE=1      chỉ chụp khung điện thoại (nên dùng rộng 445, cao 920)
//   ONLY=a,b     chỉ chụp các biến thể có tên này
//   KEY=<khóa>   khóa sessionStorage (mặc định tự đọc từ index.html)
//
// File variants: { "ten-bien-the": { ...các trường state S muốn ghi đè..., _scroll, _mid, _js } }
//   _scroll: 1  cuộn #body xuống cuối     _mid: 520  cuộn #body tới vị trí này
//   _js: "..."  đoạn JS chạy sau khi app vẽ xong (vd "msgScroll()", "document.getElementById('oachat').scrollTop=1e5")
const fs = require('fs');
const path = require('path');
const { readApp, baseHref, fileUrl, tmpFile, runEdge } = require('./_edge');

const [srcDir, outDirArg, variantsFile, W = '1500', H = '1000'] = process.argv.slice(2);
if (!srcDir || !outDirArg || !variantsFile) {
  console.error('Cách dùng: node shots.js <srcDir> <outDir> <variants.json|.js> [W] [H]');
  process.exit(1);
}
const outDir = path.resolve(outDirArg);          // Edge cần đường dẫn tuyệt đối cho --screenshot
fs.mkdirSync(outDir, { recursive: true });
const variants = variantsFile.endsWith('.js')
  ? require(path.resolve(variantsFile))
  : JSON.parse(fs.readFileSync(variantsFile, 'utf8'));
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const { html, key } = readApp(srcDir);

for (const [name, v] of Object.entries(variants)) {
  if (only && !only.includes(name)) continue;
  const { _scroll, _mid, _js, ...patch } = v;
  let page = html.replace('<head>',
    `<head><base href="${baseHref(srcDir)}"><script>sessionStorage.${key}=${JSON.stringify(JSON.stringify(patch))}</script>`);
  if (process.env.PHONE) page = page.replace('</head>',
    '<style>.panel,.desc-col,.zoom-btn{display:none!important}.stage{grid-template-columns:429px!important;padding:8px!important;min-height:0!important}</style></head>');
  const after = [];
  if (_mid) after.push(`document.getElementById('body').scrollTop=${_mid === 1 ? 520 : _mid}`);
  if (_scroll) after.push(`document.getElementById('body').scrollTop=1e6`);
  if (_js) after.push(_js);
  if (after.length) page = page.replace('</body>', `<script>${after.join(';')}</script></body>`);
  const tmp = tmpFile(`shot-${name}.html`);
  fs.writeFileSync(tmp, page);
  const out = path.join(outDir, `${name}.png`);
  runEdge(['--hide-scrollbars', `--window-size=${W},${H}`, '--virtual-time-budget=1500', `--screenshot=${out}`, fileUrl(tmp)]);
  fs.unlinkSync(tmp);
  console.log(fs.existsSync(out) ? 'shot ' + out : 'LỖI không tạo được ' + out);
}
