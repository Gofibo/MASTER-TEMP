# Hướng dẫn dùng Proposal Builder (bản hiện tại)

Bản này chạy được nhưng giao diện sẽ làm lại, xem [specs/proposal-builder-v2.md](specs/proposal-builder-v2.md). Các bước dưới đã chạy thử ngày 2026-12-15.

## Mở

Mac: nhấp đúp `Open-Builder.command`. Windows: nhấp đúp `Open-Builder.cmd`. Trình duyệt tự mở. Giữ cửa sổ lệnh trong lúc dùng.
Nếu không tự mở, vào http://127.0.0.1:8765/proposal-builder/

## Thử nhanh

1. Bấm **Nạp mẫu**. Builder điền sẵn 6 section và 2 luồng.
2. Đổi **Tên khách hàng** và **Mã proposal** (chữ thường, không dấu, nối bằng gạch ngang, ví dụ `abc-coffee`).
3. Tên khách dài thì mở **Thông tin bổ sung**, điền **Tên ngắn**.
4. Bấm **Preview toàn bộ** để xem ở khung bên phải.
5. Bấm **Build dự án**, rồi **Mở dự án vừa build**. Kết quả nằm ở `output/<mã proposal>/`.

## Các nút

| Nút | Dùng để |
|---|---|
| Tạo mới | Bắt đầu proposal trống |
| Nạp mẫu | Mở proposal mẫu Tiệm Mộc |
| Lưu nháp / Khôi phục | Lưu tạm trong trình duyệt. Xóa dữ liệu trình duyệt là mất |
| Tải JSON / Nhập JSON | Lưu proposal thành file, mở lại sau. **Nên dùng cách này để giữ bản thật** |
| + Import Library | Thêm luồng Loyalty, trang Tổng quan hoặc section khác vào thư viện |
| Kiểm tra | Xem còn thiếu gì trước khi Build |

## Làm trang Tổng quan cho khách

1. Đưa AI file `templates/modules/overview/HUONG_DAN_THIET_KE_TONG_QUAN.md` kèm brief của khách. AI giao lại một thư mục.
2. Bấm **+ Import Library**, chọn thư mục đó, kiểm tra tên khách, bấm **Thêm vào thư viện**.
3. Đánh dấu trang mới ở mục Sections. Trang Tổng quan cũ tự bỏ chọn.

Không đạt điều kiện thì Builder liệt kê từng lỗi. Chép nguyên phần đó gửi lại cho AI để sửa. Nhập bản sửa của trang đã có trong thư viện thì đặt tên khác, ví dụ thêm "v2".

## Chưa làm được

- Tải logo lên: phải chép file vào `proposals/demo/assets/` rồi gõ đường dẫn.
- Xuất PDF theo lựa chọn.
- Nhập luồng Loyalty không đạt điều kiện: Builder liệt kê từng lỗi, chép nguyên phần đó gửi lại cho AI đã làm luồng để sửa. Danh sách điều kiện ở mục 3 của `templates/modules/flow/HUONG_DAN_THIET_KE_LUONG.md`.
- Đổi tên thư mục của luồng đã chọn trong proposal: Builder sẽ báo không tìm thấy luồng, cần chọn lại.
- Build đè lên mã cũ: đổi mã khác hoặc xóa thư mục cũ trong `output/`.
- Sửa chữ và ảnh bên trong từng section.
