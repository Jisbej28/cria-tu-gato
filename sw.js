// Red primero: con internet siempre se ve la última versión; sin internet, la última que se guardó.
// Nunca toca /auth/ ni /api/: el ingreso y las partidas van siempre directo al servidor.
const VER='18.0',V='gatoworld-'+VER;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting().then(()=>caches.open(V).then(c=>c.addAll(['./','app.js','styles.css','icon.svg','premios.js','gol.js','gol-motor.js','liga.js','liga-motor.js','equipos.json'].map(u=>new Request(u,{cache:'reload'})))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gatoworld-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll()).then(l=>l.forEach(c=>c.postMessage({v:VER})))));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin||/^\/(auth|api)\//.test(u.pathname)||r.headers.has('range')) return;
  const clave=r.mode==='navigate'&&!u.pathname.endsWith('.html')?'./':r;
  e.respondWith(fetch(r).then(x=>{
    if(x.ok&&x.type==='basic'&&!x.redirected){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(clave,y)).catch(()=>{}))}
    return x;
  }).catch(async er=>{const x=await caches.match(clave,{ignoreSearch:true});if(x)return x;throw er}));
});
