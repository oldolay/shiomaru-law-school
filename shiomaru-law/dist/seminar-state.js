// Shared by the browser and regression tests. Never infer mastery from text length.
const SeminarState = (() => {
 const blank=()=>({version:1,step:0,facts:['','','',''],issue:'',rule:'',application:'',opposition:'',changed:'',reason:'',transfer:'',reviewed:Array(7).fill(false),rubric:['','','',''],finished:false});
 const hasText=v=>typeof v==='string'&&v.trim().length>0;
 function ready(s,n){return [s.facts.every(v=>['fact','guess','unknown'].includes(v)),['return','punish','character'].includes(s.issue),['loan','gift','damage'].includes(s.rule),hasText(s.application),hasText(s.opposition)&&['different','same','always'].includes(s.changed),hasText(s.reason),hasText(s.transfer)][n]===true}
 const complete=s=>s.reviewed.every((v,n)=>v&&ready(s,n))&&s.rubric.every(v=>v==='yes'||v==='revisit');
 function normalize(raw){const s=blank();if(!raw||raw.version!==1)return s;s.step=Number.isInteger(raw.step)&&raw.step>=0&&raw.step<7?raw.step:0;for(const k of ['issue','rule','application','opposition','changed','reason','transfer'])if(typeof raw[k]==='string')s[k]=raw[k].slice(0,3000);if(Array.isArray(raw.facts))s.facts=s.facts.map((_,i)=>['fact','guess','unknown'].includes(raw.facts[i])?raw.facts[i]:'');if(Array.isArray(raw.rubric))s.rubric=s.rubric.map((_,i)=>['yes','revisit'].includes(raw.rubric[i])?raw.rubric[i]:'');s.reviewed=s.reviewed.map((_,i)=>raw.reviewed?.[i]===true&&ready(s,i));s.finished=raw.finished===true&&complete(s);return s}
 function invalidate(s,n){s.reviewed[n]=false;s.finished=false;s.rubric=['','','','']}
 const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 return {blank,ready,complete,normalize,invalidate,escape};
})();
if(typeof module!=='undefined')module.exports=SeminarState;
