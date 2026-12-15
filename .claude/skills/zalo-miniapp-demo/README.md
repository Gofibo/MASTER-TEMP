# zalo-miniapp-demo — bộ skill dựng demo Zalo Mini App cho đề xuất CNV

Thư mục này **tự đủ**: có khuôn mẫu (`templates/`), script dựng dự án mới, script kiểm tra, tài liệu cho AI.
Chạy được trên Windows, macOS (kể cả Mac mini) và Linux. Chỉ cần **Node 18+** và **Edge hoặc Chrome**.

## Dùng trên máy khác (ví dụ Mac mini ở nhà)

1. Cài Node.js (nodejs.org, bản LTS) và Microsoft Edge hoặc Google Chrome.
2. Lấy code về: `git clone https://github.com/Gofibo/CNV-PROPOSAL.git` (máy đã có thì `git pull`).
3. Mở Claude Code **tại thư mục gốc của repo** → skill `zalo-miniapp-demo` tự được nhận (thư mục `.claude/skills/`).
   - Muốn dùng skill ở **thư mục khác** (repo khác): chép cả thư mục này vào `~/.claude/skills/zalo-miniapp-demo`
     (macOS/Linux: `cp -R .claude/skills/zalo-miniapp-demo ~/.claude/skills/`; Windows: `%USERPROFILE%\.claude\skills\`).
     Có thể dùng symlink để `git pull` xong là cập nhật luôn.
4. Kiểm tra máy: `node .claude/skills/zalo-miniapp-demo/scripts/doctor.js` → phải ra "Sẵn sàng".

## Dựng một dự án mới (cách nhanh nhất)

```bash
node .claude/skills/zalo-miniapp-demo/scripts/new-project.js \
  --template chung --name ABC-MINIAPP --brand "ABC Shop" --short ABC --logo /đường/dẫn/logo.png
```
Script tạo `PUBLIC/ABC-MINIAPP/` (index.html + assets + spec khởi đầu), đổi toàn bộ tên thương hiệu, khóa lưu trạng thái,
logo, rồi in danh sách việc còn lại (dữ liệu ngành hàng, ảnh, màu). Phần đó làm theo `references/playbook.md`.

Hoặc cứ nói với Claude: *"Làm mini app demo cho khách X, ngành Y"* — Claude đọc `SKILL.md` và làm theo quy trình.

## Cấu trúc

| Đường dẫn | Là gì |
|---|---|
| `SKILL.md` | Điểm vào cho AI: nguyên tắc, quy trình, checklist đổi thương hiệu, bài học |
| `references/playbook.md` | **Đọc đầu tiên**: cách làm việc với người dùng, mô hình vai trò + cổng chặn, công thức, vòng lặp sửa → kiểm → báo cáo |
| `references/architecture.md` · `screens.md` · `brief-template.md` · `verification.md` | Kỹ thuật, danh mục màn hình, brief khách, cách tự kiểm tra |
| `templates/chung/` | Khuôn **App Chung** (bán lẻ): Guest / Thành viên, Flash Sales, Ưu đãi, Tin tức, đơn hàng, tin nhắn OA |
| `templates/daily/` | Khuôn **App Đại Lý**: khách lẻ + CTV + đại lý (đổi giao diện khi thành đại lý) |
| `scripts/new-project.js` | Dựng dự án mới từ khuôn |
| `scripts/doctor.js` | Kiểm tra máy đủ đồ nghề |
| `scripts/syntax-check.js` · `shots.js` · `flow.js` · `mobile-check.js` | Tự kiểm tra bằng Edge/Chrome headless |
| `scripts/resize-image.js` | Resize ảnh (Windows PowerShell / macOS `sips` / Linux ImageMagick) |
| `scripts/edit-helper.js` | Mẫu script sửa `index.html` an toàn |
| `scripts/sync-template.js` | Cập nhật khuôn từ app H2B thật sau khi cải tiến |
| `scripts/variants-*.json`, `flow-example-*.js` | Mẫu biến thể chụp màn và flow test cho từng khuôn |

## Giữ khuôn luôn mới

Khuôn trong `templates/` là bản chụp từ app H2B. Khi cải tiến app H2B và muốn dự án sau hưởng lợi:
`node scripts/sync-template.js chung <đường dẫn thư mục app>` (xem `--help`), rồi commit.

## Lưu ý

- Chưa thử chạy trên macOS thật: `resize-image.js` (dùng `sips`) và tìm trình duyệt theo đường dẫn mặc định của Mac được viết
  theo tài liệu. Nếu lỗi, đặt `EDGE=<đường dẫn file chạy của Chrome/Edge>` và báo lại để sửa.
- Không commit thư mục ảnh tham khảo của khách (`Refference/`) vì chứa ảnh chụp app bên thứ ba.
