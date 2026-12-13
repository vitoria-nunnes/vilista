const C="vilista-v1";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["index.html","manifest.webmanifest","firebase-config.js","icon-192.png"])).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url),mine=u.origin===location.origin,cdn=/(^|\.)(gstatic\.com|jsdelivr\.net)$/.test(u.hostname);
  if(r.method!=="GET"||u.pathname.startsWith("/__/")||!(mine||cdn))return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(r);
    if(cdn&&hit)return hit; // bibliotecas com versão fixa: cache primeiro
    try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}catch{if(hit)return hit;throw 0}})); // próprio app: rede primeiro, cache offline
});
