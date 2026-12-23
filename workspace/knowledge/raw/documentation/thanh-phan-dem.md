---
title: "Đếm"
source_url: https://docs.cnvcdp.com/thanh-phan/dem
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Đếm

# Đếm

## Trang này để làm gì

Đếm hiển thị một câu kèm con số còn lại , tính từ số dòng đã có trong một bảng Data Hub. Ví dụ chương trình có 100 suất, mỗi lượt đăng ký ghi một dòng vào bảng: thành phần hiện Còn 63 suất .

- Dùng được ở: Dynamic Action

- Nhóm trong thư viện: Nâng cao

- Đặt ở: trong một [Block](/thanh-phan/block)

- Cần có trước: một bảng Data Hub nhận dữ liệu đăng ký - xem [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu)

Trang chủ Mini App chưa hiển thị thành phần này
Thư viện của CNV Studio cũng liệt kê Đếm , nhưng trang chủ Mini App hiện chưa vẽ thành phần này. Chỉ dùng Đếm trong Dynamic Action.

Đường dẫn: Chiến dịch → Dynamic Action → mở một Dynamic Action → tab Layout → chọn dòng Đếm trên danh sách thành phần.

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Dữ liệu | Giá trị ban đầu | Tổng số ban đầu, ví dụ 100 suất | Trống |
| | Nội dung | Câu đứng trước con số, ví dụ Số suất còn lại:. Nên luôn điền; để trống thì trước con số có thể hiện chữ null | Trống |
| | Data hub | Data Hub chứa bảng dùng để đếm | Chưa chọn |
| | Table (hiện sau khi chọn Data hub) | Bảng dùng để đếm số dòng | Chưa chọn |

## Con số được tính thế nào

```
Số hiển thị = Giá trị ban đầu − số dòng đang có trong bảng
```

Mini App hiện Nội dung , một dấu cách, rồi đến con số. Ví dụ Nội dung là Số suất còn lại: , Giá trị ban đầu `100`, bảng đang có 37 dòng → khách thấy Số suất còn lại: 63 .

## Lưu ý

- Phải điền đủ Giá trị ban đầu , Data hub và Table . Thiếu một trong ba thì thành phần không hiển thị gì.

- Con số lấy một lần lúc khách mở trang, không tự nhảy khi đang xem.

- Thành phần chỉ hiển thị : bảng đã vượt Giá trị ban đầu thì con số thành số âm, và biểu mẫu vẫn nhận đăng ký. Muốn giới hạn số lượt gửi của mỗi khách, dùng Số lần gửi form của mã QR - xem [Truy cập và Insight](/chien-dich/dynamic-action/truy-cap).

## Liên quan

- [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu)

- [Data Hub là gì?](/data-hub/tong-quan)
