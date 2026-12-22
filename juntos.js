// Juntos: ajudar no café dos amigos e a meta da semana que todos enchem com corações
(()=>{
 if(typeof nvOk!=='function'||!nvOk())return;
 const PREM=[['bronze','Moedor de bronze'],['prata','Moedor de prata'],['ouro','Moedor de ouro']],CORA=10,CPRES=3;
 let M=null,mT=0,carregando=0,HOJE=null;
 const premioMeu=lv=>({c:80+lv*12,xp:15}),premioDele=lv=>({c:100+lv*15,xp:15});
 async function carrega(forca){if(!NV||carregando||!forca&&Date.now()-mT<45000)return;carregando=1;
  try{const[a,b]=await Promise.all([nvApi('rpc/meta_amigos',{metodo:'POST',corpo:{}}),nvApi('rpc/ajudas_hoje',{metodo:'POST',corpo:{}})]);if(a&&a.alvos)M=a;HOJE=new Set((b||[]).map(x=>typeof x==='string'?x:x.ajudas_hoje));mT=Date.now()}catch(e){mT=Date.now()}
  carregando=0;selo();if(sheet==='nuvem'&&nvAba==='amigos')renderSheet()}
 const prontos=()=>M&&M.ajudei?M.alvos.map((a,i)=>i+1).filter(n=>M.total>=M.alvos[n-1]&&!M.pegos.includes(n)):[];
 const bdOrig=nvBadge;nvBadge=function(){bdOrig.apply(this,arguments);selo()};
 function selo(){const b=$('socN');if(!b)return;const n=(nvRec||[]).length+(nvPedRec||[]).length+prontos().length;b.textContent=n;b.classList.toggle('on',n>0)}

 function cartao(){if(!M)return'<div class="jtC"><p class="note" style="margin:0">Carregando a meta da semana...</p></div>';
  const mx=M.alvos[2],pr=prontos();
  return`<div class="jtC"><div class="jtT"><b>💞 Meta da semana com amigos</b><span>${fmtN(M.total)} / ${fmtN(mx)} ❤️</span></div>
  <p>Você e seus amigos enchem juntos: ajudar um café vale ${CORA} ❤️ e mandar presente vale ${CPRES} ❤️. Zera toda segunda.</p>
  <div class="jtB"><i style="width:${Math.min(100,M.total/mx*100)}%"></i>${M.alvos.map((a,i)=>{const ok=M.total>=a,pg=M.pegos.includes(i+1);return`<button class="jtM ${ok?'ok':''} ${pg?'pg':''} ${pr.includes(i+1)?'pula':''}" data-jt="${i+1}" style="left:${a/mx*100}%" aria-label="${PREM[i][1]}">${chestSVG(PREM[i][0],34)}<em>${pg?'✓':a}</em></button>`}).join('')}</div>
  ${pr.length?`<button class="btn jtP" data-jt="${pr[0]}">Pegar ${PREM[pr[0]-1][1]}</button>`:M.total>=M.alvos[0]&&!M.ajudei?'<p class="jtA">Ajude pelo menos um amigo para poder pegar os prêmios.</p>':''}
  ${M.lista.length?`<div class="jtL">${M.lista.slice(0,6).map(p=>`<span class="${p.id===NV.id?'eu':''}">${nvEsc(p.id===NV.id?'Você':p.nome)} <b>${p.pts}</b></span>`).join('')}</div>`:'<p class="jtA">Ninguém começou ainda. Visite um amigo e ajude no café dele!</p>'}</div>`}
 const ntOrig=nuvemTela;
 nuvemTela=function(B){ntOrig.apply(this,arguments);if(!NV||nvAba!=='amigos'||!Array.isArray(nvAmigos)||!nvAmigos.length)return;carrega();
  const ch=B.querySelector('.chips');if(ch)ch.insertAdjacentHTML('afterend',cartao());
  B.querySelectorAll('.nvAmg').forEach(r=>{const b=r.querySelector('[data-nvvis]'),ja=HOJE&&HOJE.has(r.dataset.amg);if(!b||!HOJE)return;if(ja)b.insertAdjacentHTML('beforebegin','<span class="jtOk">🤝 Ajudou hoje</span>');else{b.textContent='🤝 Visitar e ajudar';b.classList.add('jtV')}})};
 $('shB').addEventListener('click',async e=>{const b=e.target.closest('[data-jt]');if(!b||sheet!=='nuvem')return;const n=+b.dataset.jt;
  if(M.pegos.includes(n))return toast('Você já pegou esse prêmio nesta semana');
  if(M.total<M.alvos[n-1])return toast(`${PREM[n-1][1]}: faltam ${fmtN(M.alvos[n-1]-M.total)} ❤️`);
  if(!M.ajudei)return toast('Ajude pelo menos um amigo para poder pegar os prêmios');
  if(b.disabled)return;b.disabled=true;
  try{if(await nvApi('rpc/meta_pegar',{metodo:'POST',corpo:{p_n:n}})===true){M.pegos.push(n);sfx('level');giveChest(PREM[n-1][0])}}catch(x){toast('Não deu para pegar agora. Tente de novo.')}
  selo();renderSheet()});

 // botão de ajudar durante a visita
 const vbOrig=nvVisBotao;
 nvVisBotao=async function(){await vbOrig.apply(this,arguments);pinta()};
 async function pinta(){const b=$('nvVis');if(!b||!VISITA||VISITA.pub||!NV)return;const id=VISITA.id;if(!(Array.isArray(nvAmigos)&&nvAmigos.some(a=>a.id===id)))return;
  if(!HOJE){await carrega(1);if(!VISITA||VISITA.id!==id||!HOJE)return}
  let el=$('nvAjuda');if(!el){el=document.createElement('button');el.id='nvAjuda';b.insertBefore(el,$('nvCafe')||$('nvVisAc')||$('nvVolta'))}
  const ja=HOJE.has(id),lim=!ja&&HOJE.size>=5;el.className=ja||lim?'':'verde';el.disabled=ja||lim;el.textContent=ja?'🤝 Você já ajudou hoje':lim?'Você já ajudou 5 amigos hoje':'🤝 Ajudar no café';
  el.onclick=()=>{if(visAjudando())return;visAjudar(()=>termina(id),(n,de)=>{el.disabled=true;el.className='faz';el.textContent=n<de?`👆 Toque nos balões: ${n} de ${de}`:'🎉 Tudo pronto!';b.classList.add('ajuda')})}}
 async function termina(id){$('nvVis')?.classList.remove('ajuda');if(!VISITA||VISITA.id!==id)return;const nome=VISITA.nome;let r='';
  for(let i=0;i<2&&!r;i++)try{r=await nvApi('rpc/ajudar',{metodo:'POST',corpo:{quem:id}})}catch(e){}
  if(!VISITA||!r){toast('Sem conexão: a ajuda não foi registrada. Tente de novo.');return pinta()}
  if(r==='ok'||r==='hoje')HOJE.add(id);
  if(r!=='ok'){toast(r==='hoje'?'Você já ajudou esse café hoje':r==='limite'?'Você já ajudou 5 amigos hoje':'Vocês ainda não são amigos');return pinta()}
  // o prêmio vai para o SEU café, que está guardado enquanto dura a visita
  const G=VISITA.S,p=premioMeu(G.lv);G.coins+=p.c;G.xp=(G.xp||0)+p.xp;G.stats=G.stats||{};G.stats.ajudas=(G.stats.ajudas||0)+1;
  if(M){M.total+=CORA;M.eu+=CORA;M.ajudei=true;const m=M.lista.find(x=>x.id===NV.id);if(m)m.pts+=CORA;else M.lista.push({id:NV.id,nome:G.name,pts:CORA})}mT=0;pinta();sfx('level');
  if(window.cvModal)cvModal('🤝','Você ajudou o '+nvEsc(nome)+'!',`<div class="jtR"><span>🪙 <b>+${fmtN(p.c)}</b> moedas</span><span>⭐ <b>+${p.xp}</b> XP</span><span>❤️ <b>+${CORA}</b> na meta da semana</span></div>Seu amigo também ganhou um agradecimento.`,'Legal!',()=>{})}

 // ajudas que os amigos fizeram no meu café
 let olhando=0;
 async function recebe(){if(olhando||!NV||!S||document.hidden||VISITA||ses!==1||tutOn()||edit||sheet||inicioPendente()||document.getElementById('splash')||jogoParado()||document.querySelector('#lvup.on,#news.on,#cfm.on,#loot.on,#cvM.on,#login.on,#nmM.on,#nvM.on,#nvBoas.on,#cxR.on'))return;olhando=1;
  try{const L=(await nvApi('rpc/ajudas_receber',{metodo:'POST',corpo:{}})||[]).map(x=>x&&x.nome).filter(Boolean);
   if(L.length){const p=premioDele(S.lv),c=p.c*L.length;S.coins+=c;gainXP(p.xp*L.length);coinPop();save();sfx('level');
    const q=[...new Set(L)],t=q.length>3?q.slice(0,3).join(', ')+' e mais '+(q.length-3):q.length>1?q.slice(0,-1).join(', ')+' e '+q[q.length-1]:q[0];
    cvModal('🤝','Ajudaram no seu café!',`<b>${nvEsc(t)}</b> ${q.length>1?'passaram aqui, limparam, regaram e arrumaram tudo.':'passou aqui, limpou, regou e arrumou tudo.'}<div class="jtR"><span>🪙 <b>+${fmtN(c)}</b> moedas</span><span>⭐ <b>+${p.xp*L.length}</b> XP</span></div>Que tal retribuir a visita?`,'Que amigos!',()=>{})}}catch(e){}
  olhando=0}
 setInterval(recebe,60000);let ini=0;const t0=setInterval(()=>{if(ses===1&&++ini>3){recebe();carrega();clearInterval(t0)}},2500);

 addEventListener('load',()=>{try{const en={'💞 Meta da semana com amigos':'💞 Weekly goal with friends','🤝 Ajudar no café':'🤝 Help the café','🤝 Você já ajudou hoje':'🤝 You already helped today','🎉 Tudo pronto!':'🎉 All done!','🤝 Visitar e ajudar':'🤝 Visit and help','🤝 Ajudou hoje':'🤝 Helped today','Você já ajudou 5 amigos hoje':'You already helped 5 friends today','Ajudaram no seu café!':'Friends helped your café!','Que amigos!':'Great friends!','moedas':'coins','Legal!':'Nice!','Termine de ajudar primeiro':'Finish helping first','Ajude pelo menos um amigo para poder pegar os prêmios.':'Help at least one friend to claim the prizes.','Ninguém começou ainda. Visite um amigo e ajude no café dele!':'Nobody has started yet. Visit a friend and help their café!','Seu amigo também ganhou um agradecimento.':'Your friend got a thank-you too.','Que tal retribuir a visita?':'How about returning the visit?'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}});
})();
