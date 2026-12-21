// Caixote velho: o baú mais simples, enche 1 a cada 15 min e guarda até 2
(()=>{
 const CX_MS=15*60*1000,CX_MAX=2;
 CHESTS.caixote={n:'Caixote velho',s:'caixote velho',c:['#c49465','#8e6440']};
 CHCFG.caixote={c:[10,30],m:[.12,1],cm:0,fr:[0,0,0],xp:2};

 // desenho próprio: caixote de feira remendado, tampa torta e palha saindo
 const cxSVG=(sz,cls)=>`<svg viewBox="0 0 60 56" width="${sz}" height="${sz}" class="${cls||''}" aria-hidden="true">
<ellipse cx="30" cy="52.6" rx="24" ry="2.8" fill="#4a3320" opacity=".18"/>
<g stroke="#e9c35a" stroke-width="1.9" stroke-linecap="round"><path d="M17 24l-4-7M23 24l1-8M29 24l-3-6M37 23l3-7M44 22l6-4"/></g>
<rect x="7" y="23.5" width="46" height="27.5" rx="2.5" fill="#c49465" stroke="#4a3320" stroke-width="2.4"/>
<path d="M13 32.6h34M13 41.8h34" stroke="#8e6440" stroke-width="2"/>
<path d="M17 28h9M31 37.2h11M16 46.4h5" stroke="#e3bd90" stroke-width="1.6" stroke-linecap="round"/>
<path d="M36 41.8l2.6 2.6-2 2.4 2.4 3.2" stroke="#4a3320" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<g transform="rotate(-7 25 46.5)"><rect x="21" y="43.6" width="9" height="6" rx="1.2" fill="#E8A4A7" stroke="#4a3320" stroke-width="1.4"/><path d="M22.6 45.2h5.8M22.6 48h5.8" stroke="#fff" stroke-width=".9" stroke-dasharray="1.2 1"/></g>
<rect x="7" y="23.5" width="6.5" height="27.5" rx="2" fill="#9c6c43" stroke="#4a3320" stroke-width="2.4"/>
<rect x="46.5" y="23.5" width="6.5" height="27.5" rx="2" fill="#9c6c43" stroke="#4a3320" stroke-width="2.4"/>
<g fill="#5b4a3e"><circle cx="10.2" cy="27.6" r="1.1"/><circle cx="10.2" cy="47" r="1.1"/><circle cx="49.8" cy="27.6" r="1.1"/><circle cx="49.8" cy="47" r="1.1"/></g>
<g class="lid"><path d="M4.5 18.2l50.5-4.2 1.2 7.2-50.4 4.4z" fill="#d6a978" stroke="#4a3320" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M12 19.2l14-1.2M33 17.4l12-1" stroke="#f0d1a8" stroke-width="1.5" stroke-linecap="round"/>
<g fill="#5b4a3e"><circle cx="9" cy="21.4" r="1.05"/><circle cx="51.5" cy="17.6" r="1.05"/></g></g>
</svg>`;
 const chestOrig=chestSVG;
 chestSVG=function(k,sz){return k==='caixote'?cxSVG(sz):chestOrig.apply(this,arguments)};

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
 const cxTexto=()=>S.caixa.n>=CX_MAX?'Estoque cheio! Abra um para voltar a encher':'Próximo caixote em '+cxFalta();
 window.cxAtualiza=cxAtualiza;

 function cxAbrir(){
  if(cxAtualiza()<1)return;
  if(S.caixa.n>=CX_MAX)S.caixa.t=Date.now();
  S.caixa.n--;save();closeSheet();abrirBauPremio('caixote');
  if(S.stats&&S.stats.chests>0){S.stats.chests--;save()}
  cxBadge()
 }

 // tela própria do caixote
 function cxTela(B){
  $('shT').textContent='Caixote velho';
  const n=cxAtualiza();
  const slot=i=>i<n?`<div class="cxSlot cheio">${cxSVG(54)}<b>Pronto!</b></div>`
   :i===n?`<div class="cxSlot enche"><div class="cxAnel" id="cxAnel" style="--p:${cxPerc()}"><span>${cxSVG(40,'cxFantasma')}</span></div><b id="cxSlotT">${cxFalta()}</b></div>`
   :`<div class="cxSlot fila"><div class="cxAnel" style="--p:0"><span>${cxSVG(40,'cxFantasma')}</span></div><b>Na fila</b></div>`;
  B.innerHTML=`<div class="cxTela">
  <div class="cxPalco${n?' tem':''}"><div class="cxLuz"></div>${cxSVG(170,'cxGrande')}<div class="cxQtd">${n}/${CX_MAX}</div></div>
  <p class="cxFrase">${n?'Um caixote meio velho, meio torto... mas sempre tem alguma coisinha dentro!':'Os caixotes estão enchendo. Volte daqui a pouco!'}</p>
  <div class="cxSlots">${slot(0)}${slot(1)}</div>
  <div class="cxBarra"><i id="cxBar" style="width:${cxPerc()}%"></i></div>
  <div class="cxTempo" id="cxT">${cxTexto()}</div>
  <button class="cxAbrir" id="cxAb" ${n?'':'disabled'}>${n?'Abrir caixote':'Enchendo...'}</button>
  <div class="cxInfo"><div>⏱️ Enche sozinho a cada 15 min, mesmo com o jogo fechado.</div><div>📦 Guarda até 2. Cheio, para de encher: volte para não desperdiçar!</div></div>
  <h4>O que pode vir</h4>
  <div class="cxPremios"><span>🪙 10 a 30 moedas</span><span>⭐ +2 XP</span><span>📘 às vezes maestria</span></div>
  </div>`;
  $('cxAb').onclick=()=>{sfx('pop');cxAbrir()};
 }

 const rsOrig=renderSheet;
 renderSheet=function(){
  if(sheet==='caixote'&&S){const sh=$('sheet');sh.dataset.view='caixote';sh.classList.remove('fixh');sig=sheetSig();cxTela($('shB'));return}
  return rsOrig.apply(this,arguments)
 };

 // botão da barra: o caixote entra no lugar do Visual (que agora fica no perfil)
 function cxBadge(){
  const b=document.querySelector('#bar [data-a="caixote"] .badge');if(!b||!S)return;
  const n=cxAtualiza();b.textContent=n;b.classList.toggle('on',n>0)
 }
 const rbOrig=renderBar;
 renderBar=function(){
  rbOrig.apply(this,arguments);
  const v=document.querySelector('#bar [data-a="visual"]');if(!v)return;
  const b=document.createElement('button');b.dataset.a='caixote';b.className='cxBtn';
  b.innerHTML=cxSVG(30)+'Caixote<span class="badge"></span>';
  b.onclick=e=>{e.stopPropagation();sfx('pop');openSheet('caixote')};
  v.replaceWith(b);cxBadge()
 };
 if(S)renderBar();

 // tutorial: o visual agora é pela foto do perfil
 try{const st=TUT.find(t=>t.ui==='visual');if(st){st.t='Toque na sua foto lá em cima para abrir seu perfil: lá você muda personagem, roupas e o nome do café. Bom trabalho e bom jogo!';delete st.ui;st.sel='.pfLogo'}}catch(e){}

 let iAnt=-1;
 setInterval(()=>{
  if(!S||typeof VISITA!=='undefined'&&VISITA)return;
  const iAntes=S.caixa?S.caixa.n:0,n=cxAtualiza();
  if(iAnt<0)iAnt=n;
  if(n!==iAntes)save();
  if(n>iAnt&&!$('splash')){sfx('coin');toast(n>=CX_MAX?'📦 2 caixotes velhos prontos! Toque em Caixote':'📦 Caixote velho pronto! Toque em Caixote')}
  if(n!==iAnt){iAnt=n;if(sheet==='caixote')renderSheet()}
  cxBadge();
  const btn=document.querySelector('#bar [data-a="caixote"]');if(btn)btn.classList.toggle('dcAt',sheet==='caixote'&&$('sheet').classList.contains('open'));
  if(sheet==='caixote'){const t=$('cxT');if(t)t.textContent=cxTexto();const br=$('cxBar');if(br)br.style.width=cxPerc()+'%';const an=$('cxAnel');if(an)an.style.setProperty('--p',cxPerc());const st=$('cxSlotT');if(st)st.textContent=cxFalta()}
 },1000);

 // aviso ao voltar para o jogo
 document.addEventListener('visibilitychange',()=>{if(document.hidden||!S)return;setTimeout(()=>{if(cxAtualiza()>0&&!sheet)toast('📦 Tem caixote velho esperando por você!')},1500)});

 try{const en={'Caixote velho':'Old crate','caixote velho':'old crate','Caixote':'Crate','Abrir caixote':'Open crate','Enchendo...':'Filling...','Pronto!':'Ready!','Na fila':'Queued','O que pode vir':'What can drop','Toque na sua foto lá em cima para abrir seu perfil: lá você muda personagem, roupas e o nome do café. Bom trabalho e bom jogo!':'Tap your photo at the top to open your profile: change your character, outfits and café name there. Good luck!'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
