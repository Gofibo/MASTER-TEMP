---
use_case: zalo_mini_app.custom_service_flow
goal: Deliver a custom service flow such as warranty lookup or event check-in
---
# Xây tác vụ riêng trong Mini App

## Khi nên đề xuất

Khách muốn một công cụ dịch vụ có logic riêng như tra cứu bảo hành/đơn hàng, tích tem hoặc check-in sự kiện, vượt ngoài trang/form phổ biến.

## Chọn công cụ

- Form/khảo sát/đăng ký đơn giản → Dynamic Action.
- Trang chủ Mini App → CNV Studio.
- Logic/giao diện riêng cần AI hỗ trợ, đọc/ghi Data Hub hoặc nguồn API → cân nhắc Vibe Code Studio sau khi xác minh quyền và AI Credit.
- Cửa hàng đầy đủ → ưu tiên mẫu Mini App chuyên dụng thay vì tự dựng toàn bộ trong Studio.

## Khám phá và thiết kế

- Hành động người dùng, điều kiện đầu vào, trạng thái thành công/lỗi và dữ liệu cần trả về?
- Nguồn dữ liệu chuẩn: Data Hub, API ngoài hay hệ thống vận hành? Ai cấp schema/quyền/xác thực?
- Cần đọc בלבד hay ghi/sửa dữ liệu? Có yêu cầu bảo mật, phân quyền, audit và xử lý dữ liệu cá nhân?
- Luồng thất bại, dữ liệu không tìm thấy, trùng yêu cầu hoặc gián đoạn API xử lý thế nào?
- Ai nghiệm thu nghiệp vụ và chịu trách nhiệm bảo trì sau khi xuất bản?

## Các bước đề xuất

1. Chốt kịch bản, trường dữ liệu, nguồn dữ liệu và acceptance criteria trước khi yêu cầu AI dựng trang.
2. Tạo/gắn Data Hub hoặc nguồn API trước; Vibe Code Studio dựng Solution gồm trang, DataHub và nguồn dữ liệu.
3. Viết prompt theo từng phần nhỏ; kiểm tra mỗi lần sửa trên preview điện thoại.
4. Thử dữ liệu hợp lệ, không tồn tại, thiếu trường và lỗi nguồn; rà quyền trước khi xuất bản.
5. Xuất bản rồi kiểm tra lại trên Zalo; cập nhật trang đã xuất bản cần xuất bản lại để khách thấy bản mới.

## Kiểm soát

- Vibe Code Studio có thể cần quyền tài khoản; AI Credit cạn sẽ ngăn AI dựng/sửa trang. Credit/Token không thay thế AI Credit.
- Đối với API ngoài, không đưa thông tin bí mật vào prompt hoặc dữ liệu hiển thị; xác minh cách quản lý xác thực an toàn.
- Không coi bản preview hoặc bản nháp là đã chạy thật; cần kiểm thử trên thiết bị/Zalo thật và trạng thái xuất bản.

## Nguồn

- [Vibe Code Studio](../../raw/documentation/studio-tong-quan.md)
- [Xây trang bằng AI](../../raw/documentation/studio-xay-trang.md)
- [Dynamic Action](../../raw/documentation/chien-dich-dynamic-form.md)
- [Lưu dữ liệu vào Data Hub](../../raw/documentation/chien-dich-dynamic-action-luu-du-lieu.md)
- [Data Hub](../../raw/documentation/data-hub-tong-quan.md)
