#!/usr/bin/env node
// Chuyển library/pricing/price-items.json (bảng phẳng) thành module giá cho Quote Builder.
// Mỗi dòng year1/renewal hoặc month1/month2plus của CÙNG một sản phẩm được gộp lại thành
// một module mang theo nhiều mức giá (prices: { year1, renewal, ... }), giống cách báo giá
// thật trình bày "Năm đầu / Gia hạn" là hai cột của một dòng (xem BÁO GIÁ CNVCDP - KHÀN
// BLAZER 290926.pdf, khách BISCAFUN). Không tự bịa số liệu, chỉ gộp theo đúng dữ liệu nguồn.
//
// Chạy: node scripts/build-price-modules.mjs
// Đọc: library/pricing/price-items.json
// Ghi: library/pricing/price-modules.json, cập nhật library/module-codes.json

import { readFileSync, writeFileSync } from "node:fs";

import path from "node:path";
import { fileURLToPath } from "node:url";
import workspace from "../proposal-builder/workspace.cjs";
const root = workspace.fromEnvironment(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const SRC = workspace.file(root, "library/pricing/price-items.json");
const OUT = workspace.file(root, "library/pricing/price-modules.json");
const CODES = workspace.file(root, "library/module-codes.json");

const data = JSON.parse(readFileSync(SRC, "utf8"));
const codes = JSON.parse(readFileSync(CODES, "utf8"));

// group (field có sẵn trong price-items.json) -> { type, productGroup }
// type: 1 trong 5 loại đã chốt (core, feature, promo, token, crm)
// productGroup: cùng nhóm thì Quote Builder chỉ cho chọn 1 module / giai đoạn (ROADMAP quyết định 46)
//   để trống nếu không phải quan hệ loại trừ (có thể chọn nhiều cùng lúc)
const GROUP_RULES = {
  "Zalo Mini App + Loyalty & Ecom": { type: "core", productGroup: "miniapp" },
  "CNV CDP Marketing Automation": { type: "core", productGroup: "cdp" },
  "Kết nối API": { type: "feature", productGroup: "api_connect" },
  "CNV Unlimit (đề xuất)": { type: "core", productGroup: "unlimit" },
  "Add-on": { type: "feature", productGroup: null },
  "Gamification": { type: "feature", productGroup: null },
  "Vận hành": { type: "feature", productGroup: "operations", billing: "monthly_roadmap" },
  "Đào tạo, tư vấn, hỗ trợ": { type: "feature", productGroup: null },
};

// Ngoại lệ theo id: ghi đè GROUP_RULES cho từng dòng cụ thể
const ID_OVERRIDES = {
  "data.customer_360:cdp_token_topup": { type: "token", productGroup: null },
  "data.customer_360:cdp_ai_credit_topup": { type: "token", productGroup: null },
  "growth.affiliate:starter": { productGroup: "affiliate" },
  "growth.affiliate:pro": { productGroup: "affiliate" },
  "growth.affiliate:enterprise": { productGroup: "affiliate" },
  "growth.affiliate:unlimited": { productGroup: "affiliate" },
  "platform.staff_app:included": { productGroup: "staff_app_base" },
  "platform.staff_app:standalone": { productGroup: "staff_app_base" },
};

// Hậu tố chu kỳ cần gộp vào cùng một module: strip khỏi id để lấy baseId,
// phần hậu tố thành key trong "prices". id dùng cả "_" và ":" làm dấu nối trước hậu tố
// (vd "...:renewal", "...segment_realtime_renewal") nên khớp theo thứ tự dài -> ngắn.
const CYCLE_KEYWORDS = ["year1", "renewal", "month1", "month2plus", "3m", "6m", "year"];
const CYCLE_SUFFIX_RE = new RegExp(`[:_](${CYCLE_KEYWORDS.join("|")})$`);

function splitCycle(id) {
  const m = id.match(CYCLE_SUFFIX_RE);
  if (!m) return { baseId: id, cycleKey: "default" };
  const keyword = m[1];
  const cycleKey = keyword === "3m" ? "cycle_3m" : keyword === "6m" ? "cycle_6m" : keyword;
  return { baseId: id.slice(0, -m[0].length), cycleKey };
}

// Gamification chỉ tính theo năm — bỏ hẳn biến thể 3 tháng/6 tháng, không đưa vào module
const DROP_CYCLES_BY_GROUP = { Gamification: new Set(["cycle_3m", "cycle_6m"]) };

// Slot thêm (OA thứ 2, Mini App thứ 2 trở đi): không làm module trong thư viện — luôn ghi là
// dòng giá tự do (tên/giá người soạn tự viết), vì đây là hàng cộng thêm, không phải lựa chọn gói
const EXCLUDE_BASE_IDS = new Set([
  "platform.extra_slots:oa_second",
  "platform.extra_slots:oa_second_lifetime",
  "platform.extra_slots:miniapp_second",
]);

const groups = new Map(); // baseId -> { ...meta, prices: {cycleKey: item} }

for (const item of data.items) {
  const { baseId, cycleKey } = splitCycle(item.id);
  if (EXCLUDE_BASE_IDS.has(baseId)) continue;
  if (DROP_CYCLES_BY_GROUP[item.group]?.has(cycleKey)) continue;
  if (!groups.has(baseId)) {
    groups.set(baseId, { baseId, group: item.group, name: item.name, prices: {} });
  }
  const g = groups.get(baseId);
  g.prices[cycleKey] = {
    price: item.price,
    unit: item.unit,
    cycle: item.cycle,
    confirm: item.confirm,
    note: item.note || null,
    source: item.source,
    originalId: item.id,
    originalName: item.name,
  };
  // Tên module: ưu tiên bản year1/base ngắn gọn nhất (bỏ "(năm đầu)", "(gia hạn)"... ở cuối)
  if (cycleKey === "default" || cycleKey === "year1" || cycleKey === "year" || cycleKey === "month1") {
    g.name = item.name
      .replace(/[,，]?\s*\(?\s*(năm đầu|gia hạn.*|từ năm 2.*|tháng đầu|từ tháng 2.*)\)?\s*$/i, "")
      .replace(/\(\s*$/, "")
      .trim();
  }
}

const modules = [];
for (const g of groups.values()) {
  const rule = GROUP_RULES[g.group] || { type: "feature", productGroup: null };
  const override = ID_OVERRIDES[g.baseId] || {};
  const type = override.type || rule.type;
  const productGroup = override.productGroup !== undefined ? override.productGroup : rule.productGroup;
  modules.push({
    sourceId: g.baseId,
    name: g.name,
    type,
    productGroup,
    billing: rule.billing || null,
    group: g.group,
    prices: g.prices,
  });
}

// Cấp mã PRICE-<LOẠI>-<số>, số chạy riêng từng loại, nối tiếp library/module-codes.json
const TYPE_PREFIX = { core: "PRICE-CORE", feature: "PRICE-FEAT", promo: "PRICE-PROMO", token: "PRICE-TOKEN", crm: "PRICE-CRM" };
for (const prefix of Object.values(TYPE_PREFIX)) {
  if (!(prefix in codes)) codes[prefix] = 0;
}
// Thứ tự cấp mã ổn định: theo group rồi theo sourceId, để lần chạy sau (nếu thêm dòng mới) không đổi mã dòng cũ
modules.sort((a, b) => (a.group + a.sourceId).localeCompare(b.group + b.sourceId, "vi"));
for (const m of modules) {
  const prefix = TYPE_PREFIX[m.type];
  codes[prefix] += 1;
  m.id = `${prefix}-${String(codes[prefix]).padStart(3, "0")}`;
}

// Module khuyến mãi (type: promo) từ "gift" — giữ cả gói chung (monthly) và áp vào mã riêng
if (data.gift) {
  codes["PRICE-PROMO"] += 1;
  modules.push({
    id: `PRICE-PROMO-${String(codes["PRICE-PROMO"]).padStart(3, "0")}`,
    sourceId: "gift:monthly_bundle",
    name: data.gift.title,
    type: "promo",
    productGroup: null,
    group: "Ưu đãi tháng (mặc định)",
    isMonthlyGiftBundle: true,
    prices: { default: { price: data.gift.total, unit: "gói", cycle: "promo", confirm: false, note: data.gift.note, source: data.gift.source } },
    giftItems: data.gift.items,
  });
}

const out = {
  _meta: {
    generatedBy: "scripts/build-price-modules.mjs",
    generatedFrom: SRC,
    generatedAt: new Date().toISOString().slice(0, 10),
    note: "Module giá cho Quote Builder (docs/specs/quote-builder-spec.md). Mỗi module gộp các dòng year1/renewal hoặc month1/month2plus của cùng sản phẩm vào field 'prices' (nhiều mức giá, một module), khớp cách trình bày 'Năm đầu / Gia hạn' trên báo giá thật. 'productGroup' khác null nghĩa là trong một giai đoạn chỉ chọn được 1 module của nhóm đó (ROADMAP quyết định 46). Sinh tự động, không sửa tay file này — sửa price-items.json rồi chạy lại script.",
    openItems: [
      "Gamification: chỉ giữ giá theo NĂM (quyết định 2026-12-17), đã bỏ hẳn biến thể 3 tháng/6 tháng khỏi price-items.json khi build — không hiện trong module. setup/design_content/extra_plays không nhóm, cộng thêm tự do.",
      "Vận hành (billing: 'monthly_roadmap', quyết định 2026-12-17): KHÔNG ghép như module thường vào giai đoạn. Đây là khối riêng trong Quote Builder — chọn 1 cấp (productGroup 'operations'), nhập số tháng triển khai, tự tính tổng = giá tháng đầu + (số tháng - 1) × giá từ tháng 2, rồi CỘNG DỒN số đó vào tổng cộng chung (không phải chọn 1 trong 2 dòng giá, là công thức theo lộ trình tháng).",
      "platform.staff_app: included/standalone gộp productGroup 'staff_app_base' (chọn 1), nhưng extra_account (tài khoản thêm) không nhóm — là dòng cộng thêm theo số lượng, không phải lựa chọn cấp.",
      "Slot thêm (OA thứ 2, Mini App thứ 2 trở đi, quyết định 2026-12-17): KHÔNG làm module trong thư viện nữa — luôn là dòng giá tự do, tên và giá người soạn tự viết khi gặp khách cần. Vẫn còn trong price-items.json để tham khảo, chỉ không sinh module.",
    ],
  },
  modules,
};

writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n", "utf8");
writeFileSync(CODES, JSON.stringify(codes, null, 2) + "\n", "utf8");
console.log(`Đã ghi ${modules.length} module vào ${OUT}`);
