"use strict";
const CACHE="praxisforge-shell-39", RELEASE="39";
const VERSIONED=["style.css","src/content.js","src/expansion.js","src/practical.js","src/guides.js","src/engine.js","src/app.js","src/account.js","src/forge-switch.js","manifest.webmanifest","assets/mark.svg","assets/fieldwork.svg"];
const FILES=["./","./index.html","./trust.html","./trust-theme.js",...VERSIONED.map(x=>"./"+x+"?release="+RELEASE),"./assets/icon-192.svg","./assets/icon-512.svg"];
self.addEventListener("install",e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES.map(x=>new Request(x,{cache:"reload"})));await self.skipWaiting();})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("praxisforge-shell-")&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url),scope=new URL(self.registration.scope);if(e.request.method!=="GET"||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
if(e.request.mode==="navigate"){e.respondWith((async()=>{try{const r=await fetch(e.request,{cache:"no-cache"});if(r.ok)return r;throw Error("Navigation failed");}catch{const cache=await caches.open(CACHE);return (await cache.match(u))||(await cache.match(new URL("./index.html",scope)));}})());return;}
e.respondWith((async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(e.request);return hit||fetch(e.request,{cache:"no-cache"});})());});
