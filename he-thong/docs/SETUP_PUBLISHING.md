# Thiết lập xuất bản và tracking cho người mới

Bản desktop `1.1.0-beta.2` có trình hướng dẫn thật, không yêu cầu cài Git, GitHub CLI, Node.js hoặc Wrangler trên máy người dùng. Thành phần đăng nhập GitHub chính thức được đóng kèm bộ cài macOS Apple Silicon và Intel.

## Lần đầu sử dụng

Mở **Cài đặt → Bắt đầu thiết lập**:

1. **Chuẩn bị:** giải thích GitHub lưu proposal, Cloudflare phục vụ website và giữ thống kê. Có thể chọn thiết lập sau và tiếp tục dùng offline.
2. **GitHub:** chọn tài khoản đã đăng nhập trên máy hoặc Kết nối GitHub. App hiển thị mã một lần và link `github.com/login/device`; người dùng tự đăng nhập/Sign up và đồng ý quyền repo/workflow trên GitHub. Trang cấp quyền ghi GitHub CLI, thành phần chính thức được app sử dụng. Chọn tạo repo riêng tư mới hoặc repo mình quản trị. Nếu tên tạo mới đã tồn tại, app chọn tên có hậu tố để không chiếm repo cũ.
3. **Cloudflare:** mở đăng nhập/Sign up, xác nhận email nếu cần. Nút cấp quyền mở form được điền sẵn `Account Settings Read`, `Cloudflare Pages Edit`, `Workers Scripts Edit`, `D1 Edit`. Người dùng kiểm tra quyền, giới hạn vào tài khoản cần dùng, tạo mã và dán một lần vào app. App đọc các tài khoản và yêu cầu chọn nếu có nhiều hơn một. Việc xác minh đọc được tài khoản không được trình bày thành đã kiểm tra đủ quyền tạo; quyền ghi được kiểm tra khi tạo tài nguyên.
4. **App thiết lập:** tạo repo, Pages project, D1 và schema, Worker và khóa tracking, sau đó cấu hình workflow cập nhật hosting qua GitHub Actions. Mã Cloudflare được đặt trong GitHub Secrets của repo; không có token trong file workflow hoặc proposal. GitHub Actions dùng Actions được ghim commit và Wrangler được ghim phiên bản. App không mua/nâng cấp gói và không tự nới chính sách Actions của tổ chức.
5. **Kiểm tra:** chờ trang kiểm tra trên hosting trả đúng marker, gọi Worker, gửi một lượt mở và đọc lại thống kê. Sự kiện thử được xóa theo ID riêng. Chỉ sau khi mọi kiểm tra đạt mới lưu cấu hình đang hoạt động và hiện hoàn tất.

Người dùng phải tự đăng ký tài khoản, xác nhận email và cấp quyền trên GitHub/Cloudflare. App không nhập mật khẩu, làm thay xác thực hai bước hoặc thanh toán.

## Khi gặp lỗi

- Lỗi mạng/quyền: màn tiến trình chỉ rõ bước bị dừng. Dùng **Tiếp tục thiết lập**, không bắt đầu lại và không tạo tài nguyên trùng.
- Thiếu quyền Cloudflare: quay lại bước Cloudflare, mở form cấp quyền, tạo mã đúng quyền cho cùng tài khoản rồi kiểm tra lại. Những tài nguyên trước đó vẫn được giữ.
- Thiếu quyền GitHub hoặc workflow: quay lại bước GitHub → **Kết nối lại GitHub / bổ sung quyền**. Khi đã tạo tài nguyên, phải dùng lại cùng tài khoản để tiếp tục.
- GitHub Actions bị tắt/giới hạn bởi tổ chức: app dừng, đưa link repo/Actions để chủ tài khoản cho phép các Actions cần thiết. Không tự đổi chính sách bảo mật.
- Đóng app giữa chừng: tiến độ được ghi trong workspace; mở lại sẽ hiện trạng thái tạm dừng và nút tiếp tục. Nếu tạo tài nguyên thành công nhưng mất phản hồi, app tìm lại bằng tên đã lưu trước khi tạo thêm.

## Workspace đã có cấu hình

Hiển thị màn cài đặt đơn giản: GitHub, website, tracking, kết nối điện thoại. **Cài đặt nâng cao** mở các trường kỹ thuật cũ. Chạy trình hướng dẫn mới không thay cấu hình đang dùng cho đến khi hoàn tất kiểm tra; app yêu cầu xác nhận khi bắt đầu thay kết nối. Lịch sử Cloudflare cũ không tự chuyển sang một dịch vụ mới.

## Dữ liệu riêng và đóng gói

`.proposal-setup.json`, `.proposal-publishing.json` và `.proposal-github-login/` chỉ nằm trong workspace; file chứa khóa dùng quyền đọc/ghi riêng của chủ máy, không đưa vào bộ cài/repo bản xuất. API trạng thái chỉ trả các trường được cho phép, không trả token. HTTP server chặn các đường dẫn riêng này.

Chạy mã nguồn: `npm run prepare:tools` trong `desktop-app` để chuẩn bị GitHub CLI, rồi `npm start`. `npm run dist` tự chạy bước chuẩn bị. Công cụ được tải từ release chính thức `cli/cli`, ghim phiên bản 2.108.0, kiểm tra SHA-256 theo checksum của release và kèm LICENSE. Binary không commit vào repo.

## Xác minh

- `node --test tools/setup-service.test.cjs tools/github-publisher.test.cjs cloudflare-tracking/tracking.test.mjs tools/builder.test.cjs tools/workspace.test.cjs`
- Đã kiểm tra phát mã đăng nhập GitHub không cần Terminal.
- Đã chạy đủ tạo repo → Pages → D1 → Worker/mobile → GitHub Actions → website → sự kiện thử trên tài nguyên riêng trong tài khoản thật. Không dùng hay thay đổi cấu hình MILINAA. Tài nguyên Cloudflare thử được xóa sau kiểm tra; repo thử được lưu trữ riêng tư, secret triển khai được gỡ.
- Đã kiểm tra giao diện và không tràn ngang ở 390px; đăng nhập/xác nhận quyền vẫn cần người dùng thực hiện trên trình duyệt của họ.

## Hủy kết nối và thử lại từ đầu

Trong Cài đặt, chọn **Hủy kết nối & thiết lập lại** rồi xác nhận. Nút cũng có trong luồng thiết lập và cài đặt nâng cao. App xóa tài khoản/khóa GitHub, mã Cloudflare, cấu hình hosting/tracking, phiên đăng nhập riêng của workspace và tiến trình thiết lập trên máy. App quay về bước Chuẩn bị, yêu cầu đăng nhập GitHub lại thay vì gợi ý dùng phiên GitHub hệ thống.

Proposal, dữ liệu khách, thư viện, bản xuất và danh sách link vẫn giữ nguyên. Muốn đọc thống kê cũ trên desktop, cần kết nối lại đúng dịch vụ/khóa cũ. Website, repo, GitHub Secrets, thống kê và điện thoại trên dịch vụ cũ vẫn hoạt động; reset cục bộ không thu hồi quyền hoặc xóa tài nguyên trên mạng. Có thể thu hồi riêng trong tài khoản nhà cung cấp.

Nếu đang xuất bản hoặc tạo hosting, hãy chờ tác vụ hoàn tất rồi reset. Khi đổi tài khoản, kiểm tra tài khoản đang đăng nhập trên trang GitHub/Cloudflare trong trình duyệt trước khi cấp quyền.
