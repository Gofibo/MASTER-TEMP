---
use_case: zalo_oa.channel_readiness
goal: Connect the correct Zalo OA and prepare approved messaging templates
---
# Kết nối OA và chuẩn bị kênh gửi tin

## Khi nên đề xuất

Khách muốn gửi thông báo/giao dịch/chăm sóc từ Automation hoặc tăng khả năng nhận diện khách có Zalo ID by OA.

## Khám phá

- OA nào gửi, ai có quyền quản lý, trạng thái kết nối hiện tại?
- Loại tin: chăm sóc/khuyến mãi hay giao dịch/OTP/thông báo đơn?
- Khách mục tiêu đã quan tâm OA chưa? Tỷ lệ hồ sơ có Zalo ID by OA?
- Mẫu tin nào cần đăng ký/duyệt, chi phí và biến dữ liệu nào cần truyền?
- Quy trình xử lý khi OA mất kết nối hoặc mẫu bị từ chối?

## Chuẩn bị

1. Kết nối OA đúng cửa hàng; xác nhận trạng thái hoạt động và quyền.
2. Dùng Follow OA cho tin chăm sóc/khuyến mãi gửi khách đã quan tâm OA.
3. Dùng ZBS Template cho nội dung giao dịch phù hợp; đăng ký và chờ Zalo duyệt.
4. Gán tham số trong node gửi tới trường nguồn đúng; kiểm thử trên nhóm nhỏ.
5. Theo dõi trạng thái OA/mẫu, tỷ lệ gửi thành công và lỗi thiếu Zalo ID.

## Guardrail

Không chọn loại ZBS theo giá rẻ; loại nội dung phải đúng mục đích/chính sách Zalo. Tin ZBS có nội dung cố định theo template được duyệt; Follow OA không đến được khách chưa quan tâm OA. Kiểm tra chi phí/tài liệu hiện hành.

## Nguồn

- [Zalo OA: kết nối và mẫu](../../raw/documentation/ung-dung-zalo-oa.md)
- [Tạo mẫu tin ZBS](../../raw/documentation/ung-dung-zbs-tao-tin.md)
