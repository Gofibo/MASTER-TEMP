# Mini App Builder V1 — bản triển khai đầu

> **Đã ngừng dùng từ 2026-12-17**, thay bằng SAB. Code ở `archive/mini-app-builder-v1-2026-12-17/`. Làm tiếp theo [sab-ban-giao.md](sab-ban-giao.md).

Nguồn quyết định: Project Owner trong cuộc trao đổi ngày 2026-12-08; bảng đối chiếu ảnh tại `docs/research/mini-app-reference-image-inventory.md`; quy chuẩn `docs/SECTION_02_ZALO_MINI_APP.md` và nguồn Zalo trong `docs/research/zalo-mini-app-primary-sources.md`.

## Mục tiêu

Mini App Builder độc lập nhận dữ liệu một khách hàng, xuất `customers/<mã-khách-hàng>/` chứa HTML và assets tương đối. Package này được Proposal Builder import như Section riêng của khách hàng. Bản xuất phải trình diễn được luồng nghiệp vụ trước khi xét đến import/build proposal.

## Dữ liệu cấu hình

- Mã khách hàng, tên thương hiệu, logo, màu, banner, danh mục, sản phẩm, tin tức.
- Chương trình thành viên: tỷ lệ tiền sản phẩm sau voucher sang điểm; số hạng, tên, ngưỡng điểm, quyền lợi tùy khách hàng. Hạng dựa trên điểm khả dụng nên đổi điểm có thể hạ hạng.
- Voucher: hai mẫu online, một mẫu giảm giá offline, một mẫu đổi quà offline. Giá nhận có thể 0 điểm. Voucher online giảm số tiền hoặc phần trăm, hỗ trợ đơn tối thiểu và trần giảm. Phân phối voucher theo người nhận do hệ thống quản trị về sau quyết định; Mini App chỉ hiển thị danh sách được cấp.
- Dữ liệu ảnh là cấu trúc/luồng tham khảo; nhận diện thay theo khách hàng. Không đưa ảnh chụp có dữ liệu cá nhân vào package.

## Luồng nghiệm thu

1. Guest vào trang chủ thấy banner, danh mục, sản phẩm, tin tức; có lời mời quan tâm OA. Chọn **Để sau** vẫn được đăng ký.
2. Bấm Guest, mở trang Cá nhân có Đăng ký thành viên; bấm đăng ký mở bảng xin quyền tên/ảnh đại diện/số điện thoại Zalo. **Cho phép** đăng ký xong và trở về trang chủ thành viên; **Từ chối** giữ Guest.
3. Khách xem danh mục, tìm/lọc, mở chi tiết, thêm số lượng vào giỏ. Guest được thêm giỏ; bấm Thanh toán khi Guest yêu cầu đăng ký. Từ chối giữ giỏ và không đặt hàng.
4. Thành viên chọn sản phẩm trong giỏ, sang thanh toán, xem/sửa địa chỉ, ghi chú, chọn voucher online đủ điều kiện, chọn chuyển khoản hoặc trả khi nhận hàng. Địa chỉ mẫu 1014 Phạm Văn Đồng, phường Thủ Đức, TP.HCM phí 30.000đ; địa chỉ khác phí 40.000đ.
5. Đặt hàng hiện xác nhận thành công và đơn tại Cá nhân → Đơn hàng. Chuyển khoản bắt đầu Chờ thanh toán; trả khi nhận hàng bắt đầu Đang xử lý. Bảng điều khiển demo bên ngoài điện thoại có thể ẩn/hiện, chủ động xác nhận chuyển khoản và chuyển Đang xử lý → Đang giao → Đã giao. Sau giao cho phép đánh giá.
6. Chuyển khoản cộng điểm khi người trình bày xác nhận thanh toán thành công; trả khi nhận hàng cộng điểm khi Đã giao. Điểm = phần nguyên của (tiền sản phẩm sau voucher / tỷ lệ cấu hình), không gồm phí vận chuyển; cộng một lần cho mỗi đơn.
7. Khách xem hạng, tiến độ, quyền lợi, lịch sử điểm; nhận voucher 0 điểm hoặc đổi điểm qua bảng xác nhận, xem ở Ưu đãi của tôi, mở mã QR/mã chữ. Chọn voucher online khi thanh toán; voucher offline chỉ dùng QR tại cửa hàng.
8. Tin tức có danh sách và chi tiết. Reset Demo khôi phục tất cả dữ liệu thử; trạng thái được giữ khi chuyển Preview/Fullscreen.

## Giao diện và ranh giới

- Bốn tab có nhãn: Trang chủ, Danh mục, Tin tức, Cá nhân; giỏ hàng là nút hành động ở giữa, không phải tab thứ năm.
- Bên ngoài điện thoại theo Section 02: tiêu đề, danh sách tính năng, iPhone 16, box mô tả, Reset, Fullscreen; bảng điều khiển demo bên ngoài điện thoại. Bên trong điện thoại theo nhận diện khách hàng.
- Không gọi OA, quyền Zalo, ngân hàng, giao vận hay quản trị thật. Bảng quyền và mã QR là mô phỏng được ghi rõ. Không đưa công cụ thuyết trình vào giao diện khách hàng.
- HTML chính và bản in đều là tài liệu hoàn chỉnh; assets chỉ dùng đường dẫn tương đối, không phụ thuộc CDN. Package giới hạn dưới 40 MB/2.000 file theo importer hiện có.

## Quyết định để ra bản đầu

- Bảng điều khiển demo chủ động tiến trạng thái; không dùng bộ đếm thời gian.
- Chỉ một voucher online áp dụng mỗi đơn; voucher dùng xong không còn đủ điều kiện cho đơn sau.
- Giỏ mặc định chưa chọn sản phẩm khi mở, khớp ảnh tham khảo; tổng chỉ tính sản phẩm được chọn.
- Địa chỉ mẫu được điền sẵn để trình diễn thanh toán ngay; vẫn hỗ trợ thêm/chọn địa chỉ khác.
- Thông tin Guest/thành viên và thanh toán là dữ liệu mô phỏng trong bộ nhớ trình duyệt; tải lại trang khởi tạo lại. Không lưu hoặc gửi dữ liệu thật.

## Kiểm tra

- Chạy package độc lập và kiểm tra các luồng 1–8 bằng thao tác UI.
- Kiểm tra package được Proposal Builder import làm Section `customer-specific` và build ra proposal mô phỏng.
- Kiểm tra HTML bản in, Reset, màn hình desktop/mobile, đường dẫn assets và không có tài nguyên bên ngoài.

## Chưa chốt cho vòng sau

- Quy trình quản trị phân phối voucher và xác nhận voucher offline đã dùng tại cửa hàng.
- Quy tắc cộng dồn nhiều voucher, tính phí theo địa chỉ thật, xử lý ngân hàng/đơn hàng thật.
- Quy trình duyệt package `draft` → `approved` trong Proposal Builder.
