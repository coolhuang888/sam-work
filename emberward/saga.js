const split=s=>s.split('|'), races=split('Human/人類|Elf/精靈|Orc/獸人|Undead/亡靈|Dwarf/矮人|Dragon/巨龍|Demon/惡魔|Angel/天使'), tribes=[],art=[], roster=[],spell=i=>i>=8&&i<=11||i>=104, troop=i=>i>=0&&i<8||i>=16&&i<104
const families=split('Oath/誓約|Grove/翠林|Fang/獠牙|Ash/灰燼|Iron/黑鐵|Ember/龍焰|Dusk/暮影|Dawn/晨曦'), roles=split('Guard/衛士|Pike/槍手|Bow/弓手|Rider/騎兵|Seer/先知|Axe/斧手|Siege/砲手|Wing/飛翼|Smith/工匠|Bolt/弩手|Lance/槍騎|Saint/聖者')
const traits=split('Deploy: +2 shield/入場加 2 盾|Range +1/射程加 1|Move +1/移動加 1|Revive once with 1 HP/復生一次，剩 1 血|Gain 1 shield each turn/每輪加 1 盾|Splash 1 behind target/濺射後方 1 傷|Ally death: +1 attack/友軍陣亡加 1 攻|Deploy: heal allies 1/入場全軍回 1 血')
const bases=stats.slice(0,8).concat([[3,2,4,1,1],[4,3,5,1,2],[5,4,7,2,1],[7,5,9,2,2]])
const lineages=[0,0,1,2,0,4,4,1]
let nextId=16
for(let r=0;r<8;r++)for(let j=0;j<12;j++){
 const basic=lineages[j]===r,i=basic?j:nextId++
 roster.push(i);tribes[i]=r;art[i]=[0,1,2,3,4,5,6,7,1,2,3,4][j]
 if(basic)continue
 names[i]=[0,1].map(l=>families[r].split('/')[l]+(l?'':' ')+roles[j].split('/')[l]).join('/')
 stats[i]=bases[j].slice();skills[i]=traits[r]
 if(r===1)stats[i][4]++
 if(r===2)stats[i][3]++
}
function code(r,j){return roster[r*12+j]}
const envoy=code(1,3),smith=code(4,8),bolt=code(1,9),lancer=code(0,10),angel=code(7,11)
for(const [id,n,s,v] of [[envoy,'Courier/精靈信使','Deploy: draw 1 card/入場抽一張牌',[2,1,3,2,1]],[smith,'Runesmith/符文工匠','Shield front ally +2/前排友軍加 2 盾'],[bolt,'Soulbow/穿魂弩手','Pierce 1 behind/穿透後方 1 傷'],[lancer,'Gryphon/獅鷲槍騎','Move 2: attack +2/移動兩格攻擊加 2'],[angel,'Seraph/白翼天使','Heal allies 2/全軍回 2 血']]){
 names[id]=n;skills[id]=s;if(v)stats[id]=v
}
const magic=split('Repel/震退|Meteor/隕火|Codex/秘典|Mend/治療|Rally/集結|Frost/霜凍|Spark/火花|Aegis/神盾|Sunder/碎盾|Sprint/疾行|Volley/箭雨|Focus/專注|Bless/祝福|Flood/洪流|Silence/沉默|Tonic/靈藥|Vortex/漩渦|Doom/末日|Chill/冰箭|Beacon/烽火')
const texts=split('Push 2 tiles/推後 2 格|Lane damage 3/全路 3 傷|Draw 2/抽 2 張|Heal 5/治療 5|All allies attack +1/全軍攻擊加 1|Freeze one turn/凍結一輪|Deal 2/造成 2 傷|Shield +6/加 6 盾|Strip shield and deal 2/破盾並造成 2 傷|Move +1/移動加 1|All enemies take 2/全敵 2 傷|Range +1/射程加 1|Heal all allies 3/全軍回 3 血|Push entire lane/整路擊退 1 格|Attack −2/攻擊減 2|Hero heals 3/英雄回 3 血|Root all enemies/全敵定身|Deal 8/造成 8 傷|Deal 2 and root/定身並造成 2 傷|Lane shield +3/全路加 3 盾')
magic.forEach((n,j)=>{const i=104+j;names[i]=n;skills[i]=texts[j];stats[i]=[[2,4,3,2,5,2,1,3,2,1,5,2,3,2,2,3,4,6,2,3][j]];art[i]=[10,9,8,8,8,10,9,8,9,8,11,8,8,10,10,8,10,9,10,8][j]})
roster.push(8,9,10,11,...range(20).map(j=>104+j))
const story=new Map([[envoy,3],[104,6],[smith,11],[105,16],[bolt,21],[106,26],[lancer,31],[angel,33]])
let gate={}
roster.filter(i=>i>15&&!story.has(i)).forEach((i,j)=>gate[i]=1+j)
story.forEach((n,id)=>gate[id]=n)
const heroes=split('Ryn/芮恩|Fey/斐|Mor/墨爾|Sura/蘇拉|Auden/奧登|Lina/琳娜|Asha/艾莎|Nyx/尼克斯|Vera/維拉|Kael/凱爾|Roan/羅安|Eve/伊芙')
const powers=split('Ward/聖盾|Shot/狙擊|Mend/治療|Cycle/換牌|Riposte/反擊|Trap/陷阱|Cleanse/淨化|Offer/獻祭|Rush/衝鋒|Pierce/穿透|Revive/復生|Ice/冰封')
const info=split('Shield an ally +3/友軍加 3 盾|Deal 2 to an enemy/對敵兵造成 2 傷|Heal an ally 4/治療友軍 4|Draw one then discard one/抽一張再棄一張|Ally counters for 2/友軍受擊反擊 2 傷|Root and deal 1/定身並造成 1 傷|Cleanse and heal 2/淨化並回 2 血|Sacrifice ally · lane damage 4/犧牲友軍，該路敵兵受 4 傷|Move +1 and attack +1/移動與攻擊各加 1|Hit target and next foe for 2/穿透兩名敵人各 2 傷|Return last casualty with 2 HP/復活最後陣亡士兵至 2 血|Freeze one turn/凍結一輪')
const commanderDetail=split('Grant a selected ally 3 shield./指定友軍，獲得 3 點護盾。|Deal 2 damage to a selected enemy./指定敵兵，造成 2 點傷害。|Restore 4 HP to a selected ally./指定友軍，恢復 4 點生命。|Draw 1 card, then discard 1 card./抽一張牌，再棄一張手牌。|Selected ally counterattacks for 2 when hit./指定友軍，受擊時反擊 2 點傷害。|Root a selected enemy and deal 1 damage./指定敵兵，定身並造成 1 點傷害。|Remove root, freeze and burn from an ally; restore 2 HP./解除指定友軍定身、冰封和燃燒，恢復 2 點生命。|Sacrifice an ally; deal 4 to each enemy in its lane./犧牲一名友軍，同路敵兵各受 4 點傷害。|Grant an ally +1 move and +1 attack./指定友軍，移動與攻擊各加 1。|Deal 2 to an enemy and the next enemy behind it./指定敵兵及同路後方最近敵兵，各受 2 點傷害。|Revive the last fallen ally on a deployment tile with 2 HP./在己方部署格復活最後陣亡友軍，生命為 2 點。|Freeze one enemy for its next action./指定敵兵，凍結一次行動。')
const commanderMana=5,commanderCooldown=5
const commandRemaining=()=>Math.max(0,(g.commandReadyRound||0)-(g.round||1))
const commandCanCast=()=>!!g&&!g.finished&&!g.power&&!commandRemaining()&&g.mana>=commanderMana
const commandTerms=()=>t('Mana '+commanderMana+' · CD '+commanderCooldown+' rounds','法力 '+commanderMana+' · 冷卻 '+commanderCooldown+' 回合')
const campaign=split('Borderlands/邊境|Belfry/鐘樓|Mistvale/霧墓|Citadel/王都|Dragon Roost/龍巢|Rift/裂谷|Iron Peak/鐵峰|Icefield/冰原|Sky Gate/天門|Crownfall/熔冠深淵')
const bosses=split('Orc Warlord/獸人督軍|Bell Golem/鐘樓魔像|Grave Lord/亡靈領主|Ash King/灰燼之王|Broodmother/焰翼龍母|Blood Duke/血契公爵|Rune Titan/符文泰坦|Frost Queen/霜鏡女王|Fallen Seraph/墮落熾天使|Crownsmith/鑄冠者')
const lore=split('Front orc gains 2 shield on even rounds/偶數輪敵前排加 2 盾|Every third round: cannon fire hits a lane for 3/每三回合砲擊一路 3 傷|Below 15 HP: flank reinforcements/低於 15 血兩翼增援|24 HP: armor · 12 HP: lane fire/24 血加盾，12 血啟動火焰|Even rounds: adjacent allies take 2/偶數輪相鄰友軍受 2 傷|Every third round: sacrifice to heal 3/每三輪獻祭回血 3|Odd: physical resist · even: spell resist/奇數輪物防，偶數輪魔防|Destroy ice crystals to thaw allies/擊破冰晶解凍友軍|Kill both healers together or they return/同輪擊殺兩名醫士，否則復生|Hit all 3 lanes to break immunity/三路各命中一次解除無敵')
const areas=split('Gate/隘口|Raid/奇襲|Fork/岔道|Rescue/救援|Keep/堡壘|Pass/山道|Seal/封印|Siege/守城|Vanguard/前鋒')
const bossHP=[20,26,28,36,40,42,44,46,48,50],chap=i=>Math.floor(i/10),isBoss=i=>i%10===9,defend=i=>i%10===7||i===22
for(let i=10;i<100;i++){
 let c=chap(i),s=i%10
 stages[i]=s===9?bosses[c]:[0,1].map(l=>campaign[c].split('/')[l]+(l?'':' ')+areas[s].split('/')[l]).join('/')
 foes[i]=[12,13,14,15,12,15,13,14,14,15][c]
}
Object.assign(stages,{10:'Ironworks/黑鐵匠坊',12:'Briarwood/荊棘林',15:'Bonefield/骸骨陣',20:'Mist Tomb/迷霧陵園',22:'Caravan/難民車隊',25:'Stonefall/碎岩坡',30:'Frost Peak/霜冠峰',32:'Starbridge/星隕橋',35:'Silent City/沉寂王都'})
function enemyHP(i){return isBoss(i)?bossHP[chap(i)]:[8,10,14,12,13,16,13,14,15][i]||({10:20,12:22,15:22,20:24,22:24,25:26,30:28,32:28,35:30})[i]||20+2*(chap(i)+1)+(i%10===4?4:0)}
const total=()=>p.stars.reduce((a,b)=>a+b,0),armyLevel=()=>Math.min(50,1+Math.floor(Math.max(Number(p.xp)||0,p.stars.filter(n=>n>0).length*50)/100)),heroHP=()=>24+[3,6,9].filter(v=>armyLevel()>=v).length
const available=h=>testActive()||(h>=10?total()>=(h-9)*90:p.stars.length>=[0,10,20,30,50,60,70,80,90,100][h])
const owned=i=>grade(i)>=0
const soldierCount=()=>roster.reduce((n,i)=>n+(troop(i)?p.deck[i]:0),0)
const rankAttackBonus=(q,i)=>dotBonus(i,q),rankHealthBonus=(q,i)=>dotBonus(i,q,true)
const atk=(i,q=grade(i))=>stats[i][1]+rankAttackBonus(q,i),life=(i,q=grade(i))=>stats[i][2]+rankHealthBonus(q,i)
const face=h=>'<img src="h'+h+'.webp?v=98" alt="">'
// Boss artwork is independent of the reusable commander and troop portraits.
const bossPortraitFile=c=>'boss-'+String(c+1).padStart(2,'0')+'.webp'
const bossFace=c=>'<span class="bossAvatar bossAvatar'+(c+1)+'" style="--avatar-art:url('+bossPortraitFile(c)+')"><img src="'+bossPortraitFile(c)+'" alt="'+tr(bosses[c])+'"></span>'
function migrate(){
 if(!p.version){p.xp=p.stars.length*50;p.hero=0;p.quick={}}
 p.quick??={};p.xp??=0;p.hero??=0
 // One-time migration: return documented gold investment, remove level/material data.
 if(p.version<13||!p.version||p.lv||p.spent||p.legacy){
  const spent=Object.values(p.spent||{}).reduce((a,n)=>a+Math.max(0,Number(n)||0),0)
  const legacy=Object.values(p.legacy||{}).reduce((a,n)=>a+Math.max(0,Number(n)||0),0)
  const preVersion=!p.version&&!p.legacy?Object.values(p.lv||{}).reduce((a,n)=>a+20*Math.max(0,Number(n)||0)*(Math.max(0,Number(n)||0)+1),0):0
  p.gold=(Number(p.gold)||0)+spent*20+legacy+preVersion
 }
 for(const k of ['lv','spent','legacy','crystal','wheels','pages','seals','game'])delete p[k]
 p.version=13
 for(let i=0;i<124;i++)p.deck[i]??=0
 save()
}
migrate()
// Same continuous, snapping multi-card selection used by Qilin's roster.
const commanderTones=['#d3af67','#79bfa0','#93b1cc','#d79069','#d4a96d','#9abc84','#e6c878','#b688e3','#da8a6f','#b4b8d1','#dcc17b','#8bcfef']
function homeCommander(){
 const i=Number.isInteger(p.hero)&&p.hero>=0&&p.hero<heroes.length?p.hero:0
 const active=t('Active Commander','出戰指揮官'), name=tr(heroes[i])
 return '<button id="homeCommander" class="homeCommander" type="button" style="--command-light:'+commanderTones[i]+'" onclick="commanders()" aria-label="'+active+': '+name+' · '+t('Change commander','更換指揮官')+'"><span class="commandHalo" aria-hidden="true"></span><span class="commandCrest" aria-hidden="true"><span class="commandOrbit"></span><span class="commandMedal">'+face(i)+'</span><i class="commandGem top"></i><i class="commandGem left"></i><i class="commandGem right"></i><i class="commandGem bottom"></i></span><span class="commandTitle">'+active+'</span><strong class="commandName">'+name+'</strong></button>'
}
function refreshHomeCommander(){
 const badge=document.querySelector?.('#app > #homeCommander')
 if(badge)badge.outerHTML=homeCommander()
}
function commanders(){
 const tones=commanderTones
 const cards=heroes.map((h,i)=>{
  const ready=available(i),selected=p.hero===i,requirement=i>=10?t('Unlock at ','累積 ')+(i-9)*90+' ★':t('Clear ','通過 ')+[0,1,2,3,5,6,7,8,9,10][i]+'-10'
  return '<article class="leaderSlot" data-active="'+selected+'"><button type="button" class="leaderCard '+(ready?'':'locked')+'" style="--hero-accent:'+tones[i]+'" aria-pressed="'+selected+'" aria-disabled="'+!ready+'" onclick="pickCommander('+i+')"><div class="leaderName"><strong>'+tr(h)+'</strong>'+'</div><div class="leaderPortrait">'+face(i)+'<span class="crownMark" aria-hidden="true">✦</span>'+'</div><div class="leaderInfo"><b class="leaderSkill">'+commanderIcon(i)+tr(powers[i])+'</b><small class="leaderTerms">'+commandTerms()+'</small><p>'+commandShort(i)+'</p></div><em>'+(!ready?'◇ '+requirement:selected?'✓ '+t('Active','出戰中'):t('Select','選用'))+'</em></button><div class="leaderTraining">'+commandProgress(i,true)+btn(t('Train','強化'),'commandTraining('+i+')','trainMini',!ready||commandLevel(i)===6)+'</div></article>'
 }).join('')
 modal('<section class="leaders" aria-label="'+t('Commanders','指揮官')+'"><header><h2>'+t('Commanders','指揮官點兵')+'</h2><div class="leaderTreasury"><span>'+t('Remaining points','剩餘強化點數')+' <b>✦ '+commandPoints()+'</b></span>'+btn(t('Reset points','重置點數'),'confirmCommandReset(-1)','roundel',!commandSpent())+'</div></header><div class="leaderLineup"><button type="button" id="prevCommander" class="leaderNav" aria-label="'+t('Previous commander','上一位')+'">‹</button><div id="commanderRail" class="leaderRail" aria-label="'+t('Browse commanders','滑動瀏覽指揮官')+'">'+cards+'</div><button type="button" id="nextCommander" class="leaderNav" aria-label="'+t('Next commander','下一位')+'">›</button></div><div class="leaderTrack" aria-hidden="true"><div></div></div><footer>'+btn(t('Back','返回'),'closeBox()','leaderDone')+'</footer></section>')
 const rail=$('commanderRail'),prev=$('prevCommander'),next=$('nextCommander')
 if(!rail||!prev||!next)return
 const entries=[...rail.children],track=document.querySelector('.leaderTrack div')
 const step=()=>entries[1].offsetLeft-entries[0].offsetLeft
 let pendingScroll=0,momentum=0
 function update(){
  pendingScroll=0
  const max=Math.max(0,rail.scrollWidth-rail.clientWidth)
  prev.disabled=rail.scrollLeft<2;next.disabled=rail.scrollLeft>=max-2
  if(track){track.style.width=100*rail.clientWidth/Math.max(1,rail.scrollWidth)+'%';track.style.transform='translateX('+100*rail.scrollLeft/Math.max(1,rail.clientWidth)+'%)'}
 }
 const scrollByCard=d=>rail.scrollTo({left:(Math.round(rail.scrollLeft/Math.max(1,step()))+d)*step(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 prev.onclick=()=>scrollByCard(-1);next.onclick=()=>scrollByCard(1)
 rail.onscroll=()=>{if(!pendingScroll)pendingScroll=requestAnimationFrame(update)}
 rail.onwheel=e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();scrollByCard(Math.sign(e.deltaY))}}
 let drag=null,blocked=false
 const x=e=>typeof local==='function'?local(e.clientX,e.clientY).x:e.clientX
 rail.onpointerdown=e=>{
  blocked=false
  if(momentum)cancelAnimationFrame(momentum);momentum=0
  // Landscape touch uses the browser's native horizontal scrolling and momentum.
  // A rotated portrait screen needs logical (game-horizontal) pointer movement.
  if(e.isPrimary&&(e.pointerType==='mouse'&&e.button===0||e.pointerType!=='mouse'&&innerHeight>innerWidth))drag={x:x(e),left:rail.scrollLeft,id:e.pointerId,last:x(e),time:e.timeStamp,v:0}
 }
 rail.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id||e.pointerType==='mouse'&&!e.buttons)return
  const dx=x(e)-drag.x
  if(!blocked&&Math.abs(dx)>6){blocked=true;rail.setPointerCapture(e.pointerId);rail.style.scrollSnapType='none';rail.classList.add('dragging')}
  if(blocked){const pos=x(e),dt=Math.max(1,e.timeStamp-drag.time);drag.v=.65*drag.v+.35*(drag.last-pos)/dt;drag.last=pos;drag.time=e.timeStamp;rail.scrollLeft=drag.left-dx}
 }
 rail.onpointerup=rail.onpointercancel=rail.onlostpointercapture=e=>{
  if(!drag||e.pointerId!==drag.id||(e.type==='lostpointercapture'&&e.target!==rail))return
  const wasDragging=blocked,velocity=e.timeStamp-drag.time<100?drag.v:0;drag=null;rail.classList.remove('dragging')
  if(wasDragging&&e.type==='pointerup'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   let v=Math.max(-2.4,Math.min(2.4,velocity)),last=performance.now()
   const glide=now=>{momentum=0;if(!rail.isConnected)return;const dt=Math.min(32,now-last);last=now;const old=rail.scrollLeft;rail.scrollLeft+=v*dt;v*=Math.exp(-dt/170);if(Math.abs(v)>.035&&Math.abs(rail.scrollLeft-old)>.1)momentum=requestAnimationFrame(glide)}
   if(Math.abs(v)>.08)momentum=requestAnimationFrame(glide)
  }
 }
 rail.addEventListener('click',e=>{if(blocked&&e.detail){e.preventDefault();e.stopPropagation()}},true)
 rail.scrollLeft=commanders.railReturn??Math.max(0,p.hero-1)*step();delete commanders.railReturn
 update()
}
function pickCommander(i){
 if(!Number.isInteger(i)||i<0||i>=heroes.length||!available(i))return
 p.hero=i;save();refreshHomeCommander();dialogue.cue(i,[0])
 const rail=$('commanderRail')
 if(!rail){closeBox();return}
 // Keep the carousel and its scroll position intact; only update selection states.
 for(const [j,slot] of [...rail.children].entries()){
  const card=slot.querySelector('.leaderCard'),active=j===i
  slot.dataset.active=String(active);card.setAttribute('aria-pressed',String(active))
  if(card.getAttribute('aria-disabled')!=='true')card.querySelector('em').textContent=active?'✓ '+t('Active','出戰中'):t('Select','選用')
 }
}
const jobs={
 0:['Win before round 8/第 8 輪前勝利',x=>g.round<8],2:['Hit both lanes/兩路命中英雄',x=>x.hits.length>=2],5:['Deploy 3 units/部署三名士兵',x=>x.count>=3],9:['Break 2 shields/破盾兩次',x=>x.shields>=2],
 10:['2 kills in one turn/單輪殺兩兵',x=>x.double],12:['Hit top lane/上路命中英雄',x=>x.hits.includes(0)],15:['Cast 3 spells/施法三次',x=>x.casts>=3],19:['No artillery deaths/無友軍死於砲擊',x=>!x.bomb],
 20:['Kill 2 clerics/擊殺兩名醫士',x=>x.medics>=2],22:['Keep 18 HP/保留 18 血',x=>g.hp[0]>=18],25:['Field 3 ranged/同時三名遠程',x=>x.ranged],29:['Win by round 12/12 輪內勝',x=>g.round<=12],
 30:['Scout hits hero/斥候命中英雄',x=>x.scout],32:['2 hero hits in a turn/單輪命中英雄兩次',x=>x.twice],35:['No cannon/不用砲手',x=>!x.cannon],39:['Win by round 15/15 輪內勝',x=>g.round<=15]
}
const aims=[['Win by round 15/15 輪內勝',()=>g.round<=15],['2 kills in one turn/單輪殺兩兵',x=>x.double],['Hit two lanes/兩路命中英雄',x=>x.hits.length>=2],['Keep 18 HP/保留 18 血',()=>g.hp[0]>=18],['Deploy 5 units/部署五名士兵',x=>x.count>=5],['Deploy 3 units/部署三名士兵',x=>x.count>=3],['Cast 2 spells/施法兩次',x=>x.casts>=2],['No casualties/無陣亡',x=>!x.dead],['2 hero hits in a turn/單輪命中英雄兩次',x=>x.twice],['Win by round 18/18 輪內勝',()=>g.round<=18]]
const goal=i=>jobs[i]||aims[i%10],inc=(k,n=1)=>g.report[k]=(g.report[k]||0)+n
function commandHint(){return '<div class="tacticalReadout commanderReadout"><div class="readoutMetric readoutRace">'+commanderIcon(g.hero)+'<div class="readoutText"><small>'+t('Commander skill','指揮官技能')+'</small><strong>'+tr(powers[g.hero])+'</strong></div></div><div class="readoutMetric readoutMana">'+readoutIcon('readoutMana')+'<div class="readoutText"><small>'+t('Mana cost','法力消耗')+'</small><strong>'+commanderMana+' · '+t('CD ','冷卻 ')+commanderCooldown+'</strong></div></div><div class="readoutEffect">'+readoutIcon('readoutEffect')+'<div class="readoutText"><small>'+t('Effect','效果')+'</small><strong>'+commandDescription(g.hero)+'</strong></div></div></div>'}
// Spell growth V121: the approved twenty-four cards, six independent ranks.
// Each column is a named numeric parameter shared by combat, AI and UI.
const spellDefs={
 8:['friend','shield',{shield:[3,4,5,6,7,8]}],
 9:['enemy','fire',{damage:[3,3,4,4,5,6],burnDamage:[1,1,1,1,2,2],burnTurns:[1,2,2,3,2,3]}],
 10:['enemy','root',{root:[1,1,1,2,2,2],damage:[0,1,2,2,3,4]}],
 11:['enemyLane','lightning',{damage:[3,4,4,5,5,6],bonusDamage:[0,0,1,1,2,2]}],
 104:['enemy','push',{push:[2,3,3,4,4,5],collision:[0,0,1,1,2,2]}],
 105:['enemyLane','meteor',{damage:[2,2,3,3,4,4],burnDamage:[1,1,1,1,1,2],burnTurns:[1,2,2,3,3,2]}],
 106:['draw','draw',{draw:[2,3,4,5,6,7]}],
 107:['friend','heal',{heal:[5,6,7,8,10,12]}],
 108:['allFriends','rally',{attack:[1,1,2,2,2,3],frontAttack:[0,1,0,1,2,2]}],
 109:['enemy','freeze',{freeze:[1,1,1,1,2,2],damage:[0,1,2,3,3,4]}],
 110:['enemy','damage',{damage:[2,3,4,5,6,7]}],
 111:['friend','shield',{shield:[6,8,10,12,14,16]}],
 112:['enemy','strip',{damage:[2,3,4,5,6,8]}],
 113:['friend','move',{move:[1,1,2,2,3,3],nextMove:[0,1,0,1,0,1]}],
 114:['allEnemies','volley',{damage:[2,2,3,3,4,4],frontDamage:[0,1,0,1,0,1]}],
 115:['friend','range',{range:[1,1,2,2,3,3],nextRange:[0,1,0,1,0,1]}],
 116:['allFriends','bless',{heal:[3,3,4,4,5,5],weakHeal:[0,1,0,1,0,2]}],
 117:['enemyLane','push',{push:[1,1,2,2,3,3],collision:[0,1,1,2,2,3]}],
 118:['enemy','weaken',{weaken:[2,2,3,3,4,5],weakenTurns:[1,2,2,3,3,3]}],
 119:['hero','heroHeal',{heroHeal:[3,4,5,6,7,8]}],
 120:['allEnemies','vortex',{root:[1,1,1,2,2,2],weaken:[0,1,2,2,3,4]}],
 121:['enemy','damage',{damage:[8,9,10,11,13,15]}],
 122:['enemy','root',{damage:[2,3,4,4,5,6],root:[1,1,1,2,2,2]}],
 123:['friendLane','shield',{shield:[3,4,5,6,7,8]}]
}
const spellLabels={shield:'Shield/護盾',damage:'Damage/傷害',burnDamage:'Burn damage/每輪燃燒傷害',burnTurns:'Burn rounds/燃燒輪數',root:'Root actions/定身次數',bonusDamage:'Target bonus/指定目標額外傷害',push:'Push tiles/擊退格數',collision:'Blocked damage/撞擊傷害',draw:'Cards drawn/抽牌張數',heal:'Healing/回復生命',attack:'Team attack/全軍攻擊',frontAttack:'Front ally bonus/前排額外攻擊',freeze:'Frozen actions/凍結次數',move:'Move bonus/移動加成',nextMove:'Next move/下次額外移動',range:'Range bonus/射程加成',nextRange:'Next range/下次額外射程',frontDamage:'Front enemy bonus/前排額外傷害',weakHeal:'Weakest ally bonus/最低血量比例額外治療',weaken:'Attack reduction/攻擊降低',weakenTurns:'Reduction actions/降低攻擊次數',heroHeal:'Commander healing/指揮官回血'}
function spellRank(q){return Math.max(0,Math.min(5,Math.floor(Number(q)||0)))}
function spellStats(i,q){const def=spellDefs[i];if(!def)return {};return Object.fromEntries(Object.entries(def[2]).map(([k,v])=>[k,v[spellRank(q)]]))}
function spellRows(i,q){return Object.entries(spellStats(i,q)).map(([key,value])=>[tr(spellLabels[key]),value])}
function spellDescription(i,q=0,zh=p.zh){
 const d=spellDefs[i];if(!d)return '—'
 const s=spellStats(i,q),L=(a,b)=>zh?b:a
 const target=L('Target ','指定'),damage=n=>L(n+' damage',n+' 點傷害'),healText=n=>L('restore '+n+' HP','回復 '+n+' 點生命'),burn=L('burn '+s.burnDamage+' damage × '+s.burnTurns+' rounds','每輪燃燒 '+s.burnDamage+' 傷，持續 '+s.burnTurns+' 輪'),root=L('root '+s.root+' actions','定身 '+s.root+' 次行動'),extra=(n,eng,ch)=>n?L('; '+eng+' '+n,'；'+ch+' '+n):''
 switch(i){
 case 8:case 111:return L('Grant target ally '+s.shield+' shield.','指定友軍獲得 '+s.shield+' 點護盾。')
 case 123:return L('Grant all allies in target lane '+s.shield+' shield.','指定路線全體友軍各獲得 '+s.shield+' 點護盾。')
 case 9:return L('Target enemy: '+damage(s.damage)+'; '+burn+'.','指定敵軍造成 '+damage(s.damage)+'；'+burn+'。')
 case 105:return L('All enemies in target lane: '+damage(s.damage)+' each; '+burn+'.','指定路線全敵各受 '+damage(s.damage)+'；'+burn+'。')
 case 11:return L('All enemies in target lane: '+damage(s.damage)+' each','指定路線全敵各受 '+damage(s.damage))+extra(s.bonusDamage,'selected enemy takes extra damage','指定敵軍額外受傷')+L('.','。')
 case 10:case 122:return L('Target enemy: '+root,'指定敵軍'+root)+extra(s.damage,'instant damage','立即傷害')+L('.','。')
 case 104:case 117:return L((i===104?'Target enemy':'All enemies in target lane')+': push '+s.push+' tiles',(i===104?'指定敵軍':'指定路線全敵各')+'擊退 '+s.push+' 格')+extra(s.collision,'damage if blocked','受阻撞擊傷害')+L('.','。')
 case 106:return L('Draw '+s.draw+' cards (hand limit 12).','抽取 '+s.draw+' 張牌（手牌上限 12 張）。')
 case 107:return L('Target ally: '+healText(s.heal)+'.','指定友軍'+healText(s.heal)+'。')
 case 108:return L('All allies gain +'+s.attack+' attack for this battle','全體友軍本場戰鬥攻擊 +'+s.attack)+extra(s.frontAttack,'extra front ally attack','最前方友軍額外攻擊 +')+L('.','。')
 case 109:return L('Target enemy: freeze '+s.freeze+' actions','指定敵軍凍結 '+s.freeze+' 次行動')+extra(s.damage,'instant damage','立即傷害')+L('.','。')
 case 110:case 121:return L('Target enemy takes '+damage(s.damage)+'.','指定敵軍造成 '+damage(s.damage)+'。')
 case 112:return L('Strip all target enemy shield, then deal '+damage(s.damage)+'.','清除指定敵軍全部護盾，再造成 '+damage(s.damage)+'。')
 case 113:return L('Target ally: +'+s.move+' move for this battle','指定友軍本場戰鬥移動 +'+s.move)+extra(s.nextMove,'extra move next action','下一次行動額外移動 +')+L('.','。')
 case 114:return L('All enemies take '+damage(s.damage)+' each','全體敵軍各受 '+damage(s.damage))+extra(s.frontDamage,'extra damage to front enemy in each lane','每路最前方敵軍額外受傷')+L('.','。')
 case 115:return L('Target ally: +'+s.range+' range for this battle','指定友軍本場戰鬥射程 +'+s.range)+extra(s.nextRange,'extra range next action','下一次行動額外射程 +')+L('.','。')
 case 116:return L('All allies '+healText(s.heal)+' each','全體友軍各'+healText(s.heal))+extra(s.weakHeal,'extra HP to ally with lowest health ratio','生命比例最低的友軍額外回復')+L('.','。')
 case 118:return L('Target enemy: attack −'+s.weaken+' for '+s.weakenTurns+' actions.','指定敵軍攻擊 −'+s.weaken+'，持續 '+s.weakenTurns+' 次行動。')
 case 119:return L('Your commander restores '+s.heroHeal+' HP.','我方指揮官回復 '+s.heroHeal+' 點生命。')
 case 120:return L('All enemies: '+root,'全體敵軍'+root)+extra(s.weaken,'attack reduction for root duration','定身期間攻擊降低')+L('.','。')
 }
 return target+'—'
}
// The legacy explanation strings are now derived from the same base data.
for(const rawId of Object.keys(spellDefs)){const id=Number(rawId);skills[id]=spellDescription(id,0,false)+'/'+spellDescription(id,0,true)}
function spellSide(e){return g.units.filter(u=>Number(!!u.e)===Number(!!e))}
function spellFront(units,e){return units.slice().sort((a,b)=>(e?1:-1)*(a.k%9-b.k%9)||lane(a.k)-lane(b.k))[0]}
function spellWeakest(units){return units.slice().sort((a,b)=>a.h/a.full-b.h/b.full||a.h-b.h||lane(a.k)-lane(b.k)||a.k-b.k)[0]}
function spellTargets(i,k,e=0){const def=spellDefs[i];if(!def)return [];const friends=spellSide(e),foes=spellSide(!e),u=at(k);
 switch(def[0]){
 case 'friend':return u&&Number(!!u.e)===Number(!!e)?[u]:[]
 case 'enemy':return u&&Number(!!u.e)!==Number(!!e)?[u]:[]
 case 'friendLane':return friends.filter(v=>lane(v.k)===lane(k))
 case 'enemyLane':return foes.filter(v=>lane(v.k)===lane(k))
 case 'allFriends':return friends
 case 'allEnemies':return foes
 default:return []
 }}
function spellLegal(i,k,e=0){
 if(!spellDefs[i]||!Number.isInteger(k)||k<0||k>=27||!row(k))return false
 const scope=spellDefs[i][0]
 if(i===11){const u=at(k);return !!u&&Number(!!u.e)!==Number(!!e)}
 // Resource spells may be cast with a full hand or full commander HP, as before.
 return scope==='draw'||scope==='hero'||spellTargets(i,k,e).length>0
}
function spellApplyBurn(u,n,turns){if(!g.units.includes(u)||n<=0||turns<=0)return;u.spellBurnDamage=Math.max(u.spellBurnDamage||0,n);u.spellBurnTurns=Math.max(u.spellBurnTurns||0,turns);u.burn=Math.max(u.burn||0,u.spellBurnTurns)}
function clearBurn(u){u.dotFire=0;u.burn=0;u.spellBurnDamage=0;u.spellBurnTurns=0;u.scorch=false}
function spellBurnEnd(u){if(!g.units.includes(u))return;const n=Math.max(u.scorch?1:0,u.spellBurnTurns>0?u.spellBurnDamage||0:0);u.scorch=false;if(u.spellBurnTurns>0)u.spellBurnTurns--;if(!u.spellBurnTurns)u.spellBurnDamage=0;u.burn=u.spellBurnTurns||0;if(n)hurt(u,n)}
function spellControlCap(u){return u.boss||u.ice||u.priest?1:2}
function spellControl(u,key,n){if(key==='root'&&n>0&&dotUse(u,'T20',1,false))return 0;const k=Math.min(spellControlCap(u),n);u[key]=Math.max(Number(u[key])||0,k);return k}
function spellWeaken(u,n,turns,key='silence'){
 if(n<=0||turns<=0)return
 u.spellWeakens??={};const old=u.spellWeakens[key]||{amount:0,turns:0}
 u.spellWeakens[key]={amount:Math.max(old.amount,n),turns:Math.max(old.turns,turns)}
}
function spellWeakenAmount(u,key){return u.spellWeakens?.[key]?.turns>0?u.spellWeakens[key].amount:0}
function effectiveAttack(u){return Math.max(0,u.a-Math.max(spellWeakenAmount(u,'silence'),u.root?spellWeakenAmount(u,'vortex'):0))}
function effectiveMove(u){return Math.max(0,Math.min(9,u.m+(u.spellMoveNext||0)-(u.dotSlow||0)))}
function effectiveRange(u){return Math.min(9,u.r+(u.spellRangeNext||0))}
function finishSpellAction(u){
 u.root=Math.max(0,(+u.root||0)-1)
 u.spellMoveNext=0;u.spellRangeNext=0;u.dotSlow=0
 if(u.spellWeakens)for(const k of Object.keys(u.spellWeakens)){const w=u.spellWeakens[k];if(--w.turns<=0||k==='vortex'&&!u.root)delete u.spellWeakens[k]}
}
function addSpellPermanent(u,property,tracker,n,cap){
 const increment=Math.max(0,Math.min(n,cap-(u[tracker]||0)))
 u[tracker]=(u[tracker]||0)+increment;u[property]+=increment
}
function spellPush(u,n,collision=0){
 if(n>0&&dotUse(u,'T20',1,false))return 0;
 const dir=u.e?1:-1;let moved=0
 for(;moved<n;moved++){const next=u.k+dir;if(next<0||next>=27||lane(next)!==lane(u.k)||at(next))break;u.k=next}
 if(moved<n&&collision&&g.units.includes(u))hurt(u,collision)
 return moved
}
function applySpell(i,q,k,e=0){
 if(!spellLegal(i,k,e))return false
 const s=spellStats(i,q),def=spellDefs[i],units=spellTargets(i,k,e),target=at(k),dir=e?-1:1
 const living=fn=>units.forEach(u=>{if(g.units.includes(u))fn(u)})
 const deal=(u,n)=>{if(n>0&&g.units.includes(u))hurt(u,n)}
 const burn=u=>{deal(u,s.damage);spellApplyBurn(u,s.burnDamage,s.burnTurns)}
 switch(def[1]){
 case 'shield':living(u=>u.s+=s.shield);break
 case 'fire':case 'meteor':living(burn);break
 case 'lightning':living(u=>deal(u,s.damage+(u===target?s.bonusDamage:0)));break
 case 'volley':{const front=range(3).map(l=>spellFront(units.filter(u=>lane(u.k)===l),!e));living(u=>deal(u,s.damage+(front.includes(u)?s.frontDamage:0)));break}
 case 'damage':living(u=>deal(u,s.damage));break
 case 'strip':living(u=>{if(u.s&&!e)inc('shields');u.s=0;deal(u,s.damage)});break
 case 'root':living(u=>{spellControl(u,'root',s.root);deal(u,s.damage)});break
 case 'freeze':living(u=>{spellControl(u,'frozen',s.freeze);deal(u,s.damage)});break
 case 'vortex':living(u=>{const n=spellControl(u,'root',s.root);spellWeaken(u,s.weaken,n,'vortex')});break
 case 'weaken':living(u=>spellWeaken(u,s.weaken,s.weakenTurns));break
 case 'push':units.slice().sort((a,b)=>dir*(b.k-a.k)).forEach(u=>{if(g.units.includes(u))spellPush(u,s.push,s.collision)});break
 case 'draw':if(e)drawEnemyCards(s.draw,12);else drawCards(s.draw);break
 case 'heal':living(u=>heal(u,s.heal));break
 case 'bless':{const weakest=spellWeakest(units);living(u=>heal(u,s.heal+(u===weakest?s.weakHeal:0)));break}
 case 'rally':{const front=spellFront(units,e);living(u=>{addSpellPermanent(u,'a','spellRally',s.attack,3);if(u===front)addSpellPermanent(u,'a','spellRallyExtra',s.frontAttack,2)});break}
 case 'move':living(u=>{addSpellPermanent(u,'m','spellMove',s.move,3);u.spellMoveNext=Math.min(1,Math.max(u.spellMoveNext||0,s.nextMove))});break
 case 'range':living(u=>{addSpellPermanent(u,'r','spellRange',s.range,3);u.spellRangeNext=Math.min(1,Math.max(u.spellRangeNext||0,s.nextRange))});break
 case 'heroHeal':g.hp[e]=Math.min(g.heroMax?.[e]??(e?enemyHP(g.i):heroHP()),g.hp[e]+s.heroHeal);break
 }
 return true
}

const HAND_LIMIT=12
function drawCards(n,limit=HAND_LIMIT){while(n--&&g.pile.length&&g.hand.length<limit){const id=g.pile.shift();if(g.handRanks)g.handRanks.push(g.pileRanks?.shift()??Math.max(0,grade(id)));g.hand.push(id)}}
function push(u,n){while(n--&&u.k%9<8&&!at(u.k+1))u.k++}
function heal(u,n){if(u.dotHealBlock>=g.round&&n>0){n=Math.max(0,n-2);delete u.dotHealBlock}u.h=Math.min(u.full,u.h+n)}
function useMagic(i,k,u,q=0,e=0){
 const all=g.units.slice(),friends=all.filter(x=>!x.e),foe=all.filter(x=>x.e),line=foe.filter(x=>lane(x.k)===lane(k)),hit=n=>hurt(u,n)
 if(i===-2){
  const [a,b]=commandNumbers(g.hero)
  switch(g.hero){
  case 0:u.s+=a;break
  case 1:hit(a);break
  case 2:heal(u,a);break
  case 3:{const discard=commandLevel(3)===0||b,old=g.hand.length;drawCards(a,HAND_LIMIT+(discard?1:0));g.discard=!!discard&&g.hand.length>old;break}
  case 4:u.counter=a;break
  case 5:if(!dotUse(u,'T20',1,false))u.root=Math.max(+u.root||0,b);hit(a);break
  case 6:u.root=u.frozen=false;clearBurn(u);heal(u,a);u.s+=b;break
  case 7:{
   // Sacrifice is a cost, not damage: bypass shields and every lethal-damage rescue.
   if(u&&!u.e&&g.units.includes(u)){u.h=0;u.s=0;fallen(u,true);line.forEach(v=>hurt(v,a))}
   break
  }
  case 8:u.m+=a;u.a+=b;break
  case 9:line.filter(x=>x.k>=k).sort((a,b)=>a.k-b.k).slice(0,b).forEach(x=>hurt(x,a));break
  case 10:{const prev=g.lastUnit;
 if(dotUnit(prev)){const revived={...prev,k,h:Math.min(prev.full,a),s:b,root:0,frozen:0,iced:0,burn:0,spellBurnTurns:0,spellBurnDamage:0,dotFire:0,dotBleed:0,dotSlow:0};g.units.push(revived)}
 else{add(g.last,k,0,g.lastRank??Math.max(0,grade(g.last)));at(k).h=Math.min(at(k).full,a);at(k).s+=b}
 g.last=null;g.lastUnit=null;break}
  case 11:u.frozen=Math.max(+u.frozen||0,a);if(b)hit(b);break
  }return
 }
 if(applySpell(i,q,k,e)&&!e)inc('casts')
}
function allowed(i,u,k){
 if(troop(i))return !u&&k%9<2
 if(i===-2){
 if(g.hero===10)return g.last!=null&&!u&&k%9<2
 if(g.hero===3)return !!g.pile.length&&g.hand.length<HAND_LIMIT+(commandNumbers(3)[1]?1:0)
 return u&&!!u.e===[1,5,9,11].includes(g.hero)
 }
 return spellLegal(i,k,0)
}
function enter(u){
 let {i,k,e}=u
 if(e&&!u.aiCard)return
 if(dotUnit(u)){if(!e){inc('count');if(i===6)g.report.cannon=true;if(g.units.filter(v=>!v.e&&v.r>1).length>=3)g.report.ranged=true}return}
 const allies=g.units.filter(x=>x.e===e&&x!==u)
 if(i===envoy){if(e)drawEnemyCards(1);else drawCards(1);showAbility(u,'base')}
 if(i===2){u.r++;u.bonus=true;showAbility(u,'base')}
 if(i===1)showAbility(u,'base')
 if(i===smith){let v=allies.filter(x=>lane(x.k)===lane(k)).sort((a,b)=>(e?1:-1)*(a.k-b.k))[0];if(v){v.s+=2;showAbility(u,'base')}}
 if(tribes[i]===7){if(allies.some(x=>x.h<x.full))showAbility(u,'base');allies.forEach(x=>heal(x,i===angel?2:1))}
 if(tribes[i]===0&&i>=16&&i!==lancer){u.s+=2;showAbility(u,'base')}
 if(e)return;inc('count');if(i===6)g.report.cannon=true
 if(g.units.filter(v=>!v.e&&v.r>1).length>=3)g.report.ranged=true
}
function fallen(u,sacrificed=false){
 if(!g.units.includes(u))return;
 if(!sacrificed&&!dotUnit(u)&&(!u.e||u.aiCard)&&tribes[u.i]===3&&!u.reborn&&!u.dotRescued){u.reborn=true;u.h=1;showAbility(u,'base');return}
 if(!sacrificed&&dotEnabled()&&dotSurvive(u))return;
 if(!sacrificed&&!dotUnit(u)&&!u.dotRescued&&rankSurvive(u))return
 g.units.splice(g.units.indexOf(u),1)
 if(u.e){if(inc('kills')>=2)g.report.double=true;if(u.i===4)inc('medics')
 if(u.ice)g.units.forEach(v=>v.iced=false)
 }else{dialogue.soldier(u.i,2);g.report.dead=true;g.last=u.i;g.lastRank=unitRank(u);g.lastUnit=u;}
 g.units.filter(x=>!dotUnit(x)&&x.e===u.e&&(!x.e||x.aiCard)&&tribes[x.i]===6).forEach(x=>{x.a++;showAbility(x,'base')});rankFinalDeath(u)
}
function reinforce(i,k,extra={}){
 if(!at(k)){add(i,k,1);Object.assign(at(k),extra)}
}
function bossStart(){
 if(g.i===89){reinforce(4,7,{priest:true});reinforce(4,25,{priest:true})}
 if(g.i===99)g.runes=[0,1,2]
}
function heroHit(u,damage){
 let e=u.e,r=g.report,l=lane(u.k)
 if(!e){
 if(!r.hits.includes(l))r.hits.push(l)
 if(inc('hitsNow')>=2)r.twice=true
 if(u.i===3)r.scout=true
 if(g.i===99&&g.runes.length){g.runes=g.runes.filter(x=>x!==l);damage=0}
 if(g.i===69&&g.round%2)damage=Math.max(1,damage-2)
 if(g.i===89&&g.units.some(v=>v.priest))damage=0
 }
 g.hp[1-e]-=damage
 if(!e&&isBoss(g.i)&&g.hp[1]>0){
  if(!g.enraged&&g.hp[1]*2<=enemyHP(g.i)){g.enraged=true;dialogue.boss(2)}
  else if(!g.taunted&&[29,39,69,89,99].includes(g.i)&&(g.i===29?g.hp[1]<15:g.i===39?g.hp[1]<=24:damage<u.a)){g.taunted=true;dialogue.boss(1)}
 }
 if(!e&&g.i===29&&g.hp[1]<15&&!g.wings){g.wings=true;[7,25].forEach(k=>reinforce(lancer,k))}
 if(!e&&g.i===39){if(g.hp[1]<=24&&!g.armor){g.armor=true;g.units.filter(x=>x.e).forEach(x=>x.s+=2)}
 if(g.hp[1]<=12&&!g.fire)g.fire=g.round+1}
 effect('hero'+(1-e),'−'+damage);sound(160,.3,30)
}
function danger(){return g.i===19&&g.round%3===0?(g.round/3-1)%3:g.fire&&g.round>=g.fire?(g.round-g.fire)%3:-1}
function intel(){
 if(danger()>=0)return '⚠ '+t('Lane fire · ','砲擊路線 ')+(danger()+1)+' · −3 HP'
 if(g.i===99&&g.runes?.length)return t('Hit lanes ','命中路線 ')+g.runes.map(x=>x+1).join(' · ')
 if(g.i>=40&&g.i%10===5)return t('Rubble · column 5 deals 1 damage','第五欄碎石造成 1 傷')
 if(g.i>=40&&g.i%10===4)return t('Even turns: enemies gain 1 shield','偶數輪敵軍加 1 盾')
 if(defend(g.i))return t('Survive 8 rounds','守住 8 輪')
 return isBoss(g.i)?tr(lore[chap(g.i)]):''
}
function bossTick(){
 if(danger()>=0||g.i===49&&g.round%2===0)dialogue.boss(1)
 const a=g.units.filter(x=>!x.e),b=g.units.filter(x=>x.e)
 if(danger()>=0)for(const u of g.units.slice())if(lane(u.k)===danger()){hurt(u,3);if(!u.e&&u.h<=0)g.report.bomb=true}
 if(g.i===49&&g.round%2===0)a.filter(x=>a.some(y=>Math.abs(x.k-y.k)===9||lane(x.k)===lane(y.k)&&Math.abs(x.k-y.k)===1)).forEach(x=>hurt(x,2))
 if(g.i===59&&g.round%3===0&&b.length){dialogue.boss(1);hurt(b[0],999);g.hp[1]=Math.min(enemyHP(g.i),g.hp[1]+3)}
 if(g.i===79&&g.round%3===0&&a.length&&!b.some(x=>x.ice)){
 const k=range(27).find(k=>k%9===7&&!at(k))
 if(k!=null){dialogue.boss(1);reinforce(13,k,{ice:true,m:0,a:0,h:2,full:2});a[0].iced=true}}
 if(g.i===89&&b.some(x=>x.priest)){for(let k of [7,25])if(!b.some(x=>x.priest&&lane(x.k)===lane(k)))reinforce(4,k,{priest:true})}
}
function stageGold(i,first=false){
 const n=Math.max(0,Math.min(99,Math.floor(i)||0))
 return first?100+3*n:40+2*n
}
function starRewardGold(i){return 60+3*Math.max(0,Math.min(99,Math.floor(i)||0))}
function payout(first,i){p.gold+=stageGold(i,first)}
function collect(kind,i,quick){
 if(!quick||kind!==0||p.stars[i]!==3||p.quick[i])return
 const gold=starRewardGold(i),card=randomCard(dropOdds(i))
 p.quick[i]=true;p.gold+=gold;save()
 modal('<section class="quickReward" aria-label="'+t('Three-star reward','三星獎勵')+'"><header><div class="quickStars" aria-hidden="true">★ ★ ★</div><small>'+t('Stage ','關卡 ')+String(i+1).padStart(2,'0')+' · '+tr(stages[i])+'</small><h2>'+t('Reward claimed','獎勵已領取')+'</h2></header><div class="quickChoices starBundle"><div class="quickChoice"><span class="quickEmblem">'+rewardEmblem(0)+'</span><strong>+'+gold+'</strong><span class="quickResource">'+t('Gold','金幣')+'</span></div><div class="quickChoice starCardPrize q'+card.q+'">'+img(card.i)+'<span class="quickResource">'+N(card.i)+'</span><small>'+tr(ranks[card.q])+'</small></div></div><footer>'+btn(t('Done','完成'),'closeBox();map('+i+')','quickClose gold')+'</footer></section>')
}
function rewardEmblem(kind){
 const art=[
 '<ellipse cx="23" cy="18" rx="14" ry="7" fill="#ffdf87"/><path d="M9 18v21c0 4 6 7 14 7s14-3 14-7V18M9 25c0 4 6 7 14 7s14-3 14-7M9 32c0 4 6 7 14 7s14-3 14-7" fill="#a16a24"/><ellipse cx="23" cy="18" rx="14" ry="7" fill="#e6b64f"/><path d="M19 18h8m-4-3v6"/><ellipse cx="44" cy="39" rx="13" ry="15" fill="#d69a37"/><ellipse cx="44" cy="39" rx="8" ry="10" fill="#ffd87e"/><path d="M44 33v12m-4-6h8"/>',
 '<path d="M32 6 49 23 32 57 15 23z" fill="#7650a4"/><path d="M32 6 32 57 49 23z" fill="#b88be8"/><path d="M15 23h34M32 6 23 23l9 34 9-34z" fill="none"/><path d="m17 13-5 4m39 1 5-4M7 36l5 1m39 1 6-2" fill="none"/>',
 '<path d="M26 7h12l2 8 6 3 8-2 6 10-6 6v7l6 6-6 10-8-2-6 3-2 8H26l-2-8-6-3-8 2-6-10 6-6v-7l-6-6 6-10 8 2 6-3z" transform="translate(0 -3)" fill="#b57b46"/><circle cx="32" cy="32" r="19" fill="#6b472c"/><circle cx="32" cy="32" r="12" fill="#dfb080"/><circle cx="32" cy="32" r="6" fill="#182c20"/>'
 ]
 return '<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#ffe3a3" stroke-width="1.45" stroke-linejoin="round">'+art[kind]+'</svg>'
}
function quickClaim(i){
 if(p.stars[i]!==3||p.quick[i])return
 const gold=starRewardGold(i),maxRank=dropOdds(i).findLastIndex(n=>n>0)
 modal('<section class="quickReward" aria-label="'+t('Three-star reward','三星獎勵')+'"><header><div class="quickStars" aria-hidden="true">★ ★ ★</div><small>'+t('Stage ','關卡 ')+String(i+1).padStart(2,'0')+' · '+tr(stages[i])+'</small><h2>'+t('Three-star reward','三星獎勵')+'</h2><p>'+t('Claim both rewards once per stage.','每關限領一次，可同時獲得以下獎勵。')+'</p></header><div class="quickChoices starBundle"><div class="quickChoice"><span class="quickEmblem">'+rewardEmblem(0)+'</span><strong>+'+gold+'</strong><span class="quickResource">'+t('Gold','金幣')+'</span></div><div class="quickChoice starCardPrize q'+maxRank+'"><span class="quickEmblem">'+rewardEmblem(1)+'</span><strong>×1</strong><span class="quickResource">'+t('Random card','隨機卡牌')+'</span><small>'+t('Up to ','最高 ')+tr(ranks[maxRank])+'</small></div></div><footer>'+btn(t('Back','返回'),'closeBox()','quickClose')+btn(t('Claim all','全部領取'),'collect(0,'+i+',true)','quickClose gold')+'</footer></section>')
}
function tint(i){return i<16?0:spell(i)?(i-103)*37:tribes[i]*39}
let shownStage=0
function chapterNav(c){
 const arrow=(dir)=>'<button type="button" class="chapterArrow '+(dir<0?'chapterPrev':'chapterNext')+'" aria-label="'+(dir<0?t('Previous chapter','上一章'):t('Next chapter','下一章'))+'" '+((dir<0&&!c||dir>0&&c===9)?'disabled ':'')+'onclick="map('+((c+dir)*10)+')"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3 29 16 16 29 3 16Z" fill="none" stroke="currentColor" opacity=".4"/><path d="'+(dir<0?'M19 9 12 16 19 23':'M13 9 20 16 13 23')+'" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
 return '<nav class="chapterPicker" aria-label="'+t('Chapter','章節')+'">'+arrow(-1)+'<div class="chapterName"><small>'+t('Chapter ','章節 ')+(c+1)+'</small><h2>'+tr(campaign[c])+'</h2></div>'+arrow(1)+'</nav>'
}
skills[8]='Give an ally 2 shield/友軍獲得兩點護盾'
skills[2]='Deploy: range +1 this turn/入場本輪射程加 1'
skills[3]='Empty lane: move +1/空路移動加 1'
function waveUnit(i,r,j){
 const tables=[[3,5,6,2],[12,3,14,5],[13,1,6,5],[14,2,1,13],[4,2,5,6],[15,13,14,3]]
 const slot=i%10
 if(slot===1)return 3
 if(slot===3&&r%2===0)return 4
 if(slot===4)return 13
 if(slot===8)return 15
 return tables[chap(i)-4][(r+j+slot)%4]
}

// Rank skill trees. Each soldier retains its common trait and gains five
// deterministic, cumulative role/lineage abilities. No extra upgrade currency.
const abilityBook={
 shield:['Vanguard Ward/先鋒護甲','On deployment, gain 1 shield./入場時獲得 1 點護盾。','Defense/防禦','◆'],
 steady:['Steady Strike/穩固打擊','Normal attacks deal +1 damage if this unit did not move during its action./本次行動未移動時，普通攻擊傷害 +1。','Attack/攻擊','✦'],
 opening:['Opening Shot/先制射擊','The first normal attack each battle deals +1 damage./每場戰鬥首次普通攻擊傷害 +1。','Attack/攻擊','➶'],
 moveWard:['Marching Ward/行軍護盾','After moving at least 2 tiles in one action, gain 1 shield./一次行動移動至少 2 格後，獲得 1 點護盾。','Mobility/機動','➜'],
 aid:['Field Aid/戰地援助','After acting, heal the most injured other ally in this lane by 1 HP./行動後，治療同路剩餘生命比例最低的其他友軍 1 點生命。','Support/支援','✚'],
 oath:['Oathbond/誓約同袍','On deployment, grant the frontmost other ally in this lane 1 shield./入場時，同路最前方的其他友軍獲得 1 點護盾。','Support/支援','◆'],
 focus:['Piercing Focus/破甲專注','Normal attacks against shielded units deal +1 damage./對具有護盾的敵兵，普通攻擊傷害 +1。','Attack/攻擊','➶'],
 hunt:['Fang Trophy/獠牙戰利','After defeating an enemy with a normal attack, gain 2 shield./以普通攻擊擊殺敵兵後，獲得 2 點護盾。','Defense/防禦','◆'],
 renew:['Grave Renewal/冥息回復','At round end, heal 1 HP if at or below half health./輪末若生命低於或等於一半，恢復 1 點生命。','Growth/成長','✚'],
 iron:['Iron Plating/黑鐵鍍甲','On deployment, gain 2 shield./入場時獲得 2 點護盾。','Defense/防禦','◆'],
 scorch:['Ember Brand/龍焰烙印','Normal hits mark a surviving enemy for 1 damage at round end; marks do not stack./普通攻擊命中存活敵兵，使其於輪末受 1 點傷害；標記不疊加。','Control/控制','✦'],
 drain:['Soul Drain/汲魂','After a normal attack damages enemy health, heal self by 1 HP./普通攻擊使敵兵損失生命後，自身回復 1 點生命。','Growth/成長','✚'],
 benediction:['Benediction/晨曦祝禱','After acting, grant the weakest other ally in this lane 1 shield./行動後，同路生命比例最低的其他友軍獲得 1 點護盾。','Support/支援','◆'],
 guard:['Resolve/堅毅','Reduce the first positive incoming hit each round by 1 damage./每輪首次受到正數傷害時，減少 1 點傷害。','Defense/防禦','◆'],
 pin:['Pinning Blow/牽制打擊','Normal hits root a surviving enemy for its next movement action./普通攻擊命中存活敵兵，使其下一次移動行動定身。','Control/控制','✧'],
 far:['Farshot/遠距狙擊','Normal attacks against units at distance 2 or more deal +1 damage./對距離至少 2 格的敵兵，普通攻擊傷害 +1。','Attack/攻擊','➶'],
 momentum:['Momentum/突進之勢','Normal attacks deal +1 damage after moving at least 2 tiles in this action./本次行動移動至少 2 格後，普通攻擊傷害 +1。','Mobility/機動','➜'],
 wave:['Healing Wave/回復波','After acting, heal every other ally in this lane by 1 HP./行動後，同路所有其他友軍恢復 1 點生命。','Support/支援','✚'],
 cleave:['Cleave/裂擊','After a normal hit, deal 1 damage to an enemy immediately behind the target./普通攻擊命中後，目標正後方一格的敵兵受到 1 點傷害。','Attack/攻擊','✦'],
 blast:['Crossfire/交叉火力','After a normal hit, deal 1 damage to the closest enemy in an adjacent lane at the same column./普通攻擊命中後，相鄰路線同欄的一名敵兵受到 1 點傷害。','Attack/攻擊','✦'],
 wings:['Unbound/無拘之翼','Once per battle, remove root at the start of this unit’s action./每場戰鬥一次，於自身行動開始時解除定身。','Mobility/機動','➜'],
 repair:['Field Repair/戰地修補','After acting, grant the weakest other ally in this lane 2 shield./行動後，同路生命比例最低的其他友軍獲得 2 點護盾。','Support/支援','◆'],
 lance:['Driving Lance/震退長槍','Normal hits push a surviving enemy back 1 tile if the tile is empty./普通攻擊命中存活敵兵，後方有空格時擊退 1 格。','Control/控制','➜'],
 valor:['Last Oath/最後誓言','Once per battle, after taking health damage that leaves this unit at half HP or less, gain 2 shield./每場一次，受到生命傷害後剩餘生命不高於一半時獲得 2 點護盾。','Defense/防禦','◆'],
 veil:['Grove Veil/翠林護影','After hitting a unit at distance 2 or more, gain 1 shield./普通攻擊命中距離至少 2 格的敵兵後，獲得 1 點護盾。','Defense/防禦','◆'],
 fury:['Blood Momentum/血戰狂勢','Normal attack kills grant +1 attack, at most twice per battle./普通攻擊擊殺敵兵後攻擊 +1，每場最多觸發兩次。','Growth/成長','✦'],
 death:['Grave Echo/幽墓回響','On final death, deal 2 damage to the nearest enemy in the same lane./最終陣亡時，對同路最近的一名敵兵造成 2 點傷害。','Special/特殊','✧'],
 shell:['Tempered Shell/淬火甲殼','At round end, gain 1 shield if current shield is below 6./輪末若護盾少於 6 點，獲得 1 點護盾。','Defense/防禦','◆'],
 flame:['Flame Spill/烈焰飛濺','After a normal hit, deal 1 damage to each enemy in an adjacent lane at the target column./普通攻擊命中後，相鄰路線同欄的每名敵兵受到 1 點傷害。','Attack/攻擊','✦'],
 despair:['Desperate Power/背水之力','Normal attacks deal +1 damage when this unit is at or below half health./自身生命低於或等於一半時，普通攻擊傷害 +1。','Attack/攻擊','✦'],
 mercy:['Final Grace/終末恩典','On final death, restore 1 HP to the allied commander, up to its starting HP./最終陣亡時，己方指揮官恢復 1 生命，不超過初始上限。','Support/支援','✚'],
 last:['Last Stand/不屈意志','Once per battle, survive a lethal hit at 1 HP after other revival effects./每場一次，在其他復生效果之後，致命傷害時以 1 生命存活。','Special/特殊','◆'],
 sweep:['Sunder Line/破陣連擊','After a normal hit, deal 2 damage to an enemy immediately behind the target./普通攻擊命中後，目標正後方一格的敵兵受到 2 點傷害。','Attack/攻擊','✦'],
 execute:['Execution/終結箭','Normal attacks deal +2 damage to units at or below half health./對剩餘生命低於或等於一半的敵兵，普通攻擊傷害 +2。','Attack/攻擊','➶'],
 victory:['Triumph/凱旋','After a normal attack kills an enemy, heal 2 HP and gain 2 shield./普通攻擊擊殺敵兵後，恢復 2 生命並獲得 2 點護盾。','Growth/成長','✚'],
 restore:['Greater Aid/神恩援護','After acting, heal the weakest other ally in this lane by 2 HP./行動後，同路生命比例最低的其他友軍恢復 2 點生命。','Support/支援','✚'],
 bombard:['Bombardment/戰線轟炸','After a normal hit, deal 1 damage to up to two other enemies in the target lane./普通攻擊命中後，目標所在路線最多兩名其他敵兵各受 1 點傷害。','Attack/攻擊','✦'],
 freedom:['Storm Wings/風暴之翼','Once per battle, remove root or freeze at the start of this unit’s action./每場一次，自身行動開始時解除定身或凍結。','Mobility/機動','➜'],
 fortify:['Rune Sanctuary/符文庇護','After acting, grant the weakest other ally on the battlefield 2 shield./行動後，全場生命比例最低的其他友軍獲得 2 點護盾。','Support/支援','◆'],
 charge:['Royal Charge/王者衝鋒','Normal attacks deal +2 damage after moving at least 2 tiles in this action./本次行動移動至少 2 格後，普通攻擊傷害 +2。','Attack/攻擊','➜'],
 cleanse:['Sanctuary/聖域','After acting, remove root and freeze from the weakest other ally in this lane and heal 1 HP./行動後，解除同路生命比例最低的其他友軍定身及凍結，並回復 1 生命。','Support/支援','✚']
}
const greenByRole=['shield','steady','opening','moveWard','aid','steady','opening','moveWard','shield','opening','moveWard','aid']
const blueByRace=['oath','focus','hunt','renew','iron','scorch','drain','benediction']
const purpleByRole=['guard','pin','far','momentum','wave','cleave','blast','wings','repair','far','lance','wave']
const redByRace=['valor','veil','fury','death','shell','flame','despair','mercy']
const goldByRole=['last','sweep','execute','victory','restore','sweep','bombard','freedom','fortify','execute','charge','cleanse']
const basicNames={0:'First Guard/初擊格擋',1:'Tower Shield/塔盾防護',2:'Longbow Stance/長弓架勢',3:'Swift Ride/疾馳',4:'Lane Healing/同路治療',5:'Shieldbreak/破盾',6:'Siege Stance/砲擊架勢',7:'Swift Wings/迅捷飛翼'}
const raceBaseNames=['Oath Shield/誓約護盾','Elven Sight/精靈視野','Fang Speed/獠牙迅捷','Undying/不死復生','Forged Armor/鍛鐵護甲','Dragon Splash/龍息濺射','Soul Harvest/魂之收割','Dawn Healing/晨曦回復']
function cardRole(i){return roster.indexOf(i)%12}
function baseAbility(i){
 if(dotCard(i))return dotData(dotCards[i].skills[0]);
 const custom=i===envoy?'Courier/信使':i===smith?'Runic Ward/符文護盾':i===bolt?'Soul Pierce/穿魂射擊':i===lancer?'Gryphon Charge/獅鷲衝鋒':i===angel?'Seraphic Healing/熾天回復':null
 let text=skills[i]||'Normal attacks/普通攻擊'
 if(i===2)text='On deployment, gain 1 extra range until the end of the round./入場時增加 1 格射程，持續至輪末。'
 if(i===6)text='Range 3; normal attacks only if this unit did not move./射程 3 格；本次行動未移動才能普通攻擊。'
 if(i===3)text='Move 2 tiles, plus 1 when no enemy is ahead in this lane./基礎移動 2 格；同路前方無敵兵時多移動 1 格。'
 if(i===7)text='Base movement is 3 tiles; occupied tiles still block movement./基礎移動 3 格；有單位佔據的格子仍會阻擋移動。'
 if(i===smith)text='On deployment, grant the frontmost other ally in this lane 2 shield./入場時，同路最前方的其他友軍獲得 2 點護盾。'
 if(i===angel)text='On deployment, heal all other allies by 2 HP./入場時，所有其他友軍恢復 2 點生命。'
 if(i===lancer)text='Normal attacks deal +2 damage after moving at least 2 tiles./本次行動移動至少 2 格後，普通攻擊傷害 +2。'
 if(i===4)text='After acting, heal one injured other ally in this lane by 2 HP./行動後，治療同路一名受傷的其他友軍 2 生命。'
 if(i===5)text='Remove all shield from the target before a normal attack deals damage./普通攻擊造成傷害前，移除目標全部護盾。'
 return [custom||basicNames[i]||raceBaseNames[tribes[i]]||'Innate/天賦',text,'Innate/固有','✧']
}
function skillKeys(i){if(!troop(i))return [];if(dotCard(i))return dotCards[i].skills;let j=cardRole(i),r=tribes[i];return ['base',greenByRole[j],blueByRace[r],purpleByRole[j],redByRace[r],goldByRole[j]]}
function skillData(i,k){return k==='base'?baseAbility(i):/^[A-Z][0-9]{2}$/.test(k)?dotData(k):abilityBook[k]}
function unitRank(u){return Math.max(0,Math.min(5,u?.q??0))}
function rankSkill(u,k){const j=skillKeys(u.i).indexOf(k);return j>=(dotUnit(u)?0:1)&&unitRank(u)>=j}
function showAbility(u,k){
 if(!u||!troop(u.i))return
 const data=skillData(u.i,k);if(!data)return
 if(g){g.skillLog??=[];g.skillLog.push({i:u.i,k,q:unitRank(u),e:u.e});if(g.skillLog.length>16)g.skillLog.shift()}
 if(typeof skillFX==='function')skillFX(u.k,tr(data[0]),data[3],dotUnit(u)?Math.max(0,dotCards[u.i].skills.indexOf(k)):unitRank(u))
}
function rankProc(u,k,fn){if(rankSkill(u,k)){fn();showAbility(u,k);return true}return false}
function otherAllies(u,same=true){return g.units.filter(v=>v!==u&&v.e===u.e&&(!same||lane(v.k)===lane(u.k)))}
function weakest(u,same=true,injured=false){return otherAllies(u,same).filter(v=>!injured||v.h<v.full).sort((a,b)=>a.h/a.full-b.h/b.full||a.k-b.k)[0]}
function frontAlly(u){return otherAllies(u).sort((a,b)=>(u.e?1:-1)*(a.k-b.k))[0]}
function rankDeploy(u){
 if(dotUnit(u))return dotDeploy(u);
 rankProc(u,'shield',()=>u.s++)
 rankProc(u,'iron',()=>u.s+=2)
 const f=frontAlly(u);if(f)rankProc(u,'oath',()=>f.s++)
}
function rankActionStart(u){
 if(dotUnit(u))return dotActionStart(u);
 if(u.root&&!u.wingsUsed&&rankProc(u,'wings',()=>{u.root=false;u.wingsUsed=true})){}
 if((u.root||u.frozen)&&!u.freedomUsed)rankProc(u,'freedom',()=>{u.root=u.frozen=false;u.freedomUsed=true})
}
function rankMoved(u,steps){if(dotUnit(u))return;if(steps>=2)rankProc(u,'moveWard',()=>u.s++)}
function rankAttackDamage(u,v,amount,steps,dist){
 if(dotUnit(u))return dotAttackDamage(u,v,amount,steps,dist);
 if(u.dotBuff?.until>=g.round){amount+=u.dotBuff.n;delete u.dotBuff}if(v?.dotMark?.until>=g.round&&v.dotMark.source!==u){amount++;delete v.dotMark}
 const boost=(k,n)=>{if(rankSkill(u,k)){amount+=n;showAbility(u,k)}}
 if(!steps)boost('steady',1)
 if(!u.openingUsed&&rankSkill(u,'opening')){u.openingUsed=true;boost('opening',1)}
 if(v?.s>0)boost('focus',1)
 if(v&&dist>=2)boost('far',1)
 if(steps>=2){boost('momentum',1);boost('charge',2)}
 if(u.h*2<=u.full)boost('despair',1)
 if(v&&v.h*2<=v.full)boost('execute',2)
 return amount
}
function rankAfterHit(u,v,dist,beforeHP,targetK){
 if(dotUnit(u))return dotAfterHit(u,v,dist,beforeHP,targetK);
 if(!v||!g.units.includes(u))return
 const alive=g.units.includes(v),dir=u.e?-1:1
 if(alive){
  rankProc(u,'scorch',()=>{v.scorch=true;v.burn=Math.max(v.burn||0,1)})
  rankProc(u,'pin',()=>v.root=true)
 }
 if(v.h<beforeHP&&u.h<u.full)rankProc(u,'drain',()=>heal(u,1))
 if(dist>=2)rankProc(u,'veil',()=>u.s++)
 if(!alive){
  rankProc(u,'hunt',()=>u.s+=2)
  if((u.furyCount||0)<2)rankProc(u,'fury',()=>{u.a++;u.furyCount=(u.furyCount||0)+1})
  rankProc(u,'victory',()=>{heal(u,2);u.s+=2})
 }
 const rearK=targetK+dir
 if(rearK>=0&&rearK<27&&lane(rearK)===lane(targetK)){
  const rear=at(rearK);if(rear&&rear.e!==u.e){rankProc(u,'cleave',()=>hurt(rear,1));if(g.units.includes(rear))rankProc(u,'sweep',()=>hurt(rear,2))}
 }
 const adjacent=g.units.filter(x=>x.e!==u.e&&Math.abs(x.k-targetK)===9)
 if(adjacent.length){rankProc(u,'blast',()=>hurt(adjacent[0],1));rankProc(u,'flame',()=>adjacent.forEach(x=>hurt(x,1)))}
 const others=g.units.filter(x=>x!==v&&x.e!==u.e&&lane(x.k)===lane(targetK)).sort((a,b)=>Math.abs(a.k-targetK)-Math.abs(b.k-targetK)).slice(0,2)
 if(others.length)rankProc(u,'bombard',()=>others.forEach(x=>hurt(x,1)))
 if(alive&&g.units.includes(v)&&rearK>=0&&rearK<27&&lane(rearK)===lane(targetK)&&!at(rearK))rankProc(u,'lance',()=>v.k=rearK)
}
function rankAfterAction(u){
 if(dotUnit(u))return dotAfterAction(u);
 if(!g.units.includes(u))return
 const a=weakest(u,true,true);if(a)rankProc(u,'aid',()=>heal(a,1))
 const laneFriends=otherAllies(u).filter(x=>x.h<x.full);if(laneFriends.length)rankProc(u,'wave',()=>laneFriends.forEach(x=>heal(x,1)))
 const f=weakest(u);if(f){rankProc(u,'benediction',()=>f.s++);rankProc(u,'repair',()=>f.s+=2);if(f.root||f.frozen||f.h<f.full)rankProc(u,'cleanse',()=>{f.root=f.frozen=false;heal(f,1)})}
 const wounded=weakest(u,true,true);if(wounded)rankProc(u,'restore',()=>heal(wounded,2))
 const global=weakest(u,false);if(global)rankProc(u,'fortify',()=>global.s+=2)
}
function rankIncoming(u,n){
 if(n>0&&u.guardRound!==g.round&&rankSkill(u,'guard')){u.guardRound=g.round;n=Math.max(0,n-1);showAbility(u,'guard')}
 return n
}
function rankHurt(u,oldHP){if(g.units.includes(u)&&u.h>0&&u.h<oldHP&&u.h*2<=u.full&&!u.valorUsed)rankProc(u,'valor',()=>{u.valorUsed=true;u.s+=2})}
function rankSurvive(u){return !u.lastUsed&&rankProc(u,'last',()=>{u.lastUsed=true;u.h=1})}
function rankFinalDeath(u){
 if(dotUnit(u))return dotDeath(u);
 const target=g.units.filter(v=>v.e!==u.e&&lane(v.k)===lane(u.k)).sort((a,b)=>Math.abs(a.k-u.k)-Math.abs(b.k-u.k))[0]
 if(target)rankProc(u,'death',()=>hurt(target,2))
 if(g.hp&&g.hp[u.e]< (g.heroMax?.[u.e]??(u.e?enemyHP(g.i):heroHP())))rankProc(u,'mercy',()=>g.hp[u.e]++)
}
function rankRoundEnd(){
 for(const u of g.units.slice()){const spellFire=u.spellBurnTurns>0&&u.spellBurnDamage>=1;spellBurnEnd(u);if(dotEnabled())dotRoundEnd(u,spellFire)}
 for(const u of g.units.slice())if(g.units.includes(u)){
  if(dotUnit(u))continue;
  if(u.h*2<=u.full&&u.h<u.full)rankProc(u,'renew',()=>heal(u,1))
  if(u.s<6)rankProc(u,'shell',()=>u.s++)
 }
}
// Rank tree UI shares the exact skill data and unlock checks used by battle.
function skillCount(i,q){return troop(i)?Math.max(0,Math.min(6,q+1)):0}
function skillPips(i,q){return troop(i)?'<em class="skillPips" aria-label="'+skillCount(i,q)+' '+t('skills','技能')+'">'+skillCount(i,q)+'<i>✧</i></em>':''}
// One readable dossier, all six effects visible without opening individual tabs.
function skillLock(){return '<svg class="skillLock" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>'}
function skillTreeContent(i,q,k){
 const keys=skillKeys(i),selected=Number.isInteger(k)?k:-1
 const rows=keys.map((id,j)=>{
  const d=skillData(i,id),unlocked=j<=q,status=unlocked?t('Unlocked','已解鎖'):t('Locked','未解鎖')
  return '<li class="skillEntry q'+j+(unlocked?' unlocked':' sealed')+(j===selected?' focused':'')+'" aria-label="'+tr(ranks[j])+' · '+tr(d[0])+' · '+status+'"><span class="skillBullet" aria-hidden="true"></span><div class="skillEntryIdentity"><strong>'+tr(d[0])+'</strong><small>'+tr(ranks[j])+'</small></div><p class="skillEntryEffect">'+tr(d[1])+'</p><span class="skillEntryState" title="'+status+'">'+(unlocked?'':skillLock())+'</span></li>'
 }).join('')
 return '<div class="skillTreeHead"><strong>'+t('Skills','技能詳情')+'</strong><b>'+skillCount(i,q)+' / 6 '+t('unlocked','已解鎖')+'</b></div><ul class="skillDossier">'+rows+'</ul>'
}
function skillTree(i,q,k){return '<section class="skillTree">'+skillTreeContent(i,q,k)+'</section>'}
function battleSkillNames(i,q){
 const skills=skillKeys(i).slice(0,skillCount(i,q)).map((id,j)=>'<button type="button" class="battleSkillName q'+j+'" title="'+tr(ranks[j])+' · '+t('View skill details','查看技能詳情')+'" onclick="viewSkillTree('+i+','+q+','+j+')">'+tr(skillData(i,id)[0])+'</button>')
 const rows=[skills.slice(0,3),skills.slice(3,6)].filter(r=>r.length)
 return '<div class="readoutSkills" aria-label="'+t('Unlocked skills','已解鎖技能')+'">'+rows.map(r=>'<div class="battleSkillRow">'+r.join('')+'</div>').join('')+'</div>'
}
function viewSkillTree(i,q,k){if(!troop(i)||lock)return;modal('<section class="skillModal q'+q+'"><header><div class="skillModalArt">'+img(i)+'</div><div><small>'+t('Unit abilities','士兵技能')+'</small><h2>'+N(i)+'</h2></div>'+btn(t('Close','關閉'),'closeBox()','roundel')+'</header>'+skillTree(i,q,k)+'</section>')}
function forgeSkillPreview(i,q){if(!troop(i))return '';const next=q<5?skillData(i,skillKeys(i)[q+1]):null
 return '<div class="forgeSkillPreview"><div><small>'+skillCount(i,q)+' / 6 '+t('skills active','項技能已解鎖')+'</small><strong>'+(next?t('Next: ','下一階：')+tr(next[0]):t('All skills unlocked','所有技能已解鎖'))+'</strong>'+(next?'<p>'+tr(next[1])+'</p>':'')+'</div>'+btn(t('Skill tree','技能一覽'),'viewSkillTree('+i+','+q+','+Math.max(0,Math.min(5,q+1))+')','roundel')+'</div>'
}

// Finite chapter-specific enemy decks: quality and tactical composition, not extra hero HP.
const enemyRankCaps=[0,1,1,2,2,3,3,4,4,5]
const enemyFactions=[2,0,3,0,5,6,4,1,7,5]
function enemyDeckPlan(stage){
 const c=Math.min(9,chap(stage)),cap=enemyRankCaps[c],race=enemyFactions[c],alt=enemyFactions[(c+2)%10]
 const roles=[0,0,2,1,3,0,2,4,1,3,5,0,2,4,8,1,7,9,5,6,10,11,0,2]
 const cards=roles.map((r,j)=>{
  let i=stage===10&&j===0?0:code(j%5===4||j>3&&(j+stage)%7===0?alt:race,r)
  let q=Math.max(0,cap-(j%6===0?0:1)-(c>=3&&j%3!==0?1:0))
  if(stage===10&&j===0)q=0
  if(stage===20&&[5,8,11,13,14,17].includes(j))i=4
  return {i,q}
 })
 const spells=c<3?[110,107,109,8,9,10]:c<6?[110,107,109,111,112,105]:[110,112,111,114,120,121]
 // Opening hand: affordable units, followed by varied reinforcement and utility.
 const tail=cards.splice(4)
 spells.forEach((i,j)=>tail.splice(Math.min(tail.length,3+j*4),0,{i,q:Math.max(0,cap-(j%3===0?0:1)-(c>=3&&j%3!==0?1:0))}))
 return cards.concat(tail)
}
function initEnemyDeck(stage){
 const deck=enemyDeckPlan(stage)
 g.enemyHand=deck.splice(0,5);g.enemyPile=deck;g.enemyMana=0;g.enemyPlayed=[]
}
function drawEnemyCards(n,limit=8){while(n--&&g.enemyPile?.length&&g.enemyHand.length<limit)g.enemyHand.push(g.enemyPile.shift())}
function enemySpellMoves(card){
 const i=card.i,q=spellRank(card.q),s=spellStats(i,q),def=spellDefs[i],moves=[]
 if(!def)return moves
 const scope=def[0],kind=def[1],friends=spellSide(1),foes=spellSide(0)
 const anchors=scope==='friend'||scope==='friendLane'?friends:scope==='enemy'||scope==='enemyLane'?foes:[{k:range(27).find(k=>row(k))??0}]
 const damageScore=(u,n,strip=false)=>n>0?Math.min(n,u.h+(strip?0:u.s||0))*.7+(u.h+(strip?0:u.s||0)<=n?2.1:0)+effectiveAttack(u)*.12+(u.k%9)*.12:0
 const need=(u,n)=>Math.min(n,Math.max(0,u.full-u.h))
 const rootGain=(u,n)=>Math.max(0,Math.min(spellControlCap(u),n)-(Number(u.root)||0))
 const freezeGain=(u,n)=>Math.max(0,Math.min(spellControlCap(u),n)-(Number(u.frozen)||0))
 const menace=u=>Math.max(.5,effectiveAttack(u)*.38+(u.k%9)*.27)
 const scored=new Set()
 for(const a of anchors){
  const k=a.k;if(!spellLegal(i,k,1))continue
  const group=spellTargets(i,k,1),target=at(k)
  if(['enemyLane','friendLane'].includes(scope)&&kind!=='lightning'){const key=lane(k);if(scored.has(key))continue;scored.add(key)}
  let score=0
  switch(kind){
  case 'shield':score=group.reduce((n,u)=>n+(foes.some(v=>lane(v.k)===lane(u.k))?Math.max(0,Math.min(s.shield,10-(u.s||0)))*.58+(u.h<=3?1:0):0),0);break
  case 'fire':case 'meteor':score=group.reduce((n,u)=>n+damageScore(u,s.damage)+Math.max(0,s.burnTurns*s.burnDamage-(u.spellBurnTurns||0)*(u.spellBurnDamage||0))*.35,0);break
  case 'damage':score=group.reduce((n,u)=>n+damageScore(u,s.damage),0);break
  case 'lightning':score=group.reduce((n,u)=>n+damageScore(u,s.damage+(u===target?s.bonusDamage:0)),0);break
  case 'volley':{const front=range(3).map(l=>spellFront(group.filter(u=>lane(u.k)===l),0));score=group.reduce((n,u)=>n+damageScore(u,s.damage+(front.includes(u)?s.frontDamage:0)),0);break}
  case 'strip':score=group.reduce((n,u)=>n+damageScore(u,s.damage,true)+Math.min(u.s||0,8)*.65,0);break
  case 'root':score=group.reduce((n,u)=>n+damageScore(u,s.damage)+rootGain(u,s.root)*menace(u),0);break
  case 'freeze':score=group.reduce((n,u)=>n+damageScore(u,s.damage)+freezeGain(u,s.freeze)*(menace(u)+1),0);break
  case 'vortex':score=group.reduce((n,u)=>n+rootGain(u,s.root)*menace(u)+Math.min(effectiveAttack(u),Math.max(0,s.weaken-spellWeakenAmount(u,'vortex')))*.55,0);break
  case 'weaken':score=group.reduce((n,u)=>n+Math.min(effectiveAttack(u),Math.max(0,s.weaken-spellWeakenAmount(u,'silence')))*Math.min(3,s.weakenTurns)*.65,0);break
  case 'push':score=group.reduce((n,u)=>{let possible=0;for(;possible<s.push;possible++){const next=u.k-possible-1;if(next<0||lane(next)!==lane(u.k)||at(next))break}return n+possible*(.28+menace(u)*.28)+(possible<s.push?damageScore(u,s.collision):0)},0);break
  case 'heal':score=group.reduce((n,u)=>n+need(u,s.heal)*1.05,0);break
  case 'bless':{const weakest=spellWeakest(group);score=group.reduce((n,u)=>n+need(u,s.heal+(u===weakest?s.weakHeal:0))*.95,0);break}
  case 'rally':{const front=spellFront(group,1);score=group.reduce((n,u)=>n+Math.max(0,Math.min(s.attack,3-(u.spellRally||0)))*1.25+(u===front?Math.max(0,Math.min(s.frontAttack,2-(u.spellRallyExtra||0)))*1.1:0),0);break}
  case 'move':score=group.reduce((n,u)=>n+Math.max(0,Math.min(s.move,3-(u.spellMove||0)))*.85+(s.nextMove>=(u.spellMoveNext||0)+1?.55:0),0);break
  case 'range':score=group.reduce((n,u)=>n+Math.max(0,Math.min(s.range,3-(u.spellRange||0)))*1.2+(s.nextRange>=(u.spellRangeNext||0)+1?.55:0),0);break
  case 'draw':score=Math.min(s.draw,g.enemyPile?.length||0,Math.max(0,12-(g.enemyHand?.length||0)+1))*(g.enemyHand?.length<=3?1.55:.75);break
  case 'heroHeal':score=Math.min(s.heroHeal,(g.heroMax?.[1]??enemyHP(g.i))-g.hp[1])*1.05;break
  }
  if(score>.6)moves.push({k,score:2+score,act:()=>applySpell(i,q,k,1)})
 }
 return moves
}
function enemyUnitMoves(card){
 const {i,q}=card,[cost,,,m,r]=stats[i],a=dotCard(i)?atk(i,q):stats[i][1],h=dotCard(i)?life(i,q):stats[i][2],c=chap(g.i),moves=[]
 for(const k of range(27)){
  if(!row(k)||at(k)||k%9!==8&&(c<2||k%9!==7||!at(k+1)?.e))continue
  const friends=g.units.filter(v=>v.e&&lane(v.k)===lane(k)),foes=g.units.filter(v=>!v.e&&lane(v.k)===lane(k))
  const closest=foes.reduce((n,v)=>Math.min(n,Math.abs(k-v.k)),9)
  const pressure=foes.reduce((n,v)=>n+effectiveAttack(v)+(v.k%9)*.5,0)
  const frontline=friends.some(v=>v.k<k),role=cardRole(i)
  let score=2+q*.5+a*.4+h*.24-cost*.36+Math.min(3,pressure*.35)-friends.length*.65
  if(!friends.length)score+=1.1
  if(closest<=3&&!frontline)score+=h*.22-r*.35
  if(frontline&&r>1)score+=1.6
  if(role===4||role===11)score+=friends.some(v=>v.h<v.full)?2:-.7
  if(g.i===20&&i===4)score+=2
  if(!foes.length&&m>=2)score+=1
  if(g.i===10&&g.round===1&&i===0)score+=10
  moves.push({k,score,act:()=>add(i,k,1,q,true)})
 }
 return moves
}
function enemyPlayTurn(){
 if(!g.enemyHand)initEnemyDeck(g.i)
 const c=chap(g.i)
 if(g.round>1)drawEnemyCards(c>=6&&g.round%3===0?2:1)
 let budget=Math.min(max(),c<3?6:c<6?8:10),spellPlayed=false
 if(g.i===99&&g.round%2===0){g.enemyMana=budget;return}
 const plays=c<3||g.round<=2||g.round%4!==0||g.i===99?1:2
 for(let j=0;j<plays;j++){
  let candidates=[]
  g.enemyHand.forEach((card,index)=>{
   const cost=stats[card.i][0];if(cost>budget||spell(card.i)&&spellPlayed) return
   const list=troop(card.i)?enemyUnitMoves(card):enemySpellMoves(card)
   for(const move of list)candidates.push({...move,card,index,cost})
  })
  candidates.sort((a,b)=>b.score-a.score||a.index-b.index||a.k-b.k)
  const choice=candidates[0];if(!choice)break
  g.enemyHand.splice(choice.index,1);budget-=choice.cost
  if(spell(choice.card.i)){spellPlayed=true;if(typeof skillFX==='function')skillFX(choice.k,N(choice.card.i),'✦',choice.card.q);if(typeof castSpellGrowth==='function')void castSpellGrowth(choice.card.i,choice.k,1).catch(()=>{})}
  choice.act();g.enemyPlayed.push({i:choice.card.i,q:choice.card.q,k:choice.k,round:g.round})
 }
 g.enemyMana=budget
}

// One pool shared by the whole roster. Derive earned points from first-clear
// records rather than storing a second counter that could drift from the save.
const commandCosts=[5,10,15,20,25,25]
const commandValues=[
 [[3,4,6,8,11,15,20]],
 [[2,3,4,6,8,11,15]],
 [[4,5,7,10,13,17,22]],
 [[1,2,3,4,4,5,6],[1,1,1,1,0,0,0]],
 [[2,3,4,6,8,10,14]],
 [[1,2,3,4,6,8,10],[1,1,2,2,3,3,4]],
 [[2,3,5,7,9,12,16],[0,1,2,3,4,6,8]],
 [[4,6,8,11,15,20,26]],
 [[1,1,2,2,3,3,4],[1,2,3,4,5,7,9]],
 [[2,3,4,6,8,11,15],[2,2,3,3,4,5,9]],
 [[2,4,6,8,12,16,22],[0,0,1,2,3,4,6]],
 [[1,1,2,2,3,3,4],[0,1,2,3,4,6,8]]
]
function commandLevel(i){return Math.max(0,Math.min(6,Math.floor(Number(p.commandRanks?.[i])||0)))}
function commandEarned(){return testActive()?100:range(100).filter(i=>Number(p.stars?.[i])>0).length}
function commandSpent(){return range(12).reduce((sum,i)=>sum+commandCosts.slice(0,commandLevel(i)).reduce((a,b)=>a+b,0),0)}
function commandPoints(){return Math.max(0,commandEarned()-commandSpent())}
function commandNumbers(i,lv=commandLevel(i)){return commandValues[i].map(row=>row[lv])}
function commandDescription(i,lv=commandLevel(i)){
 const [a,b]=commandNumbers(i,lv)
 if(lv===0)return tr(commanderDetail[i])
 return [
  t('Grant an ally '+a+' shield.','指定友軍，獲得 '+a+' 點護盾。'),
  t('Deal '+a+' damage to an enemy.','指定敵兵，造成 '+a+' 點傷害。'),
  t('Restore '+a+' HP to an ally.','指定友軍，恢復 '+a+' 點生命。'),
  t('Draw up to '+a+' cards'+(b?', then discard one.':'.')+' Hand limit applies.','抽取最多 '+a+' 張牌'+(b?'，再棄 1 張。':'，無須棄牌。')+' 受手牌上限限制。'),
  t('Ally counterattacks for '+a+' when hit.','友軍受擊時反擊 '+a+' 點傷害。'),
  t('Root an enemy for '+b+' actions and deal '+a+' damage.','定身敵兵 '+b+' 次行動，造成 '+a+' 點傷害。'),
  t('Remove root, freeze and burn. Heal '+a+' HP and gain '+(b||0)+' shield.','解除定身、冰封、燃燒，恢復 '+a+' 點生命並獲得 '+(b||0)+' 盾。'),
  t('Sacrifice an ally; each enemy in its lane takes '+a+' damage.','犧牲友軍，同路敵兵各受 '+a+' 點傷害。'),
  t('Grant an ally +'+a+' move and +'+b+' attack.','友軍移動 +'+a+'、攻擊 +'+b+'。'),
  t('Deal '+a+' damage to up to '+b+' consecutive enemies in the lane.','同路目標及後方最多共 '+b+' 名敵兵各受 '+a+' 點傷害。'),
  t('Revive last fallen ally with up to '+a+' HP and '+b+' shield.','復活最後陣亡友軍，最多恢復 '+a+' 點生命並獲得 '+b+' 盾。'),
  t('Freeze enemy for '+a+' actions and deal '+b+' damage.','冰封敵兵 '+a+' 次行動，造成 '+b+' 點傷害。')
 ][i]
}
function commandProgress(i,compact=false){
 const lv=commandLevel(i),cost=commandCosts[lv]||0,points=commandPoints(),fill=cost?Math.min(points,cost):0
 const text=lv===6?t('Max level','已滿級'):points>=cost?t('Ready · '+cost+' pts','可強化 · '+cost+' 點'):t((cost-points)+' pts needed','尚缺 '+(cost-points)+' 點')
 if(compact)return '<div class="commandProgress compactProgress'+(lv===6?' maxed':'')+'"><div><strong>Lv.'+lv+'</strong><small>'+ (cost?fill+' / '+cost:t('MAX','滿級'))+'</small></div><div class="commandMeter" role="progressbar" aria-label="'+t('Points toward next level','下一階強化點數')+'" aria-valuemin="0" aria-valuemax="'+(cost||1)+'" aria-valuenow="'+(cost?fill:1)+'"><i style="width:'+(cost?100*fill/cost:100)+'%"></i></div><small class="meterCount">'+(lv===6?t('Max level','已滿級'):points>=cost?t('Ready','可強化'):t((cost-points)+' pts left','尚缺 '+(cost-points)+' 點'))+'</small></div>'
 return '<div class="commandProgress'+(lv===6?' maxed':'')+'"><div><strong>Lv.'+lv+'</strong><small>'+text+'</small></div><div class="commandMeter" role="progressbar" aria-label="'+t('Points toward next level','下一階強化點數')+'" aria-valuemin="0" aria-valuemax="'+(cost||1)+'" aria-valuenow="'+(cost?fill:1)+'"><i style="width:'+(cost?100*fill/cost:100)+'%"></i></div><small class="meterCount">'+(cost?fill+' / '+cost+' '+t('pts','點'):'Lv.6')+'</small></div>'
}
function commandTraining(i=p.hero,upgraded=false){
 if(g||!Number.isInteger(i)||i<0||i>=heroes.length)return
 const rail=$('commanderRail');if(rail&&Number.isFinite(rail.scrollLeft))commanders.railReturn=rail.scrollLeft
 const lv=commandLevel(i),points=commandPoints(),cost=commandCosts[lv],ready=available(i)
 const preview=Math.min(6,lv+1)
 const ranks=commandCosts.map((n,j)=>'<button type="button" class="trainRank '+(j<lv?'done':j===lv?'next':'')+(j+1===preview?' previewed':'')+'" data-preview-level="'+(j+1)+'" aria-label="'+t('Preview level ','預覽等級 ')+(j+1)+'" aria-pressed="'+(j+1===preview)+'" onclick="previewCommandRank('+i+','+(j+1)+')"><strong>Lv.'+(j+1)+'</strong><i aria-hidden="true">✦</i><small>'+n+'</small></button>').join('')
 const state=lv===6?t('Maximum level','已達最高階'):!ready?t('Commander locked','指揮官尚未解鎖'):points<cost?t('Need '+(cost-points)+' more points','還需 '+(cost-points)+' 點'):t('Train to Lv.'+(lv+1)+' · '+cost+' points','強化至 Lv.'+(lv+1)+' · 消耗 '+cost+' 點')
 const success=upgraded?'<div class="trainSuccess" role="status">✦ '+t('Training complete','強化成功')+' · Lv.'+lv+'</div>':''
 modal('<section class="commandTraining'+(upgraded?' justTrained':'')+'" data-commander="'+i+'"><header><h2>'+tr(heroes[i])+' · '+t('Training','強化')+'</h2><div class="trainBalance"><small>'+t('Remaining points','剩餘點數')+'</small><strong>✦ '+points+'</strong></div>'+btn(t('Back','返回'),'commanders()','roundel')+'</header><div class="trainBody"><div class="trainPortrait" style="--hero-accent:'+commanderTones[i]+'">'+face(i)+'<h3>'+tr(heroes[i])+'</h3><b>Lv.'+lv+'</b>'+success+'</div><div class="trainReport"><div class="trainSteps">'+ranks+'</div><h3 class="trainingSkillTitle">'+commanderIcon(i)+tr(powers[i])+' · '+t('Skill progression','技能成長')+'</h3><div class="trainTerms">'+commandTerms()+'</div><div class="trainCompare"><article><small>'+t('Current','目前效果')+' · Lv.'+lv+'</small><p>'+commandDescription(i,lv)+'</p></article>'+'<article class="trainNext" aria-live="polite"><small>'+t('Preview effect','預覽效果')+' · Lv.'+preview+'</small><p>'+commandDescription(i,preview)+'</p></article>'+'</div>'+commandProgress(i)+'<div class="trainActions">'+btn(state,'upgradeCommander('+i+')','gold',!ready||lv===6||points<cost)+'</div></div></div></section>')
}
function previewCommandRank(i,level){
 if(!Number.isInteger(i)||i<0||i>=heroes.length||!Number.isInteger(level)||level<1||level>6)return
 const panel=document.querySelector('.commandTraining[data-commander="'+i+'"]')
 if(!panel)return
 for(const button of panel.querySelectorAll('.trainSteps button[data-preview-level]')){
  const chosen=Number(button.dataset.previewLevel)===level
  button.classList.toggle('previewed',chosen);button.setAttribute('aria-pressed',String(chosen))
 }
 const preview=panel.querySelector('.trainNext')
 if(preview){preview.querySelector('small').textContent=t('Preview effect','預覽效果')+' · Lv.'+level;preview.querySelector('p').textContent=commandDescription(i,level)}
}
function upgradeCommander(i){
 if(g||!Number.isInteger(i)||i<0||i>=heroes.length||!available(i))return
 const lv=commandLevel(i);if(lv>=6||commandPoints()<commandCosts[lv])return
 p.commandRanks??={};p.commandRanks[i]=lv+1;save();commandTraining(i,true);sound(680,.2,1200)
}
function confirmCommandReset(i=-1){
 if(g||!commandSpent())return
 const rail=$('commanderRail');if(rail&&Number.isFinite(rail.scrollLeft))commanders.railReturn=rail.scrollLeft
 modal('<section class="commandReset"><h2>'+t('Reset training?','重置指揮官強化？')+'</h2><p>'+t('All commanders return to their untrained state. You recover every point.','所有指揮官回到未強化狀態，返還全部強化點數。')+'</p><strong>✦ '+commandSpent()+'</strong><footer>'+btn(t('Cancel','取消'),'commanders()','roundel')+btn(t('Refund points','返還點數'),'resetCommanderPoints(-1)','gold')+'</footer></section>')
}
function resetCommanderPoints(i){
 if(g)return
 p.commandRanks={};save();if(i>=0)commandTraining(i);else commanders()
}
function commandShort(i){
 const [a,b]=commandNumbers(i)
 return [
 t('Ally shield +'+a,'友軍護盾 +'+a),t('Enemy · '+a+' dmg','敵兵 '+a+' 點傷害'),t('Heal ally · '+a+' HP','友軍恢復 '+a+' 點生命'),
 t('Draw '+a+(b?' · discard 1':''),'抽 '+a+(b?' · 棄 1':'')),t('Counter '+a,'反擊 '+a+' 傷'),
 t('Root '+b+' · '+a+' damage','定身 '+b+' · 傷害 '+a),t('Cleanse · heal '+a+(b?' · shield '+b:''),'淨化 · 回血 '+a+(b?' · 護盾 '+b:'')),
 t('Sacrifice · '+a+' lane dmg','犧牲 · 同路傷害 '+a),t('Move +'+a+' · ATK +'+b,'移動 +'+a+' · 攻擊 +'+b),t(b+' targets · '+a+' damage',b+' 名目標 · '+a+' 傷害'),
 t('Revive · '+a+' HP'+(b?' · '+b+' shield':''),'復活 · '+a+' 血'+(b?' · '+b+' 盾':'')),t('Freeze '+a+(b?' · '+b+' damage':''),'冰封 '+a+(b?' · 傷害 '+b:''))
 ][i]
}

function commanderIcon(i){return '<span class="commanderIcon" aria-hidden="true" style="--icon-x:'+(i%4*100/3)+'%;--icon-y:'+(Math.floor(i/4)*50)+'%"></span>'}

// Dot V1.0: exact existing card IDs, base statistics and six skill slots.
const dotCards={"0":{"name":"哨兵","id":0,"stats":[1,1,4,1,1],"type":"physical","art":"年輕斥衛、破舊圓盾、短劍、赤披風","skills":["B01","T02","H02","T11","H03","H05"]},"1":{"name":"塔盾衛","id":1,"stats":[2,1,7,1,1],"type":"physical","art":"厚實塔盾與獅紋、遮頰兜鍪、重步兵","skills":["B01","H02","T01","T20","H06","G01"]},"16":{"name":"誓約弓手","id":16,"stats":[3,2,4,1,3],"type":"physical","art":"王國游擊弓、木護腕、羽箭筒","skills":["B03","T13","H01","T03","T17","G03"]},"17":{"name":"誓約騎兵","id":17,"stats":[2,2,3,2,1],"type":"physical","art":"栗馬輕騎、短矛、布面半甲","skills":["B04","H01","T15","T07","H04","G04"]},"4":{"name":"祭司","id":4,"stats":[3,1,5,1,2],"type":"magic","art":"旅行祭司、聖油瓶、金線白袍","skills":["B05","T10","T16","T19","H03","G05"]},"18":{"name":"誓約斧手","id":18,"stats":[4,4,6,1,1],"type":"physical","art":"長柄雙刃斧、鍊甲、護肩","skills":["B06","H01","T21","T01","H04","G06"]},"19":{"name":"誓約砲手","id":19,"stats":[6,5,8,1,3],"type":"physical","art":"野戰銅砲、砲架與背負火藥庫","skills":["B07","T14","T03","T04","H03","G07"]},"20":{"name":"誓約飛翼","id":20,"stats":[2,1,3,3,1],"type":"physical","art":"王國獵隼、腳環與輕甲","skills":["B08","T23","T05","H01","T15","G08"]},"21":{"name":"誓約工匠","id":21,"stats":[3,2,5,1,1],"type":"physical","art":"攻城工匠、木夾具、腰掛鎚","skills":["B09","T11","T22","T10","H02","G09"]},"22":{"name":"誓約弩手","id":22,"stats":[4,3,6,1,3],"type":"physical","art":"鋼弩老兵、旋柄、皮甲","skills":["B10","T13","T03","H01","T12","G10"]},"23":{"name":"獅鷲槍騎","id":23,"stats":[5,4,8,2,1],"type":"physical","art":"獅鷲全身、騎手長槍、白金護翼","skills":["B11","T15","H01","T20","H06","G11"]},"24":{"name":"誓約聖者","id":24,"stats":[7,4,11,1,2],"type":"magic","art":"王室聖殿騎士、雙手聖劍與深紅長袍","skills":["B12","T19","T16","H03","H04","A06"]},"25":{"name":"翠林衛士","id":25,"stats":[1,1,3,2,1],"type":"physical","art":"樹皮輕盾衛、鹿角肩框","skills":["B01","E02","E03","T05","T02","H05"]},"26":{"name":"翠林槍手","id":26,"stats":[2,1,5,1,2],"type":"physical","art":"藤枝長槍、葉紋圓盾","skills":["B02","E01","T07","E02","T03","G02"]},"2":{"name":"長弓手","id":2,"stats":[3,2,4,1,4],"type":"physical","art":"長耳女性獵弓、銀髮或赤髮、箭羽","skills":["B03","E01","E03","T17","T13","E05"]},"27":{"name":"精靈信使","id":27,"stats":[2,1,3,3,1],"type":"physical","art":"輕裝精靈與疾鹿、翻卷信筒","skills":["E04","B04","T10","E02","T15","G08"]},"28":{"name":"翠林先知","id":28,"stats":[3,1,4,1,3],"type":"magic","art":"長袍觀星者、月石權杖、星圖","skills":["B05","E06","E03","T16","T19","G12"]},"29":{"name":"翠林斧手","id":29,"stats":[4,3,6,2,1],"type":"physical","art":"雙手月牙斧、獵人短斗篷","skills":["B06","T05","E02","T08","T21","G06"]},"30":{"name":"翠林砲手","id":30,"stats":[6,4,7,1,4],"type":"physical","art":"活木弩砲、藤編底盤、琥珀炮口","skills":["B07","T14","E01","T04","T17","G07"]},"7":{"name":"戰鷹","id":7,"stats":[2,1,3,3,1],"type":"physical","art":"原戰鷹保留猛禽輪廓、新羽紋","skills":["B08","E02","E03","T05","T15","G08"]},"31":{"name":"翠林工匠","id":31,"stats":[3,2,4,1,2],"type":"physical","art":"枝條工匠、天然工具、種子袋","skills":["B09","T09","E06","T11","T16","G09"]},"32":{"name":"穿魂弩手","id":32,"stats":[4,3,5,1,4],"type":"physical","art":"黑木穿魂弩、紫色靈弦、束髮","skills":["B10","E03","T03","E01","T24","G10"]},"33":{"name":"翠林槍騎","id":33,"stats":[5,4,7,3,1],"type":"physical","art":"角鹿戰騎、長槍織葉旗","skills":["B11","E02","T15","E03","T18","G11"]},"34":{"name":"翠林聖者","id":34,"stats":[7,4,10,1,3],"type":"magic","art":"古樹女聖者、白銀樹冠、月光法杖","skills":["B12","E06","T19","T25","T16","G05"]},"35":{"name":"獠牙衛士","id":35,"stats":[1,2,3,2,1],"type":"physical","art":"野豬族盾兵、骨盾、短彎刀","skills":["O01","B01","T01","T06","O04","G01"]},"36":{"name":"獠牙槍手","id":36,"stats":[2,2,5,1,1],"type":"physical","art":"灰綠獸人、鐵首長矛、齒牙胸飾","skills":["B02","O03","T07","T03","O05","G02"]},"37":{"name":"獠牙弓手","id":37,"stats":[3,3,3,1,3],"type":"physical","art":"瘦長狼人弓兵、獸筋弓","skills":["B03","O01","T13","O03","T04","G03"]},"3":{"name":"狼騎兵","id":3,"stats":[2,2,4,2,1],"type":"physical","art":"狼騎兵保留棕狼、骨鎧皮披風","skills":["B04","O01","T15","O03","O04","O06"]},"38":{"name":"獠牙先知","id":38,"stats":[3,2,4,1,2],"type":"magic","art":"獸骨薩滿、圖騰杖、面紋","skills":["B05","T10","O01","T16","O05","G05"]},"39":{"name":"獠牙斧手","id":39,"stats":[4,4,6,2,1],"type":"physical","art":"巨大綠皮斧手、缺口戰斧","skills":["B06","O01","T08","O03","O04","G06"]},"40":{"name":"獠牙砲手","id":40,"stats":[6,5,7,1,3],"type":"physical","art":"巨魔粗鐵火砲、獸骨支架","skills":["B07","O03","T14","T04","O05","G07"]},"41":{"name":"獠牙飛翼","id":41,"stats":[2,2,2,3,1],"type":"physical","art":"巨型蝙蝠或翼龍獵手、獸皮護具","skills":["B08","O01","T05","O02","T15","G08"]},"42":{"name":"獠牙工匠","id":42,"stats":[3,2,5,1,1],"type":"physical","art":"豬人鐵匠、齒輪背包、古錘","skills":["B09","T10","O03","T22","O05","G09"]},"43":{"name":"獠牙弩手","id":43,"stats":[4,3,6,2,2],"type":"physical","art":"鬣狗弩手、雙尖弩、穿甲箭","skills":["B10","O03","T13","T18","O04","G10"]},"44":{"name":"獠牙槍騎","id":44,"stats":[5,5,7,3,1],"type":"physical","art":"野豬重騎、長槍與骨甲","skills":["B11","O02","T15","T07","O05","G11"]},"45":{"name":"獠牙聖者","id":45,"stats":[7,5,10,2,2],"type":"magic","art":"獅人戰祭司、圖騰肩飾、祭祀棒","skills":["B12","O01","T19","O04","T16","O06"]},"46":{"name":"灰燼衛士","id":46,"stats":[1,1,4,1,1],"type":"physical","art":"持骨盾的骷髏守衛、鎖鏈下顎","skills":["U01","B01","T02","T11","U05","G01"]},"47":{"name":"灰燼槍手","id":47,"stats":[2,1,6,1,1],"type":"physical","art":"墓穴長槍骷髏、破碎銀盔","skills":["B02","U03","T18","T03","U04","G02"]},"48":{"name":"灰燼弓手","id":48,"stats":[3,2,3,1,3],"type":"physical","art":"骷髏弓手、發光眼窩、骨弓","skills":["B03","U02","E03","T13","U05","G03"]},"49":{"name":"灰燼騎兵","id":49,"stats":[2,2,3,2,1],"type":"physical","art":"骨馬騎兵、裂甲與破布軍旗","skills":["B04","U02","T15","U03","U05","G04"]},"50":{"name":"灰燼先知","id":50,"stats":[3,1,5,1,2],"type":"magic","art":"幽魂召靈者、靈火燭臺","skills":["B05","U03","T16","T19","U04","G05"]},"51":{"name":"灰燼斧手","id":51,"stats":[4,4,6,1,1],"type":"physical","art":"雙手巨斧屍巨人、裸露枯骨","skills":["U01","B06","T01","U02","U04","G06"]},"52":{"name":"灰燼砲手","id":52,"stats":[6,5,7,1,3],"type":"magic","art":"墓地骸骨砲、黑鐵輪與靈火","skills":["B07","U03","T14","T04","U05","G07"]},"53":{"name":"灰燼飛翼","id":53,"stats":[2,1,3,3,1],"type":"physical","art":"無人騎乘骸骨烏鴉、缺羽翅膀","skills":["B08","U02","T05","U03","T15","G08"]},"54":{"name":"灰燼工匠","id":54,"stats":[3,2,5,1,1],"type":"magic","art":"殮骨工匠、棺木工具與骨鎚","skills":["B09","U05","T22","T11","U04","U06"]},"55":{"name":"灰燼弩手","id":55,"stats":[4,3,5,1,3],"type":"physical","art":"亡靈狙弩手、骷髏面具與鈍光箭","skills":["B10","U03","T13","T24","U02","G10"]},"56":{"name":"灰燼槍騎","id":56,"stats":[5,4,8,2,1],"type":"physical","art":"亡靈長槍騎士、幽火戰馬","skills":["B11","U02","T15","U03","U05","U06"]},"57":{"name":"灰燼聖者","id":57,"stats":[7,4,10,1,3],"type":"magic","art":"幽墓聖者、遮面布、青火法器","skills":["B12","U01","T16","T19","U05","U06"]},"58":{"name":"黑鐵衛士","id":58,"stats":[1,1,5,1,1],"type":"physical","art":"矮人鐵盔衛士、方盾與短鎚","skills":["D01","T02","T11","D05","T06","G01"]},"59":{"name":"黑鐵槍手","id":59,"stats":[2,1,7,1,1],"type":"physical","art":"方陣鉚釘長矛衛、寬護肩","skills":["B02","D01","T03","T01","D05","G02"]},"60":{"name":"黑鐵弓手","id":60,"stats":[3,2,4,1,3],"type":"physical","art":"矮人獵弓、礦燈頭盔","skills":["B03","D04","T13","T17","D02","G03"]},"61":{"name":"黑鐵騎兵","id":61,"stats":[2,2,4,2,1],"type":"physical","art":"山羊戰騎、皮帶和撞角","skills":["B04","D05","T07","T15","D03","G04"]},"62":{"name":"黑鐵先知","id":62,"stats":[3,1,6,1,2],"type":"magic","art":"熔爐先知、鑄印法板","skills":["B05","D03","T25","T19","D05","G05"]},"5":{"name":"破盾者","id":5,"stats":[4,4,7,1,1],"type":"physical","art":"原破盾者保留巨斧，重製矮人護甲比例","skills":["B06","D01","T01","T21","D02","D06"]},"6":{"name":"砲手","id":6,"stats":[6,5,9,1,3],"type":"physical","art":"原砲手保留特色青銅火砲與炮架","skills":["B07","T14","D04","T04","D02","G07"]},"63":{"name":"黑鐵飛翼","id":63,"stats":[2,1,4,2,1],"type":"physical","art":"矮人單座蒸汽飛行器、螺旋葉與銅翼","skills":["B08","D01","T05","T23","D04","G08"]},"64":{"name":"符文工匠","id":64,"stats":[3,2,6,1,1],"type":"physical","art":"符文工匠、發光銘文鎚和圍裙","skills":["B09","D03","D02","T11","D05","G09"]},"65":{"name":"黑鐵弩手","id":65,"stats":[4,3,7,1,3],"type":"physical","art":"重型機括弩、粗皮護目鏡","skills":["B10","D04","T13","T21","D02","G10"]},"66":{"name":"黑鐵槍騎","id":66,"stats":[5,4,9,2,1],"type":"physical","art":"披鐵山羊槍騎、齒輪長矛","skills":["B11","D01","T15","T20","D05","G11"]},"67":{"name":"黑鐵聖者","id":67,"stats":[7,4,12,1,2],"type":"magic","art":"鍛爐大賢、銅冠、雙手工匠杖","skills":["B12","D03","T16","T19","T11","D06"]},"68":{"name":"龍焰衛士","id":68,"stats":[1,1,4,1,1],"type":"physical","art":"小型龍人步衛、黑紅鱗盾與短刀","skills":["B01","F03","F01","T25","F05","G01"]},"69":{"name":"龍焰槍手","id":69,"stats":[2,2,5,1,1],"type":"physical","art":"長頸龍人、骨刺槍與前爪護手","skills":["B02","F01","T03","F03","T07","G02"]},"70":{"name":"龍焰弓手","id":70,"stats":[3,2,4,1,3],"type":"physical","art":"龍裔弓手、角質複合弓","skills":["B03","F01","T13","T04","F05","G03"]},"71":{"name":"龍焰騎兵","id":71,"stats":[2,2,3,2,1],"type":"physical","art":"火蜥蜴騎兵、鱗片鞍與火槍矛","skills":["B04","F04","F01","T15","T07","G04"]},"72":{"name":"龍焰先知","id":72,"stats":[3,2,4,1,2],"type":"magic","art":"龍裔先知、熔岩球法杖、額角","skills":["F01","B05","T16","F03","F05","G05"]},"73":{"name":"龍焰斧手","id":73,"stats":[4,4,6,1,1],"type":"physical","art":"高大龍人、熔岩雙刃斧","skills":["B06","F02","T21","F01","F03","G06"]},"74":{"name":"龍焰砲手","id":74,"stats":[6,5,7,1,3],"type":"magic","art":"龍口熔岩砲、龍裔操作者、火紅金屬","skills":["B07","F01","T14","F02","F05","F06"]},"75":{"name":"龍焰飛翼","id":75,"stats":[2,1,3,3,1],"type":"physical","art":"赤焰幼龍、清晰四足雙翼","skills":["B08","F04","F01","T05","T15","G08"]},"76":{"name":"龍焰工匠","id":76,"stats":[3,2,5,1,1],"type":"magic","art":"龍人鍛造師、爐心鎚、熔岩背包","skills":["B09","F03","T11","F01","T22","G09"]},"77":{"name":"龍焰弩手","id":77,"stats":[4,3,6,1,3],"type":"physical","art":"黑曜龍弩、龍爪腳架、角翼頭盔","skills":["B10","F02","T03","T13","F05","G10"]},"78":{"name":"龍焰槍騎","id":78,"stats":[5,4,8,2,1],"type":"physical","art":"披甲翼龍槍騎、火紋長矛","skills":["B11","F04","F01","T15","F02","G11"]},"79":{"name":"龍焰聖者","id":79,"stats":[7,5,10,1,3],"type":"magic","art":"遠古龍祭司、雙角冠、岩漿權杖","skills":["B12","F03","T16","F01","F05","F06"]},"80":{"name":"暮影衛士","id":80,"stats":[1,2,2,1,1],"type":"physical","art":"角魔小卒、帶刺黑盾、斷鎖","skills":["B01","M03","T01","M04","M05","M06"]},"81":{"name":"暮影槍手","id":81,"stats":[2,2,5,1,1],"type":"physical","art":"高角惡魔長槍手、三叉刃","skills":["B02","M01","T07","T03","M03","G02"]},"82":{"name":"暮影弓手","id":82,"stats":[3,3,3,1,3],"type":"physical","art":"瘦高陰影射手、黑紅骨弓","skills":["B03","M03","T13","M02","T24","G03"]},"83":{"name":"暮影騎兵","id":83,"stats":[2,2,3,2,1],"type":"physical","art":"地獄獵犬坐騎、尖角騎手","skills":["B04","M01","T15","M04","M05","G04"]},"84":{"name":"暮影先知","id":84,"stats":[3,2,4,1,2],"type":"magic","art":"血祭先知、黑曜水晶球、鎖鏈","skills":["B05","M02","M03","T19","T16","M06"]},"85":{"name":"暮影斧手","id":85,"stats":[4,5,5,1,1],"type":"physical","art":"熔角屠斧魔、單眼護面、巨斧","skills":["B06","M01","T08","M04","M05","G06"]},"86":{"name":"暮影砲手","id":86,"stats":[6,5,7,1,3],"type":"magic","art":"浮雕魔眼砲、暗紅魔法砲架","skills":["B07","M03","T14","T04","M05","G07"]},"87":{"name":"暮影飛翼","id":87,"stats":[2,2,2,3,1],"type":"physical","art":"蝠翼小惡魔、鉤爪與紫翼","skills":["B08","M04","T05","M02","T15","G08"]},"88":{"name":"暮影工匠","id":88,"stats":[3,3,4,1,1],"type":"magic","art":"契約工匠、黑金符盤、鎖鏈錘","skills":["B09","M05","T22","M03","T10","G09"]},"89":{"name":"暮影弩手","id":89,"stats":[4,4,5,1,2],"type":"physical","art":"魔繭弩手、帶毒骨釘弩","skills":["B10","M01","T13","M03","T21","G10"]},"90":{"name":"暮影槍騎","id":90,"stats":[5,5,7,2,1],"type":"physical","art":"深淵獸重槍騎、雙角重甲","skills":["B11","M01","T15","M04","M02","G11"]},"91":{"name":"暮影聖者","id":91,"stats":[7,5,9,1,3],"type":"magic","art":"狡黠墮落司祭、黑羽衣、裂紋法器","skills":["B12","M02","M03","T16","M05","M06"]},"92":{"name":"晨曦衛士","id":92,"stats":[1,1,4,1,1],"type":"physical","art":"初階聖衛、短翅與日輪小盾","skills":["B01","A01","T11","A02","T19","G01"]},"93":{"name":"晨曦槍手","id":93,"stats":[2,1,6,1,1],"type":"physical","art":"金白槍兵、翼形肩甲、細長矛","skills":["B02","A01","T03","T01","A06","G02"]},"94":{"name":"晨曦弓手","id":94,"stats":[3,2,4,1,3],"type":"physical","art":"光羽射手、金弓、潔白箭筒","skills":["B03","T13","A04","T17","A02","G03"]},"95":{"name":"晨曦騎兵","id":95,"stats":[2,2,3,2,1],"type":"physical","art":"飛馬輕騎、藍白戰旗","skills":["B04","A01","T15","T07","A05","G04"]},"96":{"name":"晨曦先知","id":96,"stats":[3,1,5,1,2],"type":"magic","art":"天使祈禱師、透明小光環、醫療法杖","skills":["B05","A03","T16","A02","A04","G05"]},"97":{"name":"晨曦斧手","id":97,"stats":[4,4,6,1,1],"type":"physical","art":"聖殿巨斧衛、金色重羽披肩","skills":["B06","A01","T21","T01","A05","G06"]},"98":{"name":"晨曦砲手","id":98,"stats":[6,4,8,1,3],"type":"magic","art":"日輪神砲、聖光砲架、天使操作者","skills":["B07","T14","A01","T04","A05","G07"]},"99":{"name":"晨曦飛翼","id":99,"stats":[2,1,3,3,1],"type":"physical","art":"晨曦白翼鳥、金色翼尖","skills":["B08","A02","T05","A01","T15","G08"]},"100":{"name":"晨曦工匠","id":100,"stats":[3,2,5,1,1],"type":"magic","art":"聖器匠、光明鎚與天平","skills":["B09","T11","A03","T19","A06","G09"]},"101":{"name":"晨曦弩手","id":101,"stats":[4,3,6,1,3],"type":"physical","art":"聖弩執法者、金銀機括、光箭","skills":["B10","T13","T24","A02","A05","G10"]},"102":{"name":"晨曦槍騎","id":102,"stats":[5,4,8,2,1],"type":"physical","art":"高階飛馬槍騎、重甲羽棘","skills":["B11","A01","T15","T20","A05","G11"]},"103":{"name":"白翼天使","id":103,"stats":[7,4,11,1,3],"type":"magic","art":"白翼天使保留神聖天使辨識，長袍、雙翼、光輪，非祭司換色","skills":["B12","A01","A03","T25","A04","A06"]}};
const dotSkills={"B01":{"id":"B01","en":"Ironveil Brace","zh":"鐵幕立盾","trigger":"入場","target":"自身","zhDesc":"下次承受普通攻擊的傷害−1；用後消失。"},"B02":{"id":"B02","en":"Hooflock Pike","zh":"鎖蹄槍陣","trigger":"普通攻擊","target":"同路目標","zhDesc":"若目標本輪曾移動≥2格，傷害+1，每輪一次。"},"B03":{"id":"B03","en":"Veilcleft Arrow","zh":"越陣弧箭","trigger":"選擇普通攻擊目標","target":"同路敵兵","zhDesc":"可越過友軍射擊，不越過最前敵兵；射程內才可命中。"},"B04":{"id":"B04","en":"Windstride Raid","zh":"踏風奔襲","trigger":"普通攻擊前","target":"自身","zhDesc":"本次先移動≥2格則傷害+1，每輪一次。"},"B05":{"id":"B05","en":"Woundstitch","zh":"戰痕縫合","trigger":"自己行動後","target":"同路最低生命比例受傷友軍（不含自己）","zhDesc":"恢復2生命，每輪一次。"},"B06":{"id":"B06","en":"Shieldcleft Axe","zh":"崩盾裂斧","trigger":"普通攻擊前","target":"目標護盾","zhDesc":"額外移除最多2點護盾，再結算傷害，每輪一次。"},"B07":{"id":"B07","en":"Anchorfire","zh":"砲座鎮陣","trigger":"普通攻擊","target":"同路目標及正後一格","zhDesc":"未移動才能攻擊；命中後對目標身後一格敵兵造成1附傷。"},"B08":{"id":"B08","en":"Galevault","zh":"乘風越陣","trigger":"移動","target":"自身","zhDesc":"可跨過一個友軍占據格，跨越仍消耗移動；不越過敵方、不落在占據格。"},"B09":{"id":"B09","en":"Rivetguard","zh":"鉚甲急造","trigger":"入場","target":"同路最前其他友軍","zhDesc":"給予一次抵擋1點普通傷害的護甲；未用完於下輪末消失。"},"B10":{"id":"B10","en":"Steelheart Bolt","zh":"鋼心穿弩","trigger":"普通攻擊前","target":"敵兵","zhDesc":"本輪首次遠距攻擊忽略1點護甲減傷，不忽略護盾。"},"B11":{"id":"B11","en":"Quakelance","zh":"震蹄長槍","trigger":"普通攻擊命中後","target":"存活敵兵","zhDesc":"本次移動≥2格且後方空位時擊退1格；每輪一次。"},"B12":{"id":"B12","en":"Hallowseal","zh":"拂咒聖印","trigger":"行動後","target":"同路最低血量比例友軍（不含自身）","zhDesc":"優先解除定身、凍結或灼燒其中一項（定身→凍結→灼燒）；若無則回復1生命，每輪一次。"},"T01":{"id":"T01","en":"Recoil Blade","zh":"回鋒斬","trigger":"受到普通攻擊後","target":"射程內原攻擊者","zhDesc":"造成1物理附傷，每輪一次；不能反擊反擊。"},"T02":{"id":"T02","en":"Rearward Vigil","zh":"回身戒備","trigger":"普通攻擊選目標","target":"自己同路前後","zhDesc":"若身後1格有敵兵則優先攻擊，不移動；僅改變鎖定方向，每輪一次。"},"T03":{"id":"T03","en":"Linebreaker","zh":"一線穿鋒","trigger":"普通攻擊命中","target":"目標正後一格敵兵","zhDesc":"造成1物理附傷，每輪一次。"},"T04":{"id":"T04","en":"Flankdart","zh":"側陣飛矢","trigger":"普通攻擊命中","target":"相鄰路線同欄敵兵中生命最低者","zhDesc":"造成1物理附傷，每輪一次。"},"T05":{"id":"T05","en":"Shadestep","zh":"退影游擊","trigger":"完成普通攻擊後","target":"自身","zhDesc":"若身後1格為可走空位且不因撤退越界，後退1格；每輪一次。"},"T06":{"id":"T06","en":"Respite Rank","zh":"併肩復息","trigger":"行動後","target":"自身","zhDesc":"若同路其他友軍距離≤1，恢復1生命，每輪一次。"},"T07":{"id":"T07","en":"Sinewcleft","zh":"裂蹄斷筋","trigger":"普通攻擊造成生命傷害","target":"存活敵兵","zhDesc":"下一次行動移動−1（最低0）；不疊加，每輪一次。"},"T08":{"id":"T08","en":"Afterblade","zh":"殘刃追擊","trigger":"普通攻擊後","target":"同一存活敵兵","zhDesc":"追加一次原攻擊50%向上取整的物理傷害（至少1）；每場首2次，每輪一次；不觸發普通攻擊技能。"},"T09":{"id":"T09","en":"Marchcache","zh":"軍囊再備","trigger":"入場","target":"己方牌庫","zhDesc":"本場首次此卡入場抽1張；手牌滿則不抽，每張實體牌每場一次。"},"T10":{"id":"T10","en":"Edgecall","zh":"鋒旗戰令","trigger":"入場","target":"同路最前其他友軍","zhDesc":"下次普通攻擊+1，次輪末到期，不疊加。"},"T11":{"id":"T11","en":"Interlock","zh":"連盾共禦","trigger":"行動後","target":"相鄰同路友軍中最前一名","zhDesc":"其本輪下次遭普通攻擊減1傷；每輪一次，不疊加。"},"T12":{"id":"T12","en":"Momentum Sever","zh":"折勢打擊","trigger":"普通攻擊造成生命傷害","target":"存活敵兵","zhDesc":"移除目標1點額外攻擊增益（不移除基礎數值），每輪一次。"},"T13":{"id":"T13","en":"Windcleft Aim","zh":"遠矢穿風","trigger":"普通攻擊前","target":"同路敵兵","zhDesc":"距離≥3格普通傷害+1，每輪一次。"},"T14":{"id":"T14","en":"Emberload","zh":"蓄火再鳴","trigger":"行動開始","target":"自身","zhDesc":"若上一輪未普通攻擊，本次第一次普通攻擊+2；每輪最多一次，不累存。"},"T15":{"id":"T15","en":"Victors' Step","zh":"踏勝追鋒","trigger":"普通攻擊直接擊殺","target":"自身","zhDesc":"如前方為空格，向前移動1格；每輪一次；不追加攻擊。"},"T16":{"id":"T16","en":"Twinmend","zh":"雙息回春","trigger":"行動後","target":"同路最多2名傷兵（不含自己，生命比例升序）","zhDesc":"各回復1生命，每輪一次。"},"T17":{"id":"T17","en":"Echo Volley","zh":"響箭策應","trigger":"友軍普通攻擊命中","target":"該目標","zhDesc":"若自身未攻擊且目標與自身同路射程內，附加1傷；每輪一次，不觸發其他技能。"},"T18":{"id":"T18","en":"Tetherstrike","zh":"纏步絆鋒","trigger":"普通攻擊造成生命傷害","target":"存活敵兵","zhDesc":"下一次只能移動0格，仍可攻擊；每場首2次，每輪一次。"},"T19":{"id":"T19","en":"Last Breath Aid","zh":"危息援手","trigger":"其他友兵受傷後","target":"同路生命比例低於50%且存活的受傷者","zhDesc":"回復1生命，每輪一次，不能防致死。"},"T20":{"id":"T20","en":"Rootfast","zh":"磐根定勢","trigger":"被擊退／定身時","target":"自身","zhDesc":"本場首次免疫其中一次，不能免凍結。"},"T21":{"id":"T21","en":"Armor Fissure","zh":"解鎧裂紋","trigger":"普通攻擊命中","target":"存活敵兵","zhDesc":"下一次承受普通攻擊少1點護甲（最低0），用後或下輪末到期。"},"T22":{"id":"T22","en":"Spoilforge","zh":"戰利回鑄","trigger":"普通攻擊直接擊殺","target":"己方英雄","zhDesc":"返還1法力，僅在己方仍有部署階段時回至當前池；若已結束則下輪部署池+1，仍受上限；每場一次。"},"T23":{"id":"T23","en":"Vanguard Cast","zh":"先鋒投矛","trigger":"入場","target":"同路射程2內最前敵兵","zhDesc":"造成1物理傷，若無不觸發；每場首次入場。"},"T24":{"id":"T24","en":"Hexcleaver","zh":"斷咒之矢","trigger":"普通攻擊命中","target":"存活敵兵","zhDesc":"移除一項暫時正向狀態（優先攻擊增益→移動增益→護甲），每輪一次。"},"T25":{"id":"T25","en":"Runeward","zh":"奧紋護甲","trigger":"受到魔法傷害","target":"自身","zhDesc":"每輪首次魔法傷害減1；與同類取較強，不減真實傷害。"},"H01":{"id":"H01","en":"Vowblade","zh":"勝刃誓言","trigger":"普通攻擊造成至少1生命傷害","target":"自身","zhDesc":"攻擊永久+1；每輪一次，每場最多2次。"},"H02":{"id":"H02","en":"Shoulder the Blade","zh":"併肩承鋒","trigger":"同路後方一格其他友軍將受普通攻擊","target":"自身及友軍","zhDesc":"代承1物理傷（不重複護衛）；每輪一次。"},"H03":{"id":"H03","en":"Crownbanner","zh":"王旗集令","trigger":"入場","target":"同路其他人類至多2名","zhDesc":"下一次普通攻擊+1，下輪末失效，不疊加，每場一次。"},"H04":{"id":"H04","en":"Triumph's Echo","zh":"凱歌餘響","trigger":"普通攻擊直接擊殺","target":"同路其他最低比例友軍","zhDesc":"回復2生命，每輪一次。"},"H05":{"id":"H05","en":"Unbroken Crown","zh":"王誓不墜","trigger":"承受致死傷害","target":"自身","zhDesc":"保留1生命，每場一次；與復生共用救命槽。"},"H06":{"id":"H06","en":"Shieldblade Accord","zh":"鋒盾聯陣","trigger":"自己普通攻擊前","target":"自身","zhDesc":"同路相鄰有其他人類，普通攻擊+1，每輪一次。"},"E01":{"id":"E01","en":"Windstring Sight","zh":"風弦銳眼","trigger":"普通攻擊前","target":"距離≥2格敵兵","zhDesc":"傷害+1，每輪一次。"},"E02":{"id":"E02","en":"Groveghost Step","zh":"林影錯步","trigger":"第一次遭遠距普通攻擊","target":"自身","zhDesc":"後方為空格時後退1格、該次減2傷，每場一次；不能躲魔法。"},"E03":{"id":"E03","en":"Verdant Quarry","zh":"翠痕獵印","trigger":"普通攻擊命中存活敵兵","target":"目標","zhDesc":"標記；下一名其他友軍普通攻擊此敵+1，次輪末到期，不疊加。"},"E04":{"id":"E04","en":"Windletter","zh":"風信捷徑","trigger":"入場","target":"己方牌庫","zhDesc":"每場首次入場檢索牌庫中最上方費用≤2的士兵入手，滿手不觸發；召喚物不觸發。"},"E05":{"id":"E05","en":"Canopy's Arrow","zh":"翠冠伏矢","trigger":"普通攻擊前","target":"同路標記敵兵","zhDesc":"若射程內有翠痕獵印的敵兵，優先鎖定可達目標，攻擊+2，每場首次；不可越過其他敵兵。"},"E06":{"id":"E06","en":"Frostleaf Omen","zh":"霜葉預兆","trigger":"輪初","target":"自己","zhDesc":"每場首次自身遭凍結時，改為移動−1且可以攻擊；若同時定身則仍定身。"},"O01":{"id":"O01","en":"Bloodboil","zh":"沸血戰勢","trigger":"普通攻擊前","target":"自身","zhDesc":"生命不高於一半時，傷害+1。"},"O02":{"id":"O02","en":"Fang of Pursuit","zh":"獠牙逐勝","trigger":"普通攻擊直接擊殺","target":"自身","zhDesc":"回復1生命且若前方空格移動1格，每輪一次。"},"O03":{"id":"O03","en":"Bloodgash","zh":"裂血獠痕","trigger":"普通攻擊命中存活敵兵","target":"目標","zhDesc":"輪末−1生命，持續2個輪末；重複命中刷新，不疊傷。"},"O04":{"id":"O04","en":"Packfang Echo","zh":"群牙應擊","trigger":"其他同路獸人命中敵兵","target":"該目標","zhDesc":"附加1物理傷，每輪一次，不觸發技能。"},"O05":{"id":"O05","en":"Chainbreaking Howl","zh":"戰嚎解縛","trigger":"入場","target":"同路最多2名其他獸人","zhDesc":"下次普通攻擊+1且解除定身，下輪末失效，每場一次。"},"O06":{"id":"O06","en":"Redmoon Hunt","zh":"赤月續獵","trigger":"普通攻擊直接擊殺","target":"同路射程內下一名敵兵","zhDesc":"造成2物理附傷，每場2次且每輪一次；不移動、無連鎖。"},"U01":{"id":"U01","en":"Bonewake","zh":"殘骨還魂","trigger":"首次承受致死傷害","target":"自身","zhDesc":"原格存活，回復最大生命的1/3向上取整（至少1），每場一次；清除暫時狀態，共用救命槽。"},"U02":{"id":"U02","en":"Lifeglean","zh":"噬命餘息","trigger":"普通攻擊造成生命傷害","target":"自身","zhDesc":"回復1生命，每輪一次。"},"U03":{"id":"U03","en":"Gravewither","zh":"寒冢衰咒","trigger":"普通攻擊造成生命傷害","target":"存活目標","zhDesc":"下次普通攻擊−1（最低0），下一輪末失效，不疊加。"},"U04":{"id":"U04","en":"Gravebell Echo","zh":"冥鐘殘響","trigger":"最終死亡","target":"同路最近敵兵","zhDesc":"造成2魔法附傷，每場一次。"},"U05":{"id":"U05","en":"Ashen Legion Will","zh":"亡軍遺志","trigger":"其他友方亡靈最終死亡","target":"自身","zhDesc":"攻擊永久+1，每場最多2次，每輪一次。"},"U06":{"id":"U06","en":"Bonebound Remnant","zh":"白骨替身","trigger":"最終死亡","target":"原格","zhDesc":"若原格可用，生成0費1攻2生命、移動1射程1的白板骸骨，每方每場最多2次，召喚物不帶其他技能。"},"D01":{"id":"D01","en":"Blacksteel Hide","zh":"黑鋼護身","trigger":"承受普通攻擊前","target":"自身","zhDesc":"每輪首次物理普通傷害減1；不減魔法、附傷。"},"D02":{"id":"D02","en":"Anvilkindle","zh":"砧火淬鋒","trigger":"其他己方矮人部署","target":"自身","zhDesc":"永久攻擊+1，每場最多2次，每輪一次。"},"D03":{"id":"D03","en":"Rivetmend","zh":"鉚釘急修","trigger":"行動後","target":"同路受傷其他友軍","zhDesc":"生命回復1，並給下次物理傷減1；每輪一次。"},"D04":{"id":"D04","en":"Brasseye Ambush","zh":"銅眼伏銃","trigger":"敵兵部署","target":"同路射程內新敵兵","zhDesc":"立即1物理附傷；每輪一次，不能命中英雄。"},"D05":{"id":"D05","en":"Ironkin Wrath","zh":"鐵盟怒火","trigger":"其他同路矮人受到生命傷害","target":"自身","zhDesc":"下一次普通攻擊+1，不疊加，次輪末到期；每輪一次。"},"D06":{"id":"D06","en":"Runehammer Shock","zh":"符砧裂震","trigger":"普通攻擊命中","target":"目標及相鄰同欄敵兵（不含主目標）","zhDesc":"主目標護甲失效至下次受擊；相鄰各1魔法附傷，每場2次，每輪一次。"},"F01":{"id":"F01","en":"Magma Scale Brand","zh":"熔鱗炎印","trigger":"普通攻擊命中存活敵兵","target":"目標","zhDesc":"輪末1魔法傷，持續2輪末；不與灼燒疊加，取較強並刷新。"},"F02":{"id":"F02","en":"Wyrmbreath Lance","zh":"龍息貫流","trigger":"普通攻擊命中","target":"目標後方一格敵兵","zhDesc":"1魔法附傷，每輪一次。"},"F03":{"id":"F03","en":"Ashscale","zh":"燼鱗抗炎","trigger":"自身被灼燒時","target":"自身","zhDesc":"免疫士兵灼燒；魔法卡灼燒傷害每次−1（最低0）。"},"F04":{"id":"F04","en":"Moltenwing Escape","zh":"熔翼破縛","trigger":"移動開始","target":"自身","zhDesc":"本場一次解除定身，若本身可飛，可跨越最多2個友軍（各耗1步），不越敵。"},"F05":{"id":"F05","en":"Embervein Accord","zh":"焰脈共燃","trigger":"其他同路巨龍普通攻擊命中","target":"存活目標","zhDesc":"輪末1魔法傷一次；已有灼燒不另加，每輪一次。"},"F06":{"id":"F06","en":"Crown of Cinders","zh":"熔冠橫炎","trigger":"普通攻擊命中","target":"相鄰路線同欄敵兵","zhDesc":"各2魔法附傷，每場2次且每輪一次。"},"M01":{"id":"M01","en":"Bloodcinder Offering","zh":"血燼獻刃","trigger":"普通攻擊前","target":"自身","zhDesc":"自身生命>1時失去1生命，本次攻擊+2；每輪一次，不屬傷害事件。"},"M02":{"id":"M02","en":"Scarlet Lifepact","zh":"赤契回命","trigger":"普通攻擊造成生命傷害","target":"己方指揮官","zhDesc":"回復1生命（不超過上限），每輪一次。"},"M03":{"id":"M03","en":"Withermark","zh":"凋靈蝕療","trigger":"普通攻擊命中","target":"存活目標","zhDesc":"下一次被治療的回復量−2，最低0；兩輪內有效，不疊加。"},"M04":{"id":"M04","en":"Doomkindle","zh":"絕命燃魂","trigger":"普通攻擊前","target":"自身","zhDesc":"半血以下時攻擊+2，每輪一次。"},"M05":{"id":"M05","en":"Abyssbound Fury","zh":"淵盟復仇","trigger":"其他友方惡魔最終死亡","target":"自身","zhDesc":"下一次普通攻擊+2，不疊加、下輪末到期；每輪一次。"},"M06":{"id":"M06","en":"Soulrift Tide","zh":"裂魂返潮","trigger":"最終死亡","target":"同路最近敵兵","zhDesc":"2魔法附傷，若造成生命傷害則己方英雄回1生命，每場一次。"},"A01":{"id":"A01","en":"Dawnbreath","zh":"晨輝生息","trigger":"入場","target":"同路其他友軍最多2名","zhDesc":"各回復1生命，每場一次（仍不超上限）。"},"A02":{"id":"A02","en":"Hallowfeather","zh":"潔羽拂咒","trigger":"行動後","target":"同路最近有異常的其他友軍","zhDesc":"解除一項定身、凍結、灼燒（優先順序如拂咒聖印），每輪一次。"},"A03":{"id":"A03","en":"Descending Grace","zh":"垂光憐命","trigger":"治療其他友軍時","target":"實際受療且原血量≤50%的單位","zhDesc":"額外回復1生命（單一目標，每輪一次）；自身技觸發，不再觸發治療事件。"},"A04":{"id":"A04","en":"Judgmentflame","zh":"聖曜裁焰","trigger":"自己治療使友軍生命增加後","target":"同路最近敵兵","zhDesc":"1魔法附傷，每輪一次。"},"A05":{"id":"A05","en":"Wings of Return","zh":"歸翼賜命","trigger":"最終死亡","target":"己方英雄","zhDesc":"回復2生命；每場一次。"},"A06":{"id":"A06","en":"Feather of Deliverance","zh":"聖羽續命","trigger":"其他同路友軍承受致死傷害","target":"該友軍","zhDesc":"保留1生命；每場一次，且占該友軍共同救命槽；每方每場此類外援最多1次。"},"G01":{"id":"G01","en":"Crownforged Bastion","zh":"王鑄壁壘","trigger":"入場","target":"自身","zhDesc":"本場首次獲得3護盾（護盾上限6；不額外抵銷魔法）。"},"G02":{"id":"G02","en":"Riven Phalanx","zh":"裂陣鋒潮","trigger":"普通攻擊造成生命傷害","target":"同路目標正後一格敵兵","zhDesc":"2物理附傷，每場3次且每輪一次。"},"G03":{"id":"G03","en":"Startrail Arrows","zh":"逐星連矢","trigger":"普通攻擊直接擊殺","target":"同路下一名射程內敵兵","zhDesc":"2物理附傷，每場2次，不連鎖，不越前排。"},"G04":{"id":"G04","en":"Thunderhoof Break","zh":"霆蹄震陣","trigger":"移動≥2格後普通攻擊造成生命傷害","target":"存活目標","zhDesc":"額外1傷並擊退1格（後方為空）；每場2次且每輪一次。"},"G05":{"id":"G05","en":"Twin Radiance","zh":"雙曜聖歌","trigger":"行動後","target":"生命比例最低的最多2名其他友軍（全場）","zhDesc":"各恢復2生命，每場首2次有傷兵時，每輪一次。"},"G06":{"id":"G06","en":"Ranksunder","zh":"橫軍裂斧","trigger":"普通攻擊命中","target":"目標相鄰路線同欄敵兵中最近一名","zhDesc":"2物理附傷，每場2次且每輪一次。"},"G07":{"id":"G07","en":"Ironstorm Siege","zh":"鐵雨破城","trigger":"未移動普通攻擊命中","target":"同路其他最多2名敵兵","zhDesc":"各2物理附傷（最近優先），每場2次且每輪一次。"},"G08":{"id":"G08","en":"Cloudcleft Dive","zh":"裂雲俯擊","trigger":"移動≥2格且普通攻擊命中","target":"存活目標","zhDesc":"本場首次令其下一次移動−2、額外1傷，仍可攻擊。"},"G09":{"id":"G09","en":"Divine Forgeguard","zh":"神鑄護陣","trigger":"其他友軍普通攻擊將承傷","target":"同路相鄰友軍","zhDesc":"減2物理傷，每場2次且每輪一次。"},"G10":{"id":"G10","en":"Gapless Bolt","zh":"無隙穿甲","trigger":"普通攻擊前","target":"射程內敵兵","zhDesc":"本場首次傷害+2、忽略2點物理護甲；不穿透護盾。"},"G11":{"id":"G11","en":"Embercrown Charge","zh":"燼冠槍勢","trigger":"移動≥2格後普通攻擊前","target":"目標","zhDesc":"傷害+2，每場2次且每輪一次。"},"G12":{"id":"G12","en":"Dawnlit Sanctuary","zh":"曙光聖域","trigger":"行動後","target":"全場最低生命比例其他友軍","zhDesc":"回復2生命並解除定身、凍結其中一項，每場2次且每輪一次。"}};
const dotSample=new Set([0, 2, 3, 51, 64, 75, 84, 103, 1, 6, 27, 23]);

// V133 gameplay laboratory: 12 sample cards only, in the existing test mode.
// All 96 card specifications are staged in dot-roster.js; no inventory IDs change.
const dotEnglish={
 B01:'On entry, reduce the next normal attack received by 1. Consumed on hit.',
 B03:'Normal shots pass through allies, but not through the foremost enemy. Range still applies.',
 B04:'After moving at least 2 tiles, normal attack damage +1, once per round.',
 B05:'After acting, heal the most injured other ally in this lane by 2, once per round.',
 B06:'Before a normal attack, remove up to 2 shield from the target, once per round.',
 B07:'Attack only if stationary. On hit, deal 1 extra damage to the enemy directly behind the target.',
 B08:'May cross one friendly occupied tile, consuming movement. Cannot cross enemies or land on occupied tiles.',
 B09:'On entry, grant the foremost other ally in this lane armor that reduces one normal hit by 1. Expires next round end.',
 B11:'After moving at least 2 tiles, a normal hit pushes a surviving enemy back one empty tile, once per round.',
 B12:'After acting, cleanse root, freeze or burn (in that order) from the lowest-HP other lane ally; otherwise heal 1, once per round.',
 T01:'After a normal hit, deal 1 physical damage back to the attacker if in range, once per round. No counter chains.',
 T02:'Prioritize an enemy one tile behind instead of moving, once per round.',
 T04:'On normal hit, deal 1 physical damage to the lowest-HP enemy in an adjacent lane at the same column, once per round.',
 T05:'After a normal attack, retreat one empty tile, once per round.',
 T10:'On entry, the foremost other lane ally gains +1 damage on its next normal attack, until next round end; does not stack.',
 T11:'After acting, the foremost adjacent lane ally reduces its next normal hit by 1 this round. Does not stack.',
 T13:'Normal attacks from at least 3 tiles away gain +1 damage, once per round.',
 T14:'If no normal attack was made last round, the first normal attack this round gains +2 damage; no accumulation.',
 T15:'After a direct normal-attack kill, advance one empty tile, once per round, without an extra attack.',
 T16:'After acting, heal up to two other injured lane allies by 1 each, lowest HP ratio first, once per round.',
 T17:'When an ally hits, if you have not attacked and the target is in range in your lane, deal 1 extra damage once per round; no chains.',
 T19:'When another lane ally survives damage below half HP, heal it by 1, once per round.',
 T20:'Ignore the first push or root per battle. Does not block freeze.',
 T25:'Reduce the first magical damage each round by 1; strongest similar guard applies, not true damage.',
 H01:'On dealing HP damage with a normal attack, permanently gain +1 attack, once per round and twice per battle.',
 H02:'Absorb 1 physical damage for an ally one tile behind you when they receive a normal attack, once per round.',
 H03:'On first entry, grant up to two other humans in this lane +1 on their next normal attack, until next round end.',
 H05:'Survive lethal damage at 1 HP once per battle, sharing the resurrection slot.',
 H06:'Normal attack damage +1 when adjacent to another human in your lane, once per round.',
 E01:'Normal attack damage +1 at a distance of at least 2 tiles, once per round.',
 E02:'Once per battle, retreat one empty tile when hit by a ranged normal attack and reduce its damage by 2.',
 E03:'On a normal hit, mark a surviving target. The next other ally normal attack against it gains +1; expires next round end.',
 E04:'On first entry, draw the first troop costing 2 or less from your deck, if hand space remains. Summons do not trigger this.',
 E05:'Once per battle, deal +2 damage to a reachable marked enemy with a normal attack. Cannot shoot through enemies.',
 O01:'Normal attack damage +1 while at or below half health.',
 O03:'On normal hit, a surviving enemy loses 1 HP at the next two round ends; reapply to refresh, not stack.',
 O04:'When another orc in your lane hits, deal 1 additional physical damage to its target, once per round. No chains.',
 O06:'On direct normal-attack kill, deal 2 physical damage to the next in-range lane enemy, twice per battle and once per round.',
 U01:'Once per battle, survive lethal damage at one third max HP (rounded up), cleansing temporary states; shared rescue slot.',
 U02:'Heal 1 when a normal attack deals HP damage, once per round.',
 U04:'On final death, deal 2 magic damage to the closest enemy in this lane, once per battle.',
 D02:'When another dwarf deploys, permanently gain +1 attack, twice per battle, once per round.',
 D03:'After acting, heal another injured lane ally by 1 and give one-hit physical armor reducing damage by 1, once per round.',
 D04:'When an enemy deploys in range in this lane, deal 1 physical damage, once per round; cannot hit heroes.',
 D05:'When another dwarf in this lane takes HP damage, gain +1 on your next normal attack, until next round end, once per round.',
 F01:'On a normal hit, burn a surviving target for 1 magic damage at the next two round ends; does not stack with burn, refreshes.',
 F04:'Once per battle, remove root at movement start; flying units can cross up to two friendly occupied tiles, spending movement.',
 M02:'When a normal attack deals HP damage, heal your commander by 1, once per round.',
 M03:'On hit, apply a penalty of 2 to the next heal of a surviving target, for two rounds; does not stack.',
 M06:'On final death, deal 2 magic damage to the nearest enemy in this lane; if HP damage is dealt, heal your commander by 1. Once per battle.',
 A01:'On first entry, heal up to two other lane allies by 1 each.',
 A03:'When healing another ally who was at or below half HP, restore 1 additional HP to one target, once per round.',
 A04:'When your healing restores allied HP, deal 1 magic damage to the nearest lane enemy, once per round.',
 A06:'Once per battle, let another lane ally survive lethal damage at 1 HP, sharing its rescue slot. One such rescue per side per battle.',
 G01:'On first entry, gain 3 shield, capped at 6.',
 G06:'On normal hit, deal 2 physical damage to one adjacent-lane enemy at the same column, twice per battle and once per round.',
 G07:'Stationary normal hits deal 2 physical damage to up to two other lane enemies, nearest first, twice per battle and once per round.',
 G08:'On first normal hit after moving at least 2 tiles, reduce the surviving target’s next movement by 2 and deal 1 extra damage.',
 G09:'When a nearby lane ally receives a physical normal hit, reduce its damage by 2, twice per battle and once per round.',
 G11:'After moving at least 2 tiles, normal attack damage +2, twice per battle and once per round.'
};
const dotEnabled=()=>typeof dotSample!=='undefined'&&testActive();
const dotCard=i=>dotEnabled()&&dotSample.has(i);
const dotUnit=u=>!!u?.dot;
const dotOldStats=new Map(),dotOldTexts=new Map();
function dotSync(){
 if(typeof dotSample==='undefined')return;
 for(const i of dotSample){
  if(!dotOldStats.has(i)){dotOldStats.set(i,stats[i].slice());dotOldTexts.set(i,skills[i]);}
  stats[i]=(dotCard(i)?dotCards[i].stats:dotOldStats.get(i)).slice();
  skills[i]=dotCard(i)?dotData(dotCards[i].skills[0])[1]:dotOldTexts.get(i);
 }
}
function dotBonus(i,q,hp=false){
 q=Math.min(5,Math.max(0,q));
 if(!dotCard(i))return hp?2*q:q;
 const cost=stats[i][0];
 return (cost<=3?(hp?[0,1,2,3,4,5]:[0,0,1,1,2,2]):cost<=5?(hp?[0,1,2,4,6,8]:[0,0,1,2,3,4]):(hp?[0,2,4,6,8,10]:[0,1,2,3,4,5]))[q];
}
function dotData(k){
 const d=dotSkills[k];const kind=/治療|回復|生命|heal/i.test(d.trigger)&&!d.trigger.includes('傷害')?['Recovery/恢復','✚']: /移動|定身|擊退|凍結/.test(d.trigger)?['Mobility/機動','➜']: /入場|部署/.test(d.trigger)?['Deployment/入場','◆']: /受.*傷|致死|陣亡|死亡/.test(d.trigger)?['Defense/防護','✧']:['Attack/戰技','✦'];
 return [d.en+'/'+d.zh,dotEnglish[k]+'/'+d.zhDesc,kind[0],kind[1]];
}
function dotHas(u,k){return dotUnit(u)&&dotCards[u.i].skills.slice(0,unitRank(u)+1).includes(k)}
function dotReady(u,k,limit=Infinity,onceRound=true){
 const x=u.dotUsed?.[k];return dotHas(u,k)&&(!x||x.n<limit&&(!onceRound||x.round!==g.round));
}
function dotUse(u,k,limit=Infinity,onceRound=true){
 if(!dotReady(u,k,limit,onceRound))return false;
 u.dotUsed??={};const x=u.dotUsed[k]||{n:0};u.dotUsed[k]={n:x.n+1,round:g.round};showAbility(u,k);return true;
}
const dotDir=u=>u.e?-1:1;
const dotLive=u=>!!u&&g.units.includes(u)&&u.h>0;
const dotLane=(a,b)=>lane(a.k)===lane(b.k);
const dotAllies=(u,same=true)=>g.units.filter(v=>v!==u&&v.e===u.e&&(!same||dotLane(u,v))&&v.h>0);
const dotFoes=(u,same=true)=>g.units.filter(v=>v.e!==u.e&&(!same||dotLane(u,v))&&v.h>0);
const dotNear=(u,list)=>list.slice().sort((a,b)=>Math.abs(a.k-u.k)-Math.abs(b.k-u.k)||a.k-b.k);
const dotWeak=list=>list.slice().sort((a,b)=>a.h/a.full-b.h/b.full||a.k-b.k);
const dotFront=(u,list)=>list.slice().sort((a,b)=>dotDir(u)*(b.k-a.k));
const dotAdjacent=(u,v)=>dotLane(u,v)&&Math.abs(u.k-v.k)===1;
const dotInRange=(u,v)=>dotLane(u,v)&&Math.abs(u.k-v.k)<=effectiveRange(u);
function dotStep(u,dir){const k=u.k+dir;if(k<0||k>=27||lane(k)!==lane(u.k)||at(k))return false;u.k=k;return true}
function dotPush(u){if(dotUse(u,'T20',1,false))return false;return dotStep(u,-dotDir(u))}
function dotClean(u){if(u.root){u.root=0;return true}if(u.frozen||u.iced){u.frozen=u.iced=0;return true}if(u.burn||u.dotFire){clearBurn(u);u.dotFire=0;return true}return false}
function dotHeroHeal(u,n){g.hp[u.e]=Math.min(g.heroMax?.[u.e]??g.hp[u.e],g.hp[u.e]+n)}
function dotBuff(u,n){u.dotBuff={n:Math.max(n,u.dotBuff?.n||0),until:g.round+1}}
function dotArmor(u,until,physical=false){u.dotArmor={until:Math.max(until,u.dotArmor?.until||0),physical:physical&&(u.dotArmor?.physical??true)}}
function dotExtra(source,target,n,type='physical'){if(!dotLive(target)||n<=0)return 0;const before=target.h;hurt(target,n,{kind:'extra',type,source});return Math.max(0,before-(dotLive(target)?target.h:0))}
function dotHeal(source,target,n){
 if(!dotLive(target))return 0;const before=target.h,low=before*2<=target.full;
 heal(target,n);
 if(target.h>before&&low&&source!==target&&dotUse(source,'A03'))target.h=Math.min(target.full,target.h+1);
 if(target.h>before&&source!==target){const enemy=dotNear(source,dotFoes(source))[0];if(enemy&&dotUse(source,'A04'))dotExtra(source,enemy,1,'magic')}
 return Math.max(0,target.h-before);
}
function dotDrawLow(u){
 if(u.e){const idx=g.enemyPile?.findIndex(c=>troop(c.i)&&stats[c.i][0]<=2)??-1;if(idx>=0&&g.enemyHand?.length<8&&dotUse(u,'E04',1,false))g.enemyHand.push(g.enemyPile.splice(idx,1)[0])}
 else{const idx=g.pile?.findIndex(i=>troop(i)&&stats[i][0]<=2)??-1;if(idx>=0&&g.hand?.length<HAND_LIMIT&&dotUse(u,'E04',1,false)){g.hand.push(g.pile.splice(idx,1)[0]);g.handRanks.push(g.pileRanks.splice(idx,1)[0])}}
}
function dotDeploy(u){
 const allies=dotAllies(u),f=dotFront(u,allies)[0];
 if(dotUse(u,'B01',1,false))u.dotBrace=true;
 if(f&&dotUse(u,'B09',1,false))dotArmor(f,g.round+1);
 if(f&&dotUse(u,'T10',1,false))dotBuff(f,1);
 const humans=dotFront(u,allies.filter(v=>tribes[v.i]===0)).slice(0,2);
 if(humans.length&&dotUse(u,'H03',1,false))humans.forEach(v=>dotBuff(v,1));
 dotDrawLow(u);
 if(allies.length&&dotUse(u,'A01',1,false))dotWeak(allies).slice(0,2).forEach(v=>dotHeal(u,v,1));
 if(dotUse(u,'G01',1,false))u.s=Math.min(6,u.s+3);
}
function dotOnDeployment(u){
 for(const a of g.units.slice()){
  if(a===u||!dotLive(a))continue;
  if(a.e===u.e&&tribes[u.i]===4&&dotUse(a,'D02',2))a.a++;
  if(a.e!==u.e&&dotInRange(a,u)&&dotUse(a,'D04'))dotExtra(a,u,1);
  if(!dotLive(u))break;
 }
}
function dotActionStart(u){
 if(u.root&&dotUse(u,'F04',1,false))u.root=0;
 u.dotLoad=dotHas(u,'T14')&&g.round>1&&u.dotAttackRound!==g.round-1;
}
function dotRear(u){const v=at(u.k-dotDir(u));return v&&v.e!==u.e&&dotLane(u,v)&&dotReady(u,'T02')?v:null}
function dotAdvance(u,dist,target){
 const start=u.k,dir=dotDir(u),limit=effectiveMove(u);let j=0, crossed=0;
 while(j<limit&&!u.root&&dist()>effectiveRange(u)){
  const k=u.k+dir;if(k<0||k>=27||lane(k)!==lane(u.k))break;
  const obstacle=at(k);
  if(!obstacle){u.k=k;j++}
  else{
   const cap=dotHas(u,'B08')?(dotHas(u,'F04')?2:1):0;
   if(obstacle.e!==u.e||crossed>=cap)break;
   let n=1;while(n<=cap-crossed&&at(u.k+dir*n)?.e===u.e&&lane(u.k+dir*n)===lane(u.k))n++;
   const landing=u.k+dir*n;
   if(n-1>cap-crossed||j+n>limit||landing<0||landing>=27||lane(landing)!==lane(u.k)||at(landing))break;
   u.k=landing;j+=n;crossed+=n-1;showAbility(u,'B08');
  }
  if((g.i===25||g.i>=40&&g.i%10===5)&&u.k%9===4){hurt(u,1,{kind:'extra',type:'physical'});if(!dotLive(u))break}
 }
 return Math.abs(u.k-start);
}
function dotCanStrike(u,v){
 if(!dotUnit(u))return true;
 const dir=v?Math.sign(v.k-u.k):dotDir(u),end=v?v.k:(u.e?lane(u.k)*9-1:lane(u.k)*9+9);
 for(let k=u.k+dir;k!==end&&lane(k)===lane(u.k);k+=dir){if(at(k)){if(dotHas(u,'B03')&&at(k).e===u.e){dotUse(u,'B03');continue}return false}}
 return true;
}
function dotAttackDamage(u,v,n,steps,dist){
 const boost=(k,condition,delta,limit=Infinity,round=true)=>{if(condition&&dotUse(u,k,limit,round))n+=delta};
 boost('B04',steps>=2,1);
 boost('H06',dotAllies(u).some(a=>tribes[a.i]===0&&dotAdjacent(a,u)),1);
 boost('T13',!!v&&dist>=3,1);
 boost('E01',!!v&&dist>=2,1);
 boost('E05',!!v&&v.dotMark?.until>=g.round,2,1,false);
 if(dotHas(u,'O01')&&u.h*2<=u.full){n++;showAbility(u,'O01')}
 boost('G11',steps>=2,2,2);
 boost('T14',u.dotLoad,2);
 if(u.dotBuff?.until>=g.round){n+=u.dotBuff.n;delete u.dotBuff}
 if(v?.dotMark?.until>=g.round&&v.dotMark.source!==u){n++;delete v.dotMark}
 if(v?.s&&dotUse(u,'B06')){const before=v.s;v.s=Math.max(0,v.s-2);if(v.e&&before&&!v.s)inc('shields')}
 if(v&&dotRear(u)===v)dotUse(u,'T02');
 u.dotAttackRound=g.round;u.dotSteps=steps;
 return n;
}
function dotAfterHit(u,v,dist,beforeHP,targetK){
 if(!dotLive(u)||!v)return;
 const alive=dotLive(v),hpLoss=Math.max(0,beforeHP-(alive?v.h:0)),dir=dotDir(u);
 if(alive){
  if(dotUse(u,'E03'))v.dotMark={source:u,until:g.round+1};
  if(dotUse(u,'O03'))v.dotBleed=2;
  if(dotUse(u,'F01')){v.dotFire=2;v.burn=Math.max(v.burn||0,2)}
  if(dotUse(u,'M03'))v.dotHealBlock=g.round+1;
  if(u.dotSteps>=2&&dotUse(u,'B11'))dotPush(v);
  if(u.dotSteps>=2&&dotUse(u,'G08',1,false)){v.dotSlow=2;dotExtra(u,v,1)}
 }
 if(hpLoss>0){if(dotUse(u,'H01',2))u.a++;if(dotUse(u,'U02'))dotHeal(u,u,1);if(dotUse(u,'M02'))dotHeroHeal(u,1)}
 if(!alive){
  if(dotReady(u,'T15')&&dotStep(u,dir))dotUse(u,'T15');
  const next=dotNear(u,dotFoes(u).filter(x=>dotInRange(u,x)&&(x.k-u.k)*dir>0))[0];
  if(next&&dotUse(u,'O06',2))dotExtra(u,next,2);
 }
 const rear=at(targetK+dir);
 if(rear&&rear.e!==u.e&&lane(rear.k)===lane(targetK)&&dotHas(u,'B07')){showAbility(u,'B07');dotExtra(u,rear,1)}
 const flanks=dotWeak(dotFoes(u,false).filter(x=>Math.abs(x.k-targetK)===9));
 if(flanks[0]&&dotUse(u,'T04'))dotExtra(u,flanks[0],1);
 const flank=flanks.find(dotLive);if(flank&&dotUse(u,'G06',2))dotExtra(u,flank,2);
 const others=dotNear(u,dotFoes(u).filter(x=>x!==v)).slice(0,2);
 if(!u.dotSteps&&others.length&&dotUse(u,'G07',2))others.forEach(x=>dotExtra(u,x,2));
 if(dotReady(u,'T05')&&dotStep(u,-dir))dotUse(u,'T05');
}
function dotAlliedHit(u,v){
 if(!dotLive(v))return;
 for(const a of dotAllies(u)){
  if(!dotLive(v))break;
  if(a.dotAttackRound!==g.round&&dotInRange(a,v)&&dotUse(a,'T17'))dotExtra(a,v,1);
  if(dotLive(v)&&tribes[u.i]===2&&dotUse(a,'O04'))dotExtra(a,v,1);
 }
}
function dotAfterAction(u){
 if(!dotLive(u))return;
 const allies=dotAllies(u),wounds=dotWeak(allies.filter(v=>v.h<v.full)),w=wounds[0];
 if(w&&dotUse(u,'B05'))dotHeal(u,w,2);
 if(wounds.length&&dotUse(u,'T16'))wounds.slice(0,2).forEach(v=>dotHeal(u,v,1));
 if(w&&dotUse(u,'D03')){dotHeal(u,w,1);dotArmor(w,g.round+1,true)}
 const weakest=dotWeak(allies)[0];
 if(weakest&&(weakest.h<weakest.full||weakest.root||weakest.frozen||weakest.burn)&&dotUse(u,'B12')){if(!dotClean(weakest))dotHeal(u,weakest,1)}
 const f=dotFront(u,allies.filter(v=>dotAdjacent(u,v)))[0];if(f&&dotUse(u,'T11'))dotArmor(f,g.round);
 u.dotSlow=0;
}
function dotIncoming(u,n,ctx){
 const normal=ctx.kind==='normal',source=ctx.source,type=ctx.type||'magic';
 if(n<=0)return 0;
 // A magic hit uses at most one personal armour reduction. Prioritize the
 // regenerating Runeward over equally strong, consumable one-hit protection.
 const runeward=type==='magic'&&dotUse(u,'T25');
 if(runeward)n=Math.max(0,n-1);
 if(normal&&dotLive(source)){
  if(!runeward&&u.dotBrace){n=Math.max(0,n-1);u.dotBrace=false}
  if(dotReady(u,'E02',1,false)&&type==='physical'&&Math.abs(source.k-u.k)>=2&&dotStep(u,-dotDir(u))){dotUse(u,'E02',1,false);n=Math.max(0,n-2)}
  const guard=dotAllies(u).find(a=>a.k===u.k+dotDir(u)&&dotReady(a,'H02'));
  if(n&&type==='physical'&&guard&&dotUse(guard,'H02')){n--;dotExtra(source,guard,1)}
  const ward=dotAllies(u).find(a=>dotAdjacent(a,u)&&dotReady(a,'G09',2));
  if(n&&type==='physical'&&ward&&dotUse(ward,'G09',2))n=Math.max(0,n-2);
 }
 if(!runeward&&n&&u.dotArmor?.until>=g.round&&(u.dotArmor.physical?type==='physical':normal)){n=Math.max(0,n-1);delete u.dotArmor}
 return n;
}
function dotOnHurt(u,oldHP,ctx){
 if(!dotLive(u)||u.h>=oldHP)return;
 for(const a of dotAllies(u)){
  if(u.h*2<u.full&&dotUse(a,'T19'))dotHeal(a,u,1);
  if(tribes[u.i]===4&&dotUse(a,'D05'))dotBuff(a,1);
 }
}
function dotCounter(u,ctx){
 const a=ctx.source;if(ctx.kind==='normal'&&dotLive(u)&&dotLive(a)&&dotInRange(u,a)&&dotUse(u,'T01'))dotExtra(u,a,1)
}
function dotSurvive(u){
 if(u.dotRescued||u.lastUsed||u.reborn)return false;
 if(dotUse(u,'U01',1,false)){u.h=Math.max(1,Math.ceil(u.full/3));u.dotRescued=true;u.root=u.frozen=u.iced=0;clearBurn(u);delete u.dotBuff;delete u.dotMark;delete u.dotArmor;delete u.spellWeakens;delete u.dotHealBlock;delete u.dotBrace;u.dotBleed=u.dotFire=u.dotSlow=u.spellMoveNext=u.spellRangeNext=0;return true}
 if(dotUse(u,'H05',1,false)){u.h=1;u.dotRescued=true;return true}
 g.dotRescues??=[false,false];
 const rescuer=dotAllies(u).find(a=>dotReady(a,'A06',1,false));
 if(rescuer&&!g.dotRescues[u.e]&&dotUse(rescuer,'A06',1,false)){u.h=1;u.dotRescued=true;g.dotRescues[u.e]=true;return true}
 return false;
}
function dotDeath(u){
 const enemy=dotNear(u,dotFoes(u))[0];if(!enemy)return;
 if(dotUse(u,'U04',1,false))dotExtra(u,enemy,2,'magic');
 if(dotLive(enemy)&&dotUse(u,'M06',1,false)&&dotExtra(u,enemy,2,'magic')>0)dotHeroHeal(u,1);
}
function dotRoundEnd(u,spellFire=false){
 if(!dotLive(u))return;
 if(u.dotBleed>0){u.dotBleed--;hurt(u,1,{kind:'extra',type:'true'})}
 if(!dotLive(u))return;
 if(u.dotFire>0){u.dotFire--;if(!spellFire)hurt(u,1,{kind:'extra',type:'magic'});u.burn=Math.max(u.burn||0,u.dotFire)}
 for(const k of ['dotBuff','dotArmor','dotMark'])if(u[k]?.until<=g.round)delete u[k];
 if(u.dotHealBlock<g.round)delete u.dotHealBlock;
}

dotSync();
