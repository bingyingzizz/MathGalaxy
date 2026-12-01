/* i18n-rebump-lib 纯函数自测（离线、不碰仓库）：语法感知的 basedOn 重基线。
   用法：bun tools/i18n-rebump-lib.selftest.mjs */
import assert from 'node:assert/strict';
import { bumpBasedOn, findBasedOn, validateBasedOn } from './i18n-rebump-lib.mjs';

const BT = '`';
const A = [
  "a: { status: 'draft', basedOn: 'v1.0.0#0123abcd', reviewed: null }",
  'b: { status: "draft", basedOn: "v1.0.0#0123abcd" }',
  '"c": { "status": "reviewed", "basedOn": "v1.0.0#89abcdef" }',
  "d: { basedOn: 'v1.0.0' }",
  "e: { basedOn: 'v2.0.0#0123abcd' }",
  "// comment: basedOn: 'v1.0.0#aaaaaaaa' must stay",
  '/* block: "basedOn": "v1.0.0#bbbbbbbb" must stay */',
  'note: { en: "text says basedOn: \'v1.0.0#cccccccc\' and \\"basedOn\\": \\"v1.0.0\\"", status: \'draft\', basedOn: \'v1.0.0#0123abcd\' }',
  'tpl: { en: ' + BT + "basedOn: 'v1.0.0#dddddddd'" + BT + ", basedOn: 'v1.0.0#0123abcd' }",
].join('\n');

// 只有 6 处真元数据被改（a b c d note tpl）；e 已是目标版本
const r1 = bumpBasedOn(A, 'v2.0.0');
assert.equal(r1.changed, 6);
assert.equal(findBasedOn(A).length, 7);   // a b c d e note tpl（注释、字符串内的不算）

// 注释 / 译文字符串 / 模板串里的字样一字不动
for (const keep of [
  "// comment: basedOn: 'v1.0.0#aaaaaaaa' must stay",
  '/* block: "basedOn": "v1.0.0#bbbbbbbb" must stay */',
  "text says basedOn: 'v1.0.0#cccccccc' and \\\"basedOn\\\": \\\"v1.0.0\\\"",
  BT + "basedOn: 'v1.0.0#dddddddd'" + BT,
]) assert(r1.out.includes(keep), '不得改动：' + keep);

// 引号形态、指纹、状态原样
assert(r1.out.includes("status: 'draft', basedOn: 'v2.0.0#0123abcd', reviewed: null"));
assert(r1.out.includes('status: "draft", basedOn: "v2.0.0#0123abcd"'));
assert(r1.out.includes('"status": "reviewed", "basedOn": "v2.0.0#89abcdef"'));
assert(r1.out.includes("d: { basedOn: 'v2.0.0' }"));
assert(r1.out.includes("e: { basedOn: 'v2.0.0#0123abcd' }"));

// 去掉 basedOn 值之外的所有改动 = 与原文逐字相同
const strip = s => s.replace(/v[12]\.0\.0/g, 'V');
// （译文串里的 v1.0.0 也被 strip 成 V，两边一致；其余字符必须完全相同）
assert.equal(strip(r1.out), strip(A));

// 幂等；已是目标版本 = 0 处
assert.equal(bumpBasedOn(r1.out, 'v2.0.0').changed, 0);
assert.equal(bumpBasedOn(r1.out, 'v2.0.0').out, r1.out);

// 非法元数据一律抛错，不静默跳过
for (const bad of [
  "x: { basedOn: 'dev#0123abcd' }",
  "x: { basedOn: 'v1.0.0#XYZ' }",
  "x: { basedOn: 'v1.0#0123abcd' }",
  "x: { basedOn: 'v1.0.0#0123ABCD' }",
  'x: { basedOn: 5 }',
]) assert.throws(() => bumpBasedOn(bad, 'v2.0.0'), undefined, '非法元数据必须抛错：' + bad);
assert.throws(() => validateBasedOn("x: 'unterminated"), undefined, '未闭合字符串必须抛错');
assert.throws(() => bumpBasedOn(A, 'v2'), undefined, '目标版本格式');

console.log('✓ i18n-rebump-lib 自测通过（语法感知 / 引号 / 注释与译文串不动 / 非法元数据 / 幂等）');
