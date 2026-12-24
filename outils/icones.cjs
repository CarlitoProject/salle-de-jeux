// Fabrique les icônes PNG à partir de icones/icone.svg : node outils/icones.cjs
const {chromium}=require('playwright'),fs=require('fs'),d=__dirname+'/../icones/';
(async()=>{const b=await chromium.launch(),svg=fs.readFileSync(d+'icone.svg','utf8');
for(const n of[180,192,512]){const p=await b.newPage({viewport:{width:n,height:n}});await p.setContent(`<style>body{margin:0}svg{display:block;width:${n}px;height:${n}px}</style>${svg}`);await p.screenshot({path:`${d}icone-${n}.png`})}
await b.close()})();
