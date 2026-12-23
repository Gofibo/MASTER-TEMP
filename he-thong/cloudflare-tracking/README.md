# Tracking cá nhân cho Proposal Builder

Mỗi người triển khai một Worker và D1 trong tài khoản Cloudflare riêng. Không cần domain riêng. GitHub Pages tiếp tục phục vụ proposal; Worker nhận sự kiện và app đọc thống kê bằng khóa quản trị. Có nút Xuất bản & tạo link tự cập nhật repo và chờ hosting xác nhận. Thiết lập GitHub theo docs/TRACKING_PUBLISHING.md.

## Thiết lập trong app (đề xuất)

Từ `1.1.0-beta.2`, mở Cài đặt → Bắt đầu thiết lập. App hướng dẫn đăng nhập GitHub và cấp quyền Cloudflare, tự tạo Pages/Worker/D1, cấu hình cập nhật tự động và kiểm tra dữ liệu thật. Người dùng không cần Terminal hay tự nhập các địa chỉ kỹ thuật. Xem `docs/SETUP_PUBLISHING.md`.

## Thiết lập thủ công (nâng cao)

Cần Node.js và tài khoản Cloudflare. Chạy trong thư mục `cloudflare-tracking`:

1. `npx wrangler login`
2. `npx wrangler d1 create proposal-tracking`
3. Điền database_id nhận được vào `wrangler.jsonc`. Đổi SITE_ORIGIN thành origin website, ví dụ `https://nguyenvana.github.io` (không gồm đường dẫn repo).
4. `npx wrangler d1 execute proposal-tracking --remote --file schema.sql`
5. `npx wrangler secret put ADMIN_TOKEN` — nhập chuỗi bí mật dài, ngẫu nhiên do trình quản lý mật khẩu tạo. Không đưa chuỗi này vào GitHub hoặc proposal.
6. `npx wrangler deploy`
7. Trong app → Cài đặt, nhập địa chỉ Worker workers.dev, ADMIN_TOKEN và website của bạn. Cài đặt lưu trong workspace với quyền file chỉ chủ máy đọc/ghi. Không commit file `.proposal-publishing.json`.

## Tạo link và xem tracking

Sau khi lưu cấu hình Worker, xuất lại proposal trong Builder và đưa bản xuất lên GitHub Pages. Collector được gắn vào bản xuất; không hoạt động trong iframe xem trước của app.

Trong Tracking chọn proposal, nhập người nhận; địa chỉ được điền theo website đã lưu và có thể sửa thành URL đã xuất bản → Tạo link tracking. Link mới có tham số `r` riêng cho từng người nhận. Gửi đúng link này; nút Đánh dấu đã gửi là thao tác thủ công. Xem thống kê để tải số liệu thật, không tự tạo số liệu mẫu.

Theo dõi phiên mở, lần đầu/gần nhất, thời gian tab hoạt động (ngừng tính khi ẩn hoặc không tương tác 60 giây), nội dung theo tab, độ sâu cuộn và nút/link trong section có cầu nối chuẩn. Nội dung bên ngoài hoặc iframe lồng sâu không bảo đảm ghi tương tác. Không thu giá trị form, URL đích, IP hay định danh trình duyệt bền vững. Mỗi lần tải lại trang tạo một phiên mới. Chỉ số phiên không phải số người duy nhất.

Collector công khai có thể bị chặn hoặc tạo sự kiện giả. CORS chỉ hạn chế trình duyệt, không xác thực người xem. Khi dùng thực tế cần theo dõi hạn mức Workers/D1 và cấu hình rate limiting phù hợp. Không dùng tracking này làm bằng chứng khách đã đọc hoặc chấp thuận hợp đồng.

Thêm domain sau: cập nhật SITE_ORIGIN và deploy Worker, cập nhật website trong app. Có thể giữ đồng thời domain mới và cũ bằng danh sách origin phân cách dấu phẩy, ví dụ `https://user.github.io,https://proposal.example.com`. Không thêm đường dẫn repo hoặc dấu gạch chéo cuối origin. Giữ tham số r để nối tiếp lịch sử; duy trì link cũ hoặc chuyển hướng có giữ query. Dữ liệu lưu theo ID link, không theo hostname.

## Kiểm tra

`node --test cloudflare-tracking/tracking.test.mjs` (Node.js có module `node:sqlite`, ví dụ Node 22.13+). Bộ kiểm thử chạy Worker với SQLite thật, kiểm tra chống đếm trùng, phân tách link, bộ lọc thời gian, lỗi database và collector trình duyệt.

Chưa triển khai vào tài khoản Cloudflare cho đến khi chủ tài khoản đăng nhập và chạy các bước trên. Kiểm thử bằng D1 thật sau triển khai: tạo link, mở trên thiết bị khác, xem 2 tab, bấm nút rồi chờ 15 giây, đóng trang và bấm Xem thống kê trong app.

## Cập nhật bộ tracking có mobile

Cập nhật Worker kèm `mobile-api.mjs`, `statistics.mjs` và thư mục `mobile/`. Trong Wrangler cần binding assets: `{"directory":"./mobile","binding":"ASSETS","run_worker_first":true}`. Chạy lại `schema.sql` trên D1 trước khi deploy: migration chỉ thêm bảng nếu chưa có, giữ các sự kiện cũ. Không chạy lệnh xóa database.

Bản mới có tự xuất bản từ app và ghép nối mobile. Xem hướng dẫn `docs/TRACKING_PUBLISHING.md`. Các endpoint `/links`, `/mobile/pair`, `/mobile/revoke` cần ADMIN_TOKEN từ desktop; `/mobile/api/*` dùng phiên cookie chỉ đọc.
