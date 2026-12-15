import {firebaseConfig} from './config.js';
import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,doc,collection,onSnapshot,setDoc,updateDoc,deleteDoc} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const QZ=[{"id": "hist", "n": "Història i novetats", "p": "PortAventura", "qs": ["g1", "g2", "g3", "g4", "g5", "mj1", "mj2", "cy1"]}, {"id": "sh", "ph": true, "n": "Shambhala", "p": "PortAventura", "qs": ["sh1", "sh2", "sh3", "sh4", "sh5", "sh6"]}, {"id": "dk", "ph": true, "n": "Dragon Khan", "p": "PortAventura", "qs": ["dk1", "dk2", "dk3", "dk4", "dk5"]}, {"id": "fb", "ph": true, "n": "Furius Baco", "p": "PortAventura", "qs": ["fb1", "fb2", "fb3", "fb4", "fb5", "fb6"]}, {"id": "hc", "ph": true, "n": "Hurakan Condor", "p": "PortAventura", "qs": ["hc1", "hc2", "hc3", "hc4", "hc5"]}, {"id": "un", "ph": true, "n": "Uncharted", "p": "PortAventura", "qs": ["un1", "un2", "un3", "un4", "un5", "un6", "un7"]}, {"id": "st", "ph": true, "n": "Stampida i Tomahawk", "p": "PortAventura", "qs": ["st1", "st2", "st3", "st4", "st5"]}, {"id": "ed", "ph": true, "n": "El Diablo", "p": "PortAventura", "qs": ["ed1", "ed2", "ed3", "ed4", "ed5", "ed6"]}, {"id": "fl", "n": "Ferrari Land", "p": "Ferrari Land", "qs": ["fl1", "fl2", "fl3", "fl4", "fl5"]}, {"id": "rf", "ph": true, "n": "Red Force", "p": "Ferrari Land", "qs": ["rf5", "rf6", "rf1", "rf2", "rf3", "rf4"]}, {"id": "tt", "ph": true, "n": "Thrill Towers", "p": "Ferrari Land", "qs": ["tt1", "tt2", "tt3"]}, {"id": "fd", "n": "Flying Dreams", "p": "Ferrari Land", "qs": ["fd1", "fd2"]}, {"id": "rl", "n": "Racing Legends", "p": "Ferrari Land", "qs": ["rl1", "rl2"]}, {"id": "mg", "n": "Maranello Grand Race", "p": "Ferrari Land", "qs": ["mg1", "mg2"]}];
const Q=[
{
"id": "g1",
"q": "Abans de dir-se Port Aventura, amb quin nom es va projectar el parc?",
"o": [
"Salou World",
"Costa Daurada Park",
"Tibi Gardens",
"Mediterranean Gardens"
]
},
{
"id": "g2",
"q": "Quin grup tenia la participació més gran i gestionava el parc quan va obrir el 1995?",
"o": [
"Universal",
"Tussauds Group",
"La Caixa",
"Anheuser-Busch"
]
},
{
"id": "g3",
"q": "Amb l'entrada d'Universal a finals dels 90, quin personatge va arribar com a mascota?",
"o": [
"L'ós Yogi",
"Woody Woodpecker (el Pájaro Loco)",
"Popeye",
"Scooby-Doo"
]
},
{
"id": "g4",
"q": "Quin dia exacte va obrir PortAventura Park?",
"o": [
"11 de setembre de 1995",
"1 de maig de 1995",
"23 d'abril de 1995",
"24 de juny de 1995"
]
},
{
"id": "g5",
"q": "En quin any Universal va vendre la seva participació a PortAventura?",
"o": [
"2008",
"2012",
"2001",
"2004"
]
},
{
"id": "mj1",
"q": "Quants nivells de recorregut té Makamanu Jungle?",
"o": [
"3",
"4",
"6",
"2"
]
},
{
"id": "mj2",
"q": "Quin dia va obrir Makamanu Jungle?",
"o": [
"1 de juny de 2026",
"30 de juliol de 2026",
"15 d'agost de 2026",
"23 de juliol de 2026"
]
},
{
"id": "cy1",
"q": "Com es diu la water coaster de Coral Bay, estrenada el 2026?",
"o": [
"Tsunami",
"Cyclone",
"Hurricane",
"Typhoon"
]
},
{
"id": "sh1",
"q": "Shambhala fa 76 m d'alçada. Quants metres fa la seva caiguda màxima?",
"o": [
"82 m",
"72 m",
"76 m",
"78 m"
]
},
{
"id": "sh2",
"q": "Quants metres de via té Shambhala, aproximadament?",
"o": [
"1.864 m",
"1.364 m",
"1.564 m",
"1.164 m"
]
},
{
"id": "sh3",
"q": "Quants passatgers caben en un tren de Shambhala?",
"o": [
"32",
"24",
"36",
"28"
]
},
{
"id": "sh4",
"q": "Quantes inversions té Shambhala?",
"o": [
"0",
"3",
"2",
"1"
]
},
{
"id": "sh5",
"q": "Quina capacitat teòrica té Shambhala, en persones per hora?",
"o": [
"1.280",
"2.400",
"980",
"1.680"
]
},
{
"id": "sh6",
"q": "En quin mes de 2012 es va inaugurar Shambhala?",
"o": [
"Setembre",
"Març",
"Maig",
"Juliol"
]
},
{
"id": "dk1",
"q": "Quants metres de via té Dragon Khan?",
"o": [
"1.269 m",
"1.569 m",
"869 m",
"1.069 m"
]
},
{
"id": "dk2",
"q": "Dragon Khan fa 45 m d'alçada. Quina és la seva caiguda màxima?",
"o": [
"45 m",
"49 m",
"54 m",
"41 m"
]
},
{
"id": "dk3",
"q": "Quants vagons té cada tren de Dragon Khan?",
"o": [
"7",
"5",
"8",
"6"
]
},
{
"id": "dk4",
"q": "Quin d'aquests elements NO té Dragon Khan?",
"o": [
"Diving loop",
"Zero-G roll",
"Cobra roll",
"Immelmann"
]
},
{
"id": "dk5",
"q": "Dragon Khan va tenir el rècord mundial d'inversions fins al 2002. Qui li va prendre?",
"o": [
"Nemesis (Alton Towers)",
"Colossus (Thorpe Park)",
"Kingda Ka (Six Flags)",
"Silver Star (Europa-Park)"
]
},
{
"id": "fb1",
"q": "Quina alçada màxima té Furius Baco?",
"o": [
"24 m",
"34 m",
"14 m",
"44 m"
]
},
{
"id": "fb2",
"q": "Com es diu el mico de l'inventor que embolica la troca a Furius Baco?",
"o": [
"Tití",
"Manàs",
"Bacus",
"Pepet"
]
},
{
"id": "fb3",
"q": "Furius Baco va obrir com la muntanya russa més ràpida d'Europa. Quina li va prendre el rècord el 2009?",
"o": [
"Ring Racer",
"Red Force",
"Blue Fire",
"Formula Rossa"
]
},
{
"id": "fb4",
"q": "Quants passatgers seuen a cada fila de Furius Baco?",
"o": [
"4",
"6",
"2",
"8"
]
},
{
"id": "fb5",
"q": "Quin model d'Intamin és Furius Baco?",
"o": [
"Blitz Coaster",
"Impulse Coaster",
"Mega Coaster",
"Wing Rider Accelerator"
]
},
{
"id": "fb6",
"q": "Quin sistema de llançament fa servir?",
"o": [
"Hidràulic",
"Aire comprimit",
"Volant d'inèrcia",
"Motors lineals (LSM)"
]
},
{
"id": "hc1",
"q": "Quina alçada total té l'estructura de Hurakan Condor?",
"o": [
"95 m",
"125 m",
"105 m",
"115 m"
]
},
{
"id": "hc2",
"q": "En una de les modalitats, què fan els seients just abans de deixar-te caure?",
"o": [
"Es posen cap per avall",
"Giren 360°",
"S'inclinen cap endavant",
"Vibren"
]
},
{
"id": "hc3",
"q": "Quin fabricant va construir Hurakan Condor?",
"o": [
"S&S",
"Intamin",
"B&M",
"Zamperla"
]
},
{
"id": "hc4",
"q": "En quin any es va inaugurar Hurakan Condor?",
"o": [
"2005",
"2009",
"2013",
"2001"
]
},
{
"id": "hc5",
"q": "Hurakan és el nom d'un déu maia. De què?",
"o": [
"De la mort",
"Del blat de moro",
"Del vent i les tempestes",
"Del sol"
]
},
{
"id": "un1",
"q": "Quants metres de recorregut té Uncharted?",
"o": [
"673 m",
"873 m",
"373 m",
"523 m"
]
},
{
"id": "un2",
"q": "Quina velocitat màxima assoleix Uncharted?",
"o": [
"50 km/h",
"70 km/h",
"110 km/h",
"90 km/h"
]
},
{
"id": "un3",
"q": "Quants llançaments té Uncharted?",
"o": [
"4",
"7",
"3",
"5"
]
},
{
"id": "un4",
"q": "Quin fabricant va fer la muntanya russa d'Uncharted?",
"o": [
"Intamin",
"Vekoma",
"Gerstlauer",
"Mack Rides"
]
},
{
"id": "un5",
"q": "Quins personatges del videojoc t'acompanyen a Uncharted?",
"o": [
"Lara Croft i Sully",
"Nathan i Rafe",
"Nathan, Elena i Sam",
"Nathan, Sully i Chloe"
]
},
{
"id": "un6",
"q": "Quina inversió va suposar Uncharted, aproximadament?",
"o": [
"45 M€",
"70 M€",
"10 M€",
"25 M€"
]
},
{
"id": "un7",
"q": "Quin dia es va inaugurar Uncharted?",
"o": [
"17 de juny de 2023",
"1 de maig de 2023",
"23 de juliol de 2022",
"15 d'abril de 2024"
]
},
{
"id": "st1",
"q": "Quants metres de via té cadascun dels dos circuits de Stampida?",
"o": [
"753 m",
"953 m",
"553 m",
"1.253 m"
]
},
{
"id": "st2",
"q": "Quina velocitat màxima assoleix Stampida?",
"o": [
"74 km/h",
"94 km/h",
"64 km/h",
"104 km/h"
]
},
{
"id": "st3",
"q": "Quin fabricant va construir Stampida?",
"o": [
"Great Coasters International",
"The Gravity Group",
"Custom Coasters International",
"Rocky Mountain Construction"
]
},
{
"id": "st4",
"q": "Quina alçada té Stampida?",
"o": [
"36 m",
"16 m",
"26 m",
"46 m"
]
},
{
"id": "st5",
"q": "En quin any es va inaugurar Stampida?",
"o": [
"2002",
"2007",
"1995",
"1997"
]
},
{
"id": "ed1",
"q": "A quina àrea del parc és El Diablo – Tren de la Mina?",
"o": [
"Polynesia",
"Far West",
"México",
"China"
]
},
{
"id": "ed2",
"q": "El Diablo va ser una de les dues muntanyes russes del dia d'obertura. Quina era l'altra?",
"o": [
"Stampida",
"Dragon Khan",
"Tomahawk",
"Furius Baco"
]
},
{
"id": "ed3",
"q": "Quin fabricant va construir El Diablo?",
"o": [
"Zierer",
"Vekoma",
"Arrow Dynamics",
"Mack Rides"
]
},
{
"id": "ed4",
"q": "Quantes pujades amb cadena té El Diablo?",
"o": [
"2",
"3",
"4",
"1"
]
},
{
"id": "ed5",
"q": "De quin mineral és la mina on s'ambienta El Diablo?",
"o": [
"Carbó",
"Or",
"Plata",
"Coure"
]
},
{
"id": "ed6",
"q": "Quants metres de via té El Diablo, aproximadament?",
"o": [
"608 m",
"808 m",
"1.008 m",
"1.408 m"
]
},
{
"id": "fl1",
"q": "En quin any va obrir Ferrari Land?",
"o": [
"2015",
"2016",
"2017",
"2019"
]
},
{
"id": "fl2",
"q": "Qui va inaugurar Ferrari Land?",
"o": [
"Piero Ferrari",
"Carlos Sainz",
"Michael Schumacher",
"Fernando Alonso"
]
},
{
"id": "fl3",
"q": "Quina inversió va suposar Ferrari Land, aproximadament?",
"o": [
"30 M€",
"60 M€",
"100 M€",
"250 M€"
]
},
{
"id": "fl4",
"q": "On és l'altre gran parc temàtic de Ferrari al món?",
"o": [
"Singapur",
"Abu Dhabi",
"Las Vegas",
"Maranello"
]
},
{
"id": "fl5",
"q": "Quina superfície té Ferrari Land, aproximadament?",
"o": [
"1 hectàrea",
"6 hectàrees",
"20 hectàrees",
"50 hectàrees"
]
},
{
"id": "rf5",
"q": "Quina alçada té Red Force?",
"o": [
"122 m",
"92 m",
"102 m",
"112 m"
]
},
{
"id": "rf6",
"q": "Quina velocitat màxima assoleix Red Force?",
"o": [
"180 km/h",
"200 km/h",
"150 km/h",
"165 km/h"
]
},
{
"id": "rf1",
"q": "Quants metres de via té Red Force?",
"o": [
"1.180 m",
"580 m",
"880 m",
"1.480 m"
]
},
{
"id": "rf2",
"q": "Quin element fa Red Force quan puja als 112 m?",
"o": [
"Looping",
"Cobra roll",
"Tirabuixó",
"Top hat"
]
},
{
"id": "rf3",
"q": "Quin fabricant va construir Red Force?",
"o": [
"Vekoma",
"Mack Rides",
"Intamin",
"B&M"
]
},
{
"id": "rf4",
"q": "En quants segons arriba a la velocitat màxima?",
"o": [
"3",
"9",
"7",
"5"
]
},
{
"id": "tt1",
"q": "Quina alçada tenen les Thrill Towers?",
"o": [
"55 m",
"75 m",
"35 m",
"45 m"
]
},
{
"id": "tt2",
"q": "En què s'inspira el disseny de les Thrill Towers?",
"o": [
"En un volant",
"En un tub d'escapament",
"En els pistons d'un motor",
"En les bugies"
]
},
{
"id": "tt3",
"q": "Quina diferència hi ha entre les dues torres?",
"o": [
"Una és de caiguda i l'altra de rebot",
"Una és per a nens",
"Una va enrere",
"Una gira i l'altra no"
]
},
{
"id": "fd1",
"q": "Quin tipus d'atracció és Flying Dreams?",
"o": [
"Una torre de caiguda",
"Un circuit de cotxes",
"Una muntanya russa",
"Un cinema volador (flying theater)"
]
},
{
"id": "fd2",
"q": "Què vas seguint durant el vol de Flying Dreams?",
"o": [
"Un avió",
"Un globus",
"Un Ferrari de F1",
"Un Ferrari GT"
]
},
{
"id": "rl1",
"q": "Per quina ciutat corres a Racing Legends?",
"o": [
"Roma",
"Monza",
"Mònaco",
"Maranello"
]
},
{
"id": "rl2",
"q": "Què és Racing Legends?",
"o": [
"Una muntanya russa",
"Uns autos de xoc",
"Una torre",
"Un simulador d'alta velocitat"
]
},
{
"id": "mg1",
"q": "Quantes places tenen els cotxes de Maranello Grand Race?",
"o": [
"3",
"4",
"1",
"2"
]
},
{
"id": "mg2",
"q": "Què recrea Maranello Grand Race?",
"o": [
"Un ral·li de muntanya",
"Un circuit de Fórmula 1",
"Un circuit de karts de neu",
"Una pista d'aeroport"
]
}
];
const ENC={"s":"zbgIuYy+ayUrr/5CckZH6A==","i":"mUJ4p5N9Dp9Bx2mg","d":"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"};
const T=20; // segons per pregunta
const QM=Object.fromEntries(Q.map(q=>[q.id,q]));
const ZM=Object.fromEntries(QZ.map(z=>[z.id,z]));
const PARKS=[...new Set(QZ.map(z=>z.p))];
const L='ABCD';
const BEER='<svg class="beer" viewBox="0 0 64 64" aria-label="Líder"><path d="M14 16h30v38a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill="#f5a524"/><path d="M44 24h6a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-6v-6h5a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-5z" fill="currentColor"/><path d="M12 18c0-6 6-10 11-8 3-4 10-4 13 0 5-2 11 2 9 8z" fill="#fff" stroke="#ddd"/></svg>';
const PH='<svg viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C60 120 70 30 130 30 S200 120 250 100 S320 20 360 25 S400 80 400 80" fill="none" stroke="#ffc23c" stroke-width="8" stroke-linecap="round"/><g stroke="#fff" stroke-opacity=".4" stroke-width="5"><line x1="130" y1="34" x2="130" y2="140"/><line x1="250" y1="104" x2="250" y2="140"/><line x1="360" y1="29" x2="360" y2="140"/></g></svg>';
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};

const openDet=new Set();let exps=[],exLoaded=false,exSel=null,exPeople='';let gal=[],galLoaded=false,db=null,uid=ls.get('tc-uid'),players={},pLoaded=false,pServer=false,st={open:{},rev:{},sol:{}},stLoaded=false,photos={},key=null,slow=false,confirmReset=false,noCfg=false;
if(!uid){uid='p'+crypto.getRandomValues(new Uint32Array(2)).join('');ls.set('tc-uid',uid)}
const mine={}; // respostes pròpies pendents de confirmar
const pending=new Set(),seen=new Set();
let play=null,shownQ=null,tick=null,lock=false;
let autoOn=ls.get('tc-auto')!=='0',hideInst=ls.get('tc-inst')==='1'||matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DLI='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function dlImg(src,name){try{const m=/^data:([^;,]+)(;base64)?,(.*)$/.exec(src);let b;if(m){const raw=m[2]?atob(m[3]):decodeURIComponent(m[3]),u8=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u8[i]=raw.charCodeAt(i);b=new Blob([u8],{type:m[1]})}else{const a=document.createElement('a');a.href=src;a.download='';a.target='_blank';a.click();return}
  const ext=b.type.includes('png')?'png':b.type.includes('webp')?'webp':'jpg',fn=('AdrenaQuiz-'+name).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w-]+/g,'-')+'.'+ext,f=new File([b],fn,{type:b.type});
  if(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(()=>{});return}
  const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=fn;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}catch(err){toast('No s\'ha pogut descarregar la foto')}}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',3500)}
function fail(){toast('No s\'ha pogut desar. Revisa la connexió i torna-ho a provar.')}

let deferred=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;const b=$('#instbtn');if(b)b.hidden=false});
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl){rl=true;location.reload()}});navigator.serviceWorker.register('sw.js').then(r=>{const up=()=>r.update().catch(()=>{});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')up()});setInterval(up,300000)}).catch(()=>{})}

function route(){const h=(location.hash||'#joc').slice(1);const t=['joc','ranking','fotos','comptes','regles','admin'].includes(h)?h:'joc';
  for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!==t;
  for(const a of document.querySelectorAll('nav a'))a.dataset.t===t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  if(t==='admin')renderAdmin()}
addEventListener('hashchange',route);

// ---------- càlculs ----------
const pIds=()=>Object.keys(players);
const pname=id=>(players[id]&&players[id].name)||'Jugador';
const ans=(p,q)=>(p===uid&&mine[q])||(players[p]&&players[p].ans&&players[p].ans[q]);
const done=(p,z)=>z.qs.every(q=>ans(p,q));
const isOpen=z=>!!st.open[z.id]&&!st.rev[z.id];
const late=z=>!!st.rev[z.id]&&!!(players[uid]&&players[uid].extra&&players[uid].extra[z.id])&&!done(uid,z);
const isOpenMe=z=>isOpen(z)||late(z);
function qpts(a,q){const s=st.sol[q];if(!s||!a||a.o!==s.c)return 0;return 10+Math.round(5*Math.max(0,T*1000-(a.ms||T*1000))/(T*1000))}
const zpts=(p,z)=>z.qs.reduce((n,q)=>n+qpts(ans(p,q),q),0);
function scores(){return pIds().map(id=>{let pts=0,ok=0;for(const z of QZ)if(st.rev[z.id])for(const q of z.qs){const v=qpts(ans(id,q),q);pts+=v;if(v)ok++}return {id,name:pname(id),pts,ok,nq:QZ.filter(z=>st.open[z.id]&&done(id,z)).length}}).sort((a,b)=>b.pts-a.pts||b.ok-a.ok||a.name.localeCompare(b.name))}
function photo(z,cls){if(z.ph&&!st.rev[z.id])return '<div class="ph veil '+(cls||'')+'">'+PH+'<div class="vl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-2h6l2 2h3v12H4z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>La foto es revelarà quan baixeu de l\'atracció</div></div>';
  if(z.ph&&photos[z.id]){const t=new Date(st.rev[z.id]);const hh=String(t.getHours()).padStart(2,'0')+':'+String(t.getMinutes()).padStart(2,'0');
    return '<div class="ph ride '+(cls||'')+'"><img src="'+esc(photos[z.id])+'" alt="Foto de '+esc(z.n)+'"><span class="rl">'+esc(z.n)+'</span><span class="rt">'+hh+' · Foto nº '+(1000+QZ.indexOf(z)*137%900)+'</span>'+(cls&&cls.includes('th')?'':'<button class="dlb" data-dlr="'+esc(z.id)+'" aria-label="Descarrega la foto de '+esc(z.n)+'">'+DLI+'</button>')+'</div>'}
  return '<div class="ph '+(cls||'')+'">'+PH+'</div>'}

// ---------- vista de joc ----------
function render(){renderGame();renderRank();renderAdmin();renderGal();renderEx()}
function instHtml(){if(hideInst)return '';return document.getElementById('inst').innerHTML.replace('id="instbtn" hidden','id="instbtn"'+(deferred?'':' hidden'))}

function renderGame(){const g=$('#game');
  if(noCfg){g.innerHTML='<div class="card"><h3>Falta configurar la base de dades</h3></div>';return}
  if(!pLoaded){g.innerHTML='<p class="mut">'+(slow?'Encara no s\'ha pogut connectar amb el joc. Revisa la connexió (a la cua de vegades costa).':'Carregant el joc…')+'</p>';return}
  const me=players[uid];
  if(!me&&!pServer){g.innerHTML='<p class="mut">Comprovant si ja estàs apuntat…</p>';return}
  if(!me){if(!$('.who'))g.innerHTML=instHtml()+'<div class="card join"><h3>Qui ets?</h3><p class="mut">Toca el teu nom. Només cal fer-ho un cop.</p><div class="row who">'+(pIds().length?pIds().slice().sort((a,b)=>pname(a).localeCompare(pname(b))).map(p=>'<button class="btn ghost" data-me="'+esc(p)+'">'+esc(pname(p))+'</button>').join(''):'<p class="mut">Encara no hi ha jugadors. Demana a l\'organitzador que t\'afegeixi.</p>')+'</div></div>';return}
  if(play){const z=ZM[play];if(!z||!isOpenMe(z)||done(uid,z)){stopPlay()}else{renderPlay(z);return}}
  shownQ=null;
  const open=QZ.filter(isOpenMe).sort((a,b)=>st.open[a.id]-st.open[b.id]);
  const revd=QZ.filter(z=>st.rev[z.id]&&!late(z)).sort((a,b)=>st.rev[b.id]-st.rev[a.id]);
  const s=scores();const pos=s.findIndex(x=>x.id===uid)+1;const my=s.find(x=>x.id===uid);
  let h=instHtml()+'<div class="row" style="margin:0 0 14px"><span><b>'+esc(me.name)+'</b> · '+(my?my.pts:0)+' punts · '+pos+'a posició</span></div>';
  if(!open.length)h+='<div class="card empty">'+'<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M5 70 C30 70 30 15 55 15 S80 70 115 60" fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/><g stroke="var(--line)" stroke-width="3"><line x1="30" y1="45" x2="30" y2="78"/><line x1="55" y1="18" x2="55" y2="78"/><line x1="85" y1="50" x2="85" y2="78"/></g></svg><h3>Cap qüestionari obert</h3><p class="mut">Quan arribem a la cua d\'una atracció, l\'organitzador en llançarà un. Mentrestant, mira el rànquing.</p></div>';
  else{h+='<h2>Ara a la cua</h2>';h+=open.map(openCard).join('')}
  if(revd.length)h+='<h2>Ja revelats</h2>'+revd.map(revCard).join('');
  g.innerHTML=h}
function openCard(z){const n=z.qs.filter(q=>ans(uid,q)).length;let h='<div class="card qz">'+photo(z)+'<span class="tag">'+esc(z.p)+'</span><h3>'+esc(z.n)+'</h3><p class="mut" style="margin:4px 0 0">'+z.qs.length+' preguntes · '+T+' segons cadascuna</p>';
  if(done(uid,z)){const miss=pIds().filter(p=>!done(p,z));h+='<div class="wait">Has acabat! '+(z.ph?'Respostes i foto quan baixeu de l\'atracció. ':'')+'Esperant la resta ('+(pIds().length-miss.length)+'/'+pIds().length+')'+(miss.length?' · Falta: '+esc(miss.map(pname).join(', ')):'')+'</div>'}
  else h+='<div class="row"><button class="btn big" data-play="'+z.id+'">'+(n?'Continua ('+n+'/'+z.qs.length+')':'Comença')+'</button><span class="mut">Un cop comencis, el temps corre.</span></div>';
  return h+'</div>'}
function revCard(z){const p=zpts(uid,z);const best=pIds().map(id=>({id,p:zpts(id,z)})).sort((a,b)=>b.p-a.p)[0];
  let h='<div class="card qz">'+photo(z,z.ph?'':'sm')+'<span class="tag">'+esc(z.p)+'</span><h3>'+esc(z.n)+'</h3><div class="row"><span class="pts" style="color:'+(p?'var(--teal)':'var(--redk)')+'">+'+p+' punts</span>'+(best&&best.p?'<span class="mut">Millor: '+esc(pname(best.id))+' ('+best.p+')</span>':'')+'</div><details data-z="'+z.id+'"'+(openDet.has(z.id)?' open':'')+'><summary>Veure respostes</summary>';
  h+=z.qs.map((qid,k)=>{const q=QM[qid],a=ans(uid,qid),s=st.sol[qid]||{};const v=qpts(a,qid);
    return '<div class="rq"><p class="q">'+(k+1)+'. '+esc(q.q)+'</p><div class="opts">'+q.o.map((o,i)=>'<div class="opt '+(i===s.c?'ok':a&&a.o===i?'ko':'')+'"><b>'+L[i]+'</b><span>'+esc(o)+'</span></div>').join('')+'</div><p class="mut" style="margin:8px 0 0">'+(a&&a.o>=0?(v?'Encert: +'+v+' punts':'Has respost '+L[a.o]+'.'):'Sense resposta (temps esgotat).')+'</p>'+(s.e?'<div class="exp">'+esc(s.e)+'</div>':'')+'</div>'}).join('');
  return h+'</details></div>'}

// ---------- mode partida ----------
function startKey(q){return 'tc-s-'+uid+'-'+q}
function curQ(z){return z.qs.find(q=>!ans(uid,q))}
function renderPlay(z){const qid=curQ(z);if(!qid){stopPlay();renderGame();return}
  if(shownQ===qid&&$('#play'))return;
  shownQ=qid;lock=false;
  let s=+ls.get(startKey(qid));if(!s){s=Date.now();ls.set(startKey(qid),String(s))}
  const q=QM[qid],k=z.qs.indexOf(qid);
  $('#game').innerHTML='<div class="card play" id="play">'+(k===0?photo(z):'')+'<div class="row" style="margin:0;justify-content:space-between"><span class="tag">'+esc(z.n)+' · '+(k+1)+'/'+z.qs.length+'</span><span class="secs" id="secs">'+T+'</span></div><div class="timer"><i id="bar"></i></div><p class="q">'+esc(q.q)+'</p><div class="opts">'+q.o.map((o,i)=>'<button class="opt" data-ans="'+i+'"><b>'+L[i]+'</b><span>'+esc(o)+'</span></button>').join('')+'</div><div class="row"><button class="btn ghost" id="pause">Surt (el temps continua)</button></div></div>';
  clearInterval(tick);
  const up=()=>{const left=Math.max(0,T*1000-(Date.now()-s));const b=$('#bar'),c=$('#secs');if(b)b.style.width=(left/T/10)+'%';if(c)c.textContent=Math.ceil(left/1000);if(b)b.classList.toggle('hot',left<5000);if(left<=0&&!lock)answer(z,qid,-1)};
  up();tick=setInterval(up,200)}
function stopPlay(){play=null;shownQ=null;clearInterval(tick)}
async function answer(z,qid,o){if(lock)return;lock=true;clearInterval(tick);
  const s=+ls.get(startKey(qid))||Date.now();const ms=Math.min(T*1000,Date.now()-s);
  const a={o,t:Date.now(),ms};mine[qid]=a;
  for(const b of document.querySelectorAll('[data-ans]')){b.disabled=true;if(+b.dataset.ans===o)b.setAttribute('aria-pressed','true')}
  if(o<0)toast('S\'ha acabat el temps!');
  updateDoc(doc(db,'players',uid),{['ans.'+qid]:a}).catch(fail);
  setTimeout(()=>{shownQ=null;if(!curQ(z)){stopPlay();toast('Qüestionari acabat!')}renderGame()},o<0?900:600)}

// ---------- rànquing ----------
function renderRank(){const el=$('#rank');if(!pLoaded)return;
  const s=scores();if(!s.length){el.innerHTML='<p class="mut">Encara no hi ha ningú apuntat.</p>';return}
  const max=Math.max(1,...s.map(x=>x.pts));const nRev=QZ.filter(z=>st.rev[z.id]).length,nOpen=QZ.filter(z=>st.open[z.id]).length;let pos=0,last=null;
  el.innerHTML='<p class="mut">'+nRev+' de '+QZ.length+' qüestionaris revelats · '+s.length+' jugadors</p>'+s.map((x,i)=>{if(!last||x.pts!==last.pts||x.ok!==last.ok)pos=i+1;last=x;
    return '<div class="rk'+(x.id===uid?' me':'')+'"><span class="pos">'+pos+'</span><button class="nm nmb" data-orig="'+esc(x.id)+'">'+esc(x.name)+(pos===1&&x.pts>0?BEER:'')+'</button><span class="pts">'+x.pts+'</span><span class="bar"><i style="width:'+(x.pts/max*100)+'%"></i></span><span class="mut" style="grid-column:2/4">'+x.ok+' encerts · '+x.nq+'/'+nOpen+' quiz fets</span></div>'}).join('')}

// ---------- panell master ----------
function renderAdmin(){const el=$('#adm');if(!el||$('#admin').hidden)return;
  const fe=document.activeElement;if(key&&fe&&el.contains(fe)&&(fe.tagName==='TEXTAREA'||(fe.tagName==='INPUT'&&/text|password|search/.test(fe.type))))return;
  if(!key){if(!$('#apass'))el.innerHTML='<div class="card adm-in"><h2>Panell master</h2><p>Escriu la contrasenya d\'organitzador. Només cal fer-ho un cop en aquest mòbil.</p><form id="af"><label for="apass" class="mut">Contrasenya</label><input id="apass" autocomplete="current-password" autocapitalize="none"><button class="btn" type="submit">Entra</button></form></div>';return}
  if(!stLoaded||!pLoaded){el.innerHTML='<p class="mut">Carregant…</p>';return}
  const n=pIds().length;
  let h='<h2>Panell master</h2><div class="card"><label class="sw"><input type="checkbox" id="auto"'+(autoOn?' checked':'')+'> Revela sols els qüestionaris sense foto quan tothom ha acabat</label><p class="mut" style="margin:4px 0 12px">Els de les atraccions amb foto es revelen quan prems «Hem baixat!».</p><h3>Jugadors ('+n+')</h3><div class="pl" style="margin-top:8px">'+(n?pIds().map(id=>'<span>'+esc(pname(id))+'<button data-eorig="'+esc(id)+'" aria-label="Escriu l\'origen del nom de '+esc(pname(id))+'">✎</button><button data-kick="'+esc(id)+'" aria-label="Treu '+esc(pname(id))+'">×</button></span>').join(''):'<span class="mut">Ningú encara</span>')+'</div><form id="addp" class="row"><input id="newp" maxlength="24" placeholder="Nom del jugador" autocomplete="off" style="flex:1;min-width:150px"><button class="btn" type="submit">Afegeix</button></form></div>';
  for(const park of PARKS){h+='<h3 class="park">'+esc(park)+'</h3>';
    h+=QZ.filter(z=>z.p===park).map(z=>{const o=st.open[z.id],rv=st.rev[z.id];const c=pIds().filter(p=>done(p,z)).length;
      const chip=rv?'<span class="chip done">Revelat</span>':o?'<span class="chip open">En joc · '+c+'/'+n+' han acabat</span>':'<span class="chip">Bloquejat</span>';
      const b=rv?'':o?'<button class="btn" data-rev="'+z.id+'">'+(z.ph?'Hem baixat!':'Revela ara')+'</button>':'<button class="btn alt" data-open="'+z.id+'">Llança</button>';
      const sb=o?'<button class="btn ghost" data-see="'+z.id+'">'+(seen.has(z.id)?'Amaga respostes':'Veure respostes')+'</button>':'';
      const pb=!z.ph?'':'<span class="mut" style="align-self:center">'+(photos[z.id]?'📷 Foto a punt':'Sense foto')+'</span>';
      return '<div class="card aqz"><div class="aqh">'+photo(z,'th')+'<div><h3>'+esc(z.n)+'</h3><p class="mut" style="margin:2px 0 6px">'+z.qs.length+' preguntes</p>'+chip+'</div></div><div class="row">'+b+sb+pb+'</div>'+(seen.has(z.id)?seeBox(z):'')+'</div>'}).join('')}
  h+='<div class="card"><h3>Reiniciar</h3><p class="mut">Torna a bloquejar tots els qüestionaris i esborra les respostes. Els jugadors i les fotos es mantenen.</p><button class="btn ghost" id="reset">'+(confirmReset?'Segur? Prem per confirmar':'Reinicia la partida')+'</button></div>';
  h+='<p><button class="btn ghost" id="logout">Surt del panell en aquest mòbil</button></p>';
  el.innerHTML=h}
function seeBox(z){return '<div class="see">'+z.qs.map((qid,k)=>{const q=QM[qid],c=key[qid]?key[qid].c:-1;
  const miss=pIds().filter(p=>!ans(p,qid)).map(pname);const to=pIds().filter(p=>{const a=ans(p,qid);return a&&a.o<0}).map(pname);
  return '<div class="sq"><b>'+(k+1)+'. '+esc(q.q)+'</b>'+q.o.map((o,i)=>{const w=pIds().filter(p=>{const a=ans(p,qid);return a&&a.o===i}).map(pname);
    return '<div'+(i===c?' class="c"':'')+'><b>'+L[i]+'</b> '+esc(o)+(i===c?' ✓':'')+' — '+(w.length?esc(w.join(', ')):'<span class="mut">ningú</span>')+'</div>'}).join('')+(to.length?'<div class="mut">Temps esgotat: '+esc(to.join(', '))+'</div>':'')+(miss.length?'<div class="mut">Encara no: '+esc(miss.join(', '))+'</div>':'')+'</div>'}).join('')+'</div>'}

async function decrypt(pass){const b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b(ENC.s),iterations:250000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b(ENC.i)},k,b(ENC.d))))}

let wq=Promise.resolve();
function saveState(next){st=next;render();wq=wq.then(()=>setDoc(doc(db,'game','state'),next)).catch(fail);return wq}
const copy=()=>({open:{...st.open},rev:{...st.rev},sol:{...st.sol}});
function launch(id){const n=copy();if(!n.open[id])n.open[id]=Date.now();saveState(n)}
function reveal(id){const z=ZM[id];if(!key||!z||st.rev[id])return;pending.add(id);const n=copy();n.rev[id]=Date.now();for(const q of z.qs)if(key[q])n.sol[q]={c:key[q].c,e:key[q].e||''};saveState(n).finally(()=>pending.delete(id))}
function autoCheck(){if(!autoOn||!key||!stLoaded||!pServer)return;const ids=pIds();if(!ids.length)return;
  for(const z of QZ){if(z.ph||!isOpen(z)||pending.has(z.id))continue;if(ids.every(p=>done(p,z)))reveal(z.id)}}

// ---------- esdeveniments ----------
document.addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;
  if(t.id==='instok'){hideInst=true;ls.set('tc-inst','1');renderGame();return}
  if(t.id==='instbtn'&&deferred){deferred.prompt();deferred=null;return}
  if(t.dataset.me&&players[t.dataset.me]){ls.set('tc-uid',t.dataset.me);location.reload();return}
  if(t.dataset.play){play=t.dataset.play;shownQ=null;renderGame();scrollTo({top:$('#joc').offsetTop-60});return}
  if(t.dataset.ans!==undefined&&play){const z=ZM[play];answer(z,curQ(z),+t.dataset.ans);return}
  if(t.id==='pause'){stopPlay();renderGame();return}
  if(!key)return;
  if(t.dataset.open){launch(t.dataset.open);return}
  if(t.dataset.rev){reveal(t.dataset.rev);return}
  if(t.dataset.see){const id=t.dataset.see;seen.has(id)?seen.delete(id):seen.add(id);renderAdmin();return}
  if(t.dataset.kick){try{await deleteDoc(doc(db,'players',t.dataset.kick))}catch(err){fail()}return}
  if(t.id==='logout'){key=null;ls.del('tc-pass');renderAdmin();return}
  if(t.id==='reset'){if(!confirmReset){confirmReset=true;renderAdmin();setTimeout(()=>{confirmReset=false;renderAdmin()},5000);return}
    confirmReset=false;await saveState({open:{},rev:{},sol:{}});for(const id of pIds()){try{await setDoc(doc(db,'players',id),{name:pname(id),ans:{},joined:players[id].joined||Date.now()})}catch(err){fail()}}toast('Partida reiniciada')}
});
document.addEventListener('change',async e=>{const t=e.target;
  if(t.id==='auto'){autoOn=t.checked;ls.set('tc-auto',autoOn?'1':'0');autoCheck();return}
});
document.addEventListener('submit',async e=>{e.preventDefault();
  if(e.target.id==='jf'){const n=$('#jname').value.trim().slice(0,24);if(!n||!db)return;const norm=x=>String(x||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const same=pIds().find(p=>p!==uid&&norm(pname(p))===norm(n));if(same){ls.set('tc-uid',same);location.reload();return}const b=e.target.querySelector('button');b.disabled=true;
    try{await setDoc(doc(db,'players',uid),{name:n,ans:{},joined:Date.now()})}catch(err){b.disabled=false;fail()}}
  if(e.target.id==='addp'){const n=$('#newp').value.trim().slice(0,24);if(!n)return;const id='p'+crypto.getRandomValues(new Uint32Array(2)).join('');try{await setDoc(doc(db,'players',id),{name:n,ans:{},joined:Date.now()});$('#newp').value='';$('#newp').blur();toast('Afegit: '+n)}catch(err){fail()}return}
  if(e.target.id==='af'){const p=$('#apass').value.trim();const b=e.target.querySelector('button');b.disabled=true;
    try{key=await decrypt(p);ls.set('tc-pass',p);renderAdmin();autoCheck()}catch(err){b.disabled=false;toast('Contrasenya incorrecta')}}
});

route();render();
const saved=ls.get('tc-pass');if(saved)decrypt(saved).then(k=>{key=k;render();autoCheck()}).catch(()=>ls.del('tc-pass'));
if(!firebaseConfig){noCfg=true;render()}else{
  const timer=setTimeout(()=>{slow=true;render()},10000);
  const app=initializeApp(firebaseConfig);
  try{db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})})}catch(e){db=initializeFirestore(app,{})}
  onSnapshot(collection(db,'players'),{includeMetadataChanges:true},s=>{const p={};s.forEach(d=>p[d.id]=d.data());players=p;
    const srv=(p[uid]&&p[uid].ans)||{};for(const q in mine)if(srv[q])delete mine[q];
    pLoaded=true;if(!s.metadata.fromCache){pServer=true;clearTimeout(timer);slow=false}render();autoCheck()},()=>{slow=true;render()});
  onSnapshot(doc(db,'game','state'),s=>{const d=s.exists()?s.data():{};st={open:{...(d.open||{})},rev:{...(d.rev||{})},sol:{...(d.sol||{})}};stLoaded=true;render();autoCheck()},()=>{});
  onSnapshot(collection(db,'expenses'),s=>{const a=[];s.forEach(d=>{const v=d.data();if(v&&Number.isInteger(v.c)&&v.c>0&&Array.isArray(v.among)&&v.among.length)a.push({id:d.id,...v})});exps=a.sort((x,y)=>(y.t||0)-(x.t||0));exLoaded=true;renderEx()},()=>{});
  onSnapshot(collection(db,'gallery'),s=>{const g=[];s.forEach(d=>{const v=d.data();if(v&&typeof v.img==='string'&&v.img.startsWith('data:image/'))g.push({id:d.id,...v})});gal=g.sort((x,y)=>(y.t||0)-(x.t||0));galLoaded=true;renderGal()},()=>{});
  onSnapshot(collection(db,'photos'),s=>{const p={};s.forEach(d=>{const v=d.data();if(v&&typeof v.img==='string'&&v.img.startsWith('data:image/'))p[d.id]=v.img});photos=p;render()},()=>{});
}

// accés amagat al panell: 5 tocs seguits al títol
{let n=0,t=0;document.querySelector('header h1').addEventListener('click',()=>{const now=Date.now();n=now-t<800?n+1:1;t=now;if(n>=5){n=0;location.hash='#admin'}})}

// ---------- galeria ----------

function renderGal(){const el=$('#gal');if(!el)return;if(!galLoaded){el.innerHTML='<p class="mut">Carregant…</p>';return}
  if(!gal.length){el.innerHTML='<p class="mut">Encara no hi ha fotos. Penja la primera!</p>';return}
  el.innerHTML=gal.map(g=>'<figure><img src="'+esc(g.img)+'" alt="Foto de '+esc(g.name||'')+'" loading="lazy" data-big="'+esc(g.id)+'">'+((g.by===uid||key)?'<button class="del" data-delg="'+esc(g.id)+'" aria-label="Esborra la foto">×</button>':'')+'<figcaption>'+esc(g.name||'')+'</figcaption></figure>').join('')}
async function shrinkImg(file,max=1400,lim=650000){const url=URL.createObjectURL(file);try{const img=await new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=url});
  let w=img.naturalWidth,h=img.naturalHeight;const m=max/Math.max(w,h);if(m<1){w=Math.round(w*m);h=Math.round(h*m)}
  const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);
  let q=.82,d=c.toDataURL('image/jpeg',q);while(d.length>lim&&q>.35){q-=.08;d=c.toDataURL('image/jpeg',q)}
  if(d.length>lim){c.width=Math.round(w*.7);c.height=Math.round(h*.7);c.getContext('2d').drawImage(img,0,0,c.width,c.height);d=c.toDataURL('image/jpeg',.7)}return d}finally{URL.revokeObjectURL(url)}}
let lbI=0;function lbShow(i){if(!gal.length)return;lbI=(i+gal.length)%gal.length;const d=$('#lb'),g=gal[lbI];d.querySelector('img').src=g.img;d.querySelector('.lbc').textContent=(g.name||'')+' · '+(lbI+1)+'/'+gal.length;d.querySelector('.lbp').hidden=d.querySelector('.lbn').hidden=gal.length<2}
{let x0=null,y0=0;const d=document.getElementById('lb');d.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});d.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))lbShow(lbI+(dx<0?1:-1));else if(dy>90)d.close()});d.addEventListener('cancel',()=>{});addEventListener('keydown',e=>{if(!d.open)return;if(e.key==='ArrowRight')lbShow(lbI+1);if(e.key==='ArrowLeft')lbShow(lbI-1)})}
document.addEventListener('click',e=>{const r=e.target.closest('[data-dlr]');if(!r)return;e.preventDefault();e.stopPropagation();const z=QZ.find(q=>q.id===r.dataset.dlr);if(photos[r.dataset.dlr])dlImg(photos[r.dataset.dlr],z?z.n:'atraccio')},true);
document.addEventListener('click',async e=>{const im=e.target.closest('[data-big]');if(im){lbShow(gal.findIndex(g=>g.id===im.dataset.big));$('#lb').showModal();return}
  const lb=e.target.closest('[data-lb]');if(lb){const k=lb.dataset.lb;if(k==='x')$('#lb').close();else if(k==='d'){const g=gal[lbI];if(g)dlImg(g.img,'foto-'+(g.name||'')+'-'+(lbI+1))}else lbShow(lbI+(k==='n'?1:-1));return}
  if(e.target.id==='lb'){$('#lb').close();return}
  const b=e.target.closest('[data-delg]');if(b){if(!confirm('Vols esborrar aquesta foto?'))return;try{await deleteDoc(doc(db,'gallery',b.dataset.delg));toast('Foto esborrada')}catch(err){fail()}}});
document.addEventListener('change',async e=>{const t=e.target;if(t.id!=='gup'||!t.files||!t.files[0])return;
  if(!players[uid]){toast('Primer tria qui ets a «Preguntes»');t.value='';return}
  toast('Pujant la foto…');try{const d=await shrinkImg(t.files[0]);const id='g'+Date.now()+crypto.getRandomValues(new Uint32Array(1))[0];
    await setDoc(doc(db,'gallery',id),{img:d,by:uid,name:pname(uid),t:Date.now()});toast('Foto penjada!')}catch(err){toast('No s\'ha pogut penjar la foto')}t.value=''});
document.addEventListener('toggle',e=>{const d=e.target;if(d.tagName==='DETAILS'&&d.dataset.z){d.open?openDet.add(d.dataset.z):openDet.delete(d.dataset.z)}},true);

// ---------- origen dels noms ----------
const ORIG={
 pau:['Del llatí <i>Paulus</i>, «petit» o «humil».','És el nom de sant Pau, l\'apòstol que va escampar el cristianisme per mig Mediterrani.'],
 paula:['Femení de Pau, del llatí <i>Paulus</i>: «petita», «humil».','Va ser un nom de família de la noblesa romana (els <i>Paulli</i>).'],
 maria:['De l\'hebreu <i>Miryam</i>. L\'origen és discutit: potser de l\'egipci <i>mry</i>, «estimada».','Un dels noms més posats de tots els temps a Catalunya.'],
 mar:['Del llatí <i>mare</i>, «mar». Sovint és la forma curta de Maria del Mar, la Mare de Déu del Mar.','La basílica de Santa Maria del Mar, al Born, la van pagar els mariners i descarregadors del port.'],
 gerard:['Germànic: <i>ger</i> «llança» + <i>hard</i> «fort». És a dir, «fort amb la llança».','Un nom de guerrer: perfecte per a una muntanya russa.'],
 ramon:['Germànic <i>Raginmund</i>: <i>ragin</i> «consell» + <i>mund</i> «protecció». «El que protegeix amb bon consell».','El portaven els comtes de Barcelona: Ramon Berenguer I, II, III, IV…'],
 octavi:['Del llatí <i>Octavius</i>, de <i>octavus</i>: «el vuitè».','A Roma es posava al vuitè fill. Octavi August va ser el primer emperador.'],
 lluc:['Del grec <i>Loukás</i>, «de Lucània» (sud d\'Itàlia). S\'associa amb el llatí <i>lux</i>, «llum».','Sant Lluc és l\'evangelista patró dels metges i dels pintors.'],
 biel:['Forma curta de Gabriel, de l\'hebreu: «Déu és la meva força».','És molt típic de Mallorca.'],
 queralt:['Ve del santuari de la Mare de Déu de Queralt, a Berga. Probablement de <i>quer</i> «roca, penya» + <i>alt</i>: «la roca alta».','Un nom ben català que no trobaràs gaire fora d\'aquí.'],
 laia:['Diminutiu d\'Eulàlia, del grec <i>eulalos</i>: «la que parla bé».','Santa Eulàlia és la copatrona de Barcelona, amb les seves 13 oques a la Catedral.'],
 ari:['Normalment és la forma curta d\'Ariadna, del grec: «la molt pura».','Ariadna va donar el fil a Teseu per sortir del laberint del Minotaure.'],
 carli:['Diminutiu de Carla o Carles, del germànic <i>karl</i>: «home lliure».','D\'aquí ve Carlemany, Carolus Magnus.'],
 cabanas:['Cognom que ve de <i>cabana</i>, del llatí tardà <i>capanna</i>: «barraca».','Com a renom: el de la cabana. Ideal per fer cua sota teulada.'],
};
const NICK='És un sobrenom de la colla. Segur que hi ha una història darrere… pregunta-li!';
const nrm=x=>String(x||'').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function origHtml(id){const p=players[id]||{};const n=p.name||'';const k=nrm(n).split(/\s+/)[0];const o=ORIG[k];
  return '<h3>'+esc(n)+'</h3>'+(p.orig?'<p class="own"><b>La història:</b> '+esc(p.orig)+'</p>':'')+(o?'<p>'+o[0]+'</p><p class="mut">'+o[1]+'</p>':(p.orig?'':'<p>'+NICK+'</p>'))}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-orig]');if(b){const d=$('#nmd');d.querySelector('.nmc').innerHTML=origHtml(b.dataset.orig);d.showModal();return}
  if(e.target.closest('[data-nmx]')||e.target.id==='nmd'){$('#nmd').close();return}
  const ed=e.target.closest('[data-eorig]');if(ed&&key){const id=ed.dataset.eorig;const t=prompt('Origen o història del nom de '+pname(id)+' (es veurà al rànquing):',(players[id]&&players[id].orig)||'');if(t===null)return;
    try{await updateDoc(doc(db,'players',id),{orig:t.trim().slice(0,300)});toast('Desat')}catch(err){fail()}}});

// ---------- comptes ----------
const eur=c=>(c/100).toLocaleString('ca-ES',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
function parseEur(v){v=String(v||'').trim().replace(/\s|€/g,'');if(/,\d{1,2}$/.test(v))v=v.replace(/\./g,'').replace(',','.');else v=v.replace(/,/g,'');const n=Number(v);return Number.isFinite(n)&&n>0&&n<100000?Math.round(n*100):0}
function shares(e){const n=e.among.length,base=Math.floor(e.c/n);let r=e.c-base*n;return e.among.map(p=>base+(r-->0?1:0))}
function balances(){const b={};for(const p of pIds())b[p]=0;for(const e of exps){b[e.by]=(b[e.by]||0)+e.c;shares(e).forEach((v,i)=>{const p=e.among[i];b[p]=(b[p]||0)-v})}return b}
function greedy(P){const cr=P.filter(x=>x[1]>0).map(x=>[x[0],x[1]]).sort((x,y)=>y[1]-x[1]),dbt=P.filter(x=>x[1]<0).map(x=>[x[0],-x[1]]).sort((x,y)=>y[1]-x[1]),t=[];let i=0,j=0;while(i<dbt.length&&j<cr.length){const m=Math.min(dbt[i][1],cr[j][1]);if(m>0)t.push([dbt[i][0],cr[j][0],m]);dbt[i][1]-=m;cr[j][1]-=m;if(!dbt[i][1])i++;if(!cr[j][1])j++}return t}
function settle(b){const P=Object.entries(b).filter(([,v])=>v);const k=P.length;if(!k)return [];if(k>20)return greedy(P);
  const N=1<<k,sum=new Int32Array(N),dp=new Uint8Array(N);
  for(let m=1;m<N;m++){const lo=m&-m;sum[m]=sum[m^lo]+P[31-Math.clz32(lo)][1]}
  for(let m=1;m<N;m++){let best=0;for(let i=0;i<k;i++)if(m>>i&1){const v=dp[m^(1<<i)];if(v>best)best=v}dp[m]=best+(sum[m]===0?1:0)}
  const groups=[];let m=N-1,prev=m;
  while(m){const z=sum[m]===0?1:0;let i=0;for(;i<k;i++)if(m>>i&1&&dp[m^(1<<i)]+z===dp[m])break;m^=1<<i;if(m===0||sum[m]===0){groups.push(prev^m);prev=m}}
  return groups.flatMap(g=>greedy(P.filter((_,i)=>g>>i&1)))}
function exQuote(){const el=$('#eq');if(!el)return;const n=$('#es')?$('#es').querySelectorAll('input:checked').length:0,c=parseEur($('#ea')&&$('#ea').value);el.textContent=n?(n+(n===1?' persona':' persones')+(c?' · '+eur(Math.round(c/n))+' cadascú':'')):'Tria entre qui es divideix.'}
function renderEx(){const es=$('#es');if(!es||!pLoaded)return;
  const ppl=pIds().slice().sort((a,b)=>pname(a).localeCompare(pname(b)));const sig=ppl.map(p=>p+':'+pname(p)).join('|');
  if(sig!==exPeople){exPeople=sig;const sel=$('#ep'),cur=sel.value||uid;sel.innerHTML=ppl.map(p=>'<option value="'+esc(p)+'">'+esc(pname(p))+'</option>').join('');if(ppl.includes(cur))sel.value=cur;
    es.innerHTML=ppl.map(p=>'<label><input type="checkbox" value="'+esc(p)+'"'+(!exSel||exSel.has(p)?' checked':'')+'>'+esc(pname(p))+'</label>').join('');exQuote()}
  if(!exLoaded)return;
  const b=balances(),list=Object.keys(b).filter(p=>players[p]||b[p]).sort((x,y)=>b[y]-b[x]);const tot=exps.reduce((a,e)=>a+e.c,0);
  let h='<p class="mut" style="margin-top:0">Total gastat: <b>'+eur(tot)+'</b> · '+exps.length+(exps.length===1?' despesa':' despeses')+'</p>';
  h+=list.map(p=>'<div class="bl"><span>'+esc(pname(p))+(p===uid?' (tu)':'')+'</span><b class="'+(b[p]>0?'bpos':b[p]<0?'bneg':'')+'">'+(b[p]>0?'li deuen '+eur(b[p]):b[p]<0?'deu '+eur(-b[p]):'quadrat')+'</b></div>').join('');
  const t=settle(b);h+='<h3>Per quadrar</h3>'+(t.length?'<p class="mut" style="margin-top:0">'+t.length+' pagaments, el mínim possible. Ningú paga i cobra alhora.</p>':'')+(t.length?t.map(([f,to,m])=>'<p class="tr"><b>'+esc(pname(f))+'</b> → <b>'+esc(pname(to))+'</b>: '+eur(m)+'</p>').join(''):'<p class="mut">Tothom està quadrat.</p>');
  $('#bal').innerHTML=h;
  $('#exl').innerHTML=exps.length?exps.map(e=>{const d=new Date(e.t||0);return '<div class="card exi"><div><b>'+esc(e.d||'Despesa')+'</b><p class="mut" style="margin:4px 0 0">Ha pagat '+esc(pname(e.by))+' · '+e.among.length+(e.among.length===1?' persona':' persones')+' ('+eur(Math.round(e.c/e.among.length))+' c/u)<br>'+esc(e.among.map(pname).join(', '))+'<br>'+d.toLocaleDateString('ca-ES',{weekday:'short',day:'numeric'})+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+'</p></div><div style="text-align:right"><div class="amt">'+eur(e.c)+'</div>'+((e.cr===uid||e.by===uid||key)?'<button class="del2" data-delx="'+esc(e.id)+'" aria-label="Esborra la despesa '+esc(e.d||'')+'">×</button>':'')+'</div></div>'}).join(''):'<p class="mut">Encara no hi ha cap despesa.</p>'}
document.addEventListener('input',e=>{if(e.target.id==='ea')exQuote()});
document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#es')){exSel=new Set([...$('#es').querySelectorAll('input:checked')].map(i=>i.value));exQuote()}});
document.addEventListener('click',async e=>{const a=e.target.closest('[data-exall]');if(a){const on=a.dataset.exall==='1';for(const i of $('#es').querySelectorAll('input'))i.checked=on;exSel=on?null:new Set();exQuote();return}
  const x=e.target.closest('[data-delx]');if(x){const ex=exps.find(v=>v.id===x.dataset.delx);if(!ex||!confirm('Vols esborrar «'+(ex.d||'Despesa')+'» ('+eur(ex.c)+')?'))return;try{await deleteDoc(doc(db,'expenses',ex.id));toast('Despesa esborrada')}catch(err){fail()}}});
document.addEventListener('submit',async e=>{if(e.target.id!=='ef')return;e.preventDefault();
  if(!players[uid]){toast('Primer tria qui ets a «Preguntes»');return}
  const d=$('#ec').value.trim().slice(0,60),c=parseEur($('#ea').value),by=$('#ep').value,among=[...$('#es').querySelectorAll('input:checked')].map(i=>i.value);
  if(!d){toast('Posa un concepte');return}if(!c){toast('Import no vàlid');return}if(!among.length){toast('Tria entre qui es divideix');return}if(!players[by]){toast('Tria qui ha pagat');return}
  const b=e.target.querySelector('button:not([type])');b.disabled=true;const id='x'+crypto.getRandomValues(new Uint32Array(2)).join('');
  try{await setDoc(doc(db,'expenses',id),{d,c,by,among,t:Date.now(),cr:uid});$('#ec').value='';$('#ea').value='';if(players[uid])$('#ep').value=uid;exQuote();toast('Despesa afegida: '+eur(c))}catch(err){fail()}finally{b.disabled=false}});
