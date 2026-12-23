# Bộ Prompt mẫu gửi cho AI — GOFIBO Proposal Builder

> **Cách dùng nhanh:** Mở Claude / ChatGPT / Gemini, **kéo thả các file tài liệu liên quan trong thư mục `huong-dan-ai/` này** kèm 1 trong các mẫu Prompt dưới đây + nội dung khách hàng (brief / bảng giá / ảnh) để AI xuất ra thư mục nạp 1 phát ăn ngay vào app.

---

## 1. Prompt tạo Section tự do (Tổng quan, POS, CDP, CRM, Case Study, Hồ sơ năng lực…)

*File nên đính kèm thêm cho AI:* `VISUAL_GUIDELINE.md`, `tokens.css` *(và file `SECTION_*.md` tương ứng nếu cần gợi ý cấu trúc nội dung)*.

```text
Hãy thiết kế cho tôi một module Section Proposal dạng thư mục HTML tĩnh để nạp vào GOFIBO Proposal Builder.

NỘI DUNG CẦN LÀM:
- Loại section: [ghi loại, vd: Tổng quan / CRM / CDP / POS / Case Study / Lộ trình triển khai]
- Khách hàng / Ngành hàng: [ghi ngành hoặc tên khách]
- Ý chính cần thể hiện: [dán brief hoặc gạch đầu dòng nội dung]

QUY TẮC BẮT BUỘC (để hệ thống tự động duyệt khi nhập):
1. Chỉ tạo ĐÚNG 1 file `index.html` nằm ngoài cùng thư mục (không tạo thêm file .html nào khác). Ảnh/CSS/JS phụ để cùng thư mục hoặc trong `assets/` (tổng < 40 MB).
2. `index.html` là trang HTML đầy đủ bắt đầu bằng `<!doctype html>`, có `<html>` và `<body>`.
3. Có chỗ tự điền số thứ tự section ở dòng nhãn nhỏ đầu trang: `<span data-section-number></span>` (hoặc thẻ có class `eyebrow`). Có thể dùng `data-slot="customer-name"` để tự điền tên khách và `data-slot="customer-logo"` để tự điền logo khách.
4. Dùng bảng màu & font chuẩn qua `<link rel="stylesheet" href="../../../master/tokens.css">` (biến `--cnv-*`, tham khảo file `tokens.css` đính kèm), responsive đẹp ở cả máy tính (1440px) và điện thoại (390px).
5. CHẠY OFFLINE 100% (mở từ ổ đĩa):
   - KHÔNG dùng link mạng ngoài (`https://...`, Google Fonts CDN, ảnh online, CDN thư viện).
   - KHÔNG dùng `fetch()`, `XMLHttpRequest`.
   - KHÔNG dùng `<script type="module">`, `import`, `export` (chỉ dùng `<script>` thường).
   - KHÔNG đọc trang cha (`parent.document`, `top.location`, `frameElement`).
6. Mọi ảnh/CSS/JS được nhắc tới trong code phải có file thật tương ứng trong thư mục; không cần tạo `module.json` (app tự cấp mã và tạo tờ khai).
```

---

## 2. Prompt tạo Luồng Loyalty (`ELE-FLOW`)

*File nên đính kèm thêm cho AI:* `LOYALTY_FLOW_GUIDELINE.md`.

```text
Hãy thiết kế cho tôi một Luồng Loyalty (Element Flow) để nạp vào GOFIBO Proposal Builder theo đúng quy chuẩn trong `LOYALTY_FLOW_GUIDELINE.md`.

NỘI DUNG LUỒNG:
- Tên luồng: [vd: Quà tặng sinh nhật tự động]
- Mục tiêu & các bước: [mô tả các bước từ lúc nhận tin Zalo OA → mở Mini App → nhận quà/dùng tại quầy]
- Ảnh màn hình đính kèm (nếu có): lưu vào thư mục `assets/` và gắn vào từng bước.

QUY TẮC BẮT BUỘC (sai 1 điều sẽ bị app từ chối):
1. Trong thư mục chỉ gồm: `flow.html`, `flow.css`, và thư mục ảnh `assets/` (không tạo file `.js`, không tạo file `.css` khác ngoài `flow.css`, không tạo `module.json`).
2. `flow.html` bắt đầu bằng `<!doctype html>`, có đúng 1 thẻ `<article class="cf-flow">` bọc toàn bộ nội dung.
3. Trong `<head>`, nạp đúng thứ tự: `<link rel="stylesheet" href="flow-base.css">` trước, rồi tới `<link rel="stylesheet" href="flow.css">` (không cần tự tạo `flow-base.css`, app tự chèn khi nhập).
4. Trong phần đầu `.cf-head` có ĐÚNG 1 thẻ `<h1>` và 1 nhãn nguồn gốc có class `cf-origin` (ghi `"Thiết kế mới · minh họa"` hoặc `"Case Study"`).
5. Mỗi khung điện thoại `.cf-phone` phải chứa ĐÚNG 1 `.cf-screen` bên trong; mọi thẻ `<img>` bắt buộc có thuộc tính `alt="..."`.
6. TUYỆT ĐỐI KHÔNG dùng:
   - JavaScript (`<script>`, `onclick=...`, file `.js`)
   - Thẻ `<style>`, `<iframe>`, `<form>`
   - Nút hay chữ `"Xem toàn màn hình"` / `requestFullscreen` / `data-flow-fullscreen`
   - Link mạng ngoài (`https://...`, `@import`)
7. Trong `flow.css`: MỌI bộ chọn (selector) đều phải bắt đầu bằng `.cf-screen`; KHÔNG dùng `position: fixed` và KHÔNG dùng đơn vị `vw`, `vh`, `dvh`, `svh`.
```

---

## 3. Prompt tạo Mini App HTML độc lập (nạp trực tiếp vào Thư viện Section)

*File nên đính kèm thêm cho AI:* `MINIAPP_UPLOAD_SPEC.md`, `VISUAL_GUIDELINE.md`.

```text
Hãy thiết kế cho tôi một trang mô phỏng Zalo Mini App hoàn chỉnh để nạp trực tiếp vào GOFIBO Proposal Builder theo `MINIAPP_UPLOAD_SPEC.md`.

NỘI DUNG:
- Tên thương hiệu / khách hàng: [ghi tên]
- Màu chủ đạo & ngành hàng: [ghi màu / ngành]
- Các màn hình & tính năng chính cần mô phỏng: [liệt kê]

QUY TẮC BẮT BUỘC:
1. Tạo ĐÚNG 1 file `index.html` ngoài cùng thư mục, chạy offline 100% khi mở từ ổ đĩa.
2. Không tải tài nguyên ngoài mạng (`https://...`), không dùng `fetch()`, `XMLHttpRequest`, không dùng `<script type="module">`, không đọc `parent.document`.
3. Mọi ảnh/CSS/JS tham chiếu đều có file thật trong thư mục; hiển thị tốt cả ở màn hình máy tính (1440px) và điện thoại (390px).
```

---

## 4. Tạo Tính năng mới hoặc Nhập dữ liệu cho Mini App Builder

- **Tạo gói tính năng mới (4 file tối giản `feature.json`, `screen.js`, `data.sample.json`, `styles.css`):**
  Mở app → **Thư viện → Tính Năng → + Nhập tính năng** → bấm nút **"Chép hướng dẫn & khung mẫu cho AI"** (kèm file `MINIAPP_FEATURE_GUIDELINE.md` trong thư mục này nếu cần chi tiết sâu).
- **Nhập hàng loạt Sản phẩm (SKU + Ảnh), Ưu đãi, Flash Sale, Tin tức bằng AI:**
  Mở app → **Mini App Builder → Sửa nội dung** → bấm nút **"Chép mẫu cho AI"** để lấy mẫu JSON/CSV đã gắn sẵn danh mục & mã SKU của khách đó.

---

## Mẹo xử lý khi AI làm sót điều kiện
Khi nạp thư mục AI giao vào **Thư viện → + Nhập module**, nếu thiếu bất kỳ điều kiện nào, app sẽ báo rõ từng lỗi kèm nút **"Chép danh sách để gửi lại AI"** — chỉ cần dán ngược danh sách đó cho AI sửa lại là đạt 100%!
