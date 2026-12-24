{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=(a,t)=>{a.href="https://wa.me/5544997599800?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>wa(a,"Olá! Vi o site da Impulse e quero saber como começar a treinar."));$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>el.replaceChildren(...el.textContent.trim().split(/\s+/).flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]})));
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Umuarama
const H={1:[6,22],2:[6,22],3:[6,22],4:[6,22],5:[6,22],6:[14,17],0:null},D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,o=H[d],on=!!o&&h>=o[0]&&h<o[1];let s;
if(on)s=`Aberta agora, até as ${o[1]}h`;else if(o&&h<o[0])s=`Abre hoje às ${o[0]}h`;else{let k=1;while(!H[(d+k)%7])k++;const q=(d+k)%7;s=`Abre ${k==1?"amanhã":"na "+D[q]} às ${H[q][0]}h`}
document.body.classList.toggle("on",on);$("[data-status2]").textContent=s;$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=on?`Até as ${o[1]}h de hoje`:s;
$$(".sem li").forEach(l=>{const t=+l.dataset.d==d;l.classList.toggle("hoje",t);l.querySelector(".agora")?.remove();if(t&&on){const a=document.createElement("i");a.className="agora";a.style.top=(h-6)/16*100+"%";l.querySelector(".col").append(a)}})};hora();setInterval(hora,6e4);
// dias vezes minutos: a área pintada é a semana de treino
const E={d:3,m:45},cel=$$(".malha i"),lim={d:[1,6,1],m:[15,90,15]},tempo=t=>{const h=t/60|0,m=t%60;return h?h+"h"+(m||""):m+" min"};
const pinta=()=>{cel.forEach(c=>{const d=+c.dataset.d,m=+c.dataset.m;c.classList.toggle("c",d<=E.d&&m<=E.m);c.classList.toggle("q",d==E.d&&m==E.m)});$("[data-o=d]").textContent=E.d;$("[data-o=m]").textContent=E.m;
const b=$("[data-tot]"),t=tempo(E.d*E.m);if(b.textContent!=t){b.textContent=t;b.classList.remove("pu");void b.offsetWidth;b.classList.add("pu")}
$$("[data-p]").forEach(b=>{const l=lim[b.dataset.p];b.disabled=E[b.dataset.p]==(b.dataset.s>0?l[1]:l[0])});wa($("[data-envia]"),`Olá! Vi o site da Impulse e quero treinar ${E.d} ${E.d>1?"dias":"dia"} por semana, ${E.m} minutos por treino. Como faço para começar?`)};
$$("[data-p]").forEach(b=>b.onclick=()=>{const k=b.dataset.p,l=lim[k];E[k]=Math.min(l[1],Math.max(l[0],E[k]+b.dataset.s*l[2]));pinta()});
const malha=$(".malha"),pega=e=>{const c=document.elementFromPoint(e.clientX,e.clientY);if(c?.parentNode==malha&&c.dataset.d){E.d=+c.dataset.d;E.m=+c.dataset.m;pinta()}};let puxa=false;
malha.addEventListener("pointerdown",e=>{puxa=true;pega(e)});malha.addEventListener("pointermove",e=>puxa&&pega(e));["pointerup","pointercancel"].forEach(n=>addEventListener(n,()=>puxa=false));pinta();
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".topo__l"));
// o botão flutuante some onde já existe um botão de WhatsApp por perto
const ve=new Set(),fl=new IntersectionObserver(es=>{es.forEach(e=>ve[e.isIntersecting?"add":"delete"](e.target));$(".wa").classList.toggle("off",ve.size>0)});[".topo__t",".imp__g",".fim__g",".foot"].forEach(s=>fl.observe($(s)));
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(v){olho.unobserve(e);e.classList.add("v")}}),{threshold:.15,rootMargin:"0px 0px -5% 0px"});$$("[data-v],[data-f],h2").forEach(e=>olho.observe(e));}
