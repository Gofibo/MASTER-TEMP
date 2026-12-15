# Section 05 · Nền tảng quản trị CDP — design reference

AI cần tái tạo/chỉnh bản CDP này hoặc đóng gói thành Section cho Proposal Builder: đọc [Hướng dẫn thiết kế CDP](../../templates/modules/cdp/HUONG_DAN_THIET_KE_CDP.md). Tài liệu phân biệt mẫu xem duyệt với gói import, quy định visual, shared dialog và bản in tĩnh.

## Bản minh họa theo mục tiêu sử dụng · 2026-12-15

- `cdp-proposal-layout.html`: bản thiết kế để xem duyệt, dựa trên nền, font và khung trình duyệt của `S05Cdp.dc.html`. Mở trực tiếp hoặc qua máy chủ của repo; sử dụng token và font trong `master/`.
- Khung CDP có ba tab tương tác: Marketing, Bán hàng, Chăm sóc khách hàng. Bên dưới là danh mục tính năng theo phân loại người dùng cung cấp, kèm ghi chú phần dùng chung.
- Đã tải ba ảnh minh họa sản phẩm từ `https://cnv.vn/` vào `assets/`, đổi ảnh theo tab và bấm để phóng to. URL gốc được ghi trong `assets/sources.json`. Ảnh chăm sóc là kịch bản ưu đãi/Follow OA, không phải màn hình Customer 360.
- Bổ sung khu ảnh bốn tính năng Customer 360, Automation, Tracking và Ads Audience từ `docs.cnvcdp.com`, có chú thích, liên kết nguồn và phóng to riêng. Ảnh giao diện giữ chú thích đánh số của tài liệu gốc và số liệu demo. Ảnh kiểm tra: `preview-feature-gallery-1440.png`, `preview-feature-gallery-390.png`.
- `preview-1440.png`, `preview-1440-features.png`, `preview-390.png`: ảnh chụp trình duyệt ở hai chiều rộng kiểm tra.
- Đây là bản minh họa chờ duyệt, chưa tích hợp vào `library/sections/cdp/`.

### Kiểm tra visual token · 2026-12-15

- Chuẩn đối chiếu: `design/tokens/Tokens.dc.html`, `S05Cdp.dc.html`, `master/tokens.css`.
- Style của bản minh họa nằm trong `cdp-proposal-layout.css`; mọi màu giao diện lấy từ token chung. Màu và chữ nằm trong ảnh tải về giữ theo nguồn.
- Font Be Vietnam Pro tải từ `master/assets/fonts/`; tiêu đề section 40/700, component 24/700, body 16/400, eyebrow 12/600. Điện thoại dùng tiêu đề 28px, nội dung vẫn 16px.
- Lưới 56px, quầng hồng/tím, chữ nhấn gradient, card 16px, khoảng cách box 24px, lề ngang 48/24/16px.
- Hiện dần 18px trong 0.7s, cubic-bezier(.22,.61,.36,1), trễ 0.08s; đường dữ liệu 1.6s, hình nổi 6s, hover nâng 4px trong 150ms. Hiện dần khi phần tử vào màn hình; tắt animation/transition khi giảm chuyển động.
- Kiểm tra trình duyệt tại 1440px và 390px: font tải thành công, không tràn ngang, tab cao tối thiểu 44px. Chế độ giảm chuyển động: 0 animation đang chạy, không nội dung bị ẩn.

This is a design mockup created in a visual design tool, exported as a
standalone page. Treat it as a REFERENCE MOCKUP, not production code:
the markup and inline styles carry the design's precise values — colors,
font sizes, spacing, radii, shadows, layout — which an implementation
should replicate faithfully in its own components and styling system
rather than copy wholesale.

## Contents

- `S05Cdp.dc.html` — the artboard (a Design Component: an `<x-dc>`
  template + a small logic class). The values to replicate live in its
  inline `style="…"` attributes and the `<helmet><style>` block.
- `support.js`, `vendor/` — what the page needs to run in a browser; not part
  of the design.

## Google Fonts

Packed under `vendor/google-fonts/`, with their licenses in `LICENSES.txt` there: Be Vietnam Pro.

## Viewing

Extract the .zip, then double-click `S05Cdp.dc.html`. What it links on the web
loads only while online. Files ending in .jsx need a compiler from the web, so
parts of the page built from them work only while online.

Opened that way, the page shows the design as it was exported. If part of it
stays blank, it may load module scripts, a script over 2 MB, or files of its
own. To see those, or your own edits to these files, open it through a local
web server: for example, run `python3 -I -m http.server --bind localhost` in
this folder, open http://localhost:8000 and click `S05Cdp.dc.html`.
