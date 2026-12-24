// Ouvre chaque jeu au format iPad, en ligne puis hors connexion : node outils/test.cjs [dossier des captures]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const R=path.resolve(__dirname,'..'),out=process.argv[2],T={'.js':'text/javascript','.css':'text/css','.html':'text/html','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
// Même sous-dossier que sur GitHub Pages.
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(!u.startsWith('/salle-de-jeux/')){r.writeHead(404);return r.end()}u=u.slice(14);const f=R+(u==='/'?'/index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
(async()=>{await new Promise(f=>srv.listen(0,f));const U=`http://localhost:${srv.address().port}/salle-de-jeux/`,b=await chromium.launch();let bad=0;const ko=m=>{bad++;console.log('ERREUR',m)};
await Promise.all([['paysage',1180,820],['portrait',820,1180]].map(async([n,w,h])=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true}),p=await c.newPage();let off=false;
  p.on('pageerror',e=>ko(n+' '+e.message));p.on('response',r=>{if(r.status()>=400)ko(r.status()+' '+r.url())});p.on('request',r=>{if(!/^(http:\/\/localhost|data:|blob:)/.test(r.url()))ko('externe '+r.url())});
  const tour=async()=>{await p.goto(U);if(!await p.evaluate(async()=>{await document.fonts.load('600 20px Fredoka');return document.fonts.check('600 20px Fredoka')}))ko('police');
    await p.waitForTimeout(500);const v=await p.evaluate(()=>[...document.images,...document.querySelectorAll('svg image')].length&&[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src));if(v.length)ko(n+' images absentes de l’accueil : '+v.length);
    if(out)await p.screenshot({path:`${out}/${n}-accueil${off?'-hors':''}.png`});
    for(const a of await p.locator('#cards a').evaluateAll(l=>l.map(x=>x.getAttribute('href')))){await p.tap(`#cards a[href="${a}"]`);const f=p.frameLocator('iframe');await f.locator('button:visible').first().waitFor({timeout:8000}).catch(()=>ko(n+' '+a+' ne s’ouvre pas'));await p.waitForTimeout(700);
      const x=await f.locator('html').evaluate(e=>e.scrollWidth-e.clientWidth);if(x>0)ko(n+' '+a+' déborde de '+x);
      if(out)await p.screenshot({path:`${out}/${n}-${a.slice(1)}${off?'-hors':''}.png`});await p.tap('#back')}};
  await tour();await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(1500);
  off=true;await c.setOffline(true);await tour();console.log(n,'vérifié en ligne et hors connexion');await c.close()}));
await b.close();srv.close();console.log(bad?bad+' erreur(s)':'Tout va bien');process.exit(bad?1:0)})();
