function openPrologue(replay=false){
 if($('prologue'))return
 const root=document.createElement('section')
 root.id='prologue';root.setAttribute('aria-label','Prologue')
 const feather=Array.from({length:6},(_,i)=>'<path transform="translate('+(-i*2)+' '+i*7+') scale('+(1-i*.109)+' 1)" d="M-17 0 Q-38 -15 -114 -22 Q-90 -10 -51 -6 Q-31 -4 -17 6 L-27 -5Z"/>').join('')
 root.innerHTML=`<canvas></canvas><div class="inscription"></div><div class="signature">
 <svg viewBox="0 0 450 104" aria-hidden="true">
 <defs><linearGradient id="metal13" x2="0" y2="1"><stop stop-color="#fff8cb"/><stop offset=".52" stop-color="#d98631"/><stop offset="1" stop-color="#ffe398"/></linearGradient></defs>
 <g transform="translate(225 45)" fill="url(#metal13)" stroke="#ffe2a0" stroke-width=".55">
 <g id="plume13">${feather}<path d="M-27 25 Q-45 7 -112 -3 L-203 5 Q-62 1 -27 25Z"/></g><use href="#plume13" transform="scale(-1 1)"/>
 <path d="M0 -39 L24 1 0 51 -24 1Z" fill="#19120e" stroke-width="1.5"/>
 <path d="M0 -30L16 1 0 38 -16 1Z" fill="none"/>
 <path d="M0 25C-19 7 -4 0 -3 -16Q1 -9 0 1L6 -8Q18 6 0 25Z"/>
 <path fill="#fffadb" d="M0 22Q-5 10 2 4Q6 11 0 22"/>
 </g></svg><strong>EMBERWARD</strong><span>The Borderlands</span></div>
 <nav><button class="bypass">Skip　››</button></nav><i class="wick"></i>`
 const caller=document.activeElement
 const light=matchMedia('(pointer:coarse)').matches||Math.min(innerHeight,innerWidth)<540
 app.querySelector('.ranger svg')?.pauseAnimations()
 app.inert=true;$('stage').append(root);music.pause()
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),title=root.querySelector('.signature'),caption=root.querySelector('.inscription'),wick=root.querySelector('.wick')
 const INTRO_DURATION=12, TIMELINE_DURATION=16.8, PACE=TIMELINE_DURATION/INTRO_DURATION
 const clip=new Audio('prologue.mp3?v=cinematic62'),pictures=['night','scenes/chapter-10','arch','home'].map(k=>{const pic=new Image();pic.src=k+'.webp';return pic})
 // Optional extras: use the original roster's transparent sprite atlases.
 // Never hold the opening timeline for these background cameos.
 const raceCameos=Object.fromEntries([48,50,75,79].map(id=>{const pic=new Image();pic.src='battle-sprites/'+id+'.webp';return [id,pic]}))
 clip.playbackRate=PACE;clip.preservesPitch=true
 const sat=x=>Math.min(1,Math.max(x,0)),smooth=x=>{let z=sat(x);return z*z*(3-2*z)}
 let frame,done=false,s=0,last=0,paused=false,ready=false,w,h,attempting=false,wasAllowed=false
 const abort=new AbortController(),opts={signal:abort.signal}
 const resize=()=>{
  let scale=Math.min(light?1:1.65,devicePixelRatio,(light?900:1720)/root.clientWidth,(light?506:990)/root.clientHeight)
  w=canvas.width=Math.max(1,Math.round(root.clientWidth*scale));h=canvas.height=Math.max(1,Math.round(root.clientHeight*scale))
 }
 resize()
 const watch=new ResizeObserver(resize);watch.observe(root)
 function allowed(){return !done&&!document.hidden&&!muted&&p.on&&(p.sfx??80)>0}
 function listen(){
  if(!allowed()||attempting||!clip.paused||s>=TIMELINE_DURATION-.12)return
  attempting=true
  clip.volume=Math.max(0,Math.min(1,(p.sfx??80)/100))
  try{clip.currentTime=s}catch{}
  let playback
  try{playback=clip.play()}catch{attempting=false;return}
  Promise.resolve(playback).then(()=>{
   if(!allowed())clip.pause()
  }).catch(()=>{}).finally(()=>{attempting=false})
 }
 function finish(){
  if(done)return
  done=true;cancelAnimationFrame(frame);abort.abort();watch.disconnect();clip.pause()
  root.remove();app.inert=false;app.querySelector(".ranger svg")?.unpauseAnimations()
  if(replay&&caller?.isConnected)caller.focus({preventScroll:true})
  if(ac||navigator.userActivation?.hasBeenActive)play()
 }
 root.querySelector('.bypass').onclick=finish
 // Default to sound; a browser that blocks autoplay can unlock it on any normal tap.
 root.addEventListener('click',e=>{if(!e.target.closest('.bypass'))listen()},opts)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();finish()}else if((e.key==='Enter'||e.key===' ')&&!e.target.closest?.('.bypass'))listen()},{...opts,capture:true})
 document.addEventListener('visibilitychange',()=>{paused=document.hidden;last=0;if(paused){clip.pause();cancelAnimationFrame(frame);frame=0}else if(ready&&!done){listen();frame=requestAnimationFrame(tick)}},opts)
 const particles=Array.from({length:light?60:165},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
 const embers=particles.slice(0,light?30:85),halo=particles.slice(0,light?22:56)
 function lamp(x,y,r,a,color='255,120,26'){
  if(a<=0)return
  let grad=ctx.createRadialGradient(x,y,0,x,y,r)
  grad.addColorStop(0,'rgba('+color+','+a+')');grad.addColorStop(.32,'rgba('+color+','+a*.45+')');grad.addColorStop(1,'rgba('+color+',0)')
  ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
 function scene(img,zoom,focus,alpha){
  const scale=Math.max(w/650,h/366)*zoom,x=(w-scale*650)*focus,y=(h-scale*366)*.39
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.scale(scale,scale)
  if(img.naturalWidth)ctx.drawImage(img,0,0,650,366)
 }
 // Compose at the same world scale and parallax as the painted backdrop.
 function raceSilhouette(id,pose,x,y,size,alpha,angle=0,glow=''){
  const img=raceCameos[id]
  if(!img?.naturalWidth||img.naturalWidth<(pose+1)*224||alpha<=0)return
  ctx.save();ctx.globalAlpha*=alpha;ctx.translate(x,y);ctx.rotate(angle)
  if(glow){ctx.shadowColor=glow;ctx.shadowBlur=light?5:9}
  ctx.drawImage(img,pose*224,0,224,224,-size/2,-size/2,size,size)
  ctx.restore()
 }
 // Independent translucent trails in world space make the ascent visible,
 // without altering the existing castle, camera, narration or timeline.
 function spiritWake(x,y,size,fade,seed){
  if(fade<=0)return
  ctx.save();ctx.globalCompositeOperation='screen'
  for(let j=0;j<(light?5:9);j++){
   const t=(j*.16+s*.46+seed)%1,alpha=fade*(1-t)*.20,dx=-size*(.10+t*.52),dy=size*(.17+t*.20)+Math.sin(t*7+s*2+seed)*8
   lamp(x+dx,y+dy,size*(.09+t*.11),alpha,'100,225,219')
  }
  ctx.restore()
 }
 function valleySpirits(){
  const t=sat((s-.28)/3.57),fade=smooth((s-.28)/.5)*smooth((4.05-s)/.62)
  // Rise out of the lower valley toward the distant castle, visibly separated
  // from the ground. Different depths and frequencies give a layered flight.
  const x1=334+205*t,y1=238-110*t+9*Math.sin(s*3.1),size1=142+10*t
  const x2=195+199*t,y2=265-82*t+7*Math.sin(s*2.65+.7),size2=112+8*t
  spiritWake(x2,y2,size2,.74*fade,.37)
  raceSilhouette(50,1,x2,y2,size2,.88*fade,-.10,'rgba(98,209,198,.58)')
  spiritWake(x1,y1,size1,fade,.1)
  raceSilhouette(48,1,x1,y1,size1,.98*fade,-.12+.035*Math.sin(s*2.8),'rgba(121,232,224,.66)')
 }
 function distantDragon(){
  const t=sat((s-3.42)/3.46),fade=smooth((s-3.42)/.5)*smooth((7.02-s)/.68)
  // A high far dragon and a much closer dragon with actual wing-pose
  // cycling; both cross a broad stretch of sky and bank as they climb.
  const farX=350+328*t,farY=62-18*t+6*Math.sin(t*Math.PI*2)
  raceSilhouette(79,1,farX,farY,100,.88*fade,-.10)
  const cycle=[0,1,2,3,2,1],phase=(s-3.42)*3.8
  const pose=cycle[Math.floor(Math.max(0,phase))%cycle.length]
  const x=-45+720*t,y=157-61*t+12*Math.sin(phase*Math.PI/3),size=168+25*Math.sin(t*Math.PI)
  // The atlas contains distinct wings-up and wings-down frames; banking is
  // layered on the moving body rather than stretching the sprite.
  raceSilhouette(75,pose,x,y,size,fade,-.09+.065*Math.sin(phase*Math.PI/3),'rgba(255,169,82,.32)')
 }
 function beacon(){
  let heat=smooth((s-1.16)/.5),pulse=1+.06*Math.sin(16*s)+.035*Math.cos(28*s)
  ctx.globalCompositeOperation='lighter'
  lamp(144,187,140,.69*heat*pulse)
  for(let j=0;j<(light?15:37);j++){
   const [a,b,c,d]=particles[j],x=144+(a-.5)*103,y=190-5*(1-Math.abs(a-.5)*2),sz=heat*(1-Math.abs(a-.5)*1.4)
   const height=sz*(32+73*b)*(1+.24*Math.sin(s*(6+6*c)+d*44)),bend=height*.27*Math.sin(s*3.5+d*10),base=sz*(9+8*c)
   if(height<.1)continue
   const fire=ctx.createLinearGradient(0,y,0,y-height)
   fire.addColorStop(0,'#ffb1379c');fire.addColorStop(.32,'#fb551f78');fire.addColorStop(.76,'#e4360d40');fire.addColorStop(1,'#aa1a0900')
   ctx.fillStyle=fire;ctx.beginPath();ctx.moveTo(x-base,y)
   ctx.bezierCurveTo(x-base*1.3,y-height*.5,x+bend+base,y-height*.48,x+bend-8,y-height)
   ctx.bezierCurveTo(x+12+bend,y-height*.76,x+base,y-height*.25,x+base,y);ctx.fill()
  }
  for(let [a,b,c,d] of embers){
   const age=(s*(.7+c)+b)%1,x=145+(a-.5)*90+age*age*26+Math.sin(10*age+d*18)*6,y=186-age*(85+95*c)
   ctx.fillStyle='rgba(255,153,38,'+heat*(1-age)+')';ctx.fillRect(x,y,.6+c,1+c*2)
  }
  lamp(145,183,39,heat*.92)
 }
 function sparks(){
  ctx.globalCompositeOperation='lighter'
  for(let [a,b,c,d] of particles){
   let age=(b+s*(.04+c*.1))%1,x=w*((a+age*.09+.012*Math.sin(age*8+8*d))%1),y=h*(1-age),r=h*(.0008+.003*d*d)
   ctx.fillStyle='rgba(255,'+(115+90*c)+',50,'+Math.sin(age*Math.PI)*(.25+d*.65)+')'
   ctx.fillRect(x,y,r,r*(1+1.45*c))
  }
  ctx.globalCompositeOperation='source-over'
 }
 function flight(){
  let z=sat((s-12.05)/.9),x=w*(1.46-z*1.96),y=h*(.37+z*.17)
  ctx.save();ctx.translate(x,y);ctx.rotate(-.066);ctx.globalCompositeOperation='lighter'
  let trail=ctx.createLinearGradient(0,0,w,0);trail.addColorStop(0,'#fff9bd');trail.addColorStop(.15,'#ffae37');trail.addColorStop(1,'#ec581300')
  ctx.fillStyle=trail;ctx.fillRect(0,-h*.005,w,h*.01)
  ctx.beginPath();ctx.moveTo(-w*.043,0);ctx.lineTo(w*.028,-h*.043);ctx.lineTo(w*.012,0);ctx.lineTo(w*.028,h*.043);ctx.fill()
  lamp(0,0,h*.45,1);lamp(0,0,h*.13,1,'255,233,146')
  for(let [a,b,c,d] of particles){
   ctx.fillStyle='rgba(254,155,58,'+(1-b)+')'
   ctx.fillRect(w*b,(a-.5)*h*b*.52,w*c*.09,1+d*2)
  }
  ctx.restore()
 }
 function stormFade(){
  return smooth((s-3.25)/.65)*smooth((7.15-s)/.75)
 }
 function battlefield(){
  const fade=stormFade(),t=(s-3.25)/PACE
  ctx.save()
  ctx.globalAlpha=fade*.23
  ctx.fillStyle='#102b46';ctx.fillRect(0,0,w,h)
  ctx.strokeStyle='#d4edff'
  // Batch distant mist, midground rain and fast foreground drops.
  for(let layer=0;layer<3;layer++){
   ctx.globalAlpha=fade*(.17+.086*layer)
   ctx.lineWidth=Math.max(.65,h*(.00085+layer*.0005))
   ctx.beginPath()
   const count=light?60-23*layer:165-64*layer
   for(let i=0;i<count;i++){
    const [a,b,c,d]=particles[i]
    const phase=(b+.37*layer+t*(.82+layer*.52+c*.36))%1
    const y=h*(phase*1.16-.08),len=h*(.012+layer*.014)*(.65+.7*d)
    const slope=.26+.09*c+.04*Math.sin(t*2)
    const x=w*((a+layer*.31-t*.045-phase*.17+2)%1)
    ctx.moveTo(x,y);ctx.lineTo(x-len*slope,y+len)
   }
   ctx.stroke()
  }
  ctx.restore()
 }
 function awakening(){
  const u=s-6.2,fade=smooth(u/.7)*smooth((10-s)/.7)
  ctx.save();ctx.translate(w*.51,h*.49);ctx.globalCompositeOperation='lighter'
  lamp(0,0,h*.55,.27*fade,'175,164,255')
  for(let j=0;j<3;j++){const rad=h*(.13+j*.085),turn=u*(j===1?-.38:.28);ctx.strokeStyle='rgba(240,205,134,'+fade*(.42-j*.07)+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,rad,0,Math.PI*2);ctx.stroke();ctx.save();ctx.rotate(turn);for(let k=0;k<12;k++){const angle=k*Math.PI/6;ctx.beginPath();ctx.moveTo(Math.cos(angle)*rad*.91,Math.sin(angle)*rad*.91);ctx.lineTo(Math.cos(angle)*rad*1.08,Math.sin(angle)*rad*1.08);ctx.stroke()}ctx.restore()}
  for(let [a,b,c,d] of halo){let age=(u*.17+b)%1,rad=h*(.1+(.45*c)*(1-age)),angle=a*Math.PI*2+u*.6;ctx.fillStyle='rgba(255,215,146,'+fade*Math.sin(age*Math.PI)*.9+')';ctx.fillRect(Math.cos(angle)*rad,Math.sin(angle)*rad*.85,1+d*3,1+c*3)}
  ctx.restore()
 }
 function silhouetteLight(){
  const f=smooth((s-9.1)/.7)*smooth((12.7-s)/.8)
  ctx.save();ctx.globalCompositeOperation='lighter'
  lamp(w*.73,h*.34,h*.57,f*.52,'255,173,76')
  for(let j=0;j<6;j++){let a=.08+j*.115,gradient=ctx.createLinearGradient(w*.78,0,w*(a-.2),h);gradient.addColorStop(0,'rgba(255,228,154,'+f*.15+')');gradient.addColorStop(1,'rgba(255,211,97,0)');ctx.fillStyle=gradient;ctx.beginPath();ctx.moveTo(w*.79,0);ctx.lineTo(w*(a+.09),h);ctx.lineTo(w*(a-.05),h);ctx.closePath();ctx.fill()}
  ctx.restore()
 }
 function paint(){
  ctx.fillStyle='#05090e';ctx.fillRect(0,0,w,h)
  if(s<4.15){scene(pictures[0],1+s*.019,.46,1);valleySpirits();beacon();ctx.restore()}
  if(s>3.25&&s<7.2){scene(pictures[1],1.04+(s-3.25)*.028,.57,smooth((s-3.25)/.7));distantDragon();ctx.restore();battlefield()}
  if(s>6.4&&s<10.3){scene(pictures[2],1.12-.022*(s-6.4),.22,smooth((s-6.4)/.75));ctx.globalCompositeOperation='lighter';lamp(16,151,82,.52+.25*Math.sin(5*s));ctx.restore();awakening()}
  if(s>9.5&&s<12.85){scene(pictures[3],1.05+(s-9.5)*.024,.9,smooth((s-9.5)/.8));ctx.restore();silhouetteLight()}
  if(s>=12.05){ctx.fillStyle='rgba(4,8,14,'+smooth((s-12.05)/.6)+')';ctx.fillRect(0,0,w,h);if(s<13)flight();lamp(w/2,h*.46,h*.83,.27,'158,81,28')}
  const fog=ctx.createLinearGradient(0,0,0,h);fog.addColorStop(0,'#01050a55');fog.addColorStop(.5,'#01060900');fog.addColorStop(1,'#00040bd9');ctx.fillStyle=fog;ctx.fillRect(0,0,w,h);ctx.save();ctx.globalAlpha=1-stormFade();sparks();ctx.restore()
  if(s>12.98){
   const u=s-12.98;ctx.globalCompositeOperation='lighter'
   for(let [a,b,c,d] of particles){let rad=(1-Math.exp(-u*2.7))*w*(.1+.6*b),x=w/2+Math.cos(a*6.28)*rad,y=h*.43+Math.sin(a*6.28)*rad*.49+u*u*h*.04;ctx.fillStyle='rgba(255,174,67,'+sat(1-u*.34)*d+')';ctx.fillRect(x,y,1+c*4,1+c*3)}
   lamp(w*.5,h*.47,w*.67,sat(1-u*2.0)*.88,'255,198,93')
   for(let at of [13.02,13.72]){let z=sat((s-at)/1.45);if(s>=at&&z<1){ctx.strokeStyle='rgba(255,217,111,'+(1-z)*.55+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(w*.5,h*.43,h*.1+z*w*.54,h*.04+z*h*.43,0,0,Math.PI*2);ctx.stroke()}}
   ctx.globalCompositeOperation='source-over'
  }
  const fade=smooth((s-13.04)/.55);title.style.opacity=fade;title.style.transform='scale('+(1+.16*(1-fade)+Math.max(0,s-13.6)*.009)+')'
  const lines=[[.4,3.6,'Ten strongholds fell.'],[3.9,6.75,'The Borderlands burned.'],[6.95,9.8,'Yet the ancient oath endured.'],[10,12.25,'One flame would rise again.']]
  const line=lines.find(([a,b])=>s>=a&&s<b)
  const words=line?line[2]:'';if(caption.textContent!==words)caption.textContent=words
  caption.style.opacity=line?smooth((s-line[0])/.48)*smooth((line[1]-s)/.48):0
  wick.style.transform='scaleX('+sat(s/TIMELINE_DURATION)+')'
  root.style.opacity=smooth((TIMELINE_DURATION-s)/.75)
 }
 function tick(ms){
  if(done)return
  if(!paused&&(!last||ms-last>=(light?33:14))){
   if(last)s+=(ms-last)/1000*PACE
   last=ms
   if(s>=TIMELINE_DURATION){finish();return}
   const enabled=allowed()
   if(!enabled&&!clip.paused)clip.pause()
   if(enabled&&!wasAllowed)listen()
   wasAllowed=enabled
   paint()
  }
  if(!paused)frame=requestAnimationFrame(tick)
 }
 Promise.all(pictures.map(pic=>pic.decode().catch(()=>{}))).then(()=>{
  if(done)return
  ready=true;wasAllowed=allowed();listen()
  paused=!!document.hidden;if(!paused)frame=requestAnimationFrame(tick)
 }).catch(finish)
 setTimeout(()=>{if(!ready&&!done)finish()},6500)
}
try{openPrologue()}catch{}
