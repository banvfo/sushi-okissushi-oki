const W="https://wolt.com/ru/aze/baku/restaurant/sushiokis-bakikhanov";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let L="az",cat=0,qs="";try{L=localStorage.getItem("l")||"az"}catch(e){}
const t=k=>(T[L]||T.az)[k];
const fmt=p=>p.toFixed(2).replace(".",",")+" AZN";
function img(el,i){el.src=IM[i]||"";el.onerror=()=>{el.style.display="none"}}
function card(it){const d=document.createElement("article");d.className="card rv";d.tabIndex=0;
d.innerHTML=`<div class="ph"><img alt="${it.n}" loading="lazy">${it.pop?`<span class="tag">${t("pop")}</span>`:""}</div><div class="cb"><h3>${it.n}</h3><small>${it.q} ${t("pcs")}</small><div class="row"><span class="pr">${fmt(it.p)}</span><span class="more">${t("view")} →</span></div></div>`;
img($("img",d),it.i);const o=()=>detail(it);d.onclick=o;d.onkeydown=e=>{if(e.key==="Enter")o()};return d}
function detail(it){$("#bx").innerHTML=`<div class="ph"><img alt="${it.n}"></div><div class="bd"><span class="dim">${t("cats")[it.c]}</span><h3>${it.n}</h3><span class="dim">${it.q} ${t("pcs")}</span><span class="pr">${fmt(it.p)}</span><span class="dim">${t("ing")}</span><div class="acts"><a class="btn p" target="_blank" rel="noopener" href="${W}">${t("order")}</a><a class="btn o" href="tel:+994777391818">${t("call")}</a></div></div><button class="x" aria-label="Close">×</button>`;
img($("#bx img"),it.i);$("#md").classList.add("on");$(".x",$("#bx")).onclick=()=>$("#md").classList.remove("on")}
$("#md").onclick=e=>{if(e.target.id==="md")e.currentTarget.classList.remove("on")};
function menu(){const g=$("#mg");g.innerHTML="";const q=qs.trim().toLowerCase();
const list=ITEMS.filter(i=>q?i.n.toLowerCase().includes(q):i.c===cat);
if(!list.length){g.innerHTML=`<div class="emp" style="grid-column:1/-1">${q?t("none"):t("empty")}${q?"":`<br><a class="btn p" target="_blank" rel="noopener" href="${W}/items/${SLUG[cat]}">${t("wolt")}</a>`}</div>`;return}
list.forEach(i=>g.append(card(i)));reveal()}
function tabs(){const b=$("#tabs");b.innerHTML="";t("cats").forEach((c,i)=>{const x=document.createElement("button");x.textContent=c;x.className=!qs&&i===cat?"on":"";x.onclick=()=>{cat=i;qs="";$("#q").value="";tabs();menu()};b.append(x)})}
$("#q").oninput=e=>{qs=e.target.value;tabs();menu()};
function home(){const b=$("#best");b.innerHTML="";["Gold Set","Mini Hot Set","Mini Set","Filadelfiya Roll","California Roll","Tokio Roll"].forEach(n=>{const it=ITEMS.find(i=>i.n===n);if(it)b.append(card(it))});
$("#why").innerHTML=t("w").map((w,i)=>`<div class="rv"><b>0${i+1}</b>${w}</div>`).join("")}
function gal(){const g=$("#gal");g.innerHTML="";[0,1,4,5,6,7,3,2].forEach(i=>{if(!IM[i])return;const f=document.createElement("figure");f.className="rv";f.innerHTML=`<img alt="Sushi" loading="lazy">`;img($("img",f),i);f.onclick=()=>{img($("#lb img"),i);$("#lb").classList.add("on")};g.append(f)})}
$("#lb").onclick=()=>$("#lb").classList.remove("on");
addEventListener("keydown",e=>{if(e.key==="Escape"){$("#lb").classList.remove("on");$("#md").classList.remove("on")}});
function lang(l){L=l;try{localStorage.setItem("l",l)}catch(e){}document.documentElement.lang=l;
$$("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));$$("[data-p]").forEach(e=>e.placeholder=t(e.dataset.p));
$$("[data-l]").forEach(b=>b.classList.toggle("on",b.dataset.l===l));$$(".wl").forEach(a=>a.href=W);tabs();menu();home();gal()}
$$("[data-l]").forEach(b=>b.onclick=()=>lang(b.dataset.l));
let io;function reveal(){io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});$$(".rv:not(.in)").forEach(e=>io.observe(e))}
const P=["home","menu","about","gallery","contact"],hd=$("#hd");
function route(){let h=(location.hash||"#home").slice(1);if(!P.includes(h))h="home";$$(".page").forEach(p=>p.classList.toggle("on",p.id==="p-"+h));$$("[data-nav]").forEach(a=>a.classList.toggle("act",a.dataset.nav===h));hd.classList.remove("open");document.body.dataset.pg=h;scrollTo(0,0);sc();reveal()}
function sc(){hd.classList.toggle("solid",scrollY>40||document.body.dataset.pg!=="home")}
let tk=0;addEventListener("scroll",()=>{sc();if(!tk){tk=requestAnimationFrame(()=>{tk=0;const y=scrollY,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;if(!rm){const h=$("#hb");if(h&&y<innerHeight*1.2)h.style.translate="0 "+y*.25+"px";const p=$("#pb"),r=p.parentNode.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)p.style.translate="0 "+(r.top*-.12)+"px"}})}},{passive:true});
addEventListener("hashchange",route);
$("#bg").onclick=()=>hd.classList.toggle("open");$$("#nv a").forEach(a=>a.addEventListener("click",()=>hd.classList.remove("open")));
$$("[data-bg]").forEach(e=>e.style.backgroundImage=`url(${IM[e.dataset.bg]||IM[0]})`);
$$("[data-im]").forEach(e=>img(e,+e.dataset.im));
lang(L);route();
let seen=0;try{seen=sessionStorage.getItem("pl")}catch(e){}
const pre=$("#pre");if(seen)pre.classList.add("off");else setTimeout(()=>{pre.classList.add("off");try{sessionStorage.setItem("pl",1)}catch(e){}},1200);
