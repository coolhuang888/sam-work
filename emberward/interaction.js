const stage=$('stage')
function local(x,y){let r=stage.getBoundingClientRect();return innerHeight>innerWidth?{x:y-r.top,y:r.right-x}:{x:x-r.left,y:y-r.top}}
function center(el){let r=el.getBoundingClientRect();return {...local(r.x+r.width/2,r.y+r.height/2),size:Math.min(r.width,r.height)}}
function fx(x,y,w,html=''){let n=document.createElement('div');n.className='fx';n.innerHTML=html;Object.assign(n.style,{left:x-w/2+'px',top:y-w/2+'px',width:w+'px',height:w+'px'});stage.append(n);return n}
async function animate(n,frames,d,remove=false){try{await n.animate(frames,{duration:d,easing:'linear',fill:'forwards'}).finished}finally{if(remove)n.remove()}}
const pos=(x,y)=>'translate('+x+'px,'+y+'px)'
function effect(id,msg){let el=$(id);if(!el)return;let {x,y,size}=center(el),v=fx(x,y-size*.22,size,msg);v.style.cssText+=';text-align:center;font:bold '+size*.4+'px Georgia;color:#fff0a3;text-shadow:0 2px 4px black;z-index:44'
animate(v,[{transform:pos(0,0)},{transform:pos(0,-size*.65),opacity:0}],710,true)
if(el.classList.contains('portrait')){
 const bar=el.querySelector('b')
 if(bar&&!matchMedia('(prefers-reduced-motion: reduce)').matches)bar.animate([{color:'#ffe4aa'},{color:'#ff9786'},{color:'#ffe4aa'}],300)
}else el.classList.add('flash')
burst(x,y,size,'#ffda74',9)}
function burst(x,y,s,color,count){window.emberSparks?.(x,y,s,color,count)}
async function walk(a,b){
 const src=$('k'+a),dst=$('k'+b),unit=src.firstElementChild
 if(!unit||!dst)return
 const A=center(src),B=center(dst),duration=fast?190:340+Math.abs(a%9-b%9)*85
 unit.classList.add('march')
 unit.style.willChange='transform'
 const motion=unit.animate([{transform:'translate3d(0,0,0)'},{transform:'translate3d('+(B.x-A.x)+'px,'+(B.y-A.y)+'px,0)'}],{duration,easing:'cubic-bezier(.24,.14,.69,.94)',fill:'forwards'})
 try{
  await motion.finished
  if(src.isConnected&&dst.isConnected&&unit.parentNode===src&&!dst.firstElementChild){
   if(dst.moveBefore)dst.moveBefore(unit,null)
   else dst.appendChild(unit)
   dst.dataset.pose=src.dataset.pose
   src.dataset.pose=''
  }
 }finally{
  motion.cancel()
  unit.classList.remove('march')
  unit.style.willChange=''
 }
}
async function strike(u,v){let a=$('k'+u.k),A=center(a),B=center(v?$('k'+v.k):$('hero'+(1-u.e))),s=A.size
 a.classList.add('cast-on')
 const shot=Math.abs(A.x-B.x)>s*1.55&&effectiveRange(u)>1,dir=u.e?-1:1
 const contact=()=>window.emberImpact?.(B.x,B.y-s*.13,s,shot?'shot':'blade',dir)
 if(shot){
  const n=fx(A.x,A.y-s*.13,s*.17),angle=Math.atan2(B.y-A.y,B.x-A.x)
  n.classList.add('emberBolt')
  await animate(n,[0,1].map(t=>({transform:pos((B.x-A.x)*t,(B.y-A.y)*t)+' rotate('+angle+'rad)'})),fast?90:230,true)
  contact()
 }else{
  const duration=fast?90:200
  setTimeout(contact,duration*.52)
  await animate(a.firstChild,[{transform:pos(0,0)},{transform:pos(s*.26*dir,-s*.07)},{transform:pos(0,0)}],duration)
 }
}
function spellArt(id,x,y,size){
 const n=fx(x,y,size);n.classList.add('magic');if(id===0||id===1)n.classList.add('realFire',id?'bolt108':'impact108');else if(id===2){n.classList.add('shieldCast');n.style.backgroundImage='url(shield-glow.png)'}else n.style.backgroundImage='url(v'+id+'.webp)';return n
}
async function cast(id,k){
 const {x,y,size:s}=center($('k'+k)),d=fast?320:620,src=center($('hero0'))
 dialogue.fx(({9:3,10:4,11:5})[id]??6)
 if(id===9){
  const fire=spellArt(1,src.x,src.y,s*1.7)
  const frames=range(32).map(j=>{let t=j/31,dx=(x-src.x-.45*s)*t,dy=(y-src.y)*t-Math.sin(t*Math.PI)*s*.94
   if(j%2===0)window.emberSparks?.(src.x+dx,src.y+dy,s*.24,j%4?'#ff9a28':'#ff5116',2,t*d)
   return {transform:pos(dx,dy)+' rotate('+((t-.5)*40)+'deg)'}})
  await animate(fire,frames,d,true);sound(122,.49,28)
  window.emberImpact?.(x,y,s,'fire');burst(x,y,s*1.7,'#ff982f',36)
  const boom=spellArt(0,x,y-s*.42,s*2.3)
  animate(boom,[{transform:'scale(.3)',opacity:.95},{transform:'scale(1.12)',offset:.27},{opacity:0,transform:'translateY(-25%)'}],930,true)
  const ash=fx(x,y,s*1.15,flames())
  animate(ash,[{opacity:1},{opacity:.8,offset:.5},{opacity:0}],1550,true)
  await wait(130)
 }else if(id===10){
  let vine=fx(x,y,s*1.05,vines());vine.style.background='radial-gradient(ellipse,#a3d53c44,transparent 70%)'
  window.emberImpact?.(x,y,s,'root');burst(x,y+.3*s,s,'#c6ff6b',22)
  await animate(vine,[{transform:'scale(.65) translateY(20%)'},{transform:'scale(1.08)'},{transform:'scale(.96)'}],fast?510:870,true)
 }else if(id===8){
  window.emberImpact?.(x,y,s,'ward');burst(x,y,s,'#c4ffff',23)
  await animate(spellArt(2,x,y,s*1.9),[{transform:'scale(.15) rotate(-90deg)'},{transform:'scale(1) rotate(0deg)',offset:.65},{transform:'scale(.68) rotate(40deg)'}],d,true)
 }else{
  const targets=g.units.filter(v=>v.e&&lane(v.k)===lane(k)).map(v=>center($('k'+v.k)))
  await Promise.all(targets.map(async a=>{
   window.emberImpact?.(a.x,a.y,s,'storm');burst(a.x,a.y,s,'#be99ff',18)
   await animate(spellArt(3,a.x,y-s*1.15,s*3.15),[0,1,.4,1,.3,1,0].map(opacity=>({opacity})),d,true)
  }))
 }
}
// Original transparent spell VFX. Physical effects use the actual target list;
// fireball, falling meteor and lightning deliberately have different timing.
function cleanupBattleFX(){stage.querySelectorAll?.(':scope > .fx').forEach(n=>n.remove())}
async function castSpellGrowth(i,k,e=0){
 const battle=g,still=()=>g===battle&&!!$('arena'),def=spellDefs[i],cell=$('k'+k)
 if(!def||!cell)return
 const kind=def[1],scope=def[0],base=center(cell),s=base.size,fastMs=fast?130:300
 const points=spellTargets(i,k,e).map(u=>$('k'+u.k)).filter(Boolean).map(center)
 const targets=points.length?points:[scope==='hero'||scope==='draw'?center($('hero'+e)||cell):base]
 const impact=(a,color,klass)=>{window.emberImpact?.(a.x,a.y,s,klass);burst(a.x,a.y,s,color,16)}
 if(kind==='fire'){
  const src=center($('hero'+e)||cell),node=spellArt(1,src.x,src.y,s*1.5)
  const d=fast?180:420
  await animate(node,range(18).map(j=>{const t=j/17,dx=(base.x-src.x)*t,dy=(base.y-src.y)*t-Math.sin(t*Math.PI)*s*.78;return {transform:pos(dx,dy)+' rotate('+((t-.5)*30)+'deg)'}}),d,true)
  if(!still())return
  impact(base,'#ff982f','fire')
  const fire=spellArt(0,base.x,base.y-s*.28,s*1.7)
  await animate(fire,[{transform:'scale(.35)',opacity:1},{transform:'scale(1.1)',opacity:1,offset:.3},{transform:'scale(1.24)',opacity:0}],fastMs,true)
 }else if(kind==='meteor'){
  await Promise.all(targets.map(async(a,j)=>{
   const trail=spellArt(1,a.x+s*.65,a.y-s*1.45,s*1.25)
   await animate(trail,[{transform:'translate(0,0) rotate(45deg)',opacity:.8},{transform:pos(-s*.65,s*1.45)+' rotate(45deg)',opacity:1}],fastMs+j*12,true)
   if(!still())return
   impact(a,'#ff7b30','fire')
   const hit=spellArt(0,a.x,a.y-s*.22,s*1.8)
   await animate(hit,[{transform:'scale(.35)',opacity:1},{transform:'scale(1.12)',opacity:1,offset:.28},{transform:'scale(1.3)',opacity:0}],fast?180:520,true)
  }))
 }else if(kind==='lightning'){
  await Promise.all(targets.map(async(a,j)=>{
   const node=fx(a.x,a.y-s*.62,s*2.1,'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M58 1 32 29 57 38 25 73 49 68 46 99 83 54 57 57 78 22 55 27 68 1" fill="#b8d9ff" stroke="#f9fbff" stroke-width="2"/><path d="m45 30-22 8 7 19m34-6 21 15-10 14" fill="none" stroke="#cba9ff" stroke-width="3" stroke-linecap="round"/></svg>')
   node.classList.add('spellLightning121');impact(a,'#bc9aff','storm')
   await animate(node,[{opacity:0,transform:'scale(.84)'},{opacity:1,transform:'scale(1)',offset:.17},{opacity:.15,offset:.35},{opacity:1,offset:.48},{opacity:0,transform:'scale(1.08)'}],fastMs+j*10,true)
  }))
 }else{
  const root=kind==='root'||kind==='vortex',ward=['shield','heal','bless','heroHeal','rally','move','range','draw'].includes(kind),color=root?'#b7e969':kind==='freeze'?'#91d6ff':ward?'#a9f2cf':'#e6d1ff'
  await Promise.all(targets.map(async(a)=>{
   impact(a,color,root?'root':ward?'ward':'storm')
   if(root){const node=fx(a.x,a.y,s*1.1,vines());await animate(node,[{opacity:.2,transform:'scale(.7)'},{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.03)'}],fastMs,true)}
   else{const node=fx(a.x,a.y,s*1.6,'<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="33" fill="none" stroke="'+color+'" stroke-width="3"/><path d="m50 4 4 34 34 12-34 5-4 41-5-41-33-5 33-12z" fill="'+color+'" fill-opacity=".78"/></svg>');node.classList.add('spellPulse121');await animate(node,[{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1)',offset:.32},{opacity:0,transform:'scale(1.28)'}],fastMs,true)}
  }))
 }
}

let drag=null,block=false
document.addEventListener('pointerdown',e=>{
 if(!g||drag||!e.isPrimary||e.button!==0)return;block=false
 let rail=e.target.closest('#handRail');if(!rail)return
 let card=e.target.closest('.card'),a=local(e.clientX,e.clientY)
 let j=card?[...rail.children].indexOf(card):-1
 drag={card,rail,j,x:a.x,y:a.y,id:e.pointerId,scroll:rail.scrollLeft,canPlay:card&&!card.disabled&&cardPlayState(g.hand[j])==='playable'}
 ;(card||rail).setPointerCapture(e.pointerId)
})
function locate(e){let el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.cell');return el&&legal(+el.id.slice(1))?el:null}
document.addEventListener('pointermove',e=>{
 let d=drag;if(!d||d.id!==e.pointerId)return
 let a=local(e.clientX,e.clientY),dx=a.x-d.x,dy=a.y-d.y
 if(d.mode==='scroll'){d.rail.scrollLeft=d.scroll-dx;return}
 if(!d.ghost){
 if(Math.hypot(dx,dy)<7)return
 if((Math.abs(dx)>Math.abs(dy)*1.1&&d.rail.scrollWidth>d.rail.clientWidth)||!d.canPlay){d.mode='scroll';d.rail.scrollLeft=d.scroll-dx;return}
 if(!d.canPlay)return
 play();uiCue('select');d.ghost=d.card.cloneNode(true);d.ghost.removeAttribute('onclick');d.ghost.classList.remove('sel','playable');d.ghost.classList.add('ghost');d.ghost.style.fontSize=getComputedStyle(d.card).fontSize;d.ghost.style.width=d.card.offsetWidth+'px';d.ghost.style.height=d.card.offsetHeight+'px';for(let j=0;j<d.card.children.length;j++){
 const a=d.card.children[j],b=d.ghost.children[j]
 b.style.fontSize=getComputedStyle(a).fontSize
 if(a.tagName==='SPAN')Object.assign(b.style,{position:'absolute',left:a.offsetLeft+'px',top:a.offsetTop+'px',width:a.offsetWidth+'px',height:a.offsetHeight+'px'})
 }stage.append(d.ghost);d.card.classList.add('dragging');select=d.j;from=-1;refreshTiles();$('hint').innerHTML=cardHint(g.hand[select],null,handRank(select));const arena=$('arena');if(arena)arena.lastHint=null}
 d.ghost.style.left='0';d.ghost.style.top='0';d.ghost.style.setProperty('transform','translate3d('+a.x+'px,'+a.y+'px,0) translate(-50%,-102%) scale(.86)','important')
 const target=locate(e);if(d.aim!==target){d.aim?.classList.remove('aim');target?.classList.add('aim');d.aim=target}
})
function release(e){if(!drag||e.pointerId!==drag.id)return
 let d=drag;drag=null;if(d.mode==='scroll'){block=true;return}if(!d.ghost)return
 block=true;d.aim?.classList.remove('aim');d.ghost.remove();d.card.classList.remove('dragging')
 let el=e.type==='pointerup'&&locate(e);if(el){play();tile(+el.id.slice(1))}else{select=-1;draw()}}
for(let name of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(name,release,true)
document.addEventListener('click',e=>{if(block){block=false;e.preventDefault();e.stopImmediatePropagation()}},true)
// After the drag click guard so a synthetic release click does not play a second cue.
document.addEventListener('click',buttonFeedback,true)
function scrollHand(dir){const rail=$('handRail');rail?.scrollBy({left:dir*Math.max(80,rail.clientWidth*.60),behavior:'smooth'})}
document.addEventListener('wheel',e=>{const rail=e.target.closest('#handRail');if(rail&&rail.scrollWidth>rail.clientWidth){e.preventDefault();rail.scrollLeft+=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY}},{passive:false})
document.addEventListener('dragstart',e=>e.preventDefault())
for(const file of (typeof emberLite==='function'&&emberLite()?[]:[...[0,1,2,3,4,5,6,7,12,13,14,15].map(n=>'u'+n), 'v0','v1','v3'])){let asset=new Image();asset.src=file+'.webp';if(file.startsWith('v'))asset.decode?.().catch(()=>{})}

const shieldTexture=new Image();shieldTexture.src='shield-glow.png'

// Small in-world skill cue; never covers a card or intercepts pointer input.
function skillFX(k,name,glyph,q){
 const el=$('k'+k);if(!el)return
 const {x,y,size}=center(el),count=stage.querySelectorAll('.skillFloat[data-tile="'+k+'"]').length
 if(count>=2)return
 const n=fx(x,y-size*(.38+count*.23),size*1.75)
 n.classList.add('skillFloat','q'+q);n.dataset.tile=k;n.textContent=glyph+' '+name
 animate(n,[{opacity:0,transform:'translateY(4px) scale(.92)'},{opacity:1,transform:'translateY(0) scale(1)',offset:.18},{opacity:1,transform:'translateY(-8px)',offset:.65},{opacity:0,transform:'translateY(-20px)'}],1150,true)
}

// Keep iOS native editing controls available in the deck search field.
function guardGameSelection(event){
 const el=event.target
 if(!el?.closest?.('#stage, #prologue')||el.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'))return
 if(event.cancelable)event.preventDefault()
}
for(const type of ['selectstart','contextmenu'])document.addEventListener(type,guardGameSelection,true)
