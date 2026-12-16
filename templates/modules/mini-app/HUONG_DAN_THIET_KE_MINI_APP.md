# HƯỚNG DẪN THIẾT KẾ MÔ PHỎNG ZALO MINI APP CNV · bản 1.0

File này hướng dẫn dựng nội dung Mini App cho từng khách hàng. Proposal Builder ghép gói khách hàng với khung ở `templates/modules/mini-app/frame/` khi nhập. Khung quản lý bố cục, màu ngoài điện thoại, Reset và Fullscreen. Gói cung cấp dữ liệu tính năng, màn hình và hành vi bên trong điện thoại theo nhận diện khách hàng.

## 1. Việc của bạn (dành cho AI)

Bạn nhận brief một khách hàng và giao lại **một thư mục**:

```text
Mini App Tên khách/
├── demo.js      bạn viết, theo hợp đồng dữ liệu ở mục 3 và mẫu ở mục 7
├── client.css   bạn viết, chỉ đổi màu --client-* và kiểu riêng trong .app-content (mục 4)
└── assets/      ảnh/icon nếu cần (hiếm khi cần, ưu tiên SVG inline trong demo.js)
```

Không làm những việc sau, vì khung đã có sẵn và do Proposal Builder quản lý:
- `index.html`, `mini-app.css`, `mini-app.js` trong `templates/modules/mini-app/frame/` là khung dùng chung do Builder quản lý.
- Bố cục ba khu vực, Section Header, ô logo khách, khung iPhone 16, nút Reset Demo, nút Fullscreen, đồng bộ ba khu vực, responsive desktop/tablet/mobile.
- Tờ khai `module.json`, gắn module vào proposal.

**Cách làm:**
1. Đọc hết file này. Không cần mở thêm tài liệu nào khác để viết `demo.js`/`client.css`.
2. Thiếu thông tin bắt buộc ở mục 2 thì hỏi lại, gom thành một lượt. Được bảo tự làm thì chọn phương án hợp lý và ghi rõ phần tự giả định khi giao.
3. Liệt kê tính năng, với tính năng nào cần tách trạng thái con thì khai `subs` (mục 3, mục 5).
4. Viết `demo.js` theo mục 3, viết `client.css` theo mục 4.
5. Tự kiểm từng dòng ở mục 6 trước khi giao.

## 2. Thông tin cần có

| Thông tin | Bắt buộc |
|---|---|
| Tên thương hiệu, màu chủ đạo, loại hình (bán lẻ, F&B, dịch vụ…) | Có |
| Danh sách tính năng muốn mô phỏng, tên gọi theo khách | Có |
| Với mỗi tính năng: khách thao tác gì, nhận kết quả gì | Có |
| Tính năng nào có nhiều trạng thái/màn hình con cần sổ ra (mục 5) | Không. Thiếu thì coi là không có |
| Số liệu mẫu (điểm, giá, ngưỡng) | Không. Thiếu thì dùng số mẫu hợp lý, ghi rõ khi giao |
| Logo khách hàng | Không. Builder tự ghép vào ô logo, không phải việc của `demo.js` |

**Mẫu câu đặt hàng:** "Theo file hướng dẫn, làm Mini App cho *[tên khách]*, ngành *[...]*, màu chủ đạo *[...]*. Tính năng gồm: *[...]*."

## 3. Hợp đồng dữ liệu `demo.js`

Builder tự ghép `demo.js` và `client.css` vào khung; `demo.js` **nạp trước** `mini-app.js` (giữ đúng thứ tự: `tokens.css` → `section.css` → `mini-app.css` → `client.css`, rồi `dialog.js` → `demo.js` → `mini-app.js`). Toàn bộ nội dung đặt trong một IIFE, gán vào `window.cnvMiniDemo`:

```js
(() => {
  const features = [ /* mảng tính năng, xem bên dưới */ ];
  const icon = (name) => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">'+paths[name]+'</svg>';
  const initial = () => ({ /* dữ liệu thử ban đầu, Reset Demo gọi lại hàm này */ });
  function render(id, state) { /* trả về toàn bộ giao diện trong #screen, gồm header và tab dưới nếu màn hình cần */ }
  function act(button, state) { /* đổi state khi bấm nút có data-action/data-use trong màn hình, không trả về gì */ }
  window.cnvMiniDemo = { features, icon, initial, render, act };
})();
```

**Một phần tử trong `features`:**

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | Có | Khoá bất biến, dùng trong `data-unit`, `render(id,...)`. Không dấu, không khoảng trắng |
| `icon` | Có | Tên icon, khớp khoá trong bảng `paths` nội bộ `demo.js` |
| `name` | Có | Tên hiển thị trong Danh sách tính năng và box mô tả |
| `short` | Có | Nhãn ngắn của tính năng. Gói có thể dùng nhãn này khi tự vẽ một tab |
| `intro` | Có | Mô tả tổng quan trong box bên phải |
| `purpose` | Có | Nội dung khối "Mục đích" |
| `steps` | Có | Nội dung khối "Cách sử dụng" |
| `status` | Không | Mặc định "Đang được mô phỏng"; đổi thành "Chỉ được đề xuất" khi tính năng chưa mô phỏng thật |
| `subs` | Không | Mảng trạng thái con, xem mục 5. Có `subs` thì hàng này **tự có mũi tên sổ ra**; không khai thì **không có mũi tên** |

`render(id, state)` nhận `id` của tính năng đang chọn, **hoặc id của trạng thái con đang chọn** khi người dùng mở một mục trong `subs` — xử lý bằng `switch (id)` gồm cả id tính năng cha và id từng `sub`.

Header và thanh tab trong điện thoại thuộc `render()`. Mỗi màn hình có thể hiển thị hoặc bỏ các phần này. Khai báo `features` cho bộ chọn bên ngoài điện thoại và khai báo các tab theo ứng dụng của khách. Dùng nút `data-go` khi tab cần đồng bộ với bộ chọn của Builder, hoặc `data-action` cho điều hướng nội bộ do gói xử lý.

`act(button, state)` đọc `button.dataset.action` hoặc `button.dataset.use` (tự đặt tên theo nghiệp vụ) để đổi `state`, có thể set `state.message` để hiện một dòng trạng thái nhỏ dưới màn hình. Nút chuyển sang tính năng khác trong cùng màn hình dùng `data-go="<id tính năng đích>"`, không tự viết `onclick`.

## 4. `client.css`: giao diện bên trong điện thoại

Chỉ được chứa:
1. Khai báo lại ba biến màu trên `.mini .phone`: `--client-brand`, `--client-brand-soft`, `--client-screen-bg`.
2. Kiểu trong `.app-content` cho giao diện của khách, gồm header, nội dung và tab dưới. Mọi bộ chọn phải nằm trong `.mini .app-content ...` hoặc gắn thêm trên các class khung đã có (`.member-card`, `.ticket`, `.app-row`…). Kích thước, bo góc, vị trí thân máy và thanh trạng thái thiết bị do Builder quản lý.

Có thể dùng `.app-header`, `.app-page` và `.app-nav` làm ba phần trực tiếp trong `.app-content` để cuộn nội dung giữa header và thanh tab. Gói khách hàng có thể tự bố trí và đặt class riêng.

```css
.mini .phone { --client-brand:#123456; --client-brand-soft:#eef2ff; --client-screen-bg:#fafafa; }
.mini .app-content .promo-banner { /* ví dụ thêm một khối riêng cho khách này */ }
```

Không tải font, ảnh `https://` hay thư viện ngoài. Màu Visual Guideline của CNV (hồng, tím, nền tối) **không** dùng trong `client.css` — màu trong điện thoại là màu thương hiệu khách.

### Kích thước thiết kế và cỡ chữ

Dàn giao diện ở vùng màn hình tham chiếu **393 × 852 CSS px** trong thân máy **413 × 872 CSS px**. Vùng `.app-content` bắt đầu bên dưới thanh trạng thái **50 px**, nên ở cỡ chuẩn có **802 px chiều cao** dành cho header của app, nội dung và tab dưới. Trên khung hẹp, chiều rộng thực giảm theo cột và nội dung tự dàn lại. Hãy kiểm tra ở cả chiều rộng trang 390 px và 320 px. Chế độ xem thường dùng kích thước CSS thực. Toàn màn hình được kiểm tra riêng.

| Thành phần bên trong điện thoại | Cỡ chữ tham chiếu |
|---|---:|
| Tiêu đề màn hình | 18–20 px |
| Tiêu đề nhóm, tên sản phẩm | 14–16 px |
| Nội dung chính và nút thao tác chính | 14 px |
| Mô tả phụ, trạng thái | 12–13 px |
| Nhãn tab dưới | 11–12 px |

Dùng chiều cao dòng **1.4–1.5** cho nội dung chính và giữ vùng bấm tối thiểu **44 × 44 CSS px**. Gói có thể chỉnh các giá trị này theo nhận diện và đặc tả riêng của khách. Font và cỡ chữ của cột tính năng, cột mô tả và tiêu đề proposal theo [Section 02, mục 9.3](../../../docs/SECTION_02_ZALO_MINI_APP.md#93-box-và-typography).

## 5. Trạng thái con (accordion) — duyệt 2026-12-15

Một tính năng có nhiều màn hình/kịch bản phụ (ví dụ "Tích điểm" có thêm "Lịch sử tích điểm", "Đổi quà từ điểm") thì khai `subs` thay vì tách thành nhiều tính năng cấp 1:

```js
{
  id: 'points', icon: 'points', name: 'Tích điểm', short: 'Điểm',
  intro: '...', purpose: '...', steps: '...',
  subs: [
    { id: 'points-history', name: 'Lịch sử tích điểm', intro: '...', purpose: '...', steps: '...' },
    { id: 'points-redeem', name: 'Đổi quà từ điểm', intro: '...', purpose: '...', steps: '...' },
  ],
}
```

- Bấm vào tên tính năng cha: chọn màn hình chính của tính năng (`render('points', state)`) và tự mở danh sách con.
- Bấm một mục con: chọn màn hình của mục con (`render('points-history', state)`), box mô tả dùng `intro/purpose/steps` của mục con nếu có khai, thiếu thì rơi về của tính năng cha.
- **Chỉ tính năng có `subs` mới hiện mũi tên sổ ra ở cuối hàng; tính năng không có `subs` thì không có mũi tên nào** — khung đã tự xử lý, bạn chỉ cần khai `subs` đúng hay không khai.
- Bộ chọn tablet chỉ liệt kê tính năng cấp 1. Điều hướng bên trong điện thoại do gói thiết kế theo luồng của ứng dụng.

## 6. ĐIỀU KIỆN BẮT BUỘC ĐỂ GHÉP ĐƯỢC VÀO BUILDER

1. Đặt `demo.js` và `client.css` (nếu dùng) ở ngoài cùng thư mục. Có thể kèm `index.html` để xem trước tại máy. Builder bỏ qua file xem trước và từ chối các file HTML, CSS hoặc JS khác.
2. `demo.js` gán đúng một đối tượng `window.cnvMiniDemo` với đủ 5 khoá `features, icon, initial, render, act`.
3. Mọi `id` trong `features` và trong `subs` là duy nhất trong toàn bộ file.
4. `render` trả về chuỗi HTML hợp lệ cho **mọi** `id` tính năng cấp 1 và **mọi** `id` trong `subs`; không bỏ sót case nào.
5. `demo.js` chỉ chuẩn bị dữ liệu khi nạp: không đụng tới `document` ở ngoài hàm. Không tự thêm `<script>` khác, không `onclick`, không gọi API bên ngoài, không lưu/gửi dữ liệu thật.
6. `client.css` không đổi khung ngoài điện thoại, không dùng màu Visual Guideline CNV, không `@import`, không tải mạng.
7. Vùng bấm bên trong màn hình tối thiểu 44×44 CSS px. Các nút mẫu `.app-action`, `.app-row` và tab mẫu trong `.app-nav` có sẵn kích thước này.
8. Không bịa số liệu, giá, kết quả kinh doanh. Thiếu thì dùng số mẫu hợp lý và ghi "Cần xác nhận" khi giao.
9. Mở bản xem trước khi nhập gói bằng Builder. Kiểm tra lỗi console, thử từng tính năng và kiểm tra Reset có khôi phục đúng `initial()`.

## 7. Dữ liệu khi nhập

Builder lấy `demo.js` từ gói được nhập. Khi tính năng cần trạng thái con, thêm `subs` như mục 5 và bổ sung màn hình tương ứng.

## 8. Khi giao

Giao `demo.js` (+ `client.css` nếu có) kèm 3 ý ngắn:
1. Bao nhiêu tính năng, tính năng nào có trạng thái con.
2. Phần nào bạn tự giả định (số liệu, tên gọi…).
3. Đã chạy thử trong `index.html` của section chưa, có lỗi gì không.

Nếu người dùng dán lại thông báo lỗi từ Builder, sửa đúng các dòng đó rồi giao lại đủ file.
