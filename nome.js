// Nome do café obrigatório: quem ainda está com o nome padrão precisa escolher um nome próprio
(()=>{
 const sem=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const PADRAO=['darling cafe','meu querido cafe','cafe cantinho',''];
 const nomePadrao=n=>PADRAO.includes(sem(n));
 const IDEIAS=['Cantinho Aconchego','Café Florescer','Xícara Feliz','Grão Dourado','Doce Pausa','Café da Esquina','Aroma da Manhã','Café Cheirinho','Pão & Prosa','Café Nuvem Doce','Bule Encantado','Café Recanto'];
 function validar(t){
  t=String(t||'').replace(/\s+/g,' ').trim();
  if(t.length<3)return{erro:'O nome precisa ter pelo menos 3 letras.'};
  if(t.length>20)return{erro:'Use no máximo 20 letras.'};
  if(nomePadrao(t)||sem(t).includes('darling cafe'))return{erro:'Escolha um nome só seu, diferente de Darling Café.'};
  return{ok:t}
 }
 window.nomeValido=validar;

 let aberto=0;
 const livre=()=>{const sp=$('splash');if(sp&&sp.isConnected&&getComputedStyle(sp).display!=='none')return false;
  return !document.querySelector('#nvBoas.on,#cvM.on,#loot.on,#cxR.on')&&!(typeof VISITA!=='undefined'&&VISITA)};
 function abrir(){
  if(aberto)return;aberto=1;
  let m=$('nmM');if(!m){m=document.createElement('div');m.id='nmM';document.body.appendChild(m)}
  const ideias=[...IDEIAS].sort(()=>Math.random()-.5).slice(0,3);
  m.innerHTML=`<div class="bx"><div class="nmIc">☕</div><h3>Como vai se chamar o seu café?</h3>
  <p>Esse nome aparece na placa, no ranking e para os seus amigos.</p>
  <input id="nmIn" maxlength="20" placeholder="Ex.: ${ideias[0]}" autocomplete="off">
  <div class="nmIdeias">${ideias.map(t=>`<button data-nmi="${t}">${t}</button>`).join('')}<button data-nmi="?">🎲 Outro</button></div>
  <div class="nmErro" id="nmErro"></div>
  <button class="ok" id="nmOk">Abrir meu café</button></div>`;
  m.classList.add('on');document.body.classList.add('nmOn');
  const inp=$('nmIn'),er=$('nmErro');setTimeout(()=>inp.focus(),300);
  m.querySelectorAll('[data-nmi]').forEach(b=>b.onclick=()=>{sfx('pop');let t=b.dataset.nmi;if(t==='?')t=IDEIAS[Math.floor(Math.random()*IDEIAS.length)];inp.value=t;er.textContent=''});
  const salvar=()=>{
   const v=validar(inp.value);if(v.erro){er.textContent=v.erro;sfx('pop');inp.focus();return}
   S.name=v.ok;S.nomeEscolhido=1;save();hud();
   try{if(typeof NV!=='undefined'&&NV&&typeof nvEnviar==='function')nvEnviar().catch(()=>{})}catch(e){}
   m.classList.remove('on');document.body.classList.remove('nmOn');aberto=0;sfx('level');
   toast('☕ Bem-vindo ao '+v.ok+'!');if(typeof renderBar==='function')renderBar();
  };
  $('nmOk').onclick=salvar;inp.onkeydown=e=>{if(e.key==='Enter')salvar()};
 }
 window.nomePendente=()=>!!S&&nomePadrao(S.name);
 setInterval(()=>{if(!S||aberto||!nomePadrao(S.name)||!livre()||sheet)return;
  // jogador novo: só depois de escolher entre conta e convidado
  if(window.contaPendente&&contaPendente())return;
  abrir()},700);

 // o campo de nome do perfil também não aceita o nome padrão
 document.addEventListener('click',e=>{const b=e.target.closest('[data-pf="nome"]');if(!b)return;const i=$('pfNome');if(!i)return;
  const v=validar(i.value);if(v.erro){e.stopPropagation();e.preventDefault();toast(v.erro)}else i.value=v.ok},true);

 try{const en={'Como vai se chamar o seu café?':'What will your café be called?','Esse nome aparece na placa, no ranking e para os seus amigos.':'This name shows on the sign, in the ranking and to your friends.','Abrir meu café':'Open my café','🎲 Outro':'🎲 Another'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
