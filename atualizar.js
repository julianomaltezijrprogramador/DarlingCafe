// Atualização automática: confere a versão publicada e recarrega o jogo quando sai uma nova.
(()=>{
let novaVer=null,avisou=0;
async function conferir(){
 try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const j=await r.json();
  if(j&&j.v&&j.v!==APP_VER){novaVer=j.v;try{const reg=await navigator.serviceWorker?.getRegistration();reg&&reg.update()}catch(e){}tentar()}}catch(e){}
}
function tentar(){
 if(!novaVer)return;
 // não fica recarregando sem parar se o navegador ainda entregar arquivos antigos
 try{if(sessionStorage.getItem('dc-recarregou')===novaVer)return;sessionStorage.setItem('dc-recarregou',novaVer)}catch(e){}
 const ocupado=(typeof edit!=='undefined'&&edit)||(typeof PEND!=='undefined'&&PEND)||(typeof VISITA!=='undefined'&&VISITA)||(typeof sheet!=='undefined'&&sheet&&document.visibilityState==='visible'&&document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName));
 if(ocupado){setTimeout(tentar,4000);return}
 if(!avisou){avisou=1;try{toast('✨ Nova versão do Darling Café! Atualizando...')}catch(e){}}
 // só grava quem está com a vez: um aparelho parado não pode fingir que jogou agora
 try{if(typeof NV==='undefined'||!NV||ses===1)save()}catch(e){}
 setTimeout(()=>location.reload(),1500);
}
setInterval(conferir,90000);
setTimeout(conferir,8000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)conferir()});
})();
