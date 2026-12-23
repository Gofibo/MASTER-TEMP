---
title: "CNV Studio và Dynamic Action là gì?"
source_url: https://docs.cnvcdp.com/thiet-ke-trang/gioi-thieu
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# CNV Studio và Dynamic Action là gì?

# CNV Studio và Dynamic Action là gì?

## Trang này để làm gì

CNV CDP có hai tính năng để bạn tự thiết kế giao diện hiển thị trong Zalo Mini App mà không cần lập trình: CNV Studio và Dynamic Action . Trang này giới thiệu từng tính năng, chỉ ra điểm giống, điểm khác, và dẫn tới đúng phần hướng dẫn bạn cần.
Cả hai hoạt động theo cùng một cách: bạn sắp xếp các thành phần (khối, chữ, ảnh, nút…) và cấu hình chúng trên CNV CDP; Zalo Mini App đọc cấu hình đó và vẽ ra giao diện cho khách hàng.

## Hai tính năng

| | CNV Studio (Giao diện Mini App) | Dynamic Action |
| --- | --- | --- |
| Thiết kế cái gì | Trang chủ của Zalo Mini App | Trang con mở trong Mini App: biểu mẫu đăng ký, khảo sát, trang giới thiệu chương trình, trang cảm ơn… |
| Nằm ở đâu trên CNV CDP | Zalo Mini App → chọn Mini App → Giao diện | Chiến dịch → Dynamic Action |
| Khách mở bằng cách nào | Mở Mini App là thấy | Quét mã QR, bấm đường dẫn, hoặc bấm một nút / khối trên trang chủ Mini App |
| Số trang | Một trang (trang chủ) | Nhiều trang, nối với nhau bằng liên kết hoặc Flow |
| Thu thập thông tin khách | Không | Có: ô nhập liệu, nút Submit form, dữ liệu ghi vào Data Hub |
| Kích hoạt chiến dịch tự động hoá | Không | Có: liên kết Dynamic Hook |
| Khách thấy thay đổi khi | Bấm Go Live | Bấm Kích hoạt |
| Bắt đầu đọc từ | [CNV Studio](/ung-dung/mini-app-giao-dien) | [Dynamic Action](/chien-dich/dynamic-form) |
CNV Studio khác Vibe Code Studio
CNV Studio là nơi thiết kế trang chủ Mini App bằng cách ghép thành phần. [Vibe Code Studio](/studio/tong-quan) là công cụ khác: tạo trang bằng cách mô tả yêu cầu cho AI.

## Nên dùng tính năng nào

| Bạn muốn | Dùng |
| --- | --- |
| Đổi banner, sắp lại các khối, thêm thanh điều hướng dưới cùng hoặc popup chào mừng ở trang chủ Mini App | [CNV Studio](/ung-dung/mini-app-giao-dien) |
| Làm biểu mẫu đăng ký, khảo sát, thu thập số điện thoại, ảnh, địa chỉ | [Dynamic Action](/chien-dich/dynamic-form) |
| Làm trang giới thiệu một chương trình rồi gửi cho khách bằng mã QR hoặc đường dẫn | [Dynamic Action](/chien-dich/dynamic-form) |
| Khách bấm nút thì chạy một chiến dịch tự động hoá (tặng voucher, gửi tin…) | [Dynamic Action](/chien-dich/dynamic-form) với liên kết [Dynamic Hook](/thiet-ke-trang/lien-ket#dynamic-hook) |
| Trang chủ Mini App có một khối bấm vào thì mở biểu mẫu | Dùng cả hai: thiết kế biểu mẫu bằng Dynamic Action, rồi ở CNV Studio gắn [liên kết Dynamic Action](/thiet-ke-trang/lien-ket#loai) cho một Block, Tiêu đề hoặc Nội dung |

## Giống nhau ở đâu

- Cùng một màn hình thiết kế : danh sách thành phần bên trái, bản xem trước trên khung điện thoại ở giữa, bảng cấu hình bên phải - xem [Màn hình thiết kế](/thiet-ke-trang/man-hinh).

- Cùng một bộ thành phần cơ bản : Block, Tiêu đề, Nội dung, Hình ảnh, Banner Slider, Button, các thẻ sản phẩm - ưu đãi - tin tức… - xem [Danh sách thành phần](/thanh-phan/).

- Cùng cách cấu hình : [Liên kết](/thiet-ke-trang/lien-ket), [Điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi), [Hành động](/thiet-ke-trang/hanh-dong), [Biến khách hàng](/thiet-ke-trang/bien-khach-hang), [Màu sắc và kiểu chữ](/thiet-ke-trang/mau-va-kieu-chu).

## Khác nhau ở đâu

| | Chỉ CNV Studio có | Chỉ Dynamic Action có |
| --- | --- | --- |
| Thành phần | [Navigation bar](/thanh-phan/navigation-bar), [Popup](/thanh-phan/popup), [Tìm kiếm](/thanh-phan/tim-kiem) | [Xác thực người dùng](/thanh-phan/xac-thuc-nguoi-dung), nhóm Inputs ([Văn bản](/thanh-phan/van-ban), [Số điện thoại](/thanh-phan/so-dien-thoai), [Số, Số tiền](/thanh-phan/so-va-so-tien), [Thêm ảnh](/thanh-phan/them-anh), [Địa chỉ](/thanh-phan/dia-chi)), nhóm Lựa chọn ([Trắc nghiệm, Hộp chọn, Xổ danh sách](/thanh-phan/lua-chon), [Đánh giá sao](/thanh-phan/danh-gia-sao)), nhóm Thời gian ([Ngày giờ](/thanh-phan/ngay-gio), [Lịch](/thanh-phan/lich)), [Nút cuối trang](/thanh-phan/nut-cuoi-trang) |
| Liên kết | - | [Dynamic Hook](/thiet-ke-trang/lien-ket#dynamic-hook), liên kết tới trang khác của cùng Dynamic Action |
| Điều kiện hiển thị của Block | Theo thông tin khách hàng | Theo thông tin khách hàng và theo câu trả lời khách vừa chọn |
| Tab trên màn hình thiết kế | Xem trước | Flow, Data, Truy cập, Insight, nút Kích hoạt |
| Dữ liệu | - | Liên kết Data Hub, ghép ô nhập với cột của bảng |
Trong các trang hướng dẫn, phần nào không ghi gì thì dùng được ở cả hai tính năng . Phần chỉ có ở một tính năng được gắn nhãn:

- Chỉ CNV Studio

- Chỉ Dynamic Action

## Tài liệu chia thành bốn phần

[CNV Studio (Giao diện Mini App)Bản Live và Bản nháp, thiết kế trang chủ, xem trước, Go Live.](/ung-dung/mini-app-giao-dien)[Dynamic ActionTạo Dynamic Action, ô nhập liệu, lưu dữ liệu, nhiều trang và Flow, kích hoạt, mã QR, Insight.](/chien-dich/dynamic-form)[Màn hình thiết kế (dùng chung)Thao tác trên màn hình, Liên kết, Điều kiện hiển thị, Hành động, Biến khách hàng, Màu sắc và kiểu chữ.](/thiet-ke-trang/man-hinh)[Thành phần và cấu hìnhMỗi thành phần một trang: hiển thị gì, dùng được ở đâu, từng mục cấu hình nghĩa là gì.](/thanh-phan/)

## Bước tiếp theo

- Chưa làm lần nào: đọc [Màn hình thiết kế](/thiet-ke-trang/man-hinh) để biết các vùng trên màn hình.

- Thiết kế trang chủ Mini App: [CNV Studio](/ung-dung/mini-app-giao-dien) → [Dựng trang chủ Mini App](/ung-dung/mini-app/dung-trang-chu).

- Làm biểu mẫu đầu tiên: [Dynamic Action](/chien-dich/dynamic-form) → [Tạo Dynamic Action đầu tiên](/chien-dich/dynamic-action/bat-dau).
