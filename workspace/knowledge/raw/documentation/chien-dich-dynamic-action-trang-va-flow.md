---
title: "Trang và Flow"
source_url: https://docs.cnvcdp.com/chien-dich/dynamic-action/trang-va-flow
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Trang và Flow

# Trang và Flow

## Trang này để làm gì

Một Dynamic Action có thể gồm nhiều trang : trang điền thông tin, trang cảm ơn, trang giới thiệu chương trình… Trang này hướng dẫn thêm và quản lý trang, hai cài đặt riêng của trang (mở trên máy tính, tự động chuyển tiếp), và tab Flow - đưa khách tới nơi khác nhau theo điều kiện ngay khi họ mở Dynamic Action.
Đường dẫn: Chiến dịch → Dynamic Action → mở một Dynamic Action → tab Layout → công tắc Trang ; tab Flow

## Khách đi qua các trang thế nào

- Khách mở Dynamic Action thì vào trang đầu - trang có biểu tượng ngôi nhà trong danh sách Trang.

- Muốn khách sang trang khác, gắn [liên kết](/thiet-ke-trang/lien-ket#loai) Trang cho một [nút cuối trang](/thanh-phan/nut-cuoi-trang) hoặc một Block, Tiêu đề, Nội dung, Button.

## Quản lý trang

Ở cột trái của tab Layout, chuyển công tắc sang Trang :

[Image: Danh sách trang của Dynamic Action]
Danh sách Trang. Ảnh chụp thực tế.
- Trang / Thành phần - công tắc đang ở Trang .

- Tạo trang mới - dấu +.

- Danh sách trang - trang có biểu tượng ngôi nhà là trang đầu; bấm một trang để dựng trang đó.

- Trạng thái trang - ở dòng Cài đặt của trang đang mở.

| Việc cần làm | Cách làm |
| --- | --- |
| Thêm trang | Bấm + (Tạo trang mới), nhập Tên trang, bấm Tạo. Trang mới có sẵn dòng Cài đặt, Header và một Block trống |
| Đổi tên trang | Bấm biểu tượng bút (Chỉnh sửa) trên dòng của trang, sửa Tên trang, bấm Cập nhật |
| Chọn trang để dựng | Bấm trang trong danh sách; hoặc ở chế độ Thành phần, chọn ở ô chọn trang phía trên cây |
| Cho khách mở được trang | Chọn dòng Cài đặt của trang, đổi [Trạng thái trang](/thanh-phan/trang#trang-thai) thành Hoạt động |
Trang mới tạo đang là Nháp
Trang vừa thêm ở trạng thái Nháp , khách mở sẽ thấy 404 Không tìm thấy trang . Dựng xong nhớ chuyển sang Hoạt động .

- Tên trang là tiêu đề mặc định trên Header của trang đó; muốn chữ khác thì sửa ô Tiêu đề ở dòng [Header](/thanh-phan/header).

- Mỗi trang có Cài đặt trang , Header , nút cuối trang và liên kết bảng Data Hub riêng. Màu thư viện, [hành động](/thiet-ke-trang/hanh-dong), Yêu cầu quyền và Data Hub thì dùng chung cho cả Dynamic Action.

## Hai công tắc riêng của trang

Nằm ở dòng Cài đặt của từng trang, dưới mục Dữ liệu.

### Sử dụng webview khi mở trên PC

Quyết định khách thấy gì khi mở Short link của Dynamic Action trên máy tính :

| Công tắc | Khách thấy |
| --- | --- |
| Tắt (mặc định) | Trang có mã QR và dòng Quét để mở Zalo Mini App: phải quét bằng điện thoại để mở |
| Bật | Dynamic Action mở ngay trên trình duyệt máy tính |

- Công tắc chỉ có tác dụng ở trang đầu (trang có biểu tượng ngôi nhà).

- Trên trình duyệt máy tính, các việc cần Zalo sẽ không chạy: [hành động](/thiet-ke-trang/hanh-dong), quyền Quan tâm Zalo OA . Chỉ bật khi trang chỉ cần hiển thị nội dung và ô nhập.

### Tự động chuyển tiếp sang trang mới

Tự đưa khách đi nơi khác sau một khoảng thời gian, không cần khách bấm. Dùng cho trang chào, trang thông báo ngắn. Bật công tắc rồi điền:

| Ô | Nội dung |
| --- | --- |
| Thời gian chờ | Số giây, số nguyên từ 1 trở lên, tính từ lúc trang mở (không phải từ lúc khách gửi dữ liệu) |
| Liên kết đến | Nơi khách được đưa tới: Màn hình Mini App, Open webview, Open SMS, Dynamic Hook, Chia sẻ hoặc Trang Solution |
Tự động chuyển tiếp không có loại liên kết Trang . Muốn đưa khách sang trang khác của cùng Dynamic Action thì dùng nút cuối trang.

## Tab Flow

Flow chạy ngay lúc khách mở Dynamic Action , trước khi trang đầu hiện ra: nếu khách đạt điều kiện bạn đặt thì được đưa tới nơi khác, không thì vào trang đầu như bình thường. Ví dụ: khách đã là thành viên hạng Vàng thì vào thẳng trang ưu đãi, khách còn lại vào trang đăng ký.

[Image: Tab Flow của Dynamic Action với một nhánh điều kiện]
Tab Flow với một nhánh điều kiện. Ảnh chụp thực tế.
- Tất cả truy cập - điểm bắt đầu: mọi khách mở Dynamic Action.

- Thêm điều kiện - thêm một nhánh.

- Thỏa điều kiện - điều kiện của nhánh; bấm để sửa.

- Điều hướng đến - nơi đưa khách đạt điều kiện tới.

- Không thỏa điều kiện - nhánh cho mọi khách còn lại.

- Kích hoạt Flow - bật Flow; khi đang bật, nút ghi Ngừng kích hoạt .

### Dựng Flow

- Thêm điều kiện Bấm Thêm điều kiện . Ở khung Điều kiện , chọn trường, toán tử và giá trị. Và thêm một dòng phải cùng đúng; Hoặc thêm một nhóm thay thế. Bấm Lưu .

- Chọn nơi đến cho nhánh Bấm ô Điều hướng đến dưới nhánh vừa tạo, chọn liên kết, bấm Lưu . Dùng được Trang , Màn hình Mini App , Open webview , Dynamic Hook , Chia sẻ , Trang Solution .

- Chọn nơi đến cho khách còn lại Bấm ô Điều hướng đến dưới nhánh Không thỏa điều kiện , thường là Trang › trang đầu.

- Kích hoạt Flow Bấm Kích hoạt Flow ở góc phải. Chưa bấm thì Flow chưa chạy, mọi khách đều vào trang đầu.

Các trường dùng làm điều kiện là thông tin của khách hàng: Hạng thành viên , Điểm , Thẻ , Giới tính , Sinh nhật (ngày, tháng, năm), Tổng đơn hàng , Tổng chi tiêu , Phân loại quan tâm OA , Nguồn , Thời điểm thêm vào , Ngày kích hoạt mini app …

- Có nhiều nhánh thì xét lần lượt từ trái sang phải , khách đạt nhánh nào trước thì đi theo nhánh đó.

- Khách chưa xác định được (chưa chia sẻ số điện thoại với Mini App) thì đi theo nhánh Không thỏa điều kiện .

- Không thêm điều kiện nào mà chỉ đặt Điều hướng đến thì khi Flow bật, mọi khách đã xác định được đều được đưa tới đó.

- Nhánh chưa đặt điều kiện hoặc chưa chọn nơi đến có dấu chấm than đỏ.

Flow hay Điều kiện hiển thị?
Flow đưa khách tới nơi khác nhau ngay từ đầu. [Điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi) thì cho khách ở cùng một trang nhưng thấy các khối khác nhau. Trang chỉ khác nhau vài khối thì dùng Điều kiện hiển thị cho gọn.

## Ví dụ thực tế

| Mục tiêu | Cách làm |
| --- | --- |
| Biểu mẫu hai bước: điền thông tin → cảm ơn | Trang 1 có nút Submit form gắn liên kết Trang › Cảm ơn |
| Khảo sát chia hai trang cho đỡ dài | Trang 1 nút Tiếp tục loại Submit form → Trang 2; trang 2 nút Gửi loại Submit form. Mỗi trang phải liên kết bảng để lưu dữ liệu của trang đó |
| Thành viên hạng Vàng vào thẳng trang ưu đãi | Flow: Hạng thành viên là Vàng → Trang › Ưu đãi hạng Vàng; không thỏa → trang đầu |
| Trang chào 3 giây rồi vào danh sách sản phẩm | Bật Tự động chuyển tiếp, Thời gian chờ 3, Màn hình Mini App › Danh sách sản phẩm |

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Khách bấm nút sang trang 2 thì thấy 404 Không tìm thấy trang | Trang 2 còn ở trạng thái Nháp hoặc Ngừng hoạt động | Đổi Trạng thái trang thành Hoạt động |
| Không bấm được dấu + để tạo trang | Dynamic Action đang chạy | Bấm Ngừng kích hoạt - xem [Khi đang chạy thì bị khoá](/chien-dich/dynamic-action/kich-hoat#bi-khoa) |
| Đã dựng Flow mà mọi khách vẫn vào trang đầu | Chưa bấm Kích hoạt Flow | Bấm Kích hoạt Flow ở tab Flow |
| Khách mở Short link trên máy tính chỉ thấy mã QR | Sử dụng webview khi mở trên PC đang tắt, hoặc bật ở trang không phải trang đầu | Bật công tắc ở trang có biểu tượng ngôi nhà |
| Trang tự chuyển đi sau vài giây | Tự động chuyển tiếp sang trang mới đang bật | Tắt công tắc, hoặc tăng Thời gian chờ |
| Nhập Thời gian chờ báo Không được nhỏ hơn 1 | Số nhập nhỏ hơn 1 | Nhập số nguyên từ 1 trở lên |

## Bước tiếp theo

- [Nút cuối trang](/thanh-phan/nut-cuoi-trang) - nút đưa khách sang trang khác

- [Liên kết](/thiet-ke-trang/lien-ket) - các loại liên kết và nơi dùng

- [Trang](/thanh-phan/trang) - trạng thái, nền của từng trang

- [Cài đặt và kích hoạt](/chien-dich/dynamic-action/kich-hoat)
