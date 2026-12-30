const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const State=require('./dist/chapter-state.js');
const data=vm.runInNewContext(fs.readFileSync('dist/learning-data.js','utf8')+'\n'+fs.readFileSync('dist/chapters-data.js','utf8')+'\n({chapters:extendedChapters,terms:glossaryDetails,sources:chapterSources,curriculum})');
test('all seven chapters have complete content and resolvable vocabulary/source references',()=>{
 assert.equal(data.chapters.length,7);
 const names=new Set(data.terms.map(w=>w.name));assert.equal(names.size,data.terms.length);
 for(const c of data.chapters){assert.equal(c.readings.length,6);assert.equal(c.steps.length,7);assert.ok(c.caseText);for(const r of c.readings){assert.ok(r.body&&r.question&&data.sources[r.source])}for(const q of c.steps){assert.ok(q.title&&q.prompt&&q.hint&&q.explanation);if(q.options)assert.ok(q.options[q.answer])}for(const w of c.terms)assert.ok(names.has(w),w);for(const key of c.sources)assert.ok(data.sources[key])}
 for(const w of data.terms)assert.ok(names.has(w.related),w.related);
});
test('fabricated completion and invalid selected answers cannot complete any chapter',()=>{
 for(const c of data.chapters){const s=State.normalize({answers:Array(7).fill('99'),reviewed:Array(7).fill(true),rubric:Array(4).fill('yes'),finished:true,step:900},c);assert.equal(s.finished,false);assert.equal(s.step,0);assert.equal(State.complete(s,c),false)}
});
test('honest revisit completion round trips independently for each chapter',()=>{
 for(const c of data.chapters){const s=State.blank();s.answers=c.steps.map(q=>q.options?String(q.answer):'根拠と事実を比べ、追加情報を確認する。');s.reviewed.fill(true);s.rubric.fill('revisit');s.finished=true;s.read.fill(true);const restored=State.normalize(JSON.parse(JSON.stringify(s)),c);assert.ok(restored.finished);assert.ok(State.complete(restored,c));const other=State.blank();State.invalidate(restored,3);assert.equal(restored.finished,false);assert.equal(restored.reviewed[3],false);assert.deepEqual(restored.rubric,['','','','']);assert.ok(other.answers.every(v=>v===''))}
});
test('empty written responses and malformed state stay incomplete',()=>{
 const c=data.chapters[0];for(const raw of [null,42,[],{answers:{3:'   '},read:{0:'true'},rubric:['bad']}]){const s=State.normalize(raw,c);assert.equal(State.complete(s,c),false);assert.equal(s.read[0],false)}
});
