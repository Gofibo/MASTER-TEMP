'use strict';
// AI DATA IMPORT ENGINE: nhập dữ liệu sản phẩm, ưu đãi, flash sale, tin tức từ JSON / CSV kèm tự ghép thư mục ảnh.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const workspace = require('./workspace.cjs');
const library = require('./library.cjs');
const { createEngine } = require('../mini-app-builder/tools/build.cjs');

const { fail, readJson, writeJson } = library;

const SUPPORTED_FEATURES = new Set(['products', 'offers', 'flash-sale', 'news']);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_TOTAL_IMAGE_BYTES = 30 * 1024 * 1024;
const MIME_TO_EXT = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/svg+xml': 'svg',
};
const EXT_TO_MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};
const SAMPLE_NOTE = 'đang dùng nội dung mẫu, cần thay bằng nội dung của khách';

const miniPath = (root, ...parts) => workspace.file(root, 'mini-app-builder', ...parts);

function folderOf(root, slug) {
  if (!/^[a-z0-9-]+$/.test(String(slug || ''))) fail('Không tìm thấy hồ sơ khách này.', 404);
  const folder = miniPath(root, 'clients', String(slug));
  if (!fs.existsSync(path.join(folder, 'client.json'))) fail('Không tìm thấy hồ sơ khách này.', 404);
  return folder;
}

function readDataFile(folder, id) {
  const file = path.join(folder, 'data', `${id}.json`);
  return fs.existsSync(file) ? readJson(file) : null;
}

function stripDiacritics(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');
}

function slugify(value, maxLen = 48) {
  return stripDiacritics(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLen)
    .replace(/-+$/, '');
}

function normalizeToken(value) {
  return stripDiacritics(value)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function normalizeCategory(value) {
  return stripDiacritics(value)
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function baseNameOf(filePath) {
  const clean = String(filePath || '').replace(/\\/g, '/').trim();
  const idx = clean.lastIndexOf('/');
  return idx >= 0 ? clean.slice(idx + 1) : clean;
}

function stemOf(fileName) {
  const base = baseNameOf(fileName);
  const dot = base.lastIndexOf('.');
  return dot > 0 ? base.slice(0, dot) : base;
}

function stripBomAndFence(raw) {
  let text = String(raw ?? '').replace(/^\uFEFF/, '').trim();
  const fence = text.match(/^```(?:json|csv)?\s*\n([\s\S]*?)\n?```$/i);
  if (fence) text = fence[1].trim();
  return text;
}

// RFC-4180 CSV parser (zero deps): hỗ trợ BOM, dấu phẩy / chấm phẩy, chuỗi trong ngoặc kép chứa dấu phẩy và xuống dòng.
function detectDelimiter(headerLine) {
  let commas = 0, semis = 0, inQuotes = false;
  for (let i = 0; i < headerLine.length; i += 1) {
    const ch = headerLine[i];
    if (ch === '"') inQuotes = !inQuotes;
    else if (!inQuotes) {
      if (ch === ',') commas += 1;
      else if (ch === ';') semis += 1;
    }
  }
  return semis > commas ? ';' : ',';
}

function parseCsv(rawText) {
  const text = String(rawText ?? '').replace(/^\uFEFF/, '');
  if (!text.trim()) return [];
  const firstNewline = text.search(/\r?\n/);
  const firstLine = firstNewline >= 0 ? text.slice(0, firstNewline) : text;
  const delimiter = detectDelimiter(firstLine);

  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"' && field === '') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(field);
      field = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && text[i + 1] === '\n') i += 1;
      row.push(field);
      if (row.some((cell) => cell.trim() !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length) {
    row.push(field);
    if (row.some((cell) => cell.trim() !== '')) rows.push(row);
  }
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((values) => {
    const record = {};
    for (let c = 0; c < headers.length; c += 1) {
      if (!headers[c]) continue;
      record[headers[c]] = values[c] !== undefined ? values[c].trim() : '';
    }
    return record;
  });
}

function parseMoney(raw) {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : NaN;
  const str = String(raw).trim();
  if (!str) return null;
  const lower = stripDiacritics(str).toLowerCase();
  if (['null', 'none', 'lien he', 'gia lien he', '-'].includes(lower)) return null;
  const cleaned = lower.replace(/(vnd|d|đ|₫|\s)/g, '');
  if (!cleaned) return null;
  // Nhận dạng dấu ngăn cách hàng nghìn kiểu VN (185.000 hoặc 185,000)
  let normalized = cleaned;
  if (/^-?\d{1,3}(\.\d{3})+$/.test(normalized)) normalized = normalized.replace(/\./g, '');
  else if (/^-?\d{1,3}(,\d{3})+$/.test(normalized)) normalized = normalized.replace(/,/g, '');
  else normalized = normalized.replace(/,/g, '.');
  const num = Number(normalized);
  return Number.isFinite(num) ? num : NaN;
}

function parseIntOrNull(raw) {
  if (raw === null || raw === undefined || raw === '') return null;
  if (typeof raw === 'number') return Number.isFinite(raw) ? Math.trunc(raw) : NaN;
  const str = String(raw).trim();
  if (!str || str.toLowerCase() === 'null') return null;
  const num = Number(str.replace(/[.,\s]/g, ''));
  return Number.isFinite(num) ? Math.trunc(num) : NaN;
}

function parseBool(raw, fallback = true) {
  if (raw === undefined || raw === null || raw === '') return fallback;
  if (typeof raw === 'boolean') return raw;
  const norm = stripDiacritics(String(raw)).trim().toLowerCase();
  if (['false', '0', 'no', 'khong', 'n', 'off'].includes(norm)) return false;
  if (['true', '1', 'yes', 'co', 'y', 'on'].includes(norm)) return true;
  return NaN;
}

function parseList(raw) {
  if (Array.isArray(raw)) return raw.map((item) => String(item ?? '').trim()).filter(Boolean);
  if (typeof raw !== 'string') return [];
  const trimmed = raw.trim();
  if (!trimmed) return [];
  if (trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return parsed.map((item) => String(item ?? '').trim()).filter(Boolean);
    } catch { /* fallback to split */ }
  }
  const sep = trimmed.includes('|') ? '|' : trimmed.includes(';') ? ';' : ',';
  return trimmed.split(sep).map((part) => part.trim()).filter(Boolean);
}

function parseAttributes(raw) {
  if (Array.isArray(raw)) {
    return raw
      .filter((item) => item && typeof item === 'object')
      .map((item) => ({ label: String(item.label || '').trim(), value: String(item.value || '').trim() }))
      .filter((item) => item.label && item.value);
  }
  if (typeof raw !== 'string' || !raw.trim()) return [];
  const trimmed = raw.trim();
  if (trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return parseAttributes(parsed);
    } catch { /* fallback */ }
  }
  return trimmed
    .split('|')
    .map((part) => {
      const idx = part.indexOf(':');
      if (idx < 0) return null;
      return { label: part.slice(0, idx).trim(), value: part.slice(idx + 1).trim() };
    })
    .filter((item) => item && item.label && item.value);
}

const HEADER_MAPS = {
  products: {
    id: 'id', ma: 'id', masp: 'id', masanpham: 'id',
    sku: 'sku', masku: 'sku', mahang: 'sku',
    name: 'name', ten: 'name', tensp: 'name', tensanpham: 'name', title: 'name',
    category: 'category', danhmuc: 'category', nhom: 'category', nhomhang: 'category', loai: 'category',
    size: 'size', kichthuoc: 'size', quycach: 'size', dungtich: 'size', khoiluong: 'size',
    price: 'price', gia: 'price', giaban: 'price',
    oldprice: 'oldPrice', giagoc: 'oldPrice', giacu: 'oldPrice', gianiemyet: 'oldPrice',
    stock: 'stock', tonkho: 'stock', soluong: 'stock', kho: 'stock',
    image: 'image', anh: 'image', hinhanh: 'image', tenanh: 'image', fileanh: 'image',
    images: 'images', anhphu: 'images', cacanh: 'images', danhsachanh: 'images', gallery: 'images',
    badge: 'badge', nhan: 'badge', tag: 'badge',
    description: 'description', mota: 'description', chitiet: 'description',
    attributes: 'attributes', thuoctinh: 'attributes', thongso: 'attributes',
  },
  offers: {
    id: 'id',
    code: 'code', ma: 'code', magiamgia: 'code', mavoucher: 'code', mauudai: 'code',
    title: 'title', ten: 'title', tieude: 'title',
    description: 'description', mota: 'description', dieukienmota: 'description',
    type: 'type', loai: 'type', kieugiam: 'type',
    value: 'value', giatri: 'value', mucgiam: 'value',
    maxdiscount: 'maxDiscount', giamtoida: 'maxDiscount', trangiam: 'maxDiscount',
    min: 'min', minorder: 'min', dontoithieu: 'min', toithieu: 'min',
    validdays: 'validDays', songay: 'validDays', handung: 'validDays',
    categories: 'categories', nhomhang: 'categories', danhmuc: 'categories',
    skus: 'skus', masku: 'skus', sanpham: 'skus',
    stackwithflashsale: 'stackWithFlashSale', congdonflashsale: 'stackWithFlashSale', dungchungflashsale: 'stackWithFlashSale',
    condition: 'condition', dieukien: 'condition',
    maxuses: 'maxUses', solandung: 'maxUses',
  },
  'flash-sale': {
    id: 'id', productid: 'id', masp: 'id',
    sku: 'sku', masku: 'sku',
    price: 'price', giaflash: 'price', giagiam: 'price', gia: 'price',
    total: 'total', tong: 'total', tongsuat: 'total', soluong: 'total',
    sold: 'sold', daban: 'sold',
    minutes: 'minutes', sophut: 'minutes', thoiluong: 'minutes',
  },
  news: {
    id: 'id', ma: 'id',
    title: 'title', tieude: 'title', ten: 'title',
    category: 'category', danhmuc: 'category', chuyenmuc: 'category',
    image: 'image', anh: 'image', hinhanh: 'image',
    date: 'date', ngay: 'date', ngaydang: 'date',
    views: 'views', luotxem: 'views',
    product: 'product', sanpham: 'product', sku: 'product',
    body: 'body', noidung: 'body', content: 'body',
  },
};

function mapCsvRecord(featureId, rawRecord) {
  const dict = HEADER_MAPS[featureId] || {};
  const out = {};
  for (const [key, value] of Object.entries(rawRecord)) {
    const token = normalizeToken(key);
    const canonical = Object.hasOwn(dict, token) ? dict[token] : key;
    if (out[canonical] === undefined || out[canonical] === '') out[canonical] = value;
  }
  return out;
}

function inspectImages(rawImages, imageNames) {
  const list = Array.isArray(rawImages)
    ? rawImages
    : Array.isArray(imageNames)
      ? imageNames.map((name) => ({ name: String(name || '') }))
      : [];

  const valid = [];
  const errors = [];
  const warnings = [];
  let totalBytes = 0;

  for (let i = 0; i < list.length; i += 1) {
    const item = list[i];
    if (!item || typeof item !== 'object') continue;
    const rawName = String(item.name || '').trim();
    const base = baseNameOf(rawName);
    if (!base || base.includes('\0') || base.startsWith('.')) {
      errors.push(`Ảnh thứ ${i + 1}: tên file không hợp lệ.`);
      continue;
    }
    const extKey = path.extname(base).toLowerCase();
    const mime = String(item.type || EXT_TO_MIME[extKey] || '').toLowerCase();
    const ext = MIME_TO_EXT[mime];
    if (!ext) {
      errors.push(`Ảnh "${base}": chỉ hỗ trợ định dạng PNG, JPG, WEBP hoặc SVG.`);
      continue;
    }

    let buffer = null;
    let byteLength = Number(item.size || 0);
    if (item.data !== undefined) {
      if (typeof item.data !== 'string') {
        errors.push(`Ảnh "${base}": dữ liệu ảnh phải là chuỗi base64.`);
        continue;
      }
      // Hỗ trợ cả chuỗi base64 thuần lẫn data URL (data:image/...;base64,...)
      const b64 = item.data.replace(/^data:[^;]+;base64,/, '').replace(/\s+/g, '');
      if (!b64) {
        errors.push(`Ảnh "${base}": dữ liệu ảnh đang trống.`);
        continue;
      }
      if (!/^[A-Za-z0-9+/]*={0,2}$/.test(b64) || b64.length % 4 !== 0) {
        errors.push(`Ảnh "${base}": dữ liệu base64 không hợp lệ.`);
        continue;
      }
      // Ước lượng dung lượng trước khi Buffer.from để tránh tràn bộ nhớ với chuỗi quá lớn
      const padding = b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0;
      const estimatedBytes = Math.floor((b64.length * 3) / 4) - padding;
      if (estimatedBytes <= 0) {
        errors.push(`Ảnh "${base}": file ảnh rỗng.`);
        continue;
      }
      if (estimatedBytes > MAX_IMAGE_BYTES) {
        warnings.push(`Ảnh "${base}" vượt quá 5 MB (${(estimatedBytes / (1024 * 1024)).toFixed(1)} MB) — đã bỏ qua, vui lòng nén nhỏ hơn.`);
        continue;
      }
      buffer = Buffer.from(b64, 'base64');
      byteLength = buffer.length;
      if (!byteLength) {
        errors.push(`Ảnh "${base}": file ảnh rỗng.`);
        continue;
      }
    } else if (byteLength > MAX_IMAGE_BYTES) {
      warnings.push(`Ảnh "${base}" vượt quá 5 MB (${(byteLength / (1024 * 1024)).toFixed(1)} MB) — đã bỏ qua, vui lòng nén nhỏ hơn.`);
      continue;
    }

    totalBytes += byteLength;
    valid.push({
      name: base,
      lowerName: base.toLowerCase(),
      stemNorm: normalizeToken(stemOf(base)),
      ext,
      mime,
      buffer,
      byteLength,
    });
  }

  if (totalBytes > MAX_TOTAL_IMAGE_BYTES) {
    errors.push(`Tổng dung lượng ảnh (${(totalBytes / (1024 * 1024)).toFixed(1)} MB) vượt giới hạn 30 MB.`);
  }

  const byExact = new Map();
  const byStem = new Map();
  for (const img of valid) {
    if (!byExact.has(img.lowerName)) byExact.set(img.lowerName, img);
    if (img.stemNorm) {
      if (!byStem.has(img.stemNorm)) byStem.set(img.stemNorm, []);
      byStem.get(img.stemNorm).push(img);
    }
  }
  return { valid, byExact, byStem, errors, warnings, totalBytes };
}

// Quy tắc tự động ghép ảnh 4 mức ưu tiên:
// 1. Khớp chính xác tên file trong cột image
// 2. Khớp mã SKU (đã chuẩn hóa)
// 3. Khớp id (đã chuẩn hóa)
// 4. Khớp slug của name / title (chỉ khi duy nhất 1 ảnh)
function matchImage(imageIndex, { image, sku, id, label }) {
  if (!imageIndex.valid.length) return null;

  // Tier 1: exact filename in item.image
  if (image) {
    const base = baseNameOf(image).toLowerCase();
    if (base && imageIndex.byExact.has(base)) return imageIndex.byExact.get(base);
    const imgStem = normalizeToken(stemOf(base));
    if (imgStem && imageIndex.byStem.get(imgStem)?.length === 1) return imageIndex.byStem.get(imgStem)[0];
  }

  // Tier 2: stem matches normalized sku
  if (sku) {
    const skuNorm = normalizeToken(sku);
    if (skuNorm && imageIndex.byStem.has(skuNorm)) return imageIndex.byStem.get(skuNorm)[0];
  }

  // Tier 3: stem matches normalized id
  if (id) {
    const idNorm = normalizeToken(id);
    if (idNorm && imageIndex.byStem.has(idNorm)) return imageIndex.byStem.get(idNorm)[0];
  }

  // Tier 4: stem matches normalized name/title (only when uniquely matched)
  if (label) {
    const labelNorm = normalizeToken(label);
    if (labelNorm && imageIndex.byStem.get(labelNorm)?.length === 1) {
      return imageIndex.byStem.get(labelNorm)[0];
    }
  }

  return null;
}

const SAMPLE_PRODUCT_IDS = new Set(['mau-01', 'mau-02']);
const SAMPLE_PRODUCT_CATEGORIES = new Set(['Nhóm A', 'Nhóm B']);

function parseImagesField(value) {
  if (Array.isArray(value)) return value.map((item) => String(item || '').trim()).filter(Boolean);
  if (typeof value === 'string') return value.split('|').map((item) => item.trim()).filter(Boolean);
  return [];
}

function matchProductImages(imageIndex, { image, images, sku, id, label }) {
  const results = [];
  const seenNames = new Set();
  const pushImg = (imgObj) => {
    if (!imgObj || seenNames.has(imgObj.lowerName) || results.length >= 6) return;
    seenNames.add(imgObj.lowerName);
    results.push(imgObj);
  };
  const explicitList = [...parseImagesField(images)];
  if (image && !explicitList.includes(image)) explicitList.unshift(String(image).trim());
  for (const ref of explicitList) {
    const base = baseNameOf(ref).toLowerCase();
    if (base && imageIndex.byExact.has(base)) { pushImg(imageIndex.byExact.get(base)); continue; }
    const refStem = normalizeToken(stemOf(base));
    if (refStem && imageIndex.byStem.get(refStem)?.length === 1) pushImg(imageIndex.byStem.get(refStem)[0]);
  }
  if (sku && imageIndex.valid.length) {
    const skuNorm = normalizeToken(sku);
    if (skuNorm) {
      for (const img of imageIndex.byStem.get(skuNorm) || []) pushImg(img);
      const numbered = [];
      for (const img of imageIndex.valid) {
        const rawStem = stemOf(img.name).toLowerCase();
        const m = rawStem.match(/^(.+?)[-_](\d+)$/);
        if (m && normalizeToken(m[1]) === skuNorm) numbered.push({ num: Number(m[2]), img });
      }
      numbered.sort((a, b) => a.num - b.num);
      for (const entry of numbered) pushImg(entry.img);
    }
  }
  if (!results.length) {
    const single = matchImage(imageIndex, { image, sku, id, label });
    if (single) pushImg(single);
  }
  return results;
}

function parseSource(featureId, format, rawText) {
  const cleaned = stripBomAndFence(rawText);
  if (!cleaned) fail('Chưa có dữ liệu để nhập. Hãy dán JSON hoặc chọn file JSON/CSV.');
  const detected = format || (/^[\[{]/.test(cleaned) ? 'json' : 'csv');
  if (!['json', 'csv'].includes(detected)) fail('Định dạng nhập chỉ hỗ trợ json hoặc csv.');

  if (detected === 'json') {
    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (error) {
      fail(`JSON chưa đúng cú pháp: ${error.message}`);
    }
    if (Array.isArray(parsed)) return { format: 'json', container: {}, records: parsed };
    if (!parsed || typeof parsed !== 'object') fail('Dữ liệu JSON phải là object hoặc danh sách (array).');
    const listKey = { products: 'products', offers: 'vouchers', 'flash-sale': 'items', news: 'articles' }[featureId];
    const records = Array.isArray(parsed[listKey]) ? parsed[listKey] : null;
    if (!records) fail(`JSON của "${featureId}" cần chứa mảng "${listKey}" (hoặc truyền thẳng mảng các mục).`);
    return { format: 'json', container: parsed, records };
  }

  const csvRows = parseCsv(cleaned);
  if (!csvRows.length) fail('File CSV trống hoặc thiếu dòng dữ liệu (cần có dòng tiêu đề và ít nhất 1 dòng dữ liệu).');
  return { format: 'csv', container: {}, records: csvRows.map((row) => mapCsvRecord(featureId, row)) };
}

function safeExistingAsset(folder, imagePath) {
  if (typeof imagePath !== 'string' || !/^assets\/[\w./-]+$/.test(imagePath) || imagePath.includes('..')) return '';
  const full = path.resolve(folder, imagePath);
  const assetsRoot = path.resolve(folder, 'assets');
  if (!full.startsWith(assetsRoot + path.sep)) return '';
  return fs.existsSync(full) && fs.statSync(full).isFile() ? imagePath : '';
}

function loadLockedFeature(runtime, folder, client, featureId, { writeLock = false } = {}) {
  if (writeLock) {
    runtime.store.recover(folder);
    const lockedVersion = runtime.store.lock(folder, client).versions[featureId];
    return runtime.loadFeature(featureId, runtime.store.folder(featureId, lockedVersion));
  }
  // Chế độ preview: đọc read-only, tuyệt đối không ghi file nào xuống đĩa.
  const lockFile = path.join(folder, 'features.lock.json');
  let lockedVersion;
  if (fs.existsSync(lockFile)) {
    try { lockedVersion = readJson(lockFile)?.versions?.[featureId]; } catch { /* fallback */ }
  }
  return runtime.loadFeature(featureId, lockedVersion ? runtime.store.folder(featureId, lockedVersion) : undefined);
}

function analyzeImport(root, input = {}, { writeLock = false } = {}) {
  const slug = String(input.slug || '').trim();
  const featureId = String(input.id || '').trim();
  const mode = input.mode ? String(input.mode).trim() : 'merge';
  if (!SUPPORTED_FEATURES.has(featureId)) fail('Chỉ hỗ trợ nhập AI cho: products, offers, flash-sale, news.');
  if (!['merge', 'replace'].includes(mode)) fail('Chế độ nhập chỉ nhận merge hoặc replace.');

  const folder = folderOf(root, slug);
  const runtime = createEngine(root);
  if (writeLock) runtime.store.recover(folder);
  const client = readJson(path.join(folder, 'client.json'));
  if (!client.features.includes(featureId)) fail('Hãy bật tính năng này cho khách trước khi nhập dữ liệu.');

  const rawText = input.text !== undefined ? input.text : input.rawText;
  const { container, records } = parseSource(featureId, input.format, rawText);
  if (!records.length) fail('Danh sách nhập không có dòng nào.');

  const existing = readDataFile(folder, featureId);
  const productsData = featureId === 'products' ? existing : readDataFile(folder, 'products');
  const imageIndex = inspectImages(input.images, input.imageNames);

  const errors = [...imageIndex.errors];
  const warnings = [...imageIndex.warnings];
  const rows = [];
  const normalizedItems = [];
  const imageAssignments = []; // { itemIndex, key, imageObj }
  let added = 0;
  let updated = 0;
  let matchedImages = 0;

  if (featureId === 'products') {
    const rawExistingList = Array.isArray(existing?.products) ? existing.products : [];
    const incomingIds = new Set(records.map((r) => String(r.id ?? '').trim()).filter(Boolean));
    // Tự động xóa 2 sản phẩm mẫu (mau-01, mau-02) khi import dữ liệu thật (kể cả chế độ merge).
    const existingList = records.length
      ? rawExistingList.filter((item) => !SAMPLE_PRODUCT_IDS.has(item.id) || incomingIds.has(item.id))
      : rawExistingList;
    const existingBySku = new Map();
    const existingById = new Map();
    for (const item of existingList) {
      if (item.sku) existingBySku.set(normalizeToken(item.sku), item);
      if (item.id) existingById.set(String(item.id), item);
    }

    const seenIds = new Set();
    const seenSkus = new Set();
    const categories = new Set(mode === 'merge' ? (existing?.categories || []) : []);
    if (Array.isArray(container.categories)) {
      for (const cat of container.categories) {
        const cleanCat = String(cat || '').trim();
        if (cleanCat) categories.add(cleanCat);
      }
    }

    records.forEach((raw, index) => {
      const rowErrors = [];
      const rowWarnings = [];
      const incomingSku = String(raw.sku ?? '').trim();
      const name = String(raw.name ?? '').trim().slice(0, 120);
      const category = String(raw.category ?? '').trim();
      const explicitId = String(raw.id ?? '').trim();
      const candidateSlugId = slugify(incomingSku || name) || `sp-${index + 1}`;

      const matchedExisting = (incomingSku && existingBySku.get(normalizeToken(incomingSku)))
        || (explicitId && existingById.get(explicitId))
        || (!explicitId && mode === 'merge' && existingById.get(candidateSlugId))
        || null;

      const sku = incomingSku || (mode === 'merge' ? String(matchedExisting?.sku || '') : '');
      let itemId = explicitId || matchedExisting?.id || candidateSlugId;
      if (!explicitId && seenIds.has(itemId)) {
        let suffix = 2;
        while (seenIds.has(`${itemId}-${suffix}`) || (mode === 'merge' && existingById.has(`${itemId}-${suffix}`))) suffix += 1;
        itemId = `${itemId}-${suffix}`;
      }

      if (!name) rowErrors.push('Thiếu tên sản phẩm.');
      if (!category) rowErrors.push('Thiếu danh mục sản phẩm.');
      else categories.add(category);

      if (seenIds.has(itemId)) rowErrors.push(`Trùng mã sản phẩm "${itemId}" trong danh sách nhập.`);
      seenIds.add(itemId);

      if (sku) {
        const skuNorm = normalizeToken(sku);
        if (seenSkus.has(skuNorm)) rowErrors.push(`Trùng mã SKU "${sku}" trong danh sách nhập.`);
        seenSkus.add(skuNorm);
      }

      const price = parseMoney(raw.price);
      if (price === null) {
        rowWarnings.push('Chưa có giá, sẽ hiện "Giá liên hệ".');
      } else if (!Number.isFinite(price) || price <= 0) {
        rowErrors.push('Giá bán phải lớn hơn 0 (hoặc để trống nếu là giá liên hệ).');
      }

      let oldPrice = parseMoney(raw.oldPrice);
      if (oldPrice !== null) {
        if (!Number.isFinite(oldPrice) || oldPrice < 0) {
          rowErrors.push('Giá gốc không hợp lệ.');
          oldPrice = null;
        } else if (price !== null && Number.isFinite(price) && oldPrice < price) {
          rowWarnings.push('Giá gốc thấp hơn giá bán (đã tự bỏ giá gốc).');
          oldPrice = null;
        }
      }

      const stock = parseIntOrNull(raw.stock);
      if (stock !== null && (!Number.isFinite(stock) || stock < 0)) {
        rowErrors.push('Tồn kho không được âm.');
      }

      const matchedList = matchProductImages(imageIndex, { image: raw.image, images: raw.images, sku, id: itemId, label: name });
      let finalImages = [];
      let finalImage = '';
      if (matchedList.length) {
        matchedImages += matchedList.length;
        matchedList.forEach((imgObj, gIdx) => {
          finalImages.push(`assets/${imgObj.name}`);
          imageAssignments.push({ itemIndex: normalizedItems.length, galleryIndex: gIdx, key: gIdx ? `${sku || itemId}-${gIdx + 1}` : (sku || itemId), imageObj: imgObj });
        });
        finalImage = finalImages[0] || '';
      } else {
        const diskRefs = [...parseImagesField(raw.images), ...(raw.image ? [raw.image] : [])]
          .map((ref) => safeExistingAsset(folder, ref))
          .filter(Boolean);
        if (diskRefs.length) {
          finalImages = [...new Set(diskRefs)].slice(0, 6);
          finalImage = finalImages[0];
        } else if (mode === 'merge' && (matchedExisting?.images?.length || matchedExisting?.image)) {
          finalImages = Array.isArray(matchedExisting.images) && matchedExisting.images.length ? [...matchedExisting.images].slice(0, 6) : [matchedExisting.image];
          finalImage = finalImages[0] || '';
        } else {
          rowWarnings.push('Chưa có ảnh phù hợp.');
        }
      }

      const action = mode === 'merge' && matchedExisting ? 'update' : 'add';
      if (action === 'update') updated += 1;
      else added += 1;

      const product = {
        ...(mode === 'merge' && matchedExisting ? matchedExisting : {}),
        id: itemId,
        sku,
        name,
        size: String(raw.size ?? (mode === 'merge' ? matchedExisting?.size || '' : '')).trim(),
        category,
        price: Number.isFinite(price) ? price : null,
        oldPrice: Number.isFinite(oldPrice) ? oldPrice : null,
        stock: Number.isFinite(stock) ? stock : null,
        image: finalImage,
        ...(finalImages.length ? { images: finalImages } : {}),
        description: String(raw.description ?? (mode === 'merge' ? matchedExisting?.description || '' : '')).trim(),
        attributes: raw.attributes !== undefined && raw.attributes !== '' ? parseAttributes(raw.attributes) : (mode === 'merge' ? matchedExisting?.attributes || [] : []),
      };
      const badge = String(raw.badge ?? (mode === 'merge' ? matchedExisting?.badge || '' : '')).trim();
      if (badge) product.badge = badge;
      normalizedItems.push(product);

      const status = rowErrors.length ? 'error' : rowWarnings.length ? 'warn' : 'ok';
      const label = name || sku || itemId;
      for (const msg of rowErrors) errors.push(`Dòng ${index + 1} (${label}): ${msg}`);
      for (const msg of rowWarnings) warnings.push(`Dòng ${index + 1} (${label}): ${msg}`);
      rows.push({
        index: index + 1,
        key: sku || itemId,
        label,
        action,
        status,
        matchedImage: matchedList.length > 1 ? `${matchedList[0].name} (+${matchedList.length - 1} ảnh)` : (matchedList[0]?.name || finalImage || null),
        messages: [...rowErrors, ...rowWarnings],
      });
    });

    let mergedList;
    if (mode === 'replace') {
      mergedList = normalizedItems;
    } else {
      mergedList = existingList.map((item) => ({ ...item }));
      for (const incoming of normalizedItems) {
        const idx = mergedList.findIndex((item) =>
          (incoming.sku && item.sku && normalizeToken(item.sku) === normalizeToken(incoming.sku)) || item.id === incoming.id
        );
        if (idx >= 0) mergedList[idx] = incoming;
        else mergedList.push(incoming);
      }
    }
    // Tự động loại bỏ danh mục mẫu ("Nhóm A", "Nhóm B") nếu không còn sản phẩm nào thuộc 2 nhóm này.
    const usedCategories = new Set(mergedList.map((item) => item.category).filter(Boolean));
    const finalCategories = [...categories].filter((cat) => !SAMPLE_PRODUCT_CATEGORIES.has(cat) || usedCategories.has(cat));
    const previewData = { categories: finalCategories, products: mergedList };
    return buildResult({ runtime, writeLock, folder, client, featureId, mode, rows, errors, warnings, added, updated, matchedImages, previewData, normalizedItems, imageAssignments });
  }

  if (featureId === 'offers') {
    const existingList = Array.isArray(existing?.vouchers) ? existing.vouchers : [];
    const existingByCode = new Map();
    const existingById = new Map();
    for (const item of existingList) {
      if (item.code) existingByCode.set(String(item.code).trim().toUpperCase(), item);
      if (item.id) existingById.set(String(item.id), item);
    }

    const catMap = new Map();
    for (const c of productsData?.categories || []) {
      const key = normalizeCategory(c);
      if (key && !catMap.has(key)) catMap.set(key, c);
    }
    const skuMap = new Map();
    for (const p of productsData?.products || []) {
      if (p.sku) {
        const key = normalizeToken(p.sku);
        if (key && !skuMap.has(key)) skuMap.set(key, p.sku);
      }
      if (p.id) {
        const key = normalizeToken(p.id);
        if (key && !skuMap.has(key)) skuMap.set(key, p.sku || p.id);
      }
    }

    const seenCodes = new Set();
    const seenIds = new Set();

    records.forEach((raw, index) => {
      const rowErrors = [];
      const rowWarnings = [];
      const code = String(raw.code ?? '').trim().toUpperCase().replace(/\s+/g, '');
      const title = String(raw.title ?? '').trim();
      const rawDesc = String(raw.description ?? '').trim();
      const description = rawDesc || title;
      const explicitId = String(raw.id ?? '').trim();
      const candidateSlugId = code ? `vc-${slugify(code)}` : `vc-${index + 1}`;

      const matchedExisting = (code && existingByCode.get(code))
        || (explicitId && existingById.get(explicitId))
        || (!explicitId && mode === 'merge' && existingById.get(candidateSlugId))
        || null;

      let itemId = explicitId || matchedExisting?.id || candidateSlugId;
      if (!explicitId && seenIds.has(itemId)) {
        let suffix = 2;
        while (seenIds.has(`${itemId}-${suffix}`) || (mode === 'merge' && existingById.has(`${itemId}-${suffix}`))) suffix += 1;
        itemId = `${itemId}-${suffix}`;
      }

      if (!code) rowErrors.push('Thiếu mã voucher (code).');
      else if (seenCodes.has(code)) rowErrors.push(`Trùng mã voucher "${code}" trong danh sách nhập.`);
      if (code) seenCodes.add(code);

      if (seenIds.has(itemId)) rowErrors.push(`Trùng id "${itemId}" trong danh sách nhập.`);
      seenIds.add(itemId);

      if (!title) rowErrors.push('Thiếu tiêu đề ưu đãi (title).');
      if (!rawDesc && title) rowWarnings.push('Thiếu mô tả chi tiết (tạm dùng tiêu đề).');

      const rawType = stripDiacritics(String(raw.type ?? '')).trim().toLowerCase();
      let type = '';
      if (['percent', '%', 'phantram', 'phan tram'].includes(rawType)) type = 'percent';
      else if (['amount', 'vnd', 'tien', 'fixed', 'giamtien'].includes(rawType)) type = 'amount';
      else rowErrors.push(`Loại ưu đãi "${raw.type}" chưa hợp lệ (chỉ nhận percent hoặc amount).`);

      const value = parseMoney(raw.value);
      if (value === null || !Number.isFinite(value) || value <= 0) {
        rowErrors.push('Mức giảm (value) phải lớn hơn 0.');
      } else if (type === 'percent' && value > 100) {
        rowErrors.push('Mức giảm theo phần trăm không được vượt quá 100%.');
      }

      const maxDiscount = parseMoney(raw.maxDiscount);
      if (maxDiscount !== null && (!Number.isFinite(maxDiscount) || maxDiscount <= 0)) {
        rowErrors.push('Trần giảm tối đa (maxDiscount) phải lớn hơn 0 hoặc để trống.');
      }

      const minRaw = parseMoney(raw.min);
      const min = minRaw === null ? 0 : minRaw;
      if (!Number.isFinite(min) || min < 0) {
        rowErrors.push('Đơn tối thiểu (min) không được âm.');
      }

      const validDaysRaw = parseIntOrNull(raw.validDays);
      const validDays = validDaysRaw === null ? 30 : validDaysRaw;
      if (!Number.isFinite(validDays) || validDays <= 0) {
        rowErrors.push('Số ngày hiệu lực (validDays) phải lớn hơn 0.');
      }

      const categories = parseList(raw.categories).map((cat) => {
        const key = normalizeCategory(cat);
        if (catMap.size) {
          if (catMap.has(key)) return catMap.get(key);
          rowWarnings.push(`Nhóm hàng "${cat}" chưa có trong danh sách sản phẩm.`);
        }
        return cat;
      });

      const skus = parseList(raw.skus).map((skuItem) => {
        const key = normalizeToken(skuItem);
        if (skuMap.size) {
          if (skuMap.has(key)) return skuMap.get(key);
          rowWarnings.push(`Mã sản phẩm/SKU "${skuItem}" chưa có trong danh sách sản phẩm.`);
        }
        return skuItem;
      });

      const stackVal = parseBool(raw.stackWithFlashSale, true);
      if (Number.isNaN(stackVal)) rowErrors.push('stackWithFlashSale chỉ nhận true hoặc false.');

      const hasIncomingCondition = raw.condition !== undefined && String(raw.condition ?? '').trim() !== '';
      const condition = hasIncomingCondition
        ? String(raw.condition).trim()
        : (mode === 'merge' && raw.condition === undefined ? matchedExisting?.condition || null : null);
      if (condition && !['first-order', 'birthday-month'].includes(condition)) {
        rowErrors.push(`Điều kiện "${condition}" chưa được hỗ trợ.`);
      }

      const hasIncomingMaxUses = raw.maxUses !== undefined && raw.maxUses !== null && String(raw.maxUses).trim() !== '';
      const maxUses = hasIncomingMaxUses
        ? parseIntOrNull(raw.maxUses)
        : (mode === 'merge' && raw.maxUses === undefined ? (matchedExisting?.maxUses ?? null) : null);
      if (maxUses !== null && (!Number.isFinite(maxUses) || maxUses < 1)) {
        rowErrors.push('Số lần dùng tối đa (maxUses) phải từ 1 trở lên.');
      }

      const action = mode === 'merge' && matchedExisting ? 'update' : 'add';
      if (action === 'update') updated += 1;
      else added += 1;

      const voucher = {
        id: itemId,
        code,
        title,
        description,
        type: type || 'amount',
        value: Number.isFinite(value) ? value : 0,
        maxDiscount: Number.isFinite(maxDiscount) ? maxDiscount : null,
        min: Number.isFinite(min) ? min : 0,
        validDays: Number.isFinite(validDays) ? validDays : 30,
        categories,
        skus,
        stackWithFlashSale: typeof stackVal === 'boolean' ? stackVal : true,
      };
      if (condition) voucher.condition = condition;
      if (Number.isFinite(maxUses) && maxUses >= 1) voucher.maxUses = maxUses;
      normalizedItems.push(voucher);

      const status = rowErrors.length ? 'error' : rowWarnings.length ? 'warn' : 'ok';
      const label = code || title || itemId;
      for (const msg of rowErrors) errors.push(`Dòng ${index + 1} (${label}): ${msg}`);
      for (const msg of rowWarnings) warnings.push(`Dòng ${index + 1} (${label}): ${msg}`);
      rows.push({
        index: index + 1,
        key: code || itemId,
        label: title ? `${code} · ${title}` : label,
        action,
        status,
        matchedImage: null,
        messages: [...rowErrors, ...rowWarnings],
      });
    });

    let mergedList;
    if (mode === 'replace') {
      mergedList = normalizedItems;
    } else {
      mergedList = existingList.map((item) => ({ ...item }));
      for (const incoming of normalizedItems) {
        const idx = mergedList.findIndex((item) =>
          (incoming.code && item.code && item.code.toUpperCase() === incoming.code.toUpperCase()) || item.id === incoming.id
        );
        if (idx >= 0) mergedList[idx] = incoming;
        else mergedList.push(incoming);
      }
    }
    const previewData = {
      illustrative: container.illustrative !== undefined ? Boolean(container.illustrative) : false,
      vouchers: mergedList,
    };
    return buildResult({ runtime, writeLock, folder, client, featureId, mode, rows, errors, warnings, added, updated, matchedImages, previewData, normalizedItems, imageAssignments });
  }

  if (featureId === 'flash-sale') {
    const existingList = Array.isArray(existing?.items) ? existing.items : [];
    const existingById = new Map(existingList.map((item) => [String(item.id), item]));
    const productList = productsData?.products || [];
    const productById = new Map(productList.map((p) => [String(p.id), p]));
    const productBySku = new Map();
    for (const p of productList) {
      if (p.sku) productBySku.set(normalizeToken(p.sku), p);
    }

    const minutesRaw = parseIntOrNull(container.minutes ?? records[0]?.minutes ?? existing?.minutes ?? 135);
    const minutes = Number.isFinite(minutesRaw) && minutesRaw > 0 ? minutesRaw : 135;
    if (container.minutes !== undefined && (!Number.isFinite(minutesRaw) || minutesRaw <= 0)) {
      errors.push('Thời lượng Flash Sale (minutes) phải lớn hơn 0.');
    }

    const seenIds = new Set();

    records.forEach((raw, index) => {
      const rowErrors = [];
      const rowWarnings = [];
      const skuRef = String(raw.sku ?? '').trim();
      const idRef = String(raw.id ?? '').trim();
      const target = (skuRef && productBySku.get(normalizeToken(skuRef)))
        || (idRef && productById.get(idRef))
        || (idRef && productBySku.get(normalizeToken(idRef)))
        || null;

      const resolvedId = target?.id || idRef || skuRef;
      if (!target) {
        rowErrors.push(`Không tìm thấy sản phẩm mã/SKU "${skuRef || idRef || '(trống)'}" trong danh sách sản phẩm.`);
      } else if (seenIds.has(target.id)) {
        rowErrors.push(`Sản phẩm "${target.name}" bị lặp lại trong danh sách Flash Sale.`);
      }
      if (target) seenIds.add(target.id);

      const price = parseMoney(raw.price);
      if (price === null || !Number.isFinite(price) || price <= 0) {
        rowErrors.push('Giá Flash Sale phải lớn hơn 0.');
      } else if (target && (!(target.price > 0) || price >= target.price)) {
        rowErrors.push(`Giá Flash Sale (${price}) phải thấp hơn giá bán thường (${target.price ?? 'chưa có giá'}).`);
      }

      const total = parseIntOrNull(raw.total);
      if (total === null || !Number.isFinite(total) || total <= 0) {
        rowErrors.push('Tổng suất Flash Sale (total) phải lớn hơn 0.');
      }

      const soldRaw = parseIntOrNull(raw.sold);
      const sold = soldRaw === null ? 0 : soldRaw;
      if (!Number.isFinite(sold) || sold < 0 || (Number.isFinite(total) && sold > total)) {
        rowErrors.push('Số lượng đã bán (sold) phải nằm trong khoảng 0 đến tổng suất.');
      }

      const action = mode === 'merge' && target && existingById.has(target.id) ? 'update' : 'add';
      if (action === 'update') updated += 1;
      else added += 1;

      const entry = {
        id: resolvedId,
        ...(skuRef ? { sku: skuRef } : target?.sku ? { sku: target.sku } : {}),
        price: Number.isFinite(price) ? price : 0,
        total: Number.isFinite(total) ? total : 0,
        sold: Number.isFinite(sold) ? sold : 0,
      };
      normalizedItems.push(entry);

      const status = rowErrors.length ? 'error' : rowWarnings.length ? 'warn' : 'ok';
      const label = target?.name || skuRef || idRef || `Dòng ${index + 1}`;
      for (const msg of rowErrors) errors.push(`Dòng ${index + 1} (${label}): ${msg}`);
      for (const msg of rowWarnings) warnings.push(`Dòng ${index + 1} (${label}): ${msg}`);
      rows.push({
        index: index + 1,
        key: skuRef || resolvedId,
        label,
        action,
        status,
        matchedImage: target?.image || null,
        messages: [...rowErrors, ...rowWarnings],
      });
    });

    let mergedList;
    if (mode === 'replace') {
      mergedList = normalizedItems;
    } else {
      mergedList = existingList.map((item) => ({ ...item }));
      for (const incoming of normalizedItems) {
        const idx = mergedList.findIndex((item) => item.id === incoming.id);
        if (idx >= 0) mergedList[idx] = incoming;
        else mergedList.push(incoming);
      }
    }
    const previewData = {
      illustrative: container.illustrative !== undefined ? Boolean(container.illustrative) : false,
      minutes,
      items: mergedList,
    };
    return buildResult({ runtime, writeLock, folder, client, featureId, mode, rows, errors, warnings, added, updated, matchedImages, previewData, normalizedItems, imageAssignments });
  }

  // featureId === 'news'
  const existingList = Array.isArray(existing?.articles) ? existing.articles : [];
  const existingById = new Map(existingList.map((item) => [String(item.id), item]));
  const productList = productsData?.products || [];
  const productById = new Map(productList.map((p) => [String(p.id), p]));
  const productBySku = new Map();
  for (const p of productList) {
    if (p.sku) productBySku.set(normalizeToken(p.sku), p);
  }

  const seenIds = new Set();
  const categories = new Set(mode === 'merge' ? (existing?.categories || []) : []);
  if (Array.isArray(container.categories)) {
    for (const cat of container.categories) {
      const cleanCat = String(cat || '').trim();
      if (cleanCat) categories.add(cleanCat);
    }
  }
  const today = new Date().toLocaleDateString('vi-VN');

  records.forEach((raw, index) => {
    const rowErrors = [];
    const rowWarnings = [];
    const title = String(raw.title ?? '').trim();
    const category = String(raw.category ?? '').trim();
    const explicitId = String(raw.id ?? '').trim();
    const candidateSlugId = slugify(title) || `bai-${index + 1}`;
    const matchedExisting = (explicitId && existingById.get(explicitId))
      || (!explicitId && mode === 'merge' && existingById.get(candidateSlugId))
      || null;

    let itemId = explicitId || matchedExisting?.id || candidateSlugId;
    if (!explicitId && seenIds.has(itemId)) {
      let suffix = 2;
      while (seenIds.has(`${itemId}-${suffix}`) || (mode === 'merge' && existingById.has(`${itemId}-${suffix}`))) suffix += 1;
      itemId = `${itemId}-${suffix}`;
    }

    if (!title) rowErrors.push('Thiếu tiêu đề bài viết.');
    if (!category) rowErrors.push('Thiếu danh mục bài viết.');
    else categories.add(category);

    if (seenIds.has(itemId)) rowErrors.push(`Trùng mã bài viết "${itemId}" trong danh sách nhập.`);
    seenIds.add(itemId);

    let body = [];
    if (Array.isArray(raw.body)) {
      body = raw.body.map((p) => String(p ?? '').trim()).filter(Boolean);
    } else if (typeof raw.body === 'string' && raw.body.trim()) {
      const rawBody = raw.body.trim();
      body = (rawBody.includes('||') ? rawBody.split('||') : rawBody.split(/\r?\n\s*\r?\n|\r?\n/))
        .map((p) => p.trim())
        .filter(Boolean);
    }
    if (!body.length) rowErrors.push('Thiếu nội dung bài viết (body).');

    const rawProductRef = String(raw.product ?? '').trim();
    let productRef = '';
    if (rawProductRef) {
      const linked = productById.get(rawProductRef) || productBySku.get(normalizeToken(rawProductRef));
      if (linked) productRef = linked.id;
      else rowWarnings.push(`Sản phẩm gắn kèm "${rawProductRef}" chưa có trong danh sách sản phẩm.`);
    }

    const matched = matchImage(imageIndex, { image: raw.image, sku: '', id: itemId, label: title });
    let finalImage = '';
    if (matched) {
      matchedImages += 1;
      finalImage = `assets/${matched.name}`;
      imageAssignments.push({ itemIndex: normalizedItems.length, key: itemId, imageObj: matched });
    } else {
      const keptDisk = safeExistingAsset(folder, raw.image);
      if (keptDisk) finalImage = keptDisk;
      else if (mode === 'merge' && matchedExisting?.image) finalImage = matchedExisting.image;
      else rowWarnings.push('Chưa có ảnh minh họa.');
    }

    const views = parseIntOrNull(raw.views);
    const action = mode === 'merge' && matchedExisting ? 'update' : 'add';
    if (action === 'update') updated += 1;
    else added += 1;

    const article = {
      id: itemId,
      title,
      category,
      image: finalImage,
      date: String(raw.date ?? '').trim() || matchedExisting?.date || today,
      ...(Number.isFinite(views) && views >= 0 ? { views } : {}),
      ...(productRef ? { product: productRef } : {}),
      body,
    };
    normalizedItems.push(article);

    const status = rowErrors.length ? 'error' : rowWarnings.length ? 'warn' : 'ok';
    const label = title || itemId;
    for (const msg of rowErrors) errors.push(`Dòng ${index + 1} (${label}): ${msg}`);
    for (const msg of rowWarnings) warnings.push(`Dòng ${index + 1} (${label}): ${msg}`);
    rows.push({
      index: index + 1,
      key: itemId,
      label,
      action,
      status,
      matchedImage: matched ? matched.name : (finalImage || null),
      messages: [...rowErrors, ...rowWarnings],
    });
  });

  let mergedList;
  if (mode === 'replace') {
    mergedList = normalizedItems;
  } else {
    mergedList = existingList.map((item) => ({ ...item }));
    for (const incoming of normalizedItems) {
      const idx = mergedList.findIndex((item) => item.id === incoming.id);
      if (idx >= 0) mergedList[idx] = incoming;
      else mergedList.push(incoming);
    }
  }
  const previewData = {
    illustrative: container.illustrative !== undefined ? Boolean(container.illustrative) : false,
    categories: [...categories],
    articles: mergedList,
  };
  return buildResult({ runtime, writeLock, folder, client, featureId, mode, rows, errors, warnings, added, updated, matchedImages, previewData, normalizedItems, imageAssignments });
}

function buildResult({ runtime, writeLock, folder, client, featureId, mode, rows, errors, warnings, added, updated, matchedImages, previewData, normalizedItems, imageAssignments }) {
  const feature = loadLockedFeature(runtime, folder, client, featureId, { writeLock });
  if (!errors.length) {
    const allData = {};
    for (const id of client.features) {
      const existingData = readDataFile(folder, id);
      if (existingData) allData[id] = existingData;
    }
    allData[featureId] = previewData;
    const checkResult = feature.check(previewData, {
      client,
      data: allData,
      on: new Set(client.features),
    });
    if (checkResult.errors.length) {
      errors.push(...checkResult.errors);
    }
  }
  const summary = {
    total: rows.length,
    added,
    updated,
    matchedImages,
    errorsCount: errors.length,
    warningsCount: warnings.length,
  };
  return {
    runtime,
    feature,
    folder,
    client,
    featureId,
    mode,
    normalizedItems,
    imageAssignments,
    response: {
      ok: errors.length === 0,
      summary,
      rows,
      errors,
      warnings,
      previewData,
    },
  };
}

function previewImport(root, input) {
  return analyzeImport(root, input, { writeLock: false }).response;
}

function applyImport(root, input) {
  const analyzed = analyzeImport(root, input, { writeLock: true });
  const { feature, folder, client, featureId, normalizedItems, imageAssignments, response } = analyzed;
  if (!response.ok) {
    fail('Dữ liệu nhập còn lỗi, chưa thể áp dụng.', 422, {
      issues: response.errors,
      summary: response.summary,
      rows: response.rows,
    });
  }

  for (const assignment of imageAssignments) {
    if (!assignment.imageObj?.buffer || !assignment.imageObj.buffer.length) {
      fail(`Ảnh "${assignment.imageObj?.name || ''}" thiếu dữ liệu nội dung (base64) để lưu.`, 400);
    }
  }

  const assetsDir = path.join(folder, 'assets');
  const createdFiles = [];
  const savedImages = [];

  try {
    // Lưu ảnh khớp vào clients/<slug>/assets/ theo tên an toàn (chống path traversal)
    for (const assignment of imageAssignments) {
      const { itemIndex, key, imageObj } = assignment;
      fs.mkdirSync(assetsDir, { recursive: true });
      const safeStem = slugify(key, 32) || 'img';
      const hash = crypto.createHash('sha1').update(imageObj.buffer).digest('hex').slice(0, 8);
      const fileName = `${featureId}-${safeStem}-${hash}.${imageObj.ext}`;
      const fullPath = path.resolve(assetsDir, fileName);
      const resolvedAssets = path.resolve(assetsDir);
      if (!fullPath.startsWith(resolvedAssets + path.sep)) fail('Tên ảnh không an toàn.');
      const existedBefore = fs.existsSync(fullPath);
      fs.writeFileSync(fullPath, imageObj.buffer);
      if (!existedBefore) createdFiles.push(fullPath);
      const relAsset = `assets/${fileName}`;
      if (Number.isInteger(assignment.galleryIndex)) {
        if (!Array.isArray(normalizedItems[itemIndex].images)) normalizedItems[itemIndex].images = [];
        normalizedItems[itemIndex].images[assignment.galleryIndex] = relAsset;
        if (assignment.galleryIndex === 0) normalizedItems[itemIndex].image = relAsset;
      } else {
        normalizedItems[itemIndex].image = relAsset;
      }
      savedImages.push({ from: imageObj.name, to: relAsset });
    }

    // Kiểm tra lần cuối bằng check.cjs của phiên bản tính năng đang ghim của khách
    const allData = {};
    for (const id of client.features) {
      const existingData = readDataFile(folder, id);
      if (existingData) allData[id] = existingData;
    }
    allData[featureId] = response.previewData;
    const checkResult = feature.check(response.previewData, {
      client,
      data: allData,
      on: new Set(client.features),
    });
    if (checkResult.errors.length) {
      fail('Dữ liệu chưa đạt kiểm tra của tính năng.', 422, {
        issues: checkResult.errors,
        summary: response.summary,
      });
    }

    // Ghi atomic vào data/<id>.json và gỡ nhắc việc needsConfirm
    fs.mkdirSync(path.join(folder, 'data'), { recursive: true });
    writeJson(path.join(folder, 'data', `${featureId}.json`), response.previewData);

    // Khi vừa thay thế sản phẩm mẫu (mau-01) bằng sản phẩm thật, tự cập nhật lại tham chiếu mẫu ở Tin tức / Flash Sale để không báo lỗi thiếu mau-01.
    if (featureId === 'products') {
      const productsList = response.previewData.products || [];
      const hasSample = productsList.some((p) => p.id === 'mau-01');
      const firstReal = productsList.find((p) => p.price > 0) || productsList[0];
      if (!hasSample && firstReal) {
        const newsPath = path.join(folder, 'data', 'news.json');
        if (fs.existsSync(newsPath)) {
          const newsData = readJson(newsPath);
          let changed = false;
          for (const art of newsData.articles || []) {
            if (art.product === 'mau-01') { art.product = firstReal.id; changed = true; }
          }
          if (changed) writeJson(newsPath, newsData);
        }
        const fsPath = path.join(folder, 'data', 'flash-sale.json');
        if (fs.existsSync(fsPath)) {
          const fsData = readJson(fsPath);
          let changed = false;
          for (const item of fsData.items || []) {
            if (item.id === 'mau-01') {
              item.id = firstReal.id;
              if (firstReal.price > 0) item.price = Math.max(1, Math.round(firstReal.price * 0.75 / 1000) * 1000);
              changed = true;
            }
          }
          if (changed) writeJson(fsPath, fsData);
        }
      }
    }

    const sampleNote = `${featureId}: ${SAMPLE_NOTE}`;
    if (Array.isArray(client.needsConfirm) && client.needsConfirm.includes(sampleNote)) {
      client.needsConfirm = client.needsConfirm.filter((note) => note !== sampleNote);
      writeJson(path.join(folder, 'client.json'), client);
    }

    return {
      applied: true,
      summary: response.summary,
      savedImages,
      data: response.previewData,
    };
  } catch (error) {
    for (const file of createdFiles) fs.rmSync(file, { force: true });
    throw error;
  }
}

function buildAiPrompt(root, { slug, id } = {}) {
  const featureId = String(id || '').trim();
  if (!SUPPORTED_FEATURES.has(featureId)) fail('Chỉ hỗ trợ tạo hướng dẫn AI cho: products, offers, flash-sale, news.');
  const folder = folderOf(root, slug);
  const client = readJson(path.join(folder, 'client.json'));
  const brandName = client.brand?.name || 'Thương hiệu';
  const industry = client.brand?.industry ? ` (ngành: ${client.brand.industry})` : '';
  const productsData = readDataFile(folder, 'products') || { categories: [], products: [] };
  const existingCategories = productsData.categories || [];
  const existingProducts = (productsData.products || []).slice(0, 30);

  const contextLines = [
    `- Thương hiệu: ${brandName}${industry}`,
    existingCategories.length ? `- Danh mục sản phẩm hiện có: ${existingCategories.join(', ')}` : '- Danh mục sản phẩm hiện có: (chưa có, hãy tự gom nhóm hợp lý)',
    existingProducts.length
      ? `- Sản phẩm hiện có (mã / SKU / tên / giá):\n${existingProducts.map((p) => `  * id="${p.id}"${p.sku ? `, sku="${p.sku}"` : ''} — ${p.name} (${p.price != null ? `${p.price}đ` : 'Giá liên hệ'})`).join('\n')}`
      : '',
  ].filter(Boolean).join('\n');

  if (featureId === 'products') {
    const schemaExample = {
      categories: existingCategories.length ? existingCategories : ['Cà phê hạt', 'Dụng cụ pha'],
      products: [
        {
          id: 'sp-cf-arabica-250',
          sku: 'CF-ARA-250',
          name: 'Cà phê Arabica Cầu Đất 250g',
          category: existingCategories[0] || 'Cà phê hạt',
          size: '250g',
          price: 185000,
          oldPrice: 220000,
          stock: 50,
          image: 'CF-ARA-250.jpg',
          description: 'Rang mộc chuẩn vị chua thanh, hương hoa trái cây tự nhiên.',
          attributes: [
            { label: 'Khối lượng', value: '250g' },
            { label: 'Mức rang', value: 'Medium' },
          ],
        },
      ],
    };
    const csvHeader = 'sku,name,category,price,oldPrice,stock,size,description,image';
    const prompt = [
      `Bạn là trợ lý chuyển đổi bảng giá / catalog sản phẩm sang JSON chuẩn cho Zalo Mini App của ${brandName}.`,
      '',
      'NGỮ CẢNH HIỆN CÓ:',
      contextLines,
      '',
      'QUY TẮC BẮT BUỘC:',
      '1. Chỉ trích xuất đúng dữ liệu tôi gửi (Excel/PDF/ảnh/văn bản), KHÔNG bịa sản phẩm hoặc giá.',
      '2. Giá (price, oldPrice) là số nguyên VNĐ không dấu chấm, không chữ "đ" (ví dụ 185000). Nếu chưa rõ giá, ghi null.',
      '3. Nếu có mã SKU, ghi rõ vào trường "sku" và đặt tên ảnh gợi ý khớp SKU (ví dụ "CF-ARA-250.jpg") để hệ thống tự ghép ảnh.',
      '4. Chỉ trả về DUY NHẤT 1 khối JSON hợp lệ theo đúng mẫu sau (không kèm giải thích thừa):',
      '',
      '```json',
      JSON.stringify(schemaExample, null, 2),
      '```',
      '',
      `Hoặc nếu xuất CSV, dùng đúng dòng tiêu đề: ${csvHeader}`,
    ].join('\n');
    return { id: featureId, brandName, prompt, schemaExample, csvHeader };
  }

  if (featureId === 'offers') {
    const sampleCat = existingCategories[0] || 'Cà phê hạt';
    const sampleSku = existingProducts[0]?.sku || existingProducts[0]?.id || 'CF-ARA-250';
    const schemaExample = {
      illustrative: false,
      vouchers: [
        {
          id: 'vc-giam15',
          code: 'GIAM15',
          title: `Giảm 15% nhóm ${sampleCat} (tối đa 50.000đ)`,
          description: `Áp dụng đơn từ 200.000đ cho nhóm ${sampleCat}. Không dùng chung Flash Sale.`,
          type: 'percent',
          value: 15,
          maxDiscount: 50000,
          min: 200000,
          validDays: 30,
          categories: [sampleCat],
          skus: [],
          stackWithFlashSale: false,
        },
        {
          id: 'vc-giam50k',
          code: 'GIAM50K',
          title: 'Giảm 50.000đ cho sản phẩm chọn lọc',
          description: 'Áp dụng cho sản phẩm chỉ định.',
          type: 'amount',
          value: 50000,
          maxDiscount: null,
          min: 0,
          validDays: 30,
          categories: [],
          skus: [sampleSku],
          stackWithFlashSale: true,
        },
      ],
    };
    const csvHeader = 'code,title,description,type,value,maxDiscount,min,validDays,categories,skus,stackWithFlashSale';
    const prompt = [
      `Bạn là trợ lý chuyển đổi chương trình khuyến mãi / voucher sang JSON chuẩn cho Zalo Mini App của ${brandName}.`,
      '',
      'NGỮ CẢNH SẢN PHẨM HIỆN CÓ (dùng đúng tên nhóm và mã SKU bên dưới khi giới hạn ưu đãi):',
      contextLines,
      '',
      'QUY TẮC BẮT BUỘC:',
      '1. code viết HOA không dấu, không khoảng trắng. type chỉ nhận "percent" hoặc "amount".',
      '2. maxDiscount là trần giảm tối đa VNĐ (khi type="percent"), không giới hạn thì ghi null.',
      '3. categories (mảng tên nhóm) và skus (mảng mã SKU/id) để mảng rỗng [] nếu áp dụng toàn đơn.',
      '4. stackWithFlashSale: false nếu không áp dụng chung với hàng Flash Sale, true nếu cho cộng dồn.',
      '5. Chỉ trả về DUY NHẤT 1 khối JSON hợp lệ theo mẫu sau:',
      '',
      '```json',
      JSON.stringify(schemaExample, null, 2),
      '```',
      '',
      `Hoặc nếu xuất CSV, dùng đúng dòng tiêu đề: ${csvHeader}`,
    ].join('\n');
    return { id: featureId, brandName, prompt, schemaExample, csvHeader };
  }

  if (featureId === 'flash-sale') {
    const pricedProduct = existingProducts.find((p) => p.price > 0);
    const samplePrice = pricedProduct ? Math.max(1000, Math.round(pricedProduct.price * 0.75 / 1000) * 1000) : 99000;
    const schemaExample = {
      illustrative: false,
      minutes: 120,
      items: [
        {
          id: pricedProduct?.id || 'sp-01',
          sku: pricedProduct?.sku || 'SKU001',
          price: samplePrice,
          total: 50,
          sold: 18,
        },
      ],
    };
    const csvHeader = 'sku,id,price,total,sold';
    const prompt = [
      `Bạn là trợ lý lập danh sách Flash Sale chuẩn JSON cho Zalo Mini App của ${brandName}.`,
      '',
      'DANH SÁCH SẢN PHẨM HIỆN CÓ (CHỈ chọn sản phẩm từ danh sách này):',
      contextLines,
      '',
      'QUY TẮC BẮT BUỘC:',
      '1. Mỗi dòng phải khớp đúng "sku" hoặc "id" trong danh sách sản phẩm hiện có.',
      '2. Giá Flash Sale ("price") phải là số nguyên VNĐ > 0 và NHỎ HƠN giá bán thường.',
      '3. total > 0 và 0 <= sold <= total.',
      '4. Chỉ trả về DUY NHẤT 1 khối JSON hợp lệ theo mẫu sau:',
      '',
      '```json',
      JSON.stringify(schemaExample, null, 2),
      '```',
      '',
      `Hoặc nếu xuất CSV, dùng đúng dòng tiêu đề: ${csvHeader}`,
    ].join('\n');
    return { id: featureId, brandName, prompt, schemaExample, csvHeader };
  }

  // news
  const sampleProductId = existingProducts[0]?.id || '';
  const schemaExample = {
    illustrative: false,
    categories: ['Tin khuyến mãi', 'Cẩm nang'],
    articles: [
      {
        id: 'bai-uu-dai-thang-nay',
        title: `Ưu đãi nổi bật tháng này tại ${brandName}`,
        category: 'Tin khuyến mãi',
        image: 'bai-uu-dai-thang-nay.jpg',
        date: new Date().toLocaleDateString('vi-VN'),
        views: 120,
        ...(sampleProductId ? { product: sampleProductId } : {}),
        body: [
          'Đoạn mở đầu tóm tắt chương trình nổi bật.',
          'Đoạn chi tiết thời gian và cách tham gia ngay trên Zalo Mini App.',
        ],
      },
    ],
  };
  const csvHeader = 'id,title,category,date,product,image,body';
  const prompt = [
    `Bạn là trợ lý biên tập bài viết / tin tức chuẩn JSON cho Zalo Mini App của ${brandName}.`,
    '',
    'NGỮ CẢNH HIỆN CÓ:',
    contextLines,
    '',
    'QUY TẮC BẮT BUỘC:',
    '1. body là mảng các đoạn văn ngắn (2–5 đoạn). Không dùng thẻ HTML.',
    '2. Nếu bài viết giới thiệu một sản phẩm cụ thể, điền đúng mã id/sku vào trường "product".',
    '3. Tên ảnh gợi ý đặt trùng "id" bài viết để hệ thống tự ghép từ thư mục ảnh.',
    '4. Chỉ trả về DUY NHẤT 1 khối JSON hợp lệ theo mẫu sau:',
    '',
    '```json',
    JSON.stringify(schemaExample, null, 2),
    '```',
    '',
    `Hoặc nếu xuất CSV, dùng đúng dòng tiêu đề: ${csvHeader} (các đoạn trong body ngăn cách bằng ||)`,
  ].join('\n');
  return { id: featureId, brandName, prompt, schemaExample, csvHeader };
}

module.exports = {
  previewImport,
  applyImport,
  buildAiPrompt,
  parseCsv,
  parseMoney,
  normalizeToken,
  matchImage,
};
