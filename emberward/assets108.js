window.foes108=[]
window.roars108=[]
const hd108={}, pending108=new Map()
function asset108(key){
 if(!pending108.has(key)){
  let finish
  const job=new Promise(resolve=>{finish=resolve})
  pending108.set(key,job)
  const s=document.createElement('script');let done=false
  const complete=ok=>{
   if(done)return;done=true;clearTimeout(timer);s.onload=s.onerror=null;s.remove()
   if(!ok&&pending108.get(key)===job)pending108.delete(key)
   finish(ok)
  }
  const timer=setTimeout(()=>complete(false),6500)
  s.src=key+'.js';s.async=true
  s.onload=()=>complete(true);s.onerror=()=>complete(false)
  try{document.head.appendChild(s)}catch{complete(false)}
 }
 return pending108.get(key)||Promise.resolve(false)
}
function prepare108(c){
 if(c>=0&&c<10)asset108('foe108-'+c)
}
function enemy108(i){
 const src=window.foes108[chap(i)]?.[i%10]
 return src?'<img src="'+src+'" alt="">':legacyCardImg(foes[i])
}
function hdSource108(url){
 const key=/^scenes\/chapter-(\d+)\.webp$/.exec(url)
 const boss=/^boss-0([1457])\.webp$/.exec(url)
 return key&&+key[1]>1?'land108-'+key[1]:boss?'lord108-'+boss[1]:null
}
