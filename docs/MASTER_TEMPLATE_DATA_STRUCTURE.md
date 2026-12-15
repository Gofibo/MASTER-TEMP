# MASTER TEMPLATE — CẤU TRÚC DỮ LIỆU VÀ THƯ VIỆN

**Bản đề xuất V1.3 (nháp) — trước Technical Specification**

> **Thay đổi:** thêm mục **3A — Module, ID và Manifest**: mọi thành phần trong thư viện (khung master, thành phần dùng chung, section, flow) đều là *module* có Module Key, `module.json`, thẻ `data-module` / `data-unit`, và được Master Layout gọi qua registry. `metadata.json` của flow đổi tên thành `module.json`. Cập nhật mục 1, 2, 4, 5, 6.

Tài liệu mô tả cách tổ chức dữ liệu để tạo nhiều proposal từ Master Template. Đây là **cấu trúc dự kiến**, chưa phải các thư mục hoặc chức năng đã được lập trình. Nó bổ sung cho [MASTER_LAYOUT_GUIDELINE.md](MASTER_LAYOUT_GUIDELINE.md), [VISUAL_GUIDELINE.md](VISUAL_GUIDELINE.md) và [LOYALTY_FLOW_GUIDELINE.md](LOYALTY_FLOW_GUIDELINE.md).

## 1. Nguyên tắc

- Người tạo proposal chọn section và Loyalty Flow trên **một trang Builder trực quan**; không phải mở hoặc sửa JSON.
- Thư viện section/flow trên máy là nguồn gốc dùng chung. Mỗi proposal có dữ liệu, assets và danh sách lựa chọn riêng.
- Master Layout đọc cấu hình do Builder tạo, không suy đoán từ tên folder và không hardcode số lượng hoặc thứ tự section.
- **Mọi thành phần gọi được đều là module và có Module Key** (mục 3A): khung master, thành phần dùng chung, section, flow. Master Layout chỉ gọi module bằng khóa và phiên bản, không bằng đường dẫn.
- ID của section/flow ổn định, độc lập với số thứ tự hiển thị. Số eyebrow, Tab và thứ tự PDF theo cấu hình của từng proposal.
- Flow đã dùng trong proposal phải gắn với **phiên bản cụ thể** để thư viện cập nhật không âm thầm thay đổi proposal cũ.
- Bản giao khách hàng chỉ chứa section, flow và assets cần dùng. Builder và dữ liệu thư viện không nằm trong bản giao.

## 2. Cấu trúc thư mục đề xuất

```text
CNV Proposal/
├── docs/                         # Các guideline và Technical Specification
├── master/                       # index.html, CSS, token, font, logo CNVCDP, component, PDF
├── library/
│   ├── registry.json             # Builder tự sinh từ các module.json; không sửa tay
│   ├── shared/                   # Thành phần dùng chung: tokens, base, flow-viewer, lightbox...
│   ├── sections/                 # Mẫu section tái sử dụng (mỗi thư mục có module.json)
│   │   ├── overview/
│   │   ├── mini-app/
│   │   ├── loyalty/
│   │   ├── pos/
│   │   ├── cdp/
│   │   └── crm/
│   └── loyalty-flows/            # Nhiều Flow Package, mỗi package có ID/phiên bản
│       └── An Biên Bảo Hành/
│           ├── flow.html
│           ├── module.json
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
| `master/` | Header, Footer, Tabs, tracker, CSS/token chung, PDF (các module `shell:*`) | Đội triển khai Master Template |
| `library/shared/` | Thành phần dùng chung (module `shared:*`) | Đội thiết kế và phát triển |
| `library/sections/` | Khung HTML/CSS/JS section dùng chung, hợp đồng tích hợp, phiên bản | Đội thiết kế và phát triển |
| `library/loyalty-flows/` | Flow Package độc lập, assets, metadata, phiên bản | Đội xây Flow Library |
| `proposals/<khách hàng>/` | Thông tin khách hàng, nội dung đã duyệt, assets và lựa chọn | Project Owner qua Builder, Codex bổ sung nội dung |
| `builder/` | Giao diện tìm, chọn, sắp xếp, kiểm tra và xuất | Công cụ nội bộ, không giao khách hàng |
| `output/` | Bản website/PDF chỉ gồm nội dung được chọn | Sinh tự động; có thể tạo lại |

**Không xóa package gốc khỏi thư viện để tắt một section/flow.** Có thể clone thư viện làm điểm khởi đầu, nhưng việc chọn dùng được lưu trong cấu hình proposal. Tùy biến riêng khách hàng nằm trong `proposals/`, không ghi đè flow dùng chung.

## 3A. Module, ID và Manifest

Đây là **nguồn quy ước chung** về cách đặt tên, gắn thẻ và gọi module. Các guideline khác chỉ trích dẫn mục này.

### 3A.1. Module là gì

Mọi thứ trong thư viện mà Master Layout hoặc Builder có thể **gọi vào proposal** đều là một *module* và có một **Module Key** duy nhất.

| Loại (kind) | Ví dụ Module Key | Nằm ở | Ai gọi |
| --- | --- | --- | --- |
| `shell` | `shell:header`, `shell:footer`, `shell:tabs`, `shell:mobile-menu`, `shell:pdf-export`, `shell:tracker` | `master/` | Master Layout, luôn nạp, không nằm trong danh sách của proposal |
| `shared` | `shared:tokens`, `shared:base`, `shared:logo-slot`, `shared:flow-viewer`, `shared:lightbox`, `shared:modal`, `shared:zoom-pan` | `library/shared/` | Module khác khai báo trong `requires`; nạp một lần |
| `section` | `section:overview`, `section:mini-app`, `section:loyalty`, `section:pos`, `section:cdp`, `section:crm` | `library/sections/` | `proposal.json` |
| `flow` | `flow:An Biên Bảo Hành` | `library/loyalty-flows/` | `proposal.json`, trong chương trình của Section Loyalty |

Section Báo giá (`section:quote`) đã có bản mẫu thiết kế nhưng chưa có guideline; khi có sẽ đăng ký theo cùng quy ước. `shared:phone-frame` dự kiến tách ra khi nhiều module cùng dùng khung điện thoại.

### 3A.2. Quy tắc đặt ID

- **Module Key = `<loại>:<id>`**. `id` của shell, shared, section: chữ thường, số và dấu gạch nối (kebab-case), ngắn, tiếng Anh (`mini-app`, `flow-viewer`). `id` của flow: tên thư mục do người dùng đặt.
- **ID bất biến.** Không đổi sau khi tạo, không dùng tiền tố số thứ tự (`01-`, `05-`) làm ID hay logic sắp xếp, không tái sử dụng ID đã lưu trữ. Muốn đổi tên: tạo module mới, ghi `replaces`, chuyển module cũ sang `archived`.
- **Nhãn tách khỏi ID.** Tên hiển thị, nhãn Tab, số eyebrow do proposal quyết định; đổi nhãn không đổi ID.
- **Phiên bản `MAJOR.MINOR.PATCH`:** MAJOR khi đổi cấu trúc, schema hoặc phần giao diện cố định; MINOR khi thêm mà không phá; PATCH khi sửa lỗi. **Mọi proposal ghim phiên bản** của từng module đã dùng (khóa dạng `flow:An Biên Bảo Hành@1.2.0`).
- **Unit ID:** đơn vị bên trong module cần đo hoặc tham chiếu (một tính năng Mini App, một thẻ flow, một bước, một ảnh phóng to). Dạng `<loại-unit>:<id>`, duy nhất trong module, bất biến: `feature:voucher`, `program:tich-diem`, `flow-card:An Biên Bảo Hành`, `step:3`, `zoom:screenshot-02`.

### 3A.3. Thẻ gắn trong HTML

| Thẻ | Gắn ở đâu | Ví dụ |
| --- | --- | --- |
| `data-module`, `data-module-version` | Phần tử gốc của module khi được lắp vào trang | `data-module="section:mini-app"` `data-module-version="1.0.0"` |
| DOM `id` | Cùng phần tử gốc; dạng `mod-<loại>-<id>`, không trùng trong trang | `id="mod-section-mini-app"` |
| `data-unit` | Phần tử cần đo hoặc tham chiếu bên trong module | `data-unit="feature:voucher"` |
| `data-slot` | Vị trí nhận nội dung do Builder/agent điền; khai báo trong `schema.json` | `data-slot="customer-logo"` |
| Tiền tố CSS | Mọi class của module bắt đầu bằng id của nó | `.mini-app__phone` |

Không selector toàn cục, không biến JavaScript toàn cục ngoài vùng tên của module. Module **không biết** thứ tự hay số thứ tự của mình; số eyebrow, nhãn Tab và thứ tự do proposal truyền vào.

### 3A.4. Manifest `module.json`

Mỗi module có một `module.json` đặt cạnh file HTML chính. Đây là **thay thế thống nhất** cho `metadata.json` của flow trước đây.

| Trường | Vai trò |
| --- | --- |
| `key`, `kind`, `id` | Module Key và hai phần của nó |
| `name`, `description` | Tên mặc định và mô tả ngắn hiển thị trong Builder |
| `version`, `status` | Phiên bản; `draft`, `review`, `approved` hoặc `archived` |
| `scope` | `shared`, hoặc `customer` kèm `customerSlug` |
| `guideline` | Guideline áp dụng, ví dụ `docs/SECTION_02_ZALO_MINI_APP.md` |
| `entry` | Đường dẫn tương đối tới `html`, `css`, `js` |
| `schema` | File mô tả nội dung được điền: trường, giới hạn ký tự, số lượng |
| `slots`, `units` | Các `data-slot` và `data-unit` của module (quy tắc sinh nếu động) |
| `requires` | Các module khác cần nạp, kèm khoảng phiên bản (`shared:tokens@^1`) |
| `views` | Ảnh xem trước: `desktop`, `mobile`; với flow thêm `summary` (thẻ tóm tắt) |
| `tags`, `replaces`, `changelog` | Tìm kiếm, thay thế module cũ, lịch sử phiên bản |

```json
{
  "key": "section:mini-app", "kind": "section", "id": "mini-app",
  "name": "Mô phỏng Zalo Mini App", "version": "1.0.0", "status": "review",
  "scope": "shared", "guideline": "docs/SECTION_02_ZALO_MINI_APP.md",
  "entry": { "html": "section.html", "css": "section.css", "js": "section.js" },
  "schema": "schema.json",
  "slots": ["customer-logo", "header", "features", "screens"],
  "units": ["feature:<id>", "action:reset", "action:fullscreen"],
  "requires": ["shared:tokens@^1", "shared:base@^1"],
  "views": { "desktop": "preview/desktop.png", "mobile": "preview/mobile.png" }
}
```

Flow thêm các trường của thẻ tóm tắt (`summary`, `kind`, `screenCount`, `origin`, `previewImages`, `programs`) theo [LOYALTY_FLOW_GUIDELINE.md](LOYALTY_FLOW_GUIDELINE.md), mục 9.1.

### 3A.5. Registry và cách Master gọi module

`library/registry.json` do **Builder quét các `module.json` tự sinh**, không sửa tay. Proposal tham chiếu module bằng khóa và phiên bản, không bằng đường dẫn:

```json
{
  "modules": [
    { "module": "section:overview", "version": "1.0.0", "tab": "Tổng quan", "content": "content/overview.json" },
    { "module": "section:mini-app", "version": "1.0.0", "tab": "Mô phỏng Zalo Mini App", "content": "content/mini-app.json" },
    { "module": "section:loyalty", "version": "1.0.0", "tab": "Loyalty", "content": "content/loyalty.json",
      "children": [ { "module": "flow:An Biên Bảo Hành", "version": "1.2.0", "program": "tich-diem" } ] }
  ]
}
```

Thứ tự trong mảng là thứ tự Tab và PDF. Master Layout gọi module theo các bước: (1) đọc `proposal.json`; (2) tra khóa và phiên bản trong registry; (3) nạp `requires` của module, mỗi module dùng chung chỉ nạp một lần; (4) khi Tab active, lắp HTML vào vùng `data-slot="main"` và gắn thẻ gốc; (5) module tắt hoặc chưa mở thì không tải, riêng `flow.html` chỉ tải khi mở Viewer.

Builder **chặn** khi: khóa không tồn tại, phiên bản không có, module chưa `approved` (với bản gửi khách), `requires` thiếu, DOM id trùng, thiếu `module.json`, schema hoặc ảnh xem trước. Tab, PDF và đo lượt xem đều đọc cùng danh sách khóa này.

### 3A.6. ID dùng cho đo lượt xem

`shell:tracker` chỉ đọc `data-module` và `data-unit`. Nó ghi: thời gian từng module ở trạng thái hiển thị (Tab active và tab trình duyệt đang mở), và số lần kích hoạt từng unit (chọn tính năng, mở flow, xem phóng to). Không ghi thông tin cá nhân; bản gửi khách có dòng thông báo ghi nhận ẩn danh ở Footer. Module hoặc unit thiếu thẻ sẽ không được đo, và là lỗi nghiệm thu.

### 3A.7. Danh mục module hiện có

| Module Key | Guideline | Unit chính |
| --- | --- | --- |
| `shell:header`, `shell:footer`, `shell:tabs`, `shell:mobile-menu`, `shell:pdf-export`, `shell:tracker` | MASTER_LAYOUT_GUIDELINE | `tab:<moduleId>`, `action:export-pdf` |
| `shared:tokens`, `shared:base` | VISUAL_GUIDELINE | không có |
| `shared:logo-slot`, `shared:lightbox`, `shared:modal`, `shared:zoom-pan`, `shared:flow-viewer` | MASTER_LAYOUT_GUIDELINE (mục 11), SECTION_03_LOYALTY (mục 8) | `viewer:<flowId>` |
| `section:overview` | SECTION_01_OVERVIEW | `hero-cta`, `block:<id>` |
| `section:mini-app` | SECTION_02_ZALO_MINI_APP | `feature:<id>`, `action:reset`, `action:fullscreen` |
| `section:loyalty` | SECTION_03_LOYALTY | `program:<id>`, `flow-card:<flowId>` |
| `section:pos`, `section:cdp`, `section:crm` | SECTION_04, 05, 06 | `block:<id>`, `zoom:<id>`, `media:<id>` |
| `flow:LOY-xxx` | LOYALTY_FLOW_GUIDELINE | `step:<n>`, `branch:<id>`, `zoom:<n>` |

## 4. Danh mục section

Mỗi section trong thư viện có một `module.json` theo mục 3A.4: **Module Key**, tên mặc định, phiên bản, đường dẫn HTML, CSS/JS và assets phụ thuộc, guideline tham chiếu, trạng thái sẵn sàng. Builder đọc các `module.json` để tạo danh sách chọn.

ID mẫu: `overview`, `mini-app`, `loyalty`, `pos`, `cdp`, `crm` (Module Key đầy đủ: `section:overview`, `section:mini-app`...). Trong **cấu hình mẫu hiện tại**, CDP đứng trước CRM. Đây chỉ là thứ tự mặc định; từng proposal có thể đổi, thêm hoặc bỏ section. Tên file có thể có tiền tố `05`/`06` để dễ nhìn nhưng **không được dùng tiền tố làm ID hoặc logic sắp xếp**.

Một section mới chỉ cần đáp ứng quy chuẩn tích hợp Master Layout, có package và metadata hợp lệ để Builder nhận diện. Master Layout không cần lập trình lại cho từng section.

## 5. Danh mục Loyalty Flow

Mỗi flow là Flow Package theo [LOYALTY_FLOW_GUIDELINE.md](LOYALTY_FLOW_GUIDELINE.md), có `module.json` với các trường tối thiểu:

| Trường | Vai trò |
| --- | --- |
| Flow ID / Module Key | Định danh ổn định, ví dụ `An Biên Bảo Hành` (khóa `flow:An Biên Bảo Hành`) |
| Tên, mô tả ngắn | Hiển thị trong trang chọn |
| Type | Static Image, Motion, Code-based hoặc Mobile Journey |
| Version | Chọn chính xác bản dùng trong proposal |
| Trạng thái | Draft, review, approved hoặc archived |
| Phạm vi | Dùng chung hoặc riêng khách hàng |
| Tags/chương trình gợi ý | Tìm kiếm, lọc và đề xuất; không tự động đưa vào proposal |
| HTML và dependencies | Đường dẫn tương đối tới `flow.html` và assets cần dùng |
| Preview (`views`) | Ba phiên bản của mỗi flow: ảnh `desktop`, ảnh `mobile` và thẻ tóm tắt `summary` |

Khi thư viện có nhiều flow, Builder cần **tìm theo tên/ID, lọc theo loại, chương trình, trạng thái và phạm vi**, xem preview trước khi chọn. Mặc định chỉ flow **approved** được chọn vào bản gửi khách hàng; flow riêng của khách hàng khác không xuất hiện như tài nguyên dùng chung. Một flow có thể được gán cho nhiều chương trình Loyalty trong cùng proposal.

**Cập nhật flow:** tạo phiên bản mới thay vì ghi đè bản đã sử dụng. Proposal cũ tiếp tục dùng phiên bản đã chọn cho đến khi Project Owner chủ động cập nhật và kiểm tra lại.

## 6. Dữ liệu của một proposal

`proposal.json` là **file máy đọc do Builder sinh tự động**. Người dùng quản lý nó qua giao diện. Nội dung tối thiểu gồm:

- ID/tên proposal và khách hàng; đường dẫn logo khách hàng.
- Consultant, Zalo và thông tin Footer.
- Danh sách **module** được bật (khóa + phiên bản ghim, xem 3A.5), **thứ tự**, nhãn Tab và đường dẫn nội dung/assets riêng.
- Với Loyalty: các chương trình được chọn, tên/thứ tự chương trình và danh sách **khóa flow + phiên bản** (`flow:An Biên Bảo Hành@1.2.0`) trong từng chương trình; thứ tự flow trong gallery.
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
