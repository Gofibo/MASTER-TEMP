---
title: "Trigger Thủ công, Hàng loạt, Webhook, Dynamic Hook"
source_url: https://docs.cnvcdp.com/chien-dich/trigger/cong-cu-dac-biet
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Trigger Thủ công, Hàng loạt, Webhook, Dynamic Hook

# Trigger Thủ công, Hàng loạt, Webhook, Dynamic Hook

## Trang này để làm gì

Hướng dẫn các trigger trong nhóm Công cụ đặc biệt . Khác các ứng dụng khác, bốn công cụ này không gắn với một loại dữ liệu có sẵn: bạn tự quyết lúc chạy, chạy cho cả tệp, hoặc để hệ thống ngoài và các trang của bạn gọi vào. Phần dùng chung (panel, điều kiện, lịch) xem ở [Trigger - phần dùng chung](/chien-dich/trigger/phan-chung).

| Công cụ | Loại trigger | Chạy khi |
| --- | --- | --- |
| [Thủ công](#thu-cong) | Chạy một lần · Định kỳ | Lúc kích hoạt, hoặc theo lịch - không cần dữ liệu đầu vào |
| [Hàng loạt](#hang-loat) | Hàng loạt | Lúc kích hoạt, cho cả một nhóm đối tượng |
| [Webhook](#webhook) | Nhận sự kiện từ Webhook | Hệ thống ngoài gọi vào URL của chiến dịch |
| [Dynamic Hook](#dynamic-hook) | Nhận sự kiện từ Dynamic Hook | Một nút, liên kết trên Dynamic Action hoặc CNV Studio gọi tới chiến dịch |

## Thủ công

Hai loại trigger:

- Chạy một lần - form trống, chỉ cần bấm Lưu . Chiến dịch chạy một lượt khi bạn kích hoạt rồi tự kết thúc.

- Định kỳ - chỉ có khối lịch Lặp lại hành động (xem [Lịch chạy định kỳ](/chien-dich/trigger/phan-chung#dinh-ky)), không có điều kiện.

Luồng thủ công không mang dữ liệu khách nào vào. Dùng khi chiến dịch tự đi tìm dữ liệu ở các bước sau: gọi HTTP lấy dữ liệu từ hệ thống ngoài, đọc một bảng Data Hub, gửi báo cáo định kỳ cho nội bộ.
Ví dụ: Thủ công → Định kỳ mỗi 1 Ngày lúc 07:00 → node HTTP lấy tỉ giá → node Data Hub ghi vào bảng.

## Hàng loạt

Loại trigger Hàng loạt chạy một lượt cho cả một nhóm đối tượng bạn chọn.

[Image: Form trigger Hàng loạt với ba thẻ đối tượng áp dụng]
Trigger Hàng loạt.
- Đối tượng áp dụng - chọn một trong ba thẻ:
- Tất cả đối tượng - cả khách hàng lẫn khách hàng tiềm năng.

- Tất cả khách hàng tiềm năng - người đã vào Mini App, quan tâm hoặc tương tác OA.

- Tất cả khách hàng - người đã kích hoạt số điện thoại.

Chưa chọn thẻ nào mà bấm Lưu thì hệ thống báo Vui lòng chọn dữ liệu khách hàng . Trigger Hàng loạt không có điều kiện lọc, và chiến dịch Hàng loạt chỉ được một hành động sau trigger - thường là gửi một thông báo hàng loạt, ví dụ Home banner hàng loạt .
Hàng loạt hay Một lần với tất cả?
Cần lọc (chỉ khách hạng Vàng, chỉ khách nữ) hoặc cần nhiều bước → dùng [Một lần với tất cả khách hàng](/chien-dich/trigger/du-lieu-goc#mot-lan). Cần đúng một thông báo cho toàn bộ người dùng, kể cả người chưa kích hoạt số điện thoại → dùng Hàng loạt.

## Webhook

Loại trigger Nhận sự kiện từ Webhook : mỗi khi hệ thống ngoài (website riêng, landing page, phần mềm kế toán, kho) gửi request tới URL của chiến dịch, chiến dịch chạy một lượt với dữ liệu nhận được.

[Image: Form Cài đặt Webhook Trigger với Phương thức POST, URL và Body JSON Schema]
Cài đặt Webhook Trigger.
- Phương thức (bắt buộc) - GET, POST, PUT, PATCH hoặc DELETE; phải khớp cách hệ thống ngoài gọi vào. Thường là POST.

- URL - đường dẫn riêng của chiến dịch, dạng `https://hub.cnvcdp.com/webhook/ `. Chỉ đọc.

- Nút sao chép - chép URL để dán sang hệ thống ngoài.

- Body (bắt buộc) - khai báo dữ liệu gửi kèm: None (không có), Form-data (từng trường: tên + kiểu String, Number, Boolean, Date; bấm + Thêm để thêm trường), hoặc JSON Schema .

- Chuyển đổi từ JSON - với JSON Schema, dán một JSON mẫu mà hệ thống ngoài sẽ gửi, bấm Chuyển đổi , hệ thống tự sinh schema.

Cuối form là Response : Mặc định , hoặc Tùy chỉnh để tự đặt JSON Success Response và JSON Failure Response trả về cho bên gọi.
Sao chép URL sau khi đã lưu
URL được sinh mới mỗi lần mở một trigger Webhook chưa lưu . Hãy bấm Lưu trước rồi mới sao chép URL gửi cho bên kia, tránh dán nhầm một URL chưa bao giờ được lưu.

Các trường khai báo ở Body trở thành dữ liệu cho các bước sau dùng - xem [Tham chiếu dữ liệu giữa các bước](/chien-dich/tham-chieu-du-lieu). Form không có ô khoá bí mật hay nút gửi thử: để thử, gửi một request mẫu từ hệ thống của bạn (hoặc công cụ như Postman) tới URL rồi xem [Nhật ký](/chien-dich/buoc-5-kich-hoat#_5-3-mo-bao-cao-thong-ke) của chiến dịch.

## Dynamic Hook

Loại trigger Nhận sự kiện từ Dynamic Hook : chiến dịch được gọi từ bên trong CNV - một nút hoặc liên kết trên trang [Dynamic Action](/chien-dich/dynamic-form) hay [CNV Studio](/thiet-ke-trang/gioi-thieu) chọn loại liên kết Dynamic Hook và trỏ tới chiến dịch này. Khác Webhook, Dynamic Hook không có URL công khai cho hệ thống ngoài.
Form Cài đặt Dynamic Hook là bảng Tham số / Giá trị tham số , mỗi dòng gồm:

- Trường dữ liệu (bắt buộc) - chọn từ danh sách; trường đã dùng ở dòng khác không chọn lại được.

- Nút gạt Không bắt buộc / Bắt buộc - mặc định Không bắt buộc.

- Giá trị mặc định - dùng khi lúc gọi không truyền giá trị.

- Thùng rác để xoá dòng.

Bấm + Thêm tham số để thêm dòng. Không khai tham số nào vẫn lưu được.
Trên sơ đồ, chiến dịch Dynamic Hook có thêm lựa chọn Response bên cạnh Điều kiện và Hành động: trả kết quả ngay về trang của khách, ví dụ mở một liên kết, hiện popup tức thời hoặc thêm sản phẩm vào giỏ.
Ví dụ: nút Nhận quà trên trang Dynamic Action gọi Dynamic Hook → chiến dịch kiểm tra khách đã nhận chưa → Response hiện popup Bạn đã nhận quà hoặc gửi ưu đãi.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Bấm Lưu trigger Hàng loạt báo Vui lòng chọn dữ liệu khách hàng | Chưa chọn thẻ đối tượng | Chọn một trong ba thẻ |
| Không thêm được hành động thứ hai sau trigger Hàng loạt | Chiến dịch Hàng loạt chỉ cho một hành động | Dùng Một lần với tất cả khách hàng nếu cần nhiều bước |
| Hệ thống ngoài gọi Webhook mà chiến dịch không chạy | Chiến dịch chưa kích hoạt, sai phương thức, hoặc dán URL chưa lưu | Kích hoạt chiến dịch; kiểm tra phương thức; lưu rồi sao chép lại URL |
| Không thấy chiến dịch trong danh sách liên kết Dynamic Hook | Chiến dịch không dùng trigger Dynamic Hook | Tạo chiến dịch với ứng dụng Dynamic Hook |

## Bước tiếp theo

[Thư viện Trigger](/chien-dich/thu-vien-trigger).
