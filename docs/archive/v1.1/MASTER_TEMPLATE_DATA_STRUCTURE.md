# MASTER TEMPLATE — CẤU TRÚC DỮ LIỆU VÀ THƯ VIỆN

**Bản đề xuất tại thời điểm hiện tại — trước Technical Specification**

Tài liệu mô tả cách tổ chức dữ liệu để tạo nhiều proposal từ Master Template. Đây là **cấu trúc dự kiến**, chưa phải các thư mục hoặc chức năng đã được lập trình. Nó bổ sung cho [MASTER_LAYOUT_GUIDELINE.md](MASTER_LAYOUT_GUIDELINE.md), [VISUAL_GUIDELINE.md](VISUAL_GUIDELINE.md) và [LOYALTY_FLOW_GUIDELINE.md](LOYALTY_FLOW_GUIDELINE.md).

## 1. Nguyên tắc

- Người tạo proposal chọn section và Loyalty Flow trên **một trang Builder trực quan**; không phải mở hoặc sửa JSON.
- Thư viện section/flow trên máy là nguồn gốc dùng chung. Mỗi proposal có dữ liệu, assets và danh sách lựa chọn riêng.
- Master Layout đọc cấu hình do Builder tạo, không suy đoán từ tên folder và không hardcode số lượng hoặc thứ tự section.
- ID của section/flow ổn định, độc lập với số thứ tự hiển thị. Số eyebrow, Tab và thứ tự PDF theo cấu hình của từng proposal.
- Flow đã dùng trong proposal phải gắn với **phiên bản cụ thể** để thư viện cập nhật không âm thầm thay đổi proposal cũ.
- Bản giao khách hàng chỉ chứa section, flow và assets cần dùng. Builder và dữ liệu thư viện không nằm trong bản giao.

## 2. Cấu trúc thư mục đề xuất

```text
CNV Proposal/
├── docs/                         # Các guideline và Technical Specification
├── master/                       # index.html, CSS, token, font, logo CNVCDP, component, PDF
├── library/
│   ├── sections/                 # Mẫu section tái sử dụng
│   │   ├── overview/
│   │   ├── mini-app/
│   │   ├── loyalty/
│   │   ├── pos/
│   │   ├── cdp/
│   │   └── crm/
│   └── loyalty-flows/            # Nhiều Flow Package, mỗi package có ID/phiên bản
│       └── LOY-001-point-redemption/
│           ├── flow.html
│           ├── metadata.json
│           └── assets/
├── proposals/
│   └── customer-slug/
│       ├── proposal.json         # Builder tạo/cập nhật; người dùng không sửa tay
│       ├── content/              # Nội dung tư vấn riêng đã phê duyệt
│       └── assets/               # Logo, screenshot, mockup, media riêng của khách hàng
├── builder/                      # Trang chọn section/flow, preview và tạo bản xuất
└── output/                       # Bản website/PDF được tạo; không phải thư viện gốc
```

Tên thư mục và định dạng metadata là **đề xuất logic**; Technical Specification sẽ chốt cách tổ chức cụ thể. Các guideline hiện được lưu trong `docs/`; những thư mục chức năng còn lại là khung chờ triển khai.

## 3. Các lớp dữ liệu và trách nhiệm

| Lớp | Chứa gì | Ai quản lý |
| --- | --- | --- |
| `master/` | Header, Footer, Tabs, CSS/token chung, shared components, PDF | Đội triển khai Master Template |
| `library/sections/` | Khung HTML/CSS/JS section dùng chung, hợp đồng tích hợp, phiên bản | Đội thiết kế và phát triển |
| `library/loyalty-flows/` | Flow Package độc lập, assets, metadata, phiên bản | Đội xây Flow Library |
| `proposals/<khách hàng>/` | Thông tin khách hàng, nội dung đã duyệt, assets và lựa chọn | Project Owner qua Builder, Codex bổ sung nội dung |
| `builder/` | Giao diện tìm, chọn, sắp xếp, kiểm tra và xuất | Công cụ nội bộ, không giao khách hàng |
| `output/` | Bản website/PDF chỉ gồm nội dung được chọn | Sinh tự động; có thể tạo lại |

**Không xóa package gốc khỏi thư viện để tắt một section/flow.** Có thể clone thư viện làm điểm khởi đầu, nhưng việc chọn dùng được lưu trong cấu hình proposal. Tùy biến riêng khách hàng nằm trong `proposals/`, không ghi đè flow dùng chung.

## 4. Danh mục section

Mỗi section trong thư viện có metadata tối thiểu: **Section ID**, tên mặc định, phiên bản, đường dẫn HTML, CSS/JS và assets phụ thuộc, guideline tham chiếu, trạng thái sẵn sàng. Builder đọc metadata để tạo danh sách chọn.

ID mẫu: `overview`, `mini-app`, `loyalty`, `pos`, `cdp`, `crm`. Trong **cấu hình mẫu hiện tại**, CDP đứng trước CRM. Đây chỉ là thứ tự mặc định; từng proposal có thể đổi, thêm hoặc bỏ section. Tên file có thể có tiền tố `05`/`06` để dễ nhìn nhưng **không được dùng tiền tố làm ID hoặc logic sắp xếp**.

Một section mới chỉ cần đáp ứng quy chuẩn tích hợp Master Layout, có package và metadata hợp lệ để Builder nhận diện. Master Layout không cần lập trình lại cho từng section.

## 5. Danh mục Loyalty Flow

Mỗi flow là Flow Package theo [LOYALTY_FLOW_GUIDELINE.md](LOYALTY_FLOW_GUIDELINE.md), có metadata tối thiểu:

| Trường | Vai trò |
| --- | --- |
| Flow ID | Định danh ổn định, ví dụ `LOY-001` |
| Tên, mô tả ngắn | Hiển thị trong trang chọn |
| Type | Static Image, Motion, Code-based hoặc Mobile Journey |
| Version | Chọn chính xác bản dùng trong proposal |
| Trạng thái | Draft, review, approved hoặc archived |
| Phạm vi | Dùng chung hoặc riêng khách hàng |
| Tags/chương trình gợi ý | Tìm kiếm, lọc và đề xuất; không tự động đưa vào proposal |
| HTML và dependencies | Đường dẫn tương đối tới `flow.html` và assets cần dùng |
| Preview | Ảnh đại diện hoặc bản xem thử trên Builder |

Khi thư viện có nhiều flow, Builder cần **tìm theo tên/ID, lọc theo loại, chương trình, trạng thái và phạm vi**, xem preview trước khi chọn. Mặc định chỉ flow **approved** được chọn vào bản gửi khách hàng; flow riêng của khách hàng khác không xuất hiện như tài nguyên dùng chung. Một flow có thể được gán cho nhiều chương trình Loyalty trong cùng proposal.

**Cập nhật flow:** tạo phiên bản mới thay vì ghi đè bản đã sử dụng. Proposal cũ tiếp tục dùng phiên bản đã chọn cho đến khi Project Owner chủ động cập nhật và kiểm tra lại.

## 6. Dữ liệu của một proposal

`proposal.json` là **file máy đọc do Builder sinh tự động**. Người dùng quản lý nó qua giao diện. Nội dung tối thiểu gồm:

- ID/tên proposal và khách hàng; đường dẫn logo khách hàng.
- Consultant, Zalo và thông tin Footer.
- Danh sách section được bật, **thứ tự**, nhãn Tab, phiên bản section và đường dẫn nội dung/assets riêng.
- Với Loyalty: các chương trình được chọn, tên/thứ tự chương trình và danh sách **Flow ID + Version** trong từng chương trình; thứ tự flow trong gallery.
- Cấu hình nội dung tĩnh cần cho PDF và phiên bản của các package đã dùng.

Asset riêng của khách hàng được đặt trong `proposals/<customer-slug>/assets/`. Giá trị `customer.logo` là đường dẫn tương đối với chính file `proposal.json` (ví dụ `assets/customer-logo.png`), không phải đường dẫn tương đối với `index.html` hoặc thư mục `master/`. Không đưa asset khách hàng vào `master/assets/`; thư mục đó dành cho tài nguyên thương hiệu CNV dùng chung. `customer.logoAlt` mô tả logo cho accessibility và có thể ghi rõ khi logo chỉ dùng làm hình minh họa trong demo.

Trong fixture demo hiện tại, proposal là Tiệm Mộc; logo Coca-Cola được dùng làm hình minh họa có ghi chú, không đổi tên thương hiệu/nội dung mô phỏng Tiệm Mộc. Consultant và Zalo của demo dùng giá trị mặc định trong Master Layout: **Nguyễn Phi** và **094.3452.098**. Logo minh họa được lưu tại `proposals/demo/assets/coca-cola-logo.png`.

Builder kiểm tra ID trùng, package/phiên bản không tồn tại, assets thiếu, đường dẫn sai và flow chưa được duyệt trước khi preview hoặc tạo bản xuất. Section bị tắt và flow không được chọn không được tải hay đưa vào PDF.

## 7. Trang Builder trực quan

Builder là **công cụ nội bộ riêng**, không nằm trong Header của proposal khách hàng. Các màn hình tối thiểu:

1. **Thông tin proposal:** tên khách hàng, logo, tên proposal, Consultant và Zalo.
2. **Section Picker:** danh sách thẻ section có mô tả/preview, công tắc bật/tắt, kéo thả đổi thứ tự, sửa nhãn Tab.
3. **Loyalty Flow Picker:** chọn chương trình, tìm/lọc/xem thử flow, thêm/bỏ flow, sắp xếp flow trong từng chương trình. Có thể mở một flow từ nhiều chương trình.
4. **Kiểm tra:** thông báo dữ liệu/asset thiếu, flow chưa duyệt, package lỗi hoặc thiếu bản PDF tĩnh.
5. **Preview và xuất:** xem website, xem bản PDF, lưu proposal và tạo bản giao khách hàng.

Chỉ Builder và công cụ build mới ghi `proposal.json`; không yêu cầu Project Owner biết cú pháp JSON. Nếu một section/flow mới được Codex tạo, Builder quét metadata để đưa nó vào danh sách chọn sau khi package được kiểm tra và phê duyệt.

## 8. Quy trình tạo proposal

1. Tạo proposal mới trong Builder và nhập thông tin khách hàng.
2. Bật/tắt, sắp xếp section; CDP trước CRM chỉ là giá trị mẫu ban đầu.
3. Chọn chương trình Loyalty và các flow/phiên bản từ thư viện; thêm nội dung/assets riêng đã duyệt.
4. Builder kiểm tra package, đường dẫn, quyền dùng và dữ liệu PDF.
5. Preview website/PDF, chỉnh lựa chọn rồi lưu.
6. Công cụ tạo bản giao chỉ chứa các section/flow/assets đã chọn. Việc deploy vẫn cần Project Owner phê duyệt.

Với flow mới cho một khách hàng: tạo package trong phạm vi khách hàng → kiểm tra và duyệt → dùng trong proposal → chỉ chuyển vào thư viện chung khi được phép tái sử dụng.

## 9. Ranh giới với Technical Specification

Tài liệu này chốt **mô hình dữ liệu và trải nghiệm chọn lựa**. Technical Specification sẽ quyết định schema chính xác, cách quét metadata, lưu phiên bản, ghép HTML, xử lý đường dẫn, dựng bản PDF và công nghệ của Builder. Không lập trình trước khi Technical Specification được phê duyệt theo Master Layout Guideline.
