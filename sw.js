// Gjør at pubGO kan ligge på hjemskjermen og åpnes uten nett. Nett først, så folk alltid får siste versjon.
const S="pubgo-4416b53a61",I="pubgo-bilder",SKALL=["./", "app.webmanifest", "app.js", "bars.js", "bergen.js", "goteborg.js", "malmo.js", "scene.js", "sprak-en.js", "sprak-sv.js", "sprak.js", "stavanger.js", "stockholm.js", "trondheim.js", "bibliotek/three.min.js", "bibliotek/OrbitControls.js", "fonter/chango-latin-400-normal.woff2", "fonter/chango-latin-ext-400-normal.woff2", "fonter/outfit-latin-400-normal.woff2", "fonter/outfit-latin-600-normal.woff2", "fonter/outfit-latin-ext-400-normal.woff2", "fonter/outfit-latin-ext-600-normal.woff2", "fonter/fonter.css"],MAKS=400;
const ta=(c,u)=>fetch(u,{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(u);return c.put(u,r)});
self.addEventListener("install",e=>e.waitUntil(caches.open(S).then(c=>Promise.all(SKALL.map(u=>ta(c,u)))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{const ny=await caches.open(S);
for(const k of await caches.keys()){if(!k.startsWith("pubgo-")||k===S||k===I)continue;const g=await caches.open(k);for(const q of await g.keys())if(!await ny.match(q))await ny.put(q,await g.match(q));await caches.delete(k)}
await self.clients.claim()})()));
const bilde=u=>/\/img\/|\.(png|svg|jpg|webp)$/.test(u.pathname);
const rydd=async c=>{const k=await c.keys();await Promise.all(k.slice(0,Math.max(0,k.length-MAKS)).map(q=>c.delete(q)))};
const bilder=async e=>{const c=await caches.open(I),g=await c.match(e.request);const n=fetch(e.request).then(async r=>{if(r.status===200){await c.put(e.request,r.clone());if(Math.random()<.05)await rydd(c)}return r});if(g){e.waitUntil(n.catch(()=>{}));return g}return n};
const nett=async(e,u)=>{const c=await caches.open(S),nav=e.request.mode==="navigate",key=nav?"./":u.origin+u.pathname;const g=await c.match(key);
const n=fetch(e.request).then(async r=>{if(r.status===200)await c.put(key,r.clone());return r});if(!g)return n;e.waitUntil(n.catch(()=>{}));
return Promise.race([n.then(r=>r.ok?r:g,()=>g),new Promise(r=>setTimeout(()=>r(g),nav?4000:6000))])};
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||e.request.headers.has("range"))return;
if(e.request.mode==="navigate"&&u.pathname!==new URL("./",location).pathname&&!u.pathname.endsWith("/index.html"))return;e.respondWith(bilde(u)?bilder(e):nett(e,u))});
// Det som ble lastet før denne fila tok over, lagres i etterkant.
self.addEventListener("message",e=>{if(!Array.isArray(e.data))return;e.waitUntil((async()=>{const s=await caches.open(S),i=await caches.open(I);for(const x of e.data.slice(0,150)){const u=new URL(x,location);if(u.origin!==location.origin||u.pathname.endsWith("/sw.js"))continue;const c=bilde(u)?i:s;if(!await c.match(u.origin+u.pathname))await fetch(u.origin+u.pathname).then(r=>r.status===200&&c.put(u.origin+u.pathname,r)).catch(()=>{})}})())});
