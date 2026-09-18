'use strict';
(function(root){
 const DAY=86400000;
 function dayKey(now=Date.now()){const d=new Date(now);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
 function rate(previous,grade,now=Date.now(),hint=false){
   const old=previous||{}, g=hint&&grade===2?1:grade;
   const streak=g===2?(old.streak||0)+1:0;
   const days=g===0?0:g===1?1:Math.min(30,[3,7,14,30][Math.min(streak-1,3)]);
   return {grade:g,streak,attempts:(old.attempts||0)+1,due:now+(days?days*DAY:10*60000),last:now,hint};
 }
 function priority(q,records,now){const r=records[q.id];if(r?.grade===0)return 0;if(r&&r.due<=now)return 1;if(!r)return 2;if(r.grade===1)return 3;return 4;}
 function daily(questions,records,count=12,now=Date.now()){return [...questions].sort((a,b)=>priority(a,records,now)-priority(b,records,now)||(records[a.id]?.due||0)-(records[b.id]?.due||0)).slice(0,count);}
 function shuffle(values,random=Math.random){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 const api={dayKey,rate,daily,shuffle};if(typeof module!=='undefined')module.exports=api;else root.Learning=api;
})(typeof window!=='undefined'?window:globalThis);
