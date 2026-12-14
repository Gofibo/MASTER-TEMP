---
title: "CNV Studio (Giao diện Mini App)"
source_url: https://docs.cnvcdp.com/ung-dung/mini-app-giao-dien
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# CNV Studio (Giao diện Mini App)

# CNV Studio (Giao diện Mini App)

## Trang này để làm gì

CNV Studio là tính năng để bạn tự thiết kế trang chủ của Zalo Mini App bằng cách ghép các thành phần có sẵn (banner, thẻ sản phẩm, thẻ ưu đãi, nút, thanh điều hướng, popup…), không cần lập trình. Trên CNV CDP, CNV Studio nằm ở tab Giao diện của từng Mini App.
Trang này hướng dẫn tab Giao diện : đổi mẫu giao diện, sửa trên Bản nháp trong khi khách vẫn dùng bản Live , xem thử bằng mã QR, rồi Go Live để khách thấy giao diện mới. Việc thiết kế làm trong màn hình thiết kế , mở bằng nút Cấu hình .
Đường dẫn: Zalo Mini App → chọn Mini App → Giao diện
Đừng nhầm với Vibe Code Studio và Dynamic Action

- CNV Studio thiết kế trang chủ của một Mini App có sẵn: chọn mẫu, sửa trong màn hình thiết kế, Go Live.

- [Dynamic Action](/chien-dich/dynamic-form) thiết kế các trang con (biểu mẫu, trang chương trình) bằng cùng màn hình thiết kế đó - xem [CNV Studio và Dynamic Action là gì?](/thiet-ke-trang/gioi-thieu).

- [Vibe Code Studio](/studio/tong-quan) là công cụ khác - dựng Mini App mới bằng cách mô tả cho AI .

## Live và Bản nháp

Vào Mini App cần sửa, chọn tab Giao diện . Màn hình chia hai phần: giao diện Live (đang chạy cho khách) và Bản nháp (bạn sửa thoải mái, chưa ảnh hưởng khách).

[Image: Tab Giao diện của một Zalo Mini App]
Tab Giao diện của Mini App. Ảnh chụp thực tế; tên doanh nghiệp và người dùng đã thay bằng tên mẫu.
- Tab Giao diện - trong menu chi tiết Mini App, cạnh Thông tin, Quản lý phiên bản, Báo cáo, Secret Key, Cấu hình hiển thị.

- Đổi giao diện - chọn một mẫu khác từ kho giao diện theo ngành.

- Live - phiên bản đang áp dụng cho khách, kèm ID và ngày cập nhật.

- Go Live - đưa bản nháp lên thay cho bản Live hiện tại. Khách chỉ thấy thay đổi sau bước này.

- Cấu hình - mở màn hình thiết kế để sửa bản nháp.

Live và Bản nháp là hai bản khác nhau
Bạn chỉnh sửa trên Bản nháp ; khách vẫn thấy bản Live cũ cho tới khi bạn bấm Go Live . Đây là điểm tốt (sửa không sợ ảnh hưởng khách) nhưng cũng là lý do phổ biến khiến người dùng báo "sửa rồi mà app không đổi" .

| Phần | Nút | Dùng để |
| --- | --- | --- |
| Live | Thay đổi | Chọn phiên bản khác |
| Live | Tùy chỉnh | Sao chép bản Live thành một phiên bản mới để sửa: đặt Tên phiên bản, bấm Xác nhận, màn hình thiết kế mở ra |
| Bản nháp | Thay đổi | Chọn phiên bản khác |
| Bản nháp | Cấu hình | Mở màn hình thiết kế để sửa Bản nháp |
| Bản nháp | Go Live | Đưa Bản nháp lên thay bản Live |
Chưa có Bản nháp (ví dụ vừa Go Live xong) thì bấm Tùy chỉnh trên bản Live để sửa tiếp.

## Thiết kế trang chủ theo thứ tự nào

[1 · Dựng trang chủ Mini AppTrang chủ gồm những phần nào, sửa từng phần ở đâu: Header, các khối nội dung, thanh điều hướng dưới.](/ung-dung/mini-app/dung-trang-chu)[2 · Thêm và sắp xếp thành phầnBốn thao tác trong màn hình thiết kế: chọn, thêm, kéo để sắp xếp, đổi tên - nhân bản - xoá.](/thiet-ke-trang/thao-tac)[3 · Danh sách thành phầnBanner, thẻ sản phẩm, thẻ ưu đãi, nút… mỗi thành phần có một trang cấu hình riêng.](/thanh-phan/)[4 · Điều kiện hiển thị và Hành độngMời khách chưa đăng nhập chia sẻ số điện thoại, mời quan tâm OA, chúc mừng sinh nhật.](/thiet-ke-trang/dieu-kien-hien-thi)[5 · PopupLớp thông báo hiện khi khách mở Mini App: khuyến mãi, xác nhận tuổi, chương trình mới.](/thanh-phan/popup)[6 · Xem trước và Go LiveQuét mã QR để xem bản đang sửa trên điện thoại trước khi Go Live.](/ung-dung/mini-app/xem-truoc)

## CNV Studio có những thành phần nào

| Nhóm | Thành phần |
| --- | --- |
| Khung trang | [Trang](/thanh-phan/trang), [Header](/thanh-phan/header) |
| Cố định Chỉ CNV Studio | [Navigation bar](/thanh-phan/navigation-bar), [Popup](/thanh-phan/popup) |
| Dàn trang | [Block](/thanh-phan/block) |
| Văn bản và Phương tiện | [Tiêu đề](/thanh-phan/tieu-de), [Nội dung](/thanh-phan/noi-dung), [Icon](/thanh-phan/icon), [Hình ảnh](/thanh-phan/hinh-anh), [Banner Slider](/thanh-phan/banner-slider), [Đếm ngược](/thanh-phan/dem-nguoc) |
| Dữ liệu | [Collection](/thanh-phan/collection), [Hiển thị dữ liệu](/thanh-phan/hien-thi-du-lieu) |
| Tương tác | [Button](/thanh-phan/button), [Quan tâm OA](/thanh-phan/quan-tam-oa), [Tìm kiếm](/thanh-phan/tim-kiem) Chỉ CNV Studio |
| Dữ liệu hệ thống | [Card tin tức](/thanh-phan/card-tin-tuc), [Card ưu đãi](/thanh-phan/card-uu-dai), [Card sản phẩm](/thanh-phan/card-san-pham), [Danh mục sản phẩm](/thanh-phan/danh-muc-san-pham) |
| Nâng cao | [Card Hạng thành viên](/thanh-phan/card-hang-thanh-vien), [Membership](/thanh-phan/membership), [Top Ranking](/thanh-phan/top-ranking), [Thông tin user](/thanh-phan/thong-tin-user) |
CNV Studio không có ô nhập liệu và nút gửi biểu mẫu. Cần thu thập thông tin khách thì thiết kế biểu mẫu bằng [Dynamic Action](/chien-dich/dynamic-form), rồi gắn [liên kết Dynamic Action](/thiet-ke-trang/lien-ket#loai) cho một Block, Tiêu đề hoặc Nội dung trên trang chủ.
Màn hình thiết kế và phần lớn thành phần dùng chung với Dynamic Action - xem [Màn hình thiết kế](/thiet-ke-trang/man-hinh) và [Danh sách thành phần](/thanh-phan/).

## Xem trước và Go Live

- Xem trong màn hình thiết kế Khung điện thoại ở giữa màn hình thiết kế cập nhật theo mỗi thay đổi.

- Thử trên điện thoại thật Trong màn hình thiết kế, bấm Xem trước rồi quét mã QR bằng Zalo. Hoặc ở tab Giao diện, phần Bản nháp có mã Quét QR để xem . Mã hết hiệu lực sau 1 giờ - xem [Xem trước bản nháp](/ung-dung/mini-app/xem-truoc).

- Go Live Khi bản nháp đã ưng, quay lại tab Giao diện, bấm Go Live rồi Xác nhận . Từ lúc này khách thấy giao diện mới.

Hai trường hợp Go Live không bấm được hoặc bị chặn:

- Nút Go Live bị mờ : Bản nháp là mẫu gốc vừa chọn, chưa có thẻ Customize . Bấm Cấu hình , đặt Tên phiên bản ở hộp Cấu hình giao diện rồi Xác nhận : hệ thống sao chép thành bản Customize và mở màn hình thiết kế.

- Go Live báo lỗi : giao diện còn cấu hình chưa hợp lệ, ví dụ [hành động](/thiet-ke-trang/hanh-dong) có bước chưa chọn liên kết, hoặc [popup](/thanh-phan/popup#popup-bat-buoc) ẩn nút đóng mà chưa có cách đóng. Sửa theo câu báo rồi Go Live lại.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Sửa xong khách không thấy đổi | Mới sửa trên Bản nháp, chưa Go Live | Bấm Go Live rồi Xác nhận |
| Nút Go Live bị mờ | Bản nháp chưa có thẻ Customize | Bấm Cấu hình, đặt Tên phiên bản, Xác nhận |
| Không thấy phần Bản nháp | Vừa Go Live xong nên chưa có bản nháp | Bấm Tùy chỉnh trên bản Live |
| Go Live xong, Mini App không hiện giao diện đã dựng | [Trạng thái trang](/thanh-phan/trang#trang-thai) của giao diện đang là Ngừng hoạt động | Đổi thành Hoạt động trên bản nháp rồi Go Live lại |
| Quét mã xem trước báo Mã xem trước hết hiệu lực | Mã đã quá 1 giờ | Tải lại trang để có mã mới |

## Bước tiếp theo

- [Dựng trang chủ Mini App](/ung-dung/mini-app/dung-trang-chu)

- [Màn hình thiết kế](/thiet-ke-trang/man-hinh)

- [Zalo Mini App](/ung-dung/zalo-mini-app) - quản lý Mini App và kho giao diện

- [Danh sách thành phần](/thanh-phan/) - cấu hình của từng thành phần

- [Dynamic Action](/chien-dich/dynamic-form) - thiết kế biểu mẫu và trang con mở từ trang chủ
