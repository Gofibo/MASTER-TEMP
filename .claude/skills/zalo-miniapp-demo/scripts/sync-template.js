// Cập nhật khuôn trong skill từ một app thật (sau khi cải tiến app H2B).
//   node sync-template.js <chung|daily> <thư mục app, ví dụ PUBLIC/H2BGLOBAL-MINIAPP>
// Chép index.html, assets/ và SPEC-*.md (đổi tên thành SPEC-THAM-KHAO-H2B.md). Không chép Refference/ hay ảnh lạ.
const fs = require('fs');
const path = require('path');
const [tpl, app] = process.argv.slice(2);
if (!['chung', 'daily'].includes(tpl) || !app) { console.error('Cách dùng: node sync-template.js <chung|daily> <thư mục app>'); process.exit(1); }
const dst = path.resolve(__dirname, '..', 'templates', tpl), srcApp = path.resolve(app);
if (!fs.existsSync(path.join(srcApp, 'index.html'))) { console.error('Không thấy index.html trong ' + srcApp); process.exit(1); }
fs.copyFileSync(path.join(srcApp, 'index.html'), path.join(dst, 'index.html'));
fs.rmSync(path.join(dst, 'assets'), { recursive: true, force: true });
fs.cpSync(path.join(srcApp, 'assets'), path.join(dst, 'assets'), { recursive: true });
const spec = fs.readdirSync(srcApp).find(x => /^SPEC-.*\.md$/.test(x));
if (spec) fs.copyFileSync(path.join(srcApp, spec), path.join(dst, 'SPEC-THAM-KHAO-H2B.md'));
console.log('Đã cập nhật templates/' + tpl + ' từ ' + srcApp);
