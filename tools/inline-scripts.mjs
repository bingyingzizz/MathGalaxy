/* 数学星图 · 单文件构建的 <script src> 内联（供 tools/build.mjs 与自测共用）
   ⭐ 隐私门（2026-12-01，Task 4H.6）：`src/data/local/` 下除 `*.example.js` 之外的文件是
   **私人本地文件**（git 忽略，如私人批注）。公开构建物 `dist/mathgalaxy.html` 默认**按构造**
   不内联它们——换成一个只定义空 `MG.localNotes` 的占位脚本，让加载链路上有合法目标。
   本地双击 `index.html` 仍直接加载真实文件；要在**私人**单文件里带上它，显式传 `--with-local-notes`
   （此时构建会提醒：产物含私人内容，不得提交/发布）。 */
import fs from 'node:fs';
import path from 'node:path';

export const LOCAL_DIR = 'src/data/local/';
export const LOCAL_STUB = '<script>\n/* 私人本地文件未内联（公开构建）。 */\nwindow.MG = window.MG || {};\nwindow.MG.localNotes = window.MG.localNotes || {};\n</script>';

export function isPrivateLocal(src) {
  const norm = String(src).replace(/\\/g, '/').replace(/^\.\//, '');
  return norm.startsWith(LOCAL_DIR) && !/\.example\.js$/.test(norm);
}

/** 把 html 里的 `<script src="…"></script>` 内联；返回 { html, missing, privateExcluded, privateIncluded }。 */
export function inlineScripts(html, root, { withLocal = false } = {}) {
  const missing = [];
  const privateExcluded = [];
  const privateIncluded = [];
  const out = html.replace(/<script src="([^"]+)"><\/script>/g, (m, src) => {
    if (isPrivateLocal(src)) {
      if (!withLocal) { privateExcluded.push(src); return LOCAL_STUB; }
      privateIncluded.push(src);
    }
    const f = path.join(root, src);
    if (!fs.existsSync(f)) { missing.push(src); return m; }
    return '<script>\n' + fs.readFileSync(f, 'utf8') + '\n</script>';
  });
  return { html: out, missing, privateExcluded, privateIncluded };
}

/** 兜底校验：公开构建物里不得出现任何私人本地文件的内容（空文件忽略）。返回泄漏的文件名。 */
export function leakedPrivateFiles(html, root) {
  const dir = path.join(root, LOCAL_DIR);
  if (!fs.existsSync(dir)) return [];
  const leaks = [];
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.js') || /\.example\.js$/.test(f)) continue;
    const text = fs.readFileSync(path.join(dir, f), 'utf8').trim();
    if (text && html.includes(text)) leaks.push(LOCAL_DIR + f);
  }
  return leaks;
}
