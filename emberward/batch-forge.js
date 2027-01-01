// V160 — guaranteed, same-name/same-rank batch fusion. A preview is never
// a transaction, and only copies not reserved by any saved deck are spent.
let batchForgeSession=null
const batchForgePageSize=10
function batchForgePlan(q){
 if(!Number.isInteger(q)||q<0||q>=5)return {q,rows:[],blocked:[],total:0,spent:0,signature:''}
 const rows=[],blocked=[],snapshot=[]
 for(const i of roster){
  const stock=actualStock(i,q),reserved=Math.min(stock,reservedRank(i,q)),count=Math.floor(Math.max(0,stock-reserved)/10)
  snapshot.push([i,stock,reserved])
  if(count>0)rows.push({i,stock,reserved,count,spent:count*10,left:stock-count*10})
  if(Math.floor(stock/10)>count)blocked.push({i,stock,reserved,count:Math.floor(stock/10)-count})
 }
 const total=rows.reduce((sum,r)=>sum+r.count,0)
 return {q,rows,blocked,total,spent:total*10,signature:JSON.stringify(snapshot)}
}
function batchForgeButton(){
 return btn('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 11h20l-3 4h-4l-3 5H6l3-5H5L2 11ZM8 4l4 4 4-4M12 1v6" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.6"/></svg><span>'+t('Batch fusion','一鍵合成')+'</span>','openBatchForge()','gold batchForgeOpen')
}
function openBatchForge(){
 if(!$('forgeWork')||benchMode!==1||typeof forgeCinemaSession!=='undefined'&&forgeCinemaSession)return
 const q=Number.isInteger(forgeRank)&&forgeRank>=0&&forgeRank<5?forgeRank:range(5).find(x=>batchForgePlan(x).total>0)??0
 batchForgeSession={phase:'preview',plan:batchForgePlan(q)}
 renderBatchForge()
}
function chooseBatchRank(q){
 if(batchForgeSession?.phase!=='preview'||!$('batchForgeDialog')||!Number.isInteger(q)||q<0||q>=5)return
 batchForgeSession.plan=batchForgePlan(q)
 renderBatchForge()
}
function batchRankLabel(q){return '<span class="batchRankText q'+q+'">◆ '+tr(ranks[q])+'</span>'}
function batchMiniCard(i,q,count,detail=""){
 return '<div class="batchMiniCard q'+q+'"><div class="batchMiniArt">'+img(i).replace('<img ','<img loading="lazy" ')+'<b>×'+count+'</b></div><div class="batchMiniCopy"><strong>'+N(i)+'</strong>'+batchRankLabel(q)+(detail?'<small class="batchForgeLeft">'+detail+'</small>':'')+'</div></div>'
}
function renderBatchForge(notice=''){
 const session=batchForgeSession;if(session?.phase!=='preview')return
 const plan=session.plan,q=plan.q,choices=range(5).map(k=>{
  const n=k===q?plan.total:batchForgePlan(k).total
  return '<button type="button" class="batchRank q'+k+(k===q?' selected':'')+'" aria-pressed="'+(k===q)+'" onclick="chooseBatchRank('+k+')"><strong>◆ '+tr(ranks[k])+'</strong><small>'+t(n+' results','可合成 '+n+' 張')+'</small></button>'
 }).join('')
 const rows=plan.rows.map(r=>'<div class="batchForgeRow" data-card="'+r.i+'" data-spent="'+r.spent+'" data-produced="'+r.count+'">'+batchMiniCard(r.i,q,r.spent)+'<div class="batchForgeArrow" aria-hidden="true">⟶</div>'+batchMiniCard(r.i,q+1,r.count,t('Remaining '+r.left+' copies','保留 '+r.left+' 張')+(r.reserved?t(' (deck '+r.reserved+')','（牌組 '+r.reserved+' 張）'):''))+'</div>').join('')
 const blocked=plan.blocked.length?'<p class="batchReservedNotice">'+t('Some copies are reserved in saved decks and are excluded from fusion: ','部分素材已編入牌組，保留不消耗：')+plan.blocked.map(r=>N(r.i)+' ×'+r.reserved).join('、')+'</p>':''
 modal('<section id="batchForgeDialog" class="batchForgeDialog" role="dialog" aria-modal="true" aria-labelledby="batchForgeTitle"><header class="batchForgeHeader"><div class="batchForgeEmblem" aria-hidden="true">✦</div><h2 id="batchForgeTitle">'+t('Batch fusion','一鍵合成')+'</h2><p>'+t('Fuse all available sets of 10 identical cards of the selected rank into the next rank at a 100% success rate.','將所有滿 10 張該品質的同名卡牌，以 100% 機率合成到下一個品質。')+'</p></header><nav class="batchForgeRanks" aria-label="'+t('Choose rank','選擇合成品質')+'">'+choices+'</nav><div class="batchForgeSummary"><div>'+batchRankLabel(q)+' <span aria-hidden="true">⟶</span> '+batchRankLabel(q+1)+'</div><span class="batchGuarantee">'+t('Success rate','合成成功率')+' <b>100%</b></span></div><div class="batchForgeList" tabindex="0" aria-label="'+t('Fusion preview','合成預覽')+'">'+(rows?'<div class="batchForgeColumns"><span>'+t('Before fusion','合成前')+'</span><span></span><span>'+t('After fusion','合成後')+'</span></div>'+rows:'<div class="batchForgeEmpty"><i aria-hidden="true">◇</i><strong>'+t('No eligible cards','沒有可合成的卡牌')+'</strong><p>'+t('Collect 10 unreserved copies of the same card at this rank.','此品質需有至少 10 張未編入牌組的同名卡牌。')+'</p></div>')+blocked+'</div><footer class="batchForgeFooter"><p class="batchForgeTotals" role="status">'+(notice?'<span class="batchChanged">'+notice+'</span>':'')+'<span>'+t('Consume ','消耗 ')+'<b>'+plan.spent+'</b>'+t(' cards · receive ',' 張 · 獲得 ')+'<b>'+plan.total+'</b>'+t(' cards',' 張')+'</span><small>'+t('Copies reserved by any saved deck are protected.','保留已編入任何牌組的卡牌。')+'</small></p><div class="batchForgeActions">'+btn(t('Cancel','取消'),'cancelBatchForge()','roundel')+btn(t('Confirm fusion','確認合成'),'confirmBatchForge()','gold',!plan.total)+'</div></footer></section>')
 $('batchForgeDialog')?.querySelector('.batchRank.selected')?.focus({preventScroll:true})
}
function cancelBatchForge(){
 if(batchForgeSession?.phase!=='preview')return
 batchForgeSession=null;closeBox()
 $('forgeWork')?.querySelector('.batchForgeOpen')?.focus({preventScroll:true})
}
// Rebuild and compare the entire selected-rank inventory, including reserved
// counts. No partial mutation if the preview changed before confirmation.
function commitBatchForge(plan){
 if(!plan||!Number.isInteger(plan.q)||plan.q<0||plan.q>=5||!plan.total)return null
 const now=batchForgePlan(plan.q)
 if(now.signature!==plan.signature||!now.total)return null
 const q=now.q
 // Preflight every row before touching anything. The active card roster is validated;
 // one saved profile write commits the whole batch.
 if(now.rows.some(r=>!v31CardSet.has(r.i)||!Array.isArray(p.copies[r.i])||actualStock(r.i,q)<r.spent+reservedRank(r.i,q)))return null
 for(const row of now.rows){
  p.copies[row.i][q]-=row.spent
  p.copies[row.i][q+1]=actualStock(row.i,q+1)+row.count
 }
 save()
 return now
}
function confirmBatchForge(){
 const session=batchForgeSession
 if(session?.phase!=='preview'||!$('batchForgeDialog')||!session.plan.total||forgeCinemaSession)return
 session.phase='committing'
 const result=commitBatchForge(session.plan)
 if(!result){
  session.phase='preview';session.plan=batchForgePlan(session.plan.q)
  renderBatchForge(t('Inventory changed. Please review again.','持有張數已變更，請重新確認。'))
  return
 }
 session.phase='charge';session.plan=result;session.page=0
 // Force a fresh collection render so material counts update even if the
 // number of distinct card/rank rows remained unchanged.
 const list=$('forgeRoster');if(list)list.replaceChildren()
 const first=result.rows[0]
 forge(first.i,result.q+1,2)
 startBatchForgeCharge(session)
}
// A full-stage ritual uses the existing Royal Forge material, ring and
// particle effects, but only a representative handful of cards are rendered
// for very large batches. The actual inventory is already committed once.
function batchForgeChargeMarkup(plan,duration){
 const sampleCount=Math.min(8,Math.max(4,plan.rows.length))
 const samples=Array.from({length:sampleCount},(_,j)=>plan.rows[j%plan.rows.length].i)
 const cards=forgeMaterialLayout(samples.length).map(({x,y,angle},j)=>'<div class="forgeMaterial q'+plan.q+'" style="--dx:'+x+'cqw;--dy:'+y+'cqh;--tilt:'+angle+'deg;--order:'+j+'">'+reveal({i:samples[j],q:plan.q},j)+'</div>').join('')
 const summary=t(plan.spent+' materials · '+plan.total+' new cards',plan.spent+' 張素材 · '+plan.total+' 張進階卡牌')
 return '<section id="forgeCinema" class="forgeCinema charging batchForgeRitual q'+(plan.q+1)+(sampleCount>5?' many':'')+'" style="--batch-duration:'+duration+'ms" role="dialog" aria-modal="true" aria-label="'+t('Batch fusion in progress','一鍵合成鍛造中')+'"><div class="forgeCinemaFrame"></div><header><h2>'+t('The forge awakens','鍛造之火')+'</h2><p>'+batchRankLabel(plan.q)+' ⟶ '+batchRankLabel(plan.q+1)+' · '+summary+'</p></header><div class="forgeCinemaBody">'+forgeSeal()+'<div class="forgeHeat"></div><div class="forgeCore">✦</div><div class="forgeMaterials">'+cards+'</div><div class="forgeParticles">'+forgeSparks(46)+'</div><div class="forgeFlash"></div></div><footer><div class="batchForgeChargeStatus" role="status"><span>'+t('Forging cards…','正在鍛造卡牌…')+'</span><div class="batchForgeChargeTrack" aria-hidden="true"><i></i></div></div>'+btn(t('Skip animation','略過動畫'),'finishBatchForgeCharge()','roundel forgeSkip')+'</footer></section>'
}
function startBatchForgeCharge(session){
 if(batchForgeSession!==session||session.phase!=='charge'||forgeCinemaSession)return
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
 const duration=reduced?650:forgeChargeMs
 const visual=forgeCinemaSession={batch:true,phase:'charge',timer:null}
 session.visual=visual
 const screen=document.querySelector('.forgeScreen')
 if(screen)screen.inert=true
 app.insertAdjacentHTML('beforeend',batchForgeChargeMarkup(session.plan,duration))
 dialogue.forgeCue(visual,'charge')
 visual.timer=setTimeout(()=>{if(forgeCinemaSession===visual&&batchForgeSession===session)finishBatchForgeCharge()},duration)
}
function finishBatchForgeCharge(){
 const session=batchForgeSession,visual=session?.visual
 if(session?.phase!=='charge'||!visual||forgeCinemaSession!==visual||visual.phase!=='charge')return
 // The timer and skip button converge on this single presentation transition.
 clearTimeout(visual.timer);visual.timer=null;visual.phase='batchResult';session.phase='result'
 $('forgeCinema')?.remove()
 dialogue.forgeCue(visual,'success')
 renderBatchResults(0)
}
function batchResultPage(plan,page){
 const start=page*batchForgePageSize,end=Math.min(plan.total,start+batchForgePageSize),out=[]
 let offset=0
 for(const r of plan.rows){
  const a=Math.max(start,offset),b=Math.min(end,offset+r.count)
  for(let j=a;j<b;j++)out.push({i:r.i,q:plan.q+1,index:j+1})
  offset+=r.count;if(offset>=end)break
 }
 return out
}
function renderBatchResults(page=0){
 const session=batchForgeSession;if(session?.phase!=='result')return
 const plan=session.plan,pages=Math.max(1,Math.ceil(plan.total/batchForgePageSize))
 session.page=Math.max(0,Math.min(pages-1,Math.floor(page)||0))
 const pageCards=batchResultPage(plan,session.page),n=pageCards.length,cols=n<=5?n:n===6?3:n<=8?4:5,cardWidth=n<=2?"min(38cqh,30cqw,280px)":n<=5?"min(30cqh,17cqw,220px)":"min(20cqh,17cqw)"
 const cards=pageCards.map((c,j)=>'<div class="batchReveal" style="--batch-order:'+j+'" data-card="'+c.i+'" data-result-index="'+c.index+'">'+reveal(c,j)+'<span class="batchRevealIndex">'+c.index+'</span></div>').join('')
 modal('<section id="batchForgeResults" class="batchForgeDialog batchForgeResults" role="dialog" aria-modal="true" aria-labelledby="batchResultsTitle"><header class="batchForgeHeader"><div class="batchForgeEmblem success" aria-hidden="true">✦</div><h2 id="batchResultsTitle">'+t('Batch fusion successful','一鍵合成成功')+'</h2><p>'+t('The forge has raised '+plan.rows.length+' card '+(plan.rows.length===1?'type':'types')+' to a higher rank.','鍛造之火已提升 '+plan.rows.length+' 種卡牌的品質。')+'</p></header><div class="batchForgeSummary"><span>'+t('Cards obtained','獲得卡牌')+' <b>'+plan.total+'</b> '+t('cards','張')+'</span>'+batchRankLabel(plan.q+1)+'<span class="batchGuarantee">100%</span></div><div class="batchResultGrid" style="--batch-cols:'+cols+';--batch-card-width:'+cardWidth+'" tabindex="0" aria-label="'+t('Forged cards','合成成果')+'">'+cards+'</div><footer class="batchForgeFooter"><div class="batchResultPager">'+(pages>1?btn(t('Previous','上一頁'),'renderBatchResults('+(session.page-1)+')','roundel',session.page===0)+'<span>'+ (session.page+1)+' / '+pages+'</span>'+btn(t('Next','下一頁'),'renderBatchResults('+(session.page+1)+')','roundel',session.page>=pages-1):'<span>'+t('All cards displayed','已顯示全部卡牌')+'</span>')+'</div><div class="batchForgeActions">'+btn(t('Done','完成'),'closeBatchResults()','gold')+'</div></footer></section>')
 $('batchForgeResults')?.querySelector('footer .gold')?.focus({preventScroll:true})
}
function closeBatchResults(){
 if(batchForgeSession?.phase!=='result')return
 const visual=batchForgeSession.visual
 if(visual&&forgeCinemaSession===visual){clearTimeout(visual.timer);forgeCinemaSession=null;dialogue.stopForge()}
 const screen=document.querySelector('.forgeScreen');if(screen)screen.inert=false
 batchForgeSession=null;closeBox()
 $('forgeWork')?.querySelector('.batchForgeOpen')?.focus({preventScroll:true})
}
