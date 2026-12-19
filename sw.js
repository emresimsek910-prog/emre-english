// Bump this version when publishing shell/content changes.
const SCOPE=self.registration.scope;
const CACHE_PREFIX="emre-english-shell:"+SCOPE+":";
const CACHE=CACHE_PREFIX+"v26";
const assets=["./index.html","./reader.js?v=10","./path-bank.js?v=24","./pathway.js?v=11","./exam-bank.js?v=8","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"].map(path=>new URL(path,SCOPE).href);
const shell=assets[0];

self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(assets))));
self.addEventListener("activate",event=>event.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE).map(key=>caches.delete(key))))
));
self.addEventListener("fetch",event=>{
 const {request}=event;
 if(request.method!=="GET") return;
 const requested=new URL(request.url);
 if(request.mode==="navigate"){
  const scopeUrl=new URL(SCOPE);
  if(requested.origin!==scopeUrl.origin||![scopeUrl.pathname,new URL(shell).pathname].includes(requested.pathname)) return;
  event.respondWith(fetch(request).catch(()=>caches.open(CACHE).then(cache=>cache.match(shell)).then(result=>result||Response.error())));
  return;
 }
 if(assets.includes(request.url)){
  event.respondWith(caches.open(CACHE).then(cache=>cache.match(request)).then(result=>result||fetch(request)));
 }
});
