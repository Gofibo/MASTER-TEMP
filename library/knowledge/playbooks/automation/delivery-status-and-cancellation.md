# Playbook: Cập nhật giao hàng và chăm sóc đơn bị huỷ

## Khi nên đề xuất

Khi khách cần biết đơn đang được giao tới đâu, hoặc doanh nghiệp muốn thu thập lý do huỷ và tạo cơ hội cứu trải nghiệm. Tách thông báo giao dịch khỏi tin khuyến mãi: thông báo trạng thái là nội dung khách mong đợi; ưu đãi giữ chân là một hành trình chăm sóc riêng.

## Khám phá

- Đơn có trạng thái vận chuyển nào được đồng bộ về CDP và trạng thái nào cần thông báo?
- Mã vận đơn, đơn vị giao hàng và link tra cứu có sẵn trong dữ liệu của node không?
- OA đã kết nối và mẫu ZBS tương ứng đã được duyệt chưa? Tỉ lệ khách có Zalo ID by OA là bao nhiêu?
- Nếu đơn huỷ, doanh nghiệp muốn hỏi lý do, hỗ trợ đặt lại hay chuyển cho nhân viên?
- Quy định nội bộ về thời điểm gửi và tần suất nhắc là gì?

## Luồng tham khảo

1. **Đang giao:** ứng dụng Đơn hàng → trigger Khi đơn hàng được cập nhật → điều kiện trạng thái vận chuyển = Đang giao → gửi ZBS giao dịch gồm thông tin đơn và mã vận đơn nếu các trường này có sẵn.
2. **Đã giao:** gửi thông báo giao thành công nếu cần; hành trình xin đánh giá sau mua có thể bắt đầu từ trạng thái Đã giao và trì hoãn theo thời gian sử dụng sản phẩm.
3. **Đã huỷ:** xác định trạng thái huỷ và nguyên nhân có thể thu thập được; gửi tin hỏi thăm hoặc link khảo sát. Chỉ gửi ưu đãi giữ chân khi mục đích và mẫu tin phù hợp với chính sách gửi tin.

## Kiểm soát

- Ba trục trạng thái đơn, thanh toán và vận chuyển độc lập. Đặt điều kiện đúng trường; không suy ra đơn đã giao từ trạng thái đơn hoặc trạng thái thanh toán.
- Tin thông báo giao hàng là tin giao dịch; dùng ZBS Template phù hợp, không dùng mẫu Follow OA để thay thế khi người nhận chưa quan tâm OA.
- Kiểm tra OA còn kết nối, mẫu ZBS được duyệt, tham số mẫu ánh xạ đúng, và dữ liệu đơn có giá trị trước khi bật.
- Chạy thử với từng trạng thái chuyển tiếp; đối chiếu lượt vào và kết quả từng node. Thêm chặn gửi trùng nếu nguồn đơn cập nhật nhiều lần.
- Không hứa rằng chiến dịch có thể tự đặt lại đơn hoặc đổi trạng thái vận chuyển; xác minh tích hợp và hành động thực tế trước khi đề xuất.

## KPI gợi ý

Tỉ lệ gửi thành công theo trạng thái có thể đối chiếu trong thống kê chiến dịch. Thời gian từ chuyển trạng thái tới gửi, phản hồi sau huỷ và tỉ lệ mua lại là KPI vận hành; chỉ báo cáo nếu nguồn dữ liệu/kết nối của cửa hàng ghi nhận được, không mặc định đây là báo cáo sẵn có của module.

## Nguồn

- [Vận chuyển](../../raw/documentation/ban-hang-van-chuyen.md)
- [Quản lý đơn hàng](../../raw/documentation/ban-hang-don-hang.md)
- [10 ví dụ use case thực tế](../../raw/case-studies/chien-dich-use-case.md)
- [Zalo OA](../../raw/documentation/ung-dung-zalo-oa.md)
- [Tạo mẫu tin ZBS](../../raw/documentation/ung-dung-zbs-tao-tin.md)
