# Kiến trúc của template (`PUBLIC/H2BGLOBAL-MINIAPP-DAILY/index.html` — bản đầy đủ; bản Chung `PUBLIC/H2BGLOBAL-MINIAPP/index.html` cùng cấu trúc; bản Chung là bản bán lẻ: bỏ module đại lý / Affiliate, thêm `needOffers()`, `V.flash`, `newsCard`)

Một file ~1300 dòng: `<style>` → HTML trang ngoài → một `<script>`. Không framework. Mọi màn hình là
hàm trả chuỗi HTML; `draw()` vẽ lại toàn bộ `#screen` mỗi khi state đổi.

## 1. Thứ tự trong file

| Phần | Nội dung |
|---|---|
| `<style>` đầu | `:root` token màu, trang ngoài (`.stage`, `.panel`, `.card`, `.role`, `.rnav`, `.admin`) |
| `/* phone */` | Khung máy `.phone` 413×872 (viền 8px, bo 55px), `.screen` 393×852, `.top` (status bar 9:41 + `.island` + header `.hrow`), `.body` cuộn, `.tabbar` |
| Các khối CSS theo màn | Mỗi khối có comment `/* tên màn (ref số ảnh) */`: home banner, shortcuts, detail, bottom sheets, checkout, account, tier, offers, orders, address book, product card, cart sheet, share flow, guest/OA, OA chat, mẫu tin nhắn, affiliate |
| `/* zoom */` + `@media` | Overlay phóng to; breakpoint 1180px (xếp dọc 3 cột) và 600px |
| HTML | `main.stage#stage` > `section.panel` · `section.phone#phoneBox` (`#screen` + `#zoomBtn`) · `section.desc-col` (GHI CHÚ + `#reset`, `#rules`); `#zoomOverlay` |
| `<script>` | helper (`$`, `fmt`, `num`, `esc`) → dữ liệu (`CATS`, `P`, `TIERS`, `VOUCHERS`, `PAYS`, `MEM_TIERS`, `AG_TIERS`, `ROLES`, `ROLE_NAV`, `RULES`, `MEMBERS`...) → `icons` + `svgIcon` → hằng điều hướng (`COMMON_TABS`, `AGENT_TABS`, `SHORTCUTS`, `AGENT_SHORTCUTS`, `ORDER_ST`, `ME`) → state (`init/load/save`) → hàm nghiệp vụ (giá, giỏ, voucher, hạng) → helper render (`card`, `thumb`, `homeHeader`...) → `V` (màn) → `SH` (popup đáy) → `MSG` (mẫu tin nhắn) → `SHARE` (overlay toàn màn) → `draw()` → `navTo`, `msgBtn`, OA helper → bộ lắng nghe click → zoom + `fitPhone` → `draw()` |

## 2. State `S`

```js
const init=()=>({role:'retail',screen:'home',stack:[],cat:0,pid:null,cart:{},toast:'',offerTab:'all',
  claimedOffers:[],orders:[],sheet:null,smode:'add',sq:1,gi:0,buyNow:null,pay:null,note:'',vcode:'',
  applied:null,addrs:[...],addrSel:0,picking:false,editAddr:null,ordTab:'proc',tierTab:null,csel:[],
  share:null,shareSel:[],chatTo:0,affTab:'comm',wk:'this',mem:0,memTab:'all',affWd:0,
  oaFollow:false,regName:true,regPhone:true,oaMsgs:[]});
S=Object.assign(init(),load()||{});   // load/save qua sessionStorage.<khóa dự án>
```

| Trường | Ý nghĩa |
|---|---|
| `role` | Vai trò giả lập (khóa của `ROLES`) |
| `screen`, `stack` | Màn hiện tại (khóa của `V`) và ngăn xếp để quay lại |
| `sheet` | Popup đáy đang mở (khóa của `SH`) hoặc `null` |
| `share` | Overlay toàn màn (khóa của `SHARE`: `modal`, `pick`, `chat`, `oa`, `msg`) |
| `cart` `{id:qty}`, `csel` | Giỏ hàng và các id đang chọn để thanh toán |
| `buyNow` | Mua ngay 1 sản phẩm (bỏ qua giỏ) |
| `orders` | `[{id,date,total,items:[{id,q}],st,pay}]`, `st` ∈ `ORDER_ST` (`wait/proc/ship/done`) |
| `msgTpl` | Mẫu tin nhắn đang xem trong `SHARE.msg` |

Nút "Thiết lập lại demo" = `S=init();draw()`. Trường mới phải thêm vào `init()`.

## 3. Render — `draw()`

1. Ghi lại vị trí cuộn của các vùng trong `KEEP_SCROLL` nếu ngữ cảnh (màn/popup/overlay) không đổi.
2. Gọi `V[S.screen]()` → `{title, body, footer?, fcls?, float?}`.
3. Ghép `#screen`: `.top` (status bar + header) · `#body` · `.foot` (nếu có footer) · `float` · `.tabbar`
   (chỉ khi `stack` rỗng và màn nằm trong tab) · lớp popup `SH` · lớp overlay `SHARE` · toast.
4. Header: `home` → `homeHeader()` (avatar + "Xin chào, tên" + SĐT); `account` gốc → `accHeader()`;
   còn lại → nút ‹ (có stack) hoặc nút nhà + tiêu đề + capsule Zalo `CAP` (••• | ✕).
5. Khôi phục cuộn; cập nhật `_last`.
6. Vẽ cột ngoài: `#roles` (vai trò + thẻ `ROLE_NAV`), `#rules` (`RULES[S.role]`), `#admin` (nút duyệt/từ chối/thu hồi theo vai trò).

**Chống nhấp nháy**: nếu popup/overlay/toast vẫn là cái cũ, lớp bọc nhận class `still` → CSS
`.lay.still .sheet,... {animation:none}`. Đừng gỡ; vùng cuộn mới trong popup → thêm `['selector','sheet'|'share']` vào `KEEP_SCROLL`.

## 4. Điều hướng và sự kiện

- `go(name)` đẩy màn hiện tại vào `stack` rồi mở màn mới (cuộn về đầu). `back()` lấy lại.
- Một bộ lắng nghe `click` duy nhất trên `document`, dùng `e.target.closest('[data-...]')`.
  **Thuộc tính mới phải được thêm vào chuỗi selector của `closest(...)`**.

| Thuộc tính | Tác dụng |
|---|---|
| `data-go="screen"` | `go(screen)` (có ngoại lệ: `contact` mở OA chat; `affiliateInfo` rẽ theo vai trò) |
| `data-tab="screen"` | Chuyển tab (xóa stack) |
| `data-back` / `data-home` | Quay lại / về trang chủ |
| `data-open="id"` | Mở chi tiết sản phẩm |
| `data-plus="id"` | Mở popup thêm giỏ từ thẻ sản phẩm |
| `data-act="tên"` | `switch(d.act)` cuối bộ lắng nghe — hành động chung (login, cartOpen, checkout, share, oaSend...) |
| `data-role` / `data-adm` | Đổi vai trò / nút Admin ở panel trái |
| `data-nav="role:đích"` | Thẻ điều hướng con dưới vai trò → `navTo(role,đích)` |
| `data-mb="..."` | Nút trong mẫu tin nhắn OA → `msgBtn()` |
| `data-sclose` / `data-shclose` | Đóng popup đáy / overlay |
| Khác | `data-cat`, `data-cq`, `data-sq`, `data-pay`, `data-apply`, `data-claim`, `data-ost`, `data-ot`, `data-otab`, `data-atab`, `data-mem`, `data-mtab`, `data-wk`, `data-zc`, `data-csel`, `data-crm`, `data-pick`, `data-edit`, `data-tt` |

## 5. Thêm một màn hình theo ảnh tham khảo

1. CSS: thêm khối `/* tên màn (ref N) */` gần các khối cùng loại. Dùng token `var(--g)`, `var(--line)`, `var(--mut)`.
2. JS: thêm hàm vào `V`: `tenMan(){ return {title:'…', body:`…`, footer:`…`} }`.
3. Lối vào: `data-go="tenMan"` ở nút / dòng menu / shortcut, hoặc thêm vào `ROLE_NAV` + `navTo`.
4. Nếu là tab: thêm vào `COMMON_TABS` / `AGENT_TABS` (`[khóa, nhãn, icon]`).
5. Cập nhật `RULES` của vai trò liên quan nếu màn đó đổi quy tắc.
6. Thêm biến thể chụp màn vào file variants (xem `verification.md`).

**Popup đáy**: thêm `SH.ten()` trả `<div class="sheet"><div class="grab"></div>…</div>` (`sheet tall` cho popup cao), mở bằng `S.sheet='ten';draw()`.
**Overlay toàn màn kiểu Zalo**: thêm `SHARE.ten()` trả `<div class="zov blue">` + `.zst` (status bar xanh) + `.zh` (header) + nội dung; mở bằng `S.share='ten'`.

## 6. Giá và nghiệp vụ

```js
const off=q=>/* % chiết khấu theo TIERS cho số lượng q */;
const unit=(p,q)=>isAg()?Math.round(p.p*(1-off(q))):p.p;   // đại lý: giá sỉ theo bậc SKU
const oldP=p=>isAg()?p.p:p.op;                              // giá gạch
const shipFee=sub=>isAg()||sub>=FREESHIP?0:SHIP;
const discOf=(v,sub)=>/* voucher pct/amt, có điều kiện min */;
```
Đơn đại lý bị chặn nếu `selTotal()<MINORDER`. Hạng thành viên/đại lý tính từ điểm `pts()` (1.000đ = 1 điểm, từ đơn không ở trạng thái `wait`).

## 7. Sản phẩm và ảnh

```js
{id:1,n:'Tên',sz:'30ml',c:'Danh mục',p:590000,op:690000,stock:185,col:'#c9a77c',shape:'bottle',img:'assets/sp-serum.jpg',d:'Mô tả'}
```
- `pVis(p,sz)` dùng `img` nếu có, không thì `shapeSvg(shape,col)` (`bottle|jar|tube|pump|spray`, nhãn chữ trên hình là tên viết tắt thương hiệu — đổi theo khách).
- Ảnh thật 800×800 JPG ~25KB; nền khung ảnh `#f8f8f7`. Ngành khác (F&B, thời trang) có thể thay `shapeSvg` bằng hình phù hợp.

## 8. Icon

`icons` là object `{tên: '<path…>'}` (viewBox 24, nét `currentColor`), gọi `svgIcon(tên, size, strokeWidth)`.
Có sẵn: home grid cart ticket user receipt shop affiliate chat clock x back share chev gear clip book gift
boxclock handbox truck star download pin wallet cash bank flag plus sort list check search eye coin phone
mail copy hourglass money brief box bars network inbox send video info smile. Thêm icon mới theo cùng kiểu nét.

## 9. Trang ngoài

- **Panel trái** cao bằng khung máy (872px) trên desktop; danh sách vai trò `flex:1` cuộn được, `#admin` dính đáy.
  - `ROLES = {khóa:{l:'Nhãn',s:'Mô tả ngắn'}}`.
  - `ROLE_NAV = {khóa:[[đích, icon, nhãn],...]}` → thẻ con dưới vai trò. Đích `msg-*` vẽ màu xanh Zalo (mẫu tin nhắn); còn lại thẻ xám, tô đen khi đang mở.
  - `navTo(role,đích)`: đổi vai trò nếu cần, về home, rồi mở đích (tự thêm sản phẩm mẫu vào giỏ khi đích là giỏ/thanh toán mà giỏ trống).
- **Cột phải**: thẻ GHI CHÚ cố định ở trên (kèm nút Thiết lập lại), dưới là "QUY TẮC ĐANG ÁP DỤNG" = `RULES[S.role]`.
- **Responsive**: ≤1180px xếp dọc (panel → máy → mô tả), `fitPhone()` đặt `phoneBox.style.zoom=(width-24)/413`; ≤600px giảm padding, ẩn nút phóng to.
- **Phóng to**: `#zoomBtn` chuyển `#phoneBox` vào overlay, scale 1.35; đóng bằng ✕, bấm nền hoặc Esc.

## 10. Zalo OA

- **`SHARE.oa`** — chat OA: header xanh `#0068ff`, huy hiệu `.vchk`, thẻ thông tin OA `.oainfo`, mốc giờ `.tm`,
  thẻ chào mừng `.oawel` (`WELCOME_ILL`), bong bóng `S.oaMsgs` (`.bub`, `.bub.me`), ô nhập `#oain` (Enter gửi,
  có trả lời tự động demo). Mở từ LIÊN HỆ, "Chat ngay", `data-act="openOA"`.
- **`SHARE.msg`** — mẫu tin nhắn ZNS:
  - `MSG_THREAD` quyết định chuỗi tin hiển thị (luồng đơn sỉ: order → pay → ship nối tiếp như chat thật),
    `MSG_TIME` mốc giờ, `MSG[k]()` nội dung thẻ.
  - Mỗi tin: `.tm` → dải `.ztn` "<OA> gửi thông báo tới số điện thoại +84…" → thẻ `.ztc` (logo `.lg`, `h4`, `p`, bảng `.kv`, nút `.zb` / `.zb.g`, ô voucher `.zvb`).
  - Tin voucher có nút ••• và hàng trả lời nhanh `.zqr`.
  - Nút trong tin dùng `data-mb` → `msgBtn()` mở đúng màn trong app (đơn hàng theo trạng thái, ưu đãi của tôi, trang chủ, danh sách SP, chat OA).
  - `msgScroll()` cuộn tới tin mới nhất (`.mlast`).
- **Popup Quan tâm OA** (`SH.oa`) và **xin quyền Zalo** (`SH.reg`, 2 công tắc Tên + SĐT, phải bật cả hai).

## 11. Trạng thái và cổng chặn của bản Chung (bán lẻ)

Trường state thêm so với `init()` gốc: `afterOa:false`, `afterReg:null` (cờ chuỗi: popup OA xong thì mở tiếp xin quyền Zalo, đăng ký xong thì đi tiếp tới `afterReg`). Khóa sessionStorage riêng `h2b_chung`.
Cổng chặn `needLogin`, `needOffers` (xem `playbook.md` §2) nằm ngay trước bộ lắng nghe click; `needOffers` được gọi ở đầu nhánh `d.tab` và `d.go`.
Chuỗi OA → xin quyền → đích: `oaFollow` / `oaLater` kiểm `S.afterOa`; `regYes` đặt `S.role='retail'` rồi, nếu có `S.afterReg`, về home và `go(afterReg)`; `regNo`, `oaAsk`, `data-sclose` xóa cờ.
Giá flash: `FLASH`, `fsOf(p)`, `unit(p)`, `oldP(p)` (xem `screens.md` module Q). Đồng hồ đếm ngược cập nhật bằng `setInterval` trên phần tử `[data-cd]`.
