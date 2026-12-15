# DANH MỤC THẺ AUTOMATION VÀ MẪU TIN ZNS

> **85 thẻ**: 56 thẻ automation `LOY-automation.` và 29 thẻ mẫu tin ZNS `MES-`.
> Thẻ automation gom từ 65 luồng automation trong kho kiến thức CNV: 60 giải pháp ở [Thư viện mẫu & Kịch bản mẫu](../knowledge/raw/case-studies/chien-dich-kich-ban-mau.md) (số liệu tháng 8/2026) và 5 playbook chưa có mẫu tương ứng. Các mẫu cùng mục đích dùng chung một thẻ, ví dụ 3 mẫu sinh nhật.
> Proposal Builder đọc trực tiếp các bảng dưới đây. Thêm một dòng là Builder có thêm thẻ.

## Quy tắc

- **Cú pháp:** `LOY-automation.<tên>`, ví dụ `LOY-automation.warranty_reminder`. Không có số thứ tự.
- **Mẫu tin ZNS:** `MES-<tên>`, ví dụ `MES-appointment_reminder`. Mỗi mẫu tin trong [thư viện CNV](../knowledge/raw/case-studies/chien-dich-kich-ban-mau.md) có một thẻ riêng. Gắn khi luồng có minh họa tin đó; gắn chung được với thẻ automation.
- Thẻ cho biết luồng minh họa tính năng automation nào. **Một luồng gắn được nhiều thẻ**, nhiều luồng dùng chung được một thẻ.
- Gắn thẻ trong Proposal Builder, nút **Thẻ** cạnh tên luồng. Thẻ lưu ở trường `automations` trong tờ khai của luồng.
- Thẻ không phải tên luồng. Luồng nhận diện bằng **tên thư mục** do người dùng đặt, ví dụ `An Biên Bảo Hành`.
- `<tên>` lấy theo mã playbook trong knowledge nếu có, chưa có thì đặt theo mẫu gốc của CNV.

## Nhóm hiển thị

Khách không đọc được mã thẻ, nên mục Loyalty hiện nút phân loại theo 8 nhóm dưới đây (duyệt 2026-12-15).

| Mã nhóm | Tên trên nút | Gồm |
|---|---|---|
| `nhom-khach-moi` | Khách mới | Đăng ký thành viên, quan tâm OA, chào mừng |
| `nhom-diem` | Tích điểm & đổi quà | Điểm, tem, hoàn tiền |
| `nhom-hang` | Hạng thành viên | Lên hạng, quyền lợi theo hạng |
| `nhom-sinh-nhat` | Sinh nhật | Quà và lời chúc sinh nhật |
| `nhom-game` | Minigame | Vòng quay, quiz, lượt chơi |
| `nhom-uu-dai` | Ưu đãi & giới thiệu | Voucher, săn ưu đãi, giới thiệu bạn bè |
| `nhom-don-hang` | Đơn hàng & lịch hẹn | Đặt hàng, thanh toán, giao hàng, đặt lịch, đặt bàn |
| `nhom-cham-soc` | Chăm sóc sau mua | Bảo hành, đánh giá, nhắc mua lại, thông báo chung |

- Nút tự hiện theo thẻ đã gắn cho luồng. Nhóm nào không có luồng thì không hiện. Luồng có thẻ ở nhiều nhóm thì hiện trong cả các nhóm đó.
- Luồng chưa gắn thẻ nằm ở nút **Khác**.
- Đổi tên nút: sửa cột **Tên trên nút**. Đổi thứ tự nút: đổi thứ tự dòng. Chuyển thẻ sang nhóm khác: sửa cột **Nhóm hiển thị** ở bảng thẻ bên dưới.

## Danh mục

### Thu phễu dữ liệu (9)

| Thẻ | Tính năng | Mẫu và playbook trong knowledge | Nhóm hiển thị |
|---|---|---|---|
| `LOY-automation.oa_follow_welcome` | Chào mừng khi khách quan tâm OA | Phản hồi tự động khi user quan tâm OA | `nhom-khach-moi` |
| `LOY-automation.order_status_update` | Báo hành trình đơn hàng | Kịch bản gửi tin hành trình đơn hàng | `nhom-don-hang` |
| `LOY-automation.payment_confirmation` | Báo thanh toán online thành công | Kịch bản thông báo thanh toán online thành công | `nhom-don-hang` |
| `LOY-automation.birthday_reward` | Sinh nhật | Kịch bản gửi tin nhắn chúc mừng sinh nhật khách hàng đúng ngày<br>Kịch bản gửi tin nhắn chúc mừng sinh nhật khách hàng vào đầu tháng<br>Kịch bản cộng điểm sinh nhật theo hạng thành viên<br>[playbook](../knowledge/playbooks/automation/birthday-reward.md) | `nhom-sinh-nhat` |
| `LOY-automation.social_to_oa` | Chuyển khách social sang OA | Giải pháp Chuyển Đổi Tập Khách Social Sang Follower OA | `nhom-khach-moi` |
| `LOY-automation.appointment_care` | Chăm sóc theo lịch hẹn (Beauty) | Lộ trình chăm sóc khách hàng dành cho ngành Beauty | `nhom-don-hang` |
| `LOY-automation.store_relocation_notice` | Báo đổi địa điểm kinh doanh | Kịch bản thông báo thay đổi địa điểm kinh doanh | `nhom-cham-soc` |
| `LOY-automation.zns_tag3_unlock` | Mở khóa gửi tin hậu mãi (Tag 3) | Giải pháp mở khóa gửi tin hậu mãi (Tag 3) | `nhom-cham-soc` |
| `LOY-automation.course_completion_notice` | Báo hoàn thành khóa học | Kịch bản thông báo hoàn thành khóa học | `nhom-cham-soc` |

### Kích hoạt thành viên (13)

| Thẻ | Tính năng | Mẫu và playbook trong knowledge | Nhóm hiển thị |
|---|---|---|---|
| `LOY-automation.minigame_activation` | Minigame kích hoạt thành viên | Kịch bản Minigame Offline - tăng quan tâm OA & kích hoạt thành viên tại cửa hàng<br>Kịch bản Minigame Online - từ Website<br>Kịch bản Minigame kết nối - từ sàn TMĐT<br>Kịch bản Minigame định kỳ<br>Kịch bản Minigame khu vực chờ (Beauty/Spa và F&B) | `nhom-game` |
| `LOY-automation.mini_app_new_member` | Thu hút thành viên mới trên Mini App | Kịch bản Thu hút và kích hoạt thành viên mới trên Zalo Mini App | `nhom-khach-moi` |
| `LOY-automation.point_redemption` | Đổi điểm nhận voucher | Kịch bản đổi điểm – nhận voucher trên Zalo Mini App | `nhom-diem` |
| `LOY-automation.event_lead_capture` | Thu khách tại sự kiện | Thiết lập Dynamic Action Thu Lead Sự Kiện & Kích Hoạt Thành Viên Zalo Mini App | `nhom-khach-moi` |
| `LOY-automation.quiz_reward` | Trả lời quiz nhận ưu đãi | Thiết lập Dynamic Action Chuyển Đổi OA Follow & Thành Viên qua Mini Quiz | `nhom-game` |
| `LOY-automation.regional_activation` | Kích hoạt hội viên theo khu vực | Thiết lập Dynamic Action Kích Hoạt Hội Viên & Tăng Quan Tâm OA Theo Khu Vực | `nhom-khach-moi` |
| `LOY-automation.waiting_area_offer` | Quét mã nhận deal ở khu vực chờ | Kịch bản khu vực chờ – khách quét mã, deal tới liền tay | `nhom-uu-dai` |
| `LOY-automation.product_sampling` | Đăng ký nhận mẫu thử (Beauty/Spa) | Kịch bản tăng tương tác OA từ quầy sản phẩm mẫu (Beauty/Spa) | `nhom-khach-moi` |
| `LOY-automation.early_table_booking` | Đặt bàn sớm nhận ưu đãi | Kịch bản đặt bàn sớm, nhận ưu đãi liền tay | `nhom-don-hang` |
| `LOY-automation.purchase_game_play` | Tặng lượt chơi sau mua | Kịch bản khuyến mãi kết hợp Minigame sau mua hàng<br>[playbook](../knowledge/playbooks/automation/purchase-game-play.md) | `nhom-game` |
| `LOY-automation.brand_gifting` | Gửi tặng quà thương hiệu cho người thân | Kịch bản quà tặng thương hiệu – gắn kết khách hàng | `nhom-uu-dai` |
| `LOY-automation.winback_lapsed_customer` | Gọi lại khách lâu chưa mua | Kịch bản nhắc mua lại – kích hoạt khách mua theo chu kỳ<br>Kịch bản Đổi Điểm – Nhận Voucher cho khách trên 60 ngày không phát sinh đơn<br>[playbook](../knowledge/playbooks/automation/winback-lapsed-customer.md) | `nhom-cham-soc` |
| `LOY-automation.tier_progress_reminder` | Nhắc khách sắp lên hạng | Kịch bản thúc đẩy nâng hạng – chạm quyền lợi mới | `nhom-hang` |

### Thúc đẩy mua hàng (11)

| Thẻ | Tính năng | Mẫu và playbook trong knowledge | Nhóm hiển thị |
|---|---|---|---|
| `LOY-automation.signup_points` | Tặng điểm khởi động khi đăng ký | Kích hoạt thành viên – Nhận điểm khởi động | `nhom-khach-moi` |
| `LOY-automation.tier_setup` | Thiết lập hạng thành viên (CDP FREE) | (CDP FREE) Thiết lập cơ chế hạng thành viên trong Zalo Mini App | `nhom-hang` |
| `LOY-automation.minigame_reward` | Trao thưởng sau minigame (CDP FREE) | (CDP FREE) Gửi ưu đãi hoặc cộng điểm sau khi tham gia Minigame | `nhom-game` |
| `LOY-automation.welcome_new_customer` | Chào khách mới, ưu đãi đơn đầu tiên | Kịch bản Chào Đón Khách Hàng Với Ưu Đãi Đơn Đầu Tiên Trên Zalo Mini App<br>[playbook](../knowledge/playbooks/automation/welcome-new-customer.md) | `nhom-khach-moi` |
| `LOY-automation.home_popup_combo` | Popup gợi ý combo trên Mini App | Giải pháp Home Popup Mua Gọn - Combo Tiện Lợi Giá Mềm | `nhom-uu-dai` |
| `LOY-automation.home_banner_offer` | Banner gợi mua trên Mini App | Giải pháp Home Banner Gợi Mua Đúng Nhu Cầu | `nhom-uu-dai` |
| `LOY-automation.point_redemption_reminder` | Nhắc khách đổi điểm | Kịch bản nhắc khách đổi điểm – kích hoạt tương tác trở lại | `nhom-diem` |
| `LOY-automation.member_day` | Ngày hội viên, ưu tiên theo hạng | Kịch bản Ngày Quyền Lợi Hội Viên - Ưu Tiên Theo Hạng | `nhom-hang` |
| `LOY-automation.fast_tier_upgrade` | Thăng hạng nhanh lên Silver | Kịch bản Thăng Hạng Nhanh Cho Khách Member (mở khoá Silver) | `nhom-hang` |
| `LOY-automation.topup_cashback` | Hoàn tiền vào ví Topup | Kịch bản Hoàn Topup khi mua hàng qua Zalo Mini App<br>Kịch bản chuyển khoản liền tay – hoàn ngay vào ví Topup | `nhom-diem` |
| `LOY-automation.member_referral` | Giới thiệu bạn bè | Tăng trưởng người dùng mới từ khách hàng hiện tại<br>Kịch bản giới thiệu bạn mới – nhận quà khi bạn hoàn tất đơn đầu tiên | `nhom-uu-dai` |

### Chương trình loyalty (4)

| Thẻ | Tính năng | Mẫu và playbook trong knowledge | Nhóm hiển thị |
|---|---|---|---|
| `LOY-automation.order_points_update` | Cộng, trừ điểm theo đơn hàng | Kịch bản cập nhật điểm theo đơn hàng | `nhom-diem` |
| `LOY-automation.tier_upgrade_congratulations` | Chúc mừng lên hạng | Kịch bản chúc mừng lên hạng và giới thiệu quyền lợi hạng mới<br>[playbook](../knowledge/playbooks/automation/tier-upgrade-congratulations.md) | `nhom-hang` |
| `LOY-automation.periodic_member_offer` | Ưu đãi định kỳ cho thành viên | Kịch bản gửi ưu đãi định kỳ cho thành viên thân thiết | `nhom-uu-dai` |
| `LOY-automation.vat_invoice_care` | Chăm sóc khách xuất hóa đơn VAT | Kịch bản tự động hóa đơn – kích hoạt chăm sóc sau mua | `nhom-cham-soc` |

### Cross-sale và Up-sale (3)

| Thẻ | Tính năng | Mẫu và playbook trong knowledge | Nhóm hiển thị |
|---|---|---|---|
| `LOY-automation.cross_sell_after_purchase` | Gợi ý sản phẩm bổ sung sau mua | Kịch bản gợi ý sản phẩm bổ sung sau mua | `nhom-cham-soc` |
| `LOY-automation.loyal_customer_game_play` | Tặng lượt chơi cho khách thân thiết | Kịch bản tri ân khách thân thiết – cộng lượt chơi tự động | `nhom-game` |
| `LOY-automation.minigame_winner_notice` | Báo trúng thưởng cho khách và nội bộ | Giải pháp đồng bộ thông báo Minigame cho KH và nội bộ | `nhom-game` |

### Remarketing và chăm sóc (5)

| Thẻ | Tính năng | Mẫu và playbook trong knowledge | Nhóm hiển thị |
|---|---|---|---|
| `LOY-automation.post_purchase_guide` | Cảm ơn và hướng dẫn sử dụng | Kịch bản gửi lời cảm ơn và hướng dẫn sử dụng sau mua | `nhom-cham-soc` |
| `LOY-automation.replenishment_reminder` | Nhắc mua lại theo chu kỳ sản phẩm | Kịch bản nhắc tái mua theo chu kỳ sản phẩm | `nhom-cham-soc` |
| `LOY-automation.post_purchase_review` | Xin và xử lý đánh giá sau mua | Kịch bản gửi và xử lý đánh giá sau mua<br>[playbook](../knowledge/playbooks/automation/post-purchase-review.md) | `nhom-cham-soc` |
| `LOY-automation.tier_cycle_update` | Cập nhật hạng theo chu kỳ | Kịch bản cập nhật hạng thành viên theo chu kỳ | `nhom-hang` |
| `LOY-automation.warranty_reminder` | Nhắc lịch bảo hành | Kịch bản bảo hành thông minh - nhắc lịch định kỳ | `nhom-cham-soc` |

### Automation nâng cao (6)

| Thẻ | Tính năng | Mẫu và playbook trong knowledge | Nhóm hiển thị |
|---|---|---|---|
| `LOY-automation.admission_result_notice` | Báo kết quả tuyển sinh | Kịch bản thông báo kết quả tuyển sinh tự động | `nhom-cham-soc` |
| `LOY-automation.table_booking_confirmation` | Xác nhận đặt bàn (F&B) | Giải pháp tự động hóa xác nhận đặt bàn ngành F&B | `nhom-don-hang` |
| `LOY-automation.flash_voucher_hunt` | Săn ưu đãi chớp nhoáng | Kịch bản săn ưu đãi chớp nhoáng – tăng tương tác OA | `nhom-uu-dai` |
| `LOY-automation.stamp_collection` | Tích tem đổi quà | Tích tem liền tay - nhận ngay ưu đãi | `nhom-diem` |
| `LOY-automation.qr_member_signup` | Đăng ký thành viên qua QR | Kích hoạt thành viên mới qua QR Code dễ dàng | `nhom-khach-moi` |
| `LOY-automation.profile_completion` | Hoàn thiện hồ sơ nhận quà | Kịch bản xử lý hoàn thiện hồ sơ khách hàng - nhận quà tri ân | `nhom-khach-moi` |

### Playbook chưa có mẫu sẵn (5)

| Thẻ | Tính năng | Mẫu và playbook trong knowledge | Nhóm hiển thị |
|---|---|---|---|
| `LOY-automation.unpaid_order_reminder` | Nhắc đơn chưa thanh toán | [playbook](../knowledge/playbooks/automation/unpaid-order-reminder.md) | `nhom-don-hang` |
| `LOY-automation.voucher_expiry_reminder` | Nhắc voucher sắp hết hạn | [playbook](../knowledge/playbooks/automation/voucher-expiry-reminder.md) | `nhom-uu-dai` |
| `LOY-automation.multi_step_onboarding` | Chăm sóc khách mới nhiều bước | [playbook](../knowledge/playbooks/automation/multi-step-onboarding.md) | `nhom-khach-moi` |
| `LOY-automation.customer_data_sync` | Đồng bộ khách ra hệ thống ngoài | [playbook](../knowledge/playbooks/automation/customer-data-sync.md) | `nhom-cham-soc` |
| `LOY-automation.delivery_status_and_cancellation` | Báo giao hàng, chăm sóc đơn hủy | [playbook](../knowledge/playbooks/automation/delivery-status-and-cancellation.md) | `nhom-don-hang` |

### Tin ZNS Tag 1: mốc giao dịch (13)

| Thẻ | Mẫu tin | Gửi vào lúc | Nhóm hiển thị |
|---|---|---|---|
| `MES-order_placed` | Thông báo đặt hàng thành công | Ngay khi hệ thống ghi nhận đơn hàng mới | `nhom-don-hang` |
| `MES-order_placed_table` | Thông báo đặt hàng thành công (dạng bảng) | Như trên, dùng khi đơn nhiều dòng và cần trình bày dạng bảng | `nhom-don-hang` |
| `MES-order_received` | Thông báo tiếp nhận đơn hàng | Sau khi nhân viên hoặc hệ thống xác nhận đơn | `nhom-don-hang` |
| `MES-order_confirmed_points` | Xác nhận đơn hàng và tích điểm | Ngay sau khi đơn được xác nhận, kèm số điểm khách nhận được | `nhom-diem` |
| `MES-payment_success` | Thông báo thanh toán thành công | Khi trạng thái thanh toán chuyển sang Đã thanh toán | `nhom-don-hang` |
| `MES-shipping_started` | Xác nhận bắt đầu giao hàng | Khi đơn được chuyển qua đối tác vận chuyển | `nhom-don-hang` |
| `MES-shipping_update` | Cập nhật hành trình đơn hàng | Mỗi lần trạng thái vận chuyển đổi: đã tới kho, đang giao, giao thất bại… | `nhom-don-hang` |
| `MES-delivery_success` | Thông báo đơn hàng đã giao thành công | Khi đơn vị vận chuyển báo giao thành công | `nhom-don-hang` |
| `MES-order_cancelled` | Xác nhận đơn hàng bị hủy | Ngay khi đơn chuyển sang Đã huỷ, dù vì thanh toán, hết hàng hay huỷ tay | `nhom-don-hang` |
| `MES-order_completed_game_play` | Hoàn tất đơn hàng và nhận lượt chơi game | Đơn giao thành công và chương trình có tặng lượt chơi kèm | `nhom-game` |
| `MES-appointment_confirmed` | Xác nhận đặt lịch hẹn | Ngay khi hệ thống ghi nhận thông tin đặt lịch | `nhom-don-hang` |
| `MES-appointment_reminder` | Nhắc lịch hẹn | Khi nhận được thông tin đặt lịch - nhắc lại thời gian và địa điểm để khách chuẩn bị | `nhom-don-hang` |
| `MES-appointment_late` | Thông báo trễ lịch hẹn | Khi quá giờ hẹn 5–10 phút mà chưa ghi nhận khách đến | `nhom-don-hang` |

### Tin ZNS Tag 2: chăm sóc sau bán (16)

| Thẻ | Mẫu tin | Gửi vào lúc | Nhóm hiển thị |
|---|---|---|---|
| `MES-member_welcome` | Xác nhận và chào mừng thành viên mới | Ngay sau khi khách đăng ký thành viên và được gán mã | `nhom-khach-moi` |
| `MES-points_and_tier_update` | Thông báo điểm thưởng và hạng thành viên | Sau mỗi lần hệ thống cập nhật điểm hoặc xét lại hạng | `nhom-diem` |
| `MES-thank_you_tier_update` | Cảm ơn và cập nhật hạng thành viên | Sau một phiên giao dịch hoặc lần dùng dịch vụ, kèm hạng hiện tại | `nhom-hang` |
| `MES-member_tier_benefits` | Thông báo quyền lợi thành viên Member | Khi điểm hoặc hạng thay đổi - liệt kê quyền lợi của hạng cơ bản | `nhom-hang` |
| `MES-silver_tier_benefits` | Thông báo quyền lợi thành viên Silver | Ngay khi khách đủ điều kiện lên hạng Silver | `nhom-hang` |
| `MES-birthday_gift` | Chúc mừng sinh nhật kèm quà tặng | Đúng ngày hoặc trước sinh nhật 1–2 ngày, kèm mã ưu đãi cá nhân hoá | `nhom-sinh-nhat` |
| `MES-birthday_month` | Tri ân sinh nhật khách hàng trong tháng | Gửi cho cả nhóm khách có sinh nhật trong tháng hiện tại | `nhom-sinh-nhat` |
| `MES-review_request` | Mời đánh giá sau mua hàng | Sau khi đơn được giao thành công | `nhom-cham-soc` |
| `MES-review_reminder` | Nhắc đánh giá sau mua hàng | Đơn đã hoàn thành, không khiếu nại, mà khách vẫn chưa để lại đánh giá | `nhom-cham-soc` |
| `MES-review_thank_you` | Cảm ơn đánh giá đơn hàng | Sau khi hệ thống ghi nhận đánh giá, kèm điểm và hạng hiện tại | `nhom-cham-soc` |
| `MES-review_thank_you_offer` | Cảm ơn đánh giá kèm ưu đãi | Như trên nhưng tặng thêm ưu đãi tri ân | `nhom-cham-soc` |
| `MES-survey_offer_50` | Khảo sát dịch vụ nhận ưu đãi 50% | 1–2 ngày sau khi giao hàng - đổi khảo sát lấy ưu đãi | `nhom-cham-soc` |
| `MES-post_purchase_offer` | Thông báo ưu đãi sau mua hàng | Ngay sau khi khách mua thành công, kèm ưu đãi cho lần sau | `nhom-uu-dai` |
| `MES-program_registration_confirmed` | Thông báo xác nhận tham gia chương trình | Ngay sau khi khách đăng ký chương trình khuyến mãi hoặc sự kiện | `nhom-uu-dai` |
| `MES-support_channel_change` | Thông báo thay đổi kênh CSKH | Khi chuyển kênh chăm sóc từ SMS hoặc điện thoại sang Zalo OA | `nhom-cham-soc` |
| `MES-support_channel_change_v2` | Thông báo đổi kênh CSKH (ver 2) | Bản thứ hai, dùng khi cần thông báo rộng và nhấn mạnh giữ nguyên khung giờ hỗ trợ | `nhom-cham-soc` |
