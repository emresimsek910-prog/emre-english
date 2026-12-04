"use strict";
const assert = require("node:assert/strict");
require("../reader.js");
const {books,shorts,legacyShorts,decode,renderPairs,analyze}=globalThis.EEReader;
const levels=["A1","A2","B1","B2","C1","C2"];
const texts=new Set(), keys=new Set();
function inspect(pairs){
 assert.ok(Array.isArray(pairs)&&pairs.length>=2);
 for(const row of pairs){
  assert.equal(row.length,2);
  for(const raw of row){
   assert.ok(typeof raw==="string"&&raw.length>4);
   assert.doesNotMatch(decode(raw),/\[\d+:/,"Invalid/unclosed alignment tag");
  }
  const ids=s=>new Set([...s.matchAll(/\[(\d+):/g)].map(x=>x[1]));
  assert.deepEqual(ids(row[0]),ids(row[1]),"Both languages must reference the same semantic pairs");
 }
 const plain=pairs.map(([en])=>decode(en)).join(" ");
 assert.ok(!texts.has(plain));
 texts.add(plain);
 return plain;
}
for(const lv of levels){
 const group=books.filter(x=>x.level===lv), articles=shorts.filter(x=>x.level===lv);
 assert.ok(group.length>=1&&articles.length>=2);
 inspect(legacyShorts[lv]);
 for(const b of group){
  assert.ok(!keys.has(b.id));keys.add(b.id);
  assert.ok(b.title&&b.titleTr&&b.summary&&b.chapters.length>=3);
  for(const c of b.chapters){
   const key=b.id+"/"+c.id;assert.ok(!keys.has(key));keys.add(key);
   const plain=inspect(c.paragraphs);
   assert.ok(plain.split(/\s+/).length>=40);
   assert.ok(c.question.prompt&&c.question.why&&c.question.options[c.question.answer]);
  }
 }
 for(const a of articles){assert.ok(!keys.has(a.id));keys.add(a.id);inspect(a.pairs);}
}
const repeated=["[1:light] [2:light] [1:light again]","[2:hafif] [1:ışık]"];
const model=analyze(repeated);
assert.deepEqual(model.groups.get("1").en,["light","light again"]);
assert.deepEqual(model.groups.get("2").tr,["hafif"]);
const html=renderPairs([repeated,["No exact match.","Tam eşleşme yok."]]);
assert.equal([...html.matchAll(/data-ee-pair="1" data-ee-tone="0"/g)].length,3);
assert.equal([...html.matchAll(/data-ee-pair="2" data-ee-tone="1"/g)].length,2);
assert.equal([...html.matchAll(/data-ee-fallback/g)].length,2);
assert.match(renderPairs([["[1:<script>]", "[1:karşılık]"]]),/&lt;script&gt;/);
console.log("PASS: "+books.length+" new graded books, "+books.reduce((n,b)=>n+b.chapters.length,0)+" chapters, "+shorts.length+" original short reads; paired labels, repetition, fallback, no markup leakage.");

