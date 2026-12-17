const root=self.registration.scope,build='4542ad903f',version='cloud-boba-'+build
const addresses=[root,root+'index.html',root+'card.html']
const canonical=url=>url.split(/[?#]/)[0]
async function matches(res){
 if(!res.ok||!res.headers.get('content-type')?.includes('text/html'))return false
 const digest=await crypto.subtle.digest('SHA-256',await res.clone().arrayBuffer())
 return Array.from(new Uint8Array(digest).slice(0,5),n=>n.toString(16).padStart(2,'0')).join('')===build
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const tabs=await self.clients.matchAll({includeUncontrolled:true,type:'window'})
 const page=tabs.map(c=>canonical(c.url)).find(u=>addresses.includes(u))||root
 let res=await fetch(page,{cache:'force-cache'})
 if(!await matches(res)){
   res=await fetch(root+'?rev='+build,{cache:'reload'})
   if(!await matches(res))throw Error('Update pending')
 }
 const c=await caches.open(version)
 await c.put(root,res)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('cloud-boba-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||!addresses.includes(canonical(e.request.url)))return
 e.respondWith((async()=>{
   try{
     const c=await caches.open(version),page=await c.match(root)
     if(page)return page
   }catch{}
   return fetch(e.request)
 })())
})
