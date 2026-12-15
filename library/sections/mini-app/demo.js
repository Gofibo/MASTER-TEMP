/* Replace this simulation adapter to use a different customer's screens. */
(() => {
  const features = [
    { id:'home', icon:'home', name:'Thẻ thành viên', short:'Thẻ', intro:'Trang chủ tập hợp thẻ, số điểm hiện có và lối vào các tiện ích của hội viên.', purpose:'Cho hội viên thấy ngay số điểm và lối vào từng tiện ích.', steps:'Mở một tiện ích ngay trên thẻ hoặc dùng thanh điều hướng ở đáy điện thoại.' },
    { id:'points', icon:'points', name:'Tích điểm', short:'Điểm', intro:'Theo dõi số dư điểm của hội viên sau một lượt ghé tiệm giả lập.', purpose:'Giúp hội viên thấy điểm tăng sau mỗi lượt ghé.', steps:'Nhấn “Ghi nhận lượt ghé” để cộng 20 điểm mẫu. Số dư trên thẻ và màn hình đổi quà cùng cập nhật.' },
    { id:'rewards', icon:'gift', name:'Đổi quà', short:'Quà', intro:'Thành viên có thể dùng điểm để đổi một phiếu quà tặng và lưu phiếu vào ví.', purpose:'Cho hội viên một lý do cụ thể để dùng số điểm đã có.', steps:'Chọn đổi một tách trà với 60 điểm mẫu, sau đó mở ví để xem phiếu vừa nhận.' },
    { id:'wallet', icon:'wallet', name:'Ví ưu đãi', short:'Ví', intro:'Ví ghi lại từng phiếu đã đổi và trạng thái sử dụng của phiếu trong phiên mô phỏng.', purpose:'Giữ mọi phiếu ở một nơi và cho biết phiếu nào còn dùng được.', steps:'Chọn “Dùng phiếu” trên một phiếu còn hiệu lực. Trạng thái phiếu sẽ đổi sang “Đã sử dụng”.' }
  ];
  const paths = {
  "home": "<path d=\"m3 10 9-7 9 7v10h-7v-6h-4v6H3z\"/>",
  "points": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m12 6 1.6 3.5 3.8.5-2.8 2.7.7 3.8-3.3-1.8-3.3 1.8.7-3.8L6.6 10l3.8-.5z\"/>",
  "gift": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\"/><path d=\"M5 12v8h14v-8M12 8v12\"/><path d=\"M12 8C7 8 5 6 6.5 4.2S11 4 12 8c1-4 4-5.6 5.5-3.8S17 8 12 8Z\"/>",
  "wallet": "<path d=\"M3 7V5l14-2v4M3 7h17v13H3zM20 11h-6v5h6\"/>"
};
  const icon = (name) => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">'+paths[name]+'</svg>';
  const initial = () => ({ points:120, visits:0, vouchers:[], message:'' });
  const card = (state) => '<div class="member-card"><small>MỘC / HỘI VIÊN</small><strong>'+state.points+' <span>điểm</span></strong><p>Thẻ mẫu · MOC 0120</p></div>';
  const go = (id, label, symbol) => '<button type="button" class="app-row" data-go="'+id+'">'+icon(symbol)+label+'</button>';
  function render(id, state) {
    switch (id) {
      case 'home':
        return '<h3>Xin chào, An!</h3>'+card(state)+'<h4>Tiện ích hội viên</h4>'+go('points','Ghi nhận lượt ghé','points')+go('rewards','Đổi quà từ điểm','gift')+go('wallet','Mở ví ưu đãi','wallet');
      case 'points':
        return '<h3>Điểm của tôi</h3>'+card(state)+'<h4>Lượt ghé mô phỏng</h4><p>Mỗi lượt ghé cộng 20 điểm vào thẻ. Đã ghi nhận '+state.visits+' lượt trong phiên.</p><button type="button" class="app-action" data-action="earn">Ghi nhận lượt ghé · +20</button>'+go('rewards','Xem quà có thể đổi','gift');
      case 'rewards':
        return '<h3>Quà từ Mộc</h3><div class="ticket"><small>Quà hội viên</small><b>Một tách trà</b><p>60 điểm / phiếu</p></div><p>Số dư hiện tại <b>'+state.points+' điểm</b>.</p><button class="app-action" type="button" data-action="redeem" '+(state.points<60?'disabled':'')+'>'+(state.points<60?'Chưa đủ 60 điểm':'Đổi 60 điểm lấy quà')+'</button>'+go('wallet','Xem ví ưu đãi','wallet');
      case 'wallet':
        return '<h3>Ví ưu đãi</h3>'+(state.vouchers.length ? state.vouchers.map((used,i)=>'<article class="ticket"><small>Phiếu mẫu '+(i+1)+'</small><b>Một tách trà</b><p>'+(used?'Đã sử dụng':'Có thể sử dụng')+'</p>'+(used?'':'<button type="button" class="app-action alt" data-use="'+i+'">Dùng phiếu</button>')+'</article>').join('') : '<p>Ví của bạn chưa có phiếu. Dùng điểm trên thẻ để đổi món quà đầu tiên.</p>')+go('rewards','Chọn quà','gift');
    }
  }
  function act(button, state) {
    if (button.dataset.action === 'earn') {
      state.visits++; state.points += 20; state.message = 'Đã cộng 20 điểm vào thẻ.';
    } else if (button.dataset.action === 'redeem' && state.points >= 60) {
      state.points -= 60; state.vouchers.push(false); state.message = 'Đã thêm một phiếu trà vào ví.';
    } else if (button.hasAttribute('data-use')) {
      const i = Number(button.dataset.use);
      if (state.vouchers[i] === false) { state.vouchers[i] = true; state.message = 'Đã dùng phiếu trà mẫu.'; }
    }
  }
  window.cnvMiniDemo = { features, icon, initial, render, act };
})();
