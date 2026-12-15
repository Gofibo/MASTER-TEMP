# Section 01 · Tổng quan

`library/sections/overview/01-overview.html` là layout chung, hình thức giống hệt bản thiết kế, kèm nội dung mẫu để thay.

Dùng hướng dẫn này khi AI soạn đề xuất cho một khách hàng hoặc tạo nội dung để ghép vào tab **Tổng quan**. Bản thiết kế minh họa vị trí ghép và cách hiển thị trên máy tính, điện thoại. [Bản thiết kế](../design/s01-overview/S01Overview.dc.html)

## Cấu trúc trang

Trang gồm **4 phần dàn dọc**: Hero, Hiện trạng, Mục tiêu, Giải pháp đề xuất (duyệt 2026-12-15). Mọi proposal giữ đúng thứ tự và đúng tên các phần này.

| Vị trí | Khung dùng chung | Nội dung theo proposal |
| --- | --- | --- |
| **Hero** | Nhãn đề xuất, tên khách, H1, mô tả ngắn, vị trí ảnh minh họa và CTA theo điều kiện | AI viết H1, mô tả và tạo ảnh minh họa dựa trên brief khách hàng |
| **Hiện trạng** | Tiêu đề section và một vùng ghép nội dung | Tình hình hiện tại, điểm nghẽn và ảnh hưởng đã được ghi nhận |
| **Mục tiêu** | Tiêu đề section và một vùng ghép nội dung | Kết quả khách muốn đạt và chỉ số mục tiêu nếu đã thống nhất |
| **Giải pháp đề xuất** | Tiêu đề section và một vùng ghép nội dung | Hướng giải quyết, các cấu phần được chọn và mối liên hệ với mục tiêu |

Ba section xếp dọc ở mọi kích thước. Chiều cao của mỗi section theo nội dung. Thanh điều hướng, logo và chân trang do Master Layout hiển thị. [Quy chuẩn Master Layout](MASTER_LAYOUT_GUIDELINE.md)

## Cách AI chuẩn bị nội dung

1. **Đọc brief và kế hoạch đã duyệt.** Xác định tên khách, bài toán, mục tiêu và các cấu phần giải pháp được chọn. Đánh dấu chỗ thiếu căn cứ là **Cần xác nhận** trong bản bàn giao. Chỉ đưa số liệu, tính năng và cam kết đã xác nhận vào proposal.
2. **Soạn Hero.** Viết một H1 nêu giải pháp hoặc giá trị chính cho khách, kèm mô tả ngắn. Tạo một ảnh minh họa liên quan trực tiếp đến nội dung. Có thể dùng mockup Zalo Mini App khi nó phù hợp với đề xuất. Xuất ảnh kèm mô tả thay thế bằng tiếng Việt, ưu tiên WebP và giữ tỷ lệ ảnh gốc. Mục tiêu dung lượng **300 KB**.
3. **Tạo riêng nội dung của ba section.** Chọn định dạng phù hợp cho từng phần: văn bản, hình ảnh, infographic tĩnh, motion graphic, video hoặc khối HTML. Một section có thể kết hợp nhiều định dạng. Với HTML, chuẩn bị đoạn nội dung để ghép và giới hạn CSS, JavaScript trong chính đoạn đó.
4. **Bàn giao theo vị trí ghép.** Gửi tên khách, tiêu đề, mô tả và tệp ảnh Hero. Gửi ba gói nội dung gắn đúng tên section, kèm tệp sử dụng và chỉ dẫn hiển thị nếu cần. Dùng đường dẫn tương đối khi bàn giao nội dung nhúng và tài nguyên cùng proposal.

## Vị trí ghép trong HTML

| Vị trí | Thuộc tính HTML | Dữ liệu |
| --- | --- | --- |
| Tên khách | `data-slot="customer-name"` | Tự điền từ ô **Tên ngắn** hoặc **Tên khách hàng** trong Proposal Builder |
| Tiêu đề Hero | `data-slot="hero-title"` | Một H1 riêng cho khách |
| Mô tả Hero | `data-slot="hero-description"` | Mô tả ngắn riêng cho khách |
| Ảnh Hero | `data-slot="hero-image"` | Một ảnh minh họa và văn bản thay thế |
| Hiện trạng | `data-slot="current-state"` | Nội dung hoàn chỉnh của phần Hiện trạng |
| Mục tiêu | `data-slot="goals"` | Nội dung hoàn chỉnh của phần Mục tiêu |
| Giải pháp | `data-slot="proposed-solution"` | Nội dung hoàn chỉnh của phần Giải pháp |

Giữ thẻ và tiêu đề của từng section. Thay phần bên trong slot tương ứng bằng nội dung đã chuẩn bị. Ba slot nội dung nằm trong `data-slot="blocks"`. Khung nét đứt ở Hero là chỗ đặt ảnh; ba thẻ trong mỗi section là nội dung mẫu, phải thay hết trước khi gửi khách. Dùng lại được các lớp `overview__cards`, `overview__card`, `overview__icon`, `overview__link` và `overview__rise` để giữ cùng phong cách.

## Quy chuẩn hiển thị

- **Hero** dùng 55:45 trên desktop. Cột trái gồm nhãn **ĐỀ XUẤT GIẢI PHÁP DÀNH CHO**, tên khách, H1, mô tả và nút **Trải Nghiệm Giải Pháp** khi proposal có tab **Mô phỏng Zalo Mini App**. Cột phải là ảnh AI tạo. Trên điện thoại, nội dung nằm trên ảnh. Ảnh hiển thị trọn vẹn và tải cùng Hero.
- **Ba section** dùng cùng lề ngang, cỡ tiêu đề 40/32/28px và khoảng cách trên dưới 96/64/48px (desktop/tablet/mobile) theo Visual Guideline. Đoạn nội dung nhúng tự co theo chiều rộng khả dụng. Với chuyển động, hỗ trợ `prefers-reduced-motion`. Với video, cung cấp ảnh đại diện hoặc hình tĩnh kèm chú thích nếu cần thể hiện nội dung trong bản in.
- **Nhận diện** dùng font Be Vietnam Pro, màu và khoảng cách từ token chung. [Visual Guideline](VISUAL_GUIDELINE.md)

### Phần hình thức bắt buộc giữ

Project Owner đã duyệt các chi tiết sau. Khi sửa bố cục hoặc thay nội dung, **không được bỏ**.

| Chi tiết | Ở đâu |
| --- | --- |
| Nền lưới caro 56px, quầng sáng hồng và tím | Hero, Giải pháp đề xuất |
| Cụm từ khóa trong H1 chuyển màu hồng sang tím (đặt trong thẻ `<em>`) | Hero |
| Hai hình tam giác và nét lượn sóng, nhấp nhô nhẹ | Hero |
| Nút số tròn 1, 2, 3 màu đỏ chuyển tím | Trên tiêu đề ba section |
| Nhãn nhỏ chữ hoa màu hồng đậm: **BỐI CẢNH**, **ĐÍCH ĐẾN**, **HƯỚNG ĐI** | Trên tiêu đề Hiện trạng, Mục tiêu, Giải pháp đề xuất |
| Đường nét đứt chạy liên tục | Nối xuống từng nút số và nối giữa các thẻ |
| Nội dung hiện dần từ dưới lên khi cuộn tới | Toàn trang |

Chuyển động tắt khi thiết bị bật chế độ giảm chuyển động và khi in.

## Kiểm tra trước khi bàn giao

- Hero có nội dung đúng khách, một ảnh tải được và CTA dẫn đúng tab nếu tab đó có mặt.
- Ba section đúng tên, đúng thứ tự và được điền đủ nội dung theo brief.
- Xem bản ghép ở **1440 px** và **390 px**. Kiểm tra vùng nội dung co theo màn hình, hình ảnh/video giữ tỷ lệ và chữ tiếng Việt hiển thị đầy đủ.

Module sử dụng khóa `section:overview`, tệp HTML `01-overview.html` khi lắp vào proposal và tiền tố CSS `.overview__*`. Thẻ gốc dùng `id="mod-section-overview"`, `data-module` và `data-module-version`. Hero CTA dùng `data-unit="hero-cta"`, ba section dùng `data-unit="block:<id>"`. Ưu tiên các thành phần dùng chung `shared:tokens` và `shared:base`. [Quy ước module](MASTER_TEMPLATE_DATA_STRUCTURE.md)
