# SECTION 03 — LOYALTY

**CNV Master Proposal Template — V1.1**

## 1. Mục tiêu

Trình bày chương trình Loyalty, luồng triển khai và Case Study minh họa riêng cho từng khách hàng. Section là khung hiển thị và điều hướng các luồng từ **Loyalty Flow Library**, theo mô hình Hybrid Template: giao diện và tương tác chung cố định, nội dung theo proposal linh hoạt.

Tuân thủ [VISUAL_GUIDELINE.md](VISUAL_GUIDELINE.md). Menu chính và footer thuộc file mẹ.

## 2. Cấu trúc

Theo thứ tự: (1) Section Header, (2) box giới thiệu và luồng logic tư vấn, (3) thanh lựa chọn chương trình Loyalty có nút **Tất cả** để hiển thị mọi box luồng, (4) Loyalty Flow Gallery. Gallery mặc định hai cột trên desktop; vị trí cột cố định, nội dung từng box thay đổi theo proposal.

## 3. Visual Design và bố cục

### 3.1. Nền và họa tiết

Phong cách **Premium Dark UI**, nền tối xuyên suốt section:

`linear-gradient(135deg, #101322 0%, #1B1D35 60%, #352152 100%)`

Dùng Ambient Glow hồng/tím ở góc; Abstract Curves lớn, mềm tại góc trên trái và dưới phải; Data Waves mảnh, mờ ở vùng nền phù hợp. Có thể dùng nhiều lớp gradient để tạo chiều sâu cho box. Dựng bằng CSS, pseudo-elements hoặc inline SVG. Không dùng raster, Canvas, WebGL, Three.js hoặc thư viện đồ họa nặng chỉ để trang trí. Họa tiết không che nội dung, cản thao tác hay gây tràn ngang.

| Design Token | Giá trị | Design Token | Giá trị |
| --- | --- | --- | --- |
| Dark Background | `#101322` | Dark Surface | `#1B1D35` |
| Dark Violet | `#352152` | Primary | `#E8365D` |
| Primary Dark | `#C91E50` | Secondary | `#6B5CE7` |
| Accent Pink | `#FF7AA8` | Accent Violet | `#A78BFA` |
| Heading | `#FFFFFF` | Body Text | `#CBD5E1` |
| Dark Border | `rgba(167,139,250,0.30)` | Glass Surface | `rgba(255,255,255,0.06)` |
| Light Surface | `#FFFFFF` | Light Secondary Surface | `#F5F6FA` |

Dùng Design Tokens chung; không khai báo lại các màu đã có. Heading trên nền tối màu trắng, body `#CBD5E1`; từ khóa có thể nhấn bằng Accent Pink hoặc Brand Gradient.

### 3.2. Typography

Chỉ dùng **Be Vietnam Pro** cho giao diện section.

| Thành phần | Desktop | Mobile | Weight |
| --- | ---: | ---: | ---: |
| Eyebrow | 12px | 12px | 600 |
| Section Heading | 40px | 28px | 700 |
| Section Description | 16px | 16px | 400 |
| Introduction Box Heading | 24px | 20px | 700 |
| Program Button | 14px | 14px | 600 |
| Body Text | 16px | 16px | 400 |

### 3.3. Container và khoảng cách

Nền và họa tiết phủ **100% chiều rộng** section. Container nội dung căn giữa, co theo viewport, tối đa **1440px**, dùng `box-sizing: border-box`; padding nằm trong giới hạn container. Các khu vực dùng toàn bộ chiều rộng khả dụng. Không cố định chiều cao section hoặc box; không ép các box bằng chiều cao nhau, tạo khoảng trống bất hợp lý hay cuộn ngang trang. Fullscreen Overlay dùng viewport, không chịu giới hạn 1440px.

Giới hạn **1440px** lấy từ Design Token container dùng chung của Master Website; không hardcode riêng trong section.

| Khoảng cách | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Padding trên/dưới section | 96px | 64px | 48px |
| Padding ngang container | 48px | 24px | 16px |
| Giữa các khu vực | 32px | 24px | 24px |
| Giữa các box luồng | 24px | 24px | 16px |

## 4. Section Header

Cấu trúc cố định, căn giữa: eyebrow (ví dụ trong cấu hình mẫu **03 — LOYALTY**), tiêu đề chính và mô tả định hướng giải pháp. Số thứ tự eyebrow lấy từ cấu hình proposal, không hardcode theo template. Eyebrow chữ hoa màu Accent Pink, letter spacing nhẹ; heading trắng, đậm. Tiêu đề và mô tả thay đổi theo chiến lược tư vấn. Không hardcode thông điệp kinh doanh, số liệu hay cam kết tăng trưởng.

## 5. Box giới thiệu và luồng logic tư vấn

Một box lớn chiếm toàn bộ chiều rộng container. Desktop chia trái (icon, heading, mô tả ngắn) và phải (logic tư vấn/sơ đồ chiến lược); tỷ lệ gợi ý **30:70**, điều chỉnh theo nội dung. Có thể dùng đường phân cách mảnh.

Box theo phong cách **Glass Surface** trên nền tối: gradient `linear-gradient(110deg, rgba(232,54,93,0.16), rgba(107,92,231,0.10))`, viền tím hồng 1px, radius **20px**, padding desktop **24px**, mobile **20px**, heading trắng và body `#CBD5E1`. Icon chính nằm trong box gradient hồng đỏ, radius **12px**.

Mỗi bước logic có thể là Pill Block viền tròn, nền tối trong suốt, số thứ tự trong vòng tròn hồng, chữ trắng và mũi tên nối bước. Số bước, tên và logic không cố định. Cho phép cấu trúc tuần tự, phân nhánh hoặc sơ đồ phù hợp từng case.

## 6. Thanh lựa chọn chương trình

Nằm ngay sau box giới thiệu. Mỗi nút đại diện một chương trình Loyalty hoặc nhóm giải pháp. Mẫu triển khai có **hai nút** để kiểm tra chuyển đổi; số lượng thực tế không giới hạn. Tên, icon, thứ tự và các luồng thuộc chương trình đều linh hoạt. Có thêm nút **Tất cả** để hiển thị toàn bộ box luồng.

| Thuộc tính Pill Button | Giá trị |
| --- | --- |
| Border radius | 999px |
| Min-height | 44px |
| Padding ngang / dọc | 24px / 12px |
| Khoảng cách icon và chữ | 8px |
| Icon | Outline SVG, 20px |
| Border | 1px |
| Khoảng cách giữa nút | 12px |

- **Mặc định:** nền `rgba(255,255,255,0.06)`, viền `rgba(203,213,225,0.40)`, chữ trắng.
- **Active:** gradient `#FFF3F7 → #FBCFE8`, viền `#E8365D`, chữ và icon `#C91E50`, glow hồng nhẹ.
- **Hover:** nền sáng hơn và viền rõ hơn; không đổi kích thước. Transition gợi ý **150–200ms**.

Không dùng nút vuông hoặc bo góc nhỏ. Khi chọn chương trình, cập nhật active và chỉ hiển thị các luồng thuộc chương trình đó; **Tất cả** hiển thị toàn bộ. Không reload, mở tab mới hay làm dịch chuyển Header và box giới thiệu. Một chương trình có thể có nhiều luồng; một luồng thư viện có thể thuộc nhiều chương trình.

## 7. Loyalty Flow Gallery

Gallery nằm dưới thanh lựa chọn. Mỗi box tích hợp từ **một file HTML độc lập** của Loyalty Flow Library. Mẫu gồm bốn loại:

1. Type 01 — Static Image Flow.
2. Type 02 — Motion Flow.
3. Type 03 — Code-based Flow.
4. Type 04 — Mobile Journey Flow.

Không yêu cầu mỗi chương trình có đủ bốn loại và không giới hạn số luồng. Desktop mặc định hai cột; box lớn có thể chiếm toàn chiều rộng. Tablet dùng một hoặc hai cột theo chỗ trống; mobile một cột. Khoảng cách box desktop/tablet **24px**, mobile **16px**. Chiều cao box theo nội dung; không ép bằng nhau hoặc cắt nội dung để vừa lưới.

Với flow loại **Mobile Journey**, phần màn hình điện thoại trên mobile cuộn ngang bên trong Journey Container, có gợi ý vuốt và giữ tên/mô tả gắn với từng bước. Không xếp toàn bộ màn hình thành cột dọc kéo dài; không để cuộn ngang lan ra gallery hoặc toàn trang. Chi tiết flow tuân thủ [LOYALTY_FLOW_GUIDELINE.md](LOYALTY_FLOW_GUIDELINE.md).

Fixture demo hiện chọn hai luồng bản nháp: `LOY-002` (Tích điểm sau lượt mua) và `LOY-001` (Đổi điểm lấy một ly trà), mỗi luồng thuộc một chương trình lọc riêng. Đây là nội dung mô phỏng, không phải chính sách Loyalty đã xác nhận.

Visual Design và cấu trúc trong từng box tuân thủ `LOYALTY_FLOW_GUIDELINE.md` khi tài liệu đó được cung cấp. Không áp dụng bố cục cố định minh họa một bên, diễn giải một bên cho nội dung luồng.

## 8. Fullscreen Flow Viewer

Mỗi box có nút **Xem toàn màn hình**. Một Viewer dùng chung mở **toàn bộ box** trong fixed overlay: tiêu đề, mô tả, khối minh họa và toàn bộ diễn giải. Không chỉ phóng to ảnh, không dựng Viewer riêng cho từng file luồng. Overlay ẩn proposal phía sau, khóa cuộn trang, không mở tab mới hay reload.

Overlay nền `#101322`, nội dung luồng dùng Light Surface, thanh điều khiển theo Dark UI. Có nút đóng dễ bấm, hỗ trợ Escape trên desktop; nội dung cuộn độc lập. Khi đóng, khôi phục vị trí cuộn và chương trình đang chọn. Không giới hạn nội dung overlay ở 1440px.

Theo loại nội dung: ảnh tĩnh hỗ trợ zoom/pan; video có play/pause/volume; sơ đồ code responsive và có thể cuộn/phóng; Mobile Journey thể hiện rõ từng màn hình và bước. Ưu tiên CSS fixed overlay, không phụ thuộc hoàn toàn Fullscreen API.

## 9. Responsive

- **Desktop ≥1200px:** box giới thiệu hai khu vực; luồng tư vấn ngang nếu đủ chỗ; chương trình xếp ngang; gallery hai cột.
- **Tablet 768–1199px:** box giới thiệu có thể tách hai hàng; nút tự xuống dòng; gallery một hoặc hai cột theo chiều rộng thực.
- **Mobile <768px:** Header căn giữa; box giới thiệu và logic tư vấn chuyển dọc; nút vẫn dạng pill, thanh nút có thể cuộn ngang khi nhiều chương trình và tự đưa active vào vùng nhìn; gallery một cột, box dùng toàn bộ chiều rộng, phần mô tả dưới minh họa.

Vùng bấm tối thiểu **44 × 44 CSS px**. Không cuộn ngang toàn website. Fullscreen hỗ trợ `100dvh` và iOS Safe Area. Giảm glow và họa tiết phức tạp trên màn hình nhỏ.

## 10. Phân định Fixed và Dynamic

| Thành phần | Phạm vi |
| --- | --- |
| Section Layout, Dark Gradient, họa tiết | Fixed |
| Khung box giới thiệu | Fixed |
| Nội dung giới thiệu, logic tư vấn | Dynamic |
| Vị trí và hình dạng nút | Fixed |
| Số lượng, tên nút và phân nhóm luồng | Dynamic |
| Flow Gallery Layout, Fullscreen Viewer, responsive | Fixed |
| Danh sách HTML luồng | Dynamic |

## 11. Tổ chức HTML và hiệu năng

Section dùng một HTML chung cho Header, box giới thiệu, Program Navigation, Flow Gallery và Fullscreen Viewer. Mỗi luồng Loyalty ở file HTML độc lập, có assets đi kèm khi cần. Không hardcode toàn bộ luồng vào HTML chung. Codex đề xuất cách ghép HTML, dữ liệu và đường dẫn assets theo kiến trúc dự án.

Ưu tiên HTML5, CSS thuần, inline SVG, Vanilla JavaScript. Chỉ tải media cần cho chương trình đang hiện; không tải trước toàn bộ video, không autoplay nhiều video cùng lúc; lazy load ảnh phù hợp. Không nhân bản nội dung luồng chỉ để mở Fullscreen. Hỗ trợ `prefers-reduced-motion`; không đưa ảnh concept vào production.

## 12. Tiêu chí nghiệm thu

- Nền Dark Gradient + Ambient Glow, họa tiết dựng bằng code, nút chương trình đúng Pill Button.
- Hai nút mẫu chuyển đổi được nội dung; nút Tất cả hiển thị toàn bộ luồng.
- Hiển thị được bốn loại HTML luồng mẫu; thêm/bớt luồng không phải sửa khung section.
- Box có chiều cao linh hoạt; Fullscreen hiển thị toàn bộ nội dung box.
- Responsive trên desktop, tablet và mobile; không ảnh hưởng section khác.
- Không tự động deploy khi chưa được Project Owner phê duyệt.
