import assert from 'node:assert/strict';
import {readSnapshot} from './tools/ai-api/core.mjs';
import {createGetHandler} from './tools/ai-api/get.mjs';
const handler=createGetHandler(readSnapshot()), base=process.argv[2];
if (!base || new URL(base).protocol !== 'https:') throw new Error('Supply the HTTPS draft URL');
for(const path of ['health','meta','methods','search?query='+encodeURIComponent('平坦模'),'search?query=injective%20module','node?id=def.flat-module','edge?id=imp.found-to-noself','neighbors?id=def.flat-module','dependencies?id=def.flat-module&depth=2','subgraph?ids=ax.found,ax.pair,thm.noself','ignite?seeds=ax.found&seeds=ax.pair&mode=reviewed','ignite?seeds=ax.pair&mode=reviewed','ignite?seeds=ax.found&mode=reviewed','search','node?id=nope.x','proposal']){
const url=base.replace(/\/$/,'')+'/v1/'+path;const expected=await handler(new Request(url));const res=await fetch(url,{signal:AbortSignal.timeout(20000)});const body=await res.text();console.log(res.status,path,body.length);if(res.status!==expected.status||!res.headers.get('content-type')?.includes('application/json')){console.log(body.slice(0,160));process.exit(1)}
const actual=JSON.parse(body);assert.ok(JSON.stringify(actual)===JSON.stringify(await expected.json()), 'Response differs from local snapshot for '+path);
if(path.startsWith('ignite'))assert.equal(actual.result.steps.some(s=>s.target==='thm.noself'),path.includes('&seeds='));
}