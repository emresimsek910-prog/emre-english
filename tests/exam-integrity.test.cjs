const assert=require("node:assert/strict"), fs=require("node:fs"), vm=require("node:vm");
const html=fs.readFileSync("index.html","utf8"), source=fs.readFileSync("exam-bank.js","utf8");
const state=new Map(), nodes=new Map();
const element=()=>({innerHTML:"",textContent:"",classList:{add(){},remove(){}},querySelectorAll:()=>[],focus(){this.focused=true}});
const app=vm.createContext({console,document:{getElementById(id){if(!nodes.has(id))nodes.set(id,element());return nodes.get(id);}},localStorage:{getItem:k=>state.get(k)??null,setItem:(k,v)=>state.set(k,String(v)),removeItem:k=>state.delete(k)}});
vm.runInContext(source,app);vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],app);
const compute=x=>vm.runInContext(x,app), plain=x=>JSON.parse(JSON.stringify(x));
const bank=plain(compute("EE_EXAM_BANK"));
assert.deepEqual(Object.keys(bank),["A1","A2","B1","B2","C1","C2"]);
const promptIds=new Set(), prompts=new Set();
const fold=s=>s.normalize("NFKC").replace(/\s+/g," ").trim().toLowerCase();
for(const [lv,sets] of Object.entries(bank)){
 assert.equal(sets.length,10,lv);
 const titles=new Set();
 for(let n=0;n<sets.length;n++){
  const s=sets[n];
  assert.equal(s.id,lv.toLowerCase()+"-"+String(n+1).padStart(2,"0"));
  assert.ok(typeof s.title==="string"&&s.title.trim()&&!titles.has(fold(s.title)),s.id);
  titles.add(fold(s.title));
  assert.ok(s.questions.length>=25,s.id);
  const answerCounts=[0,0,0,0];
  for(const q of s.questions){
   assert.ok(typeof q.id==="string"&&q.id.startsWith(s.id+"-")&&!promptIds.has(q.id),q.id);
   assert.ok(typeof q.q==="string"&&q.q.trim().length>=10&&!prompts.has(fold(q.q)),"Yinelenen soru: "+q.q);
   assert.ok(q.options.length===4&&q.options.every(x=>typeof x==="string"&&x.trim())&&new Set(q.options.map(fold)).size===4,q.id);
   assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length&&typeof q.why==="string"&&q.why.trim().length>=15,q.id);
   answerCounts[q.answer]++;
   prompts.add(fold(q.q));promptIds.add(q.id);
  }
  assert.ok(Math.max(...answerCounts)-Math.min(...answerCounts)<=1,s.id+" cevap yerleri");
 }
}
assert.ok(prompts.size>=1500);
compute('setLevel("A1");show("quiz")');
const body=nodes.get("content");
assert.equal((body.innerHTML.match(/ data-exam-section=/g)||[]).length,10);
assert.match(body.innerHTML,/250 soru/);
assert.doesNotMatch(body.innerHTML,/data-exam-section="a2-/);
compute('startQuiz("a1-01")');assert.match(body.innerHTML,/SORU 1\/25/);
const first=bank.A1[0].questions[0], wrong=(first.answer+1)%4;
compute(`answer(${wrong});answer(${first.answer});show("quiz")`);
assert.match(body.innerHTML,/Devam et \(1\/25\)/);
compute('startQuiz("a1-01")');assert.match(body.innerHTML,/SORU 2\/25/);
assert.equal(compute('quizRun.correct'),0);
for(const q of bank.A1[0].questions.slice(1)){compute(`answer(${q.answer});nextQuizQuestion()`);}
assert.match(body.innerHTML,/24\/25 doğru/);
assert.match(body.innerHTML,/Yanlışları incele \(1\)/);
assert.equal(state.has("ee_exam_draft_v1:a1-01"),false);
assert.equal(JSON.parse(state.get("ee_quiz_history"))[0].section,"a1-01");
assert.equal(plain(compute('buildProgressBackup()')).quizzes[0].section,"a1-01");
assert.equal(compute('validQuizRecord({level:"A1",correct:1,total:2,section:["a1-01"],id:"x",at:1})'),false);
compute('startQuiz("a1-02")');assert.match(body.innerHTML,/SORU 1\/25/);
compute('setLevel("C2");show("quiz");startQuiz("a1-01")');
assert.match(body.innerHTML,/C2 Sınavları/);
assert.equal((body.innerHTML.match(/ data-exam-section=/g)||[]).length,10);
console.log(`PASS: 6 seviye, 60 ayrı bölüm, ${prompts.size} benzersiz soru; yanıt, kaldığın yer, sonuç, yanlış inceleme ve yedek.`);
