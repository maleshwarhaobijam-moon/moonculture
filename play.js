(function(){
'use strict';
const MC=window.MC;if(!MC||!window.gsap)return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PAL=['#fee129','#fda162','#fd5645','#dd7ae8','#0078fe'];
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const mod=(n,f)=>{try{f()}catch(e){console.error('['+n+']',e)}};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const ICONS=['i-heart','i-comment','i-share','i-play','i-star'];

/* floating icon / word pops */
const pop=(x,y,icon,col)=>{const d=document.createElement('div');d.className='pop';d.style.cssText=`left:${x}px;top:${y}px;color:${col||rnd(PAL)}`;d.innerHTML=`<svg><use href="#${icon||rnd(ICONS)}"/></svg>`;document.body.appendChild(d);
  gsap.fromTo(d,{scale:.3,opacity:1,x:0,y:0},{scale:1.25,y:-110-Math.random()*90,x:(Math.random()-.5)*110,rotation:(Math.random()-.5)*60,duration:1.3,ease:'power2.out'});
  gsap.to(d,{opacity:0,delay:.85,duration:.45,onComplete:()=>d.remove()})};
const say=(x,y,t,col)=>{const d=document.createElement('div');d.className='say';d.textContent=t;d.style.cssText=`left:${x}px;top:${y}px;background:${col||rnd(PAL)}`;document.body.appendChild(d);
  gsap.fromTo(d,{scale:.4,opacity:0,y:10,rotation:-8},{scale:1,opacity:1,y:-34,rotation:(Math.random()-.5)*10,duration:.5,ease:'back.out(2)'});
  gsap.to(d,{opacity:0,y:-80,delay:1.1,duration:.5,onComplete:()=>d.remove()})};

/* hype meter, levels, badges, sound */
const LV=['Newbie','Creator','Trendsetter','Viral','Moon Legend'];
const BADGES=[['lv2','Creator','Reach level 2'],['lv3','Trendsetter','Reach level 3'],['lv4','Viral','Reach level 4'],['lv5','Moon Legend','Reach level 5'],['catch','Viral Catcher','Score 25+ in Catch the Viral Post'],['mix','Mix Maker','Send a creator mix to your brief'],['stars','Star Hunter','Find all 8 hidden stars'],['toy','Toy Boss','Drop 25 things in the toy box'],['run','Moon Runner','Score 300+ in Moon Run']];
const st={h:0,L:1,badges:{},best:0,stars:{},drops:0,snd:false};
try{Object.assign(st,JSON.parse(localStorage.getItem('mc_game')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('mc_game',JSON.stringify(st))}catch(e){}};
let ac;const sfx=k=>{if(!st.snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,notes={pop:[660],win:[523,659,784,1047],bad:[170],star:[880,1175],tick:[520]}[k]||[600];
  notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=k==='bad'?'sawtooth':'sine';o.frequency.value=f;const s0=t+i*.08;g.gain.setValueAtTime(.0001,s0);g.gain.exponentialRampToValueAtTime(.11,s0+.02);g.gain.exponentialRampToValueAtTime(.0001,s0+.2);o.connect(g);g.connect(ac.destination);o.start(s0);o.stop(s0+.22)})}catch(e){}};
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
let add=()=>{},unlock=()=>{},renderShelf=()=>{},setStars=()=>{};
mod('hype',()=>{
  const el=document.createElement('div');el.id='hype';el.setAttribute('role','button');el.tabIndex=0;el.innerHTML='<svg><use href="#i-star"/></svg><span class="hb"><i></i></span><b>Lv 1</b><small>★ 0/8</small>';el.title='Tap for your badges';document.body.appendChild(el);
  const shelf=document.createElement('div');shelf.id='shelf';shelf.hidden=true;document.body.appendChild(shelf);
  const bar=$('i',el),lv=$('b',el),sm=$('small',el);
  const applyLevel=()=>{const L=st.L;MC.setShape(L>=5?'moon':L>=2?'heart':'star');const c=document.documentElement.classList;c.toggle('lv3',L>=3);c.toggle('lv4',L>=4);c.toggle('lv5',L>=5);lv.textContent='Lv '+L;lv.title=LV[L-1];bar.style.transform=`scaleX(${st.h/100})`};
  renderShelf=()=>{shelf.innerHTML=`<div class="sh-h"><b>${LV[st.L-1]}</b><span>Level ${st.L} of 5</span><button type="button" class="sh-x" aria-label="Close">✕</button></div><div class="sh-grid">${BADGES.map(b=>`<div class="bdg${st.badges[b[0]]?' on':''}"><i>${st.badges[b[0]]?'★':'🔒'}</i><b>${b[1]}</b><span>${b[2]}</span></div>`).join('')}</div><div class="sh-f"><button type="button" class="sh-snd">Sound: ${st.snd?'on':'off'}</button><span>Level ups unlock hearts, glow and moons.</span></div>`;
    $('.sh-x',shelf).onclick=()=>{shelf.hidden=true};$('.sh-snd',shelf).onclick=()=>{st.snd=!st.snd;save();renderShelf();sfx('win')}};
  unlock=id=>{if(st.badges[id])return;st.badges[id]=1;save();const b=BADGES.find(x=>x[0]===id);if(b){say(innerWidth/2,innerHeight*.35,'Badge: '+b[1],'#fee129');sfx('win');buzz([20,40,20])}renderShelf()};
  setStars=()=>{sm.textContent='★ '+Object.keys(st.stars).length+'/8'};
  add=n=>{st.h+=n;sfx('pop');
    if(st.h>=100){st.h=0;if(st.L<5){st.L++;unlock('lv'+st.L);applyLevel()}
      MC.rain(100);MC.shoot();say(innerWidth/2,innerHeight*.42,st.L<5?'Level '+st.L+': '+LV[st.L-1]+'!':'Moon Legend party!','#fee129');sfx('win');gsap.fromTo(el,{scale:1.3},{scale:1,duration:.9,ease:'elastic.out(1,.4)'});save()}
    bar.style.transform=`scaleX(${st.h/100})`;lv.textContent='Lv '+st.L;save()};
  const tog=()=>{renderShelf();shelf.hidden=!shelf.hidden};
  el.addEventListener('click',tog);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tog()}});
  applyLevel();renderShelf();setStars();
  Object.assign(MC,{add:n=>add(n),pop,say,sfx,buzz,badge:id=>unlock(id),state:st,save,setStars:()=>setStars(),renderShelf:()=>renderShelf(),toy:()=>{st.drops++;if(st.drops>=25)unlock('toy');save()}});
});

/* hero hint */
mod('hint',()=>{const a=$('#hero .actions');if(a)a.insertAdjacentHTML('afterend','<p class="hintpill">✦ Psst… everything here is tappable. Poke around.</p>')});

/* tap anywhere = sparkles */
mod('tap',()=>{
  const skip='a,button,input,textarea,select,label,#catch,#runov,#shelf,.mixer,.starhunt,#play,#svcPanel,.toy,.gal,[role=tab],.flip,.card,.it,.logocard,.chipb,.cc,.scene,.seat,.node,.stk,.pkg,#hype';
  let t=0;
  document.addEventListener('pointerdown',e=>{
    if(e.target.closest&&e.target.closest(skip))return;
    const n=performance.now();if(n-t<90)return;t=n;
    const inHero=e.target.closest&&e.target.closest('#hero');
    MC.burst(e.clientX,e.clientY,inHero?34:14);
    if(inHero){pop(e.clientX,e.clientY);pop(e.clientX,e.clientY)}
    add(1);
  });
});

/* generic interactions via delegation */
mod('delegate',()=>{
  document.addEventListener('click',e=>{
    const T=e.target.closest?e.target:null;if(!T)return;
    let el;
    if((el=T.closest('.it'))){const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
      gsap.fromTo(el,{scale:1.9,rotation:-25},{scale:1,rotation:0,duration:.9,ease:'elastic.out(1,.35)'});
      MC.burst(x,y,26);pop(x,y);pop(x,y);say(x,y,rnd(['+1 follower','Viral!','Saved!','Shared!','Trending']));add(4);return}
    if((el=T.closest('.logocard'))){const r=el.getBoundingClientRect();
      gsap.fromTo($('img',el),{rotationY:0},{rotationY:720,duration:1.4,ease:'power3.inOut'});
      MC.rain(40);say(r.left+r.width/2,r.top+10,'Moon Culture!','#fee129');add(6);return}
    if((el=T.closest('.chipb'))){const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
      gsap.fromTo(el,{scale:1.35,rotation:-8},{scale:1,rotation:0,duration:.8,ease:'elastic.out(1,.35)'});
      MC.burst(x,y,18);say(x,y,rnd(['Collab!','Moon Culture ♥','Great brand','Our people']));add(2);return}
    if((el=T.closest('.lk'))){e.stopPropagation();const s=$('span',el);s.textContent=(+s.textContent||0)+1;el.classList.add('on');const r=el.getBoundingClientRect();
      gsap.fromTo($('svg',el),{scale:1.8},{scale:1,duration:.6,ease:'elastic.out(1,.3)'});
      for(let i=0;i<3;i++)pop(r.left+r.width/2,r.top+r.height/2,'i-heart',rnd(['#fd5645','#dd7ae8','#fff']));add(2);return}
    if((el=T.closest('.ill'))){const r=el.getBoundingClientRect();
      gsap.fromTo(el,{rotation:-9,scale:.9},{rotation:0,scale:1,duration:1,ease:'elastic.out(1,.25)'});
      MC.burst(r.left+r.width/2,r.top+r.height/2,20);add(2);return}
    if((el=T.closest('.scene'))){const svg=$('svg',el),all=$$('.scene'),i=all.indexOf(el),r=el.getBoundingClientRect();
      const words=['Cheers!','Sip sip ☕','Doors open!','Surprise!'];
      gsap.fromTo($('b',el),{scale:1.15},{scale:1,duration:.7,ease:'elastic.out(1,.3)'});
      gsap.fromTo(svg,{rotation:-6,scale:1.08,transformOrigin:'50% 80%'},{rotation:0,scale:1,duration:1,ease:'elastic.out(1,.25)'});
      el.classList.toggle('act');MC.burst(e.clientX,e.clientY,30);say(e.clientX,r.top+60,words[i]||'Yay!');add(3);return}
    if((el=T.closest('.seat'))){const r=el.getBoundingClientRect();
      gsap.fromTo(el,{y:0},{y:-34,duration:.28,ease:'power2.out',yoyo:true,repeat:1,onComplete:()=>gsap.set(el,{clearProps:'y'})});
      say(r.left+r.width/2,r.top,rnd(['Reel!','Story!','Tag us!','Yum!','Shoot it!','Nice!']));MC.burst(r.left+r.width/2,r.top,14);add(2);return}
    if((el=T.closest('.node'))){const r=el.getBoundingClientRect();
      gsap.fromTo(el,{rotation:0,scale:1.7},{rotation:360,scale:1,duration:.7,ease:'back.out(2)',onComplete:()=>gsap.set(el,{clearProps:'transform'})});
      MC.burst(r.left+r.width/2,r.top+r.height/2,22);add(2);return}
    if((el=T.closest('.stk,.pkg,.flip,.card'))){add(1);return}
  },true);
  const f=$('#form');if(f)f.addEventListener('submit',()=>add(12));
});

/* like buttons on creator cards */
mod('likes',()=>{
  $$('.cc').forEach(c=>{const b=document.createElement('button');b.type='button';b.className='lk';b.setAttribute('aria-label','Like this creator type');b.innerHTML='<svg><use href="#i-heart"/></svg><span>0</span>';c.appendChild(b)});
});

/* toy box: drop creators, poke, drag, zero-g */
mod('toy',()=>{
  if(!window.Matter)return;
  const wrap=$('#plan .wrap');if(!wrap)return;
  const sec=document.createElement('div');sec.className='toy';
  sec.innerHTML='<div class="toy-h"><div><b>Bored? Play.</b><span>Drop creators, poke them'+(fine?', drag them around':'')+'.</span></div><div class="toy-ctl"><button class="btn solid" type="button" id="tDrop">Drop a creator</button><button class="btn" type="button" id="tG">Zero-G</button><button class="btn" type="button" id="tS">Shake</button><button class="btn" type="button" id="tSl">Slingshot</button><button class="btn" type="button" id="tClr">Clear</button></div></div><div class="toy-area" id="tArea"><span class="toy-hint">tap the floor to poke</span><svg class="sl" hidden><line id="slL" stroke="#fee129" stroke-width="5" stroke-linecap="round"/><circle id="slA" r="9" fill="#fee129" stroke="#0e0e0e" stroke-width="3"/></svg></div>';
  wrap.appendChild(sec);
  const area=$('#tArea');
  const {Engine,World,Bodies,Body,Mouse,MouseConstraint,Query}=Matter;
  const engine=Engine.create();engine.gravity.y=1.1;
  let W=area.clientWidth,H=area.clientHeight,walls=[];const T=80;
  const mkWalls=()=>{World.remove(engine.world,walls);walls=[Bodies.rectangle(W/2,H+T/2,W+600,T,{isStatic:true}),Bodies.rectangle(-T/2,H/2-200,T,H+900,{isStatic:true}),Bodies.rectangle(W+T/2,H/2-200,T,H+900,{isStatic:true}),Bodies.rectangle(W/2,-420-T/2,W+600,T,{isStatic:true})];World.add(engine.world,walls)};
  mkWalls();
  const bodies=[],icons=['i-heart','i-star','i-play','i-comment','i-share','i-user'];
  const spawn=(x,y)=>{
    const i=Math.floor(Math.random()*8),phone=i>=6,col=PAL[i%5];
    const r=24+Math.random()*16,w=phone?44:r*2,h=phone?78:r*2;
    x=x==null?W*(.12+.76*Math.random()):x;y=y==null?-50:y;
    const el=document.createElement('div');el.className='tbit'+(phone?' ph':'');el.style.cssText=`width:${w}px;height:${h}px;background:${phone?'linear-gradient(160deg,#fd5645,#dd7ae8)':col}`;
    el.innerHTML=`<svg><use href="#${phone?'i-play':icons[i%6]}"/></svg>`;area.appendChild(el);
    const b=phone?Bodies.rectangle(x,y,w,h,{chamfer:{radius:10},restitution:.5,friction:.2}):Bodies.circle(x,y,r,{restitution:.62,friction:.1});
    Body.setAngularVelocity(b,(Math.random()-.5)*.35);Body.setVelocity(b,{x:(Math.random()-.5)*6,y:2});
    b.el=el;b.w=w;b.h=h;bodies.push(b);World.add(engine.world,b);MC.toy&&MC.toy();
    if(bodies.length>48){const o=bodies.shift();World.remove(engine.world,o);o.el.remove()}
  };
  if(fine){const m=Mouse.create(area);['mousewheel','DOMMouseScroll','wheel'].forEach(ev=>area.removeEventListener(ev,m.mousewheel));World.add(engine.world,MouseConstraint.create(engine,{mouse:m,constraint:{stiffness:.2,render:{visible:false}}}))}
  /* slingshot */
  let sling=false,pull=null,fired=0;const AX=()=>({x:70,y:H-90});
  const sv=$('.sl',area),sL=$('#slL'),sA=$('#slA');
  const drawSl=pt=>{const a=AX();sA.setAttribute('cx',pt?pt.x:a.x);sA.setAttribute('cy',pt?pt.y:a.y);sL.setAttribute('x1',a.x);sL.setAttribute('y1',a.y);sL.setAttribute('x2',pt?pt.x:a.x);sL.setAttribute('y2',pt?pt.y:a.y)};
  const tower=()=>{const bw=38,bx=W*.72,rows=[5,4,3,2,1];rows.forEach((n,r)=>{for(let c=0;c<n;c++){const x=bx+(c-(n-1)/2)*(bw+2),y=H-bw/2-r*(bw+1)-2;const el=document.createElement('div');el.className='tbit box';el.style.cssText=`width:${bw}px;height:${bw}px;background:${PAL[(r+c)%5]}`;area.appendChild(el);
    const b=Bodies.rectangle(x,y,bw,bw,{chamfer:{radius:5},restitution:.2,friction:.6,frictionStatic:.9});b.el=el;b.w=bw;b.h=bw;b.tower=1;b.ox=x;b.oy=y;bodies.push(b);World.add(engine.world,b)}})};
  const killTower=()=>{for(let i=bodies.length-1;i>=0;i--)if(bodies[i].tower){World.remove(engine.world,bodies[i]);bodies[i].el.remove();bodies.splice(i,1)}};
  $('#tSl').onclick=e=>{sling=!sling;const b=e.currentTarget;b.classList.toggle('on',sling);b.textContent=sling?'Slingshot on':'Slingshot';area.classList.toggle('sling',sling);sv.hidden=!sling;
    if(sling){drawSl();tower();$('.toy-hint',area).textContent='drag back from the dot, release to fling';add(2)}else{killTower();$('.toy-hint',area).textContent='tap the floor to poke'}};
  const fling=pt=>{const a=AX(),dx=a.x-pt.x,dy=a.y-pt.y;if(Math.hypot(dx,dy)<14)return;
    const r=20,b=Bodies.circle(a.x,a.y,r,{restitution:.5,friction:.2,density:.004});const el=document.createElement('div');el.className='tbit';el.style.cssText=`width:${r*2}px;height:${r*2}px;background:#fee129`;el.innerHTML='<svg><use href="#i-heart"/></svg>';area.appendChild(el);b.el=el;b.w=b.h=r*2;bodies.push(b);World.add(engine.world,b);
    Body.setVelocity(b,{x:dx*.26,y:dy*.26});buzz(20);add(2);MC.sfx('tick');fired++;
    setTimeout(()=>{const moved=bodies.filter(o=>o.tower&&Math.hypot(o.position.x-o.ox,o.position.y-o.oy)>70).length;if(moved>=5){say(area.getBoundingClientRect().left+W*.6,area.getBoundingClientRect().top+40,'Knockdown!','#fee129');MC.burst(innerWidth/2,innerHeight/2,50);add(8)}},1800)};
  area.addEventListener('pointermove',e=>{if(!pull)return;const r=area.getBoundingClientRect(),a=AX();let x=e.clientX-r.left,y=e.clientY-r.top,dx=x-a.x,dy=y-a.y,d=Math.hypot(dx,dy);if(d>110){x=a.x+dx/d*110;y=a.y+dy/d*110}pull.pt={x,y};drawSl(pull.pt)});
  const endPull=()=>{if(!pull)return;const pt=pull.pt;pull=null;drawSl();if(pt)fling(pt)};
  area.addEventListener('pointerup',endPull);area.addEventListener('pointercancel',()=>{pull=null;drawSl()});
  area.addEventListener('pointerdown',e=>{
    const r=area.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(sling){const a=AX();if(Math.hypot(x-a.x,y-a.y)<80){pull={pt:null};try{area.setPointerCapture(e.pointerId)}catch(_){}e.stopPropagation();return}}
  },true);
  area.addEventListener('pointerdown',e=>{
    const r=area.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(pull)return;
    if(Query.point(bodies,{x,y}).length)return;
    bodies.forEach(b=>{const dx=b.position.x-x,dy=b.position.y-y,d=Math.hypot(dx,dy)||1;if(d<170){Body.setVelocity(b,{x:dx/d*13,y:Math.min(-6,dy/d*13-6)});Body.setAngularVelocity(b,(Math.random()-.5)*.5)}});
    spawn(x,Math.max(30,y));add(1);
  });
  let zero=false;
  $('#tDrop').onclick=()=>{spawn();spawn();add(2)};
  $('#tG').onclick=e=>{zero=!zero;engine.gravity.y=zero?0:1.1;e.currentTarget.classList.toggle('on',zero);e.currentTarget.textContent=zero?'Gravity back':'Zero-G';
    bodies.forEach(b=>Body.setVelocity(b,{x:(Math.random()-.5)*8,y:zero?-6-Math.random()*4:0}));add(3)};
  $('#tS').onclick=()=>{bodies.forEach(b=>Body.setVelocity(b,{x:(Math.random()-.5)*22,y:-8-Math.random()*14}));buzz(30);add(2)};
  $('#tClr').onclick=()=>{bodies.splice(0).forEach(b=>{World.remove(engine.world,b);b.el.remove()});if(sling)tower()};
  let vis=false,started=false,last=performance.now();
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!started){started=true;for(let i=0;i<9;i++)setTimeout(()=>spawn(),i*140)}},{threshold:.2}).observe(area);
  const frame=t=>{requestAnimationFrame(frame);const dt=Math.min(16.667,t-last);last=t;if(!vis)return;Engine.update(engine,dt||16);
    bodies.forEach(b=>{b.el.style.transform=`translate(${(b.position.x-b.w/2).toFixed(1)}px,${(b.position.y-b.h/2).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`})};
  requestAnimationFrame(frame);
  addEventListener('resize',()=>{W=area.clientWidth;H=area.clientHeight;mkWalls()});
});
})();
