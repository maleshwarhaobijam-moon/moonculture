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

/* hype meter */
let add=()=>{};
mod('hype',()=>{
  const el=document.createElement('div');el.id='hype';el.innerHTML='<svg><use href="#i-star"/></svg><span class="hb"><i></i></span><b>Lv 1</b>';el.title='Tap, poke and play to fill the hype meter';document.body.appendChild(el);
  const bar=$('i',el),lv=$('b',el);let h=0,L=1;
  add=n=>{h+=n;
    if(h>=100){h=0;L++;MC.rain(100);MC.shoot();say(innerWidth/2,innerHeight*.42,'Hype level '+L+'!','#fee129');gsap.fromTo(el,{scale:1.3},{scale:1,duration:.9,ease:'elastic.out(1,.4)'})}
    bar.style.transform=`scaleX(${h/100})`;lv.textContent='Lv '+L};
});

/* hero hint */
mod('hint',()=>{const a=$('#hero .actions');if(a)a.insertAdjacentHTML('afterend','<p class="hintpill">✦ Psst… everything here is tappable. Poke around.</p>')});

/* tap anywhere = sparkles */
mod('tap',()=>{
  const skip='a,button,input,textarea,select,label,#play,#svcPanel,.toy,.gal,[role=tab],.flip,.card,.it,.logocard,.chipb,.cc,.scene,.seat,.node,.stk,.pkg,#hype';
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
  sec.innerHTML='<div class="toy-h"><div><b>Bored? Play.</b><span>Drop creators, poke them'+(fine?', drag them around':'')+'.</span></div><div class="toy-ctl"><button class="btn solid" type="button" id="tDrop">Drop a creator</button><button class="btn" type="button" id="tG">Zero-G</button><button class="btn" type="button" id="tClr">Clear</button></div></div><div class="toy-area" id="tArea"><span class="toy-hint">tap the floor to poke</span></div>';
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
    b.el=el;b.w=w;b.h=h;bodies.push(b);World.add(engine.world,b);
    if(bodies.length>48){const o=bodies.shift();World.remove(engine.world,o);o.el.remove()}
  };
  if(fine){const m=Mouse.create(area);['mousewheel','DOMMouseScroll','wheel'].forEach(ev=>area.removeEventListener(ev,m.mousewheel));World.add(engine.world,MouseConstraint.create(engine,{mouse:m,constraint:{stiffness:.2,render:{visible:false}}}))}
  area.addEventListener('pointerdown',e=>{
    const r=area.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(Query.point(bodies,{x,y}).length)return;
    bodies.forEach(b=>{const dx=b.position.x-x,dy=b.position.y-y,d=Math.hypot(dx,dy)||1;if(d<170){Body.setVelocity(b,{x:dx/d*13,y:Math.min(-6,dy/d*13-6)});Body.setAngularVelocity(b,(Math.random()-.5)*.5)}});
    spawn(x,Math.max(30,y));add(1);
  });
  let zero=false;
  $('#tDrop').onclick=()=>{spawn();spawn();add(2)};
  $('#tG').onclick=e=>{zero=!zero;engine.gravity.y=zero?0:1.1;e.currentTarget.classList.toggle('on',zero);e.currentTarget.textContent=zero?'Gravity back':'Zero-G';
    bodies.forEach(b=>Body.setVelocity(b,{x:(Math.random()-.5)*8,y:zero?-6-Math.random()*4:0}));add(3)};
  $('#tClr').onclick=()=>{bodies.splice(0).forEach(b=>{World.remove(engine.world,b);b.el.remove()})};
  let vis=false,started=false,last=performance.now();
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!started){started=true;for(let i=0;i<9;i++)setTimeout(()=>spawn(),i*140)}},{threshold:.2}).observe(area);
  const frame=t=>{requestAnimationFrame(frame);const dt=Math.min(16.667,t-last);last=t;if(!vis)return;Engine.update(engine,dt||16);
    bodies.forEach(b=>{b.el.style.transform=`translate(${(b.position.x-b.w/2).toFixed(1)}px,${(b.position.y-b.h/2).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`})};
  requestAnimationFrame(frame);
  addEventListener('resize',()=>{W=area.clientWidth;H=area.clientHeight;mkWalls()});
});
})();
