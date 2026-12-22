const { esc, number, money, icon, act } = SAB.ui;
const ID = 'news';
const { categories, articles, illustrative } = SAB.data(ID);
const picture = (article) => article.image ? `<img src="${esc(article.image)}" alt="">` : icon('news', 34, 1.2);
const meta = (article) => `<small><span>${esc(article.date)}</span>${article.views == null ? '' : `<span>${icon('eye', 14)} ${number(article.views)}</span>`}</small>`;
const card = (article) => `<button type="button" class="ne-card" ${act('news:read', article.id)}><span class="im">${picture(article)}</span><b>${esc(article.title)}</b>${meta(article)}</button>`;

SAB.feature(ID, {
  initial: () => ({ category: 0 }),
  slots: {
    tab: () => ({ icon: 'news', label: 'Tin tức', screen: 'news', action: 'news:open' }),
    'home.shortcut': () => ({ icon: 'news', label: 'Tin tức', action: 'news:open', order: 40 }),
    'home.block': () => ({ order: 40, html: `<div class="sec"><b>Tin tức mới nhất</b><button type="button" ${act('news:open')}>Xem tất cả ${icon('chev', 12, 2)}</button></div><div class="ne-grid home">${articles.slice(0, 2).map(card).join('')}</div>` }),
    // Một bài lớn ở trên, tối đa bốn bài tiếp theo bên dưới.
    'oa.message': () => ({ list: [{ id: 'news', view() {
      const [first, ...more] = articles, opening = String(first.body[0]?.text || first.body[0] || '');
      return { title: first.title, time: 'Hôm nay', lines: [esc(opening.length > 140 ? `${opening.slice(0, 140).replace(/\s+\S*$/, '')}…` : opening)], cover: { html: picture(first), action: 'news:fromOa', value: first.id },
        items: more.slice(0, 4).map((article) => ({ html: picture(article), title: article.title, action: 'news:fromOa', value: article.id })) };
    } }] })
  },
  open: { 'msg-news': () => SAB.do('oa.show', 'news') },
  screens: {
    news() {
      const { category } = SAB.my(ID), list = articles.filter((article) => !category || article.category === categories[category - 1]);
      return { title: 'Tin tức', body: `<div class="ne-tabs">${['Tất cả', ...categories].map((name, index) => `<button type="button" aria-pressed="${index === category}" ${act('news:category', index)}>${esc(name)}</button>`).join('')}</div>${list.length ? `<div class="ne-grid">${list.map(card).join('')}</div>` : SAB.ui.empty({ icon: 'news', title: 'Chưa có bài viết', text: 'Mục này sẽ có bài mới sớm.' })}` };
    },
    article({ id }) {
      const article = articles.find((item) => item.id === id), product = article.product && SAB.read('product', article.product), price = product && SAB.read('productPrice', product.id);
      return { title: 'Tin tức', body: `<article class="ne-read"><div class="im">${picture(article)}</div><div class="tx"><em>${esc(article.category)}</em><h1>${esc(article.title)}</h1>${meta(article)}${article.body.map((part) => `<p>${esc(part.text || part)}</p>`).join('')}${illustrative ? SAB.ui.demoTag() : ''}</div>
        ${product ? `<button type="button" class="ne-item" ${act('do:product.open', product.id)}><span class="th">${SAB.read('productPhoto', product.id)}</span><span class="m"><small>Có trong bài</small><b>${esc(product.name)}</b>${price == null ? 'Giá liên hệ' : money(price)}</span>${SAB.ui.chevron()}</button>` : ''}</article>` };
    }
  },
  actions: {
    open: () => SAB.root('news'),
    category(index) { SAB.my(ID).category = index; },
    fromOa(id) { SAB.root('news'); SAB.go('article', { id }); },
    read: (id) => SAB.go('article', { id })
  }
});
