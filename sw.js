const V="obras-v28",PRE=["./","index.html","manifest.webmanifest","config.js","icon-192.png","icon-180.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function netFirst(r){try{const n=await fetch(r);if(n.ok){const c=await caches.open(V);c.put(r,n.clone())}return n}catch(e){return(await caches.match(r,{ignoreSearch:true}))||(await caches.match("index.html"))}}
async function cacheFirst(r){const m=await caches.match(r);if(m)return m;const n=await fetch(r);if(n.ok||n.type=="opaque"){const c=await caches.open(V);c.put(r,n.clone())}return n}
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET")return;const u=new URL(r.url);
  if(u.origin==location.origin)e.respondWith(netFirst(r));
  else if(u.hostname=="cdnjs.cloudflare.com")e.respondWith(cacheFirst(r))});
