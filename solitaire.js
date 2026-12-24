/* Règles du solitaire, sans affichage. Carte = 0 à 51 : couleur c/13 (0 pique, 1 cœur, 2 carreau, 3 trèfle), valeur c%13 (0 = as).
   État : s talon, w défausse, f quatre piles, t sept colonnes {d: cartes cachées, u: cartes visibles}. */
const val=c=>c%13,coul=c=>c/13|0,rouge=c=>coul(c)===1||coul(c)===2,fin=a=>a[a.length-1];
function donne(g){let x=g>>>0;const r=()=>{x=(x+0x6D2B79F5)>>>0;let t=Math.imul(x^x>>>15,1|x);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const p=[...Array(52).keys()];for(let i=51;i>0;i--){const j=r()*(i+1)|0;[p[i],p[j]]=[p[j],p[i]]}
  const t=[];for(let i=0;i<7;i++){const c=p.splice(0,i+1);t.push({d:c.slice(0,i),u:[c[i]]})}return{s:p,w:[],f:[[],[],[],[]],t}}
const monte=(S,c)=>S.f[coul(c)].length===val(c);
const pose=(S,c,j)=>{const h=fin(S.t[j].u);return h===undefined?val(c)===12&&!S.t[j].d.length:rouge(h)!==rouge(c)&&val(h)===val(c)+1};
const ou=(S,c)=>{if(fin(S.w)===c)return['w'];for(let i=0;i<4;i++)if(fin(S.f[i])===c)return['f',i];for(let i=0;i<7;i++){const k=S.t[i].u.indexOf(c);if(k>=0)return['t',i,k]}return null};
function paquet(S,c){const o=ou(S,c);if(!o)return[];return o[0]==='t'?S.t[o[1]].u.slice(o[2]):[c]}
// but : 'f' (pile) ou numéro de colonne. Rend false si le coup est interdit.
function joue(S,c,but){const o=ou(S,c);if(!o)return false;const p=paquet(S,c);
  if(but==='f'){if(o[0]==='f'||p.length>1||!monte(S,c))return false}else if(o[0]==='t'&&o[1]===but||!pose(S,c,but))return false;
  if(o[0]==='w')S.w.pop();else if(o[0]==='f')S.f[o[1]].pop();else{const T=S.t[o[1]];T.u.splice(o[2]);if(!T.u.length&&T.d.length)T.u.push(T.d.pop())}
  if(but==='f')S.f[coul(c)].push(c);else S.t[but].u.push(...p);return true}
function pioche(S){if(S.s.length)S.w.push(S.s.pop());else{S.s=S.w.reverse();S.w=[]}}
// Coups qui font avancer la partie, du plus utile au moins utile : [carte, but].
function utiles(S){const m=[];
  for(let i=0;i<7;i++){const c=fin(S.t[i].u);if(c!==undefined&&monte(S,c))m.push([c,'f'])}
  const w=fin(S.w);if(w!==undefined&&monte(S,w))m.push([w,'f']);
  const o=[...Array(7).keys()].filter(i=>S.t[i].u.length&&(S.t[i].d.length||val(S.t[i].u[0])!==12)).sort((a,b)=>S.t[b].d.length-S.t[a].d.length);
  for(const i of o){const c=S.t[i].u[0];for(let j=0;j<7;j++)if(j!==i&&pose(S,c,j)){m.push([c,j]);break}}
  if(w!==undefined)for(let j=0;j<7;j++)if(pose(S,w,j)){m.push([w,j]);break}
  return m}
const gagnee=S=>S.f.every(f=>f.length===13);
// Une carte du talon ou de la défausse servira-t-elle ? Sinon, la partie est bloquée.
function espoir(S){if(utiles(S).length)return true;const T=JSON.parse(JSON.stringify(S));for(let i=T.s.length+T.w.length+1;i>0;i--){pioche(T);if(utiles(T).length)return true}return false}
// Donnes dont on sait qu’elles se gagnent en suivant les coups conseillés (vérifié par solitaire-bank.js).
const DONNES=[483,580,115,533,830,958,764,312,1108,52,184,596,1035,142,1016,165,352,456,915,1081,135,417,499,678,684,865,926,1191,162,248,281,354,718,731,840,939,1137,116,133,137,822,852,963,989,1100,1188,12,264,266,388,404,549,682,1077,118,197,307,368,716,754,954,1010,1195,125,261,325,426,479,650,670,701,767,1076,1218,11,41,104,179,447,489,551,560,676,699,885,1015,1070,49,141,453,494,519,760,793,940,1011,1029,1122,1,36,145,168,235,401,507,518,645,686,694,741,775,912,950,961,968,976,1054,1136,1200,123,159,196,289,328,437,450,468,478,486,692,705,771,848,896,1028,1172,46,68,112,249,256,304,384,389,418,606,651,719,748,790,817,835,869,905,914,1013,1039,1075,1086,1090,1110,1154,1165,1171,1208,1214,119,136,228,229,293,316,451,500,555,715,728,786,880,924,1043,1045,1078,1143,33,83,96,130,190,195,314,340,361,371,415,432,433,552,660,788,908,1089,1091,1112,1223,4,20,247,291,362,392,595,623,647,737,740,824,886,1064,1224,37,272,421,463,632,801,910,943,1067,1117,1150,132,161,214,223,251,274,448,506,576,603,644,870,878,928,947,1099,1222,233,358,459,661,753,847,888,942,1025,1027,1046,1088,1140,1180,207,372,568,597,722,805,951,1103,43,76,407,579,672,804,1037,1121,1142,64,117,121,192,284,300,440,452,457,620,662,665,667,923,946,1019,1049,1065,1153,1156,54,93,194,222,271,310,399,423,538,637,973,983,151,436,556,613,897,901,971,1163,8,92,346,485,493,614,758,831,941,965,1093,1169,180,302,376,863,1148,221,292,299,396,532,593,607,691,875,981,1020,1152,1201,653,948,1159,275,461,475,480,721,808,860,3,216,522,791,1008,102,336,710,1185,231,747,816,881,1026,322,746,1217,232,149,210,1215,387,666,501,782,1203,48,811,10,28,809,1021,373,279,1138,412,377,773,841,71,345];
