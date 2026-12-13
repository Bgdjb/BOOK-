'use strict';
(function(root){
  function tokens(value){return (String(value||'').toLocaleLowerCase().match(/[\p{L}\p{N}]{2,}/gu)||[]).filter(t=>!['من','في','على','الى','إلى','عن','هذا','هذه','ذلك','the','and','for','with','from'].includes(t))}
  function splitChunks(content,limit=900){
    const text=String(content||'').trim();if(!text)return [];
    const parts=text.split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean),chunks=[];let current='';
    for(const part of parts){if(part.length>limit){if(current){chunks.push(current);current=''}for(let i=0;i<part.length;i+=limit)chunks.push(part.slice(i,i+limit));continue}
      if(current&&current.length+part.length+2>limit){chunks.push(current);current=part}else current=current?current+'\n\n'+part:part}
    if(current)chunks.push(current);return chunks
  }
  function retrieveNotes(notes,query,maxResults=3){
    const queryTerms=[...new Set(tokens(query))];if(!queryTerms.length)return [];
    const docs=[];for(const note of notes||[]){splitChunks(note.content).forEach((chunk,index)=>{const terms=tokens(chunk),unique=new Set(terms);let score=0;for(const term of queryTerms){const count=terms.filter(t=>t===term).length;if(count)score+=1+Math.log(count)+Math.log(1+(terms.length/Math.max(1,unique.size)))}if(score>0)docs.push({title:note.title,sourceId:note.id,chunkIndex:index+1,content:chunk,score})})}
    return docs.sort((a,b)=>b.score-a.score).slice(0,Math.max(1,Math.min(Number(maxResults)||3,8)))
  }
  const api={splitChunks,retrieveNotes};root.MEMOKnowledge=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
