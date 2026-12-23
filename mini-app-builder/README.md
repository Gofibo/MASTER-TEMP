# SAB (Super App Base)

Tạo Mini App mô phỏng cho từng khách, xuất thư mục hoàn chỉnh để nạp vào Proposal Builder. Quy ước đầy đủ: `docs/specs/sab-v0.2-spec.md`.

| Thư mục | Là gì |
|---|---|
| `core/` | Lõi: Trang chủ, Tài khoản, đăng ký, cách nối các tính năng |
| `frame/` | Khung điện thoại và phần trình diễn bên ngoài |
| `features/` | Thư viện tính năng, mỗi tính năng một thư mục |
| `clients/` | Hồ sơ từng khách |
| `demo/` | Hồ sơ demo để phát triển tính năng mới và chạy kiểm thử. Không phải khách, luôn dùng bản tính năng mới nhất kể cả Nháp |
| `dist/` | Gói tạo ra, có đưa lên GitHub để pull về máy khác là xem được. Không sửa tay |

## Giao diện

Mở Proposal Builder, bấm **Mini App Builder**. Mã nguồn màn này: `proposal-builder/mini-app.js` (giao diện), `proposal-builder/mini-apps.cjs` (xử lý). Kiểm thử: `node --test tools/mini-app-builder.test.cjs`. Việc đã xuất, đã đưa vào thư viện ghi ở `clients/<khách>/status.json`.

## Lệnh

```bash
node mini-app-builder/tools/sab.cjs build h2b-global                      # tạo gói
node mini-app-builder/tools/sab.cjs build h2b-global --only products      # thử chỉ bật vài tính năng
node mini-app-builder/tools/sab.cjs build h2b-global --brand "#0F766E" --out thu-mau
node mini-app-builder/tools/sab.cjs check-feature offers                  # kiểm tra một tính năng
node mini-app-builder/tools/sab.cjs add-feature <thư mục>                  # nạp tính năng mới, trạng thái Nháp
node mini-app-builder/tools/sab.cjs preview-feature booking               # xem thử bằng dữ liệu mẫu
node --test mini-app-builder/tests/sab.test.cjs                           # kiểm thử toàn bộ
node mini-app-builder/tools/shots.cjs <index.html> <thư mục ảnh> 390 home "offers>Lưu"
```

Lệnh `build` tự bấm thử mọi nút rồi mới ghi gói. Còn tính năng Nháp (`"status": "draft"`) thì gói có đuôi `-xem-thu`, chưa dùng để giao.

## Thêm khách mới

1. Tạo `clients/<khách>/client.json` (tên, màu, liên hệ, người dùng mẫu, tính năng bật) và `data/<tính năng>.json`, ảnh để ở `assets/`. Xem theo `clients/demo-spa/` (có Đặt lịch), `clients/demo-noi-that/` (chỉ giới thiệu hàng) hoặc `clients/h2b-global/` (bán hàng đủ bước).
2. Giá chưa có nguồn thì để `null`. Mục chưa chắc ghi vào `needsConfirm`.
3. Chạy `build <khách>`, xem thử rồi nạp `dist/<khách>/` vào Proposal Builder.

`demo-spa` và `demo-noi-that` là khách giả định, hình tự vẽ, chỉ để thử công cụ.

Làm tính năng mới: đọc `docs/MINIAPP_FEATURE_GUIDELINE.md`.
