---
title: "Số điện thoại"
source_url: https://docs.cnvcdp.com/thanh-phan/so-dien-thoai
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Số điện thoại

# Số điện thoại Chỉ Dynamic Action

## Trang này để làm gì

Ô Số điện thoại của nhóm Inputs để khách tự gõ một số điện thoại; Mini App kiểm tra số có đúng định dạng Việt Nam trước khi cho gửi.

- Dùng được ở: Dynamic Action

- Nhóm trong thư viện: Inputs

- Đặt ở: trong một [Block](/thanh-phan/block)

Đường dẫn: Chiến dịch → Dynamic Action → mở một Dynamic Action → tab Layout → chọn ô trên danh sách thành phần. Thêm mới: bấm + cạnh Thành phần → nhóm Inputs .
Hai ô cùng tên Số điện thoại
Thư viện có hai ô tên Số điện thoại . Ô ở nhóm Xác thực người dùng lấy số từ Zalo, khách không gõ - xem [Xác thực người dùng](/thanh-phan/xac-thuc-nguoi-dung#so-sanh). Trang này nói về ô ở nhóm Inputs .

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Dữ liệu | Ghi vào | Cột Data Hub nhận câu trả lời - xem [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu#ghep-cot) | Chưa cài đặt |
| Nội dung | Tiêu đề | Nhãn phía trên ô | Số điện thoại |
| | Gợi ý | Chữ mờ trong ô khi khách chưa gõ | Nhập |
| Cài đặt | Bắt buộc | Tích thì khách phải nhập mới gửi được | Không tích |

## Trên Mini App

- Bàn phím số tự bật khi khách chạm vào ô.

- Số hợp lệ: bắt đầu bằng `0` hoặc `+84`, theo sau là 9 chữ số (ví dụ `0901234567`, `+84901234567`). Sai định dạng thì ô báo Số điện thoại không hợp lệ và không gửi được.

- Mini App chỉ kiểm tra định dạng, không kiểm tra số có thật hay có phải của khách.

## Liên quan

- [Số điện thoại, Họ và tên (Xác thực người dùng)](/thanh-phan/xac-thuc-nguoi-dung)

- [Thu thập thông tin bằng ô nhập liệu](/chien-dich/dynamic-action/o-nhap-lieu)
