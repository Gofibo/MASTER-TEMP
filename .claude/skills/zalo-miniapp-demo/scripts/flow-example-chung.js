// Flow test App Mô Phỏng Chung (bản bán lẻ: Guest / Thành viên, 4 icon Ưu đãi · Flash Sales · Tin tức · Tài khoản)
log('roles:', qa('.role').map(b => b.dataset.role).join(','), '| tabs:', qa('.tabbar button span:not(.dot)').map(b => b.textContent).join('/'));
log('chips:', qa('.rnav').map(n => n.previousElementSibling.dataset.role + '=[' + [...n.querySelectorAll('button')].map(b => b.textContent).join(', ') + ']').join('  '));
log('shortcuts:', qa('.shortcuts button').map(b => b.textContent).join(' / '), '| tin tức trang chủ:', qa('.ngrid.hm .nc').length);
// ---- Guest → đăng ký thành viên (không có form đại lý) ----
c('[data-role="guest"]'); c('[data-act="oaFollow"]'); log('guest', st());
c('[data-plus="1"]'); log('guest bấm + giỏ → sheet', S.sheet);
c('[data-act="regYes"]'); log('cho phép → role', S.role, 'sheet', S.sheet, 'screen', S.screen, 'form đại lý? ' + !!V.agentForm);
// ---- Guest bấm Ưu đãi: OA → xin quyền → vào thẳng Ưu đãi ----
c('[data-role="guest"]'); c('[data-act="oaLater"]'); c('[data-tab="offers"]'); log('guest bấm tab Ưu đãi → sheet', S.sheet, 'screen', S.screen);
c('[data-act="oaFollow"]'); log('quan tâm OA → sheet', S.sheet);
c('[data-act="regYes"]'); log('cho phép → role', S.role, 'screen', S.screen, 'vc=' + qa('.vc').length);
S.screen = 'home'; S.stack = []; draw();
c('[data-role="guest"]'); c('[data-act="oaLater"]'); c('.shortcuts [data-go="offers"]'); log('guest bấm icon Ưu đãi → sheet', S.sheet);
c('[data-act="oaLater"]'); log('Để sau → sheet', S.sheet, '(tiếp tục xin quyền)');
c('[data-act="regNo"]'); log('từ chối → role', S.role, 'afterReg', S.afterReg);
// ---- Thành viên: trang chủ 4 icon, Flash Sales ----
c('[data-role="retail"]'); log('home header:', (q('.hrow .hi small') || {}).textContent);
log('shortcuts:', qa('.shortcuts button').map(b => b.textContent).join(' / '));
c('.shortcuts [data-go="flash"]'); log('flash', st(), 'rows=' + qa('.fsr').length, 'cd=' + (q('[data-cd]') || {}).textContent, 'bars=' + qa('.fsbar').length, 'hot=' + qa('.fsbar span').map(b => b.textContent).join('|'));
c('.fsr .buy'); log('Mua ngay (flash) → sheet', S.sheet, 'giá sheet=' + (q('.sh-prod .price') || {}).textContent);
c('[data-act="sconfirm"]'); log('giỏ', JSON.stringify(S.cart));
S.sheet = 'cartList'; draw(); log('giỏ tổng=' + (q('.cl-foot .tt b') || {}).textContent, 'giá dòng=' + (q('.cli .r') || {}).textContent.slice(0, 20));
c('[data-act="checkout"]'); log('checkout', st(), 'ship=' + (qa('.sum .row span:last-child')[2] || {}).textContent);
c('[data-act="vsheet"]'); log('voucher cards', qa('.vc').length);
c('[data-apply="m300"]'); log('áp GIAM50K → applied', S.applied);
c('[data-act="psheet"]'); c('[data-pay="cod"]'); c('[data-act="place"]'); log('đặt hàng', st(), 'orders=' + S.orders.length, 'total=' + (S.orders[0] || {}).total);
// ---- Chi tiết, tin tức, tài khoản, tin nhắn ----
S.screen = 'home'; S.stack = []; draw();
c('.pc'); log('chi tiết', st(), 'tag flash=' + !!q('.t-fs'), 'có bảng giá đại lý? ' + !!q('.tiers'));
S.screen = 'home'; S.stack = []; draw();
c('.shortcuts [data-go="news"]'); log('icon Tin tức', st(), 'cards=' + qa('.nc').length);
S.screen = 'home'; S.stack = []; draw();
c('.shortcuts [data-tab="account"]'); log('icon Tài khoản', st(), 'rows=' + qa('.mrow .lb').map(b => b.textContent).join('|'));
for (const k of ['order', 'pay', 'ship', 'thanks', 'voucher']) { c('[data-nav="retail:msg-' + k + '"]'); log('msg-' + k, st(), 'cards=' + qa('.ztc').length, 'đại lý? ' + /đại lý/.test((q('#msgchat') || {}).textContent || '')); }
log('admin:', JSON.stringify((q('#admin') || {}).innerHTML));
