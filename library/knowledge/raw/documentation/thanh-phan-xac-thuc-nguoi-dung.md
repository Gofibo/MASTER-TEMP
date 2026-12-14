---
title: "Số điện thoại, Họ và tên (Xác thực người dùng)"
source_url: https://docs.cnvcdp.com/thanh-phan/xac-thuc-nguoi-dung
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Số điện thoại, Họ và tên (Xác thực người dùng)

# Số điện thoại, Họ và tên (Xác thực người dùng) Chỉ Dynamic Action

## Trang này để làm gì

Nhóm Xác thực người dùng có hai ô: Số điện thoại và Họ và tên . Khách không phải gõ : khách bấm vào ô, Zalo hỏi quyền chia sẻ số điện thoại, khách đồng ý thì ô được điền sẵn và khoá lại. Dữ liệu thu về vì thế đúng là số điện thoại Zalo của khách.

- Dùng được ở: Dynamic Action

- Nhóm trong thư viện: Xác thực người dùng

- Đặt ở: trong một [Block](/thanh-phan/block)

Đường dẫn: Chiến dịch → Dynamic Action → mở một Dynamic Action → tab Layout → chọn ô trên danh sách thành phần. Thêm mới: bấm + cạnh Thành phần → nhóm Xác thực người dùng .

## Cấu hình

Hai ô có cùng các mục:

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Dữ liệu | Ghi vào | Cột Data Hub nhận giá trị của ô - xem [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu#ghep-cot) | Chưa cài đặt |
| Nội dung | Tiêu đề | Nhãn phía trên ô | Số điện thoại / Họ và tên |
| | Gợi ý | Chữ mờ trong ô khi chưa xác thực | Yêu cầu xác thực |
| Cài đặt | Bắt buộc | Tích thì khách phải xác thực mới gửi được biểu mẫu | Không tích |

## Trên Mini App

| Ô | Điền gì | Khi nào điền |
| --- | --- | --- |
| Số điện thoại | Số điện thoại Zalo của khách | Ngay khi mở trang nếu khách đã từng chia sẻ số điện thoại với Mini App; chưa thì khi khách bấm vào ô và đồng ý với Zalo |
| Họ và tên | Họ tên trong hồ sơ khách hàng trên CNV CDP; chưa có hồ sơ thì lấy tên Zalo | Cùng lúc với số điện thoại - chưa có số điện thoại thì ô tên để trống |

- Ô đã điền thì khoá , khách không sửa được.

- Khách từ chối chia sẻ thì ô vẫn trống; ô Bắt buộc sẽ chặn gửi biểu mẫu.

## So với ô Số điện thoại của nhóm Inputs

| | Xác thực người dùng → Số điện thoại | Inputs → [Số điện thoại](/thanh-phan/so-dien-thoai) |
| --- | --- | --- |
| Khách làm gì | Bấm và đồng ý với Zalo | Tự gõ |
| Số có chắc là của khách | Có, lấy từ Zalo | Không, khách gõ số nào cũng được |
| Dùng khi | Cần gắn dữ liệu với đúng khách hàng | Hỏi số của người khác: người nhận hàng, người được giới thiệu… |

## Lưu ý

- Muốn hỏi quyền ngay lúc mở trang , trước khi khách chạm vào ô, bật [Yêu cầu quyền](/chien-dich/dynamic-action/kich-hoat#yeu-cau-quyen) → Xác thực số điện thoại .

- Hai ô này dùng được làm trường của [điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi#cau-tra-loi) trên Block.

## Liên quan

- [Thu thập thông tin bằng ô nhập liệu](/chien-dich/dynamic-action/o-nhap-lieu)

- [Cài đặt và kích hoạt](/chien-dich/dynamic-action/kich-hoat)
