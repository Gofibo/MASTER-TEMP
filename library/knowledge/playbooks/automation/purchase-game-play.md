---
use_case: automation.purchase_game_play
goal: Reward eligible purchases with game plays
source: ../../raw/case-studies/chien-dich-use-case.md#7-tang-luot-choi-game-khi-mua-hang
---
# Tặng lượt chơi game khi mua hàng

## Khi nên đề xuất

Khách muốn gắn giao dịch đủ điều kiện với lượt chơi game để tăng tương tác và khuyến khích quay lại.

## Câu hỏi cần khám phá

- Giao dịch nào đủ điều kiện: giá trị, trạng thái đơn, kênh bán, sản phẩm và số lần tối đa?
- Ngưỡng 200.000 trong ví dụ có phù hợp với biên lợi nhuận/ngân sách không?
- Khi nào cộng lượt: tạo đơn, thanh toán hay hoàn tất giao hàng? Hủy/hoàn có thu hồi lượt không?
- Game đã sẵn sàng, thời gian chạy và phần thưởng đã được phê duyệt chưa?
- Kênh gửi liên kết game và cách chống cộng lượt lặp theo mã đơn là gì?

## Luồng tham khảo

1. Trigger: đơn hàng được tạo.
2. Điều kiện: giá trị đơn lớn hơn hoặc bằng ngưỡng đã thống nhất. Nguồn minh họa 200.000.
3. Hành động: cộng lượt chơi Gamification.
4. Hành động: gửi tin thông báo lượt chơi kèm liên kết game.

## Kiểm soát và đo lường

- Chốt định nghĩa “giá trị đơn” và kiểm tra đơn hủy/hoàn, thanh toán thất bại, sửa đơn.
- Đảm bảo mỗi đơn chỉ cộng lượt theo chính sách; kiểm thử gửi lại sự kiện.
- Theo dõi đơn đủ điều kiện, lượt đã cấp/sử dụng, tỷ lệ tham gia game và giao dịch tiếp theo.
- Không hứa tỷ lệ tăng mua lại; đây là giả thuyết cần đánh giá sau chạy thử.

## Nguồn

- [Use case 7 — Tặng lượt chơi](../../raw/case-studies/chien-dich-use-case.md)
- [Gamification](../../raw/documentation/chien-dich-gamification.md)
- [Theo dõi người chơi](../../raw/documentation/chien-dich-gamification-theo-doi.md)
