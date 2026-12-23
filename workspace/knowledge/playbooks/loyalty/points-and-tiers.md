---
use_case: loyalty.points_and_tiers
goal: Encourage repeat purchase with points and differentiated membership benefits
---
# Tăng mua lại qua điểm và phân tầng thành viên

## Khi nên đề xuất

Khách có dữ liệu giao dịch đủ để nhận diện nhóm chi tiêu và muốn khuyến khích khách quay lại bằng điểm, cấp hạng và quyền lợi tương ứng.

## Khám phá

- Tổng chi tiêu được tính trên đơn nào và trong khoảng thời gian nào?
- Phân bố khách theo tổng chi tiêu/tần suất mua ra sao? Có đủ dữ liệu lịch sử không?
- Hạng có thời hạn, gia hạn hoặc tụt hạng không? Ai chịu trách nhiệm truyền thông thay đổi?
- Quyền lợi mỗi hạng có chi phí, tồn kho và quy trình phục vụ khả thi không?
- Các sự kiện nâng hạng/đổi điểm có cập nhật chính xác đến CDP không?

## Thiết kế giải pháp

1. Tạo các Segment thử theo mức tổng chi tiêu để xem bao nhiêu khách nằm ở từng ngưỡng.
2. Chọn ngưỡng hạng sao cho hạng cơ bản/hạng cao có phân bố hợp lý; ghi rõ thời kỳ tính và dữ liệu đầu vào.
3. Thiết kế quyền lợi tăng dần, ví dụ tỷ lệ tích cao hơn, voucher riêng, ưu tiên dịch vụ hoặc quà định kỳ. Xác nhận doanh nghiệp có thể thực hiện từng quyền lợi.
4. Đề xuất hành trình: thông báo khi lên hạng; cân nhắc nhắc khách gần đạt hạng; hiển thị điểm/hạng ở điểm chạm giao dịch.
5. Với thông báo lên hạng dùng trigger cập nhật, phải có khóa chống gửi lặp theo khách + hạng đã báo.

## Đo lường

- Tỷ lệ khách theo hạng và dịch chuyển hạng.
- Tần suất mua, chi tiêu và tỷ lệ duy trì theo hạng.
- Chi phí quyền lợi/điểm so với doanh thu liên quan.
- Số lượt nhận quyền lợi, lỗi hoặc khiếu nại do điều kiện không rõ.

## Điều cần nói rõ

Ngưỡng như 2/5/10 triệu trong tài liệu chỉ là cách minh họa việc phân nhóm để quan sát phân bố; không dùng làm ngưỡng mặc định. Việc đo “sắp lên hạng” phụ thuộc dữ liệu chi tiêu, segment và cấu hình chiến dịch hiện có.

## Nguồn

- [Điểm và hạng](../../raw/documentation/loyalty-hang-diem.md)
- [Customer 360](../../raw/documentation/khach-hang-customer-360.md)
- [Segment](../../raw/documentation/khach-hang-segment.md)
- [Automation: 10 use case](../../raw/case-studies/chien-dich-use-case.md)
