---
title: "Thu thập thông tin bằng ô nhập liệu"
source_url: https://docs.cnvcdp.com/chien-dich/dynamic-action/o-nhap-lieu
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Thu thập thông tin bằng ô nhập liệu

# Thu thập thông tin bằng ô nhập liệu

## Trang này để làm gì

Giới thiệu các ô nhập liệu - thành phần để khách điền hoặc chọn câu trả lời trên trang Dynamic Action: họ tên, số điện thoại, trắc nghiệm, đánh giá sao, ngày giờ… Trang này nói về phần chung của mọi ô nhập và giúp bạn chọn đúng ô; từng mục cấu hình của mỗi ô nằm ở trang riêng trong nhóm [Thành phần](/thanh-phan/#xac-thuc). Ô nhập liệu chỉ có ở Dynamic Action, CNV Studio không có.
Đường dẫn: Chiến dịch → Dynamic Action → mở một Dynamic Action → tab Layout → bấm + cạnh Thành phần → nhóm Xác thực người dùng , Inputs , Lựa chọn hoặc Thời gian
Cách thêm thành phần vào trang giống mọi thành phần khác - xem [Thêm và sắp xếp thành phần](/thiet-ke-trang/thao-tac#them).

## Bốn nhóm ô nhập

| Nhóm | Ô nhập | Khách làm gì |
| --- | --- | --- |
| [Xác thực người dùng](#xac-thuc) | [Số điện thoại, Họ và tên](/thanh-phan/xac-thuc-nguoi-dung) | Không phải gõ: Zalo tự điền sau khi khách đồng ý |
| [Inputs](#inputs) | [Văn bản (ngắn), Văn bản (dài)](/thanh-phan/van-ban), [Số điện thoại](/thanh-phan/so-dien-thoai), [Số, Số tiền](/thanh-phan/so-va-so-tien), [Thêm ảnh](/thanh-phan/them-anh), [Địa chỉ](/thanh-phan/dia-chi) | Tự gõ hoặc tải ảnh lên |
| [Lựa chọn](#lua-chon) | [Trắc nghiệm, Hộp chọn, Xổ danh sách](/thanh-phan/lua-chon), [Đánh giá sao](/thanh-phan/danh-gia-sao) | Chọn trong các đáp án có sẵn |
| [Thời gian](#thoi-gian) | [Ngày giờ](/thanh-phan/ngay-gio), [Lịch](/thanh-phan/lich) | Chọn ngày, giờ |

[Image: Thư viện ô nhập và panel của một ô Xổ danh sách]
Ô Xổ danh sách đang được cấu hình. Ảnh chụp thực tế.
- Ô đang chọn trên cây Thành phần.

- Ô trên khung điện thoại - khách thấy tiêu đề và gợi ý.

- Ghi vào - cột Data Hub nhận câu trả lời của ô này.

- Nội dung - tiêu đề (câu hỏi) và gợi ý.

- Tùy chọn - các đáp án để khách chọn.

- Bắt buộc - khách phải trả lời mới gửi được.

## Các ô chung của mọi ô nhập

| Ô | Ý nghĩa |
| --- | --- |
| Ghi vào | Cột Data Hub nhận câu trả lời. Trang chưa liên kết bảng thì ghi Chưa cài đặt; đã liên kết thì bấm để chọn cột, hoặc Tạo cột mới - xem [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu#ghep-cot) |
| Tiêu đề | Câu hỏi hoặc nhãn khách thấy phía trên ô |
| Gợi ý | Chữ mờ trong ô khi khách chưa nhập, ví dụ Ví dụ: lắp điện mặt trời cho nhà phố |
| Câu trả lời mặc định | Giá trị điền sẵn, khách sửa được. Có ở Văn bản (ngắn), Văn bản (dài) |
| Bắt buộc | Tích thì khách phải trả lời; ô bỏ trống báo Bắt buộc, và bấm gửi sẽ báo Vui lòng kiểm tra lại dữ liệu |
Ô chưa ghép cột thì câu trả lời không được lưu
Khách vẫn điền và gửi được, nhưng dữ liệu của ô đó không vào Data Hub. Sau khi thêm ô mới vào một trang đã liên kết bảng, nhớ chọn cột ở Ghi vào .

Ô nhập bị khoá khi Dynamic Action đang chạy
Khi Dynamic Action đang ở trạng thái Đang kích hoạt , bảng cấu hình của mọi thành phần bị khoá. Bấm Ngừng kích hoạt rồi mới sửa được - xem [Khi đang chạy thì bị khoá](/chien-dich/dynamic-action/kich-hoat#bi-khoa).

## Xác thực người dùng

Chi tiết: [Số điện thoại, Họ và tên](/thanh-phan/xac-thuc-nguoi-dung).

| Ô | Tự điền gì |
| --- | --- |
| Số điện thoại | Số điện thoại Zalo của khách |
| Họ và tên | Tên Zalo của khách |
Trên trang, hai ô này hiện chữ Yêu cầu xác thực . Khách bấm vào thì Zalo hỏi quyền; khách đồng ý thì ô được điền sẵn, không phải gõ. Số điện thoại lấy từ Zalo nên dữ liệu thu về nối đúng với hồ sơ khách hàng.

- Khác với ô Số điện thoại của nhóm Inputs: ô đó khách tự gõ, không qua Zalo.

- Muốn hỏi quyền ngay lúc khách mở trang, trước khi khách bấm vào ô, dùng [Yêu cầu quyền](/chien-dich/dynamic-action/kich-hoat#yeu-cau-quyen).

- Khách mở trên trình duyệt máy tính: bấm Xác thực rồi quét mã QR bằng Zalo để điền.

## Inputs

Chi tiết: [Văn bản (ngắn), Văn bản (dài)](/thanh-phan/van-ban) · [Số điện thoại](/thanh-phan/so-dien-thoai) · [Số, Số tiền](/thanh-phan/so-va-so-tien) · [Thêm ảnh](/thanh-phan/them-anh) · [Địa chỉ](/thanh-phan/dia-chi).

| Ô | Dùng cho | Cấu hình riêng |
| --- | --- | --- |
| Văn bản (ngắn) | Câu trả lời một dòng: tên công ty, biển số xe | Câu trả lời mặc định |
| Văn bản (dài) | Câu trả lời nhiều dòng: ghi chú, góp ý | Câu trả lời mặc định |
| Số điện thoại | Số điện thoại khách tự gõ | - |
| Số | Chỉ nhận số: số lượng, tuổi | Giá trị … đến …: khoảng số được phép nhập |
| Số tiền | Số tiền | Giá trị … đến …; Định dạng: Hiển thị dấu phân cách hàng nghìn, số chữ số thập phân, kèm dòng Xem trước |
| Thêm ảnh | Khách tải ảnh từ điện thoại: ảnh hoá đơn, ảnh sản phẩm lỗi | Giới hạn số ảnh |
| Địa chỉ | Địa chỉ gồm hai phần: địa chỉ cụ thể (số nhà, tên đường) và khu vực (tỉnh/thành, phường/xã) chọn từ danh sách | Tiêu đề 1, Tiêu đề 2 và Gợi ý của từng phần, Khoảng cách giữa hai phần |

## Lựa chọn

Chi tiết: [Trắc nghiệm, Hộp chọn, Xổ danh sách](/thanh-phan/lua-chon) · [Đánh giá sao](/thanh-phan/danh-gia-sao).

| Ô | Khách chọn | Kiểu hiển thị |
| --- | --- | --- |
| Trắc nghiệm | Một đáp án | Mọi đáp án bày ra trên trang. Style: Tích chọn hoặc Chọn button |
| Hộp chọn | Nhiều đáp án | Mọi đáp án bày ra trên trang. Style: Tích chọn hoặc Chọn button |
| Xổ danh sách | Một đáp án | Danh sách xổ xuống, gọn hơn khi có nhiều đáp án |
| Đánh giá sao | Từ 1 đến 5 sao | Có thêm Mô tả dưới tiêu đề |
Ba ô đầu có nhóm Tùy chọn để khai báo đáp án:

| Ô | Ý nghĩa |
| --- | --- |
| Cấu hình tùy chọn | Đáp án lấy từ đâu: Nhập thủ công, Câu trả lời từ thành phần khác, hoặc Nguồn dữ liệu (xem [Nguồn dữ liệu](/chien-dich/nguon-du-lieu)) |
| Thêm tùy chọn | Thêm một dòng đáp án |
| Nhập hàng loạt | Dán nhiều đáp án một lần, mỗi dòng là một đáp án |
| Chọn mặc định | Đáp án được chọn sẵn khi khách mở trang |
| Thứ tự đáp án | Giữ nguyên thứ tự (mặc định), Xáo trộn toàn bộ, Xáo trộn nhưng cố định đáp án đầu, Xáo trộn nhưng cố định đáp án cuối |
Cho khách tự nhập khi chọn "Khác"
Thêm đáp án Khác , rồi đặt một ô Văn bản (ngắn) vào một Block có [điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi#cau-tra-loi): Câu trả lời của ô đó Bằng Khác . Ô văn bản chỉ hiện khi khách chọn Khác .

## Thời gian

Chi tiết: [Ngày giờ](/thanh-phan/ngay-gio) · [Lịch](/thanh-phan/lich).

| Ô | Khách chọn | Cấu hình riêng |
| --- | --- | --- |
| Ngày giờ | Một thời điểm, chọn bằng bộ chọn ngày giờ | Dạng hiển thị (DD/MM/YYYY, DD/MM/YYYY, HH:MM, YYYY-MM-DD…), Thời gian được chọn |
| Lịch | Ngày, trên một tờ lịch hiện đầy đủ | Giới hạn chọn (Chỉ chọn 1 ngày, Được chọn nhiều ngày), Thời gian được chọn |
Thời gian được chọn giới hạn khoảng ngày khách chọn được: Tất cả thời gian , Kể từ ngày hiện tại (đặt lịch hẹn), hoặc Chỉ thời gian quá khứ (ngày sinh, ngày mua hàng).

## Ví dụ thực tế

| Biểu mẫu | Ô nhập nên dùng |
| --- | --- |
| Đăng ký tư vấn | Họ và tên + Số điện thoại (Xác thực người dùng), Xổ danh sách Loại công trình, Văn bản (dài) Bạn cần tư vấn về gì? |
| Đánh giá sau mua | Đánh giá sao (bắt buộc), Trắc nghiệm Bạn hài lòng nhất điều gì?, Văn bản (dài) Góp ý thêm |
| Đặt lịch hẹn | Số điện thoại (Xác thực người dùng), Lịch hoặc Ngày giờ với Kể từ ngày hiện tại, Xổ danh sách Chi nhánh lấy từ Nguồn dữ liệu |
| Gửi ảnh hoá đơn tích điểm | Số điện thoại (Xác thực người dùng), Thêm ảnh, Số tiền Giá trị hoá đơn |

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Không thấy các nhóm ô nhập trong thư viện | Đang ở màn hình thiết kế của CNV Studio | Ô nhập chỉ có ở Dynamic Action |
| Ô Ghi vào ghi Chưa cài đặt, bấm vào báo Bạn chưa liên kết dữ liệu | Trang chưa liên kết bảng Data Hub | Liên kết bảng cho trang - xem [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu#du-lieu) |
| Khách gửi xong, bảng thiếu dữ liệu của một số ô | Các ô đó chưa ghép cột | Chọn cột ở Ghi vào của từng ô |
| Khách bấm gửi thì báo Vui lòng kiểm tra lại dữ liệu | Còn ô Bắt buộc chưa trả lời, hoặc giá trị ngoài khoảng cho phép | Khách sửa ô báo lỗi rồi gửi lại |
| Ô Trắc nghiệm, Xổ danh sách không có đáp án nào | Chưa bấm Thêm tùy chọn, hoặc nguồn dữ liệu chưa có dòng nào | Thêm đáp án, hoặc kiểm tra nguồn dữ liệu |
| Câu trả lời của một số ô gửi về để trống | Ô nằm trong Block đã ẩn theo điều kiện hiển thị | Xem [Điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi#cau-tra-loi) |

## Bước tiếp theo

- [Nút cuối trang](/thanh-phan/nut-cuoi-trang) - nút Submit form để gửi các ô nhập

- [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu) - liên kết bảng và ghép cột

- [Điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi#cau-tra-loi) - hiện thêm câu hỏi theo đáp án khách chọn

- [Nguồn dữ liệu](/chien-dich/nguon-du-lieu) - đáp án lấy từ danh sách động
