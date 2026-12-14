---
title: "Lộ trình 7 ngày đầu"
source_url: https://docs.cnvcdp.com/bat-dau/lo-trinh
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Lộ trình 7 ngày đầu

# Lộ trình 7 ngày đầu

## Trang này để làm gì

Đưa ra thứ tự triển khai hợp lý cho doanh nghiệp mới nhận tài khoản CNV CDP. Làm đúng thứ tự sẽ tránh được lỗi phổ biến nhất: dựng chiến dịch trước khi có dữ liệu, dẫn tới chiến dịch chạy nhưng không có ai nhận.

## Nguyên tắc chung

Đi ngược thứ tự này là nguyên nhân của hầu hết các câu hỏi "vì sao chiến dịch không chạy" .

## Ngày 1–2 - Kết nối và cấu hình nền

- Điền thông tin doanh nghiệp Vào Cài đặt → Thông tin , điền tên doanh nghiệp, mã số thuế, địa chỉ. Thông tin này dùng cho hoá đơn và các giao dịch với CNV. Xem [Thông tin doanh nghiệp](/cai-dat/thong-tin).

- Kết nối Zalo OA Đây là việc quan trọng nhất trong ngày đầu. Vào Zalo OA → Quản lý kết nối và cấp quyền cho CNV CDP. Chưa làm bước này thì toàn bộ hành động gửi tin trong Automation sẽ không dùng được. Xem [Zalo OA](/ung-dung/zalo-oa).

- Tạo tài khoản cho đồng nghiệp và phân quyền Vào Cài đặt → Phân quyền . Tạo vai trò trước, gán tài khoản sau. Không nên dùng chung một tài khoản cho cả nhóm - lịch sử thao tác sẽ không truy được ai làm gì. Xem [Phân quyền](/cai-dat/phan-quyen).

- Kiểm tra hạn mức Nhìn ba chỉ số Credit, Token, AI Credit trên thanh trên cùng. Nếu có chỉ số âm, xử lý ngay trước khi làm tiếp. Xem [Credit, Token & AI Credit](/bat-dau/credit-token).

## Ngày 3–4 - Đưa dữ liệu vào

- Đồng bộ từ phần mềm bán hàng nếu có Vào Data Hub → Kết nối và thiết lập kết nối với Sapo, Haravan, KiotViet, IPOS… Dữ liệu đơn hàng và khách hàng sẽ chảy vào tự động. Xem [Kết nối & đồng bộ](/data-hub/ket-noi-dong-bo).

- Nhập dữ liệu khách hàng hiện có Nếu danh sách khách đang nằm ở file Excel, dùng chức năng nhập dữ liệu. Xem [Nhập / xuất dữ liệu](/data-hub/nhap-xuat).

- Kiểm tra dữ liệu đã vào đúng chưa Mở Khách hàng → Khách hàng , xem tổng số bản ghi có khớp kỳ vọng không, mở vài hồ sơ bất kỳ xem các trường có đầy đủ không. Đặc biệt chú ý trường Zalo ID by OA - thiếu trường này thì không gửi tin Zalo cho khách đó được.

Đừng bỏ qua bước kiểm tra dữ liệu
Chiến dịch tự động chỉ tốt bằng dữ liệu nó dựa vào. Một tệp khách 50.000 người nhưng chỉ 3.000 người có Zalo ID nghĩa là chiến dịch gửi tin Zalo của bạn chỉ chạm được 6% - biết trước con số này giúp bạn đặt kỳ vọng đúng và ưu tiên việc thu thập Zalo ID.

## Ngày 5 - Hiểu dữ liệu của mình

- Đọc Customer 360 Vào Khách hàng → Tổng quan . So tỉ lệ chuyển đổi với chuẩn chung, rồi đọc khối Customer Journey để tìm chặng đang mất nhiều khách nhất - chỗ có dải xám khách rời lớn nhất. Đó chính là nơi chiến dịch đầu tiên của bạn nên nhắm vào. Xem [Customer 360](/khach-hang/customer-360).

- Tạo vài Segment cơ bản Ví dụ: khách mới trong 30 ngày , khách đã mua trên 3 đơn , khách 90 ngày chưa quay lại . Segment là cách bạn biến số liệu thành nhóm người cụ thể để chăm sóc. Xem [Segment](/khach-hang/segment).

## Ngày 6–7 - Chiến dịch đầu tiên

- Đọc phần khái niệm trước khi dựng Đọc [Khái niệm cốt lõi](/chien-dich/khai-niem) và [Tham chiếu dữ liệu giữa các bước](/chien-dich/tham-chieu-du-lieu). Hai trang này giải thích cơ chế mà nếu không nắm sẽ mất rất nhiều thời gian mò mẫm.

- Dựng chiến dịch chào mừng khách hàng mới Đây là chiến dịch đơn giản nhất và có ích ngay: khách mới được thêm → chờ một khoảng → gửi tin chào mừng. Làm theo [hướng dẫn từng bước](/chien-dich/buoc-1-khoi-tao).

- Chạy thử trên nhóm nhỏ trước Trước khi kích hoạt cho toàn bộ, hãy thêm điều kiện giới hạn để chỉ vài khách lọt vào, kiểm tra tin nhắn nhận được có đúng nội dung và đúng người không, rồi mới gỡ giới hạn.

- Xem Thống kê sau 24 giờ Mở nút Thống kê của chiến dịch, đối chiếu số lượt vào luồng với số lượt hoàn thành. Chênh lệch lớn nghĩa là có bước đang lỗi. Xem [Kích hoạt & theo dõi](/chien-dich/buoc-5-kich-hoat).

## Sau tuần đầu

Khi chiến dịch đầu tiên đã chạy ổn định, mở rộng theo thứ tự sau:

| Ưu tiên | Việc cần làm | Trang hướng dẫn |
| --- | --- | --- |
| Cao | Thiết lập chương trình Loyalty (hạng, điểm) | [Loyalty](/loyalty/tong-quan) |
| Cao | Thêm chiến dịch giữ chân khách sắp rời bỏ | [Use case](/chien-dich/use-case) |
| Vừa | Triển khai Zalo Mini App làm kênh bán | [Zalo Mini App](/ung-dung/zalo-mini-app) |
| Vừa | Dùng Gamification tăng tương tác | [Gamification](/chien-dich/gamification) |
| Thấp | Đồng bộ tệp khách sang quảng cáo | [Ads Audience](/khach-hang/ads-audience) |

## Bước tiếp theo

Bắt đầu phần quan trọng nhất: [Tổng quan Chiến dịch - Tự động hoá](/chien-dich/tong-quan).
