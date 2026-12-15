// Single method catalog, shared by CLI, HTTP and MCP.
const id={type:'string',pattern:'^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,159}$'};
const str=(maxLength=500)=>({type:'string',minLength:1,maxLength});
const int=(minimum,maximum,def)=>({type:'integer',minimum,maximum,default:def});
const en=(values,def)=>({type:'string',enum:values,...(def!==undefined?{default:def}:{})});
const bool=def=>({type:'boolean',default:def});
const ids={type:'array',items:id,minItems:1,maxItems:32,uniqueItems:true};
const schema=(properties={},required=[])=>({type:'object',properties,required,additionalProperties:false});
const paging={limit:int(1,50,20),offset:int(0,10000,0)};
const bound={depth:int(1,4,1),maxNodes:int(2,200,60),maxEdges:int(1,200,60),logicalOnly:bool(true)};
export const methods={
 meta:{description:'Graph version, SHA-256, audit coverage, regions and clusters.',inputSchema:schema()},
 search:{description:'Search node IDs, Chinese/English names, aliases and text. Results are retrieval candidates.',inputSchema:schema({query:str(),...paging,limit:int(1,50,10),cluster:id,type:str(50),region:id},['query'])},
 node:{description:'Read a complete mathematical node including statement, notes, translation status and references.',inputSchema:schema({id},['id'])},
 edge:{description:'Read a complete edge, all joint premises, proof text and historical audit status.',inputSchema:schema({id},['id'])},
 neighbors:{description:'List incident edges without treating definition references or analogies as implications.',inputSchema:schema({id,direction:en(['in','out','both'],'both'),kind:en(['all','implication','equivalence','definition','analogy'],'all'),...paging,includeProof:bool(false)},['id'])},
 dependencies:{description:'Bounded backward or forward dependency graph. Multi-premise edges remain intact.',inputSchema:schema({id,direction:en(['in','out'],'in'),...bound},['id'])},
 subgraph:{description:'Bounded connected graph with full hyperedges and all endpoint nodes.',inputSchema:schema({ids,direction:en(['in','out','both'],'both'),...bound,depth:int(0,4,1),maxNodes:int(1,200,60),logicalOnly:bool(false)},['ids'])},
 ignite:{description:'Candidate graph closure from supplied node IDs, with complete joint premises, audit filters, missing prerequisites and optional trace. NOT a mathematical theorem prover. Verify object binding and hypotheses yourself.',inputSchema:schema({seeds:ids,mode:en(['reviewed','explore'],'reviewed'),maxRounds:int(1,8,3),maxNew:int(1,100,30),maxFrontier:int(0,100,20),goal:id},['seeds'])},
 proposal:{description:'Validate an unreviewed mathematical proposal and produce a portable draft. No graph writes or automatic acceptance.',inputSchema:{...schema({title:str(200),statement:str(12000),proof:str(24000),premises:ids,target:id,newNode:schema({id,label:str(200),type:en(['theorem','lemma','proposition','corollary','example','definition','remark','concept']),cluster:id},['id','label','type','cluster']),reason:str(2000)},['title','statement','proof','premises']),oneOf:[{required:['target']},{required:['newNode']}]}}
};
export const toolList=Object.entries(methods).map(([name,m])=>({name:'mathgalaxy_'+name,...m}));
export const errorBody=e=>({code:e.code||'internal_error',message:e.code?e.message:'Internal server error'});
