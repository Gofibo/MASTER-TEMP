# Đặc tả nạp module vào thư viện Proposal Builder

Áp dụng khi đóng gói một **module tính năng** (không phải app demo đầy đủ) để nạp vào thư viện của
Proposal Builder — ví dụ tách một tính năng vừa dựng trong `templates/chung` hoặc `templates/daily`
thành module dùng lại được cho khách khác. Builder validate đúng theo đặc tả này; sai sẽ bị từ chối
hoặc im lặng bỏ qua phần không hợp lệ.

## File nộp

- Chỉ nộp `demo.js`, `client.css`, thư mục `assets/` — **không** được có thêm file `.html`, `.css`,
  `.js` nào khác ngoài hai file này.
- `index.html` nếu có trong gói sẽ **tự động bị bỏ qua, không báo lỗi** — dùng để tự xem trước bản mô
  phỏng trước khi nạp; Builder không đưa nó vào thư viện.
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
- Dùng màu riêng của CNV: biến `--cnv-*` hoặc các mã màu `#E8365D`, `#C91E50`, `#6B5CE7`, `#FF7AA8`,
  `#A78BFA` — module phải trung tính về thương hiệu, màu khách được gán ở nơi khác.
- `position: fixed`.
- Mọi bộ chọn CSS phải nằm trong phạm vi `.mini .app-content`, hoặc trong một khối con cho phép:
  `app-feedback`, `app-row`, `app-action`, `member-card`, `ticket`.
- Riêng `.mini .phone` **chỉ** được dùng để đổi 3 biến `--client-brand`, `--client-brand-soft`,
  `--client-screen-bg` — không khai báo bất kỳ thuộc tính nào khác trong khối đó.

## Điều kiện chung (áp dụng thêm)

- 1–2000 file, tổng dung lượng dưới 40 MB.
- Tên file: không chứa `\`, không bắt đầu bằng `.`, không ký tự `<>:"|?*`, không trùng tên nhau.
- Chỉ các đuôi file đã cho phép (file ngoài `demo.js`, `client.css`, `assets/**` không được nộp — xem
  mục "File nộp" ở trên).
- Mọi file được gọi tới trong gói phải có sẵn trong gói — không tải gì từ mạng.

## Khi đóng gói module từ một demo đã dựng theo khuôn này

1. Tách phần tính năng cần đóng gói ra khỏi `index.html` của template (`chung`/`daily`): copy đúng cấu
   trúc `features`/`icon`/`initial`/`render`/`act` liên quan vào `demo.js` riêng, đổi mọi `onclick`/`on...=`
   còn sót sang `data-go`/`data-action`/`data-use`.
2. Tách CSS liên quan sang `client.css`, xóa mọi màu CNV cứng (`--cnv-*`, các mã hex ở trên), bọc lại
   mọi selector cho khớp phạm vi `.mini .app-content` (hoặc khối con hợp lệ).
3. Copy ảnh dùng trong tính năng vào `assets/` của gói, sửa đường dẫn trong `demo.js`/`client.css` để
   trỏ nội bộ — không còn URL tuyệt đối.
4. Có thể kèm `index.html` tối giản (lắp `demo.js` + `client.css` vào khung `.mini .app-content`) để tự
   xem trước bằng Edge headless (`scripts/mobile-check.js`) — Builder sẽ bỏ qua file này khi nạp.
5. Tự kiểm trước khi nộp: `node scripts/syntax-check.js demo.js`, rồi rà tay theo từng mục cấm ở trên
   (grep `onclick`, `fetch(`, `localStorage`, `http://`, `#E8365D`, v.v. trong `demo.js`/`client.css`).
