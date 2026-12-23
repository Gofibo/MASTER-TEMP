# Rà soát độ phủ Solution Playbooks

## Phạm vi

Đã đối chiếu danh mục playbook hiện có với các tài liệu gốc trong `raw/documentation`, `raw/case-studies` và `raw/api`. Rà soát tập trung vào use case kinh doanh và vận hành được nguồn mô tả cụ thể; đây không phải cam kết rằng mọi cấu hình đều khả dụng cho mọi tenant.

## Use case bổ sung

| Nhánh còn thiếu | Playbook bổ sung | Căn cứ nguồn |
|---|---|---|
| Thông báo theo trạng thái vận chuyển và chăm sóc đơn huỷ | [Cập nhật giao hàng và chăm sóc đơn bị huỷ](automation/delivery-status-and-cancellation.md) | Vận chuyển, Quản lý đơn, use case Automation, Zalo OA/ZBS |
| Segment ngừng cập nhật do hết lượt/sự kiện tồn đọng | [Chẩn đoán segment và khôi phục](customer-360/segment-health-and-backlog.md) | Segment, Nhật ký, Sự kiện tồn đọng, xử lý sự cố Automation |
| Nhập file vào Data Hub và xử lý nguy cơ trùng | [Nhập file an toàn](data-hub/safe-file-import-and-reconciliation.md) | Nhập/xuất, tạo bảng, kết nối và đồng bộ |
| Phát triển tệp có thể nhận Follow OA | [Tăng tệp khách OA](zalo-oa/grow-oa-audience.md) | Zalo OA, hồ sơ khách, Mini App, ưu đãi, ZBS |
| Đo hiệu quả game và phân tích người chơi | [Hiệu quả game và follow-up](gamification/game-performance-and-player-follow-up.md) | Theo dõi người chơi/lượt chơi, Trợ lý AI Game, tạo game |

## Độ phủ đã có

- **Automation:** các kịch bản trong tài liệu “10 ví dụ use case thực tế” đã có playbook tương ứng cho chào mừng, nhắc thanh toán, hậu mãi, sinh nhật, win-back, lên hạng, game, voucher hết hạn, đồng bộ và onboarding; bổ sung riêng nhánh giao hàng/huỷ.
- **Loyalty:** thiết kế chương trình, điểm/hạng, ưu đãi, đổi thưởng, mạng lưới đối tác và đối soát mã đã được đại diện.
- **Facebook Messenger:** chào/định tuyến, lead capture, comment-to-Messenger, moderation, Click-to-Messenger và trợ lý bán hàng đã có playbook.
- **Affiliate:** khởi chạy, tuyển CTV, ghi nhận nguồn, hoa hồng, hiệu suất, đối soát/chi trả đã có playbook; thao tác phụ thuộc quyền và giới hạn hỗ trợ.
- **Zalo Mini App / Studio:** ra mắt, trang chủ, form khảo sát, Loyalty, tracking và tác vụ dịch vụ đã có playbook.
- **Tích hợp, Sales, Customer 360, Data Hub, Zalo OA, Gamification, Platform Operations:** các nhánh cốt lõi đã được bao phủ; năm nhánh bổ sung ở bảng trên lấp các khoảng trống nổi bật tìm thấy trong raw.

## Giới hạn nguồn và cập nhật

Playbook chỉ mô tả khả năng và luồng có căn cứ trong tài liệu đã thu thập. Use case cần API, quyền, gói, hạn mức, kết nối đối tác hoặc tính năng chưa được xác nhận phải được kiểm tra theo tenant trước khi tư vấn. Khi cập nhật nguồn gốc, rà lại các playbook phụ thuộc và sửa liên kết/điều kiện tương ứng.
