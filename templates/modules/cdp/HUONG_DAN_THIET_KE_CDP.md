# Hướng dẫn AI dựng section CDP cho Proposal Builder · 1.0

Áp dụng khi cần tạo lại bản `design/s05-cdp/cdp-proposal-layout.html`, chỉnh nội dung của mẫu này hoặc chuyển nó thành gói Section nhập vào Proposal Builder. Kết quả cần giữ đúng visual đã thiết kế và chạy được cả trong Preview lẫn thư mục Build.

## 1. Đầu vào và nguồn chuẩn

Đọc theo thứ tự:

1. Yêu cầu mới nhất của người dùng: tính năng, nhóm mục tiêu, nội dung và ảnh cần dùng.
2. Bản thiết kế: `design/s05-cdp/cdp-proposal-layout.html`, `cdp-proposal-layout.css`, thư mục `assets/` bên cạnh. Đây là nguồn bố cục và tương tác của bản này; ảnh `preview-*.png` dùng đối chiếu, không dùng làm nền trang.
3. Token: `master/tokens.css`; nguồn visual là `design/tokens/Tokens.dc.html`. `docs/SECTION_05_CDP.md` quy định nội dung và phạm vi section.
4. Hợp đồng chạy thực tế: `proposal-builder/import-library.cjs`, `build-proposal.cjs`, `master/features/sections.js`, `section-slots.js`, `pdf.js`, `library/sections/_shared/dialog.js`.

Nếu AI làm ngoài repo, gửi kèm hướng dẫn này, HTML/CSS thiết kế, assets và `master/tokens.css`. Để tích hợp/phóng to ảnh còn cần quyền truy cập repo hoặc bản sao helper `dialog.js` để đọc hợp đồng. Thiếu file tham chiếu thì nêu rõ phần chưa đối chiếu được; không tuyên bố khớp chính xác chỉ từ mô tả chữ.

**Trạng thái hiện tại:** bản trong `design/` là mockup xem duyệt, chưa được nhập thành section mới. Code mẫu có CSS toàn cục, số 05 viết sẵn, đường token `../../master/`, script inline và `showModal()` trực tiếp; cần chuyển theo mục 4–7 trước khi nhập Builder. Không chép nguyên file thiết kế sang thư viện rồi báo đã tích hợp.

Builder hiện nhận `metadata.json`. TS-0.2 dự kiến chuyển sang `module.json`, nhưng importer/engine chưa thực hiện. Khi code thay đổi, đọc lại hợp đồng thực tế và cập nhật hướng dẫn này cùng thay đổi đó.

## 2. Quy trình thực hiện

1. Xác định đầu ra: chỉ sửa bản thiết kế hay giao gói Section. Với yêu cầu “dùng trong Builder”, thực hiện đủ gói ở mục 4.
2. Liệt kê nội dung/ảnh được giữ, thay hoặc thêm. Nếu người dùng chỉ yêu cầu tái tạo mẫu, giữ nguyên phạm vi và bố cục ở mục 3; không cần hỏi lại những gì mẫu đã có.
3. Viết HTML/CSS/JS độc lập, dùng token chung và tài nguyên cục bộ; bản in viết sẵn nội dung.
4. Kiểm tra visual và tương tác ở 1440, 820, 390px. Xong khi không tràn ngang, chữ đọc được, mọi ảnh/phóng to/tab hoạt động và ảnh chụp đã được xem lại.
5. Kiểm tra import → Preview → Build theo mục 8. Chỉ ghi “tương thích Builder” sau khi đã thử đường đi này; nếu chỉ so code, ghi “đã đối chiếu hợp đồng, chưa thử import/Build”.

## 3. Bố cục và nội dung của mẫu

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

## 4. Gói giao để nhập Builder

```text
cdp-ten-goi/
├── index.html       HTML hoàn chỉnh cho màn hình
├── cdp.css          CSS riêng, có scope
├── cdp.js           JavaScript tương tác
├── print.html       HTML hoàn chỉnh, nội dung tĩnh
├── print.css        CSS riêng bản in, có scope
└── assets/
    ├── sources.json URL nguồn và ghi chú cho từng ảnh
    └── ...          toàn bộ ảnh được HTML hoặc JavaScript sử dụng
```

Nhập qua giao diện Builder thì **Builder tạo `metadata.json`**; không cần AI tự tạo manifest. File ảnh và tên file nên dùng chữ thường không dấu, số, dấu gạch ngang. Tối đa 2.000 file và 40 MB theo importer hiện tại. Không giao `node_modules`, cache, symlink, file font/vendor hay ảnh preview không được dùng.

Nếu cập nhật trực tiếp package `library/sections/cdp/` theo yêu cầu, giữ ID `cdp`, điều chỉnh version/entry/assets theo nội dung mới và để `draft` hoặc `review` đến khi người dùng duyệt. Không tạo package thứ hai trùng ID. Import hiện tại chỉ tạo mới, tên đã tồn tại sẽ bị từ chối; không coi đây là cơ chế cập nhật version.

### HTML chính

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
    <!-- Dựng đầy đủ các phần ở mục 3, không để placeholder khi giao. -->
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

Đường `../../../master/tokens.css` đúng khi package ở `library/sections/<slug>/`. Engine tự viết lại đường này trong HTML khi Build; **không đặt `@import` token trong CSS**. Dùng `../_shared/dialog.js` từ thư mục shared có thật. CSS/JS/ảnh còn lại đều tương đối bên trong package; không dùng đường máy cá nhân, localhost, `/assets/...` hoặc liên kết tới `design/`.

Importer chỉ cảnh báo tài nguyên HTTP(S), không bảo đảm nội dung vẫn chạy offline. Hợp đồng giao ở đây yêu cầu tải toàn bộ ảnh về package. Link nguồn dạng `<a>` được phép; tài nguyên hiển thị không phụ thuộc mạng. Importer chưa kiểm được đường ảnh nằm trong chuỗi JS; phải mở từng tab để thử.

## 5. Visual phải giữ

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

## 6. Quy tắc code và phóng to ảnh

- HTML5, CSS, Vanilla JavaScript; gói này không cần React, build step, `<x-dc>`, `support.js` hay vendor của file export thiết kế.
- Dùng `.cdp` làm root, class `.cdp__*`, ID `cdp-*`, keyframe `cdp-rise`, `cdp-flow`… Scope cả selector sau dấu phẩy, selector trong `@media`, SVG và dialog. Reset chỉ tác động root/dialog; tránh `*`, `body`, `svg`, `h1` toàn cục vì bản in có thể ghép vào trang cha.
- Khai báo token dùng chung ở Master; trong module chỉ tiêu thụ bằng `var(...)`. Phần tùy khách, nếu có, chỉ đổi nhóm `--client-*` ở mockup khách, không đổi nhận diện CNV.
- JS đặt trong IIFE, truy vấn từ root hoặc dialog riêng, dùng `addEventListener`, kiểm tra phần tử trước khi khởi tạo. Nội dung người dùng đưa vào dùng `textContent` hoặc escape trước khi tạo HTML.
- Tabs có `tablist/tab/tabpanel`, ID/`aria-controls`/`aria-labelledby` khớp; cập nhật `aria-selected` và roving `tabindex`; hỗ trợ phím mũi tên, Home, End. Màn nhỏ xếp/co nhãn, không thu chữ xuống dưới 12px để ép vừa.
- Ảnh có alt tiếng Việt, kích thước hoặc aspect ratio để tránh nhảy bố cục, `object-fit:contain`, không cắt mất nội dung. Ảnh dưới màn đầu được lazy-load; ảnh bản in tải ngay. Nút phóng to là button có nhãn.

**Phóng to trong Builder:** section chạy trong iframe tự tăng chiều cao. `dialog.showModal()` trực tiếp của mockup không đủ để bảo đảm overlay khớp màn hình thật. Dùng helper chung:

```js
// dialog.js được nạp trước cdp.js. Gán src/alt/title trước khi mở.
window.cnvOpenSectionDialog(dialog, trigger, () => {
  image.removeAttribute('src');
});
// Nút Đóng gọi dialog.close(); Escape dùng hành vi native của dialog.
```

Helper quản lý focus, khóa cuộn, vị trí iframe và đóng khi đổi section. Dialog có nút đóng 44px, `aria-labelledby`, giới hạn theo `dvh` và padding safe area. Thử cả mở HTML riêng và mở trong proposal; không tự tạo fullscreen của toàn section. Gói không gọi API production, ghi dữ liệu thật hoặc tự triển khai website.

## 7. Ảnh nguồn và bản in

Nguồn ảnh có sẵn tại `design/s05-cdp/assets/sources.json`; chép ảnh được dùng sang assets của package. Bốn ảnh chi tiết là:

| Tính năng | File | Nội dung đúng của ảnh |
| --- | --- | --- |
| Customer 360 | `feature-customer-360.png` | Customer Journey và khách rời từng chặng; không gọi đây là màn hình hồ sơ cá nhân |
| Automation | `feature-automation.png` | Hộp chọn hành động trong trình dựng chiến dịch |
| Tracking | `feature-tracking.png` | Tổng quan một website: sự kiện, phiên, lượt xem, click, nhận diện |
| Ads Audience | `feature-ads-audience.png` | Tệp quảng cáo, kênh, trạng thái và kết quả đồng bộ |

Ảnh `cnv-loyalty-care.png` là kịch bản ưu đãi/Follow OA, không phải Customer 360. Giữ tên mô tả đúng. Kiểm tra dữ liệu trên file media trước khi giao, ưu tiên ảnh demo đã công khai; thông tin cần ẩn phải xử lý trực tiếp trên file, không che bằng CSS. Ghi URL ảnh, URL trang nguồn, chức năng và ngày tải trong `sources.json`; link nguồn ở chú thích.

`print.html` chứa HTML tĩnh cho cả ba mục tiêu và bốn tính năng, đọc được khi JavaScript tắt. Dùng token và `print.css` scoped. Không phụ thuộc tab đang chọn hoặc nội dung được `innerHTML` dựng lúc chạy. Không có dialog/nút tương tác, reveal chờ, ảnh lazy-load hoặc chiều cao cố định cắt nội dung. Dùng `break-inside:avoid` cho khối ngắn; khối dài cho phép phân trang.

**Giới hạn hiện tại:** nút PDF trong Preview/output của Builder đang bị vô hiệu hóa bởi `master/features/pdf.js`. Vì vậy phân biệt “bản in tĩnh đã kiểm tra” với “xuất PDF qua Builder đã hỗ trợ”; không hứa chức năng thứ hai. Vẫn giao `print.html` hợp lệ vì engine yêu cầu `printSrc`.

## 8. Kiểm tra và nhập Builder

Thực hiện khi được yêu cầu tích hợp:

1. Mở **Thư viện → Import**, chọn **Section**, chọn toàn thư mục; HTML chính `index.html`, HTML bản in `print.html`. Chọn `shared` cho mẫu dùng chung hoặc `customer-specific` và tên khách cho bản riêng. Dùng tên chưa trùng khi tạo package mới.
2. Đọc warning; đặc biệt kiểm tra tất cả ảnh nạp từ JS. Nhập xong ở trạng thái `draft`, chưa phải nội dung đã duyệt.
3. Chọn section trong một proposal mô phỏng, mở Preview và Build ra một mã thử riêng. Chạy kiểm tra dưới đây trong **bản output**, không chỉ trong `design/`.
4. Khi package đã nằm trong thư viện, chạy `node scripts/validate-library.mjs`. Ghi rõ lỗi liên quan thay đổi và lỗi đã có từ trước nếu gặp; không coi validator xanh là đã kiểm tra visual.

Điều kiện hoàn thành:

- [ ] HTML/CSS/JS/ảnh tải thành công, không lỗi console; đường token/shared helper vẫn đúng sau Build.
- [ ] Font Be Vietnam Pro thật sự tải, kiểm tra computed style 40/16/12px ở desktop; mobile tiêu đề 28px và body 16px.
- [ ] 1440, 820, 390px không tràn ngang trang; ảnh nguyên tỷ lệ, chữ ngoài ảnh rõ, vùng bấm ≥44px.
- [ ] Cả ba tab đổi đúng ảnh/nội dung bằng chuột, cảm ứng và bàn phím; chuyển tab proposal rồi quay lại vẫn dùng được.
- [ ] Bốn ảnh tính năng đều mở/đóng phóng to; Escape hoạt động; focus và vị trí cuộn trở về đúng; overlay không kẹt trong iframe.
- [ ] Reveal không làm mất nội dung phía dưới iframe; giảm chuyển động có 0 animation chạy và không phần nào bị ẩn.
- [ ] `print.html` đủ nội dung khi tắt JS; không phụ thuộc trạng thái tab và không ảnh lỗi.
- [ ] Chụp và xem lại ảnh 1440px, 390px cạnh mẫu; ghi phần khác mẫu và lý do. Ảnh review đặt trong `design/s05-cdp/`, không đưa vào gói giao nếu không dùng hiển thị.

Khi bàn giao, đưa đường dẫn thư mục, link Preview/output nếu có, ảnh kiểm tra, phần đã thử/chưa thử và dữ liệu tự giả định. Chỉ chuyển sang `approved` khi người dùng đã duyệt; chỉ commit/push/deploy khi được yêu cầu.
