const CACHE='afy-digital-tools-v46';
const FILES=['./','./index.html','./manifest.json','./icons/icon.svg','./icons/apple-touch-icon.png','./data/who_bmi_0_5.tsv','./data/who_bmi_5_19.tsv'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('afy-digital-tools-')&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 const isAppShell=url.pathname.endsWith('/index.html')||url.pathname.endsWith('/')||url.pathname.endsWith('/service-worker.js');
 if(isAppShell){
  event.respondWith((async()=>{try{const response=await fetch(event.request,{cache:'no-store'});if(response.ok){const cache=await caches.open(CACHE);if(url.pathname.endsWith('/index.html'))await cache.put('./index.html',response.clone());if(url.pathname.endsWith('/')){await cache.put('./',response.clone());await cache.put('./index.html',response.clone())}}return response}catch{const hit=await caches.match(event.request);return hit||caches.match('./index.html')}})());
  return;
 }
 event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy))}return response})));
});
