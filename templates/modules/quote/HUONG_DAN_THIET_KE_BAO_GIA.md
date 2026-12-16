# Hướng dẫn dựng Báo giá S07 cho Proposal Builder

> **Cập nhật 2026-12-16:** Báo giá là **khung cố định, không nhập bằng thư mục**, làm ở bước 6 của `docs/specs/proposal-builder-v2.md`. Đã bỏ bản in, `metadata.json`, `printSrc`, `simulation`, Lưu nháp và `master/features/`. Phần nào bên dưới còn nhắc tới những thứ này thì theo đề bài đó.

Dùng khi tái tạo `design/s07-quote/`, làm báo giá theo khách hoặc tích hợp bước Báo giá vào Proposal Builder. Mục tiêu: giữ hình thức của S07, lấy giá từ thư viện và dùng cùng dữ liệu cho Preview, Build và bản in.

Tài liệu này mô tả việc cần triển khai; chưa phải section hay tính năng báo giá đã chạy. Ngày đối chiếu code: **15/12/2026**. Section 07 thuộc P3, mục 3.4 của ROADMAP.

## 1. Đọc nguồn và xác định đầu ra

| Nguồn | Dùng để quyết định |
|---|---|
| `design/s07-quote/S07Quote.dc.html` | Bố cục, màu, cỡ chữ, bảng và ô điều khoản |
| `design/tokens/Tokens.dc.html`, `master/tokens.css` | Visual token chung; font cục bộ qua `master/visual/fonts.css` |
| `ROADMAP.md`, `docs/06_TECHNICAL_SPEC.md` mục 6 | Quy tắc báo giá và ưu đãi tháng đã duyệt |
| `library/pricing/README.md`, `price-library.md` và xlsx trong cùng thư mục | Giá, cấp gói, chu kỳ phí, điều kiện và nguồn đối chiếu |
| `templates/plan.md` mục 8 | Phạm vi ngân sách, ngày báo giá, hiệu lực và đơn vị tiền |
| `proposal-builder/proposals.cjs`, `builder.js`, `server.js` | Tự lưu, xem trước và xuất thực tế |
| `master/master.js`, `master/section.js` | Khung, số section, tên và logo khách |

Đọc các đường dẫn trên từ gốc repo. Nếu dựng ngoài repo, gửi kèm HTML thiết kế, token, nguồn giá và hướng dẫn này. Thiếu nguồn thì ghi rõ phần chưa đối chiếu được.

Chọn nhánh theo yêu cầu:

- **Chỉ làm mẫu xem duyệt:** đặt HTML/CSS trong `design/s07-quote/`, ghi rõ dữ liệu mô phỏng; giao ảnh desktop/mobile. Chưa tuyên bố đã tích hợp Builder.
- **Làm section dùng trong Builder:** giao package ở mục 5, thực hiện cả luồng dữ liệu mục 6 và kiểm tra mục 8. Nhập được HTML chỉ là một bước của tích hợp.

## 2. Bố cục cần tái tạo

Giữ thứ tự và tính chất trang báo giá sáng, gọn của mẫu:

1. **Đầu section căn giữa:** nhãn số thứ tự + “BÁO GIÁ”; tiêu đề “Báo giá cho [tên khách]”; mô tả phạm vi tối đa 680px. Khoảng cách trong cụm 12px, dưới cụm 48px ở desktop. Dùng tên khách thật từ proposal, không để placeholder khi giao.
2. **Thông tin báo giá:** ngày báo giá, thời hạn hiệu lực đã xác nhận, đơn vị tiền và chu kỳ áp dụng. Đây là phần bổ sung nghiệp vụ từ plan, đặt gọn trước bảng, không tạo hero mới.
3. **Bảng 5 cột:** Hạng mục / Phạm vi / Số lượng / Đơn giá / Thành tiền. Tỷ lệ desktop 26 / 34 / 10 / 15 / 15%. Hai cột đầu căn trái; số và tiền căn phải. Tên hạng mục đậm 600; phạm vi dùng màu body. Ô đệm 16px 20px, đường phân cách 1px.
4. **Dòng tổng:** nền hồng nhạt, nhãn và giá màu primary dark, đệm 20px, nhãn 16/700, số tổng 18/700. Khi có giảm giá hoặc phí khác, tách dòng tạm tính/điều chỉnh để người đọc kiểm lại được.
5. **Ưu đãi tháng:** bổ sung theo TS mục 6, luôn có; trình bày sau bảng bằng một khối cùng hệ card. Tên tháng lấy từ ngày báo giá đã lưu. Giá trị quà tặng tách khỏi tiền phải trả.
6. **Điều khoản:** cách bảng/khối trước 24px; nền tím nhạt, viền mảnh, bo 16px, đệm 20px 24px. Ghi thanh toán, hiệu lực, gia hạn, phí chưa bao gồm và điều kiện liên quan theo nguồn đã xác nhận.

Các dòng Mini App, Loyalty, POS, CDP, CRM trong mẫu là gợi ý nội dung. Chỉ hiện hạng mục thuộc phạm vi đề xuất và được chọn báo giá; một section có thể có nhiều dòng phí. Tổng quan, ảnh demo, luồng minh họa hoặc một thẻ automation không tự trở thành dòng thu tiền. Phí chung/quà tặng phải được giải thích rõ theo gói.

## 3. Ánh xạ visual token

Nạp token bằng `<link>` trong HTML; CSS section chỉ dùng `var(...)`. Khi token thay đổi, dùng giá trị từ Master thay vì sao lại bảng màu riêng.

| Thành phần | Token / thông số đối chiếu |
|---|---|
| Font | `--cnv-font-family`, Be Vietnam Pro cục bộ |
| Nền section | `--cnv-gradient-light` |
| Container | `--cnv-max-width` 1440px; box-sizing border-box |
| Lề ngang | `--cnv-page-padding`: 48 / 24 / 16px |
| Đệm dọc | `--cnv-section-space`: 96 / 64 / 48px |
| Tiêu đề | `--cnv-text-section` 40px/700/1.2, letter-spacing −.02em; đề xuất mobile 28px |
| Eyebrow | `--cnv-text-eyebrow` 12px/600, letter-spacing .12em; `--cnv-primary-dark` |
| Mô tả | `--cnv-text-body` 16px/400/1.6; `--cnv-body` |
| Bảng | Nền `--cnv-white`, viền `--cnv-border`, bo `--cnv-radius-card` 16px |
| Đầu cột | Nền `--cnv-soft-grey`, chữ `--cnv-body`, 13px/600, letter-spacing .06em |
| Nội dung bảng | Mẫu dùng 15px/1.5; triển khai thống nhất body token 16px, ghi nhận khác biệt này khi so ảnh |
| Dòng tổng | `--cnv-soft-pink`, chữ `--cnv-primary-dark` |
| Điều khoản | `--cnv-soft-violet`, chữ `--cnv-body`; dùng body 16px thay 15px của export |
| Khoảng cách khối | `--cnv-gap` 24px |

S07 gốc dùng tiêu đề một màu, nền gradient và bảng phẳng. Giữ cách thể hiện này; chỉ thêm grid, quầng sáng, chữ gradient hoặc trang trí chuyển động khi có yêu cầu sửa thiết kế. Bộ token cho phép dùng họa tiết, không bắt mọi section dùng tất cả.

Mẫu hiện dần lên 18px trong .7s với `cubic-bezier(.22,.61,.36,1)`; bản triển khai lấy `--cnv-motion-rise-*` và stagger chung `.08s` (export dùng trễ .1/.2s). Nội dung luôn đọc được khi JS tắt. Giảm chuyển động và bản in tắt animation/transition, khôi phục opacity/transform.

**Responsive cần bổ sung:** export chỉ có artboard desktop, chưa quy định mobile. Đề xuất giữ bảng có ngữ nghĩa trong vùng cuộn ngang riêng có nhãn và focus bàn phím; không để cả trang tràn ngang. Giữ tổng phải trả dễ thấy ngoài vùng cuộn nếu cần, cùng một giá trị nguồn. Điều khoản và ưu đãi xếp dọc; tên dài được xuống dòng; số tiền không bị cắt. Đây là phương án cần xem qua ảnh 390px, không phải thiết kế mobile đã được duyệt. Bản in phải dàn đủ cột trong trang, không dùng vùng cuộn.

## 4. Giá và nguyên tắc tính

`price-library.md` đang là bản nháp rút từ xlsx. Đối chiếu file gốc khi có giá chưa rõ, dấu `?`, khoảng giá hoặc ghi chú mâu thuẫn. Ghi “Cần xác nhận” cho phần thiếu; giá thiếu khác với giá 0đ. Không tự chốt tổng cuối cùng khi còn dòng chưa xác định.

- Mỗi lựa chọn phải xác định đúng sản phẩm, biến thể, cấp gói, số lượng, đơn vị tính và chu kỳ phí. Mã use case đơn lẻ chưa đủ xác định một giá: cùng mã có nhiều biến thể.
- Thành tiền = số lượng hợp lệ × đơn giá cho cùng đơn vị/chu kỳ. Tiền VND tính bằng số nguyên, định dạng `vi-VN` khi hiển thị; không dùng chuỗi đã có dấu chấm để tính.
- Tách năm đầu, gia hạn, phí một lần và phí theo lượng dùng. Chỉ cộng các khoản thuộc kỳ đang báo; phí phát sinh chưa có lượng dùng đưa vào ghi chú, không mặc định thành 0đ.
- Combo tính theo giá combo đã xác nhận hoặc cách cộng từng thành phần tương ứng; tránh cộng lại các sản phẩm đã nằm trong combo. Tương tự, Loyalty có thể đã nằm trong gói Mini App, CRM có thể chưa có dòng giá riêng: không lấy giá CDP thay CRM.
- Ưu đãi tháng là gói quà mặc định. Giá trị quà không tự là giảm trừ tiền phải trả. Đối chiếu cách trình bày Loyalty Hub cộng rồi trừ ưu đãi trong thư viện để tránh khấu trừ hai lần.
- Tiêu đề dùng “Chương trình ưu đãi tháng M/YYYY” theo **ngày báo giá được lưu**. Mở lại hoặc Build vào tháng khác vẫn giữ tháng cũ; chỉ đổi khi người dùng sửa ngày báo giá. Lưu ngày như ngày lịch để tránh lệch tháng do múi giờ.
- Điều kiện của từng quà phải hiện cùng quà: ví dụ “Mua 2 năm tặng thêm 1 năm” không áp dụng vô điều kiện cho hợp đồng một năm. Tổng giá trị quà chỉ dùng khi đúng cấu hình trong nguồn.
- VAT, tiến độ thanh toán, hiệu lực và mức giảm riêng phải có căn cứ đã xác nhận. Không tự điền một tỷ lệ thuế, số ngày hiệu lực hay điều kiện thương mại mới.

## 5. Gói section và quy tắc code

```text
quote-ten-goi/
├── index.html       HTML hoàn chỉnh cho màn hình
├── quote.css        Style có scope
├── quote.js         Chỉ khi có tương tác cần thiết
├── print.html       Báo giá tĩnh, đủ nội dung
└── print.css        Style bản in có scope
```

HTML5/CSS/Vanilla JS; tự dựng từ thiết kế, dùng font chung của Master. File `support.js`, React/vendor và `<x-dc>` thuộc công cụ export, không đưa vào package.

Phần đầu HTML dùng:

```html
<link rel="stylesheet" href="../../../master/tokens.css">
<link rel="stylesheet" href="quote.css">
```

Root `.quote` với class `.quote__*`, ID `quote-*`, keyframe `quote-rise`; bản in dùng root riêng `.quote-print`. Scope toàn bộ selector, cả reset và selector trong media query, để không làm đổi section khác khi ghép bản in. JS khởi tạo từ root, dùng `textContent` hoặc escape dữ liệu trước khi dựng HTML.

Nhãn số dùng `<span data-section-number></span>BÁO GIÁ`; Master tự điền số theo thứ tự đã bật, không cố định “07”. Tên khách dùng `<span data-slot="customer-name"></span>`. Bảng có caption/nhãn truy cập, `thead`, `tbody`, `tfoot`, `th scope="col"` và `th scope="row"`. Giữ heading đúng cấp và thứ tự đọc; nút nếu có vùng bấm tối thiểu 44px.

Đường token trên đúng ở `library/sections/<slug>/`. Build viết lại đường token trong HTML; không `@import` token từ CSS. CSS/JS/tài nguyên còn lại nằm tương đối trong package, không trỏ tới `design/`, localhost hay đường máy cá nhân.

Import giao diện hiện tại tạo `metadata.json` cho generic Section, giới hạn 2.000 file/40 MB, trạng thái `draft`, `simulation:true`; ID sinh từ tên và không nhập đè package đã tồn tại. TS hướng đến `module.json` nhưng code chưa chuyển: đọc lại importer khi triển khai, dùng một hợp đồng đang chạy. Với package mới chọn tên chưa trùng; cập nhật trực tiếp package đã có thì giữ ID theo quy trình thư viện.

## 6. Nối dữ liệu với Builder — phần cần triển khai

**Khoảng trống hiện tại:** chưa có section báo giá trong thư viện; Builder chưa có bước chọn giá, hợp đồng dữ liệu báo giá hay cơ chế truyền giá vào iframe. `section-slots.js` chỉ điền số/tên/logo. `build-proposal.cjs` tạo `proposal.json` từ danh sách trường định sẵn và không giữ trường báo giá tự thêm. Vì vậy package HTML đơn lẻ chưa thực hiện được tính giá theo lựa chọn.

Khi yêu cầu tích hợp, làm theo thứ tự:

1. **Chốt hợp đồng dữ liệu trong hệ thống hiện có.** Bổ sung dữ liệu báo giá vào `proposal.json` theo TS, không tạo schema khách song song. Cần lưu ngày báo giá, hiệu lực đã xác nhận, tiền tệ, các dòng đã chọn, số lượng, chu kỳ, nguồn giá/cấp gói và điều kiện ưu đãi. Tên trường cụ thể được quyết định cùng code; hướng dẫn này không giả định một API sẵn có.
2. **Chọn giá từ thư viện.** Bộ dữ liệu máy đọc được nếu cần được sinh/đối chiếu trong `library/pricing/`, không là bảng giá gõ tay thứ hai. Lưu dấu vết phiên bản nguồn và giá tại thời điểm chốt để mở lại báo giá cũ không tự đổi theo thư viện mới. Cập nhật bảng giá phải là thao tác rõ ràng.
3. **Bổ sung bước Báo giá trong Builder.** Chọn hạng mục, cấp gói, lượng và ngày; giải thích phạm vi đã gồm trong combo. Khi tắt section liên quan, cảnh báo và yêu cầu xử lý dòng phí còn lại; không âm thầm đổi báo giá đã chốt. Bật lại không tạo dòng trùng.
4. **Lưu/mở lại và kiểm tra.** Đảm bảo dữ liệu đi qua thao tác lưu, nhập, Preview và Build; bổ sung kiểm tra số lượng, giá thiếu, phạm vi, ngày và tổng. Phía Build xác minh lại dữ liệu/nguồn và tính tổng bằng cùng quy tắc, không chỉ tin tổng từ giao diện.
5. **Render cùng một dữ liệu.** Preview dùng dữ liệu bản nháp hiện tại; Build đóng gói đúng dữ liệu đã lưu. Ưu tiên một hàm render/tính dùng chung tạo HTML màn hình và bản in tĩnh. Nối vào đường Preview và Build thực tế; nếu cần bổ sung cầu nối iframe, triển khai và kiểm tra nó thay vì giả định section tự đọc được proposal cha. Output chạy khi tách khỏi repo, không fetch thư viện giá gốc.
6. **Đăng ký section.** Chọn đúng package/version trong `sections`, có `enabled`, `label`, `src`, `printSrc` theo hợp đồng hiện hành. Module dùng chung chứa khung; dữ liệu báo giá nằm theo proposal, không ghi đè giá khách vào package shared.

Nếu chỉ được giao làm thiết kế, dừng ở mẫu có dữ liệu mô phỏng và mô tả rõ sáu phần tích hợp chưa triển khai. Nếu được giao tích hợp, hoàn thành các phần trên trước khi báo tính năng chạy được.

## 7. Bản in

`print.html` chứa sẵn tất cả dòng phí được chọn, kỳ tính, tổng, ưu đãi và điều khoản của báo giá đó; đọc được khi tắt JS. Engine PDF ghép HTML và bỏ script nên fetch/JS trong file in không thể là điều kiện để xuất hiện giá.

Trong CSS bản in: dùng token, bỏ animation/nút thao tác/vùng cuộn, cho bảng vừa khổ trang; lặp `thead` khi phân trang, giữ dòng ngắn và cụm tổng cùng nhau. Cho phép bảng dài qua nhiều trang, không ép cả section vào một khối `break-inside:avoid`. Kiểm trường hợp phạm vi dài và nhiều add-on.

**Giới hạn hiện tại:** `master/features/pdf.js` đang vô hiệu hóa nút PDF cho Preview/output tạo từ Builder. Phân biệt “đã kiểm tra bản in tĩnh” với “đã xuất PDF qua Builder”. Hoàn thiện PDF là P3.5; không báo đã hỗ trợ chỉ vì có `print.html`.

## 8. Nghiệm thu và bàn giao

| Kiểm tra | Điều kiện đạt |
|---|---|
| Visual | Chụp và xem ảnh thật 1440px, 390px đặt cạnh `design/s07-quote/`; kiểm thêm 820px; font đã tải, không tràn ngang trang |
| Token | Đúng nền gradient, bảng 5 cột, viền/bo, tổng hồng, điều khoản tím; ghi rõ điều chỉnh typography/mobile so với export |
| Dữ liệu | Chỉ có dòng thuộc phạm vi, đủ cấp gói/chu kỳ/nguồn; thiếu giá hiện “Cần xác nhận”; tổng có thể đối chiếu từng dòng |
| Phép tính | Kiểm combo không cộng trùng, phí một lần không đi vào gia hạn, lượng dùng chưa biết không thành 0đ; tổng trước/sau giảm đúng |
| Ưu đãi | Ngày 15/12/2026 ra tháng 12/2026; mở lại trong tháng khác vẫn giữ; sửa sang 01/01/2027 ra tháng 1/2027 |
| Lưu và Build | Lưu → mở lại giữ nguyên; Preview và output cùng giá/phạm vi/ngày; chỉnh dữ liệu tổng ở client không qua được kiểm tra Build |
| Package | Import → chọn section → Preview → Build bằng mã thử; mở output độc lập qua HTTP, đủ font/CSS/JS, không lỗi console |
| Master | Đổi thứ tự section thì số đúng; tên khách dài xuống dòng; đổi tab rồi trở lại không mất dữ liệu hoặc sai chiều cao iframe |
| Bản in | Tắt JS vẫn đủ dữ liệu; đủ cột và tổng; nhiều dòng phân trang được; không ghi đã thử PDF Builder khi nút còn bị chặn |

Với thay đổi logic giá/lưu/Build, thêm kiểm tra hồi quy có ý nghĩa cho phép tính, chuyển tháng và giữ dữ liệu cũ. Sau tích hợp chạy `node --test tools/` và `node scripts/validate-library.mjs`; ghi riêng lỗi có sẵn nếu gặp. Validator không thay thế kiểm visual và kiểm giá.

Bàn giao gồm đường dẫn package hoặc mẫu, ảnh kiểm, nguồn giá, phần cần xác nhận và kết quả thực tế từng bước. Chỉ ghi “khớp hợp đồng code” nếu mới đối chiếu nguồn; chỉ ghi “tích hợp Builder” sau khi thử đường đi thật. Trạng thái duyệt theo quy trình thư viện; Build gửi khách yêu cầu package `approved`.
