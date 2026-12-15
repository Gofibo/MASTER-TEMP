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

| Thành phần | Desktop | Tablet | Mobile | Font weight |
| --- | ---: | ---: | ---: | ---: |
| H1 — Hero Heading | 64px | 48px | 36px | 800 |
| H2 — Section Heading | 40px | 32px | 28px | 700 |
| H3 — Component Heading | 24px | 22px | 20px | 700 |
| H4 | 20px | 18px | 18px | Chưa quy định |
| Body | 16px | 16px | 16px | 400 |
| Caption | 13px | 13px | 12px | Chưa quy định |

**Eyebrow** trong ảnh tham chiếu: 12px, weight 600, chữ hoa; dùng làm nhãn dẫn vào một section hoặc chủ đề. Ví dụ tham chiếu cho H1 nhấn một phần câu bằng màu Primary; chỉ nhấn các từ mang thông điệp chính.

## 5. Bố cục và khoảng cách

| Thuộc tính | Quy chuẩn |
| --- | ---: |
| Chiều rộng nội dung tối đa | 1440px |
| Hệ thống lưới | 12 columns |
| Khoảng cách section — desktop | 96px |
| Khoảng cách section — tablet | 64px |
| Khoảng cách section — mobile | 48px |
| Padding ngang — desktop | 48px |
| Padding ngang — mobile | 16px |
| Khoảng cách giữa các card | 24px |
| Bo góc card | 16px |
| Bo góc banner | 24px |
| Bo góc button | 999px |
| Chiều cao header — desktop | 72px |
| Chiều cao header — mobile | 64px |

Hệ khoảng cách dùng bội số của 4px: `4, 8, 12, 16, 24, 32, 48, 64, 96px`. Các giá trị cho breakpoint, padding ngang tablet và chiều cao header tablet chưa được xác định trong brief này.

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

## 7. Visual Design Board và phạm vi áp dụng

Visual Design Board là tài liệu tham chiếu thị giác cho Codex khi triển khai master template. Board cần thể hiện cùng một hệ màu, typography, button, card, họa tiết, thanh menu và cách phối hợp mảng sáng tối. Các thông số đã có trong tài liệu này là nguồn chuẩn để dựng board và các proposal.

Brief hiện tại mới xác định **bo góc button/card/banner** và **chiều cao header**. Các trạng thái, kích thước, đường viền, đổ bóng và cấu trúc chi tiết của button, card, menu chưa được chốt; không tự xem hình minh họa là thông số kỹ thuật cho những phần này. Quy chuẩn cho từng section sẽ được bổ sung trong tài liệu Section Design.

## 8. Design Tokens như một module

Toàn bộ giá trị ở các mục trên được hiện thực thành hai module dùng chung: **`shared:tokens`** (file `tokens.css`: biến CSS cho màu, gradient, font, khoảng cách, bo góc, đổ bóng) và **`shared:base`** (reset, container, nút Pill, ô logo, animation vào trang). Mọi section và flow khai báo chúng trong `requires`; không khai báo lại giá trị hoặc viết màu/font cứng trong module.

- Tên biến theo nhóm: mọi biến của CNV bắt đầu bằng `--cnv-`. Màu: `--cnv-primary`, `--cnv-heading`…; gradient: `--cnv-gradient-*`; bo góc: `--cnv-radius-*`; đổ bóng: `--cnv-shadow-*`; kích thước: `--cnv-max-width`, `--cnv-page-padding`, `--cnv-gap`, `--cnv-tap` (vùng bấm tối thiểu 44px). Danh sách đầy đủ ở `master/tokens.css`.
- **Chỉ nhóm `--client-*`** (`--client-brand`, `--client-brand-soft`, `--client-screen-bg`) được thay theo từng khách hàng, khai báo trong cấu hình khách; dùng cho Mini App bên trong khung điện thoại và các mockup mang nhận diện khách. Màu của Master Website không đổi theo khách.
- Đổi giá trị token là thay đổi MAJOR của `shared:tokens`; proposal đã gửi vẫn dùng phiên bản đã ghim. Quy ước phiên bản: [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md), mục 3A.
