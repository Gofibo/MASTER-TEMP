> **Bản ý tưởng ban đầu, chỉ để tham khảo.** Nhiều điểm đã đổi. Đọc [sab-ban-giao.md](sab-ban-giao.md) trước.

# Cây thư mục chuẩn — CNV Mini App SAB v0

Cấu trúc này tách biệt hoàn toàn **Lõi cố định (`super-app-base/`)**, **Khung hiển thị (`frame/`)**, **Biến số khách hàng (`clients/`)** và **Đầu ra đóng gói (`dist/`)** để AI có thể sinh dữ liệu nhanh mà không làm bẩn mã nguồn gốc.

```text
cnv-miniapp-sab/
├── frame/                          # Khung Master Frame V1.2 (Preview & Export độc lập)
│   ├── index.html                  # Giao diện 3 cột, nền Dark Gradient, khung iPhone 16
│   ├── mini-app.css                # CSS của khung ngoài điện thoại (Be Vietnam Pro, responsive)
│   └── mini-app.js                 # State sync 3 cột, accordion subs, Reset Demo, Fullscreen
│
├── super-app-base/                 # LÕI CỐ ĐỊNH — Khóa lại, KHÔNG cho AI sửa theo từng khách
│   ├── demo-engine.js              # Logic toàn bộ màn hình & luồng bấm (đọc từ __CLIENT_DATA__)
│   └── base.css                    # Layout bên trong điện thoại (dùng biến var(--client-*))
│
├── clients/                        # BIẾN SỐ — Mỗi khách hàng 1 thư mục con (nơi AI tạo/sửa)
│   └── h2b-global/                 # Khách mẫu trích xuất từ H2B-Global-Mini-App-v1.2.0
│       ├── theme.json              # Thương hiệu, bảng màu, font, bo góc, enabledFeatures
│       ├── catalog.json            # Danh mục (cats) + Sản phẩm & giá (products)
│       ├── simulation.json         # Flash Sale, Voucher, Phí ship, Hạng TV, Tin tức, OA/ZNS
│       └── assets/                 # Ảnh thật của khách (logo, banner, sản phẩm, tin tức)
│           ├── h2b-logo.jpg
│           ├── banner-home.jpg
│           ├── sp-serum.jpg
│           └── ...
│
├── templates/                      # Tài liệu & Prompt mẫu hỗ trợ vận hành
│   └── ai-extraction-prompt.md     # Prompt chuẩn để gửi kèm ảnh web khách -> AI đẻ 3 file JSON
│
├── scripts/                        # Công cụ Build & Kiểm tra tự động
│   ├── build.js                    # Gộp super-app-base + clients/<slug> -> dist/
│   └── validate.js                 # Kiểm tra tự động quy tắc mục 16.6 trước khi giao
│
├── app/                            # (Phase 4) Giao diện Local Desktop App Builder (React + Tauri)
│   └── ...                         # Chưa cần tạo ở Phase 1
│
├── dist/                           # KẾT QUẢ ĐẦU RA CUỐI CÙNG (tự sinh khi chạy build.js)
│   └── H2B-Global-Mini-App/
│       ├── demo.js                 # Đã nhúng sẵn __CLIENT_DATA__ (chuẩn window.cnvMiniDemo)
│       ├── client.css              # Đã chèn biến .mini .phone { --client-*: ... } + base.css
│       ├── assets/                 # Copy từ clients/<slug>/assets/
│       └── (index.html, mini-app.css, mini-app.js)  # Chỉ có khi chạy kèm cờ --standalone
│
└── PROJECT_SPEC_SAB_V0.md          # Tài liệu đặc tả dự án & Technical Spec
```

## Quy tắc phân quyền thao tác (để không làm hỏng hệ thống)

| Thư mục | Vai trò | Ai được phép sửa? |
| :--- | :--- | :--- |
| `super-app-base/` | Lõi engine & CSS biến dùng chung | Chỉ Developer / khi nâng cấp tính năng cho **mọi** khách hàng |
| `frame/` | Khung iPhone 16 & giao diện Master V1.2 | Chỉ cập nhật khi CNV đổi chuẩn Proposal Template |
| `clients/<slug>/` | Dữ liệu biến số của từng khách hàng | **AI & người làm proposal** (mỗi khách mới tạo 1 thư mục con) |
| `scripts/` | Build & Validate tự động | Developer (chạy lệnh `node scripts/build.js <slug>`) |
| `dist/` | Thư mục thành phẩm gửi đi | Tự động sinh bởi `build.js` — không sửa tay trực tiếp |