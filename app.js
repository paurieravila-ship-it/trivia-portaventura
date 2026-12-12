import {firebaseConfig} from './config.js';
import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,doc,collection,onSnapshot,setDoc,updateDoc,deleteDoc} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const Q=[
{"id": "g1", "r": "PortAventura", "q": "Abans de dir-se Port Aventura, amb quin nom es va projectar el parc?", "o": ["Tibi Gardens", "Mediterranean Gardens", "Salou World", "Costa Daurada Park"]},
{"id": "g2", "r": "PortAventura", "q": "Quin grup tenia la participació més gran i gestionava el parc quan va obrir el 1995?", "o": ["Anheuser-Busch", "Universal", "Tussauds Group", "La Caixa"]},
{"id": "g3", "r": "PortAventura", "q": "Amb l'entrada d'Universal a finals dels 90, quin personatge va arribar com a mascota?", "o": ["Scooby-Doo", "L'ós Yogi", "Woody Woodpecker (el Pájaro Loco)", "Popeye"]},
{"id": "g4", "r": "PortAventura", "q": "Quin dia exacte va obrir PortAventura Park?", "o": ["23 d'abril de 1995", "24 de juny de 1995", "11 de setembre de 1995", "1 de maig de 1995"]},
{"id": "g5", "r": "PortAventura", "q": "En quin any Universal va vendre la seva participació a PortAventura?", "o": ["2012", "2001", "2004", "2008"]},
{"id": "sh1", "r": "Shambhala", "q": "Shambhala fa 76 m d'alçada. Quants metres fa la seva caiguda màxima?", "o": ["82 m", "72 m", "76 m", "78 m"]},
{"id": "sh2", "r": "Shambhala", "q": "Quants metres de via té Shambhala, aproximadament?", "o": ["1.164 m", "1.864 m", "1.364 m", "1.564 m"]},
{"id": "sh3", "r": "Shambhala", "q": "Quants passatgers caben en un tren de Shambhala?", "o": ["32", "24", "36", "28"]},
{"id": "sh4", "r": "Shambhala", "q": "Quantes inversions té Shambhala?", "o": ["1", "0", "3", "2"]},
{"id": "sh5", "r": "Shambhala", "q": "Quina capacitat teòrica té Shambhala, en persones per hora?", "o": ["1.680", "1.280", "2.400", "980"]},
{"id": "sh6", "r": "Shambhala", "q": "En quin mes de 2012 es va inaugurar Shambhala?", "o": ["Març", "Maig", "Juliol", "Setembre"]},
{"id": "dk1", "r": "Dragon Khan", "q": "Quants metres de via té Dragon Khan?", "o": ["1.569 m", "869 m", "1.069 m", "1.269 m"]},
{"id": "dk2", "r": "Dragon Khan", "q": "Dragon Khan fa 45 m d'alçada. Quina és la seva caiguda màxima?", "o": ["45 m", "49 m", "54 m", "41 m"]},
{"id": "dk3", "r": "Dragon Khan", "q": "Quants vagons té cada tren de Dragon Khan?", "o": ["7", "5", "8", "6"]},
{"id": "dk4", "r": "Dragon Khan", "q": "Quin d'aquests elements NO té Dragon Khan?", "o": ["Immelmann", "Diving loop", "Zero-G roll", "Cobra roll"]},
{"id": "dk5", "r": "Dragon Khan", "q": "Dragon Khan va tenir el rècord mundial d'inversions fins al 2002. Qui li va prendre?", "o": ["Colossus (Thorpe Park)", "Kingda Ka (Six Flags)", "Silver Star (Europa-Park)", "Nemesis (Alton Towers)"]},
{"id": "fb1", "r": "Furius Baco", "q": "Quina alçada màxima té Furius Baco?", "o": ["44 m", "24 m", "34 m", "14 m"]},
{"id": "fb2", "r": "Furius Baco", "q": "Com es diu el mico de l'inventor que embolica la troca a Furius Baco?", "o": ["Manàs", "Bacus", "Pepet", "Tití"]},
{"id": "fb3", "r": "Furius Baco", "q": "Furius Baco va obrir com la muntanya russa més ràpida d'Europa. Quina li va prendre el rècord el 2009?", "o": ["Formula Rossa", "Ring Racer", "Red Force", "Blue Fire"]},
{"id": "fb4", "r": "Furius Baco", "q": "Quants passatgers seuen a cada fila de Furius Baco?", "o": ["6", "2", "8", "4"]},
{"id": "fb5", "r": "Furius Baco", "q": "Quin model d'Intamin és Furius Baco?", "o": ["Impulse Coaster", "Mega Coaster", "Wing Rider Accelerator", "Blitz Coaster"]},
{"id": "fb6", "r": "Furius Baco", "q": "Quin sistema de llançament fa servir?", "o": ["Volant d'inèrcia", "Motors lineals (LSM)", "Hidràulic", "Aire comprimit"]},
{"id": "hc1", "r": "Hurakan Condor", "q": "Quina alçada total té l'estructura de Hurakan Condor?", "o": ["115 m", "95 m", "125 m", "105 m"]},
{"id": "hc2", "r": "Hurakan Condor", "q": "En una de les modalitats, què fan els seients just abans de deixar-te caure?", "o": ["Es posen cap per avall", "Giren 360°", "S'inclinen cap endavant", "Vibren"]},
{"id": "hc3", "r": "Hurakan Condor", "q": "Quin fabricant va construir Hurakan Condor?", "o": ["Zamperla", "S&S", "Intamin", "B&M"]},
{"id": "hc4", "r": "Hurakan Condor", "q": "En quin any es va inaugurar Hurakan Condor?", "o": ["2013", "2001", "2005", "2009"]},
{"id": "rf1", "r": "Red Force", "q": "Quants metres de via té Red Force?", "o": ["580 m", "880 m", "1.480 m", "1.180 m"]},
{"id": "rf2", "r": "Red Force", "q": "Quin element fa Red Force quan puja als 112 m?", "o": ["Top hat", "Looping", "Cobra roll", "Tirabuixó"]},
{"id": "rf3", "r": "Red Force", "q": "Quin fabricant va construir Red Force?", "o": ["Mack Rides", "Intamin", "B&M", "Vekoma"]},
{"id": "rf4", "r": "Red Force", "q": "En quants segons passa de 0 a 180 km/h?", "o": ["3", "9", "7", "5"]},
{"id": "un1", "r": "Uncharted", "q": "Quants metres de recorregut té Uncharted?", "o": ["873 m", "373 m", "523 m", "673 m"]},
{"id": "un2", "r": "Uncharted", "q": "Quina velocitat màxima assoleix Uncharted?", "o": ["110 km/h", "90 km/h", "50 km/h", "70 km/h"]},
{"id": "un3", "r": "Uncharted", "q": "Quants llançaments té Uncharted?", "o": ["7", "3", "5", "4"]},
{"id": "un4", "r": "Uncharted", "q": "Quin fabricant va fer la muntanya russa d'Uncharted?", "o": ["Vekoma", "Gerstlauer", "Mack Rides", "Intamin"]},
{"id": "un5", "r": "Uncharted", "q": "Quins personatges del videojoc t'acompanyen a Uncharted?", "o": ["Nathan, Elena i Sam", "Nathan, Sully i Chloe", "Lara Croft i Sully", "Nathan i Rafe"]},
{"id": "un6", "r": "Uncharted", "q": "Quina inversió va suposar Uncharted, aproximadament?", "o": ["70 M€", "10 M€", "25 M€", "45 M€"]},
{"id": "un7", "r": "Uncharted", "q": "Quin dia es va inaugurar Uncharted?", "o": ["15 d'abril de 2024", "17 de juny de 2023", "1 de maig de 2023", "23 de juliol de 2022"]},
{"id": "st1", "r": "Stampida", "q": "Quants metres de via té cadascun dels dos circuits de Stampida?", "o": ["953 m", "553 m", "1.253 m", "753 m"]},
{"id": "st2", "r": "Stampida", "q": "Quina velocitat màxima assoleix Stampida?", "o": ["74 km/h", "94 km/h", "64 km/h", "104 km/h"]},
{"id": "st3", "r": "Stampida", "q": "Quin fabricant va construir Stampida?", "o": ["The Gravity Group", "Custom Coasters International", "Rocky Mountain Construction", "Great Coasters International"]},
{"id": "st4", "r": "Stampida", "q": "Quina alçada té Stampida?", "o": ["46 m", "36 m", "16 m", "26 m"]},
{"id": "st5", "r": "Stampida", "q": "En quin any es va inaugurar Stampida?", "o": ["2007", "1995", "1997", "2002"]},
{"id": "ed1", "r": "El Diablo", "q": "A quina àrea del parc és El Diablo – Tren de la Mina?", "o": ["Polynesia", "Far West", "México", "China"]},
{"id": "ed2", "r": "El Diablo", "q": "El Diablo va ser una de les dues muntanyes russes del dia d'obertura. Quina era l'altra?", "o": ["Dragon Khan", "Tomahawk", "Furius Baco", "Stampida"]},
{"id": "tu1", "r": "Tutuki Splash", "q": "A quina àrea del parc és Tutuki Splash?", "o": ["Mediterrània", "México", "China", "Polynesia"]},
{"id": "an1", "r": "Angkor", "q": "A quina àrea del parc és Angkor?", "o": ["México", "China", "Polynesia", "Far West"]},
{"id": "mj1", "r": "Makamanu Jungle", "q": "Quants nivells de recorregut té Makamanu Jungle?", "o": ["3", "4", "6", "2"]},
{"id": "mj2", "r": "Makamanu Jungle", "q": "Quin dia va obrir Makamanu Jungle?", "o": ["1 de juny de 2026", "30 de juliol de 2026", "15 d'agost de 2026", "23 de juliol de 2026"]},
{"id": "cy1", "r": "Caribe Aquatic Park", "q": "Com es diu la water coaster de Coral Bay, estrenada el 2026?", "o": ["Cyclone", "Hurricane", "Typhoon", "Tsunami"]}
];

const ENC={"s":"8sZT9TZz1i82CqXJf0yF+w==","i":"zA1SQU7m5yG6Nrbj","d":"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"};
const QM=Object.fromEntries(Q.map(q=>[q.id,q]));
const RIDES=[...new Set(Q.map(q=>q.r))];
const L='ABCD';
const BEER='<svg class="beer" viewBox="0 0 64 64" aria-label="Líder"><path d="M14 16h30v38a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill="#f5a524"/><path d="M44 24h6a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-6v-6h5a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-5z" fill="currentColor"/><path d="M12 18c0-6 6-10 11-8 3-4 10-4 13 0 5-2 11 2 9 8z" fill="#fff" stroke="#ddd"/></svg>';
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};

let db=null,uid=ls.get('tc-uid'),players={},pLoaded=false,pServer=false,st={open:{},rev:{}},stLoaded=false,key=null,pick={},slow=false,confirmReset=false,noCfg=false;
if(!uid){uid='p'+crypto.getRandomValues(new Uint32Array(2)).join('');ls.set('tc-uid',uid)}
const pending=new Set(),seen=new Set();
let autoOn=ls.get('tc-auto')!=='0',hideInst=ls.get('tc-inst')==='1'||matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',3500)}
function fail(){toast('No s\'ha pogut desar. Revisa la connexió i torna-ho a provar.')}

// install
let deferred=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;const b=$('#instbtn');if(b)b.hidden=false});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

const isAdmin=()=>!!key;
function route(){const h=(location.hash||'#joc').slice(1);const t=['joc','ranking','regles','admin'].includes(h)?h:'joc';
  for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!==t;
  for(const a of document.querySelectorAll('nav a'))a.dataset.t===t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  if(t==='admin')renderAdmin()}
addEventListener('hashchange',route);

const pIds=()=>Object.keys(players);
const pname=id=>(players[id]&&players[id].name)||'Jugador';
const ans=(p,q)=>players[p]&&players[p].ans&&players[p].ans[q];
function firstOk(qid){const r=st.rev[qid];if(!r)return null;let f=null;for(const id of pIds()){const a=ans(id,qid);if(a&&a.o===r.c&&(!f||a.t<f.t))f={id,t:a.t}}return f&&f.id}
function scores(){const res=pIds().map(id=>({id,name:pname(id),pts:0,ok:0}));const by=Object.fromEntries(res.map(r=>[r.id,r]));
  for(const qid in st.rev){const c=st.rev[qid].c;for(const id of pIds()){const a=ans(id,qid);if(a&&a.o===c){by[id].ok++;by[id].pts+=10}}const f=firstOk(qid);if(f)by[f].pts+=5}
  return res.sort((a,b)=>b.pts-a.pts||b.ok-a.ok||a.name.localeCompare(b.name))}

function render(){renderGame();renderRank();renderAdmin()}
function instHtml(){if(hideInst)return '';const t=document.getElementById('inst').innerHTML;return t.replace('id="instbtn" hidden','id="instbtn"'+(deferred?'':' hidden'))}

function renderGame(){const g=$('#game');
  if(noCfg){g.innerHTML='<div class="card"><h3>Falta configurar la base de dades</h3><p>L\'organitzador encara ha d\'afegir la configuració de Firebase.</p></div>';return}
  if(!pLoaded){g.innerHTML='<p class="mut">'+(slow?'Encara no s\'ha pogut connectar amb el joc. Revisa la connexió (a la cua de vegades costa).':'Carregant el joc…')+'</p>';return}
  const me=players[uid];
  if(!me&&!pServer){g.innerHTML='<p class="mut">Comprovant si ja estàs apuntat…</p>';return}
  if(!me){if(!$('#jname'))g.innerHTML=instHtml()+'<div class="card join"><h3>Com et dius?</h3><p class="mut">El nom que veuran els altres al rànquing.</p><form id="jf"><label for="jname" class="mut">Nom o sobrenom</label><input id="jname" maxlength="24" autocomplete="nickname" required><button class="btn" type="submit">Entra al joc</button></form></div>';return}
  const open=Object.keys(st.open).filter(id=>QM[id]&&!st.rev[id]).sort((a,b)=>st.open[a]-st.open[b]);
  const done=Object.keys(st.rev).filter(id=>QM[id]).sort((a,b)=>st.rev[b].t-st.rev[a].t);
  const s=scores();const myPos=s.findIndex(x=>x.id===uid)+1;const mine=s.find(x=>x.id===uid);
  let h=instHtml()+'<div class="row" style="margin:0 0 14px"><span><b>'+esc(me.name)+'</b> · '+(mine?mine.pts:0)+' punts · '+myPos+'a posició</span></div>';
  if(!open.length)h+='<div class="card empty"><svg viewBox="0 0 120 80" aria-hidden="true"><path d="M5 70 C30 70 30 15 55 15 S80 70 115 60" fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/><g stroke="var(--line)" stroke-width="3"><line x1="30" y1="45" x2="30" y2="78"/><line x1="55" y1="18" x2="55" y2="78"/><line x1="85" y1="50" x2="85" y2="78"/></g></svg><h3>Cap pregunta oberta</h3><p class="mut">Quan arribem a la cua d\'una atracció, se\'n desbloquejaran de noves. Mentrestant, mira el rànquing.</p></div>';
  else h+='<h2>Ara a la cua</h2>'+open.map(qCard).join('');
  if(done.length)h+='<h2>Ja revelades</h2>'+done.map(qCard).join('');
  g.innerHTML=h}
function qCard(id){const q=QM[id],a=ans(uid,id),r=st.rev[id];
  let h='<div class="card"><span class="tag">'+esc(q.r)+'</span><p class="q">'+esc(q.q)+'</p><div class="opts">';
  h+=q.o.map((o,i)=>{let cl='',pr='false';if(r){if(i===r.c)cl='ok';else if(a&&a.o===i)cl='ko'}else if(a){pr=a.o===i?'true':'false'}else pr=pick[id]===i?'true':'false';
    return '<button class="opt '+cl+'" data-q="'+id+'" data-i="'+i+'" aria-pressed="'+pr+'"'+(a||r?' disabled':'')+'><b>'+L[i]+'</b><span>'+esc(o)+'</span></button>'}).join('')+'</div>';
  if(r){const ok=a&&a.o===r.c,f=firstOk(id);const pts=ok?(f===uid?15:10):0;
    const who=pIds().filter(p=>{const x=ans(p,id);return x&&x.o===r.c}).map(pname);
    h+='<div class="row"><span class="pts" style="color:'+(ok?'var(--teal)':'var(--redk)')+'">'+(ok?'+'+pts:'0')+' punts</span><span class="mut">'+(a?(ok?(f===uid?'Encert i el més ràpid!':'Encert!'):'Has respost '+L[a.o]+'.'):'No vas respondre.')+'</span></div>';
    if(r.e)h+='<div class="exp">'+esc(r.e)+'</div>';
    h+='<p class="mut" style="margin:10px 0 0">Han encertat: '+(who.length?esc(who.join(', ')):'ningú')+(f?' · Més ràpid: '+esc(pname(f)):'')+'</p>'}
  else if(a){const miss=pIds().filter(p=>!ans(p,id));h+='<div class="wait">Resposta enviada. Esperant la resta ('+(pIds().length-miss.length)+'/'+pIds().length+')'+(miss.length?' · Falta: '+esc(miss.map(pname).join(', ')):'')+'</div>'}
  else h+='<div class="row"><button class="btn" data-send="'+id+'"'+(pick[id]===undefined?' disabled':'')+'>Envia resposta</button><span class="mut">Un cop enviada no es pot canviar.</span></div>';
  return h+'</div>'}

function renderRank(){const el=$('#rank');if(!pLoaded)return;
  const s=scores();if(!s.length){el.innerHTML='<p class="mut">Encara no hi ha ningú apuntat.</p>';return}
  const max=Math.max(1,...s.map(x=>x.pts));const nRev=Object.keys(st.rev).length;let pos=0,last=null;
  el.innerHTML='<p class="mut">'+nRev+' preguntes revelades · '+s.length+' jugadors</p>'+s.map((x,i)=>{if(!last||x.pts!==last.pts||x.ok!==last.ok)pos=i+1;last=x;
    return '<div class="rk'+(x.id===uid?' me':'')+'"><span class="pos">'+pos+'</span><span class="nm">'+esc(x.name)+(pos===1&&x.pts>0?BEER:'')+'</span><span class="pts">'+x.pts+'</span><span class="bar"><i style="width:'+(x.pts/max*100)+'%"></i></span><span class="mut" style="grid-column:2/4">'+x.ok+' encerts</span></div>'}).join('')}

function renderAdmin(){const el=$('#adm');if(!el||$('#admin').hidden)return;
  if(!key){if(!$('#apass'))el.innerHTML='<div class="card adm-in"><h2>Panell master</h2><p>Escriu la contrasenya d\'organitzador. Només cal fer-ho un cop en aquest mòbil.</p><form id="af"><label for="apass" class="mut">Contrasenya</label><input id="apass" autocomplete="current-password" autocapitalize="none"><button class="btn" type="submit">Entra</button></form></div>';return}
  if(!stLoaded||!pLoaded){el.innerHTML='<p class="mut">Carregant…</p>';return}
  const n=pIds().length;
  let h='<h2>Panell master</h2><div class="card"><label class="sw"><input type="checkbox" id="auto"'+(autoOn?' checked':'')+'> Revela automàticament quan han respost tots</label><p class="mut" style="margin:4px 0 12px">Funciona mentre tinguis aquesta pantalla oberta. Si no, fes servir «Revela ara».</p><h3>Jugadors ('+n+')</h3><div class="pl" style="margin-top:8px">'+(n?pIds().map(id=>'<span>'+esc(pname(id))+'<button data-kick="'+esc(id)+'" aria-label="Treu '+esc(pname(id))+'">×</button></span>').join(''):'<span class="mut">Ningú encara</span>')+'</div></div>';
  for(const r of RIDES){const qs=Q.filter(q=>q.r===r);const locked=qs.filter(q=>!st.open[q.id]).length;
    h+='<div class="card ride"><div class="rh"><h3>'+esc(r)+'</h3>'+(locked?'<button class="btn alt" data-ride="'+esc(r)+'">Desbloqueja totes ('+locked+')</button>':'')+'</div>';
    h+=qs.map(q=>{const o=st.open[q.id],rv=st.rev[q.id];const c=pIds().filter(p=>ans(p,q.id)).length;
      const chip=rv?'<span class="chip done">Revelada</span>':o?'<span class="chip open">Oberta · '+c+'/'+n+'</span>':'<span class="chip">Bloquejada</span>';
      const b=rv?'':o?'<button class="btn" data-rev="'+q.id+'">Revela ara</button>':'<button class="btn alt" data-open="'+q.id+'">Desbloqueja</button>';
      const sb=o||rv?'<button class="btn ghost" data-see="'+q.id+'">'+(seen.has(q.id)?'Amaga respostes':'Veure respostes')+'</button>':'';
      return '<div class="aq"><div>'+esc(q.q)+'<div style="margin-top:4px">'+chip+'</div>'+(seen.has(q.id)?seeBox(q):'')+'</div><div class="row" style="margin:0;justify-content:flex-end">'+b+sb+'</div></div>'}).join('')+'</div>'}
  h+='<div class="card"><h3>Reiniciar</h3><p class="mut">Torna a bloquejar totes les preguntes i esborra les respostes. Els jugadors es mantenen.</p><button class="btn ghost" id="reset">'+(confirmReset?'Segur? Prem per confirmar':'Reinicia la partida')+'</button></div>';
  h+='<p class="mut"><button class="btn ghost" id="logout">Surt del panell en aquest mòbil</button></p>';
  el.innerHTML=h}
function seeBox(q){const c=key[q.id]?key[q.id].c:-1;
  let h='<div class="see">'+q.o.map((o,i)=>{const w=pIds().filter(p=>{const a=ans(p,q.id);return a&&a.o===i}).map(pname);
    return '<div'+(i===c?' class="c"':'')+'><b>'+L[i]+'</b> '+esc(o)+(i===c?' ✓':'')+' — '+(w.length?esc(w.join(', ')):'<span class="mut">ningú</span>')+'</div>'}).join('');
  const miss=pIds().filter(p=>!ans(p,q.id)).map(pname);
  if(miss.length)h+='<div class="mut">Sense respondre: '+esc(miss.join(', '))+'</div>';
  return h+'</div>'}

async function decrypt(pass){const b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b(ENC.s),iterations:250000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b(ENC.i)},k,b(ENC.d))))}

let wq=Promise.resolve();
function saveState(next){st=next;render();wq=wq.then(()=>setDoc(doc(db,'game','state'),next)).catch(fail);return wq}
function unlock(ids){const open={...st.open};const t=Date.now();ids.forEach((id,i)=>{if(!open[id])open[id]=t+i});saveState({open,rev:{...st.rev}})}
function reveal(id){if(!key||!key[id]||st.rev[id])return;pending.add(id);saveState({open:{...st.open},rev:{...st.rev,[id]:{c:key[id].c,e:key[id].e||'',t:Date.now()}}}).finally(()=>pending.delete(id))}
function autoCheck(){if(!autoOn||!key||!stLoaded||!pServer)return;const ids=pIds();if(!ids.length)return;
  for(const q in st.open){if(st.rev[q]||pending.has(q)||!key[q])continue;if(ids.every(p=>ans(p,q)))reveal(q)}}

document.addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;
  if(t.id==='instok'){hideInst=true;ls.set('tc-inst','1');renderGame();return}
  if(t.id==='instbtn'&&deferred){deferred.prompt();deferred=null;return}
  if(t.dataset.q&&!t.disabled){pick[t.dataset.q]=+t.dataset.i;renderGame();return}
  if(t.dataset.send){const id=t.dataset.send,i=pick[id];if(i===undefined)return;t.disabled=true;
    try{await updateDoc(doc(db,'players',uid),{['ans.'+id]:{o:i,t:Date.now()}})}catch(err){t.disabled=false;fail()}return}
  if(!isAdmin())return;
  if(t.dataset.open){unlock([t.dataset.open]);return}
  if(t.dataset.ride){unlock(Q.filter(q=>q.r===t.dataset.ride).map(q=>q.id));return}
  if(t.dataset.rev){reveal(t.dataset.rev);return}
  if(t.dataset.see){const id=t.dataset.see;seen.has(id)?seen.delete(id):seen.add(id);renderAdmin();return}
  if(t.dataset.kick){try{await deleteDoc(doc(db,'players',t.dataset.kick))}catch(err){fail()}return}
  if(t.id==='logout'){key=null;ls.del('tc-pass');renderAdmin();return}
  if(t.id==='reset'){if(!confirmReset){confirmReset=true;renderAdmin();setTimeout(()=>{confirmReset=false;renderAdmin()},5000);return}
    confirmReset=false;await saveState({open:{},rev:{}});for(const id of pIds()){try{await setDoc(doc(db,'players',id),{name:pname(id),ans:{},joined:players[id].joined||Date.now()})}catch(err){fail()}}toast('Partida reiniciada')}
});
document.addEventListener('change',e=>{if(e.target.id==='auto'){autoOn=e.target.checked;ls.set('tc-auto',autoOn?'1':'0');autoCheck()}});
document.addEventListener('submit',async e=>{e.preventDefault();
  if(e.target.id==='jf'){const n=$('#jname').value.trim().slice(0,24);if(!n||!db)return;const b=e.target.querySelector('button');b.disabled=true;
    try{await setDoc(doc(db,'players',uid),{name:n,ans:{},joined:Date.now()})}catch(err){b.disabled=false;fail()}}
  if(e.target.id==='af'){const p=$('#apass').value.trim();const b=e.target.querySelector('button');b.disabled=true;
    try{key=await decrypt(p);ls.set('tc-pass',p);renderAdmin();autoCheck()}catch(err){b.disabled=false;toast('Contrasenya incorrecta')}}
});

route();render();
const saved=ls.get('tc-pass');if(saved)decrypt(saved).then(k=>{key=k;render();autoCheck()}).catch(()=>ls.del('tc-pass'));
if(!firebaseConfig){noCfg=true;render()}else{
  const timer=setTimeout(()=>{slow=true;render()},10000);
  const app=initializeApp(firebaseConfig);
  try{db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})})}catch(e){db=initializeFirestore(app,{})}
  onSnapshot(collection(db,'players'),{includeMetadataChanges:true},s=>{const p={};s.forEach(d=>p[d.id]=d.data());players=p;pLoaded=true;if(!s.metadata.fromCache){pServer=true;clearTimeout(timer);slow=false}render();autoCheck()},()=>{slow=true;render()});
  onSnapshot(doc(db,'game','state'),s=>{const d=s.exists()?s.data():{};st={open:{...(d.open||{})},rev:{...(d.rev||{})}};stLoaded=true;render();autoCheck()},()=>{});
}
