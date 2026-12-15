// MCP stdio transport: newline-delimited JSON-RPC, no non-protocol stdout.
import readline from 'node:readline';
import {readSnapshot,API_VERSION,SEMANTICS} from './core.mjs';
import {toolList,errorBody} from './protocol.mjs';
const api=readSnapshot({graphPath:process.env.MATHGALAXY_GRAPH,auditPath:process.env.MATHGALAXY_AUDIT==='none'?null:process.env.MATHGALAXY_AUDIT});
const supported=['2025-03-26','2024-11-05'];
let initialized=false;
const send=x=>process.stdout.write(JSON.stringify(x)+'\n');
const fail=(id,code,message)=>send({jsonrpc:'2.0',id, error:{code,message}});
const ok=(id,result)=>send({jsonrpc:'2.0',id,result});
const rl=readline.createInterface({input:process.stdin,crlfDelay:Infinity,terminal:false});
rl.on('line',line=>{
 let x; if(Buffer.byteLength(line)>128*1024){fail(null,-32600,'Request too large');return}
 try{x=JSON.parse(line)}catch{fail(null,-32700,'Parse error');return}
 if(!x||Array.isArray(x)||x.jsonrpc!=='2.0'||typeof x.method!=='string'){fail(x?.id??null,-32600,'Invalid request');return}
 const id=x.id,hasId=Object.hasOwn(x,'id');
 if(!hasId)return;
 if(typeof id!=='number'&&typeof id!=='string'&&id!==null){fail(null,-32600,'Invalid request ID');return}
 if(x.method==='initialize'){
  const requested=x.params?.protocolVersion;
  if(typeof requested!=='string'){fail(id,-32602,'protocolVersion required');return}
  initialized=true;
  ok(id,{protocolVersion:supported.includes(requested)?requested:supported[0],capabilities:{tools:{listChanged:false}},serverInfo:{name:'mathgalaxy',version:API_VERSION},instructions:SEMANTICS});return
 }
 if(x.method==='ping'){ok(id,{});return}
 if(!initialized){fail(id,-32002,'Initialize first');return}
 if(x.method==='tools/list'){ok(id,{tools:toolList});return}
 if(x.method==='tools/call'){
  const name=x.params?.name;
  if(typeof name!=='string'||!toolList.some(t=>t.name===name)){fail(id,-32602,'Unknown tool');return}
  try{
   const result=api.call(name.slice('mathgalaxy_'.length),x.params?.arguments??{});
   ok(id,{content:[{type:'text',text:JSON.stringify(result)}]});
  }catch(e){ok(id,{isError:true,content:[{type:'text',text:JSON.stringify({error:errorBody(e)})}]})}
  return
 }
 fail(id,-32601,'Method not found');
});
