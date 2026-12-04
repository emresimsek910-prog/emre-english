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
 assert.equal(lessonCount,level==='A1'?10:5,level+" envanterini yeniden ölç ve PROGRESS.md'yi güncelle");
 totalLessons+=lessonCount;
 assert.ok(readings.includes(level+':{title:'),level+" okuma eksik");
 assert.ok(grammar.includes(level+':[['),level+" gramer eksik");
}
assert.equal(totalLessons,35);
assert.ok(progress.includes("**35**") && progress.includes("**12.000**"));
assert.ok(progress.includes("TAMAMLANMADI"));


const vm=require("node:vm");
const context=vm.createContext({localStorage:{getItem:()=>null},console});
const definitions=script.slice(0,script.indexOf("function renderDetailedLesson(id)"));
vm.runInContext(definitions,context);
const details=vm.runInContext("lessonDetails",context);
assert.equal(Object.keys(details).length,10);
for(let i=0;i<10;i++){
 const d=details["A1-"+i];
 assert.ok(d.objective.length>20 && d.explanation.length>100 && d.grammar.length>40);
 assert.ok(d.dialogue.length>=4 && d.dialogue.every(r=>r.length===3 && r.every(Boolean)));
 assert.ok(d.vocabulary.length>=5 && d.vocabulary.every(r=>r.length===(i>=5?5:4) && r.every(Boolean)));
 assert.ok(d.practice.options[d.practice.correct] && d.practice.explanation.length>20);
}
assert.equal(new Set(Object.values(details).map(d=>d.explanation)).size,10);

function checkQuestion(q){
 assert.ok(q.question.length>8);
 assert.equal(q.options.length,3);
 assert.equal(new Set(q.options).size,3);
 assert.ok(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.options.length);
 assert.ok(q.explanation.length>20);
}
for(let i=5;i<10;i++){
 const d=details["A1-"+i];
 assert.equal(d.dialogue.length,6);
 assert.equal(d.vocabulary.length,6);
 assert.ok(d.vocabulary.every(w=>/^\/.+\/$/.test(w[4])));
 assert.equal(d.extra.length,2);
 [d.practice,...d.extra].forEach(checkQuestion);
 assert.ok(d.task.length>30);
}
const books=vm.runInContext("books",context);
assert.equal(books.length,1);
assert.equal(books.filter(b=>b.chapters.length>=b.targetChapters).length,0);
assert.equal(books[0].chapters.length,4);
const chapterIds=new Set(), chapterTexts=new Set();
for(const b of books){
 assert.ok(levels.includes(b.level));
 assert.ok(b.targetChapters>=b.chapters.length);
 for(const ch of b.chapters){
  assert.ok(!chapterIds.has(ch.id));chapterIds.add(ch.id);
  assert.ok(!chapterTexts.has(ch.en));chapterTexts.add(ch.en);
  assert.ok(ch.en.split(/\s+/).length>=80);
  assert.ok(ch.tr.split(/\s+/).length>=45);
  assert.ok(ch.words.length>=5 && ch.words.every(w=>w.length===2&&w.every(Boolean)));
  assert.equal(ch.questions.length,2);
  ch.questions.forEach(checkQuestion);
 }
}
assert.ok(progress.includes("**4**")&&progress.includes("**10/600**"));
// Execute entire app with minimal DOM; not full browser rendering.
const storage=new Map([["ee_completed",JSON.stringify(["A1-0"])],["ee_completed_chapters","[]"]]);
const nodes=new Map();
function node(){
 return {innerHTML:"",textContent:"",listeners:{},dataset:{},
 addEventListener(type,fn){this.listeners[type]=fn;},
 querySelector(sel){if(!this.children)this.children=new Map();if(!this.children.has(sel))this.children.set(sel,node());return this.children.get(sel);},
 querySelectorAll(){return [];}};
}
const browser=vm.createContext({
 localStorage:{getItem:key=>storage.get(key)||null,setItem:(k,v)=>storage.set(k,String(v))},
 document:{getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id);},querySelectorAll(){return [];}},
 console,alert(){},window:{}
});
vm.runInContext(script,browser);
assert.match(nodes.get("content").innerHTML,/1\/10/);
vm.runInContext("show('books')",browser);
assert.match(nodes.get("content").innerHTML,/The Library with the Blue Door/);
vm.runInContext("showBookChapter('A1-blue-door',0)",browser);
const content=nodes.get("content");
assert.match(content.innerHTML,/The Blue Door/);
assert.match(content.innerHTML,/Türkçe çeviri/);
content.querySelector("#chapterDone").listeners.click();
content.querySelector("#chapterDone").listeners.click();
assert.deepEqual(JSON.parse(storage.get("ee_completed_chapters")),["A1-blue-door-1"]);
assert.deepEqual(JSON.parse(storage.get("ee_completed")),["A1-0"]);
vm.runInContext("show('progress')",browser);
assert.match(content.innerHTML,/Okunan kitap bölümü<\/span><strong>1/);
vm.runInContext("lesson('A1',5)",browser);
assert.match(content.innerHTML,/Numbers and prices/);
assert.match(content.innerHTML,/IPA/);
assert.match(content.innerHTML,/Konuşma ve yazma görevi/);
console.log("PASS: 35 lessons, 10 detailed lessons, 1 unfinished book, 4 chapters; quiz data and progress smoke tests.");
