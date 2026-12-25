// Data sourced from bcinteriorstudio.com, Instagram @banis_creation_and_interior and YouTube @baniscreationandinterior8250 (checked 22 Dec 2026)
const icon = p => `<svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">${p}</svg>`;
const services = [
  {t:'Residential Design', d:'Transform your home into a sanctuary with personalised designs: 2 BHK and 3 BHK flats, modular kitchens, wardrobes, villas and renovations.', i:'<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>'},
  {t:'Commercial Design', d:'Inspiring, functional commercial spaces that resonate with your brand identity, from corporate offices and clinics to retail.', i:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/>'},
  {t:'Cafe & Hospitality', d:'Mood-setting cafes, bars and lounges where good coffee meets aesthetic design, planned around the vibe you want.', i:'<path d="M4 9h13v5a5 5 0 01-5 5H9a5 5 0 01-5-5zM17 10h1.5a2.5 2.5 0 010 5H17M8 3v3M12 3v3"/>'},
  {t:'Exterior Design', d:'Enhanced curb appeal through innovative exterior solutions that combine aesthetics with durability.', i:'<path d="M2 21h20M5 21V10l7-6 7 6v11M10 21v-5h4v5"/>'},
  {t:'Civil Work', d:'Expert handling of civil work, ensuring structural integrity and quality craftsmanship for new construction and renovation.', i:'<path d="M14 6l4 4-9 9H5v-4zM12 8l4 4M16 2l6 6"/>'},
  {t:'Decor, Styling & Custom Furniture', d:'Carefully curated decor, lighting, colour palettes and custom-made furniture for a harmonious finished space.', i:'<path d="M12 2l3 7h7l-5.5 4.5 2 7.5L12 16.5 5.5 21l2-7.5L2 9h7z"/>'}
];
const projects = [
  {id:'HS8nUfqJ-Kc', t:'2 BHK Contemporary Home', loc:'Deb family, Kalapahar, Guwahati', c:'residential', v:false},
  {id:'mdpBVYwX4Bw', t:'3 BHK Luxury Home Interiors', loc:'Residential walkthrough', c:'residential', v:false, pos:'right'},
  {id:'zRHn6dDG-C8', t:'Velora Bar & Cafe', loc:'A space designed to set the mood', c:'hospitality', v:true},
  {id:'3SHGO3-dTbA', t:'Aesthetic Cafe Interior', loc:'Where good coffee meets design', c:'hospitality', v:true},
  {id:'YLRimFJmwrM', t:'Empty Shell to Luxury', loc:'Full home transformation', c:'progress', v:true},
  {id:'X_vPAThV4Bw', t:'Warm Living Room', loc:'Step inside and feel at home', c:'residential', v:true},
  {id:'8i6_X6H0nbc', t:'3 BHK Luxury, Elegant Look', loc:'Residential project', c:'residential', v:false},
  {id:'6Do6UvMVVGo', t:'Office Space for Productivity', loc:'Corporate office interior', c:'commercial', v:true},
  {id:'fEFtHNXP7XE', t:'3 BHK Premium Interior', loc:'Client review & reaction', c:'residential', v:false, pos:'left'},
  {id:'Ue1Jn0Gtcck', t:'2 BHK Home Decor', loc:'Residential project, Guwahati', c:'residential', v:true},
  {id:'JOI6jteL2NE', t:'Where Elegance Meets Living', loc:'Wardrobe & storage detailing', c:'residential', v:false},
  {id:'VECXms3R3Cw', t:'Site in Progress, Nalapara', loc:'Behind every beautiful interior', c:'progress', v:true}
];
const updates = [
  {img:'yt_VECXms3R3Cw.jpg', d:'18 Dec 2026', t:'Behind every beautiful interior is a lot of hard work. Final transformation coming soon at Nalapara, Guwahati.', u:'https://instagram.com/p/DhFfJBqv5oB'},
  {img:'yt_6Do6UvMVVGo.jpg', d:'20 Nov 2026', t:'An office space designed for productivity and purpose.', u:'https://instagram.com/p/Df9kfpDvqks'},
  {img:'yt_YLRimFJmwrM.jpg', d:'15 Dec 2026', t:'Spaces that speak elegance, comfort and style.', u:'https://instagram.com/p/Dg99Sc4P29B'},
  {img:'yt_Ue1Jn0Gtcck.jpg', d:'19 Dec 2026', t:'2 BHK home interior design, Guwahati. Also new on the feed: Northeast IVF Centre interior (21 Dec).', u:'https://instagram.com/p/DhIVP2EBG43'}
];
const reviews = [
  {n:'Mr.Priyamdip Roy', s:'Google review', q:"Bani's creation and interior is a reliable and trusted designing company. They renovate my house exactly the way i wanted. Truly impressed with their work !", r:5, p:'images/rv_1.png'},
  {n:'abhimanyu kakwani', s:'Google review', q:'Very creative and professional interior designer. Loved her ideas and her sense of aesthetics. Highly recommended!', r:5, p:'images/rv_2.png'},
  {n:'Skyline Engineer (Loving Nature)', s:'Google review', q:"They turned my vision into reality beyond expectation.Really loved work done by bani's creation and interior", r:5, p:'images/rv_3.png'},
  {n:'BISWAJIT DEY', s:'Google review', q:"Working with bani's creation & interior was a wonderful experience.They truly transformed my space with creative and precision", r:5, p:'images/rv_4.png'},
  {n:'Sruti Roy', s:'Google review', q:'Best interior designer in Guwahati. They used good quality material in my home renovation.', r:4, p:'images/rv_5.png'},
  {n:'Pratyasha Chowdhury', s:'Google review', q:'Bestest one totally good working fully satisfied', r:4, p:'images/rv_6.png'},
  {n:'Sweety Karmakar', s:'Google review', q:'Best one totally satisfied', r:4, p:'images/rv_7.png'},
  {n:'Sanskriti Bordoloi', s:'Client, new flat', q:"They designed my new flat's interior and did an excellent job. The selection of colour palettes, lights and furniture was so thoughtful. Every space looks very sophisticated and classy.", r:0},
  {n:'Amrit Hazarika', s:'Client, office interior', q:'The design perfectly balances aesthetics and practicality. The project was completed on time and within the agreed budget.', r:0},
  {n:'Reshma Gogoi', s:'Client, cafe', q:'I hired them for the decor, styling and exterior design of my new cafe. They understood the vibe I wanted and the team did an incredible job of bringing my vision to life.', r:0},
  {n:'Tarun Bharali', s:'Client, home redesign', q:'What impressed me the most was their ability to work within my budget without compromising quality. Truly recommended.', r:0}
];
const faqs = [
  {q:'What types of projects do you specialise in?', a:'Residential and commercial spaces, exterior design and renovations. Expertise extends to custom-made furniture, decor and styling, so every project is uniquely designed.'},
  {q:'What is your pricing structure?', a:'Pricing differs for each project depending on scope, materials and complexity. A detailed estimate is shared after the initial consultation for full transparency.'},
  {q:'Can you work within my budget?', a:'Yes. The team works closely with you to deliver high-quality design within a range of budgets, without compromising on quality or exceeding your limits.'},
  {q:'How do I get started?', a:'Call +91 94354 31848, send a WhatsApp message or DM on Instagram to book a free consultation. Your project, ideas and plan are discussed from there.'}
];

const $ = s => document.querySelector(s);
document.getElementById('yr').textContent = new Date().getFullYear();

// Services

// Portfolio
const pg = $('#portfolioGrid');
pg.innerHTML = projects.map((p,i) => `<button class="p-card reveal text-left" data-cat="${p.c}" data-i="${i}" aria-label="Open project: ${p.t}">
  <img src="images/yt_${p.id}.jpg" alt="${p.t}, ${p.loc}" loading="lazy" style="object-position:${p.pos||'center'}">
  <span class="pbadge" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
  <span class="p-info"><span class="tag">${({residential:'Residential',hospitality:'Cafe & Bar',commercial:'Commercial',progress:'Transformation'})[p.c]}</span><span class="block font-serif text-2xl mt-2 text-cream-50">${p.t}</span><span class="block text-sm text-cream-100/75">${p.loc}</span></span></button>`).join('');
let visible = projects.map((_,i)=>i);
document.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(x => {x.classList.remove('active'); x.setAttribute('aria-selected','false');});
  b.classList.add('active'); b.setAttribute('aria-selected','true');
  const f = b.dataset.filter; visible = [];
  pg.querySelectorAll('.p-card').forEach(c => {const show = f==='all'||c.dataset.cat===f; c.classList.toggle('hide',!show); if(show){visible.push(+c.dataset.i);c.classList.add('in');}});
}));

// Lightbox
const lb = $('#lightbox'); let cur = 0;
function openLb(i){cur=i;const p=projects[i];
  const url=p.v?`https://www.youtube.com/shorts/${p.id}`:`https://www.youtube.com/watch?v=${p.id}`;
  $('#lbMedia').innerHTML=`<div class="flex flex-col items-center gap-4"><img src="images/yt_${p.id}.jpg" alt="${p.t}, ${p.loc}"><div class="flex gap-3"><button class="btn-gold" id="lbPlay">Play here &#9654;</button><a class="btn-outline" href="${url}" target="_blank" rel="noopener">Watch on YouTube</a></div></div>`;
  $('#lbPlay').onclick=()=>{$('#lbMedia').innerHTML=`<iframe class="${p.v?'vertical':''}" src="https://www.youtube-nocookie.com/embed/${p.id}?autoplay=1&rel=0" title="${p.t}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;};
  $('#lbTitle').textContent=p.t;$('#lbMeta').textContent=p.loc;lb.classList.remove('hidden');lb.classList.add('flex');$('#lbClose').focus();document.body.style.overflow='hidden';}
function closeLb(){lb.classList.add('hidden');lb.classList.remove('flex');$('#lbMedia').innerHTML='';document.body.style.overflow='';}
function step(d){const k=visible.indexOf(cur);openLb(visible[(k+d+visible.length)%visible.length]);}
pg.addEventListener('click',e=>{const c=e.target.closest('.p-card');if(c)openLb(+c.dataset.i);});
$('#lbClose').onclick=closeLb;$('#lbNext').onclick=()=>step(1);$('#lbPrev').onclick=()=>step(-1);
lb.addEventListener('click',e=>{if(e.target===lb)closeLb();});
document.addEventListener('keydown',e=>{if(lb.classList.contains('hidden'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});

// Video player (click to load)
const vf = document.querySelector('.video-frame');
function loadVid(id){vf.dataset.yt=id;vf.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Project film" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;}
vf.querySelector('.play').onclick=()=>loadVid(vf.dataset.yt);
document.querySelectorAll('.vid-item').forEach(b=>b.onclick=()=>{document.querySelectorAll('.vid-item').forEach(x=>x.classList.remove('active'));b.classList.add('active');loadVid(b.dataset.yt);vf.scrollIntoView({behavior:'smooth',block:'center'});});

// Updates
$('#updatesGrid').innerHTML = updates.map(u=>`<a class="upd reveal" href="${u.u}" target="_blank" rel="noopener"><img src="images/${u.img}" alt="" loading="lazy"><div class="p-5 flex-1 flex flex-col"><p class="text-xs text-gold-600 font-semibold uppercase tracking-wider">${u.d} &middot; Instagram</p><p class="mt-2 text-sm flex-1">${u.t}</p><span class="mt-3 text-sm font-semibold text-forest-700">View on Instagram &rarr;</span></div></a>`).join('');

// Client testimonials (studio clients) + Google reviews carousel
const clientRv=reviews.filter(r=>!r.r),googleRv=reviews.filter(r=>r.r);
const cg=document.getElementById('clientGrid');
if(cg){const pad=n=>String(n).padStart(2,'0');
cg.innerHTML=clientRv.map((r,i)=>{const t=r.s.replace('Client, ',''),ini=r.n.split(' ').map(w=>w[0]).join('').slice(0,2);return `<figure class="ct-slide${i?'':' on'}" aria-hidden="${i?'true':'false'}"><span class="cl-tag">${t}</span><blockquote>${r.q}</blockquote><figcaption><span class="cl-av" aria-hidden="true">${ini}</span><span class="cl-who"><b>${r.n}</b><small>Studio client &middot; ${t}</small></span></figcaption></figure>`;}).join('');
const sl=[...cg.children],dots=document.getElementById('ctDots'),cnt=document.getElementById('ctCount');let ci=0,ct=null;
dots.innerHTML=sl.map((_,i)=>`<button type="button" class="ct-dot${i?'':' on'}" aria-label="Show testimonial ${i+1}"></button>`).join('');
const db=[...dots.children];
function go(n){ci=(n+sl.length)%sl.length;sl.forEach((s,i)=>{s.classList.toggle('on',i===ci);s.setAttribute('aria-hidden',i===ci?'false':'true')});db.forEach((d,i)=>d.classList.toggle('on',i===ci));cnt.innerHTML=pad(ci+1)+' <span>/ '+pad(sl.length)+'</span>';}
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function auto(){clearInterval(ct);if(!rm)ct=setInterval(()=>go(ci+1),7500);}
document.getElementById('ctPrev').onclick=()=>{go(ci-1);auto()};document.getElementById('ctNext').onclick=()=>{go(ci+1);auto()};
db.forEach((d,i)=>d.onclick=()=>{go(i);auto()});
const pn=cg.closest('.ct-panel');pn.addEventListener('mouseenter',()=>clearInterval(ct));pn.addEventListener('mouseleave',auto);
pn.addEventListener('focusin',()=>clearInterval(ct));
let tx=0;pn.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});pn.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>45){go(ci+(d<0?1:-1));auto()}},{passive:true});
go(0);auto();}
// Testimonials
let ti=0;const ts=$('#testiSlide'),dots=$('#dots');
dots.innerHTML=googleRv.map((_,i)=>`<button class="dot" aria-label="Show review ${i+1}"></button>`).join('');
function showT(i){ti=(i+googleRv.length)%googleRv.length;const r=googleRv[ti];ts.style.opacity=0;
  setTimeout(()=>{ts.innerHTML=`<figure class="gr-card"><figcaption class="gr-top"><img src="${r.p}" alt="" width="48" height="48" class="gr-av" loading="lazy"><span class="gr-who"><b>${r.n}</b><small><svg class="gr-g" width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0124 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3a12 12 0 01-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>Posted on Google</small></span></figcaption><p class="gr-st" aria-label="${r.r} out of 5 stars">${'<i>★</i>'.repeat(r.r)}${'<i class="off">★</i>'.repeat(5-r.r)}</p><blockquote>${r.q}</blockquote><p class="gr-ver">Original review, quoted as written on Google</p></figure>`;ts.style.opacity=1;},250);
  dots.querySelectorAll('.dot').forEach((d,k)=>d.classList.toggle('active',k===ti));}
dots.querySelectorAll('.dot').forEach((d,k)=>d.onclick=()=>{showT(k);resetT();});
$('#nextT').onclick=()=>{showT(ti+1);resetT();};$('#prevT').onclick=()=>{showT(ti-1);resetT();};
let tTimer;function resetT(){clearInterval(tTimer);tTimer=setInterval(()=>showT(ti+1),6500);}
showT(0);resetT();

// FAQ
document.querySelectorAll('.faq-item button').forEach(b=>b.onclick=()=>{const it=b.parentElement,o=it.classList.toggle('open');b.setAttribute('aria-expanded',o);});

// Quote form -> WhatsApp
$('#quoteForm').addEventListener('submit',e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));
  if(!d.name.trim()||!/^[0-9+ ]{10,14}$/.test(d.phone.trim())){$('#formErr').classList.remove('hidden');return;}
  $('#formErr').classList.add('hidden');
  const msg=`Hello Bani's Creation & Interior,%0A%0AName: ${encodeURIComponent(d.name)}%0APhone: ${encodeURIComponent(d.phone)}%0AProject: ${encodeURIComponent(d.type)}%0ALocation: ${encodeURIComponent(d.loc||'-')}%0ABudget: ${encodeURIComponent(d.budget)}%0ADetails: ${encodeURIComponent(d.msg||'-')}`;
  window.open(`https://api.whatsapp.com/send?phone=919435431848&text=${msg}`,'_blank','noopener');});

// Header, nav highlight, back to top, mobile menu
const header=$('.header'),toTop=$('#toTop');
const secs=[...document.querySelectorAll('main section[id]')],navs=[...document.querySelectorAll('.nav-link')];let offs=[],maxS=1,ticking=false,curId='';
const measure=()=>{offs=secs.map(s=>s.getBoundingClientRect().top+scrollY);maxS=Math.max(1,document.documentElement.scrollHeight-innerHeight);};
const onScroll=()=>{ticking=false;const y=scrollY;header.classList.toggle('scrolled',y>40);toTop.classList.toggle('show',y>700);
  const pr=document.getElementById('progress');if(pr)pr.style.transform='scaleX('+Math.min(1,y/maxS).toFixed(4)+')';
  let id='home';offs.forEach((o,k)=>{if(o-120<=y)id=secs[k].id;});
  if(id!==curId){curId=id;navs.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+id));}};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
addEventListener('resize',()=>{measure();onScroll();},{passive:true});addEventListener('load',()=>{measure();onScroll();});
if(window.ResizeObserver)new ResizeObserver(()=>measure()).observe(document.body);
measure();onScroll();
toTop.onclick=()=>scrollTo({top:0,behavior:'smooth'});
const mb=$('#menuBtn'),mm=$('#mobileMenu');
mb.onclick=()=>{const o=mm.classList.toggle('hidden');mb.setAttribute('aria-expanded',!o);header.classList.add('scrolled');};
mm.querySelectorAll('a').forEach(a=>a.onclick=()=>{mm.classList.add('hidden');mb.setAttribute('aria-expanded','false');});

// Reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const runCount=c=>{const to=+c.dataset.to,dec=+(c.dataset.dec||0);let n=0;const st=dec?to/40:Math.max(1,Math.ceil(to/60));
  const t=setInterval(()=>{n=Math.min(to,n+st);c.textContent=n.toFixed(dec);if(n>=to)clearInterval(t);},25);};
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){runCount(e.target);cio.unobserve(e.target);}}),{threshold:0});
document.querySelectorAll('.counter').forEach(c=>cio.observe(c));

// ===== Vibrant layer =====
const prog=document.getElementById('progress');

// Hero: full-screen project slideshow with sliced transition
(function(){const hs=document.getElementById('hs');if(!hs)return;
const imgs=[...hs.querySelectorAll('.hs-img')],D=[{c:'Residential',n:'Sage Dining Room',l:'Guwahati, Assam'},{c:'Residential',n:'Teal Living Room',l:'Guwahati, Assam'},{c:'Residential',n:'Jaali Partition Living',l:'Guwahati, Assam'},{c:'Residential',n:'Mint Dining Room',l:'Guwahati, Assam'},{c:'Residential',n:'Olive Living Room',l:'Guwahati, Assam'},{c:'Commercial',n:'Unisex Salon',l:'Guwahati, Assam'}];
const cap=document.getElementById('hsCap'),cat=document.getElementById('hsCat'),nm=document.getElementById('hsName'),loc=document.getElementById('hsLoc'),cnt=document.getElementById('hsCount');
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;let i=0,busy=false,timer;
function go(k){k=(k+imgs.length)%imgs.length;if(busy||k===i)return;const nx=imgs[k];
 if(!nx.complete||!nx.naturalWidth){nx.addEventListener('load',()=>go(k),{once:true});return;}
 busy=true;const src=nx.currentSrc||nx.src,W=hs.clientWidth,H=hs.clientHeight,iw=nx.naturalWidth,ih=nx.naturalHeight;
 const s=Math.max(W/iw,H/ih),bw=iw*s,bh=ih*s,ox=(W-bw)/2,oy=(H-bh)/2,n=rm?1:(W<640?4:7),sw=W/n;
 const L=document.createElement('div');L.className='hs-strips';
 for(let t=0;t<n;t++){const d=document.createElement('i');d.style.cssText='left:'+(t*sw)+'px;width:'+(Math.ceil(sw)+1)+'px;background-image:url("'+src+'");background-size:'+bw+'px '+bh+'px;background-position:'+(ox-t*sw)+'px '+oy+'px;animation-delay:'+(t*85)+'ms';L.appendChild(d);}
 hs.appendChild(L);cap.classList.add('out');const T=rm?500:1000+n*85;
 setTimeout(()=>{cat.textContent=D[k].c;nm.textContent=D[k].n;loc.textContent=D[k].l;cnt.textContent=String(k+1).padStart(2,'0');cap.classList.remove('out');},Math.min(T,750));
 setTimeout(()=>{imgs[i].classList.remove('on');nx.classList.add('on');i=k;L.remove();busy=false;},T+40);}
function auto(){clearInterval(timer);timer=setInterval(()=>{if(!document.hidden)go(i+1);},6500);}
document.getElementById('hsNext').onclick=()=>{go(i+1);auto();};document.getElementById('hsPrev').onclick=()=>{go(i-1);auto();};
let x0=null;hs.parentElement.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;},{passive:true});
hs.parentElement.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50){go(dx<0?i+1:i-1);auto();}x0=null;},{passive:true});
auto();})();
const reelData=projects.filter(p=>p.v);
document.getElementById('reelTrack').innerHTML=reelData.map(p=>`<a class="reel" href="https://www.youtube.com/shorts/${p.id}" target="_blank" rel="noopener"><img src="images/yt_${p.id}.jpg" alt="${p.t}" loading="lazy"><span class="pl">&#9654; REEL</span><span class="cap"><b class="font-serif text-lg block">${p.t}</b>${p.loc}</span></a>`).join('');
const rt=document.getElementById('reelTrack');
document.getElementById('reelNext').onclick=()=>rt.scrollBy({left:480,behavior:'smooth'});
document.getElementById('reelPrev').onclick=()=>rt.scrollBy({left:-480,behavior:'smooth'});

// ===== Service explorer =====
(()=>{const tabs=[...document.querySelectorAll('.sx-tab')],pans=[...document.querySelectorAll('.sx-panel')],bar=document.querySelector('.sx-prog i'),box=document.querySelector('.sx');
if(!tabs.length)return;let cur=0,timer=null,paused=false;const DUR=6500;
const show=(i,focus)=>{cur=(i+tabs.length)%tabs.length;tabs.forEach((t,k)=>{t.classList.toggle('on',k===cur);t.setAttribute('aria-selected',k===cur);t.tabIndex=k===cur?0:-1;});
  pans.forEach((p,k)=>p.classList.toggle('on',k===cur));if(focus)tabs[cur].focus();
  const l=tabs[cur].closest('.sx-list');if(l&&l.scrollWidth>l.clientWidth){l.scrollTo({left:tabs[cur].parentElement.offsetLeft-16,behavior:'smooth'});}
  restart();};
const restart=()=>{clearTimeout(timer);if(bar){bar.style.transition='none';bar.style.width='0';void bar.offsetWidth;}
  if(paused||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  if(bar){bar.style.transition=`width ${DUR}ms linear`;bar.style.width='100%';}timer=setTimeout(()=>show(cur+1),DUR);};
tabs.forEach((t,k)=>{t.addEventListener('click',()=>{paused=true;show(k);});
  t.addEventListener('keydown',e=>{if(['ArrowDown','ArrowRight'].includes(e.key)){e.preventDefault();paused=true;show(cur+1,true);}if(['ArrowUp','ArrowLeft'].includes(e.key)){e.preventDefault();paused=true;show(cur-1,true);}});});
box.addEventListener('mouseenter',()=>{paused=true;restart();});box.addEventListener('mouseleave',()=>{paused=false;restart();});
// swipe on panel (touch)
let sx0=null;const st=document.querySelector('.sx-stage');st.addEventListener('touchstart',e=>sx0=e.touches[0].clientX,{passive:true});
st.addEventListener('touchend',e=>{if(sx0===null)return;const dx=e.changedTouches[0].clientX-sx0;if(Math.abs(dx)>50){paused=true;show(cur+(dx<0?1:-1));}sx0=null;});
const nx=document.querySelector('.sx-next'),pv=document.querySelector('.sx-prev');if(nx)nx.onclick=()=>{paused=true;show(cur+1)};if(pv)pv.onclick=()=>{paused=true;show(cur-1)};
// start only when visible
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){restart();}else{clearTimeout(timer);}}),{threshold:.3}).observe(box);
// prefill quote form
document.querySelectorAll('.sx-ask').forEach(a=>a.addEventListener('click',()=>{const sel=document.querySelector('#quoteForm select[name=type]'),v=a.dataset.svc;if(!sel)return;
  let o=[...sel.options].find(x=>x.text===v);if(!o){o=new Option(v,v);sel.add(o,0);}sel.value=o.value;}));
})();

// ===== Lookbook tabs + photo viewer =====
(()=>{const tabs=[...document.querySelectorAll('.lk-tab')],pans=[...document.querySelectorAll('.lk-panel')];
tabs.forEach(t=>t.onclick=()=>{tabs.forEach(x=>{x.classList.toggle('on',x===t);x.setAttribute('aria-selected',x===t);});pans.forEach(p=>p.classList.toggle('on',p.dataset.k===t.dataset.k));});
const pv=document.getElementById('pv');if(!pv)return;const im=pv.querySelector('img'),cap=pv.querySelector('figcaption');let list=[],k=0;
const show=()=>{const b=list[k];im.src=b.dataset.full;im.alt=b.querySelector('img').alt;cap.innerHTML=b.dataset.cap+` <small>${k+1} / ${list.length}</small>`;};
const close=()=>{pv.hidden=true;document.body.style.overflow='';};
document.querySelectorAll('.lk-item,.aw-ph').forEach(b=>b.addEventListener('click',()=>{list=[...b.closest('.lk-grid,.aw-gal').querySelectorAll('.lk-item,.aw-ph')];k=list.indexOf(b);show();pv.hidden=false;document.body.style.overflow='hidden';pv.querySelector('.pv-x').focus();}));
pv.querySelector('.pv-x').onclick=close;pv.querySelector('.pv-n').onclick=()=>{k=(k+1)%list.length;show();};pv.querySelector('.pv-p').onclick=()=>{k=(k-1+list.length)%list.length;show();};
pv.addEventListener('click',e=>{if(e.target===pv)close();});
document.addEventListener('keydown',e=>{if(pv.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')pv.querySelector('.pv-n').click();if(e.key==='ArrowLeft')pv.querySelector('.pv-p').click();});
let x0=null;pv.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});pv.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)(d<0?pv.querySelector('.pv-n'):pv.querySelector('.pv-p')).click();x0=null;});
})();
// ===== Reel library =====
(()=>{const g=document.getElementById('rlGrid');if(!g)return;const cards=[...g.children],more=document.getElementById('rlMore');let f='all',all=false;
const lim=()=>innerWidth<640?6:innerWidth<1024?9:10;
const apply=()=>{let n=0;const L=lim();cards.forEach(c=>{const m=f==='all'||c.dataset.c===f;const vis=m&&(all||f!=='all'||n<L);if(m)n++;c.hidden=!vis;});more.hidden=all||f!=='all'||n<=L;};
document.querySelectorAll('.rl-f').forEach(b=>b.onclick=()=>{document.querySelectorAll('.rl-f').forEach(x=>x.classList.toggle('on',x===b));f=b.dataset.f;apply();});
more.onclick=()=>{all=true;apply();};apply();})();

// ===== v13: intro curtain + staggered reveals =====
(()=>{const intro=document.getElementById('intro');const hide=()=>{if(intro&&!intro.classList.contains('done')){intro.classList.add('done');setTimeout(()=>intro.remove(),1000);}};
if(document.readyState!=='loading')setTimeout(hide,500);else document.addEventListener('DOMContentLoaded',()=>setTimeout(hide,500));setTimeout(hide,1600);
// stagger sibling reveals
const groups=new Map();document.querySelectorAll('.reveal').forEach(el=>{const p=el.parentElement;if(!groups.has(p))groups.set(p,[]);groups.get(p).push(el);});
groups.forEach(list=>{if(list.length>1)list.forEach((el,i)=>el.style.setProperty('--d',Math.min(i,6)*.09+'s'));});
// pop-in cards
const pops=document.querySelectorAll('.tip,.usp,.promise li,.dz-stats a,.dz-vals li,.jr-line li,.rl,.nums div');
const po=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');po.unobserve(t);setTimeout(()=>{t.classList.remove('pop');t.style.removeProperty('--d');},1500);}}),{threshold:.08,rootMargin:'0px 0px -30px 0px'});
pops.forEach(el=>{const sib=[...el.parentElement.children];el.classList.add('pop');el.style.setProperty('--d',Math.min(sib.indexOf(el)%6,5)*.08+'s');po.observe(el);});
// reel library: re-trigger pop when filter shows hidden cards
document.querySelectorAll('.rl-f,#rlMore').forEach(b=>b.addEventListener('click',()=>document.querySelectorAll('.rl:not([hidden])').forEach(c=>c.classList.add('in'))));
})();

// ===== Canonical self-fix: when hosted on another address (e.g. GitHub Pages), point canonical/og:url at it =====
(()=>{try{const c=document.querySelector('link[rel="canonical"]');if(!c||!/^https?:$/.test(location.protocol))return;const here=location.origin+location.pathname.replace(/index\.html$/,'');if(new URL(c.href).origin!==location.origin){c.href=here;const o=document.querySelector('meta[property="og:url"]');if(o)o.content=here;}}catch(e){}})();
// ===== Visitor analytics (Google Analytics 4) + click tracking =====
(()=>{const m=document.querySelector('meta[name="ga4-id"]');const id=m?(m.content||'').trim():'';const on=/^G-[A-Z0-9]{4,}$/.test(id);
window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
if(on){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.appendChild(s);window.gtag('js',new Date());window.gtag('config',id);}
const ev=(name,p)=>{if(on)window.gtag('event',name,p||{});};window.bcTrack=ev;
const rules=[[/instagram\.com/,'social_click','Instagram'],[/facebook\.com\/indiacreativeawards/,'award_click','Award announcement'],[/facebook\.com/,'social_click','Facebook'],[/youtube\.com\/(shorts|watch)|youtu\.be/,'video_click','YouTube video'],[/youtube\.com/,'social_click','YouTube'],[/linkedin\.com/,'social_click','LinkedIn'],[/quora\.com/,'social_click','Quora'],[/whatsapp\.com|wa\.me/,'contact_click','WhatsApp'],[/^tel:/,'contact_click','Phone call'],[/^mailto:/,'contact_click','Email'],[/docs\.google\.com\/forms/,'form_open','Google Form'],[/share\.google|g\.page|writereview|search\.google\.com\/local/,'review_click','Google reviews'],[/google\.[a-z.]+\/maps|maps\.app\.goo\.gl/,'directions_click','Google Maps'],[/bcinteriorstudio\.com/,'outbound_click','Old website']];
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a){const u=a.getAttribute('href')||'';for(const[r,n,l]of rules){if(r.test(u)){ev(n,{link_label:l,link_url:u.slice(0,100),section:(a.closest('section[id],footer,nav')||{}).id||'footer'});break;}}if(u.startsWith('#')&&u.length>1)ev('menu_click',{link_label:u.slice(1)});return;}
const b=e.target.closest&&e.target.closest('[data-yt],#ambBtn,.p-card,.lk-item,.aw-ph');if(!b)return;
if(b.id==='ambBtn')ev('music_toggle');else if(b.dataset.yt)ev('video_play',{video_id:b.dataset.yt});else ev('photo_open',{section:(b.closest('section[id]')||{}).id||''});},{capture:true,passive:true});
const f=document.getElementById('quoteForm');if(f)f.addEventListener('submit',()=>ev('generate_lead',{method:'Quote form to WhatsApp'}),{capture:true});
if(on&&'IntersectionObserver'in window){const seen=new Set();const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&!seen.has(x.target.id)){seen.add(x.target.id);ev('section_view',{section:x.target.id});io.unobserve(x.target);}}),{threshold:.4});['awards','brands','portfolio','services','clients','testimonials','quote','contact'].forEach(i=>{const el=document.getElementById(i);if(el)io.observe(el);});}
})();

// Send Us Your Queries popup (shows once per visit; can be closed and reopened from the side tab)
(()=>{const p=document.getElementById('qPop'),tab=document.getElementById('qTab');if(!p||!tab)return;
let last=null,timer=null;const K='bc_q_seen';
const seen=()=>{try{return sessionStorage.getItem(K)==='1'}catch(e){return false}},mark=()=>{try{sessionStorage.setItem(K,'1')}catch(e){}};
function open(src){if(!p.hidden)return;last=document.activeElement;p.hidden=false;requestAnimationFrame(()=>p.classList.add('on'));tab.classList.add('off');mark();p.querySelector('.qp-x').focus({preventScroll:true});if(window.bcTrack)window.bcTrack('queries_popup_open',{source:src});}
function close(){if(p.hidden)return;p.classList.remove('on');tab.classList.remove('off');setTimeout(()=>{p.hidden=true;},300);if(last&&last.focus)last.focus({preventScroll:true});}
p.querySelectorAll('[data-qx]').forEach(b=>b.addEventListener('click',close));
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
p.querySelectorAll('.qp-b').forEach(a=>a.addEventListener('click',()=>{if(window.bcTrack)window.bcTrack('queries_popup_click',{link:a.classList.contains('qp-wa')?'whatsapp':'google_form'});}));
tab.addEventListener('click',()=>open('tab'));
const busy=()=>{const v=document.getElementById('pv'),l=document.getElementById('lightbox'),m=document.getElementById('mobileMenu');return (v&&getComputedStyle(v).display!=='none')||(l&&!l.classList.contains('hidden'))||(m&&!m.classList.contains('hidden')&&getComputedStyle(m).display!=='none')||document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);};
const auto=src=>{if(seen())return;if(busy()){timer=setTimeout(()=>auto(src),6000);return;}open(src);};
if(!seen()){timer=setTimeout(()=>auto('auto'),14000);
 const onS=()=>{const d=document.documentElement;if(scrollY>(d.scrollHeight-innerHeight)*0.45){window.removeEventListener('scroll',onS);clearTimeout(timer);auto('scroll');}};
 window.addEventListener('scroll',onS,{passive:true});}
})();

;(()=>{document.querySelectorAll('.dg-it').forEach(a=>a.addEventListener('click',()=>{const t=document.querySelector('.lk-tab[data-k="'+a.dataset.lk+'"]');if(t)t.click();}));})();

;(()=>{const cols=[...document.querySelectorAll('.rc-col')];if(!cols.length)return;
 const set=(c,o)=>{c.classList.toggle('open',o);const b=c.querySelector('.rc-tg');if(b)b.setAttribute('aria-expanded',o?'true':'false');};
 const hov=matchMedia('(hover:hover) and (min-width:768px)');
 cols.forEach(c=>{const b=c.querySelector('.rc-tg'),w=c.querySelector('.rc-tgw');if(!b)return;
  b.addEventListener('click',e=>{e.stopPropagation();const o=!c.classList.contains('open');cols.forEach(x=>set(x,false));set(c,o);});
  w.addEventListener('mouseenter',()=>{if(hov.matches)b.setAttribute('aria-expanded','true');});
  w.addEventListener('mouseleave',()=>{if(hov.matches){set(c,false);}});});
 document.addEventListener('click',e=>{if(!e.target.closest('.rc-col'))cols.forEach(x=>set(x,false));});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')cols.forEach(x=>{if(x.classList.contains('open')){set(x,false);x.querySelector('.rc-tg').focus();}});});
})();

;
/* Bani's Creation & Interior - lobby piano ambience
   Music: "Clair de Lune" (Claude Debussy), performed by Laurens Goedhart, CC BY 3.0, via Wikimedia Commons. */
(()=>{
const btn=document.getElementById('ambBtn'),toast=document.getElementById('ambToast');if(!btn)return;
const KEY='bani_amb',SRC='music.mp3',VOL=.42;
const AC=window.AudioContext||window.webkitAudioContext;
const audio=new Audio();audio.preload='none';audio.loop=true;audio.src=SRC;audio.setAttribute('playsinline','');
let ctx=null,master=null,playing=false,fadeT=null;
function impulse(c,sec){const r=c.sampleRate,l=Math.floor(r*sec),b=c.createBuffer(2,l,r);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<l;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/l,3);}return b;}
function graph(){if(ctx||!AC)return;try{ctx=new AC();const src=ctx.createMediaElementSource(audio);
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-24;comp.knee.value=18;comp.ratio.value=3;comp.attack.value=.02;comp.release.value=.4;
  const warm=ctx.createBiquadFilter();warm.type='highshelf';warm.frequency.value=6000;warm.gain.value=-3;
  const verb=ctx.createConvolver();verb.buffer=impulse(ctx,3.2);const wet=ctx.createGain();wet.gain.value=.22;
  master=ctx.createGain();master.gain.value=0;
  src.connect(comp);comp.connect(warm);warm.connect(master);comp.connect(verb);verb.connect(wet);wet.connect(master);master.connect(ctx.destination);
 }catch(e){ctx=null;master=null;}}
function fadeTo(v,sec){if(master){const t=ctx.currentTime;master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);master.gain.linearRampToValueAtTime(v,t+sec);}
 else{clearInterval(fadeT);const st=(v-audio.volume)/(sec*20);fadeT=setInterval(()=>{const n=audio.volume+st;if((st>0&&n>=v)||(st<=0&&n<=v)){audio.volume=Math.max(0,Math.min(1,v));clearInterval(fadeT);}else audio.volume=Math.max(0,Math.min(1,n));},50);}}
function setUI(on){btn.classList.toggle('on',on);btn.setAttribute('aria-pressed',on);
 btn.querySelector('.amb-l').textContent=on?'Clair de Lune \u00b7 on':'Music off';btn.setAttribute('aria-label',on?'Pause background piano music':'Play soft background piano music');}
function play(){if(playing)return;playing=true;graph();if(ctx)ctx.resume();if(!master)audio.volume=0;
 const p=audio.play();setUI(true);hideToast();
 if(p&&p.then)p.then(()=>fadeTo(VOL,3.5)).catch(()=>{playing=false;setUI(false);});else fadeTo(VOL,3.5);}
function stop(){if(!playing)return;playing=false;setUI(false);fadeTo(0,1.2);setTimeout(()=>{if(!playing)audio.pause();},1300);}
function hideToast(){if(toast&&!toast.hidden){toast.classList.remove('show');setTimeout(()=>toast.hidden=true,500);}}
btn.addEventListener('click',e=>{e.stopPropagation();if(playing){stop();localStorage.setItem(KEY,'off');}else{play();localStorage.setItem(KEY,'on');}});
if(toast){toast.querySelector('.amb-yes').onclick=e=>{e.stopPropagation();play();localStorage.setItem(KEY,'on');};
 toast.querySelector('.amb-no').onclick=e=>{e.stopPropagation();localStorage.setItem(KEY,'off');hideToast();};}
// Browsers allow sound only after the visitor interacts: begin softly on the first tap/click/key unless switched off.
const pref=localStorage.getItem(KEY);
const first=e=>{if(e.target.closest&&e.target.closest('#ambToast,#ambBtn'))return;['pointerdown','keydown'].forEach(n=>removeEventListener(n,first,true));if(localStorage.getItem(KEY)!=='off'&&!playing)play();};
if(pref!=='off'){['pointerdown','keydown'].forEach(n=>addEventListener(n,first,true));
 if(toast&&!pref){setTimeout(()=>{toast.hidden=false;requestAnimationFrame(()=>toast.classList.add('show'));},2600);setTimeout(()=>{if(!playing)hideToast();},14000);}}
let wasPlaying=false;
document.addEventListener('visibilitychange',()=>{if(document.hidden){wasPlaying=playing;if(playing){audio.pause();}}else if(wasPlaying&&playing){if(ctx)ctx.resume();audio.play().catch(()=>{});}});
setUI(false);
const mq=matchMedia('(min-width:1024px)'),menu=document.getElementById('menuBtn');
const place=()=>{if(mq.matches){if(btn.parentElement!==document.body)document.body.appendChild(btn);}else if(menu&&btn.nextElementSibling!==menu){menu.parentElement.insertBefore(btn,menu);}};
place();mq.addEventListener?mq.addEventListener('change',place):mq.addListener(place);
})();
