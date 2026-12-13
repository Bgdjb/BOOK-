'use strict';
const test=require('node:test');const assert=require('node:assert/strict');
const {calculateExpression,analyzeText,formatJSON}=require('../tools');
test('calculator handles precedence, parentheses, exponents and unary minus',()=>{assert.equal(calculateExpression('(25+5)*3'),90);assert.equal(calculateExpression('2^3^2'),512);assert.equal(calculateExpression('-2^2'),-4)});
test('calculator rejects code, malformed input and division by zero',()=>{assert.throws(()=>calculateExpression('1/0'),/صفر/);assert.throws(()=>calculateExpression('process.exit()'));assert.throws(()=>calculateExpression('2+'))});
test('text analyzer counts Arabic and Latin words and paragraphs',()=>{assert.deepEqual(analyzeText('مرحبا world\n\nاختبار 123'),{words:4,characters:23,charactersNoSpaces:19,lines:3,paragraphs:2,readingMinutes:1})});
test('JSON formatter pretty-prints and minifies valid JSON',()=>{assert.equal(formatJSON('{"a":1}',false),'{\n  "a": 1\n}');assert.equal(formatJSON('{ "a" : 1 }',true),'{"a":1}');assert.throws(()=>formatJSON('{oops}'))});
