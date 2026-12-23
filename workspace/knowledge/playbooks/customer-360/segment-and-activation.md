---
use_case: customer_360.segment_activation
goal: Define a reusable, measurable customer cohort and activate a campaign
---
# Tạo Segment và kích hoạt chăm sóc

## Khi nên đề xuất

Khách cần nhắm một nhóm có tiêu chí dùng lại được: khách mới/chưa mua, VIP, nhóm theo hành vi/sự kiện hoặc nhóm cần loại trừ.

## Khám phá

- Mục tiêu và tiêu chí vào/rời nhóm là gì? Thuộc tính hay sự kiện nào đại diện?
- Dữ liệu có đủ mới/đủ trường không? Segment cần điều kiện sự kiện?
- Nhóm dùng cho chiến dịch nào; có cần lưu bản định nghĩa chung để nhiều chiến dịch cùng dùng?
- Gói, quyền, số segment còn lại và lịch quét phù hợp?

## Luồng đề xuất

1. Tạo segment hoặc dùng mẫu; kiểm tra mọi trường “Cần chọn”.
2. Đặt điều kiện, xem thử số lượng và thành viên mẫu; điều chỉnh trước khi kích hoạt.
3. Kích hoạt và theo dõi lượt quét/lỗi, nhật ký vào/rời, thành viên và nguồn sử dụng.
4. Gắn segment làm trigger/điều kiện cho Automation; xác nhận trường dữ liệu/trigger khớp.
5. Khi thay đổi định nghĩa, tuân theo trạng thái segment; điều kiện có thể bị khóa sau kích hoạt, cần tạo bản mới nếu không sửa được.

## Ranh giới

Tài liệu ghi Segment tùy gói và yêu cầu sự kiện cao hơn; hạn mức segment tính cả segment lưu trữ. Xác minh gói/quyền và quota tenant trước khi chốt giải pháp.

## Nguồn

- [Tạo và kích hoạt Segment](../../raw/documentation/khach-hang-segment-tao-kich-hoat.md)
- [Segment overview](../../raw/documentation/khach-hang-segment.md)
- [Segment reports](../../raw/documentation/khach-hang-segment-bao-cao.md)
