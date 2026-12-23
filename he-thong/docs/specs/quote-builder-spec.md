# Quote Builder — spec (duyệt 2026-12-17)

Quote Builder là công cụ riêng để dựng Báo giá & Tiến độ cho từng khách, giống cách SAB dựng Mini App (`docs/specs/sab-v0.2-spec.md`). Thay cho cách "viết tay toàn bộ trang HTML" ở ROADMAP quyết định 35 — quyết định 35 vẫn dùng tạm cho tới khi công cụ này xong.

Quyết định liên quan: ROADMAP 43–48.

## 1. Vị trí và đầu ra

- Đặt nút Quote Builder trên thanh trên cùng của Proposal Builder, giống Mini App Builder (quyết định 40).
- Hai đường ra, giống Mini App:
  1. Nạp vào thư viện PB dưới dạng module `SEC-QUOTE` (mã tự cấp `SEC-QUOTE-<số>`), PB chỉ chọn và ghép vào proposal — không tính toán gì thêm.
  2. Xuất riêng thành file độc lập cho khách xem, không cần proposal — dạng **PDF**. Việc này làm sau, tách riêng khỏi 1.
- Số liệu trong cả hai đầu ra đều đã **chốt tại thời điểm xuất** (xem mục 5). Sửa số cho khách đó sau này: mở lại dự án Quote Builder của khách, sửa, xuất lại — không có ô tính tự động nào chạy trên trang đã giao.
- Hình thức theo `docs/SECTION_07_QUOTE.md` (bố cục, token, font) và `design/s07-quote/`. Guideline đó sẽ cập nhật lại phần "viết tay toàn trang" thành "xuất từ Quote Builder" khi công cụ này xong; phần token/màu/font/CSS giữ nguyên.

## 2. Thư viện module giá

Chuyển `library/pricing/price-items.json` (bảng phẳng hiện tại) thành các module giá có mã, mỗi module một dòng giá cụ thể (một biến thể/một cấp gói), không gộp nhiều biến thể vào một module có menu chọn.

**5 loại**, mã dạng `PRICE-<LOẠI>-<số>`, số chạy riêng từng loại:

| Loại | Mã tiền tố | Ví dụ |
|---|---|---|
| Lõi | `PRICE-CORE-` | Mini App Starter, CDP Starter |
| Tính năng | `PRICE-FEAT-` | Flash Sale, Tích điểm, Đặt lịch |
| Khuyến mãi | `PRICE-PROMO-` | Ưu đãi tháng (gói quà mặc định) |
| Token | `PRICE-TOKEN-` | Token CDP, AI Credit |
| CRM | `PRICE-CRM-` | CRM All-in-one, CRM Only, Kênh chat |

Mỗi module: `id`, `type` (1 trong 5 loại trên), `name`, `price`, `unit`, `cycle`, `note`, `source` (trỏ về dòng gốc trong `price-library.md` để đối chiếu), `confirm` (true nếu giá chưa chắc — giữ nguyên quy tắc ở `SECTION_07_QUOTE.md` mục 7: không tự đoán, phải hiện "Cần xác nhận").

### 2a. Nhóm sản phẩm nhiều cấp

Sản phẩm có nhiều cấp gói (theo `price-library.md`: CDP 6 cấp, Mini App 3 cấp, Affiliate 4 cấp, Gamification 4 cấp, Vận hành 4 cấp, CNV Unlimit 3 cấp) — mỗi cấp vẫn là một module riêng (loại Lõi hoặc CRM tùy sản phẩm), nhưng gắn thêm trường `productGroup` (ví dụ `cdp`, `miniapp`, `affiliate`...).

**Luật chặn trùng:** trong cùng một giai đoạn, chỉ chọn được 1 module cho mỗi `productGroup` — chọn module khác cùng nhóm sẽ thay thế module cũ, không cộng thêm (giống chọn radio, không phải tích nhiều ô).

## 3. Giai đoạn triển khai

- Quote luôn có sẵn **Giai đoạn 1**. Nút **"+ Thêm giai đoạn"** mở Giai đoạn 2, 3... không giới hạn số giai đoạn, không xóa được Giai đoạn 1.
- Mỗi giai đoạn độc lập:
  - Danh sách module đã ghép (chọn từ thư viện mục 2), sắp xếp lên xuống trong giai đoạn.
  - Dòng giá tự do: tên tự gõ, đơn giá/số lượng tự gõ — dùng cho khoản đàm phán riêng không có trong thư viện. Không giới hạn số dòng.
  - Luật chặn trùng cấp (mục 2a) áp dụng trong phạm vi một giai đoạn.
  - Giai đoạn sau chọn cấp cao hơn của sản phẩm đã có ở giai đoạn trước: tính **đủ giá cấp mới** ở giai đoạn đó, không trừ giá giai đoạn trước (mỗi giai đoạn là một khoản chi riêng theo thời gian, không phải giá nâng cấp/chênh lệch).
  - Tổng riêng của giai đoạn = tổng module (trừ module đang bật "Tặng kèm", xem mục 4) + tổng dòng giá tự do.
- Tổng báo giá = cộng tổng tất cả giai đoạn.

## 4. Tặng kèm / khuyến mãi

Hai cách một khoản xuất hiện trong khu khuyến mãi của báo giá:

1. **Module loại Khuyến mãi** (`PRICE-PROMO-`) — khuyến mãi cố định không gắn với tính năng nào, ví dụ "Ưu đãi tháng" (gói quà mặc định, luôn có trong mọi báo giá theo ROADMAP quyết định 5). Ghép như module bình thường, không cộng vào tổng (giữ nguyên nguyên tắc cũ: giá trị quà tách riêng, không trừ vào tiền phải trả).
2. **Đánh dấu "Tặng kèm" trên module đã ghép** — bất kỳ module nào (Lõi/Tính năng/CRM/Token) khi ghép vào giai đoạn đều có nút bật/tắt "Tặng kèm". Bật lên: giá vẫn hiển thị (để biết giá trị món tặng) nhưng **không cộng vào tổng giai đoạn**; module tự chuyển xuống hiển thị ở khu khuyến mãi của giai đoạn đó, kèm một ô ghi chú tay bắt buộc để giải thích điều kiện (ví dụ "Tặng kèm khi mua combo Chuyên nghiệp"). Không tạo module giá 0đ riêng trong thư viện cho trường hợp này.

Điều kiện "mua gì thì được tặng gì" do người soạn tự quyết và tự bật nút; Quote Builder không tự tính điều kiện thương mại.

## 5. Chốt giá (snapshot)

Khi ghép một module vào giai đoạn, Quote Builder **chép giá tại thời điểm đó** vào bản ghi của khách (không giữ tham chiếu sống tới `price-items.json`). Sau khi ghép, sửa tay được con số ngay trong Quote Builder của khách đó mà không ảnh hưởng tới thư viện giá chung.

Lý do: sửa giá chuẩn trong thư viện về sau không được làm đổi số của báo giá đã gửi/đã chốt với khách cũ.

## 6. Tiến độ

Giữ nguyên nội dung mục 8 của `docs/SECTION_07_QUOTE.md`: bảng mốc (tên, trạng thái, ngày dự kiến, ngày xong, ghi chú), có thể dùng gợi ý timeline 21 ngày trong `price-library.md` mục 8 làm mặc định rồi sửa theo thực tế. Chưa gắn với cấu trúc giai đoạn của mục 3 — để ngỏ, quyết định khi code (có thể dùng chung tên "Giai đoạn" cho cả tiến độ và báo giá nếu hợp lý, hoặc để hai cấu trúc riêng).

## 7. Vận hành — khối riêng, không ghép theo giai đoạn (chốt 2026-12-17)

Khác với mọi module khác, **Vận hành không ghép vào giai đoạn**. Lý do: giá tính theo tháng, khách chọn lộ trình chạy bao nhiêu tháng, cần cộng dồn ra một con số rồi đưa thẳng vào tổng chung — không phải một dòng giá cố định như các module khác.

Trong `price-modules.json`, 4 module Vận hành (Cơ Bản/Nâng Cao/Chuyên Nghiệp/Phát Triển, `productGroup: "operations"`) có `billing: "monthly_roadmap"` và mang 2 mức giá `month1` (tháng đầu) + `month2plus` (từ tháng 2).

Quote Builder xử lý riêng, ngoài danh sách giai đoạn:
1. Chọn 1 trong 4 cấp (loại trừ nhau, giống luật `productGroup` thường).
2. Nhập số tháng triển khai.
3. Tự tính: `tổng Vận hành = giá tháng đầu + (số tháng − 1) × giá từ tháng 2`.
4. Số tiền này cộng thẳng vào **tổng cộng chung** của báo giá (không thuộc giai đoạn nào, hiển thị thành một khối riêng trên trang, giống cách báo giá mẫu BISCAFUN tách "DỊCH VỤ VẬN HÀNH" khỏi bảng hạng mục triển khai).

## 8. Gamification — chỉ tính theo năm (chốt 2026-12-17)

Chỉ giữ giá theo năm (Basic/Pro/Advance/Premium). Biến thể gói 3 tháng/6 tháng trong `price-items.json` bị loại khi build module (xem `scripts/build-price-modules.mjs`, `DROP_CYCLES_BY_GROUP`), không hiện trong Quote Builder.

## 9. Slot thêm — luôn là dòng giá tự do (chốt 2026-12-17)

Slot Zalo OA thứ 2, Slot Mini App thứ 2 trở đi: **không làm module trong thư viện**. Khi khách cần, người soạn dùng "dòng giá tự do" (mục 3) để tự viết tên và giá, không chọn từ danh sách module. `price-items.json` vẫn giữ các dòng này để tham khảo giá gốc, chỉ không sinh module.

## 10. Việc chưa chốt (hỏi khi code tới)

- Cấu trúc file dữ liệu từng dự án khách (JSON khác gì với `clients/` của SAB).
- Công nghệ in PDF cho đường xuất riêng (mục 1.2) — việc kỹ thuật riêng, làm sau khi mục 2–6 chạy ổn trong Quote Builder và ra được `SEC-QUOTE`.
- Cách hiển thị bảng module 5 loại trong màn chọn (lọc theo loại, tìm kiếm, hiện module nào đã dùng ở giai đoạn khác).
- Tiến độ có chia theo giai đoạn báo giá hay theo mốc riêng (mục 6).
- `platform.staff_app` (App nhân viên — trong gói lõi / mua lẻ) và slot nhóm khác chưa thử qua khách thật nào dùng Quote Builder, có thể cần chỉnh lại khi code màn hình thật.

## Nguồn chuẩn khi code

- Giá gốc: `library/pricing/price-items.json`, `library/pricing/price-library.md`.
- Module giá đã sinh sẵn (dùng trực tiếp cho Quote Builder): `library/pricing/price-modules.json` — 78 module, mã `PRICE-<LOẠI>-<số>`, sinh bằng `scripts/build-price-modules.mjs` (chạy lại khi `price-items.json` đổi, không sửa tay file kết quả). Mã cấp nối tiếp trong `library/module-codes.json`.
- Ví dụ báo giá thật để đối chiếu hình thức và cách gộp năm đầu/gia hạn: `BÁO GIÁ CNVCDP - KHÀN BLAZER 290926.pdf` (khách BISCAFUN, do người dùng cung cấp 2026-12-17).
- Hình thức: `docs/SECTION_07_QUOTE.md`, `design/s07-quote/`, `master/tokens.css`.
- Mẫu kiến trúc công cụ riêng + nạp vào PB: `docs/specs/sab-v0.2-spec.md`, `docs/specs/sab-ban-giao.md`, `docs/MINIAPP_UPLOAD_SPEC.md`.
- Quy tắc mã module chung: `docs/specs/proposal-builder-v2.md` mục 2.
