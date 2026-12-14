---
title: "Sự kiện tồn đọng & lượt sự kiện"
source_url: https://docs.cnvcdp.com/khach-hang/su-kien-ton-dong
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Sự kiện tồn đọng & lượt sự kiện

# Sự kiện tồn đọng & lượt sự kiện

## Trang này để làm gì

Giải thích lượt sự kiện của gói được tính thế nào, chuyện gì xảy ra khi hết lượt, và cách xử lý các sự kiện tồn đọng - những sự kiện lẽ ra làm đổi thành viên segment nhưng chưa được xử lý vì đã hết lượt trong kỳ.
Đường dẫn: Khách hàng → Sự kiện tồn đọng (`/segment/deferred-trigger-event`)
Mục này có từ gói Enterprise, và cần quyền Danh sách sự kiện tồn đọng - xem [Phân quyền](/cai-dat/phan-quyen).

## Một sự kiện đi đâu

Một sự kiện ghi lại ai làm việc gì vào lúc nào , ví dụ khách mở Mini App lúc 14:02. Mỗi sự kiện được chấm vào các segment để biết khách có vào hay rời tệp nào không. Lần chấm nào làm khách vào hoặc rời một tệp thì được ghi vào [Nhật ký](/khach-hang/dong-su-kien) và tốn một lượt sự kiện.

Gói hết hạn thì sự kiện bị bỏ luôn
Sơ đồ trên chỉ đúng khi gói còn hạn. Gói đã hết hạn thì segment ngừng cập nhật, và sự kiện trong thời gian đó không vào Sự kiện tồn đọng - chúng bị bỏ qua, gia hạn rồi cũng không chấm lại được.

## Lượt sự kiện được tính thế nào

Chân menu con của module Khách hàng hiển thị Lượt sự kiện - số lượt đã dùng trên hạn mức của gói, kèm ngày reset. Thanh chuyển màu cam khi dùng tới 80% và đỏ khi tới 95%. Lượt sự kiện reset vào đầu mỗi tháng.

| Gói | Lượt sự kiện mỗi tháng |
| --- | --- |
| Enterprise | 50.000 |
| Priority, Ultimate | 400.000 |
| Premium | 500.000 |
Mỗi lần một khách vào hoặc rời một segment tính 1 lượt. Một sự kiện làm khách vào 3 segment là 3 lượt; một sự kiện không làm ai vào hay rời tệp nào thì không tốn lượt. Những việc sau không tốn lượt:

- Cập nhật thông tin của khách đã có trong segment

- Lượt quét đầu khi kích hoạt, và thử lại lượt quét

- Lần rà hằng ngày của điều kiện theo khoảng thời gian

- Đồng bộ Ads Audience

Khi chạm trần, sự kiện mới không bị mất ngay mà chuyển sang Sự kiện tồn đọng : các tệp ngừng cập nhật thành viên, kéo theo chiến dịch dùng tệp làm trigger không chạy cho những khách đó. Nếu doanh nghiệp có lượng giao dịch lớn, hãy theo dõi con số này để nâng gói trước khi chạm trần.

## Trang Sự kiện tồn đọng

Sự kiện chỉ tồn lại đây khi hết lượt sự kiện trong kỳ ; còn lượt thì trang ghi Không có sự kiện nào chưa xử lý . Có lượt trở lại thì sự kiện tồn đọng vẫn nằm đó, không tự chạy lại: phải bấm Xử lý ngay , vì chạy lại sẽ tốn lượt của kỳ.

[Image: Trang Sự kiện tồn đọng có sự kiện chưa được xử lý]
Trang Sự kiện tồn đọng. Ảnh chụp thực tế, tên khách là dữ liệu minh hoạ.
- Ba thẻ số - xem bảng bên dưới.

- Dải thông báo - đổi theo tình trạng, kèm nút việc cần làm.

- Bộ lọc - Loại sự kiện, Sự kiện.

- N tệp bị ảnh hưởng - các tệp chưa cập nhật vì sự kiện này.

Khi có sự kiện tồn đọng, đầu trang có ba thẻ số:

| Thẻ | Ý nghĩa |
| --- | --- |
| Sự kiện tồn đọng | Số sự kiện chưa được chấm vào segment nào. Khi đang chạy lại, thẻ đổi thành Sự kiện đang chạy lại |
| Khách hàng ảnh hưởng | Số khách có sự kiện chưa được xử lý, kèm số sự kiện trung bình mỗi khách. Sự kiện của họ chưa được tính vào hay ra khỏi tệp, nên tệp có thể đang thừa hoặc thiếu thành viên |
| Còn lại trước hạn xoá | Số ngày trước khi các sự kiện này bị xoá hẳn, kèm ngày xoá - xem [Hạn xoá](#han-xoa) |
Bên dưới là dải thông báo, đổi theo tình trạng:

| Tình trạng | Thông báo | Nên làm gì |
| --- | --- | --- |
| Vẫn đang hết lượt | Sự kiện chưa được xử lý do đã đạt giới hạn lượt sự kiện. | Bấm Nâng cấp gói để mở bảng gói. Hoặc chờ hạn mức reset - dải thông báo ghi rõ ngày reset có kịp trước hạn xoá hay không; nếu không kịp thì đừng chờ |
| Đã có lượt trở lại | Còn sự kiện tồn đọng chưa được xử lý. | Bấm Xử lý ngay - xem [Chạy lại sự kiện tồn đọng](#chay-lai) |
| Đang chạy lại | Bạn có một yêu cầu chạy lại sự kiện đang xử lý. kèm số sự kiện, thời điểm và người tạo | Chờ xử lý xong rồi bấm Tải lại; tiến độ xem ở tab Lịch sử. Trong lúc này danh sách sự kiện tạm ẩn |
Danh sách Sự kiện gần nhất hiện 20 sự kiện mới nhất đang tồn đọng: từng sự kiện là gì, thuộc loại nào ( Sự kiện hành vi , Sự kiện thuộc tính hoặc Xoá ), của khách nào và lúc nào. Lọc được theo Loại sự kiện và Sự kiện ; bộ lọc chỉ lọc trong 20 dòng đang hiện.
Sự kiện hành vi có nhãn N tệp bị ảnh hưởng - rê chuột để xem tên các tệp chưa cập nhật thành viên vì sự kiện đó, bấm vào rồi chọn một tệp để mở.

## Chạy lại sự kiện tồn đọng

- Bấm Xử lý ngay Nút chỉ hiện khi đã có lượt trở lại, và với tài khoản có quyền Chạy lại sự kiện tồn đọng .

- Xác nhận Hộp Chạy lại sự kiện tồn đọng nhắc rằng mỗi lần khách vào hoặc rời tệp phát sinh từ việc chạy lại sẽ tính vào lượt sự kiện của kỳ này. Bấm Xác nhận .

- Chờ yêu cầu chạy xong Hệ thống báo Tạo yêu cầu xử lý thành công! và dải thông báo chuyển sang trạng thái đang chạy lại. Theo dõi ở tab Lịch sử , xong thì bấm Tải lại .

Mỗi lúc chỉ có một yêu cầu chạy lại. Đang có yêu cầu chờ xử lý thì hệ thống không tạo thêm.
Chạy lại có thể hết lượt lần nữa
Chạy lại một lượng sự kiện lớn có thể tiêu hết số lượt vừa có. Khi đó yêu cầu vẫn ở trạng thái đang chạy lại, các sự kiện chưa tới lượt nằm chờ, và tự chạy tiếp khi có lượt trở lại, ví dụ sang kỳ mới hoặc sau khi nâng gói; không cần bấm Xử lý ngay lần nữa. Sự kiện chờ quá [hạn xoá](#han-xoa) vẫn bị xoá. Nhiều sự kiện tồn đọng thì nên nâng gói trước khi bấm Xử lý ngay.

## Tab Lịch sử

Tab Lịch sử liệt kê các lần yêu cầu chạy lại sự kiện tồn đọng, cần quyền Lịch sử yêu cầu chạy lại sự kiện tồn đọng .

[Image: Tab Lịch sử yêu cầu chạy lại sự kiện tồn đọng]
Tab Lịch sử. Ảnh chụp thực tế.
- Số lượng sự kiện của yêu cầu.

- Trạng thái - Chờ xử lý, Đang xử lý, Thành công, Thất bại.

- Chạy lại - chỉ bấm được ở yêu cầu Thất bại.

Các cột gồm Mã , Ngày tạo , Người tạo , Số lượng sự kiện và Trạng thái . Cột Ngày hoàn thành ẩn sẵn, bật ở biểu tượng con mắt góc phải bảng. Lọc được theo trạng thái, người tạo và ngày. Bấm Chạy lại ở yêu cầu Thất bại sẽ tạo một yêu cầu mới, qua cùng hộp xác nhận như nút Xử lý ngay.

## Hạn xoá

Sự kiện quá hạn bị xoá hẳn
Sự kiện tồn đọng của một tháng bị xoá vào ngày 15 của tháng kế tiếp . Sau đó chúng không bao giờ được chấm vào segment nữa: khách lẽ ra vào tệp sẽ không vào, chiến dịch dùng tệp đó làm trigger cũng không chạy cho họ.
Lượt sự kiện reset vào đầu tháng, nên thường bạn có khoảng hai tuần đầu tháng để bấm Xử lý ngay cho sự kiện của tháng trước. Thẻ Còn lại trước hạn xoá ghi rõ ngày xoá.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| Khách vừa mua mà không vào tệp "Khách đã mua" | Hết lượt sự kiện, sự kiện đang tồn đọng | Nâng gói, hoặc bấm Xử lý ngay khi đã có lượt |
| Các tệp ngừng nhận khách mới dù khách vẫn hoạt động | Đã hết lượt sự kiện trong kỳ | Xem thanh Lượt sự kiện ở chân menu; nâng gói hoặc chờ reset |
| Không thấy nút Xử lý ngay | Vẫn đang hết lượt, đang có yêu cầu chạy lại, hoặc tài khoản không có quyền chạy lại | Nâng gói hoặc chờ reset; chờ yêu cầu đang chạy xong; nhờ quản trị viên cấp quyền |
| Đã có lượt nhưng sự kiện tồn đọng vẫn còn | Sự kiện tồn đọng không tự chạy lại | Bấm Xử lý ngay trước hạn xoá |
| Gói hết hạn một thời gian, gia hạn rồi mà tệp vẫn thiếu khách | Sự kiện trong thời gian gói hết hạn bị bỏ, không vào tồn đọng | Các khách đó sẽ vào tệp khi có sự kiện mới, hoặc nhân bản segment để quét lại từ đầu |

## Bước tiếp theo

- [Nhật ký](/khach-hang/dong-su-kien) - khách vào, rời segment vì sự kiện gì

- [Gói dịch vụ và hạn mức](/cai-dat/he-thong)

- [Segment - Phân nhóm khách hàng](/khach-hang/segment)
