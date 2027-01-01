const $=id=>document.getElementById(id),app=$('app'),music=$('bg'),range=n=>Array.from({length:n},(_,i)=>i),key='emberward.alpha1'
const freshProfile=()=>({zh:false,on:true,voice:true,stars:[],gold:0,deck:range(12).map(i=>i===7||i===11?0:3)})
const testHost=typeof location!=='undefined'&&(['localhost','127.0.0.1'].includes(location.hostname)||(location.hostname==='coolhuang888.github.io'&&location.pathname.startsWith('/sam-work/emberward/')))
let p=freshProfile(),g,select=-1,lock=false,ac,fast=false
try{Object.assign(p,JSON.parse(localStorage.getItem(key)))}catch{}
const testActive=()=>testHost&&p.testMode===true
function cleanProgress(){
 const preferences=Object.fromEntries(['zh','on','voice','score','sfx','speech'].filter(k=>p[k]!==undefined).map(k=>[k,p[k]]))
 p=Object.assign(freshProfile(),preferences)
}
if(!testHost&&p.testMode)cleanProgress()
function testControl(){
 if(!testHost)return ''
 return '<button type="button" id="testMode" role="switch" aria-checked="'+testActive()+'" class="testMode homeControl" onclick="toggleTestMode()"><span>'+t('Test mode','測試模式')+'</span><span class="testTrack" aria-hidden="true"><i></i></span><b>'+ (testActive()?t('ON','開啟'):t('OFF','關閉'))+'</b></button>'
}
function toggleTestMode(){
 if(!testHost||!$('main')||$('box'))return
 if(testActive()){
  modal('<h2>'+t('Turn off test mode?','關閉測試模式？')+'</h2><p>'+t('All campaign progress, unlocked heroes, cards and gold will reset. Language and audio preferences will stay.','所有關卡進度、角色、卡牌及金幣都會重置。保留語言及音量設定。')+'</p>'+btn(t('Cancel','取消'),'closeBox()')+btn(t('Reset & turn off','重置並關閉'),'resetTestMode()','gold'))
  return
 }
 p.testMode=true
 p.gold=(Number(p.gold)||0)+100000000
 for(const i of roster)if(!owned(i))p.copies[i]=[1,0,0,0,0,0]
 save();home()
}
function resetTestMode(){
 if(!testActive()||!$('main'))return
 cleanProgress();g=null;lock=false;select=-1;from=-1;fast=false;shownStage=0;filterMode=0;focusID=0
 migrate();initCollection();save();home()
}

function save(){try{if(typeof mergeRewardReceipts==='function')mergeRewardReceipts();if(typeof mergeSkyReceipts==='function')mergeSkyReceipts();localStorage.setItem(key,JSON.stringify(p))}catch{alert('Storage unavailable')}}
// One daily clear is recorded only when a campaign victory is settled.
// Use a new ledger so the superseded V123 entry counts never become clears.
const attemptKey=key+'.dailyClears',dailyAttemptLimit=3
let attemptMemory=null
function attemptDate(now=new Date()){return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')}
function dailyAttemptState(){
 const day=attemptDate();let disk=null
 try{disk=JSON.parse(localStorage.getItem(attemptKey))}catch{}
 const valid=x=>x&&/^\d{4}-\d{2}-\d{2}$/.test(x.day)&&Array.isArray(x.used)
 const latest=[day,...[disk,attemptMemory].filter(valid).map(x=>x.day)].sort().at(-1)
 const used=range(100).map(i=>Math.min(dailyAttemptLimit,Math.max(0,...[disk,attemptMemory].filter(x=>valid(x)&&x.day===latest).map(x=>Math.floor(Number(x.used[i])||0)))))
 return {day:latest,used}
}
function attemptsLeft(i){return Math.max(0,dailyAttemptLimit-(dailyAttemptState().used[i]||0))}
function recordStageClear(i){
 if(!Number.isInteger(i)||i<0||i>=100)return false
 const state=dailyAttemptState()
 if(state.used[i]>=dailyAttemptLimit)return false
 state.used[i]++;attemptMemory=state
 try{localStorage.setItem(attemptKey,JSON.stringify(state))}catch{}
 return true
}
function attemptBadge(i,compact=false){
 const n=attemptsLeft(i)
 return '<div class="dailyAttempts'+(n===0?' exhausted':'')+(compact?' compact':'')+'" data-attempt-stage="'+i+'" data-attempt-left="'+n+'" role="status" title="'+t('3 successful clears per stage. Defeat and abandonment do not count. Resets at local midnight.','每關每日最多成功通關 3 次，失敗與放棄不扣次數，當地時間午夜 00:00 重置。')+'"><div class="attemptMarks" aria-hidden="true">'+range(dailyAttemptLimit).map(j=>'<i class="'+(j<n?'available':'spent')+'"></i>').join('')+'</div><span>'+t('Clears left','今日可通關')+'</span><strong>'+n+'<small> / '+dailyAttemptLimit+'</small></strong>'+(compact?'<small class="attemptReset">'+t('Resets at 00:00','00:00 重置')+'</small>':'')+'</div>'
}
function attemptAction(i,test=false,brief=false,locked=false){
 const n=test?dailyAttemptLimit:attemptsLeft(i),label=locked?t('Locked','未解鎖'):!n?t('Clear limit reached','今日通關已滿'):brief?t('Start battle','開始戰鬥'):t('Battle','開始戰鬥')
 return '<div class="stageAttemptAction" data-attempt-action="'+i+'" data-attempt-brief="'+brief+'" data-attempt-test="'+test+'" data-attempt-locked="'+locked+'">'+(!brief?attemptBadge(i):'')+btn(label,brief?'start('+i+','+test+')':'launch('+i+')',brief?'gold stageLaunchButton':'crestbtn stageLaunchButton',locked||!n)+'</div>'
}
function refreshAttemptDisplay(){
 if(!app.querySelectorAll)return
 for(const el of app.querySelectorAll('.stageAttemptAction')){
  const i=Number(el.dataset.attemptAction),brief=el.dataset.attemptBrief==='true',test=el.dataset.attemptTest==='true',locked=el.dataset.attemptLocked==='true',button=el.querySelector('button'),n=test?dailyAttemptLimit:attemptsLeft(i)
  if(button&&button.disabled!==(locked||!n)){el.outerHTML=attemptAction(i,test,brief,locked)}
 }
 for(const el of app.querySelectorAll('.dailyAttempts[data-attempt-stage]')){
  const i=Number(el.dataset.attemptStage)
  if(Number(el.dataset.attemptLeft)!==attemptsLeft(i))el.outerHTML=attemptBadge(i,el.classList.contains('compact'))
 }
}
if(typeof window!=='undefined'&&window.addEventListener){
 window.addEventListener('storage',e=>{if(e.key===attemptKey)refreshAttemptDisplay()})
 window.addEventListener('focus',refreshAttemptDisplay)
 if(typeof setInterval==='function')setInterval(refreshAttemptDisplay,30000)
}
const t=(a,b)=>p.zh?b:a, tr=s=>s.split('/')[+p.zh],legacyCardImg=i=>'<img class="cardIllustration" alt="" style="object-position:50% 0%;filter:hue-rotate('+tint(i)+'deg)" src="c'+(art[i]??i)+'.webp">',newCardArt=i=>typeof cardArtV31!=='undefined'?cardArtV31[i]:null,img=i=>newCardArt(i)?'<img class="cardIllustration" alt="" decoding="async" style="object-position:50% 0%" src="'+newCardArt(i).src+'">':legacyCardImg(i),btn=(s,fn,c='',d=false)=>'<button class="'+c+'" '+(d?'disabled':'')+' onclick="'+fn+'">'+s+'</button>',names=['Sentry/哨兵','Tower Guard/塔盾衛','Longbow/長弓手','Wolf Rider/狼騎兵','Cleric/祭司','Axeman/破盾者','Cannon/砲手','Hawk/戰鷹','Ward/聖盾','Fireball/火球','Snare/藤縛','Tempest/雷暴','Orc/獸人','Golem/魔像','Wraith/亡魂','Ash Knight/灰燼騎士'],cardDisplayName=i=>newCardArt(i)?.name??names[i],N=i=>tr(cardDisplayName(i)),stages=['Broken Bridge/斷橋','Orc Patrol/獸人巡邏隊','Twin Banners/雙旗谷','The Rescue/林間救援','Stonebreaker/裂石者','Gale Pass/風嘯峽','Silent Ruins/沉默遺跡','Last Stand/堅守陣線','The Vanguard/先鋒軍','Orc Warlord/獸人督軍'],foes=[12,12,14,12,13,14,13,14,15,12],stats=[[1,1,3,1,1],[2,1,6,1,1],[3,2,3,1,3],[2,2,2,2,1],[3,1,4,1,2],[4,4,5,1,1],[6,5,7,1,3],[2,1,2,3,1],[1],[2],[1],[4],[1,1,2,1,1],[3,2,6,1,1],[2,1,3,1,2],[4,3,6,1,1]],skills=['Blocks the first hit by 1/首次減傷一點','Starts with 1 shield/入場獲得一點護盾','Shoots over allies/可越過友軍射擊','Advances two tiles/前進兩格','Heals a lane ally by 2/治療同路友軍兩點','Breaks shields/擊碎護盾','Cannot fire after moving/移動後不能開砲','Flies three tiles/前進三格','Give an ally 3 shield/友軍獲得三點護盾','Deal 3 to an enemy unit/對敵兵造成三點傷害','Stop one enemy moving this round/定身一名敵兵一輪','Deal 3 to all enemies in one lane/對一路敵兵各造成三點傷害']
function sound(f=500,len=.12,end=220){if(muted||document.hidden||!p.on||p.sfx===0||!ac)return;let o=ac.createOscillator(),v=ac.createGain(),a=ac.currentTime;o.type='triangle';o.frequency.setValueAtTime(f,a);o.frequency.exponentialRampToValueAtTime(end,a+len);v.gain.setValueAtTime(.002*(p.sfx??80)+.00001,a);v.gain.exponentialRampToValueAtTime(.001,a+len);o.connect(v).connect(ac.destination);o.start();o.stop(a+len)}
// UI cues are short, original game sound effects, independent of the soundtrack.
const uiBuffers=new Map()
let audioResume=null
function audioAllowed(){return !muted&&!document.hidden&&p.on}
function effectVolume(){return Math.max(0,Math.min(1,(p.sfx??80)/100))}
function audioContext(){
 if(!audioAllowed())return null
 try{
  const AudioClass=window.AudioContext||window.webkitAudioContext
  if(!AudioClass)return null
  ac??=new AudioClass()
  if(ac.state!=='running'&&!audioResume){
   const pending=ac.resume()
   audioResume=Promise.resolve(pending).catch(()=>{}).finally(()=>{audioResume=null})
  }
  return ac
 }catch{return null}
}
function uiBuffer(ctx,kind){
 if(uiBuffers.has(kind))return uiBuffers.get(kind)
 const duration={button:.073,select:.118,place:.18,flip:.27,flipBright:.29,flipRare:.31}[kind]??.073
 const peak={button:.36,select:.43,place:.57,flip:.73,flipBright:.77,flipRare:.82}[kind]??.36
 const buffer=ctx.createBuffer(1,Math.ceil(duration*ctx.sampleRate),ctx.sampleRate),data=buffer.getChannelData(0)
 let rng=913521,low=0,peakSeen=0
 for(let j=0;j<data.length;j++){
  const x=j/ctx.sampleRate
  rng=(Math.imul(rng,1664525)+1013904223)>>>0
  const n=rng/2147483648-1
  low+=.18*(n-low)
  const grain=n-low,attack=Math.min(1,x/.0018),tail=Math.min(1,(duration-x)/.012)
  let v
  if(kind==='flip'||kind==='flipBright'||kind==='flipRare'){
   // Original cinematic drum impact: falling membrane pitch, warm upper
   // harmonics for phone speakers, a crisp contact and a short room tail.
   // Decays before the next card: a distinct "dong, dong, dong", not a melody.
   const bright=kind==='flipBright',rare=kind==='flipRare'
   const base=rare?112:bright?135:128,drop=rare?45:49,phase=2*Math.PI*((base-drop)*x+drop*.028*(1-Math.exp(-x/.028)))
   const body=.94*Math.sin(phase)*Math.exp(-x/.071)
   const warmth=.48*Math.sin(phase*2.01)*Math.exp(-x/.057)+.24*Math.sin(phase*3.04)*Math.exp(-x/.029)
   const contact=.20*Math.sin(2*Math.PI*720*x)*Math.exp(-x/.012)+.24*grain*Math.exp(-x/.012)
   const room=.13*Math.sin(2*Math.PI*(rare?69:84)*x)*Math.exp(-x/.095)
   v=body+warmth+contact+room
   if(rare)v+=.15*Math.sin(2*Math.PI*210*x)*Math.exp(-x/.085)
  }else if(kind==='place'){
   // Weighted low thump with a small metal/wood contact transient.
   v=.82*Math.sin(2*Math.PI*(207*x-318*x*x))*Math.exp(-x/.041)+.38*Math.sin(2*Math.PI*470*x)*Math.exp(-x/.019)+.54*grain*Math.exp(-x/.011)
  }else if(kind==='select'){
   // A soft card rustle and a brighter, shorter confirmation.
   v=.55*grain*Math.exp(-x/.025)+.48*Math.sin(2*Math.PI*(630*x+510*x*x))*Math.exp(-x/.036)+.15*Math.sin(2*Math.PI*1160*x)*Math.exp(-x/.018)
  }else{
   v=.6*grain*Math.exp(-x/.008)+.55*Math.sin(2*Math.PI*835*x)*Math.exp(-x/.016)+.18*Math.sin(2*Math.PI*372*x)*Math.exp(-x/.023)
  }
  data[j]=v*attack*tail;peakSeen=Math.max(peakSeen,Math.abs(data[j]))
 }
 for(let j=0;j<data.length;j++)data[j]*=peak/Math.max(.01,peakSeen)
 uiBuffers.set(kind,buffer)
 return buffer
}
function uiCue(kind='button',stillCurrent=()=>true){
 if(!audioAllowed()||!effectVolume())return
 const ctx=audioContext(),requested=performance.now()
 if(!ctx)return
 const emit=()=>{
  if(!audioAllowed()||!effectVolume()||!stillCurrent()||ctx.state!=='running'||performance.now()-requested>700)return
  try{
   const source=ctx.createBufferSource(),gain=ctx.createGain()
   source.buffer=uiBuffer(ctx,kind);gain.gain.value=effectVolume()
   source.connect(gain).connect(ctx.destination)
   source.onended=()=>{source.disconnect();gain.disconnect()}
   source.start()
  }catch{}
 }
 if(ctx.state==='running')emit()
 else audioResume?.then(emit)
}
function play(){if(audioAllowed()){dialogue.mix();music.play().catch(()=>{});audioContext()}else music.pause()}
function buttonFeedback(e){
 const control=e.target.closest?.('button,[role="button"]')
 if(!control||control.disabled||control.getAttribute('aria-disabled')==='true')return
 if(!$('prologue'))play()
 // Card placement is sounded in tile(), never twice at the click and drop.
 if(control.matches('.cell')&&g&&legal(+control.id.slice(1)))return
 if(control.getAttribute('onclick')?.startsWith('summon('))return
 if(control.matches('.hand .card'))uiCue('select')
 else if(!control.getAttribute('onclick')?.includes("toggle('on')"))uiCue('button')
}

function closeBox(){$('box')?.remove();if(typeof scheduleAutoBattle==='function')scheduleAutoBattle()}
function modal(s){closeBox();app.insertAdjacentHTML('beforeend','<div class="shade" id="box"><div class="panel">'+s+'</div></div>')}
function toggle(k){p[k]=!p[k];save();play();if(k==='on'&&p.on)uiCue('button');if(muted||document.hidden||!p.voice||!p.on)dialogue.stop();home()}
// Hold the previous complete scene until the destination artwork is decoded.
const sceneImages=new Map(),sceneHD=new Map()
const SCENE_NAV_TIMEOUT=1200
// HD is optional: preload the ordinary asset independently; never block navigation on the HD script.
function warmSceneHD(url){
 const key=typeof hdSource108==='function'&&hdSource108(url)
 if(!key||sceneHD.has(key))return
 const job=asset108(key).then(ok=>{
  const src=ok&&hd108[key];if(!src)return false
  const image=new Image();image.decoding='async';image.fetchPriority='low';image.src=src
  return typeof image.decode==='function'?image.decode().then(()=>true,()=>false):new Promise(resolve=>{if(image.complete)resolve(image.naturalWidth>0);else{image.onload=()=>resolve(true);image.onerror=()=>resolve(false)}})
 }).then(ok=>{
  if(!ok){sceneHD.delete(key);return false}
  const src=hd108[key],chapter=key.startsWith('land')?+key.split('-')[1]:0
  if(chapter){
   routesBackground[chapter-1]=src
   app.querySelector('.atlas.chapter-'+(chapter-1))?.style.setProperty('--chapter-art','url('+src+')')
   if(chapter>1)app.querySelector('#arena.scene-'+chapter)?.style.setProperty('--battle-art','url('+src+')')
  }
  return true
 },()=>{sceneHD.delete(key);return false})
 sceneHD.set(key,job)
}
let sceneNavigation=0,sceneNotice=null
function loadSceneImage(url,priority='low'){
 if(!url||typeof Image==='undefined')return null
 let cached=sceneImages.get(url)
 if(cached){
  sceneImages.delete(url);sceneImages.set(url,cached)
  if(priority==='high'&&!cached.ready)cached.image.fetchPriority='high'
  return cached
 }
 const image=new Image(),record={image,ready:false,promise:null}
 image.fetchPriority=priority;image.decoding='async'
 record.promise=new Promise(resolve=>{
  let finished=false
  const complete=ok=>{
   if(finished)return;finished=true;clearTimeout(timer)
   image.onload=image.onerror=null;record.ready=ok
   if(!ok&&sceneImages.get(url)===record)sceneImages.delete(url)
   // Keep a small working set of decoded images, not all ten chapters.
   for(const [key,item] of sceneImages){
    if(sceneImages.size<=(typeof emberLite==='function'&&emberLite()?2:5))break
    if(item.ready&&key!==url)sceneImages.delete(key)
   }
   resolve(ok)
  }
  const timer=setTimeout(()=>complete(false),6500)
  image.onload=()=>{
   if(typeof image.decode==='function')image.decode().then(()=>complete(true),()=>complete(image.naturalWidth>0))
   else complete(image.naturalWidth>0)
  }
  image.onerror=()=>complete(false)
  image.src=url
 })
 sceneImages.set(url,record)
 // Decode the normal image first; the optional HD source can arrive in the background.
 record.promise.then(()=>warmSceneHD(url))
 return record
}
function transitionScene(url,render){
 const token=++sceneNavigation
 sceneNotice?.remove();sceneNotice=null
 let record
 try{record=loadSceneImage(url,'high')}catch{return render()}
 if(!record||record.ready)return render()
 // Anchor the interactive screen, not a decorative node (the home ranger is inserted asynchronously).
 const screen=app.querySelector('#main,.atlas,.prebattle,#arena,.study,.summon,.deckScreen,.forgeScreen')||app.firstElementChild
 const priorBox=app.querySelector('#box')
 const notice=document.createElement('div')
 notice.className='sceneNotice';notice.setAttribute('role','status')
 notice.textContent=t('Loading scene…','場景載入中…')
 app.appendChild(notice);sceneNotice=notice
 let timer
 // Do not let a missing/slow image prevent access to the destination view.
 const deadline=new Promise(resolve=>{timer=setTimeout(resolve,SCENE_NAV_TIMEOUT)})
 return Promise.race([record.promise,deadline]).catch(()=>{}).then(()=>{
  clearTimeout(timer)
  // Cosmetic DOM changes on the current screen do not cancel navigation.
  // Replaced screens and superseding navigation still cannot be overwritten.
  const active=token===sceneNavigation&&screen?.parentNode===app&&app.querySelector('#box')===priorBox&&notice.parentNode===app
  notice.remove()
  if(sceneNotice===notice)sceneNotice=null
  if(active)return render()
 })
}
function home(){if(typeof dotSync==='function')dotSync();if(typeof cleanupBattleFX==='function')cleanupBattleFX();dialogue.track(false);document.documentElement.lang=p.zh?"zh-TW":"en";g=null;app.innerHTML='<div class="controls">'+testControl()+'</div><div id="main"><div class="brand"><h1>EMBERWARD</h1><div class="cap">'+'The Borderlands'+'</div></div>'+btn(t('Adventure','冒險'),'map()','gold')+btn(t('Deck Builder','牌組編輯'),'deck()')+btn(t('Card Summoning','英靈召喚'),'summonPage()')+btn(t('Card Forge','王室鍛造'),'forge()')+btn(t('Card Codex','卡牌圖鑑'),'homeCardCodex()')+btn(t('Settings','設定'),'settings()')+'</div>'+homeCommander()+(typeof royalHomeMarkup==='function'?royalHomeMarkup():'')+range(typeof emberLite==='function'&&emberLite()?0:32).map(i=>'<i class="spark" style="bottom:0;left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*8+'s"></i>').join('');embellish();windRanger();if(typeof warmSceneHome==='function')warmSceneHome()}
function screen(title,body){app.innerHTML='<section class="screen"><h2>'+title+'</h2><div class="row">'+btn(t('‹ Home','‹ 首頁'),'home()')+'　◈ '+p.gold+'　'+btn(t('Campaign','戰役'),'map()')+btn(t('Deck','牌組'),'deck()')+'</div>'+body+'</section>'}
function launch(i){return launchConfirmed(i)}
function launchConfirmed(i){if(!Number.isInteger(i)||i<0||i>=stages.length||(!testActive()&&i>p.stars.length))return;return intro(false,i)}
function bossSceneArt(i){return typeof hd108!=='undefined'&&hd108['lord108-'+(chap(i)+1)]||bossPortraitFile(chap(i))}
function briefingArt(i){return isBoss(i)?bossSceneArt(i):'camp.webp'}
function intro(test,i=9){
 if(typeof prepare108==='function')prepare108(chap(i))
 return transitionScene(briefingArt(i),()=>renderIntro(test,i))
}
function renderIntro(test,i){
 if(typeof cleanupBattleFX==='function')cleanupBattleFX();
 const c=chap(i),boss=isBoss(i),q=enemyRankCap(i),art=briefingArt(i)
 dialogue.stop();dialogue.track(false)
 const heading=t('Chapter ','章節 ')+(c+1)+' · '+tr(campaign[c])
 const stage=t('Stage ','關卡 ')+String(i+1).padStart(2,'0')
 const goals=goalLabels(i).map(label=>'<li><span aria-hidden="true">★</span><span>'+label+'</span></li>').join('')
 app.innerHTML='<section class="boss prebattle '+(boss?'bossBrief':'fieldBrief')+'"><article class="briefInfo"><header><small class="briefChapter">'+heading+'</small><small class="briefStage">'+stage+'</small>'+(test?'':attemptBadge(i,true))+'<h2>'+tr(stages[i])+'</h2></header><div class="briefStats"><div class="bar"><span>'+t('Enemy HP','敵軍生命')+'</span><strong>♥ '+enemyHP(i)+'</strong></div><div class="enemyRankBrief"><small>'+t('Enemy peak rank','敵軍最高品質')+'</small><b class="q'+q+'">◆ '+tr(ranks[q])+'</b></div></div>'+(boss?'<div class="briefSkill"><small>'+t('Boss ability','頭目技能')+'</small><p>'+tr(lore[c])+'</p></div>':'')+'<section class="briefObjectives" aria-label="'+t('Three-star objectives','三星條件')+'"><h3>'+t('Three-star objectives','三星條件')+'</h3><ol>'+goals+'</ol></section><div class="row briefActions">'+btn(t('Back','返回'),'map('+i+')','roundel')+attemptAction(i,test,true)+'</div></article></section>'
 app.firstChild.style.setProperty('--boss','url('+art+')');if(typeof warmSceneChapter==='function')warmSceneChapter(i)
}
function detail(i){
 modal('<div class="forge"><section>'+img(i)+'<h2>'+N(i)+'</h2><p>'+desc(i)+'</p></section><section>'+ (troop(i)?skillTree(i,grade(i)):'<p>'+bonusText(i)+'</p>')+btn(t('Close','關閉'),'closeBox()')+'</section></div>')
}
// Use the same explicit stat vocabulary for cards and deployed units.
function tileCount(n){return n+t(n===1?' tile':' tiles',' 格')}
function statSummary(a,h,m,r){return [t('Attack ','攻擊 ')+a,t('Health ','生命 ')+h,t('Move ','移動 ')+tileCount(m)+t('/turn','／回合'),t('Range ','射程 ')+tileCount(r)].join(' · ')}
// Compact card face: identical two-row order in hand, drag ghost and collection.
function compactStats(i,q=grade(i)){
 const values=[[t('ATK','攻擊'),atk(i,q)],[t('HP','生命'),life(i,q)],[t('MOV','移動'),stats[i][3]],[t('RNG','射程'),stats[i][4]]]
 // Explicit block rows and inline layout survive a stale stylesheet during deployment.
 return [values.slice(0,2),values.slice(2)].map(row=>'<b class="statPair" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:100%;gap:0;line-height:1.15">'+row.map(([label,value])=>'<small style="font:inherit;white-space:nowrap;text-align:center">'+label+' '+value+'</small>').join('')+'</b>').join('')
}
function desc(i){return troop(i)?tr(races[tribes[i]])+(dotCard(i)?' · '+(dotCards[i].type==='magic'?t('Magic','魔法'):t('Physical','物理')):'')+' · '+statSummary(atk(i),life(i),stats[i][3],stats[i][4])+' · '+tr(skills[i]):spellDescription(i,grade(i))}
function unitDesc(u){return N(u.i)+' · '+statSummary(effectiveAttack(u),u.h,effectiveMove(u),effectiveRange(u))+(troop(u.i)?' · '+tr(skills[u.i]):'')}
// Heraldic stat icons support the explicit labels; they are decorative only.
function readoutIcon(kind){
 const art={
  readoutRace:'<path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6z" fill="none"/><path d="M12 5v14M7 9h10M9 12l3-3 3 3" fill="none"/>',
  readoutAttack:'<path d="m20 3 1 6-10 10-5-5L16 4z" fill="currentColor" opacity=".3"/><path d="m20 3 1 6-10 10-5-5L16 4zM5 13l6 6M9 17l-5 5M3 19l3 3M16 7l-7 8" fill="none"/>',
  readoutHealth:'<path d="M12 21C8 17 2 13 2 7a5.5 5.5 0 0 1 10-2 5.5 5.5 0 0 1 10 2c0 6-6 10-10 14z" fill="currentColor" opacity=".32"/><path d="M12 21C8 17 2 13 2 7a5.5 5.5 0 0 1 10-2 5.5 5.5 0 0 1 10 2c0 6-6 10-10 14zM8 11h8M12 7v8" fill="none"/>',
  readoutMove:'<path d="M6 3h8v8l3 4 4 1v4H3v-4l3-5z" fill="currentColor" opacity=".28"/><path d="M6 3h8v8l3 4 4 1v4H3v-4l3-5zM6 7h8M6 10h8M4 17h15" fill="none"/>',
  readoutRange:'<circle cx="11" cy="13" r="9" fill="none"/><circle cx="11" cy="13" r="5" fill="none"/><path d="m11 13 10-10M17 3h4v4" fill="none"/><circle cx="11" cy="13" r="1.5" fill="currentColor" stroke="none"/>',
  readoutMana:'<path d="M12 2 21 10 12 22 3 10z" fill="currentColor" opacity=".28"/><path d="M12 2 21 10 12 22 3 10zM3 10h18M12 2 8 10l4 12 4-12z" fill="none"/>',
  readoutEffect:'<path d="m12 2 4.2 7.8L22 12l-5.8 2.2L12 22l-4.2-7.8L2 12l5.8-2.2z" fill="currentColor" opacity=".28"/><path d="m12 2 4.2 7.8L22 12l-5.8 2.2L12 22l-4.2-7.8L2 12l5.8-2.2zM12 8l4 4-4 4-4-4z" fill="none"/>'
 }
 return '<span class="readoutSeal" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+art[kind]+'</svg></span>'
}
function cardHint(i,u=null,cardRank=null){
 const q=u?unitRank(u):cardRank??Math.max(0,grade(i)),skill=u?.summon?t('No abilities','無技能'):troop(i)?battleSkillNames(i,q,v31BondLabel(i,u)):spellDescription(i,q)
 const status=!u&&g?cardPlayState(i,q):'',blocked=status==='unaffordable'||status==='noTarget'
 const metric=(css,label,value,title='')=>'<div class="readoutMetric '+css+'"'+(title?' title="'+title+'"':'')+'>'+readoutIcon(css)+'<div class="readoutText"><small>'+label+'</small><strong>'+value+'</strong></div></div>'
 const damageType=dotCard(i)?(dotCards[i].type==='magic'?t('Magic','魔法'):t('Physical','物理')):''
 if(!troop(i)){
  const warning=blocked?'<span class="readoutBlocked">'+(status==='unaffordable'?t('Not enough mana','法力不足'):t('No legal target','無合法目標'))+'</span>':''
  return '<div class="tacticalReadout spellReadout"><div class="readoutMetric readoutRace spellReadoutIdentity">'+readoutIcon('readoutRace')+'<div class="readoutText"><small>'+t('Spell','法術')+'</small><strong class="readoutRank q'+q+'">'+tr(ranks[q])+'</strong></div></div><div class="readoutEffect spellReadoutEffect">'+readoutIcon('readoutEffect')+'<div class="spellEffectCopy'+(skill.length>100?' longCopy':'')+'"><small>'+t('Effect','效果')+'</small>'+warning+' <strong>'+skill+'</strong></div></div></div>'
 }
 const identity='<div class="readoutMetric readoutRace troopReadoutIdentity" title="'+N(i)+'"><span class="readoutIdentityIcon">'+readoutIcon('readoutRace')+'</span><div class="readoutText"><small>'+(u?.phantom?t('Phantom','幻影'):u?.summon?t('Skeleton','骸骨'):t('Race','種族'))+(damageType?' · '+damageType:'')+'</small><strong><span>'+tr(races[tribes[i]])+'</span><span class="readoutRank q'+q+'">'+tr(ranks[q])+'</span></strong></div></div>'
 const effect=skill
 return '<div class="tacticalReadout">'+identity+
  metric('readoutAttack',t('Attack','攻擊'),u?effectiveAttack(u):atk(i,q))+
  metric('readoutHealth',t('Health','生命'),u?u.h:life(i,q))+
  metric('readoutMove',t('Move','移動'),u?effectiveMove(u):stats[i][3],t('Maximum tiles per turn','每回合前進格數上限'))+
  metric('readoutRange',t('Range','射程'),u?effectiveRange(u):stats[i][4],t('Tiles forward on the same lane','同一路線前方可攻擊格數'))+effect+'</div>'
}

const copy=x=>JSON.parse(JSON.stringify(x))

function start(i,test=false){
 if(!Number.isInteger(i)||i<0||i>=stages.length)return
 if(!test&&!attemptsLeft(i))return renderIntro(test,i)
 if(!validBuild(p.deck,p.deckRanks)){return modal('<h2>'+t('Complete your deck','請補齊牌組')+'</h2><p>'+t('After the card update, the active deck needs 30 owned cards, at least 18 troops.','卡池更新後，請將出戰牌組補至 30 張已持有卡牌，至少 18 張士兵。')+'</p>'+btn(t('Deck Builder','牌組編輯'),'closeBox();deck()','gold')+btn(t('Close','關閉'),'closeBox()'))}
 return transitionScene(typeof battleSceneArt==='function'?battleSceneArt(i):typeof sceneArt==='function'?sceneArt(i):null,()=>startBattle(i,test))
}
function startBattle(i,test=false){
 // Chapter portraits are optional. The built-in legacy portrait fallback is always usable.
 // Begin immediately, regardless of the state of the background asset request.
 if(window.foes108&&!window.foes108[chap(i)])asset108('foe108-'+chap(i))
 return begin108(i,test)
}
function begin108(i,test=false){if(!test&&!attemptsLeft(i)){g=null;return renderIntro(test,i)}let physical=physicalPile();for(let j=physical.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[physical[j],physical[k]]=[physical[k],physical[j]]}
for(let [j,id] of (i===0?[0,1,2,3,9,3]:[0,1,2]).entries()){if(j>=physical.length)break;let k=physical.findIndex((card,k)=>k>=j&&card.i===id);if(k>=0)[physical[j],physical[k]]=[physical[k],physical[j]]}
g={i,test,hero:p.hero,report:{hits:[]},hand:physical.slice(0,4).map(c=>c.i),handRanks:physical.slice(0,4).map(c=>c.q),pile:physical.slice(4).map(c=>c.i),pileRanks:physical.slice(4).map(c=>c.q),units:[],hp:[heroHP(),enemyHP(i)],round:1,mana:1,shift:false,power:false,commandReadyRound:0,auto:false,fat:0,heroMax:[heroHP(),enemyHP(i)]};select=-1;lock=false;initEnemyDeck(i);if(typeof battleArtWarm==='function')g.hand.forEach(battleArtWarm);bossStart();draw();dialogue.start();if(!i)help();if(typeof warmSceneChapter==='function'&&!(typeof emberLite==='function'&&emberLite()))warmSceneChapter(i)}

function help(){if(lock)return
 const steps=[
  [t('Deploy cards','出牌佈陣'),t('Drag a card to a glowing tile, or select the card and then tap the tile.','拖曳手牌到發光格子，或先點選手牌，再點選格子。')],
  [t('Spend mana','消耗法力'),t('The number on each card is its mana cost. Mana refills and its cap grows each round.','卡牌左上角的數字代表法力消耗。每回合法力補滿並提高上限。')],
  [t('End the turn','結束回合'),t('Your units advance and attack automatically, then the enemy acts. Draw a card at the next round.','我方士兵自動前進及攻擊，再由敵方行動。下一輪抽取一張牌。')],
  [t('Commander skill','指揮官技能'),t('Choose the commander skill, spend 5 mana and select a valid target. Cooldown: 5 rounds after casting; no initial cooldown.','點選指揮官技能，消耗 5 點法力並選擇目標。施放後冷卻 5 回合，首次無須等待。')],
  [t('Win the battle','勝利條件'),t('Reduce enemy hero health to zero. Defense stages can also be won by surviving eight rounds.','使敵方英雄生命歸零。防守關卡也可撐過八輪獲勝。')]
 ]
 const guideIcons=["M3 5l6-2 4 15-6 2z M12 4h8v15h-4 M15 8h2 M16 11h1","M12 2l8 10-8 10-8-10z M12 2l-3 10 3 10 3-10z M4 12h16","M4 4l8 8-8 8 4-8z M12 4l8 8-8 8 4-8z","M12 2l8 3v6q0 6-8 11-8-5-8-11V5z M12 7v8 M8 11h8","M4 17L2 6l6 5 4-8 4 8 6-5-2 11z M5 20h14"]
 const statsHelp=[[t('Attack','攻擊'),t('Damage per normal hit','每次普通攻擊的傷害')],[t('Health','生命'),t('Remaining hit points','目前剩餘生命值')],[t('Move','移動'),t('Base maximum tiles per turn','每回合基礎前進格數上限')],[t('Range','射程'),t('Tiles forward in the same lane','同一路線前方可攻擊格數')]]
 modal('<section class="battleGuide" aria-label="'+t('Battle guide','戰鬥指南')+'"><header><small>'+t('Battle guide','戰鬥指南')+'</small><h2>'+t('Break their line','突破防線')+'</h2></header><div class="guidePages"><ol class="guideSteps">'+steps.map(([label,body],i)=>'<li><b aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+guideIcons[i]+'"/></svg></b><h3>'+label+'</h3><p>'+body+'</p></li>').join('')+'</ol><div class="guideStats">'+statsHelp.map(([label,body])=>'<article><h3>'+label+'</h3><p>'+body+'</p></article>').join('')+'</div><small class="guideNote">'+t('Skills may modify these values.','技能可能改變這些數值。')+'</small></div>'+btn(t('To battle','進入戰場'),'closeBox()','gold guideEnter')+'</section>')
}
const at=k=>g.units.find(u=>u.k===k),lane=k=>Math.floor(k/9),row=k=>g.i===0?lane(k)===1:g.i===2||g.i>=40&&g.i%10===2?lane(k)!==1:true,max=()=>Math.min(g.round,g.i%10===6||g.i===35?6:10),wait=n=>new Promise(r=>setTimeout(r,fast?20:n))
function add(i,k,e,q=e?0:Math.max(0,grade(i)),aiCard=false){let [,a,h,m,r]=(e&&!aiCard&&dotCard(i)?dotOldStats.get(i):stats[i]);if(!e||aiCard){a=atk(i,q);h=life(i,q)}const dot=dotCard(i)&&(!e||aiCard);const u={i,k,e,a,h,m,r,full:h,s:i===1&&!dot?1:0,first:true,q,aiCard,dot,dotBaseAttack:a};g.units.push(u);enter(u);rankDeploy(u);if(dotEnabled())dotOnDeployment(u);return u}
let from=-1
// A single target predicate drives both actual placement and the hand's playable cue.
function legalTarget(i,k,q=0,first=null){return Number.isInteger(k)&&k>=0&&k<27&&row(k)&&!!allowed(i,at(k),k,q,first)}
function cardPlayState(i,q=Math.max(0,grade(i))){
 if(!g||lock||g.finished)return 'waiting'
 if(g.discard)return 'discardChoice'
 if(!stats[i]||(dotEnabled()?v31Afford(i):stats[i][0])>g.mana)return 'unaffordable'
 if(!Array.isArray(g.units))return 'waiting'
 return range(27).some(k=>legalTarget(i,k,q))?'playable':'noTarget'
}
function legal(k,selected=select){
 if(lock||g.finished||g.discard||selected===-1||selected<-2)return false
 if(selected===-2)return commandCanCast()&&legalTarget(-2,k)
 const i=g.hand[selected]
 return !!stats[i]&&(dotEnabled()?v31Afford(i):stats[i][0])<=g.mana&&legalTarget(i,k,handRank(selected),i===124&&g.swapFirst?.j===selected?g.swapFirst.k:null)
}
function lineageCrest(i){
 if(!troop(i))return '<svg class="lineage spellLineage" viewBox="0 0 32 36" role="img" aria-label="'+t('Spell','法術')+'"><title>'+t('Spell','法術')+'</title><path fill="#273965" stroke="#edca85" d="M2 2H30V21L16 34 2 21Z"/><path d="M16 7L19 15 27 18 19 21 16 29 13 21 5 18 13 15Z" fill="none" stroke="#ffedbc" stroke-width="1.8" stroke-linejoin="round"/></svg>'
 const r=tribes[i],name=tr(races[r])
 const marks=[
 'M8 10l4 4 4-8 4 8 4-4-2 10H10zM11 23h10',
 'M9 22Q5 11 23 6Q25 22 9 22M7 25L20 10M15 17v-5',
 'M6 7l8 8-1 10-6-9zM26 7l-8 8 1 10 6-9z',
 'M10 20Q2 9 16 6Q30 9 22 20L20 24H12zM10 14l4 2M22 14l-4 2M16 21v3',
 'M7 10l5-4 13 10-5 5zM15 14L7 24M18 16l-8 10',
 'M9 23l9-6-9-1 8-5-3-5 10 6-1 8-9 5z',
 'M6 6l7 8h6l7-8-3 12-7 7-7-7zM12 17l2 1M20 17l-2 1',
 'M16 24L5 10l10 4 1 10 1-10 10-4zM12 8h8'
 ]
 return '<svg class="lineage" viewBox="0 0 32 36" role="img" aria-label="'+name+'"><title>'+name+'</title><path fill="'+['#133665','#175340','#702921','#383651','#633819','#8d2e12','#501d4a','#645220'][r]+'" stroke="#edca85" d="M2 2H30V21L16 34 2 21Z"/><path d="'+marks[r]+'" fill="none" stroke="#ffedbc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
}

function handCardMarkup(i,j){
 const q=handRank(j),state=cardPlayState(i,q),unit=troop(i)
 const label={playable:t('Playable','可以出牌'),unaffordable:t('Not enough mana','法力不足'),noTarget:t('No legal target','沒有合法出牌目標'),discardChoice:t('Choose a card to discard','選擇要丟棄的卡牌'),waiting:t('Turn in progress','回合進行中')}[state]
 const content=(unit?img(i).replace('style="','style="height:54%;'):img(i))+lineageCrest(i)+'<span>'+(dotEnabled()?v31Afford(i):stats[i][0])+'</span><div class="cardName">'+N(i)+'</div><div'+(unit?' class="cardMetrics" style="display:block;white-space:normal;overflow:visible;text-overflow:clip"':'')+'>'+(unit?compactStats(i,q):t('Spell','法術'))+'</div>'
 return btn(content,'choose('+j+')','card '+rankClass(i,q)+(unit?' unitCard':'')+(j===select?' sel':'')+' '+state,lock).replace('<button ','<button data-playstate="'+state+'" title="'+label+'" ')
}
function choose(j){if((g.auto&&!g.autoBusy)||lock||j<-2||(j===-2&&!commandCanCast()))return;if(g.discard){if(j<0)return;discardHand(j);g.discard=false;draw();return}from=-1;g.swapFirst=null;select=select===j?-1:j;draw()}
// Luminous heraldic ground crests: layered solid strokes create a strong
// coloured glow without SVG filters or an always-running particle system.
function rankAura(u){
 const q=unitRank(u)
 const front='M9 15C9 22 32 28 60 28S111 22 111 15'
 const back='M9 15C9 8 32 3 60 3S111 8 111 15'
 const rim='<path class="crestBloom" d="'+front+'"/><path class="crestBack" d="'+back+'"/><path class="crestRim" d="'+front+'"/><path class="crestCore" d="'+front+'"/>'
 const tips=q>=1?'<path class="crestTips" d="M9 11l5 4-5 4-5-4Z M111 11l5 4-5 4-5-4Z" fill="currentColor" stroke="none"/>':''
 const crest=q>=2?'<path class="groundGem" d="M60 23l6 5-6 5-6-5Z" fill="currentColor" stroke="#231e17" stroke-width=".7"/>':''
 const engraving=q>=3?'<path d="M22 20q11 5 25 5m26 0q14 0 25-5" stroke-width="1.1" stroke-linecap="round" opacity=".9"/>':''
 const royal=q>=4?'<path d="M21 23l4 4 7-2m56 0 7 2 4-4" stroke-width="1.6" opacity=".95" stroke-linejoin="round"/>':''
 const myth=q===5?'<path d="M60 25l2.5 3-2.5 3-2.5-3Z" fill="#fff5cf" stroke="none"/><path d="M45 25l-5-3m40 3 5-3" stroke="#fff5cf" opacity="1"/>':''
 return '<span class="qualityAura auraQ'+q+'" aria-hidden="true"><svg viewBox="0 0 120 34" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">'+rim+tips+crest+engraving+royal+myth+'</svg></span>'
}
function unitMarkup(u){return '<div class="unit '+(u.e?'red':'')+'" data-quality="'+unitRank(u)+'" data-actor="'+[u.i,u.e,unitRank(u)].join(':')+'" >'+rankAura(u)+(u.phantom?'<div class="miniature phantomSprite"><img src="battle-vfx/phantom.webp" alt=""></div>':actor(u))+(u.frozen&&!u.ice?'<i class="forgeStatus forgeFrozen"></i>':'')+(u.spellWeakens?.silence||u.spellWeakens?.vortex?'<i class="forgeStatus forgeCursed"></i>':'')+'<b class="stat atk">'+effectiveAttack(u)+'</b><b class="stat hp">'+u.h+'</b><span class="ability">'+(u.s?'◈'+u.s:'')+(u.ice||u.iced||u.frozen?'❄':u.root?'❧':'')+'</span></div>'}
function unitStamp(u){return u?[u.i,u.e,effectiveAttack(u),u.h,u.s,u.q,!!u.root,!!u.burn,!!(u.ice||u.iced||u.frozen),!!(u.spellWeakens?.silence||u.spellWeakens?.vortex)].join('|'):''}
function board(){return range(27).map(k=>{let u=at(k);return '<button aria-label="Tile '+k+'" onclick="tile('+k+')" id="k'+k+'" class="cell '+(!row(k)?'off':k%9<2?'home':k%9>=7?'away':'')+(legal(k)?' lit':'')+'" '+(!row(k)?'disabled':'')+' data-pose="'+unitStamp(u)+'">'+(u?unitMarkup(u):'')+'</button>'}).join('')}
function refreshTiles(){
 const cells=$('board').children
 for(let k=0;k<27;k++){
  const cell=cells[k],u=at(k),stamp=unitStamp(u)
  cell.classList.remove('cast-on','flash','aim')
  cell.classList.toggle('lit',!!legal(k));cell.classList.toggle('swapFirst',g.swapFirst?.k===k&&g.hand[select]===124)
  if(cell.dataset.pose===stamp)continue
  // A hit/status change must not destroy the moving sprite or restart idle animation.
  const unit=cell.firstElementChild
  if(u&&unit?.dataset?.actor===[u.i,u.e,unitRank(u)].join(':')&&unit.querySelector){
   const set=(sel,value)=>{const el=unit.querySelector(sel);if(el&&el.textContent!==String(value))el.textContent=value}
   set('.stat.atk',effectiveAttack(u));set('.stat.hp',u.h)
   set('.ability',(u.s?'◈'+u.s:'')+(u.ice||u.iced||u.frozen?'❄':u.root?'❧':''))
   for(const [selector,active,markup] of [['.aegis',!!u.s,()=>'<i class="aegis"></i>'],['.roots',!!u.root,vines],['.burning',!!u.burn,flames],['.forgeFrozen',!!u.frozen&&!u.ice,()=>'<i class="forgeStatus forgeFrozen"></i>'],['.forgeCursed',!!(u.spellWeakens?.silence||u.spellWeakens?.vortex),()=>'<i class="forgeStatus forgeCursed"></i>']]){
    const old=unit.querySelector(selector);if(active&&!old)unit.insertAdjacentHTML('beforeend',markup());else if(!active&&old)old.remove()
   }
  }else cell.innerHTML=u?unitMarkup(u):''
  cell.dataset.pose=stamp
 }
}
function portrait(e){
 const boss=e&&isBoss(g.i)
 return '<div id="hero'+e+'" class="portrait'+(boss?' bossPortrait':'')+'">'+(boss?'<button type="button" class="bossSkillButton" onclick="openBossSkills()" aria-label="'+t('View boss skills','查看頭目技能')+'">'+bossFace(chap(g.i))+'</button><small class="bossSkillTag" aria-hidden="true">'+bossTag()+'</small>':e?(typeof enemy108==='function'?enemy108(g.i):legacyCardImg(foes[g.i])):face(g.hero))+'<b>♥ '+g.hp[e]+'</b></div>'
}
function bossTag(){return bossImmunity()?t('IMMUNE','免疫中'):t('Boss skill','頭目技能')}
function bossSkillPanel(){
 const rule=bossRules[chap(g.i)],immune=bossImmunity()
 return '<section class="bossDossier" role="dialog" aria-modal="true" aria-labelledby="bossDossierTitle"><header>'+bossFace(chap(g.i))+'<div><small>'+t('Boss abilities','頭目技能')+'</small><h2 id="bossDossierTitle">'+tr(bosses[chap(g.i)])+'</h2><strong>'+tr(rule[0])+'</strong></div>'+btn(t('Close','關閉'),'closeBossSkills()','roundel')+'</header><div class="bossLiveState'+(immune?' immune':'')+'" role="status">'+bossStateText()+'</div><dl>'+[[t('Effect','效果'),tr(rule[1])],[t('Trigger','觸發條件'),tr(rule[2])],[t('Counter / immunity','解除免疫／應對'),tr(rule[3])]].map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('')+'</dl></section>'
}
function openBossSkills(){
 if(!g||!isBoss(g.i)||g.finished||$('box'))return
 modal(bossSkillPanel());$('arena').inert=true
 $('box').querySelector('button').focus({preventScroll:true})
}
function closeBossSkills(){const arena=$('arena');if(arena)arena.inert=false;closeBox();arena?.querySelector('.bossSkillButton')?.focus({preventScroll:true})}
const assaultRoundLimit=50,defenseRoundLimit=8
function battleRoundLimit(i=g.i){return defend(i)?defenseRoundLimit:assaultRoundLimit}
function roundInfo(){const limit=battleRoundLimit(),remaining=Math.max(0,limit-g.round);return {limit,remaining,level:!defend(g.i)&&remaining<=3?' critical':!defend(g.i)&&remaining<=10?' warning':''}}
function roundMarkup(){
 const {limit,remaining,level}=roundInfo()
 return '<span class="battleRoundPlaque"><strong>'+tr(stages[g.i])+'</strong><em class="battleRoundCount'+level+'">'+t('Round ','回合 ')+Math.min(g.round,limit)+' / '+limit+'<small>'+t(' · Remaining ',' · 剩餘 ')+remaining+t('',' 回合')+(defend(g.i)?t(' · Defend',' · 防守'):'')+'</small></em></span>'
}
function commanderSkillControl(){
 const remaining=commandRemaining(),inactive=lock||!commandCanCast()||g.discard
 const status=remaining?t('Cooldown · '+remaining+' R','冷卻 · '+remaining+' 回合'):g.mana<commanderMana?t('Not enough mana','法力不足'):select===-2?t('Select target','選擇目標'):lock?t('Turn in progress','回合中'):g.discard?t('Discard a card','請選擇棄牌'):t('✦ Ready','✦ 技能就緒')
 const state=remaining?' cooling':!inactive?' cooldownReady':''
 return '<button type="button" class="commanderSkill'+(select===-2?' selected':'')+state+'" style="--commander-accent:'+commanderTones[g.hero]+'" aria-pressed="'+(select===-2)+'" onclick="choose(-2)" '+(inactive?'disabled':'')+'><div class="commanderSkillTop"><div class="commanderSeal skillSeal">'+commanderIcon(g.hero)+'</div><div class="commanderSkillLabel"><small>'+t('Commander skill','指揮官技能')+'</small><strong>'+tr(powers[g.hero])+(commandLevel(g.hero)?' · Lv.'+commandLevel(g.hero):'')+'</strong></div><span class="commanderCost"><i aria-hidden="true">◆</i><b>'+commanderMana+'</b><small>'+t('Mana','法力')+'</small></span></div><div class="commanderEffect"><small>'+t('Effect','效果')+'</small><p>'+commandDescription(g.hero)+'</p></div><div class="commanderStatus">'+status+'</div></button>'
}
function draw(note=''){const scroll=$('handRail')?.scrollLeft||0;let hint=note||(g.swapFirst&&g.hand[select]===124?t('Choose the second ally','請選擇第二名友軍'):g.discard?t('Select a card to discard','選一張手牌丟棄'):select>=0?cardHint(g.hand[select],null,handRank(select)):select===-2?commandHint():intel())
const topHTML=roundMarkup()+btn('<svg width="16" height="16" style="vertical-align:middle" viewBox="0 0 20 20" aria-label="Pause"><path fill="currentColor" d="M4 3h4v14H4zM12 3h4v14h-4z"></path></svg>','pause()','roundel battleUtility',lock)+(typeof autoBattleControl==='function'?autoBattleControl():'')+btn('?','help()','roundel battleUtility',lock)+'',bottomHTML='<div class="side commandSide"><div class="mana">♦ '+g.mana+' / '+max()+'</div>'+commanderSkillControl()+'</div><div class="handFrame"><div class="handCaption"><span>'+t('Hand','手牌')+' '+g.hand.length+'/'+HAND_LIMIT+'</span><small>'+ (g.hand.length>=HAND_LIMIT?t('Full · draw paused','已滿 · 暫停抽牌'):g.hand.length>5?t('Swipe to browse','左右滑動查看'):'')+'</small></div><div class="handNav">'+btn('‹','scrollHand(-1)','handArrow')+'<div id="handRail" class="hand" tabindex="0" aria-label="'+t('Hand cards','手牌')+'">'+g.hand.map(handCardMarkup).join('')+'</div>'+btn('›','scrollHand(1)','handArrow')+'</div></div><div class="side"><p class="pileCount"><span>'+t('Deck remaining','牌庫剩餘')+'</span><b>'+g.pile.length+t(g.pile.length===1?' card':' cards',' 張')+'</b></p>'+btn(lock?t('In Progress','回合中'):t('End Turn','結束回合'),'end()','gold',lock||g.discard)+'</div>'
const arena=$('arena')
if(arena && arena.battleState===g && arena.parentNode===app){
 if(arena.lastTop!==topHTML){arena.querySelector('.top').innerHTML=topHTML;arena.lastTop=topHTML}
 refreshTiles()
 if(arena.lastHint!==hint){$('hint').innerHTML=hint;arena.lastHint=hint}
 if(arena.lastBottom!==bottomHTML){
 arena.lastBottom=bottomHTML
 const fragment=document.createElement('template')
 fragment.innerHTML=bottomHTML
 const bottom=arena.querySelector('.bottom'),skill=bottom.querySelector('.commanderSkill'),nextSkill=fragment.content.querySelector('.commanderSkill')
 skill.disabled=nextSkill.disabled
 if(skill.className!==nextSkill.className)skill.className=nextSkill.className
 skill.setAttribute('aria-pressed',nextSkill.getAttribute('aria-pressed'))
 for(const selector of ['.mana','.commanderStatus'])bottom.querySelector(selector).textContent=fragment.content.querySelector(selector).textContent
 const hand=bottom.querySelector('.handFrame'),nextHand=fragment.content.querySelector('.handFrame')
 if(hand.innerHTML!==nextHand.innerHTML)hand.replaceWith(nextHand)
 if(bottom.lastElementChild.innerHTML!==fragment.content.lastElementChild.innerHTML)bottom.lastElementChild.replaceWith(fragment.content.lastElementChild)
 }
 for(let side=0;side<2;side++){
  const hp=$('hero'+side).querySelector('b'),label='♥ '+g.hp[side]
  if(hp.textContent!==label)hp.textContent=label
 }
 const tag=arena.querySelector('.bossSkillTag');if(tag){const text=bossTag();if(tag.textContent!==text)tag.textContent=text;tag.classList.toggle('immune',bossImmunity())}
 const live=$('box')?.querySelector?.('.bossLiveState');if(live){live.textContent=bossStateText();live.classList.toggle('immune',bossImmunity())}
}else{
 app.innerHTML='<div id="arena" class="battleChapter scene-'+battleChapter(g.i)+'" style="--battle-art:url('+(typeof battleSceneArt==='function'?battleSceneArt(g.i):sceneArt(g.i))+');--scene-position:'+scenePosition(g.i)+'%"><div class="top">'+topHTML+'</div><div class="zone">'+portrait(0)+'<div id="board">'+board()+'</div>'+portrait(1)+'</div><div class="hint" id="hint">'+hint+'</div><div class="bottom">'+bottomHTML+'</div></div>'
 const mounted=$('arena');if(mounted){mounted.battleState=g;mounted.querySelector('.bossSkillTag')?.classList.toggle('immune',bossImmunity())}
};if($('handRail')&&$('handRail').scrollLeft!==scroll)$('handRail').scrollLeft=scroll;if(typeof scheduleAutoBattle==='function')scheduleAutoBattle()}
function hurt(u,n,ctx={kind:'extra',type:'magic'}){
 if(!g.units.includes(u)||!Number.isFinite(n)||n<=0)return;
 if(g.i===69&&g.round%2===0&&u.e&&select>=0)n=Math.max(0,n-2);
 if(!dotUnit(u)&&u.first&&u.i===0&&n>0){n=Math.max(0,n-1);showAbility(u,'base')}
 u.first=false;
 if(!dotUnit(u)&&ctx.type!=='true')n=rankIncoming(u,n);
 if(dotEnabled())n=dotIncoming(u,n,ctx);
 const oldHP=u.h,wasRescued=u.dotRescued||u.reborn||u.lastUsed,x=ctx.type==='true'?0:Math.min(n,u.s);u.s-=x;
 if(u.e&&x&&!u.s)inc('shields');u.h-=n-x;
 if(u.h<=0)fallen(u);else if(!dotUnit(u))rankHurt(u,oldHP);
 const impact={hpLoss:Math.max(0,Math.min(oldHP,n-x)),shieldLoss:x,died:!g.units.includes(u),rescued:!wasRescued&&!!(u.dotRescued||u.reborn||u.lastUsed)};
 if(dotEnabled()){dotOnHurt(u,oldHP,{...ctx,rescued:impact.rescued});dotCounter(u,ctx)}
 effect('k'+u.k,'−'+(n-x));sound(180,.18,40);return impact
}
async function tile(k){if((g.auto&&!g.autoBusy)||lock)return;let u=at(k);if(!legal(k)){if(u){$('hint').innerHTML=cardHint(u.i,u);$('arena').lastHint=null}return}
 let i=select<0?-2:g.hand[select],q=select<0?0:handRank(select)
 const first=i===124&&g.swapFirst?.j===select?g.swapFirst.k:null;
 if(i===124&&first==null){g.swapFirst={k,j:select};uiCue('select');draw(t('Choose the second ally','請選擇第二名友軍'));return}
 g.swapFirst=null;uiCue('place')
 if(i===-2)dialogue.cue(g.hero,[1,2],4)
 if(!troop(i)){lock=true;try{if(i===-2)await cast([8,9,8,8,8,10,8,11,8,9,8,10][g.hero],k);else if(typeof castSpellGrowth==='function')await castSpellGrowth(i,k,0,first);else await cast(art[i]??i,k)}finally{lock=false}}
 if(i>=0)discardHand(select);else {g.power=true;g.commandReadyRound=g.round+commanderCooldown}
 g.mana-=i===-2?commanderMana:dotEnabled()?v31Spend(i):stats[i][0]
 if(troop(i)){add(i,k,0,q);dialogue.soldier(i,0)}else useMagic(i,k,u,q,0,first)
select=-1;draw();effect('k'+k,'✦')}
function result(win,reason='hero'){
 const checks=[win,win&&g.hp[0]>=12,win&&goal(g.i)[1](g.report)],stars=checks.filter(Boolean).length
 if(g.finished)return;g.finished=true;g.defeatReason=win?null:reason;g.auto=false;if($('arena'))$('arena').inert=false;if(typeof cleanupBattleFX==='function')cleanupBattleFX()
 if(win&&!g.test&&!recordStageClear(g.i)){
  lock=false;dialogue.stop()
  return modal('<section class="quickReward" aria-label="'+t('Daily clear limit','每日通關上限')+'"><header><h2>'+t('Daily clears complete','今日通關次數已滿')+'</h2><p>'+t('This stage already has three successful clears today. No additional rewards or progress were recorded.','本關今日已成功通關三次，本場不再發放獎勵或增加進度。')+'</p></header>'+attemptBadge(g.i,true)+'<footer>'+btn(t('Campaign','返回戰役'),'map('+g.i+')','gold')+'</footer></section>')
 }
 const first=!p.stars[g.i],drops=win&&!g.test?campaignDrop(g.i,first):[]
 const before=Object.fromEntries(['gold'].map(k=>[k,p[k]||0]))
 if(!g.test&&win){payout(first,g.i);p.stars[g.i]=Math.max(stars,p.stars[g.i]||0);save()}
 const gained=Object.fromEntries(Object.keys(before).map(k=>[k,(p[k]||0)-before[k]]))
 if(win&&!g.test&&first)gained.training=1
 lock=false
 dialogue.result(win)
 if(!win){dialogue.fx(7);sound(240,.8,40);return strengthen()}
 modal(victoryPanel(checks,drops,gained,first))
 const box=$('box')
 victoryCue()
 checks.forEach((ok,i)=>{if(ok)setTimeout(()=>{if(box.isConnected)sound(780+i*180,.22,1460+i*230)},180+350*i)})
}
// A shared report strip keeps stage quota separate from the title and stars.
function reportQuota(i){return '<div class="reportQuota">'+attemptBadge(i,true)+'</div>'}
function victoryMedallion(){
 const leaves=range(7).map(j=>{const y=70-j*6,x=26-j*1.1;return '<path d="M'+x+' '+y+' Q'+(x-10)+' '+(y-1)+' '+(x-12)+' '+(y-8)+' Q'+(x-2)+' '+(y-7)+' '+x+' '+y+'Z" fill="currentColor" opacity="'+(.64+j*.05)+'"/>'}).join('')
 return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="49" r="39" fill="#181f16" stroke="#ae8b46" stroke-width="1.1"/><circle cx="50" cy="49" r="34" fill="#1b3323" stroke="#f4ce7f" stroke-width="1.4" stroke-dasharray="1 3.3"/><path d="M50 12 77 24v27Q74 69 50 83 26 69 23 51V24Z" fill="#153a27" stroke="#b7833b" stroke-width="4.4"/><path d="M50 17 73 27v23Q70 66 50 78 30 66 27 50V27Z" fill="#204631" stroke="#ffe1a0" stroke-width="1.8"/><path d="M50 26 56 41 72 42 60 52 64 68 50 58 36 68 40 52 28 42 44 41Z" fill="#ffdb79" stroke="#fff1be" stroke-width="1.2"/><g color="#e1bc6c"><path d="M39 85Q7 67 12 29M61 85Q93 67 88 29" fill="none" stroke="currentColor" stroke-width="1.4"/>'+leaves+'<g transform="translate(100 0) scale(-1 1)">'+leaves+'</g></g><path d="M35 83 50 94 65 83 50 87Z" fill="#ac7735" stroke="#f5cf84" stroke-width="1.3"/><path d="m50 1 4 6-4 6-4-6Z" fill="#fde6a2"/></svg>'
}
function trainingRewardEmblem(){
 return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5 48 14 57 32 48 50 32 59 16 50 7 32 16 14Z" fill="#6a481e" stroke="#d6aa65" stroke-width="1.8"/><circle cx="32" cy="32" r="20" fill="#263e2c" stroke="#e5bf76" stroke-width="1.4"/><path d="m32 11 5 16 16 5-16 5-5 16-5-16-16-5 16-5Z" fill="#ffdc87" stroke="#fff0bc" stroke-width="1.2"/></svg>'
}
function victoryPanel(checks,drops,gained,first){
 const n=checks.filter(Boolean).length
 const loot=drops.length?'<section class="victoryGroup victoryLootGroup"><h3>'+t('Cards obtained','獲得卡牌')+'</h3><div class="drops victoryDrops" style="--drop-count:'+drops.length+'">'+drops.map(({i,q})=>'<span class="q'+q+'"><div class="victoryCardArt">'+img(i)+'</div><div class="victoryCardInfo"><small>'+tr(ranks[q])+'</small><strong>'+N(i)+'</strong></div></span>').join('')+'</div></section>':''
 const kinds=[['gold','Gold','金幣',rewardEmblem(0)],['training','Training point','強化點數',trainingRewardEmblem()]]
 const rewards=kinds.filter(([k])=>gained[k]>0).map(([k,en,zh,emblem])=>'<div class="victoryReward"><i aria-hidden="true">'+emblem+'</i><div><span>'+t(en,zh)+'</span><b>+'+gained[k]+'</b></div></div>').join('')
 const treasury=rewards?'<section class="victoryGroup victoryTreasury"><h3>'+t('Rewards earned','獲得獎勵')+'</h3><div class="victoryRewards">'+rewards+'</div></section>':''
 const spoils=g.test?'<p class="victoryNotice">'+t('Practice · No rewards','練習戰 · 無獎勵')+'</p>':loot||treasury?'<div class="victorySpoils">'+loot+treasury+'</div>':''
 const scene=typeof sceneArt==='function'?sceneArt(g.i):'scenes/chapter-'+(chap(g.i)+1)+'.webp'
 return '<section class="victoryReport" aria-label="'+t('Battle results','戰鬥結果')+'" style="--victory-scene:url('+scene+')"><header class="victoryHeader"><div class="victoryCrest" aria-hidden="true">'+victoryMedallion()+'</div><div class="victoryTitle"><small>'+t('Stage ','關卡 ')+String(g.i+1).padStart(2,'0')+' · '+tr(stages[g.i])+'</small><h2>'+t('Victory','勝利')+'</h2></div><div class="victoryScore"><b>'+n+' / 3</b><small>'+t('Stars','星數')+'</small></div></header>'+(g.test?'':reportQuota(g.i))+starRows(checks)+spoils+'<footer class="victoryActions">'+battleActions(true)+'</footer></section>'
}
function battleActions(win){
 return btn(t('Campaign','戰役'),'map('+g.i+')')+btn(g.test||attemptsLeft(g.i)?t('Retry','重試'):t('Clear limit reached','今日通關已滿'),'intro('+g.test+','+g.i+')','gold',!g.test&&!attemptsLeft(g.i))+(win&&!g.test&&g.i<99?btn(t('Next','下一關'),'launch('+(g.i+1)+')','gold'):'')
}
function goalLabels(stage){return [t('Win the battle','贏得戰鬥'),t('Hero HP ≥ 12','英雄生命至少 12'),tr(goal(stage)[0])]}
function starRows(checks){
 const labels=goalLabels(checks?g.i:shownStage)
 return '<div class="merit">'+labels.map((label,i)=>'<div><b style="--i:'+i+'" class="'+(checks&&checks[i]?'earned':'')+'">'+(!checks||checks[i]?'★':'☆')+'</b>'+label+'</div>').join('')+'</div>'
}
function starGuide(){
 modal('<h2>'+t('Campaign stars','戰役星數')+'</h2>'+starRows()+'<p>'+t('Each goal awards one star on victory. Your best total per stage is saved.','勝利時每達成一項得一星，每關保留最高星數。')+'</p>'+btn(t('Close','關閉'),'closeBox()','gold'))
}
function defeatCause(){
 const reason=g.defeatReason||'hero'
 const cause=reason==='timeout'?[t('Round limit reached','回合超時'),t(assaultRoundLimit+' rounds have ended without defeating the enemy hero.',assaultRoundLimit+' 回合已結束，尚未擊敗敵方英雄。')]:reason==='fatigue'?[t('Fatal fatigue damage','疲勞傷害致敗'),t('The deck was empty and fatigue damage reduced your hero HP to zero.','牌庫耗盡，疲勞傷害使我方英雄生命歸零。')]:[t('Hero defeated','英雄生命歸零'),t('Your hero has no remaining HP.','我方英雄生命已歸零。')]
 return '<div class="defeatCause" data-reason="'+reason+'"><strong>'+cause[0]+'</strong><p>'+cause[1]+'</p><small>'+t('Daily clears not consumed','本場不扣每日通關次數')+'</small></div>'
}
function defeatPanel(){
 const ids=roster.filter(i=>p.deck[i]>0&&grade(i)>=0&&grade(i)<5).sort((a,b)=>grade(a)-grade(b)||stats[a][0]-stats[b][0])
 const rows=ids.map(i=>{const q=grade(i),n=p.copies[i][q]||0;return '<li class="defeatUnit '+rankClass(i)+'"><div class="defeatPortrait">'+img(i)+'</div><div class="defeatUnitName"><strong>'+N(i)+'</strong><small>'+tr(ranks[q])+' → '+tr(ranks[q+1])+'</small></div><div class="defeatLevel"><small>'+t('Copies','持有素材')+'</small><b>'+n+' / 10</b></div></li>'}).join('')
 const list=ids.length?'<div class="defeatMaterials"><span>'+t('Fuse identical cards to unlock higher ranks and skills.','合成同名同品質卡牌，解鎖更高品質及技能。')+'</span></div><ul class="defeatRoster">'+rows+'</ul>':'<p class="defeatEmpty">'+t('Try a different deck or summon more cards.','嘗試調整牌組或召喚更多卡牌。')+'</p>'
 return '<section class="defeatReport" aria-label="'+t('Defeat report','戰敗戰報')+'"><header class="defeatHeader"><div class="defeatCrest" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M32 5 52 13V34Q50 47 32 58 14 47 12 34V13Z" fill="#4b2320" stroke="#d9b479" stroke-width="2"/><path d="m33 8-7 18 10 5-9 12 5 15" fill="none" stroke="#d1a773" stroke-width="2.2"/><path d="m15 20 8 9m18-6 8-9M19 42l7-6m13 7 8-6" stroke="#906b49" fill="none" stroke-width="1.7"/></svg></div><div><small>'+t('Stage ','關卡 ')+String(g.i+1).padStart(2,'0')+' · '+tr(stages[g.i])+'</small><h2>'+t('Defeat','戰敗')+'</h2>'+'</div><div class="defeatSeal"><small>'+t('Round','回合')+'</small><b>'+Math.min(battleRoundLimit(),g.round)+'</b></div></header>'+(g.test?'':reportQuota(g.i))+defeatCause()+(g.test?'<p class="defeatPractice">'+t('Practice · No rewards','練習戰 · 無獎勵')+'</p>':'')+'<div class="defeatHeading"><h3>'+t('Fusion recommendations','合成建議')+'</h3><span>'+ids.length+' '+t(ids.length===1?'card':'cards','種卡牌')+'</span></div>'+list+'<footer class="defeatActions">'+btn(t('Forge','鍛造'),'forge()','defeatForge')+battleActions(false)+'</footer></section>'
}
// The results screen is read-only; all upgrades stay in the Forge.
function strengthen(){modal(defeatPanel())}





async function end(){if((g.auto&&!g.autoBusy)||lock||g.discard)return;lock=true;select=-1;g.swapFirst=null;for(let e of [0,1]){let label=e?t('Enemy turn','敵方回合'):t('Advancing','我方推進');if(e){if(g.i===15&&g.round%2)for(let k of [8,17,26])if(!g.units.some(v=>v.e&&lane(v.k)===lane(k)))reinforce(0,k)
if(g.i>=3){enemyPlayTurn()}else{let budget=Math.min(max(),g.i<3?2:7),count=g.round%(g.i<3?2:4)===0?0:g.i>=4&&g.round%3===0?2:1
if(!g.i&&g.round!==1&&g.round<8)count=0;for(let j=0;j<count;j++){let choices=range(27).filter(k=>row(k)&&k%9===8&&!at(k));if(!choices.length)break;let target=choices.sort((a,b)=>g.units.filter(u=>!u.e&&lane(u.k)===lane(b)).length-g.units.filter(u=>!u.e&&lane(u.k)===lane(a)).length)[0];let targetId=({0:12,2:3,5:2,10:g.round%2?0:smith,12:g.round%2?1:2,20:4,22:g.round%2?3:lancer,32:g.round%2?6:4,35:g.round%2?smith:2})[g.i]
if(g.i===2||g.i%10===1)target=choices.at(-1)
 if(g.i>=40&&targetId==null)targetId=waveUnit(g.i,g.round,j)
if([5,12,32].includes(g.i)&&choices.includes(g.i===12?26:17))target=g.i===12?26:17
let i=[targetId??foes[g.i],foes[g.i],14,13,12].map(id=>activeEnemyCard(({12:35,13:58,14:48,15:51})[id]??id)).find(id=>stats[id][0]<=budget);if(i===undefined)break;budget-=stats[i][0];add(i,target,1,0,true);if(!g.i&&g.round===1){const recruit=at(target);recruit.a=1;recruit.h=recruit.full=1}if(i===smith&&!dotUnit(at(target))){let ally=g.units.find(x=>x.e&&x.k!==target);if(ally)ally.s+=2}}
}if(g.i>=40&&g.i%10===4&&g.round%2===0)g.units.filter(x=>x.e).forEach(x=>x.s++);if(g.i===9&&g.round%2===0){let f=g.units.filter(u=>u.e).sort((a,b)=>a.k%9-b.k%9)[0];if(f){f.s+=2;dialogue.boss(1)}}}
draw(label);await wait(300)
for(let u of g.units.filter(x=>x.e===e).sort((a,b)=>lane(a.k)-lane(b.k)||(e?1:-1)*(a.k-b.k))){
const actionOrigin=u.k;if(g.units.includes(u))rankActionStart(u);if(!g.units.includes(u)||u.ice||u.iced||u.frozen){u.frozen=Math.max(0,(+u.frozen||0)-1);finishSpellAction(u);continue}
let dir=e?-1:1,target=()=>dotRear(u)||g.units.filter(v=>v.e!==e&&lane(v.k)===lane(u.k)&&(v.k-u.k)*dir>0).sort((a,b)=>(a.k-b.k)*dir)[0],dist=()=>target()?Math.abs(target().k-u.k):e?u.k%9+1:9-u.k%9,old=actionOrigin
if(dotUnit(u)){const steps=dotRear(u)||u.dotNoAttack?0:dotAdvance(u,dist,target);if(dotLive(u))v31AfterMove(u,steps)}else for(let j=0;j<effectiveMove(u)+(u.i===3&&!target()?1:0)&&!u.root&&dist()>effectiveRange(u)&&!at(u.k+dir);j++){u.k+=dir;if(dotEnabled())v31Ember(u);if(!g.units.includes(u))break;if((g.i===25||g.i>=40&&g.i%10===5)&&u.k%9===4){hurt(u,1);if(!g.units.includes(u))break}}
if(!g.units.includes(u)){draw(label);continue}if(!dotUnit(u)){u.dotActualSteps=Math.abs(u.k-old);if(u.dotActualSteps)u.dotMovedRound=g.round}if(old!==u.k){await walk(old,u.k);rankMoved(u,Math.abs(u.k-old));draw(label)}
if(!u.dotNoAttack&&dist()<=effectiveRange(u)&&(u.i!==6||dotUnit(u)||old===u.k)&&(!dotHas(u,'B07')||!u.dotActualSteps&&old===u.k)&&dotCanStrike(u,target())){
 let v=target(),amount=effectiveAttack(u)+(Math.abs(u.k-old)>=2?((u.i===lancer&&!dotUnit(u)?2:0)+(g.i===30&&g.round%3===0?1:0)):0)
 const distance=dist();amount=rankAttackDamage(u,v,amount,dotUnit(u)?u.dotActualSteps:Math.abs(u.k-old),distance);if(u.i===lancer&&!dotUnit(u)&&Math.abs(u.k-old)>=2)showAbility(u,'base');if(!e)dialogue.soldier(u.i,1)
 dialogue.fx(u.i===6?2:effectiveRange(u)>1?1:0)
 await strike(u,v)
 if(v){
 const beforeHP=v.h,targetK=v.k;if(!dotUnit(u)&&u.i===5&&v.s){if(v.e)inc('shields');v.s=0;showAbility(u,'base')}
 const impact=hurt(v,amount,{kind:'normal',type:dotUnit(u)&&!u.summon?dotCards[u.i].type:'physical',source:u})
 if(v.counter&&amount&&g.units.includes(v))hurt(u,v.counter===true?2:v.counter,{kind:'extra',type:'physical',source:v})
 if(!dotUnit(u)&&(u.i===bolt||tribes[u.i]===5)){let rear=at(v.k+dir);if(rear&&rear.e!==u.e&&lane(rear.k)===lane(v.k)){hurt(rear,1);showAbility(u,'base')}}
 rankAfterHit(u,v,distance,beforeHP,targetK,impact);if(dotEnabled())dotAlliedHit(u,v)
 }else{heroHit(u,amount);if(dotUnit(u)&&amount>0)u.dotDamageRound=g.round}
 await wait(235);draw(label);if(g.hp[1-e]<=0)return result(!e)
}
if(!dotUnit(u)&&u.i===4){let f=g.units.find(v=>v!==u&&v.e===e&&v.h<v.full&&lane(v.k)===lane(u.k));if(f){f.h=Math.min(f.full,f.h+2);effect('k'+f.k,'+');showAbility(u,'base');await wait(170)}}rankAfterAction(u);finishSpellAction(u);draw(label)}}
bossTick();rankRoundEnd();if(g.v31Embers)g.v31Embers=g.v31Embers.filter(x=>x.until>g.round);if(g.v31Discount)g.v31Discount.forEach(d=>delete d[g.round]);g.report.kills=g.report.hitsNow=0;g.units.forEach(u=>{if(u.bonus){u.r--;u.bonus=false}if(!dotUnit(u)&&tribes[u.i]===4&&u.i>=16&&u.i!==smith)u.s++});if(g.round>=battleRoundLimit())return defend(g.i)?result(true):result(false,'timeout');g.round++;g.mana=max();g.shift=g.power=false;if(g.pile.length){drawCards(1)}else if((g.hp[0]-=++g.fat)<=0)return result(false,'fatigue');lock=false;draw()}

var rewardAudio=new Audio('victory.mp3')
rewardAudio.preload='auto'
function victoryCue(){
 if(muted||document.hidden||!p.on||p.sfx===0)return
 rewardAudio.currentTime=0
 rewardAudio.volume=Math.min(1,(p.sfx??80)/100)
 rewardAudio.play().catch(()=>sound(330,.6,880))
}
new MutationObserver(()=>{if(!document.querySelector('.merit .earned'))rewardAudio.pause()}).observe(app,{subtree:true,childList:true})

window.syncAudio=silent=>{
 if(silent){music.pause();ac?.suspend().catch(()=>{})}
 else if(ac&&p.on&&!$("prologue"))play()
}

// Fit the actual rendered text after fonts/viewport changes, not a character-count guess.
// The fixed game board remains stable and all effect text stays accessible.
function fitReadoutText(){
 const hint=$('hint');if(!hint)return
 for(const copy of hint.querySelectorAll('.spellEffectCopy')){
  copy.style.removeProperty('font-size')
  let base=parseFloat(getComputedStyle(copy).fontSize)||12
  const min=Math.min(base,Math.max(7.5,Math.min(11,base*.70)))
  let size=base
  while(copy.scrollHeight>copy.clientHeight+1&&size>min){
   size=Math.max(min,size-.5);copy.style.fontSize=size+'px'
  }
  const scroll=copy.scrollHeight>copy.clientHeight+1
  copy.classList.toggle('readoutScrollable',scroll)
  if(scroll){copy.tabIndex=0;copy.setAttribute('aria-label',t('Scroll to read full effect','捲動查看完整效果'))}
  else{copy.removeAttribute('tabindex');copy.removeAttribute('aria-label')}
 }
}
let fittedHint=null,readoutFrame=0
const scheduleReadoutFit=()=>{if(!readoutFrame)readoutFrame=requestAnimationFrame(()=>{readoutFrame=0;fitReadoutText()})}
const readoutResize=new ResizeObserver(scheduleReadoutFit)
const readoutChanges=new MutationObserver(scheduleReadoutFit)
new MutationObserver(()=>{
 const hint=$('hint')
 if(hint===fittedHint)return
 readoutResize.disconnect();readoutChanges.disconnect();fittedHint=hint
 if(hint){readoutResize.observe(hint);readoutChanges.observe(hint,{childList:true});scheduleReadoutFit()}
}).observe(app,{childList:true})
document.fonts?.ready.then(scheduleReadoutFit)
window.addEventListener('resize',scheduleReadoutFit,{passive:true})
