# Proposal Builder v2 — luồng tính năng

Chốt với người dùng ngày 2026-12-16 (quyết định 22–33 trong `ROADMAP.md`). Code ở `proposal-builder/`. **Phiên mới: đọc mục 11 trước.** Đọc trước: `CLAUDE.md`, `docs/06_TECHNICAL_SPEC.md`, `design/`.

## 1. Module

| Loại | Gồm | Cách nhập |
|---|---|---|
| **Section** | Tổng quan | Nội dung do AI soạn, khung khóa |
| | Mini App | Trang hoàn chỉnh có `index.html`, Builder chỉ kiểm tra và giữ nguyên (`docs/MINIAPP_UPLOAD_SPEC.md`). Gói kiểu cũ `demo.js` + `client.css` vẫn nhận và ghép vào khung mẫu |
| | CRM, CDP, POS | Trang HTML theo file hướng dẫn của loại đó |
| | Tiến độ & Báo giá | Trang HTML theo file hướng dẫn của loại đó, giống CRM/CDP/POS. Tiến độ và báo giá viết cứng vào trang lúc soạn (giá đối chiếu `library/pricing/` tại thời điểm soạn), không có ô nhập hay công thức tính trong Builder |
| | Loyalty | Khung cố định có sẵn, không nhập. Chứa các luồng |
| **Element** | Luồng Loyalty (thuộc section Loyalty) | Thư mục luồng theo file hướng dẫn |

- **Tổng quan bắt buộc**, mỗi proposal một trang. Các section khác bật tắt tùy khách.
- Không giới hạn số section, được dùng nhiều section cùng loại (ví dụ hai trang CRM). Riêng Loyalty chỉ có một khung, chứa bao nhiêu luồng cũng được.
- POS và Tiến độ & Báo giá là section tùy chọn. Không chặn việc làm Builder.
- Không phân biệt module dùng chung hay riêng khách. Bỏ trường `scope` và `customer`.

**Quyết định 2026-12-16 (gộp Báo giá + Tiến độ):** Hai section tách riêng trong bản đầu của tài liệu này (`SEC-QUOTE`, `SEC-PROGRESS`) được gộp thành **một section duy nhất** `SEC-QUOTE`, tên "Tiến độ & Báo giá". Việc gộp giữ nguyên; vẫn là một section, một mã.

**Quyết định 2026-12-16, buổi tối (đổi cách nhập, ROADMAP quyết định 35):** Thử nghiệm đầu tiên làm `SEC-QUOTE` thành khung cố định — điền tay trong Builder, giá tự tính từ `library/pricing/`, giống Loyalty/Tổng quan — đã code xong rồi **bị dừng trong cùng ngày**: không có chỗ nhập "hạng mục báo riêng" (giá đàm phán ngoài bảng giá chuẩn), vì mỗi dòng bắt buộc trỏ tới một mục có sẵn trong thư viện giá. Từ quyết định này, `SEC-QUOTE` là **trang tự do**: AI soạn sẵn HTML/CSS bên ngoài, tiến độ và báo giá viết cứng vào trang lúc soạn (giá đối chiếu `library/pricing/` tại thời điểm soạn, không bịa), nhập qua "Nhập module" giống CRM/CDP/POS — không còn ô nhập hay công thức tính trong Builder. Lịch sử đầy đủ của phương án cũ và code đã lưu trữ: `docs/specs/bao-gia-tien-do-phuong-an-khung-co-dinh-2026-12-16.md`. Vẫn giữ nguyên là **một section duy nhất**, không tách lại thành hai loại.

## 2. Mã module

Dạng mã: `<SEC hoặc ELE>-<LOẠI>-<số thứ tự 3 chữ số>` (quyết định 31).

| Module | Mã đầu tiên |
|---|---|
| Tổng quan | `SEC-OVERVIEW-001` |
| Mini App | `SEC-MINIAPP-001` (bản mẫu đã gỡ); H2B Global dùng `SEC-MINIAPP-002` |
| Loyalty (khung) | `SEC-LOYALTY-001` |
| POS | `SEC-POS-001` |
| CDP | `SEC-CDP-001` |
| CRM | `SEC-CRM-001` |
| Tiến độ & Báo giá | `SEC-QUOTE-001` |
| Luồng Loyalty | `ELE-FLOW-001` |

- Máy tự cấp số kế tiếp trong từng loại, người dùng không gõ.
- Mã đã cấp không đổi, không dùng lại, kể cả khi module đã lưu trữ.
- Đổi tên, mô tả, thẻ thì mã giữ nguyên. Cập nhật bản mới chỉ tăng phiên bản.
- Mã không chứa tên khách, ngành hay tính năng. Những thông tin đó nằm ở tên và thẻ.
- **Mã và thẻ độc lập.** Thẻ chọn từ danh mục: section dùng `library/use-cases/catalog.md`, luồng dùng `library/use-cases/automation-tags.md`. Một luồng gắn nhiều thẻ. Tiền tố `LOY-` và `MES-` chỉ dùng cho thẻ.
- Module đang có được cấp mã một lần khi chuyển sang `module.json`. Ba thư mục luồng tên `LOY-001…` đến `LOY-003…` cũng chuyển sang `ELE-FLOW`.

## 3. Nhập module mới

1. Chọn loại, chọn thư mục.
2. Builder **tự kiểm tra**. Có lỗi thì liệt kê để chép gửi lại AI, không cho đi tiếp.
3. Xem trước ở cỡ máy tính và điện thoại. Lúc này **chưa lưu vào thư viện**.
4. Khai báo: tên, mô tả, thẻ. Mã tự có.
5. Lưu vào thư viện ở trạng thái **Nháp**. Nút **Duyệt** chuyển thành **Đã duyệt**.

**Cập nhật bản mới:** bấm ở module đang có, chọn thư mục mới, đi lại bước 2–3. Giữ nguyên mã, tăng phiên bản, trạng thái về Nháp. Giữ lại bản cũ.

## 4. Thư viện

- Hai ngăn: **Section** (chia theo loại) và **Element** (chia theo 8 nhóm hiển thị của luồng).
- Mỗi thẻ: ảnh nhỏ, tên, mã, phiên bản, thẻ tag, trạng thái, proposal đang dùng.
- Nút: Xem trước, Thêm vào proposal, Cập nhật bản mới, Duyệt, Lưu trữ. Có tìm kiếm và lọc theo thẻ.

## 5. Làm proposal

1. **Khởi tạo:** nhập tên khách hàng, logo, tên, email và Zalo của người tư vấn; logo hiện ở header, thông tin liên hệ hiện ở footer. Sau đó có thể thêm logo khách (kéo thả), hiện ở thanh menu.
2. **Lắp ghép:** Tổng quan có sẵn. Bật tắt section, kéo thả thứ tự, chọn luồng Loyalty. Tên tab mặc định theo loại, sửa riêng được, không phụ thuộc tên module.
3. **Dữ liệu:** Báo giá, Tiến độ nếu có bật.
4. **Xem trước toàn bộ** trong Master Layout, luôn ở bên phải, có nút đổi máy tính / điện thoại.
5. **Xuất** thư mục hoàn chỉnh và nút mở thư mục.

Master Layout luôn là mặc định. Logo, tên, email và số Zalo của người tư vấn được nhập lúc tạo proposal, lưu trong `proposal.json`; logo hiện ở header, email và Zalo có liên kết trong footer.

**Kiểm tra là tính năng chạy ngầm**, không có nút. Lỗi hiện ngay tại chỗ sai. Những điều làm dừng bước Xuất: thiếu tên khách, thiếu Tổng quan, Loyalty bật mà chưa có luồng, thiếu file, module chưa duyệt (có nút Duyệt ngay tại thông báo).

## 6. Thư mục proposal: vừa là bản giao, vừa là bản sửa tiếp

Mỗi khách một thư mục `output/<mã>/`. Builder tự lưu vào đây và mở lại từ đây. Bỏ Lưu nháp, Khôi phục, Tải JSON, Nhập JSON. Thư mục này được đưa vào git (quyết định 33), gồm cả `output/_noi-bo/` chứa bản sao lần xuất trước.

```text
output/<mã>/
├── index.html        nhấp đúp là mở
├── proposal.json     khách, section, thứ tự, tên tab
├── master/           Master Layout
├── assets/           logo khách
└── sections/<tên>/   mỗi section một thư mục, sửa riêng được
```

- Thêm module vào proposal là **chép một bản riêng**. Sửa bản trong proposal không đổi thư viện; thư viện có bản mới cũng không tự đổi proposal.
- Trong Builder, mỗi section có nút **Mở file** để sửa HTML của riêng nó. Lưu file xong thì khung xem trước tự tải lại.
- **Không bao giờ ghi đè âm thầm bản đã sửa tay.** Builder nhận ra section đã sửa và hỏi trước khi thay bằng bản trong thư viện.
- Xuất lại không bị chặn vì trùng mã. Phần sửa tay được giữ. Giữ một bản sao trước lần xuất gần nhất, đặt ngoài thư mục giao khách.
- Tờ khai nội bộ của module không chép vào thư mục này.

## 7. Nhấp đúp `index.html` là mở

Đã chạy trên Chrome từ 2026-12-16. Khi sửa khung hoặc thêm section phải giữ các điều sau, vì trình duyệt chặn nhiều thứ khi mở từ ổ đĩa:

- Khung là file script thường (`master/master.js`, `master/section.js`), không dùng `type="module"` hay `fetch`. Dữ liệu proposal nhúng sẵn trong trang.
- Trang cha không đọc thẳng nội dung iframe. Tên, logo, số thứ tự và chiều cao trao đổi bằng `postMessage`.
- Gallery Loyalty, Mini App và khung phóng to ảnh theo cùng cách.
- Luôn thử bằng cách mở trực tiếp từ ổ đĩa, không qua máy chủ.

## 8. Bỏ ở bản này

- Nút PDF trên khung, và điều kiện phải có bản in khi nhập. PDF phát triển sau.
- Ô "Nội dung mô phỏng". Ghi chú hình minh họa trong section luôn hiện.

## 9. Thứ tự làm

| # | Việc | Xong khi |
|---|---|---|
| 1 | Khung mở được bằng nhấp đúp, bỏ PDF | Proposal mẫu mở từ ổ đĩa, mọi tab chạy |
| 2 | Cấp mã, chuyển sang `module.json` | Số module trước và sau bằng nhau |
| 3 | Thư mục proposal sửa tiếp được, tự lưu | Đóng mở lại không mất gì, bản sửa tay còn nguyên |
| 4 | Giao diện làm proposal | Lắp, đổi thứ tự, đổi tên tab, xuất |
| 5 | Nhập, xem trước, khai báo, thư viện, duyệt, cập nhật | Nhập được cả gói Mini App và luồng |
| 6 | Báo giá, rồi Tiến độ | Tổng khớp thư viện giá |

Giao diện bước 4 và 5: chụp ảnh 1440px và 390px, người dùng duyệt.

## 10. Nghiệm thu

Người dùng tự làm một proposal khách thật từ nhập module đến thư mục xuất, gửi thư mục đó sang máy khác, nhấp đúp là xem được, không cần nhờ sửa code.

## 11. Bàn giao: hiện trạng và việc tiếp (2026-12-16)

**Đã có:** bước 1–5 ở mục 9 đã code và đẩy lên GitHub. `node --test tools/` đạt 10/10, `node scripts/validate-library.mjs` đạt 12 module.

### Việc tiếp, theo thứ tự

| # | Việc | Ghi chú |
|---|---|---|
| 1 | Người dùng duyệt giao diện bước 4, 5 | Ảnh ở `output/duyet-p3/`. **Chưa duyệt**, có góp ý thì sửa trước |
| 2 | Sửa 2 lỗi ở cỡ điện thoại | Tên tab dài bị cắt trong ô nhập của Builder; chữ ở ô chọn tính năng Mini App lệch lên trên |
| 3 | Thử các phần chưa thử | Safari, Edge, Windows; nút Mở file và Mở thư mục có bật đúng phần mềm không; kéo thả logo bằng chuột |
| 4 | Tiến độ & Báo giá (ROADMAP 3.6, gộp 3.7) ✅ 2026-12-16, **đổi hướng cùng ngày** (ROADMAP quyết định 35) | Thử khung cố định (điền tay trong Builder, giá tự tính) trước, phát hiện lỗ hổng (không nhập được hạng mục báo riêng ngoài thư viện giá) nên dừng, chuyển `SEC-QUOTE` thành **trang tự do** giống CRM/CDP/POS — xem mục 1 và `docs/SECTION_07_QUOTE.md`. Code khung cố định đã chuyển sang `archive/proposal-builder-quote-khung-co-dinh-2026-12-16/`, lịch sử đầy đủ ở `docs/specs/bao-gia-tien-do-phuong-an-khung-co-dinh-2026-12-16.md`. `library/pricing/price-items.json` vẫn là nguồn giá tham khảo khi soạn trang tay, có đánh dấu "Cần xác nhận" cho mức giá chưa rõ |

### Cần biết trước khi làm

- Cả 12 module đang là **Nháp** nên chưa xuất được proposal thật. Chỉ người dùng bấm Duyệt. Muốn thử xuất thì dùng bản sao của repo trong thư mục tạm.
- Cổng 8765 đang bị Builder cũ (`CNV-PROPOSAL/PUBLIC/MASTER-TEMP`) và một trang thử RedWok chiếm. Không tự tắt. Chạy thử ở cổng khác: `CNV_BUILDER_PORT=8791 node proposal-builder/server.js`.
- HTML của section chỉ chép một lần khi thêm vào proposal. Không bước nào được ghi đè sau đó. `index.html` chỉ ghi khi Xuất, nên sửa luồng Loyalty, thứ tự, tên tab hay logo phải Xuất lại.
- Khung Loyalty và trang Tổng quan chuẩn không có nút cập nhật bản mới.
- Mini App Builder cũ đã ngừng dùng, cất ở `archive/mini-app-builder-v1-2026-12-17/`, thay bằng SAB. Điều kiện nạp Mini App: `docs/MINIAPP_UPLOAD_SPEC.md`.
- 7 section chưa gắn thẻ (gồm cả `quote` mới); 5 luồng `ELE-FLOW-002` đến `006` chưa theo khung chuẩn, người dùng tự làm lại sau.
- Ba file trong `design/` chưa commit (một file bị xóa ở `s01-overview`, hai ảnh `s06-crm/preview-cdp-*`) là của người dùng. Không đụng tới, không gộp vào commit.

### Bản đồ code

| File | Việc |
|---|---|
| `proposal-builder/server.js` | Máy chủ trên máy, chặn yêu cầu từ trang khác |
| `proposal-builder/library.cjs` | Loại module, cấp mã, duyệt, lưu trữ, thẻ |
| `proposal-builder/import-library.cjs` | Nhập và cập nhật module. Luật từng loại ở `flow-`, `overview-`, `mini-app-rules.cjs` |
| `proposal-builder/proposals.cjs` | Tự lưu, lắp ghép, kiểm tra, xuất |
| `proposal-builder/index.html`, `builder.js`, `builder.css` | Giao diện |
| `master/master.js`, `master/section.js` | Khung proposal và phần chạy trong từng section |
| `library/module-codes.json` | Số mã cuối đã cấp, không sửa tay |
| `tools/builder.test.cjs` | Bộ kiểm tra |
