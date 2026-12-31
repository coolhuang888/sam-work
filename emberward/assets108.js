window.foes108=[]
window.roars108=[]
const hd108={}, pending108=new Map()
function asset108(key){
 if(!pending108.has(key))pending108.set(key,new Promise(resolve=>{
  const s=document.createElement('script')
  s.src=key+'.js'
  s.onload=()=>{s.remove();resolve(true)}
  s.onerror=()=>{s.remove();pending108.delete(key);resolve(false)}
  document.head.appendChild(s)
 }))
 return pending108.get(key)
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
