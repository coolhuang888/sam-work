// Mobile-first resource budget. Keep desktop art and game timing unchanged.
function emberLite(){
 return typeof matchMedia==='function'&&(matchMedia('(pointer: coarse)').matches||((typeof navigator!=='undefined'&&navigator.maxTouchPoints>0)&&matchMedia('(max-width: 1100px), (max-height: 540px)').matches))
}
if(typeof document!=='undefined'&&document.documentElement?.classList){
 const syncBudget=()=>document.documentElement.classList.toggle('ember-lite',emberLite())
 syncBudget()
 const coarse=matchMedia('(pointer: coarse)')
 coarse.addEventListener?.('change',syncBudget)
 // Visibility freezes decorative CSS; game state and SDK stay independent.
 const syncVisibility=()=>document.documentElement.classList.toggle('ember-hidden',!!document.hidden)
 document.addEventListener('visibilitychange',syncVisibility);syncVisibility()
}
