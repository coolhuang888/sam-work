// Each chapter is a continuous ten-node journey, with distinct terrain and traversal.
const routes=[
 [[10,64],[21,46],[31,65],[40,38],[49,57],[59,70],[67,38],[75,58],[84,67],[91,29]],
 [[12,67],[31,67],[49,67],[68,67],[87,67],[87,31],[68,31],[49,31],[31,31],[12,31]],
 [[11,31],[10,63],[29,69],[31,41],[50,29],[68,38],[87,29],[89,63],[69,68],[50,70]],
 [[11,70],[30,70],[50,70],[70,70],[89,66],[89,29],[68,28],[48,28],[27,28],[49,49]],
 [[12,67],[26,61],[42,72],[59,62],[77,68],[89,42],[73,28],[56,36],[38,28],[20,28]],
 [[11,28],[27,35],[43,28],[59,35],[75,28],[89,51],[73,68],[54,63],[35,69],[16,67]],
 [[12,67],[12,33],[30,29],[48,30],[48,66],[67,66],[86,66],[88,30],[69,29],[68,48]],
 [[12,31],[30,51],[12,71],[34,71],[50,49],[66,71],[88,71],[88,32],[68,31],[50,29]],
 [[13,68],[29,48],[13,28],[34,28],[49,50],[34,72],[65,72],[82,50],[66,28],[90,28]],
 [[10,68],[27,69],[45,67],[62,69],[78,69],[88,44],[75,27],[56,29],[38,37],[20,30]]
]
const routesBackground=Array.from({length:10},(_,i)=>'scenes/chapter-'+(i+1)+'.webp')
const battleChapter=i=>Math.max(0,Math.min(9,chap(i)))+1
const sceneArt=i=>routesBackground[battleChapter(i)-1]
const scenePosition=i=>[50,39,45,52,60,65,55,47,40,56][i%10]

function warmSceneHome(){if(typeof Image==='undefined'||(typeof emberLite==='function'&&emberLite()))return;loadSceneImage(sceneArt(Math.min(p.stars.length,99)))}
function warmSceneChapter(i){
 const c=battleChapter(i)-1
 if(typeof emberLite==='function'&&emberLite())return
 loadSceneImage('camp.webp')
 // Prioritize the next likely chapter, then the previous one.
 if(c<9)loadSceneImage(routesBackground[c+1])
 if(c>0)loadSceneImage(routesBackground[c-1])
}
function map(chosen=Math.min(p.stars.length,99)){
 if(typeof cleanupBattleFX==='function')cleanupBattleFX();
 return transitionScene(sceneArt(chosen),()=>{renderMap(chosen);warmSceneChapter(chosen)})
}
function renderMap(chosen){
 dialogue.stop()
 const c=chap(chosen),base=c*10,route=routes[c].map(([x,y])=>[x,18+(y-18)*.90]);shownStage=chosen
 const next=p.stars.length, stars=range(10).reduce((a,j)=>a+Math.max(0,Math.min(3,Number(p.stars[base+j])||0)),0)
 let line='',nodes=''
 route.forEach(([x,y],j)=>{
 const i=base+j
 let path='',locked=!testActive()&&i>next
 if(j){
 let [a,b]=route[j-1]
 // Use a gently curved segment in either travel direction.
 let dx=(x-a)*10,dy=(y-b)*5,len=Math.hypot(dx,dy),bend=Math.min(14,len*.12)*(j%2?1:-1)
 let ox=-dy/len*bend,oy=dx/len*bend
 path='M'+a*10+' '+b*5+' Q'+((a+x)*5+ox)+' '+((b+y)*2.5+oy)+' '+x*10+' '+y*5
 line+='<path d="'+path+'" stroke="#2c1b0ddd" stroke-width="6"/><path d="'+path+'" stroke="'+(locked?'#dfc298':'#ffdf68')+'" stroke-width="3.3" stroke-dasharray="2 8"/>'
 }
 nodes+='<button class="outpost '+(locked?'sealed':p.stars[i]?'clear':'now')+(i===chosen?' marked':'')+(j===9?' keep':'')+'" style="left:'+x+'%;top:'+y+'%" onclick="map('+i+')" aria-label="'+(i+1)+' '+tr(stages[i])+'">'+(j===9?bossFace(c):'<span>'+(i+1)+'</span>')+(locked?'<i></i>':'')+'<strong>'+tr(stages[i])+'</strong>'+(p.stars[i]?'<em class="mapStars" aria-hidden="true">'+range(Math.min(3,p.stars[i])).map(j=>'<span style="--spark-delay:'+j*.24+'s">★</span>').join('')+'</em>':'')+'</button>'
 })
 let locked=!testActive()&&chosen>next
 app.innerHTML='<section class="atlas chapter-'+c+'" style="--chapter-art:url('+routesBackground[c]+')"><header>'+btn('‹ '+t('Home','首頁'),'home()','roundel')+chapterNav(c)+'<div class="chapterStars'+(stars===30?' complete':'')+'" aria-label="'+t('Chapter stars','章節星數')+'"><span class="chapterStarIcon" aria-hidden="true">★</span><div><small>'+t('Chapter stars','章節星數')+'</small><strong>'+stars+' <span>/ 30</span></strong></div></div></header><svg class="road" viewBox="0 0 1000 500" preserveAspectRatio="none"><g fill="none" stroke-linecap="round">'+line+'</g></svg>'+nodes+'<footer><div class="atlasSide">'+(p.stars[chosen]===3&&!p.quick[chosen]?btn(t('3-Star Reward','三星獎勵'),'quickClaim('+chosen+')','roundel stageClaim'):'')+'</div>'+'<div class="stageSummary"><div class="stageIdentity"><small class="stageStatus">'+t('Stage ','關卡 ')+String(chosen+1).padStart(2,'0')+' · '+(locked?t('Clear stage ','先通過第 ')+chosen+t('',' 關'):p.stars[chosen]?t('Cleared','已通關'):t('Available','已開放'))+' <span class="stageStarCount">★ '+(p.stars[chosen]||0)+' / 3</span></small><h3>'+tr(stages[chosen])+'</h3></div><div class="stageGoals" role="list" aria-label="'+t('Three-star objectives','三星條件')+'">'+goalLabels(chosen).map(label=>'<div class="stageGoal" role="listitem"><span aria-hidden="true">★</span><span>'+label+'</span></div>').join('')+'</div></div>'+attemptAction(chosen,false,false,locked)+'</footer></section>'
}
function settings(){
 function opt(name,text,val){return '<label><span>'+text+'</span><input '+(name==='speech'?'data-voice="1"':'')+' aria-label="'+text+'" type="range" min="0" max="100" value="'+val+'" oninput="level(this,\''+name+'\')" onchange="if(this.dataset.voice)dialogue.cue(29,[0,1,6],6);else sound()"><output>'+val+'</output></label>'}
 function sw(name,text){return '<div class="setting"><span>'+text+'</span>'+btn(p[name]?t('On','開啟'):t('Off','關閉'),"toggle('"+name+"');settings()",'switch '+(p[name]?'litup':''))+'</div>'}
 app.innerHTML='<section class="study">'+btn('▷ '+t('Replay intro','重播序章'),'openPrologue(true)','roundel replay')+'<article><div class="sigil">'+icon(3)+'</div><h2>'+t('Settings','設定')+'</h2><div class="setting"><span>'+t('Language','顯示語言')+'</span>'+btn(p.zh?'繁體中文　⇄':'English　⇄',"toggle(\'zh\');settings()",'roundel')+'</div>'+sw('on',t('Master audio','總音效'))+opt('score',t('Music','背景音樂'),p.score??46)+opt('sfx',t('Sound effects','操作及戰鬥音效'),p.sfx??80)+opt('speech',t('English voices','英文語音'),p.voice?(p.speech??85):0)+btn(t('Done','完成'),'home()','crestbtn')+'</article></section>'
}
function level(input,k){p[k]=+input.value;if(k==="speech"){p.voice=p[k]>0;dialogue.stop()}input.nextElementSibling.value=input.value;play();save()}
