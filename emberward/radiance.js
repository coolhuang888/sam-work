// Stage-space light pass. The stage rotates on phones, so all coordinates stay local.
;(()=>{
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 if(!ctx)return
 canvas.id='radiance';canvas.setAttribute('aria-hidden','true');stage.append(canvas)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),lite=typeof emberLite==='function'&&emberLite(),hits=[],tau=Math.PI*2
 const colors=['','255,212,126','255,165,74','125,246,214','255,180,144','255,93,28','225,118,255','243,182,96','169,228,255','255,237,163','255,111,51']
 let pending=0,wizard=false,w,h,last=0,mode='',color,chapter,focus,stamp=0,scene
 const motes=Array.from({length:65},()=>[Math.random(),Math.random(),Math.random(),Math.random()*tau])
 const sparks=[],textures=new Map(),limit=lite?25:128
 function texture(color){
  if(textures.has(color))return textures.get(color)
  const tile=document.createElement('canvas');tile.width=tile.height=24
  const brush=tile.getContext('2d'),gradient=brush.createRadialGradient(12,12,0,12,12,12)
  gradient.addColorStop(0,'#fff7d8');gradient.addColorStop(.23,color);gradient.addColorStop(1,color+'00')
  brush.fillStyle=gradient;brush.fillRect(0,0,24,24);textures.set(color,tile);return tile
 }
 window.emberSparks=(x,y,size,color,count,delay=0)=>{
  if(reduced.matches||mode!=='field')return
  const start=performance.now()+delay,img=texture(color)
  count=Math.max(0,Math.min(count,lite?9:28,limit-sparks.length))
  for(let j=0;j<count;j++){
   const angle=tau*j/count,dist=size*(.35+.6*Math.random())
   sparks.push({x,y,dx:Math.cos(angle)*dist,dy:Math.sin(angle)*dist,img,start,life:300+Math.random()*280,r:Math.max(4,size*.106)})
  }
  wake()
 }
 function paintSparks(now){
  for(let i=sparks.length-1;i>=0;i--){
   const p=sparks[i],u=(now-p.start)/p.life
   if(u<0)continue
   if(u>=1){sparks[i]=sparks[sparks.length-1];sparks.pop();continue}
   const r=p.r*(1-.78*u)
   ctx.globalAlpha=1-u
   ctx.drawImage(p.img,p.x+p.dx*u-r,p.y+p.dy*u-r,2*r,2*r)
  }
  ctx.globalAlpha=1
 }
 function resize(){
  w=stage.clientWidth;h=stage.clientHeight
  const d=Math.min(devicePixelRatio,lite?.8:1.5,(lite?720:1700)/Math.max(1,w),(lite?405:1000)/Math.max(1,h))
  canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)
 }
 new ResizeObserver(resize).observe(stage);resize()
 function canPaint(){return !wizard&&!document.hidden&&!reduced.matches&&mode!=='pause'&&(!lite||hits.length>0||sparks.length>0)}
 function sleep(){if(pending)cancelAnimationFrame(pending);pending=0;last=0;ctx.clearRect(0,0,w,h);canvas.style.display='none'}
 function wake(){if(!canPaint())return;canvas.style.display='';if(!pending)pending=requestAnimationFrame(tick)}
 document.addEventListener('visibilitychange',()=>{if(document.hidden){hits.length=0;sparks.length=0;sleep()}else scan()})
 reduced.addEventListener?.('change',()=>{if(canPaint())wake();else sleep()})
 function scan(){
  const arena=app.querySelector('#arena'),rare=app.querySelector('.rareShow,.drawRitual'),forge=app.querySelector('.forgeCinema')
  chapter=arena?Number(arena.className.match(/scene-(\d+)/)?.[1]):0
  mode=app.querySelector('#box')?'pause':arena?'field':forge?'forge':rare?'rite':app.querySelector('.summon')?'magic':app.querySelector('#main')?'home':app.querySelector('.atlas')?'map':'menu'
  color=chapter?colors[chapter]:rare?.matches('.q4,.ritual-legendary')||forge?.matches('.shattered')?'255,58,34':rare?.matches('.q5,.ritual-mythic')?'255,201,60':mode==='magic'||rare?'194,136,255':'255,198,95'
  focus=app.querySelector('.drawCore,.ritualMagic,.forgeResultCard,.forgeRuneCircle,.revealedRare .prizeArt')
  // The introduction, home and wizard have their own effects. Suspend the duplicate canvas pass.
  const localFX=app.inert||!!app.querySelector(".summonRitual,.drawRitual,#main")
  wizard=localFX
  if(wizard||mode==='pause'){hits.length=0;sparks.length=0}
  const next=rare||forge
  if(scene!==next){stamp=performance.now();scene=next}
  canvas.style.zIndex=forge?'301':rare?'99':'19'
  if(!arena){hits.length=0;sparks.length=0}
  if(canPaint())wake();else sleep()
 }
 new MutationObserver(scan).observe(app,{childList:true,attributes:true,attributeFilter:["inert"]});scan()
 function glow(x,y,r,c,a){
  const g=ctx.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(.32,'rgba('+c+','+a*.43+')');g.addColorStop(1,'rgba('+c+',0)')
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
 function line(x,y,X,Y,c,l){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=c;ctx.lineWidth=l;ctx.stroke()}
 window.emberImpact=(x,y,s,kind,dir=1)=>{
  if(reduced.matches||document.hidden||mode!=='field'||!Number.isFinite(x+y+s))return
  hits.push({x,y,s,kind,dir,t:performance.now(),c:({fire:'255,95,24',root:'149,255,88',ward:'103,240,255',storm:'185,117,255',shot:'255,208,93',blade:'255,232,170'})[kind]})
  if(hits.length>(lite?4:12))hits.shift();wake()
 }
 function impact(o,u){
  const {x,y,s,c,kind,dir}=o,f=1-u,r=s*(.12+.83*(1-f*f))
  ctx.save();ctx.translate(x,y);ctx.scale(dir,1)
  glow(0,0,s*1.18,c,.67*f*f)
  ctx.strokeStyle='rgba('+c+','+f*f+')';ctx.lineWidth=1+f*2
  ctx.beginPath();ctx.ellipse(0,s*.2,r,r*.34,0,0,tau);ctx.stroke()
  if(kind==='blade'){
   ctx.rotate(-.7);ctx.beginPath();ctx.moveTo(-r,-r*.35);ctx.quadraticCurveTo(0,r*.25,r,-r*.26);ctx.quadraticCurveTo(0,r*.51,-r,-r*.35);ctx.fillStyle='rgba(255,246,208,'+f*f+')';ctx.fill()
  }
  for(let i=0;i<(lite?8:22);i++){
   const a=i*2.4,d=r*(.44+(i%7)*.134),X=Math.cos(a)*d,Y=Math.sin(a)*d*.8+s*u*u*.26
   line(X,Y,X+Math.cos(a)*s*f*.21,Y+Math.sin(a)*s*f*.21,'rgba('+c+','+f+')',1+i%3*.6)
  }
  ctx.restore()
 }
 function tick(now){
  pending=0
  if(!canPaint()){sleep();return}
  if(now-last<(lite?33:hits.length||sparks.length?16:48)){wake();return}
  last=now;ctx.clearRect(0,0,w,h)
  if(!w||!h){wake();return}
  ctx.globalCompositeOperation='lighter'
  const t=now*.001,rite=mode==='rite'||mode==='forge'||mode==='magic',quiet=mode==='menu',snow=chapter===8
  let x=w*.5,y=h*.46
  if(rite&&focus){const a=center(focus);x=a.x;y=a.y}
  if(!lite&&rite){
   const elapsed=Math.max(0,(now-stamp)/1000)
   glow(x,y,h*.46,color,.13+.05*Math.sin(t*4))
   ctx.save();ctx.translate(x,y);ctx.rotate(t*.11)
   for(let j=0;j<24;j++){
    ctx.rotate(tau/24);const l=h*(.25+.13*Math.sin(j*14+t)),b=h*.055
    const beam=ctx.createLinearGradient(0,0,l,0);beam.addColorStop(0,'rgba('+color+',.12)');beam.addColorStop(1,'rgba('+color+',0)')
    ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(l,b);ctx.lineTo(l,-b);ctx.fill()
   }
   ctx.restore()
   if(elapsed<1&&mode!=='magic'){ctx.strokeStyle='rgba('+color+','+(.45*(1-elapsed))+')';ctx.beginPath();ctx.arc(x,y,h*(.09+.55*elapsed),0,tau);ctx.stroke()}
  }else if(!lite&&!quiet){
   glow(w*.64,h*.05,h*.58,color,.105+.03*Math.sin(t))
   if(chapter)glow(w*(.5+.32*Math.sin(t*.39)),h*.54,h*.29,color,.085)
  }
  for(let i=0;i<(lite?0:quiet?8:rite?40:chapter?18:24);i++){
   const [a,b,d,e]=motes[i],v=(b+t*(.024+d*.054))%1
   let X=w*a+Math.sin(t+e)*h*.028,Y=(snow?v:1-v)*h
   if(rite){const r=h*(.14+v*.42),ang=e+t*(.23+d*.53);X=x+r*Math.cos(ang);Y=y+r*Math.sin(ang)*.74}
   if(chapter&&(X<w*.14||X>w*.86))continue
   if(quiet&&X>w*.07&&X<w*.93)continue
   const alpha=Math.sin(v*Math.PI)*(.52+.36*Math.sin(t*3+e))*(quiet?.4:1),size=.5+d*d*h*.003
   glow(X,Y,size*4,color,alpha*.47);ctx.fillStyle='rgba('+color+','+alpha+')';ctx.beginPath();ctx.arc(X,Y,size,0,tau);ctx.fill()
   if(d>.86&&!snow){line(X-size*3,Y,X+size*3,Y,ctx.fillStyle,.7);line(X,Y-size*3,X,Y+size*3,ctx.fillStyle,.7)}
  }
  paintSparks(now)
  for(let i=hits.length-1;i>=0;i--){const u=(now-hits[i].t)/550;if(u>=1)hits.splice(i,1);else if(u>=0)impact(hits[i],u)}
  if(canPaint())wake();else sleep()
 }
 if(canPaint())wake();else sleep()
})()
