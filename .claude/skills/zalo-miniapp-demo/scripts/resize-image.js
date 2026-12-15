// Resize ảnh chạy được trên Windows (PowerShell), macOS (sips), Linux (ImageMagick) — không cần cài thư viện Node.
//
//   node resize-image.js <ảnh vào> <ảnh ra.jpg> [--w 800] [--h 800] [--mode contain|cover|scale] [--q 84] [--bg F8F8F7]
//
//   contain : giữ trọn ảnh, đặt giữa khung w×h, nền --bg   (ảnh sản phẩm 800×800)
//   cover   : phủ kín khung w×h, cắt phần thừa             (banner 1200×675)
//   scale   : giữ tỉ lệ gốc, chỉ cần --w                    (ảnh tin tức 16:9 → 1200 rộng)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const a = process.argv.slice(2);
const [inp, out] = a.filter(x => !x.startsWith('--') && !/^\d+$/.test(x)).slice(0, 2);
const opt = (k, d) => { const i = a.indexOf('--' + k); return i >= 0 ? a[i + 1] : d };
if (!inp || !out) { console.error('Cách dùng: node resize-image.js <vào> <ra.jpg> [--w 800] [--h 800] [--mode contain|cover|scale] [--q 84] [--bg F8F8F7]'); process.exit(1); }
const W = +opt('w', 800), mode = opt('mode', 'contain'), Q = +opt('q', 84), BG = opt('bg', 'F8F8F7');
let H = +opt('h', mode === 'scale' ? 0 : 800);
const src = path.resolve(inp), dst = path.resolve(out);
fs.mkdirSync(path.dirname(dst), { recursive: true });

if (process.platform === 'win32') {
  execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'resize-image.ps1'),
    '-In', src, '-Out', dst, '-W', String(W), '-H', String(H || 800), '-Mode', mode, '-Quality', String(Q), '-Bg', '#' + BG], { stdio: 'inherit' });
} else if (process.platform === 'darwin') {
  // sips: --resampleWidth/-z (đặt cao rộng), --cropToHeightWidth, --padToHeightWidth
  const tmp = dst + '.tmp.jpg';
  const sips = (...x) => execFileSync('sips', x, { stdio: 'ignore' });
  sips('-s', 'format', 'jpeg', '-s', 'formatOptions', String(Q), src, '--out', tmp);
  const dim = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', tmp]).toString();
  const w0 = +dim.match(/pixelWidth: (\d+)/)[1], h0 = +dim.match(/pixelHeight: (\d+)/)[1];
  if (mode === 'scale') { sips('--resampleWidth', String(W), tmp); }
  else {
    const r = mode === 'cover' ? Math.max(W / w0, H / h0) : Math.min(W / w0, H / h0);
    sips('-z', String(Math.round(h0 * r)), String(Math.round(w0 * r)), tmp);
    if (mode === 'cover') sips('--cropToHeightWidth', String(H), String(W), tmp);
    else sips('--padToHeightWidth', String(H), String(W), '--padColor', BG, tmp);
  }
  fs.renameSync(tmp, dst);
  console.log(dst);
} else {
  const geo = mode === 'scale' ? `${W}x` : mode === 'cover' ? `${W}x${H}^` : `${W}x${H}`;
  const extra = mode === 'cover' ? ['-gravity', 'center', '-extent', `${W}x${H}`] : mode === 'contain' ? ['-background', '#' + BG, '-gravity', 'center', '-extent', `${W}x${H}`] : [];
  execFileSync('convert', [src, '-resize', geo, ...extra, '-quality', String(Q), dst], { stdio: 'inherit' });
  console.log(dst);
}
