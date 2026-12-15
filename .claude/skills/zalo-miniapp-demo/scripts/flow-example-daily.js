// Ví dụ test luồng cho node flow.js <srcDir> flow-example.js — chạy được trên template H2B.
// Mỗi dòng log: hành động + trạng thái sau đó. Sai thì sửa app rồi chạy lại.

log('vai trò + thẻ con:', qa('.rnav').map(n => n.previousElementSibling.dataset.role + '=[' + [...n.querySelectorAll('button')].map(b => b.textContent).join(', ') + ']').join('  '));

// Guest → popup OA → đăng ký thành viên
c('[data-role="guest"]'); log('guest', st(), 'sheet OA:', S.sheet === 'oa');
c('[data-act="oaFollow"]'); log('quan tâm OA', st(), 'oaFollow=' + S.oaFollow);
c('[data-tab="account"]'); c('[data-act="login"]'); log('mở xin quyền', st());
c('[data-act="regYes"]'); log('cho phép', st(), 'header=' + (q('.hi b') || {}).textContent);

// Khách lẻ: thêm giỏ → popup không nhấp nháy khi bấm +
c('[data-tab="list"]'); c('[data-plus="2"]'); c('[data-sq="1"]');
log('+1 trong popup', 'sq=' + S.sq, 'still=' + q('.lay').classList.contains('still'));
c('[data-act="sconfirm"]'); log('đã thêm giỏ', 'cart=' + JSON.stringify(S.cart));

// Thẻ điều hướng ở panel trái
for (const k of ['retail:offers', 'retail:pay', 'ctv:mem', 'agent:policy']) { c(`[data-nav="${k}"]`); log(k, st()); }

// Mẫu tin nhắn OA và nút bên trong
c('[data-nav="agent:msg-ship"]'); log('tin giao hàng', st(), 'số thẻ tin=' + qa('.ztc').length);
c('[data-nav="agent:msg-order"]'); c('.ztc [data-mb^="orders:"]'); log('xem chi tiết đơn', st(), 'ordTab=' + S.ordTab);
c('[data-nav="retail:msg-voucher"]'); c('[data-mb="vmine"]'); log('xem mã ưu đãi', st(), 'offerTab=' + S.offerTab);

// Liên hệ → chat OA → gửi tin
c('[data-back]'); c('[data-go="contact"]'); q('#oain').value = 'Xin chào'; c('[data-act="oaSend"]');
log('chat OA', st(), 'tin=' + S.oaMsgs.length);
