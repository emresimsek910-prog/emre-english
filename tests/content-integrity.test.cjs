#!/usr/bin/env node
// EMRE ENGLISH content integrity checks: npm veya bağımlılık gerektirmez.
const fs = require("node:fs");
const assert = require("node:assert/strict");
const html = fs.readFileSync("index.html", "utf8");
const progress = fs.readFileSync("PROGRESS.md", "utf8");
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script,"Uygulama JavaScript bölümü eksik");
assert.doesNotThrow(()=>new Function(script),"JavaScript sözdizimi hatası");
assert.ok(html.includes("quizAnswered=true"),"Sınav çift yanıt engeli eksik");
assert.ok(html.includes("quizCorrect++"),"Sınav denemesi sayacı eksik");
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
 return {dataset,events:{},textContent:"",innerHTML:"",options:[{textContent:""},{textContent:""},{textContent:""}],focus(){this.focused=true},addEventListener(name,callback){this.events[name]=callback}};
}
const ids=new Map();
const node=id=>{if(!ids.has(id))ids.set(id,element());return ids.get(id)};
const entry=element({book:"0"});
const options=[0,1,2].map(i=>element({bookAnswer:String(i)}));
const root=node("content");
root.querySelectorAll=selector=>selector==="[data-book]"?[entry]:selector==="[data-book-answer]"?options:[];
root.querySelector=selector=>selector==="[data-book]"?entry:selector==="#readAloud"?node("readAloud"):null;
function runApp(){
 const app=vm.createContext({document:{getElementById:node},localStorage:{getItem:k=>state.get(k)??null,setItem:(k,v)=>state.set(k,String(v))},console});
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
vm.runInContext('show("reading")',app);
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
