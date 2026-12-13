'use strict';
(function(root){
function calculateExpression(source){
 const s=String(source||'').replace(/\s+/g,'');if(!s||s.length>120)throw new Error('اكتب عملية قصيرة وصحيحة');
 const tokens=s.match(/(?:\d+(?:\.\d*)?|\.\d+)|[()+*/^\-]/g)||[];if(tokens.join('')!==s)throw new Error('يوجد رمز غير مسموح به');
 let i=0;const peek=()=>tokens[i],take=()=>tokens[i++];
 function primary(){if(peek()==='('){take();const v=expr();if(take()!==')')throw new Error('قوس غير مغلق');return v}const t=take();if(!t||!/^((\d+(\.\d*)?)|(\.\d+))$/.test(t))throw new Error('صيغة العملية غير صحيحة');return Number(t)}
 function power(){let a=primary();if(peek()==='^'){take();a=Math.pow(a,unary())}return a}
 function unary(){if(peek()==='+'){take();return unary()}if(peek()==='-'){take();return -unary()}return power()}
 function term(){let a=unary();while(peek()==='*'||peek()==='/'){const op=take(),b=unary();if(op==='/'&&b===0)throw new Error('لا يمكن القسمة على صفر');a=op==='*'?a*b:a/b}return a}
 function expr(){let a=term();while(peek()==='+'||peek()==='-'){const op=take(),b=term();a=op==='+'?a+b:a-b}return a}
 const result=expr();if(i!==tokens.length||!Number.isFinite(result))throw new Error('العملية غير مكتملة أو نتيجتها غير صالحة');return result
}
function analyzeText(text){const t=String(text||''),words=t.match(/[\p{L}\p{N}]+/gu)||[];return{words:words.length,characters:t.length,charactersNoSpaces:t.replace(/\s/g,'').length,lines:t?t.split(/\r?\n/).length:0,paragraphs:t.trim()?t.trim().split(/\n\s*\n/).length:0,readingMinutes:words.length?Math.ceil(words.length/200):0}}
function formatJSON(source,minify=false){const value=JSON.parse(String(source));return JSON.stringify(value,null,minify?0:2)}
const api={calculateExpression,analyzeText,formatJSON};root.OMNITools=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
