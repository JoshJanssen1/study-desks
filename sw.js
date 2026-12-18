// Offline support. Serves cached files instantly, then refreshes them in the background,
// so a new deploy shows up on the next visit. Bump VERSION to force a full refresh.
const VERSION='v5';
const CACHE='secplus-'+VERSION;
const CORE=['/','/index.html','/data.js','/questions.js','/questions2.js','/labs2.js','/app.js','/pwa.js','/manifest.webmanifest','/icons/icon-192.png','/icons/icon-512.png','/icons/apple-touch-icon.png','/icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('secplus-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin){ // fonts: cache after first use
    if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))));
    return}
  const key=r.mode==='navigate'?'/index.html':r;
  e.respondWith(caches.open(CACHE).then(c=>c.match(key,{ignoreSearch:true}).then(m=>{
    const net=fetch(r).then(res=>{if(res.ok)c.put(key,res.clone());return res}).catch(()=>m);
    return m||net})));
});
