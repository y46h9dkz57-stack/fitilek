// Хранит игру в телефоне: запуск из памяти, новая версия подгружается при наличии сети
const V='fitilek-73359cbe27',FONT='https://fonts.googleapis.com/css2?family=Nunito:wght@700;900&display=swap';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
async function font(c){const r=await fetch(FONT);if(!r.ok)return;const t=await r.clone().text();await c.put(FONT,r);
  await Promise.all([...t.matchAll(/url\((https:[^)]+)\)/g)].map(async m=>{const q=await fetch(m[1]);if(q.ok)await c.put(m[1],q);}));}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));
  await Promise.race([font(c).catch(()=>{}),new Promise(r=>setTimeout(r,6000))]);await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('fitilek-')&&k!==V)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const nav=e.request.mode==='navigate';
  e.respondWith((async()=>{const c=await caches.open(V),h=await c.match(nav?'./':e.request.url);return h||fetch(e.request);})());});
