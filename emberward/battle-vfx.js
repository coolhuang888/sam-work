// Shared, original transparent effects. Each card has an explicit visual identity.
// No new perpetual animation or particle loop; each node self-cleans.
const battleVfxCards={
 8:'ward',9:'fireball',10:'root',11:'lightning',104:'shock',105:'meteor',106:'tome',107:'heal',108:'rally',109:'frost',110:'spark',111:'greatWard',112:'shatter',113:'haste',114:'volley',115:'focus',116:'bless',117:'wave',118:'curse',119:'heal',120:'vortex',121:'doom',122:'iceArrow',123:'rallyWard',124:'swap',125:'cleanse',126:'phantom',127:'tome'
};
const battleVfxStyles={
 blade:['blade','#ffe6ac','blade'],arcane:['arcane','#bcafff','storm'],arrow:['arrows','#ffebb7','shot'],root:['root','#a4dc6e','root'],ward:['ward','#e8f4ff','ward'],greatWard:['ward','#ffde8c','ward',1.35],heal:['heal','#9df6c4','ward'],curse:['curse','#c77af3','storm'],frost:['frost','#a9e7ff','storm'],lightning:['lightning','#d9e6ff','storm'],fireball:['fire','#ff9b40','fire'],meteor:['fire','#ff792b','fire',1.28],spark:['fire','#ffdd7a','fire',.7],wave:['wave','#7ae1ed','storm'],shock:['shock','#e6bc70','blade'],rally:['rally','#ffda83','ward'],haste:['speed','#a3ebed','ward'],focus:['arcane','#dff5ff','ward',.85],bless:['heal','#fff3b6','ward',1.25],shatter:['ward','#ffbda6','blade'],volley:['arrows','#fff2c5','shot'],vortex:['curse','#b287f4','storm',1.3],doom:['lightning','#d27af9','storm',1.55],iceArrow:['frost','#b6efff','storm'],rallyWard:['ward','#ffcf7a','ward'],swap:['speed','#84f0dd','ward'],cleanse:['heal','#f5ffdd','ward'],phantom:['phantom','#b49bf8','storm'],tome:['tome','#ffdb8e','ward']
};
const battleVfxFiles=new Set(["blade", "arcane", "arrows", "root", "ward", "heal", "curse", "frost", "lightning", "fire", "wave", "shock", "rally", "speed", "phantom", "tome"]); // original alpha textures
function battleVfxNode(name,a,s,mult=1){
 const [art,color,,scale=1]=battleVfxStyles[name]||battleVfxStyles.arcane;
 const n=fx(a.x,a.y-s*.17,s*1.45*scale*mult);
 n.classList.add('forgeVfx','forgeVfx-'+art);n.style.setProperty('--vfx-color',color);
 if(battleVfxFiles.has(art)){n.classList.add('forgeVfxArt');n.style.backgroundImage='url(battle-vfx/'+art+'.webp)'}
 else n.innerHTML='<i></i><b></b><em></em>';
 return n;
}
function battleVfxBeat(name,a,s,dir=1,delay=0){
 const [,color,impact]=battleVfxStyles[name]||battleVfxStyles.arcane;
 if(document.hidden)return Promise.resolve();
 const n=battleVfxNode(name,a,s),d=fast?180:430;
 if(name==='shatter')n.classList.add('forgeShatter');if(name==='doom')n.classList.add('forgeDoom');if(name==='vortex')n.classList.add('forgeVortex');
 const falling=['meteor','lightning','doom','volley'].includes(name);
 const upward=['heal','bless','rally','cleanse','tome','phantom'].includes(name);
 const spinning=['vortex','swap','curse'].includes(name);
 const moving=['wave','shock','haste'].includes(name);
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const start=falling?'translateY(-45%) scale(.7)':upward?'translateY(16%) scale(.55)':moving?'translateX('+(-dir*28)+'%) scale(.65)':'scale(.5)';
 const end=upward?'translateY(-24%) scale(1.12)':moving?'translateX('+(dir*38)+'%) scale(1.15)':spinning?'rotate(75deg) scale(1.22)':'scale(1.18)';
 const frames=reduced?[{opacity:0},{opacity:.8,offset:.3},{opacity:0}]:[{opacity:0,transform:start},{opacity:1,transform:'scale(1)',offset:.26},{opacity:.85,transform:'scale(1.02)',offset:.53},{opacity:0,transform:end}];
 const run=()=>{if(!n.isConnected)return Promise.resolve();window.emberImpact?.(a.x,a.y-s*.13,s,impact,dir);return animate(n,frames,d,true)};
 if(delay>0){n.style.opacity='0';return new Promise(resolve=>setTimeout(()=>resolve(run()),delay))}
 return run();
}
async function battleVfxCast(i,k,e=0,first=null){
 const name=battleVfxCards[i];if(!name)return;
 const battle=g,cell=$('k'+k),hero=$('hero'+e);if(!cell)return;
 const base=center(cell),s=base.size,dir=e?-1:1,scope=spellDefs[i][0];
 const points=spellTargets(i,k,e).map(u=>$('k'+u.k)).filter(Boolean).map(center);
 if(name==='swap'&&first!=null&&$('k'+first))points.push(center($('k'+first)),base);
 const targets=points.length?points:[['hero','draw','search'].includes(scope)&&hero?center(hero):base];
 const source=hero?center(hero):base;
 if(['fireball','iceArrow'].includes(name)){
  const shot=fx(source.x,source.y-s*.12,s*.28);shot.classList.add('emberBolt',name==='iceArrow'?'battleArrow':'battleFlame');if(name==='iceArrow')shot.style.filter='hue-rotate(160deg) saturate(1.4)';
  const dx=base.x-source.x,dy=base.y-source.y,angle=Math.atan2(dy,dx);
  await animate(shot,[{opacity:.8,transform:'rotate('+angle+'rad)'},{opacity:1,transform:pos(dx,dy)+' rotate('+angle+'rad)'}],fast?120:300,true);
  if(g!==battle||!$('arena'))return;
 }
 // Target-area spells show each occupied tile; no unrelated tiles get effects.
 // Stagger small bursts, cap at the board's maximum 27 cells.
 await Promise.all(targets.slice(0,27).map((a,j)=>battleVfxBeat(name,a,s,dir,fast?0:Math.min(90,j*12))));
}
