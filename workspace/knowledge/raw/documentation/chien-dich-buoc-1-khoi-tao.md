---
title: "Bước 1 - Khởi tạo chiến dịch"
source_url: https://docs.cnvcdp.com/chien-dich/buoc-1-khoi-tao
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Bước 1 - Khởi tạo chiến dịch

# Bước 1 - Khởi tạo chiến dịch

## Trang này để làm gì

Hướng dẫn hai thao tác đầu tiên khi tạo chiến dịch: chọn Ứng dụng (nguồn dữ liệu) và điền thông tin chiến dịch . Kết thúc bước này, hệ thống tạo ra chiến dịch ở trạng thái Bản nháp và mở trình dựng luồng.

## Toàn bộ luồng 5 bước

Để bạn hình dung mình đang ở đâu:

## Ví dụ xuyên suốt

Toàn bộ năm trang hướng dẫn theo bước dùng chung một ví dụ, để bạn theo được mạch:
Tình huống: Cửa hàng muốn chăm sóc khách hàng mới. Khi có khách hàng mới được thêm vào hệ thống, chờ 1 giờ, kiểm tra nếu khách chưa phát sinh đơn hàng nào thì gửi tin nhắn Zalo chào mừng kèm voucher giảm 10% cho đơn đầu tiên.

## 1.1 - Mở hộp thoại khởi tạo

Vào Chiến dịch → Tự động hóa , bấm nút + Tạo mới ở góc phải, cạnh nút Trợ lý AI.
Hộp thoại Khởi tạo chiến dịch tự động hóa hiện ra với toàn bộ các ứng dụng có thể làm điểm khởi động cho chiến dịch:

[Image: Hộp thoại Khởi tạo chiến dịch]
Hộp thoại Khởi tạo chiến dịch tự động hóa. Trong ví dụ này ta chọn Khách hàng ở nhóm Core data.
- Ô tìm kiếm - gõ tên ứng dụng khi danh sách dài, ví dụ gõ “zalo” hoặc “đơn hàng”. Ô này chỉ tìm theo tên ứng dụng, không tìm theo tên loại trigger.

- Bộ lọc theo nhóm - Home hiển thị tất cả; các tab còn lại lọc theo từng nhóm (Ứng dụng, CNV Product, Công cụ đặc biệt, Core Data) và có thêm dòng mô tả từng ứng dụng.

- Nút ghim - hiện khi rê chuột lên một ứng dụng. Ứng dụng đã ghim được đưa lên đầu danh sách, tiện cho ứng dụng bạn dùng thường xuyên.

- Nhóm Core data - dữ liệu gốc của nền tảng: Lead, Khách hàng, Đơn hàng. Đây là nhóm được dùng nhiều nhất.

- Ứng dụng được chọn - trong ví dụ là Khách hàng , vì chiến dịch của ta khởi động khi có khách hàng mới.

## 1.2 - Chọn đúng Ứng dụng

Đây là quyết định quan trọng nhất của cả chiến dịch. Nguyên tắc: chọn theo loại dữ liệu của sự kiện khởi động , không phải theo việc bạn định làm gì.

| Sự kiện khởi động chiến dịch | Chọn ứng dụng |
| --- | --- |
| Có khách hàng mới / hồ sơ khách được cập nhật | Khách hàng |
| Có đơn hàng mới / đơn đổi trạng thái | Đơn hàng |
| Có người mới vào Mini App, quan tâm hoặc tương tác Zalo OA nhưng chưa kích hoạt số điện thoại | Lead |
| Có dòng dữ liệu mới hoặc thay đổi trong bảng Data Hub | Data Hub |
| Khách chơi game, đi tới một mốc game hành trình | Gamification |
| Khách đánh giá tin ZBS đánh giá dịch vụ | Zalo |
| Khách nhắn tin Messenger hoặc bình luận trên Fanpage | Facebook |
| Khách vào, rời hoặc đổi thông tin trong một Segment | Segment |
| Khách nạp hoặc thanh toán Topup | Topup |
| Có người bấm link chia sẻ của khách và đăng nhập | Chia sẻ |
| Khách vừa được phát voucher | Voucher đã phát hành |
| Chăm sóc tiếp những khách đã nhận ưu đãi ở một chiến dịch đã kết thúc | Loyalty |
| Khách đăng nhập website, hoặc chọn khách trên website để gửi Web Push | Tracking |
| Hệ thống ngoài gọi vào | Webhook hoặc Dynamic Hook |
| Bạn tự bấm chạy, hoặc chạy theo lịch không gắn dữ liệu nào | Thủ công hoặc Hàng loạt |
Từng loại trigger của mỗi ứng dụng được giải thích ở [Thư viện Trigger](/chien-dich/thu-vien-trigger).
Không thấy một ứng dụng trong hộp thoại?
Vài ứng dụng chỉ hiện khi cửa hàng đủ điều kiện: Facebook từ gói Starter, Tracking từ gói Priority, Segment từ gói Enterprise. Affiliate Marketing Funnel đang gắn nhãn Sắp ra mắt nên chưa chọn được.

Ví dụ dễ nhầm
Muốn "gửi tin cảm ơn sau khi khách mua hàng" thì chọn ứng dụng nào? Nhiều người chọn Khách hàng vì đối tượng nhận tin là khách. Nhưng sự kiện khởi động là đơn hàng được tạo , nên phải chọn Đơn hàng . Từ dữ liệu đơn hàng, bạn vẫn lấy được thông tin khách để gửi tin.

Trong ví dụ của chúng ta, sự kiện khởi động là "có khách hàng mới được thêm" → chọn Khách hàng ở nhóm Core data.

## 1.3 - Điền thông tin chiến dịch

Sau khi chọn ứng dụng, hộp thoại chuyển sang form thông tin:

[Image: Form thông tin chiến dịch]
Form thông tin chiến dịch. Dấu * đánh dấu trường bắt buộc.
- Ứng dụng đã chọn kèm nút Thay đổi - đổi thoải mái ở bước này. Sau khi tạo, vẫn đổi được trong panel trigger khi chiến dịch còn là Bản nháp, nhưng khi đó cả sơ đồ bị xoá - xem [Đổi ứng dụng](/chien-dich/trigger/phan-chung#doi-ung-dung).

- Tên chiến dịch (bắt buộc, tối đa 255 ký tự) - đặt theo quy ước để dễ tìm về sau.

- Mô tả (không bắt buộc, tối đa 255 ký tự, nhưng nên điền) - ghi rõ logic chiến dịch. Sáu tháng sau chính bạn sẽ cảm ơn mình vì điều này.

- Thời gian bắt đầu (bắt buộc) - mặc định là thời điểm hiện tại. Đặt tương lai nếu muốn chiến dịch chỉ có hiệu lực từ một mốc nhất định.

- Không bao giờ kết thúc - mặc định được tick sẵn, khi đó ô Thời gian kết thúc chiến dịch phía trên bị vô hiệu hoá. Bỏ tick thì phải nhập thời gian kết thúc, và thời gian đó phải sau cả thời gian bắt đầu lẫn hiện tại.

- Nút Tiếp tục - tạo chiến dịch và mở trình dựng luồng.

### Chọn thời gian bắt đầu và kết thúc thế nào

| Kiểu chiến dịch | Thời gian bắt đầu | Thời gian kết thúc |
| --- | --- | --- |
| Chăm sóc thường xuyên (chào mừng, nhắc đơn) | Hiện tại | Không bao giờ kết thúc |
| Khuyến mãi có thời hạn | Ngày bắt đầu chương trình | Ngày kết thúc chương trình |
| Chiến dịch dịp lễ | Đặt trước ngày lễ | Sau lễ vài ngày |
| Chạy thử nghiệm | Hiện tại | 2–3 ngày sau, để tự dừng nếu bạn quên |
Dùng thời gian kết thúc như một cái phanh an toàn
Khi thử nghiệm chiến dịch mới trên tệp khách thật, hãy đặt thời gian kết thúc ngắn thay vì chọn "Không bao giờ kết thúc". Nếu cấu hình có vấn đề mà bạn không kịp phát hiện, chiến dịch tự dừng thay vì chạy sai suốt nhiều tuần.

## 1.4 - Bấm Tiếp tục

Bấm Tiếp tục › ở cuối form. Hệ thống:

- Tạo chiến dịch với một mã số (ví dụ `#131535`)

- Đặt trạng thái Bản nháp

- Chuyển vào trình dựng luồng - màn hình canvas nền chấm với node đầu tiên

- Mở sẵn panel thiết lập trigger ở bên phải

[Image: Trình dựng luồng chiến dịch]
Trình dựng luồng. Ảnh chụp một chiến dịch đã cấu hình xong trigger.
- Nhãn trạng thái Bản nháp - chiến dịch chưa chạy. Nó chỉ chạy sau khi bạn bấm Kích hoạt ở [bước 5](/chien-dich/buoc-5-kich-hoat).

- Nút Trợ lý AI - mở khung chat bên phải sơ đồ để hỏi về chính chiến dịch này. Xem [Trợ lý AI](/cai-dat/tro-ly-ai).

- Nút Cài đặt - sửa tên, mô tả và thời gian của chiến dịch.

- Nút Kích hoạt - đưa chiến dịch vào chạy thật.

- Node trigger - node số 1, hiển thị tóm tắt cấu hình. Bấm vào để mở lại panel thiết lập.

- Nút “Sau đó +” - thêm node kế tiếp vào luồng.

- Thu phóng và sắp xếp - nút - / + thu phóng sơ đồ trong khoảng 50-100%, nút kế bên đưa sơ đồ về khung nhìn mặc định, nút cuối Sắp xếp lại các node cho gọn (chỉ dùng được khi chiến dịch còn là Bản nháp).

Chiến dịch đã được lưu, bạn có thể rời đi bất cứ lúc nào
Ngay khi bấm Tiếp tục , chiến dịch đã tồn tại trong hệ thống dưới dạng bản nháp. Bạn có thể đóng trình duyệt và quay lại hoàn thiện sau - tìm lại bằng tên hoặc mã trong danh sách. Bản nháp không chạy nên không gây tác động gì.

## Lỗi thường gặp ở bước này

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Nút Tiếp tục không bấm được | Chưa điền Tên chiến dịch | Điền tên - đây là trường bắt buộc |
| Bắt nhập thời gian kết thúc | Ô Không bao giờ kết thúc bị bỏ tick | Tick lại ô đó, hoặc nhập ngày kết thúc |
| Chọn nhầm ứng dụng, đã bấm Tiếp tục | Chiến dịch đã được tạo với ứng dụng đó | Khi còn là Bản nháp: mở panel trigger, bấm Thay đổi cạnh ô Ứng dụng (sơ đồ hiện có sẽ bị xoá). Đã kích hoạt rồi thì tạo chiến dịch mới với đúng ứng dụng |
| Không thấy ứng dụng cần dùng | Ứng dụng hiện theo gói hoặc đang thí điểm | Xem khung Không thấy một ứng dụng trong hộp thoại? ở mục 1.2 |

## Bước tiếp theo

[Bước 2 - Thiết lập Trigger](/chien-dich/buoc-2-trigger).
