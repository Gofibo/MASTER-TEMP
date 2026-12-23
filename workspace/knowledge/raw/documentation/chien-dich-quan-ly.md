---
title: "Màn hình Quản lý chiến dịch"
source_url: https://docs.cnvcdp.com/chien-dich/quan-ly
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Màn hình Quản lý chiến dịch

# Màn hình Quản lý chiến dịch

## Trang này để làm gì

Hướng dẫn sử dụng màn hình danh sách chiến dịch - nơi bạn tìm, lọc, mở, nhân bản, xem thống kê và xoá chiến dịch.
Đường dẫn: Chiến dịch → nhóm Automation → Tự động hóa (`/automation`). Trang mở ra với tiêu đề Danh sách chiến dịch tự động hóa .

## Toàn cảnh màn hình

[Image: Màn hình Danh sách chiến dịch tự động hóa của CNV CDP]
Danh sách chiến dịch tự động hóa. Ảnh chụp thực tế; tên chiến dịch và người sở hữu đã được thay bằng tên mẫu.
- Nút Trợ lý AI - mở khung chat ở cột bên phải để hỏi về chiến dịch: tóm tắt, xem báo cáo, nhờ dựng chiến dịch. Xem [Trợ lý AI](/cai-dat/tro-ly-ai).

- Nút Tạo mới - mở hộp thoại khởi tạo chiến dịch. Xem [Bước 1](/chien-dich/buoc-1-khoi-tao).

- Tab lưu bộ lọc - con số cạnh tên tab là số chiến dịch trong tab đó. Dấu + ở cuối hàng lưu bộ lọc hiện tại thành một tab riêng để lần sau mở là dùng ngay.

- Ô tìm kiếm, nút cài đặt cột và nút đổi kiểu xem - tìm theo tên hoặc mã chiến dịch; nút hình con mắt ( Cài đặt hiển thị cột ) chọn cột nào hiện và thứ tự cột; hai nút cuối đổi giữa Dạng bảng và Dạng lưới .

- Hàng bộ lọc - nút Bộ lọc mở đủ các trường lọc, sáu nút bên cạnh lọc nhanh theo Loại chiến dịch, Ngày tạo, Trạng thái, Hành động, Ứng dụng, Sở hữu.

- Cột Nhân bản từ - chiến dịch được nhân bản từ chiến dịch nào; bấm tên để mở chiến dịch gốc.

- Cột Hành động - ba nút thao tác nhanh: Nhân bản, Thống kê, Xoá. Xem giải thích bên dưới.

Cuối bảng là phần phân trang: tổng số kết quả và ô chọn số dòng mỗi trang.

## Hiểu các cột trong bảng

Bảng rộng hơn màn hình: cột Mã , Tên chiến dịch luôn ghim bên trái, cột Hành động ghim bên phải, các cột ở giữa cuộn ngang được.

| Cột | Ý nghĩa | Mẹo dùng |
| --- | --- | --- |
| Mã | Số định danh duy nhất của chiến dịch | Dùng khi trao đổi với đồng nghiệp hoặc báo lỗi cho hỗ trợ |
| Tên chiến dịch | Tên bạn đặt lúc khởi tạo | Đặt tên theo quy ước để dễ tìm - xem gợi ý bên dưới |
| Loại chiến dịch | Chiến dịch chạy theo cơ chế nào: Tự động, Thủ công, Định kỳ, Webhook, Dynamic Hook, Plugin, Facebook... | Lọc theo cột này để rà riêng các chiến dịch định kỳ hoặc thủ công |
| Ứng dụng | Ứng dụng làm điểm khởi động: Khách hàng, Đơn hàng, Data Hub, Webhook... | Lọc theo cột này khi cần soát lại toàn bộ chiến dịch liên quan một loại dữ liệu |
| Nhân bản từ | Chiến dịch gốc nếu chiến dịch này được nhân bản ra; để trống (dấu gạch ngang) nếu tạo mới từ đầu | Lần ra họ hàng của một chiến dịch khi cần sửa đồng loạt |
| Sở hữu | Người tạo chiến dịch | Lọc để xem chiến dịch của riêng mình |
| Ngày bắt đầu | Thời điểm chiến dịch bắt đầu có hiệu lực | Khác với ngày tạo |
| Ngày tạo | Thời điểm bản ghi được tạo | |
| Trạng thái | Bản nháp, Sẵn sàng chạy, Đang chạy, Tạm dừng, Đã kết thúc, Hoàn thành... | Chiến dịch Bản nháp chưa chạy - nhớ bấm Kích hoạt |
Cột Ngày kết thúc có sẵn nhưng ẩn mặc định. Muốn hiện, bấm nút cài đặt cột (hình con mắt) và bật cột đó; cũng ở đây bạn kéo đổi thứ tự cột hoặc đưa về mặc định.
Quy ước đặt tên chiến dịch
Với hệ thống có hàng nghìn chiến dịch, tên đặt tuỳ tiện sẽ khiến việc tìm lại rất khổ. Một quy ước hiệu quả:
`[Nhóm] - Mục đích - Kênh` → ví dụ `[Onboarding] - Chào mừng khách mới - Zalo OA`
Tiền tố trong ngoặc vuông giúp gõ vào ô tìm kiếm là ra cả cụm chiến dịch cùng nhóm.

## Ba nút thao tác nhanh

### Nhân bản

Tạo bản sao đầy đủ của chiến dịch, tên tự động thành `Copy of `. Bản sao luôn ở trạng thái Bản nháp - không tự chạy. Cột Nhân bản từ của bản sao ghi tên chiến dịch gốc.
Đây là cách làm việc hiệu quả nhất khi bạn đã có một chiến dịch chạy tốt: nhân bản, sửa vài chi tiết, kích hoạt. Vừa nhanh vừa tránh sai sót so với dựng lại từ đầu.
Đổi tên ngay sau khi nhân bản
Danh sách đầy những bản ghi tên `Copy of Copy of test` là dấu hiệu của một hệ thống khó bảo trì. Hãy đổi tên ngay khi nhân bản, trước khi làm việc khác.

### Thống kê

Rê chuột lên biểu tượng biểu đồ cột để xem nhanh Báo cáo nhanh của chiến dịch: số dữ liệu qua phễu, số hành động đã thực hiện, số Token và Credit đã dùng, kết quả hành động thành công và thất bại. Bấm vào biểu tượng để mở báo cáo chi tiết: bao nhiêu lượt vào luồng, bao nhiêu lượt đi qua từng bước. Xem cách đọc tại [Bước 5 - Kích hoạt & theo dõi](/chien-dich/buoc-5-kich-hoat).
Nút này mờ với chiến dịch chưa từng chạy ( Bản nháp , Sẵn sàng chạy ) vì chưa có số liệu.

### Xoá

Xoá chiến dịch, có hộp thoại xác nhận. Nút Xoá bị khoá khi chiến dịch Đang chạy - phải tạm dừng trước. Nên tạm dừng và theo dõi một thời gian trước khi xoá hẳn - xoá rồi thì lịch sử thống kê cũng mất theo.

### Thao tác trên nhiều chiến dịch cùng lúc

Tick ô đầu dòng của nhiều chiến dịch, một thanh thao tác hiện ra phía trên bảng với ba nút: Nhân bản , Xuất báo cáo và Xoá . Dùng khi cần dọn hàng loạt chiến dịch thử hoặc xuất số liệu của cả một nhóm chiến dịch.

## Lọc và tìm hiệu quả

Ngoài sáu nút lọc nhanh, nút Bộ lọc còn lọc được theo Nguồn dữ liệu và Ngày cập nhật . Vài tổ hợp lọc hay dùng:

| Muốn xem | Cách lọc |
| --- | --- |
| Chiến dịch của tôi đang chạy | Tab Đang chạy + bộ lọc Sở hữu = tên bạn |
| Chiến dịch tạo trong tháng này | Bộ lọc Ngày tạo = khoảng thời gian |
| Toàn bộ chiến dịch liên quan đơn hàng | Bộ lọc Ứng dụng = Đơn hàng |
| Chiến dịch định kỳ cần rà lại | Bộ lọc Loại chiến dịch = Định kỳ |
| Bản nháp bị bỏ quên | Bộ lọc Trạng thái = Bản nháp |
Sau khi lọc xong, bấm dấu + ở hàng tab để lưu thành tab dùng lại về sau.

## Bước tiếp theo

Bắt đầu tạo chiến dịch đầu tiên: [Bước 1 - Khởi tạo chiến dịch](/chien-dich/buoc-1-khoi-tao).
