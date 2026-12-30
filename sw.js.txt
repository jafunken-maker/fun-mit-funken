const base=self.registration.scope;
const prefix='funken:'+base+':';
const version=prefix+'58.0';
const assets=['index.html','statistik.js','180.png','192.png','512.png','manifest.webmanifest'].map(path=>new URL(path,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.addAll(assets.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 url.search='';url.hash='';
 if(url.href===assets[1]){e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('window.FUNKEN_FREIGABE=false;', {headers:{'Content-Type':'text/javascript'}})));return}
 const key=url.href===base?assets[0]:url.href;
 if(assets.includes(key))e.respondWith(caches.open(version).then(cache=>cache.match(key)).then(hit=>hit||fetch(e.request)));
});
