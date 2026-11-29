/* Sahne Tozu – çevrimdışı çalışma */
const SURUM='sahne-tozu-v1';
const KABUK=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SURUM).then(c=>c.addAll(KABUK)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SURUM).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  // Sayfanın kendisi: önce ağ (güncel sürüm), ağ yoksa önbellek
  if(r.mode==='navigate'||(u.origin===location.origin&&u.pathname.endsWith('/index.html'))){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(SURUM).then(x=>x.put('./index.html',c));return res}).catch(()=>caches.match('./index.html')));return}
  // Yazı tipleri ve PDF/Excel kütüphaneleri: önbellekten, arkada yenile
  if(/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(u.host)||u.origin===location.origin){e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(SURUM).then(x=>x.put(r,c))}return res}).catch(()=>hit);return hit||net}))}});
