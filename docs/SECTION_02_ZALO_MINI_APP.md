# SECTION 02 — MÔ PHỎNG ZALO MINI APP

**CNV Master Proposal Template — V1.2 (nháp)**

> **Thay đổi so với V1.1:** thêm mục 1A (Module ID và thẻ gắn); tỷ lệ ba cột **22:36:42** (trước đây 25:35:40); khung điện thoại hiển thị lớn hơn (~1,2×); Section Header canh trái, có **ô logo khách hàng** ngang dòng eyebrow; breakpoint desktop 1100px và hành vi tablet theo bản dựng mẫu (đã dựng HTML/CSS, cần Project Owner duyệt); tiêu đề mặc định "Trải Nghiệm Zalo Mini App".

## 1. Mục tiêu và phạm vi

Xây dựng section mô phỏng Zalo Mini App có thể thao tác trực tiếp để khách hàng trải nghiệm giao diện, tính năng và luồng nghiệp vụ được đề xuất. Section tái sử dụng cho nhiều khách hàng theo mô hình **Hybrid Template**: khung giao diện và cơ chế tương tác cố định; nội dung, giao diện Mini App, dữ liệu và nghiệp vụ linh hoạt.

Tuân thủ [VISUAL_GUIDELINE.md](VISUAL_GUIDELINE.md). Thanh menu chính và footer thuộc file mẹ của Master Website, không tạo riêng trong section này.

## 1A. Module ID và thẻ gắn

Quy ước chung: [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md), mục 3A.

| Mục | Giá trị |
| --- | --- |
| Module Key | `section:mini-app`; bất biến, không phụ thuộc tên file hay số thứ tự hiển thị |
| Manifest | `module.json` cạnh file HTML chính; chỉ module `approved` được chọn vào bản gửi khách |
| Thẻ gốc | `data-module="section:mini-app"`, `data-module-version`, DOM id `mod-section-mini-app` |
| Tiền tố CSS | `.mini-app__*` |
| Slot nhận nội dung | `customer-logo` (logo khách hàng cạnh eyebrow), `header`, `features`, `screens` (màn hình Mini App), `disclaimer` |
| Unit gắn `data-unit` | `feature:<id>` (mỗi tính năng; `id` bất biến, nhãn đổi được), `action:reset`, `action:fullscreen`, `action:feature-prev`, `action:feature-next` |
| Phụ thuộc (`requires`) | `shared:tokens`, `shared:base`; khung điện thoại có thể tách thành `shared:phone-frame` khi module khác dùng chung |

## 2. Bố cục tổng thể

Section gồm Header và ba khu vực căn mép trên. Chiều rộng nội dung tối đa **1440px** theo Design Token dùng chung; khoảng cách giữa các cột **24px**. Tỷ lệ tính trên không gian còn lại sau khi trừ các khoảng cách.

| Khu vực | Tỷ lệ desktop | Nội dung |
| --- | ---: | --- |
| Trái | 24% | Danh sách tính năng |
| Giữa | 33% | Màn hình mô phỏng iPhone 16 |
| Phải | 43% | Box mô tả tính năng |

**Duyệt 2026-12-15:** tỷ lệ chính thức là **24:33:43** (`grid-template-columns: 312fr 432fr 552fr`), thay số 22:36:42 ghi ở bản nháp trước. Giữ nguyên số đã lên code, không chỉnh lại.

Không đổi vị trí ba khu vực khi chuyển tính năng. Không chỉnh tỷ lệ điện thoại để ép vừa bố cục. Bố cục đáp ứng desktop, tablet và mobile theo mục 10.

**Chiều cao hai box sáng (duyệt 2026-12-15):** box **Danh sách tính năng** và box **Mô tả** (khu vực trái và phải) cao tối đa bằng chiều cao khung iPhone 16 đang hiển thị (`577px × --phone-scale`), chỉ áp dụng khi hai box đứng cùng hàng với điện thoại (desktop ≥1100px cho cả hai box; tablet 768–1099px chỉ áp dụng cho box mô tả vì box danh sách đã ẩn). Dưới 768px ba khu vực xếp dọc, bỏ giới hạn này. Danh sách tính năng dài hơn chiều cao box thì **cuộn bên trong danh sách**, không đẩy giãn box hay điện thoại.

## 3. Section Header

Header nằm phía trên ba khu vực, **canh trái**. Cấu trúc cố định gồm eyebrow **MÔ PHỎNG ZALO MINI APP**, tiêu đề chính (mặc định **Trải Nghiệm Zalo Mini App**) và mô tả ngắn hướng dẫn trải nghiệm; nội dung tiêu đề và mô tả thay đổi theo proposal.

**Ô logo khách hàng** (`data-slot="customer-logo"`): đây là section mang nhiều dấu ấn khách hàng nhất, nên Header luôn chừa chỗ cho logo khách. Desktop: ô 240 × 96px ở mép phải, **ngang tầm dòng eyebrow** (mép trên của khối chữ), mép phải thẳng với cột phải bên dưới. Mobile: ô 128 × 56px cùng hàng với eyebrow, bên phải. Khi chưa có logo, hiện ô giữ chỗ viền nét đứt; có logo thì ô có **nền trắng, không viền** (kiểu B, duyệt 2026-12-15), logo nằm trong ô, giữ tỷ lệ gốc (`object-fit: contain`). Logo lấy từ `customer.logo` của proposal, không đặt trong thư mục của section. Dùng Be Vietnam Pro và typography trong Visual Guideline; không dùng font Serif hoặc font trang trí khác.

## 4. Danh sách tính năng — khu vực trái

Khung cố định là box nền sáng gồm tiêu đề **Danh sách tính năng**, hướng dẫn ngắn và danh sách dọc. Mỗi mục có icon, tên và trạng thái mặc định, hover và active. Mục active dùng nền hồng nhạt, chữ đỏ CNV và icon tương ứng.

Số lượng, tên, icon, thứ tự, cách phân nhóm và màn hình Mini App tương ứng thay đổi theo khách hàng. Không giới hạn cứng số tính năng. Danh sách dài cuộn bên trong box và không làm thay đổi kích thước điện thoại hay chiều cao box (xem mục 2, giới hạn chiều cao bằng khung điện thoại).

**Trạng thái nhỏ bên trong một tính năng (duyệt 2026-12-15):** một tính năng có thể có thêm các trạng thái/màn hình con (ví dụ "Tích điểm" có thêm "Lịch sử tích điểm", "Đổi quà từ điểm"…). Tính năng đó có thêm **mũi tên sổ ra** ở cuối hàng; bấm mũi tên mở/đóng danh sách con thụt lề bên dưới, bấm vào tên tính năng vẫn chọn màn hình chính và tự mở danh sách con. **Chỉ tính năng có trạng thái con mới có mũi tên này; tính năng không có trạng thái con thì không hiển thị mũi tên** (khác quy định bản nháp trước, lúc đó mọi mục đều có icon điều hướng).

Khi chọn tính năng, phải đồng thời (1) cập nhật active, (2) chuyển màn hình Mini App tương ứng, (3) cập nhật box mô tả. Ba khu vực luôn đồng bộ.

## 5. Màn hình mô phỏng — khu vực giữa

### 5.1. Khung iPhone 16 cố định

| Thông số | Giá trị |
| --- | --- |
| Thiết bị | iPhone 16 |
| Thân máy | 71,6 × 147,6 mm |
| Độ phân giải màn hình | 1179 × 2556 px |
| Viewport mô phỏng | 393 × 852 CSS px |
| Tỷ lệ thân máy | 71,6:147,6 |
| Tỷ lệ màn hình | 393:852 |
| Dynamic Island | Có |

Dựng khung bằng HTML/CSS, dùng `aspect-ratio` và tính riêng tỷ lệ thân máy với vùng màn hình. Không dùng ảnh raster làm khung, không kéo giãn, thu ngắn hoặc biến dạng màn hình. Chiều cao thiết bị không tăng theo nội dung Mini App; nội dung cuộn trong vùng màn hình. Khi thu nhỏ phải giữ tỷ lệ toàn bộ thiết bị. **Thông số bằng văn bản có ưu tiên cao hơn tỷ lệ thể hiện trong ảnh concept.**

**Cỡ hiển thị:** viewport mô phỏng 393 × 852 CSS px được dựng ở cỡ cơ sở 280 × 577px (thân máy) rồi **phóng đều ~1,2×** trên desktop và tablet (thân máy hiển thị khoảng 336 × 692px), ~1,14× trên mobile (khoảng 320 × 659px), 1× khi màn hình dưới 360px. Phóng đều bằng `transform: scale()` để mọi chi tiết bên trong tăng theo; không đổi tỷ lệ.

### 5.2. Giao diện Mini App linh hoạt

Nội dung bên trong điện thoại được xây dựng riêng cho từng khách hàng, theo logo, màu và sản phẩm của họ. Visual Guideline CNV chỉ áp dụng cho Master Website bao quanh điện thoại, không áp dụng cho giao diện Mini App bên trong.

### 5.3. Tương tác

Mini App là bản mô phỏng frontend có thể thao tác, không phải bộ ảnh tĩnh. Tùy phạm vi đã duyệt, người dùng có thể nhấn nút, chuyển màn hình, cuộn, nhập dữ liệu thử, tích/đổi điểm, dùng voucher, thêm hàng vào giỏ và thực hiện các luồng nghiệp vụ mô phỏng. Đây là ví dụ, không phải tính năng bắt buộc cho mọi khách hàng.

Nếu người dùng tự chuyển đến một màn hình đã khai báo trong danh sách tính năng, danh sách và box mô tả phải cập nhật tương ứng. Không thực hiện giao dịch thật, gửi thông báo thật hoặc kết nối production khi chưa được phê duyệt.

## 6. Reset Demo — cố định

Một nút **Reset Demo** có icon reset đặt giữa, ngay dưới khung điện thoại, theo Visual Guideline. Khi nhấn, khôi phục **toàn bộ dữ liệu thử nghiệm** về trạng thái khởi tạo. Cùng một cơ chế reset dùng cho Preview Mode và Fullscreen Mode; không tác động dữ liệu ngoài bản mô phỏng.

## 7. Fullscreen Demo — cố định

### 7.1. Kích hoạt và hiển thị

Đặt icon **Expand Fullscreen** ở góc trên bên phải, bên ngoài khung điện thoại. Chỉ icon này mở Fullscreen Demo; không gán hành vi phóng to cho cả màn hình Mini App.

| Thành phần | Preview Mode | Fullscreen Mode |
| --- | --- | --- |
| Menu website | Hiện | Ẩn |
| Danh sách tính năng, box mô tả | Hiện | Ẩn |
| Khung iPhone 16 | Hiện | Theo thiết bị |
| Tương tác Mini App | Có | Có |
| Dữ liệu thử nghiệm | Chung | Chung |
| Reset Demo | Có | Có |
| Nút thoát | Không | Có |

**Desktop/tablet:** dùng lớp phủ toàn màn hình với Dark Gradient và Ambient Glow; khung điện thoại căn giữa, phóng lớn tối đa trong không gian khả dụng nhưng giữ đúng tỷ lệ. Có nút thoát và Reset Demo.

**Mobile:** ẩn menu, danh sách và box mô tả; bỏ khung điện thoại giả lập; hiển thị Mini App trực tiếp trong toàn bộ viewport khả dụng. Giao diện thích ứng thiết bị thực, hỗ trợ iOS Safe Area và `100dvh` hoặc phương án tương đương. Nút thoát rõ ràng, không che chức năng nghiệp vụ; có Reset Demo; không tràn ngang.

### 7.2. Shared State và thoát Fullscreen

Preview và Fullscreen dùng **cùng một trạng thái dữ liệu**. Khi đổi chế độ phải giữ màn hình hiện tại, điểm, voucher, giỏ hàng, booking, dữ liệu nhập và các dữ liệu nghiệp vụ khác. Không khởi tạo lại Mini App hoặc xây hai bản độc lập.

Nút Exit Fullscreen hoặc X phải rõ ràng; desktop hỗ trợ phím Escape. Khi thoát, khôi phục bố cục và vị trí cuộn website, giữ trạng thái Mini App, đồng bộ lại danh sách tính năng và box mô tả.

### 7.3. Kỹ thuật

Ưu tiên CSS fixed overlay và Vanilla JavaScript. Fullscreen API chỉ bổ trợ; không phụ thuộc hoàn toàn vào API này. Khóa cuộn trang phía sau overlay, quản lý focus và bàn phím. Không mở tab mới, tải lại website hoặc thêm thư viện ngoài chỉ cho Fullscreen. Bảo đảm tương thích Safari iOS và Chrome Android.

## 8. Box mô tả — khu vực phải

Khung cố định là box nền sáng gồm chỉ số tính năng (ví dụ `MODULE 01 / 12`), tên, mô tả tổng quan và vùng nội dung chi tiết. Chỉ số module cập nhật theo danh sách thực tế. Có thể thêm ghi chú về trạng thái bản mô phỏng khi cần.

Nội dung bên trong thay đổi theo tính năng đang chọn: mục đích, cách sử dụng, giá trị cho doanh nghiệp, quy trình, điều kiện triển khai, tích hợp và lưu ý đặc thù. Không cố định số lượng, thứ tự hay bố cục các khối. Ưu tiên box, icon, danh sách và khối thông tin đơn giản. Phân biệt rõ tính năng **đang được mô phỏng** với tính năng **chỉ được đề xuất**. Không đặt Reset Demo thứ hai trong box.

## 9. Visual Design

### 9.1. Nền và họa tiết

Duy trì nền tối xuyên suốt section bằng Dark Gradient và Ambient Glow:

`linear-gradient(135deg, #101322 0%, #1B1D35 60%, #352152 100%)`

Ưu tiên Ambient Glow và Concentric Rings sau điện thoại. Có thể thêm Soft Grid, Abstract Curves và Data Waves. Dựng hoàn toàn bằng code:

| Họa tiết | Cách dựng |
| --- | --- |
| Dark Gradient | CSS `linear-gradient` |
| Ambient Glow | CSS `radial-gradient` |
| Concentric Rings | CSS `repeating-radial-gradient` |
| Soft Grid | CSS `repeating-linear-gradient` |
| Data Waves | Inline SVG |
| Abstract Curves | CSS hoặc inline SVG |
| Icon | Inline SVG |

Không dùng ảnh raster làm họa tiết nền, Canvas, WebGL, Three.js hoặc thư viện đồ họa nặng chỉ để trang trí. Họa tiết không được cản thao tác hay giảm khả năng đọc. Ảnh concept là tham chiếu thị giác, không phải asset production.

### 9.2. Màu

| Thành phần | Mã màu | Thành phần | Mã màu |
| --- | --- | --- | --- |
| Dark Background | `#101322` | Dark Surface | `#1B1D35` |
| Dark Gradient Accent | `#352152` | Primary | `#E8365D` |
| Primary Dark | `#C91E50` | Secondary | `#6B5CE7` |
| Accent Pink | `#FF7AA8` | Heading trên nền tối | `#FFFFFF` |
| Body trên nền tối | `#CBD5E1` | Box Background | `#FFFFFF` |
| Box Background phụ | `#F5F6FA` | Box Heading | `#17192D` |
| Box Body | `#475569` | Muted Text | `#64748B` |
| Active Background | `#FFF3F7` | Active Text | `#C91E50` |
| Border | `#E5E7EB` | | |

Dùng CSS Design Tokens chung, không lặp mã màu cứng trong nhiều component.

### 9.3. Box và typography

Hai box sáng trên nền tối: radius **16px**, padding desktop **24px**, mobile **16px**, shadow nhẹ, viền tinh tế, chiều cao theo nội dung; không lạm dụng neon. Nội dung box không được làm biến dạng điện thoại.

Giao diện ngoài Mini App chỉ dùng **Be Vietnam Pro**:

| Thành phần | Desktop | Mobile | Weight |
| --- | ---: | ---: | ---: |
| Section Heading | 40px | 28px | 700 |
| Section Description | 16px | 16px | 400 |
| Box Heading | 24px | 20px | 700 |
| Tên tính năng | 16px | 16px | 600 |
| Tên module | 28px | 22px | 700 |
| Body Text | 16px | 16px | 400 |
| Caption | 13px | 12px | 400 |
| Reset Demo | 14px | 14px | 600 |

Không dùng font Serif trong ảnh concept.

## 10. Responsive Design

### Desktop — từ 1100px

Ba cột theo thứ tự danh sách — điện thoại — mô tả, tỷ lệ **22:36:42**, gap **24px**, padding ngang **48px**. Reset dưới điện thoại; icon Fullscreen bên ngoài góc trên bên phải khung.

### Tablet — 768–1099px

Bỏ cột danh sách; thay bằng dropdown chọn tính năng và nút trước/sau (cùng bộ điều khiển với mobile) đặt phía trên điện thoại; điện thoại và box mô tả thành hai cột. Logo khách hàng 160 × 64px cùng hàng eyebrow. Padding ngang **48px** hoặc theo Master; giữ tỷ lệ điện thoại.

### Mobile — dưới 768px

Thứ tự: (1) Section Header (logo khách cùng hàng eyebrow), (2) dropdown chọn tính năng, (3) điều hướng trước/sau và chỉ số, (4) điện thoại, (5) Reset Demo, (6) box mô tả. Icon Fullscreen dễ nhận biết và thao tác, đặt ở hàng riêng phía trên điện thoại, canh phải. Dropdown hiển thị đầy đủ danh sách, không giới hạn số lượng; đồng bộ khi chuyển màn hình trong Mini App. Padding ngang **16px**.

Giữ tỷ lệ iPhone trong Preview Mode và co theo chiều rộng khả dụng. Không tràn ngang, không để menu file mẹ che nội dung, không kẹt trong vùng cuộn Mini App, không nhảy vị trí trang khi đổi tính năng. Vùng bấm tối thiểu **44 × 44 CSS px**. Giảm hiệu ứng nền trên mobile; hỗ trợ bàn phím ảo, màn hình dọc/ngang, Safari iOS và Chrome Android.

## 11. Ranh giới cố định và linh hoạt

| Thành phần | Phạm vi |
| --- | --- |
| Layout Section Header, vị trí ô logo khách, ba khu vực (22:36:42), danh sách, phone frame và box mô tả | Cố định |
| Logo khách hàng trong ô logo | Linh hoạt |
| Nội dung Header, tính năng, mô tả và màn hình Mini App | Linh hoạt |
| Nhận diện Mini App, dữ liệu thử và logic nghiệp vụ | Linh hoạt |
| Đồng bộ ba khu vực, Reset, Fullscreen, Shared State, responsive | Cố định |
| Dữ liệu cần Reset | Linh hoạt |
| Dark Gradient và Ambient Glow | Cố định |
| Thanh menu chính | Ngoài phạm vi, thuộc file mẹ |

## 12. Tổ chức source code và hiệu năng

Tách giao diện Master Template khỏi Mini App riêng của khách hàng. Các phần có thể tái sử dụng gồm Section Layout, Feature Navigation, Phone Frame, Feature Description, State Synchronization, Reset Demo, Fullscreen Demo và Responsive Layout. Không hardcode nghiệp vụ khách hàng vào template mẹ.

Codex được đề xuất cách tổ chức HTML, CSS, JavaScript, dữ liệu và cách ghép vào Master Website theo kiến trúc hiện có. **Không áp dụng quy định một file HTML của Section 01 cho section này.**

Ưu tiên Semantic HTML5, CSS thuần, Vanilla JavaScript, Design Tokens chung, CSS/inline SVG cho họa tiết và icon. Chỉ dùng assets cho logo, banner, sản phẩm và ảnh nghiệp vụ cần thiết; ưu tiên WebP, hạn chế tải trước tài nguyên chưa cần. Không nhân bản Mini App khi mở Fullscreen. Hạn chế animation nặng, hỗ trợ `prefers-reduced-motion`, không đưa ảnh concept vào production và tuân thủ mục tiêu hiệu năng trong Visual Guideline.

## 13. Quy trình triển khai

Trước khi lập trình:

1. Đọc `AGENTS.md` và `VISUAL_GUIDELINE.md`.
2. Kiểm tra kiến trúc Master Website và component có thể tái sử dụng.
3. Kiểm tra source bản mô phỏng RedWok nếu đã được cung cấp.
4. Đề xuất kiến trúc triển khai, cách quản lý trạng thái và phương án tích hợp.
5. Báo cáo phương án để Project Owner phê duyệt.

Chỉ lập trình sau khi phương án được phê duyệt. Không tự ý đổi file mẹ, thanh menu hoặc section khác.

## 14. Tiêu chí nghiệm thu

### Giao diện

- Ba khu vực đúng bố cục desktop; Be Vietnam Pro đúng quy chuẩn; khung đúng tỷ lệ iPhone 16.
- Nền Dark Gradient và Ambient Glow; họa tiết bằng code; hai box theo Visual Guideline.
- Không có thanh menu chính riêng.

### Tương tác

- Danh sách chuyển đúng màn hình; Mini App thao tác trực tiếp; box mô tả cập nhật chính xác; đồng bộ hai chiều.
- Reset khôi phục trạng thái khởi tạo và không ảnh hưởng dữ liệu ngoài demo.

### Fullscreen

- Mở/thoát thành công, không mất dữ liệu, không khởi tạo lại Mini App và không xung đột thao tác nghiệp vụ.
- Reset hoạt động ở cả hai chế độ; Fullscreen mobile dùng toàn bộ viewport khả dụng.

### Responsive, hiệu năng và tái sử dụng

- Hiển thị tốt trên desktop, tablet, mobile; không biến dạng điện thoại, tràn ngang hay lỗi cuộn.
- Kiểm tra Safari iOS, Chrome Android; không ảnh hưởng hiệu năng và chức năng section khác.
- Thay danh sách, mô tả, Mini App khách hàng mà không sửa khung; Reset và Fullscreen tái sử dụng; không hardcode dữ liệu khách hàng.

## 15. Báo cáo sau triển khai

Cung cấp danh sách file tạo/sửa, kiến trúc tích hợp, cơ chế trạng thái, ảnh preview desktop/tablet/mobile và Fullscreen desktop/mobile, kết quả kiểm tra tỷ lệ iPhone 16, đồng bộ ba khu vực, Reset, Fullscreen, responsive, hiệu năng và các vấn đề tồn tại.

**Không tự động deploy khi chưa được Project Owner phê duyệt.**
