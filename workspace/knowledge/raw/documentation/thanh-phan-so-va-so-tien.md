---
title: "Số, Số tiền"
source_url: https://docs.cnvcdp.com/thanh-phan/so-va-so-tien
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Số, Số tiền

# Số, Số tiền Chỉ Dynamic Action

## Trang này để làm gì

Hai ô để khách nhập con số: Số nhận số nguyên (số lượng, số người, tuổi…); Số tiền nhận số tiền, có dấu phân cách hàng nghìn và phần thập phân. Cả hai đặt được khoảng giá trị cho phép.

- Dùng được ở: Dynamic Action

- Nhóm trong thư viện: Inputs

- Đặt ở: trong một [Block](/thanh-phan/block)

Đường dẫn: Chiến dịch → Dynamic Action → mở một Dynamic Action → tab Layout → chọn ô trên danh sách thành phần. Thêm mới: bấm + cạnh Thành phần → nhóm Inputs .

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Dữ liệu | Ghi vào | Cột Data Hub nhận câu trả lời - xem [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu#ghep-cot) | Chưa cài đặt |
| Nội dung | Tiêu đề | Nhãn phía trên ô | Số / Số tiền |
| | Gợi ý | Chữ mờ trong ô khi khách chưa nhập | Nhập |
| Cài đặt | Giá trị … đến … | Số nhỏ nhất và số lớn nhất được nhập. Để trống ô nào thì không giới hạn đầu đó. Số lớn nhất phải lớn hơn số nhỏ nhất | Trống |
| | Bắt buộc | Tích thì khách phải nhập mới gửi được | Không tích |
Riêng Số tiền có thêm nhóm Định dạng :

| Mục | Ý nghĩa |
| --- | --- |
| Hiển thị dấu phân cách hàng nghìn | Tích thì số khách gõ tự chia nhóm ba chữ số cho dễ đọc |
| Hiển thị … số chữ số thập phân | Tích và nhập số chữ số sau dấu thập phân được phép gõ |
| Xem trước | Con số mẫu trình bày theo định dạng vừa chọn |

## Trên Mini App

| Ô | Kiểm tra | Thông báo khi sai |
| --- | --- | --- |
| Số | Chỉ nhận chữ số (không âm, không thập phân) | Số không hợp lệ |
| | Nhỏ hơn số nhỏ nhất | Vui lòng nhập số lớn hơn hoặc bằng … |
| | Lớn hơn số lớn nhất | Vui lòng nhập số nhỏ hơn hoặc bằng … |
| Số tiền | Nhỏ hơn số nhỏ nhất | Số tiền phải lớn hơn hoặc bằng … |
| | Lớn hơn số lớn nhất | Số tiền phải nhỏ hơn hoặc bằng … |
Bàn phím số tự bật khi khách chạm vào ô.

## Lưu ý

- Cần số có phần thập phân (cân nặng, chiều cao…) thì dùng Số tiền và bật số chữ số thập phân, vì ô Số chỉ nhận số nguyên.

- Hai ô này dùng được trong [điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi#cau-tra-loi) với phép so sánh lớn hơn , nhỏ hơn .

## Liên quan

- [Thu thập thông tin bằng ô nhập liệu](/chien-dich/dynamic-action/o-nhap-lieu)

- [Điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi)
