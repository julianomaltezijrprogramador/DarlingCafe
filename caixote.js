// Moedor da vovó: o moedor mais simples, enche de grãos 1 vez a cada 15 min e guarda até 2
(()=>{
 const CX_MS=15*60*1000,CX_MAX=2;
 CHESTS.caixote={n:'Moedor da vovó',s:'moedor da vovó',c:['#c49465','#8e6440']};
 CHCFG.caixote={c:[10,30],m:[.12,1],cm:0,fr:[0,0,0],xp:2};

 const cxSVG=(sz,cls)=>moedorSVG('caixote',sz,cls);

 function cxAtualiza(){
  if(!S)return 0;
  const agora=Date.now();
  if(!S.caixa||typeof S.caixa.n!=='number')S.caixa={n:1,t:agora};
  const c=S.caixa;
  if(c.t>agora)c.t=agora;
  if(c.n>=CX_MAX){c.t=agora;return c.n}
  const iPassou=Math.floor((agora-c.t)/CX_MS);
  if(iPassou>0){c.n=Math.min(CX_MAX,c.n+iPassou);c.t=c.n>=CX_MAX?agora:c.t+iPassou*CX_MS}
  return c.n
 }
 const cxPerc=()=>S.caixa.n>=CX_MAX?100:Math.min(100,(Date.now()-S.caixa.t)/CX_MS*100);
 const cxFalta=()=>{const iMs=Math.max(0,CX_MS-(Date.now()-S.caixa.t)),iMin=Math.floor(iMs/60000),iSeg=Math.floor(iMs/1000)%60;return iMin+':'+String(iSeg).padStart(2,'0')};
 const cxTexto=()=>S.caixa.n>=CX_MAX?'Cheio de grãos! Use um para voltar a encher':'Próximo cheio em '+cxFalta();
 window.cxAtualiza=cxAtualiza;

 function cxAbrir(){
  if(cxAtualiza()<1)return;
  if(S.caixa.n>=CX_MAX)S.caixa.t=Date.now();
  S.caixa.n--;save();closeSheet();
  abrirBauPremio('caixote');
 }

 // todos os moedores abrem com 4 toques; cada estrela melhora o prêmio e 4 estrelas dão o prêmio máximo do moedor
 function cfgEstrela(cf,iEstr){
  // nunca passa do melhor resultado que o moedor já podia dar; 4 estrelas = esse melhor resultado garantido
  const k=(iEstr-1)/3,mx=iEstr>=4,c=cf.c,m=cf.m,fr=cf.fr||[0,0,0];
  return{...cf,c:[mx?c[1]:Math.round(c[0]+(c[1]-c[0])*k*.6),c[1]],
   m:[mx?(m[0]>0?1:0):Math.min(1,m[0]+(1-m[0])*k*.5),m[1]],
   cm:mx?(cf.cm>0?1:0):Math.min(1,cf.cm+(cf.cm>0?(1-cf.cm)*k*.4:0)),
   fr:[mx?(fr[0]>0?1:0):Math.min(1,fr[0]+(fr[0]>0?(1-fr[0])*k*.4:0)),mx?fr[2]:fr[1],fr[2]]}
 }
 const abOrig=abrirBauPremio;
 abrirBauPremio=function(k){
  if(!CHESTS[k])return abOrig.apply(this,arguments);
  cxRitual(k,iEstr=>{
   const cfOrig=CHCFG[k],nOrig=CHESTS[k].n;
   CHCFG[k]=k==='caixote'?CX_LOOT[iEstr-1]:cfgEstrela(cfOrig,iEstr);CHESTS[k].n=nOrig+' '+'★'.repeat(iEstr);
   try{abOrig(k)}finally{CHCFG[k]=k==='caixote'?CX_LOOT[0]:cfOrig;CHESTS[k].n=nOrig}
   if(k==='caixote'&&S.stats&&S.stats.chests>0){S.stats.chests--;save()}
  });
 };

 // barulho de moer e grãos pulando a cada volta
 function moer(m){try{if(AC&&AC.state==='running'&&S.snd.sfx!==0&&!S.snd.mute)for(let i=0;i<4;i++)noise(AC.currentTime+i*.075,.07,.11,900+i*160)}catch(e){}
  const p=m.querySelector('.cxRPalco');for(let i=0;i<(LEVE?4:9);i++){const g=document.createElement('i');g.className='graoP';g.style.setProperty('--gx',(Math.random()*190-95).toFixed(0)+'px');g.style.setProperty('--gy',(-50-Math.random()*70).toFixed(0)+'px');g.style.setProperty('--gr',(Math.random()*720-360).toFixed(0)+'deg');g.style.animationDelay=(i*.02)+'s';p.appendChild(g);setTimeout(()=>g.remove(),900)}}
 // 4 voltas na manivela: cada uma pode melhorar o prêmio até 4 estrelas
 const CX_LOOT=[{c:[10,30],m:[.12,1],cm:0,fr:[0,0,0],xp:2},{c:[30,60],m:[.3,1],cm:0,fr:[0,0,0],xp:4},{c:[60,110],m:[.6,2],cm:0,fr:[0,0,0],xp:6},{c:[150,150],m:[1,2],cm:0,fr:[0,0,0],xp:10}];
 const CX_SOBE=[.45,.3,.18],CX_TOQ=4;
 function cxRitual(kBau,fim){
  let m=$('cxR');if(!m){m=document.createElement('div');m.id='cxR';document.body.appendChild(m)}
  let iEstr=1,iToq=0,bTrava=0;
  m.innerHTML=`<div class="cxRBox"><div class="cxRTit">${CHESTS[kBau].n}</div><div class="cxREst" id="cxREst"></div>
  <div class="cxRPalco"><div class="cxRBrilho"></div><div class="cxRCx" id="cxRCx">${chestSVG(kBau,190)}</div><div class="cxRMsg" id="cxRMsg"></div></div>
  <div class="cxRTx" id="cxRTx"></div><div class="cxRPts" id="cxRPts"></div>
  <div class="cxRDica">Cada volta da manivela pode melhorar o prêmio. Com 4 estrelas vem o melhor!</div></div>`;
  const pinta=()=>{
   $('cxREst').innerHTML=[1,2,3,4].map(i=>`<span class="${i<=iEstr?'on':''}">★</span>`).join('');
   $('cxRPts').innerHTML=Array.from({length:CX_TOQ},(_,i)=>`<i class="${i<iToq?'on':''}"></i>`).join('');
   $('cxRTx').innerHTML=iToq<CX_TOQ?`Toque para moer! <b>${CX_TOQ-iToq}</b> ${CX_TOQ-iToq>1?'voltas':'volta'}`:'Abrindo a gaveta...';
   m.dataset.est=iEstr;
  };
  pinta();m.classList.add('on');
  // pointerdown conta todo toque na hora; o click some quando a pessoa toca rápido no celular
  m.onpointerdown=e=>{
   e.preventDefault();
   if(bTrava||iToq>=CX_TOQ)return;iToq++;
   const cx=$('cxRCx');cx.classList.remove('bate');void cx.offsetWidth;cx.classList.add('bate');moer(m);
   const msg=$('cxRMsg');msg.classList.remove('sobe');void msg.offsetWidth;
   if(iEstr<4&&Math.random()<CX_SOBE[iEstr-1]){iEstr++;sfx('level');msg.textContent=iEstr>=4?'Prêmio máximo!':'Melhorou!';msg.classList.add('sobe');
    const es=$('cxREst');es.classList.remove('pula');void es.offsetWidth;es.classList.add('pula')}
   
   pinta();
   if(iToq>=CX_TOQ){bTrava=1;m.onpointerdown=null;setTimeout(()=>{m.classList.remove('on');fim(iEstr)},650)}
  };
 }

 // tela própria do caixote
 function cxTela(B){
  $('shT').textContent='Moedor da vovó';
  const n=cxAtualiza();
  const slot=i=>i<n?`<div class="cxSlot cheio">${cxSVG(54)}<b>Pronto!</b></div>`
   :i===n?`<div class="cxSlot enche"><div class="cxAnel" id="cxAnel" style="--p:${cxPerc()}"><span>${cxSVG(40,'cxFantasma')}</span></div><b id="cxSlotT">${cxFalta()}</b></div>`
   :`<div class="cxSlot fila"><div class="cxAnel" style="--p:0"><span>${cxSVG(40,'cxFantasma')}</span></div><b>Na fila</b></div>`;
  B.innerHTML=`<div class="cxTela">
  <div class="cxPalco${n?' tem':''}"><div class="cxLuz"></div>${cxSVG(170,'cxGrande')}<div class="cxQtd">${n}/${CX_MAX}</div></div>
  <p class="cxFrase">${n?'Velhinho, remendado... mas a gaveta sempre guarda alguma coisinha!':'Os grãos estão chegando. Volte daqui a pouco!'}</p>
  <div class="cxSlots">${slot(0)}${slot(1)}</div>
  <div class="cxBarra"><i id="cxBar" style="width:${cxPerc()}%"></i></div>
  <div class="cxTempo" id="cxT">${cxTexto()}</div>
  <button class="cxAbrir" id="cxAb" ${n?'':'disabled'}>${n?'Moer agora':'Enchendo de grãos...'}</button>
  <div class="cxInfo"><div>⏱️ Enche de grãos sozinho a cada 15 min, mesmo com o jogo fechado.</div><div>☕ Guarda até 2. Cheio, para de encher: volte para não desperdiçar!</div></div>
  <h4>O que pode vir</h4>
  <div class="cxPremios"><span>★ 10 a 30 moedas</span><span>★★ 30 a 60 moedas</span><span>★★★ 60 a 110 moedas + maestria</span><span>★★★★ 150 moedas + 2 maestrias + 10 XP</span></div><p class="note" style="margin:0">São 4 voltas na manivela: cada uma pode subir uma estrela.</p>
  </div>`;
  $('cxAb').onclick=()=>{sfx('pop');cxAbrir()};
 }

 const rsOrig=renderSheet;
 renderSheet=function(){
  if(sheet==='caixote'&&S){const sh=$('sheet');sh.dataset.view='caixote';sh.classList.remove('fixh');sig=sheetSig();cxTela($('shB'));return}
  return rsOrig.apply(this,arguments)
 };

 // fica no menu lateral; na barra de baixo saem Visual e Caixote
 const mi=document.querySelector('#menuP [data-m="caixote"]');
 if(mi)mi.insertAdjacentHTML('afterbegin',cxSVG(34,'cxMenuIc'));
 const ORDEM=['inventario','loja','cardapio','delivery','melhor'];
 const rbOrig=renderBar;
 renderBar=function(){
  rbOrig.apply(this,arguments);
  const bar=$('bar'),v=bar&&bar.querySelector('[data-a="visual"]');if(!v)return;
  v.remove();bar.classList.add('five');
  for(const k of ORDEM){const b=bar.querySelector('[data-a="'+k+'"]');if(b)bar.appendChild(b)}
 };
 if(S)renderBar();


 let iAnt=-1;
 setInterval(()=>{
  if(!S||typeof VISITA!=='undefined'&&VISITA)return;
  const iAntes=S.caixa?S.caixa.n:0,n=cxAtualiza();
  if(iAnt<0)iAnt=n;
  if(n!==iAntes)save();
  if(n>iAnt&&!$('splash')){sfx('coin');toast(n>=CX_MAX?'☕ Moedor da vovó cheio (2 de 2)! Veja no menu':'☕ Moedor da vovó cheio de grãos! Veja no menu')}
  if(n!==iAnt){iAnt=n;if(sheet==='caixote')renderSheet()}
  if(sheet==='caixote'){const t=$('cxT');if(t)t.textContent=cxTexto();const br=$('cxBar');if(br)br.style.width=cxPerc()+'%';const an=$('cxAnel');if(an)an.style.setProperty('--p',cxPerc());const st=$('cxSlotT');if(st)st.textContent=cxFalta()}
 },1000);

 // aviso ao voltar para o jogo
 document.addEventListener('visibilitychange',()=>{if(document.hidden||!S)return;setTimeout(()=>{if(cxAtualiza()>0&&!sheet)toast('☕ O moedor da vovó está cheio de grãos!')},1500)});

 try{const en={'Moedor da vovó':"Grandma's grinder",'moedor da vovó':"grandma's grinder",'Moedor':'Grinder','Moer agora':'Grind now','Enchendo de grãos...':'Filling with beans...','Moedor da vovó ':"Grandma's grinder ",'☕ O moedor da vovó está cheio de grãos!':"☕ Grandma's grinder is full of beans!",'Cada volta da manivela pode melhorar o prêmio. Com 4 estrelas vem o melhor!':'Each turn of the crank can improve the prize. 4 stars gives the best one!','Pronto!':'Ready!','Na fila':'Queued','O que pode vir':'What can drop','Toque na sua foto lá em cima para abrir seu perfil: lá você muda personagem, roupas e o nome do café. Bom trabalho e bom jogo!':'Tap your photo at the top to open your profile: change your character, outfits and café name there. Good luck!'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
