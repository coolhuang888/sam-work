// The inventory transaction is already committed by merge(), exactly once.
// Cinematic phases only present that immutable outcome.
let forgeCinemaSession=null
const forgeChargeMs=3300
function forgeMaterialLayout(n){
 return Array.from({length:n},(_,j)=>{
  const rows=n>5?2:1,first=rows===2?Math.ceil(n/2):n,row=j<first?0:1,count=row?n-first:first,k=row?j-first:j
  const x=(k-(count-1)/2)*(rows===2?14:17),y=rows===2?(row?14:-14):0
  return {x,y,angle:(k-(count-1)/2)*4}
 })
}
function forgeSparks(count){
 if(typeof emberLite==='function'&&emberLite())count=Math.ceil(count*.55)
 return Array.from({length:count},(_,j)=>'<i style="--arc:'+(j*137.508%360)+'deg;--reach:'+(20+j%9*4)+'cqh;--delay:'+(j%5*.064)+'s;--size:'+(2+j%4)+'px"></i>').join('')
}
function forgeSeal(){
 return '<div class="forgeRuneCircle"><b></b><b></b>'+Array.from({length:12},(_,j)=>'<i style="--angle:'+j*30+'deg">'+['◇','✦','·'][j%3]+'</i>').join('')+'</div>'
}
function forgeAnimationMarkup(session){
 const {i,q,n}=session
 const cards=forgeMaterialLayout(n).map(({x,y,angle},j)=>'<div class="forgeMaterial q'+q+'" style="--dx:'+x+'cqw;--dy:'+y+'cqh;--tilt:'+angle+'deg;--order:'+j+'">'+reveal({i:session.materials?.[j]??i,q},j)+'</div>').join('')
 return '<section id="forgeCinema" class="forgeCinema charging '+(n>5?'many':'')+'" role="dialog" aria-modal="true" aria-label="'+t('Card fusion','卡片合成')+'"><div class="forgeCinemaFrame"></div><header><h2>'+(session.supreme?t('Supreme transmutation','至尊鍛造') : t('The forge awakens','鍛造之火'))+'</h2><p>'+(session.supreme?t(n+' cards · ',n+' 張卡牌 · ')+tr(ranks[q]):N(i)+' · '+tr(ranks[q])+' ×'+n)+'</p></header><div class="forgeCinemaBody">'+forgeSeal()+'<div class="forgeHeat"></div><div class="forgeCore">✦</div><div class="forgeMaterials">'+cards+'</div><div class="forgeParticles">'+forgeSparks(42)+'</div><div class="forgeFlash"></div></div><footer>'+btn(t('Skip animation','略過動畫'),'revealForgeResult()','roundel forgeSkip')+'</footer></section>'
}
function forgeResultMarkup(session){
 const {i,q,n,win}=session,rank=session.supreme?q:q+1,quality=tr(ranks[rank])
 const heading=win?(session.supreme?t('Supreme forge complete','至尊鍛造成功！'):t('Fusion successful','合成成功！')):t('Fusion failed','合成失敗')
 const message=win?t('Congratulations! You forged '+quality+' '+N(i)+'!','恭喜你合成出 '+quality+'・'+N(i)+'！'):t('The forge shattered. '+n+' material cards were consumed.','鍛造能量崩解，已消耗 '+n+' 張素材卡。')
 const effect=win?'<div class="forgeResultHalo"></div><div class="forgeResultBeams"></div><div class="forgeResultCard q'+rank+'">'+reveal({i,q:rank},0)+'</div>':'<div class="forgeFailureHalo"></div><div class="forgeBroken" aria-hidden="true"><span></span><span></span><span></span><span></span><b>✦</b></div>'
 return '<section id="forgeCinema" class="forgeCinema outcome '+(win?'forged':'shattered')+'" role="dialog" aria-modal="true" aria-label="'+heading+'"><div class="forgeCinemaFrame"></div><header><h2>'+heading+'</h2></header><div class="forgeCinemaBody">'+forgeSeal()+effect+'<div class="forgeResultParticles">'+forgeSparks(win?64:32)+'</div><div class="forgeResultFlash"></div></div><footer><p role="status">'+message+'</p>'+btn(t('Continue','繼續'),'closeForgeCinema()','gold forgeContinue')+'</footer></section>'
}
function playForgeAnimation(i,outcome){
 if(forgeCinemaSession)return
 const session=forgeCinemaSession={i,...outcome,phase:'charge',timer:null}
 const screen=document.querySelector('.forgeScreen');if(screen)screen.inert=true
 app.insertAdjacentHTML('beforeend',forgeAnimationMarkup(session))
 dialogue.forgeCue(session,'charge')
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
 session.timer=setTimeout(()=>{if(forgeCinemaSession===session)revealForgeResult()},reduced?650:forgeChargeMs)
}
function revealForgeResult(){
 const session=forgeCinemaSession
 if(!session||session.phase!=='charge')return
 clearTimeout(session.timer);session.phase='result'
 $('forgeCinema')?.remove()
 app.insertAdjacentHTML('beforeend',forgeResultMarkup(session))
 dialogue.forgeCue(session,session.win?'success':'failure')
 $('forgeCinema')?.querySelector('.forgeContinue')?.focus({preventScroll:true})
}
function closeForgeCinema(){
 const session=forgeCinemaSession
 if(!session||session.phase!=='result')return
 clearTimeout(session.timer);forgeCinemaSession=null;dialogue.stopForge()
 $('forgeCinema')?.remove()
 const screen=document.querySelector('.forgeScreen');if(screen)screen.inert=false
 screen?.querySelector('.fusionConfirm button:not(:disabled)')?.focus({preventScroll:true})
}
