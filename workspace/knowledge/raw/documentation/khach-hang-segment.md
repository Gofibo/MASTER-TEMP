---
title: "Segment - Phân nhóm khách hàng"
source_url: https://docs.cnvcdp.com/khach-hang/segment
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Segment - Phân nhóm khách hàng

# Segment - Phân nhóm khách hàng

## Trang này để làm gì

Segment là nhóm khách hàng được định nghĩa bằng điều kiện , và danh sách thành viên tự cập nhật khi dữ liệu thay đổi. Đây là công cụ nền tảng để chuyển từ "có dữ liệu" sang "chăm sóc đúng người".
Đường dẫn: Khách hàng → Segment

## Segment khác gì một danh sách thường

## Vì sao nên dùng Segment thay vì điều kiện trong chiến dịch

Bạn hoàn toàn có thể viết điều kiện "khách 90 ngày chưa mua" trực tiếp trong node Điều kiện của chiến dịch. Nhưng khi có 5 chiến dịch cùng nhắm nhóm đó:

| | Viết điều kiện trong từng chiến dịch | Dùng Segment |
| --- | --- | --- |
| Định nghĩa nằm ở | 5 chỗ khác nhau | 1 chỗ |
| Nguy cơ lệch logic giữa các chiến dịch | Cao | Không |
| Biết nhóm này hiện có bao nhiêu người | Không xem trực tiếp được | Xem ngay trên màn hình Segment |
| Dùng làm trigger chiến dịch | Không | Có |
Lưu ý: điều kiện của segment bị khoá từ lúc kích hoạt. Muốn đổi 90 ngày thành 60 ngày thì nhân bản segment, sửa bản sao, rồi chọn lại segment mới trong các chiến dịch - xem [Tạo và kích hoạt segment](/khach-hang/segment-tao-kich-hoat#doi-dieu-kien). Vì vậy hãy chốt điều kiện kỹ trước khi kích hoạt.

## Segment làm trigger chiến dịch

Đây là ứng dụng mạnh nhất: chọn ứng dụng Segment khi khởi tạo chiến dịch, thì mỗi khi có khách rơi vào (hoặc rời khỏi ) nhóm, chiến dịch tự chạy cho người đó.
Ví dụ: Segment "Khách 90 ngày chưa quay lại" + chiến dịch gửi voucher đánh thức. Khách nào vừa chạm mốc 90 ngày sẽ tự động nhận ưu đãi, không cần ai theo dõi thủ công.
Xem [use case 5](/chien-dich/use-case#_5-danh-thuc-khach-lau-khong-quay-lai).

## Các segment nên có ngay từ đầu

| Segment | Điều kiện gợi ý | Dùng cho |
| --- | --- | --- |
| Khách thân thiết | Tổng đơn hàng lớn hơn hoặc bằng 3 | Tri ân, ưu đãi riêng |
| Khách giá trị cao | Tổng chi tiêu lớn hơn hoặc bằng ngưỡng | Chăm sóc VIP |
| Khách còn tương tác | Đã thực hiện Mở ứng dụng/Mini App trong 30 ngày gần nhất | Biết tệp đang còn quay lại |
| Khách nguy cơ rời bỏ | Đã thực hiện Đặt hàng trong 90 ngày gần nhất và Chưa thực hiện Đặt hàng trong 60 ngày gần nhất | Chiến dịch giữ chân |
| Khách đã mất | Đã thực hiện Đặt hàng (mọi lúc) và Chưa thực hiện Đặt hàng trong 180 ngày gần nhất | Chiến dịch win-back |
Hai dòng đầu là điều kiện thuộc tính, dùng được với mọi gói. Ba dòng sau là điều kiện sự kiện, cần gói Priority trở lên - cách dựng xem ở [Tạo và kích hoạt segment](/khach-hang/segment-tao-kich-hoat#dieu-kien-su-kien).
Biết trước tệp thực sự gửi tin được
Trước khi dựng luồng chăm sóc phức tạp, hãy xem bao nhiêu khách thực sự tiếp cận được qua từng kênh ở khối [Tiếp cận & kích hoạt](/khach-hang/customer-360#tiep-can-kich-hoat) của Customer 360. Con số này quyết định kỳ vọng thực tế của mọi chiến dịch gửi tin.

## Hạn mức Segment

Chân menu con hiển thị hạn mức, ví dụ `Số lượng Segment 12 / 50`. Gói Enterprise và Priority tạo được 50 segment, Ultimate và Premium được 80.
Mọi segment đều tính vào hạn mức, kể cả segment đã Lưu trữ , và chỉ xoá được segment còn là Bản nháp . Vì vậy đừng kích hoạt segment chỉ để thử: xem điều kiện kỹ khi còn là bản nháp, và xoá các bản nháp không dùng nữa.

## Các mục liên quan trong menu

| Mục | Dùng để |
| --- | --- |
| Segment | Danh sách và tạo mới segment |
| Mẫu Segment | Thư viện mẫu để tạo segment nhanh - [chi tiết](/khach-hang/segment-mau) |
| Nhật ký | Khách vào hoặc rời segment vì sự kiện gì - [chi tiết](/khach-hang/dong-su-kien#nhat-ky) |
| Sự kiện tồn đọng | Sự kiện chưa được chấm vào segment vì hết lượt sự kiện trong kỳ - [chi tiết](/khach-hang/su-kien-ton-dong) |
| Ads Audience | Đẩy segment sang nền tảng quảng cáo - [chi tiết](/khach-hang/ads-audience) |
| Kết nối quảng cáo | Thiết lập kết nối tài khoản quảng cáo |

## Bước tiếp theo

- [Tạo và kích hoạt segment](/khach-hang/segment-tao-kich-hoat)

- [Mẫu Segment](/khach-hang/segment-mau)

- [Báo cáo segment](/khach-hang/segment-bao-cao)

- [Nhật ký](/khach-hang/dong-su-kien)

- [Sự kiện tồn đọng & lượt sự kiện](/khach-hang/su-kien-ton-dong)

- [Ads Audience](/khach-hang/ads-audience)

- [Trợ lý AI Segment](/khach-hang/segment-tro-ly-ai)

- [Dùng Segment làm trigger](/chien-dich/trigger/segment)
