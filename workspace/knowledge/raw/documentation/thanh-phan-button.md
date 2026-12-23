---
title: "Button"
source_url: https://docs.cnvcdp.com/thanh-phan/button
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Button

# Button

## Trang này để làm gì

Button là nút bấm đặt ở giữa trang : khách bấm thì mở một màn hình Mini App, một trang web, một trang khác… Button khác [Nút cuối trang](/thanh-phan/nut-cuoi-trang) của Dynamic Action - nút cuối trang nằm cố định dưới đáy và là nơi duy nhất gửi biểu mẫu .

- Dùng được ở: CNV Studio, Dynamic Action

- Nhóm trong thư viện: Tương tác

- Đặt ở: trong một [Block](/thanh-phan/block)

Đường dẫn: [mở màn hình thiết kế](/thiet-ke-trang/man-hinh#mo) → tab Layout → chọn dòng Button trên danh sách thành phần.

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Style | Width | Chiều rộng nút, tính bằng % của cột chứa nút | 100% |
| | Height | Chiều cao nút, tính bằng px | 45 |
| | Padding | Khoảng đệm giữa mép nút và chữ | 10 |
| | Radius | Bo góc nút | 6 |
| Liên kết | Liên kết đến | Khách bấm nút thì mở đi đâu - xem [Liên kết](/thiet-ke-trang/lien-ket) | Trống |
| Style (nền) | Nền | Màu: tô một màu. Hình ảnh: dùng ảnh làm nền nút, kèm ba ô Background-position, Background-size, Background-repeat như [nền của Block](/thanh-phan/block#style) | Màu #3461FF |
| Hiển thị | Thành phần | Nội dung nằm trên nút. Bấm Thêm vào để thêm, tối đa 3 mục; bấm vào một mục để sửa | Một mục chữ Button màu trắng |
Mỗi mục của Thành phần có:

| Mục | Ý nghĩa |
| --- | --- |
| Thành phần | Text, Icon hoặc Hình ảnh |
| Nội dung | Chữ hiển thị trên nút |
| Kiểu chữ | Cỡ và độ đậm của chữ (chỉ với Text) |
| Màu chữ | Màu chữ trên nút |
Hiện chỉ nên dùng loại Text
Loại Icon và Hình ảnh chưa có ô để chọn icon hay tải ảnh, nên mục đó không hiển thị gì trên nút. Cần nút có hình thì chọn Nền → Hình ảnh , hoặc dùng một [Block](/thanh-phan/block) có nền ảnh và gắn liên kết.

## Loại liên kết của Button

| Loại liên kết | CNV Studio | Dynamic Action |
| --- | --- | --- |
| Màn hình Mini App, Open webview, Open SMS, Trang Solution | Có | Có |
| Trang | Có trong danh sách nhưng không dùng: trang chủ chỉ có một trang | Có |
| Chia sẻ | Có trong danh sách nhưng trang chủ Mini App chưa xử lý | Có |
| Dynamic Action | Không | Không |
| Dynamic Hook | Không | Có - xem [Dynamic Hook](/thiet-ke-trang/lien-ket#dynamic-hook) |
| Hành động | Có | Có |

## Lưu ý

- Button không có loại liên kết Dynamic Action . Cần một nút mở Dynamic Action thì dùng một [Block](/thanh-phan/block) có nền màu, bên trong đặt [Nội dung](/thanh-phan/noi-dung), rồi gắn liên kết Dynamic Action cho Block.

- Button không gửi dữ liệu của các ô nhập trên trang. Muốn thu thông tin khách vừa nhập, dùng [Nút cuối trang](/thanh-phan/nut-cuoi-trang) loại Submit form .

- Chưa gắn Liên kết đến thì bấm nút không có gì xảy ra.

- Khi Dynamic Action đang chạy, không sửa được Button - xem [Khi đang chạy thì bị khoá](/chien-dich/dynamic-action/kich-hoat#bi-khoa).

## Liên quan

- [Liên kết](/thiet-ke-trang/lien-ket)

- [Nút cuối trang](/thanh-phan/nut-cuoi-trang)

- [Hành động](/thiet-ke-trang/hanh-dong)
