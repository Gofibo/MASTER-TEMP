# SECTION 06 — CRM

**CNV Master Proposal Template — V1.1 (nháp)**

> **Thay đổi:** thêm mục 1A (Module ID và thẻ gắn); gói section có `module.json`.

> Trong cấu hình mẫu, CRM đứng sau CDP và hiển thị số `06`. Số hiển thị lấy từ thứ tự section đang bật trong từng proposal; `crm` là định danh ổn định, không phụ thuộc vị trí.

## 1. Mục tiêu

Trình bày giải pháp CRM được đề xuất để khách hàng hiểu giao diện, chức năng, cách sử dụng và giá trị trong quản lý khách hàng, vận hành doanh nghiệp. Ưu tiên screenshot phần mềm thực tế; kết hợp diễn giải, infographic và motion khi cần. Phong cách **Software Showcase + Visual Documentation**.

Section theo Hybrid Template: chỉ **vị trí và cấu trúc Section Header** cố định. Toàn bộ phần dưới Header linh hoạt theo nội dung tư vấn đã phê duyệt; không cố định chức năng, thứ tự, số ảnh/infographic/box, bố cục hoặc cách minh họa. HTML tuân thủ [VISUAL_GUIDELINE.md](VISUAL_GUIDELINE.md).

## 1A. Module ID và thẻ gắn

Quy ước chung: [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md), mục 3A.

| Mục | Giá trị |
| --- | --- |
| Module Key | `section:crm`; bất biến, không phụ thuộc tên file hay số thứ tự hiển thị |
| Manifest | `module.json` cạnh file HTML chính; chỉ module `approved` được chọn vào bản gửi khách |
| Thẻ gốc | `data-module="section:crm"`, `data-module-version`, DOM id `mod-section-crm` |
| Tiền tố CSS | `.crm__*` |
| Slot nhận nội dung | `header`, `blocks` (bố cục dynamic), `media` (screenshot, infographic, video) |
| Unit gắn `data-unit` | `block:<id>`, `zoom:<id>` (screenshot mở phóng to), `media:<id>` (video/GIF) |
| Phụ thuộc (`requires`) | `shared:tokens`, `shared:base`, `shared:lightbox` |

## 2. Visual Design

### 2.1. Phong cách, nền và họa tiết

Dùng **Light UI + Modern SaaS Software Showcase**: hiện đại, chuyên nghiệp, ảnh phần mềm rõ, nội dung dễ theo dõi, phân cấp rõ giữa tiêu đề, ảnh và diễn giải. Không áp một bố cục cho tất cả proposal.

Ưu tiên White `#FFFFFF`, Light Grey `#F5F6FA`, Soft Pink `#FFF3F7`, Soft Violet `#F3EFFF`; có thể dùng Light Gradient `linear-gradient(135deg, #FFF3F7 0%, #FFFFFF 50%, #F3EFFF 100%)`. Cho phép Dark Gradient cục bộ để nhấn nội dung; không buộc mọi khối cùng nền.

Chọn họa tiết phù hợp từ Abstract Curves, Technology Grid, Dot Matrix, Data Waves, Gradient Surface, Ambient Glow nhẹ và Connection Lines. Dựng bằng CSS, pseudo-elements hoặc inline SVG; không dùng raster chỉ để trang trí. Họa tiết không cạnh tranh với ảnh giao diện phần mềm.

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

Brand Gradient: `linear-gradient(135deg, #C91E50, #E8365D, #6B5CE7)`. Dùng Design Tokens chung, không tạo palette riêng. Screenshot giữ màu giao diện gốc.

HTML dùng **Be Vietnam Pro**; không cần đổi font có sẵn trong screenshot.

| Thành phần | Desktop | Mobile | Weight |
| --- | ---: | ---: | ---: |
| Eyebrow | 12px | 12px | 600 |
| Section Heading | 40px | 28px | 700 |
| Section Description | 16px | 16px | 400 |
| Content Heading | 24px | 20px | 700 |
| Body Text | 16px | 16px | 400 |
| Caption | 13px | 12px | 400 |

### 2.3. Layout và khoảng cách

Nền section full width; container căn giữa, co theo viewport, tối đa **1440px** từ token chung. Nền/họa tiết có thể phủ full width. Padding nằm trong container với `box-sizing: border-box`. Không cố định số cột, tỷ lệ cột hoặc chiều cao section.

| Khoảng cách | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Padding trên/dưới section | 96px | 64px | 48px |
| Padding ngang container | 48px | 24px | 16px |
| Giữa các khối nội dung | 32px | 24px | 24px |

## 3. Section Header — Fixed Layout

Nằm trên cùng, căn giữa, theo thứ tự **eyebrow → heading → description**. Eyebrow trong cấu hình mẫu là **`06 — CRM`**; số thứ tự được tạo từ cấu hình proposal, không hardcode vào section. Eyebrow Primary Dark, chữ hoa, letter spacing nhẹ; heading `#17192D`; description `#475569`. Typography và khoảng cách theo Visual Guideline.

Heading và description thay đổi theo giải pháp CRM cho từng khách hàng; không hardcode thông điệp hoặc phạm vi chức năng cho mọi proposal.

## 4. Content Area — Dynamic Layout

Tổ chức như tài liệu giải pháp theo mạch đọc từ trên xuống. Có thể dùng heading, đoạn mô tả, screenshot CRM, chuỗi ảnh thao tác, infographic, quy trình nghiệp vụ, GIF/video, information card, bảng, biểu đồ, timeline, callout, chú thích ảnh và bố cục kết hợp chữ/ảnh. Không bắt buộc dùng đủ, không buộc mỗi chức năng trong một box, không mặc định tab/accordion/carousel. Chỉ thêm component tương tác khi phù hợp nội dung và trải nghiệm.

Có thể giới thiệu quản lý khách hàng, cơ hội bán hàng, chăm sóc, hội thoại, công việc hoặc báo cáo **nếu** nằm trong phạm vi giải pháp được phê duyệt.

## 5. Software Screenshot Design

Screenshot thực tế là minh họa ưu tiên. Chọn ảnh đúng chức năng, giữ tỷ lệ, không kéo giãn/cắt mất thông tin quan trọng, đủ nét để đọc và không dùng chỉ để lấp chỗ trống.

Khi cần khung: nền trắng/Light Grey, radius **12–16px**, viền `1px solid #E5E7EB`, shadow nhẹ, padding theo nội dung. Có thể dựng browser frame bằng HTML/CSS nhưng không bắt buộc mọi ảnh có frame; ảnh đã có device mockup thì không bọc thêm.

Có thể thêm số thứ tự, tên chức năng, chú thích vùng thao tác, connector, marker và box giải thích bằng code theo Visual Guideline. Không che thông tin quan trọng trong ảnh. Diễn giải cần đặt ảnh vào ngữ cảnh: chức năng gì, hỗ trợ người dùng ra sao, quy trình nào và giá trị cho doanh nghiệp; không áp một mẫu trình bày cố định.

## 6. Infographic và Motion

Infographic có thể giải thích quy trình CRM, luồng dữ liệu, quan hệ chức năng hoặc mô hình vận hành. Cho phép code-based HTML/CSS/inline SVG theo Visual Guideline và asset-based giữ thiết kế gốc.

GIF/video dùng để minh họa thao tác: giữ tỷ lệ, không tự phát âm thanh, video có play/pause, ưu tiên MP4/WebM, dùng poster nếu cần, không tải hoặc autoplay nhiều media nặng cùng lúc; hỗ trợ `prefers-reduced-motion`.

## 7. Xem phóng to

Screenshot/infographic nhiều chi tiết cần khả năng xem rõ qua Lightbox, Fullscreen Overlay hoặc zoom/pan. Ưu tiên component chung của Master Website. Không mở tab mới chỉ để xem ảnh. Có nút đóng, Escape, thao tác cảm ứng và khôi phục vị trí cuộn. Không bắt buộc một Fullscreen Viewer cho toàn section.

## 8. Responsive

- **Desktop:** bố cục full width hoặc chia cột, ưu tiên diện tích cho ảnh; diễn giải có thể ở bên cạnh hoặc dưới screenshot.
- **Tablet:** giảm cột, chuyển sang dọc khi thiếu chỗ.
- **Mobile:** mạch đọc từ trên xuống; ảnh dùng toàn chiều rộng khả dụng, diễn giải gần ảnh tương ứng, không biến dạng. Có zoom cho screenshot desktop nhiều chi tiết; được cắt vùng chức năng nếu kèm ảnh đầy đủ. Infographic code tái bố trí khi phù hợp; không cuộn ngang website. Nút bấm tối thiểu **44 × 44 CSS px**; overlay hỗ trợ dynamic viewport và iOS Safe Area.

Không buộc giữ bố cục desktop trên mobile.

## 9. HTML và assets

Section là một gói độc lập. Tên gói dưới đây là tên mẫu, không quyết định thứ tự hiển thị:

```text
06-crm/
├── 06-crm.html
├── module.json
└── assets/
```

Assets riêng có thể gồm screenshot, logo, infographic, GIF, video, poster và ảnh nghiệp vụ; được chia thư mục con khi cần. HTML tích hợp vào Master Website, không header/footer riêng, không khai báo lại CSS/font chung. CSS riêng scoped trong section. Không dùng đường dẫn tuyệt đối trên máy lập trình hoặc assets proposal khác khi chưa khai báo; bảo toàn đường dẫn khi ghép/build. Không dùng ảnh concept làm production. Codex đề xuất cách tích hợp theo kiến trúc dự án.

## 10. Nội dung và dữ liệu

Chỉ giới thiệu chức năng đã xác minh hoặc nằm trong giải pháp được phê duyệt. Phân biệt **giao diện thật / mockup** và **chức năng hiện có / chức năng đề xuất hoặc cần phát triển**. Không trình bày mockup như chức năng đã có khi chưa xác minh.

Kiểm tra screenshot để không lộ dữ liệu cá nhân, thông tin đăng nhập hoặc thông tin nội bộ chưa được phép chia sẻ. Không tự tạo số liệu, kết quả kinh doanh hoặc cam kết chưa phê duyệt.

## 11. Fixed và Dynamic

| Thành phần | Phạm vi |
| --- | --- |
| Vị trí/cấu trúc Header, Visual Guideline, max-width 1440px, typography, responsive | Fixed |
| Heading và description Header | Dynamic |
| Nền, họa tiết, bố cục, số chức năng, screenshot, infographic, media, diễn giải, component tương tác, chiều cao | Dynamic |

## 12. Tiêu chí nghiệm thu

- Header đúng cấu trúc; toàn section đúng Visual Guideline và max-width 1440px.
- Screenshot rõ, không biến dạng; diễn giải khớp ảnh; ảnh chi tiết xem được trên mobile.
- Không áp bố cục chức năng cố định; media tối ưu hiệu năng.
- HTML/assets tích hợp đúng, không lộ dữ liệu chưa được phép, không cuộn ngang hoặc xung đột section khác.

Codex đọc Visual Guideline và nội dung tư vấn đã phê duyệt trước triển khai. **Không lập trình khi Specification chưa được phê duyệt. Không tự động deploy.**
