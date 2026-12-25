// Nous Dojo. WhatsApp: "WhatsApp / Telefone" da página do dojo no TotalPass, igual ao telefone do Wellhub.
const ZAP="5511973128330",IG="https://www.instagram.com/nous_dojo/";
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,raiz=document.documentElement;
const link=(a,t)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`:IG;a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>link(a,a.dataset.zap));

/* aberto agora, na hora de Itu (?t=2026-12-28T19:30 simula, para teste). Horário do Wellhub. */
const agora=()=>{const q=new URLSearchParams(location.search).get("t");if(q){const d=new Date(q+"Z");return{d:d.getUTCDay(),m:d.getUTCHours()*60+d.getUTCMinutes(),f:q.slice(5,10)}}
const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",weekday:"short",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),m:+p.hour*60+ +p.minute,f:p.month+"-"+p.day}};
const U=[[9,13],[17,21]],HORAS=[[[10,11]],U,U,U,U,[[9,13],[17,20]],[[9,13]]],DIA=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const FERIADO=["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"];
function situacao(){const{d,m,f}=agora(),e=$("#agora"),por=(b,s,on)=>{e.classList.toggle("sim",!!on);e.innerHTML=`<b>${b}</b><span>${s}</span>`};
if(FERIADO.includes(f))return por("Hoje é feriado","Confirme pelo WhatsApp se vai abrir");
const t=HORAS[d].find(([a,z])=>m>=a*60&&m<z*60);if(t)return por("Aberto agora",`Até as ${t[1]}h`,1);
const p=HORAS[d].find(([a])=>a*60>m);if(p)return por("Fechado agora",`Abre hoje às ${p[0]}h`);
const n=(d+1)%7;por("Fechado agora",`Abre amanhã, ${DIA[n]}, às ${HORAS[n][0][0]}h`)}
situacao();setInterval(situacao,30000);

/* raspagem: o símbolo é igual de cabeça para baixo. Meia volta troca o turno que fica por cima. */
const cena=$("#cena"),pega=$("#pega"),dica=$("#dica"),pedido=$("#pedido"),G=Math.PI/180;
const TURNO=[["de manhã","A manhã ficou por cima.","De manhã: segunda a sábado, das 9h às 13h. Domingo, das 10h às 11h."],["à noite","A noite ficou por cima.","À noite: segunda a quinta, das 17h às 21h. Sexta, das 17h às 20h."]];
let base=0,ang=0,vel=0,quadro=0,quem="É para mim.";
const qual=()=>Math.abs(base/180)%2;
function pinta(){const W=cena.clientWidth,H=cena.clientHeight,cel=W<=800,t0=cel?270:225,rx=cel?W*.95:W*.31*Math.SQRT2,ry=cel?H*.335:H*.27*Math.SQRT2,s=cena.style;
s.setProperty("--r",ang+"deg");[0,180].forEach((o,i)=>{const t=(t0+o+ang)*G;s.setProperty("--x"+(i+1),(rx*Math.cos(t)).toFixed(1)+"px");s.setProperty("--y"+(i+1),(ry*Math.sin(t)).toFixed(1)+"px")})}
function escreve(){const t=TURNO[qual()];$("#info").textContent=t[2]+" Confirme a turma pelo WhatsApp.";link(pedido,`Olá! Virei o jogo no site do Nous Dojo e quero treinar jiu-jitsu ${t[0]}. ${quem} Qual turma vocês indicam?`)}
function assenta(){cancelAnimationFrame(quadro);if(calmo){ang=base;return pinta()}let u=performance.now();
const q=t=>{const dt=Math.min(.032,Math.max(0,(t-u)/1000));u=t;for(let i=0;i<4;i++){vel+=((base-ang)*150-vel*17)*dt/4;ang+=vel*dt/4}
if(Math.abs(base-ang)+Math.abs(vel)<.15){ang=base;vel=0;return pinta()}pinta();quadro=requestAnimationFrame(q)};quadro=requestAnimationFrame(q)}
function raspa(lado){base+=180*lado;escreve();dica.textContent="Raspagem! "+TURNO[qual()][1];assenta()}
let pg=null;
pega.addEventListener("pointerdown",e=>{if(e.button||pg)return;const r=pega.getBoundingClientRect();cancelAnimationFrame(quadro);vel=0;ang=base;pinta();dica.textContent="Puxe e passe da metade.";
pg={id:e.pointerId,cx:r.left+r.width/2,cy:r.top+r.height/2,w:r.width,x:e.clientX,y:e.clientY,d:0,toque:e.pointerType!="mouse",andou:0};pg.a=Math.atan2(e.clientY-pg.cy,e.clientX-pg.cx);pg.lado=e.clientY<pg.cy?1:-1;pega.setPointerCapture(e.pointerId)});
pega.addEventListener("pointermove",e=>{if(!pg||e.pointerId!=pg.id)return;pg.andou=Math.max(pg.andou,Math.hypot(e.clientX-pg.x,e.clientY-pg.y));
if(pg.toque)pg.d=(e.clientX-pg.x)/(pg.w*.62)*180*pg.lado;// no dedo vale o arrasto para o lado; para cima e para baixo a página rola
else{const a=Math.atan2(e.clientY-pg.cy,e.clientX-pg.cx);let k=(a-pg.a)/G;k-=360*Math.round(k/360);pg.a=a;pg.d+=k}
const d=Math.max(-180,Math.min(180,pg.d));pg.v=d;ang=base+d-20*Math.sin(2*d*G);pinta()});// pesa no começo, embala depois da metade
const solta=e=>{if(!pg||e.pointerId!=pg.id)return;const p=pg;pg=null;if(e.type=="pointercancel"){dica.textContent="Puxe o símbolo para o lado.";return assenta()}
if(p.andou<7){p.tocou=1;return}ignora=performance.now();if(Math.abs(p.v||0)>90)raspa(Math.sign(p.v));else{dica.textContent="Quase. Passe da metade.";assenta()}};
let ignora=-1e9;
pega.addEventListener("pointerup",solta);pega.addEventListener("pointercancel",solta);
pega.addEventListener("click",()=>{if(performance.now()-ignora>80)raspa(1)});
$$(".quem button").forEach(b=>b.onclick=()=>{$$(".quem button").forEach(x=>x.setAttribute("aria-pressed",x==b));quem=b.dataset.q;escreve()});
pinta();escreve();addEventListener("resize",pinta);

/* entradas e barra */
$$(".t,.tem-la").forEach(t=>$$("i,li",t).forEach((w,i)=>w.style.setProperty("--n",i)));
const ob=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add("v");ob.unobserve(x.target)}),{rootMargin:"0px 0px -14% 0px"});$$("[data-v]").forEach(e=>ob.observe(e));
// na primeira vez, o símbolo dá um tranco para mostrar que gira
const ch=new IntersectionObserver(([x])=>{if(!x.isIntersecting)return;ch.disconnect();if(!calmo&&!pg&&base==0){vel=330;assenta()}},{threshold:.7});ch.observe(cena);
const barra=$(".barra");new IntersectionObserver(([x])=>{barra.classList.toggle("on",!x.isIntersecting);barra.inert=x.isIntersecting},{rootMargin:"-40% 0px 0px 0px"}).observe($(".topo"));

/* abertura: o símbolo nasce grande no meio da tela */
if(raiz.classList.contains("intro")){const s=$(".simb"),a=s.parentNode.getBoundingClientRect(),w=s.clientWidth,h=w*448/516,T=$(".topo").getBoundingClientRect(),x=(getComputedStyle(s.parentNode).flexDirection=="column"?a.left+a.width/2:a.left+w/2),y=a.top+h/2;
s.style.setProperty("--dx",innerWidth/2-x+"px");s.style.setProperty("--dy",T.top+T.height/2-y+"px");s.style.setProperty("--s",Math.min(T.height*.7/h,innerWidth*.8/w));
if(scrollY>innerHeight*.5)raiz.classList.remove("intro");else setTimeout(()=>raiz.classList.remove("intro"),3400)}
