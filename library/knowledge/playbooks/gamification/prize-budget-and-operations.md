---
use_case: gamification.prize_budget
goal: Configure prizes with hard limits and monitor game operations
---
# Kiểm soát ngân sách quà và vận hành game

## Thiết kế ngân sách

1. Ước lượng tổng lượt chơi = số người × lượt trung bình.
2. Tính số quà dự kiến theo trọng số/cơ hội trúng và giá trị mỗi giải.
3. Đặt **Tổng lượt phát** làm trần cứng; xác suất không bảo đảm chính xác số quà sẽ ra.
4. Đặt lượt tối thiểu để mở giải theo giai đoạn và giới hạn mỗi người để tránh một người nhận quá nhiều.
5. Luôn có ít nhất một phần thưởng an toàn (tỷ lệ > 0, mở từ lượt 0, không giới hạn tổng/mỗi người) theo yêu cầu hệ thống.

## Vận hành

- Đặt thời gian kết thúc; nếu game không có ngày kết thúc, quà có thể tiếp tục được phát.
- Theo dõi lượt đã phát/đã dùng, phần thưởng, người chơi mới, chia sẻ so với người chơi mới đến từ chia sẻ.
- Mở nhật ký khi game dừng/thay đổi bất thường; kiểm tra quota lượt chơi và game.
- Đánh giá tỷ lệ dùng thấp theo thứ tự: khách có biết lượt, lối vào game có dễ tìm, phần thưởng có hấp dẫn?

## Nguồn

- [Cơ chế phần thưởng và trọng số](../../raw/documentation/chien-dich-gamification-phan-thuong.md)
- [Tạo chiến dịch game](../../raw/documentation/chien-dich-gamification-tao-game.md)
- [Theo dõi game](../../raw/documentation/chien-dich-gamification-theo-doi.md)
