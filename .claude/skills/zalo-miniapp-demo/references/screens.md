# Danh mục module và màn hình trong template

Mô tả **bản đầy đủ** (App Mô Phỏng Tính Năng Đại Lý, `PUBLIC/H2BGLOBAL-MINIAPP-DAILY/`). **App Mô Phỏng Chung** (`PUBLIC/H2BGLOBAL-MINIAPP/`) là **bản bán lẻ không có đại lý / Affiliate**: chỉ module A–I, L, M, N + **Flash Sales (module Q)**; trang chủ có 4 icon Ưu đãi · Flash Sales · Tin tức · Tài khoản. Bản Chung đời đầu theo mô hình "chỉ đại lý được mua" (có module K, Affiliate J và module O bên dưới) được giữ ở git tag `app-chung-agent-v0`.

Tên trong ngoặc là khóa trong code (`V.xxx`, `SH.xxx`, `SHARE.xxx`). "Ref" là loại ảnh tham khảo đã dùng
(bộ ảnh "MINI APP MẪU", "AFFLIATE MẪU", "MẪU TIN NHẮN" của CNV) — với dự án mới, bám ảnh khách gửi.

## Vai trò mặc định (`ROLES`)

| Khóa | Nhãn | Trải nghiệm |
|---|---|---|
| `guest` | Guest – chưa đăng ký thành viên | Xem giá lẻ; vào app bật popup Quan tâm OA; thêm giỏ/đặt hàng → popup đăng ký |
| `retail` | Thành viên (khách lẻ) | Mua giá lẻ, voucher, hạng thành viên |
| `affpending` | Đã đăng ký Affiliate – chờ duyệt | Như khách lẻ; nút Admin duyệt/từ chối |
| `ctv` | CTV (Affiliate) đã duyệt | Giá lẻ + hoa hồng; trang Săn thưởng |
| `pending` | Đã gửi đăng ký đại lý – chờ duyệt | Như khách lẻ + voucher chờ duyệt; nút Admin duyệt/từ chối |
| `agent` | Đại lý đã duyệt | Giá sỉ theo bậc, tab bar riêng, đơn tối thiểu; nút Admin thu hồi |

### Vai trò của bản Chung (`PUBLIC/H2BGLOBAL-MINIAPP/`)

| Khóa | Nhãn | Mua được? | Ghi chú |
|---|---|---|---|
| `guest` | Guest | Không | Popup OA khi vào app; Thêm giỏ → xin quyền Zalo; Ưu đãi → OA → xin quyền → vào thẳng Ưu đãi |
| `retail` | Thành viên | Có (giá lẻ / giá flash) | Voucher, Flash Sales, đơn hàng, điểm, hạng |

Header trang chủ chỉ hiện **tên + SĐT**, không gắn thẻ trạng thái. Chi tiết cổng chặn: `playbook.md` §2.

Thẻ điều hướng con (`ROLE_NAV`) của bản Đại Lý:
- Khách lẻ: Ưu đãi · Giỏ hàng · Thanh toán · *Tin cảm ơn* · *Tin voucher*
- CTV: Hoa hồng của tôi · Thành viên của tôi
- Đại lý: Chính sách · *Tin xác nhận đơn* · *Tin thanh toán* · *Tin giao hàng*

(*nghiêng* = thẻ xanh mở mẫu tin nhắn OA)

## Module

### A. Khung chung — luôn có
Trang ngoài 3 cột, khung máy, status bar, header kiểu Zalo (capsule ••• ✕), tab bar 5 nút
(`Trang chủ · Sản phẩm · Giỏ hàng · Ưu đãi · Tài khoản`; đại lý thay Ưu đãi bằng `Đơn hàng`), toast,
phóng to, thiết lập lại, co giãn mobile.

### B. Guest + Quan tâm OA + Đăng ký thành viên
- Vào với vai trò guest → popup **Quan tâm OA** (`SH.oa`: Để sau / Quan tâm).
- Trang chủ có **thẻ Quan tâm OA** (`oaCard`) — ẩn khi đã quan tâm và với đại lý.
- Header "Xin chào, Guest / Chạm để đăng ký thành viên".
- Tab Tài khoản có thẻ **Đăng ký thành viên** → popup **xin quyền Zalo** (`SH.reg`: Tên + SĐT, Từ chối / Cho phép;
  thiếu quyền SĐT thì báo lỗi) → thành `retail`, header góc trái hiện tên + SĐT.
- `needLogin()` chặn thêm giỏ / mua / thanh toán khi là guest.

### C. Trang chủ (`home`)
Header chào → banner ảnh (`assets/banner-home.jpg`, chấm trang) → hàng lối tắt tròn
(`SHORTCUTS`: ĐẠI LÝ · AFFILIATE · ƯU ĐÃI · LIÊN HỆ; đại lý dùng `AGENT_SHORTCUTS` 3 nút: GIỎ HÀNG · ƯU ĐÃI · CHÍNH SÁCH)
→ thẻ OA → banner mời làm đại lý (chỉ khách lẻ) → "Sản phẩm nổi bật" lưới 2 cột.

### D. Sản phẩm (`list`) + Chi tiết (`detail`)
- Chips danh mục, lưới thẻ (ảnh, tên, giá, giá gạch, tag), nút **+** mở popup thêm giỏ; thanh giỏ dưới đáy khi có hàng.
- Chi tiết: ảnh bấm đổi kiểu, giá, khối thông tin, "Thông tin hoa hồng" (CTV), nút Chia sẻ, mô tả; footer:
  Chat ngay (mở OA) · Thêm vào giỏ · Mua ngay.
- Popup **thêm giỏ** (`SH.cart`): bước số lượng, kho; đại lý thấy bậc chiết khấu hiện tại + gợi ý "mua thêm N để đạt −X%".

### E. Giỏ hàng (`SH.cartList`, popup cao)
Chọn từng món / chọn tất cả, xóa đã chọn, +/−, tiết kiệm; đại lý thấy cảnh báo chưa đủ đơn tối thiểu (nút thanh toán mờ).

### F. Thanh toán (`checkout`)
Người nhận + địa chỉ (đổi qua Sổ địa chỉ `addrBook`, popup thêm/sửa `SH.addr`) → dải viền thư → sản phẩm đã chọn
→ ghi chú → mã giảm giá (`SH.voucher` + ô nhập mã) → phương thức (`SH.pay`: COD / chuyển khoản) → tạm tính,
giảm giá, phí ship → **Đặt hàng** → tạo đơn, chuyển sang Đơn hàng.

### G. Đơn hàng (`orders`)
4 tab theo `ORDER_ST` (Chờ thanh toán · Đang xử lý · Đang giao · Đánh giá), thẻ đơn có thông tin chuyển khoản khi
chờ thanh toán, nút giả lập bước tiếp theo (Tôi đã chuyển khoản → H2B giao hàng → Đã nhận hàng → Đánh giá).

### H. Ưu đãi (`offers`)
2 tab: Tất cả · Ưu đãi của tôi (đếm số), thẻ voucher dạng vé (`vcCard`), Lưu / Dùng ngay.

### I. Tài khoản (`account`) + Hạng (`tier`) + Điểm (`points`) + Hồ sơ (`profile`)
Header tên/SĐT, thẻ hạng + thanh tiến độ, trạng thái đơn (icon), danh sách menu (Sổ địa chỉ, Ưu đãi, Săn thưởng,
Đăng ký đại lý...). Trang hạng có tab từng hạng + quyền lợi.

### J. Affiliate / CTV ("Săn thưởng")
`affiliateInfo` (giới thiệu + Tham gia) → `affPending` (đang phê duyệt; Admin duyệt ở panel) → `affDash`:
tab **Hoa hồng của tôi** (tuần này/tuần trước, biểu đồ, số liệu, Rút tiền, lịch sử `affHistory`) và
tab **Thành viên của tôi** (5 thành viên mẫu → `affMember`). Chia sẻ sản phẩm: `SHARE.modal` → `SHARE.pick`
(chọn bạn Zalo) → `SHARE.chat` (thẻ sản phẩm trong chat); Sao chép link kèm mã giới thiệu.

### K. Đại lý (kênh sỉ)
`agentInfo` (giới thiệu, quyền lợi, **điều kiện đặt hàng đại lý** `agentTerms()` 8 mục, quy trình) → `agentForm`
→ `pending` (chờ duyệt, voucher riêng) → Admin duyệt → chế độ đại lý: giá theo bậc SKU, đơn tối thiểu theo tổng giỏ,
miễn ship, tab Đơn hàng, `agentPolicy` (Chính sách đại lý: hạng hiện tại + điều kiện + Cần hỗ trợ → OA).
Admin thu hồi → về khách lẻ.

### L. Liên hệ → Zalo OA chat (`SHARE.oa`)
Xem `architecture.md` §10.

### M. Mẫu tin nhắn Zalo OA (`SHARE.msg`)
| Mẫu | Đối tượng | Nội dung chính | Nút |
|---|---|---|---|
| `order` Xác nhận đơn hàng | Đại lý (đơn số lượng lớn) | ĐẶT HÀNG THÀNH CÔNG + bảng: Mã đơn, Điện thoại, Thời điểm, Số lượng, Trạng thái, Giá tiền | Xem chi tiết đơn hàng → Đơn hàng / Chờ thanh toán |
| `pay` Xác nhận thanh toán | Đại lý | XÁC NHẬN THANH TOÁN THÀNH CÔNG | Xem chi tiết đơn hàng → Đang xử lý |
| `ship` Giao hàng thành công | Đại lý | GIAO HÀNG THÀNH CÔNG! | Truy cập Shop → Trang chủ |
| `thanks` Cảm ơn khách hàng | Khách lẻ | Xin chào…, cảm ơn đã mua… | TRUY CẬP MINI APP |
| `voucher` Tặng voucher | Khách lẻ | Logo lớn, tiêu đề, "Gửi bạn…", ô voucher (giá trị, điều kiện, HSD), trả lời nhanh | Xem mã ưu đãi → Ưu đãi của tôi · Truy cập Mini App |

Có thể bổ sung cùng khuôn: chúc mừng sinh nhật, báo thăng hạng thành viên.

### N. Tin tức (chỉ có ở bản Chung; ref "7 TIN TỨC")
`V.news` + `V.newsDetail`, dữ liệu `NEWS` / `NEWS_TABS`. Header đổi ô tiêu đề thành **thanh tìm kiếm** (màn trả thêm `hmid` để thay phần tiêu đề của header), tab danh mục, mục "Tin tức mới nhất" + lưới 2 cột (ảnh, tiêu đề tối đa 3 dòng, giờ, lượt xem). Bài chi tiết: ảnh, danh mục, nội dung, thẻ "Sản phẩm trong bài" → chi tiết sản phẩm. Ảnh bài: ưu tiên ảnh banner 16:9 do khách cung cấp (`assets/news-*.jpg`, `fit:'cover'`, khung `.ni`/`.nimg` đặt `aspect-ratio:16/9`); nếu chưa có thì dùng lại ảnh sản phẩm với `fit:'contain'`. Thuộc tính `data-ntab`, `data-nid`; state `newsTab`, `nid`. Lối vào: lối tắt TIN TỨC ở trang chủ và thẻ điều hướng `news`.

### O. Giả lập người được mời qua link Affiliate (chỉ ở git tag `app-chung-agent-v0`; sẽ quay lại thành module Affiliate)
Mục đích: cho khách xem trọn vòng đời giới thiệu — đại lý chia sẻ link → người nhận bấm vào → mở Mini App → đăng ký đại lý → đại lý giới thiệu thấy người đó trong danh sách.

- Lối vào: vai trò `ctv` có chip **Mời đại lý mới** (`data-nav="ctv:invite"`) mở thẳng chat chia sẻ; thẻ sản phẩm trong chat bấm được (`.zcl`) và có nút **Giả lập: … bấm vào link** (`.simgo`, hành động `openInvite`).
- `openInvite` chụp ảnh trạng thái (`snap`: role, cart, csel, orders, form, oaFollow, applied, addrs, addrSel) vào `S.invitee={name,phone,by,pid,snap}`, rồi đưa app về trạng thái guest mới tinh, mở trang sản phẩm kèm popup OA.
- `ME` đổi theo `applyMe()` (gọi ở đầu `draw()`): có `S.invitee` thì tên/SĐT là của người được mời. Banner `refBanner()` ghi "… mời bạn trở thành đại lý" ở trang chủ, chi tiết, form.
- Đăng ký xong, `S.newRefs.unshift({n,ph,t,st:'pend',ev:[{k:'reg',t}]})`; Admin duyệt / từ chối cập nhật `newRefs[0].st`. `allMembers()` = `newRefs` + `MEMBERS` (danh sách mẫu).
- Bảng trái hiện `.simbox` (hộp vàng nét đứt) + nút **↩ Kết thúc giả lập** (`inviteExit` → `inviteRestore()` khôi phục `snap`, mở "Đại lý của tôi").
- Khi thêm trường state mới có thể bị người được mời làm bẩn, nhớ đưa vào `snap` và `inviteRestore`.

### P. Logo CNV CDP (mọi demo của CNV)
Dấu "POWERED BY CNV CDP" `.cnvfoot` với ảnh `assets/cnvcdp-logo.png` (lấy từ `PUBLIC/H2BGLOBAL-MINIAPP/assets/`; nền trắng nên dùng `mix-blend-mode:multiply`). Desktop: `position:fixed` góc dưới phải, `pointer-events:none`. Dưới 1180px: `position:static`, căn giữa, đặt ở chân trang (sau khung điện thoại và cột mô tả).

### Q. Flash Sales (bản Chung)
`V.flash` + dữ liệu `FLASH={idSP:{price,total,sold}}`, `FLASH_END`, hàm `fsOf(p)`, `cdText()`. Icon FLASH SALES (`['flash','flash','FLASH SALES']` trong `SHORTCUTS`), thẻ điều hướng `flash`. Màn gồm khối đầu có **đồng hồ đếm ngược** (phần tử `[data-cd]`, cập nhật mỗi giây bằng `setInterval` không gọi `draw()` nên không nhấp nháy) và danh sách dòng `.fsr`: ảnh, tên, giá flash + giá gạch, huy hiệu −x%, thanh đã bán `.fsbar` (≥ 90% → "Sắp hết hàng"), nút Mua ngay (`data-plus`). Giá flash áp ở mọi nơi qua `unit(p)` / `oldP(p)` / `priceBlock` / `tagFor` (thẻ `.t-fs`). Dữ liệu là MINH HỌA, nhớ gắn nhãn.

## Bật/tắt theo ngành

| Mô hình khách | Giữ | Bỏ / đổi |
|---|---|---|
| Bán lẻ + đại lý + CTV (như H2B: mỹ phẩm, thực phẩm chức năng) | Tất cả | — |
| Chỉ bán lẻ (shop thời trang, cửa hàng) | A–I, L, M, N | Lấy bản Đại Lý rồi gỡ module K (checklist bên dưới); bỏ thêm `affpending/ctv` và lối tắt AFFILIATE nếu khách không có Affiliate |
| Chỉ đại lý được mua, giao diện công khai | A–N | Bản mẫu cũ ở git tag `app-chung-agent-v0`. Thêm cổng `needBuyer()` trước mọi chỗ thêm giỏ / mua / thanh toán; giỏ bị xóa khi đổi sang vai trò không mua được |
| Bán lẻ + CTV | A–J, L, M | Bỏ module K |
| Phân phối B2B (chỉ đại lý) | A, C–G, K, L, M | Bỏ guest/CTV; vai trò: chờ duyệt → đại lý; trang chủ dùng lối tắt đại lý |
| F&B (đặt món, giao hàng) | A, B, C, E–I, L, M | Thay D bằng thực đơn + tùy chọn món; bỏ bậc giá sỉ; tham khảo thêm `PUBLIC/REDWOK-MINIAPP` |
| Dịch vụ / phòng khám (đặt lịch) | A, B, C, H, I, L, M | Thay D–G bằng dịch vụ + đặt lịch + lịch hẹn; tin nhắn: xác nhận lịch hẹn, nhắc lịch |

**Checklist gỡ module K (khi khách chỉ bán lẻ thuần; chưa có bản mẫu riêng, bản Chung nay vẫn giữ module K):** danh sách cần gỡ ( sau khi gỡ phải grep `isAg|agent|MINORDER|TIERS|đại lý|pending` ra 0 kết quả liên quan):
- Vai trò `pending`, `agent` trong `ROLES`; `ROLE_NAV.agent`; `RULES.pending/agent` và các dòng nhắc đại lý trong `RULES.guest/retail`.
- Dữ liệu: `TIERS`, `MINORDER`, `PENDING_VOUCHER`, `AG_TIERS`, `AGENT_TABS`, `AGENT_SHORTCUTS`.
- Hàm: `isAg`, `off`; `unit/oldP/shipFee/availV/tierList` rút về nhánh khách lẻ; `agentBanner`, `agentBenefitsCard`, `agentTerms`.
- Màn: `V.agentInfo`, `agentPolicy`, `agentForm`, `pending`; dòng "Đăng ký đại lý" và "Hồ sơ đại lý" ở tab Tài khoản.
- Nhánh `isAg()` trong: thẻ sản phẩm (tag giá đại lý), chi tiết (bảng giá đại lý), popup thêm giỏ (gợi ý bậc), giỏ hàng (bậc, cảnh báo đơn tối thiểu), `sconfirm`, `checkout`, `place`, `oaCard`, `homeHeader`.
- Sự kiện: `regAgent`, `submitAgent`, `data-adm` = approve / reject / revoke; nút Admin đại lý trong `draw()`; `navTo(policy)`.
- Tin nhắn: `AGO/agoTotal/agoQty` → `ORD/ordTotal`; nội dung order/pay/ship viết lại cho khách lẻ (bỏ dòng Số lượng, đổi "đại lý" thành "khách hàng").
- CSS: `.banner`, `.tiers`, `.term`, `.t-ag`, `.gold`.
- Thêm `if(!ROLES[S.role])S.role='retail'` sau khi nạp state để dữ liệu cũ không làm hỏng app.

Bỏ một module phải dọn đủ: vai trò trong `ROLES`/`ROLE_NAV`/`RULES`, nút Admin trong `draw()`, lối tắt, dòng menu
Tài khoản, nhánh trong bộ lắng nghe click, biến thể chụp màn.
