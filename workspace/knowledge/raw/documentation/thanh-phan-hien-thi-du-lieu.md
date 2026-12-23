---
title: "Hiển thị dữ liệu"
source_url: https://docs.cnvcdp.com/thanh-phan/hien-thi-du-lieu
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Hiển thị dữ liệu

# Hiển thị dữ liệu

## Trang này để làm gì

Hiển thị dữ liệu lấy một bản ghi từ nguồn dữ liệu và hiện các trường của bản ghi đó theo mẫu bạn thiết kế. Dùng cho thông tin một đơn hàng, một lịch hẹn, kết quả tra cứu bảo hành…

- Dùng được ở: CNV Studio, Dynamic Action

- Nhóm trong thư viện: Dữ liệu

- Đặt ở: trong một [Block](/thanh-phan/block)

- Cần có trước: một [Nguồn dữ liệu](/chien-dich/nguon-du-lieu) đang hoạt động, trả về một bản ghi

Đường dẫn: [mở màn hình thiết kế](/thiet-ke-trang/man-hinh#mo) → tab Layout → chọn dòng Hiển thị dữ liệu trên danh sách thành phần.

## Cấu hình

| Mục | Ý nghĩa | Mặc định |
| --- | --- | --- |
| Nguồn dữ liệu | Nguồn cấp bản ghi. Chỉ liệt kê nguồn đang hoạt động và trả về dạng một bản ghi | Chưa chọn |
| Đường dẫn | Trường chứa bản ghi trong dữ liệu trả về, khi bản ghi nằm lồng bên trong một trường khác | Trống |
| Danh sách tham số | Hiện khi nguồn dữ liệu cần tham số. Điền Giá trị cho từng tham số; chèn được biến | Trống |
Thành phần này không có mục trình bày riêng. Bạn thêm [Nội dung](/thanh-phan/noi-dung), [Hình ảnh](/thanh-phan/hinh-anh), [Tiêu đề](/thanh-phan/tieu-de)… vào bên trong nó, rồi chèn các trường của nguồn dữ liệu vào từng thành phần.

## Lưu ý

- Chưa chọn Nguồn dữ liệu , hoặc nguồn không trả về bản ghi nào, thì phần bên trong vẫn hiện, nhưng các trường dữ liệu không có giá trị.

- Cần hiện nhiều dòng thì dùng [Collection](/thanh-phan/collection).

## Liên quan

- [Nguồn dữ liệu](/chien-dich/nguon-du-lieu)

- [Collection](/thanh-phan/collection)
