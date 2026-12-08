(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let li=0,th='dark';
try{const s=JSON.parse(localStorage.getItem('bydui'));if(s){if(s.li>=0&&s.li<3)li=s.li;if(s.th==='light'||s.th==='dark')th=s.th}}catch(e){}
const t=k=>((K[k]||k).split('|')[li])||k,money=v=>'$'+v.toLocaleString('en-US');
const img=(src,alt)=>`<img src="${src}" alt="${alt}" loading="lazy" onerror="this.onerror=null;this.src='images/sas.jpg'">`;
const setImg=(el,src)=>{el.onerror=()=>{el.onerror=null;el.src='sas.jpg'};el.src=src};
const ICON=['<rect x="2" y="8" width="18" height="8" rx="2"/><path d="M22 11v2"/>','<circle cx="12" cy="12" r="9"/><path d="M13 6l-4 7h4l-2 5"/>','<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>','<path d="M4 17a9 9 0 1116 0"/><path d="M12 14l4-5"/>','<path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4"/>','<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'];
const M=id=>MODELS.find(m=>m.id===id);
const fCard=m=>`<article class="fc" data-open="${m.id}" tabindex="0"><div class="ph">${img(m.img,m.name)}<span class="bd">${t('demo')}</span></div><h3>${m.name}</h3></article>`;
const cCard=m=>`<article class="card"><div class="ph">${img(m.img,m.name)}<span class="bd">${t('demo')}</span></div><div class="cb"><div class="r"><h3>${m.name}</h3><b class="pr">${money(m.price)}</b></div><div class="sp"><span>🔋 ${m.bat}</span><span>🛣 ${m.range} km</span><span>⚡ ${m.speed} km/h</span><span>⏱ ${m.acc} s</span></div><div class="ac"><button class="btn s o" data-open="${m.id}">${t('det')}</button><button class="btn s" data-td="${m.id}">${t('td')}</button></div></div></article>`;
function fill(){
 $('#fs').innerHTML=FEATURED.map(i=>fCard(M(i))).join('');$('#cs').innerHTML=MODELS.map(cCard).join('');
 $('#tiles').innerHTML=[1,2,3,4,5,6].map(i=>`<div class="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">${ICON[i-1]}</svg><span>${t('t'+i)}</span></div>`).join('');
 $('#dg').innerHTML=DEALERS.map(c=>`<div class="tile"><span>${c}</span></div>`).join('');
 $('#fq').innerHTML=[1,2,3].map(i=>`<details><summary>${t('q'+i)}</summary><p>${t('a'+i)}</p></details>`).join('');
 const v=$('#fm').value;$('#fm').innerHTML=MODELS.map(m=>`<option value="${m.id}">${m.name}</option>`).join('');if(v)$('#fm').value=v;
 dots();
}
function lang(){
 $$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));document.documentElement.lang=['uz','ru','en'][li];
 $$('#lang [data-l]').forEach(b=>b.classList.toggle('on',+b.dataset.l===li));$('#thb').textContent=th==='dark'?'☀':'☾';document.documentElement.dataset.theme=th;fill();
}
const save=()=>{try{localStorage.setItem('bydui',JSON.stringify({li,th}))}catch(e){}};
/* hero + ranglar */
function colors(){
 setImg($('#heroImg'),SITE.hero);setImg($('#techImg'),SITE.tech);SITE.about.forEach((s,i)=>setImg($('#ab'+i),s));
 $('#sw').innerHTML=SITE.colors.map((c,i)=>`<button data-c="${i}" style="background:${c.hex}" aria-label="${c.id}"></button>`).join('');
}
function pick(i){const c=SITE.colors[i],im=$('#heroImg'),p=new Image();$$('#sw button').forEach((b,j)=>b.classList.toggle('on',j===i));
 p.onload=()=>{im.style.filter='none';im.src=p.src};p.onerror=()=>{setImg(im,SITE.hero);im.style.filter=c.f};p.src=`images/hero-${c.id}.jpg`}
/* scroller */
const sc=(id,d)=>{const s=$('#'+id);s.scrollBy({left:d*s.clientWidth*.8,behavior:'smooth'})};
function dots(){const s=$('#fs'),n=Math.max(1,Math.ceil(s.scrollWidth/Math.max(1,s.clientWidth)-.05)),pos=Math.round(s.scrollLeft/Math.max(1,s.clientWidth));
 $('#fd').innerHTML=Array.from({length:n},(_,i)=>`<button data-dot="${i}" class="${i===pos?'on':''}" aria-label="${i+1}"></button>`).join('')}
let auto;const play=()=>{clearInterval(auto);auto=setInterval(()=>{const s=$('#fs');if(document.hidden)return;s.scrollLeft+s.clientWidth>=s.scrollWidth-4?s.scrollTo({left:0,behavior:'smooth'}):sc('fs',1)},4500)};
/* modal */
function open(id){const m=M(id);if(!m)return;$('#mc').innerHTML=`<div class="mg">${img(m.img,m.name)}<div><span class="tag">${t(m.cat)}</span><h2>${m.name}</h2><b class="pr">${money(m.price)}</b> <span class="bd2">${t('demo')}</span><table><tr><td>${t('bat')}</td><td>${m.bat}</td></tr><tr><td>${t('rng')}</td><td>${m.range} km</td></tr><tr><td>${t('spd')}</td><td>${m.speed} km/h</td></tr><tr><td>${t('acc')}</td><td>${m.acc} s</td></tr></table><button class="btn" data-td="${m.id}">${t('td')}</button></div></div>`;$('#md').hidden=false;document.body.classList.add('lock');$('#mx').focus()}
const shut=()=>{$('#md').hidden=true;document.body.classList.remove('lock')};
function toDrive(id){shut();$('#fm').value=id;$('#drive').scrollIntoView({behavior:'smooth'})}
document.addEventListener('click',e=>{const g=x=>e.target.closest(x);let b;
 if(b=g('[data-l]')){li=+b.dataset.l;save();lang()}else if(g('#thb')){th=th==='dark'?'light':'dark';save();lang()}
 else if(b=g('[data-c]'))pick(+b.dataset.c);else if(b=g('[data-s]'))sc(b.dataset.s,+b.dataset.d);else if(b=g('[data-dot]')){const s=$('#fs');s.scrollTo({left:b.dataset.dot*s.clientWidth,behavior:'smooth'})}
 else if(b=g('[data-td]'))toDrive(b.dataset.td);else if(b=g('[data-open]'))open(b.dataset.open);
 else if(g('#mx')||e.target.id==='md')shut();else if(g('#bur'))document.body.classList.toggle('mo');
 else if(g('#ddb')){const o=$('#ddm').classList.toggle('on');$('#ddb').setAttribute('aria-expanded',o)}
 if(!g('.dd'))$('#ddm').classList.remove('on');if(g('#menu a'))document.body.classList.remove('mo')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut();if(e.key==='Enter'&&e.target.dataset?.open)open(e.target.dataset.open)});
['fs'].forEach(i=>$('#'+i).addEventListener('scroll',dots,{passive:true}));addEventListener('resize',dots);
$('#fs').addEventListener('pointerenter',()=>clearInterval(auto));$('#fs').addEventListener('pointerleave',play);
/* forma */
$('#fd2').min=new Date().toISOString().slice(0,10);
$('#tf').addEventListener('submit',e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),er=$('#er');er.className='er';
 if(d.n.trim().length<2||d.l.trim().length<2)return er.textContent=t('e1');if(!/^\S+@\S+\.\S+$/.test(d.e.trim()))return er.textContent=t('e2');
 if(!/^\+?[0-9 ()-]{9,15}$/.test(d.p.trim()))return er.textContent=t('e3');if(!d.d||d.d<$('#fd2').min)return er.textContent=t('e4');
 try{const l=JSON.parse(localStorage.getItem('bydbook')||'[]');l.push(d);localStorage.setItem('bydbook',JSON.stringify(l))}catch(x){}
 er.className='er ok';er.textContent=t('ok');f.reset()});
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});$$('section h2,.hc,.hv,.ab,.tg').forEach(x=>{x.classList.add('rv');io.observe(x)});
colors();lang();play();
})();
