/* ==========================================================================
   星图目录（Atlas）生成器 —— 给人和 AI 的「纯静态、真链接、每页都小」的检索层
   --------------------------------------------------------------------------
   2026-12 界面重设计 · AI 检索任务。为什么要有它：
     外部 AI（只有普通网页抓取能力）来到站点时，能走的路要么是 9 MB 的单文件应用
     （正文全在 JS 里）、要么是 0.7 MB 的 all.html（抓取会被截断）、要么是 `.md` 协议
     （每份 1000 词元一页、要不停翻 `.2.md`）—— 于是它直接要下载 graph.json。
   这里补上一层普通网页：
     browse/                 目录：星系 → 星团（每个星团一行）
     browse/<星团id>.html    星团页：每个概念一行（类型 / 名字 / 英文名 / id / 陈述 / 前提链接）
                             + 本星团里的推导（链到证明页）
     browse/names*.html      名字索引：中文名 / 英文名 / 别名 → 概念页（按首字母分页）
     proofs/<边id>.html      证明页：全部前提 ⟹ 结论、完整证明正文、说明
     proofs/                 证明页总入口（按星团）
   以及：snapshot.json（发布清单）、assets/sky.svg（首页的真实布局图）、站点版 llms.txt。

   不变量：
     ① 只读 graph.json / layout.json，⛔ 不改任何数学内容；正文一律走 U.md()（与面板同源）；
     ② 公式写 LaTeX 原文（见 sitepages.mjs 的 mathSource），浏览器里再排版；
     ③ 每个链接都来自真实的数据（边、星团成员、别名表），不造关系；
     ④ 每页 < ~120 KB（抓取工具单次能读完），超了就拆页。
   ========================================================================== */

import crypto from 'node:crypto';
import {
  esc, plainTitle, stripMd, endsOf, clip, nodeHref, KIND_NAME, TYPE_NAME, TYPE_EN, capFirst,
  hasProofPage, mathScripts,
} from './sitepages.mjs';

const KIND_EN = { implication: 'implication', equivalence: 'equivalence', definition: 'definition reference', analogy: 'analogy' };

/* ------------------------------------------------------------ 快照指纹 */
/**
 * 一份图的**内容指纹**：只看 nodes / edges / regions / clusters（不看 meta.generated），
 * 所以内容不变 ⇒ 指纹不变；内容一变 ⇒ 指纹必变 —— 即使版本号忘了升。
 * 2026-12 调查发现：线上 1802/4393 与本地 2025/5116 两份不同的图**都标着 v0.9.5**，
 * 只靠版本号根本分不出是哪一份。指纹写进每个生成页、首页、llms.txt 与 snapshot.json。
 */
export function graphSnapshot(graph, extra = {}) {
  const h = crypto.createHash('sha256')
    .update(JSON.stringify([graph.nodes, graph.edges, graph.regions, graph.clusters]))
    .digest('hex');
  const c = graph.meta.counts || {};
  return {
    id: h.slice(0, 10),
    sha256: h,
    version: graph.meta.version,
    generated: graph.meta.generated,
    counts: {
      regions: graph.regions.length, clusters: graph.clusters.length,
      nodes: graph.nodes.length, edges: graph.edges.length,
      strong: c.strong, weak: c.weak, derived: c.derived,
    },
    ...extra,
  };
}

/* ------------------------------------------------------------ 共用外壳 */
function shell({ title, desc, canonical, prefix, crumbs, body, lang = 'zh-CN', snapshot, head = '' }) {
  const crumbHtml = crumbs.map((c, i) => i === crumbs.length - 1
    ? '<span aria-current="page">' + esc(c.name) + '</span>'
    : '<a href="' + c.href + '">' + esc(c.name) + '</a>').join('<span class="sep">›</span>');
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${canonical ? `<link rel="canonical" href="${esc(canonical)}">\n` : ''}<meta name="theme-color" content="#0b0e14">
<link rel="stylesheet" href="${prefix}../assets/katex.min.css">
<link rel="stylesheet" href="${prefix}../assets/site.css">
<link rel="stylesheet" href="${prefix}../assets/node.css">
${mathScripts(prefix + '../')}
${head}</head>
<body class="atlas-page">
<nav class="crumb crumb-top" aria-label="Breadcrumb">
  <span class="crumb-path">${crumbHtml}</span>
  <a class="crumb-map" href="${prefix}">打开星图 · Open map ↗</a>
</nav>
<main class="wrap">
${body}
</main>
<footer class="np-foot">
  <p>数学星图 MathGalaxy · content ${esc(snapshot.version)} · snapshot <code>${esc(snapshot.id)}</code> ·
     ${snapshot.counts.nodes} nodes / ${snapshot.counts.edges} edges ·
     <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
  <p><a href="${prefix}llms.txt">llms.txt</a> · <a href="${prefix}browse/">目录 Atlas</a> ·
     <a href="${prefix}browse/names.html">名字索引 Names</a> · <a href="${prefix}proofs/">证明 Proofs</a> ·
     <a href="${prefix}snapshot.json">snapshot.json</a></p>
</footer>
</body>
</html>
`;
}

/* 节点的一行陈述：首段，过长就退成纯文本摘要（不在 $…$ 中间截断） */
function stmBrief(U, s, max = 520) {
  const src = String(s || '').trim();
  if (!src) return '';
  if (src.length <= max) return U.md(src);
  const first = src.split(/\n\s*\n/)[0];
  if (first.length <= max) return U.md(first) + '<p class="more">…</p>';
  return '<p>' + esc(clip(stripMd(src), 240)) + '</p>';
}

const typeBadge = (t) => '<span class="ty ty-' + esc(t) + '">' + esc(TYPE_NAME[t] || t) +
  '<i lang="en"> ' + esc(TYPE_EN[t] || '') + '</i></span>';
const enOf = (n) => capFirst(String(n.title_en || n.label_en || '').trim());

/* ------------------------------------------------------------ 主入口 */
/**
 * @param graph graph.json
 * @param ctx   { U, origin, snapshot, akaOf: Map<id,string[]>, hooks: [] }
 * @returns {{ pages: {rel, html}[], stats }}
 */
export function buildAtlasPages(graph, ctx) {
  const { U, origin, snapshot, akaOf } = ctx;
  const byId = new Map(graph.nodes.map((n) => [n.id, n]));
  const regions = graph.regions;
  const clusters = graph.clusters;
  const clusterById = new Map(clusters.map((c) => [c.id, c]));
  const regionById = new Map(regions.map((r) => [r.id, r]));
  const members = new Map(clusters.map((c) => [c.id, []]));
  for (const n of graph.nodes) (members.get(n.cluster) || members.set(n.cluster, []).get(n.cluster)).push(n);
  for (const l of members.values()) l.sort((a, b) => (a.layer - b.layer) || a.id.localeCompare(b.id));

  const inE = new Map(graph.nodes.map((n) => [n.id, []]));
  for (const e of graph.edges) {
    const { to } = endsOf(e);
    for (const t of to) if (inE.has(t)) inE.get(t).push(e);
  }
  const proofEdges = graph.edges.filter(hasProofPage);
  const proofsByCluster = new Map();
  for (const e of proofEdges) {
    const { to } = endsOf(e);
    const t = byId.get(to[0]);
    const cid = t ? t.cluster : '';
    if (!proofsByCluster.has(cid)) proofsByCluster.set(cid, []);
    proofsByCluster.get(cid).push(e);
  }

  const pages = [];
  const link = (id, pre = '../nodes/') => {
    const n = byId.get(id);
    return '<a href="' + pre + nodeHref(id) + '">' + (n ? U.titleHtml(n.label) : esc(id)) + '</a>';
  };
  const capList = (arr, k = 14) => arr.length <= k ? arr.join(' · ')
    : arr.slice(0, k).join(' · ') + ' · <span class="more">+' + (arr.length - k) + '</span>';

  /* ---------------- browse/index.html：星系 → 星团 ---------------- */
  {
    const secs = regions.map((r) => {
      const cl = clusters.filter((c) => c.parent === r.id);
      const n = cl.reduce((s, c) => s + (members.get(c.id) || []).length, 0);
      return `<section class="ar" id="${esc(r.id)}" style="--rc:${esc(r.color)}">
  <h2><span class="ar-dot" aria-hidden="true"></span>${esc(r.name)} <span class="ar-en" lang="en">${esc(r.en || '')}</span><span class="n">${n}</span></h2>
  ${r.desc ? '<p class="ar-desc">' + U.titleHtml(r.desc) + '</p>' : ''}
  <ul class="cl-list">${cl.map((c) => `
    <li><a href="${esc(c.id)}.html"><b>${esc(c.name)}</b><span lang="en">${esc(c.en || '')}</span></a><span class="n">${(members.get(c.id) || []).length}</span>${(proofsByCluster.get(c.id) || []).length ? '<span class="np" title="证明页 · proof pages">' + proofsByCluster.get(c.id).length + ' ⊢</span>' : ''}</li>`).join('')}
  </ul>
</section>`;
    }).join('\n');
    const body = `<header class="at-head">
  <p class="eyebrow">MathGalaxy · Atlas</p>
  <h1>星图目录 <span lang="en">The Atlas</span></h1>
  <p class="lede">${snapshot.counts.nodes} 个概念 · ${snapshot.counts.edges} 条关系 · ${clusters.length} 个星团 · ${regions.length} 个星系。
  每个星团一页，每页列出全部概念（陈述、前提）与本星团里的推导；概念页与证明页都是普通网页，顺着链接走就是沿图走。</p>
  <p class="lede" lang="en">Every cluster has one page listing all its concepts (statement, prerequisites) and the derivations
  inside it. Concept pages and proof pages are ordinary web pages: following links is walking the graph.
  Formulas are LaTeX source in <code>$…$</code>.</p>
  <nav class="at-jump" aria-label="Jump">
    <a href="names.html">名字索引 · Name index</a>
    <a href="../proofs/">证明页 · Proof pages</a>
    <a href="../questions.html">常见问法 · Questions</a>
    <a href="../llms.txt">llms.txt</a>
    <a href="../all.html">单页全表 · All (one large page)</a>
  </nav>
  <ul class="at-regions">${regions.map((r) => `<li><a href="#${esc(r.id)}" style="--rc:${esc(r.color)}">${esc(r.name)}</a></li>`).join('')}</ul>
</header>
${secs}`;
    pages.push({ rel: 'browse/index.html', html: shell({
      title: '星图目录 The Atlas · 数学星图 MathGalaxy',
      desc: `数学星图的分层目录：${regions.length} 个星系、${clusters.length} 个星团、${snapshot.counts.nodes} 个概念。The MathGalaxy atlas: galaxies → clusters → concepts.`,
      canonical: origin + '/mathgalaxy/browse/', prefix: '../',
      crumbs: [{ name: '数学星图', href: '../' }, { name: '目录 Atlas' }], body, snapshot,
    }) });
  }

  /* ---------------- browse/<星团>.html ---------------- */
  clusters.forEach((c, ci) => {
    const r = regionById.get(c.parent);
    const list = members.get(c.id) || [];
    const prev = clusters[ci - 1], next = clusters[ci + 1];
    const rows = list.map((n) => {
      const ins = inE.get(n.id) || [];
      const prem = [], defs = [], eqs = [];
      for (const e of ins) {
        const { from } = endsOf(e);
        if (e.kind === 'implication') {
          const others = from.filter((x) => x !== n.id && byId.has(x));
          if (!others.length) continue;
          const pl = hasProofPage(e) ? ' <a class="pf" href="../proofs/' + encodeURIComponent(e.id) + '.html" title="证明 · proof">⊢</a>' : '';
          prem.push(others.map((x) => link(x)).join(' + ') + pl);
        } else if (e.kind === 'definition') { if (byId.has(from[0])) defs.push(link(from[0])); }
        else if (e.kind === 'equivalence') { const o = e.a === n.id ? e.b : e.a; if (byId.has(o)) eqs.push(link(o)); }
      }
      const en = enOf(n);
      return `<li class="an" id="${esc(n.id)}">
  <div class="an-h">${typeBadge(n.type)}<a class="an-name" href="../nodes/${nodeHref(n.id)}">${U.titleHtml(n.label)}</a>${en && en.toLowerCase() !== String(n.label).toLowerCase() ? '<span class="an-en" lang="en">' + esc(en) + '</span>' : ''}<code>${esc(n.id)}</code><span class="lay" title="依赖深度 dependency depth">L${n.layer}</span>${n.status === 'skeleton' ? '<span class="sk" title="骨架 skeleton: proof incomplete">骨架 skeleton</span>' : ''}</div>
  <div class="an-stm">${stmBrief(U, n.statement)}</div>
  ${prem.length ? '<p class="an-rel"><b>由 · from</b> ' + capList(prem, 8) + '</p>' : ''}
  ${eqs.length ? '<p class="an-rel"><b>等价 · iff</b> ' + capList(eqs) + '</p>' : ''}
  ${defs.length ? '<p class="an-rel"><b>用到定义 · uses</b> ' + capList(defs) + '</p>' : ''}
</li>`;
    }).join('\n');
    const pf = (proofsByCluster.get(c.id) || []).map((e) => {
      const { from, to } = endsOf(e);
      const derived = e.kind === 'implication' && e.layer === false;
      const lhs = e.kind === 'equivalence' ? link(e.a) + ' <span class="op">⟺</span> ' + link(e.b)
        : from.map((x) => link(x)).join(' <span class="op">+</span> ') + ' <span class="op">⟹</span> ' + link(to[0]);
      return `<li data-kind="${derived ? 'derived' : e.kind}"><a class="pf-id" href="../proofs/${encodeURIComponent(e.id)}.html">${esc(e.id)}</a> <span class="pf-rel">${lhs}</span></li>`;
    }).join('\n');
    const body = `<header class="at-head" style="--rc:${esc(r ? r.color : '#3552d8')}">
  <p class="eyebrow">${r ? esc(r.name) + ' · ' + esc(r.en || '') : ''} · 星团 cluster</p>
  <h1>${esc(c.name)} <span lang="en">${esc(c.en || '')}</span></h1>
  ${c.desc ? '<p class="lede">' + U.titleHtml(c.desc) + '</p>' : ''}
  <p class="at-meta"><code>${esc(c.id)}</code> · ${list.length} 个概念 concepts · ${(proofsByCluster.get(c.id) || []).length} 个证明页 proof pages ·
    <a href="../#c=${encodeURIComponent(c.id)}">在星图中打开 · open in map</a></p>
  <p class="at-note">按依赖深度（layer）排序：越往下越依赖前面的。 Sorted by dependency depth (layer). Links: concept → <code>../nodes/&lt;id&gt;.html</code>, ⊢ → proof page.</p>
</header>
<ol class="an-list">
${rows}
</ol>
${pf ? `<section class="pf-sec" id="proofs"><h2>本星团的推导 · Derivations in this cluster <span class="n">${(proofsByCluster.get(c.id) || []).length}</span></h2>
<ul class="pf-list">
${pf}
</ul></section>` : ''}
<nav class="at-pn">${prev ? '<a href="' + esc(prev.id) + '.html">← ' + esc(prev.name) + '</a>' : '<span></span>'}<a href="./">目录 Atlas</a>${next ? '<a href="' + esc(next.id) + '.html">' + esc(next.name) + ' →</a>' : '<span></span>'}</nav>`;
    pages.push({ rel: 'browse/' + c.id + '.html', html: shell({
      title: `${c.name}（${c.en || c.id}）· 星团 · 数学星图 MathGalaxy`,
      desc: clip(`${c.name} / ${c.en || ''}：${list.length} 个概念。${stripMd(c.desc || '')}`, 158),
      canonical: origin + '/mathgalaxy/browse/' + encodeURIComponent(c.id) + '.html', prefix: '../',
      crumbs: [{ name: '数学星图', href: '../' }, { name: '目录', href: './' },
        { name: r ? r.name : c.parent, href: './#' + encodeURIComponent(c.parent) }, { name: c.name }],
      body, snapshot,
    }) });
  });

  /* ---------------- browse/names*.html：名字 → 概念页 ---------------- */
  {
    const entries = [];
    const seen = new Set();
    const add = (name, id, kind) => {
      const nm = String(name || '').trim();
      if (!nm || /\$/.test(nm)) return;
      const k = nm.toLowerCase() + '\u0000' + id;
      if (seen.has(k)) return;
      seen.add(k);
      entries.push({ name: nm, id, kind });
    };
    for (const n of graph.nodes) {
      add(plainTitle(n.label), n.id, 'zh');
      add(enOf(n), n.id, 'en');
      for (const a of (akaOf && akaOf.get(n.id)) || []) add(a, n.id, 'aka');
    }
    const isLatin = (s) => /^[A-Za-z]/.test(s);
    const coll = new Intl.Collator(['zh-Hans-CN-u-co-pinyin', 'en'], { sensitivity: 'base' });
    const buckets = new Map();
    for (const e of entries) {
      const k = isLatin(e.name) ? e.name[0].toUpperCase() : (/^[\d\W_]/.test(e.name) && !/^[㐀-鿿]/.test(e.name) ? '#' : 'zh');
      if (!buckets.has(k)) buckets.set(k, []);
      buckets.get(k).push(e);
    }
    const pageList = [];   // {key, label, file, items}
    for (const k of [...buckets.keys()].filter((x) => x !== 'zh' && x !== '#').sort()) {
      pageList.push({ key: k, label: k, file: 'names-' + k.toLowerCase() + '.html', items: buckets.get(k).sort((a, b) => coll.compare(a.name, b.name)) });
    }
    if (buckets.has('#')) pageList.push({ key: '#', label: '#', file: 'names-sym.html', items: buckets.get('#').sort((a, b) => coll.compare(a.name, b.name)) });
    const zh = (buckets.get('zh') || []).sort((a, b) => coll.compare(a.name, b.name));
    const CH = 420;
    for (let i = 0, p = 1; i < zh.length; i += CH, p++) {
      const items = zh.slice(i, i + CH);
      pageList.push({ key: 'zh' + p, label: items[0].name.slice(0, 2) + '–' + items[items.length - 1].name.slice(0, 2), file: 'names-zh-' + p + '.html', items });
    }
    const navHtml = '<nav class="nm-nav" aria-label="Pages">' + pageList.map((p) =>
      '<a href="' + p.file + '">' + esc(p.label) + ' <span class="n">' + p.items.length + '</span></a>').join('') + '</nav>';
    const KN = { zh: '中文名', en: 'English', aka: '别名 alias' };
    for (const p of pageList) {
      const body = `<header class="at-head">
  <p class="eyebrow">名字索引 · Name index</p>
  <h1>${esc(p.label)}</h1>
  <p class="at-note">名字（中文名 / 英文名 / 别名）→ 概念页。Names (Chinese, English, aliases) → concept page.</p>
  ${navHtml}
</header>
<ul class="nm-list">
${p.items.map((e) => { const n = byId.get(e.id); return `<li><span class="nm">${esc(e.name)}</span><span class="nk">${KN[e.kind]}</span> → <a href="../nodes/${nodeHref(e.id)}">${n ? U.titleHtml(n.label) : esc(e.id)}</a> <code>${esc(e.id)}</code></li>`; }).join('\n')}
</ul>`;
      pages.push({ rel: 'browse/' + p.file, html: shell({
        title: `名字索引 ${p.label} · 数学星图 MathGalaxy`, desc: `MathGalaxy name index ${p.label}: ${p.items.length} names → concept pages.`,
        canonical: origin + '/mathgalaxy/browse/' + p.file, prefix: '../',
        crumbs: [{ name: '数学星图', href: '../' }, { name: '目录', href: './' }, { name: '名字索引', href: 'names.html' }, { name: p.label }],
        body, snapshot,
      }) });
    }
    const body = `<header class="at-head">
  <p class="eyebrow">MathGalaxy · Names</p>
  <h1>名字索引 <span lang="en">Name index</span></h1>
  <p class="lede">${entries.length} 个名字（中文名、英文名、别名与缩写）对应到 ${graph.nodes.length} 个概念页。拉丁字母按首字母分页，中文按拼音顺序分页。</p>
  <p class="lede" lang="en">${entries.length} names — Chinese names, English names, aliases and abbreviations — mapped to ${graph.nodes.length} concept pages. Latin names are paged by initial letter, Chinese names in pinyin order.</p>
  ${navHtml}
</header>`;
    pages.push({ rel: 'browse/names.html', html: shell({
      title: '名字索引 Name index · 数学星图 MathGalaxy', desc: 'MathGalaxy: every name, English name and alias mapped to its concept page.',
      canonical: origin + '/mathgalaxy/browse/names.html', prefix: '../',
      crumbs: [{ name: '数学星图', href: '../' }, { name: '目录', href: './' }, { name: '名字索引 Names' }], body, snapshot,
    }) });
  }

  /* ---------------- proofs/<边>.html ---------------- */
  for (const e of proofEdges) {
    const { from, to } = endsOf(e);
    const derived = e.kind === 'implication' && e.layer === false;
    const kindZh = derived ? '推论' : KIND_NAME[e.kind];
    const kindEn = derived ? 'derived implication (does not affect layering)' : KIND_EN[e.kind];
    const tgt = byId.get(to[0]);
    const cl = tgt ? clusterById.get(tgt.cluster) : null;
    const nodeCard = (id) => {
      const n = byId.get(id);
      if (!n) return '<li><code>' + esc(id) + '</code></li>';
      const en = enOf(n);
      return `<li>${typeBadge(n.type)}<a href="../nodes/${nodeHref(id)}">${U.titleHtml(n.label)}</a>${en ? ' <span class="an-en" lang="en">' + esc(en) + '</span>' : ''} <code>${esc(id)}</code>
  <div class="an-stm">${stmBrief(U, n.statement, 420)}</div></li>`;
    };
    const proofs = e.proof ? '<div class="proof">' + U.md(e.proof) + '</div>'
      : (e.proofs || []).map((p) => '<div class="proof"><h3 class="proof-label">' + esc(p.label || '证明') + '</h3>' + U.md(p.text) + '</div>').join('');
    const relLine = e.kind === 'equivalence'
      ? link(e.a) + ' <span class="op">⟺</span> ' + link(e.b)
      : from.map((x) => link(x)).join(' <span class="op">+</span> ') + ' <span class="op">⟹</span> ' + link(to[0]);
    const titleTxt = e.title ? plainTitle(e.title) : '';
    const body = `<header class="at-head pf-head" data-kind="${derived ? 'derived' : e.kind}">
  <p class="eyebrow"><span class="kb">${esc(kindZh)}</span> <span lang="en">${esc(kindEn)}</span> · <code>${esc(e.id)}</code>${e.status ? ' · <span class="sk">' + esc(e.status) + '</span>' : ''}</p>
  <h1>${e.title ? U.titleHtml(e.title) : relLine}</h1>
  <p class="pf-rel big">${relLine}</p>
  ${e.kind === 'implication' && from.length > 1 ? '<p class="at-note">多前提推出：下面<strong>全部</strong>前提合起来推出结论（不是各自单独推出）。 Multi-premise implication: <strong>all</strong> premises below together imply the conclusion.</p>' : ''}
</header>
${e.kind === 'equivalence'
  ? `<section class="sec"><h2>两端 · The two sides</h2><ul class="pf-nodes">${nodeCard(e.a)}${nodeCard(e.b)}</ul></section>`
  : `<section class="sec"><h2>前提 · Premises <span class="n">${from.length}</span></h2><ul class="pf-nodes">${from.map(nodeCard).join('')}</ul></section>
<section class="sec"><h2>结论 · Conclusion</h2><ul class="pf-nodes">${nodeCard(to[0])}</ul></section>`}
<section class="sec statement"><h2>证明 · Proof</h2>${proofs}</section>
${e.note ? '<section class="sec notes"><h2>说明 · Note</h2>' + U.md(e.note) + '</section>' : ''}
<section class="sec jump"><h2>继续 · Continue</h2><p>
  <a href="../#e=${encodeURIComponent(e.id)}">在星图中打开这条边 · open this edge in the map</a> ·
  ${tgt ? '<a href="../nodes/' + nodeHref(tgt.id) + '#e-' + esc(e.id) + '">结论的概念页 · conclusion page</a> · ' : ''}
  ${cl ? '<a href="../browse/' + esc(cl.id) + '.html#proofs">' + esc(cl.name) + ' 的全部推导 · all derivations in this cluster</a> · ' : ''}
  <a href="${esc(e.id)}.md">Markdown</a></p></section>`;
    pages.push({ rel: 'proofs/' + e.id + '.html', html: shell({
      title: `${titleTxt || e.id} · 证明 · 数学星图 MathGalaxy`,
      desc: clip(`${kindZh}（${kindEn}）：${from.map((x) => byId.get(x) ? plainTitle(byId.get(x).label) : x).join(' + ')} ⟹ ${tgt ? plainTitle(tgt.label) : to[0]}。${stripMd(e.proof || (e.proofs && e.proofs[0] && e.proofs[0].text) || '')}`, 158),
      canonical: origin + '/mathgalaxy/proofs/' + encodeURIComponent(e.id) + '.html', prefix: '../',
      crumbs: [{ name: '数学星图', href: '../' }, { name: '证明', href: './' },
        ...(cl ? [{ name: cl.name, href: '../browse/' + encodeURIComponent(cl.id) + '.html#proofs' }] : []), { name: e.id }],
      body, snapshot,
    }) });
  }

  /* ---------------- proofs/index.html ---------------- */
  {
    const body = `<header class="at-head">
  <p class="eyebrow">MathGalaxy · Proofs</p>
  <h1>证明页 <span lang="en">Proof pages</span></h1>
  <p class="lede">${proofEdges.length} 条带证明的边（推出、推论与等价），每条一页：全部前提 ⟹ 结论，完整证明正文。按结论所在的星团分组。</p>
  <p class="lede" lang="en">${proofEdges.length} edges that carry a proof (implications, derived implications and equivalences), one page each:
  all premises ⟹ conclusion, with the complete proof text. Grouped by the cluster of the conclusion. Edge kinds:
  <b>implication</b> (premises together imply the conclusion), <b>equivalence</b> (both directions proved),
  <b>derived implication</b> (an implication that does not affect layering). Definition references and analogies carry notes, not proofs;
  they are listed on the concept pages.</p>
</header>
${regions.map((r) => {
  const cl = clusters.filter((c) => c.parent === r.id && (proofsByCluster.get(c.id) || []).length);
  if (!cl.length) return '';
  return `<section class="ar" style="--rc:${esc(r.color)}"><h2><span class="ar-dot" aria-hidden="true"></span>${esc(r.name)} <span class="ar-en" lang="en">${esc(r.en || '')}</span></h2>
  <ul class="cl-list">${cl.map((c) => `<li><a href="../browse/${esc(c.id)}.html#proofs"><b>${esc(c.name)}</b><span lang="en">${esc(c.en || '')}</span></a><span class="n">${proofsByCluster.get(c.id).length}</span></li>`).join('')}</ul></section>`;
}).join('\n')}`;
    pages.push({ rel: 'proofs/index.html', html: shell({
      title: '证明页 Proof pages · 数学星图 MathGalaxy', desc: `MathGalaxy: ${proofEdges.length} proof pages, grouped by cluster.`,
      canonical: origin + '/mathgalaxy/proofs/', prefix: '../',
      crumbs: [{ name: '数学星图', href: '../' }, { name: '证明 Proofs' }], body, snapshot,
    }) });
  }

  const sizes = pages.map((p) => Buffer.byteLength(p.html, 'utf8'));
  return {
    pages,
    stats: {
      pages: pages.length, proofs: proofEdges.length,
      maxBytes: Math.max(...sizes), maxPage: pages[sizes.indexOf(Math.max(...sizes))].rel,
      totalBytes: sizes.reduce((a, b) => a + b, 0),
    },
  };
}

/* ------------------------------------------------------------ 首页的星空图 */
/**
 * 用真实布局画一张小 SVG：每个节点一个点（按星系着色），推出 / 等价边一条细线。
 * 纯装饰 + 示意，不承担任何检索职责。只读 graph.json 与 layout.json。
 */
export function skySvg(graph, layout, { W = 640, H = 560, pad = 18 } = {}) {
  const pos = layout && layout.nodes ? layout.nodes : {};
  const pts = graph.nodes.map((n) => ({ n, p: pos[n.id] })).filter((x) => Array.isArray(x.p));
  if (!pts.length) return '';
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const { p } of pts) { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); }
  const s = Math.min((W - 2 * pad) / (maxX - minX), (H - 2 * pad) / (maxY - minY));
  const ox = (W - (maxX - minX) * s) / 2, oy = (H - (maxY - minY) * s) / 2;
  const X = (x) => Math.round((ox + (x - minX) * s) * 10) / 10;
  const Y = (y) => Math.round((oy + (y - minY) * s) * 10) / 10;
  const color = new Map(graph.regions.map((r) => [r.id, r.color]));
  const P = new Map(pts.map(({ n, p }) => [n.id, p]));
  let lines = '';
  for (const e of graph.edges) {
    if (e.kind !== 'implication' && e.kind !== 'equivalence') continue;
    const { from, to } = endsOf(e);
    const b = P.get(to[0]);
    if (!b) continue;
    for (const f of from) { const a = P.get(f); if (a) lines += `M${X(a[0])} ${Y(a[1])}L${X(b[0])} ${Y(b[1])}`; }
  }
  const byRegion = new Map();
  for (const { n, p } of pts) {
    const k = n.region;
    if (!byRegion.has(k)) byRegion.set(k, '');
    const r = n.type === 'theorem' || n.type === 'axiom' ? 1.9 : 1.35;
    byRegion.set(k, byRegion.get(k) + `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${r}"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">` +
    `<title>MathGalaxy · ${pts.length} concepts</title>` +
    `<defs><radialGradient id="g" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#9fb4ff" stop-opacity=".10"/><stop offset="1" stop-color="#9fb4ff" stop-opacity="0"/></radialGradient>` +
    `<filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>` +
    `<rect width="${W}" height="${H}" fill="url(#g)"/>` +
    `<path d="${lines}" stroke="#c9d4ff" stroke-opacity=".11" stroke-width=".55" fill="none"/>` +
    [...byRegion].map(([k, c]) => `<g fill="${color.get(k) || '#9fb4ff'}" filter="url(#b)" opacity=".55">${c}</g><g fill="${color.get(k) || '#9fb4ff'}">${c}</g>`).join('') +
    `</svg>`;
}

/* ------------------------------------------------------------ 站点版 llms.txt */
/**
 * 发布到 /mathgalaxy/llms.txt 的那份。与 dist/llms.txt（仓库内 `.md` 协议）的区别：
 * 站点上**首推 HTML 目录**（真链接、每页小、公式是 LaTeX 原文），`.md` 协议降为备选。
 * ⚠️ 必须一次抓得完：≤ 1300 B（与根 llms.txt 同一口径）。
 */
export function siteLlms(snapshot) {
  const c = snapshot.counts;
  return `# MathGalaxy 数学星图

Knowledge graph of mathematics: ${c.nodes} concepts, ${c.edges} edges, ${c.clusters} clusters, ${c.regions} galaxies.
content ${snapshot.version} · snapshot ${snapshot.id} · ${String(snapshot.generated).slice(0, 10)}
Chinese is authoritative; English names everywhere, English drafts on nodes/<id>.en.html.

## Read in this order (plain HTML, real links, no download)
1. browse/ - galaxies -> clusters
2. browse/<cluster>.html - every concept: type, name, id, statement, premises
3. browse/names.html - name/alias -> page
4. nodes/<id>.html - statement, notes, edges grouped by kind
5. proofs/<edge-id>.html - all premises => conclusion + full proof

Edges: implication (premises together imply target), equivalence, definition reference, analogy (weak); derived = implication outside layering.
Math is LaTeX in $...$. Cite node id + version.
Alt: index.md -> nodes/<id>.md (paged .2.md). graph.json: offline bulk only.
`;
}
