---
use_case: automation.customer_data_sync
goal: Synchronize customer records to an external system
source: ../../raw/case-studies/chien-dich-use-case.md#9-dong-bo-khach-hang-sang-he-thong-ngoai
---
# Đồng bộ khách hàng sang hệ thống ngoài

## Khi nên đề xuất

Khách muốn đẩy hồ sơ khách hàng mới/cập nhật từ CNV CDP tới hệ thống đích qua API. Trước khi đề xuất, xác minh đây là kết nối phù hợp hơn connector có sẵn và đội kỹ thuật của khách kiểm soát API đích.

## Câu hỏi cần khám phá

- Hệ thống đích, endpoint, xác thực, môi trường thử và chủ sở hữu API là ai?
- Trường nào cần đồng bộ? Hệ thống nào là nguồn chuẩn nếu hai bên cập nhật khác nhau?
- Khóa định danh, chống trùng, thứ tự cập nhật và xử lý xóa/ẩn danh ra sao?
- Lưu lượng phát sinh ước tính, giới hạn tốc độ, retry và thời gian phản hồi của API?
- Có dữ liệu nhạy cảm hoặc yêu cầu quyền/đồng ý cần loại trừ không?

## Luồng tham khảo

1. Trigger: khách hàng được thêm mới hoặc cập nhật.
2. HTTP: gửi payload tối thiểu cần thiết tới API đích.
3. Điều kiện: kiểm tra mã trạng thái/kết quả trả về theo hợp đồng API.
4. Data Hub: lưu log đồng bộ đủ để đối soát, không lưu bí mật vào log.
5. Nhánh lỗi: xác định cách retry/cảnh báo hoặc xử lý ngoài chiến dịch theo năng lực thực tế.

Ví dụ nguồn nêu HTTP, kiểm tra kết quả và ghi log vào Data Hub. Không mặc định rằng node tự cung cấp hàng đợi, retry có kiểm soát hoặc bảo đảm giao nhận; cần xác minh trong tài liệu API/cấu hình hiện hành.

## Kiểm soát và đo lường

- Thử payload thiếu trường, API timeout, lỗi xác thực, lỗi giới hạn và gửi lặp.
- Xác minh token/credit theo lưu lượng; nguồn cảnh báo luồng chạy thường xuyên có thể tiêu thụ nhiều.
- Theo dõi số bản ghi gửi, thành công, lỗi theo loại, độ trễ, số lần retry và độ lệch giữa hai hệ thống.
- Bắt đầu với nhóm nhỏ/giới hạn lưu lượng trước khi mở rộng.

## Nguồn

- [Use case 9 — Đồng bộ khách hàng](../../raw/case-studies/chien-dich-use-case.md)
- [HTTP và hành động đặc biệt](../../raw/documentation/chien-dich-buoc-4-hanh-dong.md)
- [Data Hub](../../raw/documentation/data-hub-tong-quan.md)
- [API Tokens](../../raw/api/cai-dat-api-tokens.md)
