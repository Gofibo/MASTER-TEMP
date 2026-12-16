# HƯỚNG DẪN THIẾT KẾ TRANG TỔNG QUAN CNV · bản 2.0 (trang tự do, quyết định 2026-12-16)

File này là nguồn duy nhất để dựng trang **Tổng quan** của một proposal. Từ bản 2.0, Tổng quan là **trang tự do** như CRM/CDP/POS: không còn khung cố định, không còn 7 vị trí ghép bắt buộc. Bạn tự quyết bố cục, miễn đúng mục tiêu và điều kiện nhập ở mục 4.

## 1. Việc của bạn (dành cho AI)

Bạn nhận brief của một khách hàng và giao lại **một thư mục**:

```text
Tổng quan Tên khách/
├── index.html    trang Tổng quan hoàn chỉnh, tự thiết kế
├── overview.css  CSS riêng (có thể để trống nếu không cần)
└── assets/       ảnh và tài nguyên khác
```

Không làm những việc sau, vì hệ thống tự làm: thanh menu, logo, chân trang, tờ khai (`module.json`).

**Cách làm:**
1. Đọc hết file này.
2. Thiếu thông tin bắt buộc ở mục 2 thì hỏi lại, gom thành một lượt. Được bảo tự làm thì chọn phương án hợp lý và ghi rõ phần tự giả định khi giao.
3. Dựng trang theo gợi ý ở mục 3, hoặc theo cách khác nếu phù hợp hơn với nội dung khách này.
4. Mở thử ở bề rộng 1440, 820 và 390px nếu có công cụ. Không có thì nói rõ là chưa xem thử.
5. Tự kiểm từng dòng ở mục 4 trước khi giao.

## 2. Thông tin cần có

| Thông tin | Bắt buộc |
|---|---|
| Tên khách, ngành, đang bán ở đâu | Có |
| Tình hình hiện tại và vấn đề khách đã nói | Có |
| Khách muốn đạt điều gì | Có |
| Các cấu phần giải pháp đã chọn (Zalo Mini App, Loyalty, kết nối POS, CDP, CRM…) | Có |
| Con số hiện trạng, chỉ số mục tiêu, mốc thời gian | Không. Thiếu thì không ghi số |
| Ảnh Hero | Không. Thiếu thì tự tạo hoặc vẽ SVG đơn giản |

**Mẫu câu đặt hàng:** "Theo file hướng dẫn, làm trang Tổng quan cho *[tên khách]*, ngành *[...]*. Hiện trạng: *[...]*. Mục tiêu: *[...]*. Giải pháp gồm: *[...]*."

**Không bịa** số liệu, kết quả kinh doanh, giá, cam kết, tên khách khác. Chưa chắc thì bỏ khỏi trang và ghi "Cần xác nhận" trong lời bàn giao.

## 3. Gợi ý nội dung (không bắt buộc đúng cấu trúc này)

Đây là cách trình bày mặc định, dùng được khi không có lý do để làm khác:

1. **Hero** — tên khách, một câu nêu giá trị chính (có thể nhấn một cụm từ khóa bằng màu), mô tả ngắn giải pháp, một ảnh minh họa.
2. **Hiện trạng** — kênh bán, dữ liệu, điểm nghẽn đã ghi nhận.
3. **Mục tiêu** — kết quả khách muốn, cách đo nếu đã thống nhất.
4. **Giải pháp đề xuất** — từng cấu phần đã chọn, giải quyết vấn đề nào ở phần Hiện trạng.

Ba phần Hiện trạng/Mục tiêu/Giải pháp nên **ăn khớp**: mỗi điểm nghẽn có mục tiêu tương ứng và có cấu phần giải quyết. Đây là trang khái quát, không đi sâu từng tính năng — các tab sau đã làm việc đó. Tiếng Việt, câu ngắn, nói với khách.

Có thể trình bày bằng dãy thẻ, ảnh/infographic rộng, mốc thời gian, so sánh trước/sau, hoặc cách khác phù hợp hơn với nội dung khách này — không bắt buộc theo đúng 4 phần trên nếu brief không hợp.

## 4. ĐIỀU KIỆN BẮT BUỘC ĐỂ NHẬP ĐƯỢC VÀO BUILDER

Sai một dòng là Builder từ chối. Đây là luật kỹ thuật chung cho mọi trang tự do (CRM/CDP/POS/Tổng quan), không riêng gì Tổng quan.

1. Có đúng 1 file `index.html` ở ngoài cùng thư mục, đầy đủ `<!doctype html>`, `<html>`, `<body>`. Không có file `.html` nào khác.
2. Có chỗ điền số thứ tự: thêm `<span data-section-number></span>` hoặc một phần tử mang chữ "eyebrow" (ví dụ class `eyebrow`) vào dòng nhãn nhỏ đầu trang. Trang Tổng quan luôn hiển thị đầu tiên nên không cần số thật, nhưng vẫn phải có chỗ này để Builder nhận diện.
3. Không dùng `<script type="module">`, `import`/`export`, `fetch`, `XMLHttpRequest` — trang có thể được mở trực tiếp từ ổ đĩa nên các thứ này sẽ không chạy.
4. Không đọc trang cha (`parent`, `top`, `frameElement`). Cần mở hộp phóng to thì dùng `cnvOpenSectionDialog` trong `../_shared/dialog.js`.
5. Không tải gì từ mạng: không Google Fonts, không ảnh `https://`, không thư viện CDN, không `@import` trỏ ra mạng. Mọi file được `index.html`/CSS/JS gọi tới phải có sẵn trong thư mục.
6. Mọi `<img>` có `alt` bằng tiếng Việt.
7. Cả thư mục dưới 40 MB, tối đa 2.000 file. Tên file không dấu, không khoảng trắng, không ký tự `<>:"|?*`.

## 5. Hình ảnh, màu và chữ (mặc định, có thể điều chỉnh)

Dùng token chung, không gõ mã màu trực tiếp khi không cần tùy biến riêng:

| Màu | Biến | Mã | Dùng cho |
|---|---|---|---|
| Hồng đậm | `--cnv-primary-dark` | `#C91E50` | Nút, icon, nhãn |
| Hồng CNV | `--cnv-primary` | `#E8365D` | Điểm nhấn, đường nối |
| Tím | `--cnv-secondary` | `#6B5CE7` | Nhấn phụ |
| Chữ đậm | `--cnv-heading` | `#17192D` | Tiêu đề |
| Chữ thường | `--cnv-body` | `#475569` | Mô tả |
| Viền | `--cnv-border` | `#E5E7EB` | Viền khối |
| Nền nhạt | `--cnv-soft-grey` `--cnv-soft-pink` | `#F5F6FA` `#FFF3F7` | Nền khối |
| Dải hồng sang tím | `--cnv-gradient-brand` | | Nút số, điểm nhấn lớn |

**Chữ:** Be Vietnam Pro, nạp qua `tokens.css` (Builder tự nối nếu gói chưa có). Tiêu đề hero 40–64px tùy cỡ màn hình, tiêu đề phần 24–40px, chữ thường 16px, chú thích 13px.

**Ảnh Hero:** đúng nội dung đề xuất của khách, ưu tiên mockup Zalo Mini App khi giải pháp có Mini App. WebP dưới 300 KB, giữ tỷ lệ gốc, không chèn chữ nhỏ vào ảnh, không dùng logo/ảnh của bên khác khi chưa được phép.

**CSS riêng** viết trong `overview.css`, scoped trong `index.html` của bạn (ví dụ `.overview__*`), không ảnh hưởng section khác. Có thể thêm chuyển động nhẹ (hiện dần khi cuộn tới) nhưng phải tắt khi `prefers-reduced-motion: reduce` và khi in.

## 6. Nhập Builder

1. Mở Proposal Builder, màn **Thư viện**, bấm **+ Nhập module**, chọn loại **Tổng quan**, chọn thư mục.
2. Builder tự kiểm tra các điều kiện ở mục 4. Có lỗi thì liệt kê để sửa, chưa lưu gì.
3. Xem trước ở cỡ máy tính và điện thoại, khai báo tên, mô tả, thẻ rồi lưu. Builder tự cấp mã `SEC-OVERVIEW-<số>`, trạng thái Nháp. Bấm Duyệt thì mới dùng để xuất được.
4. Đánh dấu trang mới ở mục Sections trong proposal đang làm. Nó tự thay trang Tổng quan đang chọn.
5. Sửa module đã có: bấm **Cập nhật bản mới**. Mã giữ nguyên, phiên bản tăng, proposal đang dùng không đổi.

Khung mặc định của hệ thống (`SEC-OVERVIEW-001`, dùng `01-overview.html` + `overview-base.css/js` trong `library/sections/overview/`) là **khung chuẩn cũ, được giữ lại làm ví dụ tham khảo** — không bắt buộc module mới phải theo cấu trúc đó, và không nhập đè được module này (Builder từ chối, phải nhập thành module mới).

## 7. Khi giao

Giao cả thư mục kèm ba dòng: phần nào tự giả định, điều gì **Cần xác nhận** với khách, đã xem thử ở cỡ màn hình nào.
