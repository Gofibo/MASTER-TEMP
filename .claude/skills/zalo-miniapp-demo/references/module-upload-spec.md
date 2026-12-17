# Đặc tả nạp module vào thư viện Proposal Builder

Áp dụng khi đóng gói một **module tính năng** (không phải app demo đầy đủ) để nạp vào thư viện của
Proposal Builder — ví dụ tách một tính năng vừa dựng trong `templates/chung` hoặc `templates/daily`
thành module dùng lại được cho khách khác. Builder validate đúng theo đặc tả này; sai sẽ bị từ chối
hoặc im lặng bỏ qua phần không hợp lệ.

## Hai kiểu gói (từ 2026-12-17)

- **Có `index.html`:** trang hoàn chỉnh, tự do khung, giao diện và tính năng. Builder giữ nguyên, chỉ kiểm tra theo
  `docs/MINIAPP_UPLOAD_SPEC.md` (repo MASTER-TEMP). Đây là kiểu chuẩn.
- **Không có `index.html`:** kiểu cũ, Builder ghép vào khung mẫu. Phần còn lại của file này chỉ áp dụng cho kiểu này.

## File nộp (kiểu cũ)

- Cần có `demo.js`; thường kèm `client.css` và thư mục `assets/`.
- Không kèm file `.html`, `.css`, `.js` nào khác.
- `module.json` / `metadata.json` nếu có cũng bị bỏ qua — Builder tự sinh ra, không cần tự viết.

## `demo.js` — phải gán `window.cnvMiniDemo` đủ 5 phần

| Phần | Yêu cầu |
|---|---|
| `features` | Mảng các tính năng, mỗi tính năng là một object |
| `icon` | Hàm trả về SVG hợp lệ cho icon |
| `initial` | Hàm khởi tạo trạng thái ban đầu |
| `render` | Hàm vẽ màn hình — không được lỗi, không được rỗng |
| `act` | Hàm xử lý thao tác |

### Mỗi tính năng (và mục con trong `subs`)

- `id`: chỉ chữ không dấu, số, gạch ngang; **không trùng** với id khác trong cùng module.
- Đủ các trường: `name`, `short`, `intro`, `purpose`, `steps` (mục con trong `subs` không cần `short`).
- Icon ứng với tính năng phải trả ra SVG hợp lệ (tuyệt đối không chứa chuỗi `undefined`).

### Cấm trong `demo.js`

- `<script>`, thuộc tính `onclick` hay bất kỳ `on...=` nào — dùng `data-go`, `data-action`, `data-use`
  thay thế (đây là cơ chế click-delegation chung của khung H2B, xem `architecture.md`).
- Gọi mạng hoặc lưu dữ liệu: `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `localStorage`,
  `sessionStorage`, `import()`, `document.cookie`.
- Tải ảnh/thư viện từ mạng (`http://`, `https://`, `//`) — mọi ảnh phải nằm sẵn trong `assets/`.
- Nút `data-go` trỏ tới một tính năng/id không tồn tại trong module.

## `client.css` — cấm

- `@import` hoặc `url(...)` trỏ ra mạng.
- `position: fixed`.
- Mọi bộ chọn CSS phải nằm trong phạm vi `.mini .app-content`, hoặc trong một khối con cho phép:
  `app-feedback`, `app-row`, `app-action`, `member-card`, `ticket`.
- Riêng `.mini .phone` được khai báo bao nhiêu biến `--client-*` tùy ý — không khai báo thuộc tính nào khác
  trong khối đó. Được dùng mọi màu, kể cả màu của CNV.

## Điều kiện chung (áp dụng thêm)

- 1–2000 file, tổng dung lượng dưới 40 MB.
- Tên file: không chứa `\`, không bắt đầu bằng `.`, không ký tự `<>:"|?*`, không trùng tên nhau.
- Chỉ các đuôi file đã cho phép (xem mục "File nộp" ở trên).
- Mọi file được gọi tới trong gói phải có sẵn trong gói — không tải gì từ mạng.

## Khi đóng gói module từ một demo đã dựng theo khuôn này

1. Tách phần tính năng cần đóng gói ra khỏi `index.html` của template (`chung`/`daily`): copy đúng cấu
   trúc `features`/`icon`/`initial`/`render`/`act` liên quan vào `demo.js` riêng, đổi mọi `onclick`/`on...=`
   còn sót sang `data-go`/`data-action`/`data-use`.
2. Tách CSS liên quan sang `client.css`, bọc lại
   mọi selector cho khớp phạm vi `.mini .app-content` (hoặc khối con hợp lệ).
3. Copy ảnh dùng trong tính năng vào `assets/` của gói, sửa đường dẫn trong `demo.js`/`client.css` để
   trỏ nội bộ — không còn URL tuyệt đối.
4. Có thể kèm `index.html` tối giản (lắp `demo.js` + `client.css` vào khung `.mini .app-content`) để tự
   xem trước bằng Edge headless (`scripts/mobile-check.js`) — nhớ bỏ file này ra trước khi nạp gói kiểu cũ.
5. Tự kiểm trước khi nộp: `node scripts/syntax-check.js demo.js`, rồi rà tay theo từng mục cấm ở trên
   (grep `onclick`, `fetch(`, `localStorage`, `http://`, v.v. trong `demo.js`/`client.css`).
