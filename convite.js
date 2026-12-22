// Convite de amigos: link pelo WhatsApp, amizade automática, bônus de 7 dias e prêmios por convite
(()=>{
 if(typeof nvOk!=='function'||!nvOk())return;
 const CV_SITE='https://darlingcafe.vercel.app',CV_KEY='dc-convite';
 const CV_PREMIOS=[
  {n:1,c:500,b:'prata',t:'500 moedas + moedor de prata'},
  {n:2,f:5,t:'5 fragmentos do Colar da amizade'},
  {n:3,c:1000,b:'ouro',t:'1.000 moedas + moedor de ouro'},
  {n:5,c:2000,f:5,t:'2.000 moedas + 5 fragmentos do Colar da amizade'},
  {n:10,c:5000,b:'diamante',t:'5.000 moedas + moedor de diamante'},
  {n:20,c:10000,b:'diamante',b2:1,t:'10.000 moedas + 2 moedores de diamante'}];
 let CV=null,cvBusy=0,cvTentou=0,cvPing='',cvUlt=0;

 // guarda o código que veio no link e limpa o endereço
 try{const u=new URL(location.href),c=(u.searchParams.get('c')||'').trim().toUpperCase();
  if(/^[A-Z0-9]{4,10}$/.test(c)){localStorage.setItem(CV_KEY,c);u.searchParams.delete('c');history.replaceState(null,'',u.pathname+(u.search||'')+u.hash)}}catch(e){}

 const cvHoje=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'});
 const cvYmd=d=>/^\d{4}-\d\d-\d\d$/.test(d)?d:new Date(d).toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'});
 const cvDias=(a,b)=>Math.round((Date.parse(cvYmd(b))-Date.parse(cvYmd(a)))/864e5);
 const cvBonus=()=>({c:Math.min(1500,150+15*(S.lv||1)),x:25});

 function cvEstado(r){
  const eu=NV.id,souPad=r.padrinho===eu,h=cvHoje(),dia=cvDias(r.criado,h)+1;
  const outroVisto=souPad?r.visto_convidado:r.visto_padrinho,meuPego=souPad?r.pego_padrinho:r.pego_convidado;
  const ontem=new Date(new Date(h+'T00:00:00Z')-864e5).toISOString().slice(0,10);
  if(r.quebrado)return{k:'perdido',dia};
  if(dia>7)return{k:'acabou',dia};
  if(outroVisto<ontem)return{k:'perdido',dia};
  if(meuPego===h)return{k:'pego',dia};
  return{k:'pronto',dia};
 }
 const cvOutro=r=>r.padrinho===NV.id?r.convidado:r.padrinho;
 const cvAceitos=()=>(CV||[]).filter(r=>r.padrinho===NV.id).length;
 const cvProntos=()=>(CV||[]).filter(r=>cvEstado(r).k==='pronto').length;
 const cvPremioPronto=()=>{const i=S.convPremio||0,p=CV_PREMIOS[i];return p&&cvAceitos()>=p.n?p:null};

 async function cvCarregar(){
  if(!NV)return;
  try{if(cvPing!==cvHoje()){await nvApi('rpc/convite_ping',{metodo:'POST',corpo:{}});cvPing=cvHoje()}
   CV=await nvApi('convites?select=*')||[];cvUlt=Date.now()}catch(e){CV=CV||[]}
  await cvNovos();
  cvAviso();
  if(sheet==='nuvem'&&nvAba==='amigos')renderSheet()
 }
// avisa quem convidou quando alguém novo entra pelo link
 async function cvNovos(){
  if(!NV||!CV)return;const meus=CV.filter(r=>r.padrinho===NV.id).sort((a,b)=>a.criado<b.criado?-1:1),visto=S.convVistos||0;
  if(meus.length<=visto)return;
  const novos=meus.slice(visto);S.convVistos=meus.length;save();nvAmigos=null;
  let nomes=[];try{const p=await nvApi('perfis?select=nome&id=in.('+novos.map(r=>r.convidado).join(',')+')');nomes=(p||[]).map(x=>x.nome)}catch(e){}
  const quem=nomes.length?nomes.map(n=>'<b>'+nvEsc(n)+'</b>').join(', '):(novos.length>1?novos.length+' amigos':'Um amigo');
  sfx('level');
  cvModal('🎉',novos.length>1?'Seus convites deram certo!':'Seu convite deu certo!',`${quem} ${novos.length>1||nomes.length>1?'entraram':'entrou'} pelo seu link. Vocês já são amigos e ganham bônus de amizade por 7 dias.${cvPremioPronto()?' E tem prêmio de convite esperando por você!':''}`,'Ver em Amigos',()=>window.cvAbrirConvite());
 }
 window.cvPend=()=>typeof NV!=='undefined'&&NV&&CV?cvProntos()+(cvPremioPronto()?1:0):0;
 let cvAvisou='';
 function cvAviso(){if(!CV||cvAvisou===cvHoje())return;const n=cvProntos(),p=cvPremioPronto();if(n||p){cvAvisou=cvHoje();setTimeout(()=>toast(n?'💞 Bônus de amizade disponível! Veja em Amigos':'🎉 Prêmio de convite esperando em Amigos!'),2500)}}

 // novo jogador que veio pelo link
 async function cvAceitar(){
  const cod=localStorage.getItem(CV_KEY);if(!cod||!NV||cvBusy||cvTentou>4)return;
  cvBusy=1;cvTentou++;
  try{const r=await nvApi('rpc/aceitar_convite',{metodo:'POST',corpo:{codigo:cod}});
   localStorage.removeItem(CV_KEY);
   const nm=r&&r.nome?r.nome:'seu amigo';
   if(r&&r.ok){sfx('level');cvModal('💞','Vocês agora são amigos!',`Você entrou pelo convite de <b>${nvEsc(nm)}</b>. Durante 7 dias vocês dois ganham um bônus de amizade por dia: é só entrar no jogo todo dia e pegar em Amigos.`);nvAmigos=null;CV=null;cvCarregar()}
   else if(r&&r.motivo==='antigo')toast('👥 Pedido de amizade enviado para '+nm+'. O bônus de convite é só para quem está começando.');
   else if(r&&r.motivo==='codigo')toast('Esse link de convite não vale mais.');
  }catch(e){}
  cvBusy=0
 }
 let cvAuto=0;
 setInterval(()=>{if(typeof NV==='undefined'||!S)return;if(!NV){if(!cvAuto&&localStorage.getItem(CV_KEY)&&localStorage.getItem('dc-aviso-conta')){cvAuto=1;nvConvidado(1)}return}if(localStorage.getItem(CV_KEY))cvAceitar();if((!CV||Date.now()-cvUlt>45000)&&!cvBusy){cvBusy=1;cvCarregar().finally(()=>cvBusy=0)}},3000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&NV&&cvPing!==cvHoje())cvCarregar()});

 window.cvModal=cvModal;
 function cvModal(ic,tt,tx,bt,fn){
  let m=$('cvM');if(!m){m=document.createElement('div');m.id='cvM';document.body.appendChild(m)}
  m.innerHTML=`<div class="bx"><div class="cvIc">${ic}</div><h3>${tt}</h3><p>${tx}</p><button class="ok">${bt||'Oba!'}</button></div>`;
  m.classList.add('on');m.querySelector('button').onclick=()=>{m.classList.remove('on');sfx('pop');if(fn)fn()}
 }

 // aviso da primeira tela para quem veio convidado
 const boasT=setInterval(()=>{const m=$('nvBoas');if(!m||!m.classList.contains('on'))return;clearInterval(boasT);
  if(localStorage.getItem(CV_KEY)&&!m.querySelector('.cvBoas'))m.querySelector('h3').insertAdjacentHTML('beforebegin','<div class="cvBoas">💞 Você foi convidado por um amigo! Escolha uma opção abaixo e vocês viram amigos na hora.</div>')},500);
 setTimeout(()=>clearInterval(boasT),60000);

 // compartilhar
 async function cvCodigo(){
  if(!NV){try{await nvConvidado()}catch(e){}}
  if(!NV){toast('Não deu para conectar agora. Tente de novo em instantes.');return''}
  if(!NV.codigo){try{const me=await nvApi('perfis?select=codigo&id=eq.'+NV.id);NV.codigo=me?.[0]?.codigo||'';nvGuarda()}catch(e){}}
  if(!NV.codigo){try{await nvEnviar();const me=await nvApi('perfis?select=codigo&id=eq.'+NV.id);NV.codigo=me?.[0]?.codigo||'';nvGuarda()}catch(e){}}
  return NV.codigo||''
 }
 const cvLink=c=>CV_SITE+'/?c='+c;
 const cvTexto=c=>`Vem jogar Darling Café comigo! ☕🍰 Monte sua cafeteria fofinha, atenda clientes e decore do seu jeito.\n\nEntra pelo meu link que a gente vira amigo na hora e ganha bônus de amizade por 7 dias:\n${cvLink(c)}\n\nMeu código: ${c}`;
 async function cvWhats(){const c=await cvCodigo();if(!c)return;sfx('pop');window.open('https://wa.me/?text='+encodeURIComponent(cvTexto(c)),'_blank')}
 async function cvCopiar(){const c=await cvCodigo();if(!c)return;try{await navigator.clipboard.writeText(cvTexto(c));toast('🔗 Convite copiado!')}catch(e){prompt('Copie o convite:',cvLink(c))}}
 async function cvOutros(){const c=await cvCodigo();if(!c)return;try{await navigator.share({title:'Darling Café',text:cvTexto(c)})}catch(e){}}
 window.cvAbrirConvite=()=>{nvAba='amigos';nvAmigos=null;openSheet('nuvem')};

 // pegar bônus e prêmios
 async function cvPegarBonus(id,b){
  b.disabled=true;
  try{const ok=await nvApi('rpc/convite_pegar',{metodo:'POST',corpo:{outro:id}});
   if(ok){const g=cvBonus();S.coins+=g.c;gainXP(g.x);save();hud();sfx('coin');toast(`💞 Bônus de amizade: +${fmtN(g.c)} moedas e +${g.x} XP`)}
   else toast('Esse bônus não está disponível agora.')}catch(e){toast('Não deu para pegar agora. Tente de novo.')}
  CV=null;await cvCarregar()
 }
 function cvPegarPremio(){
  const p=cvPremioPronto();if(!p)return;
  S.convPremio=(S.convPremio||0)+1;
  if(p.c)S.coins+=p.c;
  if(p.f){S.frag=S.frag||{};let m=0;for(let i=0;i<p.f;i++){if(nvTemSkin())m+=NV_PRESENTE;else{S.frag[NV_FRAG]=nvFrag()+1;if(nvFrag()>=NV_FRAG_N){S.petRoupas=S.petRoupas||[];S.petRoupas.push('amizade');delete S.frag[NV_FRAG];toast('💞 Colar da amizade liberado para os pets!')}}}S.coins+=m}
  save();hud();sfx('level');toast('🎉 Prêmio de convite: '+p.t);
  if(p.b){giveChest(p.b);if(p.b2)giveChest(p.b)}
  renderSheet()
 }

 // tela de amigos
 const ntOrig=nuvemTela;
 nuvemTela=function(B){
  ntOrig.apply(this,arguments);
  if(!NV||nvAba!=='amigos'||!Array.isArray(nvAmigos))return;
  const ac=CV?cvAceitos():0,i=S.convPremio||0,pr=cvPremioPronto(),prox=CV_PREMIOS[i];
  const trilha=CV_PREMIOS.map((p,k)=>`<div class="cvP ${k<i?'pego':pr&&k===i?'pronto':''}"><b>${p.n}</b><span>${k<i?'✓':p.b?'🎁':p.f?'💞':'🪙'}</span></div>`).join('');
  const card=document.createElement('div');card.className='cvCard';
  card.innerHTML=`<div class="cvTopo"><div class="cvEmoji">💌</div><div><div class="t">Convide amigos</div><div class="s">Quem entrar pelo seu link vira seu amigo na hora, e vocês dois ganham bônus de amizade por 7 dias.</div></div></div>
  <button class="cvWhats">${cvZap}Convidar pelo WhatsApp</button>
  <div class="cvLinha"><button class="btn b2" data-cv="copia">🔗 Copiar convite</button>${navigator.share?'<button class="btn b2" data-cv="outros">📤 Outro app</button>':''}</div>
  <div class="cvPremios"><div class="t">Prêmios de convite · <b>${ac}</b> aceito${ac===1?'':'s'}</div><div class="cvTrilha">${trilha}</div>
  <div class="s">${pr?'Pronto para pegar: '+pr.t:prox?`Próximo prêmio com ${prox.n} convite${prox.n>1?'s':''}: ${prox.t}`:'Você pegou todos os prêmios de convite!'}</div>
  ${pr?'<button class="btn" data-cv="premio">🎉 Pegar prêmio</button>':''}</div>`;
  const ch=B.querySelector('.chips');ch?ch.after(card):B.prepend(card);
  card.querySelector('.cvWhats').onclick=cvWhats;
  card.querySelectorAll('[data-cv]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.cv;if(k==='copia')cvCopiar();else if(k==='outros')cvOutros();else if(k==='premio')cvPegarPremio()});
  // bônus nos amigos convidados
  for(const r of CV||[]){
   const id=cvOutro(r),bt=B.querySelector(`[data-nvvis="${id}"]`);if(!bt)continue;
   const row=bt.closest('.row'),st=cvEstado(r),g=cvBonus();
   const tx={pronto:`💞 Bônus de amizade · dia ${st.dia} de 7`,pego:`💞 Bônus pego hoje · dia ${st.dia} de 7. Volte amanhã!`,perdido:'💔 Bônus de amizade perdido: alguém ficou um dia sem entrar',acabou:'💞 Os 7 dias de bônus de amizade acabaram'}[st.k];
   const d=document.createElement('div');d.className='cvTag '+st.k;d.textContent=tx;
   const s=row.querySelector('.s');(s||row).after(d);
   if(st.k==='pronto'){row.classList.add('cvAtivo');const b=document.createElement('button');b.className='btn cvBonus';b.innerHTML=`💞 Pegar bônus <small>+${fmtN(g.c)} 🪙 +${g.x} XP</small>`;b.onclick=e=>{e.stopPropagation();cvPegarBonus(id,b)};d.after(b)}
  }
  if(!CV||Date.now()-cvUlt>15000){cvUlt=Date.now();cvCarregar()}
 };

 // atalho no perfil
 if(typeof renderSheet==='function'){
  const rsOrig=renderSheet;
  renderSheet=function(){rsOrig.apply(this,arguments);
   if(sheet!=='perfil')return;const v=document.querySelector('#shB .pfVisual');if(!v||document.querySelector('#shB .cvPerfil'))return;
   const b=document.createElement('button');b.className='pfVisual cvPerfil';
   b.innerHTML=`<span class="pfVisAv cvAv">💌</span><span class="pfVisTx"><b>Convidar amigos</b><small>Mande seu link pelo WhatsApp e ganhem bônus juntos</small></span><span class="pfVisSeta">›</span>`;
   b.onclick=e=>{e.stopPropagation();sfx('pop');window.cvAbrirConvite()};v.after(b)};
 }

 const cvZap='<svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.7 14.7 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.4z"/></svg>';

 try{const en={'Convide amigos':'Invite friends','Convidar pelo WhatsApp':'Invite on WhatsApp','🔗 Copiar convite':'🔗 Copy invite','📤 Outro app':'📤 Other app','🎉 Pegar prêmio':'🎉 Claim reward','Convidar amigos':'Invite friends','Oba!':'Yay!','Vocês agora são amigos!':'You are now friends!'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
