# CNV Master Proposal Template

Thư mục này chứa Master Layout, thư viện section và Loyalty Flow, Builder nội bộ và proposal demo. Nội dung đặc tả nằm trong [docs/](docs/).

## Mở Builder

Trên Windows, nhấp đúp `Open-Builder.cmd` trong thư mục này hoặc ở gốc repository. Máy cần cài Node.js. Trình duyệt mở `http://127.0.0.1:8765/builder/`; cửa sổ lệnh giữ máy chủ nội bộ chạy. Mỗi người có thể dùng bản source riêng trên máy của mình.

Builder đọc metadata trong `library/sections/` và `library/loyalty-flows/`. Bố cục gồm cột cấu hình bên trái và vùng Preview bên phải. Bấm tên section hoặc flow để xem riêng. Đánh dấu ô chọn để đưa package vào proposal; chọn flow sẽ bật section Loyalty. Flow có ID `PENDING` chỉ xem trước được, chưa thể chọn hoặc Build.

Nút **Thêm thư viện** (vị trí nút “Nạp mẫu” cũ) mở popup để chọn folder có HTML và assets, khai báo loại Section/Flow, ID, tên, phiên bản, mô tả và file HTML chính. Builder chép folder vào thư viện riêng trên máy, tạo `metadata.json` với trạng thái `draft` và quét lại danh sách. Mỗi ID và phiên bản cần là duy nhất; Builder từ chối đường dẫn không an toàn hoặc package trùng. Nút nạp proposal mẫu vẫn nằm trong “Thông tin bổ sung”.

Điền tên khách hàng, mã proposal và tiêu đề. Mã proposal trở thành tên thư mục đầu ra, ví dụ `output/abc-coffee/`. Có thể thêm thông tin tư vấn viên, logo và chương trình Loyalty trong “Thông tin bổ sung” và “Loyalty”. Nút **Preview toàn bộ** hiển thị proposal đã chọn trong Master Layout. Bản nháp có thể lưu/khôi phục bằng localStorage, nhập hoặc tải JSON.

## Build dự án

Nút **Build dự án** tạo `output/<ma-proposal>/` trong thư mục này. Bản xuất chứa `index.html`, `proposal.json`, `css/`, `js/`, `assets/`, `sections/` và `loyalty-flows/`. Chỉ các section và flow đã chọn được chép vào. Sau Build, bấm “Mở dự án vừa build” để xem qua máy chủ nội bộ. Để chạy bản xuất độc lập ở máy khác, phục vụ chính thư mục `output/<ma-proposal>/` bằng một web server tĩnh; không mở `index.html` trực tiếp bằng `file://` vì proposal tải JSON và iframe qua HTTP.

Builder từ chối Build nếu mã dự án không hợp lệ, thiếu nội dung cần thiết hoặc thư mục đích đã tồn tại. Nó không ghi đè dự án cũ. Nếu mở Builder qua máy chủ tĩnh khác thay vì launcher, danh mục dự phòng là `builder/catalog.json` và nút Build không có máy chủ nội bộ để tạo thư mục. Các thư mục trong `output/` được bỏ qua bởi Git.

Logo khách hàng hiện được đọc theo đường dẫn tương đối trong `proposals/demo/`; Builder chưa có nút tải ảnh lên. Các package đang ở trạng thái `draft` chỉ được dùng khi bật “Nội dung mô phỏng”. Bản PDF của proposal được Build đang bị chặn vì HTML in tĩnh chưa phản ánh chính xác lựa chọn Loyalty Flow. Nút PDF của proposal demo độc lập vẫn sử dụng bản in demo hiện có.

## Proposal demo

`index.html` tại gốc thư mục này đọc `proposals/demo/proposal.json` và dùng nội dung mô phỏng Tiệm Mộc. Demo Loyalty gồm `LOY-001` và `LOY-002`. Không đưa dữ liệu demo hoặc package chưa được duyệt vào tài liệu gửi khách hàng.
