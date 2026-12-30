// Запуск из памяти телефона; новая версия страницы берётся, когда есть сеть
const V='grad-page-dcc1227f7b',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('grad-page-')&&k!==V)await caches.delete(k);await self.clients.claim();})()));
// музыку телефон просит кусками
async function part(r,q){const h=q.headers.get('range');if(!h)return r;const m=/bytes=(\d+)-(\d*)/.exec(h);if(!m)return r;const b=await r.blob(),a=+m[1],z=m[2]?Math.min(+m[2],b.size-1):b.size-1;return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+a+'-'+z+'/'+b.size,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}});}
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  e.respondWith((async()=>{if(q.mode==='navigate'){const c=await caches.open(V);return await c.match('./')||fetch(q);}
    const c=await caches.open('grad-files'),h=await c.match(q.url)||await caches.match(q.url);if(h)return part(h,q);return fetch(q);})());});
