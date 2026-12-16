---
name: zalo-miniapp-demo
description: Dựng trang demo tương tác Zalo Mini App cho đề xuất CNV (trang trình diễn 3 cột - panel vai trò giả lập, khung điện thoại bấm được, cột quy tắc) theo khuôn mẫu đã làm cho H2B Global. Dùng khi người dùng muốn làm demo, mockup, mô phỏng, prototype Zalo Mini App cho một khách hàng / dự án mới, hoặc nói "làm giống H2B", "làm mini app demo cho ...", "dựng mockup mini app"; cũng dùng khi sửa/bổ sung màn hình cho một demo mini app đã dựng theo khuôn này.
---

# Dựng demo Zalo Mini App (khuôn H2B)

> **Bộ skill tự đủ và mang đi được** (Windows / macOS / Linux): khuôn mẫu nằm ngay trong `templates/`, dự án mới dựng bằng
> `node scripts/new-project.js` (xem `README.md`). Mọi đường dẫn trong tài liệu này tính từ thư mục gốc repo (nơi có `.claude/`)
> hoặc từ thư mục skill, **không** cố định ổ đĩa. Lần đầu trên một máy: `node scripts/doctor.js`.

Kết quả là **một trang web tĩnh** (1 file `index.html` + thư mục `assets/`) đặt tại
`PUBLIC/<TÊN-DỰ-ÁN>-MINIAPP/` trong repo CNV-PROPOSAL, chạy ở `gofibo.click/<TÊN-DỰ-ÁN>-MINIAPP`.

Có **hai khuôn chuẩn** của H2B Global, lưu trong skill tại `templates/chung/` và `templates/daily/` (bản chụp của hai app thật ở bảng dưới; hai file độc lập, sửa riêng từng file):

| Bản | Thư mục | Nội dung | Dùng làm khuôn khi |
|---|---|---|---|
| **App Mô Phỏng Tính Năng Đại Lý** | `PUBLIC/H2BGLOBAL-MINIAPP-DAILY/` | Đủ vai trò: guest, khách lẻ, CTV Affiliate, đại lý (giá sỉ theo bậc, đơn tối thiểu, chính sách) + 3 tin đơn sỉ | Khách có kênh đại lý / phân phối |
| **App Mô Phỏng Chung** | `PUBLIC/H2BGLOBAL-MINIAPP/` | **Bản bán lẻ gốc (general), không có đại lý / Affiliate.** 2 vai trò (Guest, Thành viên), 4 icon trang chủ (Ưu đãi · Flash Sales · Tin tức · Tài khoản), Flash Sales (đồng hồ đếm ngược, giá flash tự áp), voucher, đơn hàng, điểm/hạng, Tin tức, 5 tin nhắn OA cho khách lẻ. **Nền để ráp các module tính năng cho từng khách** | Mọi khách cần app bán lẻ; thêm tính năng bằng module |

Spec mỗi bản: `SPEC-APP-MO-PHONG-TINH-NANG-DAI-LY.md` và `SPEC-APP-MO-PHONG-CHUNG.md` cạnh `index.html`. Mỗi demo mới có một file `SPEC-<TÊN>.md`, cập nhật mỗi khi thêm/bớt tính năng. Không viết lại từ đầu:
copy `index.html` của bản phù hợp rồi đổi thương hiệu, dữ liệu và bật/tắt module theo brief. Khung, cơ chế
render, chống nhấp nháy, co giãn mobile, OA chat, mẫu tin nhắn... đã được kiểm chứng trong đó.

```
┌──────────────────┬────────────────────┬──────────────────────────┐
│ CỘT 1 · PANEL    │ CỘT 2 · ĐIỆN THOẠI │ CỘT 3 · MÔ TẢ            │
│ eyebrow + logo   │ khung 413×872      │ Thẻ GHI CHÚ (cố định,    │
│ đoạn giới thiệu  │ app bấm được thật  │   + nút Thiết lập lại)   │
│ TRẠNG THÁI TÀI   │ nút ⤢ phóng to     │ QUY TẮC ĐANG ÁP DỤNG     │
│ KHOẢN (giả lập): │                    │   (đổi theo vai trò)     │
│  vai trò + thẻ   │                    │                          │
│  điều hướng con  │                    │                          │
│  nút Admin       │                    │                          │
└──────────────────┴────────────────────┴──────────────────────────┘
```

## Tài liệu kèm theo — đọc khi cần

| File | Khi nào đọc |
|---|---|
| `references/playbook.md` | **Đọc đầu tiên.** Cách làm việc với người dùng, mô hình vai trò + cổng chặn, công thức cho thay đổi hay gặp, vòng lặp sửa → kiểm → đồng bộ → báo cáo, commit/push, các điểm kỹ thuật dễ vấp |
| `references/brief-template.md` | Đầu dự án: các thông tin cần lấy từ người dùng (và mặc định khi thiếu) |
| `references/architecture.md` | Trước khi sửa code: cấu trúc file, state, render, cách thêm màn / popup / overlay, các điểm dễ hỏng |
| `references/screens.md` | Danh mục module và màn hình có sẵn trong template, việc bật/tắt theo ngành |
| `references/verification.md` | Trước khi báo xong: cách tự kiểm tra bằng Edge headless (script trong `scripts/`) |
| `references/module-upload-spec.md` | Khi đóng gói một tính năng thành **module** để nạp vào thư viện Proposal Builder: định dạng `demo.js`/`client.css`/`assets/`, những thứ bị cấm, cách tách từ template có sẵn |

## Nguyên tắc bắt buộc

1. **Bám ảnh tham khảo từng màn.** Người dùng gửi ảnh mẫu (thường là app CNV / app khác). Giữ
   nguyên bố cục, thứ tự khối, vị trí nút; chỉ đổi **màu sắc theo thương hiệu** khách. Không tự
   "sáng tạo" lại layout.
2. **Dữ liệu giả lập phải gắn nhãn** `<span class="demo">MINH HỌA</span>` (giá, chiết khấu, chính
   sách, voucher, hoa hồng...) cho tới khi khách cung cấp dữ liệu thật. Thẻ GHI CHÚ ở cột 3 nói rõ điều này.
3. **Một file, vanilla HTML/CSS/JS**, không build, không thư viện ngoài, không CDN. Ảnh để trong `assets/`.
   Icon là SVG nội tuyến (bảng `icons`), không dùng emoji cho tab bar / nút chính.
4. **Tiếng Việt có dấu đầy đủ** ở mọi chữ hiển thị. Không dùng font không hỗ trợ dấu cho chữ in hoa
   (ví dụ Georgia uppercase làm vỡ dấu).
5. **Làm kiểu sửa-tới-đâu-xong-tới-đó**, không lập kế hoạch nhiều giai đoạn. Nhưng **mỗi lần trước
   khi báo xong phải tự kiểm tra**: syntax check + chụp màn hình Edge headless các màn vừa sửa + chạy thử
   luồng bấm (xem `references/verification.md`). Xem ảnh chụp thật sự, sửa lỗi thấy được rồi mới báo.
6. **Git:** chỉ commit / push khi người dùng bảo. Không bao giờ commit thư mục ảnh tham khảo
   (`Refference/` hoặc tương tự — chứa ảnh chụp app bên thứ ba có dữ liệu cá nhân) và các thư mục dự án
   khác đang untracked. `git add` đúng file của dự án, không `git add -A`.
7. **Đổi nghiệp vụ thì xác nhận trước khi code**: viết lại cách hiểu, nêu chỗ mơ hồ thành bảng a/b/c có khuyến nghị, chờ người dùng chốt. Yêu cầu nhỏ và rõ thì làm luôn. Việc người dùng bảo bỏ phải bỏ **sạch** (code, RULES, spec, variants, flow test).
8. **Mỗi thay đổi hành vi đồng bộ đủ sáu nơi** (code + RULES/ROLE_NAV, spec, flow example, variants, tài liệu skill, memory nếu là quyết định lâu dài) — xem `playbook.md` §4.
9. **Mỗi demo CNV có logo CNV CDP** ở góc dưới phải (desktop) / chân trang (mobile) — module P trong `screens.md`.
10. **Báo cáo bằng tiếng Việt**, ngắn, dùng bảng (Hạng mục · Đã làm · Ghi chú), đưa khuyến nghị khi có
   lựa chọn. Người dùng không phải lập trình viên — tránh thuật ngữ code khi không cần.

## Quy trình cho dự án mới

1. **Thu brief.** Đối chiếu yêu cầu với `references/brief-template.md`. Hỏi gộp **một lần** những mục
   bắt buộc còn thiếu; mục không bắt buộc thì dùng mặc định + nhãn MINH HỌA và ghi rõ trong báo cáo.
2. **Dựng dự án** bằng một lệnh (đã gồm copy khuôn, đổi tên thương hiệu, khóa sessionStorage, logo, spec khởi đầu, kiểm cú pháp):
   `node .claude/skills/zalo-miniapp-demo/scripts/new-project.js --template chung|daily --name <TÊN>-MINIAPP --brand "<Tên hiển thị>" --short <VIẾT-TẮT> [--logo <file>]`.
   Script in ra danh sách việc còn lại — làm tiếp từ bước 3 bên dưới (bước đổi chữ cơ học đã xong, còn bảng màu, ảnh và dữ liệu). Chọn khuôn: bản **Chung** cho app bán lẻ thông thường (đây là khuôn mặc định, sẽ chuyển dần sang kiến trúc module); bản **Đại Lý** khi khách có kênh đại lý / CTV Affiliate (đủ vai trò, giá sỉ theo bậc). Mô hình "chỉ đại lý mới mua" đã từng làm ở Chung v0, lấy lại bằng `git show app-chung-agent-v0:PUBLIC/H2BGLOBAL-MINIAPP/index.html`. Nếu khách cần cả hai app thì làm thành hai thư mục riêng (`<TÊN>-MINIAPP` và `<TÊN>-MINIAPP-DAILY`), mỗi app một khóa sessionStorage khác nhau.
   Không copy `Refference/`, `SPEC-*.md` hay ảnh sản phẩm H2B.
3. **Đổi thương hiệu** — `new-project.js` đã làm phần chữ / khóa / logo; còn lại trong bảng "Checklist đổi thương hiệu" bên dưới: màu, SVG minh họa, `RULES`, thẻ GHI CHÚ. Sau bước này dùng
   `grep -n "H2B\|h2b"` để chắc không còn sót chữ H2B.
4. **Thay dữ liệu**: `CATS`, `P` (sản phẩm), ảnh (`scripts/resize-image.ps1`), `VOUCHERS`, `TIERS`,
   `MINORDER`, `SHIP`/`FREESHIP`, `CTV_RATE`, `MEM_TIERS`/`AG_TIERS`, `ME`, `ROLES`, `RULES`, `ROLE_NAV`,
   nội dung trang đại lý / affiliate / mẫu tin nhắn.
5. **Bật/tắt module** theo mô hình kinh doanh (`references/screens.md` → "Bật/tắt theo ngành").
   Bỏ module = bỏ vai trò trong `ROLES`, lối tắt, dòng menu Tài khoản, mục `RULES` tương ứng.
6. **Thêm / chỉnh màn theo ảnh tham khảo** mà khách gửi (`references/architecture.md` → "Thêm màn hình").
7. **Tự kiểm tra** (`references/verification.md`): syntax, ảnh từng màn (khung điện thoại), trang ngoài
   1500×1000, luồng bấm các nút mới, mobile 390px / 360px không tràn ngang.
8. **Báo cáo + mở cho người dùng xem** (Windows: `Start-Process msedge <đường dẫn index.html>`; macOS: `open <đường dẫn index.html>`),
   hỏi có push không.

### Checklist đổi thương hiệu

| Vị trí trong `index.html` | Đổi thành |
|---|---|
| `<title>`, `<meta name="theme-color">` | Tên khách · Mini App Demo, màu chủ đạo |
| `:root{--g;--g2;--gold;--ink;...}` | Bảng màu khách (`--g` = màu chính của nút/tab active, `--g2` = nền nhạt của màu chính) |
| Nền header `.top`, `.hero`, `.hero-wrap::before` (đang `#111`) | Màu header theo thương hiệu |
| `assets/h2b-logo.jpg` (panel trái, OA chat, mẫu tin nhắn) | Logo khách — đặt tên `assets/logo.jpg` và sửa mọi chỗ tham chiếu |
| `.eyebrow`, `.lead` ở cột 1 | Mô tả mô hình của khách (1–2 câu) |
| Khóa lưu `sessionStorage.h2b_chung` hoặc `h2b_daily` (hàm `load`/`save`) | Khóa riêng của từng app, ví dụ `sessionStorage.abc_chung`. **Hai app cùng tên miền không được dùng chung khóa** (trạng thái vai trò của app này làm app kia lỗi) |
| Chuỗi "H2B Global" (OA chat, tin nhắn, chào mừng, ghi chú) | Tên OA của khách |
| Mã đơn `H2B…`, `DH…H2B`, "Truy cập H2B Shop", email `@h2bglobal.demo` | Tiền tố / tên shop của khách |
| `WELCOME_ILL`, `AFF_ILL`, `SHARE_ILL` (SVG minh họa) | Giữ hình, đổi màu theo thương hiệu |
| Nhãn chữ "H2B" trong `shapeSvg` (hình sản phẩm minh họa) | Tên viết tắt của khách |
| `RULES` | Viết lại theo chính sách khách |
| Thẻ GHI CHÚ cột 3 | Danh sách những gì là dữ liệu minh họa |

## Bài học đã trả giá (đừng lặp lại)

- **Popup nhấp nháy khi bấm +/−**: mỗi lần `draw()` vẽ lại toàn bộ, popup chạy lại hiệu ứng mở và mất vị
  trí cuộn. Template đã xử lý bằng `_last` + `KEEP_SCROLL` + lớp `.lay.still`. Không xóa cơ chế này; vùng
  cuộn mới trong popup/overlay phải thêm vào `KEEP_SCROLL`.
- **Thêm thuộc tính `data-xxx` mới mà bấm không ăn**: phải thêm `[data-xxx]` vào danh sách `closest(...)`
  của bộ lắng nghe click duy nhất.
- **Khung điện thoại lệch phải trên điện thoại thật**: không dùng `transform:scale` (không co chỗ chiếm).
  Template dùng `fitPhone()` đặt `zoom` khi màn ≤1180px + lưới `minmax(0,1fr)`. Giữ nguyên.
- **Bọc phần tử trong `div` mới làm nó co theo chữ** (ví dụ nút vai trò): nhớ giữ `width:100%`.
- **Thẻ con trong khung chat bị bóp** (flex column): con của vùng chat cần `flex:none`.
- **Ảnh tràn khỏi thẻ**: khung ảnh cần `overflow:hidden` + chiều cao cố định, thẻ cha `flex:none`.
- **Ảnh người dùng gửi có thể trùng nhau**: kiểm tra md5 trước khi gán (`Get-FileHash`); nếu trùng thì
  dùng phần có được và báo lại để họ gửi bù.
- **Trùng tên `const`** (ví dụ khai báo lại `esc`) làm chết cả trang → luôn chạy `scripts/syntax-check.js`.
- **Máy Windows của người dùng không có Python**: dùng Node cho script sửa file (mẫu `scripts/edit-helper.js`: chuẩn hóa CRLF, khớp chính xác theo số lần, chỉ ghi khi mọi thay đổi khớp), PowerShell
  System.Drawing để resize ảnh (`scripts/resize-image.ps1`, có `-Mode scale`).
- **Sót tham chiếu khi bỏ tính năng**: sau khi gỡ popup / nút / vai trò, grep khóa của nó trong `index.html`, spec, `variants-*.json`, `flow-example-*.js`, `references/` — phải ra 0 kết quả.
- **Khung ảnh sai tỉ lệ làm cắt chữ trên ảnh banner**: khớp `aspect-ratio` của khung với tỉ lệ ảnh khách gửi (thường 16:9).
- **Lệnh chụp dài vượt timeout 120 giây**: chụp từng nhóm bằng `ONLY=`.
- **Phiên Claude có thể chạy trong một worktree khác với checkout người dùng chỉ định** (ví dụ worktree trên ổ C: trong khi dự án ở `E:\PROPOSAL\CNV-PROPOSAL`): `cd` về đúng checkout trong mỗi lệnh và dùng đường dẫn tuyệt đối. Nhớ rằng skill chỉ có trong checkout đã chứa thư mục `.claude/skills/`.
- **Edge headless**: `--screenshot=` phải là đường dẫn tuyệt đối; cửa sổ không nhỏ hơn ~477px nên kiểm tra
  mobile bằng iframe (`scripts/mobile-check.js`).
- **Thư mục làm việc**: làm trên checkout mà người dùng chỉ định (trên máy Windows của người dùng là `E:\PROPOSAL\CNV-PROPOSAL`, nhánh `main`;
  máy khác như Mac mini thì là nơi họ `git clone` repo), không làm trong worktree tạm nếu không được bảo.
