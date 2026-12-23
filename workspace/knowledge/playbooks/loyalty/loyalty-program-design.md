---
use_case: loyalty.program_design
goal: Design a clear, financially sustainable loyalty program
---
# Khởi tạo chương trình Loyalty

## Khi nên đề xuất

Khách muốn tạo lý do để khách quay lại, nhưng chưa có cơ chế điểm/hạng/ưu đãi rõ ràng hoặc chưa tính được chi phí chương trình.

## Khám phá

- Mục tiêu kinh doanh và hành vi cần thay đổi là gì: mua lại, tăng giá trị đơn hay giữ chân?
- Mức chi tiêu và tần suất mua hiện tại phân bố thế nào theo khách/nhóm?
- Biên lợi nhuận và ngân sách tối đa dành cho điểm, voucher và quà?
- Khách hàng nhận/đổi quyền lợi ở kênh nào? Dữ liệu đơn và định danh có thống nhất không?
- Điểm có hết hạn không? Quy định thông báo/thay đổi chương trình và xử lý số dư cũ là gì?

## Lộ trình đề xuất

1. **Bắt đầu bằng ưu đãi đơn giản:** tạo vài voucher dễ hiểu để xác nhận khách có quan tâm và cửa hàng xử lý đổi được.
2. **Tính kinh tế điểm:** xác định tiền cần chi để tích 1 điểm và giá trị quy đổi của điểm. Tính chi phí tối đa theo mức chi tiêu dự kiến và biên lợi nhuận.
3. **Thiết kế hạng sau khi có dữ liệu:** chọn ngưỡng theo phân bố chi tiêu; quy định quyền lợi riêng, khác biệt, dễ giải thích.
4. **Tổ chức danh mục:** gắn thương hiệu/danh mục, ngày hiệu lực và hạn mức ưu đãi; thống nhất quy trình vận hành tại kênh đổi.
5. **Truyền thông và duy trì:** đưa số điểm/hạng vào điểm chạm giao dịch phù hợp và dùng Automation để nhắc quyền lợi nếu có kênh/dữ liệu đã xác minh.

## Ví dụ kinh tế cần tính lại

Tài liệu dùng ví dụ 10.000đ chi tiêu = 1 điểm và 100 điểm = giảm 50.000đ. Khi đó chi 1.000.000đ tạo 100 điểm đổi được 50.000đ, tương đương 5% doanh thu trong ví dụ. Đây là minh họa cách tính, không phải tỷ lệ khuyến nghị cho khách hàng.

## Đầu ra để Agent trình bày

- Cơ chế ngắn gọn khách hàng cuối có thể hiểu trong một câu.
- Bảng giả định: tỷ lệ tích, tỷ lệ quy đổi, hạn điểm, ngân sách, ngưỡng hạng và quyền lợi.
- Ước tính chi phí ở các kịch bản chi tiêu/đổi điểm khác nhau, được đánh dấu là ước tính.
- Danh sách dữ liệu, kênh và điều kiện cần xác nhận trước khi cấu hình.

## Rủi ro và kiểm tra

- Không giảm giá trị điểm đã tích mà không có kế hoạch thông báo/chuyển tiếp phù hợp.
- Không đặt ngưỡng hạng theo cảm tính; kiểm tra số khách ở mỗi ngưỡng bằng dữ liệu thật.
- Không hứa phần trăm lợi nhuận hoặc tăng trưởng khi chưa có dữ liệu đo.

## Nguồn

- [Tổng quan Loyalty](../../raw/documentation/loyalty-tong-quan.md)
- [Điểm và hạng](../../raw/documentation/loyalty-hang-diem.md)
