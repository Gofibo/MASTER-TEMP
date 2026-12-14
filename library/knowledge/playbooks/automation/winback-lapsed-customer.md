---
use_case: automation.winback_lapsed_customer
goal: Re-engage customers who have not purchased recently
source: ../../raw/case-studies/chien-dich-use-case.md#5-danh-thuc-khach-lau-khong-quay-lai
---
# Đánh thức khách lâu không quay lại

## Khi nên đề xuất

Khách muốn xác định nhóm có nguy cơ rời bỏ dựa trên khoảng thời gian không mua, sau đó chạy ưu đãi hoặc nội dung tái kích hoạt.

## Câu hỏi cần khám phá

- Chu kỳ mua hàng bình thường theo ngành/sản phẩm là bao lâu? Mốc 90 ngày trong nguồn có phù hợp không?
- Tính lần mua cuối theo đơn nào (đã giao/hoàn tất), loại trừ hủy/hoàn ra sao?
- Segment cập nhật thế nào, nhóm có thể lớn bao nhiêu và định nghĩa cần thay đổi theo mùa không?
- Mức ưu đãi, giới hạn ngân sách, kênh và tần suất tái tiếp cận là gì?
- KPI là khách quay lại, doanh thu gia tăng hay chi phí trên khách được kích hoạt lại?

## Luồng tham khảo

1. Tạo Segment khách chưa mua trong một khoảng thời gian đã được doanh nghiệp xác nhận.
2. Trigger chiến dịch khi khách vào Segment.
3. Phát ưu đãi phù hợp với phân khúc/giá trị khách hàng.
4. Gửi nội dung tái kích hoạt qua kênh đã kết nối.

Nguồn minh họa “Khách 90 ngày chưa mua” và khuyến nghị đặt logic phân nhóm trong Segment để các chiến dịch dùng chung một định nghĩa. Điều kiện segment có thể bị khóa sau kích hoạt nên chốt trước.

## Kiểm soát và đo lường

- Kiểm tra giao dịch, khách mới mua trở lại và quy tắc rời segment cập nhật đúng.
- Chặn gửi lại quá dày; cân nhắc các nhóm theo mức độ giá trị/thời gian vắng mặt.
- Đo tỷ lệ vào segment, nhận tin, mua lại và chi phí voucher; so với nhóm không nhận ưu đãi nếu khách hàng có thiết kế đo lường phù hợp.

## Nguồn

- [Use case 5 — Đánh thức khách lâu không quay lại](../../raw/case-studies/chien-dich-use-case.md)
- [Segment](../../raw/documentation/khach-hang-segment.md)
- [Tạo và kích hoạt Segment](../../raw/documentation/khach-hang-segment-tao-kich-hoat.md)
