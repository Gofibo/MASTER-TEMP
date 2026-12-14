---
title: "Trigger Zalo, Topup, Chia sẻ, Voucher, Loyalty, Tracking"
source_url: https://docs.cnvcdp.com/chien-dich/trigger/ung-dung
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Trigger Zalo, Topup, Chia sẻ, Voucher, Loyalty, Tracking

# Trigger Zalo, Topup, Chia sẻ, Voucher, Loyalty, Tracking

## Trang này để làm gì

Hướng dẫn các loại trigger của những ứng dụng còn lại trong nhóm Ứng dụng và ứng dụng Tracking . Mỗi ứng dụng chỉ có một hoặc vài loại trigger, form ngắn. Phần dùng chung (panel, điều kiện) xem ở [Trigger - phần dùng chung](/chien-dich/trigger/phan-chung).

| Ứng dụng | Loại trigger | Chạy khi |
| --- | --- | --- |
| [Zalo](#zalo) | Khi khách hàng đánh giá tin ZBS đánh giá dịch vụ | Khách bấm đánh giá trên tin ZBS mẫu Đánh giá dịch vụ |
| [Facebook](#facebook) | Khách tương tác trên Messenger · Khách bình luận bài viết | Khách nhắn Fanpage, bình luận bài viết |
| [Topup](#topup) | Khi khách hàng nạp Topup · Khi khách hàng thanh toán Topup | Giao dịch nạp hoặc thanh toán Topup thay đổi |
| [Chia sẻ](#chia-se) | Có lượt chia sẻ thành công | Có người bấm link chia sẻ của khách và đăng nhập |
| [Voucher đã phát hành](#voucher) | Voucher đã phát hành | Khách vừa được phát một voucher |
| [Loyalty](#loyalty) | Khách hàng đã gửi ưu đãi | Bạn kích hoạt: chạy cho các khách đã nhận ưu đãi ở một chiến dịch đã kết thúc |
| [Tracking](#tracking) | Khách đăng nhập trên website (Tracking JS) · Khách trên website · Bỏ rơi đơn hàng | Hành vi trên website gắn Tracking |
| [Affiliate Marketing Funnel](#affiliate) | - | Đang Sắp ra mắt |

## Zalo

Loại trigger duy nhất: Khi khách hàng đánh giá tin ZBS đánh giá dịch vụ . Chiến dịch chạy mỗi lần khách bấm chấm sao trên tin ZBS mẫu Đánh giá dịch vụ mà bạn đã gửi. Form chỉ có + Thêm điều kiện - dùng để rẽ theo kết quả đánh giá ở các bước sau.
Tin đánh giá phải gửi qua số điện thoại
Đánh giá chỉ nối được về tin đã gửi khi tin đó gửi bằng Gửi qua SĐT . Tin gửi bằng Gửi qua UID , hoặc Chế độ thông minh (khách có UID thì gửi qua UID) không kích hoạt trigger này. Khi bạn chọn mẫu đánh giá dịch vụ kèm một trong hai cách gửi đó, node Gửi ZBS hiện khung vàng nhắc đúng điều này. Xem [Tạo mẫu tin ZBS](/ung-dung/zbs-tao-tin).

Ví dụ: gửi ZBS mời đánh giá sau khi đơn giao thành công → chiến dịch thứ hai dùng trigger này, đánh giá thấp thì báo nhóm chăm sóc khách hàng, đánh giá cao thì gửi lời cảm ơn kèm ưu đãi.
Muốn chạy khi khách quan tâm OA?
Ứng dụng Zalo không có trigger quan tâm OA hay nhắn tin OA . Người mới quan tâm OA được ghi nhận là Lead - dùng [Lead → Khi lead được thêm mới](/chien-dich/trigger/du-lieu-goc#chon-ung-dung).

## Facebook

Hai loại trigger: Khách tương tác trên Messenger (nhắn từ khoá, tin nhắn mới, bấm Bắt đầu, quét QR, bấm quảng cáo) và Khách bình luận bài viết (lọc theo bài viết và từ khoá). Ứng dụng hiện với cửa hàng từ gói Starter. Hướng dẫn đầy đủ ở [Kịch bản Messenger](/facebook/kich-ban-messenger) và [Kịch bản bình luận](/facebook/kich-ban-binh-luan).

## Topup

| Loại trigger | Chạy khi |
| --- | --- |
| Khi khách hàng nạp Topup | Giao dịch nạp Topup của khách có thay đổi ở trường bạn chọn |
| Khi khách hàng thanh toán Topup | Giao dịch thanh toán bằng Topup có thay đổi ở trường bạn chọn |
Form gồm khối Chọn trường có dữ liệu thay đổi (tích ít nhất một trường, có Chọn tất cả / Bỏ chọn ) và + Thêm điều kiện . Dùng để xác nhận nạp tiền, tặng thưởng theo mức nạp, báo số dư sau khi khách thanh toán.

## Chia sẻ

Loại trigger: Có lượt chia sẻ thành công - chạy khi có người khác bấm vào link chia sẻ của khách (F1) và đã đăng nhập hoặc xác thực số điện thoại. Chỉ bấm link mà không đăng nhập thì chưa tính. Form chỉ có + Thêm điều kiện .
Dùng cho chương trình giới thiệu bạn bè: mỗi lượt chia sẻ thành công cộng điểm hoặc lượt chơi cho người chia sẻ.

## Voucher đã phát hành

Loại trigger: Voucher đã phát hành - chạy ngay khi một voucher được phát cho khách . Trigger không chạy khi voucher đổi trạng thái về sau (khách dùng, voucher hết hạn).
Form gồm:

- Chọn trường bắt buộc có dữ liệu khi voucher được phát hành - tích ít nhất một trường; voucher thiếu dữ liệu ở trường đã tích thì không vào chiến dịch.

- + Thêm điều kiện - không có ô chọn ưu đãi riêng; muốn chỉ chạy cho một ưu đãi thì đặt điều kiện theo tên ưu đãi.

Dữ liệu mang theo gồm mã voucher, tên ưu đãi, số điện thoại khách, ngày bắt đầu và ngày hết hạn - dùng để gửi tin báo mã cho khách. Ví dụ đầy đủ ở [Kho quà & Ưu đãi](/loyalty/kho-qua).
Nhắc voucher sắp hết hạn
Trigger này chạy lúc phát, nên muốn nhắc trước hạn thì thêm node [Trì hoãn](/chien-dich/thu-vien-hanh-dong#tri-hoan) ngay sau trigger, đặt thời gian chờ ngắn hơn hạn dùng của voucher vài ngày (Trì hoãn chờ tối đa 90 ngày), rồi mới gửi tin nhắc.

## Loyalty

Loại trigger: Khách hàng đã gửi ưu đãi - chạy một lượt cho những khách đã được gửi ưu đãi ở một chiến dịch khác đã kết thúc . Dùng để chăm sóc tiếp đúng nhóm khách đó: nhắc dùng ưu đãi, khảo sát, gửi ưu đãi vòng hai.

[Image: Form trigger Khách hàng đã gửi ưu đãi với ô Chiến dịch đã gửi và Bước gửi ưu đãi]
Trigger Khách hàng đã gửi ưu đãi.
- Chiến dịch đã gửi (bắt buộc) - gõ để tìm. Chỉ liệt kê chiến dịch ở trạng thái Đã kết thúc hoặc Hoàn thành .

- Bước gửi ưu đãi (bắt buộc) - các bước gửi ưu đãi của chiến dịch vừa chọn, dạng Bước 3: Gửi voucher 50K . Chiến dịch không có bước gửi ưu đãi thì danh sách trống. Đổi chiến dịch thì ô này bị xoá.

Trigger này không có khối điều kiện. Sau khi lưu, node đếm trước Có N khách hàng phù hợp .
Không phải trigger điểm hay hạng
Ứng dụng Loyalty không có trigger khách lên hạng hay điểm sắp hết hạn . Muốn chúc mừng lên hạng, dùng [Khách hàng → Khi khách hàng được cập nhật](/chien-dich/trigger/du-lieu-goc#cap-nhat) và tích trường Hạng thành viên .

## Tracking

Ứng dụng Tracking (nhóm CNV Product) hiện với cửa hàng từ gói Priority, trên website đã gắn [Tracking](/khach-hang/tracking).

| Loại trigger | Chạy khi | Form |
| --- | --- | --- |
| Khách đăng nhập trên website (Tracking JS) | Mỗi lần khách đăng nhập bằng QR Zalo trên website gắn Tracking JS | Chỉ có + Thêm điều kiện |
| Khách trên website | Bạn kích hoạt: chạy một lượt cho các khách đang nhận Web Push, lọc theo hành vi | Xem [Trigger Khách trên website](/chien-dich/hanh-dong-gui-web-push#trigger-khach-tren-website) |
| Bỏ rơi đơn hàng | Ghi nhận sự kiện khách bỏ dở đơn trên website | Đang mở thử cho một số cửa hàng |
Trigger Khách đăng nhập chạy ở mọi lần đăng nhập. Muốn chỉ thưởng lần đầu, ghi khách đã được thưởng vào một bảng [Data Hub](/data-hub/tong-quan) rồi kiểm tra trước khi thưởng.
Khác các ứng dụng khác, Tracking cho đổi loại trigger sau khi đã lưu khi chiến dịch còn là Bản nháp. Đổi loại thì trigger cũ cùng toàn bộ Hành động và Điều kiện phía sau bị xoá.

## Affiliate Marketing Funnel

Ứng dụng có trong danh sách nhưng gắn nhãn Sắp ra mắt và chưa chọn được. Tiện ích [Affiliate](/affiliate/tong-quan) vẫn hoạt động bình thường, chỉ việc lấy sự kiện affiliate làm điểm khởi động chiến dịch là chưa mở. Cách thay thế: dùng trigger [Đơn hàng](/chien-dich/trigger/du-lieu-goc) rồi thêm điều kiện kiểm tra đơn có mã giới thiệu, hoặc dùng [Webhook](/chien-dich/trigger/cong-cu-dac-biet#webhook).

## Nhận chuyển khoản ngân hàng

Trang Cài đặt thanh toán có nhắc tới trigger Nhận chuyển khoản ngân hàng , nhưng hiện ứng dụng này chưa có trong hộp Khởi tạo chiến dịch , nên bạn chưa tự tạo được chiến dịch chạy đúng lúc tiền về.
Cách thay thế: đơn được [tự động xác nhận chuyển khoản](/ban-hang/tu-dong-xac-nhan-chuyen-khoan) sẽ chuyển sang Đã thanh toán , nên dùng [Đơn hàng → Khi đơn hàng được cập nhật](/chien-dich/trigger/du-lieu-goc#cap-nhat), tích trường trạng thái thanh toán và thêm điều kiện trạng thái là Đã thanh toán . Chạy thử với một đơn test trước khi bật cho toàn bộ.

## Bước tiếp theo

- [Trigger Thủ công, Hàng loạt, Webhook, Dynamic Hook](/chien-dich/trigger/cong-cu-dac-biet).

- [Thư viện Trigger](/chien-dich/thu-vien-trigger).
