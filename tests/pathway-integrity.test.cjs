"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
require("../path-bank.js");require("../pathway.js");
const bank=globalThis.EE_PATH_BANK,model=globalThis.EEPath;
const lvls=["A1","A2","B1","B2","C1","C2"],keys=new Set(),questions=new Set();
for(const lv of lvls){
 const units=model.allUnits(lv);
 assert.equal(units.length,lv==="A1"?40:3);assert.deepEqual(units.flatMap(u=>u.lessons),Array.from({length:lv==="A1"?67:5},(_,i)=>i));
 for(const [i,u] of units.entries()){
  assert.equal(u.id,lv+"-path-"+(i+1));assert.ok(!keys.has(u.id));keys.add(u.id);
  assert.match(u.title,/\S/);assert.ok(u.goal.length>18);
  assert.ok(u.example.length===2&&u.example.every(x=>x.length>5));
  assert.equal(u.exercises.length,["A1-path-29","A1-path-30","A1-path-31","A1-path-32","A1-path-33","A1-path-34","A1-path-35","A1-path-36","A1-path-37","A1-path-38","A1-path-39","A1-path-40"].includes(u.id)?15:4);
  assert.ok(new Set(u.exercises.map(q=>q.kind)).size>=3);
  for(const q of u.exercises){
   assert.match(q.question,/\S/);assert.ok(!questions.has(q.question));questions.add(q.question);
   assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);
   assert.ok(Number.isInteger(q.correct)&&q.options[q.correct]&&q.explanation.length>15);
  }
 }
}
assert.equal(keys.size,55);assert.equal(questions.size,352);
const u=model.allUnits("A1")[0];
const legacy=["A1-0","A2-4","C2-9","A1-0"];
assert.equal(model.assess("A1",legacy,{}).units[0].lessonCount,1);
assert.equal(model.assess("A1",legacy,{}).next.index,1);
assert.equal(model.assess("A2",legacy,{}).next.index,0);
const manualA1=model.normalize({last:{A1:{kind:"lesson",index:4},A2:{kind:"practice",id:u.id}}});
assert.equal(model.assess("A1",legacy,manualA1).next.index,4);
assert.equal(manualA1.last.A2,undefined);
const dirty=model.normalize({drafts:{[u.id]:[99],bad:[0]},best:{[u.id]:99},last:{A1:{kind:"lesson",index:99}}});
assert.deepEqual(dirty,{drafts:{},best:{},last:{}});
let state=model.normalize({});
for(let i=0;i<4;i++){
 const result=model.answer("A1",u.id,i,u.exercises[i].correct,bank,state);
 state=result.state;
 assert.equal(result.finished,i===3);assert.equal(result.score,i+1);
 if(i<3){
  assert.equal(model.answer("A1",u.id,i,0,bank,state),null);
  assert.equal(model.assess("A1",legacy,state).next.kind,"practice");
  assert.equal(state.drafts[u.id].length,i+1);
 }
}
assert.equal(state.drafts[u.id],undefined);assert.equal(state.best[u.id],4);
assert.equal(model.assess("A1",["A1-0","A1-1"],state).complete,1);
assert.equal(model.assess("A1",["A1-0","A1-1"],state).next.index,2);
assert.equal(model.assess("A1",["A1-0"],state).complete,0);
const zero=model.normalize({best:{[u.id]:0}});
assert.equal(model.assess("A1",["A1-0","A1-1"],zero).complete,1);
const saved=model.merge(state,{drafts:{[u.id]:[1]},best:{[u.id]:2},last:{A1:{kind:"practice",id:u.id}}});
assert.equal(saved.best[u.id],4);assert.deepEqual(saved.drafts[u.id],[1]);
assert.deepEqual(model.merge(saved,saved),saved);
const html=fs.readFileSync("index.html","utf8");
const swSource=fs.readFileSync("sw.js","utf8");
const scriptAssets=Array.from(html.matchAll(/<script\s+src="(\.\/[^"]+)"\s*><\/script>/g),m=>m[1]);
assert.ok(scriptAssets.length>=4,"External scripts missing");
for(const name of ["path-bank.js","pathway.js","reader.js","exam-bank.js"]){
 const asset=scriptAssets.find(src=>src.split("?")[0]==="./"+name);
 assert.ok(asset,"Missing HTML script: "+name);
 assert.ok(swSource.includes(JSON.stringify(asset)),"Precache URL mismatch: "+asset);
}
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const m=new Map([["ee_completed",'["A1-0","A2-4"]'],[model.storageKey,JSON.stringify(state)]]);
const el=()=>({textContent:"",innerHTML:"",querySelector:()=>null,querySelectorAll:()=>[]});
const nodes={};
const c=vm.createContext({console,document:{getElementById:id=>(nodes[id]||=(el()))},localStorage:{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}});
for(const file of ["path-bank.js","pathway.js","reader.js","exam-bank.js"])vm.runInContext(fs.readFileSync(file,"utf8"),c);
vm.runInContext(script,c);
const run=x=>vm.runInContext(x,c);
for(const lv of lvls)assert.deepEqual(Array.from(run("EEPath.allUnits("+JSON.stringify(lv)+").flatMap(u=>u.lessons)")),Array.from({length:run("courses["+JSON.stringify(lv)+"].length")},(_,i)=>i));
const earlierDone=Array.from({length:5},(_,i)=>"A1-"+i);
assert.equal(model.assess("A1",earlierDone,{best:{"A1-path-1":4,"A1-path-2":4,"A1-path-3":4}}).next.index,5);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:13}}}).last.A1.index,13);
assert.equal(run('buildProgressBackup().path.best["A1-path-1"]'),4);
assert.equal(run('EEPath.getSummary("A1",completed).units[0].lessonCount'),1);
assert.equal(run('EEReader.books.length'),6);
assert.equal(run('Object.values(EE_EXAM_BANK).flat().map(s=>s.questions.length).reduce((a,b)=>a+b,0)'),1500);
assert.equal(run('typeof mergeProgressBackup(parseProgressBackup(JSON.stringify({...buildProgressBackup(),path:undefined})))'),"object");
assert.equal(run('EEPath.current().best["A1-path-1"]'),4,"Legacy import cannot erase pathway history");
run('mergeProgressBackup(parseProgressBackup(JSON.stringify({...buildProgressBackup(),path:{best:{"A2-path-1":3}}})))');
assert.equal(run('EEPath.current().best["A2-path-1"]'),3);assert.equal(run('EEPath.current().best["A1-path-1"]'),4);
assert.throws(()=>run('parseProgressBackup(JSON.stringify({...buildProgressBackup(),path:[]}))'),/öğrenme yolu/);
console.log("PASS: 55 units, 352 unique mini-practice questions, old lesson progression, level/resume, completion, safe backup merge and 1500 exam questions.");

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-10").lessons,[16,17]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:17}}}).last.A1.index,17);
assert.equal(model.assess("A1",Array.from({length:14},(_,i)=>"A1-"+i),{best:Object.fromEntries(Array.from({length:8},(_,i)=>["A1-path-"+(i+1),4]))}).next.index,14);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-12").lessons,[20,21]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:21}}}).last.A1.index,21);
assert.equal(model.assess("A1",Array.from({length:18},(_,i)=>"A1-"+i),{best:Object.fromEntries(Array.from({length:10},(_,i)=>["A1-path-"+(i+1),4]))}).next.index,18);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-14").lessons,[24,25]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:25}}}).last.A1.index,25);
assert.equal(model.assess("A1",Array.from({length:22},(_,i)=>"A1-"+i),{best:Object.fromEntries(Array.from({length:12},(_,i)=>["A1-path-"+(i+1),4]))}).next.index,22);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-16").lessons,[28,29]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:29}}}).last.A1.index,29);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-17").lessons,[30,31]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:31}}}).last.A1.index,31);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-18").lessons,[32,33]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:33}}}).last.A1.index,33);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-19").lessons,[34,35]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:35}}}).last.A1.index,35);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-20").lessons,[36,37]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:37}}}).last.A1.index,37);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-21").lessons,[38,39]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:39}}}).last.A1.index,39);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-22").lessons,[40,41]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:41}}}).last.A1.index,41);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-23").lessons,[42,43]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:43}}}).last.A1.index,43);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-24").lessons,[44,45]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:45}}}).last.A1.index,45);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-25").lessons,[46,47]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:47}}}).last.A1.index,47);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-26").lessons,[48,49]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:49}}}).last.A1.index,49);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-27").lessons,[50,51]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:51}}}).last.A1.index,51);

assert.deepEqual(model.allUnits("A1").find(u=>u.id==="A1-path-28").lessons,[52,53]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:53}}}).last.A1.index,53);

const newUnit=model.allUnits("A1").find(u=>u.id==="A1-path-29");
assert.deepEqual(newUnit.lessons,[54,55]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:55}}}).last.A1.index,55);
let newState=model.normalize({});
for(let i=0;i<15;i++){
 const result=model.answer("A1",newUnit.id,i,newUnit.exercises[i].correct,bank,newState);
 assert.ok(result);newState=result.state;assert.equal(result.finished,i===14);
}
assert.equal(newState.best[newUnit.id],15);
assert.equal(model.normalize(newState).best[newUnit.id],15);

assert.equal(newUnit.optionOrders.length,15);
const shown=newUnit.optionOrders.map((order,i)=>{
 assert.deepEqual(order.slice().sort(),[0,1,2]);
 return order.indexOf(newUnit.exercises[i].correct);
});
assert.deepEqual([0,1,2].map(p=>shown.filter(x=>x===p).length),[5,5,5]);
assert.ok(shown.some((p,i)=>i>=3&&p!==shown[i%3]),"path repeats three answer slots");
assert.equal(newUnit.exercises[0].options[1],"and");
assert.deepEqual(model.normalize({drafts:{[newUnit.id]:[1,0]}}).drafts[newUnit.id],[1,0]);

const adviceUnit=model.allUnits("A1").find(u=>u.id==="A1-path-30");
assert.deepEqual(adviceUnit.lessons,[56]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:56}}}).last.A1.index,56);
let adviceState=model.normalize({});
for(let i=0;i<15;i++){const result=model.answer("A1",adviceUnit.id,i,adviceUnit.exercises[i].correct,bank,adviceState); assert.ok(result); adviceState=result.state; assert.equal(result.finished,i===14);}
assert.equal(model.normalize(adviceState).best[adviceUnit.id],15);

const quantityUnit=model.allUnits("A1").find(u=>u.id==="A1-path-31");
assert.deepEqual(quantityUnit.lessons,[57]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:57}}}).last.A1.index,57);
let quantityState=model.normalize({});
for(let i=0;i<15;i++){const result=model.answer("A1",quantityUnit.id,i,quantityUnit.exercises[i].correct,bank,quantityState);assert.ok(result);quantityState=result.state;assert.equal(result.finished,i===14);}
assert.equal(model.normalize(quantityState).best[quantityUnit.id],15);

const suitabilityUnit=model.allUnits("A1").find(u=>u.id==="A1-path-32");
assert.deepEqual(suitabilityUnit.lessons,[58]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:58}}}).last.A1.index,58);
let suitabilityState=model.normalize({});
for(let i=0;i<15;i++){const result=model.answer("A1",suitabilityUnit.id,i,suitabilityUnit.exercises[i].correct,bank,suitabilityState);assert.ok(result);suitabilityState=result.state;assert.equal(result.finished,i===14);}
assert.equal(model.normalize(suitabilityState).best[suitabilityUnit.id],15);

const hobbyUnit=model.allUnits("A1").find(u=>u.id==="A1-path-33");
assert.deepEqual(hobbyUnit.lessons,[59]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:59}}}).last.A1.index,59);
let hobbyState=model.normalize({});
for(let i=0;i<15;i++){const result=model.answer("A1",hobbyUnit.id,i,hobbyUnit.exercises[i].correct,bank,hobbyState);assert.ok(result);hobbyState=result.state;assert.equal(result.finished,i===14);}
assert.equal(model.normalize(hobbyState).best[hobbyUnit.id],15);

const describeUnit=model.allUnits("A1").find(u=>u.id==="A1-path-34");
assert.deepEqual(describeUnit.lessons,[60]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:60}}}).last.A1.index,60);
let describeState=model.normalize({});
for(let i=0;i<15;i++){const result=model.answer("A1",describeUnit.id,i,describeUnit.exercises[i].correct,bank,describeState);assert.ok(result);describeState=result.state;assert.equal(result.finished,i===14);}
assert.equal(model.normalize(describeState).best[describeUnit.id],15);

const objectsUnit=model.allUnits("A1").find(u=>u.id==="A1-path-35");
assert.deepEqual(objectsUnit.lessons,[61]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:61}}}).last.A1.index,61);
let objectsState=model.normalize({});
for(let i=0;i<15;i++){const result=model.answer("A1",objectsUnit.id,i,objectsUnit.exercises[i].correct,bank,objectsState);assert.ok(result);objectsState=result.state;assert.equal(result.finished,i===14);}
assert.equal(model.normalize(objectsState).best[objectsUnit.id],15);

const clarificationUnit=model.allUnits("A1").find(u=>u.id==="A1-path-36");
assert.deepEqual(clarificationUnit.lessons,[62]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:62}}}).last.A1.index,62);
let clarificationState=model.normalize({});
for(let i=0;i<15;i++){const result=model.answer("A1",clarificationUnit.id,i,clarificationUnit.exercises[i].correct,bank,clarificationState);assert.ok(result);clarificationState=result.state;assert.equal(result.finished,i===14);}
assert.equal(model.normalize(clarificationState).best[clarificationUnit.id],15);

const offerUnit=model.allUnits("A1").find(u=>u.id==="A1-path-37");
assert.deepEqual(offerUnit.lessons,[63]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:63}}}).last.A1.index,63);
let offerState=model.normalize({});
for(let i=0;i<15;i++){const result=model.answer("A1",offerUnit.id,i,offerUnit.exercises[i].correct,bank,offerState);assert.ok(result);offerState=result.state;assert.equal(result.finished,i===14);}
assert.equal(model.normalize(offerState).best[offerUnit.id],15);

const returnUnit=model.allUnits("A1").find(u=>u.id==="A1-path-38");
assert.deepEqual(returnUnit.lessons,[64]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:64}}}).last.A1.index,64);
let returnState=model.normalize({});
for(let i=0;i<15;i++){const result=model.answer("A1",returnUnit.id,i,returnUnit.exercises[i].correct,bank,returnState);assert.ok(result);returnState=result.state;assert.equal(result.finished,i===14);}
assert.equal(model.normalize(returnState).best[returnUnit.id],15);

const lostUnit=model.allUnits("A1").find(u=>u.id==="A1-path-39");
assert.deepEqual(lostUnit.lessons,[65]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:65}}}).last.A1.index,65);
let lostState=model.normalize({});
for(let i=0;i<15;i++){const result=model.answer("A1",lostUnit.id,i,lostUnit.exercises[i].correct,bank,lostState);assert.ok(result);lostState=result.state;assert.equal(result.finished,i===14);}
assert.equal(model.normalize(lostState).best[lostUnit.id],15);

const permissionUnit=model.allUnits("A1").find(u=>u.id==="A1-path-40");
assert.deepEqual(permissionUnit.lessons,[66]);
assert.equal(model.normalize({last:{A1:{kind:"lesson",index:66}}}).last.A1.index,66);
let permissionState=model.normalize({});
for(let i=0;i<15;i++){const result=model.answer("A1",permissionUnit.id,i,permissionUnit.exercises[i].correct,bank,permissionState);assert.ok(result);permissionState=result.state;assert.equal(result.finished,i===14);}
assert.equal(model.normalize(permissionState).best[permissionUnit.id],15);
