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

/* entradas e barra */
$$(".t,.tem-la").forEach(t=>$$("i,li",t).forEach((w,i)=>w.style.setProperty("--n",i)));
const ob=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add("v");ob.unobserve(x.target)}),{rootMargin:"0px 0px -14% 0px"});$$("[data-v]").forEach(e=>ob.observe(e));
const barra=$(".barra");new IntersectionObserver(([x])=>{barra.classList.toggle("on",!x.isIntersecting);barra.inert=x.isIntersecting},{rootMargin:"-40% 0px 0px 0px"}).observe($(".topo"));

/* abertura: o símbolo nasce grande no meio da tela */
if(raiz.classList.contains("intro")){const s=$(".simb"),a=s.parentNode.getBoundingClientRect(),w=s.clientWidth,h=w*448/516,T=$(".topo").getBoundingClientRect(),x=(getComputedStyle(s.parentNode).flexDirection=="column"?a.left+a.width/2:a.left+w/2),y=a.top+h/2;
s.style.setProperty("--dx",innerWidth/2-x+"px");s.style.setProperty("--dy",T.top+T.height/2-y+"px");s.style.setProperty("--s",Math.min(T.height*.7/h,innerWidth*.8/w));
if(scrollY>innerHeight*.5)raiz.classList.remove("intro");else setTimeout(()=>raiz.classList.remove("intro"),3400)}
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
