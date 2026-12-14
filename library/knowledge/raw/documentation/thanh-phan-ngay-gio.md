---
title: "Ngày giờ"
source_url: https://docs.cnvcdp.com/thanh-phan/ngay-gio
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Ngày giờ

# Ngày giờ Chỉ Dynamic Action

## Trang này để làm gì

Ô Ngày giờ để khách chọn một ngày , hoặc ngày kèm giờ : ngày sinh, ngày hẹn, giờ muốn được gọi lại… Khách bấm vào ô thì bảng chọn ngày giờ mở ra.

- Dùng được ở: Dynamic Action

- Nhóm trong thư viện: Thời gian

- Đặt ở: trong một [Block](/thanh-phan/block)

Đường dẫn: Chiến dịch → Dynamic Action → mở một Dynamic Action → tab Layout → chọn ô trên danh sách thành phần. Thêm mới: bấm + cạnh Thành phần → nhóm Thời gian .

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Dữ liệu | Ghi vào | Cột Data Hub nhận câu trả lời - xem [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu#ghep-cot) | Chưa cài đặt |
| Nội dung | Tiêu đề | Nhãn phía trên ô | Ngày giờ |
| | Gợi ý | Chữ mờ trong ô khi khách chưa chọn | Trống |
| | Dạng hiển thị | Khách chọn những gì và hiện theo kiểu nào - xem bảng dưới | DD/MM/YYYY, HH:MM |
| | Thời gian được chọn | Giới hạn khoảng ngày chọn được - xem [Thời gian được chọn](#gioi-han) | Tất cả thời gian |
| Cài đặt | Bắt buộc | Tích thì khách phải chọn mới gửi được | Không tích |

### Dạng hiển thị

| Lựa chọn | Khách chọn | Ví dụ |
| --- | --- | --- |
| DD/MM/YYYY | Chỉ ngày | 25/12/2026 |
| DD/MM/YYYY, AM/PM | Ngày và giờ, kiểu 12 giờ | 25/12/2026, 02:30 pm |
| DD/MM/YYYY, HH:MM | Ngày và giờ, kiểu 24 giờ | 25/12/2026, 14:30 |
| DD/MM/YYYY, HH:MM:SS | Ngày, giờ, có cả giây | 25/12/2026, 14:30:00 |
| YYYY-MM-DD | Chỉ ngày, năm viết trước | 2026-12-25 |
| YYYY-MM-DD, HH:MM | Ngày và giờ, năm viết trước | 2026-12-25, 14:30 |
| YYYY-MM-DD HH:MM:SS | Ngày, giờ, có cả giây, năm viết trước | 2026-12-25, 14:30:00 |

### Thời gian được chọn

| Lựa chọn | Khách chọn được |
| --- | --- |
| Tất cả thời gian | Ngày bất kỳ |
| Kể từ ngày hiện tại | Từ hôm nay trở đi - dùng cho đặt lịch hẹn |
| Chỉ thời gian quá khứ | Từ hôm nay trở về trước - dùng cho ngày sinh, ngày mua hàng |

## Liên quan

- [Lịch](/thanh-phan/lich) - tờ lịch hiện sẵn trên trang, chọn được nhiều ngày

- [Thu thập thông tin bằng ô nhập liệu](/chien-dich/dynamic-action/o-nhap-lieu)
