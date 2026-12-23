---
title: "Xuất danh sách khách hàng dùng mã"
source_url: https://docs.cnvcdp.com/loyalty/xuat-khach-dung-ma
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Xuất danh sách khách hàng dùng mã

# Xuất danh sách khách hàng dùng mã

## Trang này để làm gì

Xuất ra file Excel hoặc CSV danh sách từng lượt phát mã của một mã khuyến mãi: mã nào, phát cho khách nào, khách đã dùng chưa, dùng cho đơn nào, vào lúc nào. Dùng khi cần đối soát với kế toán, gửi danh sách khách trúng mã cho bộ phận chăm sóc, hoặc phân tích hiệu quả mã bằng công cụ khác.
Đường dẫn: Loyalty → Mã khuyến mãi → bấm vào tên một mã → Xuất dữ liệu
File được tạo ở chế độ chạy nền: bấm xuất xong bạn vẫn làm việc khác được, khi file sẵn sàng sẽ hiện nút Tải về ngay trên trang, và file cũng nằm trong Data Hub → Tệp đã xuất .

## Mở chức năng xuất

[Image: Trang chi tiết mã khuyến mãi với nút Xuất dữ liệu ở góc phải]
Trang chi tiết mã khuyến mãi.
- Xuất dữ liệu - mở hộp thoại Cài đặt tải xuống . Nút bị mờ khi mã khuyến mãi chưa có mã nào, vì file xuất ra sẽ rỗng.

- Tên mã khuyến mãi đang xem - file chỉ chứa lượt phát của đúng mã khuyến mãi này. Muốn xuất mã khác thì quay lại danh sách và mở mã đó.

## Hộp thoại Cài đặt tải xuống

[Image: Hộp thoại Cài đặt tải xuống: định dạng, phạm vi, tên tệp]
Hộp thoại Cài đặt tải xuống.
- Tải xuống dưới dạng - Excel (.xlsx, mở thẳng bằng Excel/Google Sheets) hoặc CSV (nhẹ hơn, hợp để nạp vào hệ thống khác; file có mã hoá UTF-8 nên tiếng Việt không bị lỗi font).

- Phạm vi tải xuống - chọn xuất mọi lượt phát hay chỉ những mã khách đã dùng (xem bên dưới).

- Tên tệp - không bắt buộc. Để trống thì hệ thống tự đặt tên dạng `khach_hang_dung_ma_ _ `.

- Tải xuống - gửi yêu cầu tạo file.

### Hai phạm vi tải xuống

[Image: Danh sách phạm vi tải xuống: Tất cả lượt phát mã, Chỉ mã đã sử dụng]
Ô Phạm vi tải xuống khi mở ra.
- Tất cả lượt phát mã - mỗi lần một mã được phát cho khách là một dòng, kèm trạng thái Chưa sử dụng , Đã sử dụng hoặc Đã hoàn . Dùng để xem tỉ lệ sử dụng hoặc lọc ra khách chưa dùng mã để nhắc.

- Chỉ mã đã sử dụng - chỉ giữ những dòng khách đã dùng mã cho một đơn hàng. Dùng khi đối soát chi phí khuyến mãi với kế toán.

## Các bước xuất file

- Mở chi tiết mã khuyến mãi Loyalty → Mã khuyến mãi → bấm vào tên mã cần xuất.

- Bấm Xuất dữ liệu Nút nằm ở góc phải, cạnh Tạo thêm mã .

- Chọn định dạng và phạm vi Chọn Excel hoặc CSV , rồi chọn Tất cả lượt phát mã hoặc Chỉ mã đã sử dụng . Đặt tên tệp nếu muốn.

- Bấm Tải xuống và chờ file Ngay dưới tiêu đề trang hiện thanh tiến độ với số dòng đã xử lý. Mã có nhiều lượt phát thì mất vài phút; bạn có thể rời trang, file vẫn tiếp tục được tạo.

- Bấm Tải về Khi file xong, thanh tiến độ chuyển sang màu xanh với nút Tải về . File tải về là tệp `.zip`, giải nén ra file Excel hoặc CSV.

[Image: Thanh tải về hiện dưới tiêu đề trang khi file đã sẵn sàng]
File đã sẵn sàng.
- Thanh tải về - tên file, dung lượng và nút Tải về . Trong lúc đang tạo, chỗ này là thanh tiến độ kèm nút Hủy tải xuống .

### Tìm lại file đã xuất

Mọi file đã xuất đều được lưu ở Data Hub → Tệp đã xuất , nguồn ghi là Loyalty — Khách hàng dùng mã khuyến mãi . Tải lại được bất cứ lúc nào mà không phải xuất lại.

[Image: Danh sách Tệp đã xuất với dòng nguồn Loyalty — Khách hàng dùng mã khuyến mãi]
Tệp đã xuất. Tên người tạo đã được che.
- File vừa xuất - trạng thái Thành công , định dạng, dung lượng. Biểu tượng đám mây ở cột Hành động để tải về, bút chì để đổi tên.

## Trong file có gì

Mỗi dòng là một lượt phát mã . Một khách nhận nhiều mã của cùng chương trình (ví dụ đổi điểm hai lần) thì có nhiều dòng.

| Cột | Ý nghĩa |
| --- | --- |
| Mã khuyến mãi | Chuỗi mã đã phát, ví dụ EPEF8KRKRK |
| Khách hàng | Tên khách nhận mã. Để trống khi mã được dùng thẳng tại cửa hàng mà chưa phát cho khách nào |
| Số điện thoại | Số điện thoại của khách |
| Thời gian phát | Lúc mã được phát cho khách |
| Trạng thái | Chưa sử dụng · Đã sử dụng · Đã hoàn (đơn đã dùng mã bị huỷ/hoàn, mã quay về chưa dùng) |
| Mã đơn hàng | Mã đơn đã dùng mã khuyến mãi |
| Thời gian sử dụng | Lúc khách dùng mã |
| Thời gian hoàn | Lúc đơn bị hoàn và mã được trả lại |
| Hạn sử dụng | Hạn của mã. Trống nghĩa là không giới hạn |
Ví dụ một vài dòng (dữ liệu mẫu):

| Mã khuyến mãi | Khách hàng | Số điện thoại | Thời gian phát | Trạng thái | Mã đơn hàng | Thời gian sử dụng |
| --- | --- | --- | --- | --- | --- | --- |
| EPEF8KRKRK | Nguyễn An | 0901 234 *** | 09:15, 28/10/2026 | Đã sử dụng | 1048213 | 18:40, 30/10/2026 |
| A6WE53UIBO | Trần Bình | 0912 345 *** | 09:16, 28/10/2026 | Chưa sử dụng | | |
| 0GOR17YZNI | Lê Cường | 0987 654 *** | 10:02, 28/10/2026 | Đã hoàn | 1048290 | |
Thời gian trong file theo giờ Việt Nam, định dạng `giờ:phút, ngày/tháng/năm`.
Nhắc khách chưa dùng mã
Xuất phạm vi Tất cả lượt phát mã , lọc cột Trạng thái = Chưa sử dụng và Hạn sử dụng sắp tới, rồi nhập danh sách đó vào Data Hub để chạy chiến dịch nhắc. Đây thường là cách rẻ nhất để tăng tỉ lệ sử dụng mã.

File xuất chứa dữ liệu cá nhân
File có tên và số điện thoại thật của khách. Lưu ở nơi có kiểm soát truy cập, không gửi qua nhóm chat công khai, và xoá khi không còn dùng.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Nút Xuất dữ liệu bị mờ | Mã khuyến mãi chưa có mã nào, hoặc danh sách mã còn đang tải | Chờ danh sách mã tải xong; nếu chưa có mã thì Tạo thêm mã trước |
| File không có dòng nào | Chưa có mã nào được phát cho khách, hoặc chọn Chỉ mã đã sử dụng khi chưa ai dùng | Xuất lại với Tất cả lượt phát mã |
| Cột Khách hàng trống ở một số dòng | Mã được nhập tay tại POS mà không gắn khách, hoặc hồ sơ khách đã bị xoá | Đối chiếu theo Mã đơn hàng trong mục Đơn hàng |
| Trạng thái file là Thất bại | Lỗi tạm thời khi tạo file, hoặc đã hết dung lượng lưu trữ | Xuất lại; nếu vẫn lỗi, kiểm tra dung lượng lưu trữ còn lại của shop và liên hệ hỗ trợ kèm Mã của dòng trong Tệp đã xuất |
| Mở CSV bằng Excel bị lỗi dấu tiếng Việt | Excel bản cũ không nhận mã hoá UTF-8 | Chọn định dạng Excel khi xuất, hoặc mở CSV bằng Google Sheets |

## Bước tiếp theo

- [Mã & Chương trình khuyến mãi](/loyalty/khuyen-mai) - mã dùng chung và mã riêng, hạn mức ưu đãi

- [Nhập / xuất dữ liệu](/data-hub/nhap-xuat) - đưa danh sách khách vào Data Hub để chạy chiến dịch nhắc
