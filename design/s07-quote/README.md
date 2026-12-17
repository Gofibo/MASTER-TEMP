# Section 07 · Báo giá — design reference

Khi dựng lại mẫu S07, làm báo giá theo khách hoặc tích hợp vào Proposal Builder, đọc [docs/SECTION_07_QUOTE.md](../../docs/SECTION_07_QUOTE.md). Tài liệu mô tả visual token, nguồn giá, ưu đãi tháng, package section và các phần cần bổ sung vào Builder hiện tại.

## Contents

- `S07Quote.dc.html` — the artboard (a Design Component: an `<x-dc>`
  template + a small logic class). The values to replicate live in its
  inline `style="…"` attributes and the `<helmet><style>` block.
- `support.js`, `vendor/` — what the page needs to run in a browser; not part
  of the design.

## Google Fonts

Packed under `vendor/google-fonts/`, with their licenses in `LICENSES.txt` there: Be Vietnam Pro.

## Viewing

Extract the .zip, then double-click `S07Quote.dc.html`. What it links on the web
loads only while online. Files ending in .jsx need a compiler from the web, so
parts of the page built from them work only while online.

Opened that way, the page shows the design as it was exported. If part of it
stays blank, it may load module scripts, a script over 2 MB, or files of its
own. To see those, or your own edits to these files, open it through a local
web server: for example, run `python3 -I -m http.server --bind localhost` in
this folder, open http://localhost:8000 and click `S07Quote.dc.html`.
