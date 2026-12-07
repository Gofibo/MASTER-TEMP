# CNV Master Proposal Template

Thư mục này đã được đặt lại theo [cấu trúc dữ liệu Master Template](docs/MASTER_TEMPLATE_DATA_STRUCTURE.md). Toàn bộ đặc tả hiện nằm trong [`docs/`](docs/).

`index.html` mở proposal demo Tiệm Mộc bằng dữ liệu mô phỏng trong `proposals/demo/proposal.json`. Master layout đọc cấu hình này để tạo tab theo thứ tự, nạp section, đánh số eyebrow và ghép các bản HTML in tĩnh khi xuất PDF.

Demo Loyalty có hai flow (`LOY-001` đổi điểm và `LOY-002` tích điểm); trên mobile, người xem vuốt ngang qua các màn hình trong từng hành trình. Logo khách hàng minh họa nằm trong `proposals/demo/assets/`; Consultant và Zalo demo là Nguyễn Phi, 094.3452.098. Favicon của website nằm trong `master/assets/cnv-favicon.png`.

Các section dùng chung và Loyalty Flow nằm trong `library/`; lựa chọn section và flow cụ thể của demo nằm trong `proposals/demo/`. Tất cả nội dung mẫu được đánh dấu mô phỏng, không kết nối hệ thống production và không đại diện cho cam kết tích hợp.

Mở thư mục qua một web server tĩnh tại `PUBLIC/MASTER-TEMP` để dùng `fetch`, iframe, gallery và chức năng in. Ví dụ: `python3 -m http.server 8000` từ thư mục này, sau đó mở `http://localhost:8000`. Nút PDF mở hộp thoại in của trình duyệt; chọn Save as PDF.

`builder/` hiện vẫn là khung chờ. Proposal demo dùng JSON trực tiếp để hoàn thiện luồng xem website/PDF; chưa có giao diện Builder để tạo hoặc chỉnh sửa cấu hình.
