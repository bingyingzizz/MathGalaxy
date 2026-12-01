/* 公开构建隐私门自测（离线；只用合成哨兵，不读任何真实私人批注）。
   用法：bun tools/inline-scripts.selftest.mjs */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { inlineScripts, isPrivateLocal, leakedPrivateFiles, LOCAL_STUB } from './inline-scripts.mjs';

const SENTINEL = 'SENTINEL_PRIVATE_NOTE_7f3a9c';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mg-priv-'));
try {
  fs.mkdirSync(path.join(tmp, 'src/data/local'), { recursive: true });
  fs.mkdirSync(path.join(tmp, 'src/core'), { recursive: true });
  fs.writeFileSync(path.join(tmp, 'src/core/a.js'), 'window.CORE_OK = 1;');
  fs.writeFileSync(path.join(tmp, 'src/data/local/annotations.js'), `window.MG.localNotes = { 'x': '${SENTINEL}' };`);
  fs.writeFileSync(path.join(tmp, 'src/data/local/other-private.js'), `/* ${SENTINEL}-2 */`);
  fs.writeFileSync(path.join(tmp, 'src/data/local/annotations.example.js'), 'window.EXAMPLE_OK = 1;');
  const html = [
    '<script src="src/core/a.js"></script>',
    '<script src="src/data/local/annotations.js"></script>',
    '<script src="./src/data/local/other-private.js"></script>',
    '<script src="src/data/local/annotations.example.js"></script>',
  ].join('\n');

  assert(isPrivateLocal('src/data/local/annotations.js'));
  assert(isPrivateLocal('./src/data/local/x.js'));
  assert(isPrivateLocal('src\\data\\local\\x.js'));
  assert(!isPrivateLocal('src/data/local/annotations.example.js'));
  assert(!isPrivateLocal('src/data/packs/01.js'));

  // 公开构建（默认）：哨兵不进产物；公共脚本与 example 照常内联；占位脚本存在
  const pub = inlineScripts(html, tmp);
  assert(!pub.html.includes(SENTINEL), '哨兵泄漏进公开构建');
  assert(pub.html.includes('CORE_OK') && pub.html.includes('EXAMPLE_OK'));
  assert(pub.html.includes(LOCAL_STUB));
  assert.equal(pub.privateExcluded.length, 2);
  assert.deepEqual(pub.missing, []);
  assert.deepEqual(leakedPrivateFiles(pub.html, tmp), []);

  // 私人自用构建（显式开关）：内联，且泄漏检测能发现
  const priv = inlineScripts(html, tmp, { withLocal: true });
  assert(priv.html.includes(SENTINEL));
  assert.equal(priv.privateIncluded.length, 2);
  assert.deepEqual(leakedPrivateFiles(priv.html, tmp).sort(), ['src/data/local/annotations.js', 'src/data/local/other-private.js']);

  // 空私人文件不触发误报
  fs.writeFileSync(path.join(tmp, 'src/data/local/other-private.js'), '   \n');
  assert.deepEqual(leakedPrivateFiles(pub.html, tmp), []);

  // 本地文件原封不动（构建逻辑从不写它）
  assert(fs.readFileSync(path.join(tmp, 'src/data/local/annotations.js'), 'utf8').includes(SENTINEL));
  console.log('✓ 公开构建隐私门自测通过（哨兵不进公开构建 / 自用开关 / 泄漏检测 / example 放行 / 本地文件不动）');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
