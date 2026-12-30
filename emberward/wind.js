// Coordinates use the home illustration's 600-unit viewBox. Keep all clips
// stationary and inset far enough for the full excursion of each moving layer.
function windRanger(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const lite=typeof emberLite==='function'&&emberLite()
 const repeat='repeatCount="indefinite" calcMode="spline" keySplines=".42 0 .58 1;.42 0 .58 1"'
 // One continuous pose on a clean plate, including during idle.
 const plate=new Image(),weapon=new Image()
 plate.src='still.webp'
 weapon.src='grip.webp'
 const scene=app.querySelector('#main')
 Promise.all([plate.decode(),weapon.decode()]).then(()=>{
 if(!scene || !scene.isConnected || app.querySelector('.ranger'))return
 const cycle='begin="-5s" dur="12s" repeatCount="indefinite"'
 // Birds rise out of the valley, bank over the spires and fade into the sun.
 const flock=[[0,0,2.1,2.8],[.83,-16,1.5,2.55],[1.62,12,1.78,3.1],[2.45,-7,1.22,2.35]].slice(0,lite?2:4).map(([lag,dy,size,beat])=>{
   const wing=h=>`M0 0 Q2 ${h*.92} 7 ${h} L5 ${h*.8+.65} L5.4 ${h*.8+.9} Q3 ${h*.6+.45} 1 1Z`
   const feathers=[1,-1].map(side=>`<path transform="scale(${side} 1)" d="${wing(-2)}">
    <animate attributeName="d" dur="${beat}s" begin="-${.3+lag}s" repeatCount="indefinite" keyTimes="0;.1;.2;.30;.41;.53;.8;1" values="${[-2,-5,3,-5,3,-2,-1.6,-2].map(wing).join(';')}"/></path>`).join('')
   const timing=`begin="${1.2+lag}s" dur="19s" repeatCount="indefinite"`
   return `<g opacity="0" fill="#211b1a">
   <animate attributeName="opacity" ${timing} values="0;.98;.94;0;0" keyTimes="0;.035;.235;.31;1"/>
   <animateMotion ${timing} calcMode="linear" keyTimes="0;.31;1" keyPoints="0;1;1" path="M429 102 C395 72 377 89 342 64 S295 34 253 25"/>
   <g transform="translate(0 ${dy}) scale(${size})">
   <animateTransform attributeName="transform" additive="sum" type="rotate" values="-14;9;-8;4;-14" dur="5.6s" repeatCount="indefinite"/>
   ${feathers}<path d="M-2 0Q-1 -1.5 1 0L2 1.6 0 1Z"/></g></g>`
 }).join('')
 const pulse=(type,steps)=>`<animateTransform attributeName="transform" type="${type}" values="${steps}" keyTimes="0;.74;.77;.825;.853;.878;.96;1" ${cycle} calcMode="spline" keySplines="${Array(7).fill('.4 0 .28 1').join(';')}"/>`
 const sparks=Array.from({length:lite?4:19},(_,i)=>{
   const x=467+i*7,y=275+125*Math.pow(i/18,.78)
   return `<circle cx="${x}" cy="${y}" r="${1+i%3*.55}" fill="#fff3b3"><animateTransform attributeName="transform" type="translate" values="0 0;0 0;${-20-i%6*11} ${-38-i%5*24};0 0" keyTimes="0;.84;.95;1" ${cycle}/></circle>`
 }).join('')
 const salute=`<g transform="scale(.6666667)">
 <g>${pulse('rotate',[0,0,-1.4,16,16,17,0,0].map(a=>a+' 694 234').join(';'))}
 <image href="grip.webp" width="900" height="506.52" preserveAspectRatio="none"/>
 <path d="M475 269 L634 334 M663 346 L803 407" fill="none" stroke="#e2be88" stroke-width="1.1"/>
 <g opacity="0"><animate attributeName="opacity" values="0;0;.55;1;0;0" keyTimes="0;.79;.84;.876;.938;1" ${cycle}/>
 <path d="M451 275 Q487 253 512 328 Q525 365 596 393" fill="none" stroke="#ffae30" stroke-width="10" opacity=".32"/>
 <path d="M451 275 Q487 253 512 328 Q525 365 596 393" fill="none" stroke="#fff8bd" stroke-width="2.2"/>
 <path d="M451 241l4 29 24 5-24 3-4 30-4-30-25-3 25-5Z" fill="#fffbd2"/>
 ${sparks}</g></g></g>`
 const layers=[
  {id:'mantleFold',outline:'M444 110 Q451 87 481 85 L505 81 536 103 542 155 478 147 450 174 435 169Z',center:[489,114,64,37],move:'-.75 -3.6',duration:3.9},
  {id:'copperHair',outline:'M511 46 Q530 34 555 47 L576 44 564 55 551 59 565 73 554 88 529 78Z',center:[545,59,34,24],move:'2 -2.72',duration:3.1},
  {id:'capeFold',outline:'M486 145 L533 165 581 178 600 187 600 233 547 203 498 170Z',center:[566,192,76,36],move:'-1.36 -4.32',duration:4.7}
 ]
 const definitions=layers.map(({id,outline,center:[cx,cy,rx,ry]})=>
  `<clipPath id="${id}"><path d="${outline}"/></clipPath>
   <mask id="${id}Soft"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#softEdge)"/></mask>`).join('')
 const motion=layers.map(({id,move,duration},i)=>{
  const [x,y]=move.split(' ').map(Number)
  const steps=[[0,0],[x*.58,y*.78],[x,y],[x*.17,y*.38],[0,0]].map(a=>a.join(' ')).join(';')
  return `<g clip-path="url(#${id})"><g mask="url(#${id}Soft)">
    <g>${pulse("translate",`0 0;0 0;0 0;${i===1?6:2} -8;3 -5;5 -7;0 0;0 0`)}<use href="#rangerCloth"><animateTransform attributeName="transform" type="translate" values="${steps}" begin="-${i*.68}s" dur="${duration}s" keyTimes="0;.23;.43;.73;1" repeatCount="indefinite" calcMode="spline" keySplines=".37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1"/></use></g>
   </g></g>`}).join('')
 const strands=Array.from({length:matchMedia('(pointer:coarse)').matches?3:7},(_,i)=>{
  const y=45+i*2.25
  const curve=h=>`M516 ${y} C535 ${y+h*.38} 542 ${y+7} 553 ${y+3+h*.38} S575 ${y+h} 582 ${y-3+h*.76}`
  return `<path fill="none" stroke="#ffad54" opacity=".34" stroke-width=".44" d="${curve(10)}">
   <animate attributeName="d" begin="-${i*.18}s" dur="${3+i*.15}s" values="${[10,-6,10].map(curve).join(';')}" ${repeat}/></path>`
 }).join('')
 app.insertAdjacentHTML('afterbegin',`<div aria-hidden="true" class="ranger" style="background:url(still.webp) center top/cover no-repeat"><svg viewBox="0 0 600 337.68" preserveAspectRatio="xMidYMin slice">
 <defs>
 <linearGradient id="eyelid" x2="0" y2="1"><stop stop-color="#683016"/><stop offset=".68" stop-color="#ae6037"/><stop offset="1" stop-color="#6b321e"/></linearGradient>
 <radialGradient id="softEdge"><stop offset=".36" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
 ${definitions}
 <image id="rangerCloth" href="still.webp" width="600" height="337.68" preserveAspectRatio="none"/>
 </defs>
 ${flock}
 ${salute}
 ${lite?'':motion}
 <g clip-path="url(#copperHair)">${lite?'':strands}</g>
 <g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.52;.534;.547;.566;1" dur="5.7s" repeatCount="indefinite"/>
 <path fill="url(#eyelid)" d="M463.5 38.5 Q466 37 471.1 39.7 Q467.8 42.7 465.3 41.8Z"/>
 <path fill="#2a100b" d="M464 41 Q467 42 471 39.7 Q467.4 42.9 464 41"/></g>
 </svg><div style="position:absolute;inset:0;background:linear-gradient(90deg,#071713ef,#0a150e55 43%,transparent 75%),linear-gradient(transparent 70%,#050e0dcc)"></div></div>`)
 const art=app.querySelector('.ranger svg')
 if(art&&app.inert)art.pauseAnimations()
 if(lite&&art&&typeof art.setCurrentTime==='function'){
  let timer=0,observer,playing=false
  const visible=()=>art.isConnected&&!document.hidden&&!app.inert&&!app.querySelector('#box')
  const rest=()=>{clearTimeout(timer);art.pauseAnimations();art.setCurrentTime(0);playing=false}
  const stop=()=>{rest();observer?.disconnect();document.removeEventListener('visibilitychange',sync)}
  const start=()=>{if(!art.isConnected)return stop();if(!visible())return rest();art.setCurrentTime(0);art.unpauseAnimations();playing=true;timer=setTimeout(()=>{rest();if(visible())timer=setTimeout(start,13000)},7800)}
  const sync=()=>{if(!art.isConnected)return stop();if(!visible())return rest();if(!playing){clearTimeout(timer);timer=setTimeout(start,1500)}}
  observer=new MutationObserver(sync);observer.observe(app,{childList:true,attributes:true,attributeFilter:['inert']})
  document.addEventListener('visibilitychange',sync);rest();sync()
 }
 }).catch(()=>{})
}
