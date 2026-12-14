---
title: "Trắc nghiệm, Hộp chọn, Xổ danh sách"
source_url: https://docs.cnvcdp.com/thanh-phan/lua-chon
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Trắc nghiệm, Hộp chọn, Xổ danh sách

# Trắc nghiệm, Hộp chọn, Xổ danh sách Chỉ Dynamic Action

## Trang này để làm gì

Ba ô để khách chọn trong các đáp án có sẵn . Ba ô cấu hình giống nhau, chỉ khác cách hiển thị và số đáp án được chọn:

| Ô | Khách chọn | Hiển thị |
| --- | --- | --- |
| Trắc nghiệm | Một đáp án | Mọi đáp án hiện sẵn trên trang |
| Hộp chọn | Nhiều đáp án | Mọi đáp án hiện sẵn trên trang |
| Xổ danh sách | Một đáp án | Một ô gọn; bấm vào mới xổ ra danh sách - hợp với danh sách dài |

- Dùng được ở: Dynamic Action

- Nhóm trong thư viện: Lựa chọn

- Đặt ở: trong một [Block](/thanh-phan/block)

Đường dẫn: Chiến dịch → Dynamic Action → mở một Dynamic Action → tab Layout → chọn ô trên danh sách thành phần. Thêm mới: bấm + cạnh Thành phần → nhóm Lựa chọn .

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Dữ liệu | Ghi vào | Cột Data Hub nhận câu trả lời - xem [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu#ghep-cot) | Chưa cài đặt |
| Nội dung | Tiêu đề | Câu hỏi phía trên các đáp án | Tên của ô |
| | Gợi ý (Hộp chọn, Xổ danh sách) | Chữ mờ khi khách chưa chọn | Trống |
| Tùy chọn | Cấu hình tùy chọn | Các đáp án lấy từ đâu - xem [Ba cách tạo đáp án](#nguon-dap-an) | Nhập thủ công |
| | Chọn mặc định | Tích rồi chọn một đáp án để chọn sẵn khi khách mở trang | Không tích |
| | Thứ tự đáp án | Thứ tự các đáp án hiện với khách - xem [Thứ tự đáp án](#thu-tu) | Giữ nguyên thứ tự |
| Style (Trắc nghiệm, Hộp chọn) | Tích chọn | Mỗi đáp án một dòng, có ô tích ở đầu | Được chọn |
| | Chọn button | Mỗi đáp án là một nút, xếp liền nhau trên hàng ngang | - |
| Cài đặt | Bắt buộc | Tích thì khách phải chọn mới gửi được | Không tích |

## Ba cách tạo đáp án

| Cấu hình tùy chọn | Đáp án lấy từ | Cách cài |
| --- | --- | --- |
| Nhập thủ công | Danh sách bạn gõ | Gõ từng đáp án ở Các tùy chọn, bấm Thêm tùy chọn để thêm dòng. Kéo biểu tượng mũi tên đầu dòng để đổi thứ tự, bấm thùng rác để xoá (luôn còn ít nhất một đáp án) |
| Câu trả lời từ thành phần khác | Những đáp án khách vừa chọn ở một ô khác trên cùng trang | Chọn ô đó ở mục Thành phần. Ví dụ ô Bạn quan tâm sản phẩm nào? (Hộp chọn) → ô Sản phẩm bạn thích nhất? chỉ liệt kê các sản phẩm khách đã tích |
| Nguồn dữ liệu | Một [nguồn dữ liệu](/chien-dich/nguon-du-lieu), ví dụ danh sách chi nhánh | Chọn Nguồn dữ liệu và Đường dẫn, rồi chọn Value path (trường lưu vào Data Hub) và Label path (trường hiện cho khách) |
Nhập hàng loạt (khi Nhập thủ công ): bấm Nhập hàng loạt , dán danh sách vào ô, mỗi dòng là một đáp án , rồi bấm Thêm .

## Thứ tự đáp án

| Lựa chọn | Khách thấy |
| --- | --- |
| Giữ nguyên thứ tự (mặc định) | Đúng thứ tự bạn sắp xếp |
| Xáo trộn toàn bộ | Thứ tự ngẫu nhiên, mỗi lần mở trang một khác |
| Xáo trộn nhưng cố định đáp án đầu | Đáp án đầu giữ nguyên chỗ, các đáp án còn lại ngẫu nhiên |
| Xáo trộn nhưng cố định đáp án cuối | Đáp án cuối giữ nguyên chỗ - hợp khi đáp án cuối là Khác |

## Trên Mini App

- Hộp chọn lưu mọi đáp án khách tích vào cùng một ô của Data Hub.

- Ô nằm trong Block bị ẩn theo [điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi) thì câu trả lời đã chọn bị xoá, không gửi đi.

## Dùng câu trả lời để ẩn hiện phần khác

Ba ô này là trường hay dùng nhất của [điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi#cau-tra-loi): khách chọn Khác thì hiện thêm ô Ghi rõ , khách chọn Nhà xưởng thì hiện thêm ô Diện tích mái …

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Ô không hiện đáp án nào trên Mini App | Chọn Câu trả lời từ thành phần khác nhưng khách chưa chọn gì ở ô kia | Đặt ô nguồn phía trên và để Bắt buộc |
| Sửa đáp án xong, điều kiện hiển thị vẫn theo đáp án cũ | Điều kiện so khớp theo đúng chữ của đáp án | Mở Block có điều kiện, chọn lại giá trị |

## Liên quan

- [Đánh giá sao](/thanh-phan/danh-gia-sao)

- [Điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi)

- [Nguồn dữ liệu](/chien-dich/nguon-du-lieu)
