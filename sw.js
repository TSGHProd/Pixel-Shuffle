/* Gridiron Shuffle offline cache. Bump VERSION whenever you upload a new build. */
const VERSION='gs-v39';
const CORE=["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "sprites/crowd/left_corner3.webp", "sprites/crowd/right_corner3.webp", "sprites/crowd/c_left_corner3.webp", "sprites/crowd/c_right_corner3.webp", "sfx/vhs_intro.mp3", "sfx/vhs_in.mp3", "sfx/vhs_out.mp3", "sprites/menu/bg_day.webp", "sprites/menu/bg_sunset.webp", "sprites/menu/bg_night.webp", "sprites/DB1.webp", "sprites/DB2.webp", "sprites/DB3.webp", "sprites/DB4.webp", "sprites/DB5.webp", "sprites/DB6.webp", "sprites/DL1.webp", "sprites/DL2.webp", "sprites/DL3.webp", "sprites/DL4.webp", "sprites/DL5.webp", "sprites/DL6.webp", "sprites/LB1.webp", "sprites/LB2.webp", "sprites/LB3.webp", "sprites/LB4.webp", "sprites/LB5.webp", "sprites/LB6.webp", "sprites/QB1.webp", "sprites/QB2.webp", "sprites/QB3.webp", "sprites/QB4.webp", "sprites/QB5.webp", "sprites/QB6.webp", "sprites/RB1.webp", "sprites/RB2.webp", "sprites/RB3.webp", "sprites/RB4.webp", "sprites/RB5.webp", "sprites/RB6.webp", "sprites/TE1.webp", "sprites/TE2.webp", "sprites/TE3.webp", "sprites/TE4.webp", "sprites/TE5.webp", "sprites/TE6.webp", "sprites/WR1.webp", "sprites/WR2.webp", "sprites/WR3.webp", "sprites/WR4.webp", "sprites/WR5.webp", "sprites/WR6.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    /* also keep Google Fonts for offline play */
    if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(VERSION).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>hit)));
});
