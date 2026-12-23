# SECTION 03 — LOYALTY

**CNV Master Proposal Template — V1.3 (nháp)**

> **Thay đổi so với V1.2:** thêm mục 1A (Module ID); mỗi thẻ luồng và chương trình có `data-unit`; Fullscreen Viewer là module dùng chung `shared:flow-viewer`.
>
> **Thay đổi so với V1.1:** Loyalty Flow Gallery hiển thị **Flow Summary Card** (thẻ tóm tắt) tạo tự động từ metadata của Flow Package; toàn bộ luồng chỉ mở và tải trong Fullscreen Flow Viewer. Cập nhật mục 7, 8, 10, 11, 12.

## 1. Mục tiêu

Trình bày chương trình Loyalty, luồng triển khai và Case Study minh họa riêng cho từng khách hàng. Section là khung hiển thị và điều hướng các luồng từ **Loyalty Flow Library**, theo mô hình Hybrid Template: giao diện và tương tác chung cố định, nội dung theo proposal linh hoạt.

Tuân thủ [VISUAL_GUIDELINE.md](VISUAL_GUIDELINE.md). Menu chính và footer thuộc file mẹ.

## 1A. Module ID và thẻ gắn

Quy ước chung: [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md), mục 3A.

| Mục | Giá trị |
| --- | --- |
| Module Key | `section:loyalty`; bất biến, không phụ thuộc tên file hay số thứ tự hiển thị |
| Manifest | `module.json` cạnh file HTML chính; chỉ module `approved` được chọn vào bản gửi khách |
| Thẻ gốc | `data-module="section:loyalty"`, `data-module-version`, DOM id `mod-section-loyalty` |
| Tiền tố CSS | `.loyalty__*` |
| Slot nhận nội dung | `header`, `intro`, `programs`, `flows` (danh sách khóa flow và phiên bản lấy từ proposal) |
| Unit gắn `data-unit` | `program:<id>` (nút chương trình), `flow-card:<FlowID>` (thẻ tóm tắt), `viewer-open:<FlowID>` (mở Viewer), `action:flow-prev`, `action:flow-next` |
| Phụ thuộc (`requires`) | `shared:tokens`, `shared:base`, `shared:flow-viewer`; các flow gọi là module con `flow:<FlowID>` |
| Flow con | Gọi qua danh sách `children` trong `proposal.json`; Gallery chỉ đọc `module.json` và ảnh xem trước, không tải `flow.html` khi chưa mở Viewer |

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

Gallery nằm dưới thanh lựa chọn. Mỗi luồng tương ứng **một Flow Package** của Loyalty Flow Library (một file HTML độc lập kèm metadata và assets). Gallery không hiển thị trực tiếp toàn bộ luồng mà hiển thị một **Flow Summary Card** cho từng luồng (mục 7.1); toàn bộ luồng mở trong Fullscreen Flow Viewer (mục 8). Mẫu gồm bốn loại:

1. Type 01 — Static Image Flow.
2. Type 02 — Motion Flow.
3. Type 03 — Code-based Flow.
4. Type 04 — Mobile Journey Flow.

Không yêu cầu mỗi chương trình có đủ bốn loại và không giới hạn số luồng. Desktop mặc định hai cột. Tablet dùng một hoặc hai cột theo chỗ trống; mobile một cột. Khoảng cách box desktop/tablet **24px**, mobile **16px**. Chiều cao box theo nội dung; không ép bằng nhau hoặc cắt nội dung để vừa lưới.

Với flow loại **Mobile Journey**, phần màn hình điện thoại trên mobile cuộn ngang bên trong Journey Container, có gợi ý vuốt và giữ tên/mô tả gắn với từng bước. Không xếp toàn bộ màn hình thành cột dọc kéo dài; không để cuộn ngang lan ra gallery hoặc toàn trang. Chi tiết flow tuân thủ [LOYALTY_FLOW_GUIDELINE.md](LOYALTY_FLOW_GUIDELINE.md).

Fixture demo hiện chọn hai luồng bản nháp: `LOY-002` (Tích điểm sau lượt mua) và `LOY-001` (Đổi điểm lấy một ly trà), mỗi luồng thuộc một chương trình lọc riêng. Đây là nội dung mô phỏng, không phải chính sách Loyalty đã xác nhận.

Visual Design và cấu trúc trong từng box tuân thủ `LOYALTY_FLOW_GUIDELINE.md` khi tài liệu đó được cung cấp. Không áp dụng bố cục cố định minh họa một bên, diễn giải một bên cho nội dung luồng.

### 7.1. Flow Summary Card

Thẻ tóm tắt là khung **cố định** của section; **dữ liệu** thẻ lấy từ metadata của Flow Package (xem `LOYALTY_FLOW_GUIDELINE.md`, mục 9). Thẻ được tạo **tự động** cho mọi luồng có trong proposal; người làm proposal không dựng thẻ thủ công.

- **Khung thẻ:** nền trắng, radius **20px**, viền `1px solid #E5E7EB`, shadow nhẹ, padding desktop **24px**, mobile **16px**. Chiều cao theo nội dung; không ép bằng nhau. Trong hai cột, mỗi thẻ rộng khoảng một nửa trừ khoảng cách; `min-width` **400px**.
- **Thứ tự nội dung:** (1) hàng đầu gồm số thứ tự trong proposal (vòng tròn Brand Gradient, lấy từ proposal, không hardcode), tên luồng 20px weight 700 và dòng meta 13px `#64748B` (Flow ID · loại · số bước hoặc số màn hình); (2) hàng nhãn: nhãn nguồn gốc ("Case Study" nền `#F3EFFF` hoặc "Thiết kế mới · minh họa" nền `#FFF3F7`, chữ `#C91E50`) và số màn hình; (3) **dải xem trước**; (4) câu tóm tắt 15px `#475569`; (5) nút **Xem toàn bộ luồng**.
- **Dải xem trước:** khối nền `#F5F6FA`, radius 14px, viền mảnh, padding 16px, các ảnh xem trước cao **170px** xếp ngang theo thứ tự hành trình, tối đa **5** ảnh. Còn nhiều hơn thì thêm một ô viền đứt `+n` cùng kích thước. Không tạo thanh cuộn trong thẻ; ảnh vượt chiều rộng được gom vào `+n`.
- **Nút:** pill radius 999px, nền `#C91E50`, chữ trắng, icon Expand, min-height 44px, weight 600, padding ngang 24px (cùng kiểu nút Fullscreen của flow). Toàn thẻ cũng có thể bấm được để mở luồng.
- **Nguồn dữ liệu:** thẻ chỉ đọc metadata và ảnh xem trước; **không tải `flow.html`** và không nhân bản nội dung luồng. Ảnh xem trước tải lười (lazy).
- **Lọc chương trình:** theo trường `programs` trong metadata của từng luồng (mục 6).
- **Mobile:** gallery một cột; dải xem trước hiển thị tối đa 3 ảnh rồi `+n` để không thu nhỏ ảnh quá mức; nút cao tối thiểu 48px.

## 8. Fullscreen Flow Viewer

Mỗi thẻ có nút **Xem toàn bộ luồng**. Một Viewer dùng chung mở **toàn bộ luồng** trong fixed overlay: tiêu đề, mô tả, khối minh họa và toàn bộ diễn giải. Viewer **tải `flow.html` của Flow Package khi mở** (lần đầu), không tải trước. Không chỉ phóng to ảnh, không dựng Viewer riêng cho từng file luồng. Trong Viewer, flow không hiển thị nút Fullscreen riêng vì đã ở toàn màn hình.

Thanh điều khiển trên cùng có nút **Luồng trước / Luồng sau** để chuyển giữa các luồng đang hiển thị theo bộ lọc chương trình hiện tại, kèm chỉ số "Luồng n / tổng" và nút đóng; không cần đóng Viewer để xem luồng khác. Overlay ẩn proposal phía sau, khóa cuộn trang, không mở tab mới hay reload.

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
| Flow Gallery Layout, Flow Summary Card (khung), Fullscreen Viewer, responsive | Fixed |
| Danh sách Flow Package; nội dung thẻ tóm tắt (tên, tóm tắt, ảnh xem trước, nhãn) lấy từ metadata | Dynamic |

## 11. Tổ chức HTML và hiệu năng

Section dùng một HTML chung cho Header, box giới thiệu, Program Navigation và Flow Gallery; Fullscreen Viewer là module dùng chung `shared:flow-viewer`. Mỗi luồng Loyalty ở file HTML độc lập, có assets đi kèm khi cần. Không hardcode toàn bộ luồng vào HTML chung. Codex đề xuất cách ghép HTML, dữ liệu và đường dẫn assets theo kiến trúc dự án.

Ưu tiên HTML5, CSS thuần, inline SVG, Vanilla JavaScript. Gallery chỉ tải metadata và ảnh xem trước của chương trình đang hiện; `flow.html` và media của luồng chỉ tải khi mở Viewer. Không tải trước toàn bộ video, không autoplay nhiều video cùng lúc; lazy load ảnh phù hợp. Không nhân bản nội dung luồng chỉ để mở Fullscreen hoặc dựng thẻ tóm tắt. Hỗ trợ `prefers-reduced-motion`; không đưa ảnh concept vào production.

## 12. Tiêu chí nghiệm thu

- Nền Dark Gradient + Ambient Glow, họa tiết dựng bằng code, nút chương trình đúng Pill Button.
- Hai nút mẫu chuyển đổi được nội dung; nút Tất cả hiển thị toàn bộ luồng.
- Hiển thị được bốn loại HTML luồng mẫu; thêm/bớt luồng không phải sửa khung section.
- Thẻ tóm tắt có chiều cao linh hoạt, tạo tự động từ metadata; thêm luồng vào proposal tự hiện thẻ mà không dựng thủ công.
- Gallery không tải `flow.html` khi chưa mở; Viewer tải luồng khi mở và hiển thị toàn bộ nội dung, có nút Luồng trước/sau.
- Responsive trên desktop, tablet và mobile; không ảnh hưởng section khác.
- Section, mỗi thẻ luồng và mỗi chương trình có đúng `data-module`/`data-unit` (1A); thêm flow chỉ cần khai báo khóa và phiên bản trong proposal.
- Không tự động deploy khi chưa được Project Owner phê duyệt.
