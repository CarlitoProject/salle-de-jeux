// Fabriqué par outils/importer.py à partir de outils/sw-modele.js.
const BASE='jeux-__VERSION__',IMAGES='images-2',FICHIERS=__FICHIERS__;
const EMPREINTES=__EMPREINTES__;
const cle=u=>{const f=u.pathname.slice(new URL('./',location).pathname.length);return u.origin+u.pathname+'?'+(EMPREINTES[f]||'')};
addEventListener('install',e=>e.waitUntil(caches.open(BASE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k!==BASE&&k!==IMAGES).map(k=>caches.delete(k)))).then(async()=>{const c=await caches.open(IMAGES);for(const q of await c.keys())if(q.url!==cle(new URL(q.url)))await c.delete(q)}).then(()=>clients.claim())));
const ranger=async(nom,q,r)=>{if(r.ok)await(await caches.open(nom)).put(q,r.clone()).catch(()=>{});return r};
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  // Images : la copie de l'appareil si elle est à jour, sinon la version en ligne. Le reste : la dernière version en ligne, sinon la copie.
  if(u.pathname.includes('/images/'))return e.respondWith((async()=>{const k=cle(u),r=await caches.match(k);if(r)return r;
    try{return await ranger(IMAGES,k,await fetch(u.href,{cache:'no-cache'}))}catch(x){const v=await caches.match(k,{ignoreSearch:true});if(v)return v;throw x}})());
  e.respondWith((async()=>{const copie=await caches.match(q,{ignoreSearch:true}),reseau=fetch(q.url,{cache:'no-cache'}).then(r=>ranger(BASE,q,r));
    if(!copie)return reseau;
    reseau.catch(()=>{});
    return Promise.race([reseau.then(r=>r.ok?r:copie,()=>copie),new Promise(f=>setTimeout(f,3000,copie))])})())});
