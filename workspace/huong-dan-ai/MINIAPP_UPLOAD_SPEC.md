# Đặc tả yêu cầu nạp thư viện — Mini App (MINIAPP)

Proposal Builder chỉ **kiểm tra, nạp vào thư viện và ghép vào proposal**. Giao diện, khung điện thoại, tính năng và cách trình diễn do gói Mini App tự quyết. Duyệt 2026-12-17 (quyết định 36 trong `ROADMAP.md`).

Luật đang chạy: `proposal-builder/import-library.cjs`. File này chỉ diễn giải lại.

## Gói chuẩn: trang hoàn chỉnh có `index.html`

Gói có `index.html` ở ngoài cùng thì Builder lưu **nguyên vẹn**, không thay khung, không chèn gì vào thư viện. Chỉ từ chối khi vi phạm các điều sau:

| Điều kiện | Vì sao |
|---|---|
| `index.html` là trang HTML đầy đủ, có `<!doctype html>`, và là trang HTML duy nhất | Mở được bằng nhấp đúp |
| Mọi ảnh, CSS, JS được gọi tới phải có trong gói; không tải từ mạng, không `fetch`, không script kiểu module | Proposal mở từ ổ đĩa, không cần mạng |
| Có chỗ ghi số thứ tự: `<span data-section-number></span>`, hoặc một dòng có class `eyebrow` nằm trong `<main>` | Builder điền số, ví dụ "02" |
| Không đọc trang bên ngoài (`parent.document`, `frameElement`…) | Không ảnh hưởng phần khác của proposal |
| 1–2000 file, dưới 40 MB, tên và loại file hợp lệ | Giới hạn chung của mọi module |

Không giới hạn số lượng màu, hệ màu, kiểu dáng, khung điện thoại, số lượng hay cấu trúc tính năng.

### Nên có (không bắt buộc, thiếu không bị từ chối)

- Chỗ đặt logo khách: một phần tử có `data-slot="customer-logo"`. Tên khách: `data-slot="customer-name"`. Builder tự điền khi ghép vào proposal.
- Nút toàn màn hình: mở `<dialog>` bằng `window.cnvOpenSectionDialog(dialog, nút)` khi có hàm này, không có thì gọi `dialog.showModal()`. Mở bằng cách khác thì hộp chỉ phóng trong khung của mục, không phủ cả màn hình.
- Không đặt chiều cao trang theo `100vh`. Builder cho khung cao theo nội dung.

### Builder không kiểm tra

Nút không hoạt động, màn hình trống, giá thiếu hoặc bằng 0, còn sót tên khách khác, voucher hết hạn, chữ khó đọc. Công cụ làm Mini App phải tự kiểm tra trước khi xuất.

## Gói kiểu cũ: chỉ có `demo.js` + `client.css`

Gói **không có** `index.html` vẫn được nhận. Builder ghép vào khung mẫu ở `proposal-builder/templates/modules/mini-app/frame/` và kiểm tra theo các điều dưới đây (`proposal-builder/mini-app-rules.cjs`). Không kèm file `.html`, `.css`, `.js` nào khác; riêng `mini-app.css`, `mini-app.js` nếu có thì Builder thay bằng bản của khung mẫu.

### `demo.js` phải gán `window.cnvMiniDemo` đủ 5 phần

| Phần | Yêu cầu |
|---|---|
| `features` | Mảng các tính năng, mỗi tính năng là object |
| `icon` | Hàm trả về SVG hợp lệ cho icon |
| `initial` | Hàm khởi tạo trạng thái ban đầu |
| `render` | Hàm vẽ màn hình, không được lỗi, không được rỗng |
| `act` | Hàm xử lý thao tác |

Builder ghép gói khách hàng với khung trung tính ở `proposal-builder/templates/modules/mini-app/frame/` và đưa kết quả `render()` vào `.app-content`. Gói tự khai báo header và tab dưới theo từng màn hình nếu cần. Danh sách `features` dùng cho bộ chọn tính năng bên ngoài điện thoại. Builder dựng thân máy và thanh trạng thái thiết bị.

Màn hình thiết kế tham chiếu **393 × 852 CSS px**. Xem [SECTION_02_ZALO_MINI_APP.md, mục 16.4](SECTION_02_ZALO_MINI_APP.md#164-kích-thước-thiết-kế-và-cỡ-chữ) để biết cỡ chữ và cách xem trước. Các giá trị thiết kế này không phải điều kiện từ chối gói khi nạp.

### Mỗi tính năng (và mục con trong `subs`) phải có

- `id`: chỉ chữ không dấu, số, gạch ngang; không trùng với id khác
- Đủ các trường: `name`, `short`, `intro`, `purpose`, `steps` (mục con không cần `short`)
- Icon ứng với tính năng phải trả ra SVG hợp lệ (không chứa `undefined`)

### Cấm trong `demo.js`

- `<script>`, thuộc tính `onclick` hay bất kỳ `on...=` nào — dùng `data-go`, `data-action`, `data-use` thay thế
- Gọi mạng hoặc lưu dữ liệu: `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `localStorage`, `sessionStorage`, `import()`, `document.cookie`
- Tải ảnh/thư viện từ mạng (`http://`, `https://`, `//`) — phải để trong `assets/`
- Nút `data-go` trỏ tới tính năng không tồn tại

### Cấm trong `client.css`

- `@import` hoặc `url(...)` trỏ ra mạng
- `position: fixed`
- Mọi bộ chọn phải nằm trong `.mini .app-content` (hoặc một trong các khối con: `app-feedback`, `app-row`, `app-action`, `member-card`, `ticket`)
- Riêng `.mini .phone` được khai báo bao nhiêu biến `--client-*` tùy ý (màu, font, bo góc…) — không được khai báo thuộc tính nào khác trong đó. Được dùng mọi màu, kể cả màu của CNV

## Điều kiện chung cho cả hai kiểu

1–2000 file, tổng dưới 40 MB; tên file không `\`, không bắt đầu bằng `.`, không ký tự `<>:"|?*`, không trùng tên; chỉ các đuôi file đã cho phép; mọi file được gọi tới trong gói phải có sẵn, không tải gì từ mạng. `module.json`/`metadata.json` nếu có thì bị bỏ qua, Builder tự tạo.
