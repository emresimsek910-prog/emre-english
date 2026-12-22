/* EMRE ENGLISH – original, always-open study pathway. */
(()=>{
"use strict";
const storageKey="ee_path_v1";
const routeLevels=["A1","A2","B1","B2","C1","C2"];
const groups=[[0,1],[2,3],[4]];
const examLinks={
 A1:["a1-01","a1-03","a1-05"],A2:["a2-01","a2-06","a2-03"],B1:["b1-06","b1-10","b1-07"],
 B2:["b2-06","b2-10","b2-07"],C1:["c1-01","c1-10","c1-02"],C2:["c2-01","c2-02","c2-09"]
};
const typeLabels={choose:"Doğru ifadeyi seç",meaning:"Anlamı bul",reply:"Uygun yanıtı seç",complete:"Boşluğu tamamla"};
const own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k);
const plain=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const empty=()=>({drafts:{},best:{},last:{}});
const getBank=()=>globalThis.EE_PATH_BANK||{};
function allUnits(lv,bank=getBank()){
 if(!routeLevels.includes(lv)||!Array.isArray(bank[lv]))return [];
 const levelGroups=lv==="A1"?groups.concat([[5,6],[7,8],[9],[10,11],[12,13]]):groups;
 return bank[lv].flatMap((u,i)=>{
  const lessons=levelGroups[i]??u.lessons;
  if(!Array.isArray(lessons)||!lessons.length||!lessons.every(n=>Number.isSafeInteger(n)&&n>=0))return [];
  return [{...u,index:i,lessons,exam:examLinks[lv][i]}];
 });
}
function validatePicks(picks,qs,finished=false){
 return Array.isArray(picks)&&(finished?picks.length===qs.length:picks.length<qs.length)
  &&picks.every((n,i)=>Number.isInteger(n)&&n>=0&&n<qs[i].options.length);
}
function normalize(data,bank=getBank()){
 const out=empty();
 if(!plain(data))return out;
 const drafts=plain(data.drafts)?data.drafts:{};
 const best=plain(data.best)?data.best:{};
 const last=plain(data.last)?data.last:{};
 for(const lv of routeLevels){
  const units=allUnits(lv,bank);
  for(const u of units){
   if(validatePicks(drafts[u.id],u.exercises))out.drafts[u.id]=drafts[u.id].slice();
   const score=best[u.id];
   if(Number.isInteger(score)&&score>=0&&score<=u.exercises.length)out.best[u.id]=score;
  }
  const x=last[lv];
  if(!plain(x))continue;
  if(x.kind==="lesson"&&units.some(u=>u.lessons.includes(x.index)))out.last[lv]={kind:"lesson",index:x.index};
  if(x.kind==="practice"&&units.some(u=>u.id===x.id))out.last[lv]={kind:"practice",id:x.id};
 }
 return out;
}
function merge(a,b,bank=getBank()){
 const local=normalize(a,bank),incoming=normalize(b,bank);
 const result=empty();
 for(const lv of routeLevels){
  for(const u of allUnits(lv,bank)){
   if(own(local.best,u.id)||own(incoming.best,u.id))
    result.best[u.id]=Math.max(local.best[u.id]??0,incoming.best[u.id]??0);
   const lp=local.drafts[u.id],ip=incoming.drafts[u.id];
   // Prefer more answered questions and keep the local draft when tied.
   if(lp||ip)result.drafts[u.id]=((lp?.length??0)>=(ip?.length??0)?lp||ip:ip).slice();
  }
  if(local.last[lv]||incoming.last[lv])result.last[lv]=local.last[lv]||incoming.last[lv];
 }
 return result;
}
let memory=null;
function current(){
 if(memory)return normalize(memory);
 try{return normalize(JSON.parse(localStorage.getItem(storageKey)||"null"))}catch{return empty()}
}
function persist(s){
 const next=normalize(s);
 try{localStorage.setItem(storageKey,JSON.stringify(next));memory=null;return true}
 catch{memory=next;return false}
}
function refresh(){memory=null}
function assess(lv,completed,state,bank=getBank()){
 const units=allUnits(lv,bank);
 const doneList=new Set(Array.isArray(completed)?completed:[]);
 const local=normalize(state,bank);
 const marked=units.map(u=>{
  const lessonCount=u.lessons.filter(n=>doneList.has(lv+"-"+n)).length;
  const hasScore=own(local.best,u.id);
  return {...u,lessonCount,hasScore,score:local.best[u.id],done:lessonCount===u.lessons.length&&hasScore,draft:local.drafts[u.id]?.length??0};
 });
 const localLast=local.last[lv];let next=null;
 if(localLast?.kind==="lesson"&&!doneList.has(lv+"-"+localLast.index)){
  const unit=marked.find(u=>u.lessons.includes(localLast.index));
  if(unit)next={kind:"lesson",index:localLast.index,unit};
 }
 if(localLast?.kind==="practice"){
  const unit=marked.find(u=>u.id===localLast.id);
  if(unit&&(unit.draft>0||!unit.hasScore))next={kind:"practice",unit};
 }
 if(!next){
  const unit=marked.find(u=>!u.done);
  if(unit){
   const first=unit.lessons.find(n=>!doneList.has(lv+"-"+n));
   next=first===undefined?{kind:"practice",unit}:{kind:"lesson",index:first,unit};
  }
 }
 return {units:marked,next,complete:marked.filter(x=>x.done).length,doneList};
}
function recordLesson(lv,index){
 const state=current();
 state.last[lv]={kind:"lesson",index};
 persist(state);
}
function startPractice(lv,id){
 const state=current();state.last[lv]={kind:"practice",id};persist(state);
}
function answer(lv,id,index,option,bank=getBank(),s=current()){
 const state=normalize(s,bank);
 const unit=allUnits(lv,bank).find(u=>u.id===id);
 const picks=state.drafts[id]?.slice()??[];
 if(!unit||index!==picks.length||!unit.exercises[index]?.options[option]||!Number.isInteger(option))return null;
 picks.push(option);
 const finished=picks.length===unit.exercises.length;
 const total=unit.exercises.length;
 const score=picks.reduce((n,x,i)=>n+(x===unit.exercises[i].correct?1:0),0);
 if(finished){
  delete state.drafts[id];state.best[id]=Math.max(state.best[id]??0,score);
  delete state.last[lv];
 }else{
  state.drafts[id]=picks;state.last[lv]={kind:"practice",id};
 }
 return {state,finished,score,total};
}
function has(lv){return allUnits(lv).length>0}
const text=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function getSummary(lv,completed){return assess(lv,completed,current())}
function resumeLabel(next,lessonNames){
 if(!next)return "Öğrenme yolunu aç";
 return next.kind==="lesson"?"Devam et: "+lessonNames[next.index]?.[1]:"Devam et: "+next.unit.title+" alıştırması";
}
function resume(ctx,summary=getSummary(ctx.level,ctx.completed)){
 const target=summary.next;
 if(!target){ctx.onPath();return}
 if(target.kind==="lesson")ctx.onLesson(target.index);
 else ctx.onPractice(target.unit.id);
}
function bindPath(root,ctx,summary){
 root.querySelector("#pathResume")?.addEventListener("click",()=>resume(ctx,summary));
 root.querySelectorAll("[data-path-lesson]").forEach(el=>el.addEventListener("click",()=>ctx.onLesson(Number(el.dataset.pathLesson))));
 root.querySelectorAll("[data-path-practice]").forEach(el=>el.addEventListener("click",()=>ctx.onPractice(el.dataset.pathPractice)));
 root.querySelectorAll("[data-path-exam]").forEach(el=>el.addEventListener("click",()=>ctx.onExam(el.dataset.pathExam)));
 root.querySelector("[data-path-next-level]")?.addEventListener("click",el=>ctx.onLevel(el.currentTarget.dataset.pathNextLevel));
}
function render(root,ctx,options={}){
 const summary=getSummary(ctx.level,ctx.completed),nextLv=routeLevels[routeLevels.indexOf(ctx.level)+1];
 const active=summary.next?.unit.id;
 const message=options.message||"";
 const units=summary.units.map(unit=>{
  const isNext=unit.id===active;
  const count=unit.lessons.length+1,done=unit.lessonCount+Number(unit.hasScore);
  const rows=unit.lessons.map(i=>{
   const status=summary.doneList.has(ctx.level+"-"+i)?"Tamamlandı":(summary.next?.kind==="lesson"&&summary.next.index===i)?"Sıradaki":"Açık";
   return '<li class="ee-path-step"><div><strong lang="en">'+text(ctx.lessons[i][0])+'</strong><div>'+text(ctx.lessons[i][1])+' · '+status+'</div></div><button type="button" class="secondary" data-path-lesson="'+i+'">Dersi aç</button></li>';
  }).join("");
  const practiceStatus=unit.draft?"Kaldığın yer: "+unit.draft+"/"+unit.exercises.length+" cevap":"";
  const practice=unit.hasScore?"En iyi: "+unit.score+"/"+unit.exercises.length:unit.exercises.length+" kısa soru";
  const exam=ctx.examIds.has(unit.exam)?'<button type="button" class="secondary ee-path-exam" data-path-exam="'+text(unit.exam)+'">İsteğe bağlı bölüm sınavı</button>':"";
  return '<li class="ee-path-unit" data-path-unit="'+text(unit.id)+'"><span class="ee-path-beacon'+(unit.done?" ee-path-done":"")+'" aria-hidden="true">'+(unit.done?"✓":unit.index+1)+'</span><article class="panel ee-path-panel"><div class="ee-path-unithead"><div><p class="small ee-path-overline">ÜNİTE '+(unit.index+1)+(isNext?" · ÖNERİLEN ADIM":"")+'</p><h3>'+text(unit.title)+'</h3></div><p class="ee-path-count">'+done+'/'+count+' adım</p></div><p class="ee-path-goal">'+text(unit.goal)+'</p><p class="ee-path-example"><span class="small">Örnek</span> <span lang="en">'+text(unit.example[0])+'</span> · '+text(unit.example[1])+'</p><progress max="'+count+'" value="'+done+'" aria-label="Ünite '+(unit.index+1)+' ilerlemesi"></progress><ul class="ee-path-steps">'+rows+'</ul><div class="ee-path-practice"><div><strong>Mini alıştırma</strong><div>'+practice+(practiceStatus?' · '+text(practiceStatus):"")+'</div></div><button type="button" class="secondary" data-path-practice="'+text(unit.id)+'">'+(unit.draft?"Alıştırmaya devam":unit.hasScore?"Tekrar çöz":"Alıştırmayı aç")+'</button></div>'+exam+'</article></li>';
 }).join("");
 root.innerHTML='<section class="panel ee-path-intro"><div><p class="small ee-path-overline">ÖĞRENME YOLU · '+text(ctx.level)+'</p><h2 id="pathHeading" tabindex="-1">'+text(ctx.level)+' Dersleri</h2><p class="muted">Kısa ünitelerle ilerle; dersler ve alıştırmalar her zaman açık. Bitirdiğin dersler burada otomatik görünür.</p></div><div class="ee-path-head-progress"><label for="eePathProgress">Tamamlanan ünite: '+summary.complete+'/'+summary.units.length+'</label><progress id="eePathProgress" max="'+summary.units.length+'" value="'+summary.complete+'"></progress></div>'+(summary.next?'<button id="pathResume" type="button" class="primary">'+text(resumeLabel(summary.next,ctx.lessons))+'</button>':'<p class="ee-path-milestone">Bu seviyenin öğrenme yolunu tamamladın. İçerikler tekrara açık.'+(nextLv?' <button type="button" class="secondary" data-path-next-level="'+nextLv+'">'+nextLv+' yolunu gör</button>':"")+'</p>')+'<p id="pathFlash" role="status" class="ee-path-flash">'+text(message)+'</p></section><ol class="ee-path-track">'+units+'</ol>';
 bindPath(root,ctx,summary);
 if(options.focus)root.querySelector("#pathHeading")?.focus();
}
function renderPractice(root,ctx,id){
 const unit=allUnits(ctx.level).find(u=>u.id===id);
 if(!unit){ctx.onPath();return}
 startPractice(ctx.level,id);
 let index=current().drafts[id]?.length??0;
 let applied=null;
 function bindBack(){root.querySelector("#pathBack").onclick=()=>ctx.onPath()}
 function prompt(){
  const q=unit.exercises[index],total=unit.exercises.length;
  // Display slots may vary, but persisted picks always keep their original option indices.
  const order=unit.optionOrders?.[index]??q.options.map((_,i)=>i);
  root.innerHTML='<section class="panel ee-path-question"><button id="pathBack" type="button" class="secondary">Öğrenme yoluna dön</button><p class="small ee-path-overline">'+text(ctx.level+" · "+unit.title)+' · SORU '+(index+1)+'/'+total+'</p><h2 id="pathPracticeHeading" tabindex="-1" aria-describedby="pathQuestionText">'+text(typeLabels[q.kind]||"Kısa alıştırma")+'</h2><p id="pathQuestionText">'+text(q.question)+'</p><div>'+order.map(i=>'<button type="button" class="answer" data-path-option="'+i+'">'+text(q.options[i])+'</button>').join("")+'</div><p id="pathFeedback" class="muted" role="status"></p><button id="pathNextQuestion" type="button" class="primary" hidden>'+(index+1===total?"Sonucu gör":"Sonraki soru")+'</button></section>';
  bindBack();root.querySelector("#pathPracticeHeading").focus();
  const options=[...root.querySelectorAll("[data-path-option]")];
  const next=root.querySelector("#pathNextQuestion");
  const feedback=root.querySelector("#pathFeedback");
  options.forEach(btn=>btn.onclick=()=>{
   const i=Number(btn.dataset.pathOption);
   if(applied)return;
   applied=answer(ctx.level,id,index,i);
   if(!applied)return;
   const committed=persist(applied.state);
   options.forEach(item=>{
    const j=Number(item.dataset.pathOption);
    item.setAttribute("aria-disabled","true");
    item.classList.toggle("correct",j===q.correct);
    item.classList.toggle("wrong",j===i&&j!==q.correct);
   });
   feedback.textContent=(i===q.correct?"Doğru! ":"Doğru yanıt: "+q.options[q.correct]+". ")+q.explanation+(!committed?" İlerleme bu oturumda kaldı; cihaz depolamasına yazılamadı.":"");
   next.hidden=false;
  });
  next.onclick=()=>{
   if(!applied)return;
   if(applied.finished){result();return}
   index++;applied=null;prompt();
  };
 }
 function result(){
  const prior=getSummary(ctx.level,ctx.completed).units.find(u=>u.id===id);
  root.innerHTML='<section class="panel ee-path-question"><h2 id="pathPracticeHeading" tabindex="-1">Alıştırma tamamlandı</h2><p>'+applied.score+'/'+applied.total+' doğru · En iyi: '+prior.score+'/'+applied.total+'</p><p class="muted">'+(prior.done?"Ünite hedefini tamamladın.":"Ünite hedefi için kalan derslere geçebilirsin.")+'</p><button id="pathBack" type="button" class="primary">Öğrenme yoluna dön</button></section>';
  bindBack();root.querySelector("#pathPracticeHeading").focus();
 }
 prompt();
}
const css='.ee-path-overline{letter-spacing:.07em;font-weight:750;color:#a9d8ff}.ee-path-intro{border-color:#547197;background:#1c2c45}.ee-path-head-progress{margin:1rem 0}.ee-path-intro progress,.ee-path-panel progress{display:block;width:100%;height:.65rem;margin:6px 0 12px;accent-color:#7bdcef}.ee-path-track{list-style:none;padding:0;margin:1rem 0}.ee-path-unit{display:grid;grid-template-columns:32px minmax(0,1fr);gap:9px;position:relative;margin:0 0 10px}.ee-path-unit:not(:last-child):before{content:"";position:absolute;left:15px;top:34px;bottom:-20px;border-left:2px solid #4c6284}.ee-path-beacon{z-index:1;display:grid;place-items:center;margin-top:19px;width:31px;height:31px;border:1px solid #92bae8;border-radius:9px;color:#e2f2ff;background:#264166;font-weight:760}.ee-path-beacon.ee-path-done{color:#0b2638;background:#8be1ed;border-color:#8be1ed}.ee-path-panel{margin:0;min-width:0}.ee-path-unithead{display:flex;align-items:flex-start;gap:8px;justify-content:space-between}.ee-path-unithead h3{margin:.25rem 0}.ee-path-count{margin:.3rem 0;font-size:.83rem;white-space:nowrap;color:#bddcf6}.ee-path-goal{line-height:1.55}.ee-path-example{line-height:1.45;padding-left:9px;border-left:2px solid #79a9d1}.ee-path-example .small{margin-right:5px}.ee-path-steps{padding:0;margin:0;list-style:none}.ee-path-step,.ee-path-practice{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:10px 0;border-top:1px solid var(--line);line-height:1.45}.ee-path-step>div,.ee-path-practice>div{min-width:0;flex:1 1 112px}.ee-path-step>button,.ee-path-practice>button{flex:0 0 auto}.ee-path-exam{margin-top:8px}.ee-path-milestone{line-height:1.55}.ee-path-flash:empty{display:none}.ee-path-intro button:focus-visible,.ee-path-unit button:focus-visible,.ee-path-question button:focus-visible{outline:3px solid #9be2ff;outline-offset:3px}.ee-path-question [aria-disabled=true]{cursor:default}.ee-path-question [hidden]{display:none!important}@media(max-width:360px){.ee-path-unit{grid-template-columns:26px minmax(0,1fr);gap:6px}.ee-path-beacon{width:25px;height:25px}.ee-path-unit:not(:last-child):before{left:12px}.ee-path-panel{padding:12px}}';
if(typeof document!=="undefined"&&document.head){
 const style=document.createElement("style");style.textContent=css;document.head.append(style);
}
globalThis.EEPath=Object.freeze({storageKey,has,allUnits,normalize,merge,assess,current,refresh,persist,recordLesson,answer,getSummary,resumeLabel,resume,render,renderPractice});
})();
