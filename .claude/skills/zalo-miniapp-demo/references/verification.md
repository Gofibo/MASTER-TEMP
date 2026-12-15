# Tự kiểm tra trước khi báo xong

Bắt buộc sau mỗi đợt sửa. Script nằm ở `.claude/skills/zalo-miniapp-demo/scripts/`, chạy bằng Node
(có sẵn trên máy) + Microsoft Edge. Ảnh ra đặt trong thư mục scratchpad của phiên, **không** đặt trong repo.

Trong các lệnh dưới: `SK=.claude/skills/zalo-miniapp-demo/scripts`, `APP=PUBLIC/<TÊN>-MINIAPP`,
`OUT=<scratchpad>/shots` (đường dẫn tuyệt đối).

## 1. Cú pháp

```bash
node $SK/syntax-check.js $APP          # phải in SYNTAX_OK
```

## 2. Ảnh chụp từng màn

```bash
cp $SK/variants-chung.json <scratchpad>/variants.json      # lần đầu (bản Chung; bản Đại Lý dùng variants-daily.json); sửa/thêm biến thể theo dự án
PHONE=1 node $SK/shots.js $APP $OUT <scratchpad>/variants.json 445 920      # chỉ khung máy
ONLY=retail-home,agent-home node $SK/shots.js $APP $OUT/full <scratchpad>/variants.json 1500 1000   # cả trang ngoài
```

- Biến thể = các trường state ghi đè lên `init()`, ví dụ
  `"agent-sheet": {"role":"agent","screen":"detail","pid":1,"stack":["home"],"sheet":"cart","sq":4}`.
  Thêm `_scroll:1` (cuộn cuối), `_mid:520` (cuộn tới), `_js:"msgScroll()"` (chạy JS sau khi vẽ).
- **Mở từng ảnh ra xem** (Read ảnh PNG). Soi: chữ tràn/xuống dòng xấu, ảnh tràn khung, dấu tiếng Việt,
  khoảng trắng thừa, nút bị che bởi tab bar/footer, màu đúng thương hiệu, so với ảnh tham khảo.
- Mỗi màn mới thêm → thêm biến thể. Màn dài → thêm biến thể `-bottom` với `_scroll:1`.

## 3. Luồng bấm

```bash
node $SK/flow.js $APP <scratchpad>/test.js
```
Viết `test.js` cho các nút vừa thêm (mẫu: `$SK/flow-example-chung.js` cho bản Chung, `$SK/flow-example-daily.js` cho bản Đại Lý). Kiểm tra cả: đi tới, quay lại, đổi vai trò giữa
chừng, giỏ trống. Kết quả có `MISSING` hoặc `ERROR` → lỗi.

Kiểm tra riêng popup có số lượng: sau khi bấm +/− thì `.lay` phải có class `still` và `#body` giữ nguyên vị trí cuộn.

Mẹo chạy script:
- Công cụ shell có timeout 120 giây. Chụp cả bộ biến thể sẽ vượt → luôn dùng `ONLY=a,b,c` (vài biến thể mỗi lần) và `timeout 110`, hoặc chạy nền.
- Mở **ảnh trang đầy đủ** (1500×1000) cho thay đổi ở trang ngoài (panel trái, GHI CHÚ, logo); mở **ảnh khung máy** cho thay đổi trong app.
- Đọc từng dòng log của flow test, không chỉ đếm `MISSING/ERROR`: log phải chứa đúng trạng thái kỳ vọng (`screen=agentForm`, `sheet=oa`...). Gặp lỗi trước hết nghi **test** (xem `playbook.md` §6.6).
- Điều Edge headless không kiểm được: chân trang trên điện thoại (`.stage` có `min-height:100vh`), hiệu ứng chạm. Ghi rõ "chưa kiểm bằng mắt" trong báo cáo.

## 4. Điện thoại thật

```bash
node $SK/mobile-check.js $APP $OUT      # 390px và 360px: SW phải bằng CW, có zoom < 1
```

## 5. Cho người dùng xem

```powershell
Start-Process msedge "<đường dẫn tuyệt đối>\PUBLIC\<TÊN>-MINIAPP\index.html"   # Windows
```
```bash
open "<đường dẫn tuyệt đối>/PUBLIC/<TÊN>-MINIAPP/index.html"                       # macOS
```
Chưa chạy `node scripts/doctor.js` trên máy này thì chạy trước (kiểm Node, Edge/Chrome, công cụ resize ảnh).
Nếu đang chạy trong Orca, có thể ghép ảnh chụp vào một trang HTML trong `$ORCA_CHAT_SCRATCH_DIR` và hiển thị
inline bằng skill `orca-chat-visuals` (trang có ảnh cục bộ thì không chạy script).

## Báo cáo mẫu

| Hạng mục | Đã làm | Ghi chú |
|---|---|---|
| Màn X | Bám ảnh ref N, đổi màu theo brand | Dữ liệu MINH HỌA |
| Kiểm tra | Syntax OK · 12 ảnh đã xem · luồng 8/8 · mobile 390/360 không tràn | |

Cuối báo cáo: chưa push — hỏi người dùng có push không.
