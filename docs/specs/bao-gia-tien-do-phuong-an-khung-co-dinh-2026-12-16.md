# Lịch sử quyết định — phương án "khung cố định" cho Tiến độ & Báo giá (dừng ngày 2026-12-16)

> **Đây là tài liệu lịch sử, không phải việc đang làm.** Ghi lại một phương án đã code xong, test xanh, rồi bị dừng trong cùng ngày vì phát hiện lỗ hổng. Không xóa code — xem mục 4 (nơi cất). Không phát triển tiếp tài liệu hay code này trừ khi người dùng chốt lại và dời nó về luồng đang chạy.
>
> Luồng đang chạy hiện nay: section `SEC-QUOTE-001` ("Tiến độ & Báo giá") là **trang tự do**, nhập qua "Nhập module" giống CRM/CDP/POS — xem `docs/specs/proposal-builder-v2.md` mục 1, 2, 11, quyết định 35 trong `ROADMAP.md`, và `templates/modules/quote/HUONG_DAN_THIET_KE_BAO_GIA.md`.

## 1. Bối cảnh

Quyết định 2026-12-16 (ROADMAP quyết định 34) gộp hai section riêng "Báo giá" và "Tiến độ" thành một section duy nhất `SEC-QUOTE-001`, dạng **khung cố định**: một khung HTML/CSS/JS dùng chung cho mọi khách (giống Loyalty, Tổng quan), người dùng điền dữ liệu trực tiếp trong giao diện Builder (không qua thư mục nhập), giá tự tính từ `library/pricing/price-items.json`. Việc này đã code xong và `node --test tools/` chạy xanh cùng ngày.

Ngay sau đó, trong cùng phiên làm việc 2026-12-16, người dùng phát hiện lỗ hổng (mục 3) và quyết định đổi hướng sang **trang tự do** (AI soạn HTML/CSS bên ngoài, giá và tiến độ viết tay vào trang lúc soạn, nhập qua thư viện) — thống nhất với cách CRM/CDP/POS đang làm. Tài liệu này ghi lại phương án cũ để người dùng xem lại nếu muốn khôi phục một phần (ví dụ: vẫn muốn tab Tiến độ điền tay trong Builder, chỉ đổi phần Báo giá).

## 2. Thiết kế đã làm

### 2.1 Cấu trúc dữ liệu

Lưu thẳng trong `proposal.json` của `output/<mã>/`, ở section có `type: "QUOTE"`:

```js
section.progress = {
  enabled: true,            // tab Tiến độ bật/tắt độc lập với tab Báo giá
  updatedAt: "2026-12-16T...",
  items: [
    { id: "m1", name: "Đăng ký template", status: "todo", planned: "", done: "", note: "" },
    // status ∈ todo | doing | waiting | done
  ],
};
section.quote = {
  enabled: false,
  date: "2026-12-16",       // ngày báo giá, quyết định tháng ưu đãi hiện ra
  items: [
    { lineId: "...", priceId: "sales.flash_sales", scope: "Phạm vi riêng", qty: 2, unitPrice: 5000000, confirm: false },
    // unitPrice "chốt" tại lúc thêm dòng (snapshot) — không tự đổi khi thư viện giá đổi sau đó
  ],
  adjustments: [ { label: "Ưu đãi riêng", amount: -1000000 } ],
  terms: "",
};
```

Mỗi dòng báo giá **bắt buộc có `priceId` trỏ tới một mục trong `library/pricing/price-items.json`**. Không có chỗ cho một dòng không nằm trong thư viện giá — đây chính là lỗ hổng ở mục 3.

### 2.2 File đã viết (nay đã chuyển sang archive, xem mục 4)

| File gốc | Việc |
|---|---|
| `proposal-builder/pricing.cjs` | Đọc `library/pricing/price-items.json`, tính báo giá (`describeQuote`), tiêu đề ưu đãi tháng theo ngày báo giá (`giftFor`), tra một mục giá theo `priceId` (`findItem`), danh sách cho ô chọn (`catalog`) |
| `library/sections/quote/index.html`, `quote.css`, `quote.js` | Khung HTML/CSS/JS hiển thị 2 tab (Tiến độ, Báo giá) dùng chung cho mọi khách, dữ liệu nhúng qua `window.name` (giống mọi section khác, xem `docs/specs/proposal-builder-v2.md` mục 7) |
| `library/sections/quote/module.json` | Tờ khai `SEC-QUOTE-001`, `frame: true` (khung chuẩn, không `upload`) — giống cách khai báo của Loyalty/Tổng quan, không phải CRM/CDP/POS |

File còn giữ nguyên, không chuyển:

| File | Việc đã sửa, vẫn áp dụng cho luồng mới | Việc đã gỡ khỏi file này (xem mục 4 để lấy lại) |
|---|---|---|
| `proposal-builder/proposals.cjs` | — | `defaultProgress()`, `defaultQuote()`, `setProgress()`, `setQuote()`, nhánh đặc biệt cho `type === 'QUOTE'` trong `add()`, `findIssues()`, `describe()`, `renderIndex()` |
| `proposal-builder/server.js` | — | `require('./pricing.cjs')`, `priceCatalog` trong `GET /api/state`, API `POST /api/progress`, `POST /api/quote` |
| `proposal-builder/builder.js` | — | `quoteSection`, `progressEditor`, `quoteEditor` và hạ tầng tự lưu riêng (`saveSub`, `subTimers`, `subPending`) cho 2 tab này, nhánh `QUOTE` trong `sampleData` |
| `proposal-builder/builder.css` | — | Các lớp `.quote-block`, `.quote-tab`, `.quote-row*`, `.quote-add`, `.quote-total` |
| `master/master.js` | — | `progress`/`quote` trong dữ liệu truyền qua `window.name` cho iframe section |
| `library.cjs` | `QUOTE` nay có `upload: true` | — |
| `tools/builder.test.cjs` | — | Test "Tiến độ & Báo giá: mặc định, 2 tab bật/tắt độc lập…" và dòng `proposals.add(..., 'SEC-QUOTE-001')` trong `sampleProposal` |

Toàn bộ đoạn code đã gỡ được chép nguyên văn vào `archive/proposal-builder-quote-khung-co-dinh-2026-12-16/removed-code-snippets.md` (mục 4).

### 2.3 Cách tính giá

- Mỗi dòng báo giá chọn một `priceId` có sẵn trong `library/pricing/price-items.json` qua một ô `<select>` liệt kê toàn bộ thư viện giá, nhóm theo `group`.
- Đơn giá **chốt (snapshot) vào `unitPrice`** ngay lúc thêm dòng; thư viện giá đổi sau đó không tự ảnh hưởng dòng đã thêm — Builder báo "Lấy giá mới nhất", chỉ đổi khi người dùng bấm nút đó cho đúng dòng.
- Mục nào có `confirm: true` trong thư viện giá (giá chưa chắc) thì dòng báo giá hiện "Cần xác nhận" và **không cộng vào tổng**; tổng toàn bảng là `null` (hiện "Cần xác nhận") nếu còn bất kỳ dòng nào chưa xác nhận.
- Ưu đãi tháng (`gift`) luôn kèm theo, tiêu đề đổi theo tháng/năm của ngày báo giá đã lưu, giá trị tách riêng không trừ vào tổng.
- Điều chỉnh (`adjustments`) là khoản cộng/trừ tự do nhập tay (ví dụ giảm giá thương lượng), **không có hạng mục** — chỉ có nhãn và số tiền, cộng thẳng vào tổng sau `subtotal`.

### 2.4 Cách lưu tiến độ

- Tab Tiến độ không có công thức tính: người dùng tự thêm/sửa/xoá mốc (tên, trạng thái, ngày dự kiến, ngày xong, ghi chú), tự chọn trạng thái trong 4 mức (Chưa làm/Đang làm/Chờ khách/Xong).
- Khi thêm section vào proposal, Builder seed sẵn 4 mốc mẫu theo timeline chuẩn 21 ngày (đăng ký template 3 ngày, dựng Mini App 5 ngày, hướng dẫn vận hành 12 ngày, bàn giao 1 ngày) — không tự bịa ngày cụ thể, để trống ngày dự kiến/xong.
- Lưu qua `POST /api/progress`, gộp theo tổ hợp phím gõ liên tiếp (debounce 500ms) giống cơ chế tự lưu chung nhưng chạy riêng cho 2 tab này.

## 3. Lỗ hổng phát hiện ra

**Mỗi dòng báo giá bắt buộc phải trỏ tới một `priceId` có sẵn trong `library/pricing/price-items.json`.** Không có chỗ nhập một "hạng mục báo riêng" — tên hạng mục + đơn giá + số lượng tự do, không cần nằm trong thư viện giá chuẩn. Trong thực tế bán hàng, nhiều khoản là giá đàm phán riêng cho một khách cụ thể (ví dụ: một gói tuỳ biến, một mức giá đặc biệt đã thương lượng ngoài bảng giá chuẩn) — khung cố định này không có cách nào nhập được khoản đó như một **dòng có tên + đơn giá + thành tiền** hiện cùng bảng với các dòng lấy từ thư viện; nó chỉ có "Điều chỉnh" là một con số cộng/trừ vào tổng, không tự mô tả là hạng mục gì với đơn giá bao nhiêu.

**Đề xuất hướng sửa nếu quay lại khung cố định này sau:**
- Thêm một loại dòng thứ hai trong tab Báo giá: dòng tự do — tên hạng mục (nhập tay), đơn giá (nhập tay), số lượng, không có `priceId`, không tra `library/pricing/`.
- Trên giao diện, tách rõ hai nhóm dòng: "Từ thư viện giá" (dòng có `priceId`, giá luôn tra lại, có nút "Lấy giá mới nhất") và "Riêng cho khách này" (dòng tự do, giá cố định do người dùng gõ, không có khái niệm "đã đổi so với thư viện").
- `proposals.setQuote()` cần validate hai loại dòng khác nhau: dòng thư viện bắt buộc `priceId` hợp lệ; dòng tự do bắt buộc `name` và `unitPrice` hợp lệ, không cần `priceId`.
- Cân nhắc đánh dấu rõ trên bản xuất cho khách (ví dụ một nhãn nhỏ) để tư vấn viên biết dòng nào là giá chuẩn, dòng nào là giá đàm phán riêng, tránh nhầm khi đối chiếu lại sau.

## 4. Trạng thái và nơi cất code

**Đã dừng, chờ người dùng chốt lại — chưa xóa code.**

- `proposal-builder/pricing.cjs` (toàn bộ file) → `archive/proposal-builder-quote-khung-co-dinh-2026-12-16/pricing.cjs`
- `library/sections/quote/{index.html,quote.css,quote.js,module.json}` → `archive/proposal-builder-quote-khung-co-dinh-2026-12-16/library-sections-quote/`
- Các đoạn đã gỡ khỏi `proposals.cjs`, `server.js`, `builder.js`, `builder.css`, `master/master.js`, `tools/builder.test.cjs` (file đang hoạt động không giữ dead code) → chép nguyên văn vào `archive/proposal-builder-quote-khung-co-dinh-2026-12-16/removed-code-snippets.md`
- README ngắn trỏ lại tài liệu này: `archive/proposal-builder-quote-khung-co-dinh-2026-12-16/README.md`

Muốn khôi phục một phần hay toàn bộ: đọc lại các file trong thư mục archive trên, áp dụng hướng sửa ở mục 3 nếu muốn giữ luôn cả khung cố định lẫn hạng mục báo riêng, rồi đưa về `proposal-builder/`, `library/sections/quote/`, nối lại các lời gọi đã gỡ. Không có phần nào trong `output/` hay `proposals/` từng dùng `SEC-QUOTE-001` kiểu khung cũ (kiểm tra 2026-12-16), nên khôi phục không ảnh hưởng dữ liệu khách đã có.
