---
use_case: affiliate.commission_design
goal: Configure commission groups and incentives within an approved margin budget
---
# Xây chính sách hoa hồng

## Khi nên đề xuất

Khách cần mức hoa hồng khác theo nhóm sản phẩm/CTV, tăng thưởng theo doanh thu hoặc chia hoa hồng nhiều tầng.

## Khám phá

- Ngân sách hoa hồng trên doanh thu/biên lợi nhuận; đã tính phần tuyến trên và thưởng bổ sung chưa?
- Mức hoa hồng dựa trên phần trăm hay số tiền cố định mỗi dòng sản phẩm; có trần mỗi đơn?
- Nhóm sản phẩm, tập CTV và điều kiện áp dụng nào cần khác nhau?
- Doanh thu tích lũy reset theo thời gian hay không? Gói hiện tại có hỗ trợ chốt kỳ?
- Hoa hồng đặc quyền cho KOL/đối tác có thỏa thuận riêng? Ai phê duyệt và theo dõi?
- Đơn được tính khi nào, thời gian chờ đối soát và quy tắc hoàn/hủy?

## Thiết kế

1. Tạo nhóm hoa hồng theo nhóm sản phẩm/đối tượng áp dụng.
2. Cấu hình bậc doanh thu tích lũy và mức hưởng; cân nhắc trần để hạn chế đơn giá trị lớn.
3. Cấu hình phần chia cho tuyến trên theo công thức riêng; cộng tổng mọi khoản có thể sinh từ một đơn.
4. Nếu dùng thưởng doanh thu, chọn mốc/nguồn doanh thu/người nhận và xác nhận mỗi mốc trả một lần theo cơ chế tài liệu.
5. Chốt cơ chế reset/chốt kỳ; tránh đổi cấu hình giữa kỳ vì có thể ảnh hưởng khoản đang tạm tính.
6. Mô phỏng đơn đại diện, đơn hủy/hoàn và trường hợp nhiều tầng trước khi chạy.

## Kiểm soát

- Mỗi đơn có thể sinh nhiều khoản: người bán và các tuyến trên.
- Cơ chế reset doanh thu tích lũy theo kỳ và hoa hồng đặc quyền chỉ có ở một số gói; xác minh quyền trong tenant.
- Thay đổi sản phẩm/nhóm hoa hồng trước kỳ chốt có thể ảnh hưởng khoản đang chờ điều kiện.
- Công bố rõ hoa hồng tính trên giá sau chiết khấu hay trước.

## Nguồn

- [Hoa hồng và nhóm chia sẻ](../../raw/documentation/affiliate-hoa-hong.md)
- [Cài đặt mạng lưới và thiết kế ngân sách](../../raw/documentation/affiliate-mang-luoi.md)
- [Quy tắc ghi nhận](../../raw/documentation/affiliate-quy-tac-ghi-nhan.md)
