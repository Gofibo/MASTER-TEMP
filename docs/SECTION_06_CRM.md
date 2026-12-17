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

## 13. Hướng dẫn dựng gói CRM cho Proposal Builder

Dùng khi tạo hoặc sửa phần giới thiệu **CNV Work phối hợp với CDP** trong proposal. Đầu ra là một thư mục có thể nhập vào Proposal Builder, gồm bản xem và ảnh. Mục 13 này đủ để AI bên ngoài tạo package mà không cần xem source repo; các đường dẫn source ở cuối mục dành cho AI đang làm trong repo.

### 13.1. Kết quả cần giao và trình tự làm

```text
crm-cdp-ten-khach/
├── index.html          trang tương tác, tài liệu HTML hoàn chỉnh
├── crm.css             CSS riêng, mọi selector được giới hạn trong section
├── crm.js              chỉ khi có tương tác
└── assets/
    ├── marketing.webp
    ├── sales-crm.webp
    ├── inbox-support.webp
    ├── reports.webp
    └── sources.json    nguồn, ngày lấy, loại ảnh và ghi chú phạm vi
```

Tên trên là ví dụ; chỉ giao những ảnh thực sự được dùng. Tên file không dấu, không khoảng trắng. Một package chỉ có một section CRM; thứ tự section do proposal quyết định.

Thực hiện theo thứ tự:

1. Đọc brief; xác định tính năng, khách hàng và nội dung đã được xác nhận. Thiếu dữ liệu thì ghi phần chưa rõ trong bàn giao, không tự tạo cam kết hoặc số liệu.
2. Chọn ảnh đúng chức năng, xác định rõ ảnh thật hay minh họa của website. Hoàn tất khi mỗi ảnh có nguồn và chú thích phù hợp.
3. Viết nội dung HTML tĩnh. Hoàn tất khi tắt JavaScript vẫn đọc được toàn bộ thông tin chính.
4. Áp dụng token, kiểu chữ và responsive ở mục 13.4–13.6. Sau đó mới thêm tab và phóng to ảnh.
5. Kiểm tra riêng và sau khi ghép Builder theo mục 13.9. Chỉ báo hoàn tất những bước đã có bằng chứng.

Builder quản lý tên, ID, phiên bản, phạm vi khách hàng và trạng thái duyệt. AI thiết kế không tự tạo `proposal.json`, registry hoặc `module.json` trong package nhập bằng giao diện; không tự sửa Builder, thư viện CRM đang dùng hoặc bộ token chung.

### 13.2. Nội dung và lựa chọn tính năng

Với giải pháp CDP × Work, có thể tổ chức theo bốn mục tiêu sau. Đây là gợi ý nội dung, không phải số lượng khối bắt buộc.

| Mục tiêu | Tính năng Work nên ưu tiên | Giá trị phối hợp |
|---|---|---|
| Marketing | Lead/Liên hệ, Lead Forms, phân phối lead, công việc và Automation | Chuyển khách cần tư vấn thành việc cụ thể cho nhân viên |
| Bán hàng | Deal/pipeline, báo giá và duyệt giá, đơn, thanh toán, gia hạn | Theo dõi tiếp cận đến giao dịch và kết quả bán |
| Chăm sóc khách hàng | Hộp thư đa kênh, AI Agent, Call Center, ticket/SLA | Tiếp nhận phản hồi và xử lý yêu cầu sau các hành trình chăm sóc |
| Báo cáo | Nguồn lead, chuyển đổi, doanh số, pipeline, công nợ, hiệu suất hỗ trợ | Đối chiếu dữ liệu khách với kết quả vận hành |

- Phân biệt ba việc: tính năng Work đã có; cơ chế tích hợp được công bố; kịch bản kết hợp đang đề xuất.
- Cơ chế đã đối chiếu ngày 15/12/2026: CDP tạo Lead/Liên hệ trong Work qua node HTTP và API key; Work có API/webhook. Khi làm lại, kiểm tra thông tin tích hợp hiện hành trước khi đưa vào proposal.
- Không suy ra hệ thống đã tự đồng bộ hai chiều toàn bộ hồ sơ/ticket, AI tự đọc CDP, hoặc đã có dashboard xuyên hai nền tảng. Những phần này cần cấu hình hoặc xác nhận riêng.
- Không mặc định mọi module đều nằm trong gói khách mua. Chỉ đưa phạm vi được chọn hoặc ghi rõ là đề xuất.
- Nhân sự, tuyển dụng và chấm công chỉ đưa vào nếu brief cần; không thêm chỉ để đủ danh sách sản phẩm.
- Viết câu ngắn bằng tiếng Việt. Chú thích dữ liệu mẫu ngay cạnh ảnh/số liệu; không để cảnh báo kỹ thuật dài chen vào thông điệp bán hàng.

### 13.3. Cấu trúc HTML để ghép

`index.html` có `<!doctype html>`, `<html lang="vi">`, charset, viewport và `<body>`. Master Website chịu trách nhiệm menu toàn proposal, logo đầu trang và footer. Section có header nội dung của riêng nó.

Khung bắt đầu của `index.html`:

```html
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CNV Work phối hợp CDP</title>
  <link rel="stylesheet" href="../../../master/tokens.css">
  <link rel="stylesheet" href="crm.css">
  <script src="../_shared/dialog.js" defer></script>
  <script src="crm.js" defer></script>
</head>
<body>
<main class="crm__root" id="mod-section-crm"
      data-module="section:crm" data-module-version="1.0.0"
      data-section-id="crm">
  <div class="crm__container">
    <header class="crm__header crm__rise">
      <p class="crm__eyebrow"><span data-section-number></span>CRM × CDP</p>
      <h1>Biến dữ liệu khách hàng thành hành động của đội ngũ</h1>
      <p class="crm__description">Mô tả giá trị phù hợp với brief khách hàng.</p>
    </header>
    <!-- Nội dung linh hoạt: các nhóm tính năng, ảnh, diễn giải, luồng, bảng -->
  </div>
  <!-- Nếu có ảnh phóng to: đặt dialog bên trong main, ngoài container -->
</main>
</body>
</html>
```

Nếu không có tương tác, bỏ hai thẻ script. `data-module-version` phản ánh phiên bản nội dung; Builder vẫn là bên cấp và quản lý phiên bản package. Không thay các thẻ đánh dấu bằng một schema manifest tự nghĩ ra.

Header giữ thứ tự **eyebrow → heading → description**, căn giữa; nội dung dưới header linh hoạt. Có một H1 cho section; tiêu đề nhóm dùng H2, tiêu đề tính năng nằm trong nhóm dùng H3. Chữ "06" không viết cứng: để rỗng `data-section-number`, Master điền theo thứ tự đang bật. Nếu cần tên khách, dùng `<span data-slot="customer-name">Tên khách</span>`.

Mỗi khối có khóa riêng như `data-unit="block:crm-marketing"`; nút phóng to dùng `data-unit="zoom:crm-marketing"`. Các khóa giúp định danh, không phải bằng chứng hệ thống đã bật đo lường.

### 13.4. Token, màu và font

**Package nhập Builder chỉ tham chiếu `../../../master/tokens.css`.** Master nạp Be Vietnam Pro từ font nội bộ và tự viết lại đường dẫn token khi Build. Mọi màu của section gọi bằng biến dưới đây; không khai báo lại `:root`, font-face hoặc giá trị token trong module.

| Vai trò | Biến dùng trong CSS | Giá trị để đối chiếu visual |
|---|---|---|
| Nhấn chính | `--cnv-primary` | `#E8365D` |
| Nhãn, nút và số thứ tự | `--cnv-primary-dark` | `#C91E50` |
| Nhấn phụ | `--cnv-secondary` | `#6B5CE7` |
| Chấm trang trí | `--cnv-accent-pink`, `--cnv-accent-violet` | `#FF7AA8`, `#A78BFA` |
| Chữ tiêu đề | `--cnv-heading` | `#17192D` |
| Chữ nội dung | `--cnv-body` | `#475569` |
| Chữ phụ | `--cnv-muted` | `#64748B` |
| Viền | `--cnv-border` | `#E5E7EB` |
| Nền sáng | `--cnv-white`, `--cnv-soft-grey` | `#FFFFFF`, `#F5F6FA` |
| Nền nhấn nhẹ | `--cnv-soft-pink`, `--cnv-soft-violet` | `#FFF3F7`, `#F3EFFF` |
| Nền tối cục bộ | `--cnv-navy`, `--cnv-surface-dark` | `#101322`, `#1B1D35` |
| Trạng thái | `--cnv-success`, `--cnv-warning`, `--cnv-error`, `--cnv-info` | `#16A34A`, `#D97706`, `#DC2626`, `#2563EB` |

Gradient có sẵn: `--cnv-gradient-brand` (hồng đậm → hồng → tím), `--cnv-gradient-light` (hồng nhạt → trắng → tím nhạt), `--cnv-gradient-dark` (navy → tím tối), góc 135°. Chọn tiết chế theo nội dung. Ảnh chụp giữ nguyên màu và font nguồn; không phủ filter để ép về màu CNV.

| Kiểu chữ | Desktop ≥1200px | Tablet 768–1199px | Mobile ≤767px | Weight |
|---|---:|---:|---:|---:|
| Eyebrow | 12px | 12px | 12px | 600 |
| Tiêu đề section | 40px | 32px | 28px | 700 |
| Tiêu đề tính năng/khối | 24px | 22px | 20px | 700 |
| Mô tả/nội dung | 16px | 16px | 16px | 400 |
| Caption | 13px | 13px | 12px | 400 |

Font CSS: `'Be Vietnam Pro', Arial, sans-serif`; line-height nội dung 1.6, section heading 1.2, heading khối 1.3; eyebrow letter-spacing `.12em`. Tên thẻ HTML không quyết định cỡ: H1 ở đây đóng vai trò tiêu đề section 40px, không phải hero 64px.

Mở riêng package bên ngoài repo có thể thiếu font/token. Để kiểm tra đúng, dùng Preview Builder hoặc máy chủ HTTP tại root repo. Bản HTML nhúng token/font chỉ được dùng làm bản xem độc lập, không thay thế package nhập Builder.

### 13.5. CSS, bố cục và trang trí

- Class, ID, keyframe và biến nội bộ dùng tiền tố `crm__` hoặc `crm-` cho tên keyframe. Mọi selector trong CSS, gồm từng nhánh sau dấu phẩy và trong media query, bắt đầu bằng `.crm__root`.
- Không dùng selector chung như `body`, `header`, `button`, `:root` hoặc `*` ở đầu CSS module. Scoped CSS vẫn bắt buộc vì bản PDF ghép section vào cùng tài liệu.
- Container tối đa `var(--cnv-max-width)` = 1440px; padding ngang `var(--cnv-page-padding)` = 48/24/16px. Padding trên/dưới 96/64/48px. Khoảng cách khối 32px desktop, 24px tablet/mobile; giữa card 24px.
- Dùng thang khoảng cách 4, 8, 12, 16, 24, 32, 48, 64, 96px. Card `var(--cnv-radius-card)` = 16px; banner 24px; nút pill 999px. Khung screenshot được dùng radius 12–16px theo quy chuẩn section.
- Cột grid dùng `minmax(0, …)`; con có `min-width:0` khi cần. Mobile chuyển thành một cột, ảnh rộng theo khối, bảng rộng có vùng cuộn riêng. Trang không cuộn ngang.
- Không đặt chiều cao toàn section theo viewport. Master tự đo chiều cao iframe. Phần trang trí dùng pseudo-element có `pointer-events:none`, nằm sau nội dung.

CSS nền và typography tối thiểu:

```css
.crm__root { position:relative; isolation:isolate; overflow:hidden;
  color:var(--cnv-heading); background:var(--cnv-soft-grey);
  font:400 16px/1.6 'Be Vietnam Pro',Arial,sans-serif; }
.crm__root, .crm__root *, .crm__root *::before,
.crm__root *::after { box-sizing:border-box; }
.crm__root .crm__container { width:100%; max-width:var(--cnv-max-width);
  margin-inline:auto; padding:96px var(--cnv-page-padding); }
.crm__root .crm__header { text-align:center; margin-bottom:48px; }
.crm__root .crm__eyebrow { margin:0; color:var(--cnv-primary-dark);
  font-size:12px; font-weight:600; letter-spacing:.12em; }
.crm__root .crm__header h1 { margin:12px auto; max-width:960px;
  font-size:40px; font-weight:700; line-height:1.2; letter-spacing:-.02em; }
.crm__root .crm__description { margin:0 auto; max-width:760px;
  color:var(--cnv-body); font-size:16px; }
.crm__root::before { content:''; position:absolute; inset:0; z-index:-1;
  pointer-events:none;
  background-image:
    linear-gradient(color-mix(in srgb,var(--cnv-secondary) 5%,transparent) 1px,transparent 1px),
    linear-gradient(90deg,color-mix(in srgb,var(--cnv-secondary) 5%,transparent) 1px,transparent 1px);
  background-size:56px 56px;
  mask-image:radial-gradient(ellipse 70% 650px at 50% 0%,black,transparent); }
@media(max-width:1199px) {
  .crm__root .crm__container { padding-block:64px; }
  .crm__root .crm__header h1 { font-size:32px; }
}
@media(max-width:767px) {
  .crm__root .crm__container { padding-block:48px; }
  .crm__root .crm__header h1 { font-size:28px; }
  .crm__root .crm__header { margin-bottom:24px; }
}
```

Họa tiết có thể chọn: Soft Grid 56px, quầng sáng nhẹ, Dot Matrix, đường nối. Lưới opacity tương đương 3–8%; chấm nhẹ khoảng 8%, quầng tím tối đa khoảng 18% như mẫu CRM. Dùng `color-mix()` với token, CSS/SVG thay cho ảnh nền raster. Không cần dùng đủ mọi họa tiết; ưu tiên khả năng đọc ảnh phần mềm.

### 13.6. Animation

Hiện dần: trượt lên **18px**, **0.7s**, `cubic-bezier(.22,.61,.36,1)`; các phần lệch nhau khoảng **0.08s**. Hover ảnh/card có thể nhấc **4px**, chuyển màu **150ms**. Đường nối nét đứt nếu cần: dash `5 6`, offset `-22`, **1.6s linear infinite**. Hình nổi 6s chỉ dùng khi có vai trò, không bắt buộc.

```css
.crm__root .crm__rise { animation:crm-rise .7s cubic-bezier(.22,.61,.36,1) both; }
@keyframes crm-rise {
  from { opacity:0; transform:translateY(18px); }
  to { opacity:1; transform:none; }
}
@media(prefers-reduced-motion:reduce) {
  .crm__root, .crm__root *, .crm__root *::before, .crm__root *::after {
    animation:none!important; transition:none!important; scroll-behavior:auto!important;
  }
}
```

Nội dung mặc định có thể đọc; không đặt `opacity:0` rồi phụ thuộc JavaScript để hiện. Animation không làm thay đổi chiều cao bố cục. Khi in: tắt animation/transition, hiện đủ nội dung và bỏ trang trí không cần thiết.

### 13.7. Ảnh, đường dẫn và tương tác

**Ảnh:** tải về `assets/`, giữ tỷ lệ, `width`/`height` theo kích thước nguồn, CSS `width:100%;height:auto`; alt tiếng Việt mô tả chức năng. Ảnh đầu tiên ưu tiên tải ngay; ảnh nhóm khác có thể lazy load. Mỗi ảnh nguồn website ghi đúng là "Minh họa từ website CNV Work", không đổi thành "Ảnh hệ thống khách hàng". Chỉ dùng dữ liệu công khai hoặc dữ liệu đã được phép.

`sources.json` là nhật ký nguồn, không phải tờ khai module. Ví dụ:

```json
[{"file":"assets/sales-crm.webp","source":"https://cnvwork.com/products/sales-crm",
  "captured":"2026-12-15","kind":"website-illustration","note":"Dữ liệu mẫu của website"}]
```

**Tài nguyên:** ảnh/CSS/JS dùng đường dẫn tương đối nằm trong package. Hai dependency ngoài package đã được Builder hiện tại hỗ trợ là `../../../master/tokens.css` trong HTML và file có thật dưới `../_shared/`. Giữ ảnh thành file; bản xem độc lập trước đây nhúng base64 không phải mẫu đóng gói nhập thư viện. Link nguồn `https://` trong thẻ `<a>` được dùng, mở tab mới có `rel="noopener"`; không tải font, script, ảnh hay thư viện qua CDN. Không dùng đường dẫn máy cá nhân, đường dẫn bắt đầu `/`, fetch API sản phẩm hoặc chứa khóa truy cập.

**Tab:** chỉ thêm khi giúp so sánh nhóm. Render sẵn toàn bộ panel trong HTML, JavaScript chỉ quản lý trạng thái. Khi không có JS thì các nhóm đều hiện. Nút có `role="tab"`, `aria-selected`, `aria-controls`; panel có `role="tabpanel"`, `aria-labelledby`; hỗ trợ ArrowLeft/Right, Home/End và focus rõ. Mỗi nút tối thiểu 44×44px. JavaScript query trong `.crm__root`, chỉ gắn listener một lần; nội dung text động dùng `textContent`.

**Phóng to ảnh:** dùng `<button>` và `<dialog>` trong root, có nhãn, nút đóng 44px, Escape và ảnh đầy đủ. Work chạy trong iframe tự giãn theo nội dung: gọi helper chung để overlay theo viewport thật và trả lại cuộn/focus khi đóng, thay vì tự chỉnh DOM cha.

```js
(() => {
  const root = document.querySelector('.crm__root');
  if (!root || root.dataset.crmReady) return;
  root.dataset.crmReady = 'true';
  const dialog = root.querySelector('.crm__zoom');
  const zoomImage = dialog?.querySelector('img');
  if (!dialog || !zoomImage) return;
  root.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-crm-zoom]');
    if (!trigger || !root.contains(trigger) || dialog.open) return;
    zoomImage.src = trigger.dataset.crmZoom;
    zoomImage.alt = trigger.querySelector('img')?.alt || 'Ảnh minh họa CRM';
    window.cnvOpenSectionDialog(dialog, trigger, () => zoomImage.removeAttribute('src'));
  });
  dialog.querySelector('[data-crm-close]').addEventListener('click', () => dialog.close());
})();
```

`data-crm-zoom="assets/sales-crm.webp"` phải trỏ tới file có thật. Helper được nạp bằng `../_shared/dialog.js` trước `crm.js`; không sao chép hay sửa helper. Nếu target Builder không có dependency này, báo thiếu tích hợp và giao ảnh inline, không tự phát minh một API thay thế. Có thể bổ sung click ngoài ảnh để đóng; kiểm tra tương tác cảm ứng, Escape, focus và sự kiện ẩn section.

### 13.8. Bản in

Bỏ từ 2026-12-16. Không giao `print.html` và `print.css`.

### 13.9. Nhập Builder

1. Mở Proposal Builder, màn **Thư viện**, bấm **+ Nhập module**, chọn loại **CRM**, chọn thư mục. Không cần chọn file HTML hay phạm vi khách.
2. Builder tự kiểm tra: đủ file, không tải gì từ mạng, không `fetch`, không `type="module"`, không đọc trang cha (`parent`, `frameElement`). Proposal mở bằng cách nhấp đúp từ ổ đĩa nên những thứ này sẽ không chạy. Có lỗi thì Builder liệt kê để sửa, chưa lưu gì.
3. Xem trước ở cỡ máy tính và điện thoại, khai báo tên, mô tả, thẻ rồi lưu. Builder tự cấp mã `SEC-CRM-<số>`, trạng thái Nháp. Người dùng bấm Duyệt thì mới dùng để xuất được.
4. Sửa module đã có: bấm **Cập nhật bản mới** ở đúng module đó. Mã giữ nguyên, phiên bản tăng, proposal đang dùng không đổi.

Thư mục tối đa 2.000 file, 40 MB. Nhập được chỉ chứng minh gói qua bước kiểm tra, không chứng minh đúng hình thức hay nội dung.

### 13.10. Nghiệm thu và bàn giao

| Nhóm kiểm tra | Điều kiện đạt |
|---|---|
| Token/font | Font thật đã load; màu ngoài screenshot chỉ dùng token; không font CDN/khai báo token riêng |
| Typography | Heading 40/32/28px; body 16px; caption 13/12px; đúng weight và khoảng cách |
| Layout | Kiểm 1440, 820, 390px; không tràn ngang toàn trang; vùng bấm ≥44px |
| Motion | Rise đúng 18px/0.7s; nội dung không bị giấu; reduced-motion và bản in tắt chuyển động |
| Ảnh | Đủ file, giữ tỷ lệ, đọc được khi zoom, có alt/nguồn/loại minh họa |
| CSS/JS | Scoped, không tác động section khác, không lỗi console; JS không phải điều kiện để đọc nội dung |
| Builder | Nhập bằng luồng thật hoặc kiểm trong thư mục tạm; xem trước và bản xuất mở từ ổ đĩa đều chạy |
| Build | Mở output qua HTTP; đổi thứ tự section để kiểm số tự điền; đổi tab và zoom ảnh không làm sai chiều cao/scroll |
| PDF | Tất cả nhóm còn đủ sau bỏ script; ảnh, font và đường dẫn còn đúng; không cắt chữ/ảnh quan trọng |

Trong repo: có thể chạy `node scripts/validate-library.mjs` sau khi package đã được nhập thư viện. Đây là kiểm tra cấu trúc bổ sung, không thay thế kiểm visual. Không sửa dữ liệu khác hoặc đổi trạng thái thư viện để làm kiểm tra xanh. Bước nào chưa làm được phải ghi rõ là **chưa kiểm tra**.

Lưu ảnh kiểm 1440px và 390px cạnh bản thiết kế tham chiếu hoặc trong thư mục review được chỉ định. So với visual gốc và token board; không dùng ảnh cũ trước chỉnh làm bằng chứng.

Bàn giao ngắn gọn: đường dẫn/thư mục đầy đủ; tính năng đã chọn; phần giả định/cần xác nhận; kết quả kiểm thật ở các kích thước và trong Builder. Không tự commit, push, deploy hoặc đánh dấu module đã được duyệt.

### 13.11. Chuyển bản CRM × CDP hiện tại thành package

`output/cnvwork-cdp/S06Crm-cdp.html` là bản xem độc lập, **chưa phải package nhập Builder đã nghiệm thu**. Khi chuyển:

1. Giữ nội dung đã chọn và bốn ảnh đã lấy; tách ảnh từ `assets/`, bỏ base64 trong HTML.
2. Thay bản nhúng token/font bằng link shared ở mục 13.3. Bỏ link Google Fonts nếu còn.
3. Đổi class CSS chung (`.wrap`, `.tab`, `.screen`, `header`, `body`…) sang `.crm__*`, scope dưới root; tách CSS và JS.
4. Thay số "06" bằng marker rỗng. Render bốn nhóm trong HTML; JS chỉ chuyển nhóm, không tạo toàn bộ nội dung.
5. Thay dialog tự mở bằng helper iframe chung.
6. Chỉ đưa file phục vụ hiển thị vào package; script crawl/sync, ảnh kiểm thử và bản nghiên cứu nằm ngoài package nhập.
7. Thử đủ đường đi nhập → Preview → Build → PDF; không suy luận tương thích chỉ từ việc mở HTML riêng.

### Nguồn chuẩn khi làm trong repo

- Visual: `master/tokens.css`, `master/visual/fonts.css`, `design/tokens/Tokens.dc.html`, `design/s06-crm/S06Crm.dc.html`.
- Định hướng section: `docs/VISUAL_GUIDELINE.md`, `docs/SECTION_06_CRM.md` (file này); kỹ thuật/tiến độ: `docs/06_TECHNICAL_SPEC.md`, `ROADMAP.md`.
- Hợp đồng chạy thực tế: `proposal-builder/import-library.cjs`, `master/section.js`, `library/sections/_shared/dialog.js`.
- Tính năng: <https://cnvwork.com/products>; tích hợp: <https://cnvwork.com/integrations>. Chỉ mở rộng phạm vi theo brief hoặc bằng chứng nguồn mới.
