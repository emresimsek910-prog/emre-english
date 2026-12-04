const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const html=fs.readFileSync("index.html","utf8");
const el={textContent:"",innerHTML:"",querySelectorAll:()=>[]};
const ctx=vm.createContext({console,localStorage:{getItem:()=>null},document:{getElementById:()=>el}});
for(const [,src] of html.matchAll(/<script src="\.\/([^"?]+)(?:\?[^"]*)?"[^>]*>/g))vm.runInContext(fs.readFileSync(src,"utf8"),ctx);
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
const read=x=>JSON.parse(JSON.stringify(vm.runInContext(x,ctx)));
const all=read("lessonDetails"),catalog=read("catalogue"),study=read("adjectivePronounStudy"),sounds=read("pronunciationStudy");
const courses=read("courses");
const expectedIds=Object.entries(courses).flatMap(([lv,rows])=>rows.map((_,i)=>lv+"-"+i));
assert.deepEqual(Object.keys(all).sort(),expectedIds.sort());
for(const [id,x] of Object.entries(all)){
 assert.ok(x.objective&&x.explanation&&x.grammar&&x.practice.explanation,id);
 assert.ok(x.dialogue.length>=2&&x.dialogue.every(d=>d.length===3&&d.every(Boolean)),id);
 assert.ok(x.vocabulary.length>=2&&x.vocabulary.every(d=>(d.length===4||(d.length===5&&/^\/[^/]+\/$/.test(d[4])))&&d.every(Boolean)),id);
 assert.ok(x.practice.options[x.practice.correct],id);
}
for(const lv of ["A1","A2","B1","B2","C1","C2"]){
 assert.equal(study.filter(x=>x[0]===lv).length,2);
 assert.equal(sounds.filter(x=>x[0]===lv).length,3);
}
assert.equal(catalog.length,936);
assert.match(html,/Sıfatlar ve zamirler/);
assert.doesNotMatch(html,/<button onclick="show\('grammar'\)">/);
console.log("PASS: "+expectedIds.length+" yapılandırılmış ders, 12 sıfat/zamir odaklı kart, 18 telaffuz çalışması ve 936 sözlük maddesi.");
