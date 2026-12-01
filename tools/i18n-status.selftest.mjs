/* i18n-status --rebump 自测（离线、零计费、不写仓库）：
   ① 纯函数：键/值的单双引号、无指纹、已是目标版本、重复执行；
   ② 端到端（临时副本）：版本 +1 → 四个文件（含 edge-notes）全部迁移、译文不变、指纹不变、状态不变；
      重复执行 = 无改动；指纹被篡改 → 拒绝且一个字节都不写。
   用法：bun tools/i18n-status.selftest.mjs */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { bumpBasedOn } from './i18n-rebump-lib.mjs';

/* ① */
const A = `a: { status: 'draft', basedOn: 'v1.0.0#0123abcd', reviewed: null }
b: { status: "draft", basedOn: "v1.0.0#0123abcd" }
"c": { "status": "draft", "basedOn": "v1.0.0#89abcdef" }
d: { basedOn: 'v1.0.0' }
e: { basedOn: 'v2.0.0#0123abcd' }
note: { en: "see basedOn of the other record", status: 'draft', basedOn: 'v1.0.0#0123abcd' }`;
const r1 = bumpBasedOn(A, 'v2.0.0');
assert.equal(r1.changed, 5);
assert.equal(r1.out, A.replaceAll('v1.0.0', 'v2.0.0'));
assert.equal(bumpBasedOn(r1.out, 'v2.0.0').changed, 0);
assert.equal(bumpBasedOn(r1.out, 'v2.0.0').out, r1.out);

/* ② */
const ROOT = path.resolve(import.meta.dirname, '..');
/* 数据来源（src 与版本快照）可指到别的树（例如集成沙箱）：MG_SELFTEST_DATA_ROOT；工具文件总用本仓库的。 */
const DATA = process.env.MG_SELFTEST_DATA_ROOT ? path.resolve(process.env.MG_SELFTEST_DATA_ROOT) : ROOT;
const FILES = ['abstracts', 'statements', 'docs', 'edge-notes'].map(n => `src/data/i18n/${n}.en.js`);
function copyTree(dst) {
  fs.cpSync(path.join(DATA, 'src'), path.join(dst, 'src'), { recursive: true });
  fs.mkdirSync(path.join(dst, 'tools'), { recursive: true });
  for (const f of ['i18n-status.mjs', 'i18n-rebump-lib.mjs'])
    fs.copyFileSync(path.join(ROOT, 'tools', f), path.join(dst, 'tools', f));
  fs.copyFileSync(path.join(DATA, 'tools/ids.snapshot.json'), path.join(dst, 'tools/ids.snapshot.json'));
}
const run = (dir, ...args) => spawnSync(process.execPath, [path.join(dir, 'tools/i18n-status.mjs'), ...args],
  { cwd: dir, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const status = dir => { const r = run(dir, '--json'); assert.equal(r.status, 0, r.stderr); return JSON.parse(r.stdout); };
const NEXT = 'v9.9.9';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mg-i18n-selftest-'));
try {
  const a = path.join(tmp, 'a'); copyTree(a);
  const before = status(a);
  assert(before.rows.some(r => r.file === 'edge-notes'), 'edge-notes rows must be reported');
  const snapP = path.join(a, 'tools/ids.snapshot.json');
  const snap = JSON.parse(fs.readFileSync(snapP, 'utf8')); snap.version = NEXT;
  fs.writeFileSync(snapP, JSON.stringify(snap, null, 2));
  const texts = FILES.map(f => fs.readFileSync(path.join(a, f), 'utf8'));
  const dry = run(a, '--rebump'); assert.equal(dry.status, 0);
  FILES.forEach((f, i) => assert.equal(fs.readFileSync(path.join(a, f), 'utf8'), texts[i], '干跑不得写文件'));
  const real = run(a, '--rebump', '--apply'); assert.equal(real.status, 0, real.stdout + real.stderr);
  FILES.forEach((f, i) => {
    const now = fs.readFileSync(path.join(a, f), 'utf8');
    assert.equal(now, bumpBasedOn(texts[i], NEXT).out);
    assert.equal(bumpBasedOn(now, NEXT).changed, 0, f + ' 仍有旧版本段');
  });
  const after = status(a);
  assert.equal(after.errs.length, 0);
  const norm = r => [r.file, r.id, r.field, r.state, r.basedOn.replace(/^[^#]*/, ''), r.fpBad];
  assert.deepEqual(after.rows.map(norm), before.rows.map(norm), '状态/指纹/条数必须不变');
  assert(after.rows.every(r => r.basedOn.split('#')[0] === NEXT && r.state !== 'stale' && !r.fpBad));
  const again = run(a, '--rebump', '--apply'); assert.equal(again.status, 0);
  FILES.forEach(f => assert(!/改成/.test(again.stdout)));
  const snap2 = FILES.map(f => fs.readFileSync(path.join(a, f), 'utf8'));
  run(a, '--rebump', '--apply');
  FILES.forEach((f, i) => assert.equal(fs.readFileSync(path.join(a, f), 'utf8'), snap2[i], '重复执行必须幂等'));

  /* 指纹被篡改 → 拒绝，且不写 */
  const b = path.join(tmp, 'b'); copyTree(b);
  const sp = path.join(b, 'tools/ids.snapshot.json');
  const sb = JSON.parse(fs.readFileSync(sp, 'utf8')); sb.version = NEXT; fs.writeFileSync(sp, JSON.stringify(sb, null, 2));
  const ep = path.join(b, 'src/data/i18n/edge-notes.en.js');
  const et = fs.readFileSync(ep, 'utf8');
  const bad = et.replace(/(basedOn: ["'][^"'#]+#)([0-9a-f]{8})/, (_, p, h) => p + (h === '00000000' ? '11111111' : '00000000'));
  assert.notEqual(bad, et); fs.writeFileSync(ep, bad);
  const others = FILES.filter(f => !f.includes('edge-notes')).map(f => fs.readFileSync(path.join(b, f), 'utf8'));
  const rej = run(b, '--rebump', '--apply');
  assert.equal(rej.status, 1, '指纹不符必须拒绝');
  assert.equal(fs.readFileSync(ep, 'utf8'), bad, '拒绝时不得写 edge-notes');
  FILES.filter(f => !f.includes('edge-notes')).forEach((f, i) => assert.equal(fs.readFileSync(path.join(b, f), 'utf8'), others[i], '拒绝时不得写其他文件'));
  /* ⛔ --rebump 与 --ids 同用 → 拒绝（exit 2）且不写；指纹被篡改的记录在 --ids 之外也不得被放过 */
  const c = path.join(tmp, 'c'); copyTree(c);
  const cs = path.join(c, 'tools/ids.snapshot.json');
  const sc = JSON.parse(fs.readFileSync(cs, 'utf8')); sc.version = NEXT; fs.writeFileSync(cs, JSON.stringify(sc, null, 2));
  const cp = path.join(c, 'src/data/i18n/edge-notes.en.js');
  const ct = fs.readFileSync(cp, 'utf8');
  fs.writeFileSync(cp, ct.replace(/(basedOn: ["'][^"'#]+#)([0-9a-f]{8})/, (_, p, h) => p + (h === '00000000' ? '11111111' : '00000000')));
  const cAll = FILES.map(f => fs.readFileSync(path.join(c, f), 'utf8'));
  const idsRej = run(c, '--rebump', '--ids', 'ax.ext', '--apply');
  assert.equal(idsRej.status, 2, '--rebump --ids 必须拒绝');
  FILES.forEach((f, i) => assert.equal(fs.readFileSync(path.join(c, f), 'utf8'), cAll[i], '--ids 拒绝时不得写 ' + f));

  /* 无效元数据（docs 文件里一条非法 basedOn）→ 四个文件都不写，也不留临时文件 */
  const d2 = path.join(tmp, 'd'); copyTree(d2);
  const ds = path.join(d2, 'tools/ids.snapshot.json');
  const sd = JSON.parse(fs.readFileSync(ds, 'utf8')); sd.version = NEXT; fs.writeFileSync(ds, JSON.stringify(sd, null, 2));
  const dp = path.join(d2, 'src/data/i18n/docs.en.js');
  fs.writeFileSync(dp, fs.readFileSync(dp, 'utf8').replace(/basedOn: '[^']+'/, "basedOn: 'bogus'"));
  const dAll = FILES.map(f => fs.readFileSync(path.join(d2, f), 'utf8'));
  const inv = run(d2, '--rebump', '--apply');
  assert.notEqual(inv.status, 0, '非法元数据必须失败');
  FILES.forEach((f, i) => assert.equal(fs.readFileSync(path.join(d2, f), 'utf8'), dAll[i], '失败时不得留下半更新：' + f));
  assert(!fs.readdirSync(path.join(d2, 'src/data/i18n')).some(n => n.endsWith('.rebump-tmp')), '不得残留临时文件');
  console.log('✓ i18n-status --rebump 自测通过（纯函数 + 端到端 + 指纹拒绝 + 幂等）');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
