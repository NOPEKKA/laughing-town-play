// เก็บเกมไว้ในเครื่อง: เปิดครั้งต่อไปไม่ต้องต่อเน็ต · รุ่นใหม่โหลดเงียบ ๆ แล้วใช้ตอนเปิดครั้งหน้า
const V='laughing-564d311d91',F=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-mask-512.png','./icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('laughing-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const page=e.request.mode==='navigate';e.respondWith(caches.open(V).then(c=>c.match(page?'./':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))))});
