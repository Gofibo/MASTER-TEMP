---
use_case: affiliate.referral_attribution
goal: Attribute eligible orders to the correct affiliate referral
---
# Ghi nhận đơn qua link/QR cộng tác viên

## Khi nên đề xuất

Khách muốn thưởng đúng người mang khách đến qua link/QR, đo hiệu quả theo kênh và hạn chế trả hoa hồng cho đơn không do affiliate tạo ra.

## Khám phá

- Khách có thể bấm nhiều link trước khi mua? Muốn ghi người đầu tiên hay gần nhất?
- Lượt giới thiệu hiệu lực bao lâu; có hết hạn sau N ngày không giới hạn?
- Các nguồn đơn nào được bật (shortlink, QR, POS, website, nguồn khác)?
- Đơn nào được coi là thành công; xử lý đơn giao một phần/hủy/hoàn thế nào?
- Sản phẩm thuộc nhóm hoa hồng nào; có trường hợp ngoại lệ cần chia sẻ theo điều kiện?
- CTV được thông báo quy tắc attribution và thời gian hiệu lực ở đâu?

## Cấu hình đề xuất

1. Chọn **First click** nếu muốn bảo vệ người khai phá khách đầu tiên; chọn **Last click** nếu muốn thưởng người giới thiệu gần nhất trước khi mua.
2. Chốt thời gian hiệu lực; mỗi lần mở lại link có thể gia hạn theo quy tắc tài liệu.
3. Chỉ bật nguồn đơn thực sự cần tính hoa hồng, tránh mặc định mọi đơn đều thuộc affiliate.
4. Chỉ cho hoa hồng phát sinh khi khách đi qua link/QR còn hiệu lực, nguồn đơn được bật, sản phẩm thuộc nhóm đang hoạt động và đơn đạt điều kiện thành công.
5. Công bố rõ cách attribution, hoàn/hủy và đối soát trước khi CTV tham gia.

## Xử lý tranh chấp

Tra đơn hàng để xem nguồn/referral; sau đó tra nhóm chia sẻ áp dụng, First/Last click, thời hạn giới thiệu và nguồn đã bật. Không kết luận “hệ thống tính sai” chỉ từ việc CTV gửi link; lượt giới thiệu có thể hết hạn hoặc đơn đến từ nguồn không được tính.

## KPI

Truy cập link/QR theo CTV, chuyển đổi thành đơn thành công, doanh thu theo nguồn, tỷ lệ hủy/hoàn và hoa hồng đã/chờ đối soát.

## Nguồn

- [Quy tắc ghi nhận người chia sẻ](../../raw/documentation/affiliate-quy-tac-ghi-nhan.md)
- [Cài đặt nguồn đơn](../../raw/documentation/affiliate-mang-luoi.md)
- [Báo cáo Affiliate](../../raw/documentation/affiliate-bao-cao.md)
