// Chạy thử một luồng bấm trong demo (Edge headless) và in nhật ký.
//
//   node flow.js <thư mục dự án> <test.js>
//
// test.js là đoạn JS chạy TRONG trang sau khi app tải xong (state đã được xóa, S=init(), draw()).
// Có sẵn:
//   c(selector)      bấm phần tử (ghi "MISSING selector" nếu không có)
//   log(...parts)    ghi một dòng nhật ký
//   q(selector)      document.querySelector
//   qa(selector)     mảng document.querySelectorAll
//   st()             tóm tắt nhanh: role, screen, sheet, share, stack, tiêu đề header
// và mọi biến của app (S, draw, go, init, P, ...).
//
// Ví dụ test.js:
//   c('[data-nav="agent:policy"]'); log('policy', st(), 'terms=' + qa('.term').length);
//   c('[data-back]'); log('back', st());
const fs = require('fs');
const path = require('path');
const { readApp, baseHref, fileUrl, tmpFile, runEdge } = require('./_edge');

const [srcDir, testFile] = process.argv.slice(2);
if (!srcDir || !testFile) { console.error('Cách dùng: node flow.js <srcDir> <test.js>'); process.exit(1); }
const { html, key } = readApp(srcDir);
const testCode = fs.readFileSync(testFile, 'utf8');

const harness = `<script>
const __log=[];const log=(...a)=>__log.push(a.join(' '));
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const c=s=>{const el=q(s);if(!el){log('  MISSING '+s);return}el.click()};
const st=()=>'role='+S.role+' screen='+S.screen+' sheet='+S.sheet+' share='+S.share+' stack=['+S.stack.join(',')+'] title='+((q('.hrow .t')||{}).textContent||'-');
try{sessionStorage.removeItem(${JSON.stringify(key)});S=init();draw();
${testCode}
}catch(err){log('ERROR '+err.message+' @ '+String(err.stack).split('\\n')[1])}
document.body.innerHTML='<pre id="__out"></pre>';document.getElementById('__out').textContent=__log.join('\\n');
</script>`;

const tmp = tmpFile('flow.html');
fs.writeFileSync(tmp, html.replace('<head>', `<head><base href="${baseHref(srcDir)}">`).replace(/<\/body>(?![\s\S]*<\/body>)/, harness + '</body>'));
const dom = runEdge(['--virtual-time-budget=3000', '--dump-dom', fileUrl(tmp)]);
fs.unlinkSync(tmp);
const m = dom.match(/<pre id="__out">([\s\S]*?)<\/pre>/);
const un = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
console.log(m ? un(m[1]) : 'Không đọc được kết quả:\n' + dom.slice(0, 2000));
if (!m || /ERROR |MISSING /.test(m[1])) process.exitCode = 1;
