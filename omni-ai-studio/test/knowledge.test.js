'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {splitChunks,retrieveNotes}=require('../knowledge');
test('knowledge chunker preserves all non-empty source text',()=>{
 const source='فقرة أولى عن الحركة\n\nفقرة ثانية عن الطاقة';
 assert.equal(splitChunks(source).join('\n\n'),source);
 assert.ok(splitChunks('x'.repeat(1900),900).every(x=>x.length<=900));
});
test('retrieval ranks matching note chunks and returns source metadata',()=>{
 const notes=[{id:'n1',title:'Physics',content:'قانون نيوتن يشرح القوة والحركة.\n\nالطاقة لا تفنى ولا تستحدث.'},{id:'n2',title:'History',content:'الحضارة المصرية القديمة.'}];
 const found=retrieveNotes(notes,'قانون نيوتن القوة',3);
 assert.equal(found[0].sourceId,'n1');
 assert.equal(found[0].title,'Physics');
 assert.equal(found[0].chunkIndex,1);
 assert.ok(found[0].score>0);
 assert.deepEqual(retrieveNotes(notes,'!!!'),[]);
});
