'use strict';
const fs = require('node:fs');
const path = require('node:path');

const base = __dirname;
function validate(config) {
  if (!config || typeof config !== 'object') throw new Error('Cần một cấu hình JSON.');
  if (!config.brand?.name?.trim()) throw new Error('Thiếu brand.name.');
  for (const color of ['primary', 'accent']) {
    if (!/^#[0-9a-fA-F]{6}$/.test(config.brand[color])) throw new Error(`brand.${color} phải là mã màu #RRGGBB.`);
  }
  const allowed = ['home','products','cart','member','rewards','wallet'];
  if (!Array.isArray(config.modules) || config.modules.some(id => !allowed.includes(id))) throw new Error('modules có mã tính năng không hợp lệ.');
  if (!config.modules.length && !config.customPages?.length) throw new Error('Cần ít nhất một nhóm tính năng hoặc màn hình tùy biến.');
  if (config.modules.includes('cart') && !config.modules.includes('products')) throw new Error('Giỏ hàng cần Sản phẩm.');
  if (config.modules.includes('wallet') && !config.modules.includes('rewards')) throw new Error('Ví ưu đãi cần Đổi ưu đãi.');
  if (!Array.isArray(config.products) || (config.modules.includes('products') && !config.products.length)) throw new Error('Cần ít nhất một sản phẩm khi bật danh mục.');
  if (!Array.isArray(config.rewards) || (config.modules.includes('rewards') && !config.rewards.length)) throw new Error('Cần ít nhất một ưu đãi khi bật đổi điểm.');
  if (!Array.isArray(config.customPages) || config.customPages.some(page => !page.name?.trim() || !page.title?.trim())) throw new Error('Màn hình tùy biến cần tên và tiêu đề.');
  for (const product of config.products) {
    if (!product.name?.trim() || !Number.isFinite(product.price) || product.price < 0) throw new Error('Sản phẩm cần tên và giá không âm.');
  }
  for (const reward of config.rewards) {
    if (!reward.name?.trim() || !Number.isInteger(reward.points) || reward.points < 1) throw new Error('Ưu đãi cần tên và số điểm dương.');
  }
  if (!Number.isInteger(config.customer?.startingPoints) || config.customer.startingPoints < 0) throw new Error('startingPoints phải là số nguyên không âm.');
  if (!Number.isInteger(config.visitPoints) || config.visitPoints < 0) throw new Error('visitPoints phải là số nguyên không âm.');
  if (!Number.isFinite(config.purchasePointsPer1000) || config.purchasePointsPer1000 < 0) throw new Error('purchasePointsPer1000 phải không âm.');
  return config;
}
function compile(config) {
  validate(config);
  const template = fs.readFileSync(path.join(base, 'template.html'), 'utf8');
  const style = fs.readFileSync(path.join(base, 'style.css'), 'utf8');
  const runtime = fs.readFileSync(path.join(base, 'runtime.js'), 'utf8');
  const fontBase = path.join(base, '..', 'master', 'assets', 'fonts');
  const fontStyle = [400, 700].map(weight => {
    const data = fs.readFileSync(path.join(fontBase, `be-vietnam-pro-${weight}-vietnamese.woff2`)).toString('base64');
    return `@font-face{font-family:'Be Vietnam Pro';font-style:normal;font-weight:${weight};src:url(data:font/woff2;base64,${data}) format('woff2');font-display:swap}`;
  }).join('');
  const safeJson = JSON.stringify(config).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
  return template.replace('/*__STYLE__*/', fontStyle + style)
    .replace('/*__CONFIG__*/', `window.MINI_APP_CONFIG=${safeJson};`)
    .replace('/*__RUNTIME__*/', runtime);
}
if (require.main === module) {
  try {
    const input = path.resolve(process.argv[2] || path.join(base, 'sample.json'));
    const output = path.resolve(process.argv[3] || path.join(base, 'sample-output.html'));
    fs.writeFileSync(output, compile(JSON.parse(fs.readFileSync(input, 'utf8'))), 'utf8');
    process.stdout.write(`Đã tạo ${output}\n`);
  } catch (error) { process.stderr.write(`${error.message}\n`); process.exitCode = 1; }
}
module.exports = { compile, validate };
