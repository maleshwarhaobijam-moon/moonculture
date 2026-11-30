(function(){
'use strict';
const MC=window.MC;if(!MC||!MC.add||!window.gsap)return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mod=(n,f)=>{try{f()}catch(e){console.error('['+n+']',e)}};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const PAL=['#fee129','#fda162','#fd5645','#dd7ae8','#0078fe'];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const st=MC.state;

/* ============ GAME 1: CATCH THE VIRAL POST ============ */
mod('catch',()=>{
  const hint=$('#hero .hintpill');if(!hint)return;
  const btn=document.createElement('button');btn.type='button';btn.className='gbtn';btn.id='catchBtn';btn.innerHTML='▶ Play: Catch the viral post';hint.after(btn);
  const ov=document.createElement('div');ov.id='catch';ov.hidden=true;
  ov.innerHTML=`<div class="cg-hud"><div>Score <b id="cgS">0</b></div><div class="cg-combo">Combo ×<b id="cgM">1</b></div><div class="cg-bar"><i></i></div><div><b id="cgT">20</b>s</div><button type="button" class="cg-x" aria-label="Close game">✕</button></div>
  <div class="cg-field" id="cgF"></div>
  <div class="cg-card" id="cgI"><h3>Catch the viral post</h3><p>Tap the hearts, play buttons and comments before they float away. Chain catches to build a combo. <b>Dodge the bombs</b>: a bad post costs you points.</p><button type="button" class="gbtn" id="cgGo">Start · 20 seconds</button></div>
  <div class="cg-card" id="cgR" hidden><h3 id="cgRT">Nice!</h3><p id="cgRP"></p><div class="cg-acts"><button type="button" class="gbtn" id="cgAgain">Play again</button><button type="button" class="gbtn alt" id="cgShare">Share my score</button><button type="button" class="gbtn alt" id="cgClose">Close</button></div><p class="cg-note" id="cgN"></p></div>`;
  document.body.appendChild(ov);
  const F=$('#cgF'),S=$('#cgS'),M=$('#cgM'),T=$('#cgT'),bar=$('.cg-bar i',ov);
  const BOMB='<svg viewBox="0 0 24 24"><circle cx="11" cy="14" r="8" fill="#0e0e0e"/><path d="M16 6l3-3" stroke="#0e0e0e" stroke-width="2" fill="none"/><circle cx="20" cy="3" r="2.2" fill="#fd5645"/><circle cx="8" cy="11" r="2" fill="#fff" opacity=".35"/></svg>';
  const WORTH={'i-heart':1,'i-comment':1,'i-play':2,'i-share':2,'i-star':3};
  let run=false,items=[],score=0,combo=0,mult=1,t0=0,last=0,spawnT=0,DUR=20000,raf=0;
  const open=()=>{ov.hidden=false;document.body.style.overflow='hidden';$('#cgI').hidden=false;$('#cgR').hidden=true;F.innerHTML='';items=[];S.textContent=0;M.textContent=1;T.textContent=20;bar.style.transform='scaleX(1)'};
  const close=()=>{run=false;cancelAnimationFrame(raf);ov.hidden=true;document.body.style.overflow=''};
  const start=()=>{$('#cgI').hidden=true;$('#cgR').hidden=true;F.innerHTML='';items=[];score=0;combo=0;mult=1;S.textContent=0;M.textContent=1;run=true;t0=last=performance.now();spawnT=.2;cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)};
  const spawn=()=>{
    const W=F.clientWidth,H=F.clientHeight,bomb=Math.random()<.2,ic=bomb?null:(Math.random()<.1?'i-star':rnd(['i-heart','i-heart','i-comment','i-play','i-share']));
    const size=58+Math.random()*16,el=document.createElement('button');el.type='button';el.className='cg-it'+(bomb?' bomb':'');
    el.style.cssText=`width:${size}px;height:${size}px;background:${bomb?'#fff':rnd(PAL)}`;el.innerHTML=bomb?BOMB:`<svg><use href="#${ic}"/></svg>`;F.appendChild(el);
    const it={el,x:size/2+Math.random()*(W-size),y:H+size,vy:-(150+Math.random()*130+(performance.now()-t0)/90),w:size,ic,bomb,sw:Math.random()*6,sp:1+Math.random()*2};
    el.addEventListener('pointerdown',e=>{e.preventDefault();hit(it,e)});items.push(it)};
  const hit=(it,e)=>{
    if(!run||it.dead)return;it.dead=true;const x=e.clientX,y=e.clientY;
    if(it.bomb){score=Math.max(0,score-3);combo=0;mult=1;MC.say(x,y,'-3 bad post!','#fd5645');MC.sfx('bad');MC.buzz(70);gsap.fromTo(F,{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.2)'});MC.burst(x,y,16)}
    else{combo++;mult=1+Math.min(4,Math.floor(combo/5));const pts=WORTH[it.ic]*mult;score+=pts;MC.say(x,y,'+'+pts+(mult>1?' ×'+mult:''));MC.pop(x,y,it.ic);MC.burst(x,y,10);MC.sfx('pop');MC.buzz(8)}
    S.textContent=score;M.textContent=mult;gsap.to(it.el,{scale:0,opacity:0,duration:.18,onComplete:()=>it.el.remove()})};
  const tick=ts=>{
    if(!run)return;raf=requestAnimationFrame(tick);
    const dt=Math.min(40,ts-last)/1000;last=ts;const el=ts-t0,left=Math.max(0,DUR-el);
    T.textContent=Math.ceil(left/1000);bar.style.transform=`scaleX(${left/DUR})`;
    spawnT-=dt;if(spawnT<=0){spawn();spawnT=Math.max(.26,.72-el/DUR*.4)*(.7+Math.random()*.6)}
    for(let i=items.length-1;i>=0;i--){const it=items[i];if(it.dead){items.splice(i,1);continue}
      it.y+=it.vy*dt;it.sw+=dt*it.sp;const x=it.x+Math.sin(it.sw)*18;
      it.el.style.transform=`translate(${(x-it.w/2).toFixed(1)}px,${(it.y-it.w/2).toFixed(1)}px)`;
      if(it.y<-it.w){it.el.remove();items.splice(i,1)}}
    if(left<=0)end();
  };
  const end=()=>{
    run=false;cancelAnimationFrame(raf);items.forEach(i=>i.el.remove());items=[];
    const best=Math.max(st.best||0,score),isBest=score>(st.best||0)&&score>0;st.best=best;MC.save();
    $('#cgRT').textContent=score>=40?'Mega viral!':score>=25?'Going viral!':score>=10?'Nice reach!':'Good start!';
    $('#cgRP').innerHTML=`You made <b>${score}</b> posts go viral.<br>Best: <b>${best}</b>${isBest?' · new personal best!':''}`;
    $('#cgN').textContent='';$('#cgR').hidden=false;
    MC.add(Math.min(60,score));if(score>=25)MC.badge('catch');MC.rain(score>=25?80:30);MC.sfx('win');
  };
  btn.addEventListener('click',()=>{open();MC.add(2)});
  $('#cgGo').onclick=start;$('#cgAgain').onclick=start;$('#cgClose').onclick=close;$('.cg-x',ov).onclick=close;
  $('#cgShare').onclick=async()=>{
    const txt=`I scored ${score} on Catch the Viral Post · Moon Culture ✦ ${location.href.split('#')[0]}`;
    try{await navigator.clipboard.writeText(txt);$('#cgN').textContent='Copied. Paste it anywhere to challenge a friend.'}catch(e){$('#cgN').textContent=txt}
  };
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden)close()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&run)close()});
});

/* ============ GAME 3: MOON RUN (endless runner) ============ */
mod('run',()=>{
  if(!window.MoonRun)return;const cb=$('#catchBtn');if(!cb)return;
  const btn=document.createElement('button');btn.type='button';btn.className='gbtn';btn.id='runBtn';btn.innerHTML='▶ Play: Moon Run';cb.after(btn);
  const ov=document.createElement('div');ov.id='runov';ov.hidden=true;
  ov.innerHTML='<button type="button" class="cg-x" aria-label="Close game">✕</button><div class="run-box"><div class="run-h">Moon Run</div><canvas id="runC" width="800" height="240"></canvas><p class="run-p">Space, Up arrow or tap to jump. Hold for a higher jump.</p></div>';
  document.body.appendChild(ov);
  let g=null;
  const open=()=>{ov.hidden=false;document.body.style.overflow='hidden';g=MoonRun.mount($('#runC'),{onOver:s=>{MC.add(Math.min(40,Math.round(s/8)));if(s>=300)MC.badge('run');MC.sfx('bad');MC.buzz(60)},onMilestone:()=>{MC.sfx('star');MC.buzz(10)},onJump:()=>MC.sfx('tick')});setTimeout(()=>g&&g.resize(),50)};
  const close=()=>{if(g){g.destroy();g=null}ov.hidden=true;document.body.style.overflow=''};
  btn.addEventListener('click',()=>{open();MC.add(2)});$('.cg-x',ov).onclick=close;
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden)close()});
});

/* ============ GAME 2: BUILD YOUR CREATOR MIX ============ */
mod('mixer',()=>{
  const wraps=$$('#creators .wrap');if(!wraps.length)return;
  const cards=$$('.cc');if(!cards.length)return;
  const ADJ=['Everyday','Foodie','Glow','Runway','Move','Wanderer','Techie','Local','Content'];
  const data=cards.map((c,i)=>({name:$('h3',c).textContent,sym:$('.ill use',c).getAttribute('href'),bg:c.style.background,a:c.style.getPropertyValue('--a'),b:c.style.getPropertyValue('--b'),adj:ADJ[i]||'Creator'}));
  const box=document.createElement('div');box.className='mixer';
  box.innerHTML=`<div class="mx-h"><b>Build your creator mix</b><span>Tap or drag up to 5 creator types into the slots. We'll name your squad.</span></div>
  <div class="mx-slots">${[0,1,2,3,4].map(i=>`<button type="button" class="slot" data-s="${i}" aria-label="Empty slot ${i+1}"></button>`).join('')}</div>
  <div class="mx-name" id="mxName">Pick your first creator</div>
  <div class="mx-chips">${data.map((d,i)=>`<button type="button" class="mchip" data-i="${i}" style="background:${d.bg};--a:${d.a};--b:${d.b}"><svg viewBox="0 0 200 160"><use href="${d.sym}"/></svg><span>${d.name}</span></button>`).join('')}</div>
  <div class="mx-go"><button class="btn solid" type="button" id="mxSend" disabled>Send this mix to my brief →</button><button class="btn" type="button" id="mxClear">Clear</button></div>`;
  wraps[wraps.length-1].appendChild(box);
  let pick=[];
  const nameFor=()=>{const n=pick.length;if(!n)return'Pick your first creator';if(n===1)return data[pick[0]].adj+' Solo Star';if(n===5)return'The Full Moon Squad';const a=data[pick[0]].adj,b=data[pick[1]].adj;return`The ${a} × ${b} ${['','','Duo','Trio','Crew'][n]}`};
  const render=(ani)=>{
    $$('.slot',box).forEach((s,i)=>{const d=data[pick[i]];s.classList.toggle('full',!!d);s.style.background=d?d.bg:'';s.style.setProperty('--a',d?d.a:'');s.style.setProperty('--b',d?d.b:'');s.innerHTML=d?`<svg viewBox="0 0 200 160"><use href="${d.sym}"/></svg>`:(i+1);s.setAttribute('aria-label',d?'Remove '+d.name:'Empty slot '+(i+1))});
    $$('.mchip',box).forEach(c=>c.classList.toggle('sel',pick.includes(+c.dataset.i)));
    $('#mxName').textContent=nameFor();$('#mxSend').disabled=pick.length<2;
    if(ani!=null)gsap.fromTo($$('.slot',box)[ani],{scale:.4,rotation:-20},{scale:1,rotation:0,duration:.6,ease:'elastic.out(1,.4)'});
  };
  let sup=false;
  box.addEventListener('click',e=>{
    if(sup){sup=false;return}
    const c=e.target.closest('.mchip'),s=e.target.closest('.slot');
    if(c){const i=+c.dataset.i,at=pick.indexOf(i);
      if(at>=0){pick.splice(at,1);render()}
      else if(pick.length>=5){MC.say(e.clientX,e.clientY,'Squad is full','#fd5645');MC.sfx('bad')}
      else{pick.push(i);render(pick.length-1);MC.burst(e.clientX,e.clientY,12);MC.sfx('pop');MC.add(1);
        if(pick.length===5){MC.say(e.clientX,e.clientY-30,'Full squad!','#fee129');MC.rain(40);MC.add(5)}}}
    else if(s&&s.classList.contains('full')){pick.splice(+s.dataset.s,1);render()}
  });
  /* mouse/pen drag from chip to slots (touch users tap) */
  box.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch'||e.button!==0)return;const c=e.target.closest('.mchip');if(!c)return;
    const i=+c.dataset.i,sx=e.clientX,sy=e.clientY;let ghost=null;
    const mv=ev=>{
      if(!ghost){if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<7)return;ghost=c.cloneNode(true);ghost.classList.add('mghost');ghost.style.width=c.offsetWidth+'px';document.body.appendChild(ghost);document.body.style.userSelect='none'}
      ghost.style.transform=`translate(${ev.clientX-c.offsetWidth/2}px,${ev.clientY-30}px) rotate(-4deg)`;
      const t=document.elementFromPoint(ev.clientX,ev.clientY);$('.mx-slots',box).classList.toggle('over',!!(t&&t.closest('.mx-slots')))};
    const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);document.body.style.userSelect='';
      if(!ghost)return;sup=true;setTimeout(()=>{sup=false},0);ghost.remove();$('.mx-slots',box).classList.remove('over');
      const t=document.elementFromPoint(ev.clientX,ev.clientY);
      if(t&&t.closest('.mx-slots')){
        if(pick.includes(i)){MC.say(ev.clientX,ev.clientY,'Already in your squad','#fda162')}
        else if(pick.length>=5){MC.say(ev.clientX,ev.clientY,'Squad is full','#fd5645');MC.sfx('bad')}
        else{pick.push(i);render(pick.length-1);MC.burst(ev.clientX,ev.clientY,14);MC.sfx('pop');MC.add(2);if(pick.length===5){MC.say(ev.clientX,ev.clientY-30,'Full squad!','#fee129');MC.rain(40);MC.add(5)}}}};
    addEventListener('pointermove',mv);addEventListener('pointerup',up)});
  $('#mxClear').onclick=()=>{pick=[];render()};
  $('#mxSend').onclick=e=>{
    const f=$('#f-who');if(!f||pick.length<2)return;
    const txt=`Creator mix (${nameFor()}): ${pick.map(i=>data[i].name).join(', ')}`;
    f.value=f.value.trim()?f.value.trim()+'\n'+txt:txt;
    MC.badge('mix');MC.add(15);MC.burst(e.clientX,e.clientY,50);MC.say(e.clientX,e.clientY,'Added to your brief','#fee129');
    const t=$('#plan .formtile');if(t)setTimeout(()=>{t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})},500);
  };
  render();
});

/* ============ SCROLL QUEST: 8 HIDDEN STARS ============ */
mod('stars',()=>{
  const spots=[['#hero .herobox',54,9],['#brands',93,12],['#services',95,6],['#creators',5,38],['#process',93,34],['#meetups',94,58],['#packages',6,64],['#plan',52,4]];
  spots.forEach((s,i)=>{
    if(st.stars[i])return;const host=$(s[0]);if(!host)return;
    if(getComputedStyle(host).position==='static')host.style.position='relative';
    const b=document.createElement('button');b.type='button';b.className='starhunt';b.style.cssText=`left:${s[1]}%;top:${s[2]}%`;b.setAttribute('aria-label','Hidden star');b.innerHTML='<svg><use href="#i-star"/></svg>';host.appendChild(b);
    b.addEventListener('click',e=>{
      e.stopPropagation();st.stars[i]=1;MC.save();MC.setStars();const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
      MC.burst(x,y,30);MC.sfx('star');MC.buzz(25);const n=Object.keys(st.stars).length;MC.say(x,y,n<8?'Star found '+n+'/8':'All 8 stars!','#fee129');
      gsap.to(b,{scale:0,rotation:360,opacity:0,duration:.4,onComplete:()=>b.remove()});MC.add(6);
      if(n>=8){setTimeout(()=>{MC.rain(220);MC.shoot();MC.badge('stars');MC.add(30)},500)}
    });
  });
});
})();
