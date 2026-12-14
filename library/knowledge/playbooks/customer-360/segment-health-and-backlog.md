# Playbook: Chẩn đoán segment không cập nhật và xử lý sự kiện tồn đọng

## Khi nên đề xuất

Khi chiến dịch dùng segment làm trigger nhưng khách không vào tệp, số thành viên có vẻ cũ, hoặc cửa hàng chạm hạn mức lượt sự kiện. Đây là quy trình chẩn đoán dữ liệu và vận hành, không phải cách tự động chạy lại sự kiện.

## Khám phá và chẩn đoán

1. Xác định segment, khoảng thời gian, khách/sự kiện mẫu và chiến dịch đang phụ thuộc vào segment.
2. Kiểm tra trạng thái kích hoạt, điều kiện thuộc tính/sự kiện, gói, quyền và hạn mức lượt sự kiện.
3. Đối chiếu tab Thành viên với Nhật ký. Nhật ký ghi các lần vào/rời do sự kiện tức thời; lượt quét đầu và rà soát hằng ngày có thể không có dòng tương ứng.
4. Nếu không thấy dòng vào/ra sau sự kiện phù hợp, kiểm tra Sự kiện tồn đọng và trạng thái gói. Khi chạm hạn mức, sự kiện mới chuyển vào tồn đọng; sự kiện phát sinh trong thời gian gói hết hạn bị bỏ qua và không thể chấm lại sau khi gia hạn.
5. Nếu còn sự kiện tồn đọng, đánh giá số khách bị ảnh hưởng, hạn xoá, lượt còn lại và khả năng chạy lại tiêu hết hạn mức.

## Kế hoạch khôi phục

- Khi đã có lượt trở lại, sự kiện tồn đọng không tự chạy lại; người có quyền phù hợp cần bấm **Xử lý ngay**. Nếu lần chạy lại đang diễn ra rồi lại hết lượt, yêu cầu tiếp tục chờ và tự chạy tiếp khi có lượt trở lại.
- Với số lượng lớn, cân nhắc nâng hạn mức trước; chỉ chạy lại sau khi khách hàng hiểu việc chạy lại tiêu lượt của kỳ hiện tại và dữ liệu có thể bị xoá khi quá hạn.
- Theo dõi yêu cầu ở Lịch sử tới trạng thái cuối, sau đó kiểm tra lại thành viên, nhật ký và các trigger phụ thuộc.
- Nếu điều kiện segment sai, tạo bản sao, chỉnh và xác minh bản mới trước khi chuyển các chiến dịch sử dụng segment.

## Guardrails

- Segment có điều kiện gói và quyền; điều kiện sự kiện cần Priority trở lên. Mục Sự kiện tồn đọng có từ Enterprise và cần quyền tương ứng. Kiểm tra gói/quyền thực tế trước khi hướng dẫn thao tác.
- Sự kiện đã vào danh sách tồn đọng được giữ tới hạn xoá: sự kiện của tháng bị xoá vào ngày 15 tháng kế tiếp. Sự kiện phát sinh khi gói hết hạn không được đưa vào danh sách này. Không hứa khôi phục sự kiện đã bị bỏ hoặc đã quá hạn.
- Lượt vào segment tiêu thụ hạn mức theo từng lần khách vào hoặc rời; một sự kiện có thể tạo nhiều lượt nếu ảnh hưởng nhiều segment.
- Không kết luận “segment lỗi” chỉ từ việc không có dòng Nhật ký; kiểm tra lượt quét đầu, rà soát định kỳ và tồn đọng.

## Tiêu chí hoàn tất

Đã xác định nguyên nhân thuộc điều kiện, hạn mức/gói, quyền, hay sự kiện tồn đọng; có chủ sở hữu và bước tiếp theo; sau khôi phục đã đối chiếu segment và chiến dịch liên quan.

## Nguồn

- [Tạo và kích hoạt segment](../../raw/documentation/khach-hang-segment-tao-kich-hoat.md)
- [Nhật ký](../../raw/documentation/khach-hang-dong-su-kien.md)
- [Sự kiện tồn đọng & lượt sự kiện](../../raw/documentation/khach-hang-su-kien-ton-dong.md)
- [Xử lý sự cố Automation](../../raw/documentation/chien-dich-xu-ly-su-co.md)
