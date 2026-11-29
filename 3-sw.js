const S='shell-v2',D='dl-v1',ROOT=new URL('./',self.location).href;
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function ranged(req,res){const rg=req.headers.get('range');if(!rg)return res;const b=await res.blob();const m=/bytes=(\d*)-(\d*)/.exec(rg);let s=m[1]?+m[1]:0,e=m[2]?+m[2]:b.size-1;e=Math.min(e,b.size-1);return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||'video/mp4','Content-Range':'bytes '+s+'-'+e+'/'+b.size,'Content-Length':String(e-s+1),'Accept-Ranges':'bytes'}})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith((async()=>{const d=await caches.open(D);const hit=await d.match(r.url);if(hit)return ranged(r,hit);
const key=r.mode==='navigate'?ROOT:r.url;
try{const n=await fetch(r);if(n.ok&&n.status===200&&(r.mode==='navigate'||r.destination==='image'||/\.json$/.test(r.url))){const s=await caches.open(S);s.put(key,n.clone())}return n}
catch(err){const s=await caches.open(S);return (await s.match(key,{ignoreSearch:true}))||Response.error()}})())});
