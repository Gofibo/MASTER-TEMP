'use strict';
// Khuôn dữ liệu dùng chung cho kiểm tra gói, dữ liệu khách và biểu mẫu tự sinh.
const TYPES = new Set(['object', 'array', 'string', 'number', 'integer', 'boolean']);
const safeKey = (key) => /^[a-zA-Z][\w-]*$/.test(key) && !['constructor', 'prototype', '__proto__'].includes(key);
function checkSchema(schema, at = 'Dữ liệu', depth = 0) {
  const errors = [];
  if (!schema || typeof schema !== 'object' || Array.isArray(schema) || !TYPES.has(schema.type) || depth > 6) return [`${at}: khuôn dữ liệu không hợp lệ (tối đa 6 cấp).`];
  for(const name of ['title','description']) if(schema[name]!==undefined && (typeof schema[name]!=='string' || schema[name].length>1000)) errors.push(`${at}: ${name} cần là nội dung chữ ngắn.`);
  if (schema.type === 'object') {
    if (!schema.properties || typeof schema.properties !== 'object' || Array.isArray(schema.properties)) errors.push(`${at}: thiếu danh sách trường.`);
    else if(Object.keys(schema.properties).length>100) errors.push(`${at}: tối đa 100 trường mỗi nhóm.`);
    else for (const [key, field] of Object.entries(schema.properties)) {
      if (!safeKey(key)) errors.push(`${at}: tên trường không hợp lệ: ${key}.`);
      else errors.push(...checkSchema(field, `${at}.${key}`, depth + 1));
    }
    if (schema.required !== undefined && (!Array.isArray(schema.required) || schema.required.some((key) => !Object.hasOwn(schema.properties || {}, key)))) errors.push(`${at}: required phải chứa tên trường có thật.`);
  }
  if (schema.type === 'array') errors.push(...checkSchema(schema.items, `${at}[]`, depth + 1));
  if (schema.enum && (!Array.isArray(schema.enum) || !schema.enum.length || schema.enum.some((value) => value !== null && typeof value === 'object'))) errors.push(`${at}: danh sách lựa chọn không đúng.`);
  for (const name of ['minimum', 'maximum', 'minItems', 'maxItems', 'minLength', 'maxLength']) if (schema[name] !== undefined && (!Number.isFinite(schema[name]) || (name !== 'minimum' && name !== 'maximum' && schema[name] < 0))) errors.push(`${at}: ${name} không hợp lệ.`);
  if (schema.format !== undefined && !['image', 'textarea', 'date', 'time'].includes(schema.format)) errors.push(`${at}: kiểu nhập không được hỗ trợ.`);
  if (schema.format === 'image' && schema.type !== 'string') errors.push(`${at}: ảnh phải là trường chữ.`);
  return errors;
}
function validate(schema, value, at = schema?.title || 'Dữ liệu') {
  if (!schema) return [];
  if (value === null && schema.nullable) return [];
  const errors = [], type = schema.type;
  const matches = type === 'object' ? value && typeof value === 'object' && !Array.isArray(value) : type === 'array' ? Array.isArray(value) : type === 'integer' ? Number.isSafeInteger(value) : typeof value === type && (type !== 'number' || Number.isFinite(value));
  if (!matches) return [`${at}: cần ${ {object:'nhóm dữ liệu',array:'danh sách',string:'nội dung chữ',number:'số',integer:'số nguyên',boolean:'bật/tắt'}[type] }${schema.nullable ? ' hoặc để trống' : ''}.`];
  if (schema.enum && !schema.enum.includes(value)) errors.push(`${at}: giá trị chưa có trong danh sách lựa chọn.`);
  if (type === 'object') {
    for (const key of schema.required || []) if (value[key] === undefined || value[key] === '') errors.push(`${at}: thiếu ${schema.properties[key].title || key}.`);
    for (const key of Object.keys(value)) if (!safeKey(key)) errors.push(`${at}: tên trường không hợp lệ.`);
    for (const [key, field] of Object.entries(schema.properties)) if (value[key] !== undefined) errors.push(...validate(field, value[key], `${at} › ${field.title || key}`));
    if (schema.additionalProperties === false) for (const key of Object.keys(value)) if (!Object.hasOwn(schema.properties, key)) errors.push(`${at}: trường ${key} không nằm trong khuôn.`);
  } else if (type === 'array') {
    if (value.length > (schema.maxItems ?? 500) || value.length < (schema.minItems ?? 0)) errors.push(`${at}: số mục phải từ ${schema.minItems ?? 0} đến ${schema.maxItems ?? 500}.`);
    else value.forEach((item, index) => errors.push(...validate(schema.items, item, `${at} ${index + 1}`)));
  } else if (type === 'string') {
    if (value.length > (schema.maxLength ?? 10000) || value.length < (schema.minLength ?? 0)) errors.push(`${at}: độ dài chưa đúng.`);
    if (schema.format === 'image' && value && (!/^assets\/[\w./-]+$/.test(value) || value.includes('..'))) errors.push(`${at}: ảnh phải nằm trong thư mục assets.`);
  } else if (type === 'number' || type === 'integer') {
    if ((schema.minimum !== undefined && value < schema.minimum) || (schema.maximum !== undefined && value > schema.maximum)) errors.push(`${at}: số nằm ngoài giới hạn cho phép.`);
  }
  return errors;
}
module.exports = { checkSchema, validate, safeKey };
