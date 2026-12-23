# Kiểm kê 20 ảnh tham khảo Mini App

Nguồn: 20 ảnh người dùng đính kèm trong chat, được đánh số `Image #1`–`Image #20`. Ghi chú này chỉ mô tả điều nhìn thấy; ảnh gốc không được đưa vào repo vì có thông tin cá nhân. Tên thương hiệu, tên người và số điện thoại trong ảnh không được sao chép vào tài liệu.

**Ảnh bổ sung — đăng ký thành viên (gửi sau bộ 20 ảnh):** Trang Cá nhân ở trạng thái Guest hiển thị mục **Đăng ký thành viên**. Một bảng quyền Zalo phủ lên trang, xin tên/ảnh đại diện và số điện thoại liên kết Zalo, có nút **Từ chối** và **Cho phép**. Đây là ảnh của luồng đăng ký, không thay thế ảnh #1 của bộ 20 ảnh ban đầu.

**Ba ảnh bổ sung — hạng thành viên (đánh số #1–#3 trong lượt gửi sau):** Ảnh #1 khoanh lối vào hạng và điểm ở trang Cá nhân. Ảnh #2–#3 cho thấy trang **Hạng thành viên** với thẻ hạng hiện tại, điểm hiện có, tiến độ và số điểm còn thiếu để lên hạng, lối vào lịch sử điểm/ưu đãi, danh sách hạng ngang và quyền lợi thay đổi theo hạng đang chọn. Tên hạng và tỷ lệ quy đổi trong ảnh chỉ là dữ liệu tham khảo cho khách hàng mẫu; mô hình thường có bốn hạng **Đồng, Bạc, Vàng, Kim Cương**. Chủ dự án xác nhận Builder cho phép cấu hình số hạng, tên, ngưỡng điểm và quyền lợi theo từng khách hàng.

**Năm ảnh bổ sung — voucher (đánh số #1–#5 trong lượt gửi sau):** Ảnh #1–#2 cho thấy thẻ voucher trong danh sách ưu đãi, gồm loại nhận miễn phí với giá **0 điểm** và loại cần đổi điểm. Ảnh #3 là bảng xác nhận đổi voucher, hiển thị điểm hiện có, điểm cần đổi và điểm còn lại. Ảnh #4 là tab **Ưu đãi của tôi** sau khi nhận, có nút mở mã QR. Ảnh #5 là trang chi tiết mã QR voucher kèm mã chữ để xuất trình tại quầy. Đây là mẫu bố cục và luồng, không phải nhận diện thương hiệu cho mọi khách hàng. Chủ dự án xác nhận khi bấm mục mã ưu đãi ở thanh toán, Mini App chỉ hiển thị voucher **online đủ điều kiện** trong **Ưu đãi của tôi**; voucher offline được mở bằng QR tại cửa hàng.

| Ảnh | Màn hình/trạng thái theo chú thích | Thành phần nhìn thấy | Hành động nhìn thấy hoặc được gợi ra |
| --- | --- | --- | --- |
| #1 | Trang chủ khách vãng lai | Lời chào Guest, banner, lưới lối tắt/danh mục, thẻ kêu gọi quan tâm OA, thanh điều hướng dưới | Mở danh mục/tin tức/cá nhân, quan tâm OA; chưa thấy điểm hội viên |
| #2 | Lời mời quan tâm OA | Bottom sheet phủ trên trang chủ, thông tin OA, nút “Để sau” và “Quan tâm” | Bỏ qua hoặc xác nhận quan tâm OA |
| #3 | Được chú thích là đăng ký thành viên | Ảnh nhìn thấy gần như trùng #2: bottom sheet quan tâm OA với cùng hai nút | **Không thấy biểu mẫu đăng ký thành viên** trong ảnh này; cần xác nhận ảnh hoặc bước còn thiếu |
| #4 | Trang chủ sau đăng ký | Lời chào có tên, số điểm, hạng thành viên, lưới lối tắt/danh mục, banner, thanh điều hướng | Xem hạng/điểm, mở các lối tắt |
| #5 | Trang chủ thành viên, vùng nội dung phía dưới | Banner, hàng sản phẩm gợi ý, tin/blog; header vẫn có hạng và điểm | Mở sản phẩm hoặc tin từ trang chủ |
| #6 | Danh mục sản phẩm | Tìm kiếm, danh mục ngang, bộ lọc/danh mục phụ bên trái, lưới sản phẩm với ảnh, giá, giá gạch và nút thêm | Chọn danh mục, tìm sản phẩm, mở chi tiết hoặc thêm vào giỏ |
| #7 | Tin tức | Tìm kiếm, tab chủ đề, danh sách bài viết dạng thẻ với ảnh và thông tin thời gian/lượt xem | Lọc chủ đề, tìm hoặc mở bài viết; ảnh chưa cho thấy trang chi tiết tin |
| #8 | Chi tiết sản phẩm | Ảnh lớn có chỉ số bộ ảnh, tên, giá/giá gạch, nội dung chi tiết, khu vực CTA cố định | Chia sẻ, mở chat, thêm vào giỏ, mua ngay |
| #9 | Sheet thêm vào giỏ | Sheet sản phẩm có ảnh, giá, tồn kho, bộ đếm số lượng và nút xác nhận | Tăng/giảm số lượng, xác nhận thêm vào giỏ |
| #10 | Giỏ hàng | Sheet giỏ hàng trên danh mục, checkbox từng sản phẩm/chọn tất cả, tăng giảm số lượng, xóa, tổng tiền, CTA thanh toán | Chọn hàng để thanh toán, chỉnh số lượng, xóa; tổng đang là 0 dù có sản phẩm vì checkbox chưa chọn |
| #11 | Cá nhân/tài khoản, vùng trên | Thông tin hội viên, hạng và điểm, ưu đãi, sửa thông tin, nhóm trạng thái đơn, lịch sử điểm, sổ địa chỉ, mã QR | Đi tới ưu đãi, đơn hàng, lịch sử điểm, sổ địa chỉ |
| #12 | Ưu đãi | Tab “Tất cả”/“Ưu đãi của tôi”, lọc và sắp xếp, vùng danh sách hiện trống | Chuyển tab, lọc/sắp xếp; chưa thấy thẻ ưu đãi có dữ liệu |
| #13 | Lịch sử tích điểm | Header và vùng nội dung trống | Chưa thấy giao dịch điểm, bộ lọc hoặc trạng thái rỗng có thông điệp |
| #14 | Sổ địa chỉ rỗng | Minh họa trạng thái rỗng, lời nhắc và nút thêm địa chỉ | Thêm địa chỉ mới |
| #15 | Sheet thêm địa chỉ | Họ tên, điện thoại, tỉnh/huyện/phường, địa chỉ cụ thể, tùy chọn mặc định, nút thêm | Nhập và lưu địa chỉ giao hàng; các trường có dấu * là bắt buộc |
| #16 | Sổ địa chỉ có dữ liệu | Một thẻ địa chỉ mặc định và lối thêm địa chỉ | Chọn/xem địa chỉ hoặc thêm địa chỉ khác |
| #17 | Cá nhân/tài khoản, vùng dưới | Nhóm trạng thái đơn, lịch sử điểm, sổ địa chỉ và mã QR hội viên với nút tải/chia sẻ | Mở trạng thái đơn, điểm, địa chỉ, tải/chia sẻ QR |
| #18 | Thanh toán, vùng trên | Địa chỉ nhận hàng, sản phẩm đã chọn, ghi chú, mã ưu đãi, tạm tính/giảm giá/phí vận chuyển/tổng | Đổi địa chỉ, nhập ghi chú, áp mã, đặt hàng |
| #19 | Thanh toán, vùng dưới | Phương thức thanh toán, tổng tiền và CTA đặt hàng | Chọn phương thức, đặt hàng |
| #20 | Chọn phương thức thanh toán | Bottom sheet với hai lựa chọn: trả khi nhận hàng và chuyển khoản ngân hàng | Chọn phương thức; ảnh chưa thể hiện kết quả sau đặt hàng |

## Các luồng có bằng chứng từ ảnh

1. **Khách vãng lai → quan tâm OA hoặc để sau → đăng ký thành viên:** Chủ dự án xác nhận quan tâm OA và đăng ký thành viên là hai thao tác tách bạch; bấm **Để sau** ở lời mời OA vẫn được đăng ký. Bấm chữ **Guest** ở góc trên bên trái trang chủ để bắt đầu đăng ký. Ảnh bổ sung về đăng ký cho thấy trang Cá nhân ở trạng thái Guest có mục **Đăng ký thành viên** và bảng xin quyền nhận tên, ảnh đại diện, số điện thoại từ Zalo, với hai lựa chọn **Từ chối** và **Cho phép**. Bấm **Cho phép** là hoàn tất đăng ký và chuyển sang trang chủ thành viên #4–#5, không có biểu mẫu tiếp theo. Ảnh #3 trong bộ đầu gần như trùng #2.
2. **Khám phá và thêm sản phẩm:** #1/#5 → #6 → #8 → #9 → #10. Ảnh #10 thể hiện lựa chọn sản phẩm trong giỏ; việc tổng bằng 0 khi chưa chọn là quan sát, còn quy tắc tính tổng cần được xác nhận. Chủ dự án xác nhận Guest được chọn hàng nhưng khi bấm **Thanh toán** phải đi qua màn đăng ký thành viên và cho phép truy cập số điện thoại Zalo trước khi có thể đặt hàng. Nếu Guest bấm **Từ chối**, giỏ hàng vẫn được giữ nguyên nhưng không thể đặt hàng.
3. **Địa chỉ và thanh toán:** #11 → #14 → #15 → #16 → #18 → #19 → #20. Thứ tự chính xác giữa thêm địa chỉ và giỏ hàng chưa được ảnh xác nhận. Chủ dự án xác nhận sau khi bấm **Đặt hàng** phải hiện xác nhận đặt hàng thành công, rồi cho xem đơn tại **Cá nhân → Đơn hàng**. Đơn chuyển khoản bắt đầu ở **Chờ thanh toán**; đơn thanh toán khi nhận hàng bắt đầu ở **Đang xử lý**. Các trạng thái tiếp theo là **Đang xử lý → Đang giao → Đã giao**, sau đó khách có thể **Đánh giá**; ảnh kết quả chưa được cung cấp. Bản HTML có bảng điều khiển demo để người trình bày chủ động xác nhận chuyển khoản thành công và chuyển các trạng thái đơn. Địa chỉ giao hàng mẫu **1014 Phạm Văn Đồng, phường Thủ Đức, TP.HCM** có phí vận chuyển **30.000đ**; khách có thể thêm/chọn địa chỉ khác qua Sổ địa chỉ, khi đó phí vận chuyển là **40.000đ**.
4. **Hội viên/tài khoản:** #4/#5 → #11/#17 → trang **Hạng thành viên** (ba ảnh bổ sung) hoặc #12 hoặc #13 hoặc #14. Trang hạng có danh sách hạng, quyền lợi từng hạng, điểm hiện có và tiến độ lên hạng. Chủ dự án xác nhận đơn chuyển khoản tự động tích điểm khi chuyển khoản thành công; đơn thanh toán khi nhận hàng tự động tích điểm khi đã giao. Khách đổi điểm lấy voucher, thấy voucher tại **Ưu đãi của tôi** và chọn voucher online khi thanh toán. Lịch sử điểm trong ảnh #13 vẫn là trạng thái trống.

## Voucher cần mô phỏng

| Loại | Số mẫu đầu tiên | Cách dùng đã xác nhận |
| --- | ---: | --- |
| Voucher online | 2 | Nhận miễn phí (0 điểm) hoặc đổi bằng điểm, lưu vào **Ưu đãi của tôi**, chọn khi đặt hàng qua Zalo Mini App. Mức giảm có thể là phần trăm hoặc số tiền cố định; có thể đặt giá trị đơn tối thiểu và mức giảm tối đa cho voucher phần trăm. |
| Voucher sử dụng offline | 1 | Nhận miễn phí hoặc đổi bằng điểm theo cấu hình, mở QR/mã chữ để xuất trình tại quầy thanh toán của cửa hàng vật lý. |
| Voucher đổi quà offline | 1 | Nhận miễn phí hoặc đổi bằng điểm theo cấu hình, mở QR/mã chữ để nhận quà vật lý tại cửa hàng. |

Mọi voucher đã nhận đều có trang mã QR; voucher offline dùng QR tại cửa hàng. Cách xác nhận voucher offline đã được sử dụng tại quầy còn cần làm rõ.

Mini App chỉ hiển thị danh sách voucher được phát hành/phân phối từ hệ thống quản trị về sau. Bản đầu chưa cần quy tắc phân phối voucher theo sản phẩm, danh mục hoặc hạng thành viên. Ví dụ điều kiện cần mô phỏng: giảm 10%, tối đa 100.000đ, cho đơn từ 1.000.000đ.
5. **Tin tức:** #5 → #7 là lối đi hợp lý từ thẻ Blog tới danh sách; chưa có ảnh chi tiết bài viết.

## Điểm cần xác nhận trong vòng phỏng vấn

- **Bước đăng ký thành viên:** đã xác nhận điểm vào là chữ **Guest** ở góc trên bên trái, kể cả khi người dùng chọn **Để sau** ở lời mời OA. Bấm **Cho phép** trên bảng quyền Zalo là hoàn tất đăng ký và chuyển đến trang chủ thành viên.
- **Thanh điều hướng:** ảnh thể hiện bốn mục có nhãn và một biểu tượng giỏ hàng ở giữa. Cần xác định giỏ hàng là nút tác vụ nổi hay tab thứ năm; tài liệu kiểm duyệt Zalo giới hạn tối đa bốn bottom tab.
- **Phạm vi tham khảo — đã xác nhận:** dùng ảnh làm mẫu bố cục và luồng thao tác; màu sắc, logo, banner, ảnh sản phẩm và nội dung thay theo dữ liệu từng khách hàng.
- **Dữ liệu và quy tắc:** tỷ lệ quy đổi chi tiêu sang điểm, số hạng, tên/ngưỡng hạng và quyền lợi từng hạng được nhập riêng cho từng khách hàng. Điểm của đơn tính trên **tiền sản phẩm sau khi trừ voucher, không gồm phí vận chuyển**. Hạng tính theo **điểm còn khả dụng**: đổi điểm lấy ưu đãi có thể làm tụt hạng, theo xác nhận của chủ dự án. Địa chỉ mẫu có phí **30.000đ**; địa chỉ khác có phí **40.000đ**. Quy tắc chọn hàng trong giỏ chưa được quyết định. Thời điểm cộng điểm theo phương thức thanh toán đã được xác nhận. Đăng ký thành viên là điều kiện đặt hàng; từ chối quyền lúc thanh toán giữ nguyên giỏ và chặn đặt hàng; trạng thái ban đầu theo cách thanh toán và thứ tự các trạng thái đơn đã được chủ dự án xác nhận.
- **Các màn thiếu:** nội dung ưu đãi, lịch sử điểm có dữ liệu, chi tiết tin tức, xác nhận đặt hàng và danh sách/chi tiết trạng thái đơn chưa có ảnh rõ. Luồng xác nhận đăng ký và xác nhận đặt hàng đã được chủ dự án mô tả bằng lời.
