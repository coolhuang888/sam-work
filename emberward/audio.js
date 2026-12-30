const dialogue=(()=>{
 const cast=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,21,22,23,24,25,26,27,28,29,30]
 // Female commanders always use female-cast recordings, including selection and results.
 // Two voices with alternate takes are shared for now.
 const femaleVoices={1:[1,0],3:[1,5],5:[6,5],6:[6,0],8:[6,5],11:[1,5]}
 const shared={20:[[14,0],[14,2],[14,2],[14,3],[14,4]]}
 const hasVoice=id=>cast.includes(id)||Object.hasOwn(shared,id)
 function recording(id,cue){return shared[id]?.[cue]??[id,cue]}
 function voiceUrl(id,cue){
  if(id>=12&&id<22&&cue===0&&globalThis.roars108?.[id-12])return window.roars108[id-12]
  if(cue===0&&id===8)return 'voices/commander-f6-6.mp3'
  if(cue===0&&id===11)return 'voices/commander-f1-6.mp3'
  const female=femaleVoices[id]
  if(female)return 'voices/commander-f'+female[0]+'-'+(female[1]+cue)+'.mp3'
  const [sourceId,sourceCue]=recording(id,cue)
  return 'voices/'+sourceId+'-'+sourceCue+'.mp3'
 }
 const bank=new Map(),last=new Map(),effects=new Set()
 let live=null,quiet=0,summonSource=null,summonDuck=false,summonTicket=0,forgeSource=null,forgeDuck=false,forgeTicket=0
 function mix(){music.volume=(p.score??46)*.005*((summonDuck||forgeDuck) ? .22 : live?.src?.buffer ? .3 : 1)}
 function stop(){
  const old=live;live=null
  if(old?.src){old.src.onended=null;old.src.stop()}
  mix()
 }
 function track(battle){
  stop();stopSummon();stopForge();quiet=0
  for(const s of effects)s.stop()
  effects.clear()
  const url=battle?'battle.mp3':'theme.mp3'
  if(music.getAttribute&&music.getAttribute('src')!==url){music.src=url;play()}
 }
 function load(url){
  if(!bank.has(url)){
   if(bank.size>=28)bank.delete(bank.keys().next().value)
   bank.set(url,fetch(url).then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(data=>ac.decodeAudioData(data)).catch(()=>{bank.delete(url);return null}))
  }
  return bank.get(url)
 }
 function enabled(){return audioAllowed()&&p.voice&&p.speech!==0&&ac}
 async function cue(id,choices,priority=3){
  if(!enabled()||!hasVoice(id)||live&&priority<live.priority)return
  const now=performance.now()
  if(priority<2&&(live||now<quiet))return
  const options=choices.length>1?choices.filter(x=>x!==last.get(id)):choices
  const j=options[Math.floor(Math.random()*options.length)]
  stop()
  const ticket=live={priority},data=await load(voiceUrl(id,j))
  if(live!==ticket)return
  if(!data||!enabled()||performance.now()-now>(priority<2?850:3500)){stop();return}
  const src=ticket.src=ac.createBufferSource(),gain=ac.createGain()
  gain.gain.value=(p.speech??85)/100
  src.buffer=data
  if(id<12&&src.playbackRate&&ac.createBiquadFilter){
   src.playbackRate.value=[.96,1.04,.93,.96,.98,1.06,.97,.94,.94,1.03,.95,1.08][id]
   const eq=ac.createBiquadFilter()
   eq.type='peaking';eq.frequency.value=3100;eq.Q.value=.85;eq.gain.value=2.8
   src.connect(eq).connect(gain).connect(ac.destination)
  }else src.connect(gain).connect(ac.destination)
  last.set(id,j);quiet=performance.now()+data.duration*1000+900
  src.onended=()=>{if(live===ticket){live=null;mix()}}
  mix();src.start()
 }
 async function fx(n){
  if(!audioAllowed()||!effectVolume()||!ac)return
  const scene=g,now=performance.now(),data=await load('voices/f'+n+'.mp3')
  if(!data||scene!==g||!audioAllowed()||performance.now()-now>700||$('camp'))return
  const src=ac.createBufferSource(),gain=ac.createGain()
  gain.gain.value=.55*effectVolume();src.buffer=data
  src.connect(gain).connect(ac.destination);effects.add(src)
  src.onended=()=>effects.delete(src);src.start()
 }
 const summonUrl=q=>'voices/ritual-'+(q===5?'gold':q===4?'red':'start')+'.mp3'
 function prepareSummon(){
  if(!audioAllowed()||!effectVolume())return
  audioContext()
  if(ac){[0,4,5].forEach(q=>load(summonUrl(q)));['flip','flipBright','flipRare'].forEach(kind=>uiBuffer(ac,kind))}
 }
 function stopSummon(){
  summonTicket++
  if(summonSource){try{summonSource.onended=null;summonSource.stop()}catch{}}
  summonSource=null;summonDuck=false;mix()
 }
 async function playSummon(q,session,phase,index){
  if(!audioAllowed()||!effectVolume()||!audioContext())return
  stopSummon();const ticket=summonTicket
  const data=await load(summonUrl(q))
  if(ticket!==summonTicket||revealSession!==session||session.phase!==phase||(index!==undefined&&session.index!==index)||!audioAllowed()||!effectVolume())return
  if(!data){sound(q===5?220:150,.7,q===5?1200:800);return}
  const src=summonSource=ac.createBufferSource(),gain=ac.createGain()
  src.buffer=data;gain.gain.value=effectVolume()*(q===5?1:q===4?.93:.88)
  src.connect(gain).connect(ac.destination)
  summonDuck=true;mix()
  src.onended=()=>{if(summonSource===src){summonSource=null;summonDuck=false;mix()}}
  src.start()
 }
 function summonRitual(session){playSummon(0,session,'ritual')}
 function summonImpact(q,session,index){playSummon(q,session,'special',index)}
 function summonFlip(q,session){
  uiCue(q>=4?'flipRare':q>=2?'flipBright':'flip',()=>revealSession===session)
 }
 const forgeUrl=phase=>'voices/forge-'+phase+'.mp3'
 function prepareForge(){
  if(!audioAllowed()||!effectVolume()||!audioContext())return
  ;['charge','success','failure'].forEach(phase=>load(forgeUrl(phase)))
 }
 function stopForge(){
  forgeTicket++
  if(forgeSource){try{forgeSource.onended=null;forgeSource.stop()}catch{}}
  forgeSource=null;forgeDuck=false;mix()
 }
 async function forgeCue(session,phase){
  if(!audioAllowed()||!effectVolume()||!audioContext())return
  stopForge();const ticket=forgeTicket
  const data=await load(forgeUrl(phase))
  if(!data||ticket!==forgeTicket||forgeCinemaSession!==session||!audioAllowed()||!effectVolume())return
  const src=forgeSource=ac.createBufferSource(),gain=ac.createGain()
  src.buffer=data;gain.gain.value=effectVolume()*.84
  src.connect(gain).connect(ac.destination);forgeDuck=true;mix()
  src.onended=()=>{if(forgeSource===src){forgeSource=null;forgeDuck=false;mix()}}
  src.start()
 }
 function soldier(i,event){
  const type=art[i]??i
  if(type>7||event===1&&Math.random()>.16)return
  cue(type===7?30:22+type,type===7?[0]:[[0,1],[2,3],[4]][event],event===0?2:1)
 }
 function boss(j){
  if(!isBoss(g.i)||g.finished)return
  if(j===1){
   if(g.round-(g.lastCall??-4)<3||live?.priority>=4)return
   g.lastCall=g.round
  }
  cue(12+chap(g.i),[j],4)
 }
 function start(){
  track(true)
  if(isBoss(g.i)&&hasVoice(12+chap(g.i)))boss(0)
  else if(isBoss(g.i))cue(29,[7],4)
  else if(hasVoice(g.hero))cue(g.hero,[0])
  else cue(29,[0,1,6])
 }
 function result(win){
  track(false)
  if(isBoss(g.i)&&hasVoice(12+chap(g.i)))cue(12+chap(g.i),[win?3:4],5)
  else if(hasVoice(g.hero)&&(femaleVoices[g.hero]||Math.random()<.5))cue(g.hero,[win?3:4],5)
  else cue(29,win?[2,3]:[4,5],5)
 }
 return {track,stop,mix,start,result,soldier,boss,cue,fx,prepareSummon,summonImpact,summonRitual,summonFlip,stopSummon,prepareForge,forgeCue,stopForge}
})()
