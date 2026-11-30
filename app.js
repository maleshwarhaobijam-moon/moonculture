(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)], byId=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const hasGsap=!!window.gsap;
const PAL=['#fee129','#fda162','#fd5645','#dd7ae8','#0078fe'];
const SOFT=['#fee129','#fda162','#ff7a66','#dd7ae8','#6db3ff','#fff08a'];
const mod=(n,f)=>{try{f()}catch(e){console.error('['+n+']',e)}};
const animate=hasGsap&&!reduce;
if(animate)document.documentElement.classList.add('anim');

/* ================= DATA ================= */
const brands=["Homiga","Glen’s Bakehouse","Truffles","Centrix","Maverick & Farmer Coffee","Just Loaf","Vienna Bakehouse & Kitchen","Dialynx Health","Garden Asia","Masala Love & Co","The Faith Cafe","Melt N’ Brew","Skin Fond Esthetics","Nativity Bar & Kitchen","Sunburn Union","Nailashes","House of Nails","Luthai India","Vision Films","Janair Management","Iris Studio","Dunea AI","Bastian Garden City","Ganbeii Microbrewery","Rooz Arabic Restaurant","Nuvrah","Espressoulster Coffee","Zingron","Chihan Restaurant","Hydra Club & Kitchen","THE MUTED.","NISKA","MYDESIGNATION","Cava Athleisure","VIJAYDEEPAM","JEWELBOX","SHIVARONEWYORK","NEONMARKET","AAKASHA","LATCHA","JOAD"];
const services=[
["Influencer campaigns","Campaign strategy, creator research and shortlisting, outreach, fee and deliverable coordination, briefing, agreed content reviews, publishing schedules, and reporting."],
["Product launches and seeding","Creator-led product introductions, unboxings, demos, and launches. We plan the gifting list and coordinate dispatch with your team. Posting commitments are agreed separately where required."],
["Creator meetups and brand activations","Event concept, creator guest list, invitations, RSVPs, on-site creator coordination, and post-event follow-up. Formats include creator dinners, café previews, store openings, and product experiences."],
["UGC and creator-led content production","Short-form videos, product demos, tutorials, testimonials where appropriate, and lifestyle content for your brand’s channels. We agree on assets, revisions, and usage rights upfront."],
["Ongoing creator programmes","Monthly campaign planning, recurring collaborations, ambassador programmes, and regular reviews to identify which creators and formats to work with again."],
["Affiliate and paid amplification support","Creator-specific codes or links, coordination of eligible creator assets for paid campaigns, and reporting on trackable actions where available. Media budgets and content usage are agreed separately."]];
const steps=[
["Define what the campaign needs to achieve","We start with the action you want from the audience. Should they discover the brand, learn about a product, visit a location, make an enquiry, or buy? That decision shapes who we shortlist, what we ask them to create, and how we measure the campaign."],
["Shortlist creators for your approval","We research creators based on your target audience, location, industry, content style, and budget. Your shortlist can include creator profiles, relevant work samples, why each creator fits, and audience insights or indicative fees where available. Once you approve the shortlist, we reach out to confirm availability and terms."],
["Confirm the right collaboration for each creator","Paid partnership, product gifting, UGC commission, meetup appearance, or ambassador partnership. Before the work starts, we confirm the format, number of deliverables, fees, review rounds, dates, disclosures, and usage rights."],
["Brief creators and coordinate content","Each creator gets a brief with the product or experience to feature, the key message, required tags, relevant claims or disclosure guidance, and the action we want viewers to take. Creators bring their own style. Moon Culture tracks submission dates, coordinates agreed reviews, and records approvals. Your team supplies accurate brand and product information, approved assets, samples where needed, and feedback within the agreed review window."],
["Publish and track the campaign","We coordinate the publishing schedule around your launch, event, or promotion. Content can go out in stages, with a preview before launch, product demonstrations or experiences at launch, and follow-up content during the campaign window. We collect available live links and track agreed deliverables. If the campaign uses creator-specific codes or links, we agree on the tracking setup before the content goes live."],
["Report results and what to repeat","Your campaign summary can include confirmed creators, published content and links, publishing status, and available performance data. Where tracking is set up, we can include clicks, enquiries, bookings, or code redemptions. The report helps your team decide which creators to work with again and which content to reuse within the agreed rights."]];
const creators=[
["s-life","Lifestyle creators","Day-in-the-life reels, routines, personal recommendations, and product integrations","Consumer brands and products that fit into everyday life","#fee129","#fd5645","#fff"],
["s-food","Food bloggers and food vloggers","Tastings, first-visit reels, menu highlights, venue walkthroughs, and dining vlogs","Restaurants, cafés, cloud kitchens, and food launches","#fda162","#fee129","#fd5645"],
["s-beauty","Beauty and skincare creators","Routines, application tutorials, product demos, and texture close-ups","Skincare, cosmetics, salons, and beauty launches","#ff9a8c","#dd7ae8","#fee129"],
["s-fash","Fashion and styling creators","Try-ons, styling reels, occasion looks, and accessory pairings","Apparel, athleisure, jewellery, and accessories","#e9a8f2","#0078fe","#fee129"],
["s-fit","Fitness and wellness creators","Workout content, activewear try-ons, studio visits, and wellness routines","Fitness brands, studios, activewear, and wellness experiences","#7dbbff","#fee129","#fd5645"],
["s-trav","Travel and hospitality creators","Property tours, stay experiences, destination guides, and itineraries","Hotels, resorts, venues, and travel brands","#fee129","#0078fe","#fd5645"],
["s-tech","Tech and business creators","App walkthroughs, demos, explainers, and founder interviews","Apps, AI tools, software, and services","#fda162","#dd7ae8","#fee129"],
["s-local","Hyperlocal and city creators","Neighbourhood guides, event coverage, and local discovery content","Store openings, café previews, pop-ups, and city-specific campaigns","#ff9a8c","#fee129","#0078fe"],
["s-ugc","UGC creators","Product demos, unboxings, voiceovers, and short-form videos commissioned for the brand","Brand social channels, product pages, and paid ads where rights are agreed","#e9a8f2","#fda162","#fee129"]];
const models=[
["Paid partnership","The creator agrees to a fee, specific deliverables, and a publishing window. This works for launches or campaigns that require confirmed posts."],
["Product gifting or seeding","Selected creators receive products to try. Posting is voluntary unless a content commitment is agreed."],
["UGC commission","The creator produces assets for the brand to publish. Creator account posting, raw footage, and paid usage can be scoped separately."],
["Creator meetup or event appearance","The creator attends a brand experience. Attendance and any contracted content are agreed as separate deliverables."],
["Ambassador or affiliate partnership","The creator works with the brand over time. Where applicable, unique codes or links can track eligible actions and inform commission."]];

/* ================= RENDER (always) ================= */
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
mod('render',()=>{
  // brands: two rows
  const mq=byId('mq'); const rows=[[],[]];
  brands.forEach((b,i)=>rows[i%2].push(`<span class="chipb c${(i%5)+1}">${esc(b)}</span>`));
  rows.forEach(r=>{const d=document.createElement('div');d.className='mq-row';d.innerHTML=r.join('');mq.appendChild(d)});
  if(animate)$$('.mq-row').forEach(r=>{r.innerHTML+=r.innerHTML+r.innerHTML.slice(0,0)});
  // ticker
  const t='<span>Creators <b>×</b> Brands <b>×</b> Experiences <b>✦</b></span>';
  byId('tick').innerHTML=t.repeat(8);
  // bubbles
  const icons=['i-heart','i-comment','i-share','i-play','i-star'];
  byId('bubbles').innerHTML=Array.from({length:10},(_,i)=>`<span class="bub" style="left:${50+i*5}%;--t:${10+(i*7)%9}s;--dl:${-i*1.7}s"><svg><use href="#${icons[i%5]}"/></svg></span>`).join('');
  // services accordion
  const svc=byId('svc');
  svc.innerHTML=services.map((s,i)=>`<div class="card rv" tabindex="0" role="button" aria-expanded="false"><span class="n">${String(i+1).padStart(2,'0')}</span><h3>${s[0]}</h3><span class="plus">+</span><p>${s[1]}</p></div>`).join('');
  $$('.card',svc).forEach(c=>{const tg=()=>{c.classList.toggle('open');c.setAttribute('aria-expanded',c.classList.contains('open'))};c.addEventListener('click',tg);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}})});
  // creators
  byId('gal').innerHTML=creators.map((c,i)=>`<article class="cc" style="background:${c[4]};--a:${c[5]};--b:${c[6]}"><small>Type ${String(i+1).padStart(2,'0')}</small><div class="ill"><svg viewBox="0 0 200 160"><use href="#${c[0]}"/></svg></div><h3>${c[1]}</h3><p>${c[2]}</p><div class="fit">Fits — ${c[3]}</div></article>`).join('');
  // process
  const proc=byId('proc');
  steps.forEach((s,i)=>{const d=document.createElement('div');d.className='pstep';d.style.setProperty('--c',PAL[i%5]);d.innerHTML=`<div class="node">${i+1}</div><div class="pc"><h3>${s[0]}</h3><p>${s[1]}</p></div>`;proc.appendChild(d)});
  // models
  byId('models').innerHTML=models.map((m,i)=>`<div class="model"><i style="background:${PAL[i%5]}"></i><h3>${m[0]}</h3><p>${m[1]}</p></div>`).join('');
  // seats
  const seats=byId('seats');
  for(let i=0;i<10;i++){const a=(i/10)*Math.PI*2-Math.PI/2+.31;const s=document.createElement('div');s.className='seat';s.style.cssText=`left:${50+Math.cos(a)*43}%;top:${92+Math.sin(a)*82}px;--c:${PAL[i%5]};z-index:${Math.sin(a)<0?0:3}`;s.innerHTML='<svg><use href="#i-user"/></svg>';seats.appendChild(s)}
});

/* ================= SCROLL STATE (works without gsap) ================= */
mod('scroll',()=>{
  const prog=byId('prog'),hdr=byId('hdr'),hero=byId('hero'),plan=byId('plan');
  let last=0;
  const on=()=>{
    const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
    prog.style.transform=`scaleX(${max>0?Math.min(1,y/max):0})`;
    hdr.classList.toggle('scrolled',y>10);
    if(y>last&&y>260)hdr.classList.add('hide');else if(y<last)hdr.classList.remove('hide');
    last=y;
    const past=hero.getBoundingClientRect().bottom<0;
    const inPlan=plan.getBoundingClientRect().top<innerHeight*.6;
    document.body.classList.toggle('showCta',past&&!inPlan);
  };
  addEventListener('scroll',on,{passive:true});on();
});

/* ================= CONFETTI + SHOOTING STAR ================= */
let burst=()=>{},rain=()=>{},shoot=()=>{};
mod('fx',()=>{
  if(reduce)return;
  const cv=byId('fx'),ctx=cv.getContext('2d');let W,H,dpr;
  const size=()=>{dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};size();addEventListener('resize',size);
  const parts=[];let run=false;
  let shape='star';window.__mcShape=v=>{shape=v};
  const star=(x,y,r,rot)=>{
    if(shape==='heart'){ctx.save();ctx.translate(x,y);ctx.rotate(rot*.25);ctx.scale(r/10,r/10);ctx.beginPath();ctx.moveTo(0,5);ctx.bezierCurveTo(-13,-3,-6,-12,0,-5);ctx.bezierCurveTo(6,-12,13,-3,0,5);ctx.fill();ctx.restore();return}
    if(shape==='moon'){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(r/10,r/10);ctx.beginPath();ctx.arc(0,0,10,-Math.PI/2,Math.PI/2,true);ctx.arc(5,0,11.18,Math.atan2(10,-5),Math.atan2(-10,-5)+2*Math.PI,false);ctx.fill();ctx.restore();return}
    ctx.beginPath();for(let i=0;i<8;i++){const a=rot+i*Math.PI/4,rr=i%2?r*.3:r;ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}ctx.closePath();ctx.fill()};
  const loop=()=>{
    ctx.clearRect(0,0,W,H);
    for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.vy+=p.g;p.vx*=.992;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.life-=p.d;
      if(p.life<=0||p.y>H+40){parts.splice(i,1);continue}
      ctx.globalAlpha=Math.min(1,p.life*1.6);ctx.fillStyle=p.c;star(p.x,p.y,p.r,p.rot)}
    ctx.globalAlpha=1;
    if(parts.length)requestAnimationFrame(loop);else{run=false;ctx.clearRect(0,0,W,H)}
  };
  const go=()=>{if(!run){run=true;requestAnimationFrame(loop)}};
  burst=(x,y,n=36)=>{for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=3+Math.random()*9;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-4,r:5+Math.random()*11,rot:Math.random()*6,vr:(Math.random()-.5)*.3,c:PAL[i%5],life:1,d:.008+Math.random()*.01,g:.22})}go()};
  rain=(n=70)=>{for(let i=0;i<n;i++)parts.push({x:Math.random()*W,y:-20-Math.random()*H*.6,vx:(Math.random()-.5)*2,vy:2+Math.random()*4,r:6+Math.random()*12,rot:Math.random()*6,vr:(Math.random()-.5)*.2,c:PAL[i%5],life:1.6,d:.004,g:.04});go()};
  shoot=()=>{
    if(!hasGsap)return;
    const s=document.createElement('div');
    s.innerHTML='<svg viewBox="0 0 24 24" width="64" height="64" style="color:#fee129;filter:drop-shadow(0 0 12px #fee129)"><use href="#i-star"/></svg>';
    s.style.cssText='position:fixed;left:-90px;top:'+(12+Math.random()*30)+'vh;z-index:160;pointer-events:none';document.body.appendChild(s);
    gsap.to(s,{x:innerWidth+200,y:innerHeight*.32,rotation:540,duration:1.1,ease:'power1.in',onUpdate(){const r=s.getBoundingClientRect();burst(r.left+30,r.top+30,1)},onComplete:()=>s.remove()});
  };
});

window.MC={setShape:v=>window.__mcShape&&window.__mcShape(v),burst:(...a)=>burst(...a),rain:(...a)=>rain(...a),shoot:()=>shoot()};

/* ================= CURSOR ================= */
mod('cursor',()=>{
  if(!fine||reduce)return;
  document.documentElement.classList.add('has-cursor');
  const cur=byId('cur'),dot=cur.firstElementChild;
  const trail=Array.from({length:9},(_,i)=>{const d=document.createElement('i');d.className='trail';d.style.background=PAL[i%5];d.style.opacity=(.85-i*.08).toFixed(2);d.style.transform='translate(-100px,-100px)';document.body.appendChild(d);return{d,x:-100,y:-100}});
  let mx=-100,my=-100,cx=-100,cy=-100;
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
  document.addEventListener('mouseover',e=>{const t=e.target.closest&&e.target.closest('[data-cur]');if(t){cur.classList.add('big');dot.textContent=t.dataset.cur}else{cur.classList.remove('big');dot.textContent=''}});
  const tick=()=>{
    cx+=(mx-cx)*.4;cy+=(my-cy)*.4;cur.style.transform=`translate(${cx}px,${cy}px)`;
    let px=cx,py=cy;
    trail.forEach((t,i)=>{t.x+=(px-t.x)*.32;t.y+=(py-t.y)*.32;t.d.style.transform=`translate(${t.x}px,${t.y}px) scale(${1-i*.08})`;px=t.x;py=t.y});
    requestAnimationFrame(tick);
  };tick();
});

if(!hasGsap){const L=byId('loader');if(L)L.remove();return}

/* ================= GSAP ================= */
gsap.registerPlugin(ScrollTrigger);

/* split headings */
const splitEl=el=>{
  const walk=node=>[...node.childNodes].forEach(n=>{
    if(n.nodeType===3){
      const frag=document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;
        if(/^\s+$/.test(p))frag.appendChild(document.createTextNode(' '));
        else{const w=document.createElement('span');w.className='sw';const i=document.createElement('span');i.className='si';i.textContent=p;w.appendChild(i);frag.appendChild(w)}});
      n.replaceWith(frag);
    }else if(n.nodeType===1)walk(n);
  });
  walk(el);
};

/* loader + hero intro */
mod('loader',()=>{
  const L=byId('loader');
  const unlock=()=>{document.body.style.overflow='';ScrollTrigger.refresh()};
  if(reduce){L.remove();return}
  document.body.style.overflow='hidden';
  gsap.set('.hi',{yPercent:118});gsap.set('[data-in]',{opacity:0,y:40});
  const num=byId('ldNum'),o={v:0};
  const heroIn=()=>{
    gsap.timeline({defaults:{ease:'power4.out'}})
      .to('.hi',{yPercent:0,duration:1.1,stagger:.1})
      .to('[data-in]',{opacity:1,y:0,duration:.9,stagger:.1},.25)
      .from('.orbit',{scale:.5,rotation:-25,opacity:0,duration:1.4,ease:'elastic.out(1,.6)'},.35)
      .from('.pillars li',{y:30,opacity:0,stagger:.06,duration:.6},.8);
  };
  gsap.timeline({defaults:{ease:'power3.out'}})
    .from('.ld-logo',{scale:.7,opacity:0,duration:.7})
    .to('.ld-bars i',{scaleX:1,duration:.45,stagger:.08},.35)
    .to(o,{v:100,duration:1.5,ease:'power1.inOut',onUpdate:()=>{num.textContent=Math.round(o.v)}},.2)
    .to('.ld-mid',{opacity:0,duration:.35},'+=.15')
    .to('.ld-col',{yPercent:-100,duration:1,ease:'expo.inOut',stagger:.07},'>-.1')
    .add(()=>{heroIn()},'-=.55')
    .add(()=>{L.remove();unlock()});
  setTimeout(()=>{if(document.body.style.overflow==='hidden'){L&&L.remove();unlock()}},9000);
});

/* headline reveals */
mod('split',()=>{
  if(reduce)return;
  $$('h2.split').forEach(h=>{
    splitEl(h);
    gsap.from($$('.si',h),{yPercent:118,duration:1.1,ease:'power4.out',stagger:.07,scrollTrigger:{trigger:h,start:'top 88%',once:true}});
  });
});

/* generic reveals */
mod('reveal',()=>{
  if(reduce)return;
  ScrollTrigger.batch('.rv',{start:'top 92%',once:true,onEnter:els=>{
    gsap.to(els,{opacity:1,y:0,duration:.9,ease:'power3.out',stagger:.09,overwrite:true,onComplete:()=>{els.forEach(e=>{e.classList.remove('rv');gsap.set(e,{clearProps:'opacity,transform'})})}});
  }});
});

/* magnetic */
mod('magnetic',()=>{
  if(!fine||reduce)return;
  $$('.mag').forEach(el=>{
    el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-(r.left+r.width/2))*.3,y:(e.clientY-(r.top+r.height/2))*.4,duration:.3,ease:'power2.out'})});
    el.addEventListener('mouseleave',()=>gsap.to(el,{x:0,y:0,duration:.8,ease:'elastic.out(1,.4)'}));
  });
});

/* hero: orbit tilt + confetti click + parallax */
mod('hero',()=>{
  const hero=byId('hero'),orbit=byId('orbit');
  if(fine&&!reduce){
    const qx=gsap.quickTo(orbit,'rotationY',{duration:.9,ease:'power3'}),qy=gsap.quickTo(orbit,'rotationX',{duration:.9,ease:'power3'});
    hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect();qx(((e.clientX-r.left)/r.width-.5)*26);qy(-((e.clientY-r.top)/r.height-.5)*20)});
    hero.addEventListener('mouseleave',()=>{qx(0);qy(0)});
  }
  
  gsap.to('.orbit-wrap',{y:-70,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.bubbles',{y:120,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});
});

/* brand marquee (scroll-velocity reactive) */
mod('marquee',()=>{
  const rows=$$('.mq-row');if(!rows.length||reduce)return;
  const st=rows.map((el,i)=>({el,x:0,dir:i%2?1:-1,w:0,hover:false,init:false}));
  st.forEach(s=>{s.el.addEventListener('mouseenter',()=>s.hover=true);s.el.addEventListener('mouseleave',()=>s.hover=false)});
  const measure=()=>st.forEach(s=>{s.w=s.el.scrollWidth/2;if(!s.init&&s.w>0){s.x=s.dir>0?-s.w:0;s.init=true}});
  measure();addEventListener('resize',measure);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
  let boost=0;
  ScrollTrigger.create({onUpdate:self=>{boost=gsap.utils.clamp(-40,40,self.getVelocity()/90)}});
  gsap.ticker.add(()=>{
    boost*=.9;
    st.forEach(s=>{
      if(!s.w)return;
      s.x+=s.dir*((s.hover?0:1.1)+Math.abs(boost)*.7);
      if(s.dir<0&&s.x<=-s.w)s.x+=s.w;if(s.dir>0&&s.x>=0)s.x-=s.w;
      s.el.style.transform=`translate3d(${s.x}px,0,0)`;
    });
  });
  byId('portBtn').addEventListener('click',()=>shoot());
});

/* services physics playground */
mod('physics',()=>{
  const play=byId('play'),panel=byId('svcPanel'),list=byId('svc');
  if(!window.Matter||!fine||reduce||innerWidth<900)return;
  const mqS=matchMedia('(max-width:899px)');
  const lede=byId('svcLede'),L1='Six ways to work with us. Tap a card to see what we handle.',L2='Six ways to work with us. Drag them, throw them, and click one to see what we handle.';
  const syncLede=()=>{lede.textContent=mqS.matches?L1:L2};mqS.addEventListener('change',syncLede);
  list.hidden=true;play.hidden=false;panel.hidden=false;
  
  syncLede();
  const {Engine,World,Bodies,Mouse,MouseConstraint,Events}=Matter;
  const engine=Engine.create();engine.gravity.y=1.15;
  let W=play.clientWidth,H=play.clientHeight;const T=80;let walls=[];
  const makeWalls=()=>{World.remove(engine.world,walls);walls=[Bodies.rectangle(W/2,H+T/2,W+600,T,{isStatic:true}),Bodies.rectangle(-T/2,H/2-600,T,H+1800,{isStatic:true}),Bodies.rectangle(W+T/2,H/2-600,T,H+1800,{isStatic:true})];World.add(engine.world,walls)};
  makeWalls();
  const bodies=[];
  const setPanel=i=>{
    panel.style.background=SOFT[i];
    panel.innerHTML=`<div class="big">0${i+1}</div><div><h3>${services[i][0]}</h3><p>${services[i][1]}</p></div>`;
    gsap.fromTo(panel.children,{y:16,opacity:0},{y:0,opacity:1,duration:.45,stagger:.07,ease:'power3.out'});
  };
  services.forEach((s,i)=>{
    const el=document.createElement('button');el.type='button';el.className='stk';el.style.background=SOFT[i];el.style.height='66px';
    el.innerHTML=`<span class="n">0${i+1}</span>${s[0]}`;play.appendChild(el);
    const w=el.offsetWidth,h=66;
    const b=Bodies.rectangle(W*(.18+.64*Math.random()),-90-i*140,w,h,{chamfer:{radius:h/2},restitution:.42,friction:.25,frictionAir:.012,angle:(Math.random()-.5)*.7});
    b.el=el;b.bw=w;b.bh=h;bodies.push(b);World.add(engine.world,b);
    el.style.transform=`translate(${b.position.x-w/2}px,${b.position.y-h/2}px)`;
    el.addEventListener('pointerdown',e=>{el._p={x:e.clientX,y:e.clientY}});
    el.addEventListener('click',e=>{const p=el._p;el._p=null;if(p&&Math.hypot(e.clientX-p.x,e.clientY-p.y)>8)return;setPanel(i)});
  });
  setPanel(0);
  const mouse=Mouse.create(play);
  ['mousewheel','DOMMouseScroll','wheel'].forEach(ev=>play.removeEventListener(ev,mouse.mousewheel));
  World.add(engine.world,MouseConstraint.create(engine,{mouse,constraint:{stiffness:.18,render:{visible:false}}}));
  let vis=false,last=performance.now();
  new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:.15}).observe(play);
  const frame=t=>{
    requestAnimationFrame(frame);
    if(mqS.matches)return;
    const dt=Math.min(16.667,t-last);last=t;
    if(!vis)return;
    Engine.update(engine,dt||16);
    bodies.forEach(b=>{b.el.style.transform=`translate(${(b.position.x-b.bw/2).toFixed(1)}px,${(b.position.y-b.bh/2).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`});
  };
  requestAnimationFrame(frame);
  addEventListener('resize',()=>{W=play.clientWidth;H=play.clientHeight;makeWalls();bodies.forEach(b=>{if(b.position.x>W-b.bw/2)Matter.Body.setPosition(b,{x:W-b.bw/2-10,y:b.position.y})})});
});

/* creators gallery */
mod('gallery',()=>{
  const gal=byId('gal');
  let down=false,sx=0,sl=0;
  gal.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;sx=e.clientX;sl=gal.scrollLeft;gal.classList.add('drag')});
  addEventListener('pointermove',e=>{if(down)gal.scrollLeft=sl-(e.clientX-sx)});
  addEventListener('pointerup',()=>{down=false;gal.classList.remove('drag')});
  const step=()=>($('.cc',gal).getBoundingClientRect().width+16);
  byId('gPrev').onclick=()=>gal.scrollBy({left:-step(),behavior:'smooth'});
  byId('gNext').onclick=()=>gal.scrollBy({left:step(),behavior:'smooth'});
  const upd=()=>{const r=gal.getBoundingClientRect();$$('.cc',gal).forEach(c=>{const cr=c.getBoundingClientRect();c.style.setProperty('--p',(((cr.left+cr.width/2)-(r.left+r.width/2))/r.width).toFixed(3))})};
  gal.addEventListener('scroll',upd,{passive:true});upd();
});

/* process path */
mod('process',()=>{
  const proc=byId('proc'),fill=byId('spFill'),rider=byId('rider'),st=$$('.pstep',proc);
  const upd=()=>{
    const r=proc.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.55-r.top)/r.height));
    fill.style.height=(p*100)+'%';rider.style.top=(p*100)+'%';rider.style.transform=`rotate(${p*900}deg)`;
    st.forEach(s=>s.classList.toggle('on',(s.offsetTop+44)<=p*proc.offsetHeight));
  };
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
  if(!reduce)st.forEach(s=>gsap.from(s.querySelector('.pc'),{y:50,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 88%',once:true}}));
});

/* tabs */
mod('tabs',()=>{
  const tabs=$$('#tabs [role=tab]');
  tabs.forEach(t=>t.addEventListener('click',()=>{
    tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);byId(x.getAttribute('aria-controls')).hidden=!on});
    const p=byId(t.getAttribute('aria-controls'));gsap.fromTo(p,{y:20,opacity:0},{y:0,opacity:1,duration:.5,ease:'power3.out'});
  }));
});

/* meetups: scene parallax + café example */
mod('meetups',()=>{
  if(reduce)return;
  $$('.scene').forEach(s=>gsap.fromTo($('svg',s),{y:34},{y:-18,ease:'none',scrollTrigger:{trigger:s,start:'top bottom',end:'bottom top',scrub:true}}));
  const ex=byId('example');
  gsap.from('#ticket',{x:160,rotation:22,opacity:0,duration:1.2,ease:'back.out(1.7)',scrollTrigger:{trigger:ex,start:'top 65%',once:true}});
  gsap.from('.tbl-top',{scale:.3,opacity:0,duration:.8,ease:'back.out(1.6)',scrollTrigger:{trigger:ex,start:'top 65%',once:true}});
  gsap.from('.seat',{y:-300,opacity:0,scale:.3,rotation:()=>gsap.utils.random(-120,120),duration:1,ease:'bounce.out',stagger:.2,delay:.5,scrollTrigger:{trigger:ex,start:'top 65%',once:true}});
});

/* packages: tilt, glare, count-up, flip */
mod('packages',()=>{
  $$('.tilt').forEach(el=>{
    if(fine&&!reduce){
      el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        gsap.to(el,{rotationY:(x-.5)*16,rotationX:-(y-.5)*14,transformPerspective:900,duration:.4,ease:'power2.out'});
        el.style.setProperty('--gx',(x*100)+'%');el.style.setProperty('--gy',(y*100)+'%')});
      el.addEventListener('mouseleave',()=>gsap.to(el,{rotationX:0,rotationY:0,duration:.8,ease:'elastic.out(1,.5)'}));
    }
  });
  $$('[data-count]').forEach(n=>{
    const target=+n.dataset.count,o={v:0};
    ScrollTrigger.create({trigger:n,start:'top 85%',once:true,onEnter:()=>gsap.to(o,{v:target,duration:1.8,ease:'power3.out',onUpdate:()=>{n.textContent=Math.round(o.v).toLocaleString('en-IN')}})});
    if(!reduce)n.textContent='0';
  });
  $$('.flip').forEach(f=>f.addEventListener('click',()=>f.classList.toggle('on')));
});

/* finale: spotlight + form */
mod('finale',()=>{
  const plan=byId('plan'),spot=byId('spot');
  plan.addEventListener('mousemove',e=>{const r=plan.getBoundingClientRect();spot.style.setProperty('--mx',(e.clientX-r.left)+'px');spot.style.setProperty('--my',(e.clientY-r.top)+'px')});
  const v=id=>byId(id).value.trim();let brief='';
  byId('form').addEventListener('submit',e=>{
    e.preventDefault();
    const ok=['f-name','f-brand','f-email','f-what','f-who','f-time','f-budget'].every(id=>v(id));
    byId('err').style.display=ok?'none':'block';if(!ok)return;
    brief=`Moon Culture campaign brief\n\nName: ${v('f-name')}\nBrand: ${v('f-brand')}\nEmail: ${v('f-email')}\nPhone: ${v('f-phone')||'-'}\n\nPromoting: ${v('f-what')}\nAudience: ${v('f-who')}\nLaunch timeline: ${v('f-time')}\nWorking budget: ${v('f-budget')}`;
    byId('brief').textContent=brief;
    byId('mail').href='mailto:business@mooncreativemedia.in?subject='+encodeURIComponent('Campaign brief: '+v('f-brand'))+'&body='+encodeURIComponent(brief);
    const out=byId('out');out.style.display='block';out.scrollIntoView({behavior:'smooth',block:'nearest'});
    const b=e.submitter?e.submitter.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0};
    burst(b.left+b.width/2,b.top+b.height/2,70);
  });
  byId('copy').onclick=async()=>{
    try{await navigator.clipboard.writeText(brief);byId('copied').style.display='block'}catch(e){const r=document.createRange();r.selectNodeContents(byId('brief'));const s=getSelection();s.removeAllRanges();s.addRange(r)}
  };
});

/* logo easter egg */
mod('egg',()=>{byId('logoLink').addEventListener('click',()=>{rain(90);shoot()})});

/* refresh after fonts load so triggers measure correctly */
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>ScrollTrigger.refresh());
addEventListener('load',()=>ScrollTrigger.refresh());
})();
