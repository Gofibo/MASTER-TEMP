---
use_case: automation.post_purchase_review
goal: Collect customer feedback after delivery
source: ../../raw/case-studies/chien-dich-use-case.md#3-cam-on-va-xin-danh-gia-sau-mua
---
# Cảm ơn và xin đánh giá sau mua

## Khi nên đề xuất

Khách muốn thu thập phản hồi sau khi khách đã nhận và có thời gian trải nghiệm sản phẩm/dịch vụ.

## Câu hỏi cần khám phá

- Sự kiện “đã giao” có đáng tin cậy? Đơn giao một phần, thất bại hoặc đổi trả xử lý thế nào?
- Bao lâu sau giao mới phù hợp để xin phản hồi theo loại sản phẩm/dịch vụ?
- Khảo sát cần hỏi gì, mất bao lâu và phản hồi được lưu ở đâu?
- Kênh gửi, quyền nhận tin và liên kết form/Dynamic Action đã sẵn sàng chưa?
- KPI là tỷ lệ phản hồi, điểm hài lòng, tỷ lệ khiếu nại hay thời gian xử lý phản hồi?

## Luồng tham khảo

1. Trigger: đơn hàng được cập nhật.
2. Điều kiện: trạng thái đơn chuyển thành “Đã giao”.
3. Trì hoãn: 2 ngày trong ví dụ nguồn để khách có thời gian sử dụng.
4. Hành động: gửi tin Follow OA kèm liên kết Dynamic Action khảo sát.

Điều kiện đặt trước thời gian chờ để chỉ bắt đầu đếm sau khi giao thành công. Nếu nguồn sự kiện phát nhiều lần khi đơn cập nhật, cần chống gửi lặp theo đơn.

## Kiểm soát và đo lường

- Thử các nhánh giao thất bại, giao một phần, trả hàng và cập nhật lại đơn.
- Kiểm tra form trên thiết bị thực tế, quyền truy cập, nơi lưu câu trả lời và thông báo khi có phản hồi tiêu cực.
- Theo dõi tỷ lệ giao tin, mở form, hoàn tất khảo sát và thời gian phản hồi; chỉ dùng làm KPI nếu đo được qua cấu hình hiện có.

## Nguồn

- [Use case 3 — Cảm ơn và xin đánh giá](../../raw/case-studies/chien-dich-use-case.md)
- [Dynamic Action](../../raw/documentation/chien-dich-dynamic-form.md)
- [Kích hoạt và theo dõi](../../raw/documentation/chien-dich-buoc-5-kich-hoat.md)
