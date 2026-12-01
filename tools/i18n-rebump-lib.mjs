/* 数学星图 · basedOn 版本段机械重基线的纯函数（供 i18n-status.mjs --rebump 与自测共用）
   语法感知：先把源码切成 字符串 / 注释 / 模板串 / 标识符 / 标点，只改「属性名是 basedOn 的值」
   那一个字符串记号；译文字符串里、注释里出现的 basedOn 字样一律不动（它们根本不是属性记号）。
   - 键可为标识符或带引号字符串；值可用单/双引号。
   - 指纹段（#xxxxxxxx）原样保留；已是目标版本的不动（重复执行 = 无改动）。
   - 值不符合 `vX.Y.Z` 或 `vX.Y.Z#8位小写十六进制` 的元数据 → 抛错（不静默跳过）。 */
export const BASEDON_VALUE_RX = /^(v\d+\.\d+\.\d+)(#[0-9a-f]{8})?$/;

/** 把 src 切成记号（只含定位所需信息）。 */
export function tokenize(src) {
  const toks = [];
  let i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === ' ' || c === '\t' || c === '\n' || c === '\r' || c === '﻿') { i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') {
      const e = src.indexOf('*/', i + 2);
      if (e < 0) throw new Error('未闭合的块注释，偏移 ' + i);
      i = e + 2; continue;
    }
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < n && src[j] !== c) {
        if (src[j] === '\\') j++;
        else if (c !== '`' && src[j] === '\n') throw new Error('字符串里出现换行，偏移 ' + i);
        j++;
      }
      if (j >= n) throw new Error('未闭合的字符串，偏移 ' + i);
      toks.push({ t: 'str', q: c, s: i, e: j + 1, v: src.slice(i + 1, j) });
      i = j + 1; continue;
    }
    if (/[A-Za-z_$]/.test(c)) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_$]/.test(src[j])) j++;
      toks.push({ t: 'id', s: i, e: j, v: src.slice(i, j) });
      i = j; continue;
    }
    toks.push({ t: 'p', s: i, e: i + 1, v: c });
    i++;
  }
  return toks;
}

/** 找出所有 basedOn 属性值记号：[{ start, end, q, value }]。 */
export function findBasedOn(src) {
  const toks = tokenize(src);
  const out = [];
  for (let k = 0; k + 2 < toks.length; k++) {
    const key = toks[k];
    const isKey = (key.t === 'id' && key.v === 'basedOn') || (key.t === 'str' && key.q !== '`' && key.v === 'basedOn');
    if (!isKey || toks[k + 1].v !== ':' || toks[k + 1].t !== 'p') continue;
    const val = toks[k + 2];
    if (val.t !== 'str' || val.q === '`') throw new Error('basedOn 的值不是字符串，偏移 ' + val.s);
    out.push({ start: val.s, end: val.e, q: val.q, value: val.v });
  }
  return out;
}

/** 校验：所有 basedOn 值格式合法。返回记录数；非法则抛错（含行号）。 */
export function validateBasedOn(src, label = '') {
  const recs = findBasedOn(src);
  for (const r of recs) {
    if (!BASEDON_VALUE_RX.test(r.value)) {
      const line = src.slice(0, r.start).split('\n').length;
      throw new Error(`${label} 第 ${line} 行：basedOn 值 ${JSON.stringify(r.value)} 不合法`);
    }
  }
  return recs.length;
}

/** 返回 { out, changed }：把版本段不是 version 的 basedOn 换成 version（指纹段不动）。 */
export function bumpBasedOn(src, version, label = '') {
  validateBasedOn(src, label);
  if (!/^v\d+\.\d+\.\d+$/.test(version)) throw new Error('目标版本格式不对：' + version);
  const recs = findBasedOn(src);
  let out = '';
  let last = 0;
  let changed = 0;
  for (const r of recs) {
    const m = BASEDON_VALUE_RX.exec(r.value);
    if (m[1] === version) continue;
    out += src.slice(last, r.start) + r.q + version + (m[2] || '') + r.q;
    last = r.end;
    changed++;
  }
  out += src.slice(last);
  return { out, changed };
}
