// Kiểm tra trang không bị tràn ngang trên điện thoại (390px và 360px) bằng iframe trong Edge headless
// (cửa sổ headless không thu nhỏ dưới ~477px nên phải dùng iframe).
//   node mobile-check.js <thư mục dự án> [thư mục ảnh ra]
// In: SW (chiều rộng nội dung) phải bằng CW (chiều rộng khung nhìn), zoom của khung máy < 1.
// Nếu truyền thư mục ảnh ra: chụp thêm mobile.png để xem bằng mắt.
const fs = require('fs');
const path = require('path');
const { fileUrl, tmpFile, runEdge } = require('./_edge');

const [srcDir, outDir] = process.argv.slice(2);
if (!srcDir) { console.error('Cách dùng: node mobile-check.js <srcDir> [outDir]'); process.exit(1); }
const app = fileUrl(path.join(srcDir, 'index.html'));
const frame = `<!doctype html><html><head><title>pending</title></head><body style="margin:0;display:flex;gap:20px;background:#888">
${[390, 360].map(w => `<iframe data-w="${w}" src="${app}" style="width:${w}px;height:2400px;border:0;background:#fff"></iframe>`).join('\n')}
<script>setTimeout(()=>{const r=[...document.querySelectorAll('iframe')].map(f=>{const d=f.contentDocument.documentElement,pb=f.contentDocument.getElementById('phoneBox');
const sw=d.scrollWidth,cw=d.clientWidth;return f.dataset.w+'px: SW='+sw+' CW='+cw+' zoom='+(pb&&pb.style.zoom||'1')+(sw>cw?'  <-- TRÀN NGANG':'  OK')});
document.title=r.join(' | ')},1200)</script></body></html>`;
const tmp = tmpFile('mobile.html');
fs.writeFileSync(tmp, frame);
const dom = runEdge(['--virtual-time-budget=4000', '--dump-dom', fileUrl(tmp)]);
const t = (dom.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || 'không đọc được';
console.log(t.split(' | ').join('\n'));
if (/TRÀN|pending|không đọc/.test(t)) process.exitCode = 1;
if (outDir) {
  fs.mkdirSync(path.resolve(outDir), { recursive: true });
  const out = path.join(path.resolve(outDir), 'mobile.png');
  runEdge(['--hide-scrollbars', '--window-size=800,1800', '--virtual-time-budget=3000', `--screenshot=${out}`, fileUrl(tmp)]);
  console.log('shot ' + out);
}
fs.unlinkSync(tmp);
