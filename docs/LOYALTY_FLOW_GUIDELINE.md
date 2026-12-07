# LOYALTY FLOW GUIDELINE

**Visual & HTML Design Guideline — V1.1**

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

## 8. Assets và nhận diện

Ảnh, GIF, video thiết kế sẵn được giữ phong cách gốc, không cần đổi màu bên trong theo CNV. Toàn bộ HTML, CSS, SVG, icon, typography, box, button và connector **dựng bằng code** phải theo Visual Guideline. Giao diện Mini App trong mockup có thể theo nhận diện khách hàng.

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

Metadata tối thiểu: **Flow ID, Flow Name, Flow Type, Version, Description, assets/dependencies, phân loại chương trình Loyalty, phạm vi dùng chung hoặc riêng khách hàng**. Codex chọn cách lưu metadata theo kiến trúc dự án.

## 10. Tích hợp HTML

Mỗi flow có HTML riêng nhưng là đơn vị nội dung của section, không phải website hoàn chỉnh: không header/footer riêng, không tải lại font hoặc toàn bộ CSS chung, không ghi đè CSS toàn cục. CSS riêng được giới hạn trong phạm vi flow; ID không trùng. Flow phải hoạt động khi được dùng nhiều lần, không phụ thuộc flow khác, không tự tạo Fullscreen Viewer hoặc kết nối production.

Không hardcode đường dẫn tuyệt đối của máy phát triển hoặc phụ thuộc assets của proposal khác khi chưa khai báo. Sau ghép HTML/build, phải kiểm tra đường dẫn tương đối của ảnh, video và mọi tài nguyên.

## 11. Quản lý thư viện

Khi làm proposal mới: xác định luồng cần có → kiểm tra thư viện → ưu tiên tái sử dụng luồng phù hợp → nếu thiếu, tạo theo một trong bốn mẫu → tích hợp HTML và assets → kiểm tra responsive, nội dung, Fullscreen → lưu luồng mới vào thư viện **sau khi được phê duyệt**.

Không ghi đè luồng gốc khi tùy biến cho khách hàng. Không dùng dữ liệu nội bộ hoặc thông tin riêng khách hàng khác khi chưa được phép. Phân biệt rõ Case Study với đề xuất và dữ liệu minh họa.

## 12. Tiêu chí nghiệm thu

- Có bốn mẫu HTML tiêu chuẩn, dùng Visual Guideline chung.
- Visual Content rộng hết box; diễn giải ở dưới, không chia đôi hình và mô tả.
- Mỗi flow có thể có assets riêng; tích hợp không lỗi đường dẫn.
- Thêm/bớt flow không phải sửa khung section; Fullscreen mở toàn bộ flow.
- Responsive tốt trên điện thoại, không biến dạng ảnh/khung máy.
- Không xung đột CSS/JavaScript giữa flow hoặc ảnh hưởng section khác.
- Thư viện có thể tích lũy và tái sử dụng lâu dài.
