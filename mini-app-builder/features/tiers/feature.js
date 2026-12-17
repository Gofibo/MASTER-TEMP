const { esc, number, icon, act } = SAB.ui;
const ID = 'tiers';
const { tiers, illustrative } = SAB.data(ID);
const points = () => SAB.read('points');
const level = () => tiers.findLastIndex((tier) => points() >= tier.min);

SAB.feature(ID, {
  initial: () => ({ tab: null }),
  slots: {
    'points.card': () => ({ label: tiers[level()].name, icon: 'star', action: 'tiers:open' }),
    'points.factor': () => ({ factor: tiers[level()].factor }),
    'checkout.shipping': () => SAB.shared.member && tiers[level()].freeShipping ? { free: true, label: `Quyền lợi hạng ${tiers[level()].name}` } : null
  },
  open: { tiers() { SAB.root('account'); if (!SAB.needMember('tiers:open')) { SAB.my(ID).tab = null; SAB.go('tiers'); } } },
  screens: {
    tiers() {
      const at = level(), have = points(), next = tiers[at + 1], tab = SAB.my(ID).tab ?? at, share = next ? (have - tiers[at].min) / (next.min - tiers[at].min) * 100 : 100;
      return { title: 'Hạng thành viên', body: `<section class="ti-hero"><small>HẠNG THÀNH VIÊN</small><h2>${esc(tiers[at].name)}</h2>${SAB.client.brand.tagline ? `<em>${esc(SAB.client.brand.tagline)}</em>` : ''}<div class="ti-bar"><i style="width:${share}%"></i></div><p>${number(have)} điểm · ${next ? `còn ${number(next.min - have)} điểm nữa để lên ${esc(next.name)}` : 'bạn đang ở hạng cao nhất'}</p></section>
        <section class="ti-box"><div class="ti-tabs">${tiers.map((tier, index) => `<button type="button" aria-pressed="${index === tab}" ${act('tiers:tab', index)}>${icon('star', 18, 1.6)}${esc(tier.name)}</button>`).join('')}</div>
        ${tiers[tab].benefits.map((benefit) => `<p class="ti-benefit">${icon('check', 18, 2.2)}<span>${esc(benefit.text)}</span></p>`).join('')}<p class="hint">Mốc lên hạng: ${number(tiers[tab].min)} điểm ${illustrative ? SAB.ui.demoTag() : ''}</p></section>` };
    }
  },
  actions: {
    open() { if (SAB.needMember('tiers:open')) return; SAB.my(ID).tab = null; SAB.go('tiers'); },
    tab(index) { SAB.my(ID).tab = index; }
  }
});
