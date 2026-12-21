const CACHE='darling-cafe-2026.12.21.39';
const ARQUIVOS=["ritmo.js","ritmo.css","encanto.css","progresso.js","momentos.js","festa.css","festa.js","paisagens.js",
  "index.html",
  "darling-theme.css",
  "nuvem.css",
  "nuvem.js",
  "interface.css",
  "interface.js",
  "continuidade.js",
  "perfil.js",
  "atualizar.js",
  "darling-decor.js",
  "darling-logo.png",
  "loading-grinder.gif",
  "loading-roaster.png",
  "loading-milk.png",
  "loading-cheese-bread.png",
  "loading-cake.png",
  "loading-table.png",
  "loading-plant.png",
  "loading-lights.png",
  "loading-team.png",
  "loading-opening.png",
  "manifest.json",
  "modelos.js",
  "gato.js",
  "animais.js",
  "mesas.js",
  "cadeiras.js",
  "objetos.js",
  "equipamentos.js",
  "pratos.js",
  "interior.js",
  "exterior.js",
  "iluminacao.js",
  "limusine.js",
  "figurinos.js",
  "jogo.js",
  "jornada.js",
  "inventario.js",
  "mesa.png",
  "mesa10.png",
  "mesa2.png",
  "mesa3.png",
  "mesa4.png",
  "mesa5.png",
  "mesa6.png",
  "mesa7.png",
  "mesa8.png",
  "mesa9.png",
  "apple-touch-icon.png",
  "icon-192.png",
  "icon-512.png",
  "maskable-512.png"
];
self.addEventListener('install', e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(ARQUIVOS.map(f=>new Request(f,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if((k.startsWith('meu-querido-cafe-')||k.startsWith('darling-cafe-'))&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{
  try{return await fetch(r,{cache:'no-cache'})}
  catch(err){
   const c=await caches.open(CACHE);
   const fallback=await c.match(r,{ignoreSearch:true});
   if(fallback)return fallback;
   if(r.mode==='navigate'||new URL(r.url).pathname===new URL(self.registration.scope).pathname)
    return (await c.match('index.html'))||Response.error();
   return Response.error();
  }
 })());
});
