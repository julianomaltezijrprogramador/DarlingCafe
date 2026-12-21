// Caixote velho: o baú mais simples, enche 1 a cada 15 min e guarda até 2
(()=>{
 const CX_MS=15*60*1000,CX_MAX=2;
 CHESTS.caixote={n:'Caixote velho',s:'caixote velho',c:['#a88b68','#6f5a42']};
 CHCFG.caixote={c:[10,30],m:[.12,1],cm:0,fr:[0,0,0],xp:2};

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
 const cxFalta=()=>{const iMs=Math.max(0,CX_MS-(Date.now()-S.caixa.t)),iMin=Math.floor(iMs/60000),iSeg=Math.floor(iMs/1000)%60;return iMin+':'+String(iSeg).padStart(2,'0')};
 const cxTexto=()=>{const n=S.caixa.n;return n>=CX_MAX?`${n}/${CX_MAX} guardados · estoque cheio`:`${n}/${CX_MAX} guardados · próximo em ${cxFalta()}`};
 window.cxAtualiza=cxAtualiza;

 function cxAbrir(){
  if(cxAtualiza()<1)return;
  if(S.caixa.n>=CX_MAX)S.caixa.t=Date.now();
  S.caixa.n--;save();closeSheet();abrirBauPremio('caixote');
  if(S.stats&&S.stats.chests>0){S.stats.chests--;save()}
  updMis()
 }

 const rsOrig=renderSheet;
 renderSheet=function(){
  rsOrig.apply(this,arguments);
  if(sheet!=='missoes'||!S)return;
  cxAtualiza();
  const B=$('shB'),n=S.caixa.n,d=document.createElement('div');
  d.className='row cxRow'+(n?' cur':'');
  d.innerHTML=`<div class="cxIc">${chestSVG('caixote',46)}</div><div><div class="t">Caixote velho</div><div class="s" id="cxT">${cxTexto()}</div><div class="s cxDica">Enche sozinho a cada 15 min, mesmo com o jogo fechado.</div></div><button class="btn${n?'':' b3'}" id="cxAb" ${n?'':'disabled'}>Abrir</button>`;
  B.prepend(d);
  $('cxAb').onclick=()=>{sfx('pop');cxAbrir()};
 };

 const umOrig=updMis;
 updMis=function(){
  umOrig.apply(this,arguments);
  const b=$('misN');if(!b||!S)return;
  if(cxAtualiza()>0){const iN=(parseInt(b.textContent)||0)+1;b.textContent=iN;b.classList.add('on')}
 };

 let iAnt=-1;
 setInterval(()=>{
  if(!S||typeof VISITA!=='undefined'&&VISITA)return;
  const iAntes=S.caixa?S.caixa.n:0,n=cxAtualiza();
  if(iAnt<0)iAnt=n;
  if(n!==iAntes)save();
  if(n>iAnt&&!$('splash')){sfx('coin');toast(n>=CX_MAX?'📦 2 caixotes velhos prontos! Abra em Missões':'📦 Caixote velho pronto! Abra em Missões');updMis()}
  if(n!==iAnt){iAnt=n;updMis();if(sheet==='missoes')renderSheet()}
  if(sheet==='missoes'){const t=$('cxT');if(t)t.textContent=cxTexto()}
 },1000);

 // aviso ao voltar para o jogo
 document.addEventListener('visibilitychange',()=>{if(document.hidden||!S)return;setTimeout(()=>{if(cxAtualiza()>0&&!sheet)toast('📦 Tem caixote velho esperando em Missões!')},1500)});

 try{const en={'Caixote velho':'Old crate','caixote velho':'old crate','Enche sozinho a cada 15 min, mesmo com o jogo fechado.':'Refills every 15 min, even with the game closed.','Abrir':'Open'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
