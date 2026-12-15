// Mẫu script sửa file an toàn cho index.html (Windows, không cần Python).
//
//   Cách dùng: copy file này vào scratchpad, thay phần "CÁC THAY ĐỔI" rồi chạy
//     node <scratchpad>/_fix.js <đường dẫn tới index.html>
//
// Đặc điểm (giữ nguyên khi chỉnh):
//   - Chuẩn hóa CRLF -> LF khi đọc để khớp đoạn nhiều dòng; ghi lại đúng kiểu xuống dòng ban đầu.
//   - rep(a, b, n=1): ném lỗi nếu `a` xuất hiện khác n lần  -> không sửa nhầm / sửa thiếu.
//   - Chỉ ghi file khi TẤT CẢ thay đổi đã khớp -> không bao giờ để file sửa dở.
//   - Dùng hàm thay thế () => b nên `$` trong nội dung mới không bị hiểu nhầm.
//   - cutBlock(start, end): xóa từ đoạn `start` tới ngay trước `end` (dùng khi gỡ cả một hàm/popup).
const fs = require('fs');

const FILE = process.argv[2]; // đường dẫn tới index.html của dự án: node _fix.js <đường dẫn>
if (!FILE) { console.error('Thiếu đường dẫn index.html'); process.exit(1); }

let s = fs.readFileSync(FILE, 'utf8');
const crlf = s.includes('\r\n');
s = s.replace(/\r\n/g, '\n');

function rep(a, b, n = 1) {
  const c = s.split(a).length - 1;
  if (c !== n) throw new Error(`Khớp ${c} lần (cần ${n}): ${a.slice(0, 80)}`);
  s = s.split(a).join(b);
}
function cutBlock(start, end) {
  const i = s.indexOf(start), j = s.indexOf(end);
  if (i < 0 || j < 0 || j < i) throw new Error('Không tìm thấy khối: ' + start.slice(0, 60));
  s = s.slice(0, i) + s.slice(j);
}

// ===================== CÁC THAY ĐỔI =====================
// rep("văn bản cũ", "văn bản mới");
// cutBlock(" agentAsk(){", " agentWait(){");   // gỡ cả hàm SH.agentAsk
// ========================================================

fs.writeFileSync(FILE, crlf ? s.replace(/\n/g, '\r\n') : s);
console.log('ok');
