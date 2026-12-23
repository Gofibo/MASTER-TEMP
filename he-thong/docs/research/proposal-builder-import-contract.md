# Hợp đồng hiện tại của Proposal Builder với thư mục Mini App

Ghi chú nguồn cho spec Mini App Builder. Đây là mô tả code hiện tại, chưa phải quyết định thiết kế mới.

## Hai Builder và đường đi của package

Mini App Builder cần xuất **một thư mục mô phỏng riêng cho từng khách hàng**. Proposal Builder là công cụ nhận thư mục đó dưới dạng **Section** có phạm vi `customer-specific`, rồi build trọn proposal. Hai Builder có trách nhiệm riêng; Proposal Builder không phải nơi chỉnh giao diện hay nghiệp vụ Mini App.

## Import hiện có

- Giao diện Proposal Builder chọn cả thư mục bằng `webkitdirectory`, bỏ lớp tên thư mục ngoài cùng, bỏ file ẩn, `node_modules` và `metadata.json` gốc. Người dùng chọn loại `Section`, phạm vi `customer-specific`, tên khách hàng, HTML chính và HTML bản in. Nguồn: [`builder/builder.js`](../../proposal-builder/builder.js) và [`builder/index.html`](../../proposal-builder/index.html).
- Backend import giới hạn 2.000 file và 40 MB; file phải thuộc nhóm định dạng được phép. HTML chính và HTML bản in phải là tài liệu hoàn chỉnh có `<html>` và `<body>`. Đường dẫn tài nguyên nội bộ phải tương đối và trỏ tới file trong package, trừ các dependency dùng chung được hỗ trợ. Nguồn: [`builder/import-library.cjs`](../../proposal-builder/import-library.cjs).
- Import tự tạo `metadata.json` với ID từ tên module, version, `scope`, `customer`, `html`, `printSrc`, assets và `status: draft`; package được lưu trong `library/sections/<slug>/`. Nguồn: [`builder/import-library.cjs`](../../proposal-builder/import-library.cjs).

## Build hiện có

- Proposal Builder chọn các Section đã import theo ID và version, kiểm tra HTML và print source, rồi chép toàn bộ package đã chọn vào `output/<mã-proposal>/sections/<slug>/` cùng Master Layout, assets, `proposal.json` và các phần khác của proposal. Nguồn: [`builder/build-proposal.cjs`](../../proposal-builder/build-proposal.cjs).
- Package mới import ở trạng thái `draft`. Build cho proposal không bật `simulation` yêu cầu trạng thái `approved`; giao diện Builder cũng báo lỗi tương ứng. Nguồn: [`builder/build-proposal.cjs`](../../proposal-builder/build-proposal.cjs) và [`builder/builder.js`](../../proposal-builder/builder.js).
- `output/` bị Git bỏ qua trong repo nguồn. Muốn push bản proposal đã build, cần quy trình đưa **trọn thư mục output** sang nơi triển khai phù hợp. Nguồn: [`.gitignore`](../../.gitignore).

## Các quyết định cần có trong spec

- Vị trí và cách đặt tên thư mục đầu ra của Mini App Builder cho từng khách hàng.
- Cách người dùng tải hoặc tạo một **thư mục**, thay vì chỉ tải một file HTML.
- Đầu ra HTML chính, bản in và assets; quy tắc không tham chiếu tài nguyên ngoài package.
- Cách quản lý ID, version và cập nhật package đã import mà không làm thay đổi proposal cũ.
- Quy trình duyệt package từ `draft` sang `approved` trước bản proposal giao khách hàng.
- Kiểm tra trọn luồng: xuất thư mục → import Section → chọn trong proposal → Build → mở bản output.
