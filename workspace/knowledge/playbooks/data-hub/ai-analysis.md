---
use_case: data_hub.ai_analysis
goal: Help users explore structured data and create dashboards with Data Hub AI
---
# Phân tích dữ liệu và dựng dashboard

## Khi nên đề xuất

Khách cần hỏi số liệu, lọc/tìm dòng, phát hiện điểm đáng chú ý hoặc tạo biểu đồ từ bảng Data Hub.

## Cách hướng dẫn

- Gọi đúng tên bảng/cột và nêu rõ kỳ/điều kiện (“tổng doanh thu tháng 10 theo chi nhánh”).
- Chia yêu cầu lớn thành bước nhỏ; mở cuộc trò chuyện mới khi chuyển sang bảng/vấn đề khác.
- Yêu cầu cụ thể biểu đồ, metric, nhóm thời gian và cách chia.
- Đối chiếu kết quả với định nghĩa dữ liệu và một phép tính mẫu; số liệu thay đổi khi bảng có dữ liệu mới.
- Dùng nhập file cho lượng dòng lớn; AI assistant thêm dữ liệu từng dòng và có giới hạn thao tác.

## Guardrails

AI có thể tạo dashboard, tìm/lọc/tính và hỗ trợ sửa một số cột/dòng theo yêu cầu. Xóa dòng/cột cần xem trước/xác nhận; dữ liệu xóa không khôi phục được. Xuất file, cấu hình/xóa bảng và một số loại cột cần thao tác trực tiếp. Kiểm tra AI Credit và quyền Data Hub.

## Nguồn

- [Trợ lý AI Data Hub](../../raw/documentation/data-hub-tro-ly-ai.md)
- [Import/export dữ liệu](../../raw/documentation/data-hub-nhap-xuat.md)
