# Mini App Builder — bản mô phỏng đầu

> **Đã ngừng dùng từ 2026-12-17**, thay bằng SAB (quyết định 37 trong `ROADMAP.md`). Chỉ để tham khảo. Các lệnh bên dưới viết theo vị trí cũ `mini-app-builder/` ở gốc repo, không chạy được tại đây.

## Chạy trên máy

Yêu cầu Node.js 18 trở lên. Tại gốc repo, chạy:

```powershell
node mini-app-builder/server.cjs
```

Mở `http://127.0.0.1:8767/`. Trong bảng cấu hình, nhập thông tin khách hàng, bật các module cần trình bày, chỉnh danh mục/sản phẩm/tin tức/hạng/voucher bằng JSON, tải ảnh nếu có rồi bấm **Tạo gói và xem trước**. Trình duyệt mở gói mới trong khung xem trước. Có thể lưu hoặc mở lại cấu hình JSON.

Gói khách hàng được tạo tại `customers/<mã-khách-hàng>/` với `index.html`, `print.html` và `assets/`. Cấu hình nguồn được lưu ở `mini-app-builder/configs/<mã-khách-hàng>.json`. Ảnh chưa cung cấp sẽ được thay bằng SVG minh họa. Không đưa ảnh chụp mẫu chứa dữ liệu cá nhân vào gói.

## Tạo gói bằng dòng lệnh

```powershell
node mini-app-builder/build.cjs mini-app-builder/sample.json
```

Gói mở được qua máy chủ web tĩnh. **Nạp vào Proposal Builder** (kiểm tra 2026-12-17): gói có `index.html` nên Builder kiểm tra như trang hoàn chỉnh, nhưng đang kèm `print.html` nên bị từ chối. Bỏ `print.html` ra thì qua được bước kiểm tra; chưa thử hiển thị trong proposal. Điều kiện nạp: `docs/MINIAPP_UPLOAD_SPEC.md`.

## Trình diễn luồng

Trong màn hình bên phải, chọn tính năng; trên điện thoại thao tác từ Guest qua đăng ký, giỏ hàng, thanh toán, voucher, hạng và đơn hàng. **Bảng điều khiển demo** ở ngoài điện thoại dùng để xác nhận chuyển khoản và chuyển trạng thái đơn. **Reset Demo** đưa dữ liệu trình diễn về ban đầu. Toàn bộ OA, quyền Zalo, thanh toán, giao vận, QR và điểm là dữ liệu mô phỏng trong bộ nhớ trình duyệt; tải lại trang sẽ khởi tạo lại.

Các quyết định nghiệp vụ và phạm vi bản đầu ở [spec](../../docs/specs/mini-app-builder-v1.md).
