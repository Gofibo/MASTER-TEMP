# HƯỚNG DẪN THIẾT KẾ TRANG TỔNG QUAN CNV · bản 1.0

File này là nguồn duy nhất để dựng trang **Tổng quan** của một proposal. Mọi thứ cần dùng đều nằm trong đây: bố cục, màu, khung, trang mẫu. Không cần và không dùng thêm tài liệu nào khác.

## 1. Việc của bạn (dành cho AI)

Bạn nhận brief của một khách hàng và giao lại **một thư mục** để nhập vào Proposal Builder của CNV:

```text
Tổng quan Tên khách/
├── 01-overview.html    chép trang mẫu ở mục 9, chỉ thay nội dung trong 6 vị trí ghép
├── overview.css        giao diện riêng của nội dung, không cần thì để trống
├── overview-base.css   chép NGUYÊN VĂN từ mục 7, không sửa một chữ
├── overview-base.js    chép NGUYÊN VĂN từ mục 8, không sửa một chữ
└── assets/             ảnh Hero và tài nguyên khác
```

Bố cục 4 phần, nền caro, nút số, đường nét đứt, chuyển động và cách co giãn **đã có sẵn trong khung và bị khóa**. Builder so khung với bản chuẩn, sửa một chữ ngoài vị trí ghép là bị từ chối. Việc của bạn là **nội dung**: viết chữ, làm ảnh, chọn cách trình bày.

Không làm những việc sau, vì hệ thống tự làm: thanh menu, logo, chân trang, tờ khai (`metadata.json`, `module.json`), điền tên khách, bản in.

**Cách làm:**
1. Đọc hết file này.
2. Thiếu thông tin bắt buộc ở mục 2 thì hỏi lại, gom thành một lượt. Được bảo tự làm thì chọn phương án hợp lý và ghi rõ phần tự giả định khi giao.
3. Viết nội dung 6 vị trí ghép theo mục 4, chọn khối ở mục 5.
4. Chép hai file khung, rồi chép trang mẫu và thay nội dung.
5. Mở thử ở bề rộng 1440, 820 và 390px nếu có công cụ. Không có thì nói rõ là chưa xem thử.
6. Tự kiểm từng dòng ở mục 3 trước khi giao.

## 2. Thông tin cần có

| Thông tin | Bắt buộc |
|---|---|
| Tên khách, ngành, đang bán ở đâu | Có |
| Tình hình hiện tại và vấn đề khách đã nói | Có |
| Khách muốn đạt điều gì | Có |
| Các cấu phần giải pháp đã chọn (Zalo Mini App, Loyalty, kết nối POS, CDP, CRM…) | Có |
| Con số hiện trạng, chỉ số mục tiêu, mốc thời gian | Không. Thiếu thì không ghi số |
| Ảnh Hero | Không. Thiếu thì bạn tự tạo, xem mục 6 |

**Mẫu câu đặt hàng:** "Theo file hướng dẫn, làm trang Tổng quan cho *[tên khách]*, ngành *[...]*. Hiện trạng: *[...]*. Mục tiêu: *[...]*. Giải pháp gồm: *[...]*."

## 3. ĐIỀU KIỆN BẮT BUỘC ĐỂ NHẬP ĐƯỢC VÀO BUILDER

Sai một dòng là Builder từ chối.

1. Có `01-overview.html`, `overview.css`, `overview-base.css`, `overview-base.js` ở ngoài cùng thư mục, đúng tên này. Không có file HTML hay CSS nào khác.
2. **Phần khung giữ y nguyên trang mẫu**: mọi thẻ, class, thứ tự và chữ nằm ngoài vị trí ghép. Chỉ được đổi `<title>`.
3. Đủ 7 vị trí `data-slot`, thẻ mở và đóng đúng cặp. Riêng `customer-name` để nguyên chữ mẫu.
4. Tiêu đề Hero có **đúng một** cụm từ khóa trong thẻ `<em>` (cụm này tự chuyển màu hồng sang tím).
5. Vị trí ảnh Hero có **đúng một** `<img>`, thay cho khung nét đứt.
6. Không sót câu chữ nào của trang mẫu, không để trống vị trí nào.
7. Trong nội dung chỉ dùng tiêu đề từ `<h3>`. Khung đã có `<h1>` và ba `<h2>`.
8. Không tự thêm JavaScript: không `<script>`, không file `.js` khác, không `onclick`.
9. Không `<style>`, `<iframe>`, `<form>`.
10. Không tải gì từ mạng: không Google Fonts, không ảnh `https://`, không thư viện, không `@import`.
11. Trong `overview.css`, **mọi bộ chọn bắt đầu bằng `.overview__content`**, kể cả trong `@media` và từng phần sau dấu phẩy. `@keyframes` được phép. Không `position: fixed`, không `vh`.
12. Mọi `<img>` có `alt` bằng tiếng Việt. Đường dẫn tương đối, ví dụ `assets/hero.webp`, và file có thật.
13. Cả thư mục dưới 40 MB. Tên file không dấu, không khoảng trắng.

## 4. Viết nội dung cho từng vị trí

| Vị trí `data-slot` | Viết gì | Độ dài |
|---|---|---|
| `customer-name` | Để nguyên. Builder tự điền tên khách | |
| `hero-title` | Một câu nêu giá trị chính cho khách này, có một cụm `<em>` | 6–12 chữ |
| `hero-description` | Giải pháp gồm gì và giúp khách việc gì | 1–2 câu, tối đa 180 ký tự |
| `hero-image` | Một `<img>` | |
| `current-state` | Hiện trạng: kênh bán, dữ liệu, điểm nghẽn và ảnh hưởng đã ghi nhận | 2–4 ý |
| `goals` | Mục tiêu: kết quả khách muốn, cách đo nếu đã thống nhất | 2–4 ý |
| `proposed-solution` | Giải pháp: từng cấu phần đã chọn, giải quyết vấn đề nào ở trên | 2–4 ý |

- Ba phần phải **ăn khớp**: mỗi điểm nghẽn ở Hiện trạng có mục tiêu tương ứng và có cấu phần giải quyết.
- Đây là trang khái quát. Không đi sâu từng tính năng, các tab sau đã có.
- Tiếng Việt, câu ngắn, nói với khách. Tiêu đề thẻ tối đa 30 ký tự, mô tả thẻ tối đa 140.
- **Không bịa** số liệu, kết quả kinh doanh, giá, cam kết, tên khách khác. Chưa chắc thì bỏ khỏi trang và ghi "Cần xác nhận" trong lời bàn giao.

## 5. Các khối dùng được trong ba phần nội dung

**Dãy thẻ** (mặc định). Dùng 2–4 thẻ, giữa hai thẻ có một đường nối. Máy tính dàn ngang, điện thoại xếp dọc. `--wait` tăng 0.12s mỗi thẻ để hiện lần lượt.

```html
<div class="overview__cards">
  <article class="overview__card overview__rise" style="--wait:0.00s">
    <span class="overview__icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg></span>
    <h3>Tiêu đề thẻ</h3>
    <p>Một hoặc hai câu.</p>
  </article>
  <svg class="overview__link" aria-hidden="true" width="40" height="12" viewBox="0 0 40 12"><path d="M0 6h40"/></svg>
  <!-- thẻ tiếp theo -->
</div>
```

**Ảnh, infographic hoặc video rộng hết khối:**

```html
<figure class="overview__media overview__rise"><img src="assets/so-do.webp" alt="Mô tả nội dung ảnh"></figure>
```

Video có `controls`, `poster`, `preload="none"`, không tự phát.

**Khối tự thiết kế** (sơ đồ, mốc thời gian, so sánh trước và sau, số liệu…): viết HTML trong vị trí ghép, CSS trong `overview.css`. Theo đúng bảng màu ở mục 6, co được từ 1440 xuống 390px, không tràn ngang. Thêm class `overview__rise` để khối hiện dần. Chuyển động riêng chỉ dùng `transform`, `opacity` và phải tắt trong `@media (prefers-reduced-motion: reduce)`.

Nên có ít nhất một phần dùng khối khác dãy thẻ để trang không lặp ba lần một kiểu. Một phần kết hợp được nhiều khối, cách nhau 24px.

## 6. Quy chuẩn hình ảnh

**Màu:** gọi bằng biến, không gõ mã màu trực tiếp.

| Màu | Biến | Mã | Dùng cho |
|---|---|---|---|
| Hồng đậm | `--cnv-primary-dark` | `#C91E50` | Nút, icon, nhãn |
| Hồng CNV | `--cnv-primary` | `#E8365D` | Điểm nhấn, đường nối |
| Tím | `--cnv-secondary` | `#6B5CE7` | Nhấn phụ |
| Chữ đậm | `--cnv-heading` | `#17192D` | Tiêu đề |
| Chữ thường | `--cnv-body` | `#475569` | Mô tả |
| Viền | `--cnv-border` | `#E5E7EB` | Viền khối |
| Nền nhạt | `--cnv-soft-grey` `--cnv-soft-pink` | `#F5F6FA` `#FFF3F7` | Nền khối |
| Dải hồng sang tím | `--cnv-gradient-brand` | | Nút số, điểm nhấn lớn |

**Chữ:** Be Vietnam Pro, Builder tự nạp. Mở riêng ở ngoài sẽ thấy Arial, đó là bình thường. Tiêu đề thẻ 24px (điện thoại 20px), chữ thường 16px, chú thích 13px, không chữ nào dưới 12px.

**Khối:** nền trắng, viền 1px, bo góc 16px, đệm trong 32px (điện thoại 24px), cách nhau 24px. Không đổ bóng đậm.

**Icon:** `<svg>` nét mảnh viết thẳng trong HTML, khung 24 × 24, đặt trong `overview__icon`. Không dùng emoji.

**Ảnh Hero:** đúng nội dung đề xuất của khách, ưu tiên mockup Zalo Mini App khi giải pháp có Mini App. WebP dưới 300 KB, cạnh dài từ 1000px, nền trong suốt hoặc trắng, giữ tỷ lệ gốc. Không chèn chữ nhỏ vào ảnh. Không dùng logo hay ảnh của bên khác khi chưa được phép. Không tạo được ảnh thì vẽ một file SVG đơn giản và nói rõ khi giao.

```html
<img src="assets/hero.webp" width="900" height="1000" alt="Mô tả ảnh" fetchpriority="high">
```

**Phần hình thức đã khóa trong khung:** nền lưới caro và quầng sáng; hai tam giác, nét lượn sóng nhấp nhô; nút số 1, 2, 3; nhãn BỐI CẢNH, ĐÍCH ĐẾN, HƯỚNG ĐI; đường nét đứt chạy; nội dung hiện dần khi cuộn tới. Không tắt hay ghi đè các phần này trong `overview.css`.

## 7. `overview-base.css`: chép nguyên văn

```css
/* KHUNG CHUẨN TỔNG QUAN · bản 1.0
   File này giống hệt nhau ở mọi proposal. Không sửa. Builder luôn thay bằng bản chuẩn khi nhập.
   Giao diện riêng của nội dung viết ở overview.css. */

/* Giá trị dự phòng khi mở ngoài Builder. Trong proposal, master/tokens.css luôn được ưu tiên. */
:where(html) {
  --cnv-accent-pink: #FF7AA8;
  --cnv-body: #475569;
  --cnv-border: #E5E7EB;
  --cnv-gradient-brand: linear-gradient(135deg, #C91E50 0%, #E8365D 50%, #6B5CE7 100%);
  --cnv-gradient-light: linear-gradient(135deg, #FFF3F7 0%, #FFFFFF 50%, #F3EFFF 100%);
  --cnv-heading: #17192D;
  --cnv-max-width: 1440px;
  --cnv-page-padding: 48px;
  --cnv-primary: #E8365D;
  --cnv-primary-dark: #C91E50;
  --cnv-radius-banner: 24px;
  --cnv-radius-card: 16px;
  --cnv-radius-pill: 999px;
  --cnv-secondary: #6B5CE7;
  --cnv-soft-grey: #F5F6FA;
  --cnv-soft-pink: #FFF3F7;
  --cnv-white: #FFFFFF;
  font-family: 'Be Vietnam Pro', Arial, sans-serif;
  color: var(--cnv-heading);
}
@media (max-width: 1199px) { :where(html) { --cnv-page-padding: 24px; } }
@media (max-width: 767px) { :where(html) { --cnv-page-padding: 16px; } }

body:has(> .overview) { margin: 0; }
.overview { color: var(--cnv-heading); line-height: 1.6; }
.overview *, .overview *::before { box-sizing: border-box; }
.overview :is(h1, h2, h3, p, figure) { margin: 0; }
.overview [hidden] { display: none !important; }
.overview__inner { max-width: var(--cnv-max-width); margin: auto; padding: 96px var(--cnv-page-padding); }
.overview__kicker { color: var(--cnv-primary-dark); font-size: 12px; font-weight: 600; letter-spacing: .12em; }

/* HERO: nền chuyển màu, quầng sáng hồng tím, lưới caro và hình trang trí */
.overview__hero, .overview__band { position: relative; isolation: isolate; overflow: hidden; }
.overview__hero, .overview__band--solution { background: var(--cnv-gradient-light); }
.overview__hero::before, .overview__band--solution::before { content: ""; position: absolute; inset: 0; z-index: -2; background: radial-gradient(42% 46% at 14% 20%, rgba(255, 143, 171, .34), transparent 70%), radial-gradient(38% 42% at 90% 8%, rgba(107, 92, 231, .16), transparent 72%), radial-gradient(40% 40% at 70% 80%, rgba(255, 179, 198, .24), transparent 70%); }
.overview__hero::after, .overview__band--solution::after { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(rgba(23, 25, 45, .06) 1px, transparent 1px) 0 0 / 56px 56px, linear-gradient(90deg, rgba(23, 25, 45, .06) 1px, transparent 1px) 0 0 / 56px 56px; -webkit-mask-image: radial-gradient(75% 70% at 50% 40%, #000 35%, transparent 85%); mask-image: radial-gradient(75% 70% at 50% 40%, #000 35%, transparent 85%); }
.overview__shape { position: absolute; z-index: -1; animation: overview-bob 6s ease-in-out infinite; }
.overview__shape--a { left: 44%; top: 72px; }
.overview__shape--b { left: 6%; bottom: 48px; animation-delay: -2s; }
.overview__shape--c { right: 7%; bottom: 48px; animation-delay: -4s; }
.overview__hero .overview__inner { display: grid; grid-template-columns: minmax(0, 55fr) minmax(0, 45fr); align-items: center; gap: 48px; }
.overview__lead { display: flex; flex-direction: column; align-items: flex-start; gap: 20px; overflow-wrap: anywhere; }
.overview__customer { min-height: 40px; padding: 4px 20px; border: 1px solid var(--cnv-border); border-radius: var(--cnv-radius-pill); background: var(--cnv-white); box-shadow: 0 1px 2px rgba(16, 19, 34, .06); font-size: 18px; font-weight: 700; }
.overview__title { font-size: 64px; font-weight: 800; line-height: 1.1; letter-spacing: -.03em; }
.overview__title em { color: transparent; background: linear-gradient(100deg, var(--cnv-primary) 0%, #FF6A88 45%, var(--cnv-secondary) 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; font-style: normal; }
.overview__description { max-width: 640px; color: var(--cnv-body); font-size: 18px; line-height: 1.65; }
.overview__cta { display: inline-flex; align-items: center; gap: 8px; min-height: 52px; margin-top: 12px; padding: 0 28px; border-radius: var(--cnv-radius-pill); background: var(--cnv-primary-dark); box-shadow: 0 10px 24px -10px rgba(201, 30, 80, .6); color: var(--cnv-white); font-weight: 600; text-decoration: none; }
.overview__cta svg { transition: transform .2s; }
.overview__cta:hover svg { transform: translateX(4px); }
.overview__cta:focus-visible { outline: 3px solid var(--cnv-secondary); outline-offset: 4px; }
.overview__illustration { position: relative; display: flex; justify-content: center; }
.overview__illustration::before { content: ""; position: absolute; inset: 0; background: repeating-radial-gradient(circle at 50% 50%, rgba(232, 54, 93, .16) 0 1.5px, transparent 1.5px 56px); -webkit-mask-image: radial-gradient(closest-side, #000 40%, transparent 100%); mask-image: radial-gradient(closest-side, #000 40%, transparent 100%); }
.overview__illustration > img { position: relative; width: auto; height: auto; max-width: 100%; max-height: 520px; object-fit: contain; filter: drop-shadow(0 28px 28px rgba(16, 19, 34, .28)); }
.overview__image-placeholder { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; width: 100%; max-width: 520px; min-height: 400px; padding: 32px; border: 1.5px dashed var(--cnv-primary); border-radius: var(--cnv-radius-banner); background: rgba(255, 255, 255, .72); color: var(--cnv-body); font-size: 14px; text-align: center; }
.overview__image-placeholder strong { color: var(--cnv-heading); font-size: 16px; }

/* BA PHẦN DƯỚI HERO: đường nối chạy xuống nút số, tiêu đề, rồi nội dung */
.overview__band { background: var(--cnv-white); }
.overview__band--goals { background: var(--cnv-soft-grey); }
.overview__path { position: absolute; top: 0; left: 50%; height: 72px; margin-left: -6px; }
.overview :is(.overview__path, .overview__link) path { fill: none; stroke: var(--cnv-primary); stroke-width: 2; stroke-dasharray: 5 6; animation: overview-flow 1.6s linear infinite; }
.overview__heading { display: flex; flex-direction: column; align-items: center; gap: 12px; margin-bottom: 48px; text-align: center; }
.overview__number { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--cnv-gradient-brand); box-shadow: 0 10px 24px -10px rgba(201, 30, 80, .6); color: var(--cnv-white); font-size: 18px; font-weight: 700; }
.overview__heading h2 { font-size: 40px; font-weight: 700; line-height: 1.2; letter-spacing: -.02em; text-wrap: balance; }
.overview__content :is(img, svg, video, canvas, iframe) { max-width: 100%; }
.overview__media { overflow: hidden; border: 1px solid var(--cnv-border); border-radius: var(--cnv-radius-card); background: var(--cnv-white); }
.overview__media :is(img, video) { display: block; width: 100%; height: auto; }
.overview__cards { display: flex; align-items: stretch; gap: 24px; }
.overview__card { flex: 1 1 0; display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 32px; border: 1px solid var(--cnv-border); border-radius: var(--cnv-radius-card); background: var(--cnv-white); box-shadow: 0 0 20px rgba(76, 87, 125, .05); transition: border-color .2s, box-shadow .2s; }
.overview__card:hover { border-color: var(--cnv-accent-pink); box-shadow: 0 16px 32px -16px rgba(201, 30, 80, .3); }
.overview__icon { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 12px; background: var(--cnv-soft-pink); }
.overview__icon svg { fill: none; stroke: var(--cnv-primary-dark); stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.overview__card h3 { font-size: 24px; font-weight: 700; line-height: 1.3; }
.overview__card p { color: var(--cnv-body); }
.overview__link { flex: none; align-self: center; }

/* CHUYỂN ĐỘNG: nội dung hiện dần khi cuộn tới */
.overview__rise { animation: overview-rise .7s cubic-bezier(.22, .61, .36, 1) both; animation-delay: var(--wait, 0s); }
.overview__rise.is-waiting { animation: none; opacity: 0; }
@keyframes overview-rise { from { opacity: 0; transform: translateY(18px); } }
@keyframes overview-bob { 50% { transform: translateY(-10px) rotate(8deg); } }
@keyframes overview-flow { to { stroke-dashoffset: -22; } }

@media (max-width: 1199px) {
  .overview__inner { padding-block: 64px; }
  .overview__path { height: 48px; }
  .overview__title { font-size: 48px; }
  .overview__heading { margin-bottom: 32px; }
  .overview__heading h2 { font-size: 32px; }
  .overview__cards { gap: 16px; }
  .overview__card { padding: 24px; }
  .overview__card h3 { font-size: 22px; }
  .overview__link { display: none; }
}
@media (max-width: 767px) {
  .overview__inner { padding-block: 48px; }
  .overview__path { height: 36px; }
  .overview__hero .overview__inner { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .overview__lead { gap: 16px; }
  .overview__title { font-size: 36px; }
  .overview__description { font-size: 16px; }
  .overview__cta { margin-top: 8px; }
  .overview__image-placeholder { min-height: 280px; }
  .overview__illustration > img { max-height: 440px; }
  .overview__shape--a { left: auto; right: 8%; top: 40px; }
  .overview__shape--b, .overview__shape--c { bottom: 12px; }
  .overview__heading { margin-bottom: 24px; }
  .overview__heading h2 { font-size: 28px; }
  .overview__cards { flex-direction: column; }
  .overview__card h3 { font-size: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .overview :is(.overview__rise, .overview__shape, .overview__path path, .overview__link path) { animation: none; }
}
@media print {
  .overview :is(.overview__rise, .overview__rise.is-waiting) { animation: none; opacity: 1; }
  .overview :is(.overview__hero, .overview__band) { overflow: visible; background: white; }
  .overview :is(.overview__hero, .overview__band, .overview__illustration)::before, .overview :is(.overview__hero, .overview__band)::after,
  .overview :is(.overview__cta, .overview__shape, .overview__path, .overview__link, .overview__icon, .overview__number, .overview__image-placeholder) { display: none; }
  .overview__inner { padding: 4mm 0; }
  .overview__hero .overview__inner { grid-template-columns: 2fr 1fr; gap: 8mm; }
  .overview__lead { gap: 3mm; }
  .overview__title { font-size: 25pt; }
  .overview__title em { color: var(--cnv-primary-dark); background: none; -webkit-text-fill-color: currentColor; }
  .overview__description { font-size: 11pt; }
  .overview__illustration > img { width: 30mm; filter: none; }
  .overview__heading { align-items: flex-start; gap: 2mm; margin-bottom: 4mm; text-align: left; break-after: avoid; }
  .overview__heading h2 { font-size: 18pt; }
  .overview__cards { display: block; }
  .overview__card { display: block; margin-bottom: 3mm; padding: 4mm; box-shadow: none; break-inside: avoid; }
  .overview__card h3 { font-size: 13pt; }
}
```

## 8. `overview-base.js`: chép nguyên văn

```js
// KHUNG CHUẨN TỔNG QUAN: nút Trải Nghiệm Giải Pháp và hiệu ứng hiện dần.
// Không sửa. Builder luôn thay bằng bản chuẩn khi nhập.
// Nút mở tab Mini App, tự ẩn khi proposal không có tab này.
const proposal = window.frameElement && window.parent.CNV_PROPOSAL;
if (proposal) {
  const cta = document.querySelector('[data-unit="hero-cta"]');
  cta.hidden = !proposal.sections.some(section => section.enabled && section.id === 'mini-app');
  if (!cta.hidden) {
    const target = new URL(window.parent.location.href);
    target.hash = 'mini-app';
    cta.href = target.href;
    cta.target = '_parent';
  }
}

// Ba phần dưới Hero: chờ người xem cuộn tới mới hiện dần.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('is-waiting');
      observer.unobserve(entry.target);
    }
  }, {threshold: .15});
  for (const item of document.querySelectorAll('.overview__band .overview__rise')) {
    item.classList.add('is-waiting');
    observer.observe(item);
  }
}
```

## 9. Trang mẫu `01-overview.html`

Chép cả trang, chỉ thay phần bên trong các thẻ có `data-slot`. Nội dung đang có là chữ mẫu, phải thay hết.

```html
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tổng quan đề xuất · CNV CDP</title>
  <link rel="stylesheet" href="overview-base.css">
  <link rel="stylesheet" href="overview.css">
</head>
<body>
  <main class="overview" id="mod-section-overview" data-module="section:overview" data-module-version="1.0.0" aria-label="Tổng quan đề xuất">
    <section class="overview__hero" aria-labelledby="overview-title">
      <svg class="overview__shape overview__shape--a" aria-hidden="true" width="26" height="26" viewBox="0 0 24 24"><path d="M12 3l10 18H2z" fill="var(--cnv-secondary)" opacity=".85"/></svg>
      <svg class="overview__shape overview__shape--b" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path d="M12 3l10 18H2z" fill="var(--cnv-primary)" opacity=".85"/></svg>
      <svg class="overview__shape overview__shape--c" aria-hidden="true" width="44" height="20" viewBox="0 0 44 20" fill="none"><path d="M2 12c5-10 8 8 13-1s8 7 13-2 9 3 14-2" stroke="var(--cnv-secondary)" stroke-width="3" stroke-linecap="round"/></svg>
      <div class="overview__inner">
        <div class="overview__lead">
          <p class="overview__kicker overview__rise">ĐỀ XUẤT GIẢI PHÁP DÀNH CHO</p>
          <p class="overview__customer overview__rise" style="--wait:.08s" data-slot="customer-name">[TÊN KHÁCH HÀNG]</p>
          <h1 class="overview__title overview__rise" style="--wait:.16s" id="overview-title" data-slot="hero-title">Biến mỗi giao dịch thành một <em>khách hàng thân thiết</em></h1>
          <p class="overview__description overview__rise" style="--wait:.24s" data-slot="hero-description">Một hệ sinh thái gồm Zalo Mini App, chương trình tích điểm và nền tảng dữ liệu khách hàng, kết nối với hệ thống bán hàng bạn đang dùng.</p>
          <a class="overview__cta overview__rise" style="--wait:.32s" data-unit="hero-cta" href="#mini-app" data-print-hide>Trải Nghiệm Giải Pháp <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
        </div>
        <figure class="overview__illustration overview__rise" style="--wait:.2s" data-slot="hero-image">
          <div class="overview__image-placeholder">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--cnv-primary-dark)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/></svg>
            <strong>Ảnh minh họa do AI tạo</strong>
            <span>Chủ đề theo từng proposal · WebP dưới 300 KB, giữ tỷ lệ gốc</span>
          </div>
        </figure>
      </div>
    </section>

    <section class="overview__band" aria-labelledby="current-state-heading" data-unit="block:current-state">
      <svg class="overview__path" aria-hidden="true" width="12" height="72" viewBox="0 0 12 72"><path d="M6 0v72"/></svg>
      <div class="overview__inner">
        <header class="overview__heading overview__rise">
          <span class="overview__number" aria-hidden="true">1</span>
          <p class="overview__kicker">BỐI CẢNH</p>
          <h2 id="current-state-heading">Hiện trạng</h2>
        </header>
        <div class="overview__content" data-slot="current-state">
          <div class="overview__cards">
            <article class="overview__card overview__rise" style="--wait:0.00s">
              <span class="overview__icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v10h16V10M3 10l2-6h14l2 6M9 20v-6h6v6"/></svg></span>
              <h3>Kênh bán hàng</h3>
              <p>Khách đang mua ở đâu, cửa hàng vận hành bằng công cụ nào.</p>
            </article>
            <svg class="overview__link" aria-hidden="true" width="40" height="12" viewBox="0 0 40 12"><path d="M0 6h40"/></svg>
            <article class="overview__card overview__rise" style="--wait:0.12s">
              <span class="overview__icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="4"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 5a3.5 3.5 0 0 1 0 6.5M18 14.5c2.5.6 4 2.5 4 5.5"/></svg></span>
              <h3>Dữ liệu khách hàng</h3>
              <p>Thông tin khách đang lưu ở đâu, đã dùng được vào việc gì.</p>
            </article>
            <svg class="overview__link" aria-hidden="true" width="40" height="12" viewBox="0 0 40 12"><path d="M0 6h40"/></svg>
            <article class="overview__card overview__rise" style="--wait:0.24s">
              <span class="overview__icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 2.5 20h19zM12 10v4M12 17v.1"/></svg></span>
              <h3>Điểm nghẽn</h3>
              <p>Vấn đề đã ghi nhận cùng khách và ảnh hưởng đến kinh doanh.</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="overview__band overview__band--goals" aria-labelledby="goals-heading" data-unit="block:goals">
      <svg class="overview__path" aria-hidden="true" width="12" height="72" viewBox="0 0 12 72"><path d="M6 0v72"/></svg>
      <div class="overview__inner">
        <header class="overview__heading overview__rise">
          <span class="overview__number" aria-hidden="true">2</span>
          <p class="overview__kicker">ĐÍCH ĐẾN</p>
          <h2 id="goals-heading">Mục tiêu</h2>
        </header>
        <div class="overview__content" data-slot="goals">
          <div class="overview__cards">
            <article class="overview__card overview__rise" style="--wait:0.00s">
              <span class="overview__icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg></span>
              <h3>Kết quả mong muốn</h3>
              <p>Điều khách muốn thay đổi sau khi triển khai.</p>
            </article>
            <svg class="overview__link" aria-hidden="true" width="40" height="12" viewBox="0 0 40 12"><path d="M0 6h40"/></svg>
            <article class="overview__card overview__rise" style="--wait:0.12s">
              <span class="overview__icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V4M4 20h16M8 16v-4M13 16V8M18 16v-6"/></svg></span>
              <h3>Chỉ số theo dõi</h3>
              <p>Cách đo kết quả, chỉ ghi con số đã thống nhất.</p>
            </article>
            <svg class="overview__link" aria-hidden="true" width="40" height="12" viewBox="0 0 40 12"><path d="M0 6h40"/></svg>
            <article class="overview__card overview__rise" style="--wait:0.24s">
              <span class="overview__icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span>
              <h3>Thời điểm cần đạt</h3>
              <p>Các mốc quan trọng khách đã đặt ra.</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="overview__band overview__band--solution" aria-labelledby="proposed-solution-heading" data-unit="block:proposed-solution">
      <svg class="overview__path" aria-hidden="true" width="12" height="72" viewBox="0 0 12 72"><path d="M6 0v72"/></svg>
      <div class="overview__inner">
        <header class="overview__heading overview__rise">
          <span class="overview__number" aria-hidden="true">3</span>
          <p class="overview__kicker">HƯỚNG ĐI</p>
          <h2 id="proposed-solution-heading">Giải pháp đề xuất</h2>
        </header>
        <div class="overview__content" data-slot="proposed-solution">
          <div class="overview__cards">
            <article class="overview__card overview__rise" style="--wait:0.00s">
              <span class="overview__icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/></svg></span>
              <h3>Cấu phần thứ nhất</h3>
              <p>Tên cấu phần được chọn và vấn đề mà nó giải quyết.</p>
            </article>
            <svg class="overview__link" aria-hidden="true" width="40" height="12" viewBox="0 0 40 12"><path d="M0 6h40"/></svg>
            <article class="overview__card overview__rise" style="--wait:0.12s">
              <span class="overview__icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8C7 8 5 6 6 4s5-2 6 4c1-6 5-6 6-4s-1 4-6 4z"/></svg></span>
              <h3>Cấu phần thứ hai</h3>
              <p>Cách cấu phần này phối hợp với phần trước.</p>
            </article>
            <svg class="overview__link" aria-hidden="true" width="40" height="12" viewBox="0 0 40 12"><path d="M0 6h40"/></svg>
            <article class="overview__card overview__rise" style="--wait:0.24s">
              <span class="overview__icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7H6a5 5 0 0 0 0 10h3M15 7h3a5 5 0 0 1 0 10h-3M8 12h8"/></svg></span>
              <h3>Cấu phần thứ ba</h3>
              <p>Mối liên hệ với mục tiêu đã nêu ở trên.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  </main>
  <script src="overview-base.js"></script>
</body>
</html>
```

## 10. Khi giao

Giao cả thư mục kèm ba dòng: phần nào tự giả định, điều gì **Cần xác nhận** với khách, đã xem thử ở cỡ màn hình nào.
