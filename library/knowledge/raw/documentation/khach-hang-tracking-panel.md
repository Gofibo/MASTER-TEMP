---
title: "Tracking - Panel"
source_url: https://docs.cnvcdp.com/khach-hang/tracking-panel
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Tracking - Panel

# Tracking - Panel

## Tính năng này để làm gì

Panel là khung mở ra khi khách bấm [Launcher](/khach-hang/tracking-launcher) trên website. Khách chưa đăng nhập thấy lời mời tham gia, cách kiếm và đổi điểm, các hạng thành viên. Khách đăng nhập bằng Zalo rồi thì thấy điểm của mình, hạng hiện tại, đổi điểm lấy ưu đãi và lấy mã ngay trên website.
Đường dẫn: Data Hub → Tracking → Website → mở website → tab Widget → thẻ Panel → Thiết lập
Hoặc: Data Hub → Tracking → Nội dung trên web → thẻ Panel → Thiết lập . Mỗi website có một cấu hình Panel riêng.
Màn thiết lập có đường dẫn Website › tên website › Panel và nhãn trạng thái giống [Launcher](/khach-hang/tracking-launcher): Đang hiện , Đã bật, chờ SDK , Đã bật, tạm dừng hoặc Đã tắt . Panel ở trạng thái Đã tắt khi Launcher đang ẩn hoặc Panel chưa bật mục nào.
Điều kiện để Panel hiện trên website

- [Launcher](/khach-hang/tracking-launcher) đã được lưu và không ở chế độ Ẩn hoàn toàn . Launcher đang ẩn thì màn Panel báo "Panel chỉ hiện khi Launcher đang hiện" kèm nút Mở Launcher .

- Panel bật ít nhất một mục ở thẻ Mục trong Panel , rồi bấm Lưu .

- Thay đổi có thể mất vài phút mới tới khách đang mở website, và khách cần tải lại trang.

## Cấu hình Panel

- Chọn màn cần sửa Ở khung Xem trước bên phải, chọn Khách hoặc Thành viên và chọn màn ở ô Màn đang xem . Bấm các dòng ngay trong khung cũng chuyển màn như Panel thật.

- Soạn nội dung Tab Nội dung chỉ có các ô của màn đang xem: gõ ở đâu thấy ngay ở đó.

- Chọn giao diện Tab Giao diện dùng chung cho mọi màn: chủ đề sáng, tối, bộ màu, nền banner, kiểu góc.

- Lưu Bấm Lưu ở góc trên. Thấy thông báo Đã lưu cấu hình Panel. là xong.

Lần đầu mở màn này, hệ thống chạy một hướng dẫn ngắn qua từng thẻ. Chạy lại bằng nút quyển sách cạnh nút Lưu .

[Image: Màn thiết lập Panel, tab Nội dung]
Màn thiết lập Panel, tab Nội dung. Bản xem trước dùng dữ liệu mẫu.
- Nội dung và Giao diện - hai tab để soạn Panel.

- Logo - thẻ đầu tiên, màn nào cũng có. Ảnh vuông, từ 108×108px.

- Tiêu đề banner - Lời chào và Tiêu đề của đối tượng đang xem ở khung bên phải. Bấm Sửa tiêu đề của Thành viên để chuyển đối tượng.

- Xem trước - ☀ / ☾ chuyển bản Sáng / Tối, Khách / Thành viên chuyển đối tượng. Ô Màn đang xem ngay bên dưới.

- Lưu - lưu và áp dụng cho website. Nút quyển sách bên trái chạy lại hướng dẫn.

### Tab Nội dung

Thẻ Logo và Tiêu đề banner luôn ở đầu. Các thẻ còn lại đổi theo Màn đang xem :

| Màn đang xem | Thẻ bạn sửa được | Mặc định và giới hạn |
| --- | --- | --- |
| Mọi màn | Logo: ảnh vuông, từ 108×108px | Để trống |
| Mọi màn | Tiêu đề banner: Lời chào và Tiêu đề, riêng cho Khách và Thành viên | Tối đa 60 ký tự mỗi ô. Mặc định "Chào mừng đến với" / "Điểm thưởng của bạn" |
| Màn chính (Khách) | Lời mời đăng ký: Tiêu đề, Mô tả, Link đăng nhập, Nút đăng ký | Tối đa 60, 250, 60 và 30 ký tự. Để trống link đăng nhập thì dòng đó bị ẩn; để trống chữ trên nút thì dùng "Tham gia ngay" |
| Màn chính | Mục trong Panel: kéo để đổi thứ tự, bỏ tích Hiện để ẩn Điểm thưởng, Hạng thành viên | Mặc định chỉ bật Điểm thưởng |
| Cách kiếm thêm điểm, Cách đổi điểm | Danh sách block do bạn tự viết: chọn icon, nhập tiêu đề và mô tả, kéo thả để đổi thứ tự, + Thêm block. Với Khách, màn này còn có thanh Lời mời đăng ký ở cuối (không có ô Tiêu đề) | Tối đa 12 block mỗi danh sách; tiêu đề tối đa 100 ký tự (bắt buộc), mô tả tối đa 250 ký tự |
| Đăng nhập bằng Zalo (mã QR) | Không có ô nào: chữ trên màn này cố định, màu theo tab Giao diện | |
| Ưu đãi, Lịch sử hoạt động (Thành viên) | Không có ô nào: dữ liệu lấy từ Loyalty, có link Mở Loyalty | |
Chèn tên khách vào tiêu đề
Khi sửa tiêu đề của Thành viên , bấm Chèn tên khách để thêm ``, ví dụ "Điểm thưởng của " (đây cũng là mặc định). Khách chưa có tên thì Panel hiện "bạn"; tên dài quá 24 ký tự được rút gọn.

Panel không tự lấy luật tích điểm
Nội dung Cách kiếm thêm điểm và Cách đổi điểm là chữ bạn tự viết. Block nào không có tiêu đề sẽ không hiện và không được lưu. Để trống cả danh sách thì khách bấm vào sẽ thấy "Shop chưa cập nhật cách kiếm thêm điểm. Bạn quay lại sau nhé."

### Tab Giao diện

[Image: Tab Giao diện của màn thiết lập Panel]
Tab Giao diện. Mọi thay đổi hiện ngay ở khung Xem trước.
- Chủ đề - chọn bản Sáng hoặc Tối để cài màu. Tích Tự sáng/tối theo máy của khách để Panel đổi theo chế độ máy khách.

- Màu sắc - chọn một bộ có sẵn hoặc đổi từng màu bên dưới.

- Nền banner - Màu hoặc Ảnh .

- Kiểu góc - Vuông hoặc Bo góc cho từng phần.

- ☀ / ☾ ở khung Xem trước - cùng trạng thái với thẻ Sáng / Tối ở thẻ Chủ đề.

- Chân Panel - ẩn dòng "Cung cấp bởi CNV CDP".

| Thẻ | Bạn chỉnh gì | Mặc định |
| --- | --- | --- |
| Chủ đề | Sáng hoặc Tối, và ô Tự sáng/tối theo máy của khách. Màu sắc bên dưới cài riêng cho bản đang chọn | Sáng |
| Màu sắc | 5 bộ có sẵn (Mặc định, Xanh dương, Xanh lá, Cam, Tím) hoặc Tuỳ chỉnh. Đổi một màu bất kỳ thì tự sang Tuỳ chỉnh. Nhóm Banner: Chữ trên banner. Nhóm Nút đăng ký (chỉ khách chưa đăng nhập thấy): Nền nút bấm, Chữ nút bấm, Màu link. Nhóm Thân Panel: Màu nhấn tô icon, số điểm và thanh hạng | Bộ Mặc định, nền gradient CNV, chữ Tự động |
| Nền banner | Màu: chọn Màu nền (màu đơn hoặc gradient). Ảnh: tải ảnh banner (ảnh ngang, tối thiểu 1080×600px), kéo Độ đậm màu phủ từ 0 đến 90% và chọn Màu phủ. Kéo về 0% để giữ nguyên ảnh | Màu |
| Kiểu góc | Vuông hoặc Bo góc cho Khung ngoài, Thẻ, Nút bấm, Ô nhập liệu | Bo góc |
| Chân Panel | Tích Ẩn dòng "Cung cấp bởi CNV CDP" | Hiện dòng này |
Chữ để Tự động thì hệ thống tự chọn trắng hoặc đen cho dễ đọc trên nền đang dùng.

## Khách thấy gì trên Panel

Khách chưa đăng nhập , theo thứ tự cố định:

- Banner với caption và tiêu đề của trạng thái Khách.

- Thẻ mời tham gia: tiêu đề, mô tả, nút Tham gia ngay và link đăng nhập.

- Điểm thưởng (nếu bật): câu giới thiệu và hai dòng Cách kiếm thêm điểm , Cách đổi điểm .

- Hạng thành viên (nếu bật và shop đã cấu hình hạng): các hạng thấp nhất kèm quyền lợi.

Khách đã đăng nhập , các mục theo thứ tự bạn đã sắp:

- Điểm thưởng : số điểm hiện có (lúc chưa lấy được số thì hiện "Đang cập nhật") và các dòng Ưu đãi , Cách kiếm thêm điểm , Cách đổi điểm , Lịch sử hoạt động .

- Hạng thành viên : hạng hiện tại, quyền lợi và thanh tiến độ "Còn … nữa để lên …", hoặc "Bạn đang ở hạng cao nhất."

- Nút Đăng xuất ở cuối.

Điểm, hạng, ưu đãi và lịch sử lấy từ chương trình thành viên của shop. Hạng cấu hình ở Loyalty → Hạng thành viên ; shop chưa có hạng nào thì mục Hạng thành viên tự ẩn.

## Đăng nhập bằng Zalo trong Panel

Cả nút Tham gia ngay lẫn link đăng nhập đều mở màn đăng nhập bằng Zalo:

- Panel hiện mã QR kèm đồng hồ đếm ngược, mã có hiệu lực 5 phút.

- Trên máy tính, khách quét mã bằng Zalo trên điện thoại. Trên điện thoại hoặc máy tính bảng, khách bấm Mở Zalo để xác nhận .

- Quét xong, mã QR hiện chữ Đã quét mã , khách xác nhận trên điện thoại và đồng ý chia sẻ số điện thoại.

- Panel báo "Xin chào {tên}!" và chuyển sang trạng thái thành viên.

Mã hết hạn thì Panel báo Mã QR đã hết hạn , khách bấm Thử lại để lấy mã mới. Đăng nhập được giữ qua các lần tải lại trang, tối đa 24 giờ; sau đó khách quét lại.
Cần Mini App của shop hoặc hồ sơ Đăng nhập Zalo
Website phải chọn Mini App ở ô Zalo Mini App (tuỳ chọn) khi sửa website ( Hành động → Chỉnh sửa ), và Mini App đó phải đang hoạt động. Shop chưa có Mini App riêng thì gửi hồ sơ ở [Tracking - Đăng nhập Zalo](/khach-hang/tracking-dang-nhap-zalo) để khách đăng nhập qua Mini App CNV dùng chung. Chưa có cả hai thì khách thấy "Đăng nhập bằng Zalo hiện đang tắt."

## Đổi điểm lấy ưu đãi

- Mở Ưu đãi Khách đã đăng nhập bấm dòng Ưu đãi trong mục Điểm thưởng. Màn Ưu đãi có hai tab Đổi ưu đãi (mở mặc định) và Ưu đãi của bạn .

- Chọn ưu đãi Mỗi ưu đãi ghi giá N điểm hoặc Miễn phí , hạn dùng và nút Đổi . Không đổi được thì nút ghi lý do: "Cần thêm N điểm", "Đã hết hàng", "Bạn đã đạt giới hạn đổi" hoặc "Chưa thể đổi ưu đãi này".

- Xác nhận Màn xác nhận ghi số điểm còn lại sau khi đổi. Khách bấm Đổi .

- Nhận mã Màn Đổi thành công hiện mã ưu đãi và nút Sao chép mã . Riêng ưu đãi dùng tại cửa hàng, mã nằm ở tab Ưu đãi của bạn và chỉ hiện khi khách bấm Sử dụng .

Tab Ưu đãi của bạn liệt kê những ưu đãi khách đang có và còn dùng được, mỗi ưu đãi có nút Sử dụng hoặc Xem mã . Với ưu đãi dùng tại cửa hàng, Panel hỏi lại trước khi hiện mã vì mã sẽ hết hiệu lực sau khi bấm dùng.

### Ưu đãi nào xuất hiện trong "Đổi ưu đãi"

- Ưu đãi tặng 0 điểm mà shop đã phát cho chính khách đó qua chiến dịch, khách chưa nhận.

- Ưu đãi khách tự nhận : ở Loyalty → Ưu đãi , ưu đãi bật Cho phép tự đổi ưu đãi , bật Hiển thị , đã tới Ngày đăng tải và có gắn Mã khuyến mãi . Mỗi khách nhận một lần.

- Ưu đãi đổi bằng điểm : chiến dịch có giá điểm lớn hơn 0 và đã được phát cho khách.

Chiến dịch phải đang bật, đã tới ngày bắt đầu, còn hạn và còn lượt. Panel chỉ có ưu đãi của chính shop; quà đối tác trong Kho quà và Mạng lưới ưu đãi không hiện ở đây.

### Thông báo khách có thể gặp khi đổi

| Thông báo | Ý nghĩa | Shop cần làm gì |
| --- | --- | --- |
| "Bạn không đủ điểm để đổi ưu đãi này." | Khách thiếu điểm | Không cần làm gì |
| "Bạn đã đổi ưu đãi này đủ số lượt cho phép." | Khách đã dùng hết lượt đổi | Không cần làm gì |
| "Ưu đãi này đã hết mã. Bạn chọn ưu đãi khác nhé." | Kho mã của ưu đãi đã cạn | Nạp thêm mã cho ưu đãi |
| "Ưu đãi này vừa được shop tạm dừng." | Chiến dịch đã tắt | Bật lại nếu muốn tiếp tục |
| "Ưu đãi đã hết mã, điểm của bạn đã bị trừ. Bạn liên hệ shop để được hỗ trợ nhé." | Khách đã bị trừ điểm nhưng không còn mã | Hoàn điểm hoặc gửi mã cho khách, và nạp thêm mã |
| "Đổi ưu đãi không thành công. Điểm của bạn đang được kiểm tra, bạn liên hệ shop nhé." | Chưa rõ điểm đã bị trừ hay chưa | Kiểm tra lịch sử điểm của khách và xử lý |
| "Chưa xác nhận được kết quả. Điểm có thể đã được trừ…" | Mạng chậm, chưa có kết quả | Khách xem tab Ưu đãi của bạn trước khi đổi lại |

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| Bấm Launcher không mở Panel | Panel chưa bật mục nào | Mở màn thiết lập Panel, tích Hiện ở thẻ Mục trong Panel rồi bấm Lưu |
| Khách bấm Tham gia ngay thấy "Đăng nhập bằng Zalo hiện đang tắt." | Website chưa chọn Zalo Mini App và shop chưa gửi hồ sơ Đăng nhập Zalo | Ở trang website, Hành động → Chỉnh sửa, chọn Mini App đang hoạt động; hoặc gửi hồ sơ ở [Tracking - Đăng nhập Zalo](/khach-hang/tracking-dang-nhap-zalo) |
| Không thấy mục Hạng thành viên | Mục đang tắt, hoặc shop chưa cấu hình hạng | Tích Hiện ở thẻ Mục trong Panel; cấu hình hạng ở Loyalty. Bậc thang hạng trong khung Xem trước là dữ liệu mẫu |
| Tab Đổi ưu đãi trống | Không có ưu đãi nào thoả điều kiện ở trên | Kiểm tra cài đặt ưu đãi và chiến dịch phát ưu đãi |
| Khách đã đăng nhập trên website nhưng Panel không có ưu đãi | Website tự báo khách đăng nhập, khách chưa đăng nhập bằng Zalo trong Panel | Khách bấm Đăng nhập bằng Zalo trong Panel để xem ưu đãi và lịch sử |
| Sửa Panel mà website chưa đổi | Trình duyệt khách còn giữ cấu hình cũ | Chờ vài phút, mở website trong tab ẩn danh |

## Bước tiếp theo

- [Tracking - Launcher](/khach-hang/tracking-launcher)

- [Tracking](/khach-hang/tracking)
