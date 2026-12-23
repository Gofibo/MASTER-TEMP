# ROADMAP — MASTER-TEMP

> **Chỗ duy nhất theo dõi tiến độ.** Mỗi phiên: làm việc đầu tiên chưa xong của giai đoạn đang mở, xong thì đánh dấu ✅ kèm ngày.
> Phạm vi đang làm: **P0 → P3**. P4–P6 giữ để sau.

Trạng thái: ⬜ chưa làm · 🟨 đang làm · ✅ xong

## Quyết định ngày 2026-12-15

| # | Quyết định |
|---|---|
| 1 | Theo ROADMAP P0–P3. Báo cáo 14/12 và TS-0.1 chỉ còn để tham khảo |
| 2 | Repo `MASTER-TEMP` chứa toàn bộ, gồm cả Builder. Không tách thêm repo |
| 3 | Công cụ ghép proposal tên là **Proposal Builder**, làm lại giao diện trong một thread riêng |
| 4 | Thiết kế ở `design/` là chuẩn hình thức của engine |
| 5 | Ưu đãi tháng là quà mặc định, ghi theo tháng của ngày báo giá |
| 6 | Mini App Builder cần nhập sản phẩm từ ảnh |
| 7 | **Duyệt TS-0.2**: quản lý module nằm trong Proposal Builder, quy ước ID và mã LOY-004 → 017, một chuẩn `module.json` |
| 8 | Repo GitHub `visual-master-temp` giữ công khai |
| 9 | Tiến độ dự án là một module riêng cho từng khách, người dùng tự cập nhật (TS mục 6A) |
| 10 | **Master Layout chỉ gồm khung** (đầu trang, tab, chân trang). Tổng quan là một module riêng như mọi section khác, ghép vào tùy khách, và được chuẩn hóa giao diện |
| 11 | Ô logo khách ở Section 02 dùng **kiểu B**: nền trắng, không viền |
| 12 | Khung: nền header trắng hơi trong, lề ngang điện thoại 16px, tên biến màu `--cnv-*`. Tài liệu đã sửa theo code |
| 13 | Luồng Loyalty trên điện thoại **xếp dọc** từng bước; bước có nhiều màn hình thì vuốt ngang riêng |
| 14 | **Bỏ mã số cho luồng Loyalty.** Luồng nhận diện bằng **tên thư mục** tự đặt (ví dụ `An Biên Bảo Hành`). Tính năng automation là **thẻ** dạng `LOY-automation.warranty_reminder`, một luồng gắn nhiều thẻ, gắn trong Proposal Builder. Danh mục 56 thẻ: `library/use-cases/automation-tags.md`. Thay phần mã LOY-001 → 017 ở quyết định 7 |
| 15 | 29 mẫu tin ZNS trong knowledge có thẻ dạng `MES-<tên>`, ví dụ `MES-appointment_reminder`. Chung danh mục và chỗ gắn với thẻ automation |
| 16 | **Luồng Loyalty:** trong proposal chỉ hiện thẻ tóm tắt, bấm "Xem toàn bộ luồng" mới mở cả luồng, co giãn theo màn hình. Luồng không có nút toàn màn hình. Tờ khai và thẻ do Builder lo. AI bên ngoài chỉ cần một file: `docs/LOYALTY_FLOW_GUIDELINE.md`, mục 13 (trước 2026-12-16 là `templates/modules/flow/HUONG_DAN_THIET_KE_LUONG.md`, đã gộp) |
| 17 | Trong khung xem luồng, màn hình điện thoại dùng **ảnh thật** bấm vào thì phóng to. Màn hình vẽ bằng code không cần |
| 18 | Nút phân loại trong mục Loyalty **tự có theo thẻ của luồng**, gom về 8 nhóm dễ hiểu; khai báo ở `library/use-cases/automation-tags.md`. Bỏ ô "+ Chương trình" trong Builder. Tiêu đề cố định **HÀNH TRÌNH KHÁCH HÀNG**, mô tả cố định "Tham khảo hành trình khách hàng qua các luồng minh họa bên dưới"; bỏ box dẫn có ngôi sao. Trên điện thoại, nút phân loại gọn thành một hàng vuốt ngang |
| 19 | Trang **Tổng quan** có layout chung gồm 4 phần dàn dọc: **Hero, Hiện trạng, Mục tiêu, Giải pháp đề xuất**. AI soạn nội dung từng phần rồi ghép vào, theo `docs/SECTION_01_OVERVIEW.md`. Giữ nguyên phần hình thức đã duyệt: nền caro, chữ chuyển màu, nút số, đường nét đứt, chuyển động |
| 20 | **Tổng quan là module riêng `overview`, làm như luồng Loyalty.** AI chỉ cần một file: `docs/SECTION_01_OVERVIEW.md` (trước 2026-12-16 là `templates/modules/overview/HUONG_DAN_THIET_KE_TONG_QUAN.md`, đã gộp). Khung khóa cứng, AI điền nội dung, Builder kiểm tra khi nhập. Mỗi proposal dùng một trang Tổng quan |
| 21 | **Claude làm chính** trong repo này. Codex chỉ dùng để brainstorm, bản nháp của Codex không phải chuẩn |

## Quyết định ngày 2026-12-16 — luồng Proposal Builder

Chi tiết: `docs/specs/proposal-builder-v2.md`.

| # | Quyết định |
|---|---|
| 22 | Hai loại module: **section** và **element** (luồng Loyalty). Loyalty là khung có sẵn, chỉ nhập luồng |
| 23 | **Mọi module có mã mới do máy tự cấp**, gồm cả luồng. Thay phần "bỏ mã số cho luồng, nhận diện bằng tên thư mục" ở quyết định 14. Thẻ `LOY-`, `MES-` giữ nguyên |
| 24 | Nhập module: kiểm tra → xem trước → khai báo → lưu thư viện → duyệt. Cập nhật được bản mới cho module đang có. Kiểm tra là tính năng chạy ngầm, không phải nút bấm |
| 25 | Không phân biệt module dùng chung hay riêng khách |
| 26 | **Chỉ Tổng quan bắt buộc.** Section khác bật tắt tùy khách, không giới hạn số lượng, sắp xếp được. Tên tab không cần giống tên module |
| 27 | Tự lưu theo khách. Thư mục xuất sửa tiếp được, sửa riêng HTML từng section. Bỏ Lưu nháp, Khôi phục, Tải/Nhập JSON |
| 28 | Nhấp đúp `index.html` trong thư mục xuất là mở xem được |
| 29 | Bỏ tính năng PDF hiện tại, phát triển sau. Tư vấn viên là phần chân trang mặc định của Master Layout |
| 30 | POS và Tiến độ là section tùy chọn, nhập vào thư viện sau. Báo giá: khung cố định, tích hạng mục, giá lấy từ thư viện giá |
| 31 | **Dạng mã module:** `SEC-<LOẠI>-<số>` cho section, `ELE-FLOW-<số>` cho luồng, ví dụ `SEC-CRM-001`, `ELE-FLOW-007`. Số chạy riêng từng loại. Mã không liên quan đến thẻ; tiền tố `LOY-` chỉ còn dùng cho thẻ. Quy tắc đầy đủ: mục 2 của `docs/specs/proposal-builder-v2.md` |
| 32 | Được dùng nhiều section cùng loại, riêng Tổng quan và Loyalty chỉ có một. Module chưa duyệt xem trước được, không xuất được. Bỏ ô "Nội dung mô phỏng", ghi chú hình minh họa luôn hiện. Mỗi lần xuất lại giữ một bản sao của lần trước |
| 33 | Đưa toàn bộ `output/` lên GitHub, gồm cả `output/_noi-bo/`. Repo `Gofibo/MASTER-TEMP` đang riêng tư (kiểm tra 2026-12-16) |
| 34 | **Gộp Báo giá và Tiến độ thành một section** `SEC-QUOTE` (đổi tên "Tiến độ & Báo giá"). Thay phần tách riêng hai section ở quyết định 31. Phần "khung cố định, 2 tab điền tay trong Builder" của quyết định này bị thay bởi quyết định 35 ngay trong ngày — xem quyết định 35 |
| 35 | **`SEC-QUOTE` là trang tự do, không phải khung cố định** (đổi ý ngay trong ngày 2026-12-16, sau quyết định 34). Lý do: khung cố định vừa code xong không có chỗ nhập "hạng mục báo riêng" — giá đàm phán ngoài bảng giá chuẩn — vì mỗi dòng bắt buộc trỏ tới một mục có sẵn trong `library/pricing/`. Từ nay `SEC-QUOTE` nhập qua "Nhập module" giống CRM/CDP/POS: AI soạn sẵn trang HTML/CSS bên ngoài, **tiến độ và báo giá viết tay vào trang lúc soạn** (giá đối chiếu `library/pricing/` tại thời điểm soạn, không bịa; tiến độ theo thực tế dự án), không còn ô nhập hay công thức tính tự động trong Builder. Vẫn giữ nguyên là **một section duy nhất** `SEC-QUOTE`, không tách lại thành hai loại. Code của khung cố định không bị xóa, chuyển sang `archive/proposal-builder-quote-khung-co-dinh-2026-12-16/`; lịch sử đầy đủ và hướng khôi phục nếu cần: `docs/specs/bao-gia-tien-do-phuong-an-khung-co-dinh-2026-12-16.md`. Chi tiết luồng mới: `docs/specs/proposal-builder-v2.md` mục 1, 2, 11; hướng dẫn soạn trang: `docs/SECTION_07_QUOTE.md` (trước 2026-12-16 là `templates/modules/quote/HUONG_DAN_THIET_KE_BAO_GIA.md`, đã gộp) |
| 36 | **Proposal Builder chỉ kiểm tra, nạp vào thư viện và ghép vào proposal** (2026-12-17). Mini App nạp dưới dạng trang hoàn chỉnh có `index.html`, Builder giữ nguyên, không ghép khung. Không giới hạn số màu, hệ màu, khung điện thoại hay tính năng. Gói kiểu cũ `demo.js` + `client.css` vẫn nhận. Điều kiện: `docs/MINIAPP_UPLOAD_SPEC.md`. Công cụ làm Mini App mới (SAB) làm ở phiên khác, bắt đầu từ `docs/specs/sab-ban-giao.md` |
| 37 | **Bỏ Mini App Builder cũ, thay bằng SAB** (2026-12-17). Bản cũ cất ở `archive/mini-app-builder-v1-2026-12-17/`, không phát triển tiếp. SAB đặt tại `mini-app-builder/`, chưa code, làm theo `docs/specs/sab-ban-giao.md` |
| 38 | **SAB: mỗi tính năng là một gói rời** (2026-12-17), nạp vào thư viện tính năng rồi bật tắt theo khách. Dữ liệu khách do AI tạo, mọi tính năng tham chiếu tới. Tính năng không gọi thẳng nhau, chỉ nối qua lõi. Các app được phép giống nhau về bố cục. Tách từng tính năng ngay từ đầu, thay kiến trúc ở mục 5.1. Giỏ hàng và Thanh toán là hai tính năng độc lập. Spec đã duyệt 2026-12-17: `docs/specs/sab-v0.2-spec.md` |
| 39 | **Đặt lịch chỉ là đặt lịch** (2026-12-17): bấm nút → form ngày, giờ, ghi chú → gửi → tin Zalo OA xác nhận lịch hẹn. Không có chọn dịch vụ, chi nhánh, đổi hay hủy lịch. Khách dùng dịch vụ và trả tiền tại cửa hàng thì hệ thống tự cộng điểm, hiện trong app |
| 40 | **Mini App Builder nằm trong Proposal Builder** (2026-12-17), là một nút trên thanh trên cùng. Sản phẩm có hai đường ra: đưa thẳng vào thư viện proposal, hoặc xuất thành thư mục riêng gửi khách xem mà không cần proposal |
| 41 | **Zalo OA không kéo tính năng khác theo** (2026-12-17). OA mặc định bật, chỉ tắt khi khách mua riêng gói Mini App. Đơn hàng, Ưu đãi, Flash Sale, Tích điểm, Hạng thành viên, Đặt lịch, Tin tức đều gửi tin qua OA khi OA bật; OA tắt thì các tính năng đó vẫn chạy, chỉ bớt phần tin nhắn. Đặt lịch khi không có OA thì xác nhận ngay trong app (bổ sung quyết định 39) |
| 42 | **Mini App không có khối giới thiệu cửa hàng** (2026-12-17). Khách cần liên hệ thì bấm thẳng vào Zalo OA. Giới thiệu, ngành hàng, địa chỉ nằm ở trang OA thật ngoài app, nên Mini App Builder không khai và khung tin nhắn không hiện; hotline chỉ khai khi tắt OA. Flash Sale có khu riêng ở Trang chủ, một hàng ngang vuốt để xem, nút Xem tất cả mở trang chỉ có món Flash Sale; khu sản phẩm thường bên dưới không lặp lại các món đó, mặc định 4 món |
| 43 | **Thư viện giá thêm 6 thư mục Báo Giá** (2026-12-18): Nền tảng Lõi, Add-on, Tuỳ Biến, Vận Hành, Token, Dịch vụ. Mỗi mục trong `library/pricing/price-items.json` khai `folder` theo đúng 1 trong 6 giá trị này (xem `_meta.folders` trong file). Đào tạo/Coaching/CNV Care → Dịch vụ; Gamification → Add-on; phí theo lượng dùng (token CDP, AI Credit, request Map, lượt chơi...) → Token; hạng mục đàm phán riêng cho 1 khách → Tuỳ Biến, vẫn khai trong thư viện (không còn nằm ngoài) |
| 44 | **Khôi phục Quote Builder khung cố định, thay quyết định 35** (2026-12-18, chính nó bị thay một phần bởi quyết định 45 cùng ngày — xem quyết định 45 cho cấu trúc đúng). Quyết định 35 (trang tự do) dừng vì không có chỗ cho hạng mục đàm phán riêng ngoài thư viện — nay vá bằng thư mục Tuỳ Biến (quyết định 43), nên khôi phục khung cố định. Tính giá luôn ở máy chủ, không tin số từ trình duyệt ngoài giá trị người dùng nhập cho từng dòng. Tổng tiền 2 giai đoạn **tách riêng**, không cộng chung |
| 45 | **Quote Builder là công cụ riêng, ngang hàng Proposal Builder / Mini App Builder** (2026-12-18), thay phần "khối Báo giá nằm trong màn làm proposal" của quyết định 44. Quy ước tên: **module giá** = từng dòng trong `library/pricing/price-items.json` (104 mục, 6 folder, quyết định 43); **Final Quote** = 1 báo giá hoàn chỉnh do Quote Builder xuất ra, mã `SEC-QUOTE-00X`, có version, trạng thái duyệt, giống thẻ Mini App/Element trong thư viện. Luồng: dựng Final Quote trong Quote Builder (khung cố định 2 giai đoạn, hoặc tải lên HTML tự soạn) → bấm **Xuất báo giá** → lưu vào thư viện, ngăn "Báo Giá" → Proposal Builder chỉ **chọn/nạp** Final Quote có sẵn vào proposal, không tính toán hay sửa giá gì ở đó (bỏ hẳn khối sửa giá trực tiếp trong màn proposal của quyết định 44). Mọi tính giá nằm trong Quote Builder, dùng lại `proposal-builder/pricing.cjs`. Cập nhật bản mới cho 1 Final Quote: 2 đường, (a) sửa trong Quote Builder → xuất version mới, tự tính giá theo khung cố định, (b) tải lên HTML tự soạn → version mới, Quote Builder không mở/sửa được nội dung, không đối chiếu thư viện giá. Giữ mọi version cũ; proposal đang dùng ghim đúng version lúc thêm vào, không tự nhảy theo bản mới nhất. Nút "Sao chép link" trong mockup v1.1 đổi thành **Xuất PDF** gửi khách. Bỏ qua dữ liệu nháp `output/redwok-2/sections/bao-gia/`, không migrate. Còn thiếu so với mockup v1.1: popup xem chi tiết hạng mục, biểu đồ tỷ lệ module, nội dung thật cho "Chế độ sau bán hàng"/"Lưu ý" — làm tiếp khi có yêu cầu |
| 46 | **Tổng quan, POS, CDP, CRM: giao diện tự do** (2026-12-20), không cần chuẩn hoá khớp `design/` nữa. Người dùng tự thiết kế theo ý muốn, miễn đạt Hợp đồng nạp file vào thư viện (`docs/MODULE_AUTHORING.md`) và điều kiện visual tổng thể. Thay phần "chuẩn hoá giao diện theo `design/`" của quyết định P2.2 cho 4 module này |
| 47 | **Thêm tính năng Mini App `warranty` (Bảo hành)** (2026-12-23), gói rời trong SAB theo luồng "Kích hoạt bảo hành PGI" khách gửi. Chỉ có **lối tắt ở Trang chủ** (không có dòng trong Tài khoản, người dùng yêu cầu 2026-12-23), có 3 mục: **Sản phẩm đã kích hoạt**, **Kích hoạt bảo hành**, **Yêu cầu bảo hành**. Kích hoạt: quét QR (giả lập) → xin quyền Zalo (dùng bước đăng ký thành viên có sẵn) → form (tên, SĐT, mã SP, seri khóa; mã giới thiệu không bắt buộc) → thông tin sản phẩm chính hãng → xác thực **hóa đơn** hoặc **mã thẻ cào** → thành công. Yêu cầu bảo hành: loại yêu cầu, sản phẩm, mô tả, tối đa 5 ảnh, theo dõi theo 3 trạng thái (Đang xử lý, Đã phản hồi, Đã đóng). Có Zalo OA thì có thêm tin xác nhận kích hoạt. Trung tính theo hồ sơ khách, thương hiệu PGI trong ảnh không đưa vào. **Cần xác nhận:** cách xác thực bằng thẻ cào chỉ suy ra từ ảnh (ảnh chỉ vẽ cách hóa đơn); nghiệp vụ tra cứu, đổi, trả bảo hành chưa làm. Trạng thái **Nháp**, chờ người dùng xem thử rồi duyệt. Thêm 5 icon dùng chung: `shield`, `shieldcheck`, `camera`, `lock`, `scan` |
| 48 | **SAB chia ba khu dữ liệu** (2026-12-23; `clients/` nằm trong repo để đồng bộ Mac và Windows, chỉ loại ra khi đóng gói app): (1) lõi và tính năng `core/`, `features/`; (2) khách `clients/`, không phân biệt thử hay thật, kiểm thử lõi không quét; (3) demo `mini-app-builder/demo/` để phát triển tính năng và chạy kiểm thử, dùng bản mới nhất kể cả Nháp. Phát hành tính năng không tự đổi khách (mỗi khách ghim phiên bản trong `features.lock.json`). Có thêm tính năng `affiliate` (Nháp) và chỗ nối `product.info` trong Sản phẩm 1.6.0 (Nháp) |
| 49 | **Tách tính năng Đại lý và Affiliate khỏi app H2B Đại lý** (2026-12-23), thành 3 gói rời, đã duyệt 2026-12-23 theo lệnh người dùng: `affiliate` (Săn thưởng: đăng ký, duyệt, hoa hồng, người giới thiệu, chia sẻ), `agent` (đăng ký, duyệt, chính sách đại lý), `wholesale` (giá sỉ theo bậc số lượng, đơn tối thiểu, miễn ship, hạng đại lý; cần `agent`). Hai vai trò loại trừ nhau như demo gốc. Số liệu là minh họa trung tính, không dùng số H2B. Thêm chỗ nối vào lõi (đã duyệt): Sản phẩm 1.7.0 (`product.info`, `product.quantity`, giá theo số lượng), Giỏ hàng 1.5.0 (`cart.notice`), Thanh toán 1.4.0 (`checkout.rule`). **Chưa làm:** thanh tab riêng cho đại lý, bộ hạng đại lý thay hạng thành viên, 3 mẫu tin Zalo OA riêng cho đơn sỉ. Tạo Mini App mới từ app mẫu (khu `demo/`) trong Mini App Builder |
| 48 | **Thanh chân trang chọn được, tối đa 5 nút** (2026-12-23). Trang chủ ở đầu và Tài khoản ở cuối luôn có; **3 nút ở giữa chọn tùy khách** trong Mini App Builder (mục "Thanh chân trang"), lưu ở `client.json` trường `tabs`. Đủ 5 nút thì **nút giữa nổi bật** (tròn, to, nổi lên khỏi thanh) như mẫu người dùng gửi; ít hơn 5 nút thì không có nút nổi bật. Chưa chọn thì dùng mặc định cũ (Sản phẩm, Giỏ hàng, Đặt lịch, Ưu đãi, Tin tức, lấy 3 tính năng đang bật đầu tiên). Chỉ tính năng có chỗ gắn `tab` mới chọn được |
| 49 | **Giỏ hàng bắt buộc đi kèm Thanh toán** (2026-12-23), thay phần "Giỏ hàng và Thanh toán là hai tính năng độc lập" của quyết định 38. Giỏ hàng lên bản 1.4.0 (`requires` thêm `checkout`): bật Giỏ hàng thì Thanh toán tự bật, tắt Thanh toán thì Giỏ hàng tự tắt. Khách mới tạo từ mẫu bật sẵn bộ bán lẻ **Sản phẩm + Giỏ hàng + Thanh toán**; ngành khác sẽ có bộ mặc định riêng. Lý do: nút "Mua ngay" ở trang sản phẩm khi có Giỏ hàng thuộc chữ riêng của Thanh toán, nên thiếu Thanh toán thì Builder chặn xuất. Bản 1.4.0 đang ở trạng thái **Nháp**, chờ người dùng duyệt. Kiểm thử mua hàng viết lại theo luồng v1.2.5/1.2.6 (Mua ngay đưa món vào giỏ rồi mở giỏ); chạy kiểm thử theo repo bằng `CNV_WORKSPACE_DIR=legacy` |
| 50 | **Sản phẩm chưa có giá: không có nút mua, không vào giỏ, chỉ có nút liên hệ** (2026-12-23), khôi phục quy tắc đã bị gỡ ở v1.2.5. Sản phẩm lên bản 1.5.0: món `price: null` không có dấu +, không có "Thêm vào giỏ hàng", "Mua ngay" hay "Chat ngay"; chỉ còn "Liên hệ tư vấn" (mở Zalo OA, không có OA thì gọi hotline). Cùng ngày người dùng duyệt **Giỏ hàng 1.4.0** và **Sản phẩm 1.5.0**. Sản phẩm thêm khuôn dữ liệu (`dataSchema`) để nạp theo luật mới |
| 51 | **Tách Báo giá khỏi `main`** (2026-12-23): code Quote Builder và 63 hạng mục giá (`library/pricing`) chuyển sang nhánh `quote-builder`, gỡ khỏi `main`. Bộ cài và workspace khách tạm không có báo giá cho tới khi Quote Builder hoàn thiện. Loại section `QUOTE` và mã `SEC-QUOTE` cũng gỡ khỏi `main` |
| 52 | **Cấu trúc lại repo** (2026-12-23): gốc chỉ còn `he-thong/` (code, mẫu, kiểm thử, docs; vào bộ cài, chỉ đọc), `workspace/` (workspace thật; chỉ `library/`, `knowledge/`, `huong-dan-ai/` đi theo bộ cài, `customers/` không bao giờ) và `phu-tro/` (`design/`, `archive/`). File hướng dẫn AI chuyển ra `workspace/huong-dan-ai/`; `migrate` không còn chép `customers/`; đóng gói gộp `he-thong/library` với `workspace/library`. Đã đối chiếu danh sách file đóng gói với bản trước: chỉ `knowledge` và hướng dẫn AI đổi chỗ. **Chưa dựng bộ cài thật (Electron) để thử** |

---

## P0 — Chốt nền ✅ (2026-12-11 → 2026-12-15)

Danh mục mã use case, mẫu Kế hoạch, thư viện giá, các quyết định A–Z, phương án gom dữ liệu.

---

## P1 — Gom về một nhà máy 🟨

| # | Việc | |
|---|---|---|
| 1.1 | Tạo repo, chuyển dữ liệu từ mọi nơi, giữ lịch sử git | ✅ 2026-12-15 (trên máy) |
| 1.2 | Đưa repo lên GitHub, chế độ riêng tư: `Gofibo/MASTER-TEMP` | ✅ 2026-12-15 |
| 1.3 | Đưa mã use case, mẫu Kế hoạch, giá, kho kiến thức, skill Mini App vào repo | ✅ 2026-12-15 |
| 1.4 | Audit và viết lại TS | ✅ 2026-12-15, TS đã duyệt |
| 1.5 | Dọn bản cũ: `PUBLIC/MASTER-TEMP`, `MASTER-TEMP-DRAFTS`, `mini-app-builder`, `customers` trong `CNV-PROPOSAL` | ✅ 2026-12-15 |
| 1.6 | Cập nhật `CLAUDE.md` của `CNV-PROPOSAL`, trỏ sang repo này | ✅ 2026-12-15 |
| 1.7 | Chặn thư mục `_input/` trên web của `CNV-PROPOSAL` | ⬜ |

**Xong khi:** Build được từ repo này và không còn phát triển ở nơi cũ.

---

## P2 — Đúng thiết kế, một chuẩn 🟨

| # | Việc | Cậu nhận được |
|---|---|---|
| 2.1 ✅ | Nạp đủ phông, bổ sung bộ token theo `design/` — xong 2026-12-15 | Proposal và Builder đúng phông |
| 2.2 🟨 | **Chuẩn hóa giao diện theo `design/`**, từng phần một, duyệt riêng từng phần: | Ảnh so sánh 1440px và 390px của từng phần |
| 2.2a ✅ | Master Layout: đầu trang, tab, chân trang | Duyệt ảnh 2026-12-15. Code tách thành `master/visual/` và `master/features/`, xem `master/README.md` |
| 2.2b ✅ | Module Tổng quan (Section 01) — **giao diện tự do từ 2026-12-20 (quyết định 46)**, không cần khớp `design/` nữa | Chỉ cần đạt Hợp đồng nạp thư viện + visual tổng thể |
| 2.2c ✅ | Module Mô phỏng Zalo Mini App (Section 02) | Duyệt ảnh 2026-12-15, ô logo kiểu B |
| 2.2d ✅ | Module Loyalty (Section 03) | Xong 2026-12-15: thẻ tóm tắt, khung xem, nút phân loại, file hướng dẫn cho AI và luật nhập (quyết định 13–18). 5 luồng cũ chưa theo khung chuẩn, cậu tự làm lại sau |
| 2.2e ✅ | Module Kết nối POS (Section 04) — **giao diện tự do** (quyết định 46) | Chỉ cần đạt Hợp đồng nạp thư viện + visual tổng thể |
| 2.2f ✅ | Module CDP (Section 05) — **giao diện tự do** (quyết định 46) | Chỉ cần đạt Hợp đồng nạp thư viện + visual tổng thể |
| 2.2g ✅ | Module CRM (Section 06) — **giao diện tự do** (quyết định 46) | Chỉ cần đạt Hợp đồng nạp thư viện + visual tổng thể |
| 2.3 | Chuyển thư viện sang `module.json` (mã số luồng đã bỏ, xem quyết định 14) | Thư viện và Builder chạy bằng `module.json` |
| 2.4 | Gộp các bản quy tắc module thành `05_LIBRARY_RULES.md`. Chưa cần làm. `MODULE_AUTHORING.md` đã cập nhật theo quyết định 34, 38, 43, 45 (2026-12-19) | Một tài liệu duy nhất |
| 2.5 ✅ | Viết Hợp đồng Mini App: `docs/MINIAPP_UPLOAD_SPEC.md` (2026-12-17) | Mini App nào cũng nhúng được vào proposal |

**Xong khi:** Master Layout, Mini App (02) và Loyalty (03) đạt ở 1440px và 390px, cậu duyệt từng ảnh. Tổng quan (01), POS (04), CDP (05), CRM (06) không cần duyệt ảnh — giao diện tự do (quyết định 46), chỉ cần đạt Hợp đồng nạp thư viện. Giao diện Tiến độ & Báo giá (Section 07, gộp) làm ở P3, mục 3.6. **P2 coi như xong ở mức này.**

---

## P3 — Proposal Builder v2 🟨 *(agent con, bắt đầu 2026-12-16)*

Đề bài: `docs/specs/proposal-builder-v2.md`. Luồng tính năng chốt 2026-12-16.

| # | Việc |
|---|---|
| 3.1 | Nhấp đúp `index.html` là mở được; bỏ nút PDF — xong phần code 2026-12-16; đã thử Chrome, Safari, Edge (Mac) ✅ 2026-12-20 |
| 3.2 | Cấp mã cho mọi module, chuyển sang `module.json` (gộp việc 2.3) ✅ 2026-12-16 |
| 3.3 | Thư mục proposal sửa tiếp được, tự lưu theo khách ✅ 2026-12-16 |
| 3.4 | Giao diện làm proposal: tên, logo, bật tắt và sắp xếp section, chọn luồng, xuất. Duyệt ảnh `output/duyet-p3/` ✅ 2026-12-20 |
| 3.5 | Nhập module, xem trước, khai báo, thư viện, duyệt, cập nhật. Duyệt ảnh `output/duyet-p3/` ✅ 2026-12-20 |
| 3.6 | Section Tiến độ & Báo giá (gộp 3.6+3.7 theo quyết định 34), sau đổi sang trang tự do (quyết định 35) ✅ 2026-12-16: `SEC-QUOTE` nhập qua "Nhập module" giống CRM/CDP/POS, tiến độ và giá viết tay vào trang lúc soạn. Mức giá "Cần xác nhận" trong `library/pricing/price-items.json` **để nguyên, cập nhật ở phiên bản sau của app** (quyết định người dùng 2026-12-20) — không chặn đóng gói |
| 3.8 | Để sau — đọc file Kế hoạch (brief khách dạng Word/PDF cậu đã có) để tự điền sẵn tên khách, logo, nội dung Tổng quan thay vì gõ tay. Hiện chưa làm, không chặn đóng gói |
| 3.9 | Để sau — bản tiếng Anh của proposal (`/en/`), dùng khi khách là công ty nước ngoài. Hiện chưa làm, không chặn đóng gói |
| Để sau | Xuất PDF |

**Xong khi:** cậu tự làm một proposal khách thật đến thư mục xuất, nhấp đúp là xem được, không cần nhờ sửa code. Đạt rồi 2026-12-20 — 3.8, 3.9 và giá "Cần xác nhận" để phiên bản sau, không chặn đóng gói.

---

## P4 — Dựng lại dự án cũ (lấp thư viện)

Mỗi dự án cũ đi qua cả dây chuyền. Mỗi lần dựng lại, phần nào thiếu thì bổ sung vào thư viện. Thư viện lớn dần theo từng dự án.

| Thứ tự | Dự án | Lý do chọn thứ tự này |
|---|---|---|
| 1 | SHOPLIFE | Đã có plan thử, nhiều add-on bán lẻ, gần với H2B |
| 2 | GAS AN PHÁT | Bản bổ sung, có máy tính ROI, đa chi nhánh |
| 3 | JIVI CLINIC | Ngành dịch vụ, chia giai đoạn, booking và liệu trình |
| 4 | METRANG COFFEE | F&B, gamification |
| 5 | BISCAFUN | QR, sàn TMĐT, kho quà (cần sửa giá gia hạn 200M) |
| 6 | Các dự án còn lại | TRẦN VŨ, TỔNG KHO SÁCH, HI-WAGYU, VIPGAS, KHÀN… |

Với mỗi dự án:
- [ ] Viết plan từ proposal cũ
- [ ] Build, so với bản cũ, ghi chỗ khác biệt
- [ ] Lập tóm tắt vào thư viện **Dự án đã làm** và **Case study**
- [ ] Bổ sung khối, mẫu chương, luồng còn thiếu vào thư viện

**Điều kiện xong:** dựng lại 3 dự án đầu mà phần làm mới cho mỗi dự án nhỏ dần.

---

## P5 — Mini App Builder *(song song từ P2)*

| # | Việc |
|---|---|
| 5.0 | **Nhập sản phẩm từ ảnh** (ảnh, tên, giá, mã). Cách A qua Claude dùng được sớm, cách B là nút trong công cụ. Xem TS mục 7 |
| 5.1 🟨 | SAB. Giai đoạn 1 (lõi, khung, Sản phẩm, Ưu đãi): đã duyệt 2026-12-17. Giai đoạn 2 (thêm Thanh toán, Giỏ hàng, Flash Sale, Tích điểm, Hạng thành viên, Tin tức, Zalo OA): đã duyệt 2026-12-17. Giai đoạn 3 (hướng dẫn `docs/MINIAPP_FEATURE_GUIDELINE.md`, lệnh nạp tính năng, Đặt lịch dạng gói rời): đã duyệt 2026-12-17. Giai đoạn 4 (hai khách giả định `demo-noi-that`, `demo-spa`, không sửa lõi): đã duyệt 2026-12-17. **Mini App Builder trong Proposal Builder** (quyết định 40, 41, 42). Đợt 1 (khách, thông tin, tính năng, xem trước, xuất riêng, đưa vào thư viện): xong và đã sửa theo góp ý 2026-12-17, chờ người dùng xem lại trên máy Windows. **Việc kế tiếp, đợt 2:** màn sửa nội dung (ảnh, tên, giá sản phẩm; voucher; bài viết; Flash Sale), chờ người dùng nhắn "Làm tiếp". Sau đó: màn Thư viện tính năng (xem, duyệt, nạp). **Khách thật đầu tiên:** `clients/biacraft`, chép từ H2B nên sản phẩm, giá, voucher, bài viết và ảnh vẫn của H2B (ảnh có logo H2B), chưa gửi khách được. Chưa thử Windows, Safari, Edge. Chi tiết: mục 14 của `docs/specs/sab-v0.2-spec.md` |
| 5.2 | Tách module đầu tiên: Flash Sales từ H2B Chung |
| 5.3 | Các module tiếp theo theo thứ tự cậu gửi ảnh tham chiếu: affiliate, game, referral, liên hệ, ví top-up, bảo hành, cửa hàng, booking, menu F&B, liệu trình spa |
| 5.4 | Layout ngành: bán lẻ (có), dịch vụ, F&B, sản xuất / phân phối, giáo dục |
| 5.5 | Đầu ra mỗi app là thư mục hoàn chỉnh có `index.html`, đúng Hợp đồng Mini App (`docs/MINIAPP_UPLOAD_SPEC.md`), nạp vào thư viện Proposal Builder |

**Điều kiện xong cho mỗi module:** có mã use case, chạy được trong khung điện thoại của proposal, đổi màu bằng token.

---

## P6 — BA bằng Claude

| # | Việc |
|---|---|
| 6.1 | Viết skill "phân tích BA": đọc `_input/`, tra kho kiến thức + dự án đã làm + thư viện giá, xuất plan nháp |
| 6.2 | Viết playbook cho 16 mã còn thiếu, gắn mã cho 6 playbook chưa có mã |
| 6.3 | Thử trên một khách mới thật |

**Điều kiện xong:** từ brief của một khách mới, plan nháp đủ 10 mục, cậu chỉ sửa chứ không viết lại.

---

## P7 — Quote Builder *(song song từ P2, logic đã duyệt 2026-12-17)*

Quyết định 43–51. Spec đầy đủ: `docs/specs/quote-builder-spec.md`. **Bàn giao cho phiên làm tiếp:** `docs/specs/quote-builder-ban-giao.md` — đọc file này trước khi code tiếp.

| # | Việc |
|---|---|
| 7.1 ✅ | Chuyển bảng giá phẳng hiện tại thành module giá có mã, phân theo 5 loại và gắn nhóm sản phẩm cho hàng có nhiều cấp — xong 2026-12-17: `scripts/build-price-modules.mjs` → `library/pricing/price-modules.json` (78 module) |
| 7.2 ✅ | Xong 2026-12-17. Bộ tính toán: `quote-builder/quote-engine.cjs` + 14 test (`quote-builder/tests/`, `npm test` trong `quote-builder/`). Màn hình thật: `quote-builder/server.js` (`node quote-builder/server.js`, cổng 8766) + `index.html`/`app.js`/`app.css` — tạo khách, thêm giai đoạn, chọn module theo loại/mức giá, chặn trùng cấp (tự thay thế), sửa giá tay, tặng kèm (bắt buộc ghi chú), dòng giá tự do (kể cả âm), khối Vận hành riêng (chọn cấp + số tháng), khuyến mãi tháng, tổng từng giai đoạn + tổng chung, cảnh báo "Cần xác nhận". Đã thử qua API thật (curl), chưa thử bằng mắt trên trình duyệt thật. **Hoãn sang phiên bản sau của app** (quyết định người dùng 2026-12-20) — không chặn đóng gói bản hiện tại |
| 7.3 | Xuất module `SEC-QUOTE` nạp vào thư viện Proposal Builder (theo khung HTML/token đã có ở `docs/SECTION_07_QUOTE.md`, sẽ cập nhật lại phần "viết tay toàn trang" khi Quote Builder xong) |
| 7.4 | Xuất riêng PDF cho khách xem độc lập, không cần proposal — làm sau 7.1–7.3, là việc kỹ thuật riêng (in trang ra PDF) |

**Điều kiện xong cho mỗi việc:** có ảnh so sánh 1440px và 390px theo `design/s07-quote/`, giá đối chiếu đúng `library/pricing/`, không có công thức tự suy luận điều kiện thương mại.

---

## Chuẩn bị đóng gói desktop — bước 1–2 ✅ 2026-12-19

Theo yêu cầu người dùng: tách dữ liệu và đường dẫn trước khi làm bộ cài. **Phạm vi bản đóng gói đầu tiên: chỉ macOS** (quyết định người dùng 2026-12-20) — Windows để phiên bản sau, không chặn đóng gói bản này.

- Đã có `proposal-builder/workspace.cjs`: tách hệ thống, thư viện mở rộng, hồ sơ/bản xuất; vẫn hỗ trợ cách chạy trong repo.
- Proposal Builder, SAB, cả hai công cụ báo giá và các lệnh tạo module/kiểm tra/chuyển bảng giá dùng chung cơ chế đường dẫn.
- `scripts/migrate-workspace.cjs`: sao chép không ghi đè, lưu bản sao trước chuyển đổi, so SHA-256 từng file, phát hiện nguồn thay đổi và dọn bản dở dang. Có chạy thử và phục hồi từ bản sao lưu sang thư mục mới.
- `scripts/use-workspace.cjs`: nhớ lựa chọn riêng trên máy (file cấu hình không đưa vào git), có quay về chế độ repo. `CNV_WORKSPACE_DIR` được ưu tiên.
- Đã chuyển dữ liệu máy hiện tại sang `~/Projects/CNV-Workspace` (vị trí người dùng chọn): 1.177 file, 30 module, 10 tính năng, giữ nguyên nguồn. Server thử đã xác nhận đọc đúng workspace; không để server thử chạy nền.
- Kiểm tra: 61 bài đạt, 1 bài trình duyệt bỏ qua do chưa cấu hình Chrome. Thư viện 30 module không có lỗi; 16 nhắc nhở hiện có về thẻ và luồng cũ.
- Hướng dẫn chuyển dữ liệu/chọn/khôi phục: `README.md`, mục “Chuẩn bị app desktop”. Chưa làm bộ cài, màn chọn thư mục, phiên bản/tương thích tính năng hay tích hợp AI.

---

## Chuẩn bị đóng gói desktop — bước 3, cơ chế tính năng Mini App (2026-12-19)

**Đã xong code, kiểm tra tự động và thử trình duyệt; giao diện chờ người dùng xem ảnh.**

- Thư viện → Tính Năng: nhập/cập nhật gói, kiểm tra, xem trước, lưu Nháp, duyệt và xem các phiên bản. Lỗi có nút chép gửi lại AI. CLI đi cùng cơ chế nhập, không ghi đè gói hiện có.
- Khai báo `engine`, `requiresVersions` và `dataSchema`: kiểm tra tương thích lõi, phụ thuộc vòng, giới hạn phiên bản, chỗ ghép không có, trùng màn hình/việc nhận/dữ liệu cung cấp. Gói cũ vẫn tương thích lõi 1.x.
- Biểu mẫu tự sinh cho dữ liệu gói mới: nhóm lồng nhau, danh sách thêm/xóa mục, chữ/số/lựa chọn/bật tắt và ảnh. Không cần thêm mã tính năng vào danh sách cứng của Builder.
- `features.lock.json` giữ bản của từng khách; `.versions/` giữ gói. Khách cũ và khách nhân bản giữ phiên bản đang dùng, cập nhật thư viện không đổi bản giao.
- Thử phiên bản với dữ liệu và tính năng đang bật của khách trước khi áp dụng. Thiếu dữ liệu thì sửa trong bản thử. Quay lại khôi phục phiên bản, dữ liệu và tùy chọn; giữ ảnh đang được lịch sử tham chiếu.
- Có bản ghi phục hồi nếu bị ngắt giữa lần đổi phiên bản. Kiểm tra gói chạy trong tiến trình riêng có giới hạn thời gian. `check.cjs` là hàm kiểm tra thuần, không cung cấp `require` hoặc `process`.
- Đã khởi tạo bản ghi phiên bản cho 6 khách trong workspace máy hiện tại, đủ 10 tính năng; nội dung/dữ liệu khách giữ nguyên. Gói Chi nhánh và khách dùng để thử giao diện chỉ nằm trong thư mục tạm, không nhập vào thư viện thật.
- Thử trình duyệt: từ chối gói cần lõi khác; nhập 1.0.0, duyệt, thêm vào khách, sửa nội dung; nhập 2.0.0, chặn khi thiếu trường, bổ sung dữ liệu, ghép thử/áp dụng, quay lại 1.0.0; duyệt và xem các bản lưu.
- Kiểm tra: 73 bài đạt, 1 bài trình duyệt tự động cũ bỏ qua do chưa cấu hình Chrome; đã thử giao diện bằng trình duyệt Orca. Thư viện 30 module không lỗi (16 nhắc nhở có sẵn).
- Hướng dẫn: `docs/MINIAPP_FEATURE_GUIDELINE.md`. Ảnh 1440px/390px: `output/duyet-mini-features-2026-12-19/`. Chưa tạo bộ cài hoặc kết nối AI trực tiếp.

---

## Tracking proposal → Mobile tracking (2026-12-20)

Thứ tự đã chốt: hoàn thiện bộ tracking trước, sau đó mới triển khai mobile app chỉ phục vụ xem tracking. Mỗi người dùng tài khoản và tài nguyên GitHub/Cloudflare riêng.

| # | Trạng thái | Việc | Phụ thuộc / điều kiện hoàn thành |
|---|---|---|---|
| TR1 | ✅ | Hoàn thiện bộ tracking desktop và Cloudflare Workers + D1 | Xong 2026-12-20: đã triển khai vào Cloudflare cá nhân, xuất MILINAA, thử mở link và xác nhận sự kiện/thống kê thật; kiểm tra từ chối thiếu khóa và origin sai |
| PUB1 | ✅ | Tự xuất bản GitHub và chờ hosting | Xong 2026-12-20: token repo riêng hoặc gh cá nhân, commit nguyên tử đúng thư mục proposal, không force-push, marker xác nhận bản online, cập nhật giữ link; đã chạy đầu cuối với MILINAA trên GitHub/Cloudflare |
| TR2 | ✅ | API kết nối mobile chỉ đọc | Xong 2026-12-20: metadata link trong D1, ghép nối một lần hết hạn 10 phút, cookie Secure/HttpOnly 30 ngày, logout và thu hồi từ desktop; không đưa khóa quản trị vào mobile |
| MB1 | ✅ | Giao diện mobile chỉ xem tracking | Xong 2026-12-20: bám thiết kế tracking đã duyệt và tiêu đề đỏ. Tổng quan, tìm/lọc, chi tiết, nội dung/tương tác/lịch sử, kết nối, trạng thái tải/trống/lỗi |
| MB2 | ✅ | Triển khai mobile PWA | Xong 2026-12-20: manifest, icon, service worker chỉ cache giao diện, cài từ trình duyệt iPhone/Android; triển khai tại Worker cá nhân, đã ghép nối và đọc MILINAA bằng trình duyệt kích thước mobile |
| MB3 | 🟨 | Nghiệm thu trên điện thoại vật lý | Đã thử bằng trình duyệt 390px, lỗi mạng giả lập, không tràn ngang, phiên HttpOnly và dữ liệu thật. Cần người dùng cài PWA và kiểm tra trên iPhone/Android thật. Chưa phát hành qua App Store/Google Play |

Mã nằm trên nhánh `feature/proposal-tracking`; chưa merge main. Bản desktop thử nghiệm `1.1.0-beta.2`. Thiết lập cho người mới: trình hướng dẫn đăng nhập GitHub, cấp quyền Cloudflare, tự tạo tài nguyên/cập nhật hosting, kiểm tra thật và tiếp tục sau lỗi; xem `docs/SETUP_PUBLISHING.md`. Hướng dẫn: `docs/TRACKING_PUBLISHING.md`. Bộ kiểm thử hiện tại: 30 bài đạt (tracking, publisher, builder và workspace).

---

## Việc treo (không chặn giai đoạn nào)

| # | Việc | Chờ |
|---|---|---|
| T1 | BISCAFUN: gia hạn kho quà 200M hay 80M | Cậu xác nhận với kinh doanh |
| T2 | Nguồn giá "Hạ tầng hệ thống 20M", "Nạp card 20M", "Chat đa kênh 5 Page 3,36M" | Cậu tìm bảng giá cũ |
| T3 | Sửa số tư vấn viên JIVI 093 → 094 | Cậu bảo thì sửa (bản cũ đang giao khách) |
| T4 | Loại game cho module game | Cậu chọn |
| T5 | Trang chủ Mini App: 4 nút một hàng, tối đa 8 rồi "Xem thêm" | Đề xuất, chưa chốt |
