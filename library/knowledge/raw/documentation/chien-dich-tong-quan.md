---
title: "Tổng quan Chiến dịch - Tự động hoá"
source_url: https://docs.cnvcdp.com/chien-dich/tong-quan
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Tổng quan Chiến dịch - Tự động hoá

# Tổng quan Chiến dịch - Tự động hoá

## Trang này để làm gì

Giới thiệu module Chiến dịch - trung tâm tự động hoá của CNV CDP. Đây là phần được viết chi tiết nhất trong tài liệu, vì cũng là phần tạo ra nhiều giá trị nhất và có nhiều khái niệm cần nắm nhất.
Truy cập: bấm Chiến dịch trên thanh module, hoặc vào thẳng `hub.cnvcdp.com/automation`.

## Chiến dịch Automation là gì

Hãy so sánh hai cách làm cùng một việc - chăm sóc khách hàng mới:

| | Làm thủ công | Dùng Automation |
| --- | --- | --- |
| Phát hiện khách mới | Cuối ngày lọc danh sách | Ngay khi khách được thêm |
| Lọc ra người đủ điều kiện | Mở Excel, lọc tay | Hệ thống tự kiểm tra |
| Gửi tin | Copy từng số, gửi từng người | Gửi tự động |
| Chạy vào cuối tuần, ngày lễ | Không | Có, 24/7 |
| Sai sót | Gửi nhầm, bỏ sót | Không |
| Đo hiệu quả | Đếm tay | Có báo cáo theo từng bước |
Chiến dịch Automation là một luồng xử lý bạn dựng sẵn một lần, sau đó hệ thống tự chạy mãi. Luồng gồm các mắt xích nối tiếp:

## Bốn nhóm chức năng trong module Chiến dịch

Menu con của module chia thành bốn nhóm:

### AUTOMATION

Quản lý chiến dịch - danh sách toàn bộ chiến dịch, nơi bạn tạo mới, tìm kiếm, nhân bản, xem thống kê và xoá. Đây là màn hình bạn sẽ dùng nhiều nhất. Xem [Màn hình Quản lý chiến dịch](/chien-dich/quan-ly).

### DYNAMIC ACTION

| Mục | Dùng để |
| --- | --- |
| Dynamic Action | Tạo biểu mẫu thu thập thông tin khách hàng, nhúng vào website/Mini App. Xem [Dynamic Action](/chien-dich/dynamic-form) |
| Nguồn dữ liệu | Khai báo nguồn dữ liệu động cho form và chiến dịch. Xem [Nguồn dữ liệu](/chien-dich/nguon-du-lieu) |

### GAMIFICATION

Nhóm tính năng game hoá để tăng tương tác: Kho game (chọn game mẫu), Game đã mua , Chiến dịch game , Người chơi , Top chia sẻ , Nhật ký , Lượt chơi . Xem [Gamification](/chien-dich/gamification).

### MẪU GIẢI PHÁP

| Mục | Dùng để |
| --- | --- |
| Kịch bản mẫu | Thư viện mẫu dạng bảng - chọn và tuỳ chỉnh thay vì làm từ đầu |
| Yêu thích | Các mẫu bạn đã đánh dấu ❤ |
| Trường hợp sử dụng | Cùng kho mẫu, duyệt dạng thẻ theo 9 nhóm mục tiêu kinh doanh |
Thư viện có 89 mẫu: 60 giải pháp (kịch bản chiến dịch dựng sẵn) và 29 mẫu tin ZNS. Xem [Thư viện mẫu & Kịch bản mẫu](/chien-dich/kich-ban-mau) để biết dùng mẫu nào trong trường hợp nào.
Người mới nên bắt đầu từ Kịch bản mẫu
Thay vì dựng chiến dịch từ con số không, hãy mở Kịch bản mẫu , chọn cái gần với nhu cầu nhất, rồi sửa lại. Bạn sẽ học được cách người khác tổ chức luồng, nhanh hơn nhiều so với tự mò.

## Bốn loại chiến dịch

Cột Loại chiến dịch trong danh sách cho biết cách chiến dịch được kích hoạt:

| Loại | Chạy khi nào | Dùng cho tình huống |
| --- | --- | --- |
| Tự động | Ngay khi có sự kiện xảy ra | Chào mừng khách mới, nhắc đơn chưa thanh toán, cảm ơn sau mua |
| Thủ công | Khi bạn bấm chạy | Gửi thông báo một lần cho tệp khách đã chọn |
| Định kỳ | Theo lịch cố định lặp lại | Báo cáo hằng tuần, nhắc hẹn hằng tháng, tổng hợp dữ liệu hằng đêm |
| Dynamic Hook | Khi có tín hiệu gọi vào từ hệ thống ngoài | Tích hợp với phần mềm bên thứ ba |

## Lộ trình đọc phần Automation

Các trang sau nên đọc theo đúng thứ tự này:
[1. Khái niệm cốt lõiTrigger, Điều kiện, Hành động, Node, Bước. Nắm trước khi thao tác.](/chien-dich/khai-niem)[2. Màn hình Quản lý chiến dịchDanh sách, bộ lọc, tab view, các nút thao tác nhanh.](/chien-dich/quan-ly)[3. Bước 1 - Khởi tạoChọn ứng dụng nguồn và điền thông tin chiến dịch.](/chien-dich/buoc-1-khoi-tao)[4. Bước 2 - TriggerChọn điều gì khởi động luồng và ràng buộc dữ liệu đầu vào.](/chien-dich/buoc-2-trigger)[5. Bước 3 - Điều kiệnLọc ai được đi tiếp, logic VÀ / HOẶC, công thức nâng cao.](/chien-dich/buoc-3-dieu-kien)[6. Bước 4 - Hành độngHệ thống làm gì: gửi tin, tặng ưu đãi, cộng điểm, gọi API.](/chien-dich/buoc-4-hanh-dong)[7. Bước 5 - Kích hoạt & theo dõiĐưa chiến dịch vào chạy và đọc báo cáo kết quả.](/chien-dich/buoc-5-kich-hoat)[8. Tham chiếu dữ liệu giữa các bướcCơ chế quan trọng nhất - và hay gây nhầm nhất.](/chien-dich/tham-chieu-du-lieu)
Sau đó dùng ba trang tra cứu khi cần: [Thư viện Trigger](/chien-dich/thu-vien-trigger), [Thư viện Hành động](/chien-dich/thu-vien-hanh-dong), [10 ví dụ use case](/chien-dich/use-case).

## Bước tiếp theo

Đọc [Khái niệm cốt lõi](/chien-dich/khai-niem).
