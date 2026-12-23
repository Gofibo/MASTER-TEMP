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

## 13. Hướng dẫn dựng gói CDP cho Proposal Builder

Áp dụng khi cần tạo lại bản `design/s05-cdp/cdp-proposal-layout.html`, chỉnh nội dung của mẫu này hoặc chuyển nó thành gói Section nhập vào Proposal Builder. Kết quả cần giữ đúng visual đã thiết kế và chạy được cả trong Preview lẫn thư mục Build.

### 13.1. Đầu vào và nguồn chuẩn

Đọc theo thứ tự:

1. Yêu cầu mới nhất của người dùng: tính năng, nhóm mục tiêu, nội dung và ảnh cần dùng.
2. Bản thiết kế: `design/s05-cdp/cdp-proposal-layout.html`, `cdp-proposal-layout.css`, thư mục `assets/` bên cạnh. Đây là nguồn bố cục và tương tác của bản này; ảnh `preview-*.png` dùng đối chiếu, không dùng làm nền trang.
3. Token: `master/tokens.css`; nguồn visual là `design/tokens/Tokens.dc.html`. Mục 1–12 ở trên quy định nội dung và phạm vi section.
4. Hợp đồng chạy thực tế: `proposal-builder/import-library.cjs` (luật nhập), `master/section.js` (điền số, tên, logo; chiều cao; phóng to).

Nếu AI làm ngoài repo, gửi kèm mục 13 này, HTML/CSS thiết kế, assets và `master/tokens.css`. Để tích hợp/phóng to ảnh còn cần quyền truy cập repo hoặc bản sao helper `dialog.js` để đọc hợp đồng. Thiếu file tham chiếu thì nêu rõ phần chưa đối chiếu được; không tuyên bố khớp chính xác chỉ từ mô tả chữ.

**Trạng thái hiện tại:** bản trong `design/` là mockup xem duyệt, chưa được nhập thành section mới. Code mẫu có CSS toàn cục, số 05 viết sẵn, đường token `../../master/`, script inline và `showModal()` trực tiếp; cần chuyển theo mục 13.4–13.6 trước khi nhập Builder. Không chép nguyên file thiết kế sang thư viện rồi báo đã tích hợp.

Tờ khai `module.json` do Builder tạo khi nhập, AI không viết.

### 13.2. Quy trình thực hiện

1. Xác định đầu ra: chỉ sửa bản thiết kế hay giao gói Section. Với yêu cầu "dùng trong Builder", thực hiện đủ gói ở mục 13.4.
2. Liệt kê nội dung/ảnh được giữ, thay hoặc thêm. Nếu người dùng chỉ yêu cầu tái tạo mẫu, giữ nguyên phạm vi và bố cục ở mục 13.3; không cần hỏi lại những gì mẫu đã có.
3. Viết HTML/CSS/JS độc lập, dùng token chung và tài nguyên cục bộ.
4. Kiểm tra visual và tương tác ở 1440, 820, 390px. Xong khi không tràn ngang, chữ đọc được, mọi ảnh/phóng to/tab hoạt động và ảnh chụp đã được xem lại.
5. Kiểm tra nhập → xem trước → xuất theo mục 13.8. Chỉ ghi "tương thích Builder" sau khi đã thử đường đi này; nếu chỉ so code, ghi "đã đối chiếu hợp đồng, chưa thử nhập và xuất".

### 13.3. Bố cục và nội dung của mẫu

Giữ thứ tự khi tái tạo bản này:

1. **Section Header** căn giữa: eyebrow → tiêu đề hai dòng → mô tả → ba nhãn mục tiêu. Cụm nhấn trong tiêu đề dùng brand gradient.
2. **Khung trình duyệt CDP:** thanh địa chỉ minh họa; menu ba mục Marketing, Bán hàng, Chăm sóc khách hàng; ảnh theo mục đang chọn; ba bước diễn giải; dải ghi chú nền tảng dùng chung.
3. **Khu bốn tính năng:** Customer 360, Automation, Tracking, Ads Audience. Mỗi thẻ có ảnh, nút phóng to, nhãn mục tiêu, tên, mô tả, nguồn. Máy tính hai cột, điện thoại một cột.
4. **Ba nhóm tính năng:** Marketing, Bán hàng, Chăm sóc khách hàng. Máy tính ba cột, điện thoại xếp dọc.
5. **Ghi chú phân nhóm** theo mục tiêu sử dụng chính.

Phân loại theo yêu cầu đã có:

| Nhóm | Tính năng |
| --- | --- |
| Marketing | Tracking/identify, Segment và báo cáo segment, Ads Audience/kết nối quảng cáo, Chiến dịch/Automation, Gamification, Zalo OA/ZBS/Follow OA, Facebook/Messenger/bình luận/tư vấn AI, CNV Studio/Dynamic Action, Vibe Code Studio, Data Hub phục vụ chiến dịch |
| Bán hàng | Đơn hàng, vận chuyển, sản phẩm/danh mục, tự động xác nhận chuyển khoản, Data Hub kết nối Sapo/Haravan/KiotViet/iPOS, QR Code/Booking/Thẻ bảo hành/Khóa học |
| Chăm sóc khách hàng | Customer 360, danh sách khách hàng, Loyalty: hạng/điểm/ưu đãi/kho quà/mạng lưới ưu đãi, đồng ý dữ liệu cá nhân và nhật ký |

Segment, Automation, Data Hub phục vụ cả ba nhóm; kết nối nguồn bán hàng được đặt trong Bán hàng. Customer 360 và danh sách khách hàng là nền tảng dùng chung. Loyalty xếp theo mục tiêu giữ chân và cũng hỗ trợ mua lại. Giữ ghi chú này để người xem không hiểu ba nhóm là ba hệ thống tách rời.

Đối với proposal cụ thể, chọn tính năng theo brief; bố cục mẫu này không phải luật bắt mọi proposal liệt kê toàn bộ sản phẩm. Dùng tên và thông tin đã xác nhận; số liệu trong screenshot là dữ liệu ví dụ của nguồn, không phải kết quả của khách nhận proposal.

### 13.4. Gói giao để nhập Builder

```text
cdp-ten-goi/
├── index.html       HTML hoàn chỉnh cho màn hình
├── cdp.css          CSS riêng, có scope
├── cdp.js           JavaScript tương tác
└── assets/
    ├── sources.json URL nguồn và ghi chú cho từng ảnh
    └── ...          toàn bộ ảnh được HTML hoặc JavaScript sử dụng
```

Nhập qua giao diện Builder thì **Builder tạo tờ khai**; không cần AI tự tạo. File ảnh và tên file nên dùng chữ thường không dấu, số, dấu gạch ngang. Tối đa 2.000 file và 40 MB theo importer hiện tại. Không giao `node_modules`, cache, symlink, file font/vendor hay ảnh preview không được dùng.

Bản mới của module đã có thì giao đủ thư mục như trên; người dùng bấm **Cập nhật bản mới** trong Builder, mã giữ nguyên.

**HTML chính:**

```html
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Nền tảng dữ liệu khách hàng</title>
  <link rel="stylesheet" href="../../../master/tokens.css">
  <link rel="stylesheet" href="cdp.css">
  <script src="../_shared/dialog.js" defer></script>
  <script src="cdp.js" defer></script>
</head>
<body>
  <main class="cdp" data-module="section:cdp">
    <header class="cdp__intro">
      <p class="cdp__eyebrow"><span data-section-number></span>CUSTOMER DATA PLATFORM</p>
      <h1 class="cdp__title">Một nền tảng dữ liệu.<br><em>Ba mục tiêu tăng trưởng.</em></h1>
      <p class="cdp__lead">Mô tả đúng phạm vi đề xuất.</p>
    </header>
    <!-- Dựng đầy đủ các phần ở mục 13.3, không để placeholder khi giao. -->
  </main>
  <dialog class="cdp__dialog" aria-labelledby="cdp-image-title">
    <h2 id="cdp-image-title">Ảnh minh họa</h2>
    <button type="button" data-cdp-close aria-label="Đóng ảnh">Đóng</button>
    <img data-cdp-full-image alt="">
  </dialog>
</body>
</html>
```

Đây là **khung cấu trúc**, chưa phải section hoàn chỉnh. Builder điền thứ tự vào `data-section-number`; không ghi số 05 cố định. Nếu cần tên/logo khách, dùng `data-slot="customer-name"` và `data-slot="customer-logo"`. Header/menu/footer proposal do Master quản lý; sidebar trong mockup chỉ là nội dung minh họa CDP.

Đường `../../../master/tokens.css` đúng khi package ở `library/sections/<slug>/`. Engine tự viết lại đường này trong HTML khi thêm vào proposal; **không đặt `@import` token trong CSS**. Dùng `../_shared/dialog.js` từ thư mục shared có thật. CSS/JS/ảnh còn lại đều tương đối bên trong package; không dùng đường máy cá nhân, localhost, `/assets/...` hoặc liên kết tới `design/`.

Importer từ chối gói còn tải tài nguyên từ mạng hoặc thiếu file, kể cả đường dẫn `assets/...` viết trong JS. Link nguồn dạng `<a>` được phép. Vẫn phải mở từng tab để thử.

### 13.5. Visual phải giữ

Đọc giá trị từ `master/tokens.css`, không sao chép một palette khác vào section. Các con số dưới đây là chuẩn đối chiếu của bản hiện tại:

| Thành phần | Token / thông số |
| --- | --- |
| Font | `--cnv-font-family`: Be Vietnam Pro, font cục bộ do token nạp |
| Tiêu đề section | `--cnv-text-section`, 40px/700/1.2; mobile 28px; letter spacing −.02em |
| Tiêu đề khối/thẻ ảnh | `--cnv-text-component`, 24px/700/1.3; điều chỉnh mobile trong khoảng 20–24px theo mẫu |
| Mô tả và danh sách tính năng | `--cnv-text-body`, 16px/400/1.6 ở cả máy tính và điện thoại |
| Chú thích | `--cnv-text-caption`, 13px; mobile tối thiểu 12px |
| Eyebrow | `--cnv-text-eyebrow`, 12px/600, chữ hoa, letter spacing .12em |
| Chữ | `--cnv-heading`, `--cnv-body`, `--cnv-muted` |
| Điểm nhấn | `--cnv-primary-dark`, `--cnv-primary`, `--cnv-secondary`, `--cnv-accent-*` |
| Nền | `--cnv-white`, `--cnv-soft-grey`, `--cnv-soft-pink`, `--cnv-soft-violet`, `--cnv-gradient-light` |
| Cụm tiêu đề nhấn | `--cnv-gradient-brand`, `background-clip:text`; có màu chữ dự phòng |
| Container/lề | Outer tối đa `--cnv-max-width` 1440px; đệm ngang `--cnv-page-padding` 48/24/16px nằm trong container |
| Padding section | `--cnv-section-space` 96/64/48px |
| Card/khoảng cách | `--cnv-radius-card` 16px, `--cnv-gap` 24px; viền `--cnv-border` |
| Nút/vùng bấm | Bo `--cnv-radius-pill`; tối thiểu `--cnv-tap` 44 × 44px |
| Shadow | Dùng token nhẹ như `--cnv-shadow-menu`, không thêm bóng đen đậm |

Tiêu đề HTML cấp `h1` của trang section vẫn dùng **cỡ section 40px**, không phải hero 64px của trang Tổng quan. Trong mockup, nhãn nhỏ có thể dùng 12–13px; nội dung diễn giải bên ngoài ảnh dùng 16px. Chữ nằm trong screenshot giữ nguyên, cung cấp phóng to để đọc.

Họa tiết dựng bằng CSS/SVG: soft grid `--cnv-grid-size` 56px và `--cnv-grid-line` mờ 4,5%, mask mờ ra rìa; quầng hồng/tím dùng `radial-gradient` từ token; vòng đồng tâm và tam giác nét mảnh có `aria-hidden="true"`, không bắt sự kiện chuột. Dùng `color-mix` cho biến thể trong suốt; màu đen/trắng dùng làm mask là ngoại lệ kỹ thuật. Phần screenshot có bảng màu gốc riêng và không bị nhuộm lại.

Chuyển động:

- Hiện dần khi vào vùng xem: `--cnv-motion-rise-distance` 18px; `--cnv-motion-rise-duration` .7s; `--cnv-motion-rise-ease` cubic-bezier(.22,.61,.36,1); stagger `--cnv-motion-stagger` .08s.
- Đường nối dữ liệu nét đứt: `--cnv-motion-flow` 1.6s linear; hình nổi `--cnv-motion-float` 6s ease-in-out, dịch 10px và xoay 8°.
- Hover card nâng 4px, đổi trạng thái trong `--cnv-motion-hover` 150ms, chỉ với thiết bị hỗ trợ hover.
- Mặc định nội dung luôn hiển thị. Chỉ bật trạng thái chờ reveal khi JS/observer sẵn sàng. `prefers-reduced-motion: reduce` và bản in phải tắt animation/transition, phục hồi opacity 1/transform none. Kiểm tra cả ở iframe cao tự động của Builder: nội dung phía dưới phải xuất hiện được khi cuộn trang cha.

Automation là **tính năng được minh họa**, animation là **chuyển động giao diện**. Không dùng chuyển động tự tạo để giả lập ảnh phần mềm thật.

### 13.6. Quy tắc code và phóng to ảnh

- HTML5, CSS, Vanilla JavaScript; gói này không cần React, build step, `<x-dc>`, `support.js` hay vendor của file export thiết kế.
- Dùng `.cdp` làm root, class `.cdp__*`, ID `cdp-*`, keyframe `cdp-rise`, `cdp-flow`… Scope cả selector sau dấu phẩy, selector trong `@media`, SVG và dialog. Reset chỉ tác động root/dialog; tránh `*`, `body`, `svg`, `h1` toàn cục.
- Khai báo token dùng chung ở Master; trong module chỉ tiêu thụ bằng `var(...)`. Phần tùy khách, nếu có, chỉ đổi nhóm `--client-*` ở mockup khách, không đổi nhận diện CNV.
- JS đặt trong IIFE, truy vấn từ root hoặc dialog riêng, dùng `addEventListener`, kiểm tra phần tử trước khi khởi tạo. Nội dung người dùng đưa vào dùng `textContent` hoặc escape trước khi tạo HTML.
- Tabs có `tablist/tab/tabpanel`, ID/`aria-controls`/`aria-labelledby` khớp; cập nhật `aria-selected` và roving `tabindex`; hỗ trợ phím mũi tên, Home, End. Màn nhỏ xếp/co nhãn, không thu chữ xuống dưới 12px để ép vừa.
- Ảnh có alt tiếng Việt, kích thước hoặc aspect ratio để tránh nhảy bố cục, `object-fit:contain`, không cắt mất nội dung. Ảnh dưới màn đầu được lazy-load. Nút phóng to là button có nhãn.

**Phóng to trong Builder:** section chạy trong iframe tự tăng chiều cao. `dialog.showModal()` trực tiếp của mockup không đủ để bảo đảm overlay khớp màn hình thật. Dùng helper chung:

```js
// dialog.js được nạp trước cdp.js. Gán src/alt/title trước khi mở.
window.cnvOpenSectionDialog(dialog, trigger, () => {
  image.removeAttribute('src');
});
// Nút Đóng gọi dialog.close(); Escape dùng hành vi native của dialog.
```

Helper quản lý focus, khóa cuộn, vị trí iframe và đóng khi đổi section. Dialog có nút đóng 44px, `aria-labelledby`, giới hạn theo `dvh` và padding safe area. Thử cả mở HTML riêng và mở trong proposal; không tự tạo fullscreen của toàn section. Gói không gọi API production, ghi dữ liệu thật hoặc tự triển khai website.

### 13.7. Ảnh nguồn

Nguồn ảnh có sẵn tại `design/s05-cdp/assets/sources.json`; chép ảnh được dùng sang assets của package. Bốn ảnh chi tiết là:

| Tính năng | File | Nội dung đúng của ảnh |
| --- | --- | --- |
| Customer 360 | `feature-customer-360.png` | Customer Journey và khách rời từng chặng; không gọi đây là màn hình hồ sơ cá nhân |
| Automation | `feature-automation.png` | Hộp chọn hành động trong trình dựng chiến dịch |
| Tracking | `feature-tracking.png` | Tổng quan một website: sự kiện, phiên, lượt xem, click, nhận diện |
| Ads Audience | `feature-ads-audience.png` | Tệp quảng cáo, kênh, trạng thái và kết quả đồng bộ |

Ảnh `cnv-loyalty-care.png` là kịch bản ưu đãi/Follow OA, không phải Customer 360. Giữ tên mô tả đúng. Kiểm tra dữ liệu trên file media trước khi giao, ưu tiên ảnh demo đã công khai; thông tin cần ẩn phải xử lý trực tiếp trên file, không che bằng CSS. Ghi URL ảnh, URL trang nguồn, chức năng và ngày tải trong `sources.json`; link nguồn ở chú thích.

### 13.8. Kiểm tra và nhập Builder

Thực hiện khi được yêu cầu tích hợp:

1. Mở Proposal Builder, màn **Thư viện**, bấm **+ Nhập module**, chọn loại **CDP**, chọn thư mục. Không cần chọn file HTML hay phạm vi khách.
2. Builder tự kiểm tra: đủ file, không tải gì từ mạng, không `fetch`, không `type="module"`, không đọc trang cha (`parent`, `frameElement`). Proposal mở bằng cách nhấp đúp từ ổ đĩa nên những thứ này sẽ không chạy. Có lỗi thì Builder liệt kê để sửa, chưa lưu gì.
3. Xem trước ở cỡ máy tính và điện thoại, khai báo tên, mô tả, thẻ rồi lưu. Builder tự cấp mã `SEC-CDP-<số>`, trạng thái Nháp. Người dùng bấm Duyệt thì mới dùng để xuất được.
4. Sửa module đã có: bấm **Cập nhật bản mới** ở đúng module đó. Mã giữ nguyên, phiên bản tăng, proposal đang dùng không đổi.
5. Thêm vào một proposal thử, xuất ra rồi **nhấp đúp `index.html`** trong thư mục xuất. Chạy kiểm tra dưới đây trong bản xuất, không chỉ trong `design/`.
6. Khi package đã nằm trong thư viện, chạy `node scripts/validate-library.mjs`. Ghi rõ lỗi liên quan thay đổi và lỗi đã có từ trước nếu gặp; không coi validator xanh là đã kiểm tra visual.

Điều kiện hoàn thành:

- [ ] HTML/CSS/JS/ảnh tải thành công, không lỗi console; đường token/shared helper vẫn đúng sau khi xuất.
- [ ] Font Be Vietnam Pro thật sự tải, kiểm tra computed style 40/16/12px ở desktop; mobile tiêu đề 28px và body 16px.
- [ ] 1440, 820, 390px không tràn ngang trang; ảnh nguyên tỷ lệ, chữ ngoài ảnh rõ, vùng bấm ≥44px.
- [ ] Cả ba tab đổi đúng ảnh/nội dung bằng chuột, cảm ứng và bàn phím; chuyển tab proposal rồi quay lại vẫn dùng được.
- [ ] Bốn ảnh tính năng đều mở/đóng phóng to; Escape hoạt động; focus và vị trí cuộn trở về đúng; overlay không kẹt trong iframe.
- [ ] Reveal không làm mất nội dung phía dưới iframe; giảm chuyển động có 0 animation chạy và không phần nào bị ẩn.
- [ ] Chụp và xem lại ảnh 1440px, 390px cạnh mẫu; ghi phần khác mẫu và lý do. Ảnh review đặt trong `design/s05-cdp/`, không đưa vào gói giao nếu không dùng hiển thị.

Khi bàn giao, đưa đường dẫn thư mục, thư mục xuất nếu có, ảnh kiểm tra, phần đã thử/chưa thử và dữ liệu tự giả định. Chỉ chuyển sang `approved` khi người dùng đã duyệt; chỉ commit/push/deploy khi được yêu cầu.
