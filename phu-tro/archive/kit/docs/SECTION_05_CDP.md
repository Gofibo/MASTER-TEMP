# SECTION 05 — CUSTOMER DATA PLATFORM

**CNV Master Proposal Template — V1.1 (nháp)**

> **Thay đổi:** thêm mục 1A (Module ID và thẻ gắn); gói section có `module.json`.

> Trong cấu hình mẫu, CDP đứng trước CRM và hiển thị số `05`. Số hiển thị lấy từ thứ tự section đang bật trong từng proposal; `cdp` là định danh ổn định, không phụ thuộc vị trí.

## 1. Mục tiêu

Giới thiệu nền tảng quản trị **CNVCDP**: giao diện sử dụng, chức năng quản trị dữ liệu và vai trò trong những giải pháp đề xuất. Ưu tiên screenshot thực tế, kết hợp diễn giải, infographic, GIF/video khi cần. Phong cách **Software Showcase + Visual Documentation**.

Section theo Hybrid Template: chỉ **vị trí và cấu trúc Section Header** cố định. Nội dung dưới Header linh hoạt theo phạm vi và nhu cầu đã phê duyệt; không cố định số/thứ tự chức năng, screenshot, infographic, box, bố cục hoặc media. Không biến thành danh sách tính năng giống nhau cho mọi proposal. HTML tuân thủ [VISUAL_GUIDELINE.md](VISUAL_GUIDELINE.md).

## 1A. Module ID và thẻ gắn

Quy ước chung: [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md), mục 3A.

| Mục | Giá trị |
| --- | --- |
| Module Key | `section:cdp`; bất biến, không phụ thuộc tên file hay số thứ tự hiển thị |
| Manifest | `module.json` cạnh file HTML chính; chỉ module `approved` được chọn vào bản gửi khách |
| Thẻ gốc | `data-module="section:cdp"`, `data-module-version`, DOM id `mod-section-cdp` |
| Tiền tố CSS | `.cdp__*` |
| Slot nhận nội dung | `header`, `blocks` (bố cục dynamic), `media` (screenshot, infographic, video) |
| Unit gắn `data-unit` | `block:<id>`, `zoom:<id>` (screenshot mở phóng to), `media:<id>` (video/GIF) |
| Phụ thuộc (`requires`) | `shared:tokens`, `shared:base`, `shared:lightbox` |

## 2. Visual Design

### 2.1. Phong cách, nền và họa tiết

Dùng **Light UI + Modern SaaS Data Platform Showcase**: hiện đại, chuyên nghiệp, có tính công nghệ, dữ liệu rõ, ưu tiên quan sát giao diện thật và đồng nhất Master Website. Không cần dựng lại một dashboard CDP hoàn chỉnh bằng code khi đã có screenshot phù hợp.

Ưu tiên White `#FFFFFF`, Light Grey `#F5F6FA`, Soft Pink `#FFF3F7`, Soft Violet `#F3EFFF`; có thể dùng Light Gradient `linear-gradient(135deg, #FFF3F7 0%, #FFFFFF 50%, #F3EFFF 100%)`. Dark Gradient cục bộ được dùng khi phù hợp với sơ đồ, luồng dữ liệu hoặc ảnh nền tảng. Không buộc cả section cùng một nền.

Chọn Technology Grid, Dot Matrix, Data Waves, Connection Lines, Abstract Curves, Gradient Surface hoặc Ambient Glow theo nội dung. Họa tiết dựng bằng CSS, pseudo-elements hoặc inline SVG; không dùng raster trang trí nền hoặc để họa tiết cản việc đọc screenshot/infographic.

### 2.2. Màu và chữ

| Token | Giá trị | Token | Giá trị |
| --- | --- | --- | --- |
| Primary | `#E8365D` | Primary Dark | `#C91E50` |
| Secondary | `#6B5CE7` | Accent Pink | `#FF7AA8` |
| Accent Violet | `#A78BFA` | White | `#FFFFFF` |
| Light Grey | `#F5F6FA` | Soft Pink | `#FFF3F7` |
| Soft Violet | `#F3EFFF` | Heading | `#17192D` |
| Body Text | `#475569` | Muted Text | `#64748B` |
| Border | `#E5E7EB` | Dark Background | `#101322` |

Brand Gradient: `linear-gradient(135deg, #C91E50, #E8365D, #6B5CE7)`. Dùng Design Tokens chung, không tạo palette CDP riêng. Giữ màu sẵn có trong screenshot nền tảng.

HTML dùng **Be Vietnam Pro**; không chỉnh font nằm trong screenshot.

| Thành phần | Desktop | Mobile | Weight |
| --- | ---: | ---: | ---: |
| Eyebrow | 12px | 12px | 600 |
| Section Heading | 40px | 28px | 700 |
| Section Description | 16px | 16px | 400 |
| Content Heading | 24px | 20px | 700 |
| Body Text | 16px | 16px | 400 |
| Caption | 13px | 12px | 400 |

### 2.3. Layout

Nền full width; container căn giữa, co theo viewport, tối đa **1440px** từ Design Token chung. Nền/họa tiết có thể phủ full width. Padding nằm trong container với `box-sizing: border-box`; không cố định số cột, tỷ lệ cột hoặc chiều cao section.

| Khoảng cách | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Padding trên/dưới section | 96px | 64px | 48px |
| Padding ngang container | 48px | 24px | 16px |
| Giữa các khối nội dung | 32px | 24px | 24px |

## 3. Section Header — Fixed Layout

Trên cùng, căn giữa, theo thứ tự **eyebrow → heading → description**. Eyebrow trong cấu hình mẫu là **`05 — CUSTOMER DATA PLATFORM`**; số thứ tự được tạo từ cấu hình proposal, không hardcode vào section. Eyebrow Primary Dark, chữ hoa, letter spacing nhẹ; heading `#17192D`; description `#475569`. Nội dung heading/description thay đổi theo giải pháp CDP và định hướng tư vấn từng khách hàng.

## 4. Content Area — Dynamic Layout

Tổ chức từ trên xuống như tài liệu giới thiệu nền tảng. Có thể dùng heading, mô tả, screenshot CDP/dashboard, chuỗi ảnh thao tác, infographic, sơ đồ dữ liệu/Automation, GIF/video, biểu đồ, bảng, information card, callout, chú thích hoặc bố cục kết hợp chữ/ảnh. Không bắt buộc dùng đủ, không ép mỗi chức năng vào box, không mặc định tab/accordion/carousel/menu chức năng. Chỉ thêm tương tác khi phù hợp.

Các chủ đề **tham khảo, không phải chức năng bắt buộc hoặc xác nhận tính năng hiện có**: quản trị dữ liệu khách hàng, hồ sơ 360°, phân nhóm, giao dịch, phân tích hành vi, Loyalty, Marketing Automation, chiến dịch, Customer Journey, báo cáo và chức năng quản trị khác. Chỉ đưa vào khi thuộc tư vấn và phạm vi triển khai đã phê duyệt.

## 5. Software Screenshot Design

Screenshot nền tảng thực tế là nội dung trọng tâm. Ưu tiên ảnh được cung cấp/phê duyệt, đúng chức năng, đủ phân giải, giữ tỷ lệ, không biến dạng hoặc cắt mất thông tin quan trọng. **Không dùng dashboard AI tạo thay giao diện thật mà không ghi rõ là mockup.**

Khung ảnh tùy chọn: nền trắng/Light Grey, radius **12–16px**, viền `1px solid #E5E7EB`, shadow nhẹ, padding linh hoạt. Có thể dựng browser frame bằng HTML/CSS; không bắt buộc mọi ảnh có khung và không bọc trùng ảnh đã có mockup.

Annotation có thể gồm marker chức năng, số thứ tự, box giải thích, connector, tên vùng dữ liệu và nhãn; phần dựng bằng code theo Visual Guideline. Không che thông tin cần giải thích. Nếu đặt bằng tọa độ trên ảnh, vị trí phải đúng sau khi responsive.

Diễn giải giúp người xem hiểu đây là giao diện nào, cách dùng, liên hệ với nghiệp vụ và vai trò trong giải pháp đề xuất; không cố định mẫu trình bày.

## 6. Infographic và Motion

Infographic có thể giải thích thu thập/hợp nhất dữ liệu, nguồn dữ liệu, phân nhóm, xử lý dữ liệu, Automation, điểm chạm và vận hành chiến dịch. Không cố định cấu trúc. **Code-based** dùng HTML5/CSS/inline SVG/Vanilla JavaScript, màu, chữ, node, icon, connector theo Visual Guideline. **Asset-based** dùng ảnh thiết kế ngoài, giữ nhận diện gốc, không cắt hoặc biến dạng. Hai cách có thể kết hợp.

GIF/video có thể minh họa tạo segment, thiết lập Automation, xem hồ sơ, quản lý Loyalty hoặc báo cáo **chỉ khi đúng chức năng và phạm vi**. Giữ tỷ lệ, container responsive, video có play/pause, không autoplay âm thanh, poster trước phát khi cần, không preload tất cả video hay autoplay nhiều media nặng. Ưu tiên MP4/WebM thay GIF lớn; hỗ trợ `prefers-reduced-motion`.

## 7. Xem phóng to

Screenshot chứa bảng, bộ lọc và chi tiết nhỏ cần xem rõ bằng Lightbox, Fullscreen Overlay, zoom/pan khi phù hợp; ưu tiên component Master Website. Không mở tab mới hoặc reload. Có nút đóng, Escape, cảm ứng, khôi phục vị trí cuộn; overlay không bị giới hạn bởi container 1440px. Không bắt buộc Fullscreen cho toàn section.

## 8. Responsive

- **Desktop:** tận dụng container 1440px; ảnh có thể full width hoặc nằm trong bố cục chia cột với diễn giải.
- **Tablet:** giảm cột, ưu tiên ảnh đủ lớn, chuyển bố cục dọc khi cần.
- **Mobile:** đọc từ trên xuống, screenshot rộng theo container, không thu chữ HTML quá nhỏ hoặc biến dạng ảnh desktop. Cho zoom ảnh nhiều chi tiết; có thể thêm ảnh cắt vùng chức năng nếu vẫn giữ cách xem ảnh đầy đủ. Infographic code tái bố trí; box xếp dọc khi cần; không cuộn ngang website. Vùng bấm tối thiểu **44 × 44 CSS px**; overlay hỗ trợ dynamic viewport và iOS Safe Area.

Không cần dựng lại phần mềm CDP phiên bản mobile chỉ cho proposal; screenshot desktop được dùng nếu có cơ chế xem chi tiết.

## 9. HTML và assets

Section là một gói độc lập. Tên gói dưới đây là tên mẫu, không quyết định thứ tự hiển thị:

```text
05-cdp/
├── 05-cdp.html
├── module.json
└── assets/
```

Assets riêng có thể gồm screenshot nền tảng/dashboard, logo, infographic, GIF, video, poster, ảnh nghiệp vụ; được chia thư mục con khi cần. HTML tích hợp Master Website, không header/footer riêng, không khai báo lại CSS/font/token chung, CSS riêng scoped, ID không trùng. Không dùng đường dẫn tuyệt đối của máy hoặc assets proposal khác khi chưa khai báo; kiểm tra đường dẫn sau ghép/build. Không dùng ảnh concept cho production hoặc tự kết nối API/CDP production. Codex đề xuất cách tích hợp theo kiến trúc dự án.

## 10. Nội dung và bảo mật dữ liệu

Chỉ nêu chức năng đã xác minh hoặc thuộc phạm vi phê duyệt. Phân biệt screenshot thật, mockup, chức năng hiện có, chức năng đề xuất và chức năng cần phát triển/tích hợp. Không tự tạo KPI, số khách hàng hay kết quả chiến dịch chưa xác minh.

Trước khi đưa screenshot/video vào assets, kiểm tra và **xử lý trực tiếp trên file media** mọi dữ liệu không được phép chia sẻ: tên/liên hệ khách hàng, số điện thoại, email, giao dịch cá nhân, dữ liệu doanh nghiệp khác, API key, access token, thông tin đăng nhập và hệ thống nhạy cảm. **Không dùng CSS overlay để che** vì file gốc vẫn truy xuất được. Ưu tiên dữ liệu demo hoặc đã ẩn danh.

## 11. Fixed và Dynamic

| Thành phần | Phạm vi |
| --- | --- |
| Vị trí/cấu trúc Header, Visual Guideline, max-width 1440px, typography, responsive | Fixed |
| Heading và description Header | Dynamic |
| Nền/họa tiết, bố cục, số/thứ tự chức năng, screenshot, infographic, media, diễn giải, tương tác, chiều cao | Dynamic |

## 12. Tiêu chí nghiệm thu

- Header đúng cấu trúc; toàn section theo Visual Guideline và max-width 1440px.
- Screenshot rõ, không biến dạng; diễn giải và infographic đúng nghiệp vụ; ảnh chi tiết xem được trên mobile.
- Không áp bố cục cố định cho mọi proposal; media tối ưu; HTML/assets tích hợp đúng.
- Không lộ dữ liệu cá nhân/nội bộ hoặc trình bày mockup như chức năng thật; không cuộn ngang hay xung đột section khác.

Codex đọc Visual Guideline và tư vấn đã phê duyệt trước triển khai. **Không lập trình khi Specification chưa được phê duyệt. Không tự động deploy.**
