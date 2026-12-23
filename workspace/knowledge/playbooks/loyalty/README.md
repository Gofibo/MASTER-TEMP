# Loyalty Solution Playbooks

Bộ playbook chuyển các năng lực Loyalty được tài liệu CNV mô tả thành hướng dẫn Agent khám phá nhu cầu và đề xuất giải pháp. Các giá trị/ngưỡng trong tài liệu nguồn là ví dụ, không phải cấu hình mặc định. Luôn xác minh chi phí, điều kiện, tồn kho, quyền và cấu hình tenant trước khi khuyến nghị triển khai.

## Danh mục use case

| Use case | Mục tiêu | Playbook |
|---|---|---|
| Khởi tạo chương trình điểm và hạng | Tạo khung quyền lợi bền vững theo kinh tế chương trình | [loyalty-program-design.md](loyalty-program-design.md) |
| Tăng mua lại qua điểm và phân tầng | Dùng ngưỡng và quyền lợi phù hợp với phân bố khách | [points-and-tiers.md](points-and-tiers.md) |
| Phát ưu đãi có kiểm soát ngân sách | Phát voucher theo điều kiện và theo dõi hiệu quả | [controlled-promotion.md](controlled-promotion.md) |
| Cung cấp quà từ nhà cung cấp | Mở rộng danh mục đổi điểm và vận hành đối soát | [reward-catalogue.md](reward-catalogue.md) |
| Trao đổi ưu đãi với doanh nghiệp đối tác | Thu hút khách mới hoặc tăng lựa chọn đổi điểm qua Reward Network | [partner-reward-network.md](partner-reward-network.md) |
| Đối soát và nhắc mã chưa dùng | Theo dõi trạng thái mã và kích hoạt sử dụng trước hạn | [promotion-operations.md](promotion-operations.md) |

## Hỏi trước khi đề xuất

- Mục tiêu ưu tiên: tăng tần suất, giá trị đơn, giữ chân, acquisition, hay quản trị chi phí ưu đãi?
- Dữ liệu đơn hàng, khách hàng, điểm và hạng nào có sẵn? Chất lượng và độ cập nhật ra sao?
- Chi phí ưu đãi tối đa, biên lợi nhuận, hạn mức mã và chính sách hết hạn là gì?
- Khách đổi quyền lợi ở đâu: cửa hàng/POS, website hay Zalo Mini App? Ai vận hành việc chấp nhận/đánh dấu voucher đã dùng?
- Đã kết nối nhà cung cấp, OA, Mini App và các quyền cần thiết chưa? Gói dịch vụ có hiệu lực không?
- KPI và phương án đối soát nào dùng để chứng minh chương trình đạt mục tiêu?

## Nguyên tắc tư vấn

- Bắt đầu từ một ưu đãi dễ hiểu; chỉ thêm điểm/hạng khi mô hình kinh tế đã được tính.
- Chốt tỷ lệ tích và đổi điểm trước khi công bố; giảm giá trị điểm đã tích có thể gây phản ứng tiêu cực.
- Đặt ngưỡng hạng dựa trên phân bố chi tiêu thực tế, không chọn theo cảm tính.
- Đặt hạn mức phát hành theo tổng lượng, số lượt mỗi khách và/hoặc kỳ thời gian khi phù hợp.
- Phân biệt ưu đãi (quyền lợi), mã khuyến mãi (chuỗi kích hoạt) và chương trình khuyến mãi (tập hợp ưu đãi có thời hạn).
- Khi dùng đối tác, tính giá trị thật của ưu đãi, điểm mạng lưới, hạn dùng, kênh áp dụng, tồn mã và khả năng đổi/dùng.
- Ghi rõ nội dung cần xác nhận với CNV/nhà cung cấp; không tự giả định gói dịch vụ, phí, SLA hoặc tính sẵn có.

## Nguồn nền

- [Tổng quan Loyalty](../../raw/documentation/loyalty-tong-quan.md)
- [Điểm và hạng](../../raw/documentation/loyalty-hang-diem.md)
- [Ưu đãi](../../raw/documentation/loyalty-uu-dai.md)
- [Mã và chương trình khuyến mãi](../../raw/documentation/loyalty-khuyen-mai.md)
- [Kho quà và đối soát](../../raw/documentation/loyalty-kho-qua.md)
- [Mạng lưới ưu đãi](../../raw/documentation/loyalty-mang-luoi.md)
- [Xuất khách hàng dùng mã](../../raw/documentation/loyalty-xuat-khach-dung-ma.md)
