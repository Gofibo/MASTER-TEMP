---
title: "Navigation bar"
source_url: https://docs.cnvcdp.com/thanh-phan/navigation-bar
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Navigation bar

# Navigation bar Chỉ CNV Studio

## Trang này để làm gì

Navigation bar là thanh điều hướng cố định dưới đáy Mini App, gồm 5 mục . Mỗi mục có biểu tượng, tên và một liên kết: Trang chủ, Ưu đãi, Tích điểm, Cá nhân…

- Dùng được ở: CNV Studio

- Nhóm trong thư viện: Cố định

- Số lượng: mỗi giao diện một thanh, luôn gồm 5 mục

Đường dẫn: Zalo Mini App → chọn Mini App → Giao diện → Cấu hình → tab Layout → chọn dòng Navigation Bar gần cuối danh sách thành phần. Giao diện chưa có thì bấm + → nhóm Cố định → Navigation bar .

[Image: Navigation Bar và một Navigation item]
Một mục của thanh điều hướng. Ảnh chụp thực tế.
- Navigation Bar - dòng gốc; bấm mũi tên để thấy 5 dòng Navigation item .

- Navigation item đang chọn.

- Tên item - chữ dưới biểu tượng.

- Hình ảnh mặc định và Hình ảnh khi được chọn - biểu tượng lúc bình thường và lúc khách đang ở mục đó.

- Liên kết đến - bấm mục này thì mở đi đâu.

- Thanh điều hướng trên khung điện thoại .

## Cấu hình cả thanh

Chọn dòng Navigation Bar (bảng cấu hình có tiêu đề Bottom Navigation Bar ):

| Nhóm | Mục | Ý nghĩa |
| --- | --- | --- |
| | Loại hiển thị | Mẫu 1: năm mục ngang hàng. Mẫu 2: mục giữa nổi lên thành nút tròn và không hiện tên |
| Style mặc định | Kiểu chữ item, Màu text item | Kiểu chữ và màu tên của các mục lúc bình thường |
| | Màu nền item center | Màu nút tròn của mục giữa (Mẫu 2) |
| | Màu nền navigation | Màu nền của cả thanh |
| Style khi được chọn | Kiểu chữ item, Màu text item | Kiểu chữ và màu tên của mục khách đang ở |

## Cấu hình từng mục

Bấm mũi tên cạnh dòng Navigation Bar rồi chọn một Navigation item (1 đến 5, từ trái sang phải):

| Nhóm | Mục | Ý nghĩa |
| --- | --- | --- |
| Nội dung | Tên item | Chữ dưới biểu tượng |
| | Hình ảnh mặc định | Biểu tượng lúc bình thường |
| | Hình ảnh khi được chọn | Biểu tượng khi khách đang ở màn hình của mục này. Để trống thì dùng hình mặc định |
| Liên kết | Liên kết đến | Khách bấm mục này thì mở đi đâu - xem [Liên kết](/thiet-ke-trang/lien-ket) |

## Trên Mini App

- Thanh điều hướng hiện ở trang chủ và màn hình Cá nhân của Mini App.

- Một mục được tô theo Style khi được chọn khi Liên kết đến của nó là Màn hình Mini App và khách đang ở đúng màn hình đó. Mục liên kết tới trang web hay Dynamic Action không có trạng thái "đang chọn".

- Với Mẫu 2 , mục thứ 3 là mục giữa.

## Lưu ý

- Nên dùng loại liên kết Màn hình Mini App ( Trang chủ , Ưu đãi , Cá nhân …), Dynamic Action hoặc Open webview . Loại Trang và Chia sẻ không dùng được ở thanh điều hướng.

- Chuẩn bị biểu tượng nền trong suốt, cùng kích thước cho cả 5 mục, mỗi mục hai phiên bản màu (bình thường và đang chọn).

- Mục chưa có hình và tên vẫn chiếm một ô trống trên thanh, nên cài đủ cả 5.

## Liên quan

- [Dựng trang chủ Mini App](/ung-dung/mini-app/dung-trang-chu)

- [Liên kết](/thiet-ke-trang/lien-ket)

- [Popup](/thanh-phan/popup) - thành phần còn lại của nhóm Cố định
