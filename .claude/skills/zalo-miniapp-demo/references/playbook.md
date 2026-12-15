# Playbook: làm ra một Zalo Mini App demo từ đầu đến khi bàn giao

Đây là bản "làm theo từng bước" rút ra từ quá trình làm hai app H2B Global (Chung + Đại Lý). Đọc file này
**đầu tiên** khi nhận yêu cầu dựng / sửa một demo. Chi tiết kỹ thuật nằm ở `architecture.md`, danh mục màn
ở `screens.md`, kiểm tra ở `verification.md`.

## 0. Hiểu người dùng và cách làm việc

- Người dùng là **người không lập trình**, viết tiếng Việt (xưng "tớ / cậu"), làm mockup đề xuất cho khách của CNV.
  Họ nói bằng hành vi người dùng cuối ("bấm vào Ưu đãi thì hiện popup…"), không nói bằng code.
- Họ thường gửi **ảnh chụp màn hình có khoanh/đánh số** cùng yêu cầu. Mỗi ảnh là một màn hoặc một vị trí
  cần sửa. Đọc kỹ chữ trong ảnh (tên màn, nhãn nút) để biết chính xác họ chỉ chỗ nào.
- Mô hình kinh doanh hay **đổi giữa chừng** (ví dụ: bản Chung đổi từ "ai cũng mua" sang "chỉ đại lý mới
  mua" rồi lại về bán lẻ). Khi yêu cầu làm đổi quy tắc nghiệp vụ, **chưa sửa code**: viết lại cách mình hiểu bằng tiếng Việt,
  nêu các điểm còn mơ hồ thành **bảng lựa chọn có khuyến nghị** (a/b/c/d), chờ người dùng chốt rồi mới làm.
  Người dùng thích kiểu này và đã nhiều lần trả lời gọn "B ổn / C khuyến nghị / D đúng".
- Yêu cầu nhỏ, rõ (đổi chữ, bỏ một nút, thêm ảnh) thì **làm luôn**, không hỏi lại.
- Làm kiểu **sửa tới đâu xong tới đó**, không kế hoạch nhiều giai đoạn. Báo cáo ngắn, có bảng, có khuyến nghị.
- Nếu một yêu cầu kéo theo hệ quả mà người dùng chưa nói (ví dụ "chặn Ưu đãi với Guest" kéo theo "thành viên
  chưa là đại lý thì sao?"), **chọn phương án hợp lý nhất, làm, và nói rõ trong báo cáo** để họ sửa nếu không đúng.
- Dọn sạch những thứ người dùng bảo bỏ: popup, nút, nhãn, chip ở bảng trái, dòng `RULES`, mục spec,
  biến thể chụp màn, đoạn trong flow test. Bỏ một thứ mà còn sót tham chiếu là lỗi.

## 1. Chọn khuôn và chuẩn bị

1. Đọc `brief-template.md`, hỏi gộp một lần những gì bắt buộc còn thiếu.
2. Chọn khuôn trong bảng ở `SKILL.md` rồi chạy `scripts/new-project.js` (copy khuôn trong `templates/` sang `PUBLIC/<TÊN>-MINIAPP/` và đổi thương hiệu). **Không viết lại từ đầu.**
3. Làm trên checkout người dùng chỉ định (máy Windows của họ: `E:\PROPOSAL\CNV-PROPOSAL`, nhánh `main`; máy khác: nơi họ clone repo). Phiên Claude có thể chạy
   trong một worktree khác trên ổ C: — luôn dùng đường dẫn tuyệt đối trên E:, `cd` trong mỗi lệnh Bash.
4. Đổi thương hiệu theo checklist ở `SKILL.md`, thêm logo CNV CDP (mục 6.4 dưới).
5. Hai app cùng tên miền phải dùng **khóa sessionStorage khác nhau**.

## 2. Mô hình hóa nghiệp vụ trước khi viết code

Mọi demo dạng này là **một máy trạng thái theo vai trò** + **một bộ cổng chặn hành động**. Viết hai bảng này ra
(trong spec) trước khi code.

### 2.1 Bảng vai trò (bản Chung hiện tại: bán lẻ)

| Vai trò (`S.role`) | Ý nghĩa | Mua được? | Chuyển sang |
|---|---|---|---|
| `guest` | Chưa đăng ký thành viên | Không | `retail` khi cho phép tên + SĐT |
| `retail` | Thành viên | Có | `guest` (chỉ khi giả lập đổi vai trò, giỏ bị xóa) |

Bản đại lý đời đầu (`app-chung-agent-v0`) có thêm `pending`, `agent`, `affpending`, `ctv` — dùng làm mẫu khi khách có kênh đại lý (xem `screens.md` module K, J, O).
Sau khi nạp state phải có `if(!ROLES[S.role])S.role='retail'` để dữ liệu cũ trong sessionStorage không làm hỏng app.

### 2.2 Bảng cổng chặn (gating)

Mỗi hành động bị chặn có **một hàm cổng** trả `true` nếu đã chặn (và tự mở màn/popup thay thế). Gọi ở đầu mọi nơi thực hiện hành động đó, dạng `if(needX())return;`.

| Cổng | Chặn ai | Chuyển tới đâu |
|---|---|---|
| `needLogin()` | `guest` | `openReg()` → popup xin quyền Zalo (tên + SĐT) → thành `retail` |
| `needOffers()` | `guest` | Popup Quan tâm OA → xin quyền → `S.afterReg='offers'` đưa thẳng vào Ưu đãi |

Quy tắc UX người dùng đã chốt:
- Chuỗi nhiều bước dùng cờ trạng thái tạm (`S.afterOa`, `S.afterReg`): popup OA xong (Quan tâm *hoặc* Để sau) thì tự mở bước kế tiếp; các đường thoát khác (đóng popup, Từ chối) phải **xóa cờ**.
- Cổng đặt ở **bộ lắng nghe click** cho điều hướng (`data-tab`, `data-go`) để mọi lối vào (tab, icon, dòng menu, thẻ trong tin nhắn) bị chặn cùng một chỗ.
- Khi đổi vai trò từ panel trái mà màn đang mở không còn được phép thì đưa về trang chủ.
- Với mô hình "chỉ đại lý mới mua" (tag `app-chung-agent-v0`): thành viên chưa duyệt bấm mua / Ưu đãi thì vào thẳng form đăng ký đại lý, **không** hỏi bằng popup.

### 2.3 Giá và khuyến mãi

Giá lẻ `p.p`, giá gốc `p.op` (gạch). Flash Sales ghi đè giá bằng `FLASH[id].price` thông qua `unit(p)` / `oldP(p)`, nên mọi nơi hiển thị và tính tiền (thẻ, chi tiết, popup, giỏ, thanh toán) đều đồng bộ. Hàm cần có: `unit`, `oldP`, `shipFee`, `discOf`, `selTotal`.

## 3. Công thức cho các thay đổi hay gặp

| Việc | Làm thế nào |
|---|---|
| Thêm vai trò | `ROLES` + `ROLE_NAV` + `RULES[role]` + nút Admin trong `draw()` + `isAg()`/`needBuyer()` nếu liên quan quyền mua + xóa giỏ khi chuyển + biến thể chụp màn |
| Thêm lối tắt trang chủ | Dòng trong `SHORTCUTS` (`[đích, icon, NHÃN]`); đích đặc biệt xử lý trong nhánh `d.go` (ví dụ `agentEntry` rẽ theo vai trò) |
| Thêm dòng menu Tài khoản | Trong `V.account`, dùng `data-go`; nhớ rằng cổng chặn ở listener sẽ áp dụng |
| Thêm popup đáy | `SH.ten()` + mở bằng `S.sheet='ten'` (chi tiết `architecture.md` §5) |
| Thêm thuộc tính `data-xxx` | **Thêm vào chuỗi `closest(...)`** của listener click, nếu không bấm không ăn |
| Thêm mẫu tin nhắn OA | `MSG.ten()` + thẻ `ROLE_NAV` màu xanh (`msg-ten`); viết theo đối tượng nhận (đại lý: số lượng lớn, tổng tiền lớn) |
| Đổi ảnh | Resize bằng `scripts/resize-image.ps1` (có `-Mode scale` giữ tỉ lệ), đặt `assets/`; khung ảnh và `fit` phải khớp tỉ lệ ảnh (ảnh banner 16:9 → khung `aspect-ratio:16/9`, `object-fit:cover`; nếu để 16:10 sẽ cắt chữ ở mép) |
| Bỏ một tính năng | Grep tên khóa (`agentAsk`, `agentYes`...) ra 0 kết quả trong `index.html`, spec, `variants-*.json`, `flow-example-*.js`, `references/` |
| Mô phỏng người thứ hai (link giới thiệu) | Xem `screens.md` module O (mã nguồn ở git tag `app-chung-agent-v0`) |

## 4. Vòng lặp cho mỗi yêu cầu của người dùng

1. Đọc yêu cầu + ảnh. Xác định chính xác màn / vai trò / vị trí. Nếu đổi nghiệp vụ → mục 0 (xác nhận trước).
2. Grep trong `index.html` các khóa liên quan, đọc các đoạn đó (đừng đọc cả file 1300 dòng).
3. Sửa bằng **script Node** (`scripts/edit-helper.js`) — không sửa tay nhiều chỗ bằng nhiều lệnh nhỏ rời rạc.
4. `syntax-check.js` → `flow.js` với flow test đã cập nhật → `shots.js` với `ONLY=` các biến thể bị ảnh hưởng.
5. **Mở ảnh ra xem thật** (Read file PNG). Soi từng chi tiết người dùng yêu cầu có đúng chưa.
6. Đồng bộ **sáu nơi** nếu hành vi thay đổi (đây là chỗ hay sót nhất):

   | Nơi | Cập nhật gì |
   |---|---|
   | `index.html` | Code + `RULES` + `ROLE_NAV` + lead / GHI CHÚ ở cột 1, 3 |
   | `SPEC-*.md` cạnh app | Bảng vai trò, luồng đăng ký, quy tắc nghiệp vụ |
   | `scripts/flow-example-*.js` | Bước test mới / bỏ bước đã xóa |
   | `scripts/variants-*.json` | Biến thể mới / bỏ biến thể trỏ tới thứ đã xóa |
   | `references/*.md`, `SKILL.md` | Nếu khuôn mẫu đổi |
   | Memory (nếu là quyết định lâu dài của người dùng) | Ví dụ "không động đến app Đại Lý nữa" |

7. Báo cáo bằng bảng, nêu phần tự quyết định thêm. **Chưa commit.** Chờ "push đi".

## 5. Commit / push

- Chỉ khi người dùng bảo ("push đi"). Branch hiện tại `main`; `git add` **từng đường dẫn cụ thể**.
- **Không bao giờ** thêm `PUBLIC/H2BGLOBAL-MINIAPP/Refference/` (ảnh chụp app bên thứ ba có dữ liệu cá nhân) và các
  thư mục dự án khác đang untracked (`PUBLIC/RED-WOK/redwok-miniapp/`, `TEMPLATE-RETAIL/`).
- Cuối thông điệp commit thêm dòng `Co-Authored-By: …` theo hướng dẫn của phiên.
- Quy trình: `git add … && git commit && git pull --rebase && git push`, rồi `git log --oneline -2` và `git status -sb`
  để xác nhận đồng bộ. Báo lại hash commit; trang có thể mất vài phút để Cloudflare cập nhật.
- Có thể có cảnh báo "LF will be replaced by CRLF" — vô hại.

## 6. Những điểm kỹ thuật dễ vấp (rút từ thực tế)

1. **Không dựa vào Python hay công cụ riêng của một hệ điều hành.** Sửa file bằng Node (`edit-helper.js`), resize ảnh bằng `node scripts/resize-image.js` (tự chọn PowerShell / `sips` / ImageMagick). Nếu gọi thẳng `.ps1` trên Windows phải kèm `-NoProfile -ExecutionPolicy Bypass -File …` (máy chặn chạy script mặc định).
2. **Kết thúc dòng.** Có lúc `index.html` là CRLF, có lúc LF. Script sửa phải chuẩn hóa về LF khi so khớp và ghi lại
   đúng kiểu ban đầu (`edit-helper.js` đã làm). Khi `Edit` thất bại vì đoạn nhiều dòng không khớp, nguyên nhân thường là CRLF.
3. **Khớp chính xác, đếm số lần.** Hàm `rep(a,b,n)` ném lỗi nếu số lần xuất hiện ≠ n và chỉ ghi file ở cuối →
   không bao giờ để file sửa dở.
4. **Dùng `s.replace(a, () => b)`** (hàm) chứ không `replace(a, b)` khi `b` chứa `$`.
5. **Chạy lệnh dài.** Công cụ shell có timeout 120 giây; `shots.js` chụp cả bộ sẽ vượt. Dùng `ONLY=a,b`,
   `timeout 110`, hoặc chạy nền.
6. **Flow test hỏng do test, không phải do app** (đã gặp): giỏ không tự nạp lại (gán `S.cart` trực tiếp), voucher có
   điều kiện tối thiểu (dùng giỏ đủ lớn), nút `[data-home]` chỉ có ở một số màn (gán `S.screen='home'; draw()`),
   hành động có `setTimeout` (gọi thẳng hàm thay vì chờ). Sửa test trước khi nghi app.
7. **`.btn.gold`** phải tự đặt `color:#fff` (lớp `.gold` ghi đè màu chữ).
8. **Tên dài làm xuống dòng số điện thoại** trong danh sách → rút gọn tên mẫu.
9. **Chụp mobile không thấy chân trang**: `.stage` có `min-height:100vh` mà Edge headless chỉ chụp viewport, nên
   không chứng minh được chân trang trên điện thoại. `mobile-check.js` chỉ chứng minh không tràn ngang. Nói thẳng
   với người dùng là chưa kiểm bằng mắt và nhờ họ xem trên điện thoại thật.
10. **Ảnh người dùng gửi nằm trong thư mục tạm của phiên** (`…\scratchpad\..\images\NN.png`, đánh số theo thứ tự gửi).
    Đọc ảnh bằng Read để biết nội dung, ghép đúng ảnh với đúng bài / sản phẩm, rồi resize vào `assets/` với tên có nghĩa
    (`news-chong-nang.jpg`).

## 7. Danh sách kiểm trước khi nói "xong"

- [ ] `syntax-check.js` = `SYNTAX_OK`
- [ ] `flow.js` + flow example: không `MISSING` / `ERROR`, và các dòng log đúng kỳ vọng (đọc, đừng chỉ đếm lỗi)
- [ ] Đã xem ảnh chụp của **mọi màn đã sửa**, ở khung điện thoại và (nếu đổi trang ngoài) cả 1500×1000
- [ ] `mobile-check.js`: không tràn ngang ở 390px / 360px
- [ ] Grep không còn sót khóa của thứ đã bị bỏ
- [ ] Spec, variants, flow example, RULES đã đồng bộ
- [ ] `git status`: chỉ có file của dự án; chưa commit nếu người dùng chưa bảo
