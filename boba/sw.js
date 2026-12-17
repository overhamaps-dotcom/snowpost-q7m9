const root=self.registration.scope,version='cloud-boba-ef75af7815'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 const res=await fetch(root,{cache:'reload'})
 if(!res.ok||!(await res.clone().text()).includes('data-tea-shop'))throw Error('Shop unavailable')
 await c.put(root,res)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('cloud-boba-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||![root,root+'index.html'].includes(e.request.url.split(/[?#]/)[0]))return
 e.respondWith((async()=>{let c=await caches.open(version);return (await c.match(root))||fetch(e.request)})())
})
