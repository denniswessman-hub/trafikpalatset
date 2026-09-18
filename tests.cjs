const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),L=require('./learning.js');
const ctx={window:{}};for(const file of ['source-data.js','storybook.js','palace-data.js'])vm.runInNewContext(fs.readFileSync(__dirname+'/'+file,'utf8'),ctx);
const {questions,rooms,cueCount}=ctx.window.PALACE,source=ctx.window.EXAM_DATA;
assert.equal(questions.length,216);assert.equal(cueCount,216);assert.equal(new Set(questions.map(q=>q.id)).size,216);
assert.equal(new Set(questions.map(q=>q.room+' / '+q.location)).size,216,'Every question needs a distinct spatial address');
for(const room of rooms){const book=ctx.window.STORYBOOK[room.id];assert.equal(book.chapters.length,3);assert.equal(book.landmarks.length,6);assert(fs.existsSync(__dirname+'/'+book.image));for(let i=0;i<6;i++){const group=questions.filter(q=>q.room===room.id&&q.landmarkIndex===i);assert(group.length>0&&group.length<=9,room.id+' stop '+i);assert.equal(new Set(group.map(q=>q.anchorIndex)).size,group.length);for(const q of group)assert(ctx.window.MEMORY_ANCHORS[q.anchorIndex]);}for(const c of book.chapters)assert(c.landmark>=0&&c.landmark<6);}
for(const q of questions){assert(rooms.some(r=>r.id===q.room));assert(q.memory.length>30);assert(q.core.length>5);assert(q.trap.length>5);assert(q.exceptionText.length>5);assert.equal(q.prompt,source.questions.find(s=>s.id===q.id).prompt);for(const im of q.images||[])assert(fs.existsSync(__dirname+'/'+im.src));for(const key of q.sources||[])assert(source.sources[key],q.id+' missing source '+key);}
const belt=questions.find(q=>q.id==='dk1-18');assert.deepEqual(Array.from(belt.correct),[1,2,4]);
const now=new Date('2026-09-18T12:00:00Z').getTime();
let r=L.rate(null,2,now);assert.equal(r.due,now+3*86400000);r=L.rate(r,2,now);assert.equal(r.due,now+7*86400000);r=L.rate(r,2,now);assert.equal(r.due,now+14*86400000);r=L.rate(r,2,now);assert.equal(r.due,now+30*86400000);
assert.equal(L.rate(r,0,now).due,now+600000);assert.equal(L.rate(r,1,now).due,now+86400000);assert.equal(L.rate(r,2,now,true).grade,1);assert.equal(L.rate(r,2,now,true).streak,0);
const qs=[{id:'new'},{id:'future'},{id:'due'},{id:'hard'}],records={future:{grade:2,due:now+1000},due:{grade:2,due:now-1},hard:{grade:0,due:now+1000}};
assert.deepEqual(L.daily(qs,records,4,now).map(q=>q.id),['hard','due','new','future']);assert.equal(new Set(L.daily(questions,{},12,now).map(q=>q.id)).size,12);
assert.deepEqual([...L.shuffle(qs,()=>.2)].sort((a,b)=>a.id.localeCompare(b.id)),[...qs].sort((a,b)=>a.id.localeCompare(b.id)));
console.log('PASS: 216 complete questions, 216 unique memory scenes, original prompts, all image/source references, multi-answer question, repetition intervals, hint handling, daily prioritization and shuffle.');
