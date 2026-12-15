# Proposal Builder v2 — đề bài cho thread riêng

Trạng thái: TS đã duyệt 2026-12-15. Ảnh giao diện mẫu chờ duyệt. Làm trong thread riêng, code ở `proposal-builder/`. Đọc trước: `CLAUDE.md`, `docs/06_TECHNICAL_SPEC.md`, `docs/AUDIT-2026-12-15.md` mục 3, `design/`.

## Vấn đề của bản hiện tại

- Mọi thứ dồn vào một cột hẹp, 9 nút ngang hàng, không rõ bước nào trước.
- Nhãn lẫn Anh Việt, có chữ kỹ thuật (JSON, PENDING, draft, Import Library).
- Sai phông, không dùng bộ token chung.
- Không tải được logo, không lưu theo khách, không in được PDF.

## Giao diện đề xuất: 2 tab

**Tab Proposal**, đi theo 5 bước:

| Bước | Việc của người dùng |
|---|---|
| 1. Khách hàng | Tên, ngành, kéo thả logo, màu, tư vấn viên. Hoặc mở file kế hoạch để điền sẵn |
| 2. Nội dung | Bật tắt và kéo thả thứ tự section. Mỗi section chọn mẫu bằng ảnh nhỏ |
| 3. Loyalty | Chọn luồng bằng thẻ ảnh, lọc theo ngành và nhóm |
| 4. Báo giá | Tích hạng mục, chọn cấp gói, ngày báo giá. Tổng tự tính |
| 5. Kiểm tra và xuất | Danh sách việc còn thiếu, bấm vào là tới đúng chỗ. Xuất web và PDF |

Khung xem trước luôn ở bên phải, có nút chuyển máy tính / điện thoại. Tự lưu theo khách vào `proposals/<mã>/`.

**Tiến độ**: với khách đã ký, mở lại proposal để cập nhật trạng thái từng hạng mục rồi xuất lại (TS mục 6A).

**Tab Thư viện**: xem mọi module bằng ảnh, thêm module, cấp mã tự động, đổi trạng thái duyệt, xem module đang dùng ở proposal nào.

## Thứ tự làm

1. Chụp giao diện mẫu 2 tab (chưa có logic), **cậu duyệt ảnh**.
2. Bước 1, 2, 3 và lưu theo khách.
3. Tab Thư viện.
4. Báo giá.
5. PDF.

## Giữ lại từ bản cũ

Phần Build và kiểm tra an toàn (`build-proposal.cjs`), phần nhập module (`import-library.cjs`), bộ kiểm tra `tools/`.

## Nghiệm thu

Người dùng tự tạo một proposal khách thật từ đầu đến PDF mà không mở file code nào.
