# Đặc tả yêu cầu nạp thư viện — Mini App (MINIAPP)

Nguồn luật gốc: `proposal-builder/mini-app-rules.cjs` + `proposal-builder/import-library.cjs`. File này chỉ diễn giải lại luật đang chạy, không phải luật mới.

## File nộp
- Chỉ nhận `demo.js`, `client.css`, thư mục `assets/` — không được có file `.html`, `.css`, `.js` nào khác
- Riêng `index.html` (nếu có) sẽ **tự động bị bỏ qua**, không báo lỗi — dùng để tự xem trước bản mô phỏng trước khi nạp, Builder không đưa vào thư viện
- `module.json`/`metadata.json` nếu có cũng bị bỏ qua — Builder tự tạo

## `demo.js` phải gán `window.cnvMiniDemo` đủ 5 phần

| Phần | Yêu cầu |
|---|---|
| `features` | Mảng các tính năng, mỗi tính năng là object |
| `icon` | Hàm trả về SVG hợp lệ cho icon |
| `initial` | Hàm khởi tạo trạng thái ban đầu |
| `render` | Hàm vẽ màn hình, không được lỗi, không được rỗng |
| `act` | Hàm xử lý thao tác |

Builder ghép gói khách hàng với khung trung tính ở `proposal-builder/templates/modules/mini-app/frame/` và đưa kết quả `render()` vào `.app-content`. Gói tự khai báo header và tab dưới theo từng màn hình nếu cần. Danh sách `features` dùng cho bộ chọn tính năng bên ngoài điện thoại. Builder dựng thân máy và thanh trạng thái thiết bị.

Màn hình thiết kế tham chiếu **393 × 852 CSS px**. Xem [SECTION_02_ZALO_MINI_APP.md, mục 16.4](SECTION_02_ZALO_MINI_APP.md#164-kích-thước-thiết-kế-và-cỡ-chữ) để biết cỡ chữ và cách xem trước. Các giá trị thiết kế này không phải điều kiện từ chối gói khi nạp.

## Mỗi tính năng (và mục con trong `subs`) phải có

- `id`: chỉ chữ không dấu, số, gạch ngang; không trùng với id khác
- Đủ các trường: `name`, `short`, `intro`, `purpose`, `steps` (mục con không cần `short`)
- Icon ứng với tính năng phải trả ra SVG hợp lệ (không chứa `undefined`)

## Cấm trong `demo.js`

- `<script>`, thuộc tính `onclick` hay bất kỳ `on...=` nào — dùng `data-go`, `data-action`, `data-use` thay thế
- Gọi mạng hoặc lưu dữ liệu: `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `localStorage`, `sessionStorage`, `import()`, `document.cookie`
- Tải ảnh/thư viện từ mạng (`http://`, `https://`, `//`) — phải để trong `assets/`
- Nút `data-go` trỏ tới tính năng không tồn tại

## Cấm trong `client.css`

- `@import` hoặc `url(...)` trỏ ra mạng
- Dùng màu riêng của CNV (biến `--cnv-*` hay các mã màu `#E8365D`, `#C91E50`, `#6B5CE7`, `#FF7AA8`, `#A78BFA`)
- `position: fixed`
- Mọi bộ chọn phải nằm trong `.mini .app-content` (hoặc một trong các khối con: `app-feedback`, `app-row`, `app-action`, `member-card`, `ticket`)
- Riêng `.mini .phone` chỉ được dùng để đổi 3 biến: `--client-brand`, `--client-brand-soft`, `--client-screen-bg` — không được khai báo thuộc tính nào khác trong đó

## Điều kiện chung áp dụng thêm

1–2000 file, tổng dưới 40 MB; tên file không `\`, không bắt đầu bằng `.`, không ký tự `<>:"|?*`, không trùng tên; chỉ các đuôi file đã cho phép; mọi file được gọi tới trong gói phải có sẵn, không tải gì từ mạng.
