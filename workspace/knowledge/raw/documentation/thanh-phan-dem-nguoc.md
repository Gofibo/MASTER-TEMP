---
title: "Đếm ngược"
source_url: https://docs.cnvcdp.com/thanh-phan/dem-nguoc
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Đếm ngược

# Đếm ngược

## Trang này để làm gì

Đếm ngược hiển thị đồng hồ đếm lùi tới một thời điểm bạn đặt trước, ví dụ giờ kết thúc flash sale hay hạn chót đăng ký.

- Dùng được ở: CNV Studio, Dynamic Action

- Nhóm trong thư viện: Văn bản và Phương tiện

- Đặt ở: trong một [Block](/thanh-phan/block)

Đường dẫn: [mở màn hình thiết kế](/thiet-ke-trang/man-hinh#mo) → tab Layout → chọn dòng Đếm ngược trên danh sách thành phần.

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Kiểu đếm ngược | Kiểu | Kiểu 1, Kiểu 2, Kiểu 3 - ba cách trình bày các ô số. Chọn rồi xem ngay trên khung điện thoại | Kiểu 1 |
| Cài đặt thời gian | Đếm đến | Ngày và giờ đồng hồ về 0 | 00:00 của ngày thêm thành phần |
| | Dạng hiển thị | Hiện những đơn vị nào: DD:HH:MM:SS, DD:HH:MM, HH:MM:SS, HH:MM (DD ngày, HH giờ, MM phút, SS giây) | HH:MM:SS |
| Kích thước (chỉ Kiểu 1) | Width, Height | Chiều rộng và chiều cao của mỗi ô số, tính bằng px | 30 × 30 |
| Style | Màu dấu phân cách | Màu dấu : giữa các ô số | - |
| | Kiểu chữ | Cỡ và độ đậm của chữ số - xem [Kiểu chữ](/thiet-ke-trang/mau-va-kieu-chu#kieu-chu) | Kiểu chữ mặc định |
| | Màu chữ | Màu chữ số | #000000 |
| | Màu nền | Màu nền của ô số | #3E97FF |
| | Radius (Kiểu 1 và Kiểu 3) | Bo góc ô số | 0 |
| | Khoảng cách | Khoảng cách giữa các ô số, tính bằng px | 10 |

## Lưu ý

- Đếm đến tính theo giờ Việt Nam (GMT+7).

- Chọn Dạng hiển thị không có DD (ngày) cho thời điểm còn xa hơn 24 giờ thì ô giờ sẽ hiện số lớn hơn 24. Còn nhiều ngày thì nên chọn dạng có DD .

- Đồng hồ chỉ để hiển thị: hết giờ, các thành phần khác trên trang không tự ẩn . Chương trình kết thúc thì bạn tự gỡ khối đó, hoặc với Dynamic Action thì đặt Thời gian kết thúc - xem [Cài đặt và kích hoạt](/chien-dich/dynamic-action/kich-hoat).

## Liên quan

- [Block](/thanh-phan/block)

- [Màu sắc và kiểu chữ](/thiet-ke-trang/mau-va-kieu-chu)
