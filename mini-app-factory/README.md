# Mini App Factory — bản nháp kỹ thuật

**Trạng thái:** Bản nháp này hiện chỉ xuất một HTML. Đầu ra cần đạt theo workflow của dự án là một **thư mục mô phỏng riêng cho từng khách hàng**, được import vào Proposal Builder như Section `customer-specific`; Builder sẽ xuất trọn bộ proposal trong `output/<mã-proposal>/`. Chưa dùng bản nháp này làm package bàn giao cho khách hàng.

Bộ dựng bản mô phỏng Zalo Mini App cho proposal. Đầu vào là dữ liệu khách hàng; đầu ra là **một file HTML tự chứa**, mở trực tiếp được và có thể nhúng vào Master Template qua `iframe`.

## Cách dùng

1. Chạy `Open-Builder.cmd` ở gốc repository.
2. Mở `http://127.0.0.1:8765/mini-app-factory/`.
3. Điền thương hiệu, hội viên và banner. Bật các nhóm tính năng phù hợp, nhập sản phẩm, ưu đãi hoặc thêm màn hình tùy biến. Xem thử trực tiếp bên phải.
4. Bấm **Xuất HTML độc lập**. Có thể lưu dữ liệu bằng **Tải dữ liệu JSON** để sửa lại sau.

Mỗi sản phẩm nhập trên một dòng theo mẫu `Tên | Giá VND | Emoji | Mô tả`. Mỗi ưu đãi nhập theo mẫu `Tên | Điểm cần đổi | Emoji | Mô tả`.

Màn hình tùy biến nhập theo mẫu `Tên | Icon | Tiêu đề | Mô tả | Hướng dẫn | Nút thao tác | Phản hồi`. Ví dụ: `Đặt lịch | ▦ | Hẹn lịch tư vấn | Chọn lịch phù hợp | Nhấn nút để thử | Gửi yêu cầu | Đã ghi nhận yêu cầu mẫu.` Các màn hình này có thao tác mẫu và phản hồi; quy trình nghiệp vụ riêng như chọn lịch thực, thanh toán hoặc bản đồ cần bổ sung logic khi triển khai cho khách hàng.

Nhóm **Giỏ hàng** cần **Sản phẩm**. Nhóm **Ví ưu đãi** cần **Đổi ưu đãi**. Có thể chỉ dùng các màn hình tùy biến nếu không cần nhóm có sẵn.

Có thể build từ dòng lệnh: `node PUBLIC/MASTER-TEMP/mini-app-factory/build.cjs <duong-dan-json> <duong-dan-html>`. Nếu bỏ tham số, script dùng `sample.json` và tạo `sample-output.html`.

## Nhúng vào proposal

Luồng đích: tạo thư mục HTML/assets riêng cho khách hàng → chọn **Import Library** trong Proposal Builder → chọn loại **Section** và phạm vi **customer-specific** → chọn thư mục vừa tạo → chọn Section đó trong proposal → **Build dự án** → kiểm tra và đưa toàn bộ `output/<mã-proposal>/` lên GitHub. Bộ dựng nháp hiện chưa tự tạo trọn package theo luồng này.

Bản demo mô phỏng các luồng xem sản phẩm, giỏ hàng, đặt đơn, tích điểm lượt ghé, đổi và dùng ưu đãi. Tất cả trạng thái nằm trong bộ nhớ của trang; Reset Demo khôi phục dữ liệu đầu vào. Font Be Vietnam Pro được nhúng trong HTML xuất. Không có thanh toán hay kết nối Zalo thật.

`sample-output.html` là bản hoàn thành có thể mở ngay. Thay `sample.json` hoặc nhập dữ liệu trong giao diện để tạo bản cho khách hàng khác.
