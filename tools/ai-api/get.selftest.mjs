import assert from 'node:assert/strict';
import {readSnapshot} from './core.mjs';
import {createGetHandler} from './get.mjs';
const api=readSnapshot(), handle=createGetHandler(api);
const invoke=async(route,method='GET')=>{const response=await handle(new Request('https://example.test'+route,{method}));return [response.status,await response.json()]};
const ok=async(route)=>{const [status,body]=await invoke(route);assert.equal(status,200,route);assert.equal(body.graphSha256,api.snapshot.graphSha256);assert.equal(body.snapshotMatch,api.snapshot.audit.snapshotMatch);return body};
await ok('/v1/health');const m=await ok('/v1/methods');assert.equal(Object.keys(m.methods).length,8);assert.ok(!m.methods.proposal);
await ok('/v1/meta');
const flat=(await ok('/v1/search?query='+encodeURIComponent('平坦模')+'&limit=5')).result.items;
const inj=(await ok('/v1/search?query=injective%20module&limit=5')).result.items;
assert.ok(flat.length&&inj.length);
const id=flat[0].id, other=inj.find(n=>n.id!==id)?.id;assert.ok(other);
await ok('/v1/node?id='+id);
const neighbors=(await ok('/v1/neighbors?id='+id+'&includeProof=true')).result.items;
assert.ok(neighbors.length);
await ok('/v1/edge?id='+neighbors[0].edge.id);
await ok('/v1/dependencies?id='+id+'&depth=2&logicalOnly=true');
await ok('/v1/subgraph?ids='+id+','+other);
const ignition=await ok('/v1/ignite?seeds='+id+'&seeds='+other+'&mode=reviewed');
assert.ok(ignition.result.steps.every(s=>s.audit.eligible));
for(const [route,status,method] of [
 ['/v1/search',400],['/v1/search?query=x&limit=1.5',400],['/v1/search?query=x&limit=51',400],
 ['/v1/search?query=x&query=y',400],['/v1/search?query=x&__proto__=y',400],
 ['/v1/neighbors?id='+id+'&includeProof=1',400],['/v1/node?id=nonexistent.test.node',404],
 ['/v1/proposal',404],['/v1/health',405,'POST'],['/v1/ignite?seeds='+id+','+id,400]
])assert.equal((await invoke(route,method))[0],status,route);
console.log('All 10 GET routes, typed parameters and error cases passed.',{flat:id,injective:other,snapshotMatch:api.snapshot.audit.snapshotMatch});
