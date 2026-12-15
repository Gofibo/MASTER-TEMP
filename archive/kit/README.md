# CNVCDP Proposal Kit (bản mẫu Section 02)

Bộ khung HTML/CSS để lắp proposal theo kiểu "Lego": mỗi section là một thư mục riêng, hình thức cố định, nội dung nằm trong JSON.

## Cấu trúc
- `core/tokens.css` — màu, font, bo góc, khoảng cách. Mọi giá trị hình ảnh lấy từ đây. Chỉ `--client-*` đổi theo khách.
- `core/base.css` — reset, container, nút, ô logo khách, animation.
- `sections/mini-app/` — module `section:mini-app`: `module.json` (manifest), `section.html`, `section.css`, `section.js`, `schema.json` (quy định nội dung được điền).
- `clients/<slug>/client.json` — tên thương hiệu, logo, màu thương hiệu khách và danh sách module (khóa + phiên bản ghim + nhãn Tab + file nội dung).
- `clients/<slug>/content/mini-app.json` — nội dung của module theo `schema.json`.
- `registry.json` — Builder/`build.mjs` tự sinh từ các `module.json`; không sửa tay.
- `scripts/build.mjs <slug>` / `build-all.mjs` — dựng ra `dist/<slug>/index.html`, gọi module qua registry (không cần cài thêm gói nào, chỉ cần Node 18+).
- `scripts/validate.mjs <slug>` — kiểm tra module.json, phiên bản ghim, nội dung theo schema, thẻ `data-module`/`data-unit` trong HTML đã dựng.

## Chạy thử
```
node scripts/build.mjs demo
node scripts/validate.mjs demo
# mở dist/demo/index.html bằng trình duyệt
```

## Đưa lên Cloudflare Pages
Kết nối repo GitHub, đặt Build command `node scripts/build-all.mjs`, Output directory `dist`. Mỗi proposal nằm ở `/<slug>/`. Nên dùng slug khó đoán cho khách thật. Trang đã có `noindex` và `robots.txt` chặn công cụ tìm kiếm.

## Quy tắc
- Chỉ sửa trong `clients/`. Không sửa `core/` hay `sections/` khi làm proposal cho khách.
- Mỗi module có Module Key (`section:mini-app`), `module.json`, thẻ gốc `data-module` và `data-unit` cho phần cần đo. Quy ước đầy đủ: `docs/MASTER_TEMPLATE_DATA_STRUCTURE.md`, mục 3A.
- Màn nhỏ (<768px) có thứ tự: tiêu đề → dropdown tính năng → trước/sau → điện thoại → Reset → mô tả. Fullscreen dùng chung trạng thái với Preview.

## Chưa có (làm ở các bước sau)
Master Layout (header/Tab/footer; hiện `build.mjs` chỉ ghép module thành một trang), các section còn lại, theo dõi lượt xem (tracker + Cloudflare Worker + D1), AGENTS.md / CLAUDE.md. Ảnh xem trước `views` trong `module.json` chưa được tạo.
