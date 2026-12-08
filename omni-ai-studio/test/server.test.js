'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {createServer}=require('../server');
test('health endpoint reports configuration without exposing secrets',async()=>{const old=process.env.FREEAPI_API_KEY;delete process.env.FREEAPI_API_KEY;const server=await createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));try{const port=server.address().port;const res=await fetch('http://127.0.0.1:'+port+'/api/health');assert.equal(res.status,200);const data=await res.json();assert.equal(data.ok,true);assert.equal(data.freeLlmConfigured,false);assert.equal(JSON.stringify(data).includes('sk-'),false)}finally{await new Promise(r=>server.close(r));if(old!==undefined)process.env.FREEAPI_API_KEY=old}});
test('unknown API route is not served as a static file',async()=>{const server=await createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));try{const res=await fetch('http://127.0.0.1:'+server.address().port+'/api/not-real');assert.equal(res.status,404)}finally{await new Promise(r=>server.close(r))}});
