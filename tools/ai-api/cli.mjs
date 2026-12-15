#!/usr/bin/env node
import fs from 'node:fs';
import {readSnapshot} from './core.mjs';
import {methods,errorBody} from './protocol.mjs';
const args=process.argv.slice(2);
const options={};
while(args[0]?.startsWith('--')){
 const flag=args.shift();
 if(flag==='--help'){console.log('Usage: node tools/ai-api/cli.mjs [--graph FILE] [--audit FILE|none] METHOD [JSON | -]\nMethods: '+Object.keys(methods).join(', ')+'\nUse - to read JSON from stdin.');process.exit(0)}
 if(!['--graph','--audit'].includes(flag)||!args.length){console.error('Invalid option '+flag);process.exit(2)}
 const value=args.shift(); if(flag==='--graph')options.graphPath=value; else options.auditPath=value==='none'?null:value;
}
const [method,raw,...rest]=args;
try {
 if(!method||rest.length)throw Object.assign(new Error('Expected METHOD and optional JSON arguments; use --help'),{code:'invalid_arguments'});
 const value=raw==='-'?fs.readFileSync(0,'utf8'):raw??'{}';
 const api=readSnapshot(options);
 console.log(JSON.stringify(api.call(method,JSON.parse(value)),null,2));
}catch(e){console.error(JSON.stringify({error:e instanceof SyntaxError?{code:'invalid_json',message:e.message}:errorBody(e)}));process.exitCode=1}
