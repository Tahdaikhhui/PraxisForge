"use strict";
// Retire previously installed PraxisForge offline workers without touching learning data.
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith("praxisforge-shell-"))await caches.delete(key);await self.registration.unregister();await self.clients.claim();})()));
