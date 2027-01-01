// Royal provisions: independent daily milestones. Cards and receipts are saved together.
const loginRanks=[0,0,1,0,1,1,2,0,1,1,2,1,2,3,1,1,2,2,1,2,3,2,2,3,2,3,4,5]
const playRewards=[{min:5,q:0},{min:15,q:1},{min:30,q:2},{min:60,q:3}]
const rewardTimeKey=()=>key+'.royalTime'+(testActive()?'.test':'')
let rewardLastTick=Date.now(),rewardVisible=!document.hidden,rewardPanel='',rewardResult=null
let rewardClockMode=rewardTimeKey(),royalPreviewDay=28
// Stable, published rotation: no RNG or reroll on refresh. Use existing active card IDs.
function royalOrder(offset=0){
 const ids=[...v31CardSet].sort((a,b)=>a-b),n=ids.length
 // Fixed seeded order, independent of active inventory, language and time.
 const weight=i=>Math.imul((i+1)^0x3ac71,0x45d9f3b)>>>0
 ids.sort((a,b)=>weight(a)-weight(b)||a-b)
 return ids.map((_,j)=>ids[((offset%n+n)%n+j)%n])
}
function loginRewardPlan(cycle=loginStatus().cycle){
 const claims=rewardReceipts().filter(r=>r.kind==='login').sort((a,b)=>a.day.localeCompare(b.day)).slice((cycle-1)*28,cycle*28)
 const used=new Set(claims.map(r=>r.i))
 const available=royalOrder((cycle-1)*28).filter(i=>!used.has(i))
 return loginRanks.map((q,j)=>claims[j]?{i:claims[j].i,q:claims[j].q,claimed:true}:{i:available[j-claims.length],q,claimed:false})
}
function playRewardPlan(day=attemptDate()){
 // Use the local calendar date, not the wall-clock hour, so midnight is the only rollover.
 const ordinal=Math.floor(Date.parse(day+'T00:00:00Z')/86400000)
 const order=royalOrder(37+ordinal*4)
 const claimed=rewardReceipts().filter(r=>r.kind==='play'&&r.day===day)
 const result=playRewards.map((x,j)=>{
  const receipt=claimed.find(r=>r.step===j)
  return {...x,i:receipt?receipt.i:order[j],q:receipt?receipt.q:x.q,claimed:!!receipt}
 })
 // Older saves may have randomly received a card assigned to a later slot.
 const used=new Set(claimed.map(r=>r.i)),conflicts=[]
 for(const r of result)if(!r.claimed){if(used.has(r.i))conflicts.push(r);else used.add(r.i)}
 for(const r of conflicts){r.i=order.slice(4).find(i=>!used.has(i));used.add(r.i)}
 return result
}
function inspectRoyalDay(day){
 if(!Number.isInteger(day)||day<1||day>28)return
 royalPreviewDay=day;showRoyalRewards('login',true)
}

function rewardReceipts(profile=p){return Array.isArray(profile.royalRewards)?profile.royalRewards.filter(r=>r&&typeof r.id==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.day)&&Number.isInteger(r.i)&&v31CardSet.has(r.i)&&Number.isInteger(r.q)&&r.q>=0&&r.q<6):[]}
function rewardReadProfile(){try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
function mergeRewardReceipts(){
 const disk=rewardReadProfile()
 if(!disk||!!disk.testMode!==!!p.testMode||!p.copies)return
 const receipts=rewardReceipts(),seen=new Set(receipts.map(r=>r.id))
 for(const r of rewardReceipts(disk))if(!seen.has(r.id)){
  p.copies[r.i]??=[0,0,0,0,0,0];p.copies[r.i][r.q]=(Number(p.copies[r.i][r.q])||0)+1
  receipts.push(r);seen.add(r.id)
 }
 if(receipts.length)p.royalRewards=receipts
}
function rewardTimeState(day=attemptDate()){
 let raw=null;try{raw=JSON.parse(localStorage.getItem(rewardTimeKey()))}catch{}
 const last=rewardReceipts().reduce((d,r)=>r.day>d?r.day:d,day)
 const valid=raw&&/^\d{4}-\d{2}-\d{2}$/.test(raw.day)&&Array.isArray(raw.slots)
 const latest=valid&&raw.day>last?raw.day:last
 const slots=valid&&raw.day===latest?[...new Set(raw.slots.filter(Number.isSafeInteger))].slice(0,720):[]
 return {day:latest,slots}
}
function rewardElapsed(){return Math.min(3600,rewardTimeState().slots.length*5)}
function tickRewardTime(now=Date.now()){
 const mode=rewardTimeKey(),previous=rewardLastTick;rewardLastTick=now
 if(rewardClockMode!==mode){rewardClockMode=mode;return}
 if(!rewardVisible||document.hidden||now-previous<4000||now-previous>15000)return
 const day=attemptDate(new Date(now)),state=rewardTimeState(day)
 if(state.day!==day||state.slots.length>=720)return
 // Count visible time only, deduplicate wall-clock slots across open tabs.
 const seen=new Set(state.slots),end=Math.floor(now/5000)
 const n=Math.min(2,Math.floor((now-previous+1000)/5000))
 for(let j=0;j<n&&seen.size<720;j++){
  const slot=end-j
  if(attemptDate(new Date(slot*5000))===day)seen.add(slot)
 }
 if(seen.size!==state.slots.length)try{localStorage.setItem(mode,JSON.stringify({day,slots:[...seen]}))}catch{}
}
function loginStatus(){
 const day=attemptDate(),receipts=rewardReceipts().filter(r=>r.kind==='login')
 const last=receipts.reduce((d,r)=>r.day>d?r.day:d,'')
 const count=receipts.length,done=count%28,locked=rewardTimeState(day).day!==day
 const claimed=last===day
 return {day,cycle:Math.floor(Math.max(0,count-(claimed?1:0))/28)+1,done:claimed&&done===0?28:done,next:done+1,ready:!locked&&last<day,claimed}
}
function playStatus(){
 const day=attemptDate(),state=rewardTimeState(day),seconds=state.day===day?rewardElapsed():0
 const claimed=new Set(rewardReceipts().filter(r=>r.kind==='play'&&r.day===day).map(r=>r.step))
 return {day,seconds,claimed,ready:state.day===day?playRewards.filter((r,j)=>seconds>=r.min*60&&!claimed.has(j)).length:0}
}
function claimRoyal(kind,step){
 if(typeof navigator!=='undefined'&&navigator.locks?.request)return navigator.locks.request(key+'.royalClaim',()=>commitRoyalClaim(kind,step))
 return commitRoyalClaim(kind,step)
}
function commitRoyalClaim(kind,step){
 if(!$('main')||!['login','play'].includes(kind))return
 mergeRewardReceipts()
 const a=loginStatus(),b=playStatus()
 if(kind==='login'&&!a.ready)return showRoyalRewards(kind)
 if(kind==='play'&&(!Number.isInteger(step)||!playRewards[step]||b.claimed.has(step)||b.seconds<playRewards[step].min*60||rewardTimeState().day!==b.day))return showRoyalRewards(kind)
 const day=kind==='login'?a.day:b.day,chosen=kind==='login'?loginRewardPlan(a.cycle)[a.next-1]:playRewardPlan(b.day)[step],q=chosen.q
 const id=kind==='login'?'login:'+day:'play:'+day+':'+step
 if(rewardReceipts().some(r=>r.id===id))return showRoyalRewards(kind)
 const result=give(chosen.i,q)
 if(kind==='login')royalPreviewDay=a.next
 const receipt={id,kind,day,step:kind==='login'?a.next:step,...result}
 p.royalRewards=[...rewardReceipts(),receipt];save()
 rewardResult=receipt;showRoyalRewards(kind,true);refreshRoyalHome()
 if(typeof uiCue==='function')uiCue(q>=4?'flipRare':q>=2?'flipBright':'flip')
}
const rewardSymbol=(kind)=>'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">'+(kind==='login'?'<path d="M5 10h22v18H5zM3 6h26v6H3zM16 6v22M16 6C6 7 7-4 16 6c9-10 10 1 0 0Z"/><path d="M8 16h5m6 0h5"/>':'<path d="M7 3h18M7 29h18M9 3v6l7 7-7 7v6m14-26v6l-7 7 7 7v6M11 25l5-5 5 5z"/><path d="M13 8h6"/>')+'</svg>'
function royalHomeMarkup(){
 const a=loginStatus(),b=playStatus()
 return '<nav class="royalHomeRewards" aria-label="'+t('Daily rewards','每日獎勵')+'">'+[['login',t('28-day gifts','28天簽到'),a.claimed?t('Claimed today','今日已領取'):t('Day ','第 ')+a.next+t(' / 28',' / 28 天'),a.ready],['play',t('Playtime gifts','在線獎勵'),Math.floor(b.seconds/60)+' / 60 '+t('min','分鐘'),b.ready]].map(([kind,label,sub,ready])=>'<button type="button" data-royal-kind="'+kind+'" class="royalHomeButton'+(ready?' ready':'')+'" onclick="showRoyalRewards(\''+kind+'\')">'+rewardSymbol(kind)+'<span><strong>'+label+'</strong><small>'+sub+'</small></span><i aria-hidden="true"></i></button>').join('')+(typeof skyHomeButton==='function'?skyHomeButton():'')+'</nav>'
}
function refreshRoyalHome(){
 if(typeof refreshSkyHome==='function')refreshSkyHome()
 const nav=app.querySelector?.('.royalHomeRewards');if(!nav)return
 const a=loginStatus(),b=playStatus()
 for(const [kind,ready,sub] of [['login',a.ready,a.claimed?t('Claimed today','今日已領取'):t('Day ','第 ')+a.next+t(' / 28',' / 28 天')],['play',b.ready,Math.floor(b.seconds/60)+' / 60 '+t('min','分鐘')]]){
  const button=nav.querySelector('[data-royal-kind="'+kind+'"]');if(!button)continue
  button.classList.toggle('ready',!!ready);button.querySelector('small').textContent=sub
 }
}
function rewardReceiptCard(r){
 return '<div class="royalReceipt q'+r.q+'">'+img(r.i)+'<div><small>'+t('Card received','已獲得卡牌')+'</small><strong>'+N(r.i)+'</strong><b>'+tr(ranks[r.q])+' · ×1</b></div></div>'
}
function loginRewardContent(){
 const a=loginStatus(),plan=loginRewardPlan(a.cycle),r=rewardResult?.kind==='login'?rewardResult:null
 const cells=plan.map(({i,q,claimed},j)=>{
  const day=j+1,active=a.ready&&a.next===day
  return '<button type="button" data-reward-day="'+day+'" data-card-id="'+i+'" aria-pressed="'+(royalPreviewDay===day)+'" title="'+N(i)+' · '+tr(ranks[q])+'" class="royalDay q'+q+(claimed?' claimed':active?' current':'')+(day%7===0?' milestone':'')+'" onclick="inspectRoyalDay('+day+')"><small>'+t('Day ','第 ')+day+t('',' 天')+'</small><span class="royalDayArt">'+img(i)+(claimed?'<i aria-label="'+t('Claimed','已領取')+'">✓</i>':'')+'</span><strong>'+N(i)+'</strong><span class="royalCardRank">'+tr(ranks[q])+'</span></button>'
 }).join('')
 const preview=plan[royalPreviewDay-1],next=plan[a.next-1]
 return '<div class="royalLoginBody"><div class="royalCalendar">'+cells+'</div><aside class="royalRewardFocus"><small>'+t('Day ','第 ')+royalPreviewDay+t(' reward',' 天獎勵')+'</small><div class="royalFinalCard q'+preview.q+'">'+img(preview.i)+'<span>◆ '+tr(ranks[preview.q])+'</span></div><strong>'+N(preview.i)+'</strong><small>'+t('Cycle ','第 ')+a.cycle+t(' · 28 specified cards',' 輪 · 28 張指定卡牌')+'</small>'+(r?'<p class="royalReceived">'+t('Received: ','已領取：')+N(r.i)+'</p>':'<p>'+t('Miss a day? Your progress is kept.','漏簽不會重置累計進度。')+'</p>')+(a.ready?'<small class="royalToday">'+t('Today: ','今日獎勵：')+N(next.i)+'</small>':'')+btn(a.ready?t('Claim day ','領取第 ')+a.next+t(' reward',' 天獎勵'):t('Claimed today','今日已領取'),"claimRoyal('login')",'royalClaim',!a.ready)+'</aside></div>'
}
function playRewardContent(){
 const s=playStatus(),mm=Math.floor(s.seconds/60),ss=s.seconds%60
 return '<div class="royalOnline"><div class="royalClock"><span>'+rewardSymbol('play')+'</span><div><small>'+t('Today’s playtime','今日累計在線')+'</small><strong id="royalClockText">'+String(mm).padStart(2,'0')+':'+String(ss).padStart(2,'0')+' <em>/ 60:00</em></strong></div></div><div class="royalTimeTrack"><i id="royalTimeFill" style="width:'+s.seconds/36+'%"></i></div><div class="royalMilestones">'+playRewardPlan(s.day).map((x,j)=>'<article class="royalTimeGift q'+x.q+'" data-reward-step="'+j+'" data-card-id="'+x.i+'"><strong>'+x.min+' '+t('min','分鐘')+'</strong><div class="royalTimeArt">'+img(x.i)+'</div><div class="royalTimeIdentity"><strong>'+N(x.i)+'</strong><b>◆ '+tr(ranks[x.q])+' ×1</b></div>'+btn(s.claimed.has(j)?t('Claimed','已領取'):s.seconds>=x.min*60?t('Claim','領取'):t('Locked','未達成'),"claimRoyal('play',"+j+")",'royalClaim',s.claimed.has(j)||s.seconds<x.min*60)+'</article>').join('')+'</div><footer class="royalTimeFoot"><small>'+t('New cards each day · Visible playtime only · Resets at local midnight.','指定卡每日更換 · 僅計前景遊玩時間 · 每日 00:00 重置。')+'</small>'+(rewardResult?.kind==='play'?rewardReceiptCard(rewardResult):'')+'</footer></div>'
}
function showRoyalRewards(kind,keep=false){
 if(!$('main'))return
 if(!keep){rewardResult=null;if(kind==="login")royalPreviewDay=28}
 rewardPanel=kind;mergeRewardReceipts();if(rewardResult&&rewardResult.day!==attemptDate())rewardResult=null
 modal('<section class="royalRewards" data-day="'+attemptDate()+'" role="dialog" aria-modal="true" aria-label="'+t('Royal rewards','王室恩賞')+'"><header><div><small>'+t('Royal provisions','王室恩賞')+'</small><h2>'+ (kind==='login'?t('28-day login gifts','28天登入獎勵'):t('Daily playtime gifts','每日在線獎勵'))+'</h2></div><nav>'+btn(t('Login','登入簽到'),"showRoyalRewards('login')",kind==='login'?'selected':'')+btn(t('Playtime','在線獎勵'),"showRoyalRewards('play')",kind==='play'?'selected':'')+'</nav>'+btn(t('Close','關閉'),'closeBox()','royalClose')+'</header>'+(kind==='login'?loginRewardContent():playRewardContent())+'</section>')
}
function refreshRoyalTime(){
 refreshRoyalHome()
 const panel=$('box')?.querySelector?.('.royalRewards');if(panel&&panel.dataset.day!==attemptDate()){showRoyalRewards(rewardPanel);return}
 const clock=$('royalClockText');if(!clock)return
 const s=playStatus(),m=Math.floor(s.seconds/60)
 clock.innerHTML=String(m).padStart(2,'0')+':'+String(s.seconds%60).padStart(2,'0')+' <em>/ 60:00</em>'
 const fill=$('royalTimeFill');if(fill)fill.style.width=s.seconds/36+'%'
 for(const el of app.querySelectorAll('.royalTimeGift')){
  const j=Number(el.dataset.rewardStep),b=el.querySelector('button'),claimed=s.claimed.has(j)
  b.disabled=claimed||s.seconds<playRewards[j].min*60;b.textContent=claimed?t('Claimed','已領取'):b.disabled?t('Locked','未達成'):t('Claim','領取')
 }
}
if(typeof setInterval==='function')setInterval(()=>{tickRewardTime();refreshRoyalTime()},5000)
if(document.addEventListener)document.addEventListener('visibilitychange',()=>{rewardVisible=!document.hidden;rewardLastTick=Date.now();if(rewardVisible)refreshRoyalTime()})
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('storage',e=>{if(e.key===key){mergeRewardReceipts();refreshRoyalTime();if($('box')?.querySelector?.('.royalRewards')&&rewardPanel==='login')showRoyalRewards('login',true)}else if(e.key===rewardTimeKey())refreshRoyalTime()})
