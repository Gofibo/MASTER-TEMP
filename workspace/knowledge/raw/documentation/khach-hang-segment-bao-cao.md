---
title: "Báo cáo segment"
source_url: https://docs.cnvcdp.com/khach-hang/segment-bao-cao
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Báo cáo segment

# Báo cáo segment

## Trang này để làm gì

Hướng dẫn đọc tab Tổng quan của một segment: tệp đang lớn lên hay co lại, khách có còn hoạt động, gửi tin tới được bao nhiêu người, và hiệu quả của các tin đã gửi.
Đường dẫn: Khách hàng → Segment → bấm vào một segment → tab Tổng quan
Segment đang hoạt động hoặc đã lưu trữ mở sẵn tab này. Tab cần quyền Báo cáo tổng quan Segment - xem [Phân quyền](/cai-dat/phan-quyen).

## Chọn kỳ báo cáo

Góc phải tab có bộ chọn thời gian, mặc định Tháng này . Mọi khối báo cáo đổi theo kỳ đang chọn, trừ ba thẻ số trên cùng.

| Cách chọn | Gồm |
| --- | --- |
| Mốc có sẵn | Hôm nay, Hôm qua, Tuần này, Tuần trước, Tháng này, Tháng trước, Quý này, Năm nay |
| Gần đây | N ngày, N tuần hoặc N tháng gần nhất. Tuần tính là 7 ngày, tháng tính là 30 ngày |
| Tuỳ chỉnh | Chọn ngày bắt đầu và kết thúc |
Hai mũi tên bên cạnh chuyển sang kỳ trước hoặc kỳ sau. Bật So sánh với kỳ trước để các khối hiện thêm xu hướng tăng, giảm so với Kỳ trước liền kề , Tháng trước hoặc Cùng kỳ năm trước .

## Ba thẻ số trên cùng

Ba thẻ này là hiện trạng của segment, không đổi theo kỳ:

| Thẻ | Nghĩa là | Bấm vào |
| --- | --- | --- |
| Thành viên | Số khách đang thoả điều kiện của tệp | Mở tab [Thành viên](/khach-hang/segment-thanh-vien) |
| Đang dùng ở | Số chiến dịch đang lấy tệp này làm đầu vào | Mở tab [Nguồn sử dụng](/khach-hang/segment-tao-kich-hoat#nguon-su-dung) |
| Tệp quảng cáo | Số audience đang đồng bộ sang nền tảng quảng cáo | Mở tab [Ads Audience](/khach-hang/ads-audience) |

[Image: Tab Tổng quan của một segment với các khối báo cáo]
Tab Tổng quan. Ảnh chụp thực tế.
- Bộ chọn thời gian - kỳ báo cáo và so sánh.

- Ba thẻ số - hiện trạng, không theo kỳ.

- Tăng trưởng ròng - vào trừ rời trong kỳ.

- Tỷ lệ khách hàng rời đi - số rời so với đầu kỳ.

- Mức độ hoạt động - thành viên có và không có sự kiện trong kỳ.

- Mức độ ổn định của segment - kèm số lượt vào, lượt ra trong kỳ.

## Các khối báo cáo

### Quy mô và biến động

| Khối | Đo gì |
| --- | --- |
| Tăng trưởng ròng | Số khách vào trừ số khách rời trong kỳ |
| Tỷ lệ khách hàng rời đi | Số khách rời trong kỳ so với số thành viên đầu kỳ. Segment kích hoạt trong kỳ (đầu kỳ chưa có ai) thì so với số thành viên lúc kích hoạt |
| Thành viên của Segment | Biểu đồ Người tham gia và Người rời đi, xem Theo ngày hoặc Theo tuần |
| Mức độ ổn định của segment | 1 trừ chênh lệch giữa lượt vào và lượt ra, chia cho số thành viên. Từ 0,8 trở lên là Ổn định cao, từ 0,6 là Ổn định vừa, từ 0,4 là Biến động cao, dưới đó là Rất biến động |
| Mức độ hoạt động | Số thành viên có ít nhất một sự kiện trong kỳ (Hoạt động) và số không có (Không hoạt động) |
Một segment Rất biến động nghĩa là khách vào, ra nhiều so với cỡ tệp. Nếu tệp dùng làm trigger chiến dịch, hãy xem lại điều kiện: điều kiện theo khoảng thời gian quá ngắn (ví dụ Hôm nay ) thường làm khách vào rồi rời liên tục.

### Tiếp cận được khách

| Khối | Đo gì |
| --- | --- |
| Tỷ lệ khách hàng có thể tương tác được | Phần trăm thành viên gửi được qua từng loại tin: Tin Zalo UID Tư vấn, Tin ZBS (qua số điện thoại), Tin Giao dịch ZBS (qua UID), Tin Hậu mãi ZBS (qua UID) |
| Chất lượng & tính đủ điều kiện | Qualification Rate: phần trăm thành viên có Zalo UID, có số điện thoại. Identity Resolution Quality: số thành viên đã liên kết và chưa liên kết danh tính |

### Hiệu quả tin nhắn và doanh thu

| Khối | Chỉ số |
| --- | --- |
| Chỉ số với tin nhắn Zalo UID Tư vấn | Tỷ lệ đủ điều kiện gửi UID Tư vấn (OA đã xác thực và khách tương tác với OA trong 7 ngày gần nhất), Tỷ lệ nhận tin UID Tư vấn, Unique reach (số người nhận tin, không tính trùng) |
| Chỉ số với tin nhắn ZBS | Tỷ lệ nhận tin, Tỷ lệ click CTA, Tỷ lệ người dùng đánh giá, Unique reach |
| Chỉ số tài chính hiệu quả | Chi phí: Cost per Delivered (CPD), Cost per Click (CPC), Cost per Conversion (CPA). Doanh thu: Revenue per Reached (RPR) - doanh thu từ đơn hàng chia cho số người đã nhận tin trong kỳ; Revenue per User in Segment (RPUS) - doanh thu từ đơn hàng chia cho số người trong segment |
Các khối tin nhắn chỉ có số khi kỳ đang xem có tin gửi tới thành viên segment.

### Mini App và Dynamic Action

| Khối | Chỉ số |
| --- | --- |
| Chỉ số hành vi trên Mini App | Xác thực số điện thoại, Quan tâm Zalo OA, Tỷ lệ mở app, Tỷ lệ thoát app, Thời gian trung bình trong app, Số trang xem trung bình mỗi phiên, Tỷ lệ đặt hàng, Tỷ lệ xác thực thành công. Khối chỉ hiện khi có dữ liệu Mini App |
| Bộ chỉ số Dynamic Action | Số lượt mở Dynamic Action, Tỷ lệ thoát, Tỷ lệ submit thành công, Tỷ lệ xác thực số điện thoại thành công |
Rê chuột vào tên từng chỉ số để xem định nghĩa đầy đủ.

## Số liệu được tính từ đâu

Số thành viên theo thời gian trong báo cáo được dựng lại từ lịch sử vào, rời của segment (gồm cả lượt quét đầu), không đọc trực tiếp danh sách thành viên. Vì vậy số ở báo cáo có thể lệch nhẹ so với tab Thành viên tại cùng thời điểm.
Lượt vào, rời từ lần rà hằng ngày của điều kiện theo khoảng thời gian không có trong [Nhật ký](/khach-hang/dong-su-kien), nên khi đối chiếu báo cáo với Nhật ký, hai bên có thể không khớp hoàn toàn.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Không thấy tab Tổng quan | Tài khoản thiếu quyền Báo cáo tổng quan Segment | Nhờ quản trị viên cấp quyền |
| Mọi khối đều trống | Segment còn là Bản nháp, hoặc kỳ đang chọn trước lúc kích hoạt | Kích hoạt segment; chọn kỳ sau ngày kích hoạt |
| Khối tin nhắn toàn số 0 | Kỳ đang xem chưa có tin nào gửi tới thành viên segment | Chọn kỳ có chiến dịch gửi tin, hoặc xem báo cáo ở chiến dịch |
| Không thấy khối Mini App | Thành viên chưa có dữ liệu Mini App trong kỳ | Không cần xử lý |
| Số thành viên ở báo cáo lệch so với tab Thành viên | Báo cáo dựng lại từ lịch sử vào, rời; danh sách cập nhật theo nhịp riêng | Chờ vài phút; chênh lệch nhỏ là bình thường |

## Bước tiếp theo

- [Thành viên segment](/khach-hang/segment-thanh-vien)

- [Nhật ký](/khach-hang/dong-su-kien)

- [Customer 360 - Tổng quan](/khach-hang/customer-360)
