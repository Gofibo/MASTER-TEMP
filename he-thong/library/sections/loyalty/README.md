# Khung Loyalty

Khung cố định, không nhập lại. Nội dung là các luồng trong `library/loyalty-flows/`, chọn trong Proposal Builder.

- Danh sách luồng và nhóm do khung proposal truyền vào (`window.CNV_SECTION`, xem `master/section.js`): mỗi luồng có `name`, `description`, `type`, `programs`, `url` và `html`.
- Mỗi luồng là một thẻ tóm tắt; số bước, số màn hình, nhãn nguồn gốc và ảnh nhỏ đọc từ `flow.html`. Bấm vào thẻ mở cả luồng trong khung xem toàn màn hình, có nút trước/sau, phím mũi tên và Escape.
- Nhóm hiển thị sinh từ thẻ của luồng theo `library/use-cases/automation-tags.md`.
- Mở riêng `index.html` sẽ không có luồng nào. Xem thử bằng Proposal Builder.
