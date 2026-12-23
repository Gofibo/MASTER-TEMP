---
title: "Địa chỉ"
source_url: https://docs.cnvcdp.com/thanh-phan/dia-chi
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Địa chỉ

# Địa chỉ Chỉ Dynamic Action

## Trang này để làm gì

Ô Địa chỉ để khách nhập một địa chỉ đầy đủ, gồm hai phần: chọn khu vực hành chính (Tỉnh / Thành, Phường / Xã) từ danh sách có sẵn, và gõ địa chỉ cụ thể (số nhà, tên đường).

- Dùng được ở: Dynamic Action

- Nhóm trong thư viện: Inputs

- Đặt ở: trong một [Block](/thanh-phan/block)

Đường dẫn: Chiến dịch → Dynamic Action → mở một Dynamic Action → tab Layout → chọn ô trên danh sách thành phần. Thêm mới: bấm + cạnh Thành phần → nhóm Inputs .

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Dữ liệu | Ghi vào | Cột Data Hub nhận địa chỉ. Cột kiểu Địa chỉ của Data Hub chỉ ghép được với ô Địa chỉ - xem [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu#ghep-cot) | Chưa cài đặt |
| Nội dung | Địa chỉ mới | Tích: danh sách khu vực theo đơn vị hành chính hai cấp (Tỉnh / Thành → Phường / Xã). Không tích: ba cấp (Tỉnh / Thành → Quận / Huyện → Phường / Xã) | Không tích |
| | Tiêu đề 1, Gợi ý | Nhãn và chữ mờ của ô chọn khu vực | Thành phố (Tỉnh)/Quận (Huyện)/Phường (Xã) · Chọn |
| | Tiêu đề 2, Gợi ý | Nhãn và chữ mờ của ô địa chỉ cụ thể | Tên đường, Toà nhà, Số nhà · Nhập địa chỉ cụ thể |
| | Khoảng cách | Khoảng cách giữa hai ô, tính bằng px | 15 |
| Cài đặt | Bắt buộc | Tích thì khách phải chọn đủ khu vực mới gửi được | Tích sẵn |

## Trên Mini App

- Khách bấm ô khu vực, chọn lần lượt từng cấp, rồi gõ địa chỉ cụ thể ở ô bên dưới.

- Khi Bắt buộc : với Địa chỉ mới phải chọn đủ Tỉnh / Thành và Phường / Xã; với địa chỉ ba cấp phải chọn đủ cả ba.

## Lưu ý

- Bật Địa chỉ mới nếu bạn dùng đơn vị hành chính sau sáp nhập (không còn cấp Quận / Huyện). Đổi Tiêu đề 1 cho khớp, ví dụ Tỉnh (Thành phố)/Phường (Xã) .

- Khác các ô nhập khác, ô Địa chỉ tích sẵn Bắt buộc khi mới thêm.

## Liên quan

- [Thu thập thông tin bằng ô nhập liệu](/chien-dich/dynamic-action/o-nhap-lieu)

- [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu)
