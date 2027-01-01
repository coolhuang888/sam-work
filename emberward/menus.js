const icons=[
'M12 2l9 4v6q-2 7-9 10Q5 19 3 12V6z M12 6v11m-4-8h8',
'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17m6-14v17',
'M7 3h13v17H7z M4 6H2v16h13 M13.5 7l3 4-3 4-3-4z',
'M12 2l2 3 4-1 2 3-1 4 3 2-2 4-4 1-2 4h-4l-2-4-4-1-2-4 3-2-1-4 2-3 4 1z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
'M12 2q2.5 7.5 10 10-7.5 2.5-10 10Q9.5 14.5 2 12 9.5 9.5 12 2z M12 7v10m-5-5h10',
'M12 5C8 2 4 3 2 4v14c4-1 7 0 10 2 3-2 6-3 10-2V4c-2-1-6-2-10 1z M12 5v15 M5 7l4 1 M5 11l4 1 M15 8l4-1 M15 12l4-1']
const icon=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5"><path d="'+icons[i]+'"/></svg>'
function embellish(){
 let buttons=document.querySelectorAll('#main button')
 buttons.forEach((b,i)=>b.innerHTML=icon([1,2,4,0,5,3][i])+'<span>'+b.innerHTML+'</span>')
 document.querySelector('.brand').insertAdjacentHTML('afterbegin','<svg class="crest" viewBox="0 0 240 60"><g stroke="#d5aa54" fill="none"><path d="M8 36Q73 42 105 28L120 56 135 28Q167 42 232 36M48 29Q80 43 105 23L120 50 135 23Q160 43 192 29M87 33L120 4 153 33"/><path fill="#ffce68" d="M120 43Q103 38 118 18Q118 26 122 26L124 13Q139 37 120 43"/></g></svg>')
}
let filterMode=0,focusID=0,editing=null
const defaultPoolOrder=1 // rank, highest first
const pool={quality:0,order:defaultPoolOrder,race:0,query:'',page:0}
const poolPageSize=typeof emberLite==='function'&&emberLite()?48:120
const deckSum=a=>a.reduce((n,v)=>n+v,0)
function book(){
 if(!editing||editing.profile!==p||!document.querySelector('.workbench')){
  pool.order=defaultPoolOrder;pool.page=0
  const slot=p.slot??0
  editing={profile:p,slot,base:p.deck.slice(),cards:p.deck.slice(),rankBase:copy(p.deckRanks),rankCards:copy(p.deckRanks)}
 }
 return editing
}
function changed(){return editing.cards.some((v,i)=>editing.base[i]!==v)||JSON.stringify(editing.rankBase)!==JSON.stringify(editing.rankCards)}
function navigateDeck(fn){
 if(!changed())return fn()
 modal('<section class="draftSeal" role="dialog" aria-modal="true" aria-labelledby="draftTitle"><div class="draftSigil">'+icon(2)+'</div><h2 id="draftTitle">'+t('Discard changes?','放棄本次編輯？')+'</h2><div class="draftRule" aria-hidden="true"><i></i></div><p>'+t('Your saved deck will remain unchanged.','已儲存的牌組會保留。')+'</p><div class="draftActions">'+btn(t('Keep editing','繼續編輯'),'closeBox()','gold')+btn(t('Discard','放棄'),'discardDraft()','discardChoice')+'</div></section>')
 window.discardDraft=()=>{closeBox();editing.cards=editing.base.slice();editing.rankCards=copy(editing.rankBase);fn()}
}
function switchDeck(k){
 if(k===editing.slot)return
 navigateDeck(()=>{
  const base=(k===(p.slot??0)?p.deck:p.builds?.[k]??p.deck).slice()
  const r=copy((k===(p.slot??0)?p.deckRanks:p.buildRanks?.[k])??p.deckRanks);editing={profile:p,slot:k,base,cards:base.slice(),rankBase:copy(r),rankCards:r}
  deck()
 })
}
function validBuild(a,m=null){
 return a.length===p.deck.length&&deckSum(a)===30&&a.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=deckLimit(i)&&(!n||roster.includes(i)&&owned(i))&&(!m||n===range(6).reduce((sum,q)=>sum+rankCount(m,i,q),0)&&range(6).every(q=>rankCount(m,i,q)<=actualStock(i,q))))&&roster.reduce((n,i)=>n+(troop(i)?a[i]:0),0)>=18
}
// Recommend actual held copies, across ranks with a shared three-per-name cap.
function recommendedBuild(){
 const a=p.deck.map(()=>0),available=roster.filter(owned),units=available.filter(troop),spells=available.filter(spell)
 const targetUnits=Math.min(units.reduce((n,i)=>n+deckLimit(i),0),Math.max(21,30-spells.reduce((n,i)=>n+deckLimit(i),0)))
 const targetSpells=Math.min(spells.reduce((n,i)=>n+deckLimit(i),0),30-targetUnits)
 const cost=i=>stats[i][0]
 const score=i=>{let j=a[i],q=5;for(;q>0;q--){const n=actualStock(i,q);if(j<n)break;j-=n}return q*100+(7-cost(i))*3-a[i]*7}
 function fill(ids,n){
  for(let k=0;k<n;k++){
   const best=ids.filter(i=>a[i]<deckLimit(i)).sort((x,y)=>score(y)-score(x)||x-y)[0]
   if(best===undefined)break
   a[best]++
  }
 }
 const cheap=units.filter(i=>cost(i)<=2),cheapSpells=spells.filter(i=>cost(i)<=3)
 fill(cheap,Math.min(9,targetUnits))
 fill(units,targetUnits-deckSum(a))
 const before=deckSum(a)
 fill(cheapSpells,Math.min(3,targetSpells))
 fill(spells,targetSpells-(deckSum(a)-before))
 return a
}
function recommendDeck(){
 editing.cards=recommendedBuild();editing.rankCards=normalizeDeckRanks(editing.cards,null);uiCue('place');deck();$('lineup').scrollTop=0
}
function equip(){
 const {cards,slot,rankCards}=editing
 if(!validBuild(cards,rankCards))return
 p.builds??=[]
 p.buildRanks??=[];p.buildRanks[p.slot??0]=copy(p.deckRanks);p.builds[p.slot??0]=p.deck.slice()
 p.builds[slot]=cards.slice();p.deck=cards.slice();p.buildRanks[slot]=copy(rankCards);p.deckRanks=copy(rankCards);p.slot=slot
 editing.base=cards.slice();editing.rankBase=copy(rankCards);save();uiCue('place');deck()
}
function canAddRank(i,q,a=editing.cards,m=editing.rankCards){
 return Number.isInteger(q)&&q>=0&&q<6&&a[i]<3&&deckSum(a)<30&&rankCount(m,i,q)<actualStock(i,q)
}
function adjust(i,n,q=grade(i)){
 const a=editing.cards,m=editing.rankCards
 if(!roster.includes(i)||!Number.isInteger(q)||q<0||q>5||![1,-1].includes(n))return
 if(n===1&&!canAddRank(i,q,a,m)||n===-1&&!rankCount(m,i,q))return
 m[i][q]+=n;a[i]+=n;uiCue(n>0?'place':'select');deck(filterMode,i)
}
function filterSelect(k,label,items){
 return '<label class="filterField"><small>'+label+'</small><select aria-label="'+label+'" onchange="pool.'+k+'=+this.value;setPoolPage(0)">'+items.map((v,i)=>'<option value="'+i+'" '+(pool[k]===i?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
}
function poolGroups(a){
 const ids=roster.filter(i=>(!filterMode||[false,troop(i),spell(i),a[i]>0][filterMode])&&(!(filterMode===0||filterMode===1)||!pool.race||(troop(i)&&tribes[i]===pool.race-1))&&(cardDisplayName(i)+' '+names[i]).toLowerCase().includes(pool.query.trim().toLowerCase()))
 const groups=ids.flatMap(i=>owned(i)?ranks.flatMap((r,q)=>{const n=Math.max(0,Math.floor(Number(p.copies[i][q])||0));return n&&(!pool.quality||q===pool.quality-1)?[{i,q,n}]:[]}):pool.quality?[]:[{i,q:-1,n:1}])
 const by=[(a,b)=>Number(b.q>=0)-Number(a.q>=0),(a,b)=>Number(troop(b.i))-Number(troop(a.i))||b.q-a.q,(a,b)=>a.q-b.q,(a,b)=>stats[a.i][0]-stats[b.i][0],(a,b)=>stats[b.i][0]-stats[a.i][0],(a,b)=>(troop(b.i)?atk(b.i,b.q):0)-(troop(a.i)?atk(a.i,a.q):0),(a,b)=>N(a.i).localeCompare(N(b.i),p.zh?'zh-TW':'en')]
 return groups.filter(({i,q})=>filterMode!==3||rankCount(editing.rankCards,i,q)>0).sort(by[pool.order])
}
function setPoolPage(page){pool.page=page;refreshPool();$('pool').scrollTop=0}
function refreshPool(){
 const a=editing.cards,full=deckSum(a)>=30,groups=poolGroups(a)
 const count=groups.reduce((n,g)=>n+g.n,0),collected=groups.reduce((n,g)=>n+(g.q>=0?g.n:0),0)
 const pages=Math.max(1,Math.ceil(groups.length/poolPageSize));pool.page=Math.max(0,Math.min(pages-1,pool.page))
 const begin=pool.page*poolPageSize,end=begin+poolPageSize
 let html=''
 for(const {i,q,n} of groups.slice(begin,end)){
  const have=q>=0,rank=' q'+q+' ',selected=rankCount(editing.rankCards,i,q)
   html+='<div class="bundle '+rank+'" data-card="'+i+'" data-rank="'+q+'" data-stock="'+(have?n:0)+'">'+btn('<div class="art">'+img(i).replace('<img ','<img loading="lazy" ')+lineageCrest(i)+'</div><i>'+stats[i][0]+'</i><strong>'+N(i)+'</strong><span'+(troop(i)?' class="folioMetrics" style="display:block;white-space:normal;overflow:visible;text-overflow:clip"':'')+'>'+(troop(i)?compactStats(i,q):'✧ '+t('Spell','法術'))+'</span>'+(!have?'<em class="copyDeckBadge">◇</em>':''),'manage('+i+','+q+')','folio '+rank+(have?'':'reserve'))+
   (have?'<div class="copies">'+btn('−','adjust('+i+',-1,'+q+')','',!selected)+'<div class="copyStock" title="'+t('Each rank uses real copies; max three total by name','依品質實際持有張數編入，同名合計最多三張')+'"><small>'+tr(ranks[q])+'</small><b>'+t('Owned ','持有 ')+n+t(' cards',' 張')+'</b><b class="deckCopyCount">'+t('In deck ','編入 ')+selected+' / '+Math.min(n,3)+'</b></div>'+btn('+','adjust('+i+',1,'+q+')','',!canAddRank(i,q))+'</div>':'<small>'+t('Locked','未取得')+'</small>')+'</div>'
 }
 $('hits').textContent=t(collected+' cards',collected+' 張')+' · '+t(new Set(groups.map(g=>g.i)).size+' types',new Set(groups.map(g=>g.i)).size+' 種')
 $('pool').innerHTML=(html||'<p class="nothing">'+t('No matches. Try another filter.','查無卡牌，請調整篩選條件。')+'</p>')+(pages>1?'<div class="poolPager">'+btn('‹','setPoolPage('+(pool.page-1)+')','',!pool.page)+'<span>'+(pool.page+1)+' / '+pages+'</span>'+btn('›','setPoolPage('+(pool.page+1)+')','',pool.page>=pages-1)+'</div>':'')
}
function clearPool(){Object.assign(pool,{quality:0,order:defaultPoolOrder,race:0,query:'',page:0});deck(0);$('pool').scrollTop=0}
function deck(mode=filterMode,id=focusID){
 const prev=$('pool')?.scrollTop||0,scroll=$('lineup')?.scrollTop||0
 if(mode!==deck.last)pool.page=0
 const {cards:a,slot}=book(),count=deckSum(a),units=roster.reduce((n,i)=>n+(troop(i)?a[i]:0),0)
 const tabs=[t('All','全部'),t('Units','士兵'),t('Spells','法術'),t('In deck','已編入')]
 const order=[t('Owned first','持有優先'),t('Rank ↓','品質 ↓'),t('Rank ↑','品質 ↑'),t('Mana ↑','費用 ↑'),t('Mana ↓','費用 ↓'),t('Attack ↓','攻擊 ↓'),t('Name','名稱')]
 const showRace=mode===0||mode===1
 const active=(p.slot??0)===slot&&!changed()
 const curve=range(7).map(k=>{const n=roster.reduce((v,i)=>v+(stats[i][0]===k+1?a[i]:0),0);return '<div class="manaStep '+(n?'hasMana':'')+'" title="'+t('Mana ','法力 ')+(k+1)+' · '+n+'"><i>'+(k+1)+'</i><b>'+n+'</b></div>'}).join('')
 let rows=roster.flatMap(i=>range(6).flatMap(q=>rankCount(editing.rankCards,i,q)?[{i,q,n:rankCount(editing.rankCards,i,q)}]:[])).sort((x,y)=>Number(troop(y.i))-Number(troop(x.i))||y.q-x.q||stats[x.i][0]-stats[y.i][0]||x.i-y.i).map(({i,q,n})=>'<div class="deckrow '+rankClass(i,q)+'">'+btn('<div class="deckThumb">'+img(i)+'</div><b class="deckCost">'+stats[i][0]+'</b><span class="deckIdentity"><strong>'+N(i)+'</strong><small><i aria-hidden="true"></i>'+tr(ranks[q])+'</small></span>','manage('+i+','+q+')','peek')+'<div class="deckStepper" aria-label="'+N(i)+' · '+tr(ranks[q])+'">'+btn('−','adjust('+i+',-1,'+q+')')+'<strong aria-label="'+t('Copies in deck','編入張數')+'">'+n+'</strong>'+btn('+','adjust('+i+',1,'+q+')','',!canAddRank(i,q))+'</div></div>').join('')

 app.innerHTML='<div class="library workbench"><header>'+btn(t('‹ Home','‹ 首頁'),'navigateDeck(home)')+'<div>'+icon(2)+t('Deck Builder','牌組編輯')+'</div><b>◈ '+p.gold+'</b>'+btn(t('Forge','鍛造'),'navigateDeck(forge)')+'</header><div class="shelf"><div class="catalog"><nav>'+tabs.map((s,i)=>btn(s,'deck('+i+')',i===mode?'current':'')).join('')+'<b id="hits"></b></nav><div class="filters'+(showRace?'':' noRaceFilter')+'"><label class="filterField searchField"><small>'+t('Card name','卡牌名稱')+'</small><input id="query" maxlength="36" placeholder="'+t('Search','搜尋卡名')+'" oninput="pool.query=this.value;setPoolPage(0)"></label>'+filterSelect('quality',t('Rank','品質'),[t('All ranks','全部品質'),...ranks.map(tr)])+filterSelect('order',t('Sort','排序'),order)+(showRace?filterSelect('race',t('Race','種族'),[t('All races','全部種族'),...races.map(tr)]):'')+btn('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 9a8 8 0 1 1 1 8M5 3v6h6"/></svg><small>'+t('Reset','重設')+'</small>','clearPool()','resetFilters')+'</div><div id="pool" class="folios"></div></div><aside><div class="slots">'+range(3).map(i=>btn('<span>'+t('Deck ','牌組 ')+(i+1)+'</span><small>'+(i===(p.slot??0)?t('Equipped','出戰中'):i===slot?t('Editing','編輯中'):'&nbsp;')+'</small>','switchDeck('+i+')','deckSlot'+(i===slot?' selected':'')+(i===(p.slot??0)?' equipped':''))).join('')+'</div><div class="tally"><b>'+count+' / 30</b><span>'+units+' '+tabs[1]+' · '+(count-units)+' '+tabs[2]+'</span></div><div id="lineup">'+(rows||t('Add cards from the left','從左側選卡加入'))+'</div><div class="manaLedger"><div class="manaHeading"><span>'+t('Mana distribution','法力分布')+'</span></div><div class="manaSteps">'+curve+'</div></div><small class="ruleText">'+(units<18?t('At least 18 units','至少需要 18 張士兵'):count===30?t('Use owned copies · Max 3 per name','依實際持有張數編入，同名最多 3 張'):t('Add ','還需加入 ')+(30-count)+t(count===29?' card':' cards',' 張'))+'</small><div class="apply">'+btn(t('Recommend','一鍵推薦'),'recommendDeck()','gold deckRecommend')+btn(active?t('Equipped','出戰中'):t('Save & equip','儲存並出戰'),'equip()','gold',active||!validBuild(a,editing.rankCards))+'</div></aside></div></div>'
 $('query').value=pool.query;filterMode=mode;focusID=id;refreshPool()
 $('pool').scrollTop=mode===deck.last?prev:0;deck.last=mode;$('lineup').scrollTop=scroll
}
function adjustDetail(i,n,q=grade(i)){
 adjust(i,n,q);manage(i,q)
}
// Spell quality is previewable independently of actual ownership.
function spellRankSummary(i,q){
 const s=spellStats(i,q),labels={shield:'Shield/護盾',damage:'DMG/傷害',root:'Root/定身',bonusDamage:'Bonus DMG/額外傷害',push:'Push/擊退',collision:'Collision/撞傷',draw:'Draw/抽牌',heal:'Heal/治療',attack:'ATK/攻擊',frontAttack:'Front bonus/前排加攻',freeze:'Freeze/凍結',move:'Move/移動',nextMove:'Next move/下次移動',range:'Range/射程',nextRange:'Next range/下次射程',frontDamage:'Front DMG/前排傷害',weakHeal:'Weakest heal/額外治療',weaken:'ATK down/減攻',weakenTurns:'Turns/次數',heroHeal:'Hero HP/英雄回血'}
 const fields=Object.entries(s).filter(([key])=>!['burnDamage','burnTurns'].includes(key)).map(([key,value])=>tr(labels[key]||spellLabels[key])+' '+value)
 if(s.burnDamage)fields.push(t('Burn','燃燒')+' '+s.burnDamage+'×'+s.burnTurns)
 return fields.join(' · ')
}
function spellRankContent(i,ownedRank,selected,preview=false){
 const q=spellRank(selected)
 const choices=range(6).map(rank=>{
  const unlocked=rank<=ownedRank,status=unlocked?t('Unlocked','已解鎖'):t('Locked','未解鎖')
  return '<li><button type="button" class="spellRankChoice q'+rank+' skillEntry'+(rank===q?' focused chosen':'')+(preview?' codexSkillPreview':unlocked?' unlocked':' sealed')+'" aria-pressed="'+(rank===q)+'" aria-label="'+tr(ranks[rank])+(preview?'':' · '+status)+' · '+spellDescription(i,rank)+'" onclick="selectSpellRank(this,'+i+','+ownedRank+','+rank+')"><span class="skillBullet" aria-hidden="true"></span><div class="skillEntryIdentity"><strong>'+tr(ranks[rank])+'</strong></div><p class="skillEntryEffect">'+spellDescription(i,rank)+'</p>'+(preview?'':'<span class="skillEntryState" title="'+status+'">'+(unlocked?skillCheck():skillLock())+'</span>')+'</button></li>'
 }).join('')
 return '<div class="skillTreeHead spellRankHead"><strong>'+t('Spell growth','法術成長')+'</strong>'+(preview?'':'<b>'+Math.max(0,ownedRank+1)+' / 6 '+t('unlocked','已解鎖')+'</b>')+'</div><ul class="skillDossier spellRankList">'+choices+'</ul>'
}
function spellRankPanel(i,q,selected=q,preview=false){return '<section class="spellRankPanel" data-preview="'+preview+'">'+spellRankContent(i,q,spellRank(selected),preview)+'</section>'}
function selectSpellRank(button,i,ownedRank,q){const panel=button.closest('.spellRankPanel');if(panel&&spellDefs[i]&&Number.isInteger(q)&&q>=0&&q<=5)panel.innerHTML=spellRankContent(i,ownedRank,q,panel.dataset.preview==='true')}
function spellForgeComparison(i,q,n,max){
 const next=Math.min(5,q+1),card=(r,label,count)=>'<article class="compareCard q'+r+'"><small>'+label+'</small><div class="compareArt">'+img(i)+'</div><strong>'+tr(ranks[r])+' ×'+count+'</strong></article>'
 const left=card(q,max?t('Maximum rank','最高品質'):actualStock(i,q)?t('Owned','持有'):t('Preview','預覽'),actualStock(i,q))
 const right=max?'':'<span aria-hidden="true">→</span>'+card(next,t('On success','合成成功後'),1)
 const fields=spellRows(i,q),after=spellRows(i,next)
 const deltas=fields.map(([label,value],j)=>'<div class="spellForgeDelta"><small>'+label+'</small><b>'+value+(max?'':' → '+after[j][1])+'</b>'+(!max?'<em class="'+(after[j][1]>value?'gain':after[j][1]<value?'loss':'same')+'">'+(after[j][1]>value?'+'+(after[j][1]-value):after[j][1]<value?'−'+(value-after[j][1]):'—')+'</em>':'')+'</div>').join('')
 const effect=(r,label)=>'<article class="q'+r+'"><small>'+label+' · '+tr(ranks[r])+'</small><p>'+spellDescription(i,r)+'</p></article>'
 return '<section class="fusionCompare spellForgeCompare"><div class="spellForgeTop"><div class="spellForgePortraits">'+left+right+'</div><div class="spellForgeDeltas"><h3>'+t('Spell effect','法術效果')+' <small>♦ '+stats[i][0]+' '+t('Mana','法力')+'</small></h3>'+deltas+'</div></div><div class="spellForgeNotes">'+effect(q,t('Current','目前效果'))+(max?'':effect(next,t('After fusion','合成後效果')))+'</div></section>'
}

function manage(i,requested=grade(i),readOnly=false,codexView=false){
 if(!roster.includes(i)||readOnly&&(!Number.isInteger(requested)||requested<0||requested>=ranks.length))return
 if(!readOnly)focusID=i
 const a=readOnly?null:editing.cards,have=readOnly||owned(i),q=readOnly?requested:have&&p.copies[i]?.[requested]>0?requested:Math.max(0,grade(i)),unit=troop(i),skillRank=have?q:-1,rank=codexView?tr(ranks[q])+' · '+t('Preview','預覽'):have?tr(ranks[q]):t('Locked','未取得')
 const info=unit?[[t('Attack','攻擊'),atk(i,q),'readoutAttack'],[t('Health','生命'),life(i,q),'readoutHealth'],[t('Move','移動'),stats[i][3],'readoutMove'],[t('Range','射程'),stats[i][4],'readoutRange']]:[]
 const statGrid=unit?'<div class="cardStats">'+info.map(([label,value,glyph])=>'<div class="detailStat '+glyph+'">'+readoutIcon(glyph)+'<span class="detailStatValue"><span>'+label+'</span><b>'+value+'</b></span></div>').join('')+'</div>':''
 const actions=readOnly?'':have?'<div class="cardDeckCount"><div><span>'+t('In this deck','目前牌組')+'</span><b>'+rankCount(editing.rankCards,i,q)+' / '+Math.min(actualStock(i,q),3)+'</b></div><div class="cardQtyControls">'+btn('−','adjustDetail('+i+',-1,'+q+')','',!rankCount(editing.rankCards,i,q))+btn('+','adjustDetail('+i+',1,'+q+')','',!canAddRank(i,q))+'</div></div>':'<div class="cardLocked">'+t('Not collected yet','尚未取得此卡牌')+'</div>'
 modal('<section class="cardinfo q'+q+' '+(have?'':' locked')+'" role="dialog" aria-modal="true" aria-label="'+t('Card details','卡牌詳情')+'"><header class="cardDetailHeader"><span>'+t('Card details','卡牌詳情')+'</span>'+btn(t('Close','關閉')+' ×','closeBox()','cardClose')+'</header><div class="cardDetailBody"><div class="cardArtwork"><div class="cardPortrait">'+img(i)+'<span class="cardMana" title="'+t('Mana cost','法力消耗')+'">♦ '+stats[i][0]+'</span>'+(unit?'<span class="portraitLineage">'+lineageCrest(i)+'</span>':'')+'</div><div class="cardRank"><i aria-hidden="true">◆</i>'+rank+'</div><div class="cardKind">'+(unit?t('Unit','士兵')+' · '+tr(races[tribes[i]]):t('Spell','法術'))+'</div></div><article class="cardFacts"><h2>'+N(i)+'</h2>'+statGrid+''+(unit?skillTree(i,skillRank,-1,codexView):spellRankPanel(i,skillRank,codexView?q:skillRank,codexView))+actions+'</article></div></section>')
}

// Player-facing collection codex: one entry per currently playable card ID.
let cardCodexFilter=-1,cardCodexOrigin='summon'
function summonCardCodex(){cardCodexOrigin='summon';cardCodex()}
function homeCardCodex(){cardCodexOrigin='home';cardCodex()}
function cardCodexGroups(){
 return races.map((race,r)=>({id:r,label:tr(race),ids:roster.filter(i=>troop(i)&&tribes[i]===r)})).concat([{id:8,label:t('Spells','法術'),ids:roster.filter(spell)}])
}
function cardCodexTile(i){
 const q=5,label=tr(ranks[q])
 return '<button type="button" class="codexTile q'+q+' codexDisplay" data-card="'+i+'" data-quality="'+q+'" data-owned-quality="'+grade(i)+'" aria-label="'+N(i)+' · '+label+'" onclick="manage('+i+','+q+',true,true)"><div class="codexArt">'+img(i).replace('<img ','<img loading="lazy" ')+'</div><strong>'+N(i)+'</strong><small><i aria-hidden="true">◆</i> '+label+'</small></button>'
}
function cardCodex(filter=-1){
 cancelReveal();cardCodexFilter=filter
 const groups=cardCodexGroups()
 const nav=[{id:-1,label:t('All','全部'),ids:roster},...groups].map(g=>'<button type="button" class="codexCategory'+(g.id===filter?' selected':'')+'" aria-pressed="'+(g.id===filter)+'" onclick="cardCodex('+g.id+')"><span>'+g.label+'</span><small>'+g.ids.length+'</small></button>').join('')
 const visible=groups.filter(g=>filter===-1||g.id===filter)
 app.innerHTML='<section class="collectionCodex"><header class="codexHeader"><nav class="codexHeaderNav">'+btn(t('Back','返回'),'returnFromCardCodex()','roundel')+btn(t('Race bonds','種族羈絆'),'showRaceBondCodex()','roundel codexBondButton')+'</nav><h2>'+t('Card Codex','卡牌圖鑑')+'</h2></header><div class="codexBody"><nav class="codexCategories" aria-label="'+t('Categories','卡牌分類')+'">'+nav+'</nav><main class="codexScroll">'+visible.map(g=>'<section class="codexGroup" data-category="'+g.id+'"><h3>'+g.label+' <small>'+g.ids.length+'</small></h3><div class="codexGrid">'+g.ids.map(cardCodexTile).join('')+'</div></section>').join('')+'</main></div></section>'
}
function returnFromCardCodex(){if(cardCodexOrigin==='home')home();else summonPage(codexSummonReturn.results,codexSummonReturn.stable)}

// The forge is independent of the deck draft. Only collection progression lives here.
let benchMode=0,forgeFocus=0,forgeRank=0,forgeCount=2
// Every row is one exact (card, quality) group, never a sum across qualities.
function forgeGroups(){
 return roster.flatMap(i=>ranks.flatMap((_,q)=>{
  const n=Math.max(0,Math.floor(Number(p.copies[i]?.[q])||0))
  return n?[{i,q,n}]:[]
 })).sort((a,b)=>b.q-a.q||a.i-b.i)
}
function forge(i=forgeFocus,q=grade(i),n=2,outcome=null){
 if(typeof dialogue!=='undefined')dialogue.prepareForge()
 if(!$('forgeWork')||outcome)benchMode=0
 const groups=forgeGroups()
 const prev=$('forgeRoster')?.scrollTop||0,workPrev=$('forgeWork')?.scrollTop||0,same=i===forgeFocus&&q===forgeRank&&!outcome
 closeBox()
 if(!roster.includes(i)||(!owned(i)&&!outcome&&groups.length)){i=groups[0]?.i??roster[0];q=groups[0]?.q??0}
 if(!Number.isInteger(q)||q<0||q>=ranks.length)q=Math.max(0,grade(i))

 forgeFocus=i;forgeRank=q;forgeCount=Math.max(2,Math.min(10,n))
 const stock=p.copies[i]?.[q]||0,can=owned(i),unit=troop(i),max=q===ranks.length-1
 const rankList=ranks.map((r,k)=>btn('<i>◆</i><span>'+tr(r)+'</span><b>×'+(p.copies[i]?.[k]||0)+'</b>','forge('+i+','+k+')','forgeRank q'+k+(k===q?' chosen':''))).join('')
 const oldList=$('forgeRoster'),work=$('forgeWork')
 const reuse=!outcome&&oldList?.querySelector&&work?.classList&&oldList.children.length===groups.length
 const cards=reuse?'':groups.map(({i:id,q:rank,n:count})=>btn('<div class="forgeThumb">'+img(id)+'</div><div><strong>'+N(id)+'</strong><small>'+tr(ranks[rank])+' · '+count+' '+t('owned','張')+'</small></div>','forge('+id+','+rank+')','forgeEntry q'+rank+(id===i&&rank===q?' chosen':''))).join('')
 const choose=k=>'forge('+i+','+q+','+k+')'
 const choices=Array.from({length:10},(_,idx)=>{
  const k=idx+1,selected=k<=forgeCount,missing=k>stock
  const face=(missing?'<i aria-hidden="true">◇</i>':img(i))+'<span>'+k+'</span>'
  const cls='fuseSlot'+(selected?' lit':'')+(missing?' absent':'')+(k===forgeCount?' current':'')
  if(k===1)return '<div aria-hidden="true" class="'+cls+'">'+face+'</div>'
  return '<button class="'+cls+'" aria-label="'+t('Use '+k+' cards','以 '+k+' 張合成')+'" aria-pressed="'+(k===forgeCount)+'" onclick="'+choose(k)+'">'+face+'</button>'
 }).join('')
 const counter='<div class="fuseDial">'+btn('−',choose(forgeCount-1),'stepRune',forgeCount===2)+'<div>'+t('Use ','投入 ')+'<b>'+forgeCount+'</b>'+t(' cards',' 張')+'</div>'+btn('+',choose(forgeCount+1),'stepRune',forgeCount===10)+'</div>'
 const preview=fusionComparison(i,q,forgeCount,max)
 const target=q+1
 const prize=max?'':'<article class="forgePrize q'+target+'"><div class="prizePortrait">'+img(i)+'<b>×1</b></div><div class="prizeInfo"><small>'+t('On success','成功後獲得')+'</small><strong>'+tr(ranks[target])+' · '+N(i)+'</strong>'+(unit?'<span class="prizeMetrics">'+compactStats(i,target)+'</span><button type="button" onclick="viewSkillTree('+i+','+target+','+target+')">✦ '+t('New: ','新增 ')+tr(skillData(i,skillKeys(i)[target])[0])+' ›</button>':'<span class="prizeSpellEffect">'+spellDescription(i,target)+'</span>')+'</div></article>'
 const guard=!max&&stock>=forgeCount&&!fusionAllowed(i,q,forgeCount)
 const protection=guard?'<div class="reserveNotice" role="status"><span>'+t('These copies are reserved by a saved deck. Remove them before fusion.','此品質卡片已編入牌組，請先移除後再合成。')+'</span>'+(forgeCount>2?btn(t('Use '+(forgeCount-1)+' instead','改用 '+(forgeCount-1)+' 張'),choose(forgeCount-1),'roundel'):btn(t('Edit decks','編輯牌組'),'deck()','roundel'))+'</div>':''
 const status=outcome?'<div class="forgeOutcome '+(outcome.win?'success':'failed')+'" role="status">'+(outcome.win?t('Fusion successful!','合成成功！')+' '+tr(ranks[outcome.q+1])+(unit?' · '+t('Unlocked: ','解鎖技能：')+tr(skillData(i,skillKeys(i)[outcome.q+1])[0]):''):t('Fusion failed · ','合成失敗 · ')+outcome.n+t(' cards consumed',' 張素材已消耗'))+'</div>':''
 const contents='<div class="forgeSelector"><h2>'+N(i)+'</h2>'+benchTabs()+'<div class="forgeRankList">'+rankList+'</div></div>'+status+preview+'<section class="fusionPanel crucible"><div class="fusionHeader"><h3>'+t('Fusion materials','合成素材')+'</h3><b class="q'+q+'">'+tr(ranks[q])+' · '+t('Owned','持有')+' ×'+stock+'</b>'+batchForgeButton()+'</div>'+(max?'<p>'+t('This is the highest rank.','已達最高品質。')+'</p>':'<div class="fuseSlots">'+choices+'</div>'+counter+prize+protection+'<div class="fuseVerdict"><div class="fuseOdds" role="status" style="--chance:'+fusionOdds[forgeCount]+'%"><small>'+t('Success chance','合成成功率')+'</small><strong>'+fusionOdds[forgeCount]+'%</strong></div>'+btn(t('Fuse '+forgeCount+' cards','以 '+forgeCount+' 張合成'),'confirmFusion('+i+','+q+','+forgeCount+')','gold',!fusionAllowed(i,q,forgeCount))+'</div><p>'+t('Use matching cards of the same rank. Failure consumes all selected cards.','限同名同品質，失敗會消耗投入的卡片。')+'</p>'+(stock<forgeCount?'<p class="forgeWarning">'+t('Not enough copies: ','素材不足，還需 ')+(forgeCount-stock)+t(' more',' 張')+'</p>':''))+'</section>'
 if(reuse){
  const index=groups.findIndex(row=>row.i===i&&row.q===q)
  oldList.querySelector('.chosen')?.classList.remove('chosen')
  oldList.children[index]?.classList.add('chosen')
  work.innerHTML=contents
  if(!same)work.scrollTop=0
 }else{
  app.innerHTML='<section class="forgeScreen"><header>'+btn(t('‹ Home','‹ 首頁'),'home()','roundel')+'<h2>'+t('The Royal Forge','王室鍛造')+'</h2><div class="forgeTopRight"><div class="forgeFunds">◈ '+p.gold+'</div><nav class="forgeShortcuts" aria-label="'+t('Card shortcuts','卡牌捷徑')+'">'+btn(t('Deck','牌組'),'deck()','roundel')+btn(t('Summon','召喚'),'summonPage()','roundel')+'</nav></div></header><div class="forgeLayout"><aside><h3>'+t('Your collection','持有卡牌')+'</h3><div id="forgeRoster">'+(cards||'<p>'+t('Summon cards to begin.','請先召喚卡牌。')+'</p>')+'</div></aside><main id="forgeWork" class="forgeWork fusionOnly'+(benchMode?' smithing':'')+'">'+contents+'</main></div></section>'
 $('forgeRoster').scrollTop=prev
 }
 if(same&&$('forgeWork'))$('forgeWork').scrollTop=workPrev
 if(outcome&&typeof playForgeAnimation==='function')playForgeAnimation(i,outcome)
}
function fusionComparison(i,q,n,max){
 if(spell(i))return spellForgeComparison(i,q,n,max)
 const unit=troop(i),next=Math.min(5,q+1)
 const side=(rank,label,count)=>'<article class="compareCard q'+rank+'"><small>'+label+'</small><div class="compareArt">'+img(i)+'</div><strong>'+tr(ranks[rank])+' ×'+count+'</strong><div class="compareStats">'+[[t('Attack','攻擊'),atk(i,rank)],[t('Health','生命'),life(i,rank)],[t('Move','移動'),stats[i][3]],[t('Range','射程'),stats[i][4]]].map(([label,value])=>'<span class="forgeStat"><small>'+label+'</small><b>'+value+'</b></span>').join('')+'</div></article>'
 const delta=(label,from,to)=>'<div><small>'+label+'</small><b>'+from+' → '+to+'</b><em class="'+(to>from?'gain':'same')+'">'+(to>from?'+'+(to-from):'—')+'</em></div>'
 if(unit){
  const rows=skillKeys(i).map((key,j)=>{
   const d=skillData(i,key),fresh=j===q+1
   const status=j<=q?t('Active','已解鎖'):fresh?t('Next','下階新增'):t('Locked','未解鎖')
   return '<button type="button" class="runeRow q'+j+(fresh?' upcoming':'')+'" aria-pressed="false" onclick="inspectRune(this,'+j+')"><i aria-hidden="true">'+d[3]+'</i><strong>'+tr(d[0])+'</strong><small>'+status+'</small></button>'
  }).join('')
  const details=skillKeys(i).map((key,j)=>{
   const d=skillData(i,key)
   return '<div class="runeDetail q'+j+'" hidden><strong>'+tr(ranks[j])+' · '+tr(d[0])+'</strong> <small>'+tr(d[2])+'</small><p>'+tr(d[1])+'</p></div>'
  }).join('')
  const before=side(q,!p.copies[i]?.[q]?t('Preview','預覽'):max?t('Maximum rank','最高品質'):t('Owned','持有'),p.copies[i]?.[q]||0)
  const after=max?'':'<span aria-hidden="true">→</span>'+side(next,t('On success','合成成功後'),1)
  const deltaMarkup=max?'':'<div class="compareDeltas">'+delta(t('Attack','攻擊'),atk(i,q),atk(i,next))+delta(t('Health','生命'),life(i,q),life(i,next))+delta(t('Move','移動'),stats[i][3],stats[i][3])+delta(t('Range','射程'),stats[i][4],stats[i][4])+'</div>'
  return '<section class="fusionCompare forgeCodex"><div class="runePortraits"><div>'+before+after+'</div>'+deltaMarkup+'</div><div class="runeList"><h3>'+t('Skills','技能')+' · '+skillCount(i,q)+' / 6</h3>'+rows+'</div><div class="compareUnlock runeText" aria-live="polite" hidden>'+details+'</div></section>'
 }
 return spellForgeComparison(i,q,n,max)
}
function confirmFusion(i,q,n){
 if(typeof forgeCinemaSession!=='undefined'&&forgeCinemaSession)return
 if(!fusionAllowed(i,q,n))return
 if(n===10){merge(i,q,n);return}
 const next=q+1
 const preview=(rank,label,count)=>'<article class="forgeConfirmCard q'+rank+'"><small>'+label+'</small><div class="forgeConfirmArt">'+img(i)+'<b>×'+count+'</b></div><strong>'+tr(ranks[rank])+'</strong></article>'
 modal('<section class="forgeConfirmDialog" role="dialog" aria-modal="true" aria-labelledby="forgeConfirmTitle"><header><div class="forgeConfirmCrest" aria-hidden="true">✦</div><h2 id="forgeConfirmTitle">'+t('Confirm fusion','確認合成')+'</h2><p>'+N(i)+'</p></header><div class="forgeConfirmBody">'+preview(q,t('Materials','消耗素材'),n)+'<div class="forgeConfirmCenter"><div class="forgeConfirmSeal"><i aria-hidden="true">✦</i><small>'+t('Success chance','成功機率')+'</small><strong>'+fusionOdds[n]+'%</strong></div><span aria-hidden="true">⟶</span></div>'+preview(next,t('On success','合成成功後'),1)+'</div><div class="forgeConfirmWarning"><span aria-hidden="true">!</span><p>'+t('On failure, all '+n+' selected cards will be consumed.','若合成失敗，將消耗全部 '+n+' 張素材卡。')+'</p></div><footer>'+btn(t('Cancel','取消'),'closeBox()','roundel')+btn(t('Begin fusion','開始合成'),'merge('+i+','+q+','+n+')','gold')+'</footer></section>')
}


function inspectRune(button,index){
 const page=button.closest('.forgeCodex')
 page.querySelectorAll('.runeRow').forEach((row,j)=>row.setAttribute('aria-pressed',String(j===index)))
 page.querySelectorAll('.runeDetail').forEach((detail,j)=>detail.hidden=j!==index)
 page.querySelector('.runeText').hidden=false
}

function benchTabs(){
 const icons=['M3 3Q9 2 12 6Q15 2 21 3V19Q15 18 12 21Q9 18 3 19ZM12 6V21M6 8L9 9M6 12L9 13M15 9L18 8M15 13L18 12','M2 11H22L19 15H15L16 19L19 21H6L9 19L10 15Q4 15 2 11ZM9 3L14 6L12 9L7 6ZM13 7L19 3']
 return '<nav class="benchTabs">'+[t('Abilities','技能圖鑑'),t('Fusion','合成鍛造'),t('Supreme Forge','至尊鍛造')].map((label,j)=>'<button aria-pressed="'+(j===benchMode)+'" onclick="switchBench('+j+')"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(icons[j]||'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z M5 5L8 8M19 5L16 8M5 19L8 16M19 19L16 16')+'"/></svg>'+label+'</button>').join('')+'</nav>'
}
function switchBench(mode){
 if(mode===2)return supremeForge()
 benchMode=mode
 const work=$('forgeWork')
 work.classList.toggle('smithing',mode===1)
 work.querySelectorAll('.benchTabs button').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===mode)))
 work.scrollTop=0
}
