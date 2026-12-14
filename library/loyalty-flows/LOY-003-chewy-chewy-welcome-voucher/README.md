# Từ mã QR đến voucher chào mừng trên Zalo

`LOY-003` · `1.0.0` · `draft` · Mobile Journey · Chewy Chewy Viet Nam

## Phạm vi minh họa

Nguồn nghiệp vụ là Ảnh #1 do người dùng cung cấp. Social, Offline và Ads cùng dẫn về mã QR. Sau khi quét mã, khách đăng ký thành viên, cung cấp ngày sinh, nhận tin nhắn quà chào mừng, xem quà trong ví “Ưu đãi của tôi” và dùng voucher cho đơn hàng trên Zalo Mini App.

Giữ ví dụ voucher 20.000đ trong ảnh. Các màn hình dựng bằng HTML/CSS từ nội dung tham chiếu. QR chỉ là nhãn trong sơ đồ. Gallery Section 03 cung cấp số thứ tự của flow và nút xem toàn màn hình.

## Project Owner cần xác nhận

- Điểm đến chính thức của QR cho từng kênh và việc quan tâm Zalo OA có bắt buộc để đăng ký hay không.
- Ngày sinh có bắt buộc không, thời điểm thu thập và nội dung xin đồng ý.
- Điều kiện kích hoạt quà, kênh và thời điểm gửi thông báo, thời điểm voucher vào ví.
- Giá trị và hạn dùng chính thức, điều kiện áp dụng voucher cho đơn hàng trên Mini App.

## Kiểm tra hiển thị

- 390 px: kiểm tra trực quan phần mở đầu và bước đầu. Trang vừa khung, cả năm màn hình không tràn nội dung, có thể cuộn trong dải để xem trọn bước cuối.
- 1280 px: cả năm bước nằm trong một hàng, vừa khung.
- Proposal mô phỏng xuất thử từ Builder tải được flow và CSS. Kiểm tra mở, đóng Viewer dùng chung từ Gallery.
