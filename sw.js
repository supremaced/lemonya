const V='lem-mxzlvg2n',SHELL=['./','content.js?mxzlvg2n','img.js?mxzlvg2n','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lem-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.includes('/audio/')){e.respondWith(caches.open('lemonya-audio').then(async c=>{const m=await c.match(u.pathname);if(m)return m;const r=await fetch(e.request);if(r.ok)c.put(u.pathname,r.clone());return r;}));return;}
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(V).then(c=>c.put('./',k));return r;}).catch(()=>caches.match('./',{ignoreSearch:true})));return;}
e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request)));});