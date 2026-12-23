---
title: "Kịch bản bình luận"
source_url: https://docs.cnvcdp.com/facebook/kich-ban-binh-luan
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Kịch bản bình luận

# Kịch bản bình luận

## Trang này để làm gì

Dựng chiến dịch tự xử lý bình luận dưới bài viết của Fanpage: trigger Khách bình luận bài viết cùng bốn hành động Trả lời bình luận , Thích bình luận , Nhắn riêng người bình luận , Ẩn bình luận . Mục tiêu thường gặp là kéo khách từ bài viết đang chạy quảng cáo vào Messenger trước khi đối thủ kịp vào bình luận.
Đường dẫn: Chiến dịch → Tạo mới → ứng dụng Facebook → bấm node trigger, chọn loại Khách bình luận bài viết .

## Luồng điển hình

## Thiết lập trigger

[Image: Bảng thiết lập trigger Khách bình luận bài viết]
Trigger Khách bình luận bài viết. Ảnh chụp thực tế.
- Fanpage - Page đã kết nối và có đủ quyền bình luận.

- Phạm vi bài viết - mọi bài viết của Fanpage, hoặc chỉ các bài đã chọn. Chọn bài trong danh sách 25 bài gần nhất, bài cũ hơn thì dán id.

- Chỉ bình luận có từ khoá - bật để lọc, kèm kiểu so khớp và danh sách từ khoá.

- Nhận cả bình luận trả lời bình luận khác - mặc định chỉ nhận bình luận viết trực tiếp dưới bài.

- Ghi chú - các hành động dùng được sau trigger này.

- Chọn Fanpage Page phải có nhãn "đủ quyền bình luận" ở khối Quyền của token, xem [Kết nối Fanpage](/facebook/ket-noi-fanpage#doc-khoi-quyen-cua-token).

- Chọn phạm vi bài viết
- Mọi bài viết của Fanpage : mọi bình luận mới đều kích hoạt, kể cả bài đăng sau này. Hợp với kịch bản chăm sóc chung.

- Chỉ các bài viết đã chọn : tick bài trong danh sách 25 bài gần nhất. Bấm Mở bài để xem lại bài trên Facebook, Tải lại để cập nhật danh sách. Bài cũ hơn thì dán id bài viết dạng `pageId_123` vào ô bên dưới và bấm Thêm.

- Lọc từ khoá nếu cần Bật Chỉ bình luận có từ khoá , chọn kiểu so khớp (Trùng khớp, Chứa, Bắt đầu bằng), mỗi dòng một từ: `giá`, `đăng ký`, `quan tâm`. Không phân biệt hoa thường. Tắt thì mọi bình luận đều kích hoạt.

- Quyết định có nhận bình luận trả lời không Bật khi muốn bắt cả những người trả lời trong luồng bình luận của người khác. Bình luận do chính Fanpage viết, kể cả bot trả lời, không bao giờ kích hoạt.

- Lưu, thêm hành động, bấm Kích hoạt

## Luật chọn kịch bản bình luận

Mỗi bình luận chỉ chạy một kịch bản:

- Kịch bản nhắm bài viết cụ thể thắng kịch bản phạm vi mọi bài viết .

- Cùng độ cụ thể thì kịch bản được cập nhật gần nhất chạy.

- Bình luận không khớp từ khoá của kịch bản nào, và không có kịch bản không lọc từ khoá, thì không chạy gì.

Hệ thống chặn ngay khi bấm Kích hoạt nếu một kịch bản khác đang chạy trên cùng Page nhắm cùng bài viết, hoặc một trong hai nhắm mọi bài viết. Cách gỡ an toàn: mỗi bài quảng cáo một kịch bản riêng, và chỉ một kịch bản "mọi bài viết" làm lưới hứng chung.

## Bốn hành động bình luận

Cả bốn chỉ dùng được trong chiến dịch bắt đầu bằng trigger Khách bình luận bài viết , và đều đi tiếp bằng port Sau đó .
Ô Action Event chỉ liệt kê hành động dùng được với trigger hiện tại. Sau trigger bình luận không có Gửi tin Messenger và Hỏi và chờ trả lời : khách mới bình luận chứ chưa nhắn tin nên Meta chưa mở cửa sổ 24 giờ, hai node đó sẽ luôn thất bại. Ngược lại, kịch bản Messenger không có bốn hành động bình luận. Kịch bản dựng từ trước mà vi phạm thì bấm Kích hoạt sẽ bị chặn, câu báo chỉ rõ bước nào cần xoá.

### Trả lời bình luận

Fanpage trả lời công khai ngay dưới bình luận của khách.

[Image: Node Trả lời bình luận với nhiều mẫu]
Node Trả lời bình luận. Ảnh chụp thực tế.
- Mẫu trả lời - kèm bộ đếm số mẫu đã có trên tối đa 10.

- Một mẫu - nội dung có chèn dữ liệu bước trước, hiện thành thẻ Tên khách bình luận , Nội dung bình luận . Dấu + ở góc phải để chèn thêm.

- Thêm mẫu - thêm mẫu thứ hai, thứ ba để bot chọn ngẫu nhiên.

- Ghi chú - chỉ dùng sau trigger bình luận, cần quyền quản lý bình luận.

- Nhiều mẫu, chọn ngẫu nhiên: thêm tới 10 mẫu; mỗi lần có bình luận khớp, bot chọn ngẫu nhiên một mẫu để các câu trả lời không giống nhau hàng loạt.

- Chèn dữ liệu bước trước: bấm + để chèn Tên khách bình luận hoặc Nội dung bình luận , ví dụ "Cảm ơn {Tên khách bình luận}, shop đã inbox bạn nhé!"

- Để lại hai trường cho node sau: ID bình luận trả lời và Nội dung đã trả lời .

### Thích bình luận

Không cần cấu hình. Fanpage thích bình luận vừa kích hoạt rồi đi tiếp. Đặt trước node Trả lời để khách thấy phản hồi tự nhiên hơn.

### Nhắn riêng người bình luận

Gửi một tin Messenger cho khách vừa bình luận; chỉ người đó thấy.

[Image: Node Nhắn riêng người bình luận]
Node Nhắn riêng người bình luận. Một khối văn bản kèm hai nút Mở link và Gọi điện. Ảnh chụp thực tế.
- Tin nhắn riêng - soạn như node Gửi tin nhưng tối đa một khối.

- Khối nội dung - văn bản, ảnh, thẻ đều được; không có nút Rẽ nhánh và quick reply.

- Nút bấm - tối đa 3 nút Mở link hoặc Gọi điện cho khối văn bản hay từng thẻ; khối văn bản có nút bị Meta giới hạn 640 ký tự.

- Ghi chú - muốn hỏi đáp tiếp thì mời khách nhắn từ khoá để kịch bản Messenger tiếp quản.

- Meta chỉ cho gửi một tin cho mỗi bình luận, trong vòng 7 ngày , nên node chỉ có một khối và không có nút rẽ nhánh.

- Nút Mở link (đưa khách tới trang bảng giá, đặt hàng) và Gọi điện gắn được vào khối văn bản hoặc thẻ, tối đa 3 nút; khối văn bản có nút bị Meta giới hạn 640 ký tự. Muốn rẽ nhánh theo lựa chọn của khách thì mời khách nhắn từ khoá để kịch bản Messenger tiếp quản.

- Vì vậy mỗi nhánh chỉ đặt được một node Nhắn riêng: nhánh đã có thì ô Action Event không hiện lại hành động này, bấm Kích hoạt cũng bị chặn. Hai nhánh Đúng / Sai của một node Điều kiện thì mỗi nhánh một node vẫn được, vì mỗi bình luận chỉ đi một nhánh.

- Lúc chạy, node tự bỏ qua không gọi Meta khi bình luận đã quá 7 ngày hoặc đã được nhắn riêng ở bước trước; báo cáo ghi rõ lý do.

- Khách trả lời lại thì hội thoại Messenger mở như bình thường; từ đây các kịch bản Messenger tiếp quản theo từ khoá hoặc trả lời mặc định.

- Muốn hỏi đáp hay gửi thêm tin sau đó, hãy mời khách nhắn một từ khoá: "Nhắn GIÁ để shop gửi bảng giá đầy đủ."

### Ẩn bình luận

Không cần cấu hình. Bình luận bị ẩn vẫn hiện bình thường với chính người viết và bạn bè của họ , Facebook không gửi thông báo nào nên khách không biết mình bị ẩn. Người khác vào xem bài thì không còn thấy. Số bình luận của bài vẫn đếm như cũ. Quản trị viên Fanpage bỏ ẩn được bất cứ lúc nào trên Facebook.
Dùng cho: bình luận tiêu cực theo từ khoá, bình luận spam, bình luận để lộ số điện thoại khách (ẩn rồi nhắn riêng để bảo vệ khách khỏi đối thủ).

## Thứ tự node gợi ý

| Mục tiêu | Chuỗi node |
| --- | --- |
| Kéo khách vào Messenger | Trigger → Thích → Trả lời bình luận → Nhắn riêng |
| Trả lời theo nội dung | Trigger → Điều kiện theo Nội dung bình luận → mỗi nhánh một node Trả lời với mẫu riêng |
| Xử lý bình luận tiêu cực | Trigger với từ khoá tiêu cực → Ẩn bình luận → Nhắn riêng xin lỗi và hỗ trợ |
| Bảo vệ khách để lộ số | Trigger → Ẩn bình luận → Nhắn riêng "Shop đã nhận số, sẽ gọi lại" |

## Dữ liệu trigger mang theo

| Trường | Nội dung |
| --- | --- |
| Nội dung bình luận | Chữ khách viết |
| Tên khách bình luận | Tên hiển thị trên Facebook |
| ID bình luận | Mã bình luận |
| ID bài viết | Mã bài viết khách bình luận |
| ID bình luận cha | Có khi khách trả lời một bình luận khác |
| ID người bình luận | Mã khách đối với Page |
| ID Fanpage | Mã Page |

## Kiểm tra kịch bản

Bình luận thử bằng tài khoản Facebook cá nhân , không phải bằng tư cách Page: bình luận của Page bị bỏ qua để bot trả lời không tự kích hoạt vòng lặp. Sau khi bình luận, mở tab Số liệu của Fanpage để thấy số bình luận nhận, đã trả lời, đã thích, nhắn riêng tăng lên.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Bình luận thử mà trigger im lặng | Bình luận bằng tư cách Page; bài không trong phạm vi; không khớp từ khoá; token thiếu quyền bình luận | Dùng tài khoản cá nhân; kiểm tra phạm vi và từ khoá; xem Quyền của token |
| Node Trả lời / Thích / Ẩn thất bại | Token thiếu quyền "Trả lời, thích, ẩn bình luận" | Quản lý kết nối → Kết nối lại bằng tài khoản quản trị Page |
| Nhắn riêng thất bại, báo cáo ghi "Bình luận đã quá 7 ngày" | Node chạy khi bình luận đã hơn 7 ngày, thường do node Trì hoãn dài đặt trước | Bỏ hoặc rút ngắn Trì hoãn trước Nhắn riêng |
| Nhắn riêng thất bại, báo cáo ghi "đã được nhắn riêng ở bước N" hoặc lỗi Meta (#10900) Activity already replied to | Bình luận đó đã nhận một tin nhắn riêng rồi: node trước trong cùng nhánh, kịch bản chạy từ trước khi có luật chặn, hoặc nhân viên đã trả lời riêng trên Facebook | Giữ một node Nhắn riêng cho mỗi nhánh; muốn gửi thêm thì mời khách nhắn từ khoá |
| Bấm Kích hoạt báo "Bước N: ... không dùng được sau trigger Khách bình luận bài viết" | Kịch bản có node Gửi tin Messenger hoặc Hỏi và chờ trả lời sau trigger bình luận | Xoá node đó, thay bằng Nhắn riêng và mời khách nhắn từ khoá |
| Node Gửi tin / Hỏi và chờ trả lời sau trigger bình luận thất bại "Ngoài 24h messaging window" | Kịch bản chạy từ trước khi có luật chặn; khách chưa nhắn tin nên không có cửa sổ 24 giờ | Dừng kịch bản, xoá node đó, Kích hoạt lại |
| Không thấy bài viết cần chọn | Bài cũ hơn 25 bài gần nhất | Dán id bài viết dạng pageId_123 |
| Bấm Kích hoạt hiện popup tranh chấp | Kịch bản khác nhắm cùng bài, hoặc nhắm mọi bài viết | Tạm dừng kịch bản kia, hoặc thu hẹp phạm vi |
| Kịch bản bài cụ thể không chạy, kịch bản mọi bài chạy thay | Không xảy ra với luật hiện tại; nếu gặp, kiểm tra kịch bản bài cụ thể có đang chạy không | Mở kịch bản, bấm Kích hoạt |

## Bước tiếp theo

- [Kịch bản mẫu: săn khách từ bình luận bài quảng cáo](/facebook/vi-du-kich-ban#san-khach-tu-binh-luan-bai-quang-cao)

- [Khách Facebook và số liệu](/facebook/khach-va-so-lieu)
