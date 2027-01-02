#!/usr/bin/env node
// EMRE ENGLISH content integrity checks: npm veya bağımlılık gerektirmez.
const fs = require("node:fs");
const assert = require("node:assert/strict");
const html = fs.readFileSync("index.html", "utf8");
const progress = fs.readFileSync("PROGRESS.md", "utf8");
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script,"Uygulama JavaScript bölümü eksik");
assert.doesNotThrow(()=>new Function(script),"JavaScript sözdizimi hatası");
assert.ok(html.includes("readAloud"),"Okuma seslendirme düğmesi eksik");
assert.ok(html.includes("A1-0") && html.includes("renderDetailedLesson(id)"),"A1 ayrıntılı ders eksik");
assert.ok(html.includes("bindDetailedLesson(id)"),"Ders etkileşimleri eksik");
const levels = ["A1","A2","B1","B2","C1","C2"];
assert.ok(html.includes("const courses={"),"Ders kataloğu eksik");
assert.ok(html.includes("const readings={"),"Okuma kataloğu eksik");
assert.ok(html.includes("const grammar={"),"Gramer kataloğu eksik");
assert.ok(html.includes("function speak("),"Seslendirme bulunamadı");
assert.ok(html.includes('localStorage.setItem("ee_completed"'),"İlerleme kaydı bulunamadı");
const courses = html.split("const courses={")[1].split("\n};")[0];
const readings = html.split("const readings={")[1].split("\n};")[0];
const grammar = html.split("const grammar={")[1].split("\n};")[0];
let totalLessons=0;
for(const level of levels) {
 const section = courses.match(new RegExp('(?:^|\\n)'+level+':\\[([\\s\\S]*?)\\n\\]',"m"));
 assert.ok(section,level+" için ders bölümü eksik");
 const lessonCount = (section[1].match(/^\[/gm)||[]).length;
 assert.ok(lessonCount>=5,level+" seviye dersleri eksilmiş");
 totalLessons+=lessonCount;
 assert.ok(readings.includes(level+':{title:'),level+" okuma eksik");
 assert.ok(grammar.includes(level+':[['),level+" gramer eksik");
}
assert.ok(totalLessons>=30);
assert.ok(progress.includes("**12.000**"));
assert.ok(progress.includes("TAMAMLANMADI"));

const vm=require("node:vm");
const context=vm.createContext({localStorage:{getItem:()=>null},console});
const definitions=script.slice(0,script.indexOf("function renderDetailedLesson(id)"));
vm.runInContext(definitions,context);
const details=vm.runInContext("lessonDetails",context);
assert.ok(Object.keys(details).length>=5);
for(let i=0;i<5;i++){
 const d=details["A1-"+i];
 assert.ok(d.objective.length>20 && d.explanation.length>100 && d.grammar.length>40);
 assert.ok(d.dialogue.length>=4 && d.dialogue.every(r=>r.length===3 && r.every(Boolean)));
 assert.ok(d.vocabulary.length>=5 && d.vocabulary.every(r=>r.length===4 && r.every(Boolean)));
 assert.ok(d.practice.options[d.practice.correct] && d.practice.explanation.length>20);
}
assert.equal(new Set(Object.values(details).map(d=>d.explanation)).size,Object.keys(details).length);

const state=new Map();
function element(dataset={}){
 return {dataset,events:{},textContent:"",innerHTML:"",classList:{add(){},remove(){},toggle(){}},options:[{textContent:""},{textContent:""},{textContent:""}],focus(){this.focused=true},addEventListener(name,callback){this.events[name]=callback}};
}
const ids=new Map();
const node=id=>{if(!ids.has(id))ids.set(id,element());return ids.get(id)};
const entry=element({book:"0"});
const options=[0,1,2].map(i=>element({bookAnswer:String(i)}));
const root=node("content");
root.querySelectorAll=selector=>selector==="[data-book]"?[entry]:selector==="[data-book-answer]"||selector===".answer"?options:[];
root.querySelector=selector=>selector==="[data-book]"?entry:selector==="#readAloud"?node("readAloud"):null;
let blockedWrite=null;
function runApp(){
 const app=vm.createContext({document:{getElementById:node},localStorage:{getItem:k=>state.get(k)??null,setItem:(k,v)=>{if(k===blockedWrite)throw new Error("quota");state.set(k,String(v))},removeItem:k=>state.delete(k)},console});
 vm.runInContext(fs.readFileSync("reader.js","utf8"),app);
 vm.runInContext(script,app);
 return app;
}
let app=runApp();
const catalog=vm.runInContext("books",app);
assert.ok(catalog.length>=1);
const bookKeys=new Set(), chapterKeys=new Set(), chapterTexts=new Set();
const validId=k=>typeof k==="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(k);
for(const book of catalog){
 assert.ok(validId(book.id)&&levels.includes(book.level)&&book.title&&book.titleTr&&book.summary);
 assert.ok(!bookKeys.has(book.id));bookKeys.add(book.id);
 assert.ok(book.chapters.length>=1);
 for(const ch of book.chapters){
  assert.ok(validId(ch.id)&&ch.title&&ch.titleTr);
  const key=book.id+"/"+ch.id;
  assert.ok(!chapterKeys.has(key));chapterKeys.add(key);
  assert.ok(ch.paragraphs.length>=2&&ch.paragraphs.every(p=>p.length===2&&p.every(t=>t.trim().length>15)));
  const reading=ch.paragraphs.map(p=>p[0]).join(" ");
  assert.ok(!chapterTexts.has(reading));chapterTexts.add(reading);
  assert.ok(ch.words.length>=3&&ch.words.every(p=>p.length===2&&p.every(t=>t.trim())));
  assert.ok(ch.question.prompt&&ch.question.options.length>=2&&Number.isInteger(ch.question.answer)&&ch.question.options[ch.question.answer]&&ch.question.why);
 }
}
for(const level of levels){
 const fields=progress.split("\n").find(line=>line.startsWith("| "+level+" |"))?.split("|").map(s=>s.trim());
 assert.ok(fields,level+" ilerleme tablosunda bulunamadı");
 assert.equal(Number(fields[2]),vm.runInContext("courses["+JSON.stringify(level)+"].length",app));
 assert.equal(Number(fields[4]),catalog.filter(b=>b.level===level).length);
 assert.equal(Number(fields[6]),catalog.filter(b=>b.level===level).reduce((n,b)=>n+b.chapters.length,0));
 assert.equal(Number(fields[8]),1+vm.runInContext("EEReader.shorts.filter(x=>x.level==="+JSON.stringify(level)+").length",app));
}
const nav=html.match(/<button onclick="(show\('books'\))">/);
assert.ok(nav,"Kitaplık ana menüden açılmalı");
const showLibrary=()=>vm.runInContext(nav[1],app);
showLibrary();assert.match(root.innerHTML,/The Blue Bag/);
entry.events.click();assert.match(root.innerHTML,/At the Station/);assert.match(root.innerHTML,/Türkçe çeviriyi göster/);
assert.equal(node("bookChapterHeading").focused,true);
options[1].events.click();assert.match(node("bookFeedback").textContent,/Tekrar dene/);
options[0].events.click();assert.match(node("bookFeedback").textContent,/Doğru!/);
node("bookRead").events.click();node("bookRead").events.click();
assert.deepEqual(JSON.parse(state.get("ee_read_chapters")),["a1-blue-bag/station"]);
app=runApp();showLibrary();assert.match(root.innerHTML,/Okunan bölüm: 1\//);
entry.events.click();assert.match(root.innerHTML,/At the Desk/);
node("bookNext").events.click();assert.match(root.innerHTML,/On the Train/);
node("bookBack").events.click();assert.equal(entry.focused,true);
vm.runInContext('setLevel("A2")',app);showLibrary();
assert.doesNotMatch(root.innerHTML,/The Blue Bag/);
vm.runInContext('{ const keep=globalThis.EEReader; globalThis.EEReader=null; try{show("reading")} finally{globalThis.EEReader=keep} }',app);
assert.match(root.innerHTML,/readAloud/);
console.log("PASS: 6 seviye, "+totalLessons+" ders, "+catalog.length+" kitap, "+chapterKeys.size+" bölüm; kitaplık, soru, okuma ilerlemesi ve eski okuma çalışıyor.");

const manifest=JSON.parse(fs.readFileSync("manifest.webmanifest","utf8"));
assert.equal(manifest.display,"standalone");
assert.equal(manifest.start_url,"./");assert.equal(manifest.scope,"./");
assert.match(html,/<link rel="apple-touch-icon" href="\.\/icon-180\.png">/);
assert.match(html,/serviceWorker\.register\("\.\/sw\.js"\)/);
const sw=fs.readFileSync("sw.js","utf8");
assert.doesNotThrow(()=>new Function(sw));
for(const icon of [...manifest.icons,{src:"./icon-180.png",sizes:"180x180"}]){
 const png=fs.readFileSync(icon.src.replace(/^\.\//,""));
 assert.equal(png.subarray(1,4).toString(),"PNG");
 assert.equal(png.readUInt32BE(16)+"x"+png.readUInt32BE(20),icon.sizes);
 assert.ok(sw.includes(icon.src));
}
console.log("PASS: Ana Ekrana Ekle manifesti, üç PNG simgesi ve çevrim dışı önbellek dosyası doğrulandı.");

const bank=vm.runInContext("catalogue",app);
assert.ok(bank.length>=903);
assert.equal(new Set(bank.map(x=>x.w.toLowerCase())).size,bank.length);
assert.ok(bank.every(x=>x.w.trim()&&x.m.trim()&&x.p.trim()&&levels.includes(x.level)));
assert.ok(bank.every(x=>/^\/[^/]+\/$/.test(x.p)),"Tüm sözlük maddeleri IPA göstermeli");
assert.match(html,/1993-2015 Carnegie Mellon University/);
const quizBank=vm.runInContext("questionsByLevel",app);
const allPrompts=new Set();
for(const lv of levels){
 assert.ok(quizBank[lv].length>=3);
 for(const [prompt,options,answer,why] of quizBank[lv]){
  assert.ok(prompt&&options[answer]&&why.length>15&&!allPrompts.has(prompt));allPrompts.add(prompt);
 }
}
state.set("ee_score","7");
app=runApp();
vm.runInContext('setLevel("A1");show("quiz");startQuiz();nextQuizQuestion()',app);
assert.match(root.innerHTML,/A1 · SORU 1\/3/);
assert.doesNotMatch(root.innerHTML,/amendment|engineer|Yesterday/);
vm.runInContext('answer(1);answer(0);nextQuizQuestion();answer(1);nextQuizQuestion()',app);
assert.match(root.innerHTML,/A1 · SORU 3\/3/);
assert.equal(state.has("ee_quiz_history"),false);
vm.runInContext('answer(0);nextQuizQuestion();nextQuizQuestion()',app);
assert.match(root.innerHTML,/2\/3 doğru/);
const initialQuiz=JSON.parse(state.get("ee_quiz_history"));
assert.deepEqual(initialQuiz.map(({level,correct,total})=>({level,correct,total})),[{level:"A1",correct:2,total:3}]);
assert.ok(initialQuiz[0].id&&Number.isSafeInteger(initialQuiz[0].at));
app=runApp();
vm.runInContext('show("progress")',app);
assert.match(root.innerHTML,/Son sınav<\/span><strong>2\/3/);
assert.match(root.innerHTML,/seviyesiz\): 7/);
vm.runInContext('setLevel("C2");show("progress")',app);
assert.match(root.innerHTML,/Son sınav<\/span><strong>—/);
vm.runInContext('show("quiz");startQuiz()',app);
assert.match(root.innerHTML,/C2 · SORU 1\/3/);
assert.match(root.innerHTML,/amendment/);
console.log("PASS: "+bank.length+" benzersiz sözlük maddesi; A1–C2 sınavlar, tek cevap, deneme ve seviyeye göre kalıcı ilerleme.");

assert.equal(vm.runInContext('matchingWords("look up","B1")[0].w',app),"look up");
assert.equal(vm.runInContext('matchingWords("i cant hear you","A2")[0].w',app),"I can't hear you.");
assert.equal(vm.runInContext('matchingWords("bas agrisi","A2")[0].w',app),"headache");
assert.equal(vm.runInContext('matchingWords("look up","A2").length',app),0);
assert.equal(vm.runInContext('saveDictionaryWord("look up")',app),true);
assert.equal(vm.runInContext('saveDictionaryWord("look up")',app),false);
assert.equal(vm.runInContext('saveDictionaryWord("not a catalogue entry")',app),false);
assert.deepEqual(JSON.parse(state.get("ee_words")),[{w:"look up",m:"sözlükten veya kaynaktan bakmak"}]);
app=runApp();assert.equal(vm.runInContext('isSavedWord("  LOOK UP ")',app),true);
console.log("PASS: tam eşleşmeyi öne çıkarma, noktalama ve Türkçe arama; filtre, kişisel arşive tek kayıt ve kalıcılık.");

const rawWords=vm.runInContext("Object.values(dictionary).flat().map(row=>dictionaryKey(row[0]))",app);
assert.equal(new Set(rawWords).size,rawWords.length,"Kaynakta aynı İngilizce başlık iki kez bulunmamalı");
for(const [lv,word] of [["B2","workaround"],["C1","corroborate"],["C2","abate"]]){
 assert.equal(vm.runInContext("matchingWords("+JSON.stringify(word)+","+JSON.stringify(lv)+")[0].w",app),word);
}

for(const [w,level,pronunciation] of [
 ["increase","B1","/ɪnˈkriːs/"], ["impact","B2","/ˈɪmpækt/"], ["appropriate","B2","/əˈproʊpriət/"],
 ["abstract","C1","/ˈæbstrækt/"], ["elaborate","C1","/ɪˈlæbəreɪt/"], ["undertake","C1","/ˌʌndərˈteɪk/"],
 ["juxtapose","C2","/ˌdʒʌkstəˈpoʊz/"]
]){
 assert.equal(bank.find(row=>row.w===w&&row.level===level)?.p,pronunciation);
}
console.log("PASS: tüm sözlükte IPA, seçilen anlamla uyumlu vurgu ve kaynak/lisans notu.");

const snap=JSON.parse(JSON.stringify(vm.runInContext('buildProgressBackup()',app)));
assert.equal(snap.version,1);assert.equal(snap.format,"emre-english-progress");
const dataBefore=new Map(state);
function loadPackage(b,apply=true){
 const call="parseProgressBackup("+JSON.stringify(JSON.stringify(b))+")";
 return vm.runInContext(apply?"mergeProgressBackup("+call+")":call,app);
}
for(const bad of [
 {...snap,version:2}, {...snap,words:[{w:"invalid",m:42}]},
 {...snap,completed:["Z9-1"]},{...snap,chapters:["../not-a-chapter"]},
 {...snap,quizzes:[{level:"A1",correct:4,total:3}]},{...snap,legacyScore:-1}
]){
 assert.throws(()=>loadPackage(bad),/yedeği değil|kayıtları geçerli değil/);
 assert.deepEqual(state,dataBefore,"Geçersiz yedek yazma yapmamalı");
}
assert.throws(()=>vm.runInContext('parseProgressBackup("not JSON")',app),/geçerli JSON/);
const incoming={...snap,
 completed:["A1-0","A1-0","B1-1"],words:[{w:"LOOK UP",m:"değiştirilmemeli"},{w:"different",m:"başka"}],
 chapters:["a1-blue-bag/station","a1-blue-bag/desk"],
 quizzes:[...snap.quizzes,{level:"A1",correct:3,total:3,id:"backup-test",at:snap.quizzes[0].at+1}],
 legacyScore:9};
blockedWrite="ee_read_chapters";
assert.throws(()=>loadPackage(incoming),/Yedek saklanamadı/);
assert.deepEqual(state,dataBefore,"Yazma sorunu önceki değerleri geri yüklemeli");
blockedWrite=null;
const plain=o=>JSON.parse(JSON.stringify(o));
assert.deepEqual(plain(loadPackage(incoming)),{completed:2,words:1,chapters:1,quizzes:1});
assert.deepEqual(plain(loadPackage(incoming)),{completed:0,words:0,chapters:0,quizzes:0});
assert.deepEqual(JSON.parse(state.get("ee_words")),[{w:"look up",m:"sözlükten veya kaynaktan bakmak"},{w:"different",m:"başka"}]);
assert.deepEqual(JSON.parse(state.get("ee_read_chapters")),["a1-blue-bag/station","a1-blue-bag/desk"]);
assert.equal(JSON.parse(state.get("ee_quiz_history")).length,2);
assert.equal(state.get("ee_score"),"9");
app=runApp();assert.equal(vm.runInContext('buildProgressBackup().words.length',app),2);
assert.equal(vm.runInContext('mergeQuizBackups([{level:"A1",correct:1,total:3}],[{level:"A1",correct:1,total:3},{level:"A1",correct:1,total:3}]).length',app),2);
console.log("PASS: ilerleme yedeği doğrulaması, birleştirme, aynı dosyayı yeniden yükleme ve yazma hatasında geri alma.");

const slow=vm.runInContext('lessonDetails["A1-1"].slowPractice',app);
assert.deepEqual(plain(slow.examples),[
 ["I am ready.","Hazırım.","/aɪ æm ˈredi/"],
 ["You are ready.","Hazırsın.","/juː ɑːr ˈredi/"],
 ["Are you ready?","Hazır mısın?","/ɑːr juː ˈredi/"]
]);
assert.equal(slow.options[slow.correct],"Are you ready?");
assert.match(slow.rule,/I ile am, you ile are/);
assert.match(slow.explanation,/are, you’dan önce/);
assert.match(vm.runInContext('lessonDetails["A1-1"].dialogue[1][2]',app),/^Benim adım Ben\./);
assert.match(vm.runInContext('renderDetailedLesson("A1-1")',app),/data-slow-audio="2"/);
assert.doesNotMatch(vm.runInContext('renderDetailedLesson("A1-2")',app),/data-slow-audio/);
const cardAudio=[0,1,2].map(i=>element({slowAudio:String(i)}));
const cardChoices=[0,1,2].map(i=>Object.assign(element({slowOption:String(i)}),{pressed:null,setAttribute(k,v){if(k==="aria-pressed")this.pressed=v}}));
const cardFeedback={textContent:""};
app.practiceRoot={querySelectorAll:s=>s==="[data-slow-audio]"?cardAudio:cardChoices,querySelector:()=>cardFeedback};
vm.runInContext(`globalThis.speechSynthesis={cancel(){},speak(u){globalThis.utterance=u}};
globalThis.window={speechSynthesis};globalThis.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};
bindSlowPractice(practiceRoot,lessonDetails["A1-1"].slowPractice)`,app);
for(const [i,btn] of cardAudio.entries()){
 btn.events.click();
 assert.equal(app.utterance.text,slow.examples[i][0]);assert.equal(app.utterance.rate,.65);assert.equal(app.utterance.lang,"en-US");
}
cardChoices[0].events.click();assert.match(cardFeedback.textContent,/Bir daha dene/);assert.equal(cardChoices[0].pressed,"true");
cardChoices[1].events.click();assert.match(cardFeedback.textContent,/Doğru/);assert.equal(cardChoices[0].pressed,"false");
vm.runInContext('speak("bag")',app);assert.equal(app.utterance.rate,.88);
console.log("PASS: A1 “are” kartı, üç yavaş ses, gerekçeli soru ve sözlüğün değişmeyen hızı.");

const addedIds=Object.keys(details).filter(id=>/^A1-\d+$/.test(id)&&Number(id.slice(3))>=5);
assert.ok(addedIds.length>=9);
assert.ok(totalLessons>=39);
assert.equal(Object.keys(details).length,totalLessons);
for(const id of addedIds){
 const d=details[id];
 assert.ok(d.objective.length>30&&d.explanation.length>100&&d.grammar.length>40);
 assert.equal(d.dialogue.length,6);
 assert.equal(d.vocabulary.length,6);
 assert.ok(d.vocabulary.every(w=>w.length===5&&w.every(Boolean)&&/^\/[^/]+\/$/.test(w[4])));
 assert.equal(d.extra.length, Number(id.slice(3)) >= 52 ? 14 : 2, id + " extra question count");
 assert.ok(d.task.length>30);
 for(const q of [d.practice,...d.extra]){
  assert.equal(new Set(q.options).size,3);
  assert.ok(Number.isInteger(q.correct)&&q.options[q.correct]&&q.explanation.length>20);
 }
 assert.match(vm.runInContext("renderDetailedLesson("+JSON.stringify(id)+")",app),/IPA \(Amerikan\)/);
}
const blueDoor=catalog.find(b=>b.id==="a1-blue-door");
assert.ok(blueDoor);
assert.equal(blueDoor.targetChapters,100);
assert.ok(blueDoor.chapters.length>=8);
assert.ok(catalog.length>=8);
assert.ok(chapterKeys.size>=29);
assert.equal(blueDoor.chapters.every((ch,i)=>ch.id==="chapter-"+(i+1)),true);
assert.equal(catalog.filter(b=>b.chapters.length>=100).length,0);
for(const ch of blueDoor.chapters){
 assert.ok(ch.paragraphs.map(p=>p[0]).join(" ").split(/\s+/).length>=80);
 assert.equal(ch.words.length,5);
 assert.equal(ch.extra.length,1);
 assert.ok(ch.extra[0].options[ch.extra[0].correct]&&ch.extra[0].explanation.length>20);
}
assert.match(progress,/100 bölümlük tamamlanmış kitap: 0\/120/);
console.log("PASS: "+addedIds.length+" extended A1 lessons, "+blueDoor.chapters.length+" bilingual library chapters, existing library and true full-length book count.");

for(let i=18;i<22;i++)assert.ok(details["A1-"+i], "New lesson missing");
assert.ok(blueDoor.chapters.length>=16);
for(const id of ["chapter-13","chapter-14","chapter-15","chapter-16"])assert.ok(blueDoor.chapters.some(ch=>ch.id===id));

for(let i=22;i<26;i++)assert.ok(details["A1-"+i],"New lesson missing");
assert.ok(blueDoor.chapters.length>=20);
for(const id of ["chapter-17","chapter-18","chapter-19","chapter-20"])assert.ok(blueDoor.chapters.some(ch=>ch.id===id));

for(let i=26;i<30;i++)assert.ok(details["A1-"+i],"New lesson missing");
assert.ok(blueDoor.chapters.length>=24);
for(const id of ["chapter-21","chapter-22","chapter-23","chapter-24"])assert.ok(blueDoor.chapters.some(ch=>ch.id===id));

for(let i=30;i<32;i++)assert.ok(details["A1-"+i],"New lesson missing");
assert.ok(blueDoor.chapters.length>=26);
for(const id of ["chapter-25","chapter-26"])assert.ok(blueDoor.chapters.some(ch=>ch.id===id));

for(let i=32;i<34;i++)assert.ok(details["A1-"+i],"New lesson missing");
assert.ok(blueDoor.chapters.length>=28);
for(const id of ["chapter-27","chapter-28"])assert.ok(blueDoor.chapters.some(ch=>ch.id===id));

for(let i=34;i<36;i++)assert.ok(details["A1-"+i],"New lesson missing");
assert.ok(blueDoor.chapters.length>=30);
for(const id of ["chapter-29","chapter-30"])assert.ok(blueDoor.chapters.some(ch=>ch.id===id));
assert.equal(details["A1-34"].practice.options[details["A1-34"].practice.correct],"ones");
assert.equal(details["A1-35"].practice.options[details["A1-35"].practice.correct],"Finally");

for(let i=36;i<38;i++)assert.ok(details["A1-"+i],"New lesson missing");
assert.ok(blueDoor.chapters.length>=32);
for(const id of ["chapter-31","chapter-32"])assert.ok(blueDoor.chapters.some(ch=>ch.id===id));
assert.equal(details["A1-36"].practice.options[details["A1-36"].practice.correct],"him");
assert.equal(details["A1-37"].practice.options[details["A1-37"].practice.correct],"because");

for(let i=38;i<40;i++)assert.ok(details["A1-"+i],"New lesson missing");
assert.ok(blueDoor.chapters.length>=34);
for(const id of ["chapter-33","chapter-34"])assert.ok(blueDoor.chapters.some(ch=>ch.id===id));
assert.equal(details["A1-38"].practice.options[details["A1-38"].practice.correct],"take");
assert.equal(details["A1-39"].practice.options[details["A1-39"].practice.correct],"enough");

for(let i=40;i<42;i++)assert.ok(details["A1-"+i],"New lesson missing");
assert.ok(blueDoor.chapters.length>=36);
for(const id of ["chapter-35","chapter-36"])assert.ok(blueDoor.chapters.some(ch=>ch.id===id));
assert.equal(details["A1-40"].practice.options[details["A1-40"].practice.correct],"to");
assert.equal(details["A1-41"].practice.options[details["A1-41"].practice.correct],"through");

for(let i=42;i<44;i++)assert.ok(details["A1-"+i],"New lesson missing");
assert.ok(blueDoor.chapters.length>=38);
for(const id of ["chapter-37","chapter-38"])assert.ok(blueDoor.chapters.some(ch=>ch.id===id));
assert.equal(details["A1-42"].practice.options[details["A1-42"].practice.correct],"children's");
assert.equal(details["A1-43"].practice.options[details["A1-43"].practice.correct],"an");

for(let i=44;i<46;i++)assert.ok(details["A1-"+i],"New lesson missing");
assert.ok(blueDoor.chapters.length>=40);
for(const id of ["chapter-39","chapter-40"])assert.ok(blueDoor.chapters.some(ch=>ch.id===id));
assert.equal(details["A1-44"].practice.options[details["A1-44"].practice.correct],"cost");
assert.equal(details["A1-45"].practice.options[details["A1-45"].practice.correct],"carefully");

for(let i=46;i<48;i++)assert.ok(details["A1-"+i],"New lesson missing");
assert.ok(blueDoor.chapters.length>=42);
require("../reader.js");
for(const [id,first,last] of [
 ["chapter-41","On Monday morning","öğle vakti"],
 ["chapter-42","on a long table","dolapta"]
]){
 const chapter=blueDoor.chapters.find(ch=>ch.id===id);
 assert.ok(chapter);
 const reader=globalThis.EEReader;
 const pairs=reader.legacyBookPairs(chapter);
 assert.deepEqual(JSON.parse(JSON.stringify(pairs.map(row=>row.map(reader.decode)))),JSON.parse(JSON.stringify(chapter.paragraphs)));
 assert.deepEqual(Array.from(pairs,row=>reader.analyze(row).groups.size),[2,2]);
 assert.equal(reader.analyze(pairs[0]).groups.get("1").en[0],first);
 assert.equal(reader.analyze(pairs[1]).groups.get("2").tr[0],last);
 assert.equal([...reader.renderPairs(pairs).matchAll(/data-ee-pair=/g)].length,8);
}
assert.equal(details["A1-46"].practice.options[details["A1-46"].practice.correct],"at");
assert.equal(details["A1-47"].practice.options[details["A1-47"].practice.correct],"in");

for(let i=48;i<50;i++)assert.ok(details["A1-"+i]);
assert.ok(blueDoor.chapters.length>=44);
for(const id of ["chapter-43","chapter-44"]){
 const chapter=blueDoor.chapters.find(ch=>ch.id===id);
 assert.ok(chapter);
 const reader=globalThis.EEReader;
 const pairs=reader.legacyBookPairs(chapter);
 assert.deepEqual(JSON.parse(JSON.stringify(pairs.map(row=>row.map(reader.decode)))),JSON.parse(JSON.stringify(chapter.paragraphs)));
 assert.deepEqual(Array.from(pairs,row=>reader.analyze(row).groups.size),[2,2]);
 assert.equal([...reader.renderPairs(pairs).matchAll(/data-ee-pair=/g)].length,8);
}
assert.equal(details["A1-48"].practice.options[details["A1-48"].practice.correct],"is carrying");
assert.equal(details["A1-49"].practice.options[details["A1-49"].practice.correct],"children");

for(let i=50;i<52;i++){
 const d=details["A1-"+i];
 assert.ok(d.objective.length>20 && d.grammar.length>100 && d.dialogue.length===6);
 assert.ok(d.vocabulary.length===6 && d.vocabulary.every(v=>v.length===5 && /^\/[^/]+\/$/.test(v[4])));
 for(const x of [d.practice,...d.extra])assert.ok(x.options[x.correct]&&x.explanation);
}
assert.ok(blueDoor.chapters.length>=46);
for(const id of ["chapter-45","chapter-46"]){
 const chapter=blueDoor.chapters.find(ch=>ch.id===id);
 assert.ok(chapter && chapter.extra.length===1);
 const reader=globalThis.EEReader;
 const pairs=reader.legacyBookPairs(chapter);
 assert.deepEqual(JSON.parse(JSON.stringify(pairs.map(row=>row.map(reader.decode)))),JSON.parse(JSON.stringify(chapter.paragraphs)));
 assert.deepEqual(Array.from(pairs,row=>reader.analyze(row).groups.size),[2,2]);
 assert.equal([...reader.renderPairs(pairs).matchAll(/data-ee-pair=/g)].length,8);
}
assert.equal(details["A1-50"].practice.options[details["A1-50"].practice.correct],"got");
assert.equal(details["A1-51"].practice.options[details["A1-51"].practice.correct],"is usually");


for(let i=52;i<54;i++){
 const d=details["A1-"+i];
 assert.ok(d.objective.length>20 && d.grammar.length>100 && d.dialogue.length===6);
 assert.ok(d.vocabulary.length===6 && d.vocabulary.every(v=>v.length===5 && /^\/[^/]+\/$/.test(v[4])));
 const qs=[d.practice,...d.extra];
 assert.equal(qs.length,15);
 assert.equal(new Set(qs.map(q=>q.question)).size,15);
 for(const q of qs){assert.equal(new Set(q.options).size,3);assert.ok(q.options[q.correct]&&q.explanation.length>15);}
}
assert.ok(blueDoor.chapters.length>=48);
for(const id of ["chapter-47","chapter-48"]){
 const ch=blueDoor.chapters.find(x=>x.id===id);
 assert.ok(ch&&ch.extra.length===1);
 const reader=globalThis.EEReader, pairs=reader.legacyBookPairs(ch);
 assert.deepEqual(JSON.parse(JSON.stringify(pairs.map(row=>row.map(reader.decode)))),JSON.parse(JSON.stringify(ch.paragraphs)));
 assert.deepEqual(Array.from(pairs,row=>reader.analyze(row).groups.size),[2,2]);
 assert.equal([...reader.renderPairs(pairs).matchAll(/data-ee-pair=/g)].length,8);
}
assert.equal(details["A1-52"].practice.options[details["A1-52"].practice.correct],"These");
assert.equal(details["A1-53"].practice.options[details["A1-53"].practice.correct],"leave");

for(let i=54;i<56;i++){
 const d=details["A1-"+i], qs=[d.practice,...d.extra];
 assert.equal(qs.length,15);
 assert.equal(new Set(qs.map(q=>q.question)).size,15);
}
assert.ok(blueDoor.chapters.length>=50);
for(const id of ["chapter-49","chapter-50"]){
 const ch=blueDoor.chapters.find(x=>x.id===id);
 assert.ok(ch&&ch.extra.length===1);
 const reader=globalThis.EEReader, pairs=reader.legacyBookPairs(ch);
 assert.deepEqual(JSON.parse(JSON.stringify(pairs.map(row=>row.map(reader.decode)))),JSON.parse(JSON.stringify(ch.paragraphs)));
 assert.deepEqual(Array.from(pairs,row=>reader.analyze(row).groups.size),[2,2]);
 assert.equal([...reader.renderPairs(pairs).matchAll(/data-ee-pair=/g)].length,8);
}

for(const id of ["A1-54","A1-55"]){
 const d=details[id], qs=[d.practice,...d.extra];
 const positions=Array.from(qs,q=>q.correct);
 assert.deepEqual([0,1,2].map(p=>positions.filter(x=>x===p).length),[5,5,5]);
 assert.ok(positions.some((p,i)=>i>=3&&p!==positions[i%3]),id+" repeats three answer slots");
 for(const q of qs)assert.ok(new Set(q.options).size===3&&q.options[q.correct]&&q.explanation.length>15);
}
const contrast=details["A1-54"].extra.find(q=>q.question.startsWith("The room is small,"));
assert.match(contrast.question,/küçük ama aydınlık/);
assert.equal(contrast.options[contrast.correct],"but");

const advice=details["A1-56"], adviceQs=[advice.practice,...advice.extra];
assert.equal(adviceQs.length,15);
assert.equal(new Set(adviceQs.map(q=>q.question)).size,15);
assert.deepEqual([0,1,2].map(i=>adviceQs.filter(q=>q.correct===i).length),[5,5,5]);
const bridge=blueDoor.chapters.find(ch=>ch.id==="chapter-51");
assert.ok(bridge&&bridge.extra.length===1);
const bridgeReader=globalThis.EEReader, bridgePairs=bridgeReader.legacyBookPairs(bridge);
assert.deepEqual(JSON.parse(JSON.stringify(bridgePairs.map(row=>row.map(bridgeReader.decode)))),JSON.parse(JSON.stringify(bridge.paragraphs)));
assert.deepEqual(Array.from(bridgePairs,row=>bridgeReader.analyze(row).groups.size),[2,2]);
assert.equal([...bridgeReader.renderPairs(bridgePairs).matchAll(/data-ee-pair=/g)].length,8);

const quantities=details["A1-57"],quantityQs=[quantities.practice,...quantities.extra];
assert.equal(quantityQs.length,15);
assert.equal(new Set(quantityQs.map(q=>q.question)).size,15);
assert.deepEqual([0,1,2].map(i=>quantityQs.filter(q=>q.correct===i).length),[5,5,5]);
const newDisplay=blueDoor.chapters.find(ch=>ch.id==="chapter-52");
assert.ok(newDisplay&&newDisplay.extra.length===1);
const displayReader=globalThis.EEReader,displayPairs=displayReader.legacyBookPairs(newDisplay);
assert.deepEqual(JSON.parse(JSON.stringify(displayPairs.map(row=>row.map(displayReader.decode)))),JSON.parse(JSON.stringify(newDisplay.paragraphs)));
assert.deepEqual(Array.from(displayPairs,row=>displayReader.analyze(row).groups.size),[2,2]);
assert.equal([...displayReader.renderPairs(displayPairs).matchAll(/data-ee-pair=/g)].length,8);

const suitability=details["A1-58"],suitabilityQs=[suitability.practice,...suitability.extra];
assert.equal(suitabilityQs.length,15);
assert.equal(new Set(suitabilityQs.map(q=>q.question)).size,15);
assert.deepEqual([0,1,2].map(i=>suitabilityQs.filter(q=>q.correct===i).length),[5,5,5]);
const lowTable=blueDoor.chapters.find(ch=>ch.id==="chapter-53");
assert.ok(lowTable&&lowTable.extra.length===1);
const lowReader=globalThis.EEReader,lowPairs=lowReader.legacyBookPairs(lowTable);
assert.deepEqual(JSON.parse(JSON.stringify(lowPairs.map(row=>row.map(lowReader.decode)))),JSON.parse(JSON.stringify(lowTable.paragraphs)));
assert.deepEqual(Array.from(lowPairs,row=>lowReader.analyze(row).groups.size),[2,2]);
assert.equal([...lowReader.renderPairs(lowPairs).matchAll(/data-ee-pair=/g)].length,8);

const hobbyLesson=details["A1-59"],hobbyQs=[hobbyLesson.practice,...hobbyLesson.extra];
assert.equal(hobbyQs.length,15);
assert.equal(new Set(hobbyQs.map(q=>q.question)).size,15);
assert.deepEqual([0,1,2].map(i=>hobbyQs.filter(q=>q.correct===i).length),[5,5,5]);
assert.equal(hobbyLesson.dialogue.length,6);
assert.ok(hobbyLesson.vocabulary.every(row=>row.length===5&&row[4].startsWith("/")));
const activityChapter=blueDoor.chapters.find(ch=>ch.id==="chapter-54");
assert.ok(activityChapter&&activityChapter.extra.length===1);
const activityReader=globalThis.EEReader,activityPairs=activityReader.legacyBookPairs(activityChapter);
assert.deepEqual(JSON.parse(JSON.stringify(activityPairs.map(row=>row.map(activityReader.decode)))),JSON.parse(JSON.stringify(activityChapter.paragraphs)));
assert.deepEqual(Array.from(activityPairs,row=>activityReader.analyze(row).groups.size),[2,2]);
assert.equal([...activityReader.renderPairs(activityPairs).matchAll(/data-ee-pair=/g)].length,8);

const describeLesson=details["A1-60"],describeQs=[describeLesson.practice,...describeLesson.extra];
assert.equal(describeQs.length,15);
assert.equal(new Set(describeQs.map(q=>q.question)).size,15);
assert.deepEqual([0,1,2].map(i=>describeQs.filter(q=>q.correct===i).length),[5,5,5]);
assert.equal(describeLesson.dialogue.length,6);
assert.equal(describeLesson.vocabulary.length,6);
assert.ok(describeLesson.vocabulary.every(row=>row.length===5&&row[4].startsWith("/")));
const facesChapter=blueDoor.chapters.find(ch=>ch.id==="chapter-55");
assert.ok(facesChapter&&facesChapter.extra.length===1);
const facesReader=globalThis.EEReader,facesPairs=facesReader.legacyBookPairs(facesChapter);
assert.deepEqual(JSON.parse(JSON.stringify(facesPairs.map(row=>row.map(facesReader.decode)))),JSON.parse(JSON.stringify(facesChapter.paragraphs)));
assert.deepEqual(Array.from(facesPairs,row=>facesReader.analyze(row).groups.size),[2,2]);
assert.equal([...facesReader.renderPairs(facesPairs).matchAll(/data-ee-pair=/g)].length,8);

const objectsLesson=details["A1-61"],objectsQs=[objectsLesson.practice,...objectsLesson.extra];
assert.equal(objectsQs.length,15);
assert.equal(new Set(objectsQs.map(q=>q.question)).size,15);
assert.deepEqual([0,1,2].map(i=>objectsQs.filter(q=>q.correct===i).length),[5,5,5]);
assert.equal(objectsLesson.dialogue.length,6);
assert.equal(objectsLesson.vocabulary.length,6);
assert.ok(objectsLesson.vocabulary.every(row=>row.length===5&&/^\/[^/]+\/$/.test(row[4])));
const buttonsChapter=blueDoor.chapters.find(ch=>ch.id==="chapter-56");
assert.ok(buttonsChapter&&buttonsChapter.extra.length===1);
const buttonsReader=globalThis.EEReader,buttonsPairs=buttonsReader.legacyBookPairs(buttonsChapter);
assert.deepEqual(JSON.parse(JSON.stringify(buttonsPairs.map(row=>row.map(buttonsReader.decode)))),JSON.parse(JSON.stringify(buttonsChapter.paragraphs)));
assert.deepEqual(Array.from(buttonsPairs,row=>buttonsReader.analyze(row).groups.size),[2,2]);
assert.equal([...buttonsReader.renderPairs(buttonsPairs).matchAll(/data-ee-pair=/g)].length,8);

const clarificationLesson=details["A1-62"],clarificationQs=[clarificationLesson.practice,...clarificationLesson.extra];
assert.equal(clarificationQs.length,15);
assert.equal(new Set(clarificationQs.map(q=>q.question)).size,15);
assert.deepEqual([0,1,2].map(i=>clarificationQs.filter(q=>q.correct===i).length),[5,5,5]);
assert.equal(clarificationLesson.dialogue.length,6);
assert.equal(clarificationLesson.vocabulary.length,6);
const labelChapter=blueDoor.chapters.find(ch=>ch.id==="chapter-57");
assert.ok(labelChapter&&labelChapter.extra.length===1);
const labelReader=globalThis.EEReader,labelPairs=labelReader.legacyBookPairs(labelChapter);
assert.deepEqual(JSON.parse(JSON.stringify(labelPairs.map(row=>row.map(labelReader.decode)))),JSON.parse(JSON.stringify(labelChapter.paragraphs)));
assert.deepEqual(Array.from(labelPairs,row=>labelReader.analyze(row).groups.size),[2,2]);
assert.equal([...labelReader.renderPairs(labelPairs).matchAll(/data-ee-pair=/g)].length,8);

const offerLesson=details["A1-63"],offerQs=[offerLesson.practice,...offerLesson.extra];
assert.equal(offerQs.length,15);
assert.equal(new Set(offerQs.map(q=>q.question)).size,15);
assert.deepEqual([0,1,2].map(i=>offerQs.filter(q=>q.correct===i).length),[5,5,5]);
assert.equal(offerLesson.dialogue.length,6);
assert.equal(offerLesson.vocabulary.length,6);
assert.ok(offerLesson.vocabulary.every(row=>row.length===5&&row[4].startsWith("/")));
const safeTrip=blueDoor.chapters.find(ch=>ch.id==="chapter-58");
assert.ok(safeTrip&&safeTrip.extra.length===1);
const tripReader=globalThis.EEReader,tripPairs=tripReader.legacyBookPairs(safeTrip);
assert.deepEqual(JSON.parse(JSON.stringify(tripPairs.map(row=>row.map(tripReader.decode)))),JSON.parse(JSON.stringify(safeTrip.paragraphs)));
assert.deepEqual(Array.from(tripPairs,row=>tripReader.analyze(row).groups.size),[2,2]);
assert.equal([...tripReader.renderPairs(tripPairs).matchAll(/data-ee-pair=/g)].length,8);

const returnLesson=details["A1-64"],returnQs=[returnLesson.practice,...returnLesson.extra];
assert.equal(returnQs.length,15);
assert.equal(new Set(returnQs.map(q=>q.question)).size,15);
assert.deepEqual([0,1,2].map(i=>returnQs.filter(q=>q.correct===i).length),[5,5,5]);
assert.equal(returnLesson.dialogue.length,6);
assert.equal(returnLesson.vocabulary.length,6);
const lampChapter=blueDoor.chapters.find(ch=>ch.id==="chapter-59");
assert.ok(lampChapter&&lampChapter.extra.length===1);
const lampReader=globalThis.EEReader,lampPairs=lampReader.legacyBookPairs(lampChapter);
assert.deepEqual(JSON.parse(JSON.stringify(lampPairs.map(row=>row.map(lampReader.decode)))),JSON.parse(JSON.stringify(lampChapter.paragraphs)));
assert.deepEqual(Array.from(lampPairs,row=>lampReader.analyze(row).groups.size),[2,2]);
assert.equal([...lampReader.renderPairs(lampPairs).matchAll(/data-ee-pair=/g)].length,8);

const lostLesson=details["A1-65"],lostQs=[lostLesson.practice,...lostLesson.extra];
assert.equal(lostQs.length,15);
assert.equal(new Set(lostQs.map(q=>q.question)).size,15);
assert.deepEqual([0,1,2].map(i=>lostQs.filter(q=>q.correct===i).length),[5,5,5]);
assert.equal(lostLesson.dialogue.length,6);
assert.equal(lostLesson.vocabulary.length,6);
const scarfChapter=blueDoor.chapters.find(ch=>ch.id==="chapter-60");
assert.ok(scarfChapter&&scarfChapter.extra.length===1);
const scarfReader=globalThis.EEReader,scarfPairs=scarfReader.legacyBookPairs(scarfChapter);
assert.deepEqual(JSON.parse(JSON.stringify(scarfPairs.map(row=>row.map(scarfReader.decode)))),JSON.parse(JSON.stringify(scarfChapter.paragraphs)));
assert.deepEqual(Array.from(scarfPairs,row=>scarfReader.analyze(row).groups.size),[2,2]);
assert.equal([...scarfReader.renderPairs(scarfPairs).matchAll(/data-ee-pair=/g)].length,8);

const permissionLesson=details["A1-66"],permissionQs=[permissionLesson.practice,...permissionLesson.extra];
assert.equal(permissionQs.length,15);
assert.equal(new Set(permissionQs.map(q=>q.question)).size,15);
assert.deepEqual([0,1,2].map(i=>permissionQs.filter(q=>q.correct===i).length),[5,5,5]);
assert.equal(permissionLesson.dialogue.length,6);
assert.equal(permissionLesson.vocabulary.length,6);
const recordingChapter=blueDoor.chapters.find(ch=>ch.id==="chapter-61");
assert.ok(recordingChapter&&recordingChapter.extra.length===1);
const recordingReader=globalThis.EEReader,recordingPairs=recordingReader.legacyBookPairs(recordingChapter);
assert.deepEqual(JSON.parse(JSON.stringify(recordingPairs.map(row=>row.map(recordingReader.decode)))),JSON.parse(JSON.stringify(recordingChapter.paragraphs)));
assert.deepEqual(Array.from(recordingPairs,row=>recordingReader.analyze(row).groups.size),[2,2]);
assert.equal([...recordingReader.renderPairs(recordingPairs).matchAll(/data-ee-pair=/g)].length,8);
