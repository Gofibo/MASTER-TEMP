---
title: "Nhật ký"
source_url: https://docs.cnvcdp.com/khach-hang/dong-su-kien
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Nhật ký

# Nhật ký

## Trang này để làm gì

Nhật ký là lịch sử các lần khách vào hoặc rời segment, kèm lý do: khách vừa làm gì, hay thông tin khách vừa đổi. Dùng để trả lời câu hỏi "vì sao khách này vào, hoặc không vào tệp X".
Đường dẫn: Khách hàng → Nhật ký (`/segment/event`). Mỗi segment cũng có tab Nhật ký riêng - xem [Tab Nhật ký trong từng segment](#nhat-ky-segment).
Nhật ký có từ gói Enterprise, và cần quyền Dòng sự kiện Segment - xem [Phân quyền](/cai-dat/phan-quyen). Sự kiện chưa được xử lý vì hết lượt thì không có ở đây mà nằm ở [Sự kiện tồn đọng](/khach-hang/su-kien-ton-dong).
Muốn xem mọi tương tác của một khách thì mở hồ sơ khách đó, tab Hoạt động - xem [Danh sách khách hàng](/khach-hang/danh-sach#mo-chi-tiet-mot-khach-hang).

## Nhật ký ghi những gì

Mỗi khi có sự kiện mới, hoặc thông tin một khách thay đổi, hệ thống chấm lại khách đó vào các segment. Lần nào làm khách vào hoặc rời một tệp thì Nhật ký ghi một dòng, và lần đó tốn một lượt sự kiện của gói - xem [Lượt sự kiện được tính thế nào](/khach-hang/su-kien-ton-dong#han-muc).
Nhật ký không ghi lượt quét và lần rà hằng ngày
Nhật ký chỉ ghi các lần vào, rời xảy ra ngay khi có sự kiện . Khách vào tệp từ [lượt quét đầu](/khach-hang/segment-tao-kich-hoat#luot-quet) lúc kích hoạt, hoặc vào, rời trong lần rà hằng ngày của điều kiện theo khoảng thời gian, thì không có dòng nào ở đây.

## Trang Nhật ký

Trang Nhật ký ghi lại các lần khách vào hoặc rời tệp, trên tất cả segment.

[Image: Trang Nhật ký: biểu đồ Nhịp vào / rời tệp và Lịch sử sự kiện có bộ lọc]
Trang Nhật ký. Ảnh chụp thực tế, tên và số điện thoại khách đã đổi thành dữ liệu minh hoạ.
- Thời gian và Làm mới dữ liệu - khoảng đang xem, mặc định Tháng này .

- Nhịp vào / rời tệp - phần trên mỗi cột là lượt khách vào tệp, phần dưới là lượt rời. Góc phải là tổng vào và rời của cả kỳ.

- Bộ lọc - Hoạt động, Nguồn tác động, Loại sự kiện, Segment, Khách hàng.

- Một dòng lịch sử - khách nào, vào hay rời tệp nào, vì sự kiện gì, lúc nào.

### Nhịp vào / rời tệp

Cột lên là lượt khách vào tệp, cột xuống là lượt rời. Hai chiều dùng cùng một thang, nên độ lệch của một cột chính là thay đổi ròng của khoảng đó. Rê chuột vào một cột để xem số chính xác.
Mỗi cột là một ngày khi kỳ đang xem không quá 31 ngày. Kỳ dài hơn thì mỗi cột là một tuần, và từ khoảng 4 tháng trở lên thì mỗi cột là một tháng.
Biểu đồ chỉ đổi theo hai bộ lọc Nguồn tác động và Loại sự kiện . Ba bộ lọc Hoạt động , Segment , Khách hàng chỉ lọc danh sách bên dưới.
Cột vào cao bất thường thường rơi vào ngày nhập file khách hoặc đồng bộ dữ liệu. Cột rời cao kéo dài thì nên xem lại điều kiện của các segment đang dùng làm trigger.

### Lịch sử sự kiện

Mỗi dòng là một lần khách được thêm vào hoặc bị gỡ khỏi một tệp, kèm lý do. Các dòng nhóm theo ngày, mới nhất ở trên; bấm vào tiêu đề ngày để thu gọn.

| Bộ lọc | Chọn được |
| --- | --- |
| Hoạt động | Vào segment, Rời segment |
| Nguồn tác động | Sự kiện hành vi (khách vừa làm gì: mở app, xem trang, mua…), Thay đổi thuộc tính (thông tin khách vừa đổi) |
| Loại sự kiện | Một loại sự kiện cụ thể, kèm số dòng của từng loại |
| Segment | Một hoặc nhiều tệp, tìm theo tên. Có cả tệp đã lưu trữ |
| Khách hàng | Nhập tên hoặc số điện thoại để tìm một khách |
Bộ lọc được ghi lên đường dẫn của trang, nên sao chép đường dẫn gửi người khác là họ thấy đúng danh sách đang lọc.
Bấm vào một dòng để mở khối Thông tin chung : loại sự kiện, và với thay đổi thuộc tính thì có từng trường đã đổi kèm giá trị trước đó . Số điện thoại khách hiện dạng che bớt. Mỗi trang hiện 10, 20, 50 hoặc 100 dòng.

- Trả lời "vì sao khách này vào (hoặc không vào) tệp X" Lọc Khách hàng theo tên hoặc số điện thoại và lọc Segment là tệp X. Có dòng vào tệp thì đọc sự kiện ở dòng đó để biết lý do. Không có dòng nào thì khách có thể đã vào từ lượt quét đầu (xem tab [Thành viên](/khach-hang/segment-thanh-vien) của segment), chưa có sự kiện nào khớp điều kiện, hoặc sự kiện đang nằm ở [Sự kiện tồn đọng](/khach-hang/su-kien-ton-dong).

- Kiểm tra một segment mới kích hoạt có chạy đúng không Khách vào từ lượt quét đầu xem ở tab Thành viên của segment. Sau đó lọc Segment là tệp vừa kích hoạt ở trang Nhật ký để xem những khách vào, rời tiếp theo và sự kiện đã gây ra. Sai người thì nhân bản segment, sửa điều kiện bản sao rồi chuyển chiến dịch sang - xem [Muốn đổi điều kiện của segment đang chạy](/khach-hang/segment-tao-kich-hoat#doi-dieu-kien).

## Tab Nhật ký trong từng segment

Trang chi tiết mỗi segment có tab Nhật ký , chỉ gồm các lần vào, rời của segment đó . So với trang Nhật ký chung, tab này không có biểu đồ và không có bộ lọc Segment , Khách hàng . Bù lại, đầu danh sách có dải số tóm tắt: tổng số sự kiện, số lượt vào, số lượt rời và lần gần nhất.

[Image: Tab Nhật ký trong trang chi tiết segment]
Tab Nhật ký của một segment. Ảnh chụp thực tế, tên và số điện thoại khách đã đổi thành dữ liệu minh hoạ.
- Bộ lọc - Hoạt động, Nguồn tác động, Loại sự kiện.

- Dải số tóm tắt của kỳ đang xem.

- Một dòng - khách vào hoặc rời tệp vì sự kiện gì. Bấm vào dòng để mở khối Thông tin chung .

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| Khách có trong segment nhưng Nhật ký không có dòng nào | Khách vào từ lượt quét đầu hoặc lần rà hằng ngày - hai việc này không ghi Nhật ký | Xem khách ở tab Thành viên của segment |
| Khách vừa làm sự kiện khớp điều kiện mà không có dòng vào tệp | Hết lượt sự kiện nên sự kiện đang tồn đọng, hoặc gói đã hết hạn | Xem [Sự kiện tồn đọng](/khach-hang/su-kien-ton-dong) và hạn gói |
| Chiến dịch dùng segment làm trigger không chạy cho khách mới | Khách chưa vào tệp (như trên), hoặc điều kiện segment không khớp | Tìm khách trong Nhật ký: không có dòng vào tệp thì kiểm tra điều kiện segment |
| Nhật ký không có dòng nào trong kỳ | Chưa segment nào đang chạy, hoặc khoảng thời gian quá hẹp | Kiểm tra trạng thái các segment, mở rộng khoảng thời gian |
| Không thấy mục Nhật ký | Gói dưới Enterprise, hoặc tài khoản thiếu quyền Dòng sự kiện Segment | Nâng gói; nhờ quản trị viên cấp quyền |

## Bước tiếp theo

- [Sự kiện tồn đọng & lượt sự kiện](/khach-hang/su-kien-ton-dong)

- [Thành viên segment](/khach-hang/segment-thanh-vien)

- [Customer 360 - Tổng quan](/khach-hang/customer-360)
