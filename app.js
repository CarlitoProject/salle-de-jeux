// Garde les jeux sur l'appareil pour qu'ils s'ouvrent aussi sans connexion.
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.().catch(()=>{});
