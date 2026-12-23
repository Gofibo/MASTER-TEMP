---
title: "Thư viện Trigger"
source_url: https://docs.cnvcdp.com/chien-dich/thu-vien-trigger
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Thư viện Trigger

# Thư viện Trigger

## Trang này để làm gì

Bảng tra toàn bộ ứng dụng có thể làm điểm khởi động chiến dịch và loại trigger của từng ứng dụng, kèm đường dẫn tới trang hướng dẫn chi tiết.
Ứng dụng được chọn ở [Bước 1 - Khởi tạo](/chien-dich/buoc-1-khoi-tao); loại trigger chọn ở [Bước 2 - Trigger](/chien-dich/buoc-2-trigger). Panel thiết lập, khối điều kiện và lịch định kỳ dùng chung cho mọi trigger được giải thích ở [Trigger - phần dùng chung](/chien-dich/trigger/phan-chung).

## Toàn bộ ứng dụng và loại trigger

Hộp khởi tạo chia ứng dụng thành bốn nhóm. Mọi loại trigger đều mang nhãn 0 token : bản thân trigger không tính phí.

### Nhóm Core data

| Ứng dụng | Loại trigger | Hướng dẫn |
| --- | --- | --- |
| Khách hàng | Một lần với tất cả khách hàng · Định kỳ · Khi khách hàng được thêm mới · Khi khách hàng được cập nhật · Khi có khách hàng được thêm mới hoặc cập nhật | [Trigger Khách hàng, Đơn hàng, Lead](/chien-dich/trigger/du-lieu-goc) |
| Đơn hàng | Một lần với tất cả đơn hàng · Định kỳ · Khi đơn hàng được thêm mới · Khi đơn hàng được cập nhật · Khi có đơn hàng được thêm mới hoặc cập nhật | như trên |
| Lead | Một lần với tất cả lead · Định kỳ · Khi lead được thêm mới · Khi lead được cập nhật · Khi có lead được thêm mới hoặc cập nhật | như trên |
| Hóa đơn, Phiếu trả hàng | Ba loại thêm mới / cập nhật / cả hai - đang thí điểm ở một số cửa hàng | [Hóa đơn và Phiếu trả hàng](/chien-dich/trigger/du-lieu-goc#hoa-don-phieu-tra-hang) |

### Nhóm CNV Product

| Ứng dụng | Loại trigger | Hướng dẫn |
| --- | --- | --- |
| Data Hub | Một lần với tất cả dòng dữ liệu · Định kỳ · Khi dòng dữ liệu được thêm mới · Khi dòng dữ liệu được cập nhật · Khi có dòng dữ liệu được thêm mới hoặc cập nhật | [Trigger Data Hub](/chien-dich/trigger/data-hub) |
| Gamification | Khi khách hàng chơi game (V1) · Khi khách hàng chơi game (V2) · Khi bắt đầu hành trình · Khi bắt đầu mốc hành trình · Khi hoàn thành mốc hành trình · Khi hoàn thành hành trình | [Trigger Gamification](/chien-dich/trigger/gamification) |
| Tracking | Khách đăng nhập trên website (Tracking JS) · Khách trên website · Bỏ rơi đơn hàng (mở thử) | [Tracking](/chien-dich/trigger/ung-dung#tracking) |

### Nhóm Ứng dụng

| Ứng dụng | Loại trigger | Hướng dẫn |
| --- | --- | --- |
| Zalo | Khi khách hàng đánh giá tin ZBS đánh giá dịch vụ | [Zalo](/chien-dich/trigger/ung-dung#zalo) |
| Facebook | Khách tương tác trên Messenger · Khách bình luận bài viết | [Kịch bản Messenger](/facebook/kich-ban-messenger), [Kịch bản bình luận](/facebook/kich-ban-binh-luan) |
| Topup | Khi khách hàng nạp Topup · Khi khách hàng thanh toán Topup | [Topup](/chien-dich/trigger/ung-dung#topup) |
| Chia sẻ | Có lượt chia sẻ thành công | [Chia sẻ](/chien-dich/trigger/ung-dung#chia-se) |
| Segment | Khi có thành viên vào nhóm · Khi có thành viên rời nhóm · Khi có thành viên cập nhật thông tin · Một lần với tất cả thành viên · Định kỳ | [Trigger Segment](/chien-dich/trigger/segment) |
| Voucher đã phát hành | Voucher đã phát hành | [Voucher đã phát hành](/chien-dich/trigger/ung-dung#voucher) |
| Loyalty | Khách hàng đã gửi ưu đãi | [Loyalty](/chien-dich/trigger/ung-dung#loyalty) |
| Affiliate Marketing Funnel | Sắp ra mắt, chưa chọn được | [Affiliate](/chien-dich/trigger/ung-dung#affiliate) |

### Nhóm Công cụ đặc biệt

| Công cụ | Loại trigger | Hướng dẫn |
| --- | --- | --- |
| Thủ công | Chạy một lần · Định kỳ | [Thủ công](/chien-dich/trigger/cong-cu-dac-biet#thu-cong) |
| Hàng loạt | Hàng loạt | [Hàng loạt](/chien-dich/trigger/cong-cu-dac-biet#hang-loat) |
| Webhook | Nhận sự kiện từ Webhook | [Webhook](/chien-dich/trigger/cong-cu-dac-biet#webhook) |
| Dynamic Hook | Nhận sự kiện từ Dynamic Hook | [Dynamic Hook](/chien-dich/trigger/cong-cu-dac-biet#dynamic-hook) |
Ứng dụng hiện theo gói
Facebook hiện từ gói Starter, Tracking từ gói Priority, Segment từ gói Enterprise. Hóa đơn và Phiếu trả hàng chỉ hiện ở cửa hàng đang thí điểm. Không thấy một ứng dụng trong hộp khởi tạo thì đó là lý do.

## Ba kiểu thời điểm chạy

Dù thuộc ứng dụng nào, mỗi loại trigger rơi vào một trong ba kiểu:

| Kiểu | Loại trigger | Chạy cho ai |
| --- | --- | --- |
| Một lượt | Một lần với tất cả… · Chạy một lần · Hàng loạt · Khách hàng đã gửi ưu đãi · Khách trên website | Toàn bộ bản ghi thoả điều kiện lúc kích hoạt, rồi tự kết thúc |
| Theo lịch | Định kỳ | Bản ghi thoả điều kiện mỗi lần đến lịch |
| Theo sự kiện | Thêm mới · Cập nhật · vào/rời nhóm · chơi game · đánh giá ZBS · Webhook… | Từng bản ghi, ngay khi sự kiện xảy ra với bản ghi đó |
Trigger theo sự kiện chỉ bắt sự kiện xảy ra sau khi kích hoạt. Cần phủ cả dữ liệu cũ thì dựng thêm một chiến dịch Một lần với tất cả… cho tệp hiện có.

## Bảng chọn nhanh theo mục đích

| Tôi muốn… | Ứng dụng | Loại trigger |
| --- | --- | --- |
| Chào mừng khách mới | Khách hàng | Khi khách hàng được thêm mới |
| Chào người mới quan tâm OA, mời kích hoạt | Lead | Khi lead được thêm mới |
| Cảm ơn sau khi mua | Đơn hàng | Khi đơn hàng được thêm mới |
| Cảm ơn khi đơn chuyển Đã thanh toán | Đơn hàng | Khi đơn hàng được cập nhật (tích trường trạng thái thanh toán) |
| Nhắc đơn chưa thanh toán | Đơn hàng | Khi đơn hàng được thêm mới (+ Trì hoãn + Điều kiện) hoặc Định kỳ |
| Chúc mừng lên hạng | Khách hàng | Khi khách hàng được cập nhật (tích Hạng thành viên) |
| Chăm sóc khách sắp rời bỏ | Segment | Khi có thành viên vào nhóm |
| Báo mã voucher vừa phát cho khách | Voucher đã phát hành | Voucher đã phát hành |
| Chăm sóc tiếp khách đã nhận ưu đãi ở chiến dịch trước | Loyalty | Khách hàng đã gửi ưu đãi |
| Xử lý khi khách đánh giá dịch vụ qua ZBS | Zalo | Khi khách hàng đánh giá tin ZBS đánh giá dịch vụ |
| Thưởng người giới thiệu bạn bè | Chia sẻ | Có lượt chia sẻ thành công |
| Gửi quà sau lượt chơi game | Gamification | Khi khách hàng chơi game (V2), sự kiện Kết thúc lượt chơi |
| Báo cáo hằng tuần | Thủ công hoặc Data Hub | Định kỳ |
| Gửi thông báo một lần cho toàn tệp | Khách hàng | Một lần với tất cả khách hàng |
| Đồng bộ dữ liệu ra hệ thống ngoài | Khách hàng / Đơn hàng | Khi có … được thêm mới hoặc cập nhật |
| Nhận dữ liệu từ website riêng | Webhook | Nhận sự kiện từ Webhook |
| Chạy kịch bản khi khách bấm nút trên trang Dynamic Action | Dynamic Hook | Nhận sự kiện từ Dynamic Hook |
| Bot trả lời khi khách nhắn Fanpage, quét QR, bấm quảng cáo | Facebook | Khách tương tác trên Messenger |
| Tự trả lời và nhắn riêng người bình luận bài viết | Facebook | Khách bình luận bài viết |

## Bước tiếp theo

[Thư viện Hành động](/chien-dich/thu-vien-hanh-dong).
