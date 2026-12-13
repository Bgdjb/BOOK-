'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {createServer}=require('../server');
test('health endpoint reports configuration without exposing secrets',async()=>{const old=process.env.FREEAPI_API_KEY,oldToken=process.env.OMNI_ACCESS_TOKEN;delete process.env.FREEAPI_API_KEY;process.env.OMNI_ACCESS_TOKEN='test-token';const server=await createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));try{const port=server.address().port;const res=await fetch('http://127.0.0.1:'+port+'/api/health',{headers:{Authorization:'Bearer test-token'}});assert.equal(res.status,200);const data=await res.json();assert.equal(data.ok,true);assert.equal(data.freeLlmConfigured,false);assert.equal(JSON.stringify(data).includes('sk-'),false)}finally{await new Promise(r=>server.close(r));if(old!==undefined)process.env.FREEAPI_API_KEY=old;if(oldToken!==undefined)process.env.OMNI_ACCESS_TOKEN=oldToken;else delete process.env.OMNI_ACCESS_TOKEN}});
test('API rejects requests without the private access token',async()=>{const old=process.env.OMNI_ACCESS_TOKEN;process.env.OMNI_ACCESS_TOKEN='test-token';const server=await createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));try{const res=await fetch('http://127.0.0.1:'+server.address().port+'/api/health');assert.equal(res.status,401)}finally{await new Promise(r=>server.close(r));if(old!==undefined)process.env.OMNI_ACCESS_TOKEN=old;else delete process.env.OMNI_ACCESS_TOKEN}});
test('unknown API route is not served as a static file',async()=>{const old=process.env.OMNI_ACCESS_TOKEN;process.env.OMNI_ACCESS_TOKEN='test-token';const server=await createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));try{const res=await fetch('http://127.0.0.1:'+server.address().port+'/api/not-real',{headers:{Authorization:'Bearer test-token'}});assert.equal(res.status,404)}finally{await new Promise(r=>server.close(r));if(old!==undefined)process.env.OMNI_ACCESS_TOKEN=old;else delete process.env.OMNI_ACCESS_TOKEN}});

test('Claude endpoint separates system prompt from conversation messages',async()=>{
 const oldToken=process.env.OMNI_ACCESS_TOKEN,oldKey=process.env.ANTHROPIC_API_KEY,oldFetch=global.fetch;
 process.env.OMNI_ACCESS_TOKEN='test-token';process.env.ANTHROPIC_API_KEY='test-anthropic-key';
 let captured;
 global.fetch=async(url,options)=>{captured={url,options,body:JSON.parse(options.body)};return new Response(JSON.stringify({content:[{type:'text',text:'ok'}]}),{status:200,headers:{'Content-Type':'application/json'}})};
 const server=await createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{
  const res=await oldFetch('http://127.0.0.1:'+server.address().port+'/api/claude',{method:'POST',headers:{Authorization:'Bearer test-token','Content-Type':'application/json'},body:JSON.stringify({model:'claude-sonnet-4-6',messages:[{role:'system',content:'system instructions'},{role:'user',content:'hello'}]})});
  assert.equal(res.status,200);assert.equal(captured.body.system,'system instructions');assert.deepEqual(captured.body.messages,[{role:'user',content:'hello'}]);assert.equal(captured.options.headers['anthropic-version'],'2023-06-01');
 }finally{await new Promise(r=>server.close(r));global.fetch=oldFetch;if(oldToken!==undefined)process.env.OMNI_ACCESS_TOKEN=oldToken;else delete process.env.OMNI_ACCESS_TOKEN;if(oldKey!==undefined)process.env.ANTHROPIC_API_KEY=oldKey;else delete process.env.ANTHROPIC_API_KEY}
});
