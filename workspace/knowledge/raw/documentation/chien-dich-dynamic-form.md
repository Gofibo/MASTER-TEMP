---
title: "Dynamic Action"
source_url: https://docs.cnvcdp.com/chien-dich/dynamic-form
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Dynamic Action

# Dynamic Action

## Trang này để làm gì

Dynamic Action là trang con mở trong Zalo Mini App do bạn tự dựng, không cần lập trình: biểu mẫu đăng ký, khảo sát, trang giới thiệu chương trình, trang nhận quà… Khách mở bằng mã QR, đường dẫn, hoặc bấm từ một nút trên Mini App. Dữ liệu khách gửi được ghi vào Data Hub, từ đó kích hoạt chiến dịch Automation.
Đường dẫn: Chiến dịch → Dynamic Action
Dynamic Action và CNV Studio
[CNV Studio](/ung-dung/mini-app-giao-dien) thiết kế trang chủ của Mini App. Dynamic Action thiết kế các trang con mở từ trang chủ, từ mã QR hoặc đường dẫn. Hai tính năng dùng chung màn hình thiết kế và phần lớn thành phần - xem [CNV Studio và Dynamic Action là gì?](/thiet-ke-trang/gioi-thieu).

## Dùng để làm gì

| Mục đích | Ví dụ |
| --- | --- |
| Thu thập khách hàng tiềm năng | Đăng ký tư vấn, nhận báo giá |
| Khảo sát | Đánh giá sau mua, khảo sát nhu cầu |
| Đăng ký sự kiện | Đăng ký tham dự hội thảo, workshop |
| Làm giàu hồ sơ khách | Hỏi thêm sở thích, ngày sinh để cá nhân hoá |
| Tiếp nhận yêu cầu | Đặt lịch hẹn, kích hoạt bảo hành, gửi ảnh hoá đơn |
| Trang chương trình | Trang giới thiệu ưu đãi, có nút Nhận quà chạy một chiến dịch Automation |

## Dynamic Action nối với phần còn lại của hệ thống thế nào

- Mỗi Dynamic Action thuộc về một Mini App của cửa hàng, chọn lúc khởi tạo.

- Khách chỉ mở được khi Dynamic Action đã Kích hoạt .

- Nối với Automation theo hai cách: chiến dịch có trigger Data Hub chạy khi bảng có dòng mới; hoặc nút gắn liên kết [Dynamic Hook](/thiet-ke-trang/lien-ket#dynamic-hook) chạy ngay một chiến dịch và trả kết quả cho khách.

## Màn hình danh sách

[Image: Danh sách Dynamic Action]
Danh sách Dynamic Action. Ảnh chụp thực tế; tên cửa hàng và người dùng đã thay bằng tên mẫu.
- Tạo mới - khởi tạo một Dynamic Action.

- Tất cả / Đang chạy / Owner - lọc nhanh: mọi Dynamic Action, đang chạy, hoặc do bạn sở hữu.

- Bộ lọc - theo Trạng thái, Sở hữu, Ngày tạo, Ngày cập nhật, Ngày kết thúc. Ô tìm theo tên hoặc mã nằm ở góc phải.

- Tên - bấm để mở màn hình thiết kế.

- Nhân bản - tạo bản sao của Dynamic Action, kèm mọi trang và thành phần.

| Trạng thái ở danh sách | Trong màn hình thiết kế ghi | Ý nghĩa |
| --- | --- | --- |
| Mới | Bản nháp | Chưa kích hoạt lần nào |
| Đang chạy | Đang kích hoạt hoặc Sắp bắt đầu | Đã kích hoạt; khách mở được khi tới thời gian bắt đầu |
| Đã dừng | Ngừng kích hoạt | Đã từng chạy, đang tạm dừng để sửa |
Danh sách không có nút xoá. Dynamic Action không dùng nữa thì bấm Ngừng kích hoạt trong màn hình thiết kế.

## Làm một Dynamic Action theo thứ tự nào

[1 · Tạo Dynamic Action đầu tiênLàm theo từng bước một biểu mẫu đăng ký tư vấn hai trang, từ khởi tạo tới lúc có mã QR.](/chien-dich/dynamic-action/bat-dau)[2 · Thu thập thông tin bằng ô nhập liệuCác ô để khách điền: họ tên, số điện thoại, trắc nghiệm, đánh giá sao, ngày giờ…](/chien-dich/dynamic-action/o-nhap-lieu)[3 · Nút cuối trangNút gửi dữ liệu, nút sang trang khác, và việc xảy ra sau khi khách bấm.](/thanh-phan/nut-cuoi-trang)[4 · Lưu dữ liệu vào Data HubChọn Data Hub, liên kết bảng cho từng trang, ghép từng ô nhập với một cột.](/chien-dich/dynamic-action/luu-du-lieu)[5 · Nhiều trang và FlowThêm trang, nối các trang bằng liên kết, đưa khách tới trang khác nhau theo điều kiện.](/chien-dich/dynamic-action/trang-va-flow)[6 · Cài đặt và kích hoạtTên, thời gian chạy, quyền hỏi khách khi mở, và nút Kích hoạt.](/chien-dich/dynamic-action/kich-hoat)[7 · Truy cập và InsightLấy mã QR, đường dẫn để gửi cho khách; đọc số lượt mở và lượt gửi.](/chien-dich/dynamic-action/truy-cap)

## Dynamic Action có những thành phần nào

| Nhóm | Thành phần |
| --- | --- |
| Khung trang | [Trang](/thanh-phan/trang), [Header](/thanh-phan/header), [Nút cuối trang (Action)](/thanh-phan/nut-cuoi-trang) Chỉ Dynamic Action |
| Dàn trang | [Block](/thanh-phan/block) |
| Văn bản và Phương tiện | [Tiêu đề](/thanh-phan/tieu-de), [Nội dung](/thanh-phan/noi-dung), [Icon](/thanh-phan/icon), [Hình ảnh](/thanh-phan/hinh-anh), [Banner Slider](/thanh-phan/banner-slider), [Đếm ngược](/thanh-phan/dem-nguoc) |
| Dữ liệu | [Collection](/thanh-phan/collection), [Hiển thị dữ liệu](/thanh-phan/hien-thi-du-lieu) |
| Xác thực người dùng Chỉ Dynamic Action | [Số điện thoại, Họ và tên](/thanh-phan/xac-thuc-nguoi-dung) |
| Inputs Chỉ Dynamic Action | [Văn bản (ngắn), Văn bản (dài)](/thanh-phan/van-ban), [Số điện thoại](/thanh-phan/so-dien-thoai), [Số, Số tiền](/thanh-phan/so-va-so-tien), [Thêm ảnh](/thanh-phan/them-anh), [Địa chỉ](/thanh-phan/dia-chi) |
| Lựa chọn Chỉ Dynamic Action | [Trắc nghiệm, Hộp chọn, Xổ danh sách](/thanh-phan/lua-chon), [Đánh giá sao](/thanh-phan/danh-gia-sao) |
| Thời gian Chỉ Dynamic Action | [Ngày giờ](/thanh-phan/ngay-gio), [Lịch](/thanh-phan/lich) |
| Tương tác | [Button](/thanh-phan/button), [Quan tâm OA](/thanh-phan/quan-tam-oa) |
| Dữ liệu hệ thống | [Card tin tức](/thanh-phan/card-tin-tuc), [Card ưu đãi](/thanh-phan/card-uu-dai), [Card sản phẩm](/thanh-phan/card-san-pham), [Danh mục sản phẩm](/thanh-phan/danh-muc-san-pham) |
| Nâng cao | [Card Hạng thành viên](/thanh-phan/card-hang-thanh-vien), [Membership](/thanh-phan/membership), [Top Ranking](/thanh-phan/top-ranking), [Đếm](/thanh-phan/dem), [Thông tin user](/thanh-phan/thong-tin-user) |
Dynamic Action không có Navigation bar, Popup và Tìm kiếm - ba thành phần này chỉ có ở [CNV Studio](/ung-dung/mini-app-giao-dien).
Cách thao tác trên màn hình thiết kế, Liên kết, Điều kiện hiển thị, Hành động, Màu sắc dùng chung với CNV Studio - xem [Màn hình thiết kế](/thiet-ke-trang/man-hinh).

## Dynamic Action có gì riêng

| Phần riêng | Là gì | Xem ở |
| --- | --- | --- |
| Nhiều trang | Một Dynamic Action có nhiều trang, nối nhau bằng liên kết Trang | [Nhiều trang và Flow](/chien-dich/dynamic-action/trang-va-flow) |
| Ô nhập liệu | Nhóm Xác thực người dùng, Inputs, Lựa chọn, Thời gian trong thư viện | [Thu thập thông tin bằng ô nhập liệu](/chien-dich/dynamic-action/o-nhap-lieu) |
| Nút cuối trang (Action) | Hàng nút ở cuối mỗi trang; nút loại Submit form gửi dữ liệu | [Nút cuối trang](/thanh-phan/nut-cuoi-trang) |
| Data Hub | Nơi lưu dữ liệu khách gửi | [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu) |
| Liên kết Dynamic Hook | Khách bấm thì chạy ngay một chiến dịch Automation | [Liên kết › Dynamic Hook](/thiet-ke-trang/lien-ket#dynamic-hook) |
| Điều kiện theo câu trả lời | Block hiện hoặc ẩn theo đáp án khách vừa chọn | [Điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi#cau-tra-loi) |
| Yêu cầu quyền | Hỏi số điện thoại, mời quan tâm OA ngay khi khách mở | [Cài đặt và kích hoạt](/chien-dich/dynamic-action/kich-hoat#yeu-cau-quyen) |
| Flow, Truy cập, Insight | Điều hướng theo điều kiện, mã QR, số liệu | [Trang và Flow](/chien-dich/dynamic-action/trang-va-flow#flow), [Truy cập và Insight](/chien-dich/dynamic-action/truy-cap) |
Ba thứ tên gần giống nhau

- Action (nút cuối trang): hàng nút như Gửi đăng ký ở cuối mỗi trang.

- Tab Hành động : việc chạy khi khách bấm một thành phần - mời quan tâm OA, xin chia sẻ thông tin Zalo rồi đi tiếp. Xem [Hành động](/thiet-ke-trang/hanh-dong).

- Hành động trong Automation: node của chiến dịch - xem [Bước 4 - Hành động](/chien-dich/buoc-4-hanh-dong).

## Nguyên tắc thiết kế biểu mẫu

- Hỏi càng ít càng tốt Mỗi ô thêm vào làm giảm tỉ lệ hoàn thành. Chỉ hỏi những gì bạn thực sự dùng đến - nếu không biết sẽ làm gì với thông tin đó, đừng hỏi.

- Luôn có ô định danh Số điện thoại - thiếu nó thì dữ liệu thu về không nối được với hồ sơ khách hàng nào, và bạn cũng không liên hệ lại được. Dùng ô Số điện thoại của nhóm Xác thực người dùng để Zalo tự điền, khách không phải gõ.

- Đặt ô bắt buộc có chọn lọc Bắt buộc quá nhiều ô khiến khách bỏ giữa chừng. Chỉ bắt buộc ô thực sự thiết yếu.

- Nói rõ khách nhận được gì "Để lại số điện thoại để nhận báo giá trong 15 phút" hiệu quả hơn nhiều so với "Gửi thông tin".

Làm giàu dần thay vì hỏi hết một lần
Thay vì một biểu mẫu dài 12 ô, hãy dùng biểu mẫu ngắn 3 ô lúc đầu, rồi thu thập thêm ở các điểm chạm sau - qua khảo sát sau mua, qua Mini App, qua chương trình tích điểm. Khách sẵn sàng chia sẻ nhiều hơn khi đã có quan hệ với thương hiệu.

Biểu mẫu thu thập dữ liệu cá nhân
Thu số điện thoại, ngày sinh là đang thu thập dữ liệu cá nhân. Hãy có thông báo về mục đích sử dụng và chính sách quyền riêng tư đi kèm, phù hợp với quy định hiện hành - xem [Đồng ý DLCN](/cai-dat/dong-y-dlcn).

## Nguồn dữ liệu

Mục Nguồn dữ liệu (cùng nhóm DYNAMIC ACTION trên menu) khai báo các nguồn dữ liệu động cho trang - ví dụ danh sách chi nhánh, danh sách sản phẩm để khách chọn. Xem [Nguồn dữ liệu](/chien-dich/nguon-du-lieu).

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Khách mở đường dẫn thấy 404 Không tìm thấy trang | Dynamic Action chưa kích hoạt, đã ngừng, ngoài thời gian chạy, hoặc trang chưa ở trạng thái Hoạt động | Xem [Cài đặt và kích hoạt](/chien-dich/dynamic-action/kich-hoat#loi) |
| Khách gửi xong mà Data Hub không có dòng mới | Trang không có nút Submit form, hoặc chưa liên kết bảng | Xem [Nút cuối trang](/thanh-phan/nut-cuoi-trang#loai-action) và [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu) |
| Mở Dynamic Action ra không sửa được | Dynamic Action đang chạy | Bấm Ngừng kích hoạt - xem [Khi đang chạy thì bị khoá](/chien-dich/dynamic-action/kich-hoat#bi-khoa) |
| Muốn xoá một Dynamic Action | Danh sách không có nút xoá | Ngừng kích hoạt để khách không mở được nữa |

## Bước tiếp theo

- [Tạo Dynamic Action đầu tiên](/chien-dich/dynamic-action/bat-dau)

- [Màn hình thiết kế](/thiet-ke-trang/man-hinh) - thao tác dựng trang dùng chung

- [Nguồn dữ liệu](/chien-dich/nguon-du-lieu)

- [Data Hub](/data-hub/tong-quan)
