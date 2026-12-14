---
title: "Điều kiện hiển thị"
source_url: https://docs.cnvcdp.com/thiet-ke-trang/dieu-kien-hien-thi
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Điều kiện hiển thị

# Điều kiện hiển thị

## Trang này để làm gì

Hướng dẫn cho một [Block](/thanh-phan/block) chỉ hiện với đúng nhóm khách : khách chưa đăng nhập thấy lời mời đăng ký, khách hạng Vàng thấy quyền lợi hạng Vàng, khách có sinh nhật hôm nay thấy lời chúc. Ở Dynamic Action, Block còn hiện hoặc ẩn theo câu trả lời khách vừa chọn trên biểu mẫu.
Đường dẫn: [mở màn hình thiết kế](/thiet-ke-trang/man-hinh#mo) → tab Layout → chọn một Block → bật Điều kiện hiển thị
Điều kiện chỉ đặt được trên Block. Muốn một Tiêu đề hay Button hiện theo điều kiện thì đặt nó vào một Block rồi đặt điều kiện cho Block.
Mini App phải được deploy sau ngày 06/11/2026
Phần cấu hình trên CNV CDP đã mở cho mọi cửa hàng. Trên Zalo, tính năng chỉ chạy với Mini App được deploy sau ngày 06/11/2026 ; Mini App deploy trước ngày này cần deploy lại.

- Block nằm trong [Popup](/thanh-phan/popup) không có mục Điều kiện hiển thị.

- Chỉ Dynamic Action Khi Dynamic Action đang chạy, điều kiện bị khoá như mọi cấu hình khác; bấm Ngừng kích hoạt để sửa - xem [Khi đang chạy thì bị khoá](/chien-dich/dynamic-action/kich-hoat#bi-khoa).

## Điều kiện được xét thế nào

Mặc định Block hiện với mọi khách. Khi bật Điều kiện hiển thị :

- Các dòng trong một nhóm nối bằng Và : nhóm đạt khi khách đạt mọi dòng trong nhóm.

- Các nhóm nối bằng Hoặc : Block hiện khi khách đạt ít nhất một nhóm .

[Image: Điều kiện hiển thị của Block]
Điều kiện hiển thị ở CNV Studio. Ảnh chụp thực tế.
- Điều kiện hiển thị - công tắc bật điều kiện.

- Dòng điều kiện - trường, toán tử, giá trị; thùng rác để xoá dòng.

- Và - nối các dòng trong cùng nhóm.

- Hoặc - nối hai nhóm.

- Nút … - Nhân bản nhóm, Xoá nhóm.

- Thêm nhóm Hoặc - thêm nhóm mới.

- Danh sách trường - sáu trường Khách hàng.

## Thêm điều kiện

- Bật Điều kiện hiển thị Chọn Block, bật công tắc Điều kiện hiển thị .

- Chọn trường Bấm ô Chọn trường… , chọn một trường [Khách hàng](#khach-hang). Ở Dynamic Action còn có nhóm [Câu trả lời](#cau-tra-loi).

- Chọn toán tử và giá trị Chọn toán tử rồi chọn hoặc nhập giá trị. Ô còn trống báo Bắt buộc .

- Thêm dòng hoặc nhóm Thêm điều kiện để thêm một dòng nối Và trong nhóm, Thêm nhóm Hoặc để thêm nhóm mới.

- Xoá dòng duy nhất còn lại của nhóm thì nhóm cũng bị xoá.

- Dòng chưa chọn đủ trường, toán tử, giá trị thì không được tính.

- Khung điện thoại trong màn hình thiết kế luôn vẽ Block , không xét điều kiện. Muốn kiểm điều kiện thì mở trang trên Mini App.

## Các trường Khách hàng

| Trường | Toán tử | Giá trị |
| --- | --- | --- |
| Trạng thái | Là | Chưa đăng nhập, Đã đăng nhập, Đã quan tâm OA, Chưa quan tâm OA |
| Hạng thành viên | Là, Khác | Các hạng thành viên của cửa hàng |
| Thẻ | Chứa, Không chứa | Các thẻ khách hàng của cửa hàng |
| Giới tính | Là, Khác | Nam, Nữ |
| Ngày sinh nhật | Bằng, Không bằng | Hôm nay, ngày 1 đến 31, Ngày cuối tháng |
| Tháng sinh nhật | Bằng, Không bằng | Tháng này, tháng 1 đến 12 |

- Chưa đăng nhập : khách chưa chia sẻ số điện thoại với Mini App; Đã đăng nhập : đã chia sẻ.

- Hạng thành viên , Thẻ , Giới tính , ngày sinh lấy từ hồ sơ khách hàng. Khách chưa đăng nhập hoặc hồ sơ chưa có thông tin đó thì không đạt Là , Chứa , Bằng , và đạt Khác , Không chứa , Không bằng .

- Hôm nay chỉ đạt vào đúng ngày sinh nhật, theo ngày trên thiết bị của khách.

- Ngày cuối tháng : khách sinh vào ngày cuối của tháng sinh, ví dụ 30/4 hay 31/5. Tháng 2 tính theo năm sinh: sinh 29/2 thì đạt, sinh 28/2 chỉ đạt khi năm sinh không nhuận.

- Block có dòng Khách hàng hiện sau khi Mini App đọc xong thông tin của khách, nên có thể hiện chậm hơn các khối khác một chút.

## Các trường Câu trả lời Chỉ Dynamic Action

Nhóm Câu trả lời trong ô Chọn trường… là các [ô nhập](/chien-dich/dynamic-action/o-nhap-lieu) trên trang đang mở. Block hiện hoặc ẩn ngay khi khách nhập hay chọn, không cần chuyển trang. Dùng để hỏi thêm khi khách chọn một đáp án nào đó.

[Image: Ô Chọn trường của Dynamic Action với nhóm Câu trả lời và Khách hàng]
Ô Chọn trường ở Dynamic Action. Ảnh chụp thực tế.
- Tìm trường - tìm theo tên ô nhập hoặc câu hỏi.

- Câu trả lời - các ô nhập trên trang đang mở.

- Khách hàng - sáu trường thông tin của khách.

| Loại ô nhập | Toán tử | Giá trị |
| --- | --- | --- |
| Văn bản (ngắn, dài), Họ và tên | Chứa, Bằng, Khác, Rỗng, Không rỗng | Nhập chữ |
| Số điện thoại (kể cả ô xác thực) | Bằng, Khác, Rỗng, Không rỗng | Nhập số điện thoại |
| Số, Số tiền, Đánh giá sao | Lớn hơn, Lớn hơn hoặc bằng, Nhỏ hơn, Nhỏ hơn hoặc bằng, Bằng, Khác, Rỗng, Không rỗng | Nhập số |
| Trắc nghiệm, Xổ danh sách | Bằng, Khác, Rỗng, Không rỗng | Chọn trong các lựa chọn của ô |
| Hộp chọn | Chứa, Không chứa, Rỗng, Không rỗng | Chọn trong các lựa chọn của ô |

- Ô khách chưa trả lời chỉ đạt Rỗng ; mọi toán tử khác đều không đạt, kể cả Khác và Không chứa (ngược với trường Khách hàng).

- Chữ được so nguyên văn, phân biệt hoa thường và dấu (chỉ bỏ khoảng trắng ở đầu và cuối).

- Ngày giờ, Lịch, Thêm ảnh và Địa chỉ không dùng làm điều kiện được.

- Danh sách ghi tên thành phần nếu đã [đổi tên](/thiet-ke-trang/thao-tac#doi-ten), không thì ghi câu hỏi của ô. Biểu mẫu có nhiều câu hỏi giống nhau thì đổi tên thành phần để chọn đúng ô.

Block chuyển sang ẩn thì câu trả lời bên trong bị xoá
Khách đổi câu trả lời khiến Block ẩn đi rồi gửi biểu mẫu thì các ô nhập trong Block về để trống; Block hiện lại thì khách phải nhập lại. Riêng Số điện thoại và Họ và tên của nhóm Xác thực người dùng (tự điền từ Zalo) không bị xoá.

## Ví dụ thực tế

| Mục tiêu | Nơi dùng | Điều kiện của Block |
| --- | --- | --- |
| Mời khách chưa đăng nhập chia sẻ số điện thoại | CNV Studio | Trạng thái Là Chưa đăng nhập. Trong Block đặt Button gắn [Hành động](/thiet-ke-trang/hanh-dong) › Chia sẻ thông tin Zalo |
| Mời khách quan tâm OA | CNV Studio | Trạng thái Là Chưa quan tâm OA. Trong Block đặt Button gắn Hành động › Quan tâm OA |
| Lời chúc sinh nhật | CNV Studio | Ngày sinh nhật Bằng Hôm nay |
| Khối giới thiệu quyền lợi hạng Vàng | CNV Studio | Hạng thành viên Là Vàng |
| Hỏi thêm khi khách chọn "Khác" | Dynamic Action | Câu trả lời của ô Bạn biết cửa hàng qua đâu? Bằng Khác. Trong Block đặt ô nhập Cụ thể là gì? |

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Bật Điều kiện hiển thị mà Block vẫn hiện với mọi khách | Dòng chưa chọn đủ trường, toán tử, giá trị thì không được tính; không còn dòng đủ nào thì Block hiện với mọi khách | Chọn đủ ba ô ở mọi dòng; ô còn thiếu báo Bắt buộc |
| Block có điều kiện không hiện với khách nào | Hai dòng trong cùng nhóm không thể cùng đúng, ví dụ Trạng thái Là Chưa đăng nhập Và Hạng thành viên Là Vàng | Tách thành hai nhóm nối Hoặc, hoặc bỏ bớt dòng |
| Trong màn hình thiết kế Block vẫn hiện dù đã đặt điều kiện | Khung điện thoại luôn vẽ Block, không xét điều kiện | Kiểm trên Mini App: [xem trước bản nháp](/ung-dung/mini-app/xem-truoc), hoặc mở Dynamic Action bằng Zalo |
| Block có điều kiện hiện hoặc ẩn sai trên Mini App | Mini App của cửa hàng được deploy trước ngày 06/11/2026 | Báo đội kỹ thuật deploy lại Mini App, rồi mở lại trên Zalo để kiểm tra |
| Chỉ Dynamic Action Ô Chọn trường báo đỏ Ô nhập không còn trên trang, Block không hiện với khách nào | Ô nhập trong điều kiện đã bị xoá khỏi trang | Chọn trường khác hoặc xoá dòng đó |
| Chỉ Dynamic Action Không thấy nhóm Câu trả lời, báo Trang chưa có ô nhập liệu | Trang đang mở không có ô nhập, hoặc chỉ có Ngày giờ, Lịch, Thêm ảnh, Địa chỉ | Câu trả lời chỉ dùng ô nhập nằm trên cùng trang |
| Chỉ Dynamic Action Câu trả lời của một số ô gửi về để trống | Block chứa các ô đó đã chuyển sang ẩn vì khách đổi câu trả lời | Không phải lỗi - xem [cảnh báo ở trên](#cau-tra-loi) |

## Bước tiếp theo

- [Hành động](/thiet-ke-trang/hanh-dong) - gắn Quan tâm OA, Chia sẻ thông tin Zalo cho nút trong Block

- [Block](/thanh-phan/block) - kích thước, nền, chia cột

- [Ô nhập liệu](/chien-dich/dynamic-action/o-nhap-lieu) - các ô nhập dùng làm điều kiện ở Dynamic Action
