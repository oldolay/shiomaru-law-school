const ChapterState={
 blank:()=>({reading:0,read:Array(6).fill(false),step:0,answers:Array(7).fill(''),reviewed:Array(7).fill(false),rubric:Array(4).fill(''),finished:false}),
 ready(s,c,i){const v=s.answers[i];return c.steps[i].options?c.steps[i].options.some((_,n)=>String(n)===v):typeof v==='string'&&v.trim().length>0},
 complete(s,c){return s.reviewed.every((v,i)=>v&&this.ready(s,c,i))&&s.rubric.every(v=>['yes','revisit'].includes(v))},
 normalize(raw,c){const s=this.blank();if(!raw||typeof raw!=='object')return s;for(const k of ['reading','step'])if(Number.isInteger(raw[k])&&raw[k]>=0&&raw[k]<(k==='reading'?6:7))s[k]=raw[k];s.read=s.read.map((_,i)=>raw.read?.[i]===true);s.answers=s.answers.map((_,i)=>typeof raw.answers?.[i]==='string'?raw.answers[i].slice(0,3000):'');s.reviewed=s.reviewed.map((_,i)=>raw.reviewed?.[i]===true&&this.ready(s,c,i));s.rubric=s.rubric.map((_,i)=>['yes','revisit'].includes(raw.rubric?.[i])?raw.rubric[i]:'');s.finished=raw.finished===true&&this.complete(s,c);return s},
 invalidate(s,i){s.reviewed[i]=false;s.finished=false;s.rubric.fill('')}
};
if(typeof module!=='undefined')module.exports=ChapterState;
