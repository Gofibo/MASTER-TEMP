// Dựng nhanh một dự án Zalo Mini App demo mới từ khuôn có sẵn trong skill (templates/chung | templates/daily).
//
//   node new-project.js --template chung --name ABC-MINIAPP --brand "ABC Shop" --short ABC [tùy chọn]
//
// Bắt buộc:
//   --template  chung | daily      chung = app bán lẻ (Guest/Thành viên, Flash Sales, Ưu đãi, Tin tức)
//                                  daily = đủ vai trò, khách lẻ mua được, đại lý đổi giao diện
//   --name      tên thư mục dự án  (VIẾT-HOA-GẠCH-NỐI, đuôi -MINIAPP), ví dụ ABC-MINIAPP
//   --brand     tên thương hiệu / OA hiển thị, ví dụ "ABC Shop"
//   --short     tên viết tắt (mã đơn, nhãn hình sản phẩm), ví dụ ABC
// Tùy chọn:
//   --logo <file>   ảnh logo của khách (sẽ resize về assets/logo.jpg)
//   --key <khóa>    khóa sessionStorage (mặc định: <short thường>_<template>)
//   --out <thư mục> thư mục cha chứa dự án (mặc định: ./PUBLIC nếu có, không thì thư mục hiện tại)
//   --force         ghi đè nếu thư mục đã tồn tại
//
// Script chỉ lo phần "đổi thương hiệu" cơ học. Dữ liệu ngành hàng (sản phẩm, ảnh, voucher, màu...) và
// RULES vẫn phải làm tiếp — script in ra danh sách việc còn lại ở cuối.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.length === 0) { console.log(fs.readFileSync(__filename, 'utf8').split('\n').filter(l => l.startsWith('//')).map(l => l.slice(3)).join('\n')); process.exit(0); }
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d };
const need = (k) => { const v = opt(k); if (!v) { console.error(`Thiếu --${k}. Chạy với --help để xem cách dùng.`); process.exit(1); } return v };

const tpl = need('template'), name = need('name'), brand = need('brand'), short = need('short');
if (!['chung', 'daily'].includes(tpl)) { console.error('--template phải là chung hoặc daily'); process.exit(1); }
const key = opt('key', `${short.toLowerCase().replace(/[^a-z0-9]/g, '')}_${tpl}`);
const skillRoot = path.resolve(__dirname, '..');
const src = path.join(skillRoot, 'templates', tpl);
const outParent = path.resolve(opt('out', fs.existsSync(path.resolve('PUBLIC')) ? 'PUBLIC' : '.'));
const dst = path.join(outParent, name);
if (fs.existsSync(dst) && !argv.includes('--force')) { console.error(`Đã có ${dst} — thêm --force nếu muốn ghi đè.`); process.exit(1); }

// 1. Copy khuôn (bỏ SPEC tham khảo của H2B)
fs.mkdirSync(dst, { recursive: true });
fs.cpSync(path.join(src, 'assets'), path.join(dst, 'assets'), { recursive: true });
fs.copyFileSync(path.join(src, 'index.html'), path.join(dst, 'index.html'));
const cnv = path.join(skillRoot, 'templates', 'chung', 'assets', 'cnvcdp-logo.png');
if (fs.existsSync(cnv)) fs.copyFileSync(cnv, path.join(dst, 'assets', 'cnvcdp-logo.png'));

// 2. Đổi thương hiệu trong index.html (giữ kiểu xuống dòng gốc)
const f = path.join(dst, 'index.html');
let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n'); s = s.replace(/\r\n/g, '\n');
const all = (a, b) => { s = s.split(a).join(b) };
all('h2b_chung', key); all('h2b_daily', key);
all('h2b-logo.jpg', 'logo.jpg');
all('h2bglobal.demo', `${short.toLowerCase().replace(/[^a-z0-9]/g, '')}.demo`);
all('H2BNEW', `${short.toUpperCase()}NEW`);
all('H2B GLOBAL', brand.toUpperCase());
all('H2B Global', brand);
all('H2B', short);
fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s);

// 3. Logo
const logoDst = path.join(dst, 'assets', 'logo.jpg');
fs.renameSync(path.join(dst, 'assets', 'h2b-logo.jpg'), logoDst);
if (opt('logo')) {
  execFileSync(process.execPath, [path.join(__dirname, 'resize-image.js'), opt('logo'), logoDst, '--w', '738', '--mode', 'scale', '--q', '90'], { stdio: 'inherit' });
}

// 4. Spec khởi đầu
const spec = `# ${brand} · Spec App Mô Phỏng (${tpl === 'chung' ? 'Chung' : 'Đại Lý'})

> Khuôn: templates/${tpl}. Tham khảo spec gốc của H2B: ${path.join('.claude/skills/zalo-miniapp-demo/templates', tpl, 'SPEC-THAM-KHAO-H2B.md')}
> Cập nhật file này mỗi khi thêm / bớt tính năng.

## 1. Brief
| Mục | Giá trị |
|---|---|
| Thương hiệu / OA | ${brand} |
| Ngành hàng | (điền) |
| Mô hình bán / vai trò | (điền) |
| Màu chủ đạo | (điền) |

## 2. Vai trò và luồng
(điền theo \`references/playbook.md\` §2)

## 3. Quy tắc nghiệp vụ MINH HỌA
(điền)

## 4. Câu hỏi còn mở cho khách
(điền)
`;
fs.writeFileSync(path.join(dst, `SPEC-${name.replace(/-MINIAPP$/, '')}.md`), spec);

// 5. Kiểm tra + báo cáo việc còn lại
let check = '';
try { check = execFileSync(process.execPath, [path.join(__dirname, 'syntax-check.js'), dst]).toString().trim(); } catch (e) { check = 'SYNTAX_ERROR ' + e.message; }
const left = (s.match(/h2b/gi) || []).length;
const assets = fs.readdirSync(path.join(dst, 'assets')).filter(x => /^(sp-|news-|banner)/.test(x));
console.log(`
Đã tạo: ${dst}
  khuôn: ${tpl} | thương hiệu: ${brand} | viết tắt: ${short} | khóa sessionStorage: ${key}
  kiểm tra cú pháp: ${check}
  chữ "h2b" còn sót trong index.html: ${left}

VIỆC CÒN LẠI (xem references/playbook.md):
  [ ] Thay dữ liệu ngành hàng trong index.html: CATS, P (sản phẩm), VOUCHERS, TIERS, MINORDER, SHIP/FREESHIP, CTV_RATE,
      MEM_TIERS/AG_TIERS, ME, ROLES, RULES, ROLE_NAV, NEWS, nội dung trang đại lý / affiliate / mẫu tin nhắn
  [ ] Thay ảnh khuôn (đang là ảnh H2B): ${assets.join(', ')}
      → resize bằng: node scripts/resize-image.js <ảnh gốc> ${path.join(dst, 'assets', 'sp-xxx.jpg')} --w 800 --h 800 --mode contain
  [ ] Đổi bảng màu \`:root{--g;--g2;--gold;...}\`, \`<meta theme-color>\`, nền header (#111) theo thương hiệu${opt('logo') ? '' : '\n  [ ] Chưa có --logo: đặt logo khách vào assets/logo.jpg'}
  [ ] Viết lại \`.lead\` ở cột 1 và thẻ GHI CHÚ cột 3 cho đúng mô hình của khách
  [ ] Chạy: node scripts/syntax-check.js ${dst}   rồi chụp ảnh / flow test (references/verification.md)
  [ ] Điền spec ${path.join(dst, `SPEC-${name.replace(/-MINIAPP$/, '')}.md`)}${tpl === 'daily' ? '\n  [ ] Khuôn daily chưa có logo CNV CDP ở góc dưới: thêm theo module P trong references/screens.md' : ''}
`);
