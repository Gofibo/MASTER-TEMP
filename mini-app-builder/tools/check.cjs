'use strict';
// KIỂM TRA GÓI: tự bấm mọi nút trên mọi màn hình, dò lỗi nội dung và dấu vết, rồi hỏi luật nạp của Proposal Builder.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const schema = require('./data-schema.cjs');
function createChecker(engine = require('./build.cjs')) {
  const { context, REPO, CLIENTS, listFeatures, loadFeature, readJson, bundle, sampleClient } = engine;

  const decode = (text) => text.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const attribute = (tag, name) => { const match = tag.match(new RegExp(`\\s${name}="([^"]*)"`)); return match ? decode(match[1]) : undefined; };
  const textOf = (html) => decode(html.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
  const plain = (html) => html.replace(/data-view="\d+"/, '').replace(/data-countdown="\d+">[\d:]+/g, '').replace(/ still"/g, '"');

  function inputsOf(html) {
    const list = [];
    for (const [tag] of html.matchAll(/<input\b[^>]*data-bind="[^>]*>/g)) list.push({ dataset: { bind: attribute(tag, 'data-bind') }, type: attribute(tag, 'type') || 'text', value: attribute(tag, 'value') || '', checked: /\schecked/.test(tag) });
    for (const [, tag, body] of html.matchAll(/<select\b([^>]*data-bind="[^>]*)>([\s\S]*?)<\/select>/g)) list.push({ dataset: { bind: attribute(` ${tag}`, 'data-bind') }, type: 'select', value: decode((body.match(/<option selected>([^<]*)/) || body.match(/<option[^>]*>([^<]*)/) || ['', ''])[1]) });
    return list;
  }

  // Nạp demo.js như trình duyệt, không có trang.
  function load(code) {
    const window = {};
    vm.runInNewContext(code, { window, Date, Math, JSON, console, Intl }, {timeout:1000});
    return window.cnvMiniDemo;
  }

  function crawl(code, limit = 20000) {
    const demo = load(code), errors = new Set(), pages = new Map(), queue = [];
    const tried = new Map(); // Mỗi nút ở mỗi màn hình bấm tối đa vài lần, trong các tình trạng khác nhau.
    let clicks = 0;
    const visit = (id, state, trail) => {
      let html;
      try { html = demo.render(id, state); } catch (error) { errors.add(`Màn hình lỗi sau khi bấm ${trail}: ${error.message}`); return null; }
      const key = plain(html);
      if (pages.has(key)) return key;
      const text = textOf(html);
      if (/\bNaN\b|\bundefined\b|\bnull\b|\[object|Invalid Date/.test(html.replace(/data-value="[^"]*"/g, ''))) errors.add(`Có chữ lỗi (NaN, undefined…) ở ${trail}.`);
      if (/(^|[^\d.,])0đ/.test(text)) errors.add(`Có giá 0đ ở ${trail}.`);
      const body = html.match(/<div class="body"[^>]*>([\s\S]*)/);
      if (state.nav.screen !== 'blank' && (!body || !textOf(body[1]))) errors.add(`Màn hình trống ở ${trail}.`);
      if (/<button\b(?![^>]*data-action)(?![^>]*disabled)/.test(html)) errors.add(`Có nút không gắn việc gì ở ${trail}.`);
      pages.set(key, { html, text, trail, screen: state.nav.screen });
      if (pages.size < limit) queue.push({ id, state, html, trail });
      return key;
    };
    for (const entry of demo.features.flatMap((feature) => [feature, ...feature.subs])) {
      for (const guest of [false, true]) {
        const state = demo.initial();
        if (guest) state.shared.member = null;
        visit(entry.id, state, `${entry.name}${guest ? ' (khách chưa đăng ký)' : ''}`);
      }
    }
    while (queue.length) {
      const { id, state, html, trail } = queue.shift();
      const before = plain(html).replace(/<div class="toast"[\s\S]*?<\/div>/, '');
      const seen = new Set();
      // Có lớp phủ thì chỉ bấm được nút trên lớp phủ, nút phía sau bị che.
      const layer = html.lastIndexOf('<div class="lay'), reachable = layer < 0 ? html : html.slice(layer);
      const { screen, params, sheet, overlay } = state.nav, place = JSON.stringify([screen, params, sheet, overlay, Boolean(state.shared.member)]);
      for (const [, tag, label] of reachable.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
        const action = attribute(` ${tag}`, 'data-action'), value = attribute(` ${tag}`, 'data-value');
        if (!action || /\sdisabled/.test(tag) || seen.has(action + value)) continue;
        seen.add(action + value);
        const spot = `${place}|${action}|${value}`, times = tried.get(spot) || 0;
        if (times >= 4) continue;
        tried.set(spot, times + 1);
        const name = textOf(label) || attribute(` ${tag}`, 'aria-label') || action, step = `${trail} › ${name}`;
        const copy = structuredClone(state), inputs = inputsOf(html);
        const root = { querySelectorAll: (query) => query === '[data-bind]' ? inputs : [] };
        clicks++;
        try { demo.act({ dataset: { action, value }, closest: () => root }, copy); } catch (error) { errors.add(`Bấm bị lỗi: ${step}: ${error.message}`); continue; }
        const key = visit(id, copy, step);
        // Nút đang được chọn, tab đang mở thì bấm lại không đổi gì là đúng.
        if (key && key === before && !/aria-current|aria-pressed="true"/.test(tag)) errors.add(`Bấm mà không có gì xảy ra: ${step}`);
      }
    }
    return { errors: [...errors], pages: [...pages.values()], clicks, features: demo.features, full: pages.size < limit };
  }

  // Chữ riêng của một tính năng đang tắt không được xuất hiện. Nếu chữ đó do chính nội dung khách viết thì chỉ nhắc.
  function leftovers(pages, features, bundle, source) {
    const errors = new Set(), warnings = new Set();
    const on = new Set(bundle.list.map(({ id }) => id));
    const panel = features.flatMap((feature) => [feature, ...feature.subs]).map(({ name, intro, purpose, steps }) => [name, intro, purpose, steps].join(' ')).join(' ');
    const all = `${panel} ${pages.filter(({ screen }) => screen !== 'account' && screen !== 'blank').map(({ text }) => text).join(' ')}`;
    const own = JSON.stringify([source.client, bundle.data]);
    for (const id of listFeatures()) {
      if (on.has(id)) continue;
      const { manifest } = loadFeature(id);
      for (const word of manifest.words || []) if (all.includes(word)) (own.includes(word) ? warnings : errors).add(`Còn chữ "${word}" của tính năng đã tắt: ${manifest.name}.`);
      if (bundle.files.get('demo.js').includes(`SAB.feature('${id}'`)) errors.add(`Gói còn mã của tính năng đã tắt: ${manifest.name}.`);
    }
    // Tên khách khác. Tên chỉ có một từ (ví dụ Hoa) dễ trùng chữ thường gặp nên chỉ nhắc.
    const names = (client) => [client.brand.name, client.brand.shortName].filter((name) => name?.length > 2);
    const clients = CLIENTS;
    const text = ['index.html', 'demo.js', 'client.css'].map((name) => bundle.files.get(name)).join('\n');
    for (const slug of fs.readdirSync(clients)) {
      if (slug === source.slug || !fs.existsSync(path.join(clients, slug, 'client.json'))) continue;
      for (const name of names(readJson(path.join(clients, slug, 'client.json')))) if (!names(source.client).some((mine) => mine.includes(name)) && text.includes(name)) (/^\p{L}+$/u.test(name) ? warnings : errors).add(`Còn sót tên khách khác: ${name}.`);
    }
    return { errors: [...errors], warnings: [...warnings] };
  }

  function checkBundle(bundle, source) {
    const errors = [...bundle.errors], warnings = [...bundle.warnings];
    if (errors.length) return { errors, warnings, clicks: 0, pages: 0 };
    const result = crawl(bundle.files.get('demo.js'));
    errors.push(...result.errors);
    if (!result.full) warnings.push('Quá nhiều màn hình, chưa bấm hết được mọi nhánh.');
    const left = leftovers(result.pages, result.features, bundle, source);
    errors.push(...left.errors); warnings.push(...left.warnings);
    // Đang cần "Liên hệ tư vấn" thay nút mua mà không có nơi nhận.
    const has = (id) => bundle.list.some((feature) => feature.id === id);
    if (has('products') && !has('checkout') && !has('zalo-oa') && !source.client.contact?.hotline) errors.push('Không bán qua app thì cần Zalo OA hoặc số hotline cho nút Liên hệ tư vấn.');
    const { checkPackage } = require(path.join(REPO, 'proposal-builder/import-library.cjs'));
    const list = [...bundle.files].map(([name, content]) => ({ path: name, data: Buffer.from(content).toString('base64') }));
    errors.push(...checkPackage(context, { type: 'MINIAPP', files: list }).errors.map((text) => `Proposal Builder: ${text}`));
    return { errors, warnings, clicks: result.clicks, pages: result.pages.length };
  }

  // Thử một gói tính năng: bật một mình, bật cùng tất cả, có và không có từng tính năng liên quan.
  function checkFeature(feature) {
    const errors = checkManifest(feature), { id, manifest } = feature;
    if (errors.length) return errors;
    const load = (name) => name === id ? feature : loadFeature(name);
    const need = (names) => { const out = new Set(); const add = (name) => { if (out.has(name)) return; out.add(name); (load(name).manifest.requires || []).forEach(add); }; names.forEach(add); return [...out]; };
    const library = listFeatures(), known = (name) => name === id || library.includes(name);
    for (const name of [...manifest.requires || [], ...manifest.uses || []]) if (!known(name)) errors.push(`Cần hoặc dùng tính năng "${name}" nhưng thư viện không có.`);
    if (errors.length) return errors;
    const all = [...new Set([...library, id])].filter((name) => name !== manifest.replaces && load(name).manifest.replaces !== id);
    const without = (gone) => { let list = all; for (let size = -1; size !== list.length;) { size = list.length; list = list.filter((name) => name !== gone && (load(name).manifest.requires || []).every((other) => list.includes(other))); } return list; };
    const sets = [need([id]), all, ...(manifest.uses || []).flatMap((name) => [need([id, name]), without(name)])];
    const seen = new Set();
    for (const set of sets) {
      const key = [...set].sort().join(', ');
      if (seen.has(key)) continue;
      seen.add(key);
      const list = set.map(load), source = sampleClient(list);
      for (const error of checkBundle(bundle(source, list), source).errors) errors.push(`Khi bật ${key}: ${error}`);
    }
    return errors;
  }

  // Tờ khai phải đúng với những gì tính năng thật sự làm.
  function checkManifest(feature) {
    const errors = [], { manifest, js } = feature;
    const samplePath = feature.sampleFile || (fs.existsSync(path.join(feature.folder, 'data.sample.json')) ? path.join(feature.folder, 'data.sample.json') : path.join(feature.folder, 'sample.json'));
    if (!fs.existsSync(samplePath)) return ['Thiếu data.sample.json (hoặc sample.json).'];
    const sampleData = readJson(samplePath);
    if(manifest.dataSchema) {errors.push(...schema.checkSchema(manifest.dataSchema));if(!errors.length) errors.push(...schema.validate(manifest.dataSchema, sampleData));}
    if(errors.length) return errors;
    let real;
    const SAB = { ui: new Proxy({}, { get: () => () => '' }), client: { brand: {}, contact: {} }, data: () => sampleData, option: (_, name) => manifest.options?.[name]?.default, feature: (id, definition) => { real = { id, ...definition }; } };
    try { vm.runInNewContext(js, { SAB, Date, Math, JSON }, {timeout:1000}); } catch (error) { return [`Không chạy được: ${error.message}`]; }
    if (real?.id !== manifest.id) return ['screen.js / feature.js đăng ký sai mã tính năng.'];
    const same = (label, declared = [], actual = {}) => {
      for (const name of Object.keys(actual)) if (!declared.includes(name)) errors.push(`${label} "${name}" chưa khai trong tờ khai.`);
      for (const name of declared) if (!Object.hasOwn(actual, name)) errors.push(`${label} "${name}" có khai mà không có thật.`);
    };
    same('Màn hình', manifest.screens, real.screens);
    same('Chỗ gắn', manifest.slots, real.slots);
    same('Việc nhận', manifest.handles, real.handles);
    same('Sự kiện nghe', manifest.listens, real.listens);
    same('Dữ liệu mở ra', manifest.provides, real.provides);
    for (const [, name] of js.matchAll(/SAB\.emit\('([^']+)'/g)) if (!manifest.emits?.includes(name)) errors.push(`Sự kiện phát "${name}" chưa khai trong tờ khai.`);
    for (const key of ['intro', 'purpose', 'steps']) for (const part of [manifest.panel, ...(manifest.panel?.subs || [])]) if (!part?.[key]) errors.push(`Cột mô tả thiếu "${key}".`);
    if (/\bfetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|\bimport\s*\(|https?:\/\/|\son[a-z]+=|\bdocument\b/.test(js)) errors.push('Có thứ không được dùng: gọi mạng, lưu trình duyệt, on...= hoặc document.');
    for (const [, id] of js.matchAll(/SAB\.my\('([^']+)'\)/g)) if (id !== manifest.id) errors.push(`Mở ngăn riêng của tính năng "${id}".`);
    for (const id of listFeatures()) {
      if (id === manifest.id) continue;
      if (js.includes(`'${id}:`)) errors.push(`Gọi thẳng nút của tính năng "${id}".`);
      const classes = (css) => new Set([...css.matchAll(/\.([a-z][\w-]*-[\w-]+)/gi)].map((match) => match[1]));
      const others = classes(loadFeature(id).css);
      for (const name of classes(feature.css)) if (others.has(name)) errors.push(`Trùng tên kiểu ".${name}" với "${id}".`);
    }
    return errors;
  }

  return { checkBundle, checkManifest, crawl, textOf, checkFeature };
}
module.exports = { ...createChecker(), createChecker };
