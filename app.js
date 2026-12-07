/* Hra: Století v kapse */
(()=>{
const R='#d7141a';
const VERSION='1.16'; // při vydání zvýšit spolu s V v sw.js
const ICON={
 flag:`<rect x="10" y="8" width="5" height="66" fill="currentColor"/><path d="M15 12h54v36H15z" fill="#fff"/><path d="M15 30h54v18H15z" fill="${R}"/><path d="M15 12l27 18-27 18z" fill="#11457e" stroke="#fff" stroke-width="2"/>`,
 hat:`<ellipse cx="40" cy="58" rx="32" ry="8" fill="currentColor"/><path d="M22 58c0-26 6-38 18-38s18 12 18 38z" fill="currentColor"/><rect x="22" y="46" width="36" height="6" fill="${R}"/>`,
 book:`<path d="M10 18c12-4 22-2 30 4v44c-8-6-18-8-30-4z" fill="currentColor"/><path d="M70 18c-12-4-22-2-30 4v44c8-6 18-8 30-4z" fill="currentColor" opacity=".7"/>`,
 people:`<g fill="currentColor"><circle cx="20" cy="30" r="8"/><circle cx="40" cy="24" r="9"/><circle cx="60" cy="30" r="8"/><path d="M8 66c0-14 6-22 12-22s12 8 12 22zM27 66c0-18 6-28 13-28s13 10 13 28zM48 66c0-14 6-22 12-22s12 8 12 22z"/></g>`,
 shoe:`<path d="M10 50V28h18c4 10 14 14 30 16 8 1 12 6 12 12H10z" fill="currentColor"/><rect x="10" y="56" width="60" height="6" fill="${R}"/>`,
 cloud:`<path d="M20 52a14 14 0 0 1 4-27 18 18 0 0 1 34 4 12 12 0 0 1 2 23z" fill="currentColor"/><path d="M38 54l-6 14h8l-4 10 12-16h-8l4-8z" fill="#ffd400"/>`,
 map:`<path d="M10 18l20-6 20 6 20-6v50l-20 6-20-6-20 6z" fill="currentColor"/><path d="M30 12v50M50 18v50" stroke="${R}" stroke-width="3"/>`,
 bunker:`<path d="M8 66l8-26h48l8 26z" fill="currentColor"/><rect x="28" y="48" width="24" height="6" rx="2" fill="${R}"/><path d="M16 40c6-10 42-10 48 0" fill="currentColor"/>`,
 pen:`<path d="M54 10l16 16-36 36-20 4 4-20z" fill="currentColor"/><path d="M18 50l12 12" stroke="${R}" stroke-width="4"/>`,
 cut:`<circle cx="22" cy="58" r="10" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="58" cy="58" r="10" fill="none" stroke="currentColor" stroke-width="6"/><path d="M28 50L60 10M52 50L20 10" stroke="currentColor" stroke-width="6"/><path d="M6 30h68" stroke="${R}" stroke-width="3" stroke-dasharray="6 5"/>`,
 snow:`<g stroke="currentColor" stroke-width="6" stroke-linecap="round"><path d="M40 10v60M14 25l52 30M66 25L14 55"/></g><circle cx="40" cy="40" r="7" fill="${R}"/>`,
 plane:`<path d="M40 6c4 0 6 6 6 14v12l26 14v8l-26-6v14l8 6v6l-14-4-14 4v-6l8-6V48L8 54v-8l26-14V20c0-8 2-14 6-14z" fill="currentColor"/><circle cx="40" cy="26" r="3" fill="${R}"/>`,
 target:`<circle cx="40" cy="40" r="30" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="40" cy="40" r="16" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="40" cy="40" r="5" fill="${R}"/>`,
 candle:`<rect x="30" y="34" width="20" height="40" rx="3" fill="currentColor"/><path d="M40 6c8 10 8 18 0 24-8-6-8-14 0-24z" fill="#ffb300"/><path d="M40 16c3 5 3 9 0 12-3-3-3-7 0-12z" fill="${R}"/>`,
 vote:`<rect x="12" y="38" width="56" height="34" rx="4" fill="currentColor"/><rect x="24" y="8" width="32" height="40" rx="2" fill="#fff"/><path d="M30 28l7 7 13-16" stroke="${R}" stroke-width="5" fill="none"/><rect x="20" y="44" width="40" height="5" fill="${R}"/>`,
 phone:`<path d="M10 30c0-10 60-10 60 0v8H54v-8H26v8H10z" fill="currentColor"/><path d="M22 42h36l8 28H14z" fill="currentColor"/><circle cx="40" cy="56" r="8" fill="${R}"/>`,
 fist:`<rect x="18" y="20" width="44" height="30" rx="8" fill="currentColor"/><path d="M26 50h28v24H26z" fill="currentColor"/><path d="M29 20v14M40 20v14M51 20v14" stroke="${R}" stroke-width="3"/>`,
 tractor:`<rect x="12" y="34" width="36" height="16" fill="currentColor"/><rect x="34" y="18" width="18" height="18" fill="currentColor"/><circle cx="54" cy="56" r="14" fill="currentColor"/><circle cx="20" cy="60" r="10" fill="currentColor"/><circle cx="54" cy="56" r="5" fill="${R}"/>`,
 coin:`<circle cx="40" cy="40" r="30" fill="currentColor"/><circle cx="40" cy="40" r="22" fill="none" stroke="${R}" stroke-width="4"/><text x="40" y="50" text-anchor="middle" font-size="26" font-weight="900" fill="${R}">Kč</text>`,
 statue:`<rect x="10" y="62" width="60" height="10" fill="currentColor"/><g fill="currentColor"><rect x="30" y="20" width="20" height="42"/><circle cx="40" cy="12" r="8"/><rect x="14" y="34" width="12" height="28"/><rect x="54" y="34" width="12" height="28"/></g><rect x="30" y="30" width="20" height="4" fill="${R}"/>`,
 film:`<rect x="8" y="18" width="64" height="44" rx="4" fill="currentColor"/><g fill="${R}">${[14,28,42,56].map(x=>`<rect x="${x}" y="22" width="8" height="6"/><rect x="${x}" y="52" width="8" height="6"/>`).join('')}</g>`,
 flower:`<g fill="currentColor"><circle cx="40" cy="22" r="11"/><circle cx="24" cy="36" r="11"/><circle cx="56" cy="36" r="11"/><circle cx="30" cy="52" r="11"/><circle cx="50" cy="52" r="11"/></g><circle cx="40" cy="40" r="8" fill="${R}"/>`,
 tank:`<rect x="8" y="44" width="64" height="20" rx="10" fill="currentColor"/><rect x="18" y="30" width="34" height="16" rx="4" fill="currentColor"/><rect x="50" y="34" width="26" height="5" fill="currentColor"/><g fill="${R}"><circle cx="20" cy="54" r="4"/><circle cx="34" cy="54" r="4"/><circle cx="48" cy="54" r="4"/><circle cx="62" cy="54" r="4"/></g>`,
 sign:`<rect x="36" y="20" width="6" height="56" fill="currentColor"/><path d="M10 12h50l12 10-12 10H10z" fill="currentColor"/><path d="M20 22h28" stroke="${R}" stroke-width="4"/>`,
 puck:`<ellipse cx="40" cy="52" rx="28" ry="10" fill="currentColor"/><rect x="12" y="40" width="56" height="12" fill="currentColor"/><ellipse cx="40" cy="40" rx="28" ry="10" fill="${R}"/>`,
 house:`<path d="M8 40L40 12l32 28z" fill="${R}"/><rect x="16" y="38" width="48" height="34" fill="currentColor"/><rect x="34" y="50" width="12" height="22" fill="${R}"/>`,
 eye:`<path d="M6 40c18-26 50-26 68 0-18 26-50 26-68 0z" fill="currentColor"/><circle cx="40" cy="40" r="12" fill="${R}"/>`,
 clock:`<circle cx="40" cy="40" r="30" fill="currentColor"/><path d="M40 22v20l12 8" stroke="${R}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
 castle:`<path d="M8 72V34h10v8h8v-8h10v8h8v-8h10v8h8v-8h10v38z" fill="currentColor"/><rect x="34" y="12" width="12" height="22" fill="currentColor"/><path d="M46 12h14l-4 5 4 5H46z" fill="${R}"/><rect x="34" y="52" width="12" height="20" fill="${R}"/>`,
 wave:`<path d="M4 44c10-10 18-10 26 0s18 10 26 0 16-10 20-4v36H4z" fill="currentColor"/><path d="M4 30c10-10 18-10 26 0s18 10 26 0 16-10 20-4" stroke="${R}" stroke-width="5" fill="none"/>`,
 shield:`<path d="M40 6l28 10v22c0 18-12 30-28 36C24 68 12 56 12 38V16z" fill="currentColor"/><path d="M40 22l5 10h11l-9 7 4 11-11-7-11 7 4-11-9-7h11z" fill="${R}"/>`,
 stars:`<circle cx="40" cy="40" r="32" fill="currentColor"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<circle cx="${(40+21*Math.cos(a)).toFixed(1)}" cy="${(40+21*Math.sin(a)).toFixed(1)}" r="3.5" fill="#ffd400"/>`}).join('')}`,
 parachute:`<path d="M8 34C8 12 72 12 72 34c-5-4-11-4-16 0-5-4-11-4-16 0-5-4-11-4-16 0-5-4-11-4-16 0z" fill="currentColor"/><g stroke="currentColor" stroke-width="2.2" fill="none"><path d="M8 34l29 26M24 34l14 26M56 34L42 60M72 34L43 60"/></g><circle cx="40" cy="60" r="5" fill="${R}"/><rect x="36" y="64" width="8" height="12" rx="3" fill="${R}"/>`,
 key:`<circle cx="26" cy="40" r="14" fill="none" stroke="currentColor" stroke-width="8"/><rect x="38" y="36" width="36" height="8" rx="2" fill="currentColor"/><rect x="58" y="42" width="6" height="12" rx="1" fill="currentColor"/><rect x="67" y="42" width="6" height="8" rx="1" fill="currentColor"/><circle cx="26" cy="40" r="4" fill="${R}"/>`,
 star:`<path d="${(()=>{let d="";for(let i=0;i<10;i++){const r=i%2?14:32,a=-Math.PI/2+i*Math.PI/5;d+=(i?"L":"M")+(40+r*Math.cos(a)).toFixed(1)+" "+(42+r*Math.sin(a)).toFixed(1)}return d+"Z"})()}" fill="${R}" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>`,
 check:`<path d="M16 42l16 16 32-34" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`,
 bolt:`<path d="M47 4L16 46h21l-6 30 33-44H42z" fill="#ffd400" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`,
 flame:`<path d="M40 4c4 14 22 22 22 42a22 22 0 0 1-44 0c0-10 6-16 10-22 1 8 4 12 8 13-2-12 0-24 4-33z" fill="#ffb300"/><path d="M40 40c2 7 10 10 10 19a10 10 0 0 1-20 0c0-6 6-10 10-19z" fill="${R}"/>`
};
const ico=k=>`<svg viewBox="0 0 80 80" aria-hidden="true">${ICON[k]||ICON.flag}</svg>`;
const BIC={1:"flag",2:"bunker",3:"parachute",4:"fist",5:"star",6:"sign",7:"house",8:"key",9:"coin",10:"stars",perfect:"check",combo:"bolt",streak:"flame"};
const medal=(k,got,sp)=>`<svg class="mdl ${got?"got":""} ${sp?"sp":""}" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="39" class="m1"/><circle cx="40" cy="40" r="31" class="m2"/><g class="mi" transform="translate(19 19) scale(.525)">${ICON[BIC[k]]||""}</g></svg>`;
const SPECIAL=[{id:"perfect",i:"✓",n:"Bez chyby",d:"Kapitola bez jediné chyby"},{id:"combo",i:"×5",n:"Kombo ×5",d:"Pět správně za sebou"},{id:"streak",i:"3",n:"Tři dny v kuse",d:"Hraj tři dny po sobě"}];
const $=s=>document.querySelector(s);
const today=()=>new Date().toISOString().slice(0,10);
let S={xp:0,streak:0,last:"",done:{},badges:[],wrong:{}};
try{const r=localStorage.getItem("stoleti");if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
if(S.badges.includes("b1")){S.badges=S.badges.map(b=>({b1:"c1",b2:"perfect",b3:"combo",b4:"streak"}[b]||b))}
const save=()=>{try{localStorage.setItem("stoleti",JSON.stringify(S))}catch(e){};window.Sync&&Sync.push(S)};
const lvl=()=>1+Math.floor(S.xp/150);
const app=$("#app");
let CH=[],G=null,pick=null,MAP=null;
const award=id=>{if(S.badges.includes(id))return false;S.badges.push(id);return true};
const isOpen=c=>c.id===1||!!S.done[c.id-1];
function tickStreak(){const t=today();if(S.last===t)return;const y=new Date(Date.now()-864e5).toISOString().slice(0,10);S.streak=S.last===y?S.streak+1:1;S.last=t;if(S.streak>=3)award("streak")}
function stats(){return `<div class="stats">${window.Sync?Sync.chip():""}<span class="chip">Úroveň ${lvl()}</span><span class="chip" id="xpc"><b>${S.xp}</b> XP</span><span class="chip">🔥 ${S.streak}</span></div>`}
function tramScene(){return `<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <g fill="currentColor" opacity=".14"><rect x="10" y="40" width="40" height="80"/><rect x="56" y="22" width="30" height="98"/><path d="M92 120V50l20-26 20 26v70z"/><rect x="140" y="56" width="50" height="64"/><path d="M300 120V60h20V30l8-14 8 14v30h20v60z"/><rect x="362" y="44" width="34" height="76"/></g>
 <line x1="0" y1="30" x2="400" y2="30" stroke="currentColor" stroke-width="1.5" opacity=".5"/><rect x="0" y="104" width="400" height="4" fill="currentColor" opacity=".5"/>
 <g class="tramg"><g transform="translate(150 50)"><line x1="40" y1="-20" x2="30" y2="6" stroke="currentColor" stroke-width="2"/><rect x="0" y="6" width="110" height="44" rx="10" fill="${R}"/><rect x="0" y="30" width="110" height="7" fill="#f4efe2"/><g fill="#f4efe2">${[10,34,58,82].map(x=>`<rect x="${x}" y="12" width="18" height="13" rx="2"/>`).join("")}</g><circle cx="24" cy="52" r="6" fill="#0c1424"/><circle cx="86" cy="52" r="6" fill="#0c1424"/></g></g></svg>`}
const count=(c,k)=>c.items.filter(x=>x.k===k).length;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n)=>shuf(a).slice(0,n);
const cnt=(a,k)=>a.filter(x=>x.k===k).length;
const hsh=t=>{let h=5381;for(const ch of t)h=(h*33+ch.charCodeAt(0))>>>0;return h.toString(36)};
const qid=q=>q.k+":"+hsh(q.s||q.q||(q.c&&q.c.join("|"))||(q.p&&q.p.map(x=>x.l).join("|"))||(q.items&&q.items.map(x=>x.t).join("|"))||(q.a&&q.b?q.a.t+"|"+q.b.t:""));
const dayPlus=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
const dueList=()=>Object.entries(S.wrong||{}).filter(([,w])=>w.due<=today());
function makeEarlier(ch){
 const pool=ch.items.filter(x=>x.k==="order"||x.k==="seq").flatMap(x=>x.items);
 for(let t=0;t<30;t++){const [a,b]=pickN(pool,2);if(a&&b&&a.t!==b.t&&ykey(a.y)!==ykey(b.y))return [{k:"earlier",a,b}]}
 return [];
}
function buildRun(ch){
 const by=k=>ch.items.filter(x=>x.k===k);
 const mid=shuf([...pickN(by("tf"),3),...pickN(by("who"),2),...makeEarlier(ch),...pickN(by("pairs"),1),...pickN(by("seq"),1),...pickN(by("map"),1)]);
 return [...by("story"),...by("order"),...mid,...pickN(by("mc"),4)];
}
const REG={sudety:"Sudety (pohraničí)",tesin:"Těšínsko",jadro:"Vnitrozemí Čech a Moravy",jih:"Jih Slovenska",slovensko:"Slovensko",podkarpatska:"Podkarpatská Rus"};

const MON=["leden","únor","březen","duben","květen","červen","červenec","srpen","září","říjen","listopad","prosinec"];
const MON2=["led","úno","bře","dub","kvě","čvn","čvc","srp","zář","říj","lis","pro"];
const dval=d=>{const [y,m,dd]=d.split("-").map(Number);return y+((m||1)-1+((dd||1)-1)/31)/12};
const MONG=["ledna","února","března","dubna","května","června","července","srpna","září","října","listopadu","prosince"];
const dlab=it=>{if(it.l)return it.l;const [y,m,dd]=it.d.split("-").map(Number);return dd?`${dd}. ${MONG[m-1]} ${y}`:m?`${MON[m-1]} ${y}`:`${y}`};
function timeline(ch,cur){
 const st=ch.items.filter(x=>x.k==="story"&&x.d);if(!st.length)return "";
 const vs=st.map(x=>dval(x.d));let lo=Math.min(...vs),hi=Math.max(...vs);
 const span0=hi-lo,pad=Math.max(span0*.08,.08);lo-=pad;hi+=pad;const span=hi-lo;
 const pos=v=>((v-lo)/span*100).toFixed(2);
 let ticks="";
 if(span<=2){const step=Math.max(1,Math.ceil(span*12/7));for(let t=Math.ceil(lo*12);t<=hi*12;t++){const y=Math.floor(t/12),m=t-y*12;const big=m===0;if(t%step&&!big)continue;ticks+=`<span class="tk ${big?"big":""}" style="left:${pos(t/12)}%"><i></i><b>${big?y:MON2[m]}</b></span>`}}
 else{const step=span<=8?1:span<=16?2:5;for(let y=Math.ceil(lo);y<=hi;y++){const lab=y%step===0;ticks+=`<span class="tk ${lab?"big":""}" style="left:${pos(y)}%"><i></i>${lab?`<b>${y}</b>`:""}</span>`}}
 const ci=st.indexOf(cur),p=pos(dval(cur.d));
 const dots=st.map((x,j)=>`<span class="dot ${j<ci?"past":j===ci?"now":""}" style="left:${pos(dval(x.d))}%"></span>`).join("");
 const from=G.tl!=null?G.tl:pos(dval(st[0].d)-span*.06);G.tl=p;
 return `<div class="tline" role="img" aria-label="Časová osa: ${dlab(cur)}" data-to="${p}">
  <div class="tl-track">${ticks}<span class="tl-line"></span>${dots}
   <span class="tl-mk" style="left:${from}%"><span class="tl-lab">${dlab(cur)}</span><svg viewBox="0 0 40 22" aria-hidden="true"><line x1="22" y1="0" x2="18" y2="5" stroke="currentColor" stroke-width="1.6"/><rect x="2" y="5" width="36" height="13" rx="4" fill="${R}"/><rect x="2" y="12" width="36" height="2.4" fill="#f4efe2"/><g fill="#f4efe2"><rect x="6" y="7.5" width="6" height="3.5" rx="1"/><rect x="14" y="7.5" width="6" height="3.5" rx="1"/><rect x="22" y="7.5" width="6" height="3.5" rx="1"/><rect x="30" y="7.5" width="5" height="3.5" rx="1"/></g><circle cx="11" cy="19" r="2.4" fill="#0c1424"/><circle cx="29" cy="19" r="2.4" fill="#0c1424"/></svg></span>
  </div></div>`;
}


window.goHome=()=>home();
function home(){
 const next=CH.find(c=>isOpen(c)&&!S.done[c.id])||CH[CH.length-1];
 const ch=CH.find(c=>c.id===pick&&isOpen(c))||next,best=S.done[ch.id];
 const nDone=Object.keys(S.done).length;
 const rows=CH.map((c,i)=>{
  const done=!!S.done[c.id],open=isOpen(c),cur=c.id===ch.id;
  return `<li class="row ${done?"done":""} ${cur?"cur":""} ${open?"":"lock"}" style="animation-delay:${i*40}ms">
   <span class="mk">${done&&!cur?"✓":open?c.id:"🔒"}</span>
   <${open?`button class="rt rb" data-c="${c.id}"`:`div class="rt"`}><span class="yr">${c.y}</span>${cur?`<span class="tag">Vybráno</span>`:done?`<span class="tag ok">${S.done[c.id].score}/${S.done[c.id].max} bodů</span>`:open?`<span class="tag">Otevřeno</span>`:""}<span class="nm">${c.n}</span><span class="small">${c.t}</span></${open?"button":"div"}></li>`}).join("");
 app.innerHTML=`<div class="top"><span class="logo">Století v kapse</span>${stats()}</div>
 <div class="home"><div class="col1">
  <section class="hero"><div class="scene">${tramScene()}</div><div class="body">
   <div class="lbl">Zastávka ${ch.id} z ${CH.length} · ${ch.y}</div><h2>${ch.n}</h2>
   <p>${count(ch,"story")} krátkých příběhů, minihry a boss kvíz. Pokaždé trochu jiné otázky.</p>
   <div class="meter"><i style="width:${best?Math.round(best.score/best.max*100):0}%"></i></div>
   <button class="btn red wide" id="go">${best?`Jet znovu · nejlépe ${best.score}/${best.max}`:"Nastoupit"}</button>
  </div></section>
  ${(()=>{const all=Object.keys(S.wrong||{}).length,due=dueList().length;if(!all)return "";return `<section class="opr ${due?"":"wait"}"><div><b>Opravna</b><span class="small">${due?`${due} ${due===1?"otázka čeká":due<5?"otázky čekají":"otázek čeká"} na zopakování`:`${all} ${all===1?"otázka se vrátí":all<5?"otázky se vrátí":"otázek se vrátí"} za pár dní`}</span></div>${due?`<button class="btn" id="opr">Opakovat</button>`:""}</section>`})()}
  <section style="margin-top:28px"><h3>Odznaky</h3><p class="sub">Získáno ${S.badges.length} z ${CH.length+SPECIAL.length}</p>
   <div class="medals">${CH.map(c=>{const g=S.badges.includes("c"+c.id);return `<div class="medal ${g?"got":""}" title="${c.badge.n}">${medal(c.id,g)}<span>${g?c.badge.n:"Zastávka "+c.id}</span></div>`}).join("")}</div>
   <div class="badges" style="margin-top:10px">${SPECIAL.map(b=>`<div class="badge ${S.badges.includes(b.id)?"got":""}">${medal(b.id,S.badges.includes(b.id),1)}<span><b>${b.n}</b>${b.d}</span></div>`).join("")}</div></section>
 </div>
 <section><h3>Celá trasa 1918 → 2010</h3><p class="sub">Projeto ${nDone} z ${CH.length} zastávek</p><ol class="route">${rows}</ol></section></div>
 <footer class="foot">Století v kapse · verze ${VERSION}</footer>`;
 $("#go").onclick=()=>start(ch);
 if($("#opr"))$("#opr").onclick=startReview;
 app.querySelectorAll(".rb").forEach(b=>b.onclick=()=>{pick=+b.dataset.c;home();if(innerWidth<820)scrollTo({top:0,behavior:"smooth"})});
}

function start(ch){G={ch,items:buildRun(ch),i:0,score:0,max:0,combo:0,err:0,tl:null};tickStreak();save();step()}
function startReview(){const due=shuf(dueList()).slice(0,10);if(!due.length)return home();G={ch:{id:0,n:"Opravna"},review:true,items:due.map(([,w])=>w.q),i:0,score:0,max:0,combo:0,err:0,fixed:0,tl:null};tickStreak();save();step()}
function setBar(html){const b=$("#abar");b.className="abar";b.innerHTML=`<div class="abin">${html||""}</div>`}
function updCombo(pop){const c=$("#cmb");if(!c)return;const on=G&&G.combo>=3;c.hidden=!on;if(on){c.textContent=`⚡ ${G.combo}× v řadě`;if(pop){c.classList.remove("pop");void c.offsetWidth;c.classList.add("pop")}}}
function step(){
 const it=G.items,s=it[G.i];if(!s)return finish();
 const pr=Math.round(G.i/it.length*100),prev=G.i?Math.round((G.i-1)/it.length*100):0;
 const nStory=cnt(it,"story"),storyN=it.slice(0,G.i+1).filter(x=>x.k==="story").length;
 const opts=s.o?`<div class="opts">${s.o.map((o,j)=>`<button class="opt" data-v="${j}">${o}</button>`).join("")}</div>`:"";
 let body="";
 if(s.k==="story")body=`<div class="kind">Příběh ${storyN} z ${nStory}</div>${timeline(G.ch,s)}<div class="story"><div class="pic"><span class="big">${s.big}</span>${ico(s.ic)}</div><div class="txt"><h3>${s.h}</h3>${s.p.map(x=>`<p>${x}</p>`).join("")}<div class="wink">${s.w}</div></div></div>`;
 if(s.k==="order")body=`<div class="kind">Hra · Časová osa</div><div class="q">Co se kdy stalo?</div><p class="how">Roky jsou seřazené od nejstaršího. Ťukni na rok a pak na událost, která k němu patří, nebo obráceně. Událost můžeš i přetáhnout.</p><div class="events" id="evs"></div><div class="pool" id="pool"></div>`;
 if(s.k==="tf")body=`<div class="kind">Hra · Pravda, nebo mýtus?</div><div class="q">${s.s}</div><p class="how">Rozhodni, jestli tvrzení platí.</p><div class="tf"><button class="opt" data-v="1"><span>✓</span>Pravda</button><button class="opt" data-v="0"><span>✗</span>Mýtus</button></div>`;
 if(s.k==="who")body=`<div class="kind">Hra · Hádej osobnost</div><div class="q">Kdo to je?</div><p class="how">Všechny indicie popisují <b>jednoho člověka</b>. Čím méně indicií potřebuješ, tím víc XP.</p><div class="dossier"><div class="avatar">?</div><div><ul class="clues" id="clues"></ul><button class="clue-more" id="more"></button></div></div>${opts}`;
 if(s.k==="mc"){const bi=G.i-it.findIndex(x=>x.k==="mc")+1;body=`<div class="kind">Boss kvíz · ${bi} z ${cnt(it,"mc")}</div><div class="q">${s.q}</div><p class="how">Vyber jednu odpověď.</p>${opts}`}
 if(s.k==="earlier")body=`<div class="kind">Hra · Co bylo dřív?</div><div class="q">Co se stalo dřív?</div><p class="how">Ťukni na starší z obou událostí.</p><div class="opts duo">${[s.a,s.b].map((x,j)=>`<button class="opt" data-v="${j}">${x.t}<small class="dt" hidden>${ylab(x.y)}</small></button>`).join("")}</div>`;
 if(s.k==="seq")body=`<div class="kind">Hra · Seřaď události</div><div class="q">Seřaď od nejstarší po nejnovější</div><p class="how">Ťukej na události postupně od té nejstarší. Očíslovanou událost vrátíš dalším ťuknutím.</p><div class="seq" id="seq"></div>`;
 if(s.k==="pairs")body=`<div class="kind">Hra · Spoj dvojice</div><div class="q">${s.h}</div><p class="how">Ťukni na jméno vlevo a pak na popis vpravo, nebo obráceně.</p><div class="pairs" id="prs"></div>`;
 if(s.k==="map")body=`<div class="kind">Hra · Mapa</div><div class="q">${s.q}</div><p class="how">Ťukni na správné území. Mapa je zjednodušená, hranice z let 1918–1938.</p><div class="mapbox" id="mapbox">${mapSvg()}</div>`;
 app.innerHTML=`<div class="play"><div class="ph"><button class="x" id="quit" aria-label="Zpět na trasu">×</button>${G.review?`<span class="chip rv">Opravna</span>`:""}<div class="bar"><i id="pb" style="width:${prev}%"></i></div><span class="chip cmb" id="cmb" hidden></span><span class="chip" id="xpc"><b>${S.xp}</b> XP</span></div><div class="stage" id="stage">${body}<div id="fb"></div></div></div><div id="abar" class="abar"></div>`;
 updCombo(false);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const p=$("#pb");if(p)p.style.width=pr+"%";const t=$(".tline");if(t){const mk=t.querySelector(".tl-mk"),lab=t.querySelector(".tl-lab"),W=t.querySelector(".tl-track").offsetWidth,x=+t.dataset.to/100*W,h=lab.offsetWidth/2,m=6;lab.style.setProperty("--sh",(x-h< -m?(h-x-m):x+h>W+m?(W+m-x-h):0)+"px");mk.style.left=t.dataset.to+"%"}}));
 scrollTo(0,0);
 $("#quit").onclick=()=>{G=null;home()};
 if(s.k==="story"){setBar(`<button class="btn wide" id="next">${storyN===nStory?"Jdeme hrát":"Dál"}</button>`);$("#next").onclick=next}
 if(s.k==="tf"||s.k==="mc"||s.k==="who"){setBar(`<div class="hint">Ťukni na odpověď</div>`);choice(s)}
 if(s.k==="order")order(s);
 if(s.k==="earlier"){setBar(`<div class="hint">Ťukni na starší událost</div>`);earlier(s)}
 if(s.k==="seq")seqGame(s);
 if(s.k==="pairs")pairsGame(s);
 if(s.k==="map"){setBar(`<div class="hint">Ťukni na území na mapě</div>`);mapGame(s)}
}
const next=()=>{G.i++;step()};

function choice(s){
 G.max+=10;let shown=1;
 const drawClues=()=>{if(s.k!=="who")return;$("#clues").innerHTML=s.c.slice(0,shown).map((c,j)=>`<li><small>${j+1}.</small>${c}</li>`).join("");const m=$("#more");if(m){m.hidden=shown>=s.c.length;m.innerHTML=`<span>＋ Ukázat další indicii</span><small>odpověď pak za ${[20,15,10][Math.min(shown,2)]} XP</small>`}};
 drawClues();
 if($("#more"))$("#more").onclick=()=>{shown++;drawClues()};
 const isRight=v=>s.k==="tf"?(v===1)===s.a:v===s.a;
 app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
  const v=+b.dataset.v,right=isRight(v);
  app.querySelectorAll(".opt").forEach(o=>{o.disabled=true;if(isRight(+o.dataset.v))o.classList.add("ok");else if(o!==b)o.classList.add("dim")});
  b.classList.add("pick");if(!right)b.classList.add("bad","shake");
  const xp=s.k==="who"?[20,15,10][Math.min(shown,3)-1]:10;
  if(s.k==="who"){shown=s.c.length;drawClues();if($("#more"))$("#more").hidden=true}
  result(right,s.e,xp);
 });
}

const ykey=y=>{let m;if(m=y.match(/^(\d{1,2})\/(\d{4})$/))return +m[2]+(+m[1]-.5)/12;if(m=y.match(/^(\d{1,2})\.\s*(\d{1,2})\.$/))return +m[2]*40+ +m[1];return parseFloat(y)};
const ylab=y=>{const m=y.match(/^(\d{1,2})\/(\d{4})$/);return m?`${MON[+m[1]-1]} ${m[2]}`:y};
function order(s){
 G.max+=10;
 const rows=s.items.map((it,i)=>({...it,i})).sort((a,b)=>ykey(a.y)-ykey(b.y));
 const evs=s.items.map((_,i)=>i).sort(()=>Math.random()-.5);
 const place=rows.map(()=>null);let sel=null,slot=null,done=false;
 const chip=(e,from)=>`<button class="echip ${sel===e&&from==null?"sel":""}" data-e="${e}" ${from!=null?`data-from="${from}"`:""}>${s.items[e].t}</button>`;
 const draw=()=>{
  $("#evs").innerHTML=rows.map((r,j)=>{const e=place[j];const ok=e===r.i;const st=done?(ok?"ok":"bad"):"";
   return `<div class="ev yrow ${st} ${slot===j?"sel":""}" data-slot="${j}" ${done?"":`role="button" tabindex="0"`}><span class="yb">${ylab(r.y)}</span><div class="drop ${e!=null?"filled":""} ${st}">${e!=null?chip(e,j):(slot===j?`<span class="pick-hint">vyber událost</span>`:"")}${done?(ok?`<small class="fix ok">✓ správně</small>`:`<small class="fix">Správně: <b>${r.t}</b></small>`):""}</div></div>`}).join("");
  const free=evs.filter(e=>!place.includes(e));
  $("#pool").hidden=done;
  $("#pool").innerHTML=free.length?free.map(e=>chip(e)).join(""):`<span class="small">Všechno je na místě. Můžeš zkontrolovat.</span>`;
  if(!done){setBar(`<button class="btn wide" id="chk" ${place.includes(null)?"disabled":""}>Zkontrolovat</button>`);$("#chk").onclick=check}
  bind();
 };
 const put=(e,to)=>{const from=place.indexOf(e);if(from>-1)place[from]=null;if(to!=null){const old=place[to];place[to]=e;if(old!=null&&from>-1)place[from]=old}sel=null;slot=null;draw()};
 const tapEv=(e,fromSlot)=>{
  if(fromSlot!=null){if(sel!=null)return put(sel,fromSlot);if(slot!=null&&slot!==fromSlot)return put(e,slot);return put(e,null)}
  if(slot!=null)return put(e,slot);
  sel=sel===e?null:e;draw();
 };
 const tapRow=j=>{if(sel!=null)return put(sel,j);slot=slot===j?null:j;draw();if(slot!=null){const p=$("#pool");const r=p.getBoundingClientRect();if(r.bottom>innerHeight-90)p.scrollIntoView({block:"end",behavior:"smooth"})}};
 const bind=()=>{
  if(done)return;
  app.querySelectorAll(".echip").forEach(ch=>{
   ch.onpointerdown=e=>{
    e.stopPropagation();const id=+ch.dataset.e,sx=e.clientX,sy=e.clientY;let gh=null,hot=null,moved=false;
    const mv=ev=>{
     if(!gh&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>8){moved=true;gh=ch.cloneNode(true);gh.classList.add("ghost");gh.style.width=Math.min(ch.offsetWidth,260)+"px";document.body.appendChild(gh);ch.classList.add("dragging")}
     if(gh){ev.preventDefault();gh.style.left=ev.clientX+"px";gh.style.top=ev.clientY+"px";const t=document.elementFromPoint(ev.clientX,ev.clientY);const d=t&&t.closest(".ev");if(hot&&hot!==d)hot.classList.remove("hot");if(d){d.classList.add("hot");hot=d}else hot=null}
    };
    const up=ev=>{
     removeEventListener("pointermove",mv);removeEventListener("pointerup",up);removeEventListener("pointercancel",up);
     if(gh){gh.remove();const t=document.elementFromPoint(ev.clientX,ev.clientY);const d=t&&t.closest(".ev"),p=t&&t.closest(".pool");if(d)put(id,+d.dataset.slot);else if(p)put(id,null);else draw()}
     else if(ev.type==="pointerup")tapEv(id,ch.dataset.from!=null?+ch.dataset.from:null);
    };
    addEventListener("pointermove",mv,{passive:false});addEventListener("pointerup",up);addEventListener("pointercancel",up);
   };
   ch.onclick=e=>e.stopPropagation();
  });
  app.querySelectorAll(".ev").forEach(r=>{r.onclick=()=>tapRow(+r.dataset.slot);r.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tapRow(+r.dataset.slot)}}});
 };
 const check=()=>{done=true;draw();const n=rows.filter((r,j)=>place[j]===r.i).length,all=n===rows.length;result(all,all?"Všechno sedí.":`Správně ${n} z ${rows.length}. Správné události máš napsané u roků.`,10)};
 draw();
}

function earlier(s){
 G.max+=10;const ra=ykey(s.a.y)<ykey(s.b.y)?0:1;
 app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
  const v=+b.dataset.v,right=v===ra;
  app.querySelectorAll(".opt").forEach(o=>{o.disabled=true;o.querySelector(".dt").hidden=false;if(+o.dataset.v===ra)o.classList.add("ok");else if(o!==b)o.classList.add("dim")});
  if(!right)b.classList.add("bad","shake");
  const [o,n]=ra?[s.b,s.a]:[s.a,s.b];
  result(right,`Nejdřív ${o.t.charAt(0).toLowerCase()+o.t.slice(1)} (${ylab(o.y)}), potom ${n.t.charAt(0).toLowerCase()+n.t.slice(1)} (${ylab(n.y)}).`,10);
 });
}
function seqGame(s){
 G.max+=10;const cards=shuf(s.items.map((x,i)=>i));let ord=[],done=false;
 const draw=()=>{
  $("#seq").innerHTML=cards.map(i=>{const n=ord.indexOf(i);const st=done?(n===i?"ok":"bad"):"";return `<button class="scard ${n>-1?"on":""} ${st}" data-i="${i}" ${done?"disabled":""}><span class="sn">${n>-1?n+1:""}</span><span class="st">${s.items[i].t}${done?`<small class="dt">${ylab(s.items[i].y)}${n!==i?` · patří na ${i+1}. místo`:""}</small>`:""}</span></button>`}).join("");
  if(!done){setBar(`<button class="btn wide" id="chk" ${ord.length<cards.length?"disabled":""}>Zkontrolovat</button>`);$("#chk").onclick=check;
   app.querySelectorAll(".scard").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,n=ord.indexOf(i);if(n>-1)ord.splice(n,1);else ord.push(i);draw()})}
 };
 const check=()=>{done=true;draw();const n=ord.filter((i,j)=>i===j).length,all=n===cards.length;result(all,all?"Pořadí sedí.":`Správně ${n} ze ${cards.length}. U každé události vidíš její rok a správné místo.`,10)};
 draw();
}
function pairsGame(s){
 G.max+=10;const L=shuf(s.p.map((x,i)=>i)),Rr=shuf(s.p.map((x,i)=>i)),LET="ABCD";let m={},sel=null,done=false;
 const leftOf=r=>Object.keys(m).find(l=>m[l]===r);
 const draw=()=>{
  const lab=l=>LET[L.indexOf(+l)];
  $("#prs").innerHTML=`<div class="pcol">${L.map(l=>{const st=done?(m[l]===l?"ok":"bad"):"";return `<button class="pcard ${m[l]!=null?"on":""} ${sel&&sel.s==="l"&&sel.i===l?"sel":""} ${st}" data-s="l" data-i="${l}" ${done?"disabled":""}><span class="pb">${LET[L.indexOf(l)]}</span><span>${s.p[l].l}${done&&m[l]!==l?`<small class="fix">Správně: ${s.p[l].r}</small>`:""}</span></button>`}).join("")}</div>
   <div class="pcol">${Rr.map(r=>{const l=leftOf(r);const st=done&&l!=null?(+l===r?"ok":"bad"):"";return `<button class="pcard r ${l!=null?"on":""} ${sel&&sel.s==="r"&&sel.i===r?"sel":""} ${st}" data-s="r" data-i="${r}" ${done?"disabled":""}><span class="pb">${l!=null?lab(l):""}</span><span>${s.p[r].r}</span></button>`}).join("")}</div>`;
  if(!done){setBar(`<button class="btn wide" id="chk" ${Object.keys(m).length<L.length?"disabled":""}>Zkontrolovat</button>`);$("#chk").onclick=check;
   app.querySelectorAll(".pcard").forEach(b=>b.onclick=()=>{
    const sd=b.dataset.s,i=+b.dataset.i;
    if(sd==="l"&&m[i]!=null&&!sel){delete m[i];return draw()}
    if(sd==="r"&&leftOf(i)!=null&&!sel){delete m[leftOf(i)];return draw()}
    if(!sel||sel.s===sd){sel=sel&&sel.s===sd&&sel.i===i?null:{s:sd,i};return draw()}
    const l=sd==="l"?i:sel.i,r=sd==="r"?i:sel.i;
    const ol=leftOf(r);if(ol!=null)delete m[ol];m[l]=r;sel=null;draw();
   })}
 };
 const check=()=>{done=true;draw();const n=L.filter(l=>m[l]===l).length,all=n===L.length;result(all,all?"Všechny dvojice sedí.":`Správně ${n} ze ${L.length}. Správné dvojice máš napsané u jmen.`,10)};
 draw();
}
const LABPOS={sudety:[52,50]};
function mapSvg(){if(!MAP)return `<p class="small">Mapa se nenačetla.</p>`;
 return `<svg viewBox="0 0 ${MAP.w} ${MAP.h}" class="map" role="group" aria-label="Mapa Československa"><path d="${MAP.bg}" class="mbg"/>${Object.entries(MAP.r).map(([k,d])=>`<path d="${d}" class="mreg" data-r="${k}" role="button" aria-label="území"/>`).join("")}${MAP.cities.map(([n,x,y])=>`<g class="mcity"><circle cx="${x}" cy="${y}" r="2.6"/><text x="${x+4}" y="${y+3.5}">${n}</text></g>`).join("")}${MAP.c.tesin?`<circle cx="${MAP.c.tesin[0]}" cy="${MAP.c.tesin[1]}" r="11" class="mhit" data-r="tesin"/>`:""}<g id="mlab"></g></svg>`}
function mapGame(s){
 G.max+=10;const ok=[].concat(s.a);
 app.querySelectorAll(".mreg,.mhit").forEach(p=>p.onclick=()=>{
  if(G.mapDone)return;G.mapDone=1;const r=p.dataset.r,right=ok.includes(r);
  app.querySelectorAll(".mreg").forEach(q=>{q.classList.add("off");if(ok.includes(q.dataset.r))q.classList.add("ok")});
  if(!right)p.classList.add("bad");
  const lab=k=>{const [x,y]=LABPOS[k]||MAP.c[k];return `<text x="${x}" y="${y}" class="mlab">${REG[k]}</text>`};
  $("#mlab").innerHTML=[...new Set([...ok.slice(0,1),...(right?[]:[r])])].map(lab).join("");
  result(right,(right?"":`Ťukla jsi na: ${REG[r]}. `)+s.e,10);
 });
 G.mapDone=0;
}

function result(right,e,xp){
 let bonus=0;
 if(right){G.combo++;G.score+=10;bonus=G.combo>=3?5:0;S.xp+=xp+bonus;flyXp(xp+bonus);if(G.combo>=5&&award("combo"))G.newCombo=1}
 else{G.combo=0;G.err++}
 const q=G.items[G.i];if(q&&q.k!=="order"&&q.k!=="story"){S.wrong=S.wrong||{};const id=qid(q),w=S.wrong[id];
  if(!right)S.wrong[id]={q,c:G.ch.id,due:dayPlus(1),ok:0};
  else if(w){w.ok++;if(w.ok>=2){delete S.wrong[id];G.fixed=(G.fixed||0)+1}else w.due=dayPlus(3)}}
 updCombo(right);save();
 const gain=right?`<span class="gain">+${xp} XP${bonus?` · kombo +${bonus}`:""}</span>`:"";
 $("#fb").innerHTML=`<div class="fb ${right?"ok":"bad"}" role="status"><span class="fi" aria-hidden="true">${right?"✓":"✗"}</span><div><div class="fh"><b>${right?"Správně!":"Vedle."}</b>${gain}</div><p>${e}</p></div></div>`;
 setBar(`<button class="btn wide ${right?"ok":"red"}" id="next">Pokračovat</button>`);
 $("#next").onclick=next;
 requestAnimationFrame(()=>{const f=$("#fb .fb");if(f)f.scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});
}
function flyXp(n){const c=$("#xpc");if(!c)return;c.innerHTML=`<b>${S.xp}</b> XP`;const f=document.createElement("span");f.className="fly";f.textContent="+"+n;c.appendChild(f)}
function confetti(){const cols=[R,"#11457e","#ffffff","#ffd400"];for(let i=0;i<60;i++){const d=document.createElement("i");d.className="conf";d.style.left=Math.random()*100+"vw";d.style.background=cols[i%4];d.style.animationDuration=(1.8+Math.random()*1.6)+"s";d.style.animationDelay=Math.random()*.6+"s";d.style.borderRadius=i%3?"2px":"50%";document.body.appendChild(d);setTimeout(()=>d.remove(),4200)}}
function finish(){
 if(G.review){save();const left=Object.keys(S.wrong).length;
  app.innerHTML=`<div class="play fin"><div class="kind">Opravna</div><h2>${G.score===G.max?"Všechno opraveno!":"Hotovo, dobrá práce."}</h2>
   <div class="ticket"><div class="small">Opravna chyb</div><div class="big2">${G.score}/${G.max}</div><div class="small">bodů</div></div>
   <p class="small">${G.fixed?`${G.fixed} ${G.fixed===1?"otázka je":G.fixed<5?"otázky jsou":"otázek je"} vyřešených a už se nevrátí. `:""}${left?`V Opravně čeká ještě ${left} ${left===1?"otázka":left<5?"otázky":"otázek"}. Otázky, které teď sedly, se vrátí za pár dní na kontrolu.`:"Opravna je prázdná."}</p></div><div id="abar" class="abar"></div>`;
  setBar(`<button class="btn red wide" id="home">Zpět na trasu</button>`);$("#home").onclick=()=>{G=null;home()};if(G.score===G.max&&G.max)confetti();return}
 const ch=G.ch,nb=[];if(award("c"+ch.id))nb.push([ch.id,ch.badge.n]);if(G.err===0&&award("perfect"))nb.push(["perfect","Bez chyby"]);if(S.badges.includes("combo")&&G.newCombo)nb.push(["combo","Kombo ×5"]);
 S.xp+=50;const prev=S.done[ch.id];if(!prev||prev.score<G.score)S.done[ch.id]={score:G.score,max:G.max};save();
 const pct=Math.round(G.score/G.max*100),nxt=CH.find(c=>c.id===ch.id+1);
 app.innerHTML=`<div class="play fin"><div class="kind">Zastávka ${ch.id} projeta</div><h2>${pct>=80?"Výborná jízda!":pct>=50?"Slušná jízda.":"Chce to ještě jedno kolečko."}</h2>
  <div class="ticket"><div class="small">Jízdenka · ${ch.n} · ${ch.y}</div><div class="big2">${G.score}/${G.max}</div><div class="small">bodů · +50 XP za dokončení</div></div>
  ${nb.length?`<div class="newb"><div class="small">${nb.length>1?"Nové odznaky":"Nový odznak"}</div><div class="newb-row">${nb.map(([k,n])=>`<div class="newb-i">${medal(k,1,typeof k!=="number")}<b>${n}</b></div>`).join("")}</div></div>`:""}
  <p class="small">Do sbírky přibyl artefakt: ${ch.art}.${nxt?`<br>Odemkla se další zastávka: ${nxt.n}.`:"<br>Projela jsi celou linku. Klobouk dolů."}</p></div><div id="abar" class="abar"></div>`;
 setBar(nxt?`<button class="btn red wide" id="nx">Další zastávka: ${nxt.n}</button><button class="lnk" id="home">Zpět na trasu</button>`:`<button class="btn red wide" id="home">Zpět na trasu</button>`);
 $("#home").onclick=()=>{G=null;pick=null;home()};
 if(nxt)$("#nx").onclick=()=>start(nxt);
 if(pct>=50)confetti();
}
app.innerHTML=`<p class="small">Načítám trasu…</p>`;
Promise.all([fetch("content.json").then(r=>{if(!r.ok)throw 0;return r.json()}),fetch("map.json").then(r=>r.json()).then(m=>{MAP=m}).catch(()=>{}),window.Sync?Sync.init(S):null]).then(([d,,remote])=>{CH=d;if(remote){S=remote;try{localStorage.setItem("stoleti",JSON.stringify(S))}catch(e){}}if(window.Sync&&Sync.needsLogin())return Sync.loginScreen(app,()=>home());home()}).catch(()=>{app.innerHTML=`<p>Obsah se nepodařilo načíst. Zkus stránku obnovit.</p>`});

})();
