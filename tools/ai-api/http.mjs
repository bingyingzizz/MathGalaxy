// Local HTTP transport, no filesystem writes and no automatic exposure to the network.
import http from 'node:http';
import {pathToFileURL} from 'node:url';
import {readSnapshot,API_VERSION} from './core.mjs';
import {methods,errorBody} from './protocol.mjs';
const MAX_BODY=64*1024;
const statusFor={invalid_arguments:400,invalid_json:400,not_found:404,method_not_found:404,internal_error:500};
export function createHttpServer(api){
 return http.createServer({requestTimeout:15000,headersTimeout:10000,maxHeaderSize:8192},async(req,res)=>{
  const send=(status,body)=>{if(res.writableEnded)return;res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'});res.end(JSON.stringify(body))};
  try{
   // Deny browser cross-origin requests and DNS rebinding against a loopback service.
   const host=(req.headers.host||'').split(':')[0];
   if(!['127.0.0.1','localhost'].includes(host)||req.headers.origin){send(403,{error:{code:'forbidden',message:'Loopback clients only; browser origins are not enabled'}});return}
   const url=new URL(req.url,'http://127.0.0.1');
   if(req.method==='GET'&&url.pathname==='/v1/health'){send(200,{apiVersion:API_VERSION,graphSha256:api.snapshot.graphSha256,status:'ok'});return}
   if(req.method==='GET'&&url.pathname==='/v1/methods'){send(200,{apiVersion:API_VERSION,methods});return}
   if(req.method==='GET'&&url.pathname==='/v1/meta'){send(200,api.call('meta',{}));return}
   if(req.method!=='POST'||!url.pathname.startsWith('/v1/')){send(404,{error:{code:'not_found',message:'Use POST /v1/METHOD, GET /v1/meta, /v1/methods or /v1/health'}});return}
   if(!/^application\/json(?:\s*;.*)?$/i.test(req.headers['content-type']||'')){send(415,{error:{code:'unsupported_media_type',message:'Use application/json'}});return}
   if(Number(req.headers['content-length']||0)>MAX_BODY){res.setHeader('connection','close');send(413,{error:{code:'body_too_large',message:'64 KiB limit'}});req.resume();return}
   const chunks=[];let len=0;
   for await(const c of req){len+=c.length;if(len>MAX_BODY){res.setHeader('connection','close');send(413,{error:{code:'body_too_large',message:'64 KiB limit'}});return}chunks.push(c)}
   let args;try{args=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{send(400,{error:{code:'invalid_json',message:'Malformed JSON'}});return}
   send(200,api.call(url.pathname.slice(4),args));
  }catch(e){const err=errorBody(e);send(statusFor[err.code]||500,{error:err})}
 });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const port=Number(process.env.MATHGALAXY_PORT||8787);
 if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Invalid MATHGALAXY_PORT');
 const api=readSnapshot({graphPath:process.env.MATHGALAXY_GRAPH,auditPath:process.env.MATHGALAXY_AUDIT==='none'?null:process.env.MATHGALAXY_AUDIT});
 const server=createHttpServer(api);
 server.listen(port,'127.0.0.1',()=>console.error('MathGalaxy '+API_VERSION+' listening on http://127.0.0.1:'+port));
}
