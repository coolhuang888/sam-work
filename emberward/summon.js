const ranks=split('Common/普通|Fine/精良|Rare/稀有|Epic/史詩|Legendary/傳說|Mythic/神話')
const chances=[50,30,15,4,.9,.1]
// Campaign-only drop distribution. Anchor weights are in tenths of a percent.
const lootBands=[[0,1000,0,0,0],[4,1000,0,0,0],[19,760,240,0,0],[39,520,340,140,0],[59,380,350,220,50],[79,260,340,270,130],[99,150,300,300,250]]
function dropOdds(i){
 i=Math.max(0,Math.min(99,Math.floor(i)||0))
 const k=lootBands.findIndex(b=>b[0]>=i),b=lootBands[k],a=lootBands[Math.max(0,k-1)]
 const t=b[0]===a[0]?0:(i-a[0])/(b[0]-a[0])
 const high=[2,3,4].map(j=>Math.round(a[j]+(b[j]-a[j])*t))
 return [(1000-high.reduce((x,y)=>x+y,0))/10,...high.map(n=>n/10),0,0]
}
function chooseRank(weights){
 let roll=Math.floor(Math.random()*1000)
 for(let j=0;j<6;j++){roll-=Math.round(weights[j]*10);if(roll<0)return j}
 return 0
}
function initCollection(){
 if(!p.copies){
  p.copies={}
  for(const i of roster){p.copies[i]=[Math.max(Number(!gate[i]||gate[i]<=p.stars.length),Math.min(3,p.deck[i]||0)),0,0,0,0,0]}
 }
 for(const i of roster)p.copies[i]??=testActive()?[1,0,0,0,0,0]:range(6).map(()=>0)
 reconcileDecks();save()
}
function grade(i){return p.copies[i]?.findLastIndex(n=>n>0)??-1}
function rankClass(i,q=grade(i)){return ' q'+q+' '}
function actualStock(i,q){return Math.max(0,Math.floor(Number(p.copies?.[i]?.[q])||0))}
function totalStock(i){return range(6).reduce((n,q)=>n+actualStock(i,q),0)}
function deckLimit(i){return Math.min(3,totalStock(i))}
function blankRanks(){return range(p.deck.length).map(()=>range(6).map(()=>0))}
function rankCount(a,i,q){return Math.max(0,Math.floor(Number(a?.[i]?.[q])||0))}
function rankCounts(a){return range(p.deck.length).map(i=>range(6).reduce((n,q)=>n+rankCount(a,i,q),0))}
function normalizeDeckRanks(a,matrix,repair=false){
 const result=blankRanks()
 for(const i of roster){
  let left=Math.min(3,Math.max(0,Math.floor(Number(a?.[i])||0)))
  for(let q=5;q>=0;q--){
   const n=Math.min(left,actualStock(i,q),matrix?rankCount(matrix,i,q):left)
   result[i][q]=n;left-=n
  }
  // Migrate the original name-only deck, or replace a missing copy with real stock.
  if(repair&&left)for(let q=5;q>=0&&left;q--){const n=Math.min(left,actualStock(i,q)-result[i][q]);result[i][q]+=n;left-=n}
 }
 if(repair){
  let counts=rankCounts(result),total=counts.reduce((a,b)=>a+b,0)
  const sorted=roster.slice().sort((a,b)=>Number(troop(b))-Number(troop(a))||grade(b)-grade(a)||stats[a][0]-stats[b][0]||a-b)
  for(const i of sorted)for(let q=5;q>=0&&total<30&&counts[i]<3;q--){
   const n=Math.min(30-total,3-counts[i],actualStock(i,q)-result[i][q])
   if(n>0){result[i][q]+=n;counts[i]+=n;total+=n}
  }
 }
 return result
}
function reconcileDecks(){
 const slot=p.slot??0
 const old=Array.isArray(p.deckRanks)?p.deckRanks:null
 const fresh=normalizeDeckRanks(p.deck,old,!old)
 p.deckRanks=fresh;p.deck=rankCounts(fresh)
 p.builds??=[];p.buildRanks??=[]
 for(let k=0;k<3;k++)if(k!==slot&&Array.isArray(p.builds[k])){
  const r=normalizeDeckRanks(p.builds[k],p.buildRanks[k],!p.buildRanks[k])
  p.buildRanks[k]=r;p.builds[k]=rankCounts(r)
 }
 p.buildRanks[slot]=copy(fresh);p.builds[slot]=p.deck.slice()
}
function reservedRank(i,q){return Math.max(rankCount(p.deckRanks,i,q),...range(3).map(k=>rankCount(p.buildRanks?.[k],i,q)))}
function handRank(j){return Number.isInteger(g.handRanks?.[j])?g.handRanks[j]:Math.max(0,grade(g.hand[j]))}
function discardHand(j){g.hand.splice(j,1);g.handRanks?.splice(j,1)}
function physicalPile(){
 const m=normalizeDeckRanks(p.deck,p.deckRanks,!p.deckRanks)
 return roster.flatMap(i=>range(6).flatMap(q=>Array(rankCount(m,i,q)).fill(null).map(()=>({i,q}))))
}
function give(i,q){if(!v31CardSet.has(i))throw Error("Inactive card ID "+i);p.copies[i]??=[0,0,0,0,0,0];p.copies[i][q]++;return {i,q}}
function randomCard(weights){
 return give(roster[Math.floor(Math.random()*roster.length)],chooseRank(weights))
}
// Separate summon-only pity counters. First two positions preserve existing red/gold saves.
const pityLimits=[100,1000,20],pityRanks=[4,5,3]
function pityCounts(){
 const raw=Array.isArray(p.pity)?p.pity:[0,0,0]
 return pityLimits.map((limit,k)=>Math.max(0,Math.min(limit-1,Math.floor(Number(raw[k])||0))))
}
function pityRank(counts,natural){
 const deadlines=pityLimits.map((limit,k)=>limit-counts[k])
 // One card per draw. Pick the natural result if all remaining exact-rank
 // deadlines can still be met; otherwise advance a guaranteed rank early.
 const feasible=q=>deadlines.filter((d,k)=>pityRanks[k]!==q).sort((a,b)=>a-b).every((d,k)=>d>=k+2)
 if(feasible(natural))return natural
 // Earliest deadline first; break ties with the lower rank so the higher
 // rank is preserved at its scheduled deadline when possible.
 const order=[0,1,2].sort((a,b)=>deadlines[a]-deadlines[b]||pityRanks[a]-pityRanks[b])
 const next=order.find(k=>feasible(pityRanks[k]))
 if(next!==undefined)return pityRanks[next]
 // Recover gracefully from old or externally edited saves with simultaneous
 // already-due deadlines: award the highest due rank first.
 const due=order.filter(k=>deadlines[k]===1)
 return due.length?Math.max(...due.map(k=>pityRanks[k])):pityRanks[order[0]]
}
function drawSummon(){
 const counts=pityCounts(),q=pityRank(counts,chooseRank(chances))
 p.pity=counts.map((count,k)=>q===pityRanks[k]?0:Math.min(pityLimits[k]-1,count+1))
 return give(roster[Math.floor(Math.random()*roster.length)],q)
}
function pityDisplay(){
 const counts=pityCounts()
 return '<div class="pityBoard">'+[2,0,1].map(k=>{
  const q=pityRanks[k],total=pityLimits[k],left=total-counts[k],rank=tr(ranks[q])
  return '<div class="pityRow q'+q+'"><div><i aria-hidden="true">◆</i><span>'+t('Guaranteed <b>'+rank+'</b> within <strong>'+left+'</strong> '+(left===1?'draw':'draws'),'再抽 <strong>'+left+'</strong> 抽必出 <b>'+rank+'</b>')+'</span></div></div>'
 }).join('')+'</div>'
}
function campaignDrop(i,first){
 // Preserve progression unlock cards inside the 1–3 drop allowance.
 const unlocked=first?roster.filter(id=>gate[id]===i+1):[]
 const count=Math.min(3,Math.max(1+Math.floor(Math.random()*3),unlocked.length))
 const loot=unlocked.slice(0,count).map(id=>give(id,chooseRank(dropOdds(i))))
 while(loot.length<count)loot.push(randomCard(dropOdds(i)))
 return loot
}
const fusionOdds=[0,0,2.5,6,12,20,32,47,65,82,100]
function fusionAllowed(i,q,n){
 if(!Number.isInteger(q)||q<0||q>=ranks.length-1||!Number.isInteger(n)||n<2||n>10||!(p.copies[i]?.[q]>=n))return false
 return actualStock(i,q)-n>=reservedRank(i,q)
}
function merge(i,q,n=2,roll=Math.random){
 if(typeof forgeCinemaSession!=='undefined'&&forgeCinemaSession)return
 if(!fusionAllowed(i,q,n))return
 const win=n===10||roll()*100<fusionOdds[n]
 p.copies[i][q]-=n;if(win)give(i,q+1);save()
 forge(i,win?q+1:q,2,{win,q,n})
}
function fusion(i,q=grade(i)){forge(i,q)}
function bonusText(i){
 let q=Math.max(0,grade(i))
 return troop(i)?t('Rank bonus','品階加成')+' · '+t('Attack +','攻擊 +')+rankAttackBonus(q,i)+' · '+t('Health +','生命 +')+rankHealthBonus(q,i):spellDescription(i,q)
}
function revealArt(i){
 if(newCardArt(i))return img(i)
 const source=art[i]??i
 // Four spell tiles contain a thin strip from the next atlas row at the bottom.
 // The original spell art occupies the first 284px; crop only the unwanted spill.
 if(source>=8&&source<=11)return '<svg role="img" aria-label="'+N(i)+'" viewBox="0 0 320 284" class="prizeSpellArt" style="filter:hue-rotate('+tint(i)+'deg)" xmlns="http://www.w3.org/2000/svg"><svg width="320" height="284" overflow="hidden"><image href="c'+source+'.webp" width="320" height="320"/></svg></svg>'
 return img(i)
}
function reveal({i,q},j,interactive=false){
 const behavior=interactive?' role="button" tabindex="0" aria-label="'+N(i)+' · '+tr(ranks[q])+' · '+t('View card details','查看卡牌詳情')+'" onclick="manage('+i+','+q+',true)" onkeydown="if(event.key===&quot;Enter&quot;||event.key===&quot; &quot;){event.preventDefault();this.click()}"':''
 return '<article class="prizeCard q'+q+(interactive?' inspectablePrize':'')+'" style="--slot:'+j+'"'+behavior+'><div class="prizeArt">'+revealArt(i)+(troop(i)?'<span class="prizeLineage">'+lineageCrest(i)+'</span>':'')+'</div><strong>'+N(i)+'</strong><small>'+tr(ranks[q])+'</small></article>'
}
// The conjurer is a separate alpha sprite; only the character and arcane effects animate.
function summonRitual(){
 const motes=Array.from({length:typeof matchMedia==="function"&&matchMedia("(pointer:coarse)").matches?4:16},(_,j)=>{
  const left=18+(j*37%65),top=22+(j*13%63),size=.22+(j%4)*.07
  return '<i class="ritualMote" style="--px:'+left+'%;--py:'+top+'%;--sz:'+size+'cqh;--drift:'+((j%5)-2)*1.8+'cqh;--delay:-'+(j*.43)+'s;--life:'+(3.7+j%4*.64)+'s"></i>'
 }).join('')
 return '<div class="summonRitual" aria-hidden="true"><div class="ritualAura"></div><div class="ritualSeal"><i></i><b></b></div><div class="ritualGround"></div><div class="ritualMage"><img src="summoner-mage.webp" alt=""></div><div class="ritualMotes">'+motes+'</div><div class="ritualMagic"></div></div>'
}
// One local-calendar free summon per profile/device. The independent ledger
// survives test-mode resets and stale tabs, like the daily-clear ledger.
const freeSummonKey=key+'.freeSummonDay'
let freeSummonMemory=''
function lastFreeSummonDay(){
 let disk='',profile=''
 try{disk=localStorage.getItem(freeSummonKey);profile=JSON.parse(localStorage.getItem(key))?.freeSummonDay}catch{}
 return [disk,profile,p.freeSummonDay,freeSummonMemory].filter(s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)).sort().at(-1)||''
}
function freeSummonAvailable(){return lastFreeSummonDay()<attemptDate()}
function markFreeSummon(day){
 freeSummonMemory=day;p.freeSummonDay=day
 try{localStorage.setItem(freeSummonKey,day)}catch{}
}
function freeSummonButton(){
 const available=freeSummonAvailable()
 return btn('<span>'+ (available?t('Daily free draw','每日免費一抽'):t('Claimed today','今日已領取'))+'</span><small>'+t('Resets at 00:00','00:00 重置')+'</small>','summon(1,true)','crestbtn dailyFreeDraw',!available)
}
function refreshFreeSummon(){
 const button=document.querySelector?.('.summonActions .dailyFreeDraw')
 if(button&&button.disabled===freeSummonAvailable())button.outerHTML=freeSummonButton()
}
if(typeof window!=='undefined'&&window.addEventListener){
 window.addEventListener('storage',e=>{if(e.key===freeSummonKey||e.key===key)refreshFreeSummon()})
 window.addEventListener('focus',refreshFreeSummon)
 if(typeof setInterval==='function')setInterval(refreshFreeSummon,30000)
}
let codexSummonReturn={results:null,stable:false}
function summonPage(results=null,stable=false){
 codexSummonReturn={results,stable}
 cancelReveal()
 if(typeof dialogue!=='undefined')dialogue.prepareSummon()
 const rates=ranks.map((r,q)=>'<div class="rateBadge q'+q+'">'+starJewel(q)+'<small>'+tr(r)+'</small><strong>'+chances[q]+'<span>%</span></strong></div>').join('')
 app.innerHTML='<section class="summon'+(stable?' stableResult':'')+'"><header>'+ '<nav class="summonHeaderNav">'+btn(t('Home','首頁'),'home()','roundel')+btn(t('Codex','圖鑑'),'summonCardCodex()','roundel')+'</nav><h2>'+t('Hall of Echoes','英靈召喚')+'</h2><b>◈ '+p.gold+'</b></header>'+
 (results?'<div class="summonResults">'+btn(t('Rates','機率'),'summonPage()','roundel summonRates')+'<div class="rewards '+(results.length===1?'solo':'')+'">'+results.map((card,j)=>reveal(card,j,true)).join('')+'</div>'+pityDisplay()+'</div>':
 '<div class="portal">'+summonRitual()+'<h3>'+t('Awaken the echoes of the fallen.','以吾之名，喚醒沉睡的英靈。')+'</h3><div class="rates">'+rates+'</div>'+pityDisplay()+'</div>')+
 '<footer class="summonActions"><nav class="summonShortcuts" aria-label="'+t('Card shortcuts','卡牌捷徑')+'">'+btn(t('Deck','牌組'),results?'deck(0,p.recent[0].i)':'deck()','roundel')+btn(t('Forge','鍛造'),'forge()','roundel')+'</nav>'+freeSummonButton()+btn(t('Draw 1','單抽')+' · ◈50','summon(1)','crestbtn',p.gold<50)+btn(t('Draw 10','十連抽')+' · ◈450 <small>−10%</small>','summon(10)','crestbtn',p.gold<450)+'</footer></section>'
}
// Commit the draw once, then show an automatic, resumable-in-order cinematic.
let revealSession=null
const revealTimes={ritual:3600,deal:1060,flip:360,rareFlip:520,gap:45,red:4800,gold:6000}
function cancelReveal(){
 if(revealSession?.timer)clearTimeout(revealSession.timer)
 if(revealSession&&typeof dialogue!=='undefined')dialogue.stopSummon()
 revealSession=null
}
function revealLater(session,fn,ms){
 clearTimeout(session.timer)
 session.timer=setTimeout(()=>{if(revealSession===session)fn()},ms)
}
function cardBack(){return '<span class="cardBack" aria-hidden="true"></span>'}
function summonShell(session,phase,body){
 app.innerHTML='<section class="summon revealHall phase-'+phase+'" data-reveal-phase="'+phase+'"><header>'+btn(t('Home','首頁'),'finishReveal(true)','roundel')+'<h2>'+t('Hall of Echoes','英靈召喚')+'</h2><b>◈ '+p.gold+'</b></header>'+body+'<footer class="revealControls">'+btn(t('Skip animation','略過動畫'),'finishReveal()','roundel skipReveal')+'</footer>'+'</section>'
}
function ritualTone(results){
 return results.some(card=>card.q===5)?'mythic':results.some(card=>card.q===4)?'legendary':'standard'
}
function ritualBurst(session){
 session.phase='ritual'
 const tone=ritualTone(session.results)
 const glyphs=Array.from({length:16},(_,j)=>'<i style="--arc:'+(j*22.5)+'deg">'+['✧','◇','✦','·'][j%4]+'</i>').join('')
 const particles=Array.from({length:typeof matchMedia==="function"&&matchMedia("(pointer:coarse)").matches?21:42},(_,j)=>'<i style="--arc:'+(j*137.508%360)+'deg;--reach:'+(24+j%7*6)+'cqh;--delay:'+(j%9*.095)+'s;--dot:'+(2+j%4)+'px"></i>').join('')
 summonShell(session,'ritual','<div class="drawRitual ritual-'+tone+'" aria-hidden="true"><div class="drawVortex"></div><div class="drawLightPillar"></div><div class="drawCircle outer"></div><div class="drawCircle inner"></div><div class="drawRunes">'+glyphs+'</div><div class="drawGeometry"><i></i><i></i><i></i></div><div class="drawMage"><img src="summoner-mage.webp" alt=""></div><div class="drawGround"></div><div class="drawCore"><span>✦</span></div><div class="drawParticles">'+particles+'</div><div class="drawRing"></div><div class="drawBloom"></div></div>')
 if(typeof dialogue!=='undefined'){dialogue.prepareSummon();dialogue.summonRitual(session)}
 revealLater(session,()=>showBacks(session),revealTimes.ritual)
}
const flightDirections=[[-64,-52,-28],[-30,-70,17],[2,-72,-19],[32,-67,21],[64,-52,32],[-64,52,31],[-32,70,-23],[2,72,19],[32,67,-22],[64,52,-35]]
function flightStyle(j,n){
 const [x,y,a]=n===1?[48,58,-25]:flightDirections[j]
 return '--order:'+j+';--fly-x:'+x+'cqw;--fly-y:'+y+'cqh;--fly-angle:'+a+'deg'
}
function showBacks(session,turning=false,specialMarkup=''){
 session.phase=specialMarkup?'special':turning?'flipping':'backs'
 const single=session.results.length===1?'solo singleBack':''
 const backs='<div class="summonResults"><div class="rewards drawBacks '+single+(turning?' turning':'')+'">'+session.results.map((card,j)=>{
  const opened=j<session.revealed
  return '<div id="drawSlot'+j+'" class="dealtBack q'+card.q+(card.q>=4?' charged':'')+(opened?' is-open':'')+'" style="'+flightStyle(j,session.results.length)+'"><div class="gridFlip"><div class="gridReverse">'+cardBack()+'</div>'+(turning?'<div class="gridFront">'+reveal(card,j)+'</div>':'')+'</div></div>'
 }).join('')+'</div>'+pityDisplay().replace('class="pityBoard"','class="pityBoard unrevealed" aria-hidden="true"')+'</div>'
 summonShell(session,specialMarkup?'special':turning?'flip':'backs',backs+specialMarkup)
 if(!turning)revealLater(session,()=>flipGrid(session),revealTimes.deal)
}
function flipGrid(session){
 if(revealSession!==session)return
 showBacks(session,true)
 revealLater(session,()=>revealNext(session),100)
}
function revealNext(session){
 if(revealSession!==session||session.phase!=='flipping')return
 const j=session.revealed
 if(j>=session.results.length){finishReveal();return}
 const card=session.results[j],el=$('drawSlot'+j)
 el?.classList?.add('is-turning')
 // Land the impact when the front of this card appears, not at flip start.
 revealLater(session,()=>{
  session.revealed=j+1
  el?.classList?.add('is-open')
  el?.classList?.remove('is-turning')
  if(typeof dialogue!=='undefined')dialogue.summonFlip(card.q,session)
  if(card.q>=4){showSpecial(session,j);return}
  revealLater(session,()=>revealNext(session),revealTimes.gap)
 },card.q>=4?revealTimes.rareFlip:revealTimes.flip)
}
function openDraw(){const s=revealSession;if(s?.phase==='backs')flipGrid(s)}
function showSpecial(session,j){
 if(revealSession!==session)return
 const card=session.results[j],{q}=card
 session.phase='special';session.index=j
 const gold=q===5,count=typeof emberLite==='function'&&emberLite()?(gold?32:20):(gold?58:36)
 const sparks=Array.from({length:count},(_,k)=>'<i class="rareSpark" style="--a:'+(k*360/count)+'deg;--travel:'+((gold?42:30)+(k%5)*5)+'cqh;--delay:'+(k%7)*.055+'s"></i>').join('')
 const majesty=gold?'<div class="goldBeams"></div><div class="goldSeal"><i></i><i></i><i></i></div><div class="goldWave"></div><div class="goldWave second"></div><div class="mythicCrown">✦</div>':'<div class="redWave"></div><div class="crimsonBeams"></div>'
 showBacks(session,true,'<div class="rareShow revealedRare q'+q+'" role="region" aria-label="'+tr(ranks[q])+'"><div class="rareAura"></div><div class="rareRays"></div>'+majesty+'<div class="rareSparks">'+sparks+'</div><div class="rareFlash"></div><div class="rareTitle"><span>'+tr(ranks[q])+'</span><small>'+(j+1)+' / '+session.results.length+'</small></div><div class="rarePerspective"><div class="rareTurn alreadyRevealed"><div class="rareFront">'+reveal(card,0)+'</div></div></div></div>')
 if(typeof dialogue!=='undefined')dialogue.summonImpact(q,session,j)
 revealLater(session,()=>advanceReveal(),gold?revealTimes.gold:revealTimes.red)
}
function advanceReveal(){
 const session=revealSession
 if(!session||session.phase!=='special')return
 session.revealed=session.index+1
 if(typeof dialogue!=='undefined')dialogue.stopSummon()
 flipGrid(session)
}
function finishReveal(homeInstead=false){
 const session=revealSession
 if(!session)return
 const results=session.results
 cancelReveal()
 if(homeInstead){home();return}
 summonPage(results,true)
}
function summon(n,free=false){
 if(revealSession||![1,10].includes(n)||!document.querySelector('.summon'))return
 if(free&&(n!==1||!freeSummonAvailable())){refreshFreeSummon();return}
 const cost=free?0:n===10?450:50
 if(!free&&p.gold<cost)return
 p.gold-=cost;p.recent=range(n).map(()=>drawSummon())
 if(free)markFreeSummon(attemptDate())
 save()
 revealSession={results:p.recent.slice(),phase:'ritual',timer:null,revealed:0,index:-1}
 ritualBurst(revealSession)
}
initCollection()
home()
function starJewel(q){
 const wings=['M16 19L9 15l4 7','M16 20Q3 20 5 9Q15 11 16 20','M16 20L3 9l6 15 7 2M12 14L9 6','M17 19L2 6l4 12 9 6M4 13l11 8M9 23l6 4','M17 20L2 4l4 15 10 5M10 12L9 4l8 10M4 12l11 9M8 24l8 5','M17 18L1 3l3 12 12 11M3 10l12 11M6 18l9 7M9 24l8 6M11 11L9 2l9 10']
 return '<svg class="starJewel" viewBox="0 0 44 34" aria-hidden="true"><g fill="none" stroke="#e2bb76" stroke-width="1.15" stroke-linejoin="round"><path d="'+wings[q]+'"/><path transform="translate(44 0) scale(-1 1)" d="'+wings[q]+'"/></g><path fill="currentColor" stroke="#ffebaf" d="M22 1L32 15 22 32 12 15Z"/><path fill="#fff" opacity=".69" d="M22 2L13 15H19Z"/><path fill="#100718" opacity=".5" d="M22 2L31 15 22 31 26 15Z M13 15H19L22 31Z"/><path fill="#fff" opacity=".45" d="M19 15L22 7 25 15 22 23Z"/></svg>'
}
