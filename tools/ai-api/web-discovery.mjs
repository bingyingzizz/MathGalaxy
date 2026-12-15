// Static public-web discovery, built from the exact graph staged for publication.
// No executable endpoints are advertised on GitHub Pages.
import fs from 'node:fs';
import path from 'node:path';
import {readSnapshot,sha256,API_VERSION} from './core.mjs';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function writeWebDiscovery({root,origin,repo}){
 const graphPath=path.join(root,'graph.json');
 const api=readSnapshot({graphPath});
 const graph=JSON.parse(fs.readFileSync(graphPath,'utf8'));
 const ai=path.join(root,'ai');fs.mkdirSync(path.join(ai,'edges'),{recursive:true});
 const write=(file,body)=>fs.writeFileSync(path.join(ai,file),body,'utf8');
 const url=origin.replace(/\/$/,'')+'/mathgalaxy/ai/';
 const manifest={schema:'mathgalaxy/web-discovery/v1',apiVersion:API_VERSION,graphSha256:api.snapshot.graphSha256,contentVersion:api.snapshot.contentVersion,
  web:{transport:'static-read-only',guide:'index.html',retrieval:'../llms.txt',conceptIndex:'../all.html',aliases:'../alias.md',node:'../nodes/{nodeId}.md',nodeHtml:'../nodes/{nodeId}.html',proof:'../proofs/{edgeId}.md',edgeAudit:'edges/{edgeId}.json',graph:'../graph.json'},
  local:{repository:repo,documentation:repo+'/blob/main/tools/ai-api/README.md',cli:'node tools/ai-api/cli.mjs',mcp:'node tools/ai-api/mcp.mjs',http:'node tools/ai-api/http.mjs',requiresLocalCheckout:true},
  audit:api.snapshot.audit,semantics:'Joint premises are required together; node IDs are not instantiated facts. Historical PASS is not formal certification. Static site has no remote MCP, POST API or automatic proposal writes.'};
 write('manifest.json',JSON.stringify(manifest,null,2)+'\n');
 let count=0;
 for(const e of graph.edges){
  if(!['implication','equivalence'].includes(e.kind))continue;
  const edge=api.call('edge',{id:e.id}).result.edge;
  const record={id:e.id,kind:e.kind,strength:e.strength,status:e.status||null,graphSha256:api.snapshot.graphSha256,
   ...(e.kind==='implication'?{sources:e.sources,target:e.target}:{a:e.a,b:e.b}),
   audit:edge.audit,proof:'../../proofs/'+e.id+'.md'};
  if(!fs.existsSync(path.join(root,'proofs',e.id+'.md')))record.proof=null;
  write('edges/'+e.id+'.json',JSON.stringify(record)+'\n');count++;
 }
 const guide='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MathGalaxy AI interface and mathematical retrieval protocol</title><meta name="description" content="How to use MathGalaxy from AI agents and web search: mathematical statements, joint-premise proofs, audit status, candidate inference and local MCP."><link rel="canonical" href="'+escape(url)+'"><link rel="alternate" type="application/json" href="manifest.json"><style>body{font:16px/1.65 system-ui,sans-serif;max-width:800px;margin:3rem auto;padding:0 1rem;color:#242b35;background:#fafbfc}a{color:#2358a5}code{overflow-wrap:anywhere}h1,h2{line-height:1.3}li{margin:.5rem 0}</style></head><body><main>\n'+
 '<h1>MathGalaxy AI interface / 数学星图 AI 接口</h1><p>MathGalaxy is a mathematical knowledge graph. Web agents can follow links and retrieve its mathematical statements and proofs without installing tools or receiving a special prompt. The graph is not a formally verified theorem prover.</p>\n'+
 '<h2>Use the website directly</h2><ol><li>Find a concept through the <a href="../all.html">concept index</a>, <a href="../alias.md">alias index</a>, or a search-engine result. Read its node ID and authoritative Chinese statement; English versions are translations.</li><li>Read <a href="../nodes/thm.product.md">a sample node</a>. Follow its incoming and outgoing edges, and fetch any continuation pages. Read every joint premise and the complete proof before using an implication.</li><li>Inspect proof text at <a href="../proofs/imp.product.md">proofs/imp.product.md</a> (replace the ID with the actual edge ID). The corresponding <a href="edges/imp.product.json">edge audit record</a> supplies all recorded premises and the current audit status. Other logical edge records use the same path pattern. A failed, uncertain, stale, unreviewed or skeleton proof is not certified; historical PASS is only a review judgment.</li><li>For a mathematical object, establish its actual properties, find matching theorem hypotheses, bind the same object and variables throughout, verify missing premises, then compose valid steps. Definition references and analogies are not implication rules. Cite node and edge IDs, content version, and the actual proof.</li></ol>\n'+
 '<p>Read the <a href="../llms.txt">compact retrieval protocol</a> and the <a href="manifest.json">machine-readable discovery manifest</a>. The full graph <a href="../graph.json">graph.json</a> is intended for programmatic download, not a single browser fetch.</p>\n'+
 '<h2>Local structured tools</h2><p>In a local checkout, CLI, MCP stdio and loopback HTTP share the same core: search, node, edge, neighbors, dependencies, subgraph, ignite, proposal and meta. The <a href="'+escape(manifest.local.documentation)+'">repository quick start</a> describes installation-free Node.js commands and MCP configuration. Ignite returns candidate graph traces, not mathematical proofs. Proposal returns an unreviewed draft. This static website does not run a remote API or MCP server.</p>\n'+
 '<h2 lang="zh-CN">中文使用说明</h2><p lang="zh-CN">从搜索结果进入概念页即可沿稳定 ID 检索陈述、前提、证明及审计状态；联合前提必须同时满足。先核实数学对象与定理假设的对应关系，再组合证明。无需额外提示词或安装 MCP 才能读取网页。程序化点火、结构化查询和投稿草案可在本地 CLI、MCP 或 HTTP 使用。本站是静态站点，不提供公网执行接口，不自动写入图谱。</p>\n'+
 '<p>Content version: '+escape(api.snapshot.contentVersion)+' · Graph SHA-256: <code>'+escape(api.snapshot.graphSha256)+'</code> · <a href="../LICENSE.txt">License</a></p></main></body></html>\n';
 write('index.html',guide);
 // Compact bilingual discovery entry; keep the existing single-fetch budget.
 const llms='# MathGalaxy / 数学星图\n\nMathematical knowledge graph. Chinese is authoritative; English translations may be draft.\nAI guide: ai/index.html; machine manifest: ai/manifest.json.\n\n## Retrieval\n- alias.md: names and questions -> IDs; index.md: regions -> clusters -> nodes.\n- nodes/{id}.md: statement and edges; nodes/{id}.en.md: English if present; nodes/{id}.html: full page.\n- notes/{id}.md: notes; proofs/{edgeId}.md: proof; ai/edges/{edgeId}.json: joint premises and audit (logical edges only).\n- Follow .2.md, .3.md and other continuation links. Fetch individual pages; graph.json is a bulk download.\n\nVerify all joint premises and instantiate the same object before chaining implications. Definitions and analogies are not inference rules. Historical PASS is not formal verification. No public execution API on this static site; local CLI/MCP/HTTP instructions in AI guide.\n\n中文：先读 ai/index.html，按 ID 查陈述、证明和审计；核实全部前提再推导。reading.md / policy.md / notation.md / hubs.md。\n';
 if(Buffer.byteLength(llms,'utf8')>1300)throw Error('Web llms.txt exceeds budget');
 fs.writeFileSync(path.join(root,'llms.txt'),llms,'utf8');
 return {count,manifest,guideUrl:url};
}
// Add visible, ordinary anchors to all generated entry pages, including direct search landings.
export function linkDiscovery(html,relative){
 if(!html.includes('</head>')||!html.includes('</body>'))throw Error('Not a complete HTML page');
 if(html.includes('data-mg-ai-discovery'))return html;
 const href=escape(relative);
 return html.replace('</head>','<link rel="help" href="'+href+'" title="AI retrieval protocol">\n</head>')
  .replace('</body>','<footer data-mg-ai-discovery style="text-align:center;padding:0.75rem"><a href="'+href+'">AI interface / AI 检索协议</a></footer>\n</body>');
}
