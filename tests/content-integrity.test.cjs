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
const bookCount = 0; // Mevcut kaynakta kitap veri modeli bulunmuyor; kitap sayısı açıkça sıfır.
let totalLessons=0;
for(const level of levels) {
 const section = courses.match(new RegExp('(?:^|\\n)'+level+':\\[([\\s\\S]*?)\\n\\]',"m"));
 assert.ok(section,level+" için ders bölümü eksik");
 const lessonCount = (section[1].match(/^\[/gm)||[]).length;
 assert.equal(lessonCount,5,level+" envanterini yeniden ölç ve PROGRESS.md'yi güncelle");
 totalLessons+=lessonCount;
 assert.ok(readings.includes(level+':{title:'),level+" okuma eksik");
 assert.ok(grammar.includes(level+':[['),level+" gramer eksik");
}
assert.equal(totalLessons,30);
assert.equal(bookCount,0);
assert.ok(progress.includes("**30**") && progress.includes("**12.000**"));
assert.ok(progress.includes("TAMAMLANMADI"));
console.log("PASS: 6 seviye, 30 ders, 6 kısa okuma, 0 kitap, 0 kitap bölümü; ilerleme ve seslendirme kaynakları bulundu.");

const vm=require("node:vm");
const context=vm.createContext({localStorage:{getItem:()=>null},console});
const definitions=script.slice(0,script.indexOf("function renderDetailedLesson(id)"));
vm.runInContext(definitions,context);
const details=vm.runInContext("lessonDetails",context);
assert.equal(Object.keys(details).length,5);
for(let i=0;i<5;i++){
 const d=details["A1-"+i];
 assert.ok(d.objective.length>20 && d.explanation.length>100 && d.grammar.length>40);
 assert.ok(d.dialogue.length>=4 && d.dialogue.every(r=>r.length===3 && r.every(Boolean)));
 assert.ok(d.vocabulary.length>=5 && d.vocabulary.every(r=>r.length===4 && r.every(Boolean)));
 assert.ok(d.practice.options[d.practice.correct] && d.practice.explanation.length>20);
}
assert.equal(new Set(Object.values(details).map(d=>d.explanation)).size,5);
