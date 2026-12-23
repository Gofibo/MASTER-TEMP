---
title: "Thành viên segment"
source_url: https://docs.cnvcdp.com/khach-hang/segment-thanh-vien
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Thành viên segment

# Thành viên segment

## Trang này để làm gì

Hướng dẫn xem ai đang ở trong một segment, tìm một khách cụ thể, và lấy danh sách thành viên ra ngoài để dùng tiếp.
Đường dẫn: Khách hàng → Segment → bấm vào một segment → tab Thành viên
Segment cần được kích hoạt và chạy xong lượt quét đầu thì mới có thành viên - xem [Tạo và kích hoạt segment](/khach-hang/segment-tao-kich-hoat).

## Danh sách thành viên

Tab Thành viên có hai phần: thẻ Điều kiện ở trên (cách đặt điều kiện xem [Đặt điều kiện](/khach-hang/segment-tao-kich-hoat#_2-dat-dieu-kien)), và danh sách khách đang thoả điều kiện ở dưới.

[Image: Tab Thành viên của một segment đang hoạt động]
Tab Thành viên. Ảnh chụp thực tế, tên và số điện thoại khách đã đổi thành dữ liệu minh hoạ.
- Thẻ Điều kiện - điều kiện của segment, đọc thành câu. Chỉ sửa được khi segment còn là Bản nháp.

- Số thành viên đang ở trong segment.

- Xuất dữ liệu - tải danh sách ra tệp Excel.

- Lưu vào Data Hub - chép danh sách vào một bảng Data Hub.

- Ô tìm kiếm - tìm thành viên theo tên hoặc số điện thoại.

Danh sách có các cột ID , Họ và tên , Số điện thoại , Email và Ngày được thêm - lúc khách vào segment. Bấm vào một dòng để mở hồ sơ khách đó. Mỗi trang hiện 20 khách, đổi được thành 5, 10, 50 hoặc 100.
Số thành viên cập nhật sau vài phút
Khách vừa vào hoặc rời segment cần một lúc để hiện trong danh sách, vì danh sách đọc từ hồ sơ khách sau khi đồng bộ. Cột Thành viên ở màn danh sách segment cũng cập nhật theo nhịp riêng, nên hai con số có thể lệch nhau trong vài phút.

### Khi danh sách trống

Danh sách trống thì tab hiện một dòng giải thích. Mỗi dòng ứng với một tình huống:

| Thông báo | Nghĩa là | Nên làm gì |
| --- | --- | --- |
| Segment chưa được kích hoạt | Segment còn là Bản nháp, chưa quét khách nào | Đặt điều kiện rồi [kích hoạt](/khach-hang/segment-tao-kich-hoat#_3-kich-hoat) |
| Đang quét khách hàng | Lượt quét đầu đang chạy | Chờ dải tiến độ ở đầu trang chạy xong |
| Lượt quét bị lỗi | Lượt quét dừng trước khi thêm được ai | [Thử lại lượt quét](/khach-hang/segment-tao-kich-hoat#thu-lai) |
| Segment này chưa có thành viên nào | Quét xong nhưng không khách nào thoả điều kiện | Đọc lại điều kiện ở thẻ Điều kiện |
| Không có thành viên khớp từ khoá | Không ai khớp với ô tìm kiếm | Bớt chữ, hoặc tìm bằng số điện thoại |
| Không tải được danh sách thành viên | Lỗi kết nối khi tải | Bấm Thử lại |

## Vì sao một khách có, hoặc không có trong segment

Muốn biết vì sao một khách vào segment, mở tab Nhật ký của segment và tìm khách đó: mỗi dòng vào tệp ghi kèm sự kiện đã đưa khách vào - xem [Nhật ký](/khach-hang/dong-su-kien#nhat-ky-segment). Khách vào từ lượt quét đầu thì không có dòng nào trong Nhật ký; Nhật ký chỉ ghi những lần vào, rời sau đó.
Khách thoả điều kiện mà chưa có trong danh sách thường vì một trong các lý do:

| Lý do | Cách kiểm tra |
| --- | --- |
| Khách vừa thoả điều kiện, danh sách chưa cập nhật | Chờ vài phút rồi tải lại |
| Điều kiện có Trong N gần nhất hoặc Kỳ hiện tại: phần thời gian trôi chỉ được rà mỗi ngày một lần | Xem [thành viên đổi theo thời gian thế nào](/khach-hang/segment-tao-kich-hoat#thanh-vien-doi-theo-thoi-gian) |
| Đã hết Lượt sự kiện trong kỳ, sự kiện của khách đang chờ xử lý | Xem [Sự kiện tồn đọng](/khach-hang/su-kien-ton-dong) |
| Gói đã hết hạn: segment ngừng cập nhật, sự kiện trong thời gian này không được giữ lại | Gia hạn gói |
| Segment đã lưu trữ: danh sách đứng yên từ lúc lưu trữ | Xem trạng thái segment ở đầu trang |

## Lấy danh sách ra ngoài

### Xuất dữ liệu ra Excel

- Bấm Xuất dữ liệu Ở góc phải khối Thành viên. Nút mờ khi danh sách đang có 0 kết quả, kể cả khi ô tìm kiếm lọc ra 0.

- Chọn Tải xuống tất cả dữ liệu từ bảng hiện tại Hệ thống xuất toàn bộ thành viên của segment ra tệp Excel, không theo từ khoá đang tìm.

- Tải tệp về Tệp được chuẩn bị ở nền. Xong thì đầu tab hiện thông báo kèm nút tải về.

Nút Xuất dữ liệu chỉ hiện với tài khoản có quyền Xuất dữ liệu .

### Lưu vào Data Hub

Dùng khi muốn đưa danh sách thành viên vào một bảng [Data Hub](/data-hub/tong-quan) để xử lý tiếp, ví dụ ghép với dữ liệu khác hoặc dùng trong chiến dịch.

[Image: Hộp Lưu vào Data Hub với hai lựa chọn]
Hộp Lưu vào Data Hub. Ảnh chụp thực tế, tên và số điện thoại khách đã đổi thành dữ liệu minh hoạ.
- Lưu vào Data Hub có sẵn - chọn một bảng đã tạo trước đó để ghi danh sách vào.

- Tạo Data Hub mới - nhập Tên Data Hub , hệ thống tạo bảng mới rồi ghi vào.

Bấm Lưu . Đầu khối Thành viên hiện tiến trình Đang lưu vào Data Hub , xong thì báo Lưu thành công! kèm nút Đến bảng đã lưu .
Bảng Data Hub nhận danh sách tại thời điểm lưu . Thành viên segment đổi sau đó thì bảng không tự đổi theo - lưu lại khi cần số mới.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Kích hoạt xong tab Thành viên vẫn trống | Lượt quét đầu đang chạy, hoặc bị lỗi | Xem dải tiến độ ở đầu trang; lượt quét lỗi thì [thử lại](/khach-hang/segment-tao-kich-hoat#thu-lai) |
| Số ở tab Thành viên khác cột Thành viên ở màn danh sách | Hai con số cập nhật theo nhịp khác nhau | Chờ vài phút rồi tải lại |
| Khách thoả điều kiện mà chưa có trong danh sách | Có nhiều lý do: danh sách chưa cập nhật, chờ lần rà hằng ngày, hết Lượt sự kiện, gói hết hạn | Xem mục [Vì sao một khách có, hoặc không có trong segment](#vi-sao) |
| Không thấy tab Thành viên hoặc thẻ Điều kiện | Tài khoản thiếu quyền Danh sách thành viên Segment hoặc Cài đặt nguồn dữ liệu | Nhờ quản trị viên cấp quyền - xem [Phân quyền](/cai-dat/phan-quyen) |
| Nút Xuất dữ liệu mờ hoặc không có | Danh sách đang có 0 kết quả, hoặc tài khoản thiếu quyền Xuất dữ liệu | Xoá ô tìm kiếm; nhờ quản trị viên cấp quyền |

## Bước tiếp theo

- [Nhật ký](/khach-hang/dong-su-kien) - khách vào, rời segment vì sự kiện gì

- [Ads Audience & Kết nối quảng cáo](/khach-hang/ads-audience) - đẩy segment sang nền tảng quảng cáo

- [Tạo và kích hoạt segment](/khach-hang/segment-tao-kich-hoat)
