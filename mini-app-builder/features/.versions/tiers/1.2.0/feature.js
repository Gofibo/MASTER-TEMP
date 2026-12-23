const { esc, number, icon, act } = SAB.ui;
const ID = 'tiers';
const { tiers, illustrative } = SAB.data(ID);
const points = () => SAB.read('points');
const level = () => tiers.findLastIndex((tier) => points() >= tier.min);

SAB.feature(ID, {
  initial: () => ({ tab: null }),
  slots: {
    'home.shortcut': () => ({ icon: 'star', label: 'Hạng TV', action: 'tiers:open', order: 65 }),
    'points.card': () => ({ label: points() <= 0 ? 'Thành viên' : tiers[level()].name, icon: 'star', action: 'tiers:open' }),
    'points.factor': () => ({ factor: tiers[level()].factor }),
    'checkout.shipping': () => SAB.shared.member && tiers[level()].freeShipping ? { free: true, label: `Quyền lợi hạng ${tiers[level()].name}` } : null,
    'oa.message': () => ({ list: [{ id: 'tier', view() {
      // Khách còn ở hạng đầu thì tin mẫu báo lên hạng kế tiếp.
      const tier = tiers[level()] === tiers[0] ? tiers[1] || tiers[0] : tiers[level()];
      return { title: `Chúc mừng bạn lên hạng ${tier.name}`, time: 'Hôm nay', lines: [`Xin chào <b>${esc((SAB.shared.member || SAB.client.member).name)}</b>,`, `Bạn đã đủ điểm lên hạng <b>${esc(tier.name)}</b> tại ${esc(SAB.client.brand.name)}.`],
        fields: [['Mốc lên hạng', `${number(tier.min)} điểm`], ...tier.benefits.slice(0, 2).map(({ text }) => ['Quyền lợi', text])], buttons: [{ label: 'Xem quyền lợi', action: 'tiers:fromOa' }, { label: 'Truy cập Mini App', action: 'core:home' }] };
    } }] })
  },
  open: { 'msg-tier': () => SAB.do('oa.show', 'tier'), tiers() { SAB.root('account'); if (!SAB.needMember('tiers:open')) { SAB.my(ID).tab = null; SAB.go('tiers'); } } },
  screens: {
    tiers() {
      const at = level(), have = points(), next = tiers[at + 1], tab = SAB.my(ID).tab ?? at, share = next ? (have - tiers[at].min) / (next.min - tiers[at].min) * 100 : 100;
      const tierTitle = have <= 0 ? 'Thành viên' : tiers[at].name;
      return { title: 'Hạng thành viên', body: `<section class="ti-hero"><small>HẠNG THÀNH VIÊN</small><h2>${esc(tierTitle)}</h2>${SAB.client.brand.tagline ? `<em>${esc(SAB.client.brand.tagline)}</em>` : ''}<div class="ti-bar"><i style="width:${share}%"></i></div><p>${number(have)} điểm · ${next ? `còn ${number(next.min - have)} điểm nữa để lên ${esc(next.name)}` : 'bạn đang ở hạng cao nhất'}</p></section>
        <section class="ti-box"><div class="ti-tabs">${tiers.map((tier, index) => `<button type="button" aria-pressed="${index === tab}" ${act('tiers:tab', index)}>${icon('star', 18, 1.6)}${esc(tier.name)}</button>`).join('')}</div>
        ${tiers[tab].benefits.map((benefit) => `<p class="ti-benefit">${icon('check', 18, 2.2)}<span>${esc(benefit.text)}</span></p>`).join('')}<p class="hint">Mốc lên hạng: ${number(tiers[tab].min)} điểm ${illustrative ? SAB.ui.demoTag() : ''}</p></section>` };
    }
  },
  actions: {
    fromOa() { SAB.root('account'); if (SAB.needMember('tiers:open')) return; SAB.my(ID).tab = null; SAB.go('tiers'); },
    open() { if (SAB.needMember('tiers:open')) return; SAB.my(ID).tab = null; SAB.go('tiers'); },
    tab(index) { SAB.my(ID).tab = index; }
  }
});
