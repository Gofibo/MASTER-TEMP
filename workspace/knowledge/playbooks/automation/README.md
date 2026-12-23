# Automation Playbooks

Bộ playbook này chuyển 10 ví dụ Automation trong tài liệu sản phẩm thành hướng dẫn tư vấn cho AI Agent. Mỗi playbook gồm điều kiện phù hợp, câu hỏi khám phá, luồng khuyến nghị, cách đo lường và điểm cần xác minh. Cấu hình trong nguồn là ví dụ tham khảo, không phải mặc định bắt buộc.

## Cách Agent sử dụng

1. Chọn use case theo mục tiêu khách hàng; nếu nhiều mục tiêu, tách thành các chiến dịch có chủ đích riêng.
2. Hỏi về sự kiện/nguồn dữ liệu, định danh khách, segment, kênh và quyền liên lạc, quy mô, ngân sách ưu đãi, KPI.
3. Chỉ đề xuất node/trigger phù hợp với dữ liệu có thật. Nêu rõ điều kiện chưa xác minh và cách xử lý khi dữ liệu hoặc kết nối thiếu.
4. Đọc luồng thành câu trước khi đề xuất kích hoạt. Luồng phải có tiêu chí dừng và chống gửi trùng khi có nguy cơ lặp.
5. Khuyến nghị chạy thử phạm vi nhỏ, theo dõi lỗi và chuyển đổi; không khẳng định kết quả kinh doanh chắc chắn.

## Danh mục

| Use case | Mục tiêu | Playbook |
|---|---|---|
| Cập nhật giao hàng và chăm sóc đơn bị huỷ | Thông báo đúng trạng thái, xử lý trải nghiệm sau huỷ | [delivery-status-and-cancellation.md](delivery-status-and-cancellation.md) |
| Chào mừng khách mới | Chuyển đổi đơn đầu tiên | [welcome-new-customer.md](welcome-new-customer.md) |
| Nhắc đơn chưa thanh toán | Hoàn tất thanh toán | [unpaid-order-reminder.md](unpaid-order-reminder.md) |
| Xin đánh giá sau mua | Thu thập phản hồi sau giao | [post-purchase-review.md](post-purchase-review.md) |
| Quà sinh nhật | Tăng gắn bó bằng ưu đãi cá nhân | [birthday-reward.md](birthday-reward.md) |
| Khách lâu không quay lại | Kích hoạt lại khách không mua gần đây | [winback-lapsed-customer.md](winback-lapsed-customer.md) |
| Chúc mừng lên hạng | Kích hoạt quyền lợi hạng thành viên | [tier-upgrade-congratulations.md](tier-upgrade-congratulations.md) |
| Tặng lượt chơi sau mua | Tăng tương tác sau giao dịch | [purchase-game-play.md](purchase-game-play.md) |
| Nhắc voucher sắp hết hạn | Tăng sử dụng voucher đã phát | [voucher-expiry-reminder.md](voucher-expiry-reminder.md) |
| Đồng bộ khách ra hệ thống ngoài | Giữ dữ liệu nhất quán | [customer-data-sync.md](customer-data-sync.md) |
| Onboarding nhiều bước | Hướng dẫn và chăm sóc tuần đầu | [multi-step-onboarding.md](multi-step-onboarding.md) |

## Quy tắc chung lấy từ tài liệu nguồn

- Trigger trả lời điều gì làm chiến dịch bắt đầu; dữ liệu biết ngay từ đầu nên lọc tại trigger để tránh đưa lượt không phù hợp vào luồng.
- Dùng điều kiện sau thời gian chờ khi cần kiểm tra trạng thái mới nhất (ví dụ khách đã mua chưa).
- Đặt node sinh dữ liệu trước node dùng dữ liệu (phát voucher trước khi gán mã vào tin nhắn).
- Đặt logic nhóm dùng chung trong Segment; chốt tiêu chí trước khi kích hoạt vì điều kiện segment có thể bị khóa sau kích hoạt.
- Trigger “được cập nhật” có thể chạy lại khi bất kỳ trường nào đổi; thiết kế khóa chống lặp theo nghiệp vụ.
- Chọn loại tin/kênh phù hợp với quyền người nhận; tài liệu phân biệt ZBS Template cho tin giao dịch và Follow OA cho chăm sóc.
- Xác minh quyền OA, mẫu tin, trường định danh nhận tin, hạn mức Token/Credit và lịch kết thúc trước khi chạy.
- Chiến dịch có thời gian chờ dài cần hạn chế sửa trực tiếp khi đang có lượt chờ; cân nhắc tạm dừng và tạo phiên bản mới.

## Nguồn nền

- [10 ví dụ use case Automation](../../raw/case-studies/chien-dich-use-case.md)
- [Trigger](../../raw/documentation/chien-dich-buoc-2-trigger.md)
- [Điều kiện](../../raw/documentation/chien-dich-buoc-3-dieu-kien.md)
- [Hành động](../../raw/documentation/chien-dich-buoc-4-hanh-dong.md)
- [Kích hoạt và theo dõi](../../raw/documentation/chien-dich-buoc-5-kich-hoat.md)
- [Tham chiếu dữ liệu giữa các bước](../../raw/documentation/chien-dich-tham-chieu-du-lieu.md)
- [Xử lý sự cố](../../raw/documentation/chien-dich-xu-ly-su-co.md)
