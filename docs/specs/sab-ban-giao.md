# SAB (Super App Base) — bàn giao cho phiên làm tiếp

Ghi ngày 2026-12-17. SAB là công cụ tạo Mini App mô phỏng cho từng khách, xuất ra thư mục hoàn chỉnh để nạp vào Proposal Builder (PB). Giai đoạn 1 đã code, chờ duyệt: xem `mini-app-builder/README.md`.

**Việc đầu tiên:** code theo `docs/specs/sab-v0.2-spec.md` (đã duyệt 2026-12-17), mục 14, từng giai đoạn một.

## 1. Đọc theo thứ tự

| # | Tài liệu | Dùng để |
|---|---|---|
| 1 | `CLAUDE.md`, `ROADMAP.md` (quyết định 36, giai đoạn P5) | Quy tắc làm việc, tiến độ |
| 2 | `docs/MINIAPP_UPLOAD_SPEC.md` | Điều kiện nạp vào PB. **Bắt buộc theo** |
| 3 | `docs/SECTION_02_ZALO_MINI_APP.md`, mục 1–15 và 16.4 | Mẫu mặc định: bố cục, khung iPhone 16, kích thước, cỡ chữ. Không phải điều kiện nạp |
| 4 | `docs/specs/sab-v0.1-spec.md`, `docs/specs/sab-v0.1-cay-thu-muc.md` | Ý tưởng ban đầu của người dùng |
| 5 | `docs/06_TECHNICAL_SPEC.md`, mục 7 | Nhập sản phẩm từ ảnh |

## 2. Code dùng lại

| Đường dẫn | Dùng để |
|---|---|
| `library/sections/SEC-MINIAPP-002/` | H2B v1.2.0, dữ liệu mẫu. Chép ra rồi sửa, **không sửa bản gốc** |
| `proposal-builder/templates/modules/mini-app/frame/` | Khung điện thoại mẫu |
| `proposal-builder/import-library.cjs` | Bộ kiểm tra của PB (`checkPackage`), SAB gọi lại để tự kiểm tra |
| `archive/mini-app-builder-v1-2026-12-17/` | Công cụ cũ đã ngừng dùng, chỉ tham khảo |

## 3. Đã chốt, khác với v0.1

- SAB xuất trang hoàn chỉnh có `index.html`. PB chỉ kiểm tra, nạp vào thư viện và ghép vào proposal.
- Khung điện thoại và mọi file cần dùng nằm sẵn trong gói. Nếu dùng `tokens.css` thì phải kèm cả `visual/` và `assets/fonts/` trong `master/`, thiếu là PB từ chối.
- Giao diện, khung, tính năng linh hoạt theo từng khách, không cố định.
- **SAB thay công cụ cũ, đặt tại `mini-app-builder/`** (quyết định 37). Bản cũ đã chuyển vào `archive/`, thư mục này hiện chưa có.
- **Chưa làm** ứng dụng cài trên máy (Phase 4 của v0.1).
- **Chỉ Trang chủ và Tài khoản luôn có.** Mọi tính năng khác, gồm cả Sản phẩm và Giỏ hàng, bật tắt được theo khách.

## 4. Lỗi đã tìm thấy ở H2B và spec v0.1

Đã chạy thử hoặc đọc trong code ngày 2026-12-17.

| Nhóm | Vấn đề |
|---|---|
| Tắt tính năng | Lọc `features` và tab dưới là chưa đủ. Tắt Flash, Tin tức thì Trang chủ vẫn còn nút, khối tin, nhãn và giá flash. Tắt Ưu đãi phải xử lý cả ô voucher lúc thanh toán và tin OA |
| Dấu vết H2B | Viết cứng trong `demo.js`: "Xuất xứ: Hàn Quốc", "Dung tích", "Mỹ phẩm & Làm đẹp", "Beauty from Korea.", tên ngân hàng và số tài khoản, nội dung 5 tin OA, chữ "H2B" trên hình minh họa sản phẩm |
| Voucher | Hạn viết cứng 31/12/2026. Tin OA trỏ cứng tới voucher có mã `m300` |
| Giá | Thiếu giá gốc hiện "NaNđ", thiếu giá bán hiện "0đ" |
| Mã sản phẩm | Mã dạng chữ (`sp-01`) làm hỏng trang chi tiết |
| Không có sản phẩm | Màn hình chi tiết bị lỗi |
| Màu | `#111` viết cứng 61 chỗ trong CSS, 12 chỗ trong JS, trong đó có cả màu chữ nên không thay hàng loạt. Danh sách ở Task 1.2 của v0.1 còn sót: khung và nhãn Flash Sale, tab đang chọn, nút tròn chia sẻ |
| Màu thương hiệu sáng | Vàng, be làm chữ trắng hoặc chữ cùng màu khó đọc. Cần kiểm tra độ tương phản |
| Cỡ chữ, bo góc | 219 chỗ ghi `font-size` và 96 chỗ ghi `border-radius` bằng px riêng, nên một biến chung gần như không có tác dụng |
| Nghiệp vụ | Hạng Gold ghi miễn phí ship nhưng vẫn tính 30.000đ. Voucher "đơn hàng đầu tiên" dùng được nhiều lần. Đơn COD được cộng điểm ngay khi đặt. Tin xác nhận đơn tính theo giá thường, không theo giá flash |
| Thứ tự giai đoạn | v0.1 thử khách Spa ở Phase 3 nhưng Đặt lịch nằm ở Phase 5 |

PB không bắt lỗi nội dung của gói có `index.html`. SAB phải tự kiểm tra: nút không chạy, màn hình trống, giá thiếu, sót tên khách khác, voucher hết hạn, chữ khó đọc.

## 5. Logic tính năng

Đã chốt hướng ngày 2026-12-17 (quyết định 38). Phụ thuộc, nút mua, Tài khoản và cách tách tính năng: xem `docs/specs/sab-v0.2-spec.md` (đã duyệt).
