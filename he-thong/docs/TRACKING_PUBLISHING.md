# Xuất bản tự động và mobile tracking

## Thiết lập lần đầu có hướng dẫn

Bản `1.1.0-beta.2`: mở Cài đặt → Bắt đầu thiết lập. App hướng dẫn đăng nhập GitHub, cấp quyền Cloudflare và tự tạo hosting/tracking; xem `docs/SETUP_PUBLISHING.md`. Các trường bên dưới chỉ dành cho Cài đặt nâng cao hoặc người đã có hệ thống riêng.

## Cài đặt nâng cao trên desktop

Trong **Cài đặt → Xuất bản & Tracking**:

- Repo GitHub riêng chứa proposal, ví dụ `Gofibo/proposal`.
- Website Cloudflare Pages hoặc GitHub Pages, không có query/hash, ví dụ `https://proposal.gofibo.click`.
- Nhánh: trống để dùng nhánh mặc định. Thư mục hosting: `public` (phải khớp thư mục output cấu hình trong Pages).
- GitHub fine-grained token: chọn đúng repo và quyền **Contents: Read and write**. Token lưu riêng trong workspace, không đưa lên GitHub hoặc proposal. Để trống sẽ thử dùng `gh auth token` của máy; bản app cài trên máy khác nên nhập token riêng.
- Worker và khóa tracking cá nhân theo `cloudflare-tracking/README.md`.

Lưu cài đặt rồi bấm **Kiểm tra GitHub đã lưu** và **Kiểm tra kết nối đã lưu**. Repo cần có ít nhất một commit và hosting đã kết nối với repo. App không tự tạo repo hoặc cấu hình DNS.

## Xuất bản

Từ màn Tracking hoặc màn chỉnh proposal → **Xuất bản & tạo link**:

1. Chọn proposal và nhập người nhận.
2. App xuất các nội dung đang bật, kiểm tra điều kiện xuất như khi xuất thủ công.
3. App cập nhật đúng thư mục `public/<proposal-id>/` bằng một commit nguyên tử trên GitHub. File đã bỏ được loại khỏi thư mục này, proposal khác giữ nguyên. Không force-push; nếu có cập nhật đồng thời hoặc branch protection, app báo lỗi để thử lại.
4. App đợi tối đa 5 phút, kiểm tra marker bản xuất trên website. Chỉ khi đúng bản mới mới lưu link riêng và đồng bộ metadata lên tracking.
5. Sao chép link gửi khách. Đánh dấu **Đã gửi** là thao tác riêng.

Trong lúc chạy có thể đóng hộp tiến trình nhưng cần giữ app/server chạy. Mở lại tiến trình từ màn Tracking trong cùng phiên trình duyệt. Nếu app tắt giữa chừng, kiểm tra GitHub/hosting rồi xuất lại; không coi tác vụ cũ là đã hoàn thành.

**Cập nhật online** ở một link xuất lại proposal và giữ nguyên ID/link/lịch sử. Các link khác cùng proposal cũng xem nội dung mới. Nếu chỉ cần link cho proposal đã online, chọn **Tạo link cho bản đã online**.

Bản local không cấu hình Worker vẫn xuất để xem offline như trước; collector chỉ được đưa vào bản xuất khi đã cấu hình tracking.

## Mobile app (PWA)

Mobile chỉ đọc tracking. Không chỉnh/sửa hoặc xuất bản proposal.

1. Trên desktop → Cài đặt → **Kết nối điện thoại**. App đồng bộ danh sách link rồi tạo mã ghép nối một lần, hết hạn sau 10 phút.
2. Sao chép link ghép nối và mở trên điện thoại. Không chia sẻ link ghép nối cho khách.
3. iPhone: Safari → Chia sẻ → Thêm vào Màn hình chính. Android: menu trình duyệt → Cài đặt ứng dụng. Nếu bản đã cài chưa nhận phiên đăng nhập, vào Kết nối và dán một link ghép nối mới.
4. Xem tổng quan, tìm/lọc theo người nhận và thời gian (7/30/90 ngày), mở chi tiết để xem nội dung, tương tác, độ sâu cuộn và phiên xem.

Phiên mobile lưu bằng cookie Secure/HttpOnly/SameSite, hết hạn sau 30 ngày. Không đưa ADMIN_TOKEN hay GitHub token vào mobile. Có nút ngắt kết nối trên mobile; desktop có **Ngắt tất cả điện thoại** nếu mất thiết bị. Dữ liệu vẫn giữ nguyên.

Service worker chỉ lưu giao diện để mở app; không cache API hoặc thông tin tracking. Khi mất mạng sẽ báo dữ liệu có thể đã cũ và yêu cầu tải lại, không giả lập kết quả. Số liệu phụ thuộc đồng bộ metadata từ desktop; link tạo ở bản cũ có thể cần bấm **Đồng bộ danh sách link** một lần.

## Kiểm thử và giới hạn

`node --test tools/github-publisher.test.cjs cloudflare-tracking/tracking.test.mjs tools/builder.test.cjs tools/workspace.test.cjs`

Kiểm tra Worker/D1 bằng SQLite, tính nguyên tử và marker GitHub, ghép nối một lần, phiên đọc riêng, logout và origin. Đã thử xuất bản MILINAA trên GitHub/Cloudflare và ghép nối PWA bằng trình duyệt ở kích thước mobile. Cài PWA và trải nghiệm trên iPhone/Android vật lý vẫn cần nghiệm thu.

Chưa phát hành qua App Store hoặc Google Play. Chưa hỗ trợ nhiều workspace trong một phiên mobile: mỗi Worker/D1 là dữ liệu của một người/workspace.
