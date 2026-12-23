# LOYALTY FLOW GUIDELINE

**Visual & HTML Design Guideline — V1.3 (nháp)**

> **Thay đổi so với V1.2:** mỗi Flow Package là một module `flow:<FlowID>` với `module.json` thống nhất (thay `meta.json`/`metadata.json`), thẻ `data-module` và `data-unit` cho từng bước, phiên bản ghim trong proposal (mục 9.2).
>
> **Thay đổi so với V1.1:** thêm mục 7A (cỡ khung máy theo số máy trên một hàng, luồng dài chia nhóm, luồng rẽ nhánh, sơ đồ điều kiện, phóng to từng màn hình, flow tự thiết kế với màn hình dựng bằng code, animation), quy tắc ảnh màn hình ở mục 8 và tiêu chí nghiệm thu tương ứng. Các quy tắc **desktop** đã duyệt qua bản dựng thử trên canvas. Các quy tắc **mobile** trong 7A.6 là **bản nháp chờ duyệt**. Mục 9.1 (thẻ tóm tắt trong package) mới thêm, đi cùng `SECTION_03_LOYALTY.md` V1.2.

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
5. **Fullscreen Control:** một nút **Xem toàn màn hình** bên dưới nội dung, gọi Viewer dùng chung của Section 03. Không dựng overlay riêng hoặc hiển thị trùng nút trong Fullscreen.

Nút Fullscreen là pill radius **999px**, nền `#C91E50`, chữ trắng, icon Expand, min-height **44px**, weight **600**, padding ngang **24px**.

## 4. TYPE 01 — STATIC IMAGE FLOW

Dùng cho sơ đồ, Case Study, infographic hoặc hình luồng thiết kế sẵn. Cấu trúc: Header → Introduction nếu cần → Image Container → Detailed Explanation nếu cần → Fullscreen Control.

Image Container rộng hết box, nền trắng hoặc `#F5F6FA`, radius **12–16px**, viền mảnh nếu cần. Giữ tỷ lệ ảnh gốc; không áp tỷ lệ cố định, không dùng `object-fit: cover` làm mất nội dung. Ảnh hiển thị lớn nhất trong container; diễn giải ở dưới.

Hỗ trợ WebP, AVIF, PNG, JPG và SVG đã kiểm tra an toàn. Ưu tiên WebP/AVIF khi chữ vẫn đọc được; mỗi ảnh có alt phù hợp. Mobile dùng chiều rộng khả dụng. Fullscreen cho zoom, pan và cảm ứng nhưng vẫn hiển thị mô tả và diễn giải, không chỉ mở ảnh.

## 5. TYPE 02 — MOTION FLOW

Dùng cho GIF hoặc video sản xuất bên ngoài. Cấu trúc: Header → Introduction nếu cần → Motion Container → Detailed Explanation nếu cần → Fullscreen Control.

Motion Container rộng hết box, radius **12–16px**, nền trung tính hoặc Dark Surface phù hợp media; giữ tỷ lệ và không cắt nội dung. Diễn giải nằm dưới. Video có poster trước khi phát. Package có thể gồm GIF, MP4, WebM, poster, phụ đề WebVTT; ưu tiên MP4/WebM thay GIF lớn. Media nằm trong package hoặc tài nguyên chung đã khai báo.

Dùng HTML5 Video với play/pause, progress và volume. Không tự phát âm thanh; ưu tiên `preload="none"` hoặc `metadata`, chỉ tải media cần thiết, tạm dừng khi chương trình bị ẩn. GIF nặng có thể dùng poster và tải động sau thao tác. Hỗ trợ `prefers-reduced-motion`. Fullscreen mở toàn bộ box, không chỉ player.

## 6. TYPE 03 — CODE-BASED FLOW

Dùng cho cây quyết định, sơ đồ phân nhánh/kiến trúc/Automation, biểu đồ, bảng, quy trình, cơ chế điểm/hạng/voucher hoặc mô phỏng có tương tác. Cấu trúc: Header → Introduction nếu cần → Code Visualization Container → Detailed Explanation nếu cần → Fullscreen Control.

Container rộng hết box, nền `#F5F6FA` hoặc trắng, có thể thêm Soft Grid/Dot Matrix bằng CSS, radius **16px**, padding desktop **24px**, mobile **16px**. Node radius **12px**, nền trắng/Soft Violet, viền mảnh, heading `#17192D`, body `#475569`; node trọng tâm có thể dùng Brand Gradient và chữ trắng. Connector CSS/inline SVG màu Primary hoặc Secondary, dày gợi ý **1–2px**, có mũi tên rõ và không đè nội dung.

Bảng/biểu đồ theo màu Master Website, có nhãn và chú thích; không dùng riêng màu để biểu thị trạng thái và không tạo số liệu chưa duyệt. Ưu tiên Semantic HTML5, CSS Grid/Flexbox, Custom Properties, inline SVG, Vanilla JavaScript. Không thêm thư viện đồ họa chỉ cho sơ đồ đơn giản hoặc biến cả sơ đồ thành raster khi có thể dựng bằng code.

Responsive: node sắp xếp lại theo chiều dọc mà vẫn giữ logic và hướng nối. Không thu nhỏ cả sơ đồ đến mức khó đọc. Sơ đồ phức tạp có thể cuộn ngang **trong container riêng**, không làm website cuộn ngang. Fullscreen hỗ trợ zoom/pan khi cần.

## 7. TYPE 04 — MOBILE JOURNEY FLOW

Minh họa hành trình bằng nhiều màn hình điện thoại nối theo nghiệp vụ, ví dụ đăng ký, tích điểm, đổi/sử dụng voucher, giới thiệu bạn bè, gamification hoặc CSKH tự động. Không giới hạn bước. Cấu trúc: Header → Introduction nếu cần → Mobile Journey Container → Detailed Explanation nếu cần → Fullscreen Control.

Journey Container rộng hết box, có thể có tiêu đề hành trình. Mỗi bước theo thứ tự **số → tên bước → màn hình → tiêu đề hành động → mô tả ngắn**, có mũi tên nối. Nền trắng hoặc `#F5F6FA`, viền `1px solid #E5E7EB`, radius **16px**, padding desktop **24px**, mobile **16px**. Số bước trong hình tròn Primary Dark/Brand Gradient, chữ trắng weight 600. Tên bước màu `#17192D` weight 600; mô tả `#475569`. Connector CSS/inline SVG màu `#C91E50` hoặc `#6B5CE7`, đổi hướng theo responsive.

Khung điện thoại chuẩn **iPhone 16**: thân máy **71,6:147,6**, vùng màn hình **393:852**; tính hai tỷ lệ riêng, không biến dạng, các máy cùng hành trình có kích thước đồng nhất. Ưu tiên khung HTML/CSS. Ảnh màn hình chưa có khung đặt vào khung CSS chung; ảnh mockup đã có khung thì không bọc thêm khung thứ hai.

Màn hình có thể là asset, screenshot hoặc HTML/CSS; không bắt buộc tương tác như Mini App Demo. Nội dung màn hình theo thương hiệu khách hàng; số bước, mũi tên, heading, box, mô tả bên ngoài theo Visual Guideline CNV. Detailed Explanation ở dưới cả hành trình, tùy case có thể gồm logic hệ thống, Automation, điều kiện, đồng bộ dữ liệu, kết quả nghiệp vụ, lưu ý.

Desktop có thể xếp ngang và xuống hàng, giữ thứ tự/hướng nối, không ép quá nhiều máy vào một hàng. Trên mobile, các màn hình điện thoại được trình bày thành dải cuộn ngang trong Journey Container; người dùng vuốt để xem bước tiếp theo. Mỗi bước giữ thứ tự số → tên → màn hình → hành động → mô tả, snap về đầu bước khi cuộn và có gợi ý vuốt khi cần. Không làm trang hoặc card bên ngoài tràn ngang. Giữ chiều rộng khung máy đủ đọc, không ép nhiều máy co nhỏ trên cùng một hàng. Phần diễn giải chi tiết vẫn nằm dưới toàn bộ hành trình. Fullscreen tận dụng chiều rộng khả dụng, giữ tỷ lệ và cho xem rõ từng bước.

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

### 7A.6 Mobile (bản nháp chờ duyệt)

Đề xuất mới, khác đoạn mô tả mobile ở mục 7 (cuộn ngang cả hành trình). Chọn một trong hai sau khi duyệt bản dựng thử:

- **Phương án đề xuất:** xếp **dọc** theo từng bước (số → tên → màn hình → hành động → mô tả), mũi tên chỉ xuống. Bước hoặc nhánh có nhiều màn hình trình bày thành **dải vuốt ngang riêng** (scroll-snap, mỗi lần thấy rõ một máy cao 360px, lấp ló máy kế tiếp, có dòng gợi ý "vuốt ngang để xem tiếp, chạm để phóng to"). Luồng rẽ nhánh: mỗi nhánh là một thẻ xếp dọc với dải vuốt riêng. Sơ đồ điều kiện: các ô xếp dọc, mỗi làn một nhóm có đường dọc đứt. Nút cao tối thiểu 48px. Trang và card ngoài không tràn ngang.
- **Phương án hiện tại ở mục 7:** cả hành trình là một dải cuộn ngang trong Journey Container.

### 7A.7 Phóng to từng màn hình

Chạm hoặc bấm vào bất kỳ màn hình nào mở **Viewer dùng chung của Section 03** ở chế độ xem một màn: ảnh lớn theo tỷ lệ gốc, tên bước và vị trí (ví dụ "3 / 7"), nút trước/sau để đi qua toàn bộ màn hình của flow, nút đóng và đóng bằng vùng tối bên ngoài. Bản production nên hỗ trợ thêm phím Esc, mũi tên trái/phải và vuốt trên cảm ứng. Flow không tự dựng overlay (theo mục 10); bản dựng thử trên canvas tự dựng khung xem chỉ để minh họa hành vi.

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
LOY-001-point-redemption/
├── flow.html
└── assets/
    ├── step-01.webp
    ├── step-02.webp
    ├── step-03.webp
    └── step-04.webp
```

Metadata nằm trong `module.json` theo [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md), mục 3A.4: **Module Key (`flow:LOY-001`), Flow Name, Flow Type, Version, Status, Description, assets/dependencies (`requires`), phân loại chương trình Loyalty, phạm vi dùng chung hoặc riêng khách hàng, và `views`** (ảnh `desktop`, ảnh `mobile`, thẻ `summary`).

### 9.1. Thẻ tóm tắt (Flow Summary) nằm trong package

Mỗi Flow Package **tự mang dữ liệu cho thẻ tóm tắt** của nó, tạo **cùng lúc với luồng** khi đưa vào thư viện. Khi luồng được nhúng vào master proposal, Section 03 đọc dữ liệu này và **tự hiện thẻ** theo khung cố định (xem `SECTION_03_LOYALTY.md`, mục 7.1); không ai dựng thẻ thủ công trong từng proposal.

Cấu trúc tham chiếu (tách riêng khỏi `flow.html` để Gallery hiện thẻ mà không phải tải toàn bộ luồng):

```text
LOY-001-point-redemption/
├── flow.html              # toàn bộ luồng, chỉ tải khi mở Viewer
├── module.json              # metadata và dữ liệu thẻ tóm tắt
└── assets/
    ├── step-01.webp ...
    └── preview/
        ├── preview-01.webp ... preview-05.webp
```

Trường dữ liệu cho thẻ tóm tắt (cộng với metadata tối thiểu ở trên):

| Trường | Nội dung | Ghi chú |
| --- | --- | --- |
| `summary` | Một câu tóm tắt luồng | Tối đa khoảng 120 ký tự, hiển thị 1–2 dòng |
| `kind` | Loại trình bày: tuần tự, theo nhóm, rẽ nhánh | Để hiện trong dòng meta của thẻ |
| `screenCount` / `stepCount` | Số màn hình, số bước | Hiện ở nhãn số màn hình và dòng meta |
| `origin` | `case-study` hoặc `concept` | Quyết định nhãn "Case Study" hoặc "Thiết kế mới · minh họa" |
| `previewImages` | Tối đa 5 ảnh xem trước, theo thứ tự hành trình | WebP, tỷ lệ gốc, cao tối thiểu **340px** (2 × cỡ hiển thị 170px) |
| `programs` | Danh sách chương trình Loyalty chứa luồng | Dùng cho thanh lọc chương trình của Section 03 |

Số thứ tự hiển thị trên thẻ lấy từ proposal, không lưu trong package. Ảnh xem trước của luồng ảnh chụp là bản thu nhỏ của chính các màn hình. Với luồng dựng bằng code, ảnh xem trước là ảnh chụp xuất từ chính luồng đã hoàn thiện, không dựng lại bản thứ hai bằng tay. Mọi trường phải khớp với nội dung `flow.html` (số màn hình, số bước, nhãn nguồn gốc).

### 9.2. ID, thẻ gắn và phiên bản

- **Flow ID** dạng `LOY-001`, tăng dần, bất biến, không tái sử dụng; tên thư mục (`LOY-001-point-redemption`) chỉ để dễ đọc. Module Key là `flow:LOY-001`.
- **Thẻ gốc** của `flow.html`: `data-module="flow:LOY-001"` và `data-module-version="1.2.0"`. CSS dùng tiền tố riêng của flow, ID bên trong không trùng khi cùng một flow xuất hiện nhiều lần.
- **Unit** gắn `data-unit` để đo và tham chiếu: `step:<n>` (từng màn hình hoặc bước), `branch:<id>` (từng nhánh trong flow rẽ nhánh), `zoom:<n>` (màn hình mở phóng to). Số bước lấy từ cùng danh sách với `stepCount`.
- **Phiên bản:** sửa nội dung hoặc ảnh tạo phiên bản mới; proposal ghim `flow:LOY-001@1.2.0` và chỉ đổi khi Project Owner chủ động cập nhật và duyệt lại.
- `requires` của flow thường là `shared:tokens`, `shared:base`; Viewer thuộc `shared:flow-viewer` của Section Loyalty, flow không tự dựng Viewer.
- Thẻ tóm tắt (`views.summary`) và hai ảnh `views.desktop`, `views.mobile` được tạo **cùng lúc** với package; thiếu một trong ba thì Builder không cho đánh dấu `approved`.

## 10. Tích hợp HTML

Mỗi flow có HTML riêng nhưng là đơn vị nội dung của section, không phải website hoàn chỉnh: không header/footer riêng, không tải lại font hoặc toàn bộ CSS chung, không ghi đè CSS toàn cục. CSS riêng được giới hạn trong phạm vi flow; ID không trùng. Flow phải hoạt động khi được dùng nhiều lần, không phụ thuộc flow khác, không tự tạo Fullscreen Viewer hoặc kết nối production.

Không hardcode đường dẫn tuyệt đối của máy phát triển hoặc phụ thuộc assets của proposal khác khi chưa khai báo. Sau ghép HTML/build, phải kiểm tra đường dẫn tương đối của ảnh, video và mọi tài nguyên.

## 11. Quản lý thư viện

Khi làm proposal mới: xác định luồng cần có → kiểm tra thư viện → ưu tiên tái sử dụng luồng phù hợp → nếu thiếu, tạo theo một trong bốn mẫu → tích hợp HTML và assets → **tạo `module.json` và ảnh xem trước cho thẻ tóm tắt** (9.1) → kiểm tra responsive, nội dung, Fullscreen và thẻ tóm tắt → lưu luồng mới vào thư viện **sau khi được phê duyệt**.

### Bộ ba bàn giao của mỗi luồng

Mỗi luồng chỉ được coi là hoàn thành và đưa vào thư viện khi có đủ **ba phiên bản**, mỗi phiên bản được xem và duyệt riêng:

1. **Desktop view:** luồng đầy đủ ở khổ 1440px.
2. **Mobile view:** luồng đầy đủ ở khổ 390px (xem 7A.6).
3. **Thẻ tóm tắt:** thẻ trong Gallery của Section 03 (mục 9.1).

Về mặt code, desktop view và mobile view là **cùng một `flow.html` responsive** (breakpoint 768px), không viết hai file; mỗi khổ vẫn phải được kiểm tra và duyệt riêng. Thẻ tóm tắt là `module.json` cùng ảnh xem trước. Ở giai đoạn thiết kế, mỗi luồng có ba bản dựng tương ứng để duyệt trước khi lưu vào thư viện.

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
- Chạm vào từng màn hình mở được Viewer dùng chung ở chế độ xem một màn, có trước/sau (7A.7).
- Ảnh màn hình đạt chiều cao tối thiểu 2 × cỡ hiển thị (mục 8).
- Mỗi luồng có đủ bộ ba đã duyệt: desktop view, mobile view và thẻ tóm tắt.
- Mỗi Flow Package có `module.json` và ảnh xem trước; thêm luồng vào proposal tự hiện thẻ tóm tắt đúng dữ liệu, không cần dựng thủ công và không tải `flow.html` khi chưa mở (9.1).
- Flow tự thiết kế dùng màn hình dựng bằng code với thương hiệu và số liệu mẫu, có nhãn "Thiết kế mới · minh họa", không tự đặt chỉ số mục tiêu (7A.8).
- Animation đúng chu kỳ, có tạm dừng khi rê chuột và tắt hoàn toàn khi `prefers-reduced-motion: reduce` (7A.9).
