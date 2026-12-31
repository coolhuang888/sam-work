// Supreme Forge — exact physical copies, with the same saved-deck protection as normal fusion.
let supremeState={q:0,n:3,materials:[],target:null,query:''}
const supremeFree=(i,q)=>Math.max(0,actualStock(i,q)-reservedRank(i,q))
const supremePool=materials=>roster.filter(i=>!materials.includes(i))
function supremeAllowed(q,materials,target,n=3){
 if(!Number.isInteger(q)||q<0||q>=ranks.length||![3,5].includes(n)||!Array.isArray(materials)||materials.length!==n||materials.some(i=>!roster.includes(i)))return false
 const pool=supremePool(materials)
 if(n===3?target!==null||!pool.length:!pool.includes(target))return false
 return [...new Set(materials)].every(i=>materials.filter(x=>x===i).length<=supremeFree(i,q))
}
function supremeForge(q=forgeRank){
 if(typeof forgeCinemaSession!=='undefined'&&forgeCinemaSession)return
 if(typeof dialogue!=='undefined')dialogue.prepareForge()
 closeBox();supremeState={q:Number.isInteger(q)&&q>=0&&q<6?q:0,n:3,materials:[],target:null,query:''}
 renderSupreme()
}
function supremeRank(q){if(!Number.isInteger(q)||q<0||q>=6||forgeCinemaSession)return;supremeState={q,n:supremeState.n,materials:[],target:null,query:''};renderSupreme()}
function supremeMode(n){
 if(forgeCinemaSession||![3,5].includes(n)||supremeState.n===n)return
 supremeState.n=n;supremeState.materials=supremeState.materials.slice(0,n);supremeState.target=null;renderSupreme()
}
function supremeSelect(i){
 const s=supremeState
 if(forgeCinemaSession||s.materials.length>=s.n||!roster.includes(i)||s.materials.filter(x=>x===i).length>=supremeFree(i,s.q))return
 s.materials.push(i);if(s.target===i)s.target=null;renderSupreme()
}
function supremeRemove(j){if(forgeCinemaSession||!Number.isInteger(j)||j<0||j>=supremeState.materials.length)return;supremeState.materials.splice(j,1);renderSupreme()}
function supremeTarget(i){if(forgeCinemaSession||supremeState.n!==5||!roster.includes(i)||supremeState.materials.includes(i))return;supremeState.target=i;renderSupreme()}
function supremeSearch(value){supremeState.query=String(value).slice(0,40);const el=$('supremeChoices');if(el){el.innerHTML=supremeChoices();el.scrollTop=0}}
function supremeChoices(){
 const {q,n,materials,query}=supremeState,match=i=>N(i).toLowerCase().includes(query.toLowerCase())
 const cards=roster.filter(i=>actualStock(i,q)>0&&match(i)).map(i=>{
  const remaining=supremeFree(i,q)-materials.filter(x=>x===i).length
  return '<button type="button" class="supremeChoice q'+q+'" onclick="supremeSelect('+i+')" '+(remaining<=0||materials.length===n?'disabled':'')+'>'+img(i)+'<div><strong>'+N(i)+'</strong><small>'+t('Available','可用')+' '+Math.max(0,remaining)+' / '+actualStock(i,q)+'</small></div><b aria-hidden="true">+</b></button>'
 }).join('')
 return cards||'<p class="supremeEmpty">'+t('No matching cards at this rank.','此品質沒有符合條件的卡牌。')+'</p>'
}
function supremeCard(i,q,extra=''){return '<div class="supremeCard q'+q+'">'+img(i)+'<strong>'+N(i)+'</strong><small>'+tr(ranks[q])+'</small>'+extra+'</div>'}
function renderSupreme(){
 const {q,n,materials,target,query}=supremeState,old=$('supremeChoices')?.scrollTop||0
 const rankTabs=ranks.map((r,j)=>'<button type="button" class="q'+j+'" aria-pressed="'+(j===q)+'" onclick="supremeRank('+j+')">◆ '+tr(r)+'</button>').join('')
 const slots=range(n).map(j=>materials[j]===undefined?'<div class="supremeSlot empty"><i>◇</i><small>'+t('Material','素材')+' '+(j+1)+'</small></div>':'<button type="button" class="supremeSlot q'+q+'" onclick="supremeRemove('+j+')" aria-label="'+t('Remove ','移除 ')+N(materials[j])+'">'+supremeCard(materials[j],q,'<b class="supremeRemove">−</b>')+'</button>').join('')
 const options=supremePool(materials).map(i=>'<option value="'+i+'" '+(target===i?'selected':'')+'>'+N(i)+'</option>').join('')
 const mystery='<div class="supremeSlot empty supremeMystery q'+q+'"><i>?</i><small>'+t('Random card','隨機卡牌')+'</small><small>'+tr(ranks[q])+'</small></div>'
 const dest=n===3?mystery:target===null?'<div class="supremeSlot empty"><i>✧</i><small>'+t('Choose a reward','選擇產出卡牌')+'</small></div>':supremeCard(target,q)
 app.innerHTML='<section class="forgeScreen supremeScreen mode'+n+'"><header>'+btn(t('Royal Forge','王室鍛造'),'forge()','roundel')+'<h2>'+t('Supreme Forge','至尊鍛造')+'</h2><div class="forgeFunds">◈ '+p.gold+'</div></header><div class="supremeRanks" aria-label="'+t('Quality','品質')+'">'+rankTabs+'</div><div class="supremeLayout"><aside class="supremeCollection"><h3>'+t('Select materials','選擇素材卡牌')+' <b>'+materials.length+' / '+n+'</b></h3><input id="supremeSearch" type="search" maxlength="40" placeholder="'+t('Search card name','搜尋卡名')+'" aria-label="'+t('Search material cards','搜尋素材卡')+'" oninput="supremeSearch(this.value)"><div id="supremeChoices">'+supremeChoices()+'</div></aside><main class="supremeAltar"><div class="supremeModes" role="group" aria-label="'+t('Forge mode','鍛造模式')+'">'+[3,5].map(count=>'<button type="button" aria-pressed="'+(count===n)+'" onclick="supremeMode('+count+')"><b>'+count+' ◆</b> '+(count===3?t('Random','隨機兌換'):t('Choose','指定兌換'))+'</button>').join('')+'</div><p class="supremeRule">'+(n===3?t('Trade 3 cards for one random different card of the same rank.','消耗 3 張同品質卡牌，隨機獲得一張其他同品質卡牌。'):t('Trade 5 cards for one different card of your choice at the same rank.','消耗 5 張同品質卡牌，指定獲得一張其他同品質卡牌。'))+' '+t('Deck-reserved copies are protected.','牌組內的卡牌不可消耗。')+'</p><div class="supremeRitual"><div class="supremeInputs">'+slots+'</div><div class="supremeSigil" aria-hidden="true"><i></i><b>✦</b></div><div class="supremeOutput">'+dest+'</div></div>'+(n===5?'<label class="supremeTargetLabel">'+t('Reward card','指定產出卡牌')+'<select id="supremeTarget" onchange="if(this.value!==&quot;&quot;)supremeTarget(Number(this.value))"><option value="" '+(target===null?'selected':'')+' disabled>'+t('Choose a different card','請選擇其他卡牌')+'</option>'+options+'</select></label>':'')+'<div class="supremeActions"><strong>'+t('Success chance','成功率')+' <b>100%</b></strong>'+btn(t('Supreme forge','至尊鍛造'),'confirmSupreme()','gold',!supremeAllowed(q,materials,target,n))+'</div></main></div></section>'
 if($('supremeSearch'))$('supremeSearch').value=query
 if($('supremeChoices'))$('supremeChoices').scrollTop=old
}
function confirmSupreme(){
 const {q,n,materials,target}=supremeState
 if(forgeCinemaSession||!supremeAllowed(q,materials,target,n))return
 modal('<section class="forgeConfirmDialog supremeConfirm"><header><div class="forgeConfirmCrest">✦</div><h2>'+t('Confirm supreme forge','確認至尊鍛造')+'</h2><p>'+t(n+' materials will be permanently consumed.','將永久消耗以下 '+n+' 張素材卡。')+'</p></header><div class="supremeConfirmCards count'+n+'">'+materials.map(i=>supremeCard(i,q)).join('')+'<span>➜</span>'+(n===3?'<div class="supremeCard supremeMystery q'+q+'"><i>?</i><strong>'+t('Random','隨機卡牌')+'</strong><small>'+tr(ranks[q])+'</small></div>':supremeCard(target,q))+'</div><footer>'+btn(t('Cancel','取消'),'closeBox()','roundel')+btn(t('Exchange · 100%','確定兌換 · 100%'),'commitSupreme()','gold')+'</footer></section>')
}
function commitSupreme(){
 if(forgeCinemaSession)return false
 const {q,n,materials,target}=supremeState
 if(!supremeAllowed(q,materials,target,n))return false
 const consumed=materials.slice(),pool=supremePool(consumed),reward=n===3?pool[Math.floor(Math.random()*pool.length)]:target
 for(const id of consumed)p.copies[id][q]--
 give(reward,q);save()
 closeBox();supremeState={q,n:supremeState.n,materials:[],target:null,query:''};renderSupreme()
 playForgeAnimation(reward,{win:true,q,n,supreme:true,materials:consumed})
 return true
}

// Auto battle is match-scoped, never stored in the profile and never unlocked by test mode alone.
const autoBattleUnlocked=()=>!!g&&!g.test&&!g.finished&&p.stars[g.i]===3
function autoBattleControl(){
 if(!autoBattleUnlocked())return ''
 return '<button type="button" class="autoBattleSwitch '+(g.auto?'active':'')+'" role="switch" aria-checked="'+!!g.auto+'" aria-label="'+t('Auto battle','自動戰鬥')+'" onclick="toggleAutoBattle()">'+t('AUTO','自動')+' <b>'+(g.auto?t('ON','開'):t('OFF','關'))+'</b></button>'
}
function toggleAutoBattle(){
 if(!autoBattleUnlocked())return
 g.auto=!g.auto
 const control=document.querySelector('.autoBattleSwitch');if(control)control.outerHTML=autoBattleControl()
 if(!lock){select=-1;g.swapFirst=null;draw()}
 scheduleAutoBattle()
}
let autoBattleTimer=null
function scheduleAutoBattle(){
 if(!g?.auto||!autoBattleUnlocked()||g.autoBusy||autoBattleTimer!==null||document.hidden||lock||$('box'))return
 const battle=g
 autoBattleTimer=setTimeout(()=>{autoBattleTimer=null;if(g!==battle){scheduleAutoBattle();return}void stepAutoBattle(battle).catch(err=>{console.error('Auto battle stopped',err);if(g===battle){g.auto=false;if(!lock)draw()}})},220)
}
function autoBattleActive(battle){return g===battle&&battle.auto&&autoBattleUnlocked()&&!lock&&!$('box')&&!document.hidden&&!!$('arena')&&!$('arena').inert}
function autoTargetScore(i,k,q=0){
 const u=at(k),allies=g.units.filter(v=>!v.e&&lane(v.k)===lane(k)),foes=g.units.filter(v=>v.e&&lane(v.k)===lane(k))
 const pressure=foes.reduce((n,v)=>n+v.a*(1+(8-v.k%9)*.12),0)
 if(i===-2){
  const h=g.hero
  if(h===3)return g.hand.length<4?8:1
  if(h===10)return 8+pressure*.2
  if(h===7)return foes.length?foes.length*4-u.h*.45: -20
  if(h===2||h===6)return Math.max(0,u.full-u.h)*2+(u.root||u.frozen||u.burn?4:0)
  if(u.e)return 5+u.a*.55+(u.h<=commandNumbers(h)[0]?5:0)+pressure*.1
  return 4+u.a*.4+(pressure?3:0)-u.s*.4
 }
 if(troop(i))return 5+q*1.5+atk(i,q)*.55+life(i,q)*.25+Math.min(5,pressure*.38)-allies.length*1.25+(k%9)*.25+(allies.length&&stats[i][4]>1?2:0)
 const scope=spellDefs[i]?.[0],targets=spellTargets(i,k,0)
 if(scope==='draw')return g.hand.length<4?8:0
 if(scope==='hero')return (g.heroMax[0]-g.hp[0])*1.1
 return 3+q+targets.reduce((n,v)=>n+(v.e?2+v.a*.5:Math.max(0,v.full-v.h)*.5+(pressure>0?1.5:0)),0)
}
function autoChoice(){
 const candidates=[]
 for(let j=-2;j<g.hand.length;j++){
  if(j===-1)continue
  const i=j===-2?-2:g.hand[j],cost=j===-2?commanderMana:dotEnabled()?v31Afford(i):stats[i]?.[0],q=j===-2?0:handRank(j)
  if(!Number.isFinite(cost)||cost>g.mana)continue
  const tiles=range(27).filter(k=>legal(k,j)).map(k=>({j,k,cost,score:autoTargetScore(i,k,q)})).sort((a,b)=>b.score-a.score||a.k-b.k)
  if(tiles.length&&tiles[0].score>=0)candidates.push(tiles[0])
 }
 // Prefer a combination which can spend the most mana, then tactical utility.
 let best=null
 for(const c of candidates){
  const reachable=new Set([0])
  for(const d of candidates)if(d!==c)for(const v of [...reachable])if(v+d.cost<=g.mana-c.cost)reachable.add(v+d.cost)
  const spend=c.cost+Math.max(...reachable)
  const score=spend*100+c.score+c.cost*.15
  if(!best||score>best.score)best={...c,score}
 }
 return best
}
async function stepAutoBattle(battle){
 if(!autoBattleActive(battle))return
 battle.autoBusy=true
 try{
  if(battle.discard){
   const index=battle.hand.map((i,j)=>({j,score:handRank(j)*4+(troop(i)?2:0)-stats[i][0]*.25})).sort((a,b)=>a.score-b.score)[0]?.j
   if(index===undefined)battle.discard=false;else choose(index)
  }else{
   const c=autoChoice()
   if(c){select=c.j;await tile(c.k);if(g.swapFirst&&g.hand[select]===124){const k=range(27).find(k=>legal(k,select));if(k!==undefined)await tile(k);else{g.swapFirst=null;select=-1}}}
   else await end()
  }
 }finally{battle.autoBusy=false;if(g===battle)scheduleAutoBattle()}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleAutoBattle()})
