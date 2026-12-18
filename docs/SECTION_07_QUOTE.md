# SECTION 07 — TIẾN ĐỘ & BÁO GIÁ (`SEC-QUOTE`)

**Trạng thái:** module này **chưa có `module.json`/section thật trong `library/sections/`**. Bản khung cố định cũ đã code xong rồi bị dừng, code cũ nằm trong `archive/proposal-builder-quote-khung-co-dinh-2026-12-16/`. File này là guideline chờ sẵn, dùng ngay khi cần soạn Tiến độ & Báo giá cho một khách, và sẽ là nguồn `guideline` khai trong `module.json` một khi module được đưa vào thư viện chính thức.

> **Hướng tiếp theo (2026-12-17, ROADMAP quyết định 43–48):** cách viết tay ở file này là giải pháp **tạm**, dùng cho tới khi công cụ **Quote Builder** xong — xem `docs/specs/quote-builder-spec.md`. Quote Builder sẽ tự xuất ra đúng gói `index.html`/`quote.css` mô tả ở mục 1 dưới đây, dựa theo thư viện module giá thay vì soạn tay toàn trang. Hình thức (mục 2–6) và cách nạp Builder (mục 9) vẫn giữ nguyên.

> **Đổi hướng 2026-12-16 (ROADMAP quyết định 35).** Bản 1.0 mô tả một **khung cố định** (một bản HTML/CSS/JS dùng chung cho mọi khách, dữ liệu điền tay trong giao diện Builder, giá tự tính từ `library/pricing/price-items.json`). Phương án đó bị dừng vì lỗ hổng: không có chỗ nhập một "hạng mục báo riêng" (giá đàm phán ngoài bảng giá chuẩn) — mỗi dòng bắt buộc phải trỏ tới một mục có sẵn trong thư viện giá. Toàn bộ chi tiết, code cũ và hướng sửa nếu muốn quay lại: `docs/specs/bao-gia-tien-do-phuong-an-khung-co-dinh-2026-12-16.md`.
>
> **Từ bản 2.0, `SEC-QUOTE` là trang tự do**, nhập qua "Nhập module" giống **CRM, CDP, POS** — không còn là khung chuẩn kiểu Loyalty/Tổng quan. AI (hoặc người soạn) viết một trang HTML/CSS hoàn chỉnh, **điền cứng tiến độ và báo giá của đúng khách đó ngay lúc soạn**, không có công thức tính hay ô nhập trong Builder. Muốn sửa số liệu sau này thì sửa lại trang (sửa tay trong Builder hoặc nhập bản mới qua "Cập nhật bản mới"), không phải gõ vào một form.

Dùng khi làm Tiến độ & Báo giá cho một khách cụ thể trong Proposal Builder. Đầu ra là một thư mục nhập được qua "Nhập module". File này đủ để AI bên ngoài tạo package mà không cần xem source repo; các đường dẫn source ở mục cuối dành cho AI đang làm trong repo.

## 1. Kết quả cần giao và trình tự làm

```text
quote-ten-khach/
├── index.html       trang tương tác, tài liệu HTML hoàn chỉnh (Tiến độ + Báo giá trên cùng một trang)
├── quote.css        CSS riêng, mọi selector được giới hạn trong section
└── quote.js         chỉ khi có tab chuyển Tiến độ ⇄ Báo giá hoặc tương tác cần thiết khác
```

Một package chỉ có một section Tiến độ & Báo giá cho một khách; thứ tự section do proposal quyết định, không viết cứng số thứ tự.

Thực hiện theo thứ tự:

1. Đọc brief và `library/pricing/price-items.json` **tại thời điểm soạn** để lấy đúng giá, gói, chu kỳ cho khách này (mục 7). Đọc kế hoạch/tiến độ thực tế dự án để điền mốc, trạng thái, ngày (mục 8). Thiếu dữ liệu thì ghi "Cần xác nhận" ngay tại chỗ đó trong trang, không tự bịa số hay ngày.
2. Dựng bố cục theo mục 2–3: đầu trang, bảng báo giá, ưu đãi tháng, điều khoản, bảng tiến độ.
3. Áp dụng token, kiểu chữ và responsive ở mục 4–6.
4. Kiểm tra theo mục 9–10, sau đó nhập qua Builder.

Builder quản lý tên, mã module, phiên bản và trạng thái duyệt. AI thiết kế không tự tạo `module.json`; không tự sửa Builder, các section khác hay bộ token chung.

## 2. Nội dung và bố cục

Trang gồm hai phần, Báo giá trước, Tiến độ sau (hoặc 2 tab cùng một trang nếu khách có cả hai) — chọn cách trình bày phù hợp với brief, không bắt buộc đúng khuôn một mẫu:

### 2a. Báo giá

1. **Đầu section căn giữa:** nhãn số thứ tự + "BÁO GIÁ"; tiêu đề "Báo giá cho [tên khách]" — ghi tên khách thật, không để placeholder khi giao; mô tả phạm vi tối đa 680px.
2. **Thông tin báo giá:** ngày báo giá, thời hạn hiệu lực, đơn vị tiền, chu kỳ áp dụng — lấy từ brief đã xác nhận.
3. **Bảng hạng mục:** Hạng mục / Phạm vi / Số lượng / Đơn giá / Thành tiền. Tên hạng mục đậm, phạm vi dùng màu body; số và tiền căn phải.
4. **Dòng tổng:** nền hồng nhạt, nhãn và giá màu primary dark. Tách dòng tạm tính/điều chỉnh nếu có giảm giá hay phụ phí, để người đọc đối chiếu được từng dòng.
5. **Ưu đãi tháng:** luôn có (gói quà mặc định, xem `library/pricing/price-items.json` → `gift`), trình bày sau bảng; tên tháng lấy theo ngày báo giá của trang này. Giá trị quà tách riêng, không trừ vào tiền phải trả.
6. **Điều khoản:** thanh toán, hiệu lực, gia hạn, phí chưa bao gồm, theo brief đã xác nhận.

**Hạng mục báo riêng (không có trong thư viện giá):** vì trang này viết tay, được phép có dòng giá đàm phán riêng cho khách đó (tên hạng mục tự đặt, đơn giá tự ghi theo thực tế đã chốt với khách) — đây chính là điều mà phương án khung cố định trước đây không làm được. Khi có dòng như vậy, **ghi rõ trong trang** đây là giá riêng/đã thương lượng cho khách này (ví dụ một dòng ghi chú nhỏ cạnh hạng mục đó), để phân biệt với các dòng lấy đúng theo bảng giá chuẩn — tránh nhầm khi tư vấn viên đối chiếu lại sau.

### 2b. Tiến độ

Bảng hoặc danh sách mốc: tên mốc, trạng thái (Chưa làm / Đang làm / Chờ khách / Xong), ngày dự kiến, ngày xong, ghi chú. Nếu dự án theo timeline chuẩn 21 ngày (đăng ký template 3 ngày, dựng Mini App 5 ngày, hướng dẫn vận hành 12 ngày, bàn giao 1 ngày — xem `library/pricing/price-library.md` mục 8), dùng làm gợi ý mốc mặc định; sửa theo tiến độ thực tế của khách đó, không copy nguyên ngày mẫu. Trang là **tĩnh**: cập nhật tiến độ nghĩa là sửa lại trang này (sửa tay hoặc nhập bản mới) rồi Builder xuất lại; không có chỗ bấm cập nhật trạng thái ngay trên trang đã giao khách.

Màu trạng thái dùng token có sẵn: `--cnv-success` (Xong), `--cnv-info` (Đang làm), `--cnv-warning` (Chờ khách), `--cnv-soft-grey`/`--cnv-muted` (Chưa làm) — không tạo bảng màu riêng.

## 3. Cấu trúc HTML để ghép

`index.html` có `<!doctype html>`, `<html lang="vi">`, charset, viewport và `<body>`. Master Website chịu trách nhiệm menu toàn proposal, logo đầu trang và footer. Section có header nội dung của riêng nó.

Khung bắt đầu của `index.html`:

```html
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tiến độ &amp; Báo giá</title>
  <link rel="stylesheet" href="../../../master/tokens.css">
  <link rel="stylesheet" href="quote.css">
</head>
<body>
<main class="quote__root" id="mod-section-quote"
      data-module="section:quote" data-module-version="1.0.0">
  <div class="quote__container">
    <header class="quote__header">
      <p class="quote__eyebrow"><span data-section-number></span>BÁO GIÁ</p>
      <h1>Báo giá cho <span data-slot="customer-name">[TÊN KHÁCH HÀNG]</span></h1>
    </header>
    <!-- Bảng báo giá, ưu đãi tháng, điều khoản -->
  </div>
  <div class="quote__container">
    <header class="quote__header">
      <p class="quote__eyebrow">TIẾN ĐỘ</p>
      <h1>Tiến độ triển khai</h1>
    </header>
    <!-- Bảng tiến độ -->
  </div>
</main>
</body>
</html>
```

Nhãn số thứ tự chỉ cần một lần (`<span data-section-number></span>`) ở phần đầu tiên của trang; Master tự điền theo thứ tự đang bật, không viết cứng số. Tên khách dùng `<span data-slot="customer-name">Tên khách</span>`, ghi tên thật khi giao, không để placeholder. Có một H1 cho mỗi phần (Báo giá, Tiến độ); tiêu đề nhóm dùng H2. Bảng có `thead`, `tbody`, `tfoot`, `th scope="col"`.

## 4. Token, màu và font

**Package chỉ tham chiếu `../../../master/tokens.css`.** Master nạp Be Vietnam Pro và tự viết lại đường dẫn token khi Build. Không khai báo lại `:root`, font-face hay giá trị token trong module.

| Vai trò | Biến | Giá trị đối chiếu |
|---|---|---|
| Nhấn chính | `--cnv-primary` | `#E8365D` |
| Nhãn, số thứ tự | `--cnv-primary-dark` | `#C91E50` |
| Chữ tiêu đề | `--cnv-heading` | `#17192D` |
| Chữ nội dung | `--cnv-body` | `#475569` |
| Viền | `--cnv-border` | `#E5E7EB` |
| Nền sáng / bảng | `--cnv-white`, `--cnv-soft-grey` | `#FFFFFF`, `#F5F6FA` |
| Dòng tổng | `--cnv-soft-pink` | `#FFF3F7` |
| Điều khoản | `--cnv-soft-violet` | `#F3EFFF` |
| Trạng thái tiến độ | `--cnv-success`, `--cnv-warning`, `--cnv-info`, `--cnv-muted` | `#16A34A`, `#D97706`, `#2563EB`, `#64748B` |
| Bo góc card | `--cnv-radius-card` | 16px |

Font `'Be Vietnam Pro', Arial, sans-serif`; tiêu đề section 40/32/28px (desktop/tablet/mobile) weight 700; eyebrow 12px/600/letter-spacing .12em; body 16px/400/1.6.

## 5. CSS, bố cục và trang trí

- Class, ID dùng tiền tố `quote__` hoặc `quote-`. Mọi selector bắt đầu bằng `.quote__root`. Không dùng selector chung (`body`, `table`, `:root`, `*`) ở đầu CSS module.
- Container tối đa `var(--cnv-max-width)` 1440px; padding ngang `var(--cnv-page-padding)` 48/24/16px; padding trên/dưới 96/64/48px.
- Bảng: nền `--cnv-white`, viền `--cnv-border`, bo `--cnv-radius-card`; đầu cột nền `--cnv-soft-grey`. Mobile: bảng nằm trong vùng cuộn ngang riêng có nhãn và focus bàn phím, không để cả trang tràn ngang; tổng tiền và trạng thái tiến độ vẫn đọc được ngoài vùng cuộn nếu cần.
- Không đặt chiều cao toàn section theo viewport; Master tự đo chiều cao iframe.

```css
.quote__root { position:relative; color:var(--cnv-heading);
  font:400 16px/1.6 'Be Vietnam Pro',Arial,sans-serif; }
.quote__root, .quote__root *, .quote__root *::before,
.quote__root *::after { box-sizing:border-box; }
.quote__root .quote__container { width:100%; max-width:var(--cnv-max-width);
  margin-inline:auto; padding:96px var(--cnv-page-padding); }
.quote__root .quote__header { text-align:center; margin-bottom:48px; }
.quote__root .quote__eyebrow { margin:0; color:var(--cnv-primary-dark);
  font-size:12px; font-weight:600; letter-spacing:.12em; }
.quote__root .quote__header h1 { margin:12px auto; max-width:960px;
  font-size:40px; font-weight:700; line-height:1.2; letter-spacing:-.02em; }
@media(max-width:1199px) {
  .quote__root .quote__container { padding-block:64px; }
  .quote__root .quote__header h1 { font-size:32px; }
}
@media(max-width:767px) {
  .quote__root .quote__container { padding-block:48px; }
  .quote__root .quote__header h1 { font-size:28px; }
}
```

## 6. Animation

Hiện dần: trượt lên 18px, 0.7s, `cubic-bezier(.22,.61,.36,1)`, lệch nhau khoảng 0.08s nếu có nhiều khối. Nội dung mặc định đọc được khi JavaScript tắt; animation không đổi chiều cao bố cục. Tắt hoàn toàn khi `prefers-reduced-motion: reduce`.

## 7. Giá và nguyên tắc tính — bắt buộc đọc trước khi điền số

**Số liệu giá phải lấy đúng từ `library/pricing/price-items.json` tại thời điểm soạn trang này, không bịa, không nhớ lại từ proposal cũ.** Đối chiếu từng mục theo `id`, `price`, `unit`, `cycle`, `note`. Mục nào có `confirm: true` (giá chưa chắc, còn mâu thuẫn hoặc là một khoảng — xem `_meta.excluded` và `_meta.note` trong file) thì **ghi "Cần xác nhận" ngay trong trang**, không tự đoán một con số, không tự để trống coi như 0đ.

- Mỗi dòng phải xác định đúng sản phẩm, biến thể, cấp gói, số lượng, đơn vị tính và chu kỳ (năm đầu / gia hạn / một lần / theo lượng dùng). Thành tiền = số lượng × đơn giá cùng đơn vị/chu kỳ, tính bằng số nguyên VND, định dạng `vi-VN` khi hiển thị.
- **Hạng mục báo riêng cho khách này** (không có `id` tương ứng trong `price-items.json`, ví dụ giá đã thương lượng riêng): được phép viết thẳng vào trang vì đây là trang viết tay cho một khách cụ thể — không phải lỗ hổng như ở phương án khung cố định cũ (xem ghi chú đầu tài liệu). Ghi rõ trong trang đây là giá riêng, không lấy từ bảng giá chuẩn, để tư vấn viên đối chiếu lại dễ dàng.
- Tránh cộng trùng: Loyalty có thể đã nằm trong gói Mini App, CRM có thể chưa có dòng giá riêng — không lấy giá CDP thay CRM, không cộng lại các sản phẩm đã nằm trong combo.
- Ưu đãi tháng (`gift` trong `price-items.json`) là gói quà mặc định, giá trị không trừ vào tiền phải trả. Tiêu đề "Chương trình ưu đãi tháng M/YYYY" theo đúng ngày báo giá ghi trong trang này — soạn trang vào tháng khác không tự đổi số, vì số đã viết cứng; khi báo giá sang tháng mới, sửa lại trang.
- Điều kiện riêng của từng quà phải hiện cùng quà (ví dụ "Mua 2 năm tặng thêm 1 năm" không áp dụng cho hợp đồng một năm). VAT, tiến độ thanh toán, hiệu lực, mức giảm riêng phải có căn cứ đã xác nhận từ brief — không tự điền một tỷ lệ hay điều kiện thương mại mới.

## 8. Tiến độ

Không có công thức tính — người soạn điền theo tiến độ thực tế của đúng dự án đó, không copy nguyên timeline chuẩn làm ngày thật. Mỗi mốc: tên, trạng thái, ngày dự kiến, ngày xong (nếu đã xong), ghi chú ngắn nếu cần. Vì trang là tĩnh, ghi rõ ở đâu đó trong brief/bàn giao ngày cập nhật gần nhất của bảng tiến độ này, để người xuất proposal biết khi nào cần sửa lại trang.

## 9. Nhập Builder

1. Mở Proposal Builder, màn **Thư viện**, bấm **+ Nhập module**, chọn loại **Tiến độ & Báo giá**, chọn thư mục. Không cần chọn file HTML hay phạm vi khách.
2. Builder tự kiểm tra: đủ file, không tải gì từ mạng, không `fetch`, không `type="module"`, không đọc trang cha (`parent`, `frameElement`), có `<span data-section-number>`. Proposal mở bằng cách nhấp đúp từ ổ đĩa nên những thứ này sẽ không chạy. Có lỗi thì Builder liệt kê để sửa, chưa lưu gì.
3. Xem trước ở cỡ máy tính và điện thoại, khai báo tên, mô tả, thẻ rồi lưu. Builder tự cấp mã `SEC-QUOTE-<số>`, trạng thái Nháp. Bấm Duyệt thì mới dùng để xuất được.
4. Sửa số liệu cho đúng khách đó sau này: bấm **Mở file** trong proposal để sửa tay (ưu tiên khi chỉ đổi vài con số của riêng khách này), hoặc **Cập nhật bản mới** ở module trong thư viện nếu muốn thay cả trang bằng bản mới (mã giữ nguyên, phiên bản tăng).

Thư mục tối đa 2.000 file, 40 MB. Không có `print.html`/PDF (bỏ từ 2026-12-16, xem ROADMAP quyết định 29).

## 10. Nghiệm thu và bàn giao

| Nhóm kiểm tra | Điều kiện đạt |
|---|---|
| Giá | Mỗi dòng đối chiếu đúng `id`/giá/đơn vị/chu kỳ trong `library/pricing/price-items.json` tại thời điểm soạn; dòng `confirm: true` ghi "Cần xác nhận"; hạng mục báo riêng được ghi chú rõ là giá riêng cho khách |
| Tổng | Thành tiền từng dòng đúng số lượng × đơn giá; tổng cộng đối chiếu lại được bằng tay; ưu đãi tháng khớp ngày báo giá ghi trong trang |
| Tiến độ | Mốc, trạng thái, ngày đúng theo tiến độ thực tế của dự án, không phải ngày mẫu chưa chỉnh |
| Token/font | Font thật đã load; màu ngoài screenshot chỉ dùng token; không khai báo token riêng |
| Layout | Kiểm 1440, 820, 390px; bảng dài có vùng cuộn ngang riêng, không tràn cả trang; vùng bấm ≥44px nếu có tương tác |
| Builder | Nhập bằng luồng thật hoặc kiểm trong thư mục tạm; xem trước và bản xuất mở từ ổ đĩa đều chạy; đổi thứ tự section thì số đầu trang vẫn đúng |

Trong repo: có thể chạy `node scripts/validate-library.mjs` sau khi package đã được nhập thư viện — kiểm tra cấu trúc bổ sung, không thay thế kiểm giá hay kiểm visual. Lưu ảnh kiểm 1440px và 390px khi sửa giao diện. Bàn giao ngắn gọn: đường dẫn thư mục, hạng mục đã chọn, phần "Cần xác nhận" còn lại, kết quả kiểm thật. Không tự commit, push hay đánh dấu module đã duyệt.

## Nguồn chuẩn khi làm trong repo

- Giá: `library/pricing/price-items.json` (nguồn giá máy đọc được), `library/pricing/price-library.md` (bản nháp gốc, đối chiếu khi giá chưa rõ).
- Visual: `master/tokens.css`, `master/visual/fonts.css`.
- Quy trình nhập, luật chung cho section tự do: `proposal-builder/import-library.cjs` (hàm `checkSection`), `docs/specs/proposal-builder-v2.md` mục 1–3.
- Lịch sử phương án cũ (khung cố định) và lý do đổi: `docs/specs/bao-gia-tien-do-phuong-an-khung-co-dinh-2026-12-16.md`.
