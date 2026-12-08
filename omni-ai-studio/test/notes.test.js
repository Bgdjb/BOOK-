'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {createNoteRecord,searchNotes}=require('../notes');
test('note creation validates title and content and returns timestamps',()=>{
 const note=createNoteRecord({title:' Algebra ',content:'Lesson 1'},123,'n1');
 assert.deepEqual(note,{id:'n1',title:'Algebra',content:'Lesson 1',createdAt:123,updatedAt:123});
 assert.throws(()=>createNoteRecord({title:'',content:'text'}),/العنوان/);
 assert.throws(()=>createNoteRecord({title:'Title',content:'  '}),/المحتوى/);
});
test('note search matches title and body and sorts by latest update',()=>{
 const items=[{id:'a',title:'Physics',content:'motion',updatedAt:1},{id:'b',title:'Math',content:'physics formulas',updatedAt:2}];
 assert.deepEqual(searchNotes(items,'physics').map(x=>x.id),['b','a']);
 assert.deepEqual(searchNotes(items,'').map(x=>x.id),['b','a']);
});
