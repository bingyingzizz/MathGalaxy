// Public read-only GET transport. All mathematical logic remains in core.mjs.
import {API_VERSION, ApiError, SEMANTICS} from './core.mjs';
import {methods,errorBody} from './protocol.mjs';

const allowed=['meta','search','node','edge','neighbors','dependencies','subgraph','ignite'];
const catalog=Object.fromEntries(allowed.map(k=>[k,methods[k]]));
const statusFor={invalid_arguments:400,not_found:404,method_not_found:404,internal_error:500};
const bad=m=>{throw new ApiError('invalid_arguments',m)};
const json=(status,value,extra={})=>new Response(JSON.stringify(value),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','access-control-allow-origin':'*',...extra}});
function parseArgs(params,method){
 const properties=catalog[method].inputSchema.properties;
 const args=Object.create(null);
 for(const [k,v] of params){
  if(!Object.hasOwn(properties,k))bad('Unknown parameter: '+k);
  const schema=properties[k];
  if(schema.type==='array'){
   const items=v.split(',');
   if(items.some(x=>!x))bad(k+' must contain nonempty IDs');
   args[k]=[...(args[k]||[]),...items];
   if(args[k].length>schema.maxItems||new Set(args[k]).size!==args[k].length)bad(k+' exceeds list bounds or contains duplicates');
   continue;
  }
  if(Object.hasOwn(args,k))bad('Duplicate parameter: '+k);
  if(schema.type==='integer'){
   if(!/^(0|[1-9][0-9]*)$/.test(v)||!Number.isSafeInteger(Number(v)))bad(k+' must be a decimal integer');
   args[k]=Number(v);
  }else if(schema.type==='boolean'){
   if(v!=='true'&&v!=='false')bad(k+' must be true or false');
   args[k]=v==='true';
  }else args[k]=v;
 }
 return args;
}
export function createGetHandler(api){
 const sha=api.snapshot.graphSha256;
 const snapshotMatch=api.snapshot.audit.snapshotMatch;
 const decorate=value=>({...value,snapshotMatch});
 return request=>{
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{'access-control-allow-origin':'*','access-control-allow-methods':'GET, OPTIONS','access-control-max-age':'600'}});
  if(request.method!=='GET')return json(405,{error:{code:'method_not_allowed',message:'GET only'}},{allow:'GET, OPTIONS'});
  try{
   const url=new URL(request.url);
   if(url.search.length>8192)return json(414,{error:{code:'query_too_long',message:'Query exceeds 8192 characters'}});
   const m=/^\/v1\/([a-z]+)\/?$/.exec(url.pathname)?.[1];
   if(m==='health'||m==='methods'){
    if(url.searchParams.size)bad('No query parameters accepted');
    return json(200,decorate({apiVersion:API_VERSION,graphSha256:sha,...(m==='health'?{status:'ok',counts:api.call('meta').result.counts}:{methods:catalog,semantics:SEMANTICS,transport:'GET query parameters; lists comma-separated or repeated; booleans true/false'})}));
   }
   if(!m||!Object.hasOwn(catalog,m))return json(404,{error:{code:'not_found',message:'See /v1/methods'}});
   const args=parseArgs(url.searchParams,m);
   return json(200,decorate(api.call(m,args)));
  }catch(e){const error=errorBody(e);return json(statusFor[error.code]||500,{error,graphSha256:sha,snapshotMatch})}
 };
}
