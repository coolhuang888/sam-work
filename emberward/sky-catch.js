// Skyfall Trials: a 60-second, local daily challenge. Prize cards are separate from caught cards.
const skyPoints=[5,10,20,40,70,100],skyWeights=[48,28,15,7,1.8,.2]
const skyPrizes=[{score:0,q:0,n:5},{score:140,q:1,n:3},{score:270,q:2,n:2},{score:440,q:3,n:1}]
const skyKey=key+'.skyfallDay'
let skyRun=null,skyFrame=0,skyMemory='',skySeq=0
function skyPrize(score){return skyPrizes.filter(r=>score>=r.score).at(-1)||skyPrizes[0]}
function skyRank(rng=Math.random){let v=rng()*100;for(let q=0;q<skyWeights.length;q++){v-=skyWeights[q];if(v<0)return q}return 5}
function skyCard(rng=Math.random){const ids=[...v31CardSet];return ids[Math.min(ids.length-1,Math.floor(rng()*ids.length))]}
function skyRecord(){let d='';try{d=localStorage.getItem(skyKey)||''}catch{}return [d,skyMemory].filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(s)).sort().at(-1)||''}
function skyAvailable(){return testActive()||skyRecord()<attemptDate()}
function skyReserve(){
 if(testActive())return true
 if(!skyAvailable())return false
 const day=attemptDate()
 // Consume at the beginning, so refresh/quit cannot reroll or duplicate the daily reward.
 try{localStorage.setItem(skyKey,day);if(localStorage.getItem(skyKey)!==day)return false}catch{return false}
 skyMemory=day;return true
}
function skyReceipts(profile=p){return Array.isArray(profile.skyReceipts)?profile.skyReceipts.filter(r=>r&&/^\d{4}-\d{2}-\d{2}$/.test(r.day)&&Array.isArray(r.cards)&&r.cards.length<=5&&r.cards.every(c=>v31CardSet.has(c.i)&&Number.isInteger(c.q)&&c.q>=0&&c.q<=3)):[]}
function mergeSkyReceipts(){
 let disk;try{disk=JSON.parse(localStorage.getItem(key))}catch{return}
 if(!disk||!!disk.testMode!==!!p.testMode||!p.copies)return
 const receipts=skyReceipts(),days=new Set(receipts.map(r=>r.day))
 for(const r of skyReceipts(disk))if(!days.has(r.day)){
  for(const c of r.cards){p.copies[c.i]??=[0,0,0,0,0,0];p.copies[c.i][c.q]=(Number(p.copies[c.i][c.q])||0)+1}
  receipts.push(r);days.add(r.day)
 }
 if(receipts.length)p.skyReceipts=receipts
}
function skyGrant(run){
 if(run.settled)return null
 run.settled=true
 if(!run.test){mergeSkyReceipts();if(skyReceipts().some(r=>r.day===run.day))return null}
 const prize=skyPrize(run.score),cards=Array.from({length:prize.n},()=>give(skyCard(),prize.q))
 if(!run.test)p.skyReceipts=[...skyReceipts(),{day:run.day,score:run.score,cards}]
 save();return {prize,cards}
}
function skyHomeButton(){
 const ready=skyAvailable()
 return '<button type="button" class="royalHomeButton skyHomeButton'+(ready?' ready':'')+'" onclick="skyIntro()"><span class="skySeal" aria-hidden="true">✦</span><span><strong>'+t('Skyfall Trials','天降英靈')+'</strong><small data-sky-status>'+ (testActive()?t('Unlimited','無限挑戰'):ready?t('Daily 1 / 1','今日 1 / 1'):t('Completed today','今日已挑戰'))+'</small></span><i aria-hidden="true"></i></button>'
}
function refreshSkyHome(){
 const b=app.querySelector?.('.skyHomeButton');if(!b)return
 const ready=skyAvailable();b.classList.toggle('ready',ready)
 b.querySelector('[data-sky-status]').textContent=testActive()?t('Unlimited','無限挑戰'):ready?t('Daily 1 / 1','今日 1 / 1'):t('Completed today','今日已挑戰')
}
function skyLadder(score=-1){
 return '<div class="skyLadder">'+skyPrizes.map((r,j)=>'<div class="skyTier q'+r.q+(score>=r.score?' reached':'')+(score>=0&&skyPrize(score)===r?' current':'')+'"><span class="skyGem">◆</span><div><strong>'+tr(ranks[r.q])+' ×'+r.n+'</strong><small>'+t('Random cards','隨機卡牌')+'</small></div><b>'+r.score+'<small> '+t('pts','分')+'</small></b></div>').join('')+'</div>'
}
function skyLegend(){return '<div class="skyLegend">'+skyPoints.map((n,q)=>'<span class="q'+q+'"><i>◆</i> '+tr(ranks[q])+' <b>+'+n+'</b></span>').join('')+'</div>'}
function skyIntro(){
 if(skyRun)return
 const ready=skyAvailable()
 modal('<section class="skyIntro"><header><div><small>'+t('ROYAL DAILY CHALLENGE','王室每日挑戰')+'</small><h2>✦ '+t('Skyfall Trials','天降英靈')+' ✦</h2></div>'+btn(t('Close','關閉'),'closeBox()')+'</header><div class="skyIntroBody"><div class="skyIntroArt"><div class="skyIntroCards">'+[0,1,2].map((j)=>'<div class="skySample q'+(j+1)+'">'+img(skyCard())+'<b>+'+skyPoints[j+1]+'</b></div>').join('')+'</div><div class="skyIntroCopy"><strong>'+t('60 seconds','60 秒限時挑戰')+'</strong><p>'+t('Move the collecting sigil left and right to catch falling cards. Higher quality earns more points.','左右拖曳移動收集法陣，接住從天而降的卡牌。品質越高，分數越高。')+'</p>'+skyLegend()+'</div></div><aside><h3>'+t('Score rewards','積分獎勵')+'</h3>'+skyLadder()+'<small class="skyNote">'+t('Only the highest reached tier is awarded. Falling cards are points, not direct loot.','僅領取達成的最高階獎勵；接取卡牌只計分，不直接入庫。')+'</small>'+btn(ready?t('Begin challenge','開始挑戰'):t('Come back tomorrow','明日再戰'),'startSkyCatch()','gold skyStart',!ready)+'<small class="skyNote">'+(testActive()?t('Test mode · Unlimited attempts','測試模式 · 無限挑戰'):t('One attempt daily · Starting uses the attempt. Resets at midnight.','每日一次 · 開始即消耗次數，午夜重置。'))+'</small></aside></div></section>')
}
function startSkyCatch(){
 if(skyRun)return
 const start=()=>{if(!skyReserve()){skyIntro();return}skyLaunch()}
 if(typeof navigator!=='undefined'&&navigator.locks?.request)return navigator.locks.request(skyKey,start)
 return start()
}
function skyLaunch(){
 closeBox();const start=performance.now()
 const run=skyRun={id:++skySeq,day:attemptDate(),test:testActive(),score:0,caught:0,missed:0,started:start,last:start,next:.55,items:[],x:.5,keys:new Set(),settled:false,lastSec:-1}
 app.innerHTML='<section id="skyCatch" class="skyCatch"><header class="skyHud"><div class="skyTitle"><small>'+t('DAILY CHALLENGE','每日挑戰')+'</small><h2>✦ '+t('Skyfall Trials','天降英靈')+'</h2></div><div class="skyTimer"><small>'+t('TIME LEFT','剩餘時間')+'</small><strong id="skyTime">60</strong><span>s</span><div><i id="skyTimeBar"></i></div></div><div class="skyScore"><small>'+t('SCORE','目前積分')+'</small><strong id="skyScore">0</strong></div>'+btn(t('Exit','離開'),'skyExitAsk()','skyExit')+'</header><div class="skyBody"><div class="skyField" id="skyField" role="application" tabindex="0" aria-label="'+t('Move left and right to catch cards','左右移動接取卡牌')+'"><div class="skyAtmos"></div><div class="skyTopGlow"></div><div class="skyFloor"></div><div class="skyCatchSigil" id="skyCatcher"><i></i><b>✦</b><span></span></div><div id="skyDrops" class="skyDrops"></div><div id="skyGuide" class="skyGuide">'+t('Drag / mouse · ← →','拖曳 / 滑鼠 · ← →')+'</div><div id="skyPop" class="skyPop" aria-live="off"></div></div><aside class="skySide"><h3>'+t('Score rewards','積分獎勵')+'</h3><div id="skyProgress">'+skyLadder(0)+'</div><div id="skyCatchStats" class="skyCatchStats">'+t('Caught','已接取')+' 0</div>'+skyLegend()+'</aside></div></section>'
 const field=$('skyField')
 run.height=field.clientHeight;run.width=field.clientWidth
 field.addEventListener('pointerdown',skyMove);field.addEventListener('pointermove',skyMove)
 field.addEventListener('pointerdown',e=>{try{field.setPointerCapture(e.pointerId)}catch{};field.focus({preventScroll:true})})
 window.addEventListener('keydown',skyKeyDown);window.addEventListener('keyup',skyKeyUp);window.addEventListener('resize',skyResize);document.addEventListener('visibilitychange',skyVisibility)
 field.focus({preventScroll:true});skyFrame=requestAnimationFrame(skyTick)
}
function skyMove(e){
 if(!skyRun)return
 const b=$('skyField').getBoundingClientRect(),rot=window.innerHeight>window.innerWidth
 skyRun.x=Math.max(.075,Math.min(.925,rot?(e.clientY-b.top)/b.height:(e.clientX-b.left)/b.width))
}
function skyVisibility(){if(!skyRun)return;for(const item of skyRun.items)item.el.remove();skyRun.items=[];skyRun.keys.clear();skyRun.next=(performance.now()-skyRun.started)/1000+.3}
function skyResize(){if(!skyRun||!$('skyField'))return;skyRun.height=$('skyField').clientHeight;skyRun.width=$('skyField').clientWidth;skyRun.renderX=null}
function skyKeyDown(e){if(skyRun&&['ArrowLeft','ArrowRight','a','d','A','D'].includes(e.key)){e.preventDefault();skyRun.keys.add(e.key.toLowerCase())}}
function skyKeyUp(e){skyRun?.keys.delete(e.key.toLowerCase())}
function skySpawn(run,at){
 const i=skyCard(),q=skyRank(),x=.075+Math.random()*.85,speed=.24+Math.random()*.045+at*.0007
 const el=document.createElement('div');el.className='skyDrop q'+q;el.innerHTML=img(i)+'<b>+'+skyPoints[q]+'</b>';el.style.left=(x*100)+'%'
 $('skyDrops').appendChild(el);run.items.push({i,q,x,speed,born:at,y:-.21,el})
}
function skyCaught(run,item){
 run.score+=skyPoints[item.q];run.caught++
 $('skyScore').textContent=run.score;$('skyCatchStats').textContent=t('Caught','已接取')+' '+run.caught
 if(run.tier!==skyPrize(run.score).q){run.tier=skyPrize(run.score).q;$('skyProgress').innerHTML=skyLadder(run.score)}
 const pop=$('skyPop');pop.className='skyPop q'+item.q;pop.textContent='+'+skyPoints[item.q];pop.style.left=run.x*100+'%';pop.classList.remove('show');void pop.offsetWidth;pop.classList.add('show')
 $('skyCatcher').classList.toggle('charged',item.q>=3)
 uiCue(item.q>=4?'flipRare':item.q>=2?'flipBright':'flip')
}
function skyTick(now){
 const run=skyRun;if(!run||!$('skyField')){skyCleanup();return}
 const elapsed=(now-run.started)/1000,dt=Math.min(.1,(now-run.last)/1000),skipped=document.hidden
 run.last=now
 if(elapsed>=60){skyFinish();return}
 const sec=Math.ceil(60-elapsed)
 if(sec!==run.lastSec){run.lastSec=sec;$('skyTime').textContent=sec;$('skyTimeBar').style.width=(100-elapsed/60*100)+'%';$('skyCatch').classList.toggle('urgent',sec<=10)}
 if(run.keys.has('arrowleft')||run.keys.has('a'))run.x-=dt*.74
 if(run.keys.has('arrowright')||run.keys.has('d'))run.x+=dt*.74
 run.x=Math.max(.075,Math.min(.925,run.x));if(run.renderX!==run.x){run.renderX=run.x;$('skyCatcher').style.transform='translate3d('+Math.round(run.x*run.width)+'px,0,0) translateX(-50%)'}
 if(skipped){for(const item of run.items)item.el.remove();run.items=[];run.next=elapsed+.3}
 if(!skipped&&elapsed>=run.next&&elapsed<57){skySpawn(run,elapsed);run.next=elapsed+(.98-elapsed*.0045)}
 const height=run.height
 for(let j=run.items.length-1;j>=0;j--){
  const item=run.items[j],y=-.20+(elapsed-item.born)*item.speed
  // A card is caught when its bottom enters the sigil's catch line; no collision after missing that line.
  if(item.y<.74&&y>=.74){if(Math.abs(item.x-run.x)<=.092){skyCaught(run,item);item.el.remove();run.items.splice(j,1);continue}else run.missed++}
  if(y>1.03){item.el.remove();run.items.splice(j,1);continue}
  item.y=y;item.el.style.transform='translate3d(-50%,'+Math.round(y*height)+'px,0)'
 }
 if(elapsed>4&&$('skyGuide'))$('skyGuide').remove()
 skyFrame=requestAnimationFrame(skyTick)
}
function skyCleanup(){
 if(skyFrame)cancelAnimationFrame(skyFrame);skyFrame=0
 if(typeof window!=='undefined'){window.removeEventListener('keydown',skyKeyDown);window.removeEventListener('keyup',skyKeyUp);window.removeEventListener('resize',skyResize);document.removeEventListener('visibilitychange',skyVisibility)}
 skyRun=null
}
function skyExitAsk(){if(!skyRun)return;modal('<h2>'+t('Leave the trial?','離開天降英靈？')+'</h2><p>'+t('The timer keeps running. Leaving forfeits this attempt and its reward.','倒數仍會繼續。離開將放棄本次挑戰及獎勵。')+'</p>'+btn(t('Continue','繼續挑戰'),'closeBox()')+btn(t('Leave','離開'),'skyAbandon()','gold'))}
function skyAbandon(){skyCleanup();home()}
function skyFinish(){
 const run=skyRun;if(!run)return
 skyCleanup();closeBox()
 const settle=()=>{
  const reward=skyGrant(run)
  home();if(!reward)return
  modal('<section class="skyResult"><header><small>'+t('TRIAL COMPLETE','挑戰完成')+'</small><h2>✦ '+t('Skyfall rewards','天降英靈獎勵')+' ✦</h2></header><div class="skyResultScore"><div><small>'+t('FINAL SCORE','最終積分')+'</small><strong>'+run.score+'</strong></div><div><small>'+t('CARDS CAUGHT','接取卡牌')+'</small><strong>'+run.caught+'</strong></div><div class="q'+reward.prize.q+'"><small>'+t('REWARD','獎勵')+'</small><strong>◆ '+tr(ranks[reward.prize.q])+' ×'+reward.prize.n+'</strong></div></div><div class="skyLoot">'+reward.cards.map(c=>'<div class="skyLootCard q'+c.q+'">'+img(c.i)+'<strong>'+N(c.i)+'</strong><small>'+tr(ranks[c.q])+'</small></div>').join('')+'</div><footer>'+btn(t('Home','返回首頁'),'closeBox()')+(testActive()?btn(t('Play again','再次挑戰'),'startSkyCatch()','gold'):'')+'</footer></section>')
  uiCue(reward.prize.q>=3?'flipRare':'flipBright')
 }
 if(typeof navigator!=='undefined'&&navigator.locks?.request)navigator.locks.request(skyKey,settle);else settle()
}
