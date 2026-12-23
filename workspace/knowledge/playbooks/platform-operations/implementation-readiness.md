---
use_case: platform.implementation_readiness
goal: Ensure access, consent, quota and operational ownership are ready before rollout
---
# Sẵn sàng triển khai và quản trị

## Trước khi bật use case

- Xác định chủ tenant, người quản trị, vai trò thao tác và quyền xem dữ liệu/log.
- Kiểm tra gói, hạn mức Credit/Token/AI Credit, segment, event, Mini App, game/lượt chơi và dung lượng theo module.
- Xác nhận thông báo đồng ý dữ liệu cá nhân, mục đích sử dụng, nơi lưu, người nhận và cách rút đồng ý.
- Xác định owner từng kết nối bên thứ ba, OA/Fanpage/advertising account, người theo dõi token/webhook và quy trình reconnect.
- Chốt người phụ trách vận hành, kiểm tra lỗi, khiếu nại, cập nhật nội dung và kỳ rà soát.

## Khi xử lý sự cố

1. Xác định module, tenant, đối tượng bị ảnh hưởng và thời điểm bắt đầu.
2. Kiểm tra trạng thái kết nối/quyền/hạn mức và lịch sử sự kiện/log.
3. Phân biệt lỗi cấu hình, lỗi dữ liệu, quota và giới hạn nền tảng bên thứ ba.
4. Tạm dừng luồng có thể gây gửi nhầm/chi phí phát sinh; ghi nhận người xử lý và hành động.
5. Chạy thử bản sửa trong phạm vi nhỏ, đối chiếu kết quả rồi mới mở rộng.

## Nguyên tắc Agent

Không khẳng định quyền, gói, phí hoặc quota nếu chưa kiểm tra tenant và tài liệu hiện hành. Với dữ liệu cá nhân/marketing audience, yêu cầu khách xác nhận cơ sở xử lý và quyền chia sẻ. Lưu log cần đủ chẩn đoán nhưng tránh lưu bí mật/API key không cần thiết.

## Nguồn

- [Thông tin gói và hạn mức](../../raw/documentation/cai-dat-thanh-toan.md)
- [Phân quyền](../../raw/documentation/cai-dat-phan-quyen.md)
- [Đồng ý dữ liệu cá nhân](../../raw/documentation/cai-dat-dong-y-dlcn.md)
- [Nhật ký đồng ý](../../raw/documentation/cai-dat-dong-y-dlcn-nhat-ky.md)
- [Thông tin hệ thống](../../raw/documentation/cai-dat-he-thong.md)
- [Dashboard](../../raw/training/bat-dau-dashboard.md)
