---
title: "Trigger Khách hàng, Đơn hàng, Lead"
source_url: https://docs.cnvcdp.com/chien-dich/trigger/du-lieu-goc
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Trigger Khách hàng, Đơn hàng, Lead

# Trigger Khách hàng, Đơn hàng, Lead

## Trang này để làm gì

Hướng dẫn từng loại trigger của ba ứng dụng nhóm Core data : Khách hàng , Đơn hàng và Lead . Ba ứng dụng có cùng năm loại trigger, chỉ khác dữ liệu chảy trong luồng. Phần dùng chung (panel, điều kiện, lịch định kỳ) xem ở [Trigger - phần dùng chung](/chien-dich/trigger/phan-chung).

## Chọn ứng dụng nào

| Ứng dụng | Dữ liệu trong luồng là | Chọn khi |
| --- | --- | --- |
| Khách hàng | Hồ sơ khách đã kích hoạt số điện thoại | Chăm sóc theo hồ sơ khách: chào mừng, chúc mừng lên hạng, nhắc sinh nhật |
| Đơn hàng | Đơn hàng, kèm thông tin khách đặt | Sự kiện khởi động là đơn: cảm ơn sau mua, báo giao hàng, nhắc thanh toán |
| Lead | Người dùng đã vào Mini App, quan tâm hoặc tương tác Zalo OA nhưng chưa kích hoạt số điện thoại | Chăm sóc người mới quan tâm, mời họ kích hoạt để thành khách hàng |
Khách hàng hay Lead?
Một người quan tâm OA hoặc mở Mini App mà chưa để lại số điện thoại là Lead . Khi họ kích hoạt số điện thoại, họ thành Khách hàng . Muốn chạy cho cả hai nhóm một lượt, dùng trigger [Hàng loạt](/chien-dich/trigger/cong-cu-dac-biet#hang-loat) với đối tượng Tất cả đối tượng .

## Năm loại trigger

| Loại trigger | Khách hàng | Đơn hàng | Lead | Chạy khi |
| --- | --- | --- | --- | --- |
| Một lần với tất cả | Một lần với tất cả khách hàng | Một lần với tất cả đơn hàng | Một lần với tất cả lead | Một lượt lúc kích hoạt, cho mọi bản ghi thoả điều kiện, rồi tự kết thúc |
| Định kỳ | Định kỳ | Định kỳ | Định kỳ | Lặp lại theo lịch |
| Thêm mới | Khi khách hàng được thêm mới | Khi đơn hàng được thêm mới | Khi lead được thêm mới | Mỗi lần có bản ghi mới |
| Cập nhật | Khi khách hàng được cập nhật | Khi đơn hàng được cập nhật | Khi lead được cập nhật | Mỗi lần một trường bạn chọn thay đổi |
| Thêm mới hoặc cập nhật | Khi có khách hàng được thêm mới hoặc cập nhật | Khi có đơn hàng được thêm mới hoặc cập nhật | Khi có lead được thêm mới hoặc cập nhật | Cả hai trường hợp trên |
Cả năm loại đều mang nhãn 0 token .

## Một lần với tất cả

Form chỉ có khối + Thêm điều kiện , không bắt buộc. Để trống thì chiến dịch chạy cho toàn bộ khách hàng / đơn hàng / lead hiện có; thêm điều kiện để thu hẹp, ví dụ Hạng thành viên là Vàng . Cách đặt điều kiện xem [Lọc dữ liệu đầu vào](/chien-dich/trigger/phan-chung#dieu-kien).
Sau khi lưu, node trigger đếm trước số bản ghi khớp ( Có N khách hàng phù hợp ). Lúc bấm Kích hoạt, hộp xác nhận nhắc: chiến dịch loại này không có thời gian kết thúc, tự kết thúc sau khi xử lý xong toàn bộ dữ liệu .
Khách thêm sau lúc kích hoạt không được chạy
Trigger Một lần chỉ quét những bản ghi có tại thời điểm chạy. Cần phủ cả khách cũ lẫn khách mới về sau thì dựng hai chiến dịch: một cái Một lần với tất cả cho tệp cũ, một cái Khi được thêm mới cho khách sau này.

## Định kỳ

Đặt lịch lặp lại rồi thêm điều kiện nếu cần. Mỗi lần đến lịch, chiến dịch chạy cho các bản ghi thoả điều kiện lúc đó. Cách đặt lịch xem [Lịch chạy định kỳ](/chien-dich/trigger/phan-chung#dinh-ky).
Ví dụ: Khách hàng → Định kỳ , mỗi 1 Tuần vào Thứ 2 lúc 09:00, điều kiện Hạng thành viên là Vàng → mỗi sáng thứ 2 gửi ưu đãi tuần cho khách hạng Vàng, kể cả khách mới lên hạng trong tuần.

## Khi được thêm mới

Form có khối Chọn trường bắt buộc cần có dữ liệu khi thêm mới : một danh sách nút chọn, chọn đúng một trường. Chỉ bản ghi mới có dữ liệu ở trường đó mới vào chiến dịch; bản ghi để trống trường đó bị bỏ qua. Bên dưới là + Thêm điều kiện , tiêu đề khối là Dữ liệu thêm mới cần thỏa điều kiện .
Hướng dẫn từng bước với ví dụ chào mừng khách mới, kèm bảng gợi ý chọn trường bắt buộc, xem [Bước 2 - Thiết lập Trigger](/chien-dich/buoc-2-trigger).

## Khi được cập nhật

[Image: Form trigger Khi khách hàng được cập nhật với các ô tích chọn trường]
Trigger Khi khách hàng được cập nhật. Ví dụ đang chọn hai trường Tên khách hàng và Điểm.
- Chọn trường có dữ liệu thay đổi - kèm dòng nhắc: Chiến dịch sẽ chạy khi có dữ liệu thay đổi ở bất kỳ trường nào được chọn .

- Chọn tất cả / Bỏ chọn - tích hoặc bỏ tích toàn bộ danh sách một lần.

- Ô tích từng trường - chọn được nhiều trường, bắt buộc ít nhất một. Thiếu thì báo Bắt buộc và không lưu được.

Chiến dịch chỉ chạy khi một trong các trường đã tích thay đổi giá trị . Hồ sơ bị sửa ở trường khác thì không chạy. Bên dưới vẫn có + Thêm điều kiện để lọc thêm, ví dụ Hạng thành viên là Vàng - chạy khi điểm đổi và khách đang ở hạng Vàng.
Tích càng ít càng chắc
Hồ sơ khách và đơn hàng được cập nhật rất thường xuyên: đồng bộ từ POS, tích điểm, đổi trạng thái. Bấm Chọn tất cả gần như chắc chắn khiến chiến dịch chạy lặp lại nhiều lần trên cùng một khách. Chỉ tích trường thật sự là sự kiện bạn muốn bắt, ví dụ Hạng thành viên cho chiến dịch chúc mừng lên hạng.

## Khi được thêm mới hoặc cập nhật

Form giống loại cập nhật , chỉ khác tiêu đề: Chọn trường có dữ liệu thêm mới hoặc thay đổi , dòng nhắc Chiến dịch sẽ chạy khi có dữ liệu thêm mới hoặc thay đổi ở bất kỳ trường nào được chọn . Bản ghi mới có dữ liệu ở trường đã tích, hoặc bản ghi cũ đổi giá trị ở trường đó, đều kích hoạt chiến dịch.
Dùng khi bạn cần đồng bộ dữ liệu sang hệ thống khác: mọi thay đổi ở các trường quan trọng đều được đẩy đi, không phân biệt mới hay cũ.

## Ví dụ theo ứng dụng

| Tôi muốn… | Ứng dụng → Loại trigger | Cấu hình gợi ý |
| --- | --- | --- |
| Chào mừng khách mới | Khách hàng → Khi khách hàng được thêm mới | Trường bắt buộc: Zalo ID by OA nếu gửi tin OA |
| Chúc mừng khách lên hạng | Khách hàng → Khi khách hàng được cập nhật | Tích Hạng thành viên |
| Gửi tri ân một lần cho khách hạng Vàng | Khách hàng → Một lần với tất cả khách hàng | Điều kiện Hạng thành viên là Vàng |
| Cảm ơn ngay sau khi khách đặt đơn | Đơn hàng → Khi đơn hàng được thêm mới | Trường bắt buộc: trường mà bước gửi tin cần, thường là số điện thoại khách |
| Báo khách khi đơn đổi trạng thái | Đơn hàng → Khi đơn hàng được cập nhật | Tích trường trạng thái đơn, thêm điều kiện trạng thái là giá trị cần báo |
| Rà đơn chưa thanh toán mỗi sáng | Đơn hàng → Định kỳ | Mỗi 1 Ngày lúc 08:00, điều kiện trạng thái thanh toán |
| Chào người mới quan tâm OA, mời kích hoạt | Lead → Khi lead được thêm mới | Kèm tin mời kích hoạt số điện thoại |

## Hóa đơn và Phiếu trả hàng

Một số cửa hàng thấy thêm hai ứng dụng trong nhóm Core data: Hóa đơn (hoá đơn điện tử) và Phiếu trả hàng . Cả hai đang thí điểm , chỉ hiện với cửa hàng được CNV mở. Mỗi ứng dụng có ba loại trigger tự động, cấu hình giống mục [Thêm mới](#them-moi), [Cập nhật](#cap-nhat) và [Thêm mới hoặc cập nhật](#them-moi-hoac-cap-nhat) ở trên:

- Hóa đơn : Khi hóa đơn được thêm mới · Khi hóa đơn được cập nhật · Khi có hóa đơn được thêm mới hoặc cập nhật.

- Phiếu trả hàng : Khi phiếu trả hàng được tạo · Khi phiếu trả hàng được cập nhật (xác nhận trả hàng, hoàn tiền, huỷ) · Khi có phiếu trả hàng được tạo hoặc cập nhật.

Hai ứng dụng này không có trigger Một lần và Định kỳ .

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Không lưu được trigger cập nhật, báo Bắt buộc | Chưa tích trường nào | Tích ít nhất một trường |
| Chiến dịch cập nhật chạy lặp nhiều lần trên một khách | Tích quá nhiều trường, hồ sơ bị đồng bộ liên tục | Bỏ tích, chỉ giữ trường là sự kiện thật |
| Trigger Một lần chạy ít hơn mong đợi | Điều kiện quá hẹp, hoặc khách được thêm sau lúc chạy | Xem số phù hợp trên node trước khi kích hoạt |
| Không đổi được loại trigger | Trigger đã lưu thì loại bị khoá | Xem [Những gì khoá lại sau khi lưu](/chien-dich/trigger/phan-chung#khoa-sau-khi-luu) |

## Bước tiếp theo

- [Trigger Data Hub](/chien-dich/trigger/data-hub) - cùng năm loại trigger nhưng trên bảng dữ liệu tuỳ biến.

- [Thư viện Trigger](/chien-dich/thu-vien-trigger) - toàn bộ ứng dụng và loại trigger.
