# MASTER LAYOUT GUIDELINE

**CNV Master Proposal Template — V1.3 (nháp)**

> **Thay đổi so với V1.2:** mọi thành phần (khung master, thành phần dùng chung, section, flow) là *module* có Module Key, `module.json`, thẻ `data-module`/`data-unit`; thêm mục **7A — Gọi module (Module Mount Contract)**, cập nhật mục 2, 5, 7, 10, 11, 13, 14. Quy ước chi tiết ở [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md), mục 3A.
>
> **Thay đổi so với V1.1:** thêm mục 12.1 (mọi section mẫu phải có mobile view đã duyệt) và một tiêu chí nghiệm thu tương ứng.

## 1. Mục tiêu và phạm vi

`index.html` là HTML mẹ tích hợp, hiển thị và điều hướng các section độc lập của website proposal CNVCDP. Master Layout thống nhất khung giao diện, cho phép bật/tắt/sắp xếp section không giới hạn số lượng, tái sử dụng HTML và assets, đáp ứng desktop/tablet/mobile và xuất proposal thành PDF để gửi hoặc in.

HTML mẹ **không chứa nội dung tư vấn, Hero, nội dung giải pháp hoặc logic nghiệp vụ của section**.

## 2. Tài liệu tham chiếu

Master Layout tuân thủ [VISUAL_GUIDELINE.md](VISUAL_GUIDELINE.md). Toàn bộ hệ màu, typography, Design Tokens, Layout System, Responsive Breakpoints và quy chuẩn thiết kế chung được kế thừa từ tài liệu này.

Master Layout quy định cấu trúc giao diện tổng thể cùng logic tích hợp, hiển thị và điều hướng giữa các HTML section độc lập. Mỗi section phải đáp ứng quy chuẩn tích hợp của Master Layout. Master Layout không phụ thuộc vào guideline thiết kế hoặc nội dung nghiệp vụ của từng section.

Việc thêm, bỏ hoặc thay đổi section không yêu cầu sửa Master Layout nếu section đáp ứng các quy chuẩn tích hợp chung.

Cách tổ chức thư viện, dữ liệu proposal, **quy ước Module Key, thẻ `data-module`/`data-unit` và `module.json`** (mục 3A) và trang chọn trực quan được mô tả trong [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md).

## 3. Cấu trúc HTML mẹ

`index.html` gồm **Master Header → vùng section đang chọn → Master Footer**. Vùng giữa lấy toàn bộ nội dung từ HTML section tương ứng với Tab active; không có nội dung tư vấn riêng của Master Layout.

Master Layout quản lý cấu hình section, Navigation, trạng thái hiển thị, tài nguyên chung và xuất PDF. Không đặt Hero hoặc Section Header trong file mẹ.

## 4. Master Header

### 4.1. Cấu trúc và nhận diện

Một hàng ngang: **trái** logo CNVCDP; **giữa** Navigation Tabs; **phải** nút **Xuất PDF** và logo khách hàng. Không sidebar, CTA bán hàng, đăng ký tư vấn hay nội dung marketing khác.

Header **sticky** khi cuộn section, không đổi cấu trúc khi chuyển Tab. Modal/Fullscreen được hiển thị phía trên Header. Logo CNVCDP lấy từ assets chính thức dùng chung; logo khách hàng lấy từ cấu hình proposal, không hardcode vào template gốc.

### 4.2. Visual Design

#### 4.2.1. Phong cách thiết kế

Header theo phong cách **Modern SaaS Navigation**: tối giản, nền trắng hơi trong, Tab dạng chữ, dùng màu hồng đỏ CNVCDP để làm nổi bật Tab đang chọn. Không dùng gradient, Ambient Glow hoặc họa tiết trang trí trên Header.

#### 4.2.2. Thông số Header

| Thuộc tính | Giá trị |
| --- | --- |
| Background | `rgba(255, 255, 255, 0.92)`, làm mờ phía sau `saturate(1.6) blur(14px)` *(duyệt 2026-12-15)* |
| Border Bottom | `1px solid #E5E7EB` |
| Border Radius | `0px` |
| Desktop Height | `72px` |
| Tablet Height | `64px` |
| Mobile Height | `64px` |
| Content Max-width | `1440px` |
| Desktop Padding Left/Right | `48px` |
| Tablet Padding Left/Right | `24px` |
| Mobile Padding Left/Right | `16px` |
| Scroll Shadow | `0 2px 8px rgba(16, 19, 34, 0.06)` |

Header phủ toàn chiều rộng website; container bên trong căn giữa theo Layout System. Các thành phần căn giữa theo chiều dọc. Shadow chỉ xuất hiện sau khi người dùng cuộn trang.

#### 4.2.3. Bố cục Desktop

Ba khu vực trên một hàng:

- **Trái — CNVCDP Logo:** logo chính thức, rộng tối đa `160px`, cao tối đa `40px`, giữ tỷ lệ và căn trái.
- **Giữa — Navigation Menu:** dùng toàn bộ khoảng trống giữa hai khu vực logo; Tabs căn giữa, gap `20px`, có thể giảm tới `12px`. Không kéo giãn hoặc thu nhỏ chữ để ép menu vào một hàng. Tên dài được phép tối đa hai dòng.
- **Phải — PDF Export và Customer Logo:** nút PDF ở bên trái logo; gap `16px`, có đường phân cách dọc màu `#E5E7EB` giữa hai thành phần. Logo khách hàng rộng tối đa `120px`, cao tối đa `40px`, giữ tỷ lệ. Chừa khoảng thở quanh logo để nhận diện không bị sát divider hoặc nút; không đặt badge trạng thái `DEMO` cạnh logo.

#### 4.2.4. Thiết kế Navigation Menu

| Thuộc tính | Giá trị |
| --- | --- |
| Font | Be Vietnam Pro |
| Font Size / Line Height | `14px` / `20px` |
| Default / Active Font Weight | `500` / `600` |
| Default Text Color | `#17192D` |
| Hover Text Color | `#E8365D` |
| Active Text Color | `#C91E50` |
| Background | Transparent |
| Active Underline Color / Height / Radius | `#C91E50` / `3px` / `2px` |
| Transition Duration | `150ms` |

Underline nằm dưới Tab active, rộng bằng nội dung tên Tab và có vị trí đồng nhất giữa Tab một và hai dòng. Desktop không dùng nền màu cho Tab active hoặc Pill Button cho Navigation. Đổi trạng thái không làm dịch chuyển bố cục.

#### 4.2.5. Thiết kế nút Xuất PDF

| Thuộc tính | Giá trị |
| --- | --- |
| Button Style | Outlined Pill Button |
| Background | `#FFF3F7` |
| Text / Icon Color | `#C91E50` |
| Border | `1px solid #E8365D` |
| Border Radius | `999px` |
| Height / Horizontal Padding | `44px` / `16px` |
| Icon Size / Icon Gap | `18px` / `8px` |
| Font Size / Weight | `13px` / `600` |
| Hover Background / Border | `#C91E50` / `#C91E50` |
| Hover Text / Icon Color | `#FFFFFF` |

Nút gồm icon tải tài liệu và chữ **Xuất PDF**. Đây là chức năng phụ trợ, không phải CTA marketing; không dùng gradient hoặc glow.

#### 4.2.6. Header Tablet và Mobile

Khi Navigation đầy đủ không còn đủ chỗ, chuyển sang bố cục thu gọn theo thứ tự **logo CNVCDP → logo khách hàng → nút PDF dạng icon → Hamburger**.

- Logo CNVCDP tối đa `120 × 32px`; logo khách hàng tối đa `80 × 32px`. Hai logo tự co theo chỗ trống nhưng giữ tỷ lệ.
- Nút PDF `44 × 44px`; Hamburger `44 × 44px`, icon `24px` màu `#17192D`.
- Khoảng cách giữa các thành phần tối thiểu `8px`.
- Mobile Header không hiển thị Navigation đầy đủ.

#### 4.2.7. Mobile Navigation Menu

Menu mở ngay dưới Sticky Header, Tabs xếp dọc.

| Thuộc tính | Giá trị |
| --- | --- |
| Background | `#FFFFFF` |
| Border | `1px solid #E5E7EB` |
| Padding | `16px` |
| Shadow | `0 8px 24px rgba(16, 19, 34, 0.08)` |
| Menu Item Min-height / Padding / Radius | `48px` / `12px` / `8px` |
| Font Size | `14px` |
| Default Text Color | `#17192D` |
| Active Background / Text Color | `#FFF3F7` / `#C91E50` |
| Active Font Weight | `600` |

Tab active có nền Soft Pink và chữ Primary Dark. Khi menu mở, Hamburger đổi thành icon Close. Danh sách dài hơn không gian khả dụng được cuộn trong menu.

#### 4.2.8. Quy định triển khai

Ánh xạ màu sang Design Tokens trong Visual Guideline; không tạo bảng màu riêng cho Header hoặc thêm gradient, họa tiết, hiệu ứng ngoài quy định. Không cần phân tích ảnh concept để chọn lại màu/thiết kế. Dùng logo chính thức từ assets, không dựng lại bằng CSS/SVG. Các thông số mục 4.2 là quy chuẩn riêng cho Master Header.

## 5. Navigation Menu

Website dùng **Tab Navigation**, không hiển thị các section nối liên tục như landing page và không dùng Scroll Spy. Mỗi Tab ứng với một HTML section; tại một thời điểm chỉ một Tab active và một section hiện. Tab được tạo từ danh sách section bật trong cấu hình, không hardcode số lượng.

Thứ tự trong **cấu hình mẫu**: **Tổng quan, Mô phỏng Zalo Mini App, Loyalty, Kết nối POS, Nền tảng quản trị CDP, CRM**. Đây không phải thứ tự cố định của Master Layout. Proposal có thể bật/tắt, thêm và sắp xếp lại section; Navigation và PDF lấy đúng thứ tự từ cấu hình. Số thứ tự hiển thị trong eyebrow, nếu có, cũng lấy từ cấu hình hiện tại. Module Key của section (ví dụ `section:mini-app`) không đổi khi vị trí thay đổi; Tab và PDF đọc cùng danh sách khóa.

Tabs là **Text Link + Underline Indicator**: mặc định nền trong suốt, chữ Heading Token, không underline; hover chuyển Primary; active chữ Primary Dark, nhấn đậm và có underline. Không dùng pill cho Navigation chính; không đổi kích thước/vị trí tab theo trạng thái hoặc ép chữ quá nhỏ để vừa một hàng.

Khi chọn Tab: cập nhật active, ẩn section cũ, hiện section mới, đưa người xem về đầu section mới, giữ Header/Footer. Không mở tab trình duyệt hoặc reload trang.

## 6. Hiển thị và trạng thái section

Khi vào proposal, active **Tổng quan** và hiện HTML của section này. Nếu Tổng quan không bật, hiện section đầu tiên trong cấu hình. Các section khác không hiển thị đồng thời; Footer nằm dưới section đang hiện.

Mỗi section tự quản lý Header/Hero, tư vấn, layout, nền/họa tiết, infographic, media, tương tác, assets và responsive của mình. HTML mẹ không bọc section bằng card/background/padding/border gây xung đột. Vùng hiển thị cao theo nội dung, không tạo scrollbar riêng cho toàn vùng nếu không cần.

Khi đổi Tab, ưu tiên giữ trạng thái của Mini App/Loyalty; không reset Demo chỉ vì đổi Tab. Tạm dừng video/media của section bị ẩn. Modal/Fullscreen thuộc section phải được đóng hoặc xử lý phù hợp trước khi chuyển.

## 7. Section Management

Một **vị trí cấu hình tập trung** (`proposal.json`) quản lý **Module Key và phiên bản ghim**, trạng thái bật/tắt, thứ tự, nhãn Navigation và nội dung/assets của từng module; nguồn HTML/assets được tra qua `registry.json` (Builder tự sinh từ các `module.json`). Project Owner thao tác qua **trang Builder trực quan** để chọn và sắp xếp section, chọn Loyalty Flow; Builder tự tạo/cập nhật cấu hình. Không yêu cầu người dùng sửa JSON hoặc chỉnh nhiều file. Cách cấu hình và tích hợp cụ thể được đề xuất trong Technical Specification.

- **Bật:** tạo Tab, tích hợp HTML/assets, bật tương tác và đưa section vào phạm vi PDF.
- **Tắt:** ẩn Tab/nội dung, không tải hoặc khởi tạo tài nguyên riêng không cần thiết, loại khỏi PDF; không ảnh hưởng section khác. Assets/section không dùng không nên có trong bản giao khách hàng.
- **Sắp xếp:** thứ tự Tab và PDF theo cấu hình; ID section độc lập với vị trí.
- **Mở rộng:** thêm một module (HTML, assets, `module.json`, guideline) và một dòng khai báo trong proposal, không thiết kế lại Header/Footer/Navigation. Ví dụ tương lai: Booking, Affiliate, Gamification, Ví Top-up, Thẻ liệu trình, B2B Rewards, Báo giá.

Ưu tiên giải pháp đơn giản, dễ dùng và bảo trì.

## 7A. Gọi module (Module Mount Contract)

Master Layout gọi mọi module theo cùng một hợp đồng; không có ngoại lệ riêng cho từng section.

- **Gọi bằng khóa, không bằng đường dẫn.** Master đọc danh sách `{module, version}` trong `proposal.json`, tra `registry.json` và chỉ lắp những module có trong danh sách. Không dò thư mục, không hardcode tên section.
- **Lắp.** Nạp các module trong `requires` (mỗi module dùng chung nạp một lần), rồi đưa HTML của module vào vùng `data-slot="main"` khi Tab active. Phần tử gốc phải mang `data-module`, `data-module-version` và DOM id `mod-<loại>-<id>`.
- **Vòng đời.** Khi đổi Tab, Master phát sự kiện `module:show` và `module:hide` (CustomEvent trên phần tử gốc). Module dùng chúng để tạm dừng media, đóng modal/Fullscreen (mục 6) và không tự đổi Tab.
- **Nội dung.** Module chỉ nhận nội dung qua file `content` mà Builder cấp theo `schema.json`; không tự đọc `proposal.json`. Số eyebrow và nhãn Tab do Master truyền vào.
- **Shell luôn nạp.** Header, Footer, Tabs, Mobile Menu, PDF và Tracker là module `shell:*`, không nằm trong danh sách của proposal.
- **Đo lượt xem.** `shell:tracker` đọc `data-module` và `data-unit` (xem MASTER_TEMPLATE_DATA_STRUCTURE, mục 3A.6). Footer có dòng thông báo ghi nhận ẩn danh khi tracker bật.
- **Kiểm tra.** Builder chặn khóa/phiên bản không tồn tại, module chưa `approved` trong bản gửi khách, `requires` thiếu và DOM id trùng.

## 8. Master Footer

Footer chung, không tạo trong section. Desktop là hai khu vực trên một hàng:

| Bên trái, căn trái | Bên phải, căn phải |
| --- | --- |
| **Consultant — Nguyễn Phi**<br>Zalo — 094.3452.098 | Logo CNVCDP chính thức<br>Trân trọng cảm ơn quý khách! |

Nền trắng, viền trên nhẹ, đơn giản và chuyên nghiệp; Consultant nổi bật hơn Zalo, logo đúng tỷ lệ, không họa tiết phức tạp. Chữ, màu, chiều rộng, spacing theo Visual Guideline. Consultant và Zalo lấy từ cấu hình tập trung; giá trị trên là mặc định. Không thêm CTA, form, mạng xã hội hoặc marketing khác.

Footer nằm sau nội dung section active, không fixed khi cuộn; với section ngắn có thể được đẩy xuống đáy viewport. Desktop/tablet ưu tiên hai khu vực ngang nếu đủ chỗ; mobile xếp dọc, thông tin liên hệ trước, logo/lời cảm ơn sau. Không gây cuộn ngang.

## 9. Xuất PDF

### 9.1. Phạm vi và điều khiển

Nút **Xuất PDF** dạng pill có icon nằm ở Header, gần logo khách hàng; mobile có thể chỉ dùng icon nếu thiếu chỗ. Mặc định xuất **mọi section bật** theo thứ tự Navigation, không chỉ Tab đang hiện; section tắt không xuất. Có thể thêm chọn section cần xuất nếu phù hợp.

PDF là tài liệu tĩnh gồm các section nối tiếp. Không chụp toàn website thành **một ảnh dài** rồi đổi sang PDF. Master Layout tổng hợp; mỗi section cung cấp nội dung tĩnh thay cho phần không chuyển trực tiếp sang PDF.

| Thành phần website | Khi xuất PDF |
| --- | --- |
| Navigation, nút Xuất PDF | Ẩn |
| Sticky Header | Chuyển thành nhận diện tài liệu phù hợp |
| Mini App Demo | Screenshot hoặc chuỗi màn hình minh họa |
| Loyalty | Đủ chương trình và flow cần xuất |
| Infographic | Phiên bản tĩnh |
| Screenshot | Giữ tỷ lệ |
| GIF | Poster hoặc chuỗi ảnh phù hợp |
| Video | Poster và mô tả |
| Accordion | Mở đủ nội dung cần xuất |
| Fullscreen/Reset Demo buttons | Ẩn |
| Master Footer | Thông tin Consultant và lời cảm ơn ở cuối tài liệu |

### 9.2. Chất lượng tài liệu

Mặc định **A4 dọc**, lề **15mm**, nhận diện theo Visual Guideline và nền sáng thuận tiện in. Ảnh giữ tỷ lệ; chữ/infographic rõ; ưu tiên text tìm kiếm, sao chép được; thêm số trang nếu phương pháp hỗ trợ. Section nền tối có thể có bản in nền sáng.

Không ép mỗi section vào một trang. Tránh cắt ngang ảnh/infographic/khối liên quan, để heading cuối trang tách khỏi nội dung hoặc tạo khoảng trắng lớn. Infographic phức tạp được tái bố trí cho giấy.

Codex nghiên cứu cách xuất PDF trong Technical Specification: ưu tiên đơn giản, ổn định, dễ bảo trì, không cần backend nếu có thể và đạt chất lượng in. Chưa chốt thư viện/phương pháp; có thể bổ sung `PDF_EXPORT_GUIDELINE.md` khi triển khai.

## 10. HTML và assets

Master Layout tích hợp Global CSS, Design Tokens, font, logo hai bên, Navigation Logic, Shared Components và Print Styles. Section có HTML/assets riêng, CSS/JS riêng khi cần, guideline tương ứng; Loyalty Flow có HTML/assets riêng theo Flow Guideline. Không sao chép tài nguyên chung trong từng section.

`index.html` khai báo favicon riêng tại `master/assets/cnv-favicon.png`, độc lập với lockup logo hiển thị ở Header/Footer. Logo khách hàng lấy từ `proposal.json`; đường dẫn phải được phân giải theo quy ước trong [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md). Dấu hiệu dữ liệu mô phỏng đặt trong nội dung phù hợp, không ghép vào vùng logo khách hàng.

Mỗi module có `module.json`, tiền tố CSS bằng id của module và thẻ gốc theo mục 7A. Tích hợp phải giữ đúng đường dẫn assets, không dùng đường dẫn tuyệt đối của máy, ID trùng, CSS/JS xung đột hoặc phụ thuộc section tắt. Không sửa section khác chỉ để thêm section mới. Loyalty tự quản lý flow được chọn; Master Layout không điều phối chi tiết từng flow.

## 11. Shared Components

Master Layout hỗ trợ Navigation (`shell:tabs`), Mobile Menu (`shell:mobile-menu`), Modal (`shared:modal`), Fullscreen Overlay, Image Lightbox (`shared:lightbox`), Zoom/Pan (`shared:zoom-pan`), Flow Viewer (`shared:flow-viewer`) và Media Controls dùng chung. Mỗi thành phần là một module có Module Key riêng; section khai báo chúng trong `requires`, không lập trình lại trong từng section. Chức năng riêng Mini App/Loyalty vẫn theo guideline tương ứng. Cấu trúc Component Library được xác định ở giai đoạn sau.

## 12. Responsive

- **Desktop:** Header một hàng, logo CNVCDP trái, Tabs giữa, PDF và logo khách hàng phải; Footer hai vùng ngang. Khi Tabs quá nhiều, dùng Navigation thu gọn phù hợp, không ép chữ nhỏ.
- **Tablet:** giữ cả hai logo; Navigation có thể chuyển Hamburger khi thiếu chỗ; PDF dạng chữ hoặc icon; Footer co theo không gian.
- **Mobile:** Header có logo CNVCDP, logo khách hàng, nút PDF và Hamburger. Menu mở danh sách Tab bật theo chiều dọc, cuộn riêng nếu dài; chọn Tab sẽ đóng menu, đổi section/active và đưa về đầu section mới. Footer xếp dọc.

### 12.1. Duyệt bản mẫu: luôn có mobile view

Mỗi section mẫu, kể cả section lớn nhiều nội dung, chỉ được coi là hoàn thành khi có **mobile view (khổ 390px)** được xem và duyệt, bên cạnh desktop view (1440px). Việc dựng mobile view là bước bắt buộc ngay sau khi hoàn thành desktop view của section, không để dồn về cuối. Phạm vi: Master Layout (Header, menu Hamburger, Footer) và từng section; với Section 03, gồm cả Gallery và Flow Summary Card (luồng bên trong theo `LOYALTY_FLOW_GUIDELINE.md`, mục "Bộ ba bàn giao"). Dựa trên mobile view đã duyệt, dev viết **một** HTML responsive cho cả hai khổ, không viết hai bản riêng.

Master Layout không cản responsive của section, không làm biến dạng logo/nội dung hay cuộn ngang trang. Modal, Fullscreen và Media Viewer phải dùng được trên điện thoại. Breakpoints và Layout System kế thừa Visual Guideline.

## 13. Fixed và Dynamic

| Fixed | Dynamic |
| --- | --- |
| Khung Header/Footer, vị trí logo/PDF, Sticky Header | Thông tin và logo khách hàng, tên proposal |
| Tab Navigation, Active/Hover, chuyển Tab | Consultant, Zalo |
| Bật/tắt/tích hợp section, xuất PDF | Số lượng, thứ tự, nhãn, HTML và assets section |
| Responsive và Visual Guideline | Nội dung tư vấn và chiều cao section |
| Module Key, thẻ `data-module`/`data-unit`, hợp đồng gọi module (7A) | Danh sách module, phiên bản ghim và nội dung từng proposal |

Dynamic thay đổi mà không phải thiết kế lại Master Layout.

## 14. Tiêu chí nghiệm thu

- Header/Footer đúng cấu trúc; file mẹ không có Hero, Section Header trùng hoặc nội dung tư vấn; theo Visual Guideline.
- Tổng quan hiện mặc định khi được bật; chỉ một section hiện; Tabs/active chính xác; Header/Footer ổn định; không reload hay mất trạng thái ngoài quy định.
- Bật/tắt, sắp xếp và thêm section tại một cấu hình; Navigation/PDF tự cập nhật; không tải tài nguyên section tắt; HTML/assets đúng, không xung đột.
- Desktop/tablet/mobile, Hamburger, Sticky Header, Footer, Fullscreen/Modal/Media hoạt động; không cuộn ngang.
- Master Layout và mỗi section mẫu đều có mobile view (390px) đã duyệt (12.1).
- Mọi module có Module Key, `module.json`, thẻ gốc `data-module` và `data-unit` cho phần cần đo; Master gọi module qua registry, không qua đường dẫn cố định; Tab, PDF và đo lượt xem dùng cùng danh sách khóa.
- PDF có đủ section bật theo đúng thứ tự, nội dung đầy đủ, ảnh rõ, phân trang và chất lượng in phù hợp.

## 15. Nguyên tắc triển khai

Codex đọc Visual Guideline, Master Layout Guideline và Master Template Data Structure khi triển khai file mẹ và Builder. Mỗi section tuân thủ guideline riêng và quy chuẩn tích hợp chung. Không tự đổi quy chuẩn đã duyệt, giới hạn số section, đưa tư vấn vào HTML mẹ hoặc thêm hệ quản trị ngoài phạm vi trang Builder đã mô tả. Ưu tiên lắp ghép, tái sử dụng, mở rộng, bảo trì.

Cách tổ chức source, cấu hình section, tích hợp HTML, assets và PDF phải được phân tích trong **Technical Specification**. **Không lập trình trước khi Technical Specification được phê duyệt. Không tự động deploy khi chưa được Project Owner phê duyệt.**
