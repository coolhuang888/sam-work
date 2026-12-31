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
const legacyUnitRoster=roster.slice()
function code(r,j){return legacyUnitRoster[r*12+j]}
const envoy=code(1,3),smith=code(4,8),bolt=code(1,9),lancer=code(0,10),angel=code(7,11)
for(const [id,n,s,v] of [[envoy,'Courier/精靈信使','Deploy: draw 1 card/入場抽一張牌',[2,1,3,2,1]],[smith,'Runesmith/符文工匠','Shield front ally +2/前排友軍加 2 盾'],[bolt,'Soulbow/穿魂弩手','Pierce 1 behind/穿透後方 1 傷'],[lancer,'Gryphon/獅鷲槍騎','Move 2: attack +2/移動兩格攻擊加 2'],[angel,'Seraph/白翼天使','Heal allies 2/全軍回 2 血']]){
 names[id]=n;skills[id]=s;if(v)stats[id]=v
}
const magic=split('Repel/震退|Meteor/隕火|Codex/秘典|Mend/治療|Rally/集結|Frost/霜凍|Spark/火花|Aegis/神盾|Sunder/碎盾|Sprint/疾行|Volley/箭雨|Focus/專注|Bless/祝福|Flood/洪流|Silence/沉默|Tonic/靈藥|Vortex/漩渦|Doom/末日|Chill/冰箭|Beacon/烽火')
const texts=split('Push 2 tiles/推後 2 格|Lane damage 3/全路 3 傷|Draw 2/抽 2 張|Heal 5/治療 5|All allies attack +1/全軍攻擊加 1|Freeze one turn/凍結一輪|Deal 2/造成 2 傷|Shield +6/加 6 盾|Strip shield and deal 2/破盾並造成 2 傷|Move +1/移動加 1|All enemies take 2/全敵 2 傷|Range +1/射程加 1|Heal all allies 3/全軍回 3 血|Push entire lane/整路擊退 1 格|Attack −2/攻擊減 2|Hero heals 3/英雄回 3 血|Root all enemies/全敵定身|Deal 8/造成 8 傷|Deal 2 and root/定身並造成 2 傷|Lane shield +3/全路加 3 盾')
magic.forEach((n,j)=>{const i=104+j;names[i]=n;skills[i]=texts[j];stats[i]=[[2,4,3,2,5,2,1,3,2,1,5,2,3,2,2,3,4,6,2,3][j]];art[i]=[10,9,8,8,8,10,9,8,9,8,11,8,8,10,10,8,10,9,10,8][j]})
roster.push(8,9,10,11,...range(20).map(j=>104+j))
// V3.1 active inventory. Keep legacy definitions for scripted boss-only obstacles.
const retiredCardIds=[17,18,20,22,26,30,31,33,40,42,43,45,49,53,55,56,60,61,63,66,71,73,76,77,81,83,89,90,95,98,100,101];
const v31RosterUnits=[0,1,16,4,19,21,23,24,25,2,27,28,29,7,32,34,35,36,37,3,38,39,41,44,46,47,48,50,51,52,54,57,58,59,62,5,6,64,65,67,68,69,70,72,74,75,78,79,80,82,84,85,86,87,88,91,92,93,94,96,97,99,102,103];
const v31RosterSpells=[8,9,10,11,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127];
const v31CardSet=new Set([...v31RosterUnits,...v31RosterSpells]);
roster.splice(0,roster.length,...v31RosterUnits,...v31RosterSpells);
names[124]="Formation Shift/戰陣轉移";stats[124]=[2];skills[124]='';art[124]=8;
names[125]="Soul Cleanse/淨魂";stats[125]=[2];skills[125]='';art[125]=8;
names[126]="Phantom Decoy/幻影替身";stats[126]=[3];skills[126]='';art[126]=8;
names[127]="Muster Orders/軍令調度";stats[127]=[2];skills[127]='';art[127]=8;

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
// Boss copy matches the existing encounter rules; skill values are unchanged.
const bossRules=[
 ['Iron Front/鐵壁前鋒','The frontmost enemy gains 2 shield./最前方敵兵獲得 2 點護盾。','Even rounds, before enemy movement; requires an enemy unit./偶數回合敵軍行動前，場上須有敵兵。','No immunity. Break the shield with attacks./無免疫，攻擊可擊破護盾。'],
 ['Bell Tower Barrage/鐘樓砲擊','Deals 3 damage to every unit on the targeted lane, including enemies./對指定一路所有士兵造成 3 傷害，包含敵兵。','At the end of every third round; rotates through lanes 1–3./每三回合結束時，依序砲擊第 1 至 3 路。','No immunity. Avoid the targeted lane./無免疫，避開砲擊路線。'],
 ['Grave Reinforcements/亡靈增援','Summons a lancer in each flank if its reinforcement tile is free./兩翼指定空格各增援一名槍兵。','After a hit reduces boss HP below 15; once per battle./頭目被命中後生命低於 15，整場一次。','No immunity. Clear reinforcements and keep attacking./無免疫，清除增援並繼續攻擊。'],
 ['Ashen Armor & Fire/灰燼甲火','At 24 HP, enemies gain 2 shield once. At 12 HP, lane fire begins next round and deals 3 damage to every unit on its rotating lane./生命降至 24 時敵軍獲得 2 盾一次；降至 12 時下回合開始輪流焚燒一路，所有士兵受 3 傷。','Triggered by hits at the HP thresholds; lane fire resolves at round end./被命中達到生命門檻時觸發；火焰在回合結束結算。','No immunity. Break shields and avoid the burning lane./無免疫，破盾並避開灼燒路線。'],
 ['Scorching Formation/灼翼連陣','Player units orthogonally adjacent to another ally take 2 damage./與其他友軍上下左右相鄰的我方士兵各受 2 傷。','At the end of even rounds./偶數回合結束時。','No immunity. Leave space between allies./無免疫，分散佈陣。'],
 ['Blood Offering/血契祭禮','Deals 999 damage to the first enemy unit and heals the boss by 3, up to its maximum HP./對首名敵兵造成 999 傷害，頭目回復 3 生命，不超過上限。','At the end of every third round, if an enemy unit exists./每三回合結束時，場上須有敵兵。','No immunity. Clear enemy units before the ritual./無免疫，儀式前清除敵兵。'],
 ['Rune Resistance/符文抗性','Odd rounds: hits on the boss lose 2 damage (minimum 1). Even rounds: damage to enemy units while a player card is selected loses 2 (minimum 0)./奇數回合頭目受擊傷害減 2（最低 1）；偶數回合我方選牌期間對敵兵造成的傷害減 2（最低 0）。','Alternates each round./每回合交替生效。','No full boss immunity. Attack on even rounds for full boss damage./頭目並非完全免疫，偶數回合攻擊頭目可造成完整傷害。'],
 ['Icebound Prison/霜鏡冰牢','Creates a 2 HP ice crystal and freezes the first allied unit; destroying a crystal thaws all allies./生成 2 生命冰晶並凍結首名我方士兵；擊破冰晶可解凍所有友軍。','Every third round at round end, if allies exist, no crystal exists and a crystal tile is free./每三回合結束時，須有我方士兵、無冰晶且指定格為空。','No boss immunity. Destroy the ice crystal to unfreeze allies./頭目無免疫，擊破冰晶解除凍結。'],
 ['Seraphic Sanctuary/熾天庇護','The boss is immune while any marked healer survives. At round end missing healers return on free flank tiles if one survives./任一專屬醫士存活時頭目免疫；回合結束若仍有一名存活，缺少的醫士會在兩翼指定空格復生。','Two healers start in the outer lanes; immunity persists while either survives./開場兩翼各一名醫士，任一存活即維持免疫。','Defeat both marked healers before the same round ends; then hit the boss./同一回合結束前擊殺兩名專屬醫士，即可解除免疫並攻擊頭目。'],
 ['Threefold Rune Seal/三路符文封印','All boss damage is blocked while any rune remains, including the hit that breaks the last rune./任一符文尚存時所有頭目傷害均無效，包含解除最後符文的命中。','Three lane runes are active at battle start; a hit on the boss from a lane clears its rune./開場三路符文生效，各路命中頭目一次即可消除該路符文。','Hit the boss from all three lanes once; subsequent hits deal damage./三路各命中頭目一次，後續命中才會造成傷害。']
]
const lore=split('Even rounds: front enemy gains 2 shield/偶數輪敵前排加 2 盾|Every third round: rotating lane takes 3 damage/每三回合輪流砲擊一路 3 傷|Below 15 HP: flank reinforcements once/低於 15 血兩翼增援一次|24 HP: 2 shield · 12 HP: lane fire next round/24 血加 2 盾，12 血下輪啟動火焰|Even rounds: adjacent player allies take 2/偶數輪相鄰我方士兵受 2 傷|Every third round: 999 damage to enemy unit, heal 3/每三輪對敵兵造成 999 傷，頭目回血 3|Odd: boss hit −2 · even: selected-card damage to enemy units −2/奇數輪頭目減傷 2，偶數輪敵兵抵抗選牌傷害 2|Every third round: ice crystal freezes ally/每三輪冰晶凍結友軍，擊破冰晶解凍|Immune while a marked healer lives. Defeat both in one round./醫士存活時免疫，同輪擊殺兩名解除|Immune until all 3 lanes hit the boss once/三路各命中頭目一次解除免疫')
const areas=split('Gate/隘口|Raid/奇襲|Fork/岔道|Rescue/救援|Keep/堡壘|Pass/山道|Seal/封印|Siege/守城|Vanguard/前鋒')
const bossHP=[22,29,34,40,46,52,58,60,64,72],chap=i=>Math.floor(i/10),isBoss=i=>i%10===9,defend=i=>i%10===7||i===22
for(let i=10;i<100;i++){
 let c=chap(i),s=i%10
 stages[i]=s===9?bosses[c]:[0,1].map(l=>campaign[c].split('/')[l]+(l?'':' ')+areas[s].split('/')[l]).join('/')
 foes[i]=[12,13,14,15,12,15,13,14,14,15][c]
}
Object.assign(stages,{10:'Ironworks/黑鐵匠坊',12:'Briarwood/荊棘林',15:'Bonefield/骸骨陣',20:'Mist Tomb/迷霧陵園',22:'Caravan/難民車隊',25:'Stonefall/碎岩坡',30:'Frost Peak/霜冠峰',32:'Starbridge/星隕橋',35:'Silent City/沉寂王都'})
// Campaign difficulty is independent of the player's collection and test mode.
const chapterFieldHP=[8,16,20,24,28,32,36,40,44,48]
function enemyHP(i){
 if(isBoss(i))return bossHP[chap(i)]
 if(i<9)return [8,10,12,12,13,15,15,16,17][i]
 return chapterFieldHP[chap(i)]+Math.floor((i%10)*.8)+(i%10===4?1:0)
}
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
 p.deck??=[];for(let i=0;i<128;i++)p.deck[i]??=0
 // The 32 experimental retired cards and references in each of the three decks are removed, not exchanged.
 const zeroCounts=a=>{if(Array.isArray(a)){for(let i=0;i<128;i++)a[i]??=0;for(const id of retiredCardIds)a[id]=0}}
 const zeroRanks=a=>{if(Array.isArray(a)){for(let i=0;i<128;i++)a[i]??=[0,0,0,0,0,0];for(const id of retiredCardIds)a[id]=[0,0,0,0,0,0]}}
 for(const id of retiredCardIds)if(p.copies)delete p.copies[id]
 zeroCounts(p.deck);zeroRanks(p.deckRanks);for(const a of p.builds||[])zeroCounts(a);for(const a of p.buildRanks||[])zeroRanks(a)
 for(const k of ['recent','recentCards','lastDraw','lastResults'])if(Array.isArray(p[k]))p[k]=p[k].filter(x=>v31CardSet.has(typeof x==='number'?x:x?.i??x?.id))
 for(const k of ['selectedCard','forgeCard','selectedCardId'])if(retiredCardIds.includes(p[k]))delete p[k]
 p.rosterMigration='3.1'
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
function commandHint(){return '<div class="tacticalReadout commanderReadout"><div class="readoutMetric readoutRace">'+commanderIcon(g.hero)+'<div class="readoutText"><small>'+t('Commander skill','指揮官技能')+'</small><strong>'+tr(powers[g.hero])+'</strong></div></div><div class="readoutMetric readoutMana">'+readoutIcon('readoutMana')+'<div class="readoutText"><small>'+t('Mana cost','法力消耗')+'</small><strong>'+commanderMana+' · '+t('CD ','冷卻 ')+commanderCooldown+'</strong></div></div><div class="readoutEffect spellReadoutEffect">'+readoutIcon('readoutEffect')+'<div class="spellEffectCopy"><small>'+t('Effect','效果')+'</small> <strong>'+commandDescription(g.hero)+'</strong></div></div></div>'}
// Spell growth V121: the approved twenty-four cards, six independent ranks.
// Each column is a named numeric parameter shared by combat, AI and UI.
const spellDefs={
 8:['friend','shield',{shield:[3,4,5,6,7,8]}],
 9:['enemy','fire',{damage:[3,3,4,4,5,6],burnDamage:[1,1,1,1,2,2],burnTurns:[1,2,2,3,3,3]}],
 10:['enemy','root',{root:[1,1,1,2,2,2],damage:[0,1,2,2,3,4]}],
 11:['enemyLane','lightning',{damage:[3,4,4,5,5,6],bonusDamage:[0,0,1,1,2,2]}],
 104:['enemy','push',{push:[2,3,3,4,4,5],collision:[0,0,1,1,2,2]}],
 105:['enemyLane','meteor',{damage:[2,2,3,3,4,4],burnDamage:[1,1,1,1,1,2],burnTurns:[1,2,2,3,3,3]}],
 106:['draw','draw',{draw:[2,3,4,5,6,7]}],
 107:['friend','heal',{heal:[5,6,7,8,10,12]}],
 108:['allFriends','rally',{attack:[1,1,2,2,2,3],frontAttack:[0,1,1,2,3,3]}],
 109:['enemy','freeze',{freeze:[1,1,1,1,2,2],damage:[0,1,2,3,3,4]}],
 110:['enemy','damage',{damage:[3,4,6,7,9,11]}],
 111:['friend','shield',{shield:[6,8,10,12,14,16]}],
 112:['enemy','strip',{damage:[2,3,4,5,6,8]}],
 113:['friend','move',{move:[1,1,2,2,3,3],nextMove:[0,1,1,2,2,3]}],
 114:['allEnemies','volley',{damage:[2,2,3,3,4,4],frontDamage:[0,1,1,2,2,3]}],
 115:['friend','range',{range:[1,1,2,2,3,3],nextRange:[0,1,1,2,2,3]}],
 116:['allFriends','bless',{heal:[3,3,4,4,5,5],weakHeal:[0,1,1,2,2,3]}],
 117:['enemyLane','push',{push:[1,1,2,2,3,3],collision:[0,1,1,2,2,3]}],
 118:['enemy','weaken',{weaken:[2,2,3,3,4,5],weakenTurns:[1,2,2,3,3,3]}],
 119:['hero','heroHeal',{heroHeal:[3,4,5,6,7,8]}],
 120:['allEnemies','vortex',{root:[1,1,1,2,2,2],weaken:[0,1,2,2,3,4]}],
 121:['enemy','damage',{damage:[8,9,10,11,13,15]}],
 122:['enemy','root',{damage:[2,3,4,4,5,6],root:[1,1,1,2,2,2]}],
 123:['friendLane','shield',{shield:[3,4,5,6,7,8]}],
 124:['pair','swap',{distance:[1,2,3,3,4,4],nextMove:[0,0,0,1,1,2]}],
 125:['friend','cleanse',{cleanse:[1,1,2,2,3,3],heal:[0,1,1,2,2,3]}],
 126:['deployment','phantom',{life:[3,4,5,6,7,8],duration:[2,2,2,3,3,3]}],
 127:['search','search',{maxCost:[2,3,4,4,5,6],draw:[1,1,1,2,2,2]}]
}
const spellLabels={distance:'Swap distance/交換距離',cleanse:'Conditions removed/解除狀態數',life:'Decoy health/幻影生命',duration:'Duration/持續輪數',maxCost:'Maximum mana cost/費用上限',shield:'Shield/護盾',damage:'Damage/傷害',burnDamage:'Burn damage/每輪燃燒傷害',burnTurns:'Burn rounds/燃燒輪數',root:'Root actions/定身次數',bonusDamage:'Target bonus/指定目標額外傷害',push:'Push tiles/擊退格數',collision:'Blocked damage/撞擊傷害',draw:'Cards drawn/抽牌張數',heal:'Healing/回復生命',attack:'Team attack/全軍攻擊',frontAttack:'Front ally bonus/前排額外攻擊',freeze:'Frozen actions/凍結次數',move:'Move bonus/移動加成',nextMove:'Next move/下次額外移動',range:'Range bonus/射程加成',nextRange:'Next range/下次額外射程',frontDamage:'Front enemy bonus/前排額外傷害',weakHeal:'Weakest ally bonus/最低血量比例額外治療',weaken:'Attack reduction/攻擊降低',weakenTurns:'Reduction actions/降低攻擊次數',heroHeal:'Commander healing/指揮官回血'}
function spellRank(q){return Math.max(0,Math.min(5,Math.floor(Number(q)||0)))}
function spellStats(i,q){const def=spellDefs[i];if(!def)return {};return Object.fromEntries(Object.entries(def[2]).map(([k,v])=>[k,v[spellRank(q)]]))}
function spellRows(i,q){return Object.entries(spellStats(i,q)).map(([key,value])=>[tr(spellLabels[key]),value])}
function spellDescription(i,q=0,zh=p.zh){
 const d=spellDefs[i];if(!d)return '—'
 const s=spellStats(i,q),L=(a,b)=>zh?b:a
 const target=L('Target ','指定'),damage=n=>L(n+' damage',n+' 點傷害'),healText=n=>L('restore '+n+' HP','回復 '+n+' 點生命'),burn=L('burn '+s.burnDamage+' damage × '+s.burnTurns+' rounds','每輪燃燒 '+s.burnDamage+' 傷，持續 '+s.burnTurns+' 輪'),root=L('root '+s.root+' actions','定身 '+s.root+' 次行動'),extra=(n,eng,ch)=>n?L('; '+eng+' '+n,'；'+ch+' '+n):''
 switch(i){
 case 124:return L('Swap two allies within '+s.distance+' tiles'+(s.nextMove?'; both gain '+s.nextMove+' move next action':'')+'.','交換兩名距離不超過 '+s.distance+' 格的友軍'+(s.nextMove?'；雙方下次移動 +'+s.nextMove:'')+'。')
 case 125:return L('Cleanse up to '+s.cleanse+' negative conditions from an ally'+(s.heal?' and restore '+s.heal+' HP':'')+'.','解除指定友軍最多 '+s.cleanse+' 種負面狀態'+(s.heal?'，並回復 '+s.heal+' 點生命':'')+'。')
 case 126:return L('Create a '+s.life+' HP phantom in an empty deployment tile for '+s.duration+' rounds. One per side; it cannot attack or move.','在己方部署空格召喚 '+s.life+' 點生命的幻影，持續 '+s.duration+' 輪。每方限一個，無法攻擊或移動。')
 case 127:return L('Draw '+s.draw+' troop cards costing at most '+s.maxCost+' from your deck.','從己方牌庫取得最多 '+s.draw+' 張費用不超過 '+s.maxCost+' 的士兵牌。')
 case 8:case 111:return L('Grant target ally '+s.shield+' shield.','指定友軍獲得 '+s.shield+' 點護盾。')
 case 123:return L('Grant all allies in target lane '+s.shield+' shield.','指定路線全體友軍各獲得 '+s.shield+' 點護盾。')
 case 9:return L('Target enemy: '+damage(s.damage)+'; '+burn+'.','指定敵軍造成 '+damage(s.damage)+'；'+burn+'。')
 case 105:return L('All enemies in target lane: '+damage(s.damage)+' each; '+burn+'.','指定路線全敵各受 '+damage(s.damage)+'；'+burn+'。')
 case 11:return L('All enemies in target lane: '+damage(s.damage)+' each','指定路線全敵各受 '+damage(s.damage))+extra(s.bonusDamage,'selected enemy takes extra damage','指定敵軍額外受傷')+L('.','。')
 case 10:case 122:return L('Target enemy: '+root,'指定敵軍'+root)+extra(s.damage,'instant damage','立即傷害')+L('.','。')
 case 104:case 117:return L((i===104?'Target enemy':'All enemies in target lane')+': push '+s.push+' tiles',(i===104?'指定敵軍':'指定路線全敵各')+'擊退 '+s.push+' 格')+extra(s.collision,'damage if blocked','受阻撞擊傷害')+L('.','。')
 case 106:return L('Draw '+s.draw+' cards (hand limit 12).','抽取 '+s.draw+' 張牌（手牌上限 12 張）。')
 case 107:return L('Target ally: '+healText(s.heal)+'.','指定友軍'+healText(s.heal)+'。')
 case 108:return L('All allies gain +'+s.attack+' attack for this battle','全體友軍本場戰鬥攻擊 +'+s.attack)+extra(s.frontAttack,'extra front ally attack','最前方友軍額外攻擊 +')+L(' (battle cap: +3 team, +3 front bonus).','（本場全軍與前排額外加成各最多 +3）。')
 case 109:return L('Target enemy: freeze '+s.freeze+' actions','指定敵軍凍結 '+s.freeze+' 次行動')+extra(s.damage,'instant damage','立即傷害')+L('.','。')
 case 110:case 121:return L('Target enemy takes '+damage(s.damage)+'.','指定敵軍造成 '+damage(s.damage)+'。')
 case 112:return L('Strip all target enemy shield, then deal '+damage(s.damage)+'.','清除指定敵軍全部護盾，再造成 '+damage(s.damage)+'。')
 case 113:return L('Target ally: +'+s.move+' move for this battle','指定友軍本場戰鬥移動 +'+s.move)+extra(s.nextMove,'extra move next action','下一次行動額外移動 +')+L(' (permanent bonus cap +3; next-action bonus takes the highest, max +3).','（本場永久加成最多 +3；下次行動加成取最高，最多 +3）。')
 case 114:return L('All enemies take '+damage(s.damage)+' each','全體敵軍各受 '+damage(s.damage))+extra(s.frontDamage,'extra damage to front enemy in each lane','每路最前方敵軍額外受傷')+L('.','。')
 case 115:return L('Target ally: +'+s.range+' range for this battle','指定友軍本場戰鬥射程 +'+s.range)+extra(s.nextRange,'extra range next action','下一次行動額外射程 +')+L(' (permanent bonus cap +3; next-action bonus takes the highest, max +3).','（本場永久加成最多 +3；下次行動加成取最高，最多 +3）。')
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
function v31SwapPair(a,b,e,q){
 return !!a&&!!b&&a!==b&&g.units.includes(a)&&g.units.includes(b)&&a.h>0&&b.h>0&&!a.phantom&&!b.phantom&&!a.ice&&!b.ice&&Number(!!a.e)===Number(!!e)&&Number(!!b.e)===Number(!!e)&&row(a.k)&&row(b.k)&&Math.abs(lane(a.k)-lane(b.k))+Math.abs(a.k%9-b.k%9)<=spellStats(124,q).distance
}
function v31SwapPeers(k,e,q){const a=at(k);return spellSide(e).filter(b=>v31SwapPair(a,b,e,q))}
function v31NegativeList(u){
 const result=[]
 if(u.root)result.push(()=>{u.root=0})
 if(u.frozen)result.push(()=>{u.frozen=0})
 if(u.burn||u.scorch||u.dotFire||u.spellBurnTurns)result.push(()=>clearBurn(u))
 if(u.dotBleed>0)result.push(()=>{u.dotBleed=0})
 if(u.spellWeakens?.silence)result.push(()=>delete u.spellWeakens.silence)
 if(u.spellWeakens?.vortex)result.push(()=>delete u.spellWeakens.vortex)
 if(u.dotHealBlock>=g.round)result.push(()=>delete u.dotHealBlock)
 if(u.dotSlow>0)result.push(()=>{u.dotSlow=0})
 for(const key of ['dotHeavyStep','dotShieldPenalty','dotArmorBreak','dotNoArmor'])if(u[key]>=g.round)result.push(()=>delete u[key])
 for(const key of ['dotWeakAttack','dotMark'])if(u[key])result.push(()=>delete u[key])
 return result
}
function v31SearchMatches(e,q){const s=spellStats(127,q),pile=e?g.enemyPile:g.pile;return (pile||[]).filter(card=>{const id=e?card.i:card;return troop(id)&&v31CardSet.has(id)&&stats[id][0]<=s.maxCost})}
function v31Search(e,q){
 const s=spellStats(127,q),pile=e?g.enemyPile:g.pile,hand=e?g.enemyHand:g.hand;if(!pile||!hand)return 0;
 let n=0;for(let j=0;j<pile.length&&n<s.draw&&hand.length<12;){const id=e?pile[j].i:pile[j];if(troop(id)&&v31CardSet.has(id)&&stats[id][0]<=s.maxCost){const [card]=pile.splice(j,1);if(e)hand.push(card);else{hand.push(card);const qr=g.pileRanks?.splice(j,1)[0];g.handRanks??=[];g.handRanks.push(qr??Math.max(0,grade(id)))}n++}else j++}return n
}
function spellLegal(i,k,e=0,q=0,first=null){
 if(!spellDefs[i]||!Number.isInteger(k)||k<0||k>=27||!row(k))return false
 const scope=spellDefs[i][0],u=at(k);
 if(i===124)return first!=null?v31SwapPair(at(first),u,e,q):v31SwapPeers(k,e,q).length>0;
 if(i===125)return !!u&&Number(!!u.e)===Number(!!e)&&(v31NegativeList(u).length>0||spellStats(i,q).heal>0&&u.h<u.full);
 if(i===126)return !u&&(e?k%9>=7:k%9<2)&&!spellSide(e).some(v=>v.phantom);
 if(i===127)return v31SearchMatches(e,q).length>0;
 if(i===11)return !!u&&Number(!!u.e)!==Number(!!e)
 return scope==='draw'||scope==='hero'||spellTargets(i,k,e).length>0
}
function spellApplyBurn(u,n,turns){if(!g.units.includes(u)||n<=0||turns<=0)return;u.spellBurnDamage=Math.max(u.spellBurnDamage||0,n);u.spellBurnTurns=Math.max(u.spellBurnTurns||0,turns);u.burn=Math.max(u.burn||0,u.spellBurnTurns)}
function clearBurn(u){u.dotFire=0;u.burn=0;u.spellBurnDamage=0;u.spellBurnTurns=0;u.scorch=false}
function spellBurnEnd(u){if(!g.units.includes(u))return;const n=Math.max(u.scorch?1:0,u.spellBurnTurns>0?u.spellBurnDamage||0:0);u.scorch=false;if(u.spellBurnTurns>0)u.spellBurnTurns--;if(!u.spellBurnTurns)u.spellBurnDamage=0;u.burn=u.spellBurnTurns||0;if(n){if(dotHas(u,'F03'))dotUse(u,'F03');hurt(u,Math.max(0,n-(dotHas(u,'F03')?1:0)))}}
function spellControlCap(u){return u.boss||u.ice||u.priest?1:2}
function spellControl(u,key,n){if(key==='frozen'&&n>0&&dotUse(u,'E06',1,false)){u.dotSlow=Math.max(1,u.dotSlow||0);return 0}if(key==='root'&&n>0&&dotUse(u,'T20',1,false))return 0;const k=Math.min(spellControlCap(u),n);u[key]=Math.max(Number(u[key])||0,k);return k}
function spellWeaken(u,n,turns,key='silence'){
 if(n<=0||turns<=0)return
 u.spellWeakens??={};const old=u.spellWeakens[key]||{amount:0,turns:0}
 u.spellWeakens[key]={amount:Math.max(old.amount,n),turns:Math.max(old.turns,turns)}
}
function spellWeakenAmount(u,key){return u.spellWeakens?.[key]?.turns>0?u.spellWeakens[key].amount:0}
function effectiveAttack(u){if(u.phantom)return 0;return Math.max(0,u.a-Math.max(spellWeakenAmount(u,'silence'),u.root?spellWeakenAmount(u,'vortex'):0))}
function effectiveMove(u){if(u.phantom)return 0;return Math.max(0,Math.min(9,u.m+(u.spellMoveNext||0)-(u.dotSlow||0)))}
function effectiveRange(u){if(u.phantom)return 0;return Math.min(9,u.r+(u.spellRangeNext||0))}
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
 if(n>0&&u.dotBracePush===g.round){delete u.dotBracePush;return 0}
 const dir=u.e?1:-1;let moved=0
 for(;moved<n;moved++){const next=u.k+dir;if(next<0||next>=27||lane(next)!==lane(u.k)||at(next))break;u.k=next;v31Ember(u);if(!dotLive(u))break}
 if(moved<n&&collision&&g.units.includes(u))hurt(u,collision)
 return moved
}
function applySpell(i,q,k,e=0,first=null){
 if(!spellLegal(i,k,e,q,first))return false
 const s=spellStats(i,q),def=spellDefs[i],units=spellTargets(i,k,e),target=at(k),dir=e?-1:1
 const living=fn=>units.forEach(u=>{if(g.units.includes(u))fn(u)})
 const deal=(u,n)=>{if(n>0&&g.units.includes(u))hurt(u,n)}
 const burn=u=>{deal(u,s.damage);spellApplyBurn(u,s.burnDamage,s.burnTurns)}
 switch(def[1]){
 case 'swap':{const a=at(first),b=at(k);if(!v31SwapPair(a,b,e,q))return false;[a.k,b.k]=[b.k,a.k];for(const u of [a,b])u.spellMoveNext=Math.min(3,Math.max(u.spellMoveNext||0,s.nextMove));break}
 case 'cleanse':v31NegativeList(target).slice(0,s.cleanse).forEach(remove=>remove());heal(target,s.heal);break
 case 'phantom':g.units.push({i:46,k,e,a:0,h:s.life,full:s.life,m:0,r:0,q:0,s:0,first:false,dot:true,summon:true,phantom:true,expires:g.round+s.duration-1,dotBaseAttack:0});break
 case 'search':v31Search(e,q);break
 case 'shield':living(u=>dotEnabled()?v31Shield(u,s.shield,Infinity):u.s+=s.shield);break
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
 case 'rally':{const front=spellFront(units,e);living(u=>{addSpellPermanent(u,'a','spellRally',s.attack,3);if(u===front)addSpellPermanent(u,'a','spellRallyExtra',s.frontAttack,3)});break}
 case 'move':living(u=>{addSpellPermanent(u,'m','spellMove',s.move,3);u.spellMoveNext=Math.min(3,Math.max(u.spellMoveNext||0,s.nextMove))});break
 case 'range':living(u=>{addSpellPermanent(u,'r','spellRange',s.range,3);u.spellRangeNext=Math.min(3,Math.max(u.spellRangeNext||0,s.nextRange))});break
 case 'heroHeal':g.hp[e]=Math.min(g.heroMax?.[e]??(e?enemyHP(g.i):heroHP()),g.hp[e]+s.heroHeal);break
 }
 return true
}

const HAND_LIMIT=12
function drawCards(n,limit=HAND_LIMIT){while(n--&&g.pile.length&&g.hand.length<limit){const id=g.pile.shift();if(g.handRanks)g.handRanks.push(g.pileRanks?.shift()??Math.max(0,grade(id)));g.hand.push(id)}}
function push(u,n){while(n--&&u.k%9<8&&!at(u.k+1))u.k++}
function heal(u,n){if(u.dotHealBlock>=g.round&&n>0){n=Math.max(0,n-2);delete u.dotHealBlock}u.h=Math.min(u.full,u.h+n)}
function useMagic(i,k,u,q=0,e=0,first=null){
 const all=g.units.slice(),friends=all.filter(x=>!x.e),foe=all.filter(x=>x.e),line=foe.filter(x=>lane(x.k)===lane(k)),hit=n=>hurt(u,n)
 if(i===-2){
  const [a,b]=commandNumbers(g.hero)
  switch(g.hero){
  case 0:if(dotEnabled())v31Shield(u,a,Infinity);else u.s+=a;break
  case 1:hit(a);break
  case 2:heal(u,a);break
  case 3:{const discard=commandLevel(3)===0||b,old=g.hand.length;drawCards(a,HAND_LIMIT+(discard?1:0));g.discard=!!discard&&g.hand.length>old;break}
  case 4:u.counter=a;break
  case 5:if(!dotUse(u,'T20',1,false))u.root=Math.max(+u.root||0,b);hit(a);break
  case 6:u.root=u.frozen=false;clearBurn(u);heal(u,a);if(dotEnabled())v31Shield(u,b,Infinity);else u.s+=b;break
  case 7:{
   // Sacrifice is a cost, not damage: bypass shields and every lethal-damage rescue.
   if(u&&!u.e&&g.units.includes(u)){u.h=0;u.s=0;fallen(u,true);line.forEach(v=>hurt(v,a))}
   break
  }
  case 8:u.m+=a;u.a+=b;break
  case 9:line.filter(x=>x.k>=k).sort((a,b)=>a.k-b.k).slice(0,b).forEach(x=>hurt(x,a));break
  case 10:{const prev=g.lastUnit;
 if(dotUnit(prev)){const revived={...prev,k,h:Math.min(prev.full,a),s:b,root:0,frozen:0,iced:0,burn:0,spellBurnTurns:0,spellBurnDamage:0,dotFire:0,dotBleed:0,dotSlow:0,dotBuff:undefined,dotArmor:undefined,dotMark:undefined,dotMist:undefined,dotHealBlock:undefined,spellWeakens:undefined,dotWeakAttack:undefined,dotArmorBreak:undefined,dotNoArmor:undefined,dotShieldPenalty:undefined,dotHeavyStep:undefined,spellMoveNext:0,spellRangeNext:0};g.units.push(revived)}
 else{add(g.last,k,0,g.lastRank??Math.max(0,grade(g.last)));at(k).h=Math.min(at(k).full,a);at(k).s+=b}
 g.last=null;g.lastUnit=null;break}
  case 11:if(!dotUse(u,'E06',1,false))u.frozen=Math.max(+u.frozen||0,a);else u.dotSlow=Math.max(1,u.dotSlow||0);if(b)hit(b);break
  }return
 }
 if(applySpell(i,q,k,e,first)&&!e)inc('casts')
}
function allowed(i,u,k,q=0,first=null){
 if(troop(i))return !u&&k%9<2
 if(i===-2){
 if(g.hero===10)return g.last!=null&&!u&&k%9<2
 if(g.hero===7&&u?.phantom)return false
 if(g.hero===3)return !!g.pile.length&&g.hand.length<HAND_LIMIT+(commandNumbers(3)[1]?1:0)
 return u&&!!u.e===[1,5,9,11].includes(g.hero)
 }
 return spellLegal(i,k,0,q,first)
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
 if(u.phantom){g.units.splice(g.units.indexOf(u),1);return}
 if(!sacrificed&&!dotUnit(u)&&(!u.e||u.aiCard)&&tribes[u.i]===3&&!u.reborn&&!u.dotRescued){u.reborn=true;u.h=1;showAbility(u,'base');return}
 if(!sacrificed&&dotEnabled()&&dotSurvive(u))return;
 if(!sacrificed&&!dotUnit(u)&&!u.dotRescued&&rankSurvive(u))return
 if(typeof battleArtDeath==='function')battleArtDeath(u);
 g.units.splice(g.units.indexOf(u),1)
 if(u.e){if(inc('kills')>=2)g.report.double=true;if(u.i===4)inc('medics')
 if(u.ice)g.units.forEach(v=>v.iced=false)
 }else if(!u.summon){dialogue.soldier(u.i,2);g.report??={hits:[]};g.report.dead=true;g.last=u.i;g.lastRank=unitRank(u);g.lastUnit=u;}
 g.units.filter(x=>!dotUnit(x)&&x.e===u.e&&(!x.e||x.aiCard)&&tribes[x.i]===6).forEach(x=>{x.a++;showAbility(x,'base')});rankFinalDeath(u);if(dotEnabled()&&!dotUnit(u))v31Death(u)
}
function reinforce(i,k,extra={}){
 if(!at(k)){add(i,k,1);Object.assign(at(k),extra)}
}
function bossStart(){
 if(g.i===89){reinforce(4,7,{priest:true});reinforce(4,25,{priest:true})}
 if(g.i===99)g.runes=[0,1,2]
}
function bossImmunity(){
 if(g.i===89)return g.units.some(v=>v.priest)
 if(g.i===99)return !!g.runes?.length
 return false
}
function bossStateText(){
 const r=g.round, enemies=g.units.filter(x=>x.e), allies=g.units.filter(x=>!x.e)
 switch(chap(g.i)){
 case 0:return r%2===0?t('Shield ritual this round','本回合護盾強化'):t('Next round: shield ritual','下回合護盾強化')
 case 1:return danger()>=0?t('Barrage: lane ','砲擊第 ')+(danger()+1)+t(' at round end',' 路（回合結束）'):t('Next barrage in ','距下次砲擊 ')+(3-r%3)+t(' rounds',' 回合')
 case 2:return g.wings?t('Reinforcements triggered','增援已觸發'):t('Waiting: boss HP below 15','待觸發：頭目生命低於 15')
 case 3:return (g.armor?t('Armor triggered','護盾已觸發'):t('Armor pending: 24 HP','護盾待觸發：24 生命'))+' · '+(danger()>=0?t('Fire: lane ','焚燒第 ')+(danger()+1)+t(' at round end',' 路（回合結束）'):g.fire?t('Fire starts next round','下回合開始焚燒'):t('Fire pending: 12 HP','火焰待觸發：12 生命'))
 case 4:return r%2===0?t('Adjacent allies at risk this round','本回合相鄰友軍將受傷'):t('Next round: formation damage','下回合觸發連陣傷害')
 case 5:return r%3===0?t(enemies.length?'Blood offering this round':'No enemy unit; ritual unavailable',enemies.length?'本回合獻祭':'無敵兵，儀式無法觸發'):t('Next ritual in ','距下次儀式 ')+(3-r%3)+t(' rounds',' 回合')
 case 6:return r%2?t('Boss damage −2 (minimum 1)','頭目受擊減傷 2（最低 1）'):t('Enemy units resist selected-card damage by 2','敵兵抵抗選牌傷害 2')
 case 7:return enemies.some(x=>x.ice)?t('Ice crystal active · frozen allies: ','冰晶生效 · 凍結友軍：')+allies.filter(x=>x.iced).length:t('No crystal active','目前無冰晶')
 case 8:return bossImmunity()?t('IMMUNE · healers alive: ','免疫中 · 存活醫士：')+enemies.filter(x=>x.priest).length+'/2':t('Immune seal broken · vulnerable','免疫解除 · 可造成傷害')
 case 9:return bossImmunity()?t('IMMUNE · remaining lanes: ','免疫中 · 剩餘符文路線：')+g.runes.map(x=>x+1).join(' · '):t('All runes broken · vulnerable','三路符文已破 · 可造成傷害')
 }
}
function heroHit(u,damage){
 let e=u.e,r=g.report,l=lane(u.k),blocked=false
 if(!e){
 if(!r.hits.includes(l))r.hits.push(l)
 if(inc('hitsNow')>=2)r.twice=true
 if(u.i===3)r.scout=true
 if(g.i===99&&bossImmunity()){g.runes=g.runes.filter(x=>x!==l);damage=0;blocked=true}
 if(g.i===69&&g.round%2)damage=Math.max(1,damage-2)
 if(g.i===89&&bossImmunity()){damage=0;blocked=true}
 }
 g.hp[1-e]-=damage
 if(!e&&isBoss(g.i)&&g.hp[1]>0){
  if(!g.enraged&&g.hp[1]*2<=enemyHP(g.i)){g.enraged=true;dialogue.boss(2)}
  else if(!g.taunted&&[29,39,69,89,99].includes(g.i)&&(g.i===29?g.hp[1]<15:g.i===39?g.hp[1]<=24:damage<u.a)){g.taunted=true;dialogue.boss(1)}
 }
 if(!e&&g.i===29&&g.hp[1]<15&&!g.wings){g.wings=true;[7,25].forEach(k=>reinforce(lancer,k))}
 if(!e&&g.i===39){if(g.hp[1]<=24&&!g.armor){g.armor=true;g.units.filter(x=>x.e).forEach(x=>x.s+=2)}
 if(g.hp[1]<=12&&!g.fire)g.fire=g.round+1}
 effect('hero'+(1-e),blocked?t('IMMUNE','免疫'):'−'+damage);sound(160,.3,30)
}
function danger(){return g.i===19&&g.round%3===0?(g.round/3-1)%3:g.fire&&g.round>=g.fire?(g.round-g.fire)%3:-1}
function intel(){
 if(danger()>=0)return '⚠ '+t('Lane fire · ','砲擊路線 ')+(danger()+1)+' · −3 HP'
 if(isBoss(g.i))return bossStateText()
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
function cardRole(i){return legacyUnitRoster.indexOf(i)%12}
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
function rankAfterHit(u,v,dist,beforeHP,targetK,impact){
 if(dotUnit(u))return dotAfterHit(u,v,dist,beforeHP,targetK,impact);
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
 for(const u of g.units.slice())if(u.phantom&&g.round>=u.expires)g.units.splice(g.units.indexOf(u),1);
 for(const u of g.units.slice()){const spellFire=u.spellBurnTurns>0&&u.spellBurnDamage>=1;spellBurnEnd(u);if(dotEnabled())dotRoundEnd(u,spellFire)}
 for(const u of g.units.slice())if(g.units.includes(u)){
  if(dotUnit(u))continue;
  if(u.h*2<=u.full&&u.h<u.full)rankProc(u,'renew',()=>heal(u,1))
  if(u.s<6)rankProc(u,'shell',()=>u.s++)
 }
}
// Rank tree UI shares the exact skill data and unlock checks used by battle.
function skillCount(i,q){return troop(i)?Math.max(0,Math.min(6,q+1)):0}
// One readable dossier, all six effects visible without opening individual tabs.
function skillLock(){return '<svg class="skillLock" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>'}
function skillCheck(){return '<svg class="skillCheck" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>'}
function skillTreeContent(i,q,k,preview=false){
 const keys=skillKeys(i),selected=Number.isInteger(k)?k:-1
 const rows=keys.map((id,j)=>{
  const d=skillData(i,id),unlocked=j<=q,status=unlocked?t('Unlocked','已解鎖'):t('Locked','未解鎖')
  return '<li class="skillEntry q'+j+(preview?' codexSkillPreview':unlocked?' unlocked':' sealed')+(j===selected?' focused':'')+'" aria-label="'+tr(ranks[j])+' · '+tr(d[0])+(preview?'':' · '+status)+'"><span class="skillBullet" aria-hidden="true"></span><div class="skillEntryIdentity"><strong>'+tr(d[0])+'</strong><small>'+tr(ranks[j])+'</small></div><p class="skillEntryEffect">'+tr(d[1])+'</p>'+(preview?'':'<span class="skillEntryState" title="'+status+'">'+(unlocked?skillCheck():skillLock())+'</span>')+'</li>'
 }).join('')
 return '<div class="skillTreeHead"><strong>'+t('Skills','技能詳情')+'</strong>'+(preview?'':'<b>'+skillCount(i,q)+' / 6 '+t('unlocked','已解鎖')+'</b>')+'</div><ul class="skillDossier">'+rows+'</ul>'
}
function skillTree(i,q,k,preview=false){return '<section class="skillTree">'+skillTreeContent(i,q,k,preview)+'</section>'}
function battleSkillNames(i,q,bond=''){
 const skills=skillKeys(i).slice(0,skillCount(i,q)).map((id,j)=>'<button type="button" class="battleSkillName q'+j+'" title="'+tr(ranks[j])+' · '+t('View skill details','查看技能詳情')+'" onclick="viewSkillTree('+i+','+q+','+j+')">'+tr(skillData(i,id)[0])+'</button>')
 const rows=[skills.slice(0,3),skills.slice(3,6)].filter(r=>r.length)
 return '<div class="readoutSkills'+(bond?' hasBond':'')+'" aria-label="'+t('Unlocked skills','已解鎖技能')+'"><div class="battleSkillRows">'+rows.map(r=>'<div class="battleSkillRow">'+r.join('')+'</div>').join('')+'</div>'+bond+'</div>'
}
function viewSkillTree(i,q,k){if(!troop(i)||lock)return;modal('<section class="skillModal q'+q+'"><header><div class="skillModalArt">'+img(i)+'</div><div><small>'+t('Unit abilities','士兵技能')+'</small><h2>'+N(i)+'</h2></div>'+btn(t('Close','關閉'),'closeBox()','roundel')+'</header>'+skillTree(i,q,k)+'</section>')}
function forgeSkillPreview(i,q){if(!troop(i))return '';const next=q<5?skillData(i,skillKeys(i)[q+1]):null
 return '<div class="forgeSkillPreview"><div><small>'+skillCount(i,q)+' / 6 '+t('skills active','項技能已解鎖')+'</small><strong>'+(next?t('Next: ','下一階：')+tr(next[0]):t('All skills unlocked','所有技能已解鎖'))+'</strong>'+(next?'<p>'+tr(next[1])+'</p>':'')+'</div>'+btn(t('Skill tree','技能一覽'),'viewSkillTree('+i+','+q+','+Math.max(0,Math.min(5,q+1))+')','roundel')+'</div>'
}

// Finite chapter-specific enemy decks: quality and tactical composition, not extra hero HP.
// The early chapter introduces basic cards gradually. Bosses field more
// top-quality cards than ordinary stages, with an actual full six-skill roster
// by chapter ten. No hidden attack/HP multiplier is applied to enemy cards.
const enemyRankCaps=[0,1,1,2,2,3,3,4,4,5]
const enemyFactions=[2,0,3,0,5,6,4,1,7,5]
function enemyRankCap(stage){
 const c=chap(stage),s=stage%10
 return Math.min(5,enemyRankCaps[c]+((c===2||c===4||c===6||c===8)&&s>=7?1:0))
}
function enemyPressure(stage,round){
 const c=chap(stage),boss=isBoss(stage)
 // Tutorial and chapter two are gentle. From chapter three the AI learns to
 // chain more cards; from chapter seven it spends the same mana cap as the
 // player and plays until no useful legal affordable card remains.
 // The deck is still finite and draws normally; there is no free mana or draw.
 const mana=Math.min(round,c===0?(boss?7:5):c<3?7:c<4?8:c<6?9:10)
 const plays=c<2?1:c<6?Math.min(mana,c):mana
 const spellLimit=c<4?1:c<6?2:plays
 const draw=round<=1?0:1
 return {mana,plays,spellLimit,draw}
}
function activeEnemyCard(i,race=tribes[i]){
 if(v31CardSet.has(i)&&troop(i))return i;
 const candidates=v31RosterUnits.filter(id=>tribes[id]===race);
 const role=cardRole(i),base=stats[i]||[1,1,1,1,1],roleType=r=>[0,1,8].includes(r)?'guard':[2,6,9].includes(r)?'ranged':[3,7,10].includes(r)?'mobile':[4,11].includes(r)?'support':'attack';
 return (candidates.length?candidates:v31RosterUnits).slice().sort((a,b)=>Number(roleType(cardRole(b))===roleType(role))-Number(roleType(cardRole(a))===roleType(role))||Math.abs(stats[a][0]-base[0])-Math.abs(stats[b][0]-base[0])||a-b)[0];
}
function enemyDeckPlan(stage){
 const c=chap(stage),boss=isBoss(stage),cap=enemyRankCap(stage),race=enemyFactions[c],alt=enemyFactions[(c+2)%10]
 const roles=[0,1,2,3,0,2,4,1,3,5,0,2,4,8,1,7,9,5,6,10,11,0,2,3]
 const cards=roles.map((r,j)=>{
  let i=stage===10&&j===0?0:code(j>=4&&(j%6===5||(!boss&&(j+stage)%7===0))?alt:race,r)
  // Roughly half of Boss units have the peak rank. Final Boss is predominantly
  // Mythic with Legendary support, rather than mostly Epic.
  const penalty=boss?(c===9?(j%2===0?0:1):[4,6,7,8].includes(c)?(j%3===0?0:1):j%3===2?1:0):(c>=4&&j%5===4?2:j%(stage%10>=5?2:3)===0?0:1)
  let q=Math.max(0,cap-penalty)
  if(stage===10&&j===0)q=0
  if(stage===20&&[5,8,11,13,14,17].includes(j))i=4
  return {i:activeEnemyCard(i),q}
 })
 // Always supply a cheap opening, but keep the army's race and identity.
 const cheap=v31RosterUnits.filter(i=>tribes[i]===race&&stats[i][0]<=2).sort((a,b)=>stats[a][0]-stats[b][0]||a-b)
 if(cheap.length&&stage!==10)cards[0]={i:cheap[0],q:cards[0].q}
 if(cheap.length&&stats[cards[1].i][0]>2)cards[1]={i:cheap.at(-1),q:cards[1].q}
 const chapterSpells=[
  [110,107,8,9,109,127],[110,107,109,8,9,127],[110,107,109,8,9,125],
  [110,112,107,111,9,125],[110,112,105,107,109,11],[110,112,125,108,107,121],
  [110,112,125,111,107,114],[110,112,109,125,11,114],[110,112,125,116,109,114],[110,112,125,11,114,121]
 ]
 const spells=chapterSpells[c].slice(),tail=cards.splice(4)
 if(!boss&&stage%2===1)spells[5]=stage%3?124:127
 spells.forEach((i,j)=>tail.splice(Math.min(tail.length,2+j*4),0,{i,q:Math.max(0,cap-(boss?([4,6,7,8].includes(c)?j%3===0?0:1:j%3===2?1:0):j%2===0?0:1))}))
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
 if(kind==='swap'){
  for(const a of friends)for(const b of v31SwapPeers(a.k,1,q))if(a.k<b.k)moves.push({k:b.k,first:a.k,score:2.2+s.nextMove*1.2+Math.abs(a.h/a.full-b.h/b.full)*2,act:()=>applySpell(i,q,b.k,1,a.k)})
  return moves
 }
 const anchors=scope==='friend'||scope==='friendLane'?friends:scope==='enemy'||scope==='enemyLane'?foes:scope==='deployment'?range(27).filter(k=>row(k)&&k%9>=7&&!at(k)).map(k=>({k})):[{k:range(27).find(k=>row(k))??0}]
 const damageScore=(u,n,strip=false)=>n>0?Math.min(n,u.h+(strip?0:u.s||0))*.7+(u.h+(strip?0:u.s||0)<=n?2.1:0)+effectiveAttack(u)*.12+(u.k%9)*.12:0
 const need=(u,n)=>Math.min(n,Math.max(0,u.full-u.h))
 const rootGain=(u,n)=>Math.max(0,Math.min(spellControlCap(u),n)-(Number(u.root)||0))
 const freezeGain=(u,n)=>Math.max(0,Math.min(spellControlCap(u),n)-(Number(u.frozen)||0))
 const menace=u=>Math.max(.5,effectiveAttack(u)*.38+(u.k%9)*.27)
 const scored=new Set()
 for(const a of anchors){
  const k=a.k;if(!spellLegal(i,k,1,q))continue
  const group=spellTargets(i,k,1),target=at(k)
  if(['enemyLane','friendLane'].includes(scope)&&kind!=='lightning'){const key=lane(k);if(scored.has(key))continue;scored.add(key)}
  let score=0
  switch(kind){
  case 'cleanse':score=v31NegativeList(target).length*2+need(target,s.heal);break
  case 'phantom':score=2+s.life*.5+s.duration*.2;break
  case 'search':score=Math.min(s.draw,v31SearchMatches(1,q).length,Math.max(0,12-(g.enemyHand?.length||0)+1))*1.8;break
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
  case 'rally':{const front=spellFront(group,1);score=group.reduce((n,u)=>n+Math.max(0,Math.min(s.attack,3-(u.spellRally||0)))*1.25+(u===front?Math.max(0,Math.min(s.frontAttack,3-(u.spellRallyExtra||0)))*1.1:0),0);break}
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
  if(c>=3){
   // Defend a lane with imminent hero damage; prefer a frontline to a fragile
   // ranged/support unit, and use open lanes rather than piling up behind allies.
   const imminent=foes.filter(v=>v.k%9+effectiveMove(v)+effectiveRange(v)>=8)
   if(imminent.length&&!frontline)score+=Math.min(4,imminent.reduce((n,v)=>n+effectiveAttack(v),0)*.35)+h*.15
   if(!foes.length&&friends.length===0)score+=1.0
   if(friends.length>=2)score-=2
  }
  if(dotEnabled()&&dotCard(i)){const n=g.units.filter(v=>v.e===1&&v31Race(v,tribes[i])).length;if(n===2)score+=1.3;else if(n===1)score+=.45}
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
 const c=chap(g.i),pressure=enemyPressure(g.i,g.round)
 drawEnemyCards(pressure.draw)
 let budget=Math.min(max(),pressure.mana),spellsPlayed=0
 const plays=Math.min(pressure.plays,budget)
 for(let j=0;j<plays;j++){
  let candidates=[]
  g.enemyHand.forEach((card,index)=>{
   const cost=dotEnabled()?v31Afford(card.i,1):stats[card.i][0];if(cost<=0||cost>budget||spell(card.i)&&spellsPlayed>=pressure.spellLimit) return
   const list=troop(card.i)?enemyUnitMoves(card):enemySpellMoves(card)
   for(const move of list)candidates.push({...move,card,index,cost})
  })
  candidates.sort((a,b)=>b.score-a.score||a.index-b.index||a.k-b.k)
  const choice=candidates[0];if(!choice)break
  g.enemyHand.splice(choice.index,1);const spent=dotEnabled()?v31Spend(choice.card.i,1):choice.cost;budget-=spent
  if(spell(choice.card.i)){spellsPlayed++;if(typeof skillFX==='function')skillFX(choice.k,N(choice.card.i),'✦',choice.card.q);if(typeof castSpellGrowth==='function')void castSpellGrowth(choice.card.i,choice.k,1,choice.first??null).catch(()=>{})}
  choice.act();g.enemyPlayed.push({i:choice.card.i,q:choice.card.q,k:choice.k,round:g.round,cost:spent})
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
const dotV31Cards={"0":{"id":0,"name":"哨兵","stats":[1,1,4,1,1],"ranks":[[1,4],[1,5],[2,6],[2,7],[3,8],[3,9]],"type":"physical","art":"年輕男性人類斥衛，瘦長身形、破舊橡木小圓盾、短劍、單肩赤披風及歪皮帽；輕裝半蹲警戒，與塔盾衛的厚重矩形截然不同。","skills":["B01","T02","H02","T11","H03","H05"]},"1":{"id":1,"name":"塔盾衛","stats":[2,1,7,1,1],"ranks":[[1,7],[1,8],[2,9],[2,10],[3,11],[3,12]],"type":"physical","art":"高大魁梧城門禁衛，巨大直角塔盾幾乎遮住身體、封閉桶盔、長柄單手錘、垂直金線旗布；寬直站姿，盾為主要輪廓。","skills":["B01","H02","T01","T20","H06","G01"]},"16":{"id":16,"name":"誓約弓手","stats":[3,2,4,1,3],"ranks":[[2,4],[2,5],[3,6],[3,7],[4,8],[4,9]],"type":"physical","art":"中年男性王國弓兵，厚布罩甲、金屬圓盔、方形箭袋、直身戰弓（不做精靈纖細曲弓），深蹲單膝射擊；與銀髮長弓手的站姿和面部明顯不同。","skills":["X02","T13","H01","T03","T17","G03"]},"4":{"id":4,"name":"祭司","stats":[3,1,5,1,2],"ranks":[[1,5],[1,6],[2,7],[2,8],[3,9],[3,10]],"type":"magic","art":"年邁人類戰地醫師祭司，削髮棕鬚、亞麻衣、皮革醫包、短鎚形聖徽、繃帶；雙手包紮／聖光，不持提燈、不浮空、不持星盤。","skills":["B05","X03","Y04","T19","H03","G05"]},"19":{"id":19,"name":"誓約砲手","stats":[6,5,8,1,4],"ranks":[[5,8],[6,10],[7,12],[8,14],[9,16],[10,18]],"type":"physical","art":"人類王國攻城兵與長身青銅火砲、雙大木輪、裝填長火叉、成人操作人物；橫長輪廓、後坐力揚塵，與矮人肩砲、亡靈骨砲與龍獸完全不同。","skills":["B07","T14","T03","X02","H03","G07"]},"21":{"id":21,"name":"王城工兵","stats":[3,1,6,1,1],"ranks":[[1,6],[1,7],[2,8],[2,9],[3,10],[3,11]],"type":"physical","art":"人類王城工兵，木匣工具箱、折疊拒馬、細柄木槌、短褲皮靴；偏瘦、彎腰展開工事。沒有鐵砧及蒸汽機械，與矮人工匠區隔。","skills":["X03","T09","T22","X01","H02","G09"]},"23":{"id":23,"name":"獅鷲槍騎","stats":[5,4,8,2,1],"ranks":[[4,8],[4,9],[5,10],[6,12],[7,14],[8,16]],"type":"physical","art":"真人騎士駕乘獅鷲，騎槍、獅爪與完整鷹頭羽翼，金白翼甲；立體飛騎。","skills":["B11","T15","H01","T20","H06","G11"]},"24":{"id":24,"name":"聖殿統領","stats":[7,4,11,1,2],"ranks":[[4,11],[5,13],[6,15],[7,17],[8,19],[9,21]],"type":"magic","art":"人類白金重鎧聖殿戰官，雙手長劍、狹長旗幟、聖印法環；不是同款祭司或天使。","skills":["B12","T19","H04","Y04","X03","A06"]},"25":{"id":25,"name":"翠林衛士","stats":[1,1,4,2,1],"ranks":[[1,4],[1,5],[2,6],[2,7],[3,8],[3,9]],"type":"physical","art":"精靈守林人身形修長、螳螂般前弓腿、葉片形狹長盾及單葉刀，藤枝在肩胛生長；不拿圓盾、不穿人類鋼鎧。","skills":["B01","X05","E03","T05","T02","H05"]},"2":{"id":2,"name":"長弓手","stats":[3,2,4,1,4],"ranks":[[2,4],[2,5],[3,6],[3,7],[4,8],[4,9]],"type":"physical","art":"銀髮女性長耳游俠，修長站姿、超長雙曲弓、葉脈長箭袋、耳尖與游擊披肩，完整人臉及長髮；與人類重罩甲單膝弓兵不同。","skills":["B03","E01","E03","T17","T13","E05"]},"27":{"id":27,"name":"精靈信使","stats":[2,1,3,3,1],"ranks":[[1,3],[1,4],[2,5],[2,6],[3,7],[3,8]],"type":"physical","art":"輕裝精靈信使騎細腿大角鹿，長枝角、密封信筒、絲質飄帶，騎手用短矛而非巨大騎槍；奔跑輪廓以鹿角及纖長四腿辨識。","skills":["E04","B04","T10","E02","T15","G08"]},"28":{"id":28,"name":"月枝先知","stats":[3,1,5,1,3],"ranks":[[1,5],[1,6],[2,7],[2,8],[3,9],[3,10]],"type":"magic","art":"女性精靈觀星者，雙手托浮空月輪和三圈星盤，不拿治療法杖；不對稱星紗披肩、長耳、額前月石；站姿是仰望月輪的法師。","skills":["B05","X06","E03","Y05","T19","G12"]},"29":{"id":29,"name":"荊棘斧舞者","stats":[4,3,6,2,1],"ranks":[[3,6],[3,7],[4,8],[5,10],[6,12],[7,14]],"type":"physical","art":"精靈旋刃舞者，雙手各握一把月牙短斧，葉甲貼身，單腳旋轉、低身前斬；沒有巨斧或厚重胸鎧。","skills":["B06","T05","E02","X05","H01","G06"]},"7":{"id":7,"name":"戰鷹","stats":[2,1,3,3,1],"ranks":[[1,3],[1,4],[2,5],[2,6],[3,7],[3,8]],"type":"physical","art":"獨立金褐色猛禽，俯衝鷹爪、葉紋腳環；不加人形騎手或龍翼。","skills":["B08","E02","E03","X04","Y03","G08"]},"32":{"id":32,"name":"穿魂弩手","stats":[4,3,5,1,4],"ranks":[[3,5],[3,6],[4,7],[5,9],[6,11],[7,13]],"type":"physical","art":"夜林紫黑輕甲，獨特可折疊黑木弩與靈弦；伏擊姿態，箭矢與長弓分明。","skills":["B10","E03","X05","Y05","T24","G10"]},"34":{"id":34,"name":"古樹聖靈","stats":[7,4,10,1,3],"ranks":[[4,10],[5,12],[6,14],[7,16],[8,18],[9,20]],"type":"magic","art":"樹人聖靈，三叉樹冠、極瘦長枝幹身軀、根足、翡翠胸核，雙手延伸成長根；主剪影如活古樹，不是人形精靈換色。","skills":["B12","X06","E06","T25","T16","G05"]},"35":{"id":35,"name":"獠牙鬥士","stats":[1,2,2,2,1],"ranks":[[2,2],[2,3],[3,4],[3,5],[4,6],[4,7]],"type":"physical","art":"短壯野豬獸人，明顯豬鼻獠牙、圓木桶身形，骨片前臂護具、短彎刀；不拿整面圓盾，以肩肘硬撞防守。","skills":["O01","B01","T01","Y02","O04","G01"]},"36":{"id":36,"name":"獠牙獵槍手","stats":[2,2,5,1,1],"ranks":[[2,5],[2,6],[3,7],[3,8],[4,9],[4,10]],"type":"physical","art":"狼族獵槍手，長尖狼吻、纖長獸腿、跪蹲骨叉，背後獸牙鏈；僅一身狼族，不騎狼、不穿哨兵甲。","skills":["B02","O03","X07","T23","O05","G02"]},"37":{"id":37,"name":"荒野獸弓","stats":[3,2,4,1,3],"ranks":[[2,4],[2,5],[3,6],[3,7],[4,8],[4,9]],"type":"physical","art":"鬣狗族矮身短弓獵手，弓很短、三角耳和前傾背部、斑駁皮毛，半蹲搭箭；與狼族獵槍手犬形輪廓區別在鬣狗鬃毛及矮身。","skills":["B03","O01","Y06","X07","T04","G03"]},"3":{"id":3,"name":"狼騎兵","stats":[2,2,4,2,1],"ranks":[[2,4],[2,5],[3,6],[3,7],[4,8],[4,9]],"type":"physical","art":"有鬃毛的成年巨狼與粗皮甲騎手，短矛、狼頭完整；迅猛奔襲。","skills":["B04","O01","T15","O03","O04","O06"]},"38":{"id":38,"name":"血鼓薩滿","stats":[3,2,4,1,2],"ranks":[[2,4],[2,5],[3,6],[3,7],[4,8],[4,9]],"type":"magic","art":"胖墩獸人薩滿，肩上兩面戰鼓、骨面半罩、短錘敲鼓；音波與獸圖騰形成戰嚎。沒有長袍、提燈或法杖。","skills":["B05","T10","O01","Y06","X09","G05"]},"39":{"id":39,"name":"獠牙狂斧","stats":[4,4,6,2,1],"ranks":[[4,6],[4,7],[5,8],[6,10],[7,12],[8,14]],"type":"physical","art":"綠皮巨型獸人雙手持裂紋巨斧，粗壯赤裸雙臂、骨鼻環、厚方肩，攻擊由頭頂猛砍；不同於灰燼斧手的骷髏與破盾者矮身錘鑿。","skills":["B06","O01","X08","Y02","O04","G06"]},"41":{"id":41,"name":"裂翼蝠魔","stats":[2,2,2,3,1],"ranks":[[2,2],[2,3],[3,4],[3,5],[4,6],[4,7]],"type":"physical","art":"真實巨蝠形態，無直立人形、巨大扇耳、長薄指翼膜、倒掛或平掠姿態；不長硬角、石甲或人的手臂，和夜魘翼獸石像魔完全不同。","skills":["B08","O01","T05","X09","T15","Y03"]},"44":{"id":44,"name":"裂地犀騎","stats":[5,4,7,3,1],"ranks":[[4,7],[4,8],[5,9],[6,11],[7,13],[8,15]],"type":"physical","art":"獸族厚皮犀騎，單巨大鼻角、四肢肥厚、背上重型獸騎，低頭犀角先撞、騎手長槍補擊；不以狼或鹿輪廓替代。","skills":["B11","O02","Y01","T07","X09","G04"]},"46":{"id":46,"name":"白骨守墓者","stats":[1,1,3,1,1],"ranks":[[1,3],[1,4],[2,5],[2,6],[3,7],[3,8]],"type":"physical","art":"瘦小骷髏、完整白骨肋架、空眼窩、頭冠殘裂、以整塊棺材板狹盾防守、鏽斷劍；與人類小圓盾及巨型骷髏戰士區隔。","skills":["U01","B01","T02","T11","X12","G01"]},"47":{"id":47,"name":"墓鎖長戟","stats":[2,1,6,1,1],"ranks":[[1,6],[1,7],[2,8],[2,9],[3,10],[3,11]],"type":"physical","art":"高瘦纏裹布乾屍，肩後拖著鑲墓鐵環的鉤鏈戟；長鏈甩出拉扯，非一般直長槍。","skills":["B02","U03","X11","T18","U04","G02"]},"48":{"id":48,"name":"魂弦遊鬼","stats":[3,2,4,1,3],"ranks":[[2,4],[2,5],[3,6],[3,7],[4,8],[4,9]],"type":"physical","art":"漂浮弓魂，只有透明上半身、無實體腿，尾部一束煙霧，靈光弓為半月骨弧；普通攻擊是魂矢。","skills":["B03","U02","E03","X10","U05","G03"]},"50":{"id":50,"name":"冥燈引魂者","stats":[3,1,5,1,2],"ranks":[[1,5],[1,6],[2,7],[2,8],[3,9],[3,10]],"type":"magic","art":"無臉兜帽影魂，巨大墓園提燈作為主體，數縷幽魂繞燈；下半身為空洞幽霧，不是人類醫師或藥瓶。","skills":["B05","U03","T16","Y07","X12","G05"]},"51":{"id":51,"name":"灰燼斧手","stats":[4,4,6,1,1],"ranks":[[4,6],[4,7],[5,8],[6,10],[7,12],[8,14]],"type":"physical","art":"巨大亡靈戰士，裸露斷骨肩與不對稱高大黑鐵殘甲，雙手持寬刃骨裂斧；全頭骷髏可見。復生是碎骨重組。","skills":["U01","B06","T01","U02","U04","G06"]},"52":{"id":52,"name":"枯骨魂砲","stats":[6,4,8,1,3],"ranks":[[4,8],[5,10],[6,12],[7,14],[8,16],[9,18]],"type":"magic","art":"多段骸骨和脊椎架起如肋骨蠍車，前端巨大魂火骨顎，無普通砲管、車輪或活人炮手；靈魂射束由骨顎噴出。","skills":["B07","U03","T14","T04","X10","G07"]},"54":{"id":54,"name":"縫屍匠","stats":[3,2,5,1,1],"ranks":[[2,5],[2,6],[3,7],[3,8],[4,9],[4,10]],"type":"magic","art":"畸形縫屍匠，四條縫線手臂、彎駝背、肋骨工具架與巨大針鉤；使用骨線縫合，不拿鐵砧或木拒馬。","skills":["B09","U05","X12","Y07","U04","U06"]},"57":{"id":57,"name":"冥冠巫王","stats":[7,4,10,1,3],"ranks":[[4,10],[5,12],[6,14],[7,16],[8,18],[9,20]],"type":"magic","art":"巨大懸浮冥冠巫王，長形破碎骷髏王冠、三盞繫在身旁的魂石、無底披袍；空洞身躯拉長，不複製提燈引魂者。","skills":["B12","U01","T16","T19","X10","U06"]},"58":{"id":58,"name":"黑鐵重衛","stats":[1,1,4,1,1],"ranks":[[1,4],[1,5],[2,6],[2,7],[3,8],[3,9]],"type":"physical","art":"最矮的盾戰士之一，方形巨岩板盾、盾面金屬鉚釘、極低四方站姿、鎚與礦石灰鬍；與人類高塔盾清楚區隔。","skills":["D01","T02","X13","Y02","T06","G01"]},"59":{"id":59,"name":"礦脈槍衛","stats":[2,1,6,1,1],"ranks":[[1,6],[1,7],[2,8],[2,9],[3,10],[3,11]],"type":"physical","art":"矮人坑道護衛，煤黑礦帽雙燈、護膝、伸縮螺旋鑽槍與小軌道底座；固守槍鑽而非長槍騎士。","skills":["B02","D01","T03","X13","D05","G02"]},"62":{"id":62,"name":"地脈符師","stats":[3,1,6,1,2],"ranks":[[1,6],[1,7],[2,8],[2,9],[3,10],[3,11]],"type":"magic","art":"矮人老符師背負厚石板、長灰辮、在身前以兩塊懸浮礦晶與石碑吟咒；不拿一般法杖，也沒有蒸汽機械。","skills":["B05","X14","Y08","X15","D05","G05"]},"5":{"id":5,"name":"破盾者","stats":[4,4,7,1,1],"ranks":[[4,7],[4,8],[5,9],[6,11],[7,13],[8,15]],"type":"physical","art":"矮人破盾者，短蛮身形、赤銅圍裙、雙手巨大鑿頭破甲錘（不是斧）、火花錘砸；和獸人、亡靈斧手武器徹底區隔。","skills":["B06","D01","T01","X13","D02","D06"]},"6":{"id":6,"name":"砲手","stats":[6,5,9,1,3],"ranks":[[5,9],[6,11],[7,13],[8,15],[9,17],[10,19]],"type":"physical","art":"偏矮壯矮人兵肩扛短管蒸汽臼砲、金屬機械支腳、背後小壓力罐，炮身橫短且有活塞；不是木輪人類火炮。","skills":["B07","T14","D04","T04","D02","G07"]},"64":{"id":64,"name":"符文工匠","stats":[3,2,6,1,1],"ranks":[[2,6],[2,7],[3,8],[3,9],[4,10],[4,11]],"type":"physical","art":"矮人資深符文工匠，重甲、便攜鐵砧在腰前、藍光齒輪、鐵鉗與鎚；蹲下修甲，非地脈符師的石碑施法。","skills":["B09","D03","D02","T11","D05","G09"]},"65":{"id":65,"name":"銅眼機弩","stats":[4,3,6,1,3],"ranks":[[3,6],[3,7],[4,8],[5,10],[6,12],[7,14]],"type":"physical","art":"戴銅圓眼罩的矮人機械弩兵，四角齒輪弩架與齒鏈、雙腳支架，水平低輪廓；與精靈黑木手持弩不同。","skills":["B10","D04","T12","X13","D02","G10"]},"67":{"id":67,"name":"山心巨像","stats":[7,4,12,1,2],"ranks":[[4,12],[5,14],[6,16],[7,18],[8,20],[9,22]],"type":"magic","art":"無矮人騎手的大型石鐵人造巨像，巨寬倒梯形肩、兩根金屬砧錘臂、大腿短柱狀、胸口熔金核心；不是黑鐵重衛放大。","skills":["B12","X14","Y08","T19","T11","D06"]},"68":{"id":68,"name":"熔鱗守衛","stats":[1,1,4,1,1],"ranks":[[1,4],[1,5],[2,6],[2,7],[3,8],[3,9]],"type":"physical","art":"厚重雙足龍裔守衛，前臂天然岩鱗如雙盾、鈍頭角盔、粗尾；防守時雙臂交叉，不拿木盾或金屬塔盾。","skills":["B01","F03","F01","T25","X16","G01"]},"69":{"id":69,"name":"龍牙刺衛","stats":[2,2,5,1,1],"ranks":[[2,5],[2,6],[3,7],[3,8],[4,9],[4,10]],"type":"physical","art":"瘦長蛇尾龍裔刺衛，尖嘴前角、雙叉骨槍、長尾平衡；雙腿站立，近戰戳擊，別與四足衝龍或厚甲守衛共用骨架。","skills":["B02","F01","X16","F03","T07","G02"]},"70":{"id":70,"name":"炎鳴火蜥","stats":[3,2,4,1,3],"ranks":[[2,4],[2,5],[3,6],[3,7],[4,8],[4,9]],"type":"physical","art":"無翼低伏火蜥，鮮明扁平壁虎身形、巨大發光喉囊、張開頰翼狀皮膜但無飛行翼，四足爬行、口吐遠距火彈；不是小型飛龍，不能飛越卡。","skills":["B03","F01","Y09","X18","F05","G03"]},"72":{"id":72,"name":"龍脈祭使","stats":[3,2,4,1,2],"ranks":[[2,4],[2,5],[3,6],[3,7],[4,8],[4,9]],"type":"magic","art":"蛇身龍裔祭使，盤卷蛇尾代替雙腿、頭部火冠，雙手托三枚懸浮火石，像蛇龍祈禱；非人形牧師、無杖。","skills":["F01","B05","T16","X16","F05","G05"]},"74":{"id":74,"name":"熔岩巨獸","stats":[6,5,7,1,3],"ranks":[[5,7],[6,9],[7,11],[8,13],[9,15],[10,17]],"type":"magic","art":"熔岩巨獸如巨大岩龜，四根柱足、圓拱黑曜甲殼和背部熔岩火山口，蹲伏從甲口射火；與細長古龍、犀角衝龍、機械砲皆不同。","skills":["B07","F01","T14","X18","F05","F06"]},"75":{"id":75,"name":"龍焰飛翼","stats":[2,1,3,3,1],"ranks":[[1,3],[1,4],[2,5],[2,6],[3,7],[3,8]],"type":"physical","art":"小型雙尾四翼飛龍，兩對薄翼膜、短尖嘴與爪趾，優雅快速側飛；不採用鷹或蝠的羽／頭形；頭胸不可裁切。","skills":["B08","F04","F01","T05","T15","G08"]},"78":{"id":78,"name":"焰冠奔龍","stats":[5,4,8,2,1],"ranks":[[4,8],[4,9],[5,10],[6,12],[7,14],[8,16]],"type":"physical","art":"無騎手的中型四足奔龍，無翅、前傾雙尖額角如長槍、低頭厚頸、發達後腿、鱗片四蹄狀爪；直線衝刺角撞與折返攻擊，不複用獅鷲／鹿／犀騎的騎手輪廓。","skills":["B11","Y01","F01","X17","F02","G11"]},"79":{"id":79,"name":"熔冠古龍","stats":[7,5,10,1,3],"ranks":[[5,10],[6,12],[7,14],[8,16],[9,18],[10,20]],"type":"magic","art":"巨型無騎手長身古龍，雙大翼、蛇形長頸、長尾與多枝熔冠，張口扇形龍息；體態修長垂直展翼，非熔岩龜、四足衝龍或四翼小型飛龍。","skills":["B12","F03","Y09","F01","X18","F06"]},"80":{"id":80,"name":"墮影獵犬","stats":[1,2,2,1,1],"ranks":[[2,2],[2,3],[3,4],[3,5],[4,6],[4,7]],"type":"physical","art":"獨立低身雙頭地獄獵犬，無任何騎手、兩組熔紅眼與尖背棘、黑爪、雙頭吐暗焰；與正常單頭帶騎手的狼騎兵完全不同。","skills":["B01","M03","T01","X20","M05","M06"]},"82":{"id":82,"name":"蝕脈咒射手","stats":[3,3,3,1,3],"ranks":[[3,3],[3,4],[4,5],[4,6],[5,7],[5,8]],"type":"physical","art":"逆關節惡魔術射手，四細長臂操控兩把短骨弓，逆翹腿與面具空洞紅符；非人類長弓或精靈森林弩。普通攻擊仍只結算一次，雙弓是視覺造型。","skills":["B03","M03","Y10","X20","T24","G03"]},"84":{"id":84,"name":"暮影先知","stats":[3,2,4,1,2],"ranks":[[2,4],[2,5],[3,6],[3,7],[4,8],[4,9]],"type":"magic","art":"暮影先知保留人形術士身份，細長雙角、懸浮赤契書和黑袍裙襬，單掌操控禁療紅印；與無臉提燈亡靈、星盤精靈、光翼天使明顯不同。","skills":["B05","M02","M03","T19","T16","M06"]},"85":{"id":85,"name":"裂魂審刑者","stats":[4,4,5,1,1],"ranks":[[4,5],[4,6],[5,7],[6,9],[7,11],[8,13]],"type":"physical","art":"裂魂審刑者巨大倒三角人形，刃狀前臂與橫向破鏈、獨角面罩、空洞紅色肋穴；不持普通斧或劍，近戰以臂刃斬裂。","skills":["B06","M01","T08","M04","X20","G06"]},"86":{"id":86,"name":"深淵眼魔","stats":[6,5,6,1,3],"ranks":[[5,6],[6,8],[7,10],[8,12],[9,14],[10,16]],"type":"magic","art":"漂浮多面深淵眼魔，沒有腿、圓陣巨眼與環繞觸手、胸核光柱，幾何球形遠程剪影，不能畫成人或砲車。","skills":["B07","M03","T14","X20","M05","G07"]},"87":{"id":87,"name":"夜魘翼獸","stats":[2,2,2,3,1],"ranks":[[2,2],[2,3],[3,4],[3,5],[4,6],[4,7]],"type":"physical","art":"石像魔式直立惡魔，厚重石皮、硬折三角蝠翼、牛角、兩條粗腿及劈裂手爪；以雕像蹲姿起飛，與柔軟真實巨蝠形成剪影差異。","skills":["B08","M04","T05","X21","Y03","G08"]},"88":{"id":88,"name":"血契鑄魔","stats":[3,3,4,1,1],"ranks":[[3,4],[3,5],[4,6],[4,7],[5,8],[5,9]],"type":"magic","art":"纖長四指契約鑄魔，傀儡般細肢、懸浮卷軸、血晶印章和細鏈，通過刻契約支援；不持矮人工匠鐵砧或亡靈縫針。","skills":["B09","M05","X19","Y10","T10","G09"]},"91":{"id":91,"name":"深淵契王","stats":[7,5,9,1,3],"ranks":[[5,9],[6,11],[7,13],[8,15],[9,17],[10,19]],"type":"magic","art":"半人半魔王，黑曜六角冠冕、肩後兩對長鎖鏈、三個赤契環及巨形黑色下半身；輪廓高窄，不像巨大獸人或古龍。","skills":["B12","M02","M03","X19","M05","M06"]},"92":{"id":92,"name":"晨門守誓者","stats":[1,1,4,1,1],"ranks":[[1,4],[1,5],[2,6],[2,7],[3,8],[3,9]],"type":"physical","art":"低階光使小型瘦長人形，不持實體盾；以前方半透明單片羽光、短刃與細窄日暈護住身體，無巨大翅膀，不重製哨兵人形小盾。","skills":["B01","A01","X24","A02","T19","G01"]},"93":{"id":93,"name":"聖槍裁護者","stats":[2,1,6,1,1],"ranks":[[1,6],[1,7],[2,8],[2,9],[3,10],[3,11]],"type":"physical","art":"高挑無面雙翼衛士、超長白金光槍與狹長六角護盾，雕刻式羽甲直立；頭盔縱長、雙翼折起，與人類塔盾及晨門守誓者不同。","skills":["B02","A01","T03","X24","A06","G02"]},"94":{"id":94,"name":"星羽射手","stats":[3,2,4,1,3],"ranks":[[2,4],[2,5],[3,6],[3,7],[4,8],[4,9]],"type":"physical","art":"無弦星座能量弓、曲形光束、不著地的細長天使射手，臉為無表情金面具，兩個小環繞肩羽；無獵弓箭袋，不像任何人形精靈弓手。","skills":["B03","T13","A04","X23","A02","G03"]},"96":{"id":96,"name":"晨曦巡禮者","stats":[3,1,5,1,2],"ranks":[[1,5],[1,6],[2,7],[2,8],[3,9],[3,10]],"type":"magic","art":"無大型羽翼的修女式巡禮者，白袍、瓷面紗、捧銀盞與環浮小光珠；人體雙腳站立，治療手勢與大型天使區隔。","skills":["B05","A03","Y11","X22","A04","G05"]},"97":{"id":97,"name":"裁決重刃","stats":[4,4,6,1,1],"ranks":[[4,6],[4,7],[5,8],[6,10],[7,12],[8,14]],"type":"physical","art":"厚重無面天使雙手改持巨型長直雙刃聖劍（非巨斧）、折疊護肩羽翼與六角金甲；縱長刃劈盾，非獸人、灰燼或矮人武器換色。","skills":["B06","A01","T21","X24","A05","G06"]},"99":{"id":99,"name":"光羽天鵝","stats":[2,1,3,3,1],"ranks":[[1,3],[1,4],[2,5],[2,6],[3,7],[3,8]],"type":"physical","art":"無騎手的聖光天鵝，纖長S形頸、流線鳥喙、廣大白光雙翼、尾羽透明羽尖，身下漂浮日光環；與猛禽短頸鉤喙、蝠翼和龍鱗的輪廓完全區隔。","skills":["B08","A02","T05","X23","Y03","G08"]},"102":{"id":102,"name":"日輪騎使","stats":[5,4,8,2,1],"ranks":[[4,8],[4,9],[5,10],[6,12],[7,14],[8,16]],"type":"physical","art":"天使槍使駕駛無馬的光翼雙輪戰車，日輪浮軸、鳥翼形車頭、單手長槍、前方光拖痕；不騎鹿、狼或犀牛；技能是加速衝陣及同族接位。","skills":["B11","A01","Y01","Y11","X24","G11"]},"103":{"id":103,"name":"白翼天使","stats":[7,4,11,1,3],"ranks":[[4,11],[5,13],[6,15],[7,17],[8,19],[9,21]],"type":"magic","art":"大天使人形聖者，巨大白金雙翼、完整頭臉、羽冠和日輪法杖，雙臂開展呈大V形；不持盾、弓、槍、戰車、藥杯，造型以全隊救命為核心。","skills":["B12","A01","A03","T25","A04","A06"]}};
Object.assign(dotCards,dotV31Cards);
const dotSample=new Set(Object.keys(dotV31Cards).map(Number));

// V138: all 64 V3.1 units in the existing private test mode.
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
Object.assign(dotEnglish,{"B02":"On normal attack against a unit that moved at least 2 tiles this round, deal +1 damage once per round.","B10":"First ranged attack each round ignores 1 armor, not shield.","T03":"On a normal hit, deal 1 physical damage to an enemy directly behind the target once per round.","T06":"After acting, heal 1 if another lane ally is adjacent, once per round.","T07":"On HP damage, reduce the target’s next movement by 1, nonstacking.","T08":"After a normal hit, deal half the attack rounded up to the surviving target, at least 1, twice per battle.","T09":"On first deployment draw 1 card if hand has room; no summons.","T12":"On HP damage, remove 1 bonus attack from the target, not base attack.","T18":"On HP damage, root the target for its next action; twice per battle.","T21":"On hit, the target loses 1 armor reduction on its next normal hit, until next round end.","T22":"On direct kill, refund 1 mana if able; otherwise discount the next eligible troop by 1 next deployment, once per battle.","T23":"On first deployment, deal 1 physical damage to the front enemy within 2 tiles.","T24":"On hit, remove one temporary positive effect: attack, then movement, then armor.","H04":"On direct kill, heal the weakest other lane ally by 2, once per round.","E06":"First freeze becomes movement -1; can still attack. Does not cancel root.","O02":"On direct kill heal 1 and advance one empty tile once per round.","O05":"On first deployment, buff up to two other lane orcs by +1 next attack and remove root.","U03":"On HP damage, target’s next attack -1 until next round end, nonstacking.","U05":"When another allied undead truly dies, gain +1 permanent attack, capped at 2 shared growth.","U06":"On final death, summon a 1 attack 2 HP skeleton at the empty tile; maximum two per side.","D01":"First physical normal hit per round reduced by 1.","D06":"On hit, suppress target armor for next hit and deal 1 magic damage to adjacent lane enemies, twice per battle.","F02":"On normal hit, deal 1 magic damage to the enemy directly behind the target once per round.","F03":"Immune to soldier burn; spell burn damage reduced by 1.","F05":"Another lane dragon hits a target: apply one round of burn if not already burning.","F06":"On hit, deal 2 magic damage to enemies in adjacent lanes at the target’s column; twice per battle.","M01":"Before normal attack, pay 1 HP if above 1 HP; deal +2 damage.","M04":"Normal attack +2 when at or below half HP, once per round.","M05":"Another allied demon truly dies: next normal attack +2, expires next round end.","A02":"After acting, cleanse one state from the closest affected lane ally: root, freeze, burn.","A05":"On final death, heal own commander by 2, once per battle.","G02":"On HP damage, deal 2 physical damage to the enemy behind the target; thrice per battle.","G03":"On direct kill, deal 2 physical damage to the next reachable front enemy; twice per battle.","G04":"After moving 2 or more tiles and dealing HP damage, add 1 damage and push the surviving target once; twice per battle.","G05":"After acting heal up to two wounded other allies anywhere by 2, twice per battle.","G10":"First normal attack against enemy +2 and ignores 2 physical armor, not shields.","G12":"After acting heal the weakest other ally by 2 and cleanse root or freeze, twice per battle.","X01":"On deploy, swap with the adjacent front ally below half HP if both tiles are legal, once per battle.","X02":"When another nearby ally hits, deal 1 extra physical damage to a reachable target before your normal attack; shared support slot.","X03":"After acting without dealing normal damage, grant front human within 2 tiles +2 next attack, twice per battle.","X04":"Before acting, if an ally blocks forward movement, step to an available adjacent lane for 1 movement, twice per battle.","X05":"After retreating or not attacking, with no adjacent enemy, reduce next ranged physical hit by 2, twice per battle.","X06":"On deploy, front elf in your lane gains +1 movement and range next action, once per battle.","X07":"On HP damage, target pays one extra movement for first step next action, once per round.","X08":"At half HP or less, remove 2 shield before hitting; if shield remains, +1 damage; shared shieldbreak.","X09":"On direct kill, advance another orc in adjacent lane at same column by 1, twice per battle.","X10":"On final death, nearest lane enemy within 2 takes 1 magic damage and one round of burn.","X11":"On HP damage, pull surviving lane target one tile closer if empty, twice per battle.","X12":"Another lane ally truly dies: heal 1 and gain +1 next attack, twice per battle.","X13":"Before acting with an enemy in range, remain stationary, +1 next attack this round and ignore one push, twice per battle.","X14":"After acting, repair the weakest other lane dwarf’s shield to 2 if lower, once per round.","X15":"On deploy beside another lane dwarf, discount next deployment’s first eligible troop by 1; shared discount limit.","X16":"On hit against burning target, add 1 magic damage and extend burn by 1, max 3 rounds.","X17":"After moving 2 or more tiles, retreat 1 and heal 1 if below half HP, twice per battle.","X18":"On direct kill leave an ember tile through next round; first enemy entering takes 1 magic damage; max two active tiles.","X19":"Before action, pay 1 HP when above 2 and heal a low-HP lane ally by 2.","X20":"On HP damage, target’s next shield grant reduced by 1, until next round end.","X21":"Before attacking a target with higher HP ratio, pay 1 HP for +1 damage; regain 1 after HP damage.","X22":"After another lane ally acts at or below 25% HP, heal 2, twice per battle.","X23":"On deploy, cleanse root, freeze or burn from an adjacent-lane ally at same column, otherwise heal 1.","X24":"When the adjacent front ally truly dies, move into the empty tile and gain 1 shield, twice per battle.","Y01":"Once per battle dash to the farthest forward tile on a completely clear lane; no attack that round; one per side per round.","Y02":"After surviving a normal hit that costs HP, gain permanent +1 attack; shared growth cap +2.","Y03":"Once per battle fly past one adjacent enemy to an empty tile behind, spend 2 movement and skip attack; one per side per round.","Y04":"Three living humans including two different cards: after acting grant up to two lane humans +1 next attack; side once per round.","Y05":"Three living elves in two lanes: first attack at distance 3 or more gains +1 if no distance bonus already applied; side once per round.","Y06":"Three living orcs: on direct kill, advance another front lane orc one tile and heal 1; side once per round.","Y07":"Three living undead before a real death: surviving lane holder heals weakest undead 2; side once per round, twice per battle.","Y08":"Three living dwarves: after acting grant front lane dwarf one-hit physical reduction 1; side once per round.","Y09":"Three living dragons: on normal hit against a burning enemy, spread one round burn to another adjacent lane enemy; side once per round.","Y10":"Three living demons: after a skill pays HP, another lane demon gains +1 next attack; side once per round.","Y11":"Three living angels: after action, heal another lane angel at half HP or lower by 1 and cleanse ordinary burn or bleed; side once per round."});
for(const key of ['Y05','Y06','Y07','Y08','Y09','Y10','Y11'])dotEnglish[key]+=' Requires at least two different card names.';
dotEnglish.G10='First normal attack of the battle, including against the enemy commander: +2 damage; ignores 2 physical armor, not shields.';
dotEnglish.Y08='With three living dwarves and at least two distinct card names, after acting grant the frontmost other dwarf in the lane one-hit reduction of 1 against physical normal attacks only, until next round end; once per side per round.';
dotEnglish.Y06+=' Kill-triggered movement shares one activation with other kill-movement skills.';
const dotV31SkillDefs={"X01":{"id":"X01","name":"旗脊換防","en":"Banner Relay","trigger":"部署","target":"同路正前方相鄰友軍","effect":"若其生命比例低於一半且兩者皆可站在對方原格，與其原子交換位置；雙方不消耗移動、不觸發移動/部署技能。不符合則不換。每場一次。","status":"planned"},"X02":{"id":"X02","name":"壁鋒合擊","en":"Rampart Volley","trigger":"其他友軍普通攻擊實際擊中敵兵後","target":"同路該敵兵","effect":"若自己與該友軍距離≤2、自己射程可達且本輪尚未普通攻擊，造成1點物理附傷。每輪一次；與T17共用策應槽，不越過最前敵兵。","status":"planned"},"X03":{"id":"X03","name":"王律壓陣","en":"Crown Edict","trigger":"自身行動結束","target":"同路距離≤2的最前人類友軍（不含自身）","effect":"若本輪自己未造成普通攻擊傷害，該友軍下一輪首次普通攻擊+2，次輪末失效；與其他一次攻擊增益取最高，不疊加。每場2次。","status":"planned"},"X04":{"id":"X04","name":"月縫移影","en":"Moonweave Step","trigger":"自身行動前","target":"自身及相鄰路線同欄格","effect":"若自身可移動且剩餘移動≥1、同路前方被友軍阻擋且相鄰路線同欄有合法空格，移入優先中路、再上路、下路的合法格；消耗1移動，不觸發其他移動技能。每場2次、每輪一次。","status":"planned"},"X05":{"id":"X05","name":"霧紋遮身","en":"Mistveil Screen","trigger":"自身行動後","target":"自身","effect":"若本輪曾後退或未造成普通攻擊且無敵兵與自己相鄰，下一次遠距物理普通攻擊（距離≥2）減2；至次輪末，與同類減傷取最高，使用後消失。每場2次。","status":"planned"},"X06":{"id":"X06","name":"星枝引路","en":"Starbranch Guidance","trigger":"部署","target":"同路最前另一名精靈","effect":"其下一次行動的移動+1、射程+1，各自最低0／最高9；用後清除，不疊加；不改基礎數值。每場一次。","status":"planned"},"X07":{"id":"X07","name":"獠紋攔路","en":"Tusk Snare","trigger":"普通攻擊造成生命傷害","target":"存活的目標","effect":"其下一次行動若移動，第一格移動必耗2點移動預算；僅一次，次輪末到期；當次仍可攻擊；和定身/減移動不重複扣同一格。每輪一次。","status":"planned"},"X08":{"id":"X08","name":"血角破勢","en":"Bloodhorn Break","trigger":"普通攻擊前","target":"自身及目標護盾","effect":"自身生命≤50%且目標有護盾，額外移除2護盾；若仍有護盾，本次傷害+1。與B06等破盾取最高，非再次扣盾。每輪一次。","status":"planned"},"X09":{"id":"X09","name":"戰嚎換陣","en":"Warhowl Rally","trigger":"自身普通攻擊直接擊殺","target":"相鄰路線同欄的另一名存活獸人友軍","effect":"若其前方空格，令其前進1格，不消耗其下一次移動，不增加攻擊次數、不連鎖觸發。優先生命比例最低、再上路。每場2次。","status":"planned"},"X10":{"id":"X10","name":"墓火殘燼","en":"Graveflame Echo","trigger":"自己真正離場（非致死保命）","target":"死亡格同路、距離≤2最近敵兵","effect":"造成1魔法附傷並施加1輪士兵灼燒（輪末1傷）；疊加取強最大剩餘輪數。不觸發第二次死亡技能鏈。每場一次；直接獻祭仍會觸發離場。","status":"planned"},"X11":{"id":"X11","name":"幽墓牽引","en":"Gravepull","trigger":"普通攻擊造成生命傷害後","target":"存活敵兵","effect":"若敵兵朝自己方向一格空且同路，拉近1格（不穿越自己）；強控免疫有效。每場2次，每輪一次。","status":"planned"},"X12":{"id":"X12","name":"冥印借軀","en":"Hollow Sigil","trigger":"同路其他友軍真正離場","target":"自身","effect":"若自己存活，下一次普通攻擊+1，並回復1生命；與一次性攻擊增益取最高，次輪末到期；召喚物離場不計。每輪一次、每場2次。","status":"planned"},"X13":{"id":"X13","name":"鐵樁架設","en":"Ironstake","trigger":"自身行動前","target":"自身","effect":"若本輪可正常行動且前方有敵兵在射程內，原地固守，本輪第一次普通攻擊+1，且第一次被擊退免疫；回合末清除。每場2次，每輪一次；不免凍結。","status":"planned"},"X14":{"id":"X14","name":"鑄鉚補甲","en":"Rivet Refit","trigger":"行動後","target":"同路最低生命比例另一名矮人友軍","effect":"若其護盾<2，補至2（非加2，不超護盾上限）；若不缺盾則不發動。每輪一次。","status":"planned"},"X15":{"id":"X15","name":"齒輪備援","en":"Gear Reserve","trigger":"部署","target":"己方下輪第一張費用≥2的士兵牌","effect":"若同路有另一名矮人，給己方下個部署階段一次法力折抵1點（最低消耗1），使用後或該階段結束時消失；和T22折抵取最高，每方同一階段最多1次、每場最多2次。召喚物不觸發。","status":"planned"},"X16":{"id":"X16","name":"熾流灌注","en":"Cinder Channel","trigger":"普通攻擊命中","target":"同路敵兵","effect":"若目標已灼燒，追加1魔法附傷並使原灼燒延長1輪（最高剩3輪）；若無灼燒不觸發。不再觸發命中。每輪一次。","status":"planned"},"X17":{"id":"X17","name":"燼翼折返","en":"Emberwing Pivot","trigger":"自己移動≥2格之後、普通攻擊前","target":"自身","effect":"若目前生命低於一半且同路身後一格空，可退1格並回1生命；重新判定射程；不免費追加攻擊。不計第二次移動觸發。每場2次。","status":"planned"},"X18":{"id":"X18","name":"火域餘燼","en":"Ashen Field","trigger":"普通攻擊直接擊殺","target":"陣亡格","effect":"留下1個餘燼區，至次輪末；下一名敵兵進入該格時受1魔法附傷並清除。每方最多2區、同格取最新；不命中英雄，不對已站在格內者追溯。每場2次。","status":"planned"},"X19":{"id":"X19","name":"赤印換血","en":"Scarlet Exchange","trigger":"自身行動前","target":"同路最低生命比例另一友軍","effect":"若自身生命>2且友軍低於50%，自己直接扣1生命、友軍回2生命（受禁療限制）；不算傷害/獻祭、不觸發治療連鎖。每輪一次。","status":"planned"},"X20":{"id":"X20","name":"深淵封脈","en":"Abyss Veinlock","trigger":"普通攻擊造成生命傷害","target":"存活目標","effect":"下次獲得護盾時少1（最低0，若本來0不消耗）；次輪末到期；同效果不疊加。每輪一次。","status":"planned"},"X21":{"id":"X21","name":"噬影契約","en":"Shadow Pact","trigger":"自身普通攻擊前","target":"自身","effect":"若目標當前生命比例高於自己且自己生命>1，直接扣1生命，本次普通攻擊+1；若實際造成生命傷害再回1。每輪一次，不自殺、不觸發治療連鎖；與M01擇其較強。","status":"planned"},"X22":{"id":"X22","name":"星輝救援","en":"Starlit Aid","trigger":"同路其他友軍完成行動","target":"該友軍","effect":"若其存活且生命≤25%，回復2生命；不得在同一受傷事件中當作救命技能，最多同輪一次與每場2次，受禁療限制。","status":"planned"},"X23":{"id":"X23","name":"晨幕護行","en":"Dawn Escort","trigger":"自己部署後","target":"相鄰路線同欄最低生命比例友軍","effect":"若對方有定身、凍結、灼燒，依此順序解除其中一項；若無狀態回1生命。每場一次，不解除Boss專屬冰晶鎖。","status":"planned"},"X24":{"id":"X24","name":"光翼接位","en":"Lightwing Relief","trigger":"同路前方相鄰友軍真正離場","target":"自身","effect":"若死亡格尚空且自己未被定身/凍結，移入該格並補1護盾（盾上限6）；不可越界，不消耗下一次移動，不觸發移動/部署技能。每場2次，每輪一次；召喚物不觸發。","status":"planned"},"B01":{"id":"B01","name":"鐵幕立盾","en":"Ironveil Brace","trigger":"入場／自身","target":"","effect":"下次承受普通攻擊的傷害−1；用後消失。","status":"試行"},"B02":{"id":"B02","name":"鎖蹄槍陣","en":"Hooflock Pike","trigger":"普通攻擊／同路目標","target":"","effect":"若目標本輪曾移動≥2格，傷害+1，每輪一次。","status":"待接"},"B03":{"id":"B03","name":"越陣弧箭","en":"Veilcleft Arrow","trigger":"選擇普通攻擊目標／同路敵兵","target":"","effect":"可越過友軍射擊，不越過最前敵兵；射程內才可命中。","status":"試行"},"B04":{"id":"B04","name":"踏風奔襲","en":"Windstride Raid","trigger":"普通攻擊前／自身","target":"","effect":"本次先移動≥2格則傷害+1，每輪一次。","status":"試行"},"B05":{"id":"B05","name":"戰痕縫合","en":"Woundstitch","trigger":"自己行動後／同路最低生命比例受傷友軍（不含自己）","target":"","effect":"恢復2生命，每輪一次。","status":"試行"},"B06":{"id":"B06","name":"崩盾裂斧","en":"Shieldcleft Axe","trigger":"普通攻擊前／目標護盾","target":"","effect":"額外移除最多2點護盾，再結算傷害，每輪一次。","status":"試行"},"B07":{"id":"B07","name":"砲座鎮陣","en":"Anchorfire","trigger":"普通攻擊／同路目標及正後一格","target":"","effect":"未移動才能攻擊；命中後對目標身後一格敵兵造成1附傷。","status":"試行"},"B08":{"id":"B08","name":"乘風越陣","en":"Galevault","trigger":"移動／自身","target":"","effect":"可跨過一個友軍占據格，跨越仍消耗移動；不越過敵方、不落在占據格。","status":"試行"},"B09":{"id":"B09","name":"鉚甲急造","en":"Rivetguard","trigger":"入場／同路最前其他友軍","target":"","effect":"給予一次抵擋1點普通傷害的護甲；未用完於下輪末消失。","status":"試行"},"B10":{"id":"B10","name":"鋼心穿弩","en":"Steelheart Bolt","trigger":"普通攻擊前／敵兵","target":"","effect":"本輪首次遠距攻擊忽略1點護甲減傷，不忽略護盾。","status":"待接"},"B11":{"id":"B11","name":"震蹄長槍","en":"Quakelance","trigger":"普通攻擊命中後／存活敵兵","target":"","effect":"本次移動≥2格且後方空位時擊退1格；每輪一次。","status":"試行"},"B12":{"id":"B12","name":"拂咒聖印","en":"Hallowseal","trigger":"行動後／同路最低血量比例友軍（不含自身）","target":"","effect":"優先解除定身、凍結或灼燒其中一項（定身→凍結→灼燒）；若無則回復1生命，每輪一次。","status":"試行"},"T01":{"id":"T01","name":"回鋒斬","en":"Recoil Blade","trigger":"受到普通攻擊後／射程內原攻擊者","target":"","effect":"造成1物理附傷，每輪一次；不能反擊反擊。","status":"試行"},"T02":{"id":"T02","name":"回身戒備","en":"Rearward Vigil","trigger":"普通攻擊選目標／自己同路前後","target":"","effect":"若身後1格有敵兵則優先攻擊，不移動；僅改變鎖定方向，每輪一次。","status":"試行"},"T03":{"id":"T03","name":"一線穿鋒","en":"Linebreaker","trigger":"普通攻擊命中／目標正後一格敵兵","target":"","effect":"造成1物理附傷，每輪一次。","status":"待接"},"T04":{"id":"T04","name":"側陣飛矢","en":"Flankdart","trigger":"普通攻擊命中／相鄰路線同欄敵兵中生命最低者","target":"","effect":"造成1物理附傷，每輪一次。","status":"試行"},"T05":{"id":"T05","name":"退影游擊","en":"Shadestep","trigger":"完成普通攻擊後／自身","target":"","effect":"若身後1格為可走空位且不因撤退越界，後退1格；每輪一次。","status":"試行"},"T06":{"id":"T06","name":"併肩復息","en":"Respite Rank","trigger":"行動後／自身","target":"","effect":"若同路其他友軍距離≤1，恢復1生命，每輪一次。","status":"待接"},"T07":{"id":"T07","name":"裂蹄斷筋","en":"Sinewcleft","trigger":"普通攻擊造成生命傷害／存活敵兵","target":"","effect":"下一次行動移動−1（最低0）；不疊加，每輪一次。","status":"待接"},"T08":{"id":"T08","name":"殘刃追擊","en":"Afterblade","trigger":"普通攻擊後／同一存活敵兵","target":"","effect":"追加一次原攻擊50%向上取整的物理傷害（至少1）；每場首2次，每輪一次；不觸發普通攻擊技能。","status":"待接"},"T09":{"id":"T09","name":"軍囊再備","en":"Marchcache","trigger":"入場／己方牌庫","target":"","effect":"本場首次此卡入場抽1張；手牌滿則不抽，每張實體牌每場一次。","status":"待接"},"T10":{"id":"T10","name":"鋒旗戰令","en":"Edgecall","trigger":"入場／同路最前其他友軍","target":"","effect":"下次普通攻擊+1，次輪末到期，不疊加。","status":"試行"},"T11":{"id":"T11","name":"連盾共禦","en":"Interlock","trigger":"行動後／相鄰同路友軍中最前一名","target":"","effect":"其本輪下次遭普通攻擊減1傷；每輪一次，不疊加。","status":"試行"},"T12":{"id":"T12","name":"折勢打擊","en":"Momentum Sever","trigger":"普通攻擊造成生命傷害／存活敵兵","target":"","effect":"移除目標1點額外攻擊增益（不移除基礎數值），每輪一次。","status":"待接"},"T13":{"id":"T13","name":"遠矢穿風","en":"Windcleft Aim","trigger":"普通攻擊前／同路敵兵","target":"","effect":"距離≥3格普通傷害+1，每輪一次。","status":"試行"},"T14":{"id":"T14","name":"蓄火再鳴","en":"Emberload","trigger":"行動開始／自身","target":"","effect":"若上一輪未普通攻擊，本次第一次普通攻擊+2；每輪最多一次，不累存。","status":"試行"},"T15":{"id":"T15","name":"踏勝追鋒","en":"Victors' Step","trigger":"普通攻擊直接擊殺／自身","target":"","effect":"如前方為空格，向前移動1格；每輪一次；不追加攻擊。","status":"試行"},"T16":{"id":"T16","name":"雙息回春","en":"Twinmend","trigger":"行動後／同路最多2名傷兵（不含自己，生命比例升序）","target":"","effect":"各回復1生命，每輪一次。","status":"試行"},"T17":{"id":"T17","name":"響箭策應","en":"Echo Volley","trigger":"友軍普通攻擊命中／該目標","target":"","effect":"若自身未攻擊且目標與自身同路射程內，附加1傷；每輪一次，不觸發其他技能。","status":"試行"},"T18":{"id":"T18","name":"纏步絆鋒","en":"Tetherstrike","trigger":"普通攻擊造成生命傷害／存活敵兵","target":"","effect":"下一次只能移動0格，仍可攻擊；每場首2次，每輪一次。","status":"待接"},"T19":{"id":"T19","name":"危息援手","en":"Last Breath Aid","trigger":"其他友兵受傷後／同路生命比例低於50%且存活的受傷者","target":"","effect":"回復1生命，每輪一次，不能防致死。","status":"試行"},"T20":{"id":"T20","name":"磐根定勢","en":"Rootfast","trigger":"被擊退／定身時／自身","target":"","effect":"本場首次免疫其中一次，不能免凍結。","status":"試行"},"T21":{"id":"T21","name":"解鎧裂紋","en":"Armor Fissure","trigger":"普通攻擊命中／存活敵兵","target":"","effect":"下一次承受普通攻擊少1點護甲（最低0），用後或下輪末到期。","status":"待接"},"T22":{"id":"T22","name":"戰利回鑄","en":"Spoilforge","trigger":"普通攻擊直接擊殺／己方英雄","target":"","effect":"返還1法力；若己方仍有部署階段且未達法力上限，當前池回1；若已結束或已達上限，改為下個部署階段首張費用≥2士兵折抵1（最低1，階段結束失效），和X15不疊加。每場一次。","status":"待接"},"T23":{"id":"T23","name":"先鋒投矛","en":"Vanguard Cast","trigger":"入場／同路射程2內最前敵兵","target":"","effect":"造成1物理傷，若無不觸發；每場首次入場。","status":"待接"},"T24":{"id":"T24","name":"斷咒之矢","en":"Hexcleaver","trigger":"普通攻擊命中／存活敵兵","target":"","effect":"移除一項暫時正向狀態（優先攻擊增益→移動增益→護甲），每輪一次。","status":"待接"},"T25":{"id":"T25","name":"奧紋護甲","en":"Runeward","trigger":"受到魔法傷害／自身","target":"","effect":"每輪首次魔法傷害減1；與同類取較強，不減真實傷害。","status":"試行"},"H01":{"id":"H01","name":"勝刃誓言","en":"Vowblade","trigger":"普通攻擊造成至少1生命傷害／自身","target":"","effect":"攻擊永久+1；每輪一次，每場最多2次。","status":"試行"},"H02":{"id":"H02","name":"併肩承鋒","en":"Shoulder the Blade","trigger":"同路後方一格其他友軍將受普通攻擊／自身及友軍","target":"","effect":"代承1物理傷（不重複護衛）；每輪一次。","status":"試行"},"H03":{"id":"H03","name":"王旗集令","en":"Crownbanner","trigger":"入場／同路其他人類至多2名","target":"","effect":"下一次普通攻擊+1，下輪末失效，不疊加，每場一次。","status":"試行"},"H04":{"id":"H04","name":"凱歌餘響","en":"Triumph's Echo","trigger":"普通攻擊直接擊殺／同路其他最低比例友軍","target":"","effect":"回復2生命，每輪一次。","status":"待接"},"H05":{"id":"H05","name":"王誓不墜","en":"Unbroken Crown","trigger":"承受致死傷害／自身","target":"","effect":"保留1生命，每場一次；與復生共用救命槽。","status":"試行"},"H06":{"id":"H06","name":"鋒盾聯陣","en":"Shieldblade Accord","trigger":"自己普通攻擊前／自身","target":"","effect":"同路相鄰有其他人類，普通攻擊+1，每輪一次。","status":"試行"},"E01":{"id":"E01","name":"風弦銳眼","en":"Windstring Sight","trigger":"普通攻擊前／距離≥2格敵兵","target":"","effect":"傷害+1，每輪一次。","status":"試行"},"E02":{"id":"E02","name":"林影錯步","en":"Groveghost Step","trigger":"第一次遭遠距普通攻擊／自身","target":"","effect":"後方為空格時後退1格、該次減2傷，每場一次；不能躲魔法。","status":"試行"},"E03":{"id":"E03","name":"翠痕獵印","en":"Verdant Quarry","trigger":"普通攻擊命中存活敵兵／目標","target":"","effect":"標記；下一名其他友軍普通攻擊此敵+1，次輪末到期，不疊加。","status":"試行"},"E04":{"id":"E04","name":"風信捷徑","en":"Windletter","trigger":"入場／己方牌庫","target":"","effect":"每場首次入場檢索牌庫中最上方費用≤2的士兵入手，滿手不觸發；召喚物不觸發。","status":"試行"},"E05":{"id":"E05","name":"翠冠伏矢","en":"Canopy's Arrow","trigger":"普通攻擊前／同路標記敵兵","target":"","effect":"若射程內有翠痕獵印的敵兵，優先鎖定可達目標，攻擊+2，每場首次；不可越過其他敵兵。","status":"試行"},"E06":{"id":"E06","name":"霜葉預兆","en":"Frostleaf Omen","trigger":"輪初／自己","target":"","effect":"每場首次自身遭凍結時，改為移動−1且可以攻擊；若同時定身則仍定身。","status":"待接"},"O01":{"id":"O01","name":"沸血戰勢","en":"Bloodboil","trigger":"普通攻擊前／自身","target":"","effect":"生命不高於一半時，傷害+1。","status":"試行"},"O02":{"id":"O02","name":"獠牙逐勝","en":"Fang of Pursuit","trigger":"普通攻擊直接擊殺／自身","target":"","effect":"回復1生命且若前方空格移動1格，每輪一次。","status":"待接"},"O03":{"id":"O03","name":"裂血獠痕","en":"Bloodgash","trigger":"普通攻擊命中存活敵兵／目標","target":"","effect":"輪末−1生命，持續2個輪末；重複命中刷新，不疊傷。","status":"試行"},"O04":{"id":"O04","name":"群牙應擊","en":"Packfang Echo","trigger":"其他同路獸人命中敵兵／該目標","target":"","effect":"附加1物理傷，每輪一次，不觸發技能。","status":"試行"},"O05":{"id":"O05","name":"戰嚎解縛","en":"Chainbreaking Howl","trigger":"入場／同路最多2名其他獸人","target":"","effect":"下次普通攻擊+1且解除定身，下輪末失效，每場一次。","status":"待接"},"O06":{"id":"O06","name":"赤月續獵","en":"Redmoon Hunt","trigger":"普通攻擊直接擊殺／同路射程內下一名敵兵","target":"","effect":"造成2物理附傷，每場2次且每輪一次；不移動、無連鎖。","status":"試行"},"U01":{"id":"U01","name":"殘骨還魂","en":"Bonewake","trigger":"首次承受致死傷害／自身","target":"","effect":"原格存活，回復最大生命的1/3向上取整（至少1），每場一次；清除暫時狀態，共用救命槽。","status":"試行"},"U02":{"id":"U02","name":"噬命餘息","en":"Lifeglean","trigger":"普通攻擊造成生命傷害／自身","target":"","effect":"回復1生命，每輪一次。","status":"試行"},"U03":{"id":"U03","name":"寒冢衰咒","en":"Gravewither","trigger":"普通攻擊造成生命傷害／存活目標","target":"","effect":"下次普通攻擊−1（最低0），下一輪末失效，不疊加。","status":"待接"},"U04":{"id":"U04","name":"冥鐘殘響","en":"Gravebell Echo","trigger":"最終死亡／同路最近敵兵","target":"","effect":"造成2魔法附傷，每場一次。","status":"試行"},"U05":{"id":"U05","name":"亡軍遺志","en":"Ashen Legion Will","trigger":"其他友方亡靈最終死亡／自身","target":"","effect":"攻擊永久+1，每場最多2次，每輪一次。","status":"待接"},"U06":{"id":"U06","name":"白骨替身","en":"Bonebound Remnant","trigger":"最終死亡／原格","target":"","effect":"若原格可用，生成0費1攻2生命、移動1射程1的白板骸骨，每方每場最多2次，召喚物不帶其他技能。","status":"待接"},"D01":{"id":"D01","name":"黑鋼護身","en":"Blacksteel Hide","trigger":"承受普通攻擊前／自身","target":"","effect":"每輪首次物理普通傷害減1；不減魔法、附傷。","status":"待接"},"D02":{"id":"D02","name":"砧火淬鋒","en":"Anvilkindle","trigger":"其他己方矮人部署／自身","target":"","effect":"永久攻擊+1，每場最多2次，每輪一次。","status":"試行"},"D03":{"id":"D03","name":"鉚釘急修","en":"Rivetmend","trigger":"行動後／同路受傷其他友軍","target":"","effect":"生命回復1，並給下次物理傷減1；每輪一次。","status":"試行"},"D04":{"id":"D04","name":"銅眼伏銃","en":"Brasseye Ambush","trigger":"敵兵部署／同路射程內新敵兵","target":"","effect":"立即1物理附傷；每輪一次，不能命中英雄。","status":"試行"},"D05":{"id":"D05","name":"鐵盟怒火","en":"Ironkin Wrath","trigger":"其他同路矮人受到生命傷害／自身","target":"","effect":"下一次普通攻擊+1，不疊加，次輪末到期；每輪一次。","status":"試行"},"D06":{"id":"D06","name":"符砧裂震","en":"Runehammer Shock","trigger":"普通攻擊命中／目標及相鄰同欄敵兵（不含主目標）","target":"","effect":"主目標護甲失效至下次受擊；相鄰各1魔法附傷，每場2次，每輪一次。","status":"待接"},"F01":{"id":"F01","name":"熔鱗炎印","en":"Magma Scale Brand","trigger":"普通攻擊命中存活敵兵／目標","target":"","effect":"輪末1魔法傷，持續2輪末；不與灼燒疊加，取較強並刷新。","status":"試行"},"F02":{"id":"F02","name":"龍息貫流","en":"Wyrmbreath Lance","trigger":"普通攻擊命中／目標後方一格敵兵","target":"","effect":"1魔法附傷，每輪一次。","status":"待接"},"F03":{"id":"F03","name":"燼鱗抗炎","en":"Ashscale","trigger":"自身被灼燒時／自身","target":"","effect":"免疫士兵灼燒；魔法卡灼燒傷害每次−1（最低0）。","status":"待接"},"F04":{"id":"F04","name":"熔翼破縛","en":"Moltenwing Escape","trigger":"移動開始／自身","target":"","effect":"本場一次解除定身，若本身可飛，可跨越最多2個友軍（各耗1步），不越敵。","status":"試行"},"F05":{"id":"F05","name":"焰脈共燃","en":"Embervein Accord","trigger":"其他同路巨龍普通攻擊命中／存活目標","target":"","effect":"輪末1魔法傷一次；已有灼燒不另加，每輪一次。","status":"待接"},"F06":{"id":"F06","name":"熔冠橫炎","en":"Crown of Cinders","trigger":"普通攻擊命中／相鄰路線同欄敵兵","target":"","effect":"各2魔法附傷，每場2次且每輪一次。","status":"待接"},"M01":{"id":"M01","name":"血燼獻刃","en":"Bloodcinder Offering","trigger":"普通攻擊前／自身","target":"","effect":"自身生命>1時失去1生命，本次攻擊+2；每輪一次，不屬傷害事件。","status":"待接"},"M02":{"id":"M02","name":"赤契回命","en":"Scarlet Lifepact","trigger":"普通攻擊造成生命傷害／己方指揮官","target":"","effect":"回復1生命（不超過上限），每輪一次。","status":"試行"},"M03":{"id":"M03","name":"凋靈蝕療","en":"Withermark","trigger":"普通攻擊命中／存活目標","target":"","effect":"下一次被治療的回復量−2，最低0；兩輪內有效，不疊加。","status":"試行"},"M04":{"id":"M04","name":"絕命燃魂","en":"Doomkindle","trigger":"普通攻擊前／自身","target":"","effect":"半血以下時攻擊+2，每輪一次。","status":"待接"},"M05":{"id":"M05","name":"淵盟復仇","en":"Abyssbound Fury","trigger":"其他友方惡魔最終死亡／自身","target":"","effect":"下一次普通攻擊+2，不疊加、下輪末到期；每輪一次。","status":"待接"},"M06":{"id":"M06","name":"裂魂返潮","en":"Soulrift Tide","trigger":"最終死亡／同路最近敵兵","target":"","effect":"2魔法附傷，若造成生命傷害則己方英雄回1生命，每場一次。","status":"試行"},"A01":{"id":"A01","name":"晨輝生息","en":"Dawnbreath","trigger":"入場／同路其他友軍最多2名","target":"","effect":"各回復1生命，每場一次（仍不超上限）。","status":"試行"},"A02":{"id":"A02","name":"潔羽拂咒","en":"Hallowfeather","trigger":"行動後／同路最近有異常的其他友軍","target":"","effect":"解除一項定身、凍結、灼燒（優先順序如拂咒聖印），每輪一次。","status":"待接"},"A03":{"id":"A03","name":"垂光憐命","en":"Descending Grace","trigger":"治療其他友軍時／實際受療且原血量≤50%的單位","target":"","effect":"額外回復1生命（單一目標，每輪一次）；自身技觸發，不再觸發治療事件。","status":"試行"},"A04":{"id":"A04","name":"聖曜裁焰","en":"Judgmentflame","trigger":"自己治療使友軍生命增加後／同路最近敵兵","target":"","effect":"1魔法附傷，每輪一次。","status":"試行"},"A05":{"id":"A05","name":"歸翼賜命","en":"Wings of Return","trigger":"最終死亡／己方英雄","target":"","effect":"回復2生命；每場一次。","status":"待接"},"A06":{"id":"A06","name":"聖羽續命","en":"Feather of Deliverance","trigger":"其他同路友軍承受致死傷害／該友軍","target":"","effect":"保留1生命；每場一次，且占該友軍共同救命槽；每方每場此類外援最多1次。","status":"試行"},"G01":{"id":"G01","name":"王鑄壁壘","en":"Crownforged Bastion","trigger":"入場／自身","target":"","effect":"本場首次獲得3護盾（護盾上限6；不額外抵銷魔法）。","status":"試行"},"G02":{"id":"G02","name":"裂陣鋒潮","en":"Riven Phalanx","trigger":"普通攻擊造成生命傷害／同路目標正後一格敵兵","target":"","effect":"2物理附傷，每場3次且每輪一次。","status":"待接"},"G03":{"id":"G03","name":"逐星連矢","en":"Startrail Arrows","trigger":"普通攻擊直接擊殺／同路下一名射程內敵兵","target":"","effect":"2物理附傷，每場2次，不連鎖，不越前排。","status":"待接"},"G04":{"id":"G04","name":"霆蹄震陣","en":"Thunderhoof Break","trigger":"移動≥2格後普通攻擊造成生命傷害／存活目標","target":"","effect":"額外1傷並擊退1格（後方為空）；每場2次且每輪一次。","status":"待接"},"G05":{"id":"G05","name":"雙曜聖歌","en":"Twin Radiance","trigger":"行動後／生命比例最低的最多2名其他友軍（全場）","target":"","effect":"各恢復2生命，每場首2次有傷兵時，每輪一次。","status":"待接"},"G06":{"id":"G06","name":"橫軍裂斧","en":"Ranksunder","trigger":"普通攻擊命中／目標相鄰路線同欄敵兵中最近一名","target":"","effect":"2物理附傷，每場2次且每輪一次。","status":"試行"},"G07":{"id":"G07","name":"鐵雨破城","en":"Ironstorm Siege","trigger":"未移動普通攻擊命中／同路其他最多2名敵兵","target":"","effect":"各2物理附傷（最近優先），每場2次且每輪一次。","status":"試行"},"G08":{"id":"G08","name":"裂雲俯擊","en":"Cloudcleft Dive","trigger":"移動≥2格且普通攻擊命中／存活目標","target":"","effect":"本場首次令其下一次移動−2、額外1傷，仍可攻擊。","status":"試行"},"G09":{"id":"G09","name":"神鑄護陣","en":"Divine Forgeguard","trigger":"其他友軍普通攻擊將承傷／同路相鄰友軍","target":"","effect":"減2物理傷，每場2次且每輪一次。","status":"試行"},"G10":{"id":"G10","name":"無隙穿甲","en":"Gapless Bolt","trigger":"普通攻擊前／射程內敵兵","target":"","effect":"本場首次傷害+2、忽略2點物理護甲；不穿透護盾。","status":"待接"},"G11":{"id":"G11","name":"燼冠槍勢","en":"Embercrown Charge","trigger":"移動≥2格後普通攻擊前／目標","target":"","effect":"傷害+2，每場2次且每輪一次。","status":"試行"},"G12":{"id":"G12","name":"曙光聖域","en":"Dawnlit Sanctuary","trigger":"行動後／全場最低生命比例其他友軍","target":"","effect":"回復2生命並解除定身、凍結其中一項，每場2次且每輪一次。","status":"待接"},"Y01":{"id":"Y01","name":"開鋒疾馳","en":"Openfront Rush","trigger":"自身行動開始","target":"自身所在路線","effect":"若行動可用、未定身/凍結，且從自身到敵方邊界前方全部合法格沒有任何敵我棋子或封路，直接沿路衝至最前方可站的空格。沿路地形傷害照常，比正常移動更快，但當輪不得攻擊英雄或士兵、不再移動、不觸發移動傷害加成。每單位每場1次、每方每輪最多1次；被阻擋即不觸發。","status":"planned"},"Y02":{"id":"Y02","name":"逆刃淬志","en":"Painforged Edge","trigger":"受到普通攻擊且實際扣生命，仍存活","target":"自身","effect":"永久攻擊+1，每輪一次，每場最多2次；與H01/U05/D02等戰鬥永久攻擊成長共用+2總上限。盾吸收全部、DOT、反擊/附傷、自傷、獻祭及致死後復生不觸發。","status":"planned"},"Y03":{"id":"Y03","name":"破陣翔掠","en":"Skybreak Vault","trigger":"自身行動開始，前方相鄰為敵兵","target":"能飛行的自身","effect":"有B08、剩餘有效移動≥2、自己未受定身/凍結，且敵兵身後一格為同路合法空格時，飛過該名敵兵並落在其後（消耗2移動）；不可越過Boss專屬障礙或多敵兵。跨敵後立即結束移動、當輪不能攻擊；每場一次，同方每輪最多1次。","status":"planned"},"Y04":{"id":"Y04","name":"三旗共誓","en":"Tri-Banner Oath","trigger":"技能持有者行動後","target":"同路最多2位其他人類友軍，最前優先","effect":"己方場上至少3位人類（且至少2種不同卡名），其所選友軍的下一次普通攻擊+1，次輪末失效，與H03/T10等取最高；同方每輪只觸發一次。","status":"planned"},"Y05":{"id":"Y05","name":"森脈連弦","en":"Sylvan Chorus","trigger":"持有者第一次距離≥3的普通攻擊前","target":"自身及該目標","effect":"己方至少3位精靈且分布至少兩條路，本次普通攻擊+1；若本次E01或T13等距離加成已生效，Y05不再額外增加（不改E01與T13原組合）；同方每輪一次。此效果不授予越過前排的額外能力。","status":"planned"},"Y06":{"id":"Y06","name":"群獠進軍","en":"Pack Advance","trigger":"持有者或同路另一獸人普通攻擊直接擊殺敵兵","target":"同路前方最近其他獸人友軍","effect":"擊殺當下己方仍有至少3位獸人，排除擊殺者自身；若指定友軍前面有合法空格且未受控，向前推進1格並回復1生命；不能額外攻擊。與X09/O02/T15等一次擊殺位移共用一次，不連鎖。同方每輪一次。","status":"planned"},"Y07":{"id":"Y07","name":"冥魂相繫","en":"Gravebound Circle","trigger":"真正離場之前的牌面計數／結算離場後","target":"同路最低生命比例存活亡靈友軍","effect":"亡靈離場前己方有至少3位亡靈，持有者仍存活且為與離場同路的亡靈，回復另一名（或若無其他傷兵則自己）2生命。召喚物、假死和復生不計；不觸發連鎖治療或死亡傷害。每方每輪一次，每場2次。","status":"planned"},"Y08":{"id":"Y08","name":"鐵盟共壁","en":"Ironcompact Wall","trigger":"持有者行動後","target":"同路最前其他矮人","effect":"己方至少3位矮人，給該友軍下一次物理普通攻擊減1，至次輪末；與D01/B01/B09/T11/D03/G09等同類取最大、不疊加。每方每輪一次。","status":"planned"},"Y09":{"id":"Y09","name":"群龍燼脈","en":"Broodfire Relay","trigger":"持有者普通攻擊確實命中已灼燒的敵兵後","target":"相鄰路線同欄最近的另一敵兵","effect":"己方至少3位巨龍，對該另一敵兵施加1傷×1輪的士兵灼燒；已有更強火系狀態者不追加傷、不降低其效果。若無合法目標不發動；附傷/灼燒不能再次傳播。同方每輪一次。","status":"planned"},"Y10":{"id":"Y10","name":"三契燃血","en":"Triskelion Pact","trigger":"己方惡魔本輪以M01／X19／X21技能合法直接扣血成功後","target":"最低生命比例的另一位同路存活惡魔","effect":"己方至少3位惡魔、場上有同路持有者，另一惡魔下一次普通攻擊+1（下輪末失效；和M05、T10等一次性攻擊增益取最高）；不能以普攻受傷、DOT或獻祭觸發。每方每輪一次。","status":"planned"},"Y11":{"id":"Y11","name":"曙光同心","en":"Dawnkindred","trigger":"持有者行動結束","target":"同路生命比例最低的另一位存活天使（低於或等於50%）","effect":"己方至少3位天使，回復該友軍1生命，並解除一般灼燒或流血中的一項（優先灼燒）；受現有禁療限制，不解除Boss專用狀態、不觸發A03/A04或其他治療連鎖。每方每輪一次。","status":"planned"}};
for(const [id,d] of Object.entries(dotV31SkillDefs))dotSkills[id]={id,en:d.en,zh:d.name,trigger:d.trigger, target:d.target,zhDesc:d.effect};
const dotEnabled=()=>typeof dotSample!=='undefined';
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
 return dotV31Cards[i].ranks[q][hp?1:0]-dotV31Cards[i].stats[hp?2:1];
}
function dotData(k){
 const d=dotSkills[k];const kind=/治療|回復|生命|heal/i.test(d.trigger)&&!d.trigger.includes('傷害')?['Recovery/恢復','✚']: /移動|定身|擊退|凍結/.test(d.trigger)?['Mobility/機動','➜']: /入場|部署/.test(d.trigger)?['Deployment/入場','◆']: /受.*傷|致死|陣亡|死亡/.test(d.trigger)?['Defense/防護','✧']:['Attack/戰技','✦'];
 return [d.en+'/'+d.zh,(dotEnglish[k]||d.en).replaceAll('/','／')+'/'+(typeof skillPlayerCopy!=='undefined'&&skillPlayerCopy[k]||d.zhDesc).replaceAll('/','／'),kind[0],kind[1]];
}
function dotHas(u,k){return dotUnit(u)&&!u.summon&&dotCards[u.i].skills.slice(0,unitRank(u)+1).includes(k)}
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
function dotStep(u,dir){const k=u.k+dir;if(!v31Free(u,k))return false;return v31Move(u,k)}
function dotPush(u){return v31Push(u)}
function dotClean(u){if(u.root){u.root=0;return true}if(u.frozen&&!u.iced&&!u.ice){u.frozen=0;return true}if(u.burn||u.dotFire){clearBurn(u);u.dotFire=0;return true}return false}
function dotHeroHeal(u,n){g.hp[u.e]=Math.min(g.heroMax?.[u.e]??g.hp[u.e],g.hp[u.e]+n)}
function dotBuff(u,n){u.dotBuff={n:Math.max(n,u.dotBuff?.n||0),until:g.round+1}}
function dotArmor(u,until,physical=false,normalOnly=false){
 const old=u.dotArmor,isPhysical=physical&&(old?.physical??true)
 // D03 protects against any physical hit; the dwarf bond Y08 only
 // protects against physical normal attacks. Equal one-hit armor does not stack.
 u.dotArmor={until:Math.max(until,old?.until||0),physical:isPhysical,normalOnly:!!(isPhysical&&normalOnly&&(!old||old.normalOnly))}
}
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
 if(dotUse(u,'G01',1,false))v31Shield(u,3);
 v31Deploy(u);
}
function dotOnDeployment(u){
 for(const a of g.units.slice()){
  if(a===u||!dotLive(a))continue;
  if(a.e===u.e&&tribes[u.i]===4&&!u.summon)v31Growth(a,'D02');
  if(a.e!==u.e&&dotInRange(a,u)&&dotUse(a,'D04'))dotExtra(a,u,1);
  if(!dotLive(u))break;
 }
}
function dotActionStart(u){
 if(u.root&&dotUse(u,'F04',1,false))u.root=0;
 u.dotLoad=dotHas(u,'T14')&&g.round>1&&u.dotAttackRound!==g.round-1;
 v31ActionStart(u);
}
function dotRear(u){const v=at(u.k-dotDir(u));return v&&v.e!==u.e&&dotLane(u,v)&&dotReady(u,'T02')?v:null}
function dotAdvance(u,dist,target){
 const start=u.k,dir=dotDir(u),limit=Math.max(0,effectiveMove(u)-(u.dotActionCost||0)-(u.dotHeavyStep>=g.round&&!u.dotSlow?1:0));let j=0,crossed=0;
 if(u.dotStationary)return 0;
 while(j<limit&&!u.root&&dist()>effectiveRange(u)){
  const k=u.k+dir;if(k<0||k>=27||lane(k)!==lane(u.k))break;
  const obstacle=at(k);
  if(!obstacle){if(!v31Move(u,k))break;j++}
  else{
   const cap=dotHas(u,'B08')?(dotHas(u,'F04')?2:1):0;
   if(obstacle.e!==u.e||crossed>=cap)break;
   let n=1;while(n<=cap-crossed&&at(u.k+dir*n)?.e===u.e&&lane(u.k+dir*n)===lane(u.k))n++;
   const landing=u.k+dir*n;
   if(n-1>cap-crossed||j+n>limit||landing<0||landing>=27||lane(landing)!==lane(u.k)||at(landing))break;
   if(!v31Move(u,landing))break;j+=n;crossed+=n-1;showAbility(u,'B08');
  }
  if(!dotLive(u))break;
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
 u.dotKillMoved=false;u.dotBurnBefore=v&&v31Burning(v);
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
 n=v31BeforeAttack(u,v,n,steps,dist);u.dotLastAmount=n;return n;
}
function dotAfterHit(u,v,dist,beforeHP,targetK,impact){
 if(!dotLive(u)||!v)return;
 const alive=dotLive(v),directKill=impact?impact.died:!alive,hpLoss=impact?impact.hpLoss:Math.max(0,beforeHP-(alive?v.h:0)),dir=dotDir(u);
 if(alive){
  if(dotUse(u,'E03'))v.dotMark={source:u,until:g.round+1};
  if(dotUse(u,'O03'))v.dotBleed=2;
  if(dotUse(u,'F01'))v31Burn(v,2);
  if(dotUse(u,'M03'))v.dotHealBlock=g.round+1;
  if(u.dotSteps>=2&&dotUse(u,'B11'))dotPush(v);
  if(u.dotSteps>=2&&dotUse(u,'G08',1,false)){v.dotSlow=2;dotExtra(u,v,1)}
 }
 if(hpLoss>0){v31Growth(u,'H01');if(dotUse(u,'U02'))dotHeal(u,u,1);if(dotUse(u,'M02'))dotHeroHeal(u,1)}
 if(directKill){
  if(dotReady(u,'T15')&&dotStep(u,dir)){dotUse(u,'T15');u.dotKillMoved=true}
  const next=v31NextEnemy(u);
  if(next&&dotUse(u,'O06',2))dotExtra(u,next,2);
 }
 const rear=at(targetK+dir);
 if(rear&&rear.e!==u.e&&lane(rear.k)===lane(targetK)&&dotHas(u,'B07')){showAbility(u,'B07');dotExtra(u,rear,1)}
 const flanks=dotWeak(dotFoes(u,false).filter(x=>Math.abs(x.k-targetK)===9));
 if(flanks[0]&&dotUse(u,'T04'))dotExtra(u,flanks[0],1);
 const flank=flanks.find(dotLive);if(flank&&dotUse(u,'G06',2))dotExtra(u,flank,2);
 const others=dotNear(u,dotFoes(u).filter(x=>x!==v)).slice(0,2);
 if(!u.dotSteps&&others.length&&dotUse(u,'G07',2))others.forEach(x=>dotExtra(u,x,2));
 v31OnHit(u,v,dist,beforeHP,targetK,impact);
 if(dotReady(u,'T05')&&dotStep(u,-dir)){dotUse(u,'T05');u.dotRetreated=true}
}
function dotAlliedHit(u,v){
 if(!dotLive(v))return;
 for(const a of dotAllies(u)){
  if(!dotLive(v))break;
  if(a.dotAttackRound!==g.round&&a.dotSupportRound!==g.round&&v31InFrontReach(a,v)&&dotUse(a,'T17')){a.dotSupportRound=g.round;dotExtra(a,v,1)}
  if(dotLive(v)&&tribes[u.i]===2&&dotUse(a,'O04'))dotExtra(a,v,1);
 }
 v31Support(u,v);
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
 v31AfterAction(u);u.dotSlow=0;
}
function dotIncoming(u,n,ctx){
 const normal=ctx.kind==='normal',source=ctx.source,type=ctx.type||'magic';
 if(n<=0||type==='true')return n;
 let reduction=[];
 const add=(value,k,who=u,limit=Infinity,once=true,consume=null)=>reduction.push({value,k,who,limit,once,consume});
 if(type==='magic'&&dotReady(u,'T25'))add(1,'T25');
 if(normal){
  if(u.dotBrace)add(1,null,u,Infinity,true,()=>u.dotBrace=false);
  if(type==='physical'&&dotReady(u,'D01'))add(1,'D01');
  if(type==='physical'&&dotLive(source)&&Math.abs(source.k-u.k)>=2){
   if(dotReady(u,'E02',1,false)&&v31Free(u,u.k-dotDir(u)))add(2,'E02',u,1,false,()=>{dotStep(u,-dotDir(u));u.dotRetreated=true});
   if(u.dotMist>=g.round)add(2,null,u,Infinity,true,()=>delete u.dotMist);
  }
  if(type==='physical'){
   const ward=dotAllies(u).find(a=>dotAdjacent(a,u)&&dotReady(a,'G09',2));if(ward)add(2,'G09',ward,2);
  }
 }
 if(u.dotArmor?.until>=g.round&&(u.dotArmor.physical?type==='physical'&&(!u.dotArmor.normalOnly||normal):normal))add(1,null,u,Infinity,true,()=>delete u.dotArmor);
 const best=reduction.sort((a,b)=>b.value-a.value)[0];
 let pierce=normal&&dotLive(source)?(source.dotPierce||0):0;if(normal&&u.dotArmorBreak>=g.round){pierce++;delete u.dotArmorBreak}if(u.dotNoArmor>=g.round){pierce+=9;delete u.dotNoArmor}
 if(best){
  const value=Math.max(0,best.value-pierce);
  if(value>0){if(best.k)dotUse(best.who,best.k,best.limit,best.once);best.consume?.();n=Math.max(0,n-value)}
 }
 if(normal&&type==='physical'&&n&&dotLive(source)){
  const guard=dotAllies(u).find(a=>a.k===u.k+dotDir(u)&&dotReady(a,'H02'));
  if(guard&&dotUse(guard,'H02')){n--;dotExtra(source,guard,1)}
 }
 return n
}
function dotOnHurt(u,oldHP,ctx){
 if(!dotLive(u)||u.h>=oldHP||ctx.rescued)return;
 if(ctx.kind==='normal')v31Growth(u,'Y02');
 for(const a of dotAllies(u)){
  if(u.h*2<u.full&&dotUse(a,'T19'))dotHeal(a,u,1);
  if(tribes[u.i]===4&&dotUse(a,'D05'))dotBuff(a,1);
 }
}
function dotCounter(u,ctx){
 const a=ctx.source;if(ctx.kind==='normal'&&dotLive(u)&&dotLive(a)&&dotInRange(u,a)&&dotUse(u,'T01'))dotExtra(u,a,1)
}
function dotSurvive(u){
 if(u.summon||u.dotRescued||u.lastUsed||u.reborn)return false;
 if(dotUse(u,'U01',1,false)){u.h=Math.max(1,Math.ceil(u.full/3));u.dotRescued=true;u.root=u.frozen=u.iced=0;clearBurn(u);delete u.dotBuff;delete u.dotMark;delete u.dotArmor;delete u.spellWeakens;delete u.dotHealBlock;delete u.dotBrace;delete u.dotMist;delete u.dotWeakAttack;delete u.dotArmorBreak;delete u.dotNoArmor;delete u.dotShieldPenalty;delete u.dotHeavyStep;u.dotBleed=u.dotFire=u.dotSlow=u.spellMoveNext=u.spellRangeNext=0;return true}
 if(dotUse(u,'H05',1,false)){u.h=1;u.dotRescued=true;return true}
 g.dotRescues??=[false,false];
 const rescuer=dotAllies(u).find(a=>dotReady(a,'A06',1,false));
 if(rescuer&&!g.dotRescues[u.e]&&dotUse(rescuer,'A06',1,false)){u.h=1;u.dotRescued=true;g.dotRescues[u.e]=true;return true}
 return false;
}
function dotDeath(u){
 v31Death(u);
 const enemy=dotNear(u,dotFoes(u))[0];if(!enemy||u.summon||g.v31DeathChain)return;
 g.v31DeathChain=true;try{if(dotUse(u,'U04',1,false))dotExtra(u,enemy,2,'magic');if(dotLive(enemy)&&dotUse(u,'M06',1,false)&&dotExtra(u,enemy,2,'magic')>0)dotHeroHeal(u,1)}finally{g.v31DeathChain=false}
}
function dotRoundEnd(u,spellFire=false){
 if(!dotLive(u))return;
 if(u.dotBleed>0){u.dotBleed--;hurt(u,1,{kind:'extra',type:'true'})}
 if(!dotLive(u))return;
 if(u.dotFire>0){u.dotFire--;if(!spellFire&&!dotHas(u,'F03'))hurt(u,1,{kind:'extra',type:'magic'});u.burn=Math.max(u.burn||0,u.dotFire)}
 for(const k of ['dotBuff','dotArmor','dotMark','dotWeakAttack'])if(u[k]?.until<=g.round)delete u[k];
 if(u.dotHealBlock<g.round)delete u.dotHealBlock;
 for(const k of ['dotMist','dotShieldPenalty','dotArmorBreak','dotNoArmor','dotHeavyStep'])if(u[k]<=g.round)delete u[k];
}

// V3.1 combat extension. All effects share the existing turn lifecycle, once-per-round
// counters, explicit damage contexts, and side-scoped bond caps.
function v31Race(u,r){return dotLive(u)&&!u.summon&&tribes[u.i]===r}
function v31RaceAll(u,r,same=false){return dotAllies(u,same).filter(v=>v31Race(v,r))}
function v31Count(u,r){return g.units.filter(v=>v.e===u.e&&v31Race(v,r))}
function v31SideReady(u,k,limit=Infinity){
 const x=g.v31Side?.[u.e]?.[k];return !x||x.round!==g.round&&x.n<limit
}
function v31SideUse(u,k,limit=Infinity){
 if(!v31SideReady(u,k,limit)||!dotUse(u,k))return false;
 g.v31Side??=[{},{}];const x=g.v31Side[u.e][k]||{n:0};g.v31Side[u.e][k]={round:g.round,n:x.n+1};return true
}
function v31Bond(u,k,r,limit=Infinity,preCount=0){
 const eligible=v31Count(u,r);if(Math.max(eligible.length,preCount)<3)return false;
 if(new Set(eligible.map(v=>v.i)).size<2&&!(k==='Y07'&&preCount>eligible.length&&u.v31DeathNameDistinct))return false;
 if(k==='Y05'&&new Set(eligible.map(v=>lane(v.k))).size<2)return false;
 return v31SideUse(u,k,limit)
}
function v31Growth(u,k){if((u.dotGrowth||0)>=2||!dotUse(u,k,2))return false;u.dotGrowth=(u.dotGrowth||0)+1;u.a++;return true}
function v31Valid(u,k){return k>=0&&k<27&&row(k)&&!at(k)}
function v31Free(u,k){return v31Valid(u,k)&&lane(k)===lane(u.k)}
function v31Move(u,k){
 if(!v31Valid(u,k))return false;
 u.k=k;v31Ember(u);return true
}
function v31Ember(u){
 if(!dotLive(u)||!g.v31Embers)return;
 const idx=g.v31Embers.findIndex(x=>x.k===u.k&&x.e!==u.e&&x.until>=g.round);
 if(idx>=0){const x=g.v31Embers.splice(idx,1)[0];dotExtra(x.source,u,1,'magic')}
}
function v31Push(u,dir=-dotDir(u)){
 if(!dotLive(u)||u.ice||dotUse(u,'T20',1,false))return false;
 if(u.dotBracePush===g.round){delete u.dotBracePush;return false}
 const k=u.k+dir;return v31Free(u,k)&&v31Move(u,k)
}
function v31Shield(u,n,cap=6){
 if(!dotLive(u)||n<=0)return;
 n=Math.min(n,Math.max(0,cap-u.s));if(n<=0)return;
 if(u.dotShieldPenalty>=g.round){delete u.dotShieldPenalty;n=Math.max(0,n-1)}
 u.s+=n
}
function v31Burn(u,turns=1){
 if(!dotLive(u))return false;if(dotHas(u,'F03')){dotUse(u,'F03');return false}
 u.dotFire=Math.max(u.dotFire||0,turns);u.burn=Math.max(u.burn||0,turns);return true
}
function v31Burning(u){return !!(u.dotFire||u.burn||u.spellBurnTurns||u.scorch)}
function v31Cleanse(u){if(u.root){u.root=0;return true}if(!u.ice&&!u.iced&&u.frozen){u.frozen=0;return true}if(v31Burning(u)){clearBurn(u);return true}return false}
function v31RawHeal(u,n){const old=u.h;heal(u,n);return Math.max(0,u.h-old)}
function v31NextEnemy(u){const v=dotNear(u,dotFoes(u).filter(v=>(v.k-u.k)*dotDir(u)>0))[0];return v&&dotInRange(u,v)&&dotCanStrike(u,v)?v:null}
function v31Afford(i,e=0){
 const d=g?.v31Discount?.[e];return stats[i]?.[0]-(troop(i)&&stats[i][0]>=2&&d?.[g.round]?1:0)
}
function v31Spend(i,e=0){const n=v31Afford(i,e);if(n<stats[i][0])delete g.v31Discount[e][g.round];return n}
function v31Discount(u,k){
 const e=u.e;g.v31Discount??=[{},{}];g.v31DiscountCount??=[0,0];const next=g.round+1;
 if(g.v31DiscountCount[e]>=2||g.v31Discount[e]?.[next]||!dotUse(u,k,k==='T22'?1:Infinity,false))return false;
 g.v31Discount[e][next]=true;g.v31DiscountCount[e]++;return true
}
function v31Draw(u){
 if(u.e){if(g.enemyPile?.length&&g.enemyHand?.length<8&&dotUse(u,'T09',1,false))drawEnemyCards(1)}
 else if(g.pile?.length&&g.hand.length<HAND_LIMIT&&dotUse(u,'T09',1,false))drawCards(1)
}
function v31PaidBlood(u){
 for(const holder of [u,...v31RaceAll(u,6,true)]){
  const v=dotWeak(v31RaceAll(u,6,true))[0];
  if(v&&v31Bond(holder,'Y10',6)){dotBuff(v,1);return}
 }
}
function v31Deploy(u){
 if(!dotUnit(u)||u.summon)return;
 const f=at(u.k+dotDir(u));if(f&&f.e===u.e&&dotAdjacent(u,f)&&f.h*2<f.full&&dotUse(u,'X01',1,false)){const k=u.k;u.k=f.k;f.k=k}
 const elf=dotFront(u,v31RaceAll(u,1,true))[0];
 if(elf&&dotUse(u,'X06',1,false)){elf.spellMoveNext=Math.max(elf.spellMoveNext||0,1);elf.spellRangeNext=Math.max(elf.spellRangeNext||0,1)}
 v31Draw(u);
 const spear=dotFront(u,dotFoes(u).filter(v=>Math.abs(v.k-u.k)<=2)).sort((a,b)=>Math.abs(a.k-u.k)-Math.abs(b.k-u.k))[0];
 if(spear&&dotUse(u,'T23',1,false))dotExtra(u,spear,1);
 const orcs=dotFront(u,v31RaceAll(u,2,true)).slice(0,2);if(orcs.length&&dotUse(u,'O05',1,false))orcs.forEach(v=>{v.root=0;dotBuff(v,1)});
 const angel=dotWeak(dotAllies(u,false).filter(v=>Math.abs(v.k-u.k)===9))[0];if(angel&&dotUse(u,'X23',1,false)&&!v31Cleanse(angel))dotHeal(u,angel,1);
 if(v31RaceAll(u,4,true).length)v31Discount(u,'X15');
}
function v31ActionStart(u){
 u.dotNoAttack=false;u.dotActionCost=0;u.dotActualSteps=0;u.dotDamageRound=0;u.dotRetreated=false;u.dotStationary=false;
 if(!dotLive(u)||u.ice||u.iced||u.frozen)return;
 const w=dotWeak(dotAllies(u).filter(v=>v.h*2<v.full))[0];if(w&&u.h>2&&dotUse(u,'X19')){u.h--;v31RawHeal(w,2);v31PaidBlood(u)}
 if(u.root)return;
 const dir=dotDir(u),front=at(u.k+dir),available=Math.max(0,effectiveMove(u)-(u.dotHeavyStep>=g.round&&!u.dotSlow?1:0));
 if(available>=2&&dotHas(u,'B08')&&front&&front.e!==u.e&&dotAdjacent(u,front)&&!front.ice&&!front.boss&&v31Free(u,u.k+dir*2)&&dotReady(u,'Y03',1,false)&&v31SideReady(u,'Y03')){
  if(v31SideUse(u,'Y03')){v31Move(u,u.k+dir*2);u.dotNoAttack=true;u.dotStationary=true;return}
 }
 if(dotReady(u,'Y01',1,false)&&v31SideReady(u,'Y01')&&available>0){
  const route=[];for(let k=u.k+dir;k>=0&&k<27&&lane(k)===lane(u.k);k+=dir){if(!v31Valid(u,k)){route.length=0;break}route.push(k)}
  if(route.length&&v31SideUse(u,'Y01')){for(const k of route){if(!dotLive(u))break;v31Move(u,k);if((g.i===25||g.i>=40&&g.i%10===5)&&k%9===4)hurt(u,1,{kind:'extra',type:'physical'})}u.dotNoAttack=true;u.dotStationary=true;return}
 }
 if(front&&front.e===u.e&&dotAdjacent(u,front)&&available>=1&&dotReady(u,'X04',2)){
  const k=[9+u.k%9,u.k%9,18+u.k%9].find(k=>Math.abs(k-u.k)===9&&v31Valid(u,k));
  if(k!==undefined&&dotUse(u,'X04',2)){v31Move(u,k);u.dotActionCost=1}
 }
 const nearest=v31NextEnemy(u);if(nearest&&dotUse(u,'X13',2)){u.dotStationary=true;u.dotBracePush=g.round;u.dotBraceAttack=g.round}
}
function v31AfterMove(u,steps){
 u.dotActualSteps=steps;u.dotMovedRound=steps?g.round:u.dotMovedRound;
 if(steps>=2&&u.h*2<u.full&&!u.root&&v31Free(u,u.k-dotDir(u))&&dotUse(u,'X17',2)){v31Move(u,u.k-dotDir(u));v31RawHeal(u,1);u.dotRetreated=true}
}
function v31BeforeAttack(u,v,n,steps,dist){
 const boost=(k,cond,delta,limit=Infinity)=>{if(cond&&dotUse(u,k,limit))n+=delta};
 boost('B02',v?.dotMovedRound===g.round&&(v.dotActualSteps||0)>=2,1);
 boost('M04',u.h*2<=u.full,2);
 if(u.dotBraceAttack===g.round){n++;delete u.dotBraceAttack}
 if(v&&dist>=3&&!(u.dotUsed?.E01?.round===g.round||u.dotUsed?.T13?.round===g.round)&&dotHas(u,'Y05')&&v31Bond(u,'Y05',1))n++;
 if(u.dotWeakAttack?.until>=g.round){n=Math.max(0,n-u.dotWeakAttack.n);delete u.dotWeakAttack}
 u.dotPierce=0;
 if(v&&dist>=2&&dotUse(u,'B10'))u.dotPierce=1;
 if(dotUse(u,'G10',1,false)){u.dotPierce=2;n+=2}
 if(v?.s&&u.h*2<=u.full&&dotUse(u,'X08')){if(u.dotUsed?.B06?.round!==g.round){const before=v.s;v.s=Math.max(0,v.s-2);if(v.e&&before&&!v.s)inc('shields')}if(v.s)n++}
 u.dotBloodRefund=false;
 if(u.h>1&&dotUse(u,'M01')){u.h--;n+=2;v31PaidBlood(u)}
 else if(v&&u.h>1&&v.h/v.full>u.h/u.full&&dotUse(u,'X21')){u.h--;n++;u.dotBloodRefund=true;v31PaidBlood(u)}
 return n
}
function v31OnHit(u,v,dist,before,targetK,impact){
 if(!dotLive(u)||!v)return;const alive=dotLive(v),directKill=impact?impact.died:!alive,loss=impact?impact.hpLoss:Math.max(0,before-(alive?v.h:0)),dir=dotDir(u),k=targetK;
 if(loss>0)u.dotDamageRound=g.round;
 if(impact?.shieldLoss>0)u.dotDamageRound=g.round;
 const rear=at(k+dir),behind=rear&&rear.e!==u.e&&lane(rear.k)===lane(k)?rear:null;
 const flanks=dotWeak(dotFoes(u,false).filter(x=>Math.abs(x.k-k)===9));
 if(behind&&dotUse(u,'T03'))dotExtra(u,behind,1);
 if(behind&&dotLive(behind)&&dotUse(u,'F02'))dotExtra(u,behind,1,'magic');
 if(loss>0&&behind&&dotLive(behind)&&dotUse(u,'G02',3))dotExtra(u,behind,2);
 if(flanks.length&&dotUse(u,'F06',2))flanks.forEach(x=>dotExtra(u,x,2,'magic'));
 if(alive&&dotLive(v)){
  if(dotUse(u,'T21'))v.dotArmorBreak=g.round+1;
  if(dotUse(u,'T24')){if(v.dotBuff)delete v.dotBuff;else if(v.spellMoveNext)v.spellMoveNext=0;else if(v.dotArmor)delete v.dotArmor;else if(v.dotBrace)v.dotBrace=false}
  if(dotUse(u,'D06',2)){v.dotNoArmor=g.round+1;flanks.forEach(x=>dotExtra(u,x,1,'magic'))}
  if(v31Burning(v)&&u.dotBurnBefore&&dotUse(u,'X16')){dotExtra(u,v,1,'magic');if(dotLive(v)){if(v.spellBurnTurns>0)v.spellBurnTurns=Math.min(3,v.spellBurnTurns+1);else v31Burn(v,Math.min(3,(v.dotFire||0)+1))}}
  if(loss>0){
   if(dotUse(u,'T07'))v.dotSlow=Math.max(v.dotSlow||0,1);
   if(dotUse(u,'T18',2))spellControl(v,'root',1);
   if(v.a>(v.dotBaseAttack??v.a)&&dotUse(u,'T12')){v.a--}
   if(dotUse(u,'U03'))v.dotWeakAttack={n:1,until:g.round+1};
   if(dotUse(u,'X07'))v.dotHeavyStep=g.round+1;
   if(dotUse(u,'X20'))v.dotShieldPenalty=g.round+1;
   if(dotReady(u,'X11',2)&&!v.ice&&v31Free(v,v.k-dir)&&v.k-dir!==u.k&&dotUse(u,'X11',2))v31Push(v,-dir);
   if(u.dotSteps>=2&&dotUse(u,'G04',2)){dotExtra(u,v,1);if(dotLive(v))v31Push(v)}
  }
  if(dotLive(v)&&dotUse(u,'T08',2))dotExtra(u,v,Math.max(1,Math.ceil((u.dotLastAmount||effectiveAttack(u))/2)));
 }
 const spread=flanks.find(x=>dotLive(x)&&!dotHas(x,'F03')&&!v31Burning(x));if(u.dotBurnBefore&&spread&&dotHas(u,'Y09')&&v31Bond(u,'Y09',5))v31Burn(spread,1);
 if(loss>0&&u.dotBloodRefund){v31RawHeal(u,1);u.dotBloodRefund=false}
 if(directKill){
  const w=dotWeak(dotAllies(u).filter(v=>v.h<v.full))[0];if(w&&dotUse(u,'H04'))dotHeal(u,w,2);
  if(dotUse(u,'O02')){dotHeal(u,u,1);if(!u.dotKillMoved&&v31Free(u,u.k+dir)){v31Move(u,u.k+dir);u.dotKillMoved=true}}
  const next=v31NextEnemy(u);if(next&&dotUse(u,'G03',2))dotExtra(u,next,2);
  if(!u.dotKillMoved){const orc=dotWeak(v31RaceAll(u,2).filter(v=>Math.abs(v.k-u.k)===9&&v31Free(v,v.k+dir)&&!v.root&&!v.frozen))[0];if(orc&&dotUse(u,'X09',2)){v31Move(orc,orc.k+dir);u.dotKillMoved=true}}
  if(!u.dotKillMoved&&tribes[u.i]===2){for(const holder of [u,...v31RaceAll(u,2,true)]){const orc=dotNear(u,v31RaceAll(u,2,true).filter(v=>(v.k-u.k)*dir>0&&!v.root&&!v.frozen&&v31Free(v,v.k+dir)))[0];if(orc&&dotHas(holder,'Y06')&&v31Bond(holder,'Y06',2)){v31Move(orc,orc.k+dir);v31RawHeal(orc,1);u.dotKillMoved=true;break}}}
  if(dotUse(u,'X18',2)){g.v31Embers??=[];g.v31Embers=g.v31Embers.filter(x=>x.k!==k);while(g.v31Embers.filter(x=>x.e===u.e).length>=2)g.v31Embers.splice(g.v31Embers.findIndex(x=>x.e===u.e),1);g.v31Embers.push({k,e:u.e,until:g.round+1,source:u})}
  if(dotReady(u,'T22',1,false)){if(g.v31DeploySide===u.e&&((u.e?g.enemyMana:g.mana)<max())&&dotUse(u,'T22',1,false)){if(u.e)g.enemyMana++;else g.mana++}else v31Discount(u,'T22')}
 }
}
function v31Support(u,v){
 if(!dotLive(v))return;
 for(const a of dotAllies(u)){
  if(!dotLive(v))break;
  if(a.dotAttackRound!==g.round&&Math.abs(a.k-u.k)<=2&&v31InFrontReach(a,v)&&a.dotSupportRound!==g.round&&dotUse(a,'X02')){a.dotSupportRound=g.round;dotExtra(a,v,1)}
  if(tribes[u.i]===5&&dotLive(v)&&!v31Burning(v)&&dotUse(a,'F05'))v31Burn(v)
 }
}
function v31InFrontReach(u,v){return dotInRange(u,v)&&(v.k-u.k)*dotDir(u)>0&&dotCanStrike(u,v)}
function v31AfterAction(u){
 if(!dotLive(u))return;const allies=dotAllies(u),all=dotAllies(u,false),weak=dotWeak(allies.filter(v=>v.h<v.full))[0];
 if(u.h<u.full&&allies.some(v=>dotAdjacent(u,v))&&dotUse(u,'T06'))dotHeal(u,u,1);
 const afflicted=dotNear(u,allies.filter(v=>v.root||v.frozen||v31Burning(v)))[0];if(afflicted&&dotUse(u,'A02'))v31Cleanse(afflicted);
 const wounded=dotWeak(all.filter(v=>v.h<v.full));if(wounded.length&&dotUse(u,'G05',2))wounded.slice(0,2).forEach(v=>dotHeal(u,v,2));
 const global=dotWeak(all.filter(v=>v.h<v.full||v.root||v.frozen))[0];if(global&&dotUse(u,'G12',2)){dotHeal(u,global,2);if(global.root)global.root=0;else if(!global.ice&&!global.iced)global.frozen=0}
 const dwarf=dotWeak(v31RaceAll(u,4,true))[0];if(dwarf&&dwarf.s<2&&dotUse(u,'X14'))v31Shield(dwarf,2-dwarf.s);
 const human=dotFront(u,v31RaceAll(u,0,true).filter(v=>Math.abs(v.k-u.k)<=2))[0];if(human&&u.dotDamageRound!==g.round&&dotUse(u,'X03',2))dotBuff(human,2);
 if((u.dotRetreated||u.dotAttackRound!==g.round)&&!dotFoes(u,false).some(v=>dotAdjacent(u,v)||Math.abs(v.k-u.k)===9)&&dotUse(u,'X05',2))u.dotMist=g.round+1;
 const humans=dotFront(u,v31RaceAll(u,0,true)).slice(0,2);if(humans.length&&dotHas(u,'Y04')&&v31Bond(u,'Y04',0))humans.forEach(v=>dotBuff(v,1));
 const frontDwarf=dotFront(u,v31RaceAll(u,4,true))[0];if(frontDwarf&&dotHas(u,'Y08')&&v31Bond(u,'Y08',4))dotArmor(frontDwarf,g.round+1,true,true);
 const angel=dotWeak(v31RaceAll(u,7,true).filter(v=>v.h*2<=v.full))[0];if(angel&&dotHas(u,'Y11')&&v31Bond(u,'Y11',7)){v31RawHeal(angel,1);if(v31Burning(angel))clearBurn(angel);else angel.dotBleed=0}
 if(u.h*4<=u.full)for(const v of allies){if(dotUse(v,'X22',2)){v31RawHeal(u,2);break}}
}
function v31Death(u){
 if(u.summon)return;
 const e=u.e,all=dotAllies(u,false),laneAll=dotAllies(u),enemy=dotNear(u,dotFoes(u).filter(v=>Math.abs(v.k-u.k)<=2))[0];
 if(enemy&&dotUse(u,'X10',1,false)&&!g.v31DeathChain){g.v31DeathChain=true;try{dotExtra(u,enemy,1,'magic');v31Burn(enemy,1)}finally{g.v31DeathChain=false}}
 if(dotUse(u,'A05',1,false))dotHeroHeal(u,2);
 for(const a of all){
  if(tribes[u.i]===3)v31Growth(a,'U05');
  if(tribes[u.i]===6&&dotUse(a,'M05'))dotBuff(a,2);
 }
 for(const a of laneAll){
  if(dotUse(a,'X12',2)){dotBuff(a,1);v31RawHeal(a,1)}
  if(tribes[u.i]===3&&tribes[a.i]===3&&dotHas(a,'Y07')){
   a.v31DeathNameDistinct=new Set([...v31Count(a,3).map(v=>v.i),u.i]).size>=2;
   const candidates=dotWeak(v31RaceAll(a,3,true).filter(v=>v.h<v.full)),w=candidates[0]||(a.h<a.full?a:null);
   if(w&&v31Bond(a,'Y07',3,2,v31Count(a,3).length+1))v31RawHeal(w,2);delete a.v31DeathNameDistinct
  }
  if(a.k+dotDir(a)===u.k&&!a.root&&!a.frozen&&v31Valid(a,u.k)&&dotUse(a,'X24',2)){v31Move(a,u.k);v31Shield(a,1)}
 }
 g.v31Skeletons??=[0,0];
 if(g.v31Skeletons[e]<2&&v31Valid(u,u.k)&&dotUse(u,'U06',1,false)){
  g.v31Skeletons[e]++;g.units.push({i:46,k:u.k,e,a:1,h:2,full:2,m:1,r:1,q:0,s:0,first:false,dot:true,summon:true,dotBaseAttack:1})
 }
}

dotSync();

// Race-bond status uses the same eligibility checks and side limits as combat.
function v31BondStatus(r,side=0){
 const members=(g?.units||[]).filter(v=>v.e===side&&v31Race(v,r)),key='Y'+String(r+4).padStart(2,'0')
 const distinct=new Set(members.map(v=>v.i)).size,lanes=new Set(members.map(v=>lane(v.k))).size
 const holder=members.some(v=>dotHas(v,key)),qualified=members.length>=3&&distinct>=2&&holder&&(r!==1||lanes>=2)
 const record=g?.v31Side?.[side]?.[key],spent=!!record&&(record.round===g.round||r===3&&record.n>=2)
 return {r,side,key,members,distinct,lanes,holder,qualified,spent,ready:qualified&&!spent}
}
function v31BondLabel(i,u){
 if(!dotCard(i)||!g||!Array.isArray(g.units))return '';
 const {r,side,members,qualified}=v31BondStatus(tribes[i],u?.e??0)
 const label=t('Race bond','種族羈絆')+'('+members.length+'/3)'
 return '<button type="button" class="bondCount'+(qualified?' bondReady':'')+'" onclick="viewRaceBond('+r+','+side+')" title="'+t('View race bond conditions and effect','查看種族羈絆條件與效果')+'">'+label+'</button>'
}
function viewRaceBond(r,side=0){
 if(!Number.isInteger(r)||r<0||r>=races.length||![0,1].includes(side)||!g||lock)return
 const status=v31BondStatus(r,side),{key,members,distinct,holder,lanes,qualified,spent}=status
 const ids=roster.filter(i=>troop(i)&&tribes[i]===r&&dotCards[i]?.skills.includes(key)),race=tr(races[r]),data=dotData(key)
 const line=(label,ok,value)=>'<li><span class="bondConditionMark '+(ok?'met':'pending')+'" aria-hidden="true">'+(ok?'✓':'◇')+'</span><span>'+label+'</span><b>'+value+'</b></li>'
 const condition=line(t('Living troops of this race','場上存活同族士兵'),members.length>=3,members.length+'/3')+line(t('Different card names','不同卡名'),distinct>=2,distinct+'/2')+line(t('Unlocked bond skill holder','已解鎖羈絆技能的持有者'),holder,holder?t('Present','在場'):t('Missing','未在場'))+(r===1?line(t('Occupy different lanes','分布於不同路線'),lanes>=2,lanes+'/2'):'')
 const owners=ids.map(i=>{const q=dotCards[i].skills.indexOf(key);return '<div class="bondOwner"><div class="bondOwnerArt q'+q+'">'+img(i)+'</div><div><strong>'+N(i)+'</strong><small class="q'+q+'">'+t('Unlock: ','解鎖品質：')+tr(ranks[q])+'</small></div></div>'}).join('')
 const state=qualified?(spent?(r===3&&(g.v31Side?.[side]?.[key]?.n||0)>=2?t('Battle limit reached','本場次數已用完'):t('Triggered this round','本輪已觸發')):t('Conditions met','條件已達成')):t('Conditions not met','條件未達成')
 modal('<section class="raceBondModal" role="dialog" aria-modal="true" aria-label="'+race+' '+t('Race bond','種族羈絆')+'"><header class="raceBondHeader">'+lineageCrest(ids[0])+'<div><small>'+t('Race bond','種族羈絆')+' · '+t(side?'Enemy':'Allies',side?'敵方':'我方')+'</small><h2>'+race+' · '+tr(data[0])+'</h2></div>'+btn(t('Close','關閉')+' ×','closeBox()','roundel')+'</header><div class="raceBondState'+(qualified?' achieved':'')+'"><span>'+state+'</span><strong>'+members.length+' / 3</strong></div><div class="raceBondColumns"><section><h3>'+t('Requirements','發動條件')+'</h3><ul class="bondConditions">'+condition+'</ul></section><section><h3>'+t('Bond effect','羈絆效果')+'</h3><p>'+tr(data[1])+'</p></section></div><h3>'+t('Cards that unlock this bond','羈絆技能持有者')+'</h3><div class="bondOwners">'+owners+'</div></section>')
}

// A gallery reference, independent from the player's inventory or current battle.
function showRaceBondCodex(){
 const cards=races.map((label,r)=>{
  const key='Y'+String(r+4).padStart(2,'0'),data=dotData(key),ids=roster.filter(i=>troop(i)&&tribes[i]===r&&dotCards[i]?.skills.includes(key))
  const req=[t('3 living troops of the same side and race','同方場上至少3位存活同族士兵'),t('At least 2 different card names','至少2種不同卡名'),t('An unlocked bond skill holder on the board','場上有已解鎖該羈絆技能的持有者')]
  if(r===1)req.push(t('Spread across at least 2 lanes','分布至少2條路線'))
  return '<article class="bondReferenceCard"><header>'+lineageCrest(ids[0])+'<div><small>'+tr(label)+'</small><h3>'+tr(data[0])+'</h3></div></header><h4>'+t('Requirements','發動條件')+'</h4><ul>'+req.map(x=>'<li>'+x+'</li>').join('')+'</ul><h4>'+t('Effect','羈絆效果')+'</h4><p>'+tr(data[1])+'</p><div class="bondReferenceHolders"><h4>'+t('Skill holders','技能持有者')+'</h4>'+ids.map(i=>{const q=dotCards[i].skills.indexOf(key);return '<div class="bondReferenceOwner q'+q+'">'+img(i)+'<span>'+N(i)+'<small>'+tr(ranks[q])+'</small></span></div>'}).join('')+'</div></article>'
 }).join('')
 modal('<section class="raceBondReference" role="dialog" aria-modal="true" aria-label="'+t('Race bonds','種族羈絆')+'"><header class="raceBondReferenceHeader"><div><small>'+t('Card Codex','卡牌圖鑑')+'</small><h2>'+t('Race bonds','種族羈絆')+'</h2></div>'+btn(t('Close','關閉')+' ×','closeBox()','roundel')+'</header><div class="bondReferenceGrid">'+cards+'</div></section>')
}
