---
title: "Cài đặt và kích hoạt"
source_url: https://docs.cnvcdp.com/chien-dich/dynamic-action/kich-hoat
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Cài đặt và kích hoạt

# Cài đặt và kích hoạt

## Trang này để làm gì

Hướng dẫn phần cài đặt chung của một Dynamic Action - tên, thời gian chạy, quyền hỏi khách lúc mở - và nút Kích hoạt để khách bắt đầu dùng. Trang cũng giải thích vì sao Dynamic Action đang chạy thì không sửa được.
Đường dẫn: Chiến dịch → Dynamic Action → mở một Dynamic Action → tab Cài đặt ; nút Kích hoạt ở góc phải thanh trên cùng
Tab Cài đặt của Dynamic Action có bốn mục:

| Mục | Dùng để | Xem ở |
| --- | --- | --- |
| Thông tin | Tên, mô tả, thời gian bắt đầu và kết thúc | [Thông tin](#thong-tin) |
| Style | Màu và kiểu chữ dùng chung | [Màu sắc và kiểu chữ](/thiet-ke-trang/mau-va-kieu-chu) |
| Yêu cầu quyền | Quyền hỏi khách ngay khi mở | [Yêu cầu quyền](#yeu-cau-quyen) |
| DataHub | Nơi lưu dữ liệu khách gửi | [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu#datahub) |

## Thông tin

| Ô | Ý nghĩa |
| --- | --- |
| Tên | Bắt buộc. Khách không thấy |
| Mô tả | Không bắt buộc. Khách không thấy |
| Thời gian bắt đầu | Bắt buộc. Chỉ sửa được khi Dynamic Action còn Bản nháp; đã kích hoạt một lần thì bị khoá |
| Thời gian kết thúc | Bỏ tích Không bao giờ kết thúc để chọn ngày giờ; phải sau Thời gian bắt đầu |
Sửa xong bấm Lưu . Ngoài khoảng Thời gian bắt đầu - Thời gian kết thúc, khách không mở được Dynamic Action dù đã kích hoạt.

## Yêu cầu quyền

Hỏi khách cho phép một số quyền ngay khi khách mở Dynamic Action trên Mini App, trước khi khách thấy nội dung.

- Bấm Thêm quyền rồi chọn quyền; quyền được lưu ngay.

- Mỗi quyền thêm được một lần, hỏi theo thứ tự thêm. Muốn đổi thứ tự thì xoá rồi thêm lại.

| Quyền | Khách thấy |
| --- | --- |
| Xác thực số điện thoại | Zalo xin số điện thoại; khách đã chia sẻ số điện thoại thì không hỏi lại |
| Quan tâm Zalo OA | Zalo mời quan tâm OA; khách đã quan tâm thì không hỏi lại |
| Nhận thông báo | Hiện Mini App chưa hỏi quyền này: thêm vào cũng không đổi gì với khách |

| Công tắc Bắt buộc thực hiện | Khách từ chối thì |
| --- | --- |
| Tắt (mặc định) | Vẫn ở lại trang, nhưng các quyền xếp sau không được hỏi nữa |
| Bật | Bị đưa về trang chủ Mini App |
Khi khách mở trên trình duyệt máy tính:

- Quan tâm Zalo OA không được hỏi.

- Xác thực số điện thoại chỉ có tác dụng với ô Số điện thoại và Họ và tên của nhóm [Xác thực người dùng](/chien-dich/dynamic-action/o-nhap-lieu#xac-thuc): khách bấm Xác thực rồi quét mã QR bằng Zalo để điền. Bật Bắt buộc thực hiện thì khách không tự gõ vào hai ô này được.

Yêu cầu quyền hay tab Hành động?
Yêu cầu quyền hỏi mọi khách ngay lúc mở trang. Muốn hỏi khi khách bấm một nút (ví dụ nút Nhận ưu đãi ) và đưa khách đi tiếp tuỳ kết quả thì dùng [Hành động](/thiet-ke-trang/hanh-dong).

## Trạng thái và Kích hoạt

| Trạng thái (cạnh tên Dynamic Action) | Ý nghĩa | Khách mở được? |
| --- | --- | --- |
| Bản nháp | Chưa kích hoạt lần nào | Không |
| Sắp bắt đầu | Đã kích hoạt, chưa tới Thời gian bắt đầu | Chưa |
| Đang kích hoạt | Đang chạy | Có |
| Ngừng kích hoạt | Đã từng chạy, đang tạm dừng | Không |
Bấm Kích hoạt thì hệ thống kiểm cấu hình trước. Còn thiếu thì hộp Lỗi cấu hình Dynamic Action liệt kê từng chỗ; sửa hết rồi bấm lại. Những thứ được kiểm:

- Dynamic Action đã có [Data Hub](/chien-dich/dynamic-action/luu-du-lieu#datahub); mọi trang có ô nhập đã liên kết bảng và ghép cột.

- Các [hành động](/thiet-ke-trang/hanh-dong) không còn bước lỗi; không có thành phần nào đang trỏ tới hành động đã xoá.

Khách chỉ mở được khi đủ ba điều: Dynamic Action đang kích hoạt , đang trong thời gian chạy , và trang khách mở ở [trạng thái Hoạt động](/thanh-phan/trang#trang-thai).

## Khi đang chạy thì bị khoá

Dynamic Action đang chạy ( Đang kích hoạt hoặc Sắp bắt đầu ) thì màn hình thiết kế chỉ để xem : panel bên phải và tab Hành động bị khoá, không thêm, kéo, nhân bản, xoá được thành phần, không tạo được trang.

[Image: Tab Layout của một Dynamic Action đang chạy, panel bên phải bị khoá]
Dynamic Action đang chạy. Ảnh chụp thực tế; tab Layout chỉ để xem.
- Đang kích hoạt - trạng thái cạnh tên Dynamic Action.

- Ngừng kích hoạt - bấm để sửa được.

- Dấu + bị mờ - không thêm được thành phần.

- Panel bên phải bị khoá - xem được, không sửa được.

Muốn sửa:

- Ngừng kích hoạt Bấm Ngừng kích hoạt ở góc phải thanh trên cùng, xác nhận ở hộp Chỉnh sửa . Từ lúc này khách không mở được Dynamic Action.

- Sửa Sửa trang, nút, hành động như bình thường.

- Kích hoạt lại Bấm Kích hoạt để khách mở lại được.

Trong lúc ngừng để sửa, khách không mở được
Khác với CNV Studio (sửa trên Bản nháp, khách vẫn dùng bản Live), Dynamic Action không có bản nháp riêng. Hãy sửa vào lúc ít khách, hoặc Nhân bản ở [danh sách](/chien-dich/dynamic-form#danh-sach) để dựng thử trên bản sao trước.

Ngoài ra, tài khoản phải có quyền Sửa ở dòng Trang Dynamic Action trong [Phân quyền](/cai-dat/phan-quyen) thì mới sửa được trong màn hình thiết kế.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Không sửa được gì, dấu + bị mờ | Dynamic Action đang chạy | Bấm Ngừng kích hoạt, sửa xong bấm Kích hoạt lại |
| Dynamic Action đã ngừng mà vẫn không sửa được | Vai trò của tài khoản chưa có quyền Sửa ở dòng Trang Dynamic Action | Nhờ quản trị cấp quyền trong [Phân quyền](/cai-dat/phan-quyen) |
| Bấm Kích hoạt thì hiện hộp Lỗi cấu hình Dynamic Action | Cấu hình còn thiếu | Sửa hết các dòng trong hộp rồi bấm Kích hoạt lại |
| Khách thấy trang 404 Không tìm thấy trang, có khi kèm Trang không khả dụng! | Dynamic Action chưa kích hoạt hoặc đang ngừng; ngoài Thời gian bắt đầu - Thời gian kết thúc; hoặc trang khách mở chưa ở trạng thái Hoạt động (trang mới tạo là Nháp) | Đặt [Trạng thái trang](/thanh-phan/trang#trang-thai) là Hoạt động, kiểm thời gian ở mục Thông tin, rồi Kích hoạt |
| Không đổi được Thời gian bắt đầu | Dynamic Action đã kích hoạt ít nhất một lần | Thời gian bắt đầu chỉ sửa được khi còn Bản nháp. Cần mốc khác thì Nhân bản rồi đặt lại trên bản sao |
| Lưu Thông tin báo Thời gian kết thúc không được nhỏ hơn hoặc bằng thời gian bắt đầu | Thời gian kết thúc không sau Thời gian bắt đầu | Chọn Thời gian kết thúc muộn hơn |
| Khách mở trang bị đưa về trang chủ Mini App | Khách từ chối một quyền đang bật Bắt buộc thực hiện | Tắt Bắt buộc thực hiện nếu không thật cần |

## Bước tiếp theo

- [Truy cập và Insight](/chien-dich/dynamic-action/truy-cap) - lấy mã QR, đường dẫn và xem số liệu

- [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu) - điều kiện để kích hoạt được

- [Hành động](/thiet-ke-trang/hanh-dong) - hỏi quyền khi khách bấm một nút
