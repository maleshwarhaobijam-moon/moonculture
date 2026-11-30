/* Moon Run: an endless runner. Space / Up / tap to jump. Original art. */
(function(){
var PAL=['#fee129','#fda162','#fd5645','#dd7ae8','#0078fe'];
function mount(cv,opt){
  opt=opt||{};var ctx=cv.getContext('2d'),W=800,H=240,G=186,dpr=1,sc=1;
  var S='ready',t=0,score=0,hi=0,speed=0,dead=0,night=0,nightT=0,obs=[],nextGap=0,raf=0,last=0,paused=false,dist=0,flash=0;
  var p={y:G,vy:0,on:true,hold:false};
  try{hi=+localStorage.getItem('mc_run_hi')||0}catch(e){}
  var stars=[];for(var i=0;i<26;i++)stars.push({x:Math.random()*W,y:Math.random()*120,r:Math.random()*1.6+.4,s:.1+Math.random()*.25});
  function size(){dpr=Math.min(2,window.devicePixelRatio||1);var w=cv.clientWidth||W;cv.width=Math.round(w*dpr);cv.height=Math.round(w*H/W*dpr);sc=cv.width/W}
  size();
  function reset(){obs=[];score=0;speed=300;dead=0;p.y=G;p.vy=0;p.on=true;dist=0;nextGap=500;night=0;nightT=0;flash=0}
  function jump(){
    if(S==='ready'){S='run';reset();last=performance.now();loop(last);return}
    if(S==='over'){if(performance.now()-dead<450)return;S='run';reset();last=performance.now();return}
    if(S==='run'&&p.on){p.vy=-720;p.on=false;p.hold=true;if(opt.onJump)opt.onJump()}
  }
  function release(){p.hold=false;if(p.vy<-260)p.vy=-260}
  function kd(e){var k=e.code||e.key;if(k==='Space'||k==='ArrowUp'||k==='KeyW'||k==='ArrowDown'){if(opt.captureKeys!==false)e.preventDefault();if(e.repeat)return;if(k==='ArrowDown'){if(!p.on)p.vy=Math.max(p.vy,900);return}jump()}}
  function ku(e){var k=e.code||e.key;if(k==='Space'||k==='ArrowUp'||k==='KeyW')release()}
  function pd(e){e.preventDefault();jump()}
  function pu(){release()}
  addEventListener('keydown',kd);addEventListener('keyup',ku);cv.addEventListener('pointerdown',pd);addEventListener('pointerup',pu);addEventListener('resize',size);
  function vis(){paused=document.hidden;if(!paused&&S==='run'){last=performance.now()}}
  document.addEventListener('visibilitychange',vis);

  function spawn(){
    var r=Math.random();
    if(r<.55){var n=1+Math.floor(Math.random()*3);obs.push({t:'bomb',x:W+20,n:n,w:n*30,h:30})}
    else if(r<.85){obs.push({t:'phone',x:W+20,w:28,h:54,c:PAL[Math.floor(Math.random()*5)]})}
    else{obs.push({t:'bomb',x:W+20,n:2,w:60,h:30},{t:'phone',x:W+110,w:28,h:48,c:PAL[2]})}
    nextGap=speed*(.78+Math.random()*.85)+90;
  }
  function update(dt){
    t+=dt;speed=Math.min(720,speed+9*dt);dist+=speed*dt;score+=speed*dt*.04;
    var s0=Math.floor(score/100);if(s0!==update.m){update.m=s0;if(s0>0){flash=.4;if(opt.onMilestone)opt.onMilestone(Math.floor(score))}}
    flash=Math.max(0,flash-dt);
    p.vy+=(p.hold&&p.vy<0?1700:2300)*dt;p.y+=p.vy*dt;if(p.y>=G){p.y=G;p.vy=0;p.on=true}
    nextGap-=speed*dt;if(nextGap<=0)spawn();
    for(var i=obs.length-1;i>=0;i--){obs[i].x-=speed*dt;if(obs[i].x<-120)obs.splice(i,1)}
    var nt=Math.floor(score/700)%2;if(nt!==nightT){nightT=nt}night+=((nightT?1:0)-night)*Math.min(1,dt*2);
    var px=60+6,pw=24,py=p.y-32,ph=28;
    for(var j=0;j<obs.length;j++){var o=obs[j],ox=o.x+5,ow=o.w-10,oy=G-o.h+5,oh=o.h-8;
      if(px<ox+ow&&px+pw>ox&&py<oy+oh&&py+ph>oy){over();return}}
  }
  function over(){S='over';dead=performance.now();var sc2=Math.floor(score);if(sc2>hi){hi=sc2;try{localStorage.setItem('mc_run_hi',hi)}catch(e){}}if(opt.onOver)opt.onOver(sc2)}
  function mix(a,b,k){return Math.round(a+(b-a)*k)}
  function col(k){var d=[247,246,243],n=[14,14,14];return 'rgb('+mix(d[0],n[0],k)+','+mix(d[1],n[1],k)+','+mix(d[2],n[2],k)+')'}
  function fg(k){var d=[14,14,14],n=[240,240,236];return 'rgb('+mix(d[0],n[0],k)+','+mix(d[1],n[1],k)+','+mix(d[2],n[2],k)+')'}
  function draw(){
    ctx.setTransform(sc,0,0,sc,0,0);ctx.clearRect(0,0,W,H);
    ctx.fillStyle=col(night);ctx.fillRect(0,0,W,H);var F=fg(night);
    if(night>.05){ctx.globalAlpha=night;ctx.fillStyle='#fff';stars.forEach(function(s){s.x-=s.s*(S==='run'?speed/300:.3);if(s.x<0)s.x=W;ctx.fillRect(s.x,s.y,s.r,s.r)});ctx.globalAlpha=1}
    // moon in sky
    ctx.fillStyle=F;ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(660,52,20,0,6.3);ctx.fill();ctx.fillStyle=col(night);ctx.beginPath();ctx.arc(670,46,18,0,6.3);ctx.fill();ctx.globalAlpha=1;
    // ground line + rainbow checker
    ctx.fillStyle=F;ctx.fillRect(0,G,W,3);
    var off=(dist%48);for(var x=-48;x<W+48;x+=24){var idx=Math.floor((x+dist)/24);ctx.fillStyle=PAL[((idx%5)+5)%5];ctx.fillRect(x-(dist%24),G+10,24,10)}
    ctx.fillStyle=F;for(var q=0;q<12;q++){var gx=((q*97-dist*1)%W+W)%W;ctx.fillRect(gx,G+34,10+((q*7)%14),2)}
    // obstacles
    obs.forEach(function(o){
      if(o.t==='bomb'){for(var k=0;k<o.n;k++){var cx=o.x+15+k*30,cy=G-14;ctx.fillStyle='#0e0e0e';ctx.beginPath();ctx.arc(cx,cy,13,0,6.3);ctx.fill();ctx.strokeStyle=night>.5?'#555':'#0e0e0e';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,13,0,6.3);ctx.stroke();
        ctx.strokeStyle='#e0e0e0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx+7,cy-10);ctx.lineTo(cx+13,cy-18);ctx.stroke();ctx.fillStyle=Math.floor(t*10)%2?'#fd5645':'#fee129';ctx.beginPath();ctx.arc(cx+14,cy-20,4,0,6.3);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(cx-5,cy-4,3,0,6.3);ctx.fill()}}
      else{ctx.fillStyle=o.c;rr(o.x,G-o.h,o.w,o.h,6);ctx.fill();ctx.strokeStyle='#0e0e0e';ctx.lineWidth=3;rr(o.x,G-o.h,o.w,o.h,6);ctx.stroke();ctx.fillStyle='#0e0e0e';ctx.beginPath();var cx2=o.x+o.w/2,cy2=G-o.h/2;ctx.moveTo(cx2-4,cy2-6);ctx.lineTo(cx2+6,cy2);ctx.lineTo(cx2-4,cy2+6);ctx.closePath();ctx.fill();ctx.fillRect(o.x+o.w/2-5,G-o.h+4,10,2)}
    });
    // player (moon ball)
    var px=60,py=p.y,run=S==='run'&&p.on,bob=run?Math.sin(t*22)*2:0;
    if(S==='run'){for(var i=0;i<5;i++){ctx.fillStyle=PAL[i];ctx.globalAlpha=.85-i*.1;ctx.fillRect(px-8-i*9,py-26+i*3-(p.on?0:p.vy*.01),8,5)}ctx.globalAlpha=1}
    ctx.strokeStyle='#0e0e0e';ctx.lineWidth=3;
    if(!dead){var l=run?Math.sin(t*22)*7:3;ctx.beginPath();ctx.moveTo(px+11,py-6);ctx.lineTo(px+11+l,py);ctx.moveTo(px+23,py-6);ctx.lineTo(px+23-l,py);ctx.stroke()}
    else{ctx.beginPath();ctx.moveTo(px+11,py-6);ctx.lineTo(px+8,py);ctx.moveTo(px+23,py-6);ctx.lineTo(px+26,py);ctx.stroke()}
    ctx.fillStyle='#fee129';ctx.beginPath();ctx.arc(px+17,py-22+bob,17,0,6.3);ctx.fill();ctx.stroke();
    ctx.fillStyle='rgba(253,162,98,.55)';ctx.beginPath();ctx.arc(px+9,py-20+bob,3.4,0,6.3);ctx.fill();
    ctx.fillStyle='#0e0e0e';
    if(S==='over'){ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px+17,py-29);ctx.lineTo(px+22,py-24);ctx.moveTo(px+22,py-29);ctx.lineTo(px+17,py-24);ctx.moveTo(px+25,py-29);ctx.lineTo(px+30,py-24);ctx.moveTo(px+30,py-29);ctx.lineTo(px+25,py-24);ctx.stroke()}
    else{ctx.beginPath();ctx.arc(px+22,py-26+bob,2.4,0,6.3);ctx.arc(px+29,py-26+bob,2.4,0,6.3);ctx.fill();ctx.lineWidth=2;ctx.beginPath();ctx.arc(px+24,py-20+bob,4,.2,2.9);ctx.stroke()}
    // HUD
    ctx.fillStyle=F;ctx.font='600 16px Inter,system-ui,sans-serif';ctx.textAlign='right';
    var s=String(Math.floor(score)).padStart(5,'0');if(flash>0&&Math.floor(flash*20)%2)ctx.globalAlpha=.3;
    ctx.fillText('HI '+String(hi).padStart(5,'0')+'   '+s,W-16,28);ctx.globalAlpha=1;
    ctx.textAlign='center';
    if(S==='ready'){ctx.font='400 30px "Instrument Serif",Georgia,serif';ctx.fillText('Moon Run',W/2,82);ctx.font='500 14px Inter,system-ui,sans-serif';ctx.fillText('Tap, or press Space, to jump over the bad posts',W/2,110)}
    if(S==='over'){ctx.font='400 34px "Instrument Serif",Georgia,serif';ctx.fillText('Game over',W/2,82);ctx.font='500 14px Inter,system-ui,sans-serif';ctx.fillText('Tap or press Space to run again',W/2,110)}
  }
  function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
  function loop(ts){
    raf=requestAnimationFrame(loop);
    var dt=Math.min(.033,(ts-last)/1000);last=ts;if(!(dt>0))dt=0;
    if(S==='run'&&!paused)update(dt);else t+=dt;
    draw();
  }
  raf=requestAnimationFrame(function(ts){last=ts;loop(ts)});
  return{destroy:function(){cancelAnimationFrame(raf);removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('pointerup',pu);removeEventListener('resize',size);document.removeEventListener('visibilitychange',vis);cv.removeEventListener('pointerdown',pd)},resize:size,jump:jump};
}
window.MoonRun={mount:mount};
})();
