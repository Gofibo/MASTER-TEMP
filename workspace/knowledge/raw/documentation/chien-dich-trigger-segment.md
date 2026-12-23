---
title: "Trigger Segment"
source_url: https://docs.cnvcdp.com/chien-dich/trigger/segment
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Trigger Segment

# Trigger Segment

## Trang này để làm gì

Hướng dẫn các loại trigger của ứng dụng Segment : khởi động chiến dịch khi khách vào , rời hoặc đổi thông tin trong một [Segment](/khach-hang/segment), hoặc chạy cho toàn bộ thành viên của Segment một lần / theo lịch.
Ứng dụng Segment chỉ hiện với cửa hàng từ gói Enterprise trở lên.
Vì sao nên dùng trigger Segment
Thay vì viết điều kiện phức tạp trong từng chiến dịch, bạn định nghĩa một Segment một lần (ví dụ khách 90 ngày chưa quay lại ), rồi cho nhiều chiến dịch dùng chung. Sửa định nghĩa Segment là mọi chiến dịch theo đó.

## Năm loại trigger

| Loại trigger | Chạy khi | Dùng cho |
| --- | --- | --- |
| Khi có thành viên vào nhóm | Mỗi lần một khách vừa thoả điều kiện Segment | Chăm sóc ngay khi khách rơi vào nhóm, ví dụ nhóm sắp rời bỏ |
| Khi có thành viên rời nhóm | Mỗi lần một khách không còn thoả điều kiện | Ghi nhận khách đã quay lại, gỡ thẻ, dừng chăm sóc |
| Khi có thành viên cập nhật thông tin | Mỗi lần thành viên của nhóm đổi giá trị ở trường bạn chọn | Theo dõi thay đổi của nhóm khách quan trọng |
| Một lần với tất cả thành viên | Một lượt lúc kích hoạt, cho toàn bộ thành viên hiện có | Gửi một chiến dịch cho cả nhóm |
| Định kỳ | Lặp lại theo lịch, cho các thành viên lúc đến lịch | Nhắc định kỳ cho nhóm |

## Cấu hình

[Image: Form trigger Khi có thành viên vào nhóm với ô Segment đã chọn]
Trigger Khi có thành viên vào nhóm. Tên Segment trong ảnh là dữ liệu minh hoạ.
- Segment (bắt buộc) - gõ để tìm; mỗi dòng có kèm ngày tạo Segment để phân biệt các Segment cùng tên.

- + Thêm điều kiện - lọc thêm trong số thành viên, ví dụ chỉ khách nữ. Xem [Lọc dữ liệu đầu vào](/chien-dich/trigger/phan-chung#dieu-kien).

Hai loại có thêm khối riêng:

- Khi có thành viên cập nhật thông tin : khối Chọn trường có dữ liệu thay đổi với ô tích từng trường và Chọn tất cả / Bỏ chọn , như [trigger cập nhật của Khách hàng](/chien-dich/trigger/du-lieu-goc#cap-nhat). Hãy tích ít nhất một trường để chiến dịch biết theo dõi trường nào.

- Định kỳ : khối Lặp lại hành động đặt lịch như [Lịch chạy định kỳ](/chien-dich/trigger/phan-chung#dinh-ky). Ở đây ô đơn vị không có sẵn giá trị, bạn phải tự chọn.

Với Một lần và Định kỳ , node trigger đếm trước Có N dữ liệu phù hợp .
Tạo chiến dịch thẳng từ Segment
Đang xem một Segment, vào tab [Nguồn sử dụng](/khach-hang/segment-tao-kich-hoat#nguon-su-dung) → Tạo chiến dịch : hộp khởi tạo mở sẵn ứng dụng Segment và điền sẵn Segment đó.

## Ví dụ

| Tôi muốn… | Loại trigger |
| --- | --- |
| Gửi ưu đãi kéo khách quay lại ngay khi khách 90 ngày chưa mua | Khi có thành viên vào nhóm (Segment 90 ngày chưa mua) |
| Ngừng chăm sóc khi khách đã mua lại | Khi có thành viên rời nhóm, hành động gỡ thẻ |
| Mỗi thứ 6 nhắc khách còn lượt chơi game chưa dùng | Định kỳ (Segment Khách còn lượt chơi game nhưng chưa dùng) |

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Không thấy ứng dụng Segment | Cửa hàng dưới gói Enterprise | Nâng gói dịch vụ của cửa hàng |
| Kích hoạt rồi mà không ai vào | Trigger vào nhóm chỉ bắt khách mới vào sau lúc kích hoạt | Dùng thêm Một lần với tất cả thành viên cho thành viên hiện có |

## Bước tiếp theo

[Thư viện Trigger](/chien-dich/thu-vien-trigger).
