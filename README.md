# CNV Master Proposal Template

Thư mục này đã được đặt lại theo [cấu trúc dữ liệu Master Template](docs/MASTER_TEMPLATE_DATA_STRUCTURE.md). Toàn bộ đặc tả hiện nằm trong [`docs/`](docs/).

`index.html` mở proposal demo Tiệm Mộc bằng dữ liệu mô phỏng trong `proposals/demo/proposal.json`. Master layout đọc cấu hình này để tạo tab theo thứ tự, nạp section, đánh số eyebrow và ghép các bản HTML in tĩnh khi xuất PDF.

Demo Loyalty có hai flow (`LOY-001` đổi điểm và `LOY-002` tích điểm); trên mobile, người xem vuốt ngang qua các màn hình trong từng hành trình. Logo khách hàng minh họa nằm trong `proposals/demo/assets/`; Consultant và Zalo demo là Nguyễn Phi, 094.3452.098. Favicon của website nằm trong `master/assets/cnv-favicon.png`.

Các section dùng chung và Loyalty Flow nằm trong `library/`; lựa chọn section và flow cụ thể của demo nằm trong `proposals/demo/`. Tất cả nội dung mẫu được đánh dấu mô phỏng, không kết nối hệ thống production và không đại diện cho cam kết tích hợp.

Trên Windows, nhấp đúp `Open-Builder.cmd` ở thư mục gốc source để mở Builder trong trình duyệt; cần Node.js trên máy. Cửa sổ lệnh chỉ giữ máy chủ nội bộ đang chạy, đóng cửa sổ đó để dừng. Builder luôn dùng `http://127.0.0.1:8765/builder/` để bản nháp trong localStorage còn truy cập được ở lần mở sau. Máy chủ chỉ nghe trên `127.0.0.1`, không chia sẻ dữ liệu với máy khác. Nếu cổng 8765 đã bị dùng, đóng ứng dụng đang dùng cổng đó rồi mở lại launcher.

Cũng có thể mở thư mục qua một web server tĩnh tại `PUBLIC/MASTER-TEMP` để dùng `fetch`, iframe, gallery và chức năng in. Ví dụ: `python3 -m http.server 8000` từ thư mục này, sau đó mở `http://localhost:8000`. Nút PDF mở hộp thoại in của trình duyệt; chọn Save as PDF.

`builder/` có trang Builder nội bộ tại `/builder/` khi phục vụ thư mục này qua HTTP. Khi mở bằng `Open-Builder.cmd`, máy chủ quét `library/sections/*/metadata.json` và `library/loyalty-flows/**/metadata.json` để hiển thị danh mục mới nhất. Trang đầu tiên cho xem danh sách section và Loyalty Flow, tìm/lọc, xem trước từng package và chọn đưa vào proposal; cột "Proposal của bạn" dùng để đổi thứ tự section, sửa nhãn tab, tạo chương trình Loyalty và sắp xếp flow. Các flow có mã `PENDING` vẫn được hiển thị và xem trước, nhưng cần Flow ID chính thức trước khi chọn vào proposal. Builder còn cho sửa thông tin proposal, kiểm tra đường dẫn/phiên bản, nhập hoặc tải `proposal.json`, lưu/khôi phục bản nháp trong localStorage và xem trước trong Master Layout. Mở demo vẫn dùng `proposals/demo/proposal.json` như trước.

Nếu Builder được phục vụ bằng web server tĩnh khác, nó dùng `builder/catalog.json` làm danh mục dự phòng; khi đó cần cập nhật file này nếu thêm package mới. Nút “Lưu bản nháp” chỉ ghi localStorage trên máy hiện tại, không ghi `proposal.json` lên server. JSON tải về cần được đặt trong `proposals/<slug>/proposal.json` cùng các assets tương đối phù hợp; Builder hiện kiểm tra đường dẫn theo thư mục demo. Không có backend, xác thực, đóng gói website/PDF chỉ chứa nội dung được chọn, hoặc quy trình phê duyệt.

Builder preview hiển thị section theo thứ tự và nhãn của bản nháp; Loyalty gallery đọc `loyaltyPrograms` của bản nháp, nên không hiện flow demo nếu chưa được chọn. Nút PDF trong Builder preview bị chặn với thông báo rõ ràng vì các bản in HTML tĩnh chưa thể phản ánh lựa chọn flow; PDF của trang demo độc lập vẫn dùng nội dung demo hiện có. Một proposal không đánh dấu mô phỏng sẽ bị từ chối nếu chọn section hoặc flow có metadata khác `approved`. Các section và flow hiện tại đều là `draft`, chỉ dùng để mô phỏng và chưa được duyệt để gửi khách hàng. Không đưa Builder hay dữ liệu khách hàng lên hosting công khai.
