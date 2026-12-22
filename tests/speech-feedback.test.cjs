"use strict";
const assert=require("node:assert/strict");
const test=require("node:test");
const fs=require("node:fs");
const vm=require("node:vm");
const html=fs.readFileSync("index.html","utf8");
const source=html.slice(html.indexOf("let speechTicket="),html.indexOf("function examSections("));
function fixture({supported=true,throws=false}={}){
 const status={textContent:""};
 const spoken=[];
 const synthesis={
  cancel(){spoken.at(-1)?.onerror({error:"interrupted"})},
  speak(u){if(throws)throw Error("engine");spoken.push(u)}
 };
 const context=vm.createContext({
  document:{getElementById:id=>{assert.equal(id,"speechStatus");return status}},
  window:supported?{speechSynthesis:synthesis}:{},
  speechSynthesis:synthesis,
  SpeechSynthesisUtterance:class{constructor(text){this.text=text}}
 });
 vm.runInContext(source,context);
 return {status,spoken,say:(text,rate)=>vm.runInContext(`speak(${JSON.stringify(text)},${rate})`,context)};
}
test("accessible status exists and missing browser support reports failure",()=>{
 assert.match(html,/<p id="speechStatus" role="status" aria-live="polite"/);
 const f=fixture({supported:false});f.say("walk",.65);
 assert.match(f.status.textContent,/desteklemiyor/);assert.equal(f.spoken.length,0);
});
test("latest synthesis error is visible, successful retry clears it",()=>{
 const f=fixture();f.say("walk",.65);
 assert.equal(f.spoken[0].lang,"en-US");assert.equal(f.spoken[0].rate,.65);
 f.spoken[0].onerror({error:"language-unavailable"});assert.match(f.status.textContent,/çalınamadı/);
 f.say("walk",.88);assert.equal(f.status.textContent,"");
 f.spoken[1].onend();assert.equal(f.status.textContent,"");
});
test("rapid normal/slow switch ignores superseded cancel and delayed failure",()=>{
 const f=fixture();f.say("walk",.65);f.say("walk",.88);
 assert.equal(f.status.textContent,"");
 f.spoken[0].onerror({error:"network"});f.spoken[0].onend();
 assert.equal(f.status.textContent,"");
 f.spoken[1].onerror({error:"synthesis-unavailable"});assert.match(f.status.textContent,/çalınamadı/);
});
test("synchronous synthesis failure is visible",()=>{
 const f=fixture({throws:true});f.say("walk",.88);
 assert.match(f.status.textContent,/çalınamadı/);
});
