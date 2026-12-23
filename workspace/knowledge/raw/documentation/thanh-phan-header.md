---
title: "Header"
source_url: https://docs.cnvcdp.com/thanh-phan/header
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Header

# Header

## Trang này để làm gì

Header là thanh trên cùng của trang. Mỗi trang có sẵn một Header, không thêm hay xoá được; bạn chỉnh nền, chiều cao và nội dung bên trong.

- Dùng được ở: CNV Studio, Dynamic Action

- Vị trí: dòng Header ở đầu danh sách thành phần, không nằm trong thư viện

Đường dẫn: [mở màn hình thiết kế](/thiet-ke-trang/man-hinh#mo) → tab Layout → chọn dòng Header

## Cấu hình chung

| Nhóm | Mục | Ý nghĩa |
| --- | --- | --- |
| Hành vi cuộn | Cố định vị trí | Header luôn nằm trên cùng khi khách cuộn trang |
| | Cuộn theo body | Header trôi đi cùng nội dung |
| Style mặc định | Nền | Màu: tô một màu. Hình ảnh: dùng ảnh làm nền, kèm ba ô Background-position, Background-size, Background-repeat như [nền của Block](/thanh-phan/block#style) |
| | Height | Chiều cao của Header, đơn vị px hoặc % |
| | Bottom-left, Bottom-right | Bo hai góc dưới của Header, tính bằng px |
Vị trí của phần thân trang so với Header (nằm dưới Header hay luồn xuống dưới Header) cài ở [Trang → Vị trí body](/thanh-phan/trang#vi-tri-body).

## Nội dung bên trong Header

Phần này khác nhau giữa hai tính năng.

### Ở CNV Studio Chỉ CNV Studio

Header là một vùng chứa như Block : chọn dòng Header rồi [thêm thành phần](/thiet-ke-trang/thao-tac#them) vào. Thường dùng [Thông tin user](/thanh-phan/thong-tin-user) và [Tìm kiếm](/thanh-phan/tim-kiem). Bấm mũi tên cạnh dòng Header để thấy các thành phần bên trong.

### Ở Dynamic Action Chỉ Dynamic Action

Đầu bảng cấu hình có công tắc chọn kiểu Header:

| Kiểu | Header gồm gì |
| --- | --- |
| Mặc định | Thanh tiêu đề dựng sẵn: icon điều hướng, logo, tiêu đề. Bật tắt từng phần ở nhóm Thành phần hiển thị |
| Tùy chỉnh | Tự thêm thành phần vào Header như ở CNV Studio. Bấm dấu + ở dòng Thêm thành phần để tùy chỉnh thanh tiêu đề |
Nhóm Thành phần hiển thị của kiểu Mặc định :

| Mục | Ý nghĩa |
| --- | --- |
| Icon điều hướng | Bật để hiện nút điều hướng ở góc trái. Chức năng chọn một trong ba: Icon trở về, Icon home, Icon trở về và home |
| Liên kết (khi có Icon home) | Khách bấm icon home thì mở đi đâu, thường là Màn hình Mini App → Trang chủ - xem [Liên kết](/thiet-ke-trang/lien-ket) |
| Logo | Bật rồi chọn Hình ảnh logo, hiện cạnh tiêu đề |
| Tiêu đề | Bật rồi nhập Nội dung - chữ tiêu đề trên Header |
| Màu chữ | Màu của tiêu đề |

## Trên Mini App

| Nút trên Header Dynamic Action | Khách bấm thì |
| --- | --- |
| Icon trở về | Về trang chủ Mini App |
| Icon home | Mở theo ô Liên kết đã cài. Chưa cài liên kết thì bấm không có gì xảy ra |

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Bấm icon home không có gì xảy ra | Chưa cài ô Liên kết | Chọn Liên kết → Màn hình Mini App → Trang chủ |
| Thành phần đã thêm vào Header không hiện | Header đang ở kiểu Mặc định | Chuyển sang Tùy chỉnh |
| Nội dung đầu trang bị Header che | Vị trí body đang là Trên cùng | Đổi sang Kế tiếp header ở [Trang](/thanh-phan/trang#vi-tri-body), hoặc thêm khoảng trống phía trên Block đầu tiên |

## Liên quan

- [Trang](/thanh-phan/trang) - nền trang, vị trí thân trang

- [Thêm và sắp xếp thành phần](/thiet-ke-trang/thao-tac)
