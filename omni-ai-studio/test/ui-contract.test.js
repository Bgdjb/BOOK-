'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
test('all static DOM ids queried by app.js exist exactly once in index.html',()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 const counts=new Map();for(const id of ids)counts.set(id,(counts.get(id)||0)+1);
 const refs=[...app.matchAll(/\$\('([^']+)'\)/g)].map(m=>m[1]);
 const missing=[...new Set(refs.filter(id=>!counts.has(id)))];
 const duplicate=[...counts].filter(([,count])=>count>1).map(([id])=>id);
 assert.deepEqual(missing,[]);
 assert.deepEqual(duplicate,[]);
});
test('service worker precaches every local JavaScript module used by the page',()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
 const scripts=[...html.matchAll(/<script src="\.\/([^"]+)"/g)].map(m=>m[1]);
 for(const script of scripts) assert.ok(sw.includes("'./"+script+"'"),script+' is missing from the offline cache');
});
