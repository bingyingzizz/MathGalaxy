import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {once} from 'node:events';
import {fileURLToPath} from 'node:url';
import {createApi,readSnapshot,edgeFingerprint,canonical,sha256,endpoints} from './core.mjs';
import {createHttpServer} from './http.mjs';
import {methods,toolList} from './protocol.mjs';

let passed=0;
async function test(name,fn){
 await fn();passed++;console.log('PASS '+name);
}
const ids='a b c d e f g h i j k l m n'.split(' ');
const nodes=ids.map(id=>({id,label:id==='a'?'群':id,title:id,statement:'Statement '+id,type:'theorem',cluster:'fixture',regions:['test'],layer:0}));
const imp=(id,sources,target,extra={})=>({id,kind:'implication',strength:'strong',sources,target,proof:'Fixture proof text',...extra});
const graph={meta:{schema:'mathgalaxy/v1',version:'fixture',generated:'test'},nodes,regions:[{id:'test',name:'Test'}],clusters:[{id:'fixture',name:'Fixture',parent:'test'}],edges:[
 imp('ab-c',['a','b'],'c'),imp('c-d',['c'],'d'),
 {id:'d-e',kind:'equivalence',strength:'strong',a:'d',b:'e',proofs:[{text:'Forward',direction:'d to e'},{text:'Backward',direction:'e to d'}]},
 imp('e-a',['e'],'a'),imp('a-f',['a'],'f'),imp('a-g',['a'],'g'),
 imp('a-h',['a'],'h',{status:'skeleton'}),imp('a-i',['a'],'i',{proof:''}),
 imp('a-j',['a'],'j',{strength:'weak'}),imp('a-k',['a'],'k'),
 {id:'a-l',kind:'definition',strength:'strong',definition:'a',usedBy:'l'},
 {id:'a-m',kind:'analogy',strength:'weak',a:'a',b:'m'},imp('b-n',['b'],'n')
]};
const nodeMap=new Map(nodes.map(n=>[n.id,n]));
const audit={schema:'mathgalaxy/edge-audit/v1',source:'fixture only',graphSha256:sha256(canonical(graph)),edges:{}};
for(const e of graph.edges.filter(e=>['implication','equivalence'].includes(e.kind)&&e.id!=='a-k'))
 audit.edges[e.id]={verdict:e.id==='a-f'?'FAIL':e.id==='a-g'?'UNCERTAIN':'PASS',fingerprint:edgeFingerprint(e,nodeMap)};
const aliases={nodes:[{id:'a',aka:['group','groupe']}],hooks:[{q:'algebraic object',to:['a']}]};
const api=createApi({graph,audit,aliases});
const call=(method,args)=>api.call(method,args).result;
const stepIds=r=>r.steps.map(s=>s.target);
const allEndpoints=r=>{const ids=new Set(r.nodes.map(n=>n.id));for(const e of r.edges)for(const k of endpoints(e))assert(ids.has(k),'Missing endpoint '+k)};

await test('metadata and method catalog',()=>{
 assert.equal(call('meta',{}).counts.nodes,14);
 assert.equal(Object.keys(methods).length,9);
 assert.equal(toolList.length,9);
 assert(api.snapshot.audit.snapshotMatch);
});
await test('Chinese and English alias and hook search, bounded pagination',()=>{
 assert.equal(call('search',{query:'群'}).items[0].id,'a');
 assert.equal(call('search',{query:'groupe'}).items[0].id,'a');
 assert.equal(call('search',{query:'algebraic object'}).items[0].id,'a');
 assert.equal(call('search',{query:'Statement',limit:2,offset:2}).nextOffset,4);
 assert.throws(()=>call('search',{query:'\u0301'}),/searchable/);
 assert.throws(()=>call('search',{query:'group',limit:100}),/integer/);
});
await test('joint premises never fire on a single premise',()=>{
 const r=call('ignite',{seeds:['a'],goal:'c',maxFrontier:100});
 assert(!r.trace.reached);
 assert(!stepIds(r).includes('c'));
 assert.deepEqual(r.frontier.find(x=>x.edgeId==='ab-c').missing,['b']);
});
await test('joint premises, rounds, goal trace and cycles',()=>{
 const r=call('ignite',{seeds:['a','b'],goal:'e',maxRounds:8,maxNew:100,maxFrontier:100});
 assert(r.trace.reached);
 assert.deepEqual(r.trace.steps.map(x=>x.edgeId),['ab-c','c-d','d-e']);
 assert.deepEqual(r.trace.steps[0].premises,['a','b']);
 assert.equal(new Set(stepIds(r)).size,r.steps.length);
 assert(!stepIds(r).includes('a'));
 assert(!r.truncated);
});
await test('audit exclusion, no proof, skeleton, weak, definition, analogy',()=>{
 const r=call('ignite',{seeds:['a','b'],maxRounds:8,maxFrontier:100});
 for(const id of ['f','g','h','i','j','k','l','m'])assert(!stepIds(r).includes(id),id);
 assert.equal(call('edge',{id:'a-f'}).edge.audit.status,'fail');
 assert.equal(call('edge',{id:'a-g'}).edge.audit.status,'uncertain');
 assert.equal(call('edge',{id:'a-h'}).edge.audit.reason,'skeleton');
 assert.equal(call('edge',{id:'a-i'}).edge.audit.reason,'missing-proof-text');
 assert.equal(call('edge',{id:'a-j'}).edge.audit.reason,'weak-edge');
 assert.equal(call('edge',{id:'a-l'}).edge.audit.status,'not-proof');
 const e=call('ignite',{seeds:['a','b'],mode:'explore',maxRounds:8});
 assert(stepIds(e).includes('k'));
 for(const id of ['f','g','h','i','j','l','m'])assert(!stepIds(e).includes(id),id);
});
await test('both equivalence directions retain the original proof object',()=>{
 const r=call('ignite',{seeds:['e'],goal:'d'});
 assert(r.trace.reached);
 assert.equal(r.trace.steps[0].edgeId,'d-e');
 assert.equal(call('edge',{id:'d-e'}).edge.proofs.length,2);
});
await test('fingerprint invalidation and conservative historical failures',()=>{
 const g=structuredClone(graph);
 g.nodes.find(n=>n.id==='c').statement+=' changed';
 g.edges.find(e=>e.id==='a-f').proof+=' repaired but not audited';
 const a=createApi({graph:g,audit,aliases});
 assert.equal(a.call('edge',{id:'ab-c'}).result.edge.audit.status,'stale');
 assert.equal(a.call('edge',{id:'a-f'}).result.edge.audit.reason,'historical-fail');
 assert(!a.call('ignite',{seeds:['a','b'],mode:'reviewed'}).result.steps.some(x=>x.target==='c'));
 const r=a.call('ignite',{seeds:['a','b'],mode:'explore',maxRounds:8}).result;
 assert(stepIds(r).includes('c'));assert(!stepIds(r).includes('f'));
 assert(!a.snapshot.audit.snapshotMatch);
 const h=structuredClone(graph);h.meta.generated='new-build';
 assert.equal(createApi({graph:h,audit}).call('edge',{id:'ab-c'}).result.edge.audit.status,'pass');
 const noAudit=createApi({graph});
 assert.equal(noAudit.call('ignite',{seeds:['a','b']}).result.steps.length,0);
});
await test('bounded and directional traversal preserves full hyperedges without lateral traversal',()=>{
 const out=call('dependencies',{id:'a',direction:'out',depth:4,maxNodes:30,maxEdges:100});
 allEndpoints(out);
 assert(out.edges.some(e=>e.id==='ab-c'));assert(out.nodes.some(n=>n.id==='b'));
 assert(!out.edges.some(e=>e.id==='b-n'),'co-premise must not open unrelated outgoing branch');
 const back=call('dependencies',{id:'c',direction:'in',depth:1});allEndpoints(back);
 assert(back.nodes.some(n=>n.id==='a')&&back.nodes.some(n=>n.id==='b'));
 const limited=call('subgraph',{ids:['a'],depth:1,maxNodes:2,maxEdges:1});
 allEndpoints(limited);assert(limited.truncated);
 assert.equal(call('subgraph',{ids:['a','b'],depth:0}).edges.length,0);
});
await test('ignition round/step/frontier bounds',()=>{
 const r=call('ignite',{seeds:['a','b'],maxRounds:1,maxNew:1,maxFrontier:0});
 assert.equal(r.steps.length,1);assert(r.truncated);assert.equal(r.frontier.length,0);
});
await test('proposals are stable, read-only and reject invalid IDs/schema',()=>{
 const p={title:'Candidate',statement:'Statement a',proof:'Text',premises:['a','b'],newNode:{id:'new',label:'New',type:'lemma',cluster:'fixture'}};
 const first=call('proposal',p),second=call('proposal',p);
 assert.equal(first.proposalId,second.proposalId);assert(!first.persisted);
 assert.equal(first.status,'unreviewed-draft');assert.deepEqual(first.duplicateStatementIds,['a']);
 assert.throws(()=>call('node',{id:'new'}),/Unknown node/);
 assert.throws(()=>call('proposal',{...p,premises:['unknown']}),/Unknown node/);
 assert.throws(()=>call('proposal',{...p,target:'a'}),/exactly one/);
 assert.throws(()=>call('proposal',{...p,newNode:{...p.newNode,cluster:'unknown'}}),/unknown cluster/);
 assert.throws(()=>call('node',{id:'a',write:true}),/unknown argument/);
 assert.throws(()=>call('constructor',{}),/Unknown method/);
});
await test('real graph, historical audit coverage, real proof and search',()=>{
 const real=readSnapshot();
 const counts=real.call('meta',{}).result.counts;
 assert.equal(counts.edges,Object.values(real.snapshot.audit.coverage).reduce((a,b)=>a+b,0));
 assert(counts.nodes>0);
 if(real.snapshot.audit.snapshotMatch)assert.deepEqual(real.snapshot.audit.coverage,{pass:687,'not-proof':3907,fail:517,uncertain:5});
 assert(real.snapshot.audit.coverage.pass>0);
 assert.equal(real.call('search',{query:'Hahn-Banach'}).result.items[0].id,'thm.hahn-banach');
 assert.equal(real.call('edge',{id:'imp.calculus-of-fractions'}).result.edge.audit.status,'fail');
 const r=real.call('ignite',{seeds:['ax.power','ax.pair','ax.union','ax.sep'],goal:'thm.product',maxRounds:1,maxNew:100}).result;
 assert(r.trace.reached);assert.equal(r.trace.steps[0].edgeId,'imp.product');
 const no=real.call('ignite',{seeds:['ax.power','ax.pair','ax.union'],goal:'thm.product',maxRounds:1,maxNew:100}).result;
 assert(!no.trace.reached);
});
await test('HTTP transport parity and client/error/size guards',async()=>{
 const server=createHttpServer(api);
 server.listen(0,'127.0.0.1');await once(server,'listening');
 const url='http://127.0.0.1:'+server.address().port;
 const post=(method,args,headers={})=>fetch(url+'/v1/'+method,{method:'POST',headers:{'content-type':'application/json',...headers},body:JSON.stringify(args)});
 try{
  const h=await fetch(url+'/v1/health');assert.equal(h.status,200);assert.equal((await h.json()).graphSha256,api.snapshot.graphSha256);
  const r=await post('edge',{id:'ab-c'});assert.equal(r.status,200);assert.deepEqual(await r.json(),api.call('edge',{id:'ab-c'}));
  assert.equal((await post('node',{id:'missing'})).status,404);
  assert.equal((await post('node',{id:'a',extra:1})).status,400);
  assert.equal((await post('node',{id:'a'},{origin:'https://example.org'})).status,403);
  assert.equal((await post('node',{id:'a'},{'content-type':'text/plain'})).status,415);
  assert.equal((await post('node',{id:'a'.repeat(70000)})).status,413);
  const m=await fetch(url+'/v1/methods');assert.equal(Object.keys((await m.json()).methods).length,9);
 }finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve))}
});
const local=f=>fileURLToPath(new URL(f,import.meta.url));
await test('real CLI subprocess JSON parity',()=>{
 const r=spawnSync(process.execPath,[local('cli.mjs'),'edge','-'],{input:JSON.stringify({id:'imp.product'}),encoding:'utf8',timeout:30000,maxBuffer:4*1024*1024});
 assert.equal(r.status,0,r.stderr||r.error?.message);
 assert.deepEqual(JSON.parse(r.stdout),readSnapshot().call('edge',{id:'imp.product'}));
 const bad=spawnSync(process.execPath,[local('cli.mjs'),'node','-'],{input:'{"id":"missing"}',encoding:'utf8',timeout:30000});
 assert.equal(bad.status,1);assert.equal(JSON.parse(bad.stderr).error.code,'not_found');
});
await test('MCP stdio initialize, discovery, tools/call and protocol errors',()=>{
 const req=(id,method,params)=>({jsonrpc:'2.0',id,method,params});
 const input=[
  req(1,'tools/list',{}),
  req(2,'initialize',{protocolVersion:'2025-03-26',capabilities:{},clientInfo:{name:'selftest',version:'1'}}),
  {jsonrpc:'2.0',method:'notifications/initialized'},
  req(3,'tools/list',{}),
  req(4,'tools/call',{name:'mathgalaxy_edge',arguments:{id:'imp.product'}}),
  req(5,'tools/call',{name:'mathgalaxy_node',arguments:{id:'missing'}}),
  req(6,'not-a-method',{}),req(7,'ping',{})
 ].map(x=>JSON.stringify(x)).join('\n')+'\n{\n';
 const r=spawnSync(process.execPath,[local('mcp.mjs')],{input,encoding:'utf8',timeout:30000,maxBuffer:8*1024*1024});
 assert.equal(r.status,0,r.stderr||r.error?.message);
 const records=r.stdout.trim().split(/\r?\n/).map(JSON.parse);
 const byId=new Map(records.map(x=>[x.id,x]));
 assert.equal(byId.get(1).error.code,-32002);
 assert.equal(byId.get(2).result.protocolVersion,'2025-03-26');
 assert.equal(byId.get(3).result.tools.length,9);
 assert.deepEqual(JSON.parse(byId.get(4).result.content[0].text),readSnapshot().call('edge',{id:'imp.product'}));
 assert(byId.get(5).result.isError);
 assert.equal(byId.get(6).error.code,-32601);
 assert.deepEqual(byId.get(7).result,{});
 assert.equal(byId.get(null).error.code,-32700);
});
console.log('PASS '+passed+' test groups');
