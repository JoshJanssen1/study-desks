// Install and offline support (web version only).
{
const card=document.getElementById('install'),txt=document.getElementById('instTxt'),btns=document.getElementById('instBtns');
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let deferred=null;
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
function show(){
  if(standalone||!card)return;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(deferred){txt.textContent='Add '+EX.name+' to your home screen or desktop. It opens like an app and works offline once loaded.';btns.innerHTML='<button class="pri" id="instGo">Install</button>';card.hidden=false;
    document.getElementById('instGo').onclick=async()=>{deferred.prompt();await deferred.userChoice.catch(()=>{});deferred=null;card.hidden=true}}
  else if(ios){txt.textContent='On iPhone or iPad: tap the Share button in Safari, then “Add to Home Screen”. It opens like an app and works offline once loaded.';btns.innerHTML='';card.hidden=false}
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;show()});
addEventListener('appinstalled',()=>{card.hidden=true});
show();
}
