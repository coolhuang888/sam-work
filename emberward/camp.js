const campGlyph=kind=>'<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+[
'M11 7L25 16 11 25Z',
'M6 13a11 11 0 1 1 1 10M5 5v9h9',
'M5 27V13l11-9 11 9v14h-8V17h-6v10Z',
'M4 26h24M16 23C2 22 10 11 14 8l1 6q5-5 3-11 15 16-2 20Z'
][kind]+'"/></svg>'
function pause(confirming=false){
 if(lock||!g||!$('arena')||($('box')&&!$('camp')))return
 dialogue.stop()
 const stageName=tr(stages[g.i])
 const caption=g.test?t('Practice','練習戰'):t('Stage ','關卡 ')+String(g.i+1).padStart(2,'0')
 const exit=g.test?t('Leave practice','離開練習'):t('Abandon battle','放棄戰鬥')
 const action=(i,title,fn,style='',disabled=false)=>btn(campGlyph(i)+'<span>'+title+'</span>',fn,style,disabled)
 const canRestart=g.test||attemptsLeft(g.i)>0
 const menu=confirming?
 '<p>'+t('Restart from the first round? Current battle progress will be lost. No daily clear will be consumed.','要從第一輪重新開始嗎？本場進度會清除，但不扣通關次數。')+'</p>'+action(0,t('Cancel','取消'),'pause(false)','primary')+action(1,t('Restart','重新開始'),'intro('+g.test+','+g.i+')','',!canRestart):
 action(0,t('Resume','繼續戰鬥'),'returnToBattle()','primary')+action(1,canRestart?t('Restart','重新開始'):t('Clear limit reached','今日通關已滿'),'pause(true)','',!canRestart)+action(2,exit,'leaveCamp()')
 closeBox()
 $('arena').inert=true
 app.insertAdjacentHTML('beforeend','<div class="shade rest" id="box"><section id="camp" role="dialog" aria-modal="true" aria-labelledby="campTitle"><aside><div class="embers">'+range(16).map(i=>'<i style="--x:'+(32+i*2.5)+'%;--d:-'+(i*.48)+'s;--s:'+(2+i%5*.56)+'s"></i>').join('')+'</div><div class="place"><small>'+caption+'　◆　'+t('Round ','第 ')+g.round+t('',' 輪')+'</small><h3>'+stageName+'</h3></div></aside><section class="campnav"><div class="mark">'+campGlyph(3)+'</div><h2 id="campTitle">'+(confirming?t('Restart?','重新開始？'):t('Paused','戰鬥暫停'))+'</h2><div class="rule">◆</div>'+menu+'</section></section></div>')
 $('camp').querySelector('button').focus({preventScroll:true})
}
function leaveCamp(){
 if(!g||lock||!$('camp'))return
 const stage=g.i
 // Abandon only this in-memory match; never write a defeat or alter save data.
 dialogue.track(false)
 g=null;select=-1;lock=false
 closeBox()
 return map(stage)
}
function returnToBattle(){closeBox();$('arena').inert=false;$('arena').querySelector('button').focus({preventScroll:true})}
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||e.repeat||!$('arena')||lock)return
 if($('camp')){if($('camp').querySelector('p'))pause();else returnToBattle()}
 else if(!$('box'))pause()
})
