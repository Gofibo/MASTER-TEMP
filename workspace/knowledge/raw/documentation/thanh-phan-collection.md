---
title: "Collection"
source_url: https://docs.cnvcdp.com/thanh-phan/collection
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Collection

# Collection

## Trang này để làm gì

Collection hiển thị một danh sách lấy từ nguồn dữ liệu : bạn thiết kế mẫu trình bày cho một dòng , Collection tự lặp mẫu đó cho từng dòng dữ liệu. Dùng cho danh sách chi nhánh, danh sách lịch hẹn, kết quả tra cứu…

- Dùng được ở: CNV Studio, Dynamic Action

- Nhóm trong thư viện: Dữ liệu

- Đặt ở: trong một [Block](/thanh-phan/block)

- Cần có trước: một [Nguồn dữ liệu](/chien-dich/nguon-du-lieu) đang hoạt động, trả về danh sách

Đường dẫn: [mở màn hình thiết kế](/thiet-ke-trang/man-hinh#mo) → tab Layout → chọn dòng Collection trên danh sách thành phần.

## Cách hoạt động

- Chọn nguồn dữ liệu Collection gọi nguồn dữ liệu mỗi khi khách mở trang và nhận về một danh sách.

- Thiết kế mẫu cho một dòng Thêm các thành phần vào bên trong Collection, giống thêm vào một Block: [Nội dung](/thanh-phan/noi-dung), [Hình ảnh](/thanh-phan/hinh-anh), [Tiêu đề](/thanh-phan/tieu-de)… Ở ô Nội dung, chèn trường của nguồn dữ liệu (tên, địa chỉ, giá…).

- Mini App lặp mẫu cho từng dòng Mỗi dòng dữ liệu hiện thành một ô theo đúng mẫu, tối đa bằng số ở mục Giới hạn .

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Cấu hình nguồn dữ liệu | Nguồn dữ liệu | Nguồn cấp danh sách. Chỉ liệt kê nguồn đang hoạt động và trả về dạng danh sách | Chưa chọn |
| | Đường dẫn | Trường chứa danh sách trong dữ liệu trả về, khi danh sách nằm lồng bên trong một trường khác | Trống |
| | Danh sách tham số | Hiện khi nguồn dữ liệu cần tham số (ví dụ số điện thoại để tra cứu). Điền Giá trị cho từng tham số; chèn được biến | Trống |
| Kiểu hiển thị | Lưới | Các ô xếp thành nhiều cột, tràn xuống hàng dưới | - |
| | Danh sách | Mỗi ô một hàng, xếp từ trên xuống | - |
| | Cuộn ngang | Các ô nằm trên một hàng, khách vuốt ngang để xem tiếp | - |
| | Bố cục | Số ô trên một hàng, áp dụng cho Lưới và Cuộn ngang | 2 |
| Cài đặt | Giới hạn | Số dòng dữ liệu tối đa được hiển thị | 4 |
| | Khoảng cách | Khoảng cách giữa các ô, tính bằng px | 10 |

## Lưu ý

- Chưa chọn Nguồn dữ liệu thì phần bên trong Collection hiện một lần , như một Block thường.

- Trên khung điện thoại của màn hình thiết kế, Collection lặp mẫu đúng bằng số ở Giới hạn để bạn hình dung bố cục. Dữ liệu thật chỉ có khi khách mở trang trên Mini App.

- Nguồn dữ liệu trả về một bản ghi (không phải danh sách) thì dùng [Hiển thị dữ liệu](/thanh-phan/hien-thi-du-lieu).

## Liên quan

- [Nguồn dữ liệu](/chien-dich/nguon-du-lieu) - khai báo nguồn cấp dữ liệu

- [Hiển thị dữ liệu](/thanh-phan/hien-thi-du-lieu)

- [Nội dung](/thanh-phan/noi-dung#du-lieu) - chèn trường dữ liệu vào đoạn văn
