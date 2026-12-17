const { esc, act } = SAB.ui;
const ID = 'booking';
const { hours, daysAhead, closedDays = [] } = SAB.data(ID);

// ---- Ngày và giờ, luôn tính từ lúc đang xem ----
const two = (value) => String(value).padStart(2, '0');
const minutesOf = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const keyOf = (date) => `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
const dayName = (key) => { const [year, month, day] = key.split('-').map(Number); return ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'][new Date(year, month - 1, day).getDay()]; };
const dayText = (key) => key.split('-').reverse().join('/');
function times(day) {
  const now = new Date(), passed = keyOf(now) === day ? now.getHours() * 60 + now.getMinutes() : -1, list = [];
  for (let at = minutesOf(hours.open); at < minutesOf(hours.close); at += hours.every) if (at > passed) list.push(`${two(Math.floor(at / 60))}:${two(at % 60)}`);
  return list;
}
function days() {
  const now = new Date(), list = [];
  for (let index = 0; list.length < daysAhead; index++) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + index);
    if (!closedDays.includes(date.getDay()) && times(keyOf(date)).length) list.push(keyOf(date));
  }
  return list;
}
// Khách chưa đặt lịch nào thì tin Zalo dùng một lịch mẫu.
const latest = () => { if (SAB.shared.bookings[0]) return SAB.shared.bookings[0]; const [day] = days(); return { id: 'LH1000', day, time: times(day)[0], note: '' }; };

// Nội dung xác nhận, dùng cho cả tin Zalo OA và bảng xác nhận trong app.
function confirmation() {
  const item = latest(), { address } = SAB.client.contact || {};
  return { title: 'Xác nhận lịch hẹn',
    lines: [`Xin chào <b>${esc((SAB.shared.member || SAB.client.member).name)}</b>,`, `${esc(SAB.client.brand.name)} xác nhận lịch hẹn của bạn vào <b>${item.time}, ${dayName(item.day)} ngày ${dayText(item.day)}</b>. Hẹn gặp bạn!`],
    fields: [['Mã lịch hẹn', item.id], ['Ngày', dayText(item.day)], ['Giờ', item.time], ...(address ? [['Địa chỉ', address]] : []), ...(item.note ? [['Ghi chú', item.note]] : [])],
    pay: SAB.can('store.pay') ? [{ label: 'Giả lập: khách đến và thanh toán', action: 'do:store.pay' }] : [] };
}

// about: món khách đang xem, điền sẵn vào ghi chú.
function start(about) {
  if (SAB.needMember('booking:open', about)) return;
  if (about) SAB.form['booking.note'] = about;
  SAB.root('booking');
}

SAB.feature(ID, {
  initial: () => ({ day: null, time: null }),
  slots: {
    'home.shortcut': () => ({ icon: 'clock', label: 'Đặt lịch', action: 'booking:open', order: 15 }),
    tab: () => ({ icon: 'clock', label: 'Đặt lịch', screen: 'booking', action: 'booking:open' }),
    // App không bán hàng thì trang chi tiết có thêm nút Đặt lịch.
    'product.action': (product) => SAB.can('buy.now') ? null : { html: `<button type="button" class="bo" ${act('booking:open', product.name)}>Đặt lịch</button>` },
    'oa.menu': () => ({ label: 'Đặt lịch', action: 'booking:open' }),
    'oa.message': () => ({ list: [{ id: 'booking', view() {
      const { pay, ...view } = confirmation();
      return { ...view, time: 'Vừa xong', buttons: [{ label: 'Truy cập Mini App', action: 'core:home' }, ...pay] };
    } }] })
  },
  handles: { 'booking.start': (payload) => start(payload?.about) },
  open: { booking: () => start(), 'msg-booking': () => SAB.do('oa.show', 'booking') },
  screens: {
    booking() {
      const my = SAB.my(ID), list = days(), day = list.includes(my.day) ? my.day : list[0];
      return { title: 'Đặt lịch', footer: `<button type="button" class="bigbtn" id="booking-send" ${act('booking:submit', day)}>Gửi đặt lịch</button>`,
        body: `<section class="bk-box"><h3>Chọn ngày</h3><div class="bk-days">${list.map((item) => `<button type="button" aria-pressed="${item === day}" ${act('booking:day', item)}><small>${dayName(item)}</small><b>${dayText(item).slice(0, 5)}</b></button>`).join('')}</div></section>
        <section class="bk-box"><h3>Chọn giờ</h3><div class="bk-times">${times(day).map((time) => `<button type="button" aria-pressed="${my.time === time}" ${act('booking:time', time)}>${time}</button>`).join('')}</div></section>
        <section class="bk-box"><label><h3>Ghi chú</h3><input data-bind="booking.note" data-enter="booking-send" value="${esc(SAB.form['booking.note'])}" placeholder="Điều cửa hàng cần biết trước"></label></section>` };
    }
  },
  sheets: {
    'booking-done'() {
      const { title, lines, fields, pay } = confirmation();
      return `${SAB.ui.sheetHead(title)}<div class="bk-done">${lines.map((line) => `<p>${line}</p>`).join('')}<dl>${fields.map(([label, value]) => `<dt>${esc(label)}</dt><dd>${esc(value)}</dd>`).join('')}</dl><button type="button" class="bigbtn" ${act('core:home')}>Về Trang chủ</button>${pay.map(({ label, action }) => `<button type="button" class="more" ${act(action)}>${esc(label)}</button>`).join('')}</div>`;
    }
  },
  actions: {
    open: (about) => start(about),
    day(day) { Object.assign(SAB.my(ID), { day, time: null }); },
    time(time) { SAB.my(ID).time = time; },
    submit(day) {
      const my = SAB.my(ID), list = SAB.shared.bookings;
      if (!my.time || !times(day).includes(my.time)) { my.time = null; return SAB.toast('Vui lòng chọn giờ đến'); }
      const booking = { id: `LH${1001 + list.length}`, day, time: my.time, note: String(SAB.form['booking.note'] || '').trim() };
      list.unshift(booking);
      SAB.emit('booking.confirmed', { booking });
      Object.assign(my, { day: null, time: null });
      delete SAB.form['booking.note'];
      // Có Zalo OA thì thấy tin OA gửi tới, không có thì xác nhận ngay trong app.
      if (SAB.can('oa.show')) { SAB.root('home'); SAB.do('oa.show', 'booking'); } else { SAB.root('booking'); SAB.sheet('booking-done'); }
    }
  }
});
