# CNV Master Template — Visual Guideline

Tài liệu này quy định ngôn ngữ thị giác dùng chung cho mọi proposal được tạo từ master template. Đây là **phần 1: Visual Guideline**; cấu trúc và thiết kế từng section sẽ được mô tả riêng trong **phần 2: Section Design**.

## 1. Phong cách thiết kế

**CNV Interactive Storytelling** là hướng thiết kế chủ đạo:

- Hiện đại, chuyên nghiệp, mang tinh thần sản phẩm SaaS.
- Phối hợp các phân đoạn sáng và tối để tạo nhịp kể chuyện.
- Dùng họa tiết nền gợi công nghệ, có thể tái sử dụng.
- Ưu tiên sơ đồ, minh họa và mockup trực quan thay cho các khối văn bản dài.
- Tạo chiều sâu thị giác có tiết chế; hiệu ứng phải hỗ trợ nội dung.
- Giữ cùng một hệ màu, chữ, khoảng cách và thành phần giao diện trên mọi proposal.

## 2. Color System

Sử dụng đúng các mã màu sau làm design token. Màu có cùng mã nhưng khác tên được giữ lại vì đảm nhiệm vai trò khác nhau.

### Brand Colors

| Token | Mã HEX | Vai trò |
| --- | --- | --- |
| Primary | `#E8365D` | Màu nhận diện chính, điểm nhấn, CTA |
| Primary Hover | `#C91E50` | Trạng thái hover của thành phần dùng Primary |
| Secondary | `#6B5CE7` | Màu nhận diện phụ |
| Accent Pink | `#FF7AA8` | Chi tiết nhấn màu hồng |
| Accent Violet | `#A78BFA` | Chi tiết nhấn màu tím |
| Deep Navy | `#101322` | Nền tối chủ đạo |

### Background Colors

| Token | Mã HEX | Vai trò |
| --- | --- | --- |
| White | `#FFFFFF` | Nền trắng |
| Soft Grey | `#F5F6FA` | Nền trung tính sáng |
| Soft Pink | `#FFF3F7` | Nền hồng nhạt |
| Soft Violet | `#F3EFFF` | Nền tím nhạt |
| Dark Section | `#101322` | Nền section tối |
| Dark Surface | `#1B1D35` | Bề mặt đặt trên nền tối |

### Typography Colors

| Token | Mã HEX | Vai trò |
| --- | --- | --- |
| Heading | `#17192D` | Tiêu đề trên nền sáng |
| Body | `#475569` | Nội dung trên nền sáng |
| Muted | `#64748B` | Nội dung phụ trên nền sáng |
| Dark Heading | `#FFFFFF` | Tiêu đề trên nền tối |
| Dark Body | `#CBD5E1` | Nội dung trên nền tối |
| Highlight | `#E8365D` | Từ khóa hoặc chi tiết cần nhấn mạnh |

### Semantic Colors

| Token | Mã HEX | Vai trò |
| --- | --- | --- |
| Success | `#16A34A` | Trạng thái thành công |
| Warning | `#D97706` | Cảnh báo |
| Error | `#DC2626` | Lỗi |
| Information | `#2563EB` | Thông tin |

## 3. Gradient

Góc `135°` áp dụng cho cả ba gradient. Các điểm màu được liệt kê theo thứ tự chuyển sắc.

| Token | Dải màu | Sử dụng |
| --- | --- | --- |
| G01 — Brand Gradient | `#C91E50 → #E8365D → #6B5CE7` | Tiêu đề nhấn mạnh, CTA, chi tiết nhận diện |
| G02 — Light Gradient | `#FFF3F7 → #FFFFFF → #F3EFFF` | Hero Banner, section sáng, khu vực mockup |
| G03 — Dark Gradient | `#101322 → #1B1D35 → #352152` | Kiến trúc hệ thống, Loyalty, Automation, section cần điểm nhấn |

Không dùng gradient dày đặc trên mọi thành phần. Bảo đảm chữ và nội dung chính vẫn dễ đọc trên toàn bộ vùng chuyển sắc.

## 4. Typography

Chỉ sử dụng **Be Vietnam Pro** cho toàn bộ giao diện để hỗ trợ tiếng Việt và giảm số lượng font cần tải. Giữ hệ phân cấp chữ nhất quán giữa các proposal.

| Thành phần | Desktop | Tablet | Mobile | Weight | Line-height | Letter-spacing | Biến trong `master/tokens.css` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| H1 — Hero Heading | 64px | 48px | 36px | 800 | 1.15 | -0.02em | `--cnv-text-hero`, `--cnv-lh-hero`, `--cnv-ls-hero` |
| H2 — Section Heading | 40px | 32px | 28px | 700 | 1.20 | -0.015em | `--cnv-text-section`, `--cnv-lh-section`, `--cnv-ls-section` |
| H3 — Component Heading | 24px | 22px | 20px | 700 | 1.30 | -0.01em | `--cnv-text-component`, `--cnv-lh-component`, `--cnv-ls-component` |
| H4 — Card / Feature Title | 20px | 18px | 18px | 600 | 1.40 | 0em | `--cnv-text-h4`, `--cnv-lh-h4`, `--cnv-ls-h4` |
| Body — Nội dung chính | 16px | 16px | 16px | 400 | 1.60 | 0em | `--cnv-text-body`, `--cnv-lh-body`, `--cnv-ls-body` |
| Caption — Chú thích / Nhãn | 13px | 13px | 12px | 500 | 1.45 | 0.01em | `--cnv-text-caption`, `--cnv-lh-caption`, `--cnv-ls-caption` |
| Eyebrow — Nhãn dẫn mục | 12px | 12px | 12px | 600 | 1.30 | 0.08em | `--cnv-text-eyebrow`, `--cnv-lh-eyebrow`, `--cnv-ls-eyebrow` |

Weight lấy từ `--cnv-fw-regular` (400) đến `--cnv-fw-extrabold` (800), khai trong `master/tokens.css`.

**Eyebrow** dùng chữ in hoa (`uppercase`) làm nhãn dẫn vào một section hoặc chủ đề. **Highlight**: chỉ đổi màu chữ sang `--cnv-highlight` (`#E8365D`) cho từ mang thông điệp chính, không tách riêng size/weight — ăn theo cấp chữ của khối chứa nó (H1, Body...).

## 5. Bố cục và khoảng cách

| Thuộc tính | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Breakpoint | `> 1199px` | `768–1199px` | `< 768px` |
| Hệ thống lưới | 12 columns | 8 columns | 4 columns |
| Gutter lưới | 24px | 20px | 16px |
| Khoảng cách section | 96px | 64px | 48px |
| Padding ngang | 48px | 24px | 16px |
| Chiều cao header | 72px | 64px | 64px |

Chiều rộng nội dung tối đa: **1440px** (`--cnv-max-width`), container co theo viewport, không hardcode trong từng section. Khoảng cách giữa các card: 24px (`--cnv-gap`). Bo góc: card 16px, banner 24px, button 999px (dạng viên thuốc).

Hệ khoảng cách dùng bội số của 4px: `4, 8, 12, 16, 24, 32, 48, 64, 96px`.

**Breakpoint chốt:** `1199px`/`767px`, khớp `master/tokens.css` và `master/visual/*.css` hiện tại. Mốc `1024px`/`768px` ở một bản brief tham khảo khác không được dùng.

**Container dùng chung:** 1440px là giới hạn chiều rộng nội dung của toàn bộ Master Website. Khai báo giá trị này thành Design Token dùng chung; container co theo viewport và không hardcode chiều rộng riêng trong từng section. Nền section và họa tiết có thể phủ toàn bộ chiều rộng màn hình.

## 6. Họa tiết nền

Mọi họa tiết trang trí phải dựng được bằng **CSS hoặc SVG**, tái sử dụng được, không cản trở việc đọc nội dung. Không dùng ảnh raster toàn màn hình chỉ để trang trí.

| Mã | Họa tiết | Đặc điểm theo ảnh tham chiếu | Vị trí gợi ý |
| --- | --- | --- | --- |
| P01 | Soft Grid | Lưới mảnh trên nền sáng, độ mờ 3–8% | Hero, CRM, POS |
| P02 | Concentric Rings | Các vòng tròn đồng tâm màu hồng nhạt, độ mờ 5–15% | Hero, Mini App |
| P03 | Data Waves | Những đường sóng mảnh màu hồng và tím trên nền tối | CDP, Loyalty, kiến trúc giải pháp |
| P04 | Ambient Glow | Quầng sáng hồng và tím mềm trên nền tối | Section tối, banner công nghệ |
| P05 | Abstract Curves | Các dải cong mềm màu hồng và tím nhạt | Chuyển tiếp giữa các mảng nội dung |
| P06 | Dot Matrix | Ma trận chấm màu hồng nhạt, độ đậm tăng dần | Sơ đồ, tích hợp hệ thống, báo cáo |

Họa tiết là lớp nền phụ: đặt sau nội dung, dùng độ tương phản thấp và kiểm tra khả năng đọc tại cả desktop lẫn mobile. Với các họa tiết có chuyển động, cần giữ nội dung ổn định và hỗ trợ chế độ giảm chuyển động.

## 7. Quy chuẩn thành phần UI

### 7.1 Nút bấm (Button)

- Vùng chạm tối thiểu: 44px (`--cnv-tap`), áp dụng cho thiết bị cảm ứng.
- **Large** (Hero/CTA chính): cao `--cnv-btn-height-lg` (48px), padding ngang `--cnv-btn-padding-x-lg` (28px), chữ `--cnv-btn-text-lg` (16px, weight 600), bo góc `--cnv-radius-pill`.
- **Medium** (Header/Card CTA): cao `--cnv-btn-height-md` (40px), padding ngang `--cnv-btn-padding-x-md` (20px), chữ `--cnv-btn-text-md` (14px, weight 600), bo góc `--cnv-radius-pill`.
- **Primary**: nền `--cnv-primary`, chữ trắng, hover `--cnv-primary-dark`.
- **Secondary (nền sáng)**: nền trắng, chữ `--cnv-heading`, viền `--cnv-border`, hover nền `--cnv-soft-grey`.
- **Secondary (nền tối)**: nền `--cnv-surface-glass`, chữ trắng, viền `--cnv-border-glass`, hover nền `--cnv-surface-glass-hover`.

### 7.2 Thẻ nội dung (Card)

- **Trên nền sáng** (`--cnv-white`/`--cnv-soft-grey`): nền trắng, padding 24px (mobile) – 32px (desktop), viền `--cnv-border`, bo góc `--cnv-radius-card`.
- **Trên nền tối** (`--cnv-navy`): nền `--cnv-surface-dark`, padding 24–32px, viền `--cnv-border-dark`.

### 7.3 Đổ bóng (Elevation)

Hai hệ shadow cùng tồn tại, dùng đúng mục đích của từng cái, không trộn lẫn:

| Biến | Giá trị | Dùng cho |
| --- | --- | --- |
| `--cnv-shadow-header` | có sẵn | Thanh header |
| `--cnv-shadow-menu` | có sẵn | Menu, dropdown |
| `--cnv-shadow-notice` | có sẵn | Thông báo, toast |
| `--cnv-shadow-card` | có sẵn | Card trong khung master hiện tại |
| `--cnv-shadow-sm` | mới | Card tĩnh, badge |
| `--cnv-shadow-md` | mới | Trạng thái hover của card, dropdown |
| `--cnv-shadow-lg` | mới | Khung UI mockup, modal |
| `--cnv-shadow-glow` | mới | Điểm nhấn nút Primary, khối công nghệ |

### 7.4 Biểu tượng (Icon)

Thư viện chuẩn: **Lucide Icons**. Độ dày nét: `--cnv-icon-stroke` (1.75px) cho icon 20–24px, `--cnv-icon-stroke-sm` (2px) cho icon 16px.

### 7.5 Visual Design Board

Visual Design Board là tài liệu tham chiếu thị giác khi triển khai master template, thể hiện cùng một hệ màu, typography, button, card, họa tiết, thanh menu và cách phối hợp mảng sáng tối theo đúng thông số ở tài liệu này. Quy chuẩn bố cục chi tiết cho từng section được bổ sung trong tài liệu Section Design (`docs/SECTION_0X_*.md`).

## 8. Design Tokens như một module

Toàn bộ giá trị ở các mục trên được hiện thực thành hai module dùng chung: **`shared:tokens`** (file `tokens.css`: biến CSS cho màu, gradient, font, khoảng cách, bo góc, đổ bóng) và **`shared:base`** (reset, container, nút Pill, ô logo, animation vào trang). Mọi section và flow khai báo chúng trong `requires`; không khai báo lại giá trị hoặc viết màu/font cứng trong module.

- Tên biến theo nhóm: mọi biến của CNV bắt đầu bằng `--cnv-`. Màu: `--cnv-primary`, `--cnv-heading`…; gradient: `--cnv-gradient-*`; bo góc: `--cnv-radius-*`; đổ bóng: `--cnv-shadow-*`; kích thước: `--cnv-max-width`, `--cnv-page-padding`, `--cnv-gap`, `--cnv-tap` (vùng bấm tối thiểu 44px). Danh sách đầy đủ ở `master/tokens.css`.
- **Chỉ nhóm `--client-*`** (`--client-brand`, `--client-brand-soft`, `--client-screen-bg`) được thay theo từng khách hàng, khai báo trong cấu hình khách; dùng cho Mini App bên trong khung điện thoại và các mockup mang nhận diện khách. Màu của Master Website không đổi theo khách.
- Đổi giá trị token là thay đổi MAJOR của `shared:tokens`; proposal đã gửi vẫn dùng phiên bản đã ghim. Quy ước phiên bản: [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md), mục 3A.
