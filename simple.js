/* Outils communs aux jeux simples */
const $=i=>document.getElementById(i);
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const garder=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const melange=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const montre=id=>{for(const x of['home','play'])$(x).hidden=x!==id;$('win').hidden=true};
function gagne(titre,boutons,texte=''){$('win').innerHTML=`<div><h2>${titre}</h2>${texte?`<p>${texte}</p>`:''}<div class="row">${boutons.map((b,i)=>`<button data-i="${i}" class="${i?'':'main'}">${b[0]}</button>`).join('')}</div></div>`;
  $('win').onclick=e=>{const b=e.target.closest('button');if(b){$('win').hidden=true;boutons[b.dataset.i][1]()}};$('win').hidden=false;$('win').querySelector('button').focus({preventScroll:true})}
// Tire n questions de la liste sans redonner celles déjà vues (clé = jeu, gardée dans le navigateur).
function tirer(cle,total,n){let vus=lire(cle,[]).filter(i=>i<total),reste=[...Array(total).keys()].filter(i=>!vus.includes(i));
  let t=melange(reste).slice(0,n);if(t.length<n){t=[...t,...melange(vus.filter(i=>!t.includes(i))).slice(0,n-t.length)];vus=[]}
  garder(cle,[...vus,...t]);return t}
// Série de questions. Chaque question : {q, img, choix:[[html, juste]], note, quatre}. Une erreur se grise, on réessaie, on ne perd jamais.
function serie(qs,{encore}){let k=0;montre('play');
  const pose=()=>{const Q=qs[k],ch=melange(Q.choix);$('info').textContent=`${k+1} sur ${qs.length}`;$('q').innerHTML=Q.q;
    $('pic').hidden=!Q.img;if(Q.img)$('pic').src=Q.img;$('ans').className=Q.quatre?'four':'';
    $('ans').innerHTML=ch.map((c,i)=>`<button data-i="${i}">${c[0]}</button>`).join('');$('after').innerHTML='';$('quiz').scrollTop=0;
    $('ans').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
      if(!ch[b.dataset.i][1]){b.className='no';b.disabled=true;$('after').innerHTML='<p>Ce n’est pas celle-là. Essaie encore.</p>';return}
      b.className='yes';$('ans').querySelectorAll('button').forEach(x=>{x.disabled=true;if(x!==b)x.className='no'});if(Q.fin)$('q').innerHTML=Q.fin;
      $('after').innerHTML=`<p><b>Bravo !</b> ${Q.note}</p><button class="main" id="next">${k+1<qs.length?'Suivant':'Terminer'}</button>`;
      $('next').onclick=()=>{if(++k<qs.length)pose();else gagne('Bravo, c’est fini !',[['Encore une série',encore],['Arrêter',()=>montre('home')]])};
      $('next').scrollIntoView({block:'nearest'})}};
  pose()}
