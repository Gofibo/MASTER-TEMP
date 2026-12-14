---
title: "Trigger Data Hub"
source_url: https://docs.cnvcdp.com/chien-dich/trigger/data-hub
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Trigger Data Hub

# Trigger Data Hub

## Trang này để làm gì

Hướng dẫn các loại trigger của ứng dụng Data Hub (nhóm CNV Product): khởi động chiến dịch từ các dòng trong một bảng dữ liệu tuỳ biến của bạn - bảng đăng ký sự kiện, phiếu bảo hành, dữ liệu nhập từ file, dữ liệu Dynamic Action đổ về. Bảng Data Hub là gì xem [Data Hub](/data-hub/tong-quan).
Phần dùng chung (panel, điều kiện, lịch định kỳ) xem ở [Trigger - phần dùng chung](/chien-dich/trigger/phan-chung).

## Năm loại trigger

| Loại trigger | Chạy khi |
| --- | --- |
| Một lần với tất cả dòng dữ liệu | Một lượt lúc kích hoạt, cho mọi dòng thoả điều kiện, rồi tự kết thúc |
| Định kỳ | Lặp lại theo lịch, mỗi lần cho các dòng thoả điều kiện lúc đó |
| Khi dòng dữ liệu được thêm mới | Mỗi lần bảng có dòng mới |
| Khi dòng dữ liệu được cập nhật | Mỗi lần một cột bạn chọn đổi giá trị |
| Khi có dòng dữ liệu được thêm mới hoặc cập nhật | Cả hai trường hợp trên |

## Chọn bảng Data Hub

Mọi loại trigger Data Hub đều phải chỉ ra bảng nào . Các khối bên dưới (chọn cột, điều kiện) chỉ hiện sau khi đã chọn bảng.

[Image: Ô chọn Data Hub đang mở, danh sách Data Hub kèm nút Tiếp]
Chọn bảng cho trigger Khi dòng dữ liệu được thêm mới. Tên Data Hub trong ảnh là dữ liệu minh hoạ.
- Ô Data Hub (bắt buộc) - bấm để mở, có ô tìm kiếm.

- Danh sách Data Hub - bước 1, chọn Data Hub chứa bảng.

- Tiếp › - sang bước 2: danh sách bảng của Data Hub đó, bấm Chọn ở bảng cần dùng.

Chọn xong, ô hiện Tên Data Hub › Tên bảng , kèm biểu tượng mở bảng dữ liệu trong Data Hub để bạn kiểm tra lại các cột. Đổi sang bảng khác thì các điều kiện và cột đã tích bị xoá, phải chọn lại.
Trigger Định kỳ chọn bảng bằng hai ô
Với loại Định kỳ , khối lịch nằm trên , bên dưới là hai ô riêng Data Hub và Data Table (cả hai bắt buộc). Đổi Data Hub thì ô Data Table bị xoá. Loại này không có khối chọn cột.

## Khối chọn cột theo loại trigger

| Loại trigger | Khối chọn cột |
| --- | --- |
| Một lần với tất cả dòng dữ liệu | Không có, chỉ có điều kiện |
| Khi dòng dữ liệu được thêm mới | Chọn trường bắt buộc cần có dữ liệu khi thêm mới - chọn một cột; dòng mới để trống cột đó bị bỏ qua |
| Khi dòng dữ liệu được cập nhật | Chọn trường có dữ liệu thay đổi - tích một hoặc nhiều cột, có Chọn tất cả / Bỏ chọn; chạy khi bất kỳ cột đã tích đổi giá trị |
| Khi có dòng dữ liệu được thêm mới hoặc cập nhật | Giống loại cập nhật |
| Định kỳ | Không có |
Cột đã tích ở loại cập nhật là sự kiện bạn muốn bắt. Ví dụ bảng phiếu bảo hành có cột Trạng thái : tích riêng cột này để chiến dịch chỉ chạy khi trạng thái phiếu đổi, không chạy mỗi lần nhân viên sửa ghi chú.

## Điều kiện trên bảng Data Hub

Khối + Thêm điều kiện dùng các cột của bảng làm trường, ghép Và / Hoặc như [phần dùng chung](/chien-dich/trigger/phan-chung#dieu-kien). Ngoài các kiểu chữ, số, ngày thông thường, bảng Data Hub có thêm vài kiểu cột với toán tử riêng:

| Kiểu cột | Toán tử |
| --- | --- |
| Lựa chọn, Số điện thoại | Là · Khác · Rỗng · Không rỗng |
| Lịch, Hộp chọn nhiều lựa chọn | Chứa · Không chứa · Rỗng · Không rỗng |
| Ngày giờ | Sau · Trước · Là · Khác · Rỗng · Không rỗng |
Với loại Định kỳ, cột kiểu ngày có thêm lựa chọn Ngày cụ thể / Sử dụng công thức ; các cột kiểu công thức không dùng làm điều kiện được.

## Ví dụ

| Tôi muốn… | Loại trigger | Cấu hình gợi ý |
| --- | --- | --- |
| Gửi xác nhận khi khách vừa đăng ký sự kiện qua Dynamic Action | Khi dòng dữ liệu được thêm mới | Bảng đăng ký, cột bắt buộc là số điện thoại |
| Báo khách khi phiếu bảo hành xử lý xong | Khi dòng dữ liệu được cập nhật | Tích cột trạng thái, điều kiện trạng thái là Hoàn tất |
| Gửi thư cảm ơn cho cả danh sách vừa nhập từ file | Một lần với tất cả dòng dữ liệu | Điều kiện theo cột đợt nhập nếu bảng có |
| Báo cáo đăng ký mới mỗi sáng | Định kỳ | Mỗi 1 Ngày lúc 08:00, điều kiện ngày tạo |

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Không thấy khối chọn cột hay nút Thêm điều kiện | Chưa chọn bảng, hoặc bảng chưa có cột | Chọn đủ Data Hub › bảng; kiểm tra bảng trong Data Hub |
| Điều kiện cũ biến mất | Vừa đổi sang bảng khác | Đặt lại điều kiện theo cột của bảng mới |
| Chiến dịch cập nhật chạy liên tục | Tích quá nhiều cột | Chỉ tích cột là sự kiện thật |

## Bước tiếp theo

- [Thư viện Hành động → Data Hub](/chien-dich/thu-vien-hanh-dong#data-hub) - ghi, sửa, tìm dòng dữ liệu ở các bước sau.

- [Thư viện Trigger](/chien-dich/thu-vien-trigger).
