// MathGalaxy AI interface v1. Node.js built-ins only; no browser or graph writes.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const API_VERSION = '1.0.0';
export const DEFAULT_GRAPH = path.join(ROOT,'dist','graph.json');
export const DEFAULT_AUDIT = path.join(ROOT,'tools','ai-api','audit-baseline.json');
export const sha256 = x => createHash('sha256').update(x).digest('hex');
export const canonical = x => JSON.stringify(sortObject(x));
function sortObject(x) {
  if (Array.isArray(x)) return x.map(sortObject);
  if (x && typeof x==='object') return Object.fromEntries(Object.keys(x).sort().map(k=>[k,sortObject(x[k])]));
  return x;
}
export class ApiError extends Error {
  constructor(code,message){super(message);this.code=code;}
}
const bad = m=>{throw new ApiError('invalid_arguments',m)};
const missing = m=>{throw new ApiError('not_found',m)};
const check = (x,m)=>{if(!x)bad(m)};
const nonempty = x=>typeof x==='string' && x.trim().length>0;
const idPattern=/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,159}$/;
const isId=x=>typeof x==='string'&&idPattern.test(x);
const unique=xs=>[...new Set(xs)];
const cmp=(a,b)=>a<b?-1:a>b?1:0;
const norm=x=>String(x??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s+/g,' ').trim();
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const text=(x,name,max=500)=>{check(nonempty(x)&&x.length<=max,name+' must be a nonempty string of at most '+max+' characters');return x.trim()};
const integer=(x,name,min,max,def)=>{if(x===undefined)return def;check(Number.isInteger(x)&&x>=min&&x<=max,name+' must be an integer in ['+min+','+max+']');return x};
const choice=(x,name,values,def)=>{if(x===undefined)return def;check(values.includes(x),name+' must be one of '+values.join(', '));return x};
const boolean=(x,name,def=false)=>{if(x===undefined)return def;check(typeof x==='boolean',name+' must be boolean');return x};
const argsOnly=(x,keys)=>{check(obj(x),'arguments must be an object');for(const k of Object.keys(x))check(keys.includes(k),'unknown argument: '+k)};
const ident=(x,name='id')=>{check(isId(x),name+' is not a valid ID');return x};
const idList=(x,name,max=32)=>{check(Array.isArray(x)&&x.length>0&&x.length<=max,name+' must contain 1 to '+max+' IDs');return unique(x.map(v=>ident(v,name)))};
const logicKind=e=>e.kind==='implication'||e.kind==='equivalence';

export function endpoints(e) {
  switch(e.kind){
    case 'implication': return [...(e.sources||[]),e.target];
    case 'definition': return [e.definition,e.usedBy];
    case 'equivalence': case 'analogy': return [e.a,e.b];
    default: throw new Error('Unsupported edge kind: '+e.kind);
  }
}
export function edgeFingerprint(e,nodes) {
  // Conservative: include full edge and all endpoint content, except derived layout layer.
  const payload={edge:e,nodes:unique(endpoints(e)).sort(cmp).map(id=>{
    const n=nodes.get(id);if(!n)throw new Error('Missing endpoint '+id);
    const {layer,...rest}=n;return rest;
  })};
  return sha256(canonical(payload));
}
function graphIndex(graph){
  if(!obj(graph)||graph.meta?.schema!=='mathgalaxy/v1'||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw new Error('Invalid MathGalaxy graph schema');
  const map=(xs,name)=>{const m=new Map();for(const x of xs){if(!obj(x)||!isId(x.id)||m.has(x.id))throw new Error('Invalid or duplicate '+name+' ID');m.set(x.id,x)}return m};
  const nodes=map(graph.nodes,'node'),edges=map(graph.edges,'edge');
  const incident=new Map([...nodes.keys()].map(k=>[k,[]]));
  for(const e of edges.values()){
    if(e.kind==='implication'&&(!Array.isArray(e.sources)||e.sources.length===0))throw new Error('Empty implication: '+e.id);
    for(const id of unique(endpoints(e))){
      if(!nodes.has(id))throw new Error('Dangling edge '+e.id+': '+id);
      incident.get(id).push(e);
    }
  }
  for(const es of incident.values())es.sort((a,b)=>cmp(a.id,b.id));
  return {nodes,edges,incident};
}
export function loadAliases(file=path.join(ROOT,'src','data','aliases.js')){
  if(!fs.existsSync(file))return {nodes:[],hooks:[]};
  // Only the trusted repository's legacy static data is evaluated, never a client value.
  const win={MG:{}};win.window=win;
  vm.runInContext(fs.readFileSync(file,'utf8'),vm.createContext(win),{filename:'aliases.js',timeout:1000});
  return win.MG.aliases||{nodes:[],hooks:[]};
}
export function readSnapshot({graphPath=DEFAULT_GRAPH,auditPath=DEFAULT_AUDIT,aliases=loadAliases()}={}){
  const bytes=fs.readFileSync(graphPath);
  const graph=JSON.parse(bytes.toString('utf8'));
  const audit=auditPath&&fs.existsSync(auditPath)?JSON.parse(fs.readFileSync(auditPath,'utf8')):null;
  return createApi({graph,graphSha256:sha256(bytes),audit,aliases});
}
export const SEMANTICS='Graph retrieval and candidate dependency closure only. A node ID is not an instantiated mathematical fact; users/models must verify hypotheses, object binding and proofs. PASS is historical human/AI review, not formal certification.';
export function createApi({graph,graphSha256=sha256(canonical(graph)),audit=null,aliases={nodes:[],hooks:[]}}){
  const {nodes,edges,incident}=graphIndex(graph);
  if(audit!==null){
    if(audit.schema!=='mathgalaxy/edge-audit/v1'||!obj(audit.edges)||!(/^[a-f0-9]{64}$/.test(audit.graphSha256||'')))throw new Error('Invalid audit manifest');
    for(const [id,r] of Object.entries(audit.edges))if(!isId(id)||!obj(r)||!['PASS','FAIL','UNCERTAIN'].includes(r.verdict)||!/^[a-f0-9]{64}$/.test(r.fingerprint||''))throw new Error('Invalid audit record '+id);
  }
  const auditCache=new Map();
  function evidence(e){
    if(auditCache.has(e.id))return auditCache.get(e.id);
    if(!logicKind(e)){const v={status:'not-proof',eligible:false,reason:'non-logical-relation'};auditCache.set(e.id,v);return v}
    const r=audit&&Object.hasOwn(audit.edges,e.id)?audit.edges[e.id]:null;
    const matched=!!r&&r.fingerprint===edgeFingerprint(e,nodes);
    const status=!r?'unreviewed':matched?r.verdict.toLowerCase():'stale';
    const proofText=e.kind==='implication'?nonempty(e.proof):Array.isArray(e.proofs)&&e.proofs.length===2&&e.proofs.every(p=>nonempty(p.text));
    const blocked=e.strength!=='strong'?'weak-edge':e.status==='skeleton'?'skeleton':!proofText?'missing-proof-text':
      r&&r.verdict!=='PASS'?(matched?'audit-'+r.verdict.toLowerCase():'historical-'+r.verdict.toLowerCase()):null;
    const v={status,matched,eligible:!blocked&&status==='pass',explorationEligible:!blocked,
      reason:blocked||(status==='pass'?null:status),...(r?{historicalVerdict:r.verdict,failClass:r.failClass||null,severity:r.severity||null}:{}),
      ...(audit?{source:audit.source,sourceGraphSha256:audit.graphSha256}:{})};
    auditCache.set(e.id,v);return v;
  }
  const summary=n=>({id:n.id,type:n.type,label:n.label,title:n.title,label_en:n.label_en||null,title_en:n.title_en||null,cluster:n.cluster,regions:n.regions||[],layer:n.layer??null});
  const getNode=id=>{ident(id);if(!nodes.has(id))missing('Unknown node '+id);return nodes.get(id)};
  const getEdge=id=>{ident(id);if(!edges.has(id))missing('Unknown edge '+id);return edges.get(id)};
  const edgeInfo=(e,proof=false)=>{
    const {proof:p,proofs:ps,...other}=e;
    return {...other,audit:evidence(e),hasProofText:e.kind==='implication'?nonempty(p):Array.isArray(ps)&&ps.length>0,...(proof?{...(p!==undefined?{proof:p}:{}),...(ps!==undefined?{proofs:ps}:{})}:{})};
  };
  const counts={};for(const e of edges.values()){const s=evidence(e).status;counts[s]=(counts[s]||0)+1}
  const snapshot={apiVersion:API_VERSION,graphSchema:graph.meta.schema,contentVersion:graph.meta.version,graphSha256,
    generated:graph.meta.generated??null,audit:{source:audit?.source??null,graphSha256:audit?.graphSha256??null,
      snapshotMatch:!!audit&&audit.graphSha256===graphSha256,coverage:counts}};
  const aliasMap=new Map((aliases.nodes||[]).filter(r=>isId(r.id)).map(r=>[r.id,Array.isArray(r.aka)?r.aka.map(String):[]]));
  const hooks=(aliases.hooks||[]).filter(r=>nonempty(r.q)&&Array.isArray(r.to)).map(r=>({q:norm(r.q),to:r.to.filter(id=>nodes.has(id))}));
  const searchIndex=[...nodes.values()].map(n=>{
    const names=[n.label,n.title,n.label_en,n.title_en].map(norm).filter(Boolean), aka=(aliasMap.get(n.id)||[]).map(norm);
    return {n,names,aka,hay:norm([n.id,...names,...aka,n.type,n.cluster,...(n.tags||[]),n.statement,n.notes,n.statement_en,n.notes_en,n.abstract_en].join('\n'))};
  });
  function page(items,offset,limit){return {total:items.length,offset,limit,nextOffset:offset+limit<items.length?offset+limit:null,items:items.slice(offset,offset+limit)}}
  const directions=e=>e.kind==='implication'?[{from:unique(e.sources),to:e.target}]:e.kind==='equivalence'?[{from:[e.a],to:e.b},{from:[e.b],to:e.a}]:[];
  function relation(e,id){
    if(e.kind==='implication')return {incoming:e.target===id,outgoing:e.sources.includes(id)};
    if(e.kind==='definition')return {incoming:e.usedBy===id,outgoing:e.definition===id};
    return {incoming:true,outgoing:true};
  }
  function related(e,id,dir,includeNonlogic=true){
    if(!includeNonlogic&&!logicKind(e))return false;
    const r=relation(e,id);return dir==='both'||(dir==='in'?r.incoming:r.outgoing);
  }
  const edgeList=(es,proof=false)=>es.map(e=>edgeInfo(e,proof));
  function boundedGraph(seedIds,{direction,depth,maxNodes,maxEdges,logicalOnly}){
    // Display all joint premises but do not traverse sideways through contextual
    // co-premises in a directional dependency/impact query.
    const selected=new Set(seedIds),reached=new Set(seedIds),es=new Map();
    let frontier=[...seedIds],truncated=false;
    function onward(e,id){
      if(direction==='both'||e.kind==='equivalence'||e.kind==='analogy')return unique(endpoints(e)).filter(k=>k!==id);
      if(e.kind==='implication')return direction==='in'?unique(e.sources):[e.target];
      return direction==='in'?[e.definition]:[e.usedBy];
    }
    for(let d=0;d<depth&&frontier.length;d++){
      const next=[];
      for(const id of frontier){
        for(const e of incident.get(id)){
          if(!related(e,id,direction,!logicalOnly))continue;
          if(!es.has(e.id)){
            const ends=unique(endpoints(e)),unseen=ends.filter(k=>!selected.has(k));
            if(es.size>=maxEdges||selected.size+unseen.length>maxNodes){truncated=true;continue}
            es.set(e.id,e);for(const k of unseen)selected.add(k);
          }
          for(const k of onward(e,id))if(!reached.has(k)){reached.add(k);next.push(k)}
        }
      }
      frontier=next;
    }
    return {nodes:[...selected].map(k=>summary(nodes.get(k))),edges:edgeList([...es.values()]),truncated};
  }
  const handlers={
    meta(a){argsOnly(a,[]);return {snapshot,semantics:SEMANTICS,counts:{nodes:nodes.size,edges:edges.size},regions:(graph.regions||[]).map(r=>({id:r.id,name:r.name,en:r.en,nodeCount:r.nodeCount})),clusters:(graph.clusters||[]).map(c=>({id:c.id,name:c.name,en:c.en,parent:c.parent,nodeCount:c.nodeCount}))}},
    search(a){argsOnly(a,['query','limit','offset','cluster','type','region']);const q=norm(text(a.query,'query',500)),limit=integer(a.limit,'limit',1,50,10),offset=integer(a.offset,'offset',0,10000,0);
      const cluster=a.cluster===undefined?null:ident(a.cluster,'cluster'),type=a.type===undefined?null:text(a.type,'type',50),region=a.region===undefined?null:ident(a.region,'region');
      check(q.length>0,'query must contain searchable characters');const terms=q.split(/\s+/).filter(Boolean),hooked=new Set(hooks.filter(h=>h.q===q).flatMap(h=>h.to));
      const results=[];
      for(const {n,names,aka,hay} of searchIndex){
        if(cluster&&n.cluster!==cluster||type&&n.type!==type||region&&!(n.regions||[]).includes(region))continue;
        let score=0,match=null;
        if(norm(n.id)===q){score=100;match='id'}
        else if(names.includes(q)){score=95;match='name'}
        else if(aka.includes(q)){score=90;match='alias'}
        else if(hooked.has(n.id)){score=85;match='query-hook'}
        else if(names.some(s=>s.startsWith(q))){score=80;match='name-prefix'}
        else if(names.some(s=>s.includes(q))){score=70;match='name-substring'}
        else if(aka.some(s=>s.includes(q))){score=60;match='alias-substring'}
        else if(norm(n.id).includes(q)){score=55;match='id-substring'}
        else if(hay.includes(q)){score=40;match='text'}
        else if(terms.length>1&&terms.every(t=>hay.includes(t))){score=20;match='all-terms'}
        if(score)results.push({...summary(n),match,score});
      }
      results.sort((a,b)=>b.score-a.score||cmp(a.id,b.id));return {...page(results,offset,limit),ranking:'api-lexical-v1'};
    },
    node(a){argsOnly(a,['id']);const n=getNode(a.id);return {node:n,incidentEdges:incident.get(n.id).length,aliases:aliasMap.get(n.id)||[]}},
    edge(a){argsOnly(a,['id']);return {edge:edgeInfo(getEdge(a.id),true)}},
    neighbors(a){argsOnly(a,['id','direction','kind','offset','limit','includeProof']);const n=getNode(a.id),dir=choice(a.direction,'direction',['in','out','both'],'both'),kind=choice(a.kind,'kind',['all','implication','equivalence','definition','analogy'],'all'),limit=integer(a.limit,'limit',1,50,20),offset=integer(a.offset,'offset',0,10000,0),proof=boolean(a.includeProof,'includeProof');
      const es=incident.get(n.id).filter(e=>(kind==='all'||e.kind===kind)&&related(e,n.id,dir));
      const p=page(es,offset,limit);return {...p,items:p.items.map(e=>({edge:edgeInfo(e,proof),relation:relation(e,n.id),endpoints:unique(endpoints(e)).map(k=>summary(nodes.get(k)))}))};
    },
    dependencies(a){argsOnly(a,['id','direction','depth','maxNodes','maxEdges','logicalOnly']);const n=getNode(a.id);
      return boundedGraph([n.id],{direction:choice(a.direction,'direction',['in','out'],'in'),depth:integer(a.depth,'depth',1,4,1),maxNodes:integer(a.maxNodes,'maxNodes',2,200,60),maxEdges:integer(a.maxEdges,'maxEdges',1,200,60),logicalOnly:boolean(a.logicalOnly,'logicalOnly',true)});
    },
    subgraph(a){argsOnly(a,['ids','direction','depth','maxNodes','maxEdges','logicalOnly']);const ids=idList(a.ids,'ids');ids.forEach(getNode);
      return boundedGraph(ids,{direction:choice(a.direction,'direction',['in','out','both'],'both'),depth:integer(a.depth,'depth',0,4,1),maxNodes:integer(a.maxNodes,'maxNodes',ids.length,200,Math.max(ids.length,60)),maxEdges:integer(a.maxEdges,'maxEdges',1,200,60),logicalOnly:boolean(a.logicalOnly,'logicalOnly',false)});
    },
    ignite(a){argsOnly(a,['seeds','mode','maxRounds','maxNew','maxFrontier','goal']);const seeds=idList(a.seeds,'seeds');seeds.forEach(getNode);
      const mode=choice(a.mode,'mode',['reviewed','explore'],'reviewed'),maxRounds=integer(a.maxRounds,'maxRounds',1,8,3),maxNew=integer(a.maxNew,'maxNew',1,100,30),maxFrontier=integer(a.maxFrontier,'maxFrontier',0,100,20),goal=a.goal===undefined?null:getNode(a.goal).id;
      const known=new Set(seeds),steps=[],seenStep=new Map(),rules=[];
      for(const e of edges.values())if(logicKind(e))for(const r of directions(e))rules.push({...r,e});
      rules.sort((a,b)=>cmp(a.e.id,b.e.id)||cmp(a.to,b.to));
      let truncated=false,rounds=0;
      const permitted=e=>mode==='reviewed'?evidence(e).eligible:evidence(e).explorationEligible;
      for(let round=1;round<=maxRounds;round++){
        const prev=new Set(known),pending=new Map();
        for(const r of rules){
          if(prev.has(r.to)||pending.has(r.to)||!permitted(r.e)||!r.from.every(k=>prev.has(k)))continue;
          pending.set(r.to,r);
        }
        if(!pending.size)break;
        for(const [to,r] of pending){
          if(steps.length>=maxNew){truncated=true;break}
          const step={round,target:to,premises:r.from,edgeId:r.e.id,audit:evidence(r.e),direction:r.e.kind==='equivalence'?'from:'+r.from[0]:null,interpretation:'candidate graph step; verify mathematical hypotheses'};
          known.add(to);steps.push(step);seenStep.set(to,step);
        }
        rounds=round;
        if(truncated)break;
      }
      const remaining=rules.filter(r=>!known.has(r.to)&&r.from.every(k=>known.has(k))&&permitted(r.e));
      if(remaining.length)truncated=true;
      const frontier=[];
      for(const r of rules){
        if(known.has(r.to)||!r.from.some(k=>known.has(k)))continue;
        const miss=r.from.filter(k=>!known.has(k));const eligible=permitted(r.e);
        frontier.push({edgeId:r.e.id,target:r.to,required:r.from,missing:miss,eligible,audit:evidence(r.e),reason:!eligible?'audit-or-proof-blocked':miss.length?'missing-premises':'limit'});
      }
      frontier.sort((x,y)=>Number(y.eligible)-Number(x.eligible)||x.missing.length-y.missing.length||cmp(x.edgeId,y.edgeId)||cmp(x.target,y.target));
      let trace=null;
      if(goal){const visited=new Set();function visit(id){if(visited.has(id))return;visited.add(id);const s=seenStep.get(id);if(s)s.premises.forEach(visit)}if(known.has(goal))visit(goal);trace={goal,reached:known.has(goal),seedIds:seeds.filter(k=>visited.has(k)),steps:steps.filter(s=>visited.has(s.target))}}
      return {semantics:SEMANTICS,mode,seeds,rounds,steps,newNodes:steps.map(s=>summary(nodes.get(s.target))),frontierTotal:frontier.length,frontier:frontier.slice(0,maxFrontier),truncated,trace};
    },
    proposal(a){argsOnly(a,['title','statement','proof','premises','target','newNode','reason']);const title=text(a.title,'title',200),statement=text(a.statement,'statement',12000),proof=text(a.proof,'proof',24000),premises=idList(a.premises,'premises');premises.forEach(getNode);
      check((a.target!==undefined)!==(a.newNode!==undefined),'supply exactly one of target and newNode');let target=null,newNode=null;
      if(a.target!==undefined)target=getNode(a.target).id;
      else{argsOnly(a.newNode,['id','label','type','cluster']);const id=ident(a.newNode.id,'newNode.id');check(!nodes.has(id),'newNode.id already exists');const cluster=ident(a.newNode.cluster,'newNode.cluster');check((graph.clusters||[]).some(c=>c.id===cluster),'unknown cluster');newNode={id,label:text(a.newNode.label,'newNode.label',200),type:choice(a.newNode.type,'newNode.type',['theorem','lemma','proposition','corollary','example','definition','remark','concept'],undefined),cluster};check(!!newNode.type,'newNode.type is required')}
      const reason=a.reason===undefined?null:text(a.reason,'reason',2000),duplicateStatementIds=[...nodes.values()].filter(n=>norm(n.statement)===norm(statement)).map(n=>n.id);
      const draft={schema:'mathgalaxy/proposal/v1',graphSha256,title,statement,proof,premises,target,newNode,reason,duplicateStatementIds,status:'unreviewed-draft',requiresHumanOrIndependentReview:true};
      return {...draft,proposalId:sha256(canonical(draft)),persisted:false,semantics:'Draft only; no graph mutation. Duplicate check is exact normalized text only.'};
    }
  };
  return {snapshot,call(method,args={}){
    if(typeof method!=='string'||!Object.hasOwn(handlers,method))throw new ApiError('method_not_found','Unknown method: '+String(method));
    return {apiVersion:API_VERSION,graphSha256,result:handlers[method](args)};
  }};
}
