---
title: "Hình ảnh"
source_url: https://docs.cnvcdp.com/thanh-phan/hinh-anh
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Hình ảnh

# Hình ảnh

## Trang này để làm gì

Hình ảnh hiển thị một ảnh: ảnh bạn tải lên, hoặc ảnh lấy từ một biến hay một nguồn dữ liệu (ví dụ ảnh của từng chi nhánh trong danh sách).

- Dùng được ở: CNV Studio, Dynamic Action

- Nhóm trong thư viện: Văn bản và Phương tiện

- Đặt ở: trong một [Block](/thanh-phan/block), [Collection](/thanh-phan/collection) hoặc [Hiển thị dữ liệu](/thanh-phan/hien-thi-du-lieu)

Đường dẫn: [mở màn hình thiết kế](/thiet-ke-trang/man-hinh#mo) → tab Layout → chọn dòng Hình ảnh trên danh sách thành phần.

## Cấu hình

### Tải ảnh lên

| Mục | Ý nghĩa | Mặc định |
| --- | --- | --- |
| Chọn từ (dòng trên) | Hình ảnh: dùng một ảnh cố định. Biến: lấy ảnh từ một biến, mỗi khách thấy một ảnh khác nhau | Hình ảnh |
| Chọn từ (dòng dưới, khi chọn Hình ảnh) | Tải lên: chọn ảnh từ máy hoặc từ thư viện ảnh của cửa hàng. Nguồn dữ liệu: lấy đường dẫn ảnh từ một trường của nguồn dữ liệu, dùng khi thành phần nằm trong [Collection](/thanh-phan/collection) hoặc [Hiển thị dữ liệu](/thanh-phan/hien-thi-du-lieu) | Tải lên |
| Hình ảnh | Ảnh đã chọn, hoặc trường chứa đường dẫn ảnh | Trống |
| Biến (khi chọn Biến) | Biến chứa đường dẫn ảnh | Trống |

### Kích thước hiển thị

| Mục | Ý nghĩa | Mặc định |
| --- | --- | --- |
| Tỉ lệ ảnh | Tự động giữ tỉ lệ gốc của ảnh; 1:1, 4:3, 16:9, 3:1 ép khung ảnh về tỉ lệ đó | Tự động |
| Kích thước (chỉ khi tỉ lệ là Tự động) | Tự động: ảnh rộng hết cột chứa nó. Tùy chỉnh: tự nhập Width và Height, đơn vị px hoặc % | Tự động |
| Object-position | Khi ảnh bị cắt để vừa khung, giữ lại phần nào của ảnh: Top, Bottom, Left, Right, Center | Center |
| Object-fit | Cách ảnh lấp khung: Cover phủ kín khung, cắt phần thừa; Contain hiện trọn ảnh, có thể hở hai bên; Fill kéo giãn cho vừa; None giữ kích thước gốc | Cover |
| Căn lề | Trái, giữa hoặc phải, khi ảnh hẹp hơn cột chứa nó | - |

### Style

| Mục | Ý nghĩa | Mặc định |
| --- | --- | --- |
| Radius | Bo góc ảnh, chung cho bốn góc hoặc từng góc riêng | 0 |

## Lưu ý

- Thành phần Hình ảnh không có ô liên kết . Muốn khách bấm vào ảnh thì đặt ảnh trong một Block rồi gắn [liên kết](/thiet-ke-trang/lien-ket#block) cho Block đó, hoặc dùng [Banner Slider](/thanh-phan/banner-slider) với một ảnh.

- Ảnh nặng làm trang mở chậm. Nên dùng ảnh rộng khoảng 750 - 1080px, nén trước khi tải lên.

- Ảnh có tỉ lệ khác nhau đặt cạnh nhau sẽ lệch chiều cao; chọn cùng một Tỉ lệ ảnh cho đều.

## Liên quan

- [Banner Slider](/thanh-phan/banner-slider) - nhiều ảnh tự chuyển, mỗi ảnh một liên kết

- [Block](/thanh-phan/block) - đặt ảnh làm nền của một khối

- [Nguồn dữ liệu](/chien-dich/nguon-du-lieu)
