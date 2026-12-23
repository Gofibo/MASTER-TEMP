# Playbook: Chào mừng và thúc đẩy đơn hàng đầu tiên

## Mục tiêu

Chăm sóc khách mới và khuyến khích mua lần đầu bằng một luồng có điều kiện, tránh gửi ưu đãi cho khách đã chuyển đổi.

## Điều kiện cần khảo sát

- Sự kiện/nguồn tạo khách mới và cách nhận diện đơn hàng đầu tiên.
- Segment khách mới, trạng thái đồng ý nhận tin và kênh có thể gửi.
- Voucher, thời hạn, ngân sách và KPI chuyển đổi.

## Luồng tham khảo

1. Trigger: khách hàng mới hoặc khách vào segment tương ứng.
2. Điều kiện: chưa có đơn hàng hợp lệ; loại trừ khách không đủ điều kiện nhận tin.
3. Hành động: chờ theo thời gian doanh nghiệp lựa chọn, gửi nội dung chào mừng kèm ưu đãi phù hợp.
4. Theo dõi: đo gửi/nhận/tương tác và chuyển đổi; xử lý lỗi hoặc hết hạn voucher.

## Nguồn và trạng thái

- Tài liệu CNV có ví dụ mẫu về khách mới → chờ → kiểm tra chưa mua → gửi Zalo kèm voucher: [CNV CDP là gì?](../raw/training/bat-dau-gioi-thieu.md).
- Cấu hình trigger/action cụ thể: [Automation](../raw/documentation/chien-dich-tong-quan.md).
- Đây là khung tham khảo; thời gian chờ, kênh, nội dung và điều kiện phải chốt theo dữ liệu/quyền thực tế.
