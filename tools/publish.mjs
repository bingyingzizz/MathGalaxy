#!/usr/bin/env bun
/* ==========================================================================
   数学星图 · 发布到 GitHub Pages
   --------------------------------------------------------------------------
   产出站点结构（dist-site/），然后推到站点仓库。

     <user>.github.io/                ← 个人网站根
       index.html                     ← 首页（模板在 site/index.html）
       read.html                      ← 阅读页（模板在 site/read.html）
       assets/site.css  read.css
       mathgalaxy/
         index.html                   ← 数学星图（自包含单文件）
         graph.json  graph.md  llms.txt   ← 给 AI 的接口文件

   站点自己的 HTML / CSS 都在 **site/** 里，这个脚本只干三件事：
     ① 把 dist/ 的产物摆到该在的位置；
     ② 把 {{占位符}} 换成真数字（规模、更新日期、链接）；
     ③ 把「怎么读这张图」那几份 .md/.txt 在**构建期**渲染成 HTML 塞进 read.html。
   为什么第 ③ 步不在浏览器里做：那样双击 dist-site/index.html 就打不开阅读页
   （file:// 下 fetch 被拦），而站点必须能离线双击打开。

   用法：
     bun tools/publish.mjs              组装 + 推送
     bun tools/publish.mjs --stage      只组装到本地 dist-site/（离线可用）
     bun tools/publish.mjs --stage --no-build
                                        跳过完整重建，拿现有 dist/ 直接组装
                                        （改站点样式时用；内容改动别走这条路）
     bun tools/publish.mjs --site <仓库>  换一个站点仓库（默认 <user>.github.io）

   本脚本不依赖 shell 的命令查找：bun 直接用「正在跑本脚本的那个 bun」，
   git 按「PATH → 常见安装位置」解析。要覆盖就设环境变量 MG_BUN / MG_GIT。

   注意：站点是**公开**的，发布的是 dist/ 的产物（星图 + 给 AI 的接口文件）。
        私人物料（_pdf/、_tools/）不进 dist，所以不会被发布。
   ========================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { renderDoc, esc } from './md.mjs';
import { buildSitePages } from './sitepages.mjs';
import { writeWebDiscovery, linkDiscovery } from './ai-api/web-discovery.mjs';
import { buildAtlasPages, graphSnapshot, skySvg, siteLlms } from './siteatlas.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SRC = path.join(ROOT, 'src');
/* 组装目录。默认 `dist-site/`；`MG_STAGE` 可以换到别的盘 ——
   ⚠️ 见下面「清空」那段的说明：本机 `H:` 是**机械硬盘**，跑 git 比 `C:`（NVMe）慢。 */
const STAGE = process.env.MG_STAGE ? path.resolve(process.env.MG_STAGE) : path.join(ROOT, 'dist-site');
const SITE = path.join(ROOT, 'site');

const args = process.argv.slice(2);
const onlyStage = args.includes('--stage');
const noBuild = args.includes('--no-build');
const siteArg = args.indexOf('--site');
const USER = process.env.MG_USER || 'bingyingzizz';
const SITE_REPO = siteArg >= 0 ? args[siteArg + 1] : `${USER}.github.io`;
const SITE_URL = `https://github.com/${USER}/${SITE_REPO}.git`;
const LIVE_URL = SITE_REPO === `${USER}.github.io`
  ? `https://${USER}.github.io/`
  : `https://${USER}.github.io/${SITE_REPO}/`;

/* ------------------------------------------------------- 找 bun / git */
/**
 * 解析外部命令的位置，按「环境变量 → PATH → 常见安装位置」的顺序来。
 *
 * 为什么不直接用裸名字去 spawn：命令查找依赖环境 —— 比如本机 shell 的
 * PATHEXT 是坏的（只有 .CPL），`where git` / `Get-Command git` 都找不到，
 * 虽然 spawn 恰好还能找到。自己解析一次，行为可预期，找不到时也能给出
 * 「照着做就能修好」的提示，而不是让 build / push 莫名其妙地失败。
 */
function findExe(envVar, exeName, candidates) {
  const custom = process.env[envVar];
  if (custom) return fs.existsSync(custom) ? custom : null;
  if (spawnSync(exeName, ['--version'], { stdio: 'ignore' }).status === 0) return exeName;
  for (const c of candidates) if (c && fs.existsSync(c)) return c;
  return null;
}

// 我们自己就跑在 bun 上 → process.execPath 就是 bun 本身，最可靠
const BUN = process.env.MG_BUN || process.execPath || 'bun';
const GIT = findExe('MG_GIT', 'git', [
  'C:\\Program Files\\Git\\cmd\\git.exe',
  'C:\\Program Files (x86)\\Git\\cmd\\git.exe',
  process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Programs', 'Git', 'cmd', 'git.exe'),
  'H:\\Git\\cmd\\git.exe',                       // ← 本机的 git 装在 H: 盘
]);

if (!GIT) {
  console.error('找不到 git。装一个，或用环境变量指定，例如：');
  console.error('  set MG_GIT=H:\\Git\\cmd\\git.exe');
  process.exit(1);
}
console.log(`   工具链：bun=${BUN}　git=${GIT}`);

/* ---------------------------------------------------------------- 构建 */
function run(cmd, argv, cwd, quiet = false) {
  const r = spawnSync(cmd, argv, { cwd, stdio: quiet ? 'ignore' : 'inherit' });
  return r.status === 0;
}

/* ------------------------------------------------ sitemap 用的「最后改动」 */
/* ⚠️ 原来所有 URL 的 lastmod 都是**构建日期**（`meta.generated` 前十位）——
   每次发布 723 条一起「变」，等于没有信息（用户 2026-10-16 指出）。
   现在按**内容**算：某个路径最后一次被提交的日期。
     · 概念页 → 定义这个节点的 pack 文件
     · 其余页 → 它自己的源文件（site/*.html、dist/*.md…）
     · 拿不到 git 信息（浅克隆 / 不是 git 仓库 / 文件没提交过）⇒ 那一条**不写 lastmod**：
       sitemap 里 lastmod 是可选字段，写个假的比不写更糟。 */
const dateCache = new Map();
function gitDate(rel) {
  if (dateCache.has(rel)) return dateCache.get(rel);
  let out = '';
  try {
    const r = spawnSync(GIT, ['log', '-1', '--format=%cs', '--', rel],
      { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const d = r.status === 0 && r.stdout ? String(r.stdout).trim() : '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) out = d;
  } catch (_) { out = ''; }                      // 取不到就当没有
  dateCache.set(rel, out);
  return out;
}

/* 节点 id → 它在哪个 pack 里（节点分散在几十个内容包里 ⇒ 日期才有区分度） */
const packDir = path.join(SRC, 'data', 'packs');
const packsOfId = new Map();
let packDates = 0;
try {
  for (const f of fs.readdirSync(packDir).filter((x) => x.endsWith('.js'))) {
    const rel = 'src/data/packs/' + f;
    const t = fs.readFileSync(path.join(packDir, f), 'utf8');
    const re = /\bid\s*:\s*['"]([A-Za-z0-9._-]+)['"]/g;
    let m;
    while ((m = re.exec(t))) {
      if (!packsOfId.has(m[1])) packsOfId.set(m[1], []);
      packsOfId.get(m[1]).push(rel);
    }
  }
  for (const rel of new Set([...packsOfId.values()].flat())) if (gitDate(rel)) packDates++;
} catch (_) { /* 没有 packs 目录就整条不算 */ }
/** 某个节点页的日期 = 提到它的那些 pack 里**最晚**的那个 */
function nodeDate(id) {
  const rels = packsOfId.get(id) || [];
  let best = '';
  for (const rel of rels) {
    const d = gitDate(rel);
    if (d && d > best) best = d;
  }
  return best;
}

if (noBuild) {
  console.log('① 跳过构建（--no-build）：直接拿现有 dist/ 组装');
} else {
  console.log('① 先跑一遍构建…');
  if (!run(BUN, [path.join(ROOT, 'tools', 'build.mjs')], ROOT)) {
    console.error('构建失败'); process.exit(1);
  }
}

/* ---------------------------------------------------------------- 组装 */
console.log('② 组装站点…');
// ⚠️ Windows 上 dist-site 可能正被别的东西占着（比如拿 _tools/site-srv.mjs
// 起服务在验证产物）：删到一半会抛 EBUSY。重试几次；删不掉也**不算失败** ——
// 里面的内容已经清干净了，紧接着就会重新铺一遍。
//
// ⚠️⚠️ 清空时**必须留下 `.git`**。冷仓库每次都要重写 1300 个对象，纯属白干。
// 本机 `H:` 是**机械硬盘（WDC WD40EZRZ, SATA）**，`C:` 是 NVMe SSD ——
// 200 个文件跑 `git add`：H: 约 4 秒 / C: 约 1 秒，这是机械盘的正常差距。
// ⛔ 2026-10-08 这里曾写着「H: 慢 50 倍」，那是**误判**：当时测到 51.5 秒，
//    真凶是 Steam 正在下载、把这块机械盘占满。加一条：排除后台 I/O 之前，
//    别把「慢」归给盘。把 `.git` 一起删掉还会因中途超时留下 `index.lock`，
//    下一次直接 `fatal: Unable to create index.lock`。
// 留着对象库，后续发布只写「这次变了的那几个」。
fs.mkdirSync(STAGE, { recursive: true });
for (const e of fs.readdirSync(STAGE, { withFileTypes: true })) {
  if (e.name === '.git') continue;
  try {
    fs.rmSync(path.join(STAGE, e.name), { recursive: true, force: true, maxRetries: 6, retryDelay: 180 });
  } catch (err) {
    console.log(`   ⚠️ dist-site/${e.name} 删不干净（${err.code || err.message}）—— 继续，内容会整个覆盖`);
  }
}
fs.mkdirSync(path.join(STAGE, 'assets'), { recursive: true });
fs.mkdirSync(path.join(STAGE, 'mathgalaxy'), { recursive: true });

// 星图本体
/* 星图壳（dist/mathgalaxy.html）里的 `href="read.html"` 是**相对仓根**写的 —— 本地
   双击 H:/MathGalaxy/index.html 时它指向旁边的 site/read.html，是对的；但搬到线上后
   这页是 `/mathgalaxy/index.html`，`read.html` 会解析成 `/mathgalaxy/read.html`（不存在），
   阅读页其实在站点根 `/read.html`。所以组装时把这一个相对路径改深一层。
   ⛔ 不改仓根 index.html 本身：那会弄坏 file:// 双击打开的用法。 */
{
  const appSrc = path.join(DIST, 'mathgalaxy.html');
  const appHtml = fs.readFileSync(appSrc, 'utf8').replace(/(href=")read\.html/g, '$1../read.html');
  fs.writeFileSync(path.join(STAGE, 'mathgalaxy', 'index.html'), appHtml);
  // The standalone loader checks this optional manifest on startup.
  const externalDir = path.join(STAGE, 'mathgalaxy', 'src/data/external');
  fs.mkdirSync(externalDir, { recursive: true });
  fs.writeFileSync(path.join(externalDir, 'index.json'), JSON.stringify({ packs: [] }));
}
for (const f of ['graph.json', 'graph.md', 'llms.txt', 'layout.json', 'policy.md', 'reading.md', 'hubs.md', 'hubs-full.md', 'index.md',
                 'notation.md', 'notation-full.md', 'alias.md', 'gaps.md', 'audit.md', 'LICENSE.txt', 'LICENSE-CC-BY-4.0.txt']) {
  const src = path.join(DIST, f);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(STAGE, 'mathgalaxy', f));
}
// 英文文档（T2.1）：正文页 + 续页，一份都不能漏 —— 阅读页的「原文 ↗」和 AI 抓取都指着它们。
// ⚠️ 名字带页号（`reading.en.2.md`），所以要按前缀扫，别写死清单：页数会随正文变。
for (const f of fs.readdirSync(DIST)) {
  if (/^(reading|policy|hubs|notation)\.en(\.[0-9]+)?\.md$/.test(f)) {
    fs.copyFileSync(path.join(DIST, f), path.join(STAGE, 'mathgalaxy', f));
  }
}
/* 阅读页的「原文 ↗」和 AI 抓取都按这些路径取原件 —— 缺一个就是线上 404，这里拦住。
   （2026-10-16 踩过：加了英文文档却忘了加进发布清单，站点上一个都没有。） */
for (const f of ['reading.en.md', 'policy.en.md', 'hubs.en.md', 'notation.en.md']) {
  if (!fs.existsSync(path.join(STAGE, 'mathgalaxy', f))) {
    throw new Error(`站点缺 mathgalaxy/${f} —— 阅读页的「原文」链接会 404`);
  }
}

// AI 按需检索的产物：每团一份清单、每节点一个文件、边的正文。
// ⚠️ 这些是「拆分过的图」，加起来比 graph.json 还大 —— 但**单个文件都很小**，
// 所以 AI 能一次读完一个；而 graph.json 单次抓取只能拿到开头一小段。
let aiFiles = 0;
/* ⚠️ `hubs/` 是 2026-11-02 新加的（枢纽榜分榜）—— 新产物不进这里就是线上 404。 */
for (const d of ['index', 'nodes', 'proofs', 'notes', 'notation', 'alias', 'hubs']) {
  const src = path.join(DIST, d);
  if (!fs.existsSync(src)) continue;
  fs.cpSync(src, path.join(STAGE, 'mathgalaxy', d), { recursive: true });
  aiFiles += fs.readdirSync(src).length;
}
console.log(`   按需检索产物：${aiFiles} 个文件 → mathgalaxy/{index,nodes,proofs,notes}/`);

// KaTeX 字体：单文件里的 CSS 是**内联**的，而里面的 url(fonts/…) 是相对
// 「加载这个 CSS 的页面」解析的 —— 也就是相对 mathgalaxy/index.html。
// 所以字体必须跟它同目录一起发上去，否则线上公式没有数学字体（会退化）。
const fontSrc = path.join(DIST, 'fonts');
if (fs.existsSync(fontSrc)) {
  const fontDst = path.join(STAGE, 'mathgalaxy', 'fonts');
  fs.mkdirSync(fontDst, { recursive: true });
  let nf = 0;
  for (const f of fs.readdirSync(fontSrc)) {
    if (f.endsWith('.woff2')) { fs.copyFileSync(path.join(fontSrc, f), path.join(fontDst, f)); nf++; }
  }
  console.log(`   KaTeX 字体：${nf} 个 woff2 → mathgalaxy/fonts/`);
}

/* -------------------------------------------------------- 站点页面（site/） */
// 站点自己的样式 / 图标，原样搬过去
const assetDir = path.join(SITE, 'assets');
for (const f of fs.readdirSync(assetDir)) {
  fs.copyFileSync(path.join(assetDir, f), path.join(STAGE, 'assets', f));
}

// 阅读页也要渲染 LaTeX（记号对照表里全是 $…$）。
// KaTeX 的 CSS 用 url(fonts/…) 找字体，是相对**它自己**解析的 ⇒ 字体要放在 assets/fonts/。
const katexFiles = ['katex.min.js', 'katex.min.css'];
for (const f of katexFiles) {
  fs.copyFileSync(path.join(SRC, 'ui', f), path.join(STAGE, 'assets', f));
}
const katexFontSrc = path.join(SRC, 'ui', 'fonts');
const katexFontDst = path.join(STAGE, 'assets', 'fonts');
fs.mkdirSync(katexFontDst, { recursive: true });
let kf = 0;
for (const f of fs.readdirSync(katexFontSrc)) {
  if (f.endsWith('.woff2')) { fs.copyFileSync(path.join(katexFontSrc, f), path.join(katexFontDst, f)); kf++; }
}
console.log(`   阅读页 KaTeX：${katexFiles.join(' + ')} + ${kf} 个 woff2 → assets/`);

// 规模与「最近更新」都从构建产物里读，不手写（免得又对不上）
const distMeta = JSON.parse(fs.readFileSync(path.join(DIST, 'graph.json'), 'utf8')).meta;
const cnt = distMeta.counts;
const updated = String(distMeta.generated).slice(0, 10);

/* ⭐ 预计算布局（2026-11-11）必须在发布包里，而且必须和 graph.json 同一次构建。
   为什么在 publish 再拦一道：build 是本地行为，发布才是用户拿到的东西；
   没有 layout.json ⇒ 首次打开退回 6~7s 冷算，等于这次优化白做。 */
const layoutFile = path.join(DIST, 'layout.json');
if (!fs.existsSync(layoutFile)) {
  throw new Error('dist/layout.json 不在 —— 发布包会退回客户端冷算；先跑 bun tools/build.mjs');
}
let layoutMeta;
try { layoutMeta = JSON.parse(fs.readFileSync(layoutFile, 'utf8')); }
catch (e) { throw new Error('dist/layout.json 不是合法 JSON：' + e.message); }
if (!layoutMeta || layoutMeta.v !== 1 || typeof layoutMeta.sig !== 'string' || !layoutMeta.sig) {
  throw new Error('dist/layout.json 版本/签名不对 —— 重跑构建');
}
if (!layoutMeta.counts || layoutMeta.counts.nodes !== cnt.nodes) {
  throw new Error(`dist/layout.json 与 graph.json 不同步（layout ${layoutMeta.counts && layoutMeta.counts.nodes} 点）` +
    ` ≠ graph ${cnt.nodes} 点）—— 重跑构建，别拿旧产物发布`);
}
const REPO_URL = `https://github.com/${USER}/MathGalaxy`;
const SITE_REPO_URL = `https://github.com/${USER}/${SITE_REPO}`;

/**
 * 填 {{占位符}}。填完还残留**已知名字**的占位符 = 模板和脚本对不上，
 * 直接失败 —— 否则 {{COUNTS}} 会原样发到线上，这种事语法上完全看不出来。
 */
const KNOWN = ['USER', 'COUNTS', 'COUNTS_EN', 'STRONG_WEAK', 'UPDATED', 'REPO', 'SITE_REPO', 'NAV', 'DOCS', 'HEAD_EXTRA',
  'SIZE_GRAPH_MD', 'SIZE_GRAPH_JSON', 'SIZE_SINGLE',
  'N_NODES', 'N_EDGES', 'N_CLUSTERS', 'N_REGIONS', 'VERSION', 'SNAPSHOT'];

/* ⭐ 单一权威快照（2026-12）：首页、目录页、概念页页脚、llms.txt、snapshot.json 的
   数字 / 版本 / 指纹**全部**从这一份 dist/graph.json 现算，不再各写各的。
   sourceCommit 记下「这个站点是从哪个提交组装的」——调查发现线上 v0.9.5 来自一个
   从未推送的本地提交，没有这条记录就无从追溯。 */
const graph = JSON.parse(fs.readFileSync(path.join(DIST, 'graph.json'), 'utf8'));
const gitOut = (a) => { const r = spawnSync('git', a, { cwd: ROOT, encoding: 'utf8' }); return r.status === 0 ? r.stdout.trim() : null; };
const snapshot = graphSnapshot(graph, {
  sourceCommit: gitOut(['rev-parse', 'HEAD']),
  sourceDirty: (gitOut(['status', '--porcelain', '--', 'src', 'dist']) || '') !== '',
  assembled: new Date().toISOString(),
});
/* 文件大小：**现量**。以前首页把「graph.md 约 420 KB / graph.json 约 550 KB」写死了，
   2026-11-02 实测已经涨到 3.3 MB / 4.7 MB（两边全图、每条边带证明）—— 这种数字
   必须从 dist/ 里量出来，⛔ 不许手写。 */
function fmtSize(bytes) {
  if (bytes >= 1048576) return (bytes / 1048576).toFixed(1) + ' MB';
  return Math.round(bytes / 1024) + ' KB';
}
const fileSize = (rel) => {
  const p = path.join(DIST, rel);
  return fs.existsSync(p) ? fmtSize(fs.statSync(p).size) : '?（构建没跑？）';
};
function fill(tpl, map, name) {
  const out = tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in map ? map[k] : m));
  const left = [...new Set(out.match(new RegExp('\\{\\{(' + KNOWN.join('|') + ')\\}\\}', 'g')) || [])];
  if (left.length) throw new Error(`${name}：模板里还有没被替换的占位符 ${left.join(' ')}`);
  return out;
}
const readSite = (f) => fs.readFileSync(path.join(SITE, f), 'utf8');
/* ⭐ 2026-10-20：站点图标要**真实文件**（搜索引擎只认能抓到的 ico/png，
   内联 data: URI 的 SVG 不会被 SERP 采用）。这三个文件由 site/ 拷到站点根。 */
const FICONS = ['favicon.ico', 'favicon.png', 'apple-touch-icon.png'];


/**
 * 分享卡片 / 收录用的 head 片段：canonical + OG + Twitter + 一段 JSON-LD。
 * 没有 og:image —— 站点没有位图素材（favicon 是内联 SVG，做不了 og:image）；
 * 要加就得先生成一张 1200×630 的图，那是另一件事。
 *
 * ⛔⛔ `og:site_name` 和 JSON-LD 的 `name` **绝不能再写 `${USER}.github.io`**。
 *     原来就是这么写的 ⇒ Google 把**域名**当成了站点名，搜索结果的标题显示
 *     一个光秃秃的「bingyingzizz」，看着像个人主页而不是一个网站（用户 2026-10-15 报的）。
 *     站点名必须和 `<title>` / `<h1>` 里那几个字**完全一致**：数学星图 MathGalaxy。
 */
function headExtra({ title, desc, url, ld, en }) {
  return [
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="zh_CN">`,
    /* 同一个 URL 承载双语 ⇒ 不需要 hreflang（那是给不同 URL 用的），
       用 og:locale:alternate 说明「这页里也有英文」。 */
    en ? `<meta property="og:locale:alternate" content="en">` : null,
    `<meta name="twitter:card" content="summary">`,
    `<script type="application/ld+json">${JSON.stringify(ld)}</script>`,
  ].filter(Boolean).join('\n');
}

/* 站点名：一个常量，所有地方都用它 —— `<title>` / `<h1>` / `og:site_name` /
   JSON-LD 的 `name` 必须是**同一个字符串**，否则 Google 会自己挑一个（它挑了域名）。 */
const SITE_NAME = '数学星图 MathGalaxy';

const SITE_ORIGIN = LIVE_URL.replace(/\/$/, '');   // 站点绝对地址（无尾斜杠）

// 首页
fs.writeFileSync(path.join(STAGE, 'index.html'), fill(readSite('index.html'), {
  USER,
  COUNTS: `${snapshot.counts.regions} 星系 / ${snapshot.counts.clusters} 星团 / ${snapshot.counts.nodes} 节点 / ${snapshot.counts.edges} 连线`,
  COUNTS_EN: `${snapshot.counts.regions} galaxies / ${snapshot.counts.clusters} clusters / ${snapshot.counts.nodes} concepts / ${snapshot.counts.edges} edges`,
  N_NODES: String(snapshot.counts.nodes),
  N_EDGES: String(snapshot.counts.edges),
  N_CLUSTERS: String(snapshot.counts.clusters),
  N_REGIONS: String(snapshot.counts.regions),
  VERSION: esc(String(snapshot.version)),
  SNAPSHOT: snapshot.id,
  STRONG_WEAK: `强边 ${cnt.strong}，弱边 ${cnt.weak}`,
  SIZE_GRAPH_MD: fileSize('graph.md'),
  SIZE_GRAPH_JSON: fileSize('graph.json'),
  SIZE_SINGLE: fileSize('mathgalaxy.html'),
  UPDATED: updated,
  REPO: REPO_URL,
  SITE_REPO: SITE_REPO_URL,
  HEAD_EXTRA: headExtra({
    title: `${SITE_NAME} · 可交互的数学知识图谱`,
    desc: '数学星图 MathGalaxy —— 可交互的数学知识图谱：定理、定义、引理按「星系 / 星团 / 恒星」'
      + ' 三层组织，概念之间由推出、等价与定义引用连成一张可缩放、可检索的图。每个概念一页。'
      + ' A zoomable, searchable knowledge graph of mathematics.',
    url: `${SITE_ORIGIN}/`,
    en: true,
    ld: {
      '@context': 'https://schema.org', '@type': 'WebSite',
      name: SITE_NAME, alternateName: 'MathGalaxy',
      url: `${SITE_ORIGIN}/`, inLanguage: ['zh-CN', 'en'],
      description: '数学星图 MathGalaxy —— 可交互的数学知识图谱，把人可读、AI 可查的数学笔记'
        + '组织成「星系 / 星团 / 恒星」三层尺度的依赖图。'
        + ' An interactive knowledge graph of mathematics: definitions, theorems and proofs,'
        + ' usable as lecture notes, a study reference and a dependency map of prerequisites.',
      /* ⭐ 2026-10-20：keywords 是**结构化数据**里的合法字段（WebSite ⊂ CreativeWork），
         不是 <meta name="keywords"> —— 后者 Google 从 2009 年起完全忽略、Bing 当垃圾信号，
         ⛔ 所以我们**不加** meta 关键字，只把词放进 JSON-LD。 */
      keywords: 'mathematics, knowledge graph, lecture notes, study reference, prerequisites,'
        + 'definitions and theorems, dependency graph, category theory, condensed mathematics,'
        + 'homological algebra, topology, measure theory, set theory, ZFC, axiom of choice',
      audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
      sameAs: REPO_URL,
    },
  }),
}, 'site/index.html'));

/* ---------------------------- 阅读页：把 .md/.txt 在构建期渲染成静态 HTML */
// 以前这三张卡片直接链到 mathgalaxy/*.md —— 浏览器只当纯文本吐出来，又生硬又没排版。
// 现在渲染成站内的阅读页：同一份内容，排好版，切换有动画；原件仍然在 mathgalaxy/ 下
// 原封不动地躺着（AI 要读的还是它们）。
// ⭐ T2.1：现在是**双语**的 —— 中文（真源）+ 英文（构建生成，见 src/data/i18n/docs.en.js）。
//    同一节里放两套正文，靠 <html data-lang> + CSS 切；`?lang=en` 可直链。
const DOCS = [
  { id: 'reading',  file: 'reading.md',       en: 'reading.en.md', nav: '读图指南',   navEn: 'Reading guide',
    sub: '三层 / 四种边 / 层号',                  subEn: 'three scales, four edge kinds, layers' },
  { id: 'notation', file: 'notation-full.md', en: 'notation.en.md', nav: '记号对照表', navEn: 'Notation',
    sub: '包含 / 真包含 / 补集 / 字母谁是谁',        subEn: 'inclusion, complement, letter conventions' },
  { id: 'llms',     file: 'llms.txt',                               nav: '检索协议',   navEn: 'Retrieval protocol',
    sub: '给 AI 的入口',                          subEn: 'the entry point for AI' },
  { id: 'policy',   file: 'policy.md',        en: 'policy.en.md',  nav: '内容准则',   navEn: 'Content policy',
    sub: '这张图为什么这么长',                    subEn: 'why the graph is this long' },
  { id: 'hubs',     file: 'hubs-full.md',    en: 'hubs.en.md',    nav: '枢纽定理榜', navEn: 'Hub theorems',
    sub: '基础 / 综合 / 连接三榜',                    subEn: 'foundations · comprehensive · cross-domain' },
  { id: 'license',  file: 'LICENSE.txt',                            nav: '许可与引用', navEn: 'Licence & citation',
    sub: '内容 CC BY 4.0 · 引用请写节点 id',       subEn: 'content CC BY 4.0 · cite by node id' },
];
/* 英文文档是**分页**的（一次抓取装不下，见 build.mjs 的 paginateEnDoc）：
   `hubs.en.md` + `hubs.en.2.md` + …。给人读的阅读页要把它们接回一整篇 ——
   去掉续页的页首标题与指路行，「续见」指针也只在 AI 抓取时才有意义。
   ⭐ 顺带把**状态头**抠出来（第 1 页第一行 `> …`）：它就是页面上那条横幅的文本。
      这样横幅与 .en.md 里的状态头**永远是同一句话** —— 状态只有一个来源
      （src/data/i18n/docs.en.js 的 status/basedOn），⛔ 页面上不许另写一份。 */
function readEnDoc(file) {
  const base = file.replace(/\.md$/, '');
  const parts = [];
  let status = '';
  for (let k = 1; ; k++) {
    const p = path.join(DIST, k === 1 ? file : `${base}.${k}.md`);
    if (!fs.existsSync(p)) break;
    let t = fs.readFileSync(p, 'utf8');
    if (k === 1) {
      const m = /^>\s*(English version:.*)$/m.exec(t);
      if (!m) throw new Error(`dist/${file} 里没有英文状态头（English version: …）—— 构建没跑全？`);
      status = m[1].trim();
    }
    if (k > 1) t = t.replace(/^# [^\n]*\n+/, '').replace(/^> page 1 [^\n]*\n+/, '');
    t = t.replace(/\n> continued in `[^`]*`\n/g, '\n');
    parts.push(t.trim());
  }
  if (!parts.length) throw new Error(`英文文档 dist/${file} 不在，先检查构建`);
  return { text: parts.join('\n\n').replace(/\n{3,}/g, '\n\n'), status };
}
/** markdown 行内强调 → HTML（横幅要跟状态头一字不差，所以只把 ** ** 变成粗体） */
const mdInline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

/* 每个语言块一行：左栏、正文都靠 <html data-lang> 切（CSS 两条规则，见 read.css）。
   ⚠️ 两份正文都在 DOM 里 ⇒ 搜索引擎两种语言都看得见，不需要 hreflang。 */
const zhBlock = (s) => `<span class="zh" lang="zh-CN">${s}</span>`;
const enBlock = (s) => `<span class="en" lang="en">${s}</span>`;

const navHtml = DOCS.map((d) =>
  `    <a href="#${d.id}" data-doc="${d.id}"${d.en ? '' : ' class="noen"'}>` +
  `<b>${zhBlock(esc(d.nav))}${enBlock(esc(d.navEn))}</b>` +
  `<span>${zhBlock(esc(d.sub))}${enBlock(esc(d.subEn))}</span></a>`
).join('\n');

const docsHtml = DOCS.map((d) => {
  const src = path.join(DIST, d.file);
  if (!fs.existsSync(src)) throw new Error(`阅读页要用的 dist/${d.file} 不在，先检查构建`);
  const { title, html } = renderDoc(fs.readFileSync(src, 'utf8'));
  if (!title) throw new Error(`dist/${d.file} 的第一行不是 # 标题，阅读页取不到标题`);
  let en = null;
  if (d.en) {
    const r = readEnDoc(d.en);
    const p = renderDoc(r.text);
    if (!p.title) throw new Error(`dist/${d.en} 的第一行不是 # 标题，阅读页取不到标题`);
    en = { title: p.title, html: p.html, status: r.status };
  }
  const attrs = [
    `id="${d.id}"`,
    `data-title="${esc(d.nav)}"`,
    en ? `data-title-en="${esc(d.navEn)}"` : null,
    `data-raw="mathgalaxy/${d.file}"`,
    en ? `data-raw-en="mathgalaxy/${d.en}"` : null,
  ].filter(Boolean).join(' ');
  const indent = (s) => s.split('\n').map((l) => '        ' + l).join('\n');
  /* ⚠️ 没有英文版的那两节（检索协议 / 许可）：中文正文**不能**带 `.zh` ——
     带了就被 `html[data-lang=en] .zh{display:none}` 一起藏掉，英文模式只剩一行警告。 */
  const zhCls = en ? 'body zh' : 'body';
  /* ⚠️ 同理：没有英文版时标题**不能**包 `.zh` —— 否则英文模式下 h1 是空的（踩过）。 */
  const h1 = en ? zhBlock(esc(title)) + enBlock(esc(en.title)) : esc(title);
  return [
    `    <section class="doc" ${attrs}>`,
    `      <h1 class="stag">${h1}</h1>`,
    en ? '' : `      <p class="noen">${enBlock('⚠️ No English version of this document yet — the Chinese text below is authoritative.')}</p>`,
    `      <div class="${zhCls}" lang="zh-CN">`,
    indent(html),
    `      </div>`,
    en ? [`      <div class="body en" lang="en">`,
      `        <p class="enban">⚠️ ${mdInline(en.status)}</p>`,
      indent(en.html), `      </div>`].join('\n') : '',
    `    </section>`,
  ].filter(Boolean).join('\n');
}).join('\n\n');

FICONS.forEach(function (f) { const src = path.join(SITE, f); if (fs.existsSync(src)) fs.copyFileSync(src, path.join(STAGE, f)); });
fs.writeFileSync(path.join(STAGE, 'read.html'), fill(readSite('read.html'), {
  USER,
  UPDATED: updated,
  NAV: navHtml,
  DOCS: docsHtml,
  HEAD_EXTRA: headExtra({
    title: `怎么读这张图 · ${USER}`,
    desc: '数学星图的读图指南、记号对照表、检索协议、内容准则与枢纽定理榜。'
      + ' How to read the graph: three scales, four kinds of edges, the notation table and the retrieval protocol for AI agents.',
    url: `${SITE_ORIGIN}/read.html`,
    en: true,
    ld: {
      '@context': 'https://schema.org', '@type': 'WebPage',
      name: '怎么读这张图', url: `${SITE_ORIGIN}/read.html`, inLanguage: 'zh-CN',
      alternateName: 'How to read MathGalaxy',
      description: '数学星图的读图指南、记号对照表、检索协议、内容准则与枢纽定理榜。',
      isPartOf: { '@type': 'WebSite', name: `${USER}.github.io`, url: `${SITE_ORIGIN}/` },
    },
  }),
}, 'site/read.html'));
console.log(`   阅读页：${DOCS.map((d) => d.file).join(' · ')} → read.html`);

/* ------------------------------- 星图研究：索引页 + 论文页 */
// 索引页列条目，论文各自一页 —— 加新论文只要往这里加一行。
const RESEARCH_PAGES = [
  {
    "src": "research.html",
    "out": "research.html",
    "pri": "0.8",
    "name": "星图研究",
    "desc": "紧群上同调与实五项方程的八篇预印本。未经同行评审。"
  },
  {
    "src": "research-p-liquid.html",
    "out": "research-p-liquid.html",
    "pri": "0.9",
    "name": "紧群上 p-liquid 系数的正次数上同调：一般系数的反例",
    "desc": "构造使 SU(2) 的三次上同调非零的平凡 p-liquid 系数。该系数不来自 Hausdorff p-Banach 空间；后者在 0＜p＜1 时的三次普遍消失仍未解决。"
  },
  {
    "src": "research-low-degree-vanishing.html",
    "out": "research-low-degree-vanishing.html",
    "pri": "0.9",
    "name": "紧群上平凡 p-liquid 系数的低次上同调",
    "desc": "证明任意紧群的内部 H¹ 和 SU(2) 的内部 H² 对平凡 p-liquid 实系数消失。论证以算子 2 − f* 代替 Haar 平均。"
  },
  {
    "src": "research-hausdorff-p-banach.html",
    "out": "research-hausdorff-p-banach.html",
    "pri": "0.9",
    "name": "紧群上 Hausdorff p-Banach 系数的正次数上同调",
    "desc": "对 0＜p＜1 构造连续四次上同调非零的 Hausdorff p-Banach 系数，并证明三次余边界闭合。"
  },
  {
    "src": "research-real-five-term-model.html",
    "out": "research-real-five-term-model.html",
    "pri": "0.9",
    "name": "SU(2) 连续三次上同调的单变量模型",
    "desc": "把 Hausdorff p-Banach 系数的连续三次上同调等同于实五项方程的连续解空间，并给出双向构造。"
  },
  {
    "src": "research-atomic-homology-first-failure.html",
    "out": "research-atomic-homology-first-failure.html",
    "pri": "0.9",
    "name": "原子同调与 p-Banach 上同调中填充的首次失效",
    "desc": "给出最小原子填充质量的对偶公式，并用周期映射刻画连续上同调与余边界闭性之间的关系。"
  },
  {
    "src": "research-compact-lie-classification.html",
    "out": "research-compact-lie-classification.html",
    "pri": "0.9",
    "name": "紧李群的三次上同调与实五项调节子",
    "desc": "用导出李代数上的不变二次型和实五项方程解空间描述紧李群的连续三次上同调，并给出高维旗标构造。"
  },
  {
    "src": "research-endpoint-arithmetic.html",
    "out": "research-endpoint-arithmetic.html",
    "pri": "0.9",
    "name": "实五项方程的精确端点表示与定量刚性",
    "desc": "证明无条件的有限端点表示和次幂观测界，排除端点处任意正幂衰减的非零解。"
  },
  {
    "src": "research-l0-detected-vanishing.html",
    "out": "research-l0-detected-vanishing.html",
    "pri": "0.9",
    "name": "可测函数检测与三次上同调消失",
    "desc": "若系数空间的点能被到 L⁰ 的连续线性映射分离，则 SU(2) 的连续三次上同调消失。"
  }
].map((page) => ({ ...page, title: `${page.name} · ${USER}` }));
for (const rp of RESEARCH_PAGES) {
  fs.writeFileSync(path.join(STAGE, rp.out), fill(readSite(rp.src), {
    USER,
    UPDATED: updated,
    REPO: REPO_URL,
    SITE_REPO: SITE_REPO_URL,
    HEAD_EXTRA: headExtra({
      title: rp.title,
      desc: rp.desc,
      url: `${SITE_ORIGIN}/${rp.out}`,
      en: true,
      ld: {
        '@context': 'https://schema.org', '@type': 'WebPage',
        name: rp.name, url: `${SITE_ORIGIN}/${rp.out}`, inLanguage: 'zh-CN',
        description: rp.desc,
        isPartOf: { '@type': 'WebSite', name: `${USER}.github.io`, url: `${SITE_ORIGIN}/` },
      },
    }),
  }, 'site/' + rp.src));
}
// Preserve the versioned public PDFs when rebuilding the mirror. The reviewed
// binaries live only in the personal site's publishing repository, not this project.
const publicPreprints = [
  {
    "path": "papers/ghost-v0.7/paper-I-p-liquid-counterexample.pdf",
    "sha256": "869e3a0225249fb27954678ca8513bec977f033bb718a50ff475526011fe6a3a"
  },
  {
    "path": "papers/ghost-v0.7/paper-II-low-degree-vanishing.pdf",
    "sha256": "5c98124da6e01648d40f56ffcec3d72cf87b3f6810e337f7cbf337a65f130bd0"
  },
  {
    "path": "papers/ghost-v0.7/paper-III-hausdorff-p-banach.pdf",
    "sha256": "d6376b4cb400e1e67757e7a5ff367a1dae911adf58623468e9211ef8f9ec9967"
  },
  {
    "path": "papers/ghost-v0.7/paper-IV-real-five-term-model.pdf",
    "sha256": "7c0dd7566af23fd1c0581b80a90293eff77184c08f8dfa56ede5eeeec27ad9ba"
  },
  {
    "path": "papers/ghost-v0.7/paper-V-atomic-homology-first-failure.pdf",
    "sha256": "9da05f024954b9906c041f646d9b0f0ea350994e24ab8b4754d10d20d67a240e"
  },
  {
    "path": "papers/ghost-v0.7/paper-VI-compact-lie-classification.pdf",
    "sha256": "3e25f0af40c1f6e8f131cb98606ed7814707c46a56c2d413e4128739c06c5986"
  },
  {
    "path": "papers/ghost-v0.7/paper-VII-endpoint-arithmetic.pdf",
    "sha256": "e808432f004c063eae4891a244f2f905c394a69a9f7e796a43479c24805d57e6"
  },
  {
    "path": "papers/ghost-v0.7/paper-VIII-L0-detected-vanishing.pdf",
    "sha256": "fa08c4ad5770bfa4f61eb9aa8d8e2d4575821bcc0d34abb42c3a08208b0a9a5b"
  }
];
const publicPreprintOrigin = 'https://bingyingzizz.github.io';
for (const { path: relativePath, sha256 } of publicPreprints) {
  const response = await fetch(`${publicPreprintOrigin}/${relativePath}`, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`Public preprint unavailable: ${relativePath} (${response.status})`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (createHash('sha256').update(bytes).digest('hex') !== sha256) {
    throw new Error(`Public preprint checksum mismatch: ${relativePath}`);
  }
  const target = path.join(STAGE, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, bytes);
}

console.log(`   研究页：${RESEARCH_PAGES.map((r) => r.out).join(' · ')}`);

/* ------------------------------- 概念页：每个节点一份**真 HTML**（给搜索引擎） */
// 为什么要这一步：
//   nodes/<id>.md 由 GitHub Pages 以 `Content-Type: text/markdown` 提供，
//   搜索引擎抓取后判定「这不是网页」，**整站每个概念页一个都进不了索引**
//   （实测 site: 查询只返回 3 个 URL：/、/read.html、和意外被抓的 graph.md）。
//   所以每个概念再出一份 HTML —— 标题是概念名、正文是陈述与证明、公式在构建期
//   就渲染成静态 MathML，页面互链成网。
// ⚠️ .md 一个都不动：它们是给 AI 的按需检索产物，llms.txt 那条协议照旧。
const { pages: conceptPages, stats: pageStats, mathErrors, shared } = buildSitePages(graph, {
  origin: SITE_ORIGIN, user: USER, snapshot,
});
// 公式渲染失败一律硬失败：静默降级会在页面上留一串裸 LaTeX
if (mathErrors.length) {
  console.error(`✗ 概念页有 ${mathErrors.length} 处公式渲染失败：`);
  for (const e of mathErrors.slice(0, 8)) console.error(`   ${e.mode} | ${e.msg} | ${e.tex.slice(0, 80)}`);
  process.exit(1);
}
for (const p of conceptPages) {
  const f = path.join(STAGE, 'mathgalaxy', p.rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  const relative = path.relative(path.dirname(f), path.join(STAGE,'mathgalaxy','ai','index.html')).split(path.sep).join('/');
  fs.writeFileSync(f, linkDiscovery(p.html, relative), 'utf8');
}
console.log(`   概念页：${pageStats.nodes} 个概念 → ${pageStats.total} 个 HTML` +
  `（平均 ${(pageStats.avgBytes / 1024).toFixed(0)} KB，概念间内链平均 ` +
  `${(graph.edges.length * 2 / pageStats.nodes).toFixed(1)} 条/页）`);
if (pageStats.orphan) console.log(`   ⚠️ 无出入边的孤立概念 ${pageStats.orphan} 个：${pageStats.orphanSample.join(' ')}`);

/* ---------------- 目录 / 名字索引 / 证明页（2026-12）：普通浏览就能读完整张图 ----------------
   AI 用普通网页浏览读星图时，单文件应用（几 MB 的 JS）和 738 KB 的 all.html 都读不动，
   于是只好去要 graph.json。这里补一套**小页面、真链接**的读法：
     browse/            星系 → 星团
     browse/<星团>.html  该星团全部概念：类型、名字、id、陈述、前提、证明链接
     browse/names*.html 名字 / 别名 → 概念页
     proofs/<边>.html    全部前提 ⟹ 结论 + 完整证明（与同名 .md 并列）
   每页都有上限检查：太大的页对抓取工具等于不存在。 */
const atlas = buildAtlasPages(graph, { U: shared.U, akaOf: shared.akaOf, origin: SITE_ORIGIN, snapshot });
for (const p of atlas.pages) {
  const f = path.join(STAGE, 'mathgalaxy', p.rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, p.html, 'utf8');
}
const ATLAS_MAX = 240 * 1024;
if (atlas.stats.maxBytes > ATLAS_MAX) {
  throw new Error(`目录页过大：${atlas.stats.maxPage} ${(atlas.stats.maxBytes / 1024).toFixed(0)} KB > ${ATLAS_MAX / 1024} KB —— 抓取工具读不完`);
}
console.log(`   目录 / 证明页：${atlas.stats.pages} 页（其中证明页 ${atlas.stats.proofs}），最大 ` +
  `${(atlas.stats.maxBytes / 1024).toFixed(0)} KB（${atlas.stats.maxPage}）`);

// 首页星空图：真实布局画的小 SVG（只读 graph + layout，不碰引擎）
fs.writeFileSync(path.join(STAGE, 'assets', 'sky.svg'), skySvg(graph, layoutMeta), 'utf8');

// 快照记录：这份站点由哪份图、哪个提交组装（机器可读，供核对线上 / 本地是否一致）
fs.writeFileSync(path.join(STAGE, 'mathgalaxy', 'snapshot.json'), JSON.stringify(snapshot, null, 2) + '\n', 'utf8');

// 站点版 llms.txt 覆盖 dist 拷来的那份：站点上首推 HTML 目录，.md 协议降为备选
const siteLlmsTxt = siteLlms(snapshot);
const siteLlmsBytes = Buffer.byteLength(siteLlmsTxt, 'utf8');
if (siteLlmsBytes > 1300) throw new Error(`mathgalaxy/llms.txt 过大：${siteLlmsBytes} B > 1300 B`);
fs.writeFileSync(path.join(STAGE, 'mathgalaxy', 'llms.txt'), siteLlmsTxt, 'utf8');
console.log(`   快照 ${snapshot.id}（${snapshot.version}，提交 ${String(snapshot.sourceCommit).slice(0, 9)}` +
  `${snapshot.sourceDirty ? ' + 未提交改动' : ''}）→ snapshot.json · llms.txt ${siteLlmsBytes} B`);

/* -------------------- 站点根：给爬虫与 AI agent 的入口文件 -------------------- */
// 三个文件的分工：
//   robots.txt   约定俗成，爬虫从这里知道「随便抓」，并找到 sitemap
//   sitemap.xml  列**能被搜索引擎索引的 HTML 页**：入口 + 每个概念页 + all.html
//   llms.txt     给 AI agent 的固定入口（约定放在域名根）：先读哪几份、怎么引用
// ⚠️ 手写清单迟早和站点对不上 —— 一律现算。
// Public AI discovery is generated from the staged graph, not a stale source snapshot.
const aiDiscovery = writeWebDiscovery({root:path.join(STAGE,'mathgalaxy'),origin:SITE_ORIGIN,repo:REPO_URL});
for (const [file,relative] of [['index.html','mathgalaxy/ai/index.html'],['read.html','mathgalaxy/ai/index.html']]) {
  const f=path.join(STAGE,file);
  fs.writeFileSync(f,linkDiscovery(fs.readFileSync(f,'utf8'),relative),'utf8');
}
// Keep the fixed viewport of the interactive graph: use existing protocol links.
{
  const f=path.join(STAGE,'mathgalaxy','index.html');
  const html=fs.readFileSync(f,'utf8').replace('</head>','<link rel="help" href="ai/index.html" title="AI interface">\n</head>')
    .replace(/href="llms\.txt"/g,'href="ai/index.html"');
  fs.writeFileSync(f,html,'utf8');
}
console.log('   AI discovery: '+aiDiscovery.count+' logical edge audit records; static guide + manifest');
const contentDirs = ['nodes', 'index', 'proofs', 'notes'];
const contentMd = [];
for (const d of contentDirs) {
  const p = path.join(DIST, d);
  if (!fs.existsSync(p)) continue;
  for (const f of fs.readdirSync(p).filter((x) => x.endsWith('.md')).sort()) {
    contentMd.push(`${d}/${f}`);
  }
}
/* ⚠️ .md **不再进 sitemap**（2026-10-14 改）。
   搜索引擎不索引 `text/markdown`：列进去只是让 Google 抓完堆进
   「已抓取，尚未编入索引」，白耗抓取预算（实测整站 .md 一条都没被索引）。
   文件本身一个都没动，AI 走根 llms.txt 那条协议照旧能找到 —— 那条协议本来
   就不是给搜索引擎看的。 */
const smEntries = [
  { loc: `${SITE_ORIGIN}/`, pri: '1.0', date: gitDate('site') },
  { loc: `${SITE_ORIGIN}/read.html`, pri: '0.8', date: gitDate('site') },
  ...RESEARCH_PAGES.map((r) => ({ loc: `${SITE_ORIGIN}/${r.out}`, pri: r.pri, date: gitDate('site') })),
  { loc: `${SITE_ORIGIN}/mathgalaxy/`, pri: '1.0', date: gitDate('src') },
  { loc: SITE_ORIGIN+'/mathgalaxy/ai/index.html', pri: '0.8', date: gitDate('tools/ai-api') },
  { loc: `${SITE_ORIGIN}/mathgalaxy/all.html`, pri: '0.9', date: gitDate('src') },        // 全部概念的入口，爬虫从这儿进
  { loc: `${SITE_ORIGIN}/mathgalaxy/en/`, pri: '0.9', date: gitDate('src') },            // 英文总索引：英文查询的落点（2026-11-11）
  { loc: `${SITE_ORIGIN}/mathgalaxy/questions.html`, pri: '0.8', date: gitDate('src') },  // 184 条真实问法，长尾入口
  ...['index.md', 'llms.txt', 'reading.md', 'policy.md', 'hubs.md', 'notation.md', 'alias.md',
      'LICENSE.txt', 'LICENSE-CC-BY-4.0.txt']
    .map((f) => ({ loc: `${SITE_ORIGIN}/mathgalaxy/${f}`, pri: '0.4', date: gitDate('dist/' + f) })),
  // 目录 / 名字索引 / 证明页（HTML，可索引；也是 AI 普通浏览的主路）
  ...atlas.pages.map((p) => ({
    loc: `${SITE_ORIGIN}/mathgalaxy/${p.rel.replace(/index\.html$/, '')}`,
    pri: p.rel.startsWith('browse/') ? '0.8' : '0.5', date: gitDate('src'),
  })),
  // 概念页：一个概念一页，这才是能被「搜概念名」命中的东西
  ...conceptPages.filter((p) => p.rel.startsWith('nodes/')).map((p) => ({
    loc: `${SITE_ORIGIN}/mathgalaxy/${p.rel}`, pri: '0.7',
    date: nodeDate(path.basename(p.rel, '.html')),
  })),
];
const withDate = smEntries.filter((u) => u.date).length;
const smXml = (list) => '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  list.map((u) => '  <url><loc>' + u.loc + '</loc>' +
    (u.date ? `<lastmod>${u.date}</lastmod>` : '') +
    `<priority>${u.pri}</priority></url>`).join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(STAGE, 'sitemap.xml'), smXml(smEntries), 'utf8');
/* ⚠️ 再写一份**前缀版**：Google 的资源常常是 URL 前缀型
   https://bingyingzizz.github.io/mathgalaxy/（验证 meta 就挂在 /mathgalaxy/ 那页上）。
   在这类资源里填 `/sitemap.xml`，会被解析成 …/mathgalaxy/sitemap.xml ——
   根目录那份它根本看不到，于是永远「无法抓取」。子目录里放一份同样的清单即可。 */
const smSub = smEntries.filter((u) => u.loc.startsWith(`${SITE_ORIGIN}/mathgalaxy/`));
fs.writeFileSync(path.join(STAGE, 'mathgalaxy', 'sitemap.xml'), smXml(smSub), 'utf8');
/* -------------------- Atom feed：Google 也认它当 sitemap --------------------
   Google 明确支持 RSS / Atom 作为站点地图格式。它走的是另一条解析路径
   （feed 解析器，不是 urlset 解析器），所以当 sitemap.xml 被 Search Console
   卡在「无法抓取」时，提交 atom.xml 常常直接就成功了。
   ⚠️ 这不是「绕开问题」，是 Google 文档里的并列格式；两边的 URL 清单同源。 */
const escXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));
const feedTitle = (loc) => {
  const p = loc.slice(SITE_ORIGIN.length);
  const m = p.match(/^\/mathgalaxy\/nodes\/(.+?)(\.en)?\.html$/);
  if (m) {
    const n = nodeById.get(m[1]);
    if (n) return m[2] ? (n.title_en || n.label_en || n.label) : n.label;
    return m[1];
  }
  return ({
    '/': '数学星图 MathGalaxy',
    '/read.html': '星图怎么读',
    '/mathgalaxy/': '数学星图（可交互）',
    '/mathgalaxy/all.html': '全部概念索引',
    '/mathgalaxy/en/': 'MathGalaxy — English entry',
    '/mathgalaxy/questions.html': '常见问法',
  })[p] || p;
};
const atomNow = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
fs.writeFileSync(path.join(STAGE, 'atom.xml'),
  '<?xml version="1.0" encoding="utf-8"?>\n' +
  '<feed xmlns="http://www.w3.org/2005/Atom">\n' +
  '  <title>数学星图 MathGalaxy</title>\n' +
  `  <id>${SITE_ORIGIN}/</id>\n` +
  `  <updated>${atomNow}</updated>\n` +
  `  <link rel="self" href="${SITE_ORIGIN}/atom.xml"/>\n` +
  '  <author><name>bingyingzizz</name></author>\n' +
  smEntries.map((u) => '  <entry>\n' +
    `    <id>${u.loc}</id>\n` +
    `    <title>${escXml(feedTitle(u.loc))}</title>\n` +
    `    <link href="${u.loc}"/>\n` +
    `    <updated>${u.date ? u.date + 'T00:00:00Z' : atomNow}</updated>\n` +
    '  </entry>').join('\n') +
  '\n</feed>\n', 'utf8');
/* 同名不同路径的备份：Baidu 系工具习惯找 baidusitemap.xml，内容与根 sitemap 相同 */
fs.writeFileSync(path.join(STAGE, 'baidusitemap.xml'), smXml(smEntries), 'utf8');
/* ⚠️ 报告一句：日期从哪来（没带日期的是「取不到 git 信息」的，不是漏写） */
console.log(`   sitemap：${smEntries.length} 条 URL，其中带 lastmod ${withDate} 条` +
  `（另写一份 /mathgalaxy/ 前缀版，${smSub.length} 条，给前缀型 Search Console 资源）` +
  `（按内容改动日期算：${packDates} 个 pack 有提交日期）` +
  (withDate < smEntries.length ? `，${smEntries.length - withDate} 条取不到日期 ⇒ 不写 lastmod` : ''));
fs.writeFileSync(path.join(STAGE, 'robots.txt'),
  '# 全部允许抓取 —— 这张图就是给人看、给 AI 读的\n' +
  'User-agent: *\nAllow: /\n\n' +
  `Sitemap: ${SITE_ORIGIN}/sitemap.xml\n` +
  `Sitemap: ${SITE_ORIGIN}/mathgalaxy/sitemap.xml\n` +
  `Sitemap: ${SITE_ORIGIN}/atom.xml\n`, 'utf8');

/* ------------------------------------------- IndexNow：让 Bing 系主动来抓 */
// 一个 key 文件放在站点根 + 一次 POST，就能把 URL 推给 Bing / Yandex / Seznam /
// Naver —— **不需要登录任何账户**。这是 Google 之外唯一能「主动报到」的渠道，
// 而 DuckDuckGo 用的就是 Bing 的索引。
// ⚠️ Google 不吃 IndexNow：它只能靠 Search Console 提交或外链发现。
// ⚠️ 这里**只放 key 文件、不自动提交** —— 提交由 tools/indexnow.mjs 手动跑，
//    免得每次发布都往搜索引擎推一遍（IndexNow 会限流）。
// ⛔ key 是所有权凭证，改它就要重新提交一次，别随手换。
const INDEXNOW_KEY = '03a17f33fad664109bdb097cb3fcbb22';
fs.writeFileSync(path.join(STAGE, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY + '\n', 'utf8');
console.log(`   IndexNow key 文件：${INDEXNOW_KEY}.txt（提交用 tools/indexnow.mjs）`);

// 根 llms.txt：AI agent 的约定入口。**必须在一次抓取之内**（同 dist 产物的 1300 B 口径）。
const rootLlms = `# MathGalaxy / 数学星图

Mathematical knowledge graph: definitions, theorems, proofs and dependencies.
AI guide: /mathgalaxy/ai/index.html
Manifest: /mathgalaxy/ai/manifest.json
Retrieval: /mathgalaxy/llms.txt
Concepts: /mathgalaxy/all.html and /mathgalaxy/alias.md
Read /mathgalaxy/nodes/{id}.md or .html; proofs/{edgeId}.md and ai/edges/{edgeId}.json under /mathgalaxy/.
Check all joint premises and audit status. Historical PASS is not a formal certificate.
Static web retrieval; local CLI/MCP/HTTP instructions in the AI guide.

中文：先读 AI 指南，按节点和证明 ID 检索，中文陈述为准。
Research: /research.html
- /research-p-liquid.html
- /research-low-degree-vanishing.html
- /research-hausdorff-p-banach.html
Bulk data: /mathgalaxy/graph.json. Reader guide: /read.html.
Content CC BY 4.0; code MIT; cite ID and content version.
`;
const rootLlmsBytes = Buffer.byteLength(rootLlms, 'utf8');
if (rootLlmsBytes > 1250) {
  throw new Error(`根 llms.txt 过大：${rootLlmsBytes} B（AI 单次抓取上限 ~1300 B，留 50 B 余量）`);
}
fs.writeFileSync(path.join(STAGE, 'llms.txt'), rootLlms, 'utf8');
console.log(`   根 llms.txt（${rootLlmsBytes} B）+ robots.txt + sitemap.xml（${smEntries.length} 条 URL）`);

/* ------------------------------------------------------------ 收尾文件 */
fs.writeFileSync(path.join(STAGE, '.nojekyll'), '');   // 别让 Jekyll 处理
fs.writeFileSync(path.join(STAGE, 'README.md'),
  `# ${SITE_REPO}\n\n本站由 \`MathGalaxy/tools/publish.mjs\` 自动生成，**不要手改这里**。\n\n` +
  `源仓库：https://github.com/${USER}/MathGalaxy\n\n上线地址：${LIVE_URL}\n`);

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === '.git') continue;                 // 版本库不算「站点文件」
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p); else files.push(path.relative(STAGE, p));
  }
})(STAGE);
console.log(`   组装完成：${files.length} 个文件 → ${path.relative(ROOT, STAGE) || STAGE}/`);

if (onlyStage) {
  console.log(`\n只组装（--stage）。上线后地址：${LIVE_URL}`);
  process.exit(0);
}

/* ---------------------------------------------------------------- 推送 */
console.log('③ 推送到站点仓库…');
const gitOk = (() => {
  if (!fs.existsSync(path.join(STAGE, '.git'))) {
    fs.mkdirSync(STAGE, { recursive: true });
    if (!run(GIT, ['init', '-b', 'main'], STAGE, true)) return false;
  }
  run(GIT, ['remote', 'remove', 'origin'], STAGE, true);
  if (!run(GIT, ['remote', 'add', 'origin', SITE_URL], STAGE, true)) return false;
  if (!run(GIT, ['add', '-A'], STAGE, true)) return false;
  run(GIT, ['commit', '-m', `发布：${new Date().toISOString().slice(0, 16).replace('T', ' ')}`], STAGE, true);
  return true;
})();

if (!gitOk) { console.error('git 准备失败'); process.exit(1); }

const pushed = run(GIT, ['push', '-u', 'origin', 'main', '--force'], STAGE);
if (pushed) {
  console.log(`\n✅ 已推送。等 GitHub 构建约 1 分钟后访问：\n   ${LIVE_URL}`);
  console.log(`   ${LIVE_URL}mathgalaxy/   ← 数学星图`);
} else {
  console.log('\n⚠️ 推送失败。常见原因：');
  console.log('   · 代理没开（git 不读 Windows 系统代理，必须显式配 proxy）');
  console.log(`   · 站点仓库还没创建：https://github.com/new 建一个叫 ${SITE_REPO} 的 **public** 仓库`);
  console.log('   本地内容已经组装在 dist-site/，网络恢复后重跑一次即可。');
}

