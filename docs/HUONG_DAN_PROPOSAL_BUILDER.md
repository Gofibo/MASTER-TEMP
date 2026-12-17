# Hướng dẫn dùng Proposal Builder

## Mở

Mac: nhấp đúp `Open-Builder.command`. Windows: nhấp đúp `Open-Builder.cmd`. Trình duyệt tự mở. Giữ cửa sổ lệnh trong lúc dùng.
Nếu không tự mở, vào http://127.0.0.1:8765/proposal-builder/

## Làm một proposal

1. Màn **Proposal**: điền tên khách, bấm **Tạo proposal**. Trang Tổng quan có sẵn.
2. Kéo thả logo khách vào ô logo.
3. Bấm **+ Thêm phần** để thêm Mini App, Loyalty, CRM… Được thêm nhiều phần cùng loại, riêng Tổng quan và Loyalty chỉ có một. **Đổi trang khác** để dùng trang Tổng quan của khách.
4. Trong Loyalty bấm **+ Thêm luồng**.
5. Sửa tên tab ngay trên dòng. Kéo tay nắm hoặc bấm ↑ ↓ để đổi thứ tự. Nút gạt để bật, tắt.
6. Xem trước ở bên phải, đổi được máy tính và điện thoại.
7. Bấm **Xuất proposal**, rồi **Mở thư mục**. Gửi cả thư mục cho khách, nhấp đúp `index.html` là xem được.

Mọi thay đổi **tự lưu**. Mở lại ở danh sách Proposal là làm tiếp được.

**Chưa xuất được** thì mục cần xử lý hiện màu đỏ ngay tại chỗ: thiếu tên khách, Loyalty chưa có luồng, thiếu file, hoặc nội dung chưa duyệt (có nút **Duyệt** tại đó).

## Sửa riêng một phần cho khách

Bấm **Mở file** ở phần đó, sửa rồi lưu, khung xem trước tự cập nhật. Phần đã sửa có nhãn **Đã sửa tay** và được giữ nguyên khi xuất lại, đổi thứ tự, bật tắt hay đổi logo. Builder luôn hỏi trước khi thay bằng bản thư viện.

Sửa file của **luồng Loyalty** hoặc đổi thứ tự, tên tab, logo thì cần bấm **Xuất proposal** lần nữa để vào bản giao.

## Thêm nội dung vào thư viện

1. Đưa AI file guideline của loại cần làm trong `docs/` (ví dụ `docs/SECTION_06_CRM.md`), kèm brief. AI giao lại một thư mục.
2. Màn **Thư viện** → **+ Nhập module** → chọn loại → chọn thư mục. Builder tự kiểm tra.
3. Có lỗi: bấm **Chép danh sách để gửi lại AI**. Đạt: xem trước, điền tên, mô tả, thẻ, rồi **Lưu vào thư viện**. Mã tự có.
4. Bấm **Duyệt** khi nội dung đã đúng.

**Có bản sửa** của mục đang có: bấm **Cập nhật bản mới** ở mục đó. Mã giữ nguyên, bản cũ được giữ, proposal đang dùng không đổi. Trong proposal hiện nhãn "Thư viện có bản…", bấm **Lấy bản mới** nếu muốn dùng.

## Các thư mục

| Thư mục | Chứa gì |
|---|---|
| `output/<mã>/` | Proposal của khách. Gửi cả thư mục này |
| `output/_noi-bo/<mã>/` | Bản của lần xuất trước và các phần đang tắt. **Không gửi khách**. Nút **Bản lần trước** mở chỗ này |

Cả hai được lưu lên GitHub (repo riêng tư) mỗi khi cậu bảo Claude push, không tự động.

## Chưa có

Báo giá, Tiến độ, xuất PDF, bản tiếng Anh.
