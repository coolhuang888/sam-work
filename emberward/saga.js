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
const rankAttackBonus=q=>Math.max(0,q),rankHealthBonus=q=>2*Math.max(0,q)
const atk=(i,q=grade(i))=>stats[i][1]+rankAttackBonus(q),life=(i,q=grade(i))=>stats[i][2]+rankHealthBonus(q)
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
function clearBurn(u){u.burn=0;u.spellBurnDamage=0;u.spellBurnTurns=0;u.scorch=false}
function spellBurnEnd(u){if(!g.units.includes(u))return;const n=Math.max(u.scorch?1:0,u.spellBurnTurns>0?u.spellBurnDamage||0:0);u.scorch=false;if(u.spellBurnTurns>0)u.spellBurnTurns--;if(!u.spellBurnTurns)u.spellBurnDamage=0;u.burn=u.spellBurnTurns||0;if(n)hurt(u,n)}
function spellControlCap(u){return u.boss||u.ice||u.priest?1:2}
function spellControl(u,key,n){const k=Math.min(spellControlCap(u),n);u[key]=Math.max(Number(u[key])||0,k);return k}
function spellWeaken(u,n,turns,key='silence'){
 if(n<=0||turns<=0)return
 u.spellWeakens??={};const old=u.spellWeakens[key]||{amount:0,turns:0}
 u.spellWeakens[key]={amount:Math.max(old.amount,n),turns:Math.max(old.turns,turns)}
}
function spellWeakenAmount(u,key){return u.spellWeakens?.[key]?.turns>0?u.spellWeakens[key].amount:0}
function effectiveAttack(u){return Math.max(0,u.a-Math.max(spellWeakenAmount(u,'silence'),u.root?spellWeakenAmount(u,'vortex'):0))}
function effectiveMove(u){return Math.min(9,u.m+(u.spellMoveNext||0))}
function effectiveRange(u){return Math.min(9,u.r+(u.spellRangeNext||0))}
function finishSpellAction(u){
 u.root=Math.max(0,(+u.root||0)-1)
 u.spellMoveNext=0;u.spellRangeNext=0
 if(u.spellWeakens)for(const k of Object.keys(u.spellWeakens)){const w=u.spellWeakens[k];if(--w.turns<=0||k==='vortex'&&!u.root)delete u.spellWeakens[k]}
}
function addSpellPermanent(u,property,tracker,n,cap){
 const increment=Math.max(0,Math.min(n,cap-(u[tracker]||0)))
 u[tracker]=(u[tracker]||0)+increment;u[property]+=increment
}
function spellPush(u,n,collision=0){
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
function heal(u,n){u.h=Math.min(u.full,u.h+n)}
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
  case 5:u.root=Math.max(+u.root||0,b);hit(a);break
  case 6:u.root=u.frozen=false;clearBurn(u);heal(u,a);u.s+=b;break
  case 7:hurt(u,999);line.forEach(v=>hurt(v,a));break
  case 8:u.m+=a;u.a+=b;break
  case 9:line.filter(x=>x.k>=k).sort((a,b)=>a.k-b.k).slice(0,b).forEach(x=>hurt(x,a));break
  case 10:add(g.last,k,0,g.lastRank??Math.max(0,grade(g.last)));at(k).h=Math.min(at(k).full,a);at(k).s+=b;g.last=null;break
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
function fallen(u){
 if((!u.e||u.aiCard)&&tribes[u.i]===3&&!u.reborn){u.reborn=true;u.h=1;showAbility(u,'base');return}
 if(rankSurvive(u))return
 g.units.splice(g.units.indexOf(u),1)
 if(u.e){if(inc('kills')>=2)g.report.double=true;if(u.i===4)inc('medics')
 if(u.ice)g.units.forEach(v=>v.iced=false)
 }else{dialogue.soldier(u.i,2);g.report.dead=true;g.last=u.i;g.lastRank=unitRank(u);}
 g.units.filter(x=>x.e===u.e&&(!x.e||x.aiCard)&&tribes[x.i]===6).forEach(x=>{x.a++;showAbility(x,'base')});rankFinalDeath(u)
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
function skillKeys(i){if(!troop(i))return [];let j=cardRole(i),r=tribes[i];return ['base',greenByRole[j],blueByRace[r],purpleByRole[j],redByRace[r],goldByRole[j]]}
function skillData(i,k){return k==='base'?baseAbility(i):abilityBook[k]}
function unitRank(u){return Math.max(0,Math.min(5,u?.q??0))}
function rankSkill(u,k){const j=skillKeys(u.i).indexOf(k);return j>0&&unitRank(u)>=j}
function showAbility(u,k){
 if(!u||!troop(u.i))return
 const data=skillData(u.i,k);if(!data)return
 if(g){g.skillLog??=[];g.skillLog.push({i:u.i,k,q:unitRank(u),e:u.e});if(g.skillLog.length>16)g.skillLog.shift()}
 if(typeof skillFX==='function')skillFX(u.k,tr(data[0]),data[3],unitRank(u))
}
function rankProc(u,k,fn){if(rankSkill(u,k)){fn();showAbility(u,k);return true}return false}
function otherAllies(u,same=true){return g.units.filter(v=>v!==u&&v.e===u.e&&(!same||lane(v.k)===lane(u.k)))}
function weakest(u,same=true,injured=false){return otherAllies(u,same).filter(v=>!injured||v.h<v.full).sort((a,b)=>a.h/a.full-b.h/b.full||a.k-b.k)[0]}
function frontAlly(u){return otherAllies(u).sort((a,b)=>(u.e?1:-1)*(a.k-b.k))[0]}
function rankDeploy(u){
 rankProc(u,'shield',()=>u.s++)
 rankProc(u,'iron',()=>u.s+=2)
 const f=frontAlly(u);if(f)rankProc(u,'oath',()=>f.s++)
}
function rankActionStart(u){
 if(u.root&&!u.wingsUsed&&rankProc(u,'wings',()=>{u.root=false;u.wingsUsed=true})){}
 if((u.root||u.frozen)&&!u.freedomUsed)rankProc(u,'freedom',()=>{u.root=u.frozen=false;u.freedomUsed=true})
}
function rankMoved(u,steps){if(steps>=2)rankProc(u,'moveWard',()=>u.s++)}
function rankAttackDamage(u,v,amount,steps,dist){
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
 const target=g.units.filter(v=>v.e!==u.e&&lane(v.k)===lane(u.k)).sort((a,b)=>Math.abs(a.k-u.k)-Math.abs(b.k-u.k))[0]
 if(target)rankProc(u,'death',()=>hurt(target,2))
 if(g.hp&&g.hp[u.e]< (g.heroMax?.[u.e]??(u.e?enemyHP(g.i):heroHP())))rankProc(u,'mercy',()=>g.hp[u.e]++)
}
function rankRoundEnd(){
 for(const u of g.units.slice())spellBurnEnd(u)
 for(const u of g.units.slice())if(g.units.includes(u)){
  if(u.h*2<=u.full&&u.h<u.full)rankProc(u,'renew',()=>heal(u,1))
  if(u.s<6)rankProc(u,'shell',()=>u.s++)
 }
}
// Rank tree UI shares the exact skill data and unlock checks used by battle.
function skillCount(i,q){return troop(i)?Math.max(0,Math.min(6,q+1)):0}
function skillPips(i,q){return troop(i)?'<em class="skillPips" aria-label="'+skillCount(i,q)+' '+t('skills','技能')+'">'+skillCount(i,q)+'<i>✧</i></em>':''}
function skillTreeContent(i,q,k){
 const keys=skillKeys(i),selected=Math.max(0,Math.min(5,k??Math.max(0,q))),data=skillData(i,keys[selected]),open=selected<=q
 const labels=keys.map((id,j)=>{const d=skillData(i,id),unlocked=j<=q,status=unlocked?t('Unlocked','已解鎖'):t('Locked','未解鎖'),mark=unlocked?'<path d="m5 12 4 4 10-10"/>':'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v2"/>';return '<button type="button" class="skillNode q'+j+(unlocked?' unlocked':' sealed')+(j===selected?' current':'')+'" aria-label="'+tr(ranks[j])+' · '+tr(d[0])+' · '+status+'" aria-pressed="'+(j===selected)+'" onclick="selectSkillNode(this,'+i+','+q+','+j+')"><span><small>'+tr(ranks[j])+'</small><strong>'+tr(d[0])+'</strong></span><svg class="skillStateMark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+mark+'</svg></button>'}).join('')
 return '<div class="skillTreeHead"><strong>'+t('Skill progression','技能成長')+'</strong><b>'+skillCount(i,q)+' / 6 '+t('unlocked','已解鎖')+'</b></div><div class="skillNodes">'+labels+'</div><div class="skillExplanation q'+selected+'"><div><i>'+data[3]+'</i><strong>'+tr(data[0])+'</strong><small>'+tr(data[2])+'</small></div><p>'+tr(data[1])+'</p><small class="skillStatus">'+(open?t('Active at this rank','此品質已生效'):t('Unlocks at ','提升至 ')+tr(ranks[selected])+t(' rank',' 即解鎖'))+'</small></div>'
}
function skillTree(i,q,k){return '<section class="skillTree">'+skillTreeContent(i,q,k)+'</section>'}
function selectSkillNode(button,i,q,k){button.closest('.skillTree').innerHTML=skillTreeContent(i,q,k)}
function viewSkillTree(i,q,k){if(!troop(i)||lock)return;modal('<section class="skillModal"><header><div class="skillModalArt">'+img(i)+'</div><div><small>'+t('Unit abilities','士兵技能')+'</small><h2>'+N(i)+'</h2></div>'+btn(t('Close','關閉'),'closeBox()','roundel')+'</header>'+skillTree(i,q,k)+'</section>')}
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
 const {i,q}=card,[cost,a,h,m,r]=stats[i],c=chap(g.i),moves=[]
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
