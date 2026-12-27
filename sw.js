const base=self.registration.scope;
const prefix='funken:'+base+':';
const version=prefix+'33.2';

const assets=['index.html','180.png','192.png','512.png','manifest.webmanifest'].map(path=>new URL(path,base).href);

self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));

self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));

self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 url.search='';url.hash='';
 const key=url.href===base?assets[0]:url.href;
 if(assets.includes(key))e.respondWith(caches.open(version).then(cache=>cache.match(key)).then(hit=>hit||fetch(e.request)));
});
