// Chi giu trang QR de rot mang van hien. Clip va trang khach khong di qua day.
const KHO='qr-1',FILE=['qr.html','qr.png','qr.webmanifest','icon-192.png','icon-512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(KHO).then(c=>c.addAll(FILE)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('qr-')&&x!==KHO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!FILE.some(f=>u.href.split(/[?#]/)[0]===new URL(f,self.registration.scope).href))return
 const moi=fetch(e.request).then(async r=>{if(r.ok)await(await caches.open(KHO)).put(u.pathname,r.clone());return r})
 e.waitUntil(moi.catch(()=>{}))
 e.respondWith(caches.match(u.pathname).then(c=>c||moi))
})
