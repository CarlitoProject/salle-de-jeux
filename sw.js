// Fabriqué par outils/importer.py à partir de outils/sw-modele.js.
const BASE='jeux-cdffaf2c3a',IMAGES='images-1',FICHIERS=["./", "app.css", "app.js", "cherche.html", "coloriage.html", "coloriage.js", "commun.css", "commun.js", "differences.html", "etoiles.html", "icones/icone-180.png", "icones/icone-192.png", "index.html", "intrus.html", "intrus.js", "manifest.webmanifest", "memory.html", "mots.html", "mots.js", "oeuvres.js", "polices/fredoka-latin.woff2", "polices/fredoka.css", "proverbes.html", "proverbes.js", "puzzle.html", "simple.css", "simple.js", "solitaire.html", "solitaire.js", "souvenirs.html", "souvenirs.js"];
addEventListener('install',e=>e.waitUntil(caches.open(BASE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>/^jeux-/.test(k)&&k!==BASE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
const ranger=async(nom,q,r)=>{if(r.ok)await(await caches.open(nom)).put(q,r.clone()).catch(()=>{});return r};
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  // Images : la copie de l'appareil d'abord. Le reste : la dernière version en ligne, sinon la copie.
  if(u.pathname.includes('/images/'))return e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>ranger(IMAGES,q,r))));
  e.respondWith((async()=>{const copie=await caches.match(q,{ignoreSearch:true}),reseau=fetch(q.url,{cache:'no-cache'}).then(r=>ranger(BASE,q,r));
    if(!copie)return reseau;
    reseau.catch(()=>{});
    return Promise.race([reseau.then(r=>r.ok?r:copie,()=>copie),new Promise(f=>setTimeout(f,3000,copie))])})())});
