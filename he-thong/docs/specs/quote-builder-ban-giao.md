# Quote Builder — bàn giao cho phiên làm tiếp

Ghi ngày 2026-12-17. Tóm tắt những gì đã làm trong phiên vừa rồi để phiên sau (hoặc chính cậu) tiếp tục mà không phải đọc lại toàn bộ hội thoại.

## 1. Đọc theo thứ tự

| # | Tài liệu | Dùng để |
|---|---|---|
| 1 | `ROADMAP.md` quyết định 43–51, phần **P7 — Quote Builder** | Toàn bộ quyết định đã chốt, trạng thái từng việc |
| 2 | `docs/specs/quote-builder-spec.md` | Spec đầy đủ: 5 loại module, nhóm sản phẩm loại trừ, giai đoạn, tặng kèm, Vận hành, việc chưa chốt |
| 3 | File này | Trạng thái code thật, việc tiếp theo |

## 2. Đã xong

- **Chuyển bảng giá phẳng thành module giá** (P7.1): `scripts/build-price-modules.mjs` đọc `library/pricing/price-items.json`, ghi ra `library/pricing/price-modules.json` (78 module, mã `PRICE-CORE-/FEAT-/TOKEN-/CRM-/PROMO-`). Chạy lại bằng `node scripts/build-price-modules.mjs` mỗi khi `price-items.json` đổi — **không sửa tay** `price-modules.json`.
  - Đã xử lý riêng: Gamification chỉ tính theo năm (bỏ gói 3/6 tháng), Vận hành tách khối riêng (`billing: "monthly_roadmap"`, không ghép giai đoạn), Slot thêm (OA/Mini App thứ 2) không làm module, luôn là dòng giá tự do.
- **Bộ tính toán** (P7.2, phần lõi): `quote-builder/quote-engine.cjs` — hàm thuần, không đụng file. Có: chốt giá tại thời điểm ghép (snapshot), chặn trùng cấp theo `productGroup` (chọn module khác cùng nhóm thì thay thế), tặng kèm (bắt buộc ghi chú, không cộng tổng), dòng giá tự do (cho phép âm), khối Vận hành tính theo lộ trình tháng, gói khuyến mãi tách riêng không trừ tổng, báo "Cần xác nhận" khi giá null.
  - 14 test ở `quote-builder/tests/quote-engine.test.cjs`, chạy bằng `cd quote-builder && npm test` — **đều pass**.
- **Màn hình thử nghiệm riêng** (P7.2, phần vỏ — **tạm, chưa phải bản cuối**): `quote-builder/server.js` + `store.cjs` (lưu mỗi khách một file `quote-builder/clients/<slug>/quote.json`) + `index.html`/`app.js`/`app.css`. Chạy bằng `node quote-builder/server.js` (cổng 8766, biến `CNV_QUOTE_PORT` đổi được).
  - Đã kiểm qua `curl` gọi thật mọi API (tạo khách, chặn trùng cấp, dòng âm, Vận hành, khuyến mãi) — số ra đúng.
  - Người dùng đã tự mở bằng Safari, thao tác bằng tay qua các bước: thêm module, chặn trùng cấp, tặng kèm, dòng tự do, Vận hành, khuyến mãi, tổng cộng — **chưa có phản hồi lỗi gì cụ thể tại thời điểm bàn giao**, nhưng cũng chưa có xác nhận rõ ràng "đã ok hết" — hỏi lại người dùng nếu chưa chắc.

## 3. Quan trọng: `quote-builder/` hiện tại là TẠM, không phải nhà cuối cùng

Theo quyết định đã chốt (`docs/specs/quote-builder-spec.md` mục 1): Quote Builder phải nằm **chung trong Proposal Builder**, một nút trên thanh trên cùng (`proposal-builder/index.html`), **không phải server/cổng riêng**. Lý do làm riêng trước: kiểm logic cho chắc, không vừa sửa logic vừa vật lộn code PB cùng lúc.

**Việc kế tiếp, theo thứ tự:**

1. **Gộp vào `proposal-builder/`:**
   - Copy `quote-builder/quote-engine.cjs` và `store.cjs` vào `proposal-builder/` (hoặc require thẳng từ `../quote-builder/` nếu không muốn trùng code — cân nhắc lúc code, chưa chốt cách nào).
   - Thêm action đọc/ghi vào `reads`/`writes` của `proposal-builder/server.js`, theo đúng mẫu đang có (`mini-*` actions gọi `mini-apps.cjs`).
   - Thêm nút "Quote Builder" vào `<nav class="bar__nav">` của `proposal-builder/index.html`, cạnh "Mini App Builder".
   - Chuyển giao diện (`quote-builder/index.html` phần `<main>`, `app.js`, `app.css`) thành một màn hình trong `proposal-builder/index.html` + `builder.js` (hoặc file JS riêng `quote.js`, gọi theo mẫu `mini-app.js`).
   - Sau khi gộp xong, xoá server/cổng riêng của `quote-builder/` (giữ lại `quote-engine.cjs`, `tests/` làm nguồn — hoặc di chuyển hẳn cả thư mục vào trong `proposal-builder/`, quyết định lúc code).

2. **P7.3 — Xuất module `SEC-QUOTE`:** từ dữ liệu quote đã có (phases, operations, giftBundle), dựng ra `index.html`/`quote.css` đúng khung đã duyệt ở `docs/SECTION_07_QUOTE.md` (mục 3–6: cấu trúc HTML, token, CSS, animation), rồi nạp vào thư viện PB qua cơ chế "Nhập module" đã có sẵn (`proposal-builder/import-library.cjs`).

3. **P7.4 — Xuất riêng PDF:** việc kỹ thuật tách biệt, làm sau cùng khi 1–2 đã ổn.

## 4. Việc chưa chốt (hỏi người dùng khi code tới, xem thêm mục 10 của spec)

- Cấu trúc file dữ liệu khách có cần đổi khi gộp vào PB không (PB hiện lưu proposal theo `output/<slug>/`, Quote Builder đang lưu riêng ở `quote-builder/clients/<slug>/quote.json` — cần quyết định đường dẫn cuối cùng khi gộp).
- Công nghệ in PDF cho đường xuất riêng.
- `platform.staff_app`, nhóm `operations` (Vận hành) chưa thử qua khách thật nào.

## 5. File liên quan

| Đường dẫn | Vai trò |
|---|---|
| `library/pricing/price-items.json` | Nguồn giá gốc (sửa ở đây khi giá đổi) |
| `scripts/build-price-modules.mjs` | Script sinh module giá, chạy lại khi nguồn đổi |
| `library/pricing/price-modules.json` | Module giá đã sinh — **không sửa tay** |
| `library/module-codes.json` | Bộ đếm mã, có thêm `PRICE-*` |
| `quote-builder/quote-engine.cjs` | Bộ tính toán — **dùng lại nguyên khi gộp vào PB** |
| `quote-builder/store.cjs`, `server.js`, `index.html`, `app.js`, `app.css` | Vỏ giao diện tạm — sẽ thay khi gộp |
| `quote-builder/tests/quote-engine.test.cjs` | 14 test, phải tiếp tục pass sau khi gộp |
| `docs/specs/quote-builder-spec.md` | Spec đầy đủ |
| `docs/SECTION_07_QUOTE.md` | Khung HTML/CSS/token để P7.3 xuất ra đúng hình thức |
