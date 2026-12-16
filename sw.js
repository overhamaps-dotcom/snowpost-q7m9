const version='snowpost-q7m9-v2',root=new URL('./',self.location).href
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.add(new Request(root+'gift.html',{cache:'reload'}))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('snowpost-q7m9-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||![root,root+'index.html',root+'gift.html'].includes(e.request.url.split(/[?#]/)[0]))return
 e.respondWith(caches.open(version).then(async c=>(await c.match(root+'gift.html'))||fetch(e.request)))
})
