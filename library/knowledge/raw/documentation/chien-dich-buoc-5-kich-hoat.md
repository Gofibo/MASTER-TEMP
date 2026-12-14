---
title: "Bước 5 - Kích hoạt & theo dõi"
source_url: https://docs.cnvcdp.com/chien-dich/buoc-5-kich-hoat
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Bước 5 - Kích hoạt & theo dõi

# Bước 5 - Kích hoạt & theo dõi

## Luồng hoàn chỉnh trông như thế nào

Trước khi bấm Kích hoạt, sơ đồ của bạn nên đọc được thành một câu hoàn chỉnh từ trái sang phải:

[Image: Luồng chiến dịch hoàn chỉnh gồm bốn node]
Một chiến dịch dựng xong. Ảnh chụp thực tế, chiến dịch đang ở trạng thái Bản nháp .
- Node 1 - Trigger - Khách hàng được thêm mới, trường bắt buộc là Tên khách hàng.

- Node 2 - Trì hoãn - chờ 1 giờ để khách có thời gian tự hành động.

- Node 3 - Điều kiện - kiểm tra dữ liệu từ Bước 1; ở đây là Điểm là 0 .

- Node 4 - Hành động - gửi tin nhắn Follow OA, kèm tên OA và mẫu tin đã chọn.

Đọc thành câu: "Khi có khách hàng mới → chờ 1 giờ → nếu khách chưa tích điểm nào → gửi tin chào mừng."
Nếu không đọc thành câu được thì đừng kích hoạt
Sơ đồ khó diễn đạt bằng lời thường là sơ đồ có lỗi logic. Thử đọc to luồng của bạn trước khi bấm Kích hoạt - chỗ nào bạn lúng túng khi diễn đạt chính là chỗ cần xem lại.

## Trang này để làm gì

Hướng dẫn đưa chiến dịch từ trạng thái Bản nháp vào chạy thật, và cách đọc báo cáo để biết chiến dịch có hoạt động đúng không.

## 5.1 - Kiểm tra trước khi kích hoạt

Dành 5 phút cho danh sách sau. Sửa một chiến dịch đã gửi nhầm 10.000 tin nhắn tốn thời gian hơn nhiều so với kiểm tra trước.

| Hạng mục | Câu hỏi tự kiểm |
| --- | --- |
| Trigger | Có đúng là sự kiện tôi muốn không? Có phủ đúng tệp khách (mới / cũ / cả hai) không? |
| Trường bắt buộc | Bao nhiêu phần trăm tệp khách thực sự có trường này? |
| Điều kiện | Logic Và/Hoặc đã đúng chưa? Thử nhẩm với một khách cụ thể xem có qua không |
| Trì hoãn | Đặt đúng vị trí trong luồng chưa? |
| Nội dung tin | Đọc lại mẫu tin, kiểm tra chính tả và các biến |
| OA gửi | Đúng OA của thương hiệu chưa? |
| Thời gian | Thời gian bắt đầu/kết thúc có đúng ý không? |
| Hạn mức | Credit và Token còn đủ cho quy mô dự kiến không? |
Chạy thử trên nhóm nhỏ trước
Cách an toàn nhất: thêm tạm một điều kiện thu hẹp phạm vi (ví dụ Số điện thoại là <số của bạn> ), kích hoạt, tự tạo một khách hàng test để kích hoạt luồng, kiểm tra tin nhắn nhận được. Xong xuôi thì tạm dừng, gỡ điều kiện tạm, kích hoạt lại cho toàn bộ.

## 5.2 - Bấm Kích hoạt

Trên thanh trên cùng của trình dựng luồng, bấm ▶ Kích hoạt .
Thanh công cụ của trình dựng luồng.
- Nhãn trạng thái - Bản nháp trước khi kích hoạt, đổi thành Đang chạy sau khi kích hoạt.

- Cài đặt - mở lại hộp thoại sửa tên, mô tả, thời gian bắt đầu/kết thúc của chiến dịch.

- Kích hoạt - đưa chiến dịch vào chạy thật.

Ngay sau nhãn trạng thái còn có nút Trợ lý AI : mở khung chat bên phải sơ đồ để hỏi về chính chiến dịch đang mở, ví dụ nhờ tóm tắt luồng hoặc đọc số liệu. Xem [Trợ lý AI](/cai-dat/tro-ly-ai).
Sau khi kích hoạt:

- Trạng thái đổi sang Đang chạy

- Chiến dịch xuất hiện trong tab Đang chạy ở màn hình Quản lý chiến dịch

- Với trigger dạng sự kiện: hệ thống bắt đầu lắng nghe, khách phát sinh từ giờ trở đi sẽ vào luồng

- Với trigger Một lần với tất cả khách hàng : hệ thống bắt đầu quét toàn bộ tệp ngay

Nút trên thanh trên cùng đổi theo trạng thái chiến dịch:

| Trạng thái | Nút hiện ra |
| --- | --- |
| Bản nháp | Kích hoạt |
| Đang chạy | Tạm ngưng, Kết thúc |
| Tạm dừng | Chạy lại, Kết thúc |
| Sẵn sàng chạy, Chuẩn bị dữ liệu, Đang đợi | Kết thúc |
Khi chiến dịch đang xử lý dữ liệu, cạnh nút Cài đặt còn có nút Làm mới để tải lại số liệu trên sơ đồ.
Kết thúc khác Tạm ngưng
Tạm ngưng chỉ dừng tạm, bấm Chạy lại là chiến dịch tiếp tục. Kết thúc đưa chiến dịch về trạng thái Đã kết thúc . Chỉ muốn dừng để sửa thì chọn Tạm ngưng.

## 5.3 - Mở báo cáo Thống kê

Có hai đường vào:

- Từ màn hình Quản lý chiến dịch : rê chuột lên biểu tượng biểu đồ cột ở cột Hành động để xem Báo cáo nhanh , bấm vào để mở báo cáo chi tiết. Xem [Màn hình Quản lý chiến dịch](/chien-dich/quan-ly).

- Từ trong chiến dịch : khi chiến dịch đã kích hoạt, bên trái sơ đồ có cột ba nút:

- Nhật ký - từng bước đã chạy cho từng khách; tìm được theo tên bước, tên hoặc số điện thoại khách.

- Lỗi - các lượt chạy thất bại; bấm vào một dòng để xem đầy đủ lỗi và dữ liệu. Đây là nơi đầu tiên cần mở khi số thất bại tăng.

- Báo cáo - bảng tổng hợp số lượt qua từng bước.

Chiến dịch còn là Bản nháp thì cột này chưa hiện. Vai trò của bạn cần quyền xem nhật ký chiến dịch mới thấy cột này.

Báo cáo cho biết ở mỗi bước có bao nhiêu lượt đi qua, bao nhiêu thành công và bao nhiêu thất bại. Ngay trên mỗi node của sơ đồ cũng có dòng Tổng và thanh phần trăm để bạn nhìn nhanh.

## 5.4 - Cách đọc báo cáo

Điều quan trọng nhất khi đọc báo cáo là so sánh số lượt giữa các bước liền nhau . Chỗ nào số tụt mạnh, chỗ đó là vấn đề.

Phân biệt hai loại sụt giảm:

| Loại | Dấu hiệu | Có đáng lo không |
| --- | --- | --- |
| Sụt do thiết kế | Xảy ra ở node Điều kiện - khách không thoả điều kiện nên dừng | Không. Đây là ý đồ của bạn |
| Sụt do lỗi | Xảy ra ở node Hành động - lượt vào nhiều, thành công ít | Có. Cần điều tra ngay |

## 5.5 - Tạm dừng, sửa và chạy lại

Tạm dừng: dùng khi phát hiện vấn đề. Chiến dịch ngừng nhận lượt mới.
Sửa khi đang chạy: hạn chế tối đa, đặc biệt với chiến dịch có node Trì hoãn dài - những khách đang nằm chờ trong luồng có thể chạy theo cấu hình không nhất quán. An toàn hơn: tạm dừng cái cũ, nhân bản, sửa bản sao, kích hoạt bản mới.
Chiến dịch đã kết thúc: khi qua thời gian kết thúc, chiến dịch tự dừng. Muốn chạy lại, vào Cài đặt và gia hạn thời gian kết thúc.

## 5.6 - Theo dõi định kỳ

| Tần suất | Việc cần làm |
| --- | --- |
| Hằng ngày | Nhìn ba chỉ số hạn mức; kiểm tra số chiến dịch trong tab Đang chạy |
| Hằng tuần | Mở Thống kê của các chiến dịch chính, so tỉ lệ thành công với tuần trước |
| Hằng tháng | Rà lại toàn bộ danh sách, tạm dừng chiến dịch không còn dùng, dọn bản nháp cũ |
Chiến dịch bị bỏ quên là rủi ro thật
Một chiến dịch kích hoạt từ nhiều tháng trước, không ai theo dõi, vẫn đang gửi tin với nội dung khuyến mãi đã hết hạn - đây là tình huống có thật và gây ảnh hưởng tới thương hiệu. Hãy đặt lịch rà soát định kỳ, hoặc chủ động đặt Thời gian kết thúc cho các chiến dịch theo mùa vụ ngay khi tạo.

## Lỗi thường gặp ở bước này

| Hiện tượng | Nguyên nhân có thể | Cách xử lý |
| --- | --- | --- |
| Kích hoạt xong nhưng không có lượt nào | Trigger dạng sự kiện nhưng chưa có sự kiện phát sinh | Tạo một bản ghi test để kích hoạt luồng |
| | Trường bắt buộc quá chặt, không bản ghi nào lọt | Nới trường bắt buộc, hoặc kiểm tra dữ liệu thực tế |
| | Thời gian bắt đầu đặt ở tương lai | Kiểm tra tại Cài đặt |
| Có lượt vào nhưng không ai nhận được tin | Khách thiếu Zalo ID by OA | Kiểm tra dữ liệu khách hàng |
| | Hết Credit / Token | Xem [Credit, Token & AI Credit](/bat-dau/credit-token) |
| | OA mất kết nối | Kiểm tra [Zalo OA → Quản lý kết nối](/ung-dung/zalo-oa) |
| Khách nhận tin trùng lặp | Nhiều chiến dịch cùng nhắm một tệp | Rà soát danh sách chiến dịch đang chạy, tạm dừng cái trùng |
| Trigger "được cập nhật" chạy quá nhiều lần | Hồ sơ khách bị cập nhật liên tục do đồng bộ tự động | Thêm điều kiện lọc chặt hơn ở trigger |

## Hoàn tất

Bạn đã đi hết năm bước tạo một chiến dịch Automation. Tiếp theo:
[Tham chiếu dữ liệu giữa các bướcCơ chế cốt lõi cần nắm để dựng luồng nhiều bước.](/chien-dich/tham-chieu-du-lieu)[10 ví dụ use case thực tếCác kịch bản hoàn chỉnh kèm cấu hình cụ thể để làm theo.](/chien-dich/use-case)[Xử lý sự cố AutomationTra cứu nhanh khi chiến dịch không chạy như mong đợi.](/chien-dich/xu-ly-su-co)
