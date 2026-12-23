---
title: "Trigger - phần dùng chung"
source_url: https://docs.cnvcdp.com/chien-dich/trigger/phan-chung
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Trigger - phần dùng chung

# Trigger - phần dùng chung

## Trang này để làm gì

Mọi trigger, dù thuộc ứng dụng nào, đều cấu hình trong cùng một panel thiết lập trigger và dùng chung vài khối: chọn loại trigger, đổi ứng dụng, lọc dữ liệu đầu vào bằng điều kiện, đặt lịch định kỳ. Trang này giải thích các khối đó một lần. Các trang trigger theo từng ứng dụng chỉ nói phần riêng và dẫn về đây.
Panel mở ra ngay sau khi bạn [khởi tạo chiến dịch](/chien-dich/buoc-1-khoi-tao). Đã đóng thì bấm vào node số 1 trên sơ đồ để mở lại.

## Panel thiết lập trigger

[Image: Panel thiết lập trigger của ứng dụng Khách hàng, danh sách Loại trigger đang mở]
Panel thiết lập trigger. Ví dụ ứng dụng Khách hàng, chưa chọn loại trigger.
- Ứng dụng - ứng dụng đã chọn lúc khởi tạo, kèm nút Thay đổi . Xem [Đổi ứng dụng](#doi-ung-dung).

- Loại trigger (bắt buộc) - danh sách tự mở khi trigger còn trống. Mỗi dòng gồm tên loại trigger và một câu mô tả khi nào nó chạy.

- Nhãn 0 token - bản thân trigger không tính phí. Token chỉ bị trừ ở các node hành động phía sau. Xem [Credit, Token & AI Credit](/bat-dau/credit-token).

- Chân panel - khi chưa chọn loại trigger, chỗ này ghi Để tiếp tục, bạn hãy chọn loại trigger . Chọn xong thì hiện nút Lưu .

Cạnh chữ Thiết lập ở đầu panel có một biểu tượng nhỏ: chữ i màu vàng nghĩa là cấu hình chưa đủ, dấu tích xanh nghĩa là đã đủ để lưu.

### Những gì khoá lại sau khi lưu

| Thứ | Khoá khi nào | Muốn đổi thì |
| --- | --- | --- |
| Loại trigger | Ngay khi trigger đã lưu (riêng ứng dụng Tracking vẫn đổi được khi chiến dịch còn là Bản nháp) | Đổi ứng dụng (xoá trigger cũ) hoặc tạo chiến dịch mới |
| Ứng dụng | Khi chiến dịch rời trạng thái Bản nháp - nút Thay đổi biến mất | Nhân bản chiến dịch rồi đổi ở bản sao |
| Nút Lưu | Khi chiến dịch đang chạy, đã kết thúc, đang chuẩn bị dữ liệu hoặc đang đợi; hoặc vai trò của bạn thiếu quyền sửa chiến dịch | Tạm ngưng chiến dịch (chiến dịch Tạm dừng vẫn sửa được) |

## Đổi ứng dụng

Khi chiến dịch còn là Bản nháp , bấm Thay đổi cạnh ô Ứng dụng để chọn ứng dụng khác. Hộp Chọn ứng dụng giống hệt hộp khởi tạo, có ô tìm kiếm và các tab nhóm.
Chọn một ứng dụng khác ứng dụng hiện tại, hệ thống hỏi lại:

[Image: Hộp xác nhận Thay đổi ứng dụng]
Hộp xác nhận Thay đổi ứng dụng. Đổi ứng dụng là xoá cả sơ đồ
Bấm Đồng ý thì toàn bộ Trigger, Hành động và Điều kiện hiện có của chiến dịch bị xoá và không khôi phục được . Chỉ đổi khi sơ đồ còn trống hoặc bạn sẵn sàng dựng lại. Muốn giữ bản cũ để tham khảo, hãy [nhân bản](/chien-dich/quan-ly#nhan-ban) chiến dịch trước.

## Lọc dữ liệu đầu vào bằng điều kiện

Hầu hết loại trigger có liên kết + Thêm điều kiện ở cuối form. Điều kiện ở đây là cổng vào : bản ghi không thoả thì không vào chiến dịch và không tốn token cho bước nào.

[Image: Khối Dữ liệu cần thỏa điều kiện với hai nhóm điều kiện nối bằng Hoặc]
Khối điều kiện. Ví dụ: khách có trên 100 điểm và là nữ, hoặc khách có trên 500 điểm.
- Một nhóm điều kiện - mỗi dòng gồm trường, toán tử và giá trị; dấu ✕ cuối dòng để xoá. Các dòng trong cùng một nhóm nối với nhau bằng Và : bản ghi phải thoả tất cả.

- + Và - thêm một dòng vào nhóm đang có.

- Nhóm tiếp theo - các nhóm nối với nhau bằng Hoặc : bản ghi chỉ cần thoả một nhóm.

- + Hoặc - thêm một nhóm mới.

Tiêu đề khối là Dữ liệu thêm mới cần thỏa điều kiện với trigger loại thêm mới , và Dữ liệu cần thỏa điều kiện với các loại còn lại. Xoá hết dòng của một nhóm thì nhóm đó biến mất. Ô nào để trống sẽ báo Bắt buộc và không lưu được.

### Toán tử theo kiểu trường

Chọn trường xong, ô toán tử tự lấy toán tử đầu tiên phù hợp với kiểu của trường đó:

| Kiểu trường | Ví dụ | Toán tử |
| --- | --- | --- |
| Chữ | Tên khách hàng, Ghi chú | Chứa · Là · Khác · Rỗng · Không rỗng |
| Số | Điểm, Tổng đơn hàng | Lớn hơn · Lớn hơn hoặc bằng · Nhỏ hơn · Nhỏ hơn hoặc bằng · Là · Khác · Rỗng · Không rỗng |
| Ngày | Ngày sinh | Như kiểu Số |
| Ngày giờ | Thời điểm thêm vào | Sau · Trước |
| Lựa chọn, Email, Đúng/Sai | Giới tính, Nguồn | Là |
| Số điện thoại | Số điện thoại | Là · Rỗng · Không rỗng |
Với toán tử Rỗng và Không rỗng , ô giá trị ẩn đi. Bảng Data Hub có thêm vài kiểu cột riêng, xem [Trigger Data Hub](/chien-dich/trigger/data-hub#dieu-kien).
Chọn OA cho trường dữ liệu
Cửa hàng có từ hai Zalo OA trở lên mà điều kiện dùng trường liên quan OA (như trạng thái quan tâm OA, lần tương tác cuối), đầu form hiện thêm ô Chọn OA cho trường dữ liệu . Chọn đúng OA mà điều kiện muốn xét.

Lọc ở trigger hay ở node Điều kiện?
Điều kiện biết được ngay lúc bản ghi phát sinh (nguồn, hạng, giới tính) thì đặt ở trigger - khách không hợp lệ bị chặn từ cửa, không tốn token. Điều kiện phụ thuộc kết quả các bước trước ( sau 1 giờ khách đã mua chưa ) thì đặt ở [node Điều kiện](/chien-dich/buoc-3-dieu-kien).

## Lịch chạy định kỳ

Loại trigger Định kỳ có ở các ứng dụng Khách hàng, Đơn hàng, Lead, Data Hub, Segment và Thủ công. Chiến dịch tự chạy lại theo lịch, mỗi lần chạy cho các bản ghi thoả điều kiện tại thời điểm đó.

[Image: Form Định kỳ: lặp lại mỗi 1 tuần vào thứ 2 lúc 09:00]
Form Định kỳ. Ví dụ: chạy mỗi tuần vào thứ 2, lúc 09:00.
- Lặp lại hành động - Mỗi + một con số (mặc định 1) + đơn vị: Phút, Giờ, Ngày, Tuần, Tháng hoặc Năm.

- Vào - hiện theo đơn vị đã chọn: Tuần thì chọn thứ (Thứ 2 … CN), Tháng thì chọn ngày 1-31 hoặc Ngày cuối tháng , Năm thì chọn thêm tháng 1-12. Chọn được nhiều, bắt buộc ít nhất một.

- Lúc - giờ chạy, dạng 24 giờ, theo giờ Việt Nam. Bắt buộc với mọi đơn vị trừ Phút và Giờ.

Một vài ví dụ:

| Muốn chạy | Đặt |
| --- | --- |
| 8 giờ sáng mỗi ngày | Mỗi 1 Ngày, Lúc 08:00 |
| Sáng thứ 2 và thứ 5 hằng tuần | Mỗi 1 Tuần, Vào Thứ 2, Thứ 5, Lúc 09:00 |
| Ngày cuối mỗi tháng | Mỗi 1 Tháng, Vào Ngày cuối tháng, Lúc 17:00 |
| Mỗi 2 giờ một lần | Mỗi 2 Giờ |
Bên dưới lịch là khối + Thêm điều kiện như [phần trên](#dieu-kien) (riêng Thủ công định kỳ không có). Với trường kiểu ngày, ô giá trị có thêm lựa chọn Ngày cụ thể (nhập một ngày cố định) hoặc Sử dụng công thức (mở hộp dựng công thức để tính ra ngày cần so, thay vì gõ cứng).
Lịch nằm trong khoảng thời gian của chiến dịch
Trigger định kỳ không có ngày bắt đầu, ngày kết thúc riêng. Chiến dịch chỉ chạy theo lịch trong khoảng Thời gian bắt đầu - Thời gian kết thúc đặt ở [Cài đặt chiến dịch](/chien-dich/buoc-1-khoi-tao#_1-3-dien-thong-tin-chien-dich). Lịch chạy mỗi phút trên tệp lớn rất tốn token ở các bước sau, hãy chọn tần suất vừa đủ.

## Node trigger sau khi lưu

Bấm Lưu , panel đóng lại và node số 1 trên sơ đồ hiện tóm tắt cấu hình, ví dụ Khách hàng được thêm mới - Trường bắt buộc: Tên khách hàng . Node chưa cấu hình đủ thì có nền đỏ nhạt và chữ Cài đặt .
Với trigger loại Một lần và Định kỳ , node còn đếm trước số bản ghi khớp, ví dụ Có 1.250 khách hàng phù hợp (dòng này chỉ hiện nếu vai trò của bạn được xem số lượng dữ liệu của trigger). Dùng con số này để kiểm tra điều kiện trước khi kích hoạt. Sau khi chiến dịch chạy, node hiện Tổng số lượt và thanh tỉ lệ thành công.

## Bước tiếp theo

Chọn trigger theo ứng dụng: [Thư viện Trigger](/chien-dich/thu-vien-trigger).
