# LOYALTY FLOW GUIDELINE

**Visual & HTML Design Guideline — V1.3 (nháp)**

> **Thay đổi so với V1.2:** mỗi Flow Package là một module `flow:<FlowID>` với `module.json` thống nhất (thay `meta.json`/`metadata.json`), thẻ `data-module` và `data-unit` cho từng bước, phiên bản ghim trong proposal (mục 9.2).
>
> **Thay đổi so với V1.1:** thêm mục 7A (cỡ khung máy theo số máy trên một hàng, luồng dài chia nhóm, luồng rẽ nhánh, sơ đồ điều kiện, phóng to từng màn hình, flow tự thiết kế với màn hình dựng bằng code, animation), quy tắc ảnh màn hình ở mục 8 và tiêu chí nghiệm thu tương ứng. Các quy tắc **desktop** đã duyệt qua bản dựng thử trên canvas. Các quy tắc **mobile** trong 7A.6 đã duyệt ngày 2026-12-15 (xếp dọc). Mục 9.1 (thẻ tóm tắt trong package) mới thêm, đi cùng `SECTION_03_LOYALTY.md` V1.2.

> **Dựng luồng mới thì dùng mục 13 bên dưới** (2026-12-15). Mục đó tự đủ: màu, khung, luồng mẫu, điều kiện nhập vào Builder, và là phần duy nhất cần đưa cho AI bên ngoài. Mục 1–12 chỉ giải thích bối cảnh; chỗ nào khác nhau thì theo mục 13. Cụ thể đã thay: luồng không có nút Xem toàn màn hình, không tự tạo `module.json` hay thẻ tóm tắt, cỡ máy do `flow-base.css` quyết định.

## 1. Mục đích

Loyalty Flow Library tích lũy và tái sử dụng các luồng trong nhiều proposal. Mỗi luồng là một **Flow Package** gồm file HTML độc lập, assets nếu cần, metadata nhận diện và phân loại. Mọi luồng mới thuộc một trong bốn loại: **Static Image**, **Motion**, **Code-based**, **Mobile Journey**. Các package được tích hợp vào [SECTION_03_LOYALTY.md](SECTION_03_LOYALTY.md).

## 2. Visual Design chung

Flow dùng **Light Surface** trên Dark Gradient của section Loyalty, theo phong cách tài liệu tư vấn trực quan, dễ đọc và chuyên nghiệp. Ưu tiên truyền đạt nội dung. **Không chia hai cột với minh họa một bên và diễn giải một bên**; khối minh họa dùng toàn bộ chiều rộng, diễn giải nằm bên dưới.

| Token | Giá trị | Token | Giá trị |
| --- | --- | --- | --- |
| Flow Background | `#FFFFFF` | Secondary Surface | `#F5F6FA` |
| Soft Pink Surface | `#FFF3F7` | Soft Violet Surface | `#F3EFFF` |
| Heading | `#17192D` | Body Text | `#475569` |
| Caption | `#64748B` | Primary Accent | `#E8365D` |
| Primary Dark | `#C91E50` | Secondary Accent | `#6B5CE7` |
| Border | `#E5E7EB` | Connector | `#6B5CE7` |

Dùng Design Tokens chung của Master Website.

### Outer Flow Card

Nền trắng, radius **20px**, viền `1px solid #E5E7EB`, shadow nhẹ. Padding desktop **24px**, mobile **16px**; khoảng cách giữa khối **20–24px**. Chiều cao theo nội dung; không dùng fixed height hoặc `overflow: hidden` để cắt toàn bộ box.

### Inner Content Block

Nền trắng hoặc `#F5F6FA`; có thể nhấn bằng `#FFF3F7` hoặc `#F3EFFF`. Radius **12–16px**, viền `1px solid #E5E7EB`; padding desktop **16–20px**, mobile **12–16px**. Tránh lồng quá nhiều box.

### Typography và icon

Font **Be Vietnam Pro**.

| Thành phần | Desktop | Mobile | Weight |
| --- | ---: | ---: | ---: |
| Flow Title | 24px | 20px | 700 |
| Flow Subtitle | 14px | 14px | 400 |
| Inner Block Heading | 18px | 16px | 600 |
| Body Text | 15px | 15px | 400 |
| Step Title | 14px | 14px | 600 |
| Step Description | 13px | 13px | 400 |
| Caption | 13px | 12px | 400 |

Icon outline dùng inline SVG; connector dùng CSS hoặc inline SVG; họa tiết nền dùng CSS gradient hoặc inline SVG. Không dùng raster cho phần trang trí dựng được bằng code.

## 3. Cấu trúc HTML chung

Mỗi flow trình bày theo chiều dọc:

1. **Flow Header:** số thứ tự trong proposal, tiêu đề, tiêu đề phụ nếu cần, đường phân cách. Số thứ tự nằm trong vòng tròn Primary hoặc Brand Gradient với chữ trắng; tiêu đề `#17192D`. Số thứ tự lấy từ proposal hiện tại, không hardcode theo mã thư viện.
2. **Flow Introduction:** bối cảnh, mục đích hoặc cách dùng; có thể bỏ.
3. **Visual Content:** khối chính chiếm toàn bộ chiều rộng khả dụng, là ảnh, GIF/video, sơ đồ bằng code hoặc chuỗi màn hình điện thoại. Không đặt phần diễn giải chi tiết cạnh khối này.
4. **Detailed Explanation:** dưới Visual Content; có thể bỏ hoặc gồm nhiều box về logic, điều kiện, chính sách, Trigger/Condition/Action, Automation, mục tiêu, Case Study, kết quả thực tế đã xác minh, tích hợp. Số lượng, tên và thứ tự linh hoạt; desktop có thể chia nhiều cột, mobile ưu tiên xếp dọc.
Luồng **không có** nút Xem toàn màn hình (quyết định 16, 2026-12-15). Nút nằm ở thẻ tóm tắt của Section 03, bấm vào mới mở toàn bộ luồng.

## 4. TYPE 01 — STATIC IMAGE FLOW

Dùng cho sơ đồ, Case Study, infographic hoặc hình luồng thiết kế sẵn. Cấu trúc: Header → Introduction nếu cần → Image Container → Detailed Explanation nếu cần.

Image Container rộng hết box, nền trắng hoặc `#F5F6FA`, radius **12–16px**, viền mảnh nếu cần. Giữ tỷ lệ ảnh gốc; không áp tỷ lệ cố định, không dùng `object-fit: cover` làm mất nội dung. Ảnh hiển thị lớn nhất trong container; diễn giải ở dưới.

Hỗ trợ WebP, AVIF, PNG, JPG và SVG đã kiểm tra an toàn. Ưu tiên WebP/AVIF khi chữ vẫn đọc được; mỗi ảnh có alt phù hợp. Mobile dùng chiều rộng khả dụng. Fullscreen cho zoom, pan và cảm ứng nhưng vẫn hiển thị mô tả và diễn giải, không chỉ mở ảnh.

## 5. TYPE 02 — MOTION FLOW

Dùng cho GIF hoặc video sản xuất bên ngoài. Cấu trúc: Header → Introduction nếu cần → Motion Container → Detailed Explanation nếu cần.

Motion Container rộng hết box, radius **12–16px**, nền trung tính hoặc Dark Surface phù hợp media; giữ tỷ lệ và không cắt nội dung. Diễn giải nằm dưới. Video có poster trước khi phát. Package có thể gồm GIF, MP4, WebM, poster, phụ đề WebVTT; ưu tiên MP4/WebM thay GIF lớn. Media nằm trong package hoặc tài nguyên chung đã khai báo.

Dùng HTML5 Video với play/pause, progress và volume. Không tự phát âm thanh; ưu tiên `preload="none"` hoặc `metadata`, chỉ tải media cần thiết, tạm dừng khi chương trình bị ẩn. GIF nặng có thể dùng poster và tải động sau thao tác. Hỗ trợ `prefers-reduced-motion`. Fullscreen mở toàn bộ box, không chỉ player.

## 6. TYPE 03 — CODE-BASED FLOW

Dùng cho cây quyết định, sơ đồ phân nhánh/kiến trúc/Automation, biểu đồ, bảng, quy trình, cơ chế điểm/hạng/voucher hoặc mô phỏng có tương tác. Cấu trúc: Header → Introduction nếu cần → Code Visualization Container → Detailed Explanation nếu cần.

Container rộng hết box, nền `#F5F6FA` hoặc trắng, có thể thêm Soft Grid/Dot Matrix bằng CSS, radius **16px**, padding desktop **24px**, mobile **16px**. Node radius **12px**, nền trắng/Soft Violet, viền mảnh, heading `#17192D`, body `#475569`; node trọng tâm có thể dùng Brand Gradient và chữ trắng. Connector CSS/inline SVG màu Primary hoặc Secondary, dày gợi ý **1–2px**, có mũi tên rõ và không đè nội dung.

Bảng/biểu đồ theo màu Master Website, có nhãn và chú thích; không dùng riêng màu để biểu thị trạng thái và không tạo số liệu chưa duyệt. Ưu tiên Semantic HTML5, CSS Grid/Flexbox, Custom Properties, inline SVG, Vanilla JavaScript. Không thêm thư viện đồ họa chỉ cho sơ đồ đơn giản hoặc biến cả sơ đồ thành raster khi có thể dựng bằng code.

Responsive: node sắp xếp lại theo chiều dọc mà vẫn giữ logic và hướng nối. Không thu nhỏ cả sơ đồ đến mức khó đọc. Sơ đồ phức tạp có thể cuộn ngang **trong container riêng**, không làm website cuộn ngang. Fullscreen hỗ trợ zoom/pan khi cần.

## 7. TYPE 04 — MOBILE JOURNEY FLOW

Minh họa hành trình bằng nhiều màn hình điện thoại nối theo nghiệp vụ, ví dụ đăng ký, tích điểm, đổi/sử dụng voucher, giới thiệu bạn bè, gamification hoặc CSKH tự động. Không giới hạn bước. Cấu trúc: Header → Introduction nếu cần → Mobile Journey Container → Detailed Explanation nếu cần.

Journey Container rộng hết box, có thể có tiêu đề hành trình. Mỗi bước theo thứ tự **số → tên bước → màn hình → tiêu đề hành động → mô tả ngắn**, có mũi tên nối. Nền trắng hoặc `#F5F6FA`, viền `1px solid #E5E7EB`, radius **16px**, padding desktop **24px**, mobile **16px**. Số bước trong hình tròn Primary Dark/Brand Gradient, chữ trắng weight 600. Tên bước màu `#17192D` weight 600; mô tả `#475569`. Connector CSS/inline SVG màu `#C91E50` hoặc `#6B5CE7`, đổi hướng theo responsive.

Khung điện thoại chuẩn **iPhone 16**: thân máy **71,6:147,6**, vùng màn hình **393:852**; tính hai tỷ lệ riêng, không biến dạng, các máy cùng hành trình có kích thước đồng nhất. Ưu tiên khung HTML/CSS. Ảnh màn hình chưa có khung đặt vào khung CSS chung; ảnh mockup đã có khung thì không bọc thêm khung thứ hai.

Màn hình có thể là asset, screenshot hoặc HTML/CSS; không bắt buộc tương tác như Mini App Demo. Nội dung màn hình theo thương hiệu khách hàng; số bước, mũi tên, heading, box, mô tả bên ngoài theo Visual Guideline CNV. Detailed Explanation ở dưới cả hành trình, tùy case có thể gồm logic hệ thống, Automation, điều kiện, đồng bộ dữ liệu, kết quả nghiệp vụ, lưu ý.

Desktop có thể xếp ngang và xuống hàng, giữ thứ tự/hướng nối, không ép quá nhiều máy vào một hàng. Trên mobile, các bước **xếp dọc** theo mục 7A.6. Không làm trang hoặc card bên ngoài tràn ngang. Giữ chiều rộng khung máy đủ đọc, không ép nhiều máy co nhỏ trên cùng một hàng. Phần diễn giải chi tiết vẫn nằm dưới toàn bộ hành trình. Fullscreen tận dụng chiều rộng khả dụng, giữ tỷ lệ và cho xem rõ từng bước.

## 7A. Quy tắc bổ sung cho Mobile Journey (V1.2)

Các quy tắc dưới đây áp dụng cho Type 04. Chiều rộng khả dụng của desktop khoảng **1250px** (container 1440px, padding trang 48px, padding card 24px, padding khối trong 24px); mọi con số bên dưới tính theo mức này.

### 7A.1 Cỡ khung máy theo số máy trên một hàng (desktop)

Cỡ máy quyết định bởi số máy trên một hàng, không đặt một chiều cao cố định cho mọi luồng. Chiều rộng máy ≈ 0,49 × chiều cao. Mỗi cột bước rộng hơn máy khoảng 25–40px để chứa chữ.

| Số máy trên một hàng | Chiều cao máy | Ghi chú |
| --- | ---: | --- |
| 1 (tin mở đầu của luồng rẽ nhánh) | 520px | Máy trung tâm, đứng riêng bên trái |
| 2–3 | 380–400px | Đã dựng thử: nhánh 3 máy 400px; hành trình 3 bước 380px |
| 4 | 380–400px | Nội suy, chưa dựng thử |
| 5 | 360px | Đã dựng thử trong nhóm tin giao dịch |
| 6 trở lên | Không để chung một hàng | Chia hàng theo 7A.2 |

Tất cả máy trong cùng một hành trình dùng cùng chiều cao (theo mục 7). Không thu nhỏ máy để nhét thêm vào hàng.

### 7A.2 Chia hàng khi tổng chiều rộng vượt khả dụng

Nếu tổng chiều rộng các cột bước, mũi tên và khoảng cách vượt khoảng 1250px thì **chia hàng tại ranh giới giữa hai bước**, không chia giữa hai máy của cùng một bước. Mỗi hàng căn giữa; giữa hai hàng đặt một mũi tên chỉ xuống cùng kiểu connector (đường đứt, animation `flow`). Thứ tự số bước giữ nguyên qua các hàng.

### 7A.3 Luồng dài: chia nhóm

Luồng nhiều màn hình (khoảng 8 màn trở lên) chia thành các **nhóm**, mỗi nhóm một Inner Content Block nền `#F5F6FA`, một nhóm một hàng trở lên. Đầu mỗi khối có nhãn nhóm: pill Brand Gradient chữ trắng (chữ hoa, 12px, weight 600), tên nhóm 18px weight 700, mô tả ngắn 14px `#64748B`. Có hai kiểu nhóm:

- **Nhóm tuần tự** (các bước diễn ra lần lượt): số bước trong vòng tròn `#C91E50`, mũi tên nối giữa các bước, dưới mỗi máy có pill trạng thái viền `#C91E50`, chữ `#C91E50`, nền trắng, rồi mô tả ngắn. Số bước đánh liên tục trong nhóm.
- **Nhóm song song** (các kênh hoặc loại tin độc lập, không có thứ tự): mỗi kênh là một thẻ trắng radius 16px, **không có mũi tên giữa các thẻ**. Huy hiệu thẻ dùng chữ cái A, B, C trên nền `#6B5CE7`; thẻ gồm tên kênh, điều kiện gửi (chữ `#6B5CE7`, weight 600), các máy của kênh và mô tả ngắn. Thẻ có nhiều máy được cấp bề rộng tương ứng số máy.

Điều kiện, chính sách, loại tin và mục tiêu của cả luồng nằm trong Detailed Explanation bên dưới, không chen vào giữa các nhóm.

### 7A.4 Luồng rẽ nhánh

Dùng khi một bước mở đầu dẫn tới nhiều hướng. Bố cục desktop từ trái sang phải: **máy mở đầu → connector rẽ nhánh → các thẻ nhánh xếp dọc**.

- Máy mở đầu có huy hiệu số 1, tên bước, pill mô tả nút hoặc hành động gây rẽ nhánh.
- Connector rẽ nhánh là một SVG: một thân ngang từ máy mở đầu, một trục dọc, các nhánh ngang có mũi tên tới từng thẻ. Màu `#E8365D`, đường đứt, animation `flow`. Chiều cao SVG phải **bằng đúng chiều cao các thẻ nhánh cộng khoảng cách**, nên các thẻ nhánh dùng **chiều cao cố định bằng nhau** để mũi tên trúng giữa thẻ.
- Mỗi thẻ nhánh: nền trắng, radius 16px, viền `1px solid #E5E7EB`; hàng đầu gồm huy hiệu (ví dụ 2A, 2B, nền `#6B5CE7`) và tên nhánh 16px weight 600; bên dưới là chuỗi máy có mũi tên và chú thích dưới từng máy (13px, weight 600).
- Hướng dẫn số nhánh: 2–3 nhánh; từ 4 nhánh trở lên cần xem xét lại bố cục trước khi dựng.

### 7A.5 Sơ đồ điều kiện

Khi luồng có điều kiện gửi hoặc phân hạng, dựng sơ đồ bằng code (Type 03) trong một Inner Content Block `#F5F6FA` đặt **dưới** hành trình:

- Ô bước: nền trắng, radius 12px, viền mảnh; bên trái là ô vuông số 36px radius 8px nền `#C91E50`, chữ trắng weight 700; bên phải là nội dung 14px weight 600.
- Chuỗi chung đi trước (ví dụ 1 → 2), sau đó **tách thành các làn** theo điều kiện. Mỗi làn có nhãn pill (Soft Pink `#FFF3F7` hoặc Soft Violet `#F3EFFF`, chữ `#475569`) và đường dọc đứt `#E8365D` bên trái với nhánh ngang nối tới làn.
- Ô thông báo liên quan tới một nhánh của hành trình gắn thẻ nhỏ (Soft Violet, chữ `#6B5CE7`, ví dụ "→ Nhánh 2A") để nối sơ đồ với hình minh họa phía trên.
- Số bước và nội dung ô lấy theo sơ đồ khách khai báo. Nếu việc tách làn là suy luận từ một sơ đồ chạy thẳng, phải được người phụ trách xác nhận trước khi đưa vào proposal.

### 7A.6 Mobile: xếp dọc (duyệt 2026-12-15)

Xếp **dọc** theo từng bước (số → tên → màn hình → hành động → mô tả), mũi tên chỉ xuống. Bước hoặc nhánh có nhiều màn hình trình bày thành **dải vuốt ngang riêng** (scroll-snap, mỗi lần thấy rõ một máy cao 360px, lấp ló máy kế tiếp, có dòng gợi ý "vuốt ngang để xem tiếp, chạm để phóng to"). Luồng rẽ nhánh: mỗi nhánh là một thẻ xếp dọc với dải vuốt riêng. Sơ đồ điều kiện: các ô xếp dọc, mỗi làn một nhóm có đường dọc đứt. Nút cao tối thiểu 48px. Trang và card ngoài không tràn ngang.

### 7A.7 Phóng to từng màn hình

Màn hình dùng **ảnh thật** thì chạm hoặc bấm để phóng to ngay trong khung xem của Section 03: ảnh lớn theo tỷ lệ gốc, vị trí và tên bước (ví dụ "3 / 7 · Xác nhận đơn"), nút trước/sau, phím mũi tên, vuốt ngang trên cảm ứng, đóng bằng nút, phím Esc hoặc bấm ra ngoài. Màn hình vẽ bằng code không phóng to. Luồng không tự dựng phần này.

### 7A.8 Flow tự thiết kế (không có ảnh chụp sẵn)

Dùng khi proposal cần một luồng riêng chưa có trong thư viện và chưa có giao diện thật. Màn hình điện thoại được **dựng bằng HTML/CSS**, không dùng ảnh.

- **Nguồn khai báo tối thiểu:** thứ tự các bước và nội dung từng màn (tên màn, thông tin chính, nút chính). Từ đó dựng cả hành trình theo mục 7 và 7A.1.
- **Khung máy dùng chung:** một khung iPhone 16 theo mục 7 cho mọi màn. Mỗi màn thiết kế ở kích thước chuẩn **393 × 852** rồi thu theo chiều rộng vùng màn hình bằng `transform: scale()`. Cỡ thường và cỡ phóng to dùng cùng một nguồn màn hình, chỉ khác tỷ lệ thu.
- **Mỗi màn có tối thiểu:** thanh trạng thái, tiêu đề hoặc ngữ cảnh, một trạng thái nhìn thấy được và một nút hành động chính. Hộp thoại hệ thống của nền tảng (Zalo, camera) dùng giao diện quen thuộc của nền tảng đó; phần còn lại dùng màu thương hiệu mẫu, không dùng bảng màu CNV bên trong màn hình.
- **Thương hiệu và số liệu mẫu:** dùng tên thương hiệu mẫu (ví dụ "Thương hiệu A"), sản phẩm mẫu và số liệu mẫu. Không dùng tên, logo hoặc số liệu thật của khách hàng khác. Số liệu trong màn phải tự nhất quán (ví dụ tạm tính − voucher = tổng thanh toán).
- **Nhãn phân biệt:** thay nhãn "Case Study" bằng pill **"Thiết kế mới · minh họa"** (nền `#FFF3F7`, chữ `#C91E50`) ở Flow Header, kèm một dòng chú thích 13px `#64748B` dưới hành trình: màn hình là minh họa dựng bằng code, dùng thương hiệu và số liệu mẫu, chưa phải giao diện đã triển khai.
- **Thanh giai đoạn:** luồng từ 4 bước trở lên có thể nhóm thành 2–4 giai đoạn. Phía trên hàng bước đặt mỗi giai đoạn một pill nhãn (nền trắng, viền `#E5E7EB`, chấm màu, chữ hoa 12px weight 700) và một vạch dày 3px cùng màu; chiều rộng vạch bằng tổng các cột bước thuộc giai đoạn đó. Số bước tô màu của giai đoạn. Màu lấy trong `#E8365D`, `#6B5CE7`, `#17192D`.
- **Mục tiêu và điều kiện:** nếu chưa có chỉ số thì ô "Mục tiêu" hiển thị viền đứt `#E8365D` với dòng "Chưa khai báo", không tự đặt con số. Điều kiện hoặc logic suy ra từ tên bước phải được người phụ trách xác nhận trước khi đưa vào proposal.
- **Khi có giao diện thật:** thay màn dựng bằng ảnh chụp theo mục 8, giữ nguyên bố cục, thứ tự bước và nhãn; đổi nhãn "Thiết kế mới · minh họa" theo tình trạng thực tế.

### 7A.9 Animation cho luồng dựng bằng code

Có hai lớp chuyển động, đều bằng CSS thuần (không JavaScript):

1. **Bước sáng lần lượt (dẫn mắt):** chu kỳ bằng **số bước × 2 giây** (luồng 5 bước: 10 giây), mỗi bước sáng 2 giây rồi lặp lại. Máy được nâng lên 10px và đổ bóng hồng `rgba(232,54,93,0.45)`; vòng tròn số bước phóng 1,25 lần kèm viền mờ. Rê chuột vào hàng bước thì tạm dừng. Dùng được cho cả flow dùng ảnh chụp.
2. **Chuyển động trong màn hình (chỉ flow dựng bằng code):** mỗi màn diễn hành động của nó trong cửa sổ 2 giây của bước tương ứng (0–20% chu kỳ), sau đó giữ trạng thái cuối. Dùng độ trễ âm bằng `(thứ tự bước × 2 − chu kỳ)` giây để khi tải trang mọi màn đang ở trạng thái cuối, không bị trống.

Hiệu ứng mẫu: vạch quét QR (lặp liên tục 2,4 giây, độc lập chu kỳ), bottom sheet trượt lên, hộp thoại hiện dần từ 90% lên 100%, nút đổi nhãn ("Nhận ngay" → "Đã nhận ✔"), thẻ nảy nhẹ 1,04 lần, dòng nội dung trượt vào từ dưới 14px. Mỗi màn chỉ một hành động chính trong cửa sổ của nó.

Quy tắc chung: easing `cubic-bezier(.22,.61,.36,1)` hoặc ease-out; ưu tiên animate `transform` và `opacity` (bản dựng thử dùng `top` cho vạch quét, bản production nên đổi sang `transform`). **Bắt buộc** tắt toàn bộ animation khi `prefers-reduced-motion: reduce` và hiển thị trạng thái cuối. Animation hoạt động giống nhau trong Viewer phóng to. Trên mobile, lớp "bước sáng lần lượt" nên đổi thành sáng theo vị trí cuộn (đề xuất, thuộc phần nháp 7A.6).

## 8. Assets và nhận diện

Ảnh, GIF, video thiết kế sẵn được giữ phong cách gốc, không cần đổi màu bên trong theo CNV. Toàn bộ HTML, CSS, SVG, icon, typography, box, button và connector **dựng bằng code** phải theo Visual Guideline. Giao diện Mini App trong mockup có thể theo nhận diện khách hàng.

**Ảnh màn hình điện thoại:** dùng ảnh gốc từng màn, không cắt từ một ảnh tổng. Chiều cao tối thiểu **2 × cỡ hiển thị** (máy hiển thị 400px thì ảnh gốc cao từ 800px) để phóng to không bị mờ; ưu tiên WebP. Ảnh cắt từ hình tổng nhỏ (mỗi màn chỉ vài trăm pixel) chỉ dùng cho bản dựng thử.

## 9. Flow Package và metadata

Mỗi package phải di chuyển, tích hợp và tái sử dụng cùng assets. Cấu trúc tham chiếu:

```text
An Biên Bảo Hành/
├── flow.html
└── assets/
    ├── step-01.webp
    ├── step-02.webp
    ├── step-03.webp
    └── step-04.webp
```

Tờ khai của luồng do Builder tạo khi nhập; người hoặc AI thiết kế luồng không viết tờ khai.

### 9.1. Thẻ tóm tắt

Phần vỏ Loyalty **tự tạo** thẻ tóm tắt, luồng không phải làm gì thêm. Tên và câu mô tả lấy từ tờ khai do Builder tạo; số bước, số màn hình, nhãn nguồn gốc và tối đa 5 ảnh nhỏ lấy thẳng từ các `cf-phone` trong `flow.html`, nên luôn khớp với luồng. Xem `SECTION_03_LOYALTY.md`, mục 7.1.

### 9.2. ID, thẻ gắn và phiên bản

- **Nhận diện luồng:** bằng tên thư mục do người dùng đặt, giữ nguyên dấu và khoảng trắng (ví dụ `An Biên Bảo Hành`); không dùng `/ # %`. Không có mã số. Module Key là `flow:An Biên Bảo Hành`.
- **Thẻ automation:** dạng `LOY-automation.warranty_reminder`, một luồng gắn được nhiều thẻ. Mẫu tin ZNS dùng thẻ `MES-<tên>`, ví dụ `MES-appointment_reminder`. Gắn trong Proposal Builder; danh mục ở [automation-tags.md](../library/use-cases/automation-tags.md).
- **Thẻ gốc** của `flow.html`: `data-module="flow:An Biên Bảo Hành"` và `data-module-version="1.2.0"`. CSS dùng tiền tố riêng của flow, ID bên trong không trùng khi cùng một flow xuất hiện nhiều lần.
- **Unit** gắn `data-unit` để đo và tham chiếu: `step:<n>` (từng màn hình hoặc bước), `branch:<id>` (từng nhánh trong flow rẽ nhánh), `zoom:<n>` (màn hình mở phóng to). Số bước lấy từ cùng danh sách với `stepCount`.
- **Phiên bản:** sửa nội dung hoặc ảnh tạo phiên bản mới; proposal ghim `flow:An Biên Bảo Hành@1.2.0` và chỉ đổi khi Project Owner chủ động cập nhật và duyệt lại.
- `requires` của flow thường là `shared:tokens`, `shared:base`; Viewer thuộc `shared:flow-viewer` của Section Loyalty, flow không tự dựng Viewer.

## 10. Tích hợp HTML

Mỗi flow có HTML riêng nhưng là đơn vị nội dung của section, không phải website hoàn chỉnh: không header/footer riêng, không tải lại font hoặc toàn bộ CSS chung, không ghi đè CSS toàn cục. CSS riêng được giới hạn trong phạm vi flow; ID không trùng. Flow phải hoạt động khi được dùng nhiều lần, không phụ thuộc flow khác, không tự tạo Fullscreen Viewer hoặc kết nối production.

Không hardcode đường dẫn tuyệt đối của máy phát triển hoặc phụ thuộc assets của proposal khác khi chưa khai báo. Sau ghép HTML/build, phải kiểm tra đường dẫn tương đối của ảnh, video và mọi tài nguyên.

## 11. Quản lý thư viện

Khi làm proposal mới: xác định luồng cần có → kiểm tra thư viện → ưu tiên tái sử dụng luồng phù hợp → nếu thiếu, tạo theo một trong bốn mẫu → tích hợp HTML và assets → kiểm tra responsive, nội dung, Fullscreen và thẻ tóm tắt → lưu luồng mới vào thư viện **sau khi được phê duyệt**.

### Bộ ba bàn giao của mỗi luồng

Mỗi luồng chỉ được coi là hoàn thành và đưa vào thư viện khi có đủ **ba phiên bản**, mỗi phiên bản được xem và duyệt riêng:

1. **Desktop view:** luồng đầy đủ ở khổ 1440px.
2. **Mobile view:** luồng đầy đủ ở khổ 390px (xem 7A.6).
3. **Thẻ tóm tắt:** tự tạo trong Gallery của Section 03 (mục 9.1), chỉ cần xem lại.

Về mặt code, desktop view và mobile view là **cùng một `flow.html` responsive** (breakpoint 768px), không viết hai file; mỗi khổ vẫn phải được kiểm tra và duyệt riêng.

Không ghi đè luồng gốc khi tùy biến cho khách hàng. Không dùng dữ liệu nội bộ hoặc thông tin riêng khách hàng khác khi chưa được phép. Phân biệt rõ Case Study với đề xuất và dữ liệu minh họa.

## 12. Tiêu chí nghiệm thu

- Có bốn mẫu HTML tiêu chuẩn, dùng Visual Guideline chung.
- Visual Content rộng hết box; diễn giải ở dưới, không chia đôi hình và mô tả.
- Mỗi flow có thể có assets riêng; tích hợp không lỗi đường dẫn.
- Thêm/bớt flow không phải sửa khung section; Fullscreen mở toàn bộ flow.
- Responsive tốt trên điện thoại, không biến dạng ảnh/khung máy.
- Không xung đột CSS/JavaScript giữa flow hoặc ảnh hưởng section khác.
- Thư viện có thể tích lũy và tái sử dụng lâu dài.
- Cỡ khung máy theo số máy trên một hàng (7A.1); hàng vượt chiều rộng được chia tại ranh giới bước (7A.2).
- Luồng dài được chia nhóm; luồng rẽ nhánh có connector khớp chiều cao các thẻ nhánh; sơ đồ điều kiện có nhãn nhánh liên kết (7A.3 đến 7A.5).
- Chạm vào từng màn hình dùng ảnh thật mở được Viewer dùng chung ở chế độ xem một màn, có trước/sau (7A.7).
- Ảnh màn hình đạt chiều cao tối thiểu 2 × cỡ hiển thị (mục 8).
- Mỗi luồng có đủ bộ ba đã duyệt: desktop view, mobile view và thẻ tóm tắt.
- Thêm luồng vào proposal tự hiện thẻ tóm tắt đúng dữ liệu, không cần dựng thủ công (9.1).
- Flow tự thiết kế dùng màn hình dựng bằng code với thương hiệu và số liệu mẫu, có nhãn "Thiết kế mới · minh họa", không tự đặt chỉ số mục tiêu (7A.8).
- Animation đúng chu kỳ, có tạm dừng khi rê chuột và tắt hoàn toàn khi `prefers-reduced-motion: reduce` (7A.9).

## 13. Hướng dẫn dựng một gói luồng (dành cho AI)

Mục này là nguồn duy nhất để dựng một luồng Loyalty. Mọi thứ cần dùng đều nằm trong đây: màu, cỡ chữ, khung, luồng mẫu. Không cần và không dùng thêm tài liệu nào khác.

### 13.1. Việc của AI

Nhận mô tả một luồng và giao lại **một thư mục** để nhập vào Proposal Builder của CNV:

```text
Tên luồng/
├── flow.html        viết theo mục 13.5 và luồng mẫu ở mục 13.9
├── flow.css         viết, chỉ chứa giao diện bên trong màn hình điện thoại
├── flow-base.css    chép NGUYÊN VĂN từ mục 13.8, không sửa một chữ
└── assets/          ảnh nếu có
```

Khung, màu, mũi tên, cỡ điện thoại và cách co giãn trên mọi màn hình đã có sẵn trong `flow-base.css`. Việc còn lại là **nội dung**: chia bước, viết chữ, vẽ từng màn hình.

Khung 1.1 áp dụng mặc định khi nhập luồng mới hoặc cập nhật một luồng. Tiêu đề trắng đặt trên Dark Gradient, với quầng sáng hồng tím và đường cong mờ. Nhóm màn hình dùng nền sáng có lưới mảnh. Các họa tiết nằm trong khung chung và được dựng bằng CSS.

Không làm những việc sau, vì hệ thống tự làm: tờ khai (`module.json`), gắn thẻ, thẻ tóm tắt, nút xem toàn màn hình, số thứ tự luồng.

**Cách làm:**
1. Đọc hết mục 13.
2. Thiếu thông tin bắt buộc ở mục 13.2 thì hỏi lại, gom thành một lượt. Được bảo tự làm thì chọn phương án hợp lý và ghi rõ phần tự giả định khi giao.
3. Liệt kê các bước và màn hình, chọn bố cục ở mục 13.4.
4. Chép `flow-base.css`, rồi viết `flow.html` và `flow.css`.
5. Mở thử ở bề rộng 1440, 820 và 390px nếu có công cụ. Không có thì nói rõ là chưa xem thử.
6. Tự kiểm từng dòng ở mục 13.3 trước khi giao.

### 13.2. Thông tin cần có

| Thông tin | Bắt buộc |
|---|---|
| Tên luồng | Có |
| Khách làm gì, theo thứ tự nào, kết quả cuối là gì | Có |
| Kênh xuất hiện: tin Zalo OA, tin ZNS, Zalo Mini App, tại quầy | Có |
| Điều kiện, ưu đãi, số điểm, thời hạn | Không. Thiếu thì dùng số mẫu hợp lý |
| Thương hiệu: tên, màu, logo, ảnh màn hình thật | Không. Thiếu thì dùng "Thương hiệu A" và một màu chủ đạo |
| Mục tiêu đo lường | Không. Thiếu thì ghi "Chưa khai báo", không tự nghĩ ra con số |

**Mẫu câu đặt hàng:** "Theo file hướng dẫn, làm luồng *[tên]* cho *[thương hiệu]*. Khách *[bắt đầu từ đâu]*, sau đó *[các bước]*, cuối cùng *[kết quả]*. Điều kiện: *[...]*."

### 13.3. ĐIỀU KIỆN BẮT BUỘC ĐỂ NHẬP ĐƯỢC VÀO BUILDER

Sai một dòng là Builder từ chối.

1. Có `flow.html`, `flow.css`, `flow-base.css` ở ngoài cùng thư mục, đúng tên này.
2. `flow.html` là trang đầy đủ, bắt đầu bằng `<!doctype html>`, có `<html>` và `<body>`.
3. Đúng **một** `<article class="cf-flow">` bọc toàn bộ luồng. Không có `<article>` nào khác.
4. Nạp `flow-base.css` trước, `flow.css` sau, bằng thẻ `<link>`.
5. Đúng **một** `<h1>`, và có nhãn nguồn gốc `cf-origin`.
6. Có ít nhất một màn hình `cf-phone`, sơ đồ `cf-logic` hoặc ảnh `cf-media`.
7. Mỗi `<div class="cf-phone">` chứa đúng một `cf-screen`. Không thêm class khác vào `cf-phone`.
8. **Không có nút hay chữ "Xem toàn màn hình".** Phần vỏ Loyalty đã có.
9. Không JavaScript: không `<script>`, không file `.js`, không `onclick`.
10. Không `<style>`, `<iframe>`, `<form>`.
11. Không tải gì từ mạng: không Google Fonts, không ảnh `https://`, không thư viện, không `@import`.
12. Trong `flow.css`, **mọi bộ chọn bắt đầu bằng `.cf-screen`**, kể cả trong `@media` và từng phần sau dấu phẩy. `@keyframes` được phép. Không `position: fixed`, không `vw`, `vh`.
13. Không có file CSS nào ngoài `flow-base.css` và `flow.css`.
14. Mọi `<img>` có `alt`. Đường dẫn ảnh tương đối, ví dụ `assets/buoc-1.webp`, và file có thật.
15. Cả thư mục dưới 40 MB. Tên file không dấu, không khoảng trắng.

### 13.4. Chọn bố cục

| Luồng của bạn | Dùng | Ghi chú |
|---|---|---|
| Các bước nối tiếp, tới 7 bước | Một `cf-group` | Máy tính dàn ngang và tự xuống hàng, điện thoại xếp dọc |
| Từ 8 bước trở lên | Nhiều `cf-group`, mỗi nhóm một giai đoạn | Mỗi nhóm có nhãn và tên. Số bước đánh liên tục qua các nhóm. Nhánh tính là một phần của nhóm chứa nó |
| Một bước dẫn tới 2–3 hướng | `cf-branch` | Mỗi hướng là một `cf-lane`, tối đa 3 bước và 4 màn hình |
| Có điều kiện gửi, phân hạng, quy tắc hệ thống | Thêm `cf-logic` dưới hành trình | Viết từng ý ngắn |
| Đã có sơ đồ hoặc video làm sẵn | `cf-media` | Ảnh rộng hết khối. Video có `controls`, không tự phát |

Quy tắc chung:
- Luôn theo thứ tự: tiêu đề → hành trình → sơ đồ điều kiện → diễn giải. Không đặt diễn giải cạnh hành trình.
- Trên điện thoại các bước **luôn xếp dọc**. Chỉ bước có từ 2 màn hình và các nhánh mới vuốt ngang, khung tự lo việc này.
- Một bước tối đa 3 màn hình. Nhiều hơn thì tách bước.
- Không tự thêm CSS để đổi bố cục, cỡ máy, màu khung.

### 13.5. Các khối dùng được

Chỉ dùng các khối dưới đây ở ngoài màn hình điện thoại. Không tự đặt thêm class ngoài `cf-screen`.

**Đầu luồng.** Nhãn nguồn gốc chỉ có hai kiểu: màn hình tự vẽ thì ghi "Thiết kế mới · minh họa"; ảnh chụp dự án thật thì ghi "Case Study" và thêm class `is-case`.

```html
<header class="cf-head">
  <span class="cf-origin">Thiết kế mới · minh họa</span>
  <h1>Tên luồng</h1>
  <p>Một câu: khách làm gì và nhận được gì.</p>
</header>
```

**Nhóm bước.** Luồng chỉ có một nhóm thì bỏ `cf-group-head`. Từ hai nhóm thì nhóm nào cũng có.

```html
<section class="cf-group">
  <div class="cf-group-head">
    <span class="cf-group-tag">Giai đoạn 1</span>
    <h2>Tên giai đoạn</h2>
    <p>Mô tả ngắn.</p>
  </div>
  <ol class="cf-steps">
    <!-- các cf-step -->
  </ol>
</section>
```

**Một bước.** Giữ đúng thứ tự: số → tên → màn hình → hành động → mô tả. Số trong `cf-num` gõ tay. Dòng `cf-swipe` thêm khi bước có từ 2 màn hình, hoặc khi nhánh có từ 2 bước (đặt ngay dưới tên nhánh). Nó chỉ hiện trên điện thoại. Mũi tên tự có.

```html
<li class="cf-step">
  <span class="cf-num">1</span>
  <h2 class="cf-name">Tên bước</h2>
  <p class="cf-swipe">Vuốt ngang để xem tiếp →</p>
  <div class="cf-screens">
    <div class="cf-phone"><div class="cf-screen">Màn hình vẽ bằng code</div></div>
    <div class="cf-phone"><div class="cf-screen"><img src="assets/buoc-1.webp" alt="Mô tả màn hình"></div></div>
  </div>
  <p class="cf-action">Khách làm gì</p>
  <p class="cf-desc">Giải thích một câu.</p>
</li>
```

**Rẽ nhánh.** Nhãn nhánh là số của bước mở đầu kèm chữ cái: mở đầu là bước 4 thì nhánh là 4A, 4B. Trong mỗi nhánh, số bước đánh lại từ 1 vì các nhánh không nối tiếp nhau. Một tin có nhiều hơn 3 lựa chọn thì vẽ đủ nút trong tin, chỉ tách nhánh cho 2–3 hướng quan trọng nhất.

```html
<section class="cf-group">
  <div class="cf-branch">
    <ol class="cf-steps"><!-- một cf-step mở đầu --></ol>
    <div class="cf-lanes">
      <section class="cf-lane">
        <span class="cf-lane-line"></span>
        <div class="cf-lane-head"><span class="cf-lane-tag">4A</span><h3>Tên nhánh</h3></div>
        <p class="cf-swipe">Vuốt ngang để xem tiếp →</p>
        <ol class="cf-steps"><!-- 1 đến 3 cf-step --></ol>
      </section>
      <!-- nhánh 4B, 4C giống vậy -->
    </div>
  </div>
</section>
```

**Sơ đồ điều kiện.** Số ô tự đánh.

```html
<section class="cf-group">
  <h2>Hệ thống xử lý thế nào</h2>
  <ol class="cf-logic"><li>Đơn hàng hoàn tất</li><li>Đủ điều kiện thì gửi tin</li></ol>
</section>
```

**Diễn giải.** Dùng 2–3 ô, màu `is-pink`, `is-violet` hoặc để xám. Chưa có mục tiêu thì dùng ô `is-empty` như mẫu.

```html
<div class="cf-notes">
  <section class="cf-note is-pink"><h3>Điều kiện</h3><ul><li>Một ý ngắn.</li></ul></section>
  <section class="cf-note is-violet"><h3>Tích hợp</h3><ul class="cf-tags"><li>Zalo OA</li><li>Zalo Mini App</li></ul></section>
  <section class="cf-note is-empty"><h3>Mục tiêu</h3><p>Chưa khai báo.</p></section>
</div>
```

**Ảnh hoặc video có sẵn:** `<figure class="cf-media"><img src="assets/so-do.webp" alt="..."></figure>`

**Chú thích cuối.** Bắt buộc khi màn hình tự vẽ: `<p class="cf-hint">Màn hình là minh họa, dùng thương hiệu và số liệu mẫu, chưa phải giao diện đã triển khai.</p>`

### 13.6. Vẽ màn hình điện thoại

- Vẽ ở **cỡ thật 393 × 852px**, như làm app thật. Khung tự thu còn khoảng 44%, nên chữ nhỏ sẽ không đọc được: chữ thường từ **17px**, tiêu đề 22–26px, số nổi bật 40px trở lên, không chữ nào dưới 15px. Các cỡ này chỉ áp cho chữ bên trong `cf-screen`.
- Chừa **ít nhất 60px trên cùng** cho tai thỏ và **40px dưới cùng**. Nội dung không được tràn khỏi 852px, phần tràn sẽ bị cắt.
- Mỗi màn có: tiêu đề hoặc ngữ cảnh, một trạng thái chính nhìn thấy ngay, một nút chính. Lấp đầy khoảng hai phần ba màn, đừng để trống quá nửa.
- Nút trong màn là `<div>`, không phải `<button>`, vì đây là hình minh họa.
- Màu **trong** màn hình theo thương hiệu khách. Màu CNV chỉ dùng cho khung bên ngoài, không đưa vào màn hình.
- Màn hình Zalo trông như Zalo: tin OA có thanh trên màu xanh `#0068FF`, tên OA, nền xám xanh nhạt `#E9EEF5`, tin là thẻ trắng có tiêu đề, nội dung và nút. Tin ZNS vẽ cùng kiểu, thêm dòng nhỏ "Tin ZNS" trên đầu thẻ.
- Màn hình tin nhắn rất dễ trống: luôn có dòng giờ gửi, thẻ tin rộng hết màn với tiêu đề từ 22px, có khối nhấn (số điểm, ngày hết hạn, ảnh sản phẩm vẽ bằng SVG) và bảng thông tin, và thanh "Nhập tin nhắn" ở đáy màn.
- Biểu tượng dùng `<svg>` nét mảnh viết thẳng trong HTML. Không dùng emoji thay biểu tượng.
- Các màn cùng luồng dùng chung class, chung màu, chung cỡ chữ.
- Ảnh chụp màn hình thật: đặt `<img>` **trực tiếp** trong `cf-screen`, mỗi màn một ảnh gốc, ưu tiên WebP, chỉ lấy phần màn hình, không kèm khung máy. Phần Loyalty tự cho bấm vào để phóng to, nên ảnh phải cao từ 1600px để xem rõ; thấp nhất là 800px. Không tự làm nút phóng to.
- Chuyển động không bắt buộc. Nếu có, chỉ dùng CSS với `transform`, `opacity`, và trạng thái khi đứng yên vẫn đủ nội dung.

### 13.7. Nội dung, màu và chữ

**Nội dung**
- Tiếng Việt, câu ngắn. Tên bước tối đa 24 ký tự, hành động tối đa 30, mô tả tối đa 90, tính cả dấu cách.
- Số liệu phải khớp giữa các màn. Ví dụ có 250 điểm, dùng 100 thì màn sau còn 150.
- Không bịa kết quả kinh doanh, tỷ lệ chuyển đổi, tên khách thật. Giá bán và giá gói chưa được cung cấp thì ghi "Cần xác nhận". Không lấy dữ liệu của khách khác. Tên người và số điện thoại dùng dạng che, ví dụ `0903 *** 724`.

**Bảng màu khung** (đã nằm trong `flow-base.css`, ghi ở đây để tra)

| Màu | Mã | Dùng cho |
|---|---|---|
| Hồng đậm | `#C91E50` | Số bước, mũi tên |
| Hồng CNV | `#E8365D` | Đường rẽ nhánh |
| Tím | `#6B5CE7` | Nhãn nhánh |
| Chữ đậm | `#17192D` | Tiêu đề |
| Chữ thường | `#475569` | Mô tả |
| Chữ phụ | `#64748B` | Chú thích |
| Viền | `#E5E7EB` | Viền khối |
| Nền xám, hồng, tím nhạt | `#F5F6FA` `#FFF3F7` `#F3EFFF` | Nền khối |

**Chữ khung:** Be Vietnam Pro, Builder tự nạp. Mở riêng ở ngoài sẽ thấy Arial, đó là bình thường. Tên luồng 24px, tên nhóm 18px, chữ thường của khung 15px, tên bước 14px, mô tả bước 13px.

**Co giãn** (khung tự làm)

| Bề rộng | Cách xếp |
|---|---|
| Từ 1100px | Bước dàn ngang, tự xuống hàng. Nhánh nằm bên phải bước mở đầu |
| 700–1099px | Bước dàn ngang, tự xuống hàng. Nhánh nằm dưới bước mở đầu |
| Dưới 700px | Bước xếp dọc. Bước nhiều màn hình và nhánh thì vuốt ngang |

### 13.8. `flow-base.css`: chép nguyên văn

```css
/* KHUNG CHUẨN LUỒNG LOYALTY · bản 1.1
   Dùng nguyên file này cho luồng mới. Builder luôn nạp bản chuẩn khi nhập.
   Nội dung trong màn hình điện thoại viết ở flow.css. */

/* 1. MÀU VÀ CỠ */
.cf-flow {
  --cf-primary: #E8365D;
  --cf-primary-dark: #C91E50;
  --cf-secondary: #6B5CE7;
  --cf-heading: #17192D;
  --cf-body: #475569;
  --cf-muted: #64748B;
  --cf-border: #E5E7EB;
  --cf-grey: #F5F6FA;
  --cf-pink: #FFF3F7;
  --cf-violet: #F3EFFF;
  --cf-scale: .44; /* cỡ điện thoại: máy cao khoảng 392px */
  --cf-gap: 44px;  /* chỗ cho mũi tên giữa hai bước */
}

/* 2. KHỐI NGOÀI */
body { margin: 0; }
.cf-flow, .cf-flow *, .cf-flow *::before, .cf-flow *::after { box-sizing: border-box; }
.cf-flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
  max-width: 1440px;
  margin: 0 auto;
  padding: 24px;
  border-radius: 20px;
  background: #fff;
  color: var(--cf-body);
  font: 400 15px/1.6 'Be Vietnam Pro', Arial, sans-serif;
  overflow-wrap: break-word;
}
.cf-flow :is(h1, h2, h3, h4, p, ol, ul, figure) { margin: 0; }
.cf-flow :is(h1, h2, h3, h4) { color: var(--cf-heading); line-height: 1.35; }
.cf-flow img, .cf-flow video { display: block; max-width: 100%; height: auto; }

/* Nền tối, quầng sáng và đường cong theo quy chuẩn Section Loyalty. */
.cf-head {
  position: relative;
  isolation: isolate;
  display: grid;
  justify-items: start;
  gap: 8px;
  padding: 28px 32px;
  border-radius: var(--cnv-radius-card, 16px);
  background:
    radial-gradient(ellipse at 0 0, #E8365D2B, transparent 48%),
    radial-gradient(ellipse at 100% 100%, #A78BFA38, transparent 44%),
    var(--cnv-gradient-dark, linear-gradient(135deg, #101322 0%, #1B1D35 60%, #352152 100%));
}
.cf-head::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 0 0 0 auto;
  width: min(100%, 680px);
  border-radius: inherit;
  background: repeating-radial-gradient(ellipse at 115% 130%, transparent 0 27px, #A78BFA29 28px 29px, transparent 30px 38px);
  mask-image: linear-gradient(90deg, transparent, #000 70%);
  pointer-events: none;
}
.cf-head h1 {
  color: var(--cnv-on-dark, #FFFFFF);
  font-size: var(--cnv-text-component, 24px);
  font-weight: var(--cnv-fw-bold, 700);
}
.cf-head p {
  max-width: 68ch;
  color: var(--cnv-on-dark-muted, #CBD5E1);
  font-size: 15px;
}
.cf-origin { padding: 4px 12px; border-radius: 999px; background: var(--cf-pink); color: var(--cf-primary-dark); font-size: 12px; font-weight: 600; }
.cf-origin.is-case { background: var(--cf-violet); color: var(--cf-body); }

/* 3. NHÓM BƯỚC: lưới mảnh trên nền xám sáng */
.cf-group {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
  padding: 24px;
  border: 1px solid var(--cf-border);
  border-radius: var(--cnv-radius-card, 16px);
  background-color: var(--cnv-soft-grey, var(--cf-grey));
  background-image:
    linear-gradient(var(--cnv-grid-line, #17192D0B) 1px, transparent 1px),
    linear-gradient(90deg, var(--cnv-grid-line, #17192D0B) 1px, transparent 1px);
  background-size: var(--cnv-grid-size, 56px) var(--cnv-grid-size, 56px);
}
.cf-group-head { display: grid; justify-items: start; gap: 4px; }
.cf-group > h2, .cf-group-head h2 { font-size: 18px; font-weight: 700; }
.cf-group-head p { color: var(--cf-muted); font-size: 14px; }
.cf-group-tag { padding: 3px 12px; border-radius: 999px; background: linear-gradient(135deg, #C91E50, #E8365D 50%, #6B5CE7); color: #fff; font-size: 12px; font-weight: 600; }

/* 4. CÁC BƯỚC: dàn ngang, hết chỗ thì tự xuống hàng */
.cf-steps { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 32px var(--cf-gap); padding: 0; list-style: none; }
.cf-step { position: relative; display: flex; flex-direction: column; align-items: center; gap: 6px; width: min-content; min-width: 216px; text-align: center; }
.cf-num { display: grid; place-items: center; flex: none; width: 28px; height: 28px; border-radius: 50%; background: var(--cf-primary-dark); color: #fff; font-size: 13px; font-weight: 600; }
.cf-name { display: grid; align-items: center; min-height: 40px; color: var(--cf-heading); font-size: 14px; font-weight: 600; line-height: 1.4; }
.cf-action { margin-top: 8px !important; color: var(--cf-heading); font-size: 14px; font-weight: 600; }
.cf-desc { font-size: 13px; line-height: 1.55; }
/* Mũi tên nằm trước mỗi bước, trừ bước đầu. */
.cf-step + .cf-step::before { content: ''; position: absolute; top: 280px; left: calc(var(--cf-gap) * -1 + 9px); width: 26px; height: 14px; background: var(--cf-primary-dark); clip-path: polygon(0 43%, 24% 43%, 24% 57%, 0 57%, 0 43%, 36% 43%, 86% 43%, 64% 8%, 70% 0, 100% 50%, 70% 100%, 64% 92%, 86% 57%, 36% 57%, 36% 43%); }

/* 5. ĐIỆN THOẠI: mọi máy cùng cỡ. Bên trong vẽ ở cỡ thật 393 × 852px rồi tự thu nhỏ. */
.cf-screens { display: flex; gap: 10px; }
.cf-phone { position: relative; flex: none; width: calc(433px * var(--cf-scale)); height: calc(892px * var(--cf-scale)); border-radius: calc(66px * var(--cf-scale)); background: #17192D; box-shadow: 0 8px 20px rgba(16, 19, 34, .18); overflow: hidden; text-align: left; }
.cf-screen { position: absolute; top: calc(20px * var(--cf-scale)); left: calc(20px * var(--cf-scale)); width: 393px; height: 852px; border-radius: 48px; background: #fff; color: #17192D; font-size: 17px; line-height: 1.45; overflow: hidden; transform: scale(var(--cf-scale)); transform-origin: 0 0; }
.cf-screen > img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
.cf-phone::before { content: ''; position: absolute; z-index: 2; top: calc(32px * var(--cf-scale)); left: 50%; width: calc(116px * var(--cf-scale)); height: calc(32px * var(--cf-scale)); border-radius: 999px; background: #0B0C14; transform: translateX(-50%); }

/* 6. RẼ NHÁNH: một bước mở đầu, rồi các nhánh xếp dọc bên phải */
.cf-branch { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 64px; }
.cf-lanes { position: relative; display: grid; gap: 20px; }
.cf-lanes::before { content: ''; position: absolute; top: 50%; left: -64px; width: 32px; border-top: 2px dashed var(--cf-primary); }
.cf-lane { position: relative; min-width: 0; padding: 20px; border: 1px solid var(--cf-border); border-radius: 16px; background: #fff; }
.cf-lane::before { content: ''; position: absolute; top: calc(50% - 1px); left: -33px; width: 24px; border-top: 2px dashed var(--cf-primary); }
.cf-lane::after { content: ''; position: absolute; top: calc(50% - 5px); left: -11px; border: 5px solid transparent; border-left: 8px solid var(--cf-primary); }
.cf-lane-line { position: absolute; top: -11px; bottom: -11px; left: -34px; border-left: 2px dashed var(--cf-primary); }
.cf-lane:first-child .cf-lane-line { top: 50%; }
.cf-lane:last-child .cf-lane-line { bottom: 50%; }
.cf-lane-head { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
.cf-lane-head h3 { font-size: 16px; font-weight: 600; }
.cf-lane-tag { flex: none; padding: 3px 10px; border-radius: 999px; background: var(--cf-secondary); color: #fff; font-size: 12px; font-weight: 700; }
.cf-swipe { display: none; }

/* 7. SƠ ĐỒ ĐIỀU KIỆN VÀ PHẦN DIỄN GIẢI: luôn nằm dưới hành trình */
.cf-logic { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 12px; padding: 0; list-style: none; counter-reset: rule; }
.cf-logic > li { display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid var(--cf-border); border-radius: 12px; background: #fff; color: var(--cf-heading); font-size: 14px; font-weight: 600; counter-increment: rule; }
.cf-logic > li::before { content: counter(rule); display: grid; place-items: center; flex: none; width: 36px; height: 36px; border-radius: 8px; background: var(--cf-primary-dark); color: #fff; font-weight: 700; }
.cf-notes { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 16px; }
.cf-note { padding: 20px; border: 1px solid var(--cf-border); border-radius: 12px; background: var(--cf-grey); }
.cf-note.is-pink { background: var(--cf-pink); }
.cf-note.is-violet { background: var(--cf-violet); }
.cf-note.is-empty { border: 1px dashed var(--cf-primary); background: #fff; }
.cf-note h3 { margin-bottom: 10px; font-size: 18px; font-weight: 600; }
.cf-note :is(ul, ol) { display: grid; gap: 8px; padding-left: 20px; }
.cf-flow .cf-tags { display: flex; flex-wrap: wrap; gap: 8px; padding: 0; list-style: none; }
.cf-tags > li { padding: 6px 14px; border: 1px solid var(--cf-border); border-radius: 999px; background: #fff; color: var(--cf-heading); font-size: 13px; font-weight: 600; }
.cf-media { padding: 16px; border: 1px solid var(--cf-border); border-radius: 16px; background: var(--cf-grey); }
.cf-media :is(img, video) { width: 100%; border-radius: 12px; }
.cf-hint { color: var(--cf-muted); font-size: 13px; }

/* 8. MÁY TÍNH BẢNG: rẽ nhánh chuyển thành trên dưới */
@media (max-width: 1099px) {
  .cf-branch { grid-template-columns: minmax(0, 1fr); justify-items: center; gap: 44px; }
  .cf-lanes { width: 100%; }
  .cf-lanes::before { top: -38px; left: 50%; width: 0; height: 30px; border-top: 0; border-left: 2px dashed var(--cf-primary); }
  .cf-lane::before, .cf-lane::after, .cf-lane-line { display: none; }
}

/* 9. ĐIỆN THOẠI: các bước xếp dọc. Bước hoặc nhánh có nhiều màn hình thì vuốt ngang riêng. */
@media (max-width: 699px) {
  .cf-flow { --cf-scale: .46; gap: 20px; padding: 16px; }
  .cf-head { padding: 20px 16px; }
  .cf-head h1 { font-size: 20px; }
  .cf-group { padding: 16px 12px; }
  .cf-steps { flex-direction: column; flex-wrap: nowrap; align-items: center; gap: 48px; }
  .cf-step { width: 100%; min-width: 0; }
  .cf-name { min-height: 0; }
  .cf-step > :is(.cf-action, .cf-desc) { max-width: 300px; }
  .cf-step + .cf-step::before { top: -32px; left: calc(50% - 13px); transform: rotate(90deg); }
  .cf-screens { max-width: 100%; padding: 4px 12px 24px; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; }
  .cf-screens > .cf-phone { scroll-snap-align: center; }
  .cf-swipe { display: block; margin-bottom: 8px !important; color: var(--cf-muted); font-size: 12px; }
  .cf-lane { padding: 16px 12px; }
  .cf-lane .cf-steps { --cf-scale: .42; flex-direction: row; justify-content: flex-start; align-items: flex-start; gap: 34px; padding: 4px 12px 24px; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; }
  .cf-lane .cf-step { flex: none; width: min-content; min-width: 186px; scroll-snap-align: start; scroll-margin-left: 12px; }
  .cf-lane .cf-step .cf-swipe { display: none; }
  .cf-lane .cf-screens { padding-inline: 0; overflow: visible; }
  .cf-lane .cf-step + .cf-step::before { top: 250px; left: -30px; transform: none; }
  .cf-note { padding: 16px; }
  .cf-note h3 { font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .cf-flow *, .cf-flow *::before, .cf-flow *::after { animation: none !important; transition: none !important; }
}
```

### 13.9. Luồng mẫu đạt chuẩn

Làm theo cấu trúc này. Đổi nội dung, màu trong màn hình và các class `app-…` cho hợp luồng của bạn, đừng chép lại ly trà.

**`flow.html`**

```html
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Đổi điểm lấy một ly trà</title>
  <link rel="stylesheet" href="flow-base.css">
  <link rel="stylesheet" href="flow.css">
</head>
<body>
<article class="cf-flow">
  <header class="cf-head">
    <span class="cf-origin">Thiết kế mới · minh họa</span>
    <h1>Đổi điểm lấy một ly trà</h1>
    <p>Hội viên dùng 100 điểm để đổi một phiếu trà rồi dùng phiếu tại quầy.</p>
  </header>

  <section class="cf-group">
    <ol class="cf-steps">
      <li class="cf-step">
        <span class="cf-num">1</span>
        <h2 class="cf-name">Chọn quà</h2>
        <div class="cf-screens">
          <div class="cf-phone"><div class="cf-screen">
            <div class="app-top">Ví điểm</div>
            <div class="app-body">
              <div class="app-card app-points"><span>Điểm hiện có</span><strong>250</strong></div>
              <div class="app-card app-center"><svg class="app-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 6c-1-1 1-2 0-3M12 6c-1-1 1-2 0-3"/></svg><b>Phiếu một ly trà</b><span>100 điểm</span></div>
            </div>
            <div class="app-button">Đổi quà</div>
          </div></div>
        </div>
        <p class="cf-action">Xem quà trong ví điểm</p>
        <p class="cf-desc">Hội viên có 250 điểm và chọn phiếu trà giá 100 điểm.</p>
      </li>
      <li class="cf-step">
        <span class="cf-num">2</span>
        <h2 class="cf-name">Xác nhận đổi</h2>
        <p class="cf-swipe">Vuốt ngang để xem tiếp →</p>
        <div class="cf-screens">
          <div class="cf-phone"><div class="cf-screen">
            <div class="app-top">Chi tiết đổi quà</div>
            <div class="app-body">
              <div class="app-card"><b>Phiếu một ly trà</b>
                <div class="app-row"><span>Điểm hiện có</span><b>250</b></div>
                <div class="app-row"><span>Điểm sử dụng</span><b>100</b></div>
                <div class="app-row"><span>Còn lại</span><b>150</b></div>
              </div>
            </div>
            <div class="app-button">Xác nhận đổi</div>
          </div></div>
          <div class="cf-phone"><div class="cf-screen">
            <div class="app-top">Kết quả</div>
            <div class="app-body">
              <div class="app-card app-center"><svg class="app-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg><b>Đổi thành công</b><span>Phiếu đã vào ví quà</span></div>
              <div class="app-card"><div class="app-row"><span>Điểm còn lại</span><b>150</b></div></div>
            </div>
            <div class="app-button">Mở ví quà</div>
          </div></div>
        </div>
        <p class="cf-action">Kiểm tra rồi xác nhận</p>
        <p class="cf-desc">Màn hình báo trước số điểm còn lại là 150 trước khi trừ.</p>
      </li>
      <li class="cf-step">
        <span class="cf-num">3</span>
        <h2 class="cf-name">Dùng phiếu</h2>
        <div class="cf-screens">
          <div class="cf-phone"><div class="cf-screen">
            <div class="app-top">Phiếu của tôi</div>
            <div class="app-body">
              <div class="app-card app-center"><svg class="app-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 6c-1-1 1-2 0-3M12 6c-1-1 1-2 0-3"/></svg><b>Phiếu một ly trà</b><span>Đưa mã này cho nhân viên</span><span class="app-code">TRA-0001</span></div>
            </div>
            <div class="app-button">Dùng tại quầy</div>
          </div></div>
        </div>
        <p class="cf-action">Đưa mã tại quầy</p>
        <p class="cf-desc">Nhân viên xác nhận mã, phiếu chuyển sang đã dùng.</p>
      </li>
    </ol>
  </section>

  <div class="cf-notes">
    <section class="cf-note is-pink">
      <h3>Điều kiện đổi</h3>
      <ul>
        <li>Hội viên cần có ít nhất 100 điểm.</li>
        <li>Không đủ điểm thì số dư giữ nguyên và không cấp phiếu.</li>
      </ul>
    </section>
    <section class="cf-note is-violet">
      <h3>Tích hợp</h3>
      <ul class="cf-tags"><li>Zalo Mini App</li><li>CNV Loyalty</li></ul>
    </section>
    <section class="cf-note is-empty">
      <h3>Mục tiêu</h3>
      <p>Chưa khai báo.</p>
    </section>
  </div>

  <p class="cf-hint">Màn hình là minh họa, dùng thương hiệu và số liệu mẫu, chưa phải giao diện đã triển khai.</p>
</article>
</body>
</html>
```

**`flow.css`**

```css
/* Nội dung trong màn hình điện thoại. Mọi dòng phải bắt đầu bằng .cf-screen.
   Viết theo cỡ thật 393 × 852px, khung tự thu nhỏ. */
.cf-screen { background: #F6F7FB; }
.cf-screen .app-top { padding: 68px 24px 18px; background: #fff; font-size: 24px; font-weight: 700; }
.cf-screen .app-body { display: grid; gap: 16px; padding: 20px 24px; }
.cf-screen .app-card { display: grid; gap: 6px; padding: 20px; border-radius: 20px; background: #fff; }
.cf-screen .app-card b { font-size: 20px; }
.cf-screen .app-points { background: #0F7A5A; color: #fff; }
.cf-screen .app-points strong { font-size: 54px; line-height: 1.1; }
.cf-screen .app-row { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px dashed #CBD5E1; }
.cf-screen .app-row:last-child { border-bottom: 0; }
.cf-screen .app-icon { display: block; width: 96px; height: 96px; margin: 0 auto 8px; color: #0F7A5A; }
.cf-screen .app-center { justify-items: center; text-align: center; }
.cf-screen .app-code { padding: 14px 24px; border: 2px dashed #0F7A5A; border-radius: 14px; color: #0F7A5A; font-size: 24px; font-weight: 700; letter-spacing: 2px; }
.cf-screen .app-button { position: absolute; right: 24px; bottom: 44px; left: 24px; padding: 16px; border-radius: 14px; background: #0F7A5A; color: #fff; font-size: 18px; font-weight: 700; text-align: center; }
```

### 13.10. Khi giao

Giao thư mục đã nén hoặc từng file với tên rõ ràng, kèm đúng 3 ý ngắn:
1. Luồng có mấy bước, mấy màn hình.
2. Phần nào tự giả định.
3. Đã tự kiểm đủ 15 điều kiện ở mục 13.3 chưa, đã xem thử ở cỡ nào.

Nếu người dùng dán lại thông báo lỗi từ Builder, sửa đúng các dòng đó rồi giao lại đủ các file.
