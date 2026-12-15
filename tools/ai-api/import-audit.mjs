// Build a shareable, graph-bound audit status sidecar; no private observations.
import fs from 'node:fs';
import {edgeFingerprint,sha256,canonical} from './core.mjs';
const [graphPath,tsvPath,outputPath,expectedGraphSha256]=process.argv.slice(2);
if(!graphPath||!tsvPath||!outputPath||!/^[a-f0-9]{64}$/.test(expectedGraphSha256||'')){
  console.error('Usage: node import-audit.mjs GRAPH VERDICTS_TSV OUTPUT EXPECTED_GRAPH_SHA256');process.exit(2);
}
const gb=fs.readFileSync(graphPath),tb=fs.readFileSync(tsvPath),graphSha256=sha256(gb);
if(graphSha256!==expectedGraphSha256)throw new Error('Graph snapshot hash mismatch');
const g=JSON.parse(gb.toString('utf8')),nodes=new Map(g.nodes.map(n=>[n.id,n])),edges=new Map(g.edges.filter(e=>['implication','equivalence'].includes(e.kind)).map(e=>[e.id,e]));
const [header,...lines]=tb.toString('utf8').replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/);
const columns=header.split('\t'),required=['edge','verdict','fail_class','severity'];
if(!required.every(k=>columns.includes(k)))throw new Error('Required columns missing');
const records=Object.create(null),counts={};
for(const line of lines){
  if(!line.trim())continue;const r=Object.fromEntries(line.split('\t').map((v,i)=>[columns[i],v]));
  if(!edges.has(r.edge)||Object.hasOwn(records,r.edge)||!['PASS','FAIL','UNCERTAIN'].includes(r.verdict))throw new Error('Unexpected verdict row '+r.edge);
  records[r.edge]={verdict:r.verdict,failClass:r.fail_class||null,severity:r.severity||null,fingerprint:edgeFingerprint(edges.get(r.edge),nodes)};
  counts[r.verdict]=(counts[r.verdict]||0)+1;
}
if(Object.keys(records).length!==edges.size)throw new Error('Incomplete verdict coverage');
const out={schema:'mathgalaxy/edge-audit/v1',source:'Task 6 single-reviewer audit, 2026-12-14; not formal certification',graphSha256,verdictsSha256:sha256(tb),counts,edges:records};
fs.writeFileSync(outputPath,canonical(out)+'\n',{flag:'wx'});console.log(JSON.stringify({graphSha256,counts,records:Object.keys(records).length}));
