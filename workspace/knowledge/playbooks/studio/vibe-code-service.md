---
use_case: studio.vibe_code_service
goal: Prototype a custom Mini App service page backed by structured data
---
# Dựng tác vụ dịch vụ riêng bằng Vibe Code Studio

## Khi nên đề xuất

Khách cần tra cứu bảo hành/đơn theo mã, tích tem theo cách riêng, check-in hoặc một trang dịch vụ không khớp với mẫu có sẵn.

## Khám phá

- Hành động người dùng, input/output, trạng thái lỗi và tiêu chí nghiệm thu?
- Dữ liệu ở Data Hub/API/database nào; ai cấp schema/quyền và nguồn chuẩn?
- Logic nào là nghiệp vụ quan trọng cần kiểm thử độc lập?
- Tài khoản có quyền Vibe Code và đủ AI Credit không? Ai phát hành/bảo trì?

## Luồng

1. Chuẩn bị Data Hub/nguồn dữ liệu trước, với tên bảng/cột rõ.
2. Tạo Solution gắn Mini App; tạo trang rồi prompt mục đích, trường thật và hành vi mong muốn.
3. Thay đổi từng việc mỗi lượt; kiểm tra preview trên điện thoại và dữ liệu biên.
4. Kiểm tra tính toán/logic nghiệp vụ bằng tay, nhất là điểm/tem/điều kiện đủ chuẩn.
5. Xuất bản và kiểm tra phiên bản khách đang dùng; bản nháp không tự cập nhật bản publish.

## Ranh giới

Ưu tiên Dynamic Action/mẫu nếu dùng được. AI Credit là hạn mức riêng; mô tả trong hộp thoại tạo trang không tự dựng giao diện. Nguồn API/bảo mật/phân quyền cần xác minh riêng.

## Nguồn

- [Vibe Code overview](../../raw/documentation/studio-tong-quan.md)
- [Xây trang bằng AI](../../raw/documentation/studio-xay-trang.md)
- [Data Hub](../../raw/documentation/data-hub-tong-quan.md)
