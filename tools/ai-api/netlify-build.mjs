// Package immutable public graph data. Never fabricate an audit or update the graph.
import fs from 'node:fs';
import path from 'node:path';
import {ROOT,DEFAULT_GRAPH,DEFAULT_AUDIT,loadAliases,readSnapshot} from './core.mjs';
const api=readSnapshot();
const {counts}=api.call('meta').result;
const allowStale=process.argv.includes('--allow-stale-preview');
if(allowStale&&process.env.CONTEXT==='production')throw new Error('Stale preview forbidden in production');
if(!api.snapshot.audit.snapshotMatch&&!allowStale)throw new Error('Graph SHA-256 differs from audit baseline; synchronize the audited graph first');
const graph=fs.readFileSync(DEFAULT_GRAPH,'utf8');
const audit=fs.readFileSync(DEFAULT_AUDIT,'utf8');
const aliases=loadAliases();
const payload={graphSha256:api.snapshot.graphSha256,graph:JSON.parse(graph),audit:JSON.parse(audit),aliases};
const out=path.join(ROOT,'tools','ai-api','netlify-snapshot.generated.mjs');
fs.writeFileSync(out,'export default JSON.parse('+JSON.stringify(JSON.stringify(payload))+');\n');
const publish=path.join(ROOT,'netlify-api-preview');
fs.mkdirSync(publish,{recursive:true});
fs.writeFileSync(path.join(publish,'index.html'),'<!doctype html><meta charset="utf-8"><title>MathGalaxy API preview</title><h1>MathGalaxy API preview</h1><p>Read-only graph retrieval and candidate inference.</p><p><a href="/v1/health">Health</a> | <a href="/v1/meta">Metadata</a> | <a href="/v1/methods">Methods</a></p>');
console.log(JSON.stringify({counts,graphSha256:api.snapshot.graphSha256,auditSha256:api.snapshot.audit.graphSha256,snapshotMatch:api.snapshot.audit.snapshotMatch,allowStale}));
