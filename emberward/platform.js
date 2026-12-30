let active=false,api=null,loading=false,muted=false
function syncGame(){
 const next=!!document.getElementById('arena')&&!document.getElementById('box')&&!document.hidden
 if(!api||loading||next===active)return
 try{next?api.gameplayStart():api.gameplayStop();active=next}catch{}
}
function attenuation(){
 let silent=muted||document.hidden
 document.getElementById('bg').muted=silent
 if(silent&&window.rewardAudio)rewardAudio.pause()
 if(silent)dialogue.stop()
 if(window.syncAudio)window.syncAudio(silent)
 syncGame()
}
new MutationObserver(syncGame).observe(document.getElementById('app'),{childList:true,subtree:true})
document.addEventListener('visibilitychange',attenuation)
window.addEventListener('resize',syncGame)
window.addEventListener('pagehide',()=>{if(active){active=false;api.gameplayStop()}})
window.addEventListener('pageshow',syncGame)
async function connectSDK(){
 try{
 await window.CrazyGames.SDK.init()
 api=window.CrazyGames.SDK.game
 if(document.readyState!=='complete'){api.loadingStart();loading=true}
 if(api.addSettingsChangeListener)api.addSettingsChangeListener(s=>{muted=!!s.muteAudio;attenuation()})
 muted=!!api.settings?.muteAudio;attenuation()
 if(loading){await new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));api.loadingStop();loading=false}
 syncGame()
 }catch(err){loading=false;console.info('Standalone play',err.message)}
}
if(window.CrazyGames?.SDK)connectSDK()
else if(!location.hostname.endsWith('chatgpt.site')&&!location.hostname.endsWith('chatgpt.com')&&!location.hostname.endsWith('chatgptusercontent.com')&&!location.hostname.endsWith('chatgpt-apps.com')&&location.hostname!=='127.0.0.1'&&location.hostname!=='coolhuang888.github.io'){
 const script=document.createElement('script')
 script.src='https://sdk.crazygames.com/crazygames-sdk-v3.js'
 script.onload=connectSDK
 document.head.appendChild(script)
}
