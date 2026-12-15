# Hướng dẫn AI thiết kế section CRM cho Proposal Builder · bản 1.0

Dùng khi tạo hoặc sửa phần giới thiệu **CNV Work phối hợp với CDP** trong proposal. Đầu ra là một thư mục có thể nhập vào Proposal Builder, gồm bản xem, bản in và ảnh. Tài liệu này đủ để AI bên ngoài tạo package mà không cần xem source repo. Các đường dẫn source cuối tài liệu dành cho AI đang làm trong repo.

## 1. Kết quả cần giao và trình tự làm

```text
crm-cdp-ten-khach/
├── index.html          trang tương tác, tài liệu HTML hoàn chỉnh
├── crm.css             CSS riêng, mọi selector được giới hạn trong section
├── crm.js              chỉ khi có tương tác
├── print.html          bản in tĩnh, đủ mọi nhóm tính năng
├── print.css           CSS riêng cho bản in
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
3. Viết nội dung HTML tĩnh cho cả bản xem và bản in. Hoàn tất khi tắt JavaScript vẫn đọc được toàn bộ thông tin chính.
4. Áp dụng token, kiểu chữ và responsive ở mục 4–6. Sau đó mới thêm tab và phóng to ảnh.
5. Kiểm tra riêng và sau khi ghép Builder theo mục 10. Chỉ báo hoàn tất những bước đã có bằng chứng.

Builder quản lý tên, ID, phiên bản, phạm vi khách hàng và trạng thái duyệt. AI thiết kế không tự tạo `proposal.json`, registry, `metadata.json` hoặc `module.json` trong package nhập bằng giao diện; không tự sửa Builder, thư viện CRM đang dùng hoặc bộ token chung.

## 2. Nội dung và lựa chọn tính năng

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

## 3. Cấu trúc HTML để ghép

`index.html` và `print.html` đều có `<!doctype html>`, `<html lang="vi">`, charset, viewport và `<body>`. Master Website chịu trách nhiệm menu toàn proposal, logo đầu trang, footer và nút xuất PDF. Section có header nội dung của riêng nó.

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

Header giữ thứ tự **eyebrow → heading → description**, căn giữa; nội dung dưới header linh hoạt. Có một H1 cho section; tiêu đề nhóm dùng H2, tiêu đề tính năng nằm trong nhóm dùng H3. Chữ “06” không viết cứng: để rỗng `data-section-number`, Master điền theo thứ tự đang bật. Bản in cũng dùng marker này. Nếu cần tên khách, dùng `<span data-slot="customer-name">Tên khách</span>`.

Mỗi khối có khóa riêng như `data-unit="block:crm-marketing"`; nút phóng to dùng `data-unit="zoom:crm-marketing"`. Các khóa giúp định danh, không phải bằng chứng hệ thống đã bật đo lường.

## 4. Token, màu và font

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

## 5. CSS, bố cục và trang trí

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

## 6. Animation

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

## 7. Ảnh, đường dẫn và tương tác

**Ảnh:** tải về `assets/`, giữ tỷ lệ, `width`/`height` theo kích thước nguồn, CSS `width:100%;height:auto`; alt tiếng Việt mô tả chức năng. Ảnh đầu tiên ưu tiên tải ngay; ảnh nhóm khác có thể lazy load. Mỗi ảnh nguồn website ghi đúng là “Minh họa từ website CNV Work”, không đổi thành “Ảnh hệ thống khách hàng”. Chỉ dùng dữ liệu công khai hoặc dữ liệu đã được phép.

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

## 8. Bản in là HTML tĩnh

`print.html` nạp cùng đường dẫn token và `print.css`, có một root `.crm__root.crm__root--print`, ID riêng như `mod-section-crm-print`, marker số section. Giữ đủ cả bốn nhóm và ảnh/diễn giải cần thiết, không chỉ nhóm đang được chọn trên màn hình.

**Quan trọng:** bộ PDF đọc HTML, lấy stylesheet và body, rồi loại script. Vì vậy không tạo nội dung bản in bằng `innerHTML`, fetch hoặc JavaScript. Dùng `<img src="assets/...">` trong HTML; CSS background-image nếu có phải được kiểm tra đường dẫn riêng sau ghép.

- Mọi selector `print.css` bắt đầu `.crm__root.crm__root--print` để không đổi giao diện section khác.
- Nội dung dàn dọc; ảnh có chiều cao tự nhiên; tiêu đề đi cùng nội dung tiếp theo. Chỉ dùng `break-inside:avoid` cho khối đủ nhỏ, không ép cả section dài nằm trên một trang.
- Không nút tab, dialog, carousel, nội dung ẩn, animation hoặc vùng cuộn ngang trong bản in.
- Font bản in có thể quy đổi pt: tiêu đề khoảng 23–24pt, khối 15–16pt, nội dung 10.5–11pt, chú thích 9pt. Màu vẫn dùng token.

## 9. Nhập Builder: phân biệt quy chuẩn và code hiện tại

Quy chuẩn dự án hướng đến `module.json` và registry. **Tại thời điểm soạn 15/12/2026, luồng nhập generic Section vẫn tự tạo `metadata.json`.** Đây là việc chuyển đổi của Builder, không phải yêu cầu AI thiết kế tạo hai manifest hay sửa hệ thống.

Khi nhập bằng giao diện hiện tại:

1. Chọn **Section**, chọn thư mục package, nhập tên phân biệt như “CRM CDP Tên khách”.
2. Chọn `index.html` làm HTML chính, `print.html` làm bản in; chọn shared hoặc customer-specific và tên khách tương ứng.
3. Builder sinh ID từ tên; import hiện tại không cập nhật đè ID đã có. Bản sửa cần tên/ID mới theo quy trình người quản lý thư viện; chỉ đổi version với cùng tên chưa đủ.
4. Package tối đa 2.000 file, tổng tối đa 40 MB. Builder kiểm tài nguyên HTML/CSS nhưng không phát hiện hết đường dẫn nạp động từ JS.
5. Bản nhập là `draft` và `simulation:true`; kiểm tra trước khi duyệt. Build giao khách thật yêu cầu package `approved`; trạng thái do quy trình thư viện quản lý, không tự đặt chỉ để vượt kiểm tra.

Generic Section chưa có bộ kiểm visual/schema chặt như Tổng quan. Import thành công chỉ chứng minh package qua bước nhập, không chứng minh đúng visual, đúng nội dung hoặc đúng bản in. Khi Builder đã đổi hợp đồng, đối chiếu importer mới; không giữ cơ chế cũ bằng cách thêm hệ thống song song.

## 10. Nghiệm thu và bàn giao

| Nhóm kiểm tra | Điều kiện đạt |
|---|---|
| Token/font | Font thật đã load; màu ngoài screenshot chỉ dùng token; không font CDN/khai báo token riêng |
| Typography | Heading 40/32/28px; body 16px; caption 13/12px; đúng weight và khoảng cách |
| Layout | Kiểm 1440, 820, 390px; không tràn ngang toàn trang; vùng bấm ≥44px |
| Motion | Rise đúng 18px/0.7s; nội dung không bị giấu; reduced-motion và bản in tắt chuyển động |
| Ảnh | Đủ file, giữ tỷ lệ, đọc được khi zoom, có alt/nguồn/loại minh họa |
| CSS/JS | Scoped, không tác động section khác, không lỗi console; JS không phải điều kiện để đọc nội dung |
| Builder | Nhập bằng luồng thật hoặc kiểm trong thư mục tạm; chọn đúng HTML/bản in; Preview hoạt động |
| Build | Mở output qua HTTP; đổi thứ tự section để kiểm số tự điền; đổi tab và zoom ảnh không làm sai chiều cao/scroll |
| PDF | Tất cả nhóm còn đủ sau bỏ script; ảnh, font và đường dẫn còn đúng; không cắt chữ/ảnh quan trọng |

Trong repo: có thể chạy `node scripts/validate-library.mjs` sau khi package đã được nhập thư viện. Đây là kiểm tra cấu trúc bổ sung, không thay thế kiểm visual. Không sửa dữ liệu khác hoặc đổi trạng thái thư viện để làm kiểm tra xanh. Bước nào chưa làm được phải ghi rõ là **chưa kiểm tra**.

Lưu ảnh kiểm 1440px và 390px cạnh bản thiết kế tham chiếu hoặc trong thư mục review được chỉ định. So với visual gốc và token board; không dùng ảnh cũ trước chỉnh làm bằng chứng.

Bàn giao ngắn gọn: đường dẫn/thư mục đầy đủ; tính năng đã chọn; phần giả định/cần xác nhận; kết quả kiểm thật ở các kích thước và trong Builder/PDF. Không tự commit, push, deploy hoặc đánh dấu module đã được duyệt.

## 11. Chuyển bản CRM × CDP hiện tại thành package

`output/cnvwork-cdp/S06Crm-cdp.html` là bản xem độc lập, **chưa phải package nhập Builder đã nghiệm thu**. Khi chuyển:

1. Giữ nội dung đã chọn và bốn ảnh đã lấy; tách ảnh từ `assets/`, bỏ base64 trong HTML.
2. Thay bản nhúng token/font bằng link shared ở mục 3. Bỏ link Google Fonts nếu còn.
3. Đổi class CSS chung (`.wrap`, `.tab`, `.screen`, `header`, `body`…) sang `.crm__*`, scope dưới root; tách CSS và JS.
4. Thay số “06” bằng marker rỗng. Render bốn nhóm trong HTML; JS chỉ chuyển nhóm, không tạo toàn bộ nội dung.
5. Thay dialog tự mở bằng helper iframe chung; làm `print.html` tĩnh chứa đủ bốn nhóm.
6. Chỉ đưa file phục vụ hiển thị vào package; script crawl/sync, ảnh kiểm thử và bản nghiên cứu nằm ngoài package nhập.
7. Thử đủ đường đi nhập → Preview → Build → PDF; không suy luận tương thích chỉ từ việc mở HTML riêng.

## Nguồn chuẩn khi làm trong repo

- Visual: `master/tokens.css`, `master/visual/fonts.css`, `design/tokens/Tokens.dc.html`, `design/s06-crm/S06Crm.dc.html`.
- Định hướng section: `docs/VISUAL_GUIDELINE.md`, `docs/SECTION_06_CRM.md`; kỹ thuật/tiến độ: `docs/06_TECHNICAL_SPEC.md`, `ROADMAP.md`.
- Hợp đồng chạy thực tế: `proposal-builder/import-library.cjs`, `proposal-builder/build-proposal.cjs`, `master/features/section-slots.js`, `master/features/sections.js`, `master/features/pdf.js`, `library/sections/_shared/dialog.js`.
- Tính năng: <https://cnvwork.com/products>; tích hợp: <https://cnvwork.com/integrations>. Chỉ mở rộng phạm vi theo brief hoặc bằng chứng nguồn mới.
