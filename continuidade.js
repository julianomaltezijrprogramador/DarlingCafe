// Continuidade: clientes voltam ao reabrir o jogo e a equipe atende enquanto você está fora.
(()=>{
const ESPECIAIS=['famoso','critico','misterioso'];

// guarda os clientes sentados junto com o save
const save0=save;
save=function(){
 if(S&&!VISITA){
  S.clientes=ents.filter(e=>e.k==='c'&&e.chair&&S.objs.includes(e.chair)&&['walk','sit','eat'].includes(e.st)&&!ESPECIAIS.includes(e.ty)&&e.qi==null)
   .slice(0,60).map(e=>({c:e.chair.id,w:e.st==='eat'?null:(e.want||null),w2:e.st==='eat'?null:(e.want2||null),lk:e.look,ty:e.ty||'normal',s:e.seed,u:e.umb}));
  S.botT=Date.now()
 }
 return save0.apply(this,arguments)
};

// clientes voltam para as mesas se o jogo foi fechado há pouco tempo
function voltarClientes(){
 const L=S.clientes||[],t=S.botT||0;if(!L.length||Date.now()-t>15*60000)return;
 const ocup=new Set(ents.filter(e=>e.k==='c'&&e.chair).map(e=>e.chair.id));
 for(const c of L){
  const ch=S.objs.find(o=>o.id===c.c);if(!ch||ocup.has(ch.id)||!isChair(ch))continue;ocup.add(ch.id);
  const e={k:'c',x:ch.x,y:ch.y,path:[],st:'sit',qi:null,ty:CT[c.ty]?c.ty:'normal',pat:PAT,look:c.lk||randLook(),seed:c.s??rnd(0,9),umb:c.u||'#E8A4A7',chair:ch,sat:T,emT:T,rang:1};
  if(c.w&&REC[c.w]){e.want=c.w;if(c.w2&&REC[c.w2])e.want2=c.w2;e.pat=(PAT+REC[c.w].t*.8)}
  ents.push(e)
 }
}

// atendimento da equipe fora do jogo: mais lento, usa o estoque das bancadas
function atendimentoFora(){
 const t=S.botT;if(!t)return;const fora=Date.now()-t;if(fora<3*60000)return;
 const horas=Math.min(fora,(typeof offHours==='function'?offHours():4)*3600e3)/60000;
 const cadeiras=S.objs.filter(isChair).length;if(!cadeiras)return;
 const ritmo=Math.min(cadeiras,30)*.08*((S.staff&&S.staff.wt)?1:.5);
 let quer=Math.floor(horas*ritmo),feitos=0,ganho=0;
 const bancadas=S.objs.filter(o=>o.t==='balcao'&&o.dish&&o.serv>0);
 while(quer>0&&bancadas.length){
  const b=bancadas[feitos%bancadas.length],R=REC[b.dish]||REC.cafe;
  ganho+=Math.round((R?R.p:5)*(1+.06*(STARS||0)));b.serv--;feitos++;quer--;
  if(b.serv<=0){b.dish=null;b.serv=0;bancadas.splice(bancadas.indexOf(b),1)}
 }
 if(!feitos)return;
 S.coins+=ganho;S.stats=S.stats||{};S.stats.served=(S.stats.served||0)+feitos;S.stats.earned=(S.stats.earned||0)+ganho;
 S.botT=Date.now();save();hud();
 setTimeout(()=>{const txt=`Enquanto você estava fora, sua equipe atendeu <b>${fmtN(feitos)} cliente${feitos>1?'s':''}</b> e ganhou <b>${fmtN(ganho)} moedas</b>.`+(bancadas.length?'':'<br>As bancadas ficaram vazias: cozinhe mais para a equipe continuar vendendo.');
  if(typeof nvPerguntar==='function'){nvPerguntar('Bem-vindo de volta!',txt,'Que bom!','',null,null);const b=$('nvMb');if(b)b.style.display='none';const ic=document.querySelector('#nvM .bx>div');if(ic)ic.textContent='☕';const bt=document.querySelector('#nvM .bt');if(bt)bt.style.gridTemplateColumns='1fr'}
  else toast(`+${fmtN(ganho)} moedas: sua equipe atendeu ${feitos} clientes`)},1800)
}

// moedores antigos da trilha de XP vão para o Inventário
function bausDaTrilha(){const m=S.trilha;if(!m||!(m.baus>0))return;S.chestInventory=S.chestInventory||{};S.chestInventory.bronze=(S.chestInventory.bronze||0)+m.baus;toast('🎁 '+m.baus+' moedor'+(m.baus>1?'s':'')+' de bronze foram para o Inventário');m.baus=0;save()}
try{if(S){bausDaTrilha();atendimentoFora();voltarClientes()}}catch(e){console.warn(e)}

// voltar do fundo (celular bloqueado) também conta como tempo fora
document.addEventListener('visibilitychange',()=>{if(!S||VISITA)return;if(document.hidden){S.botT=Date.now()}else{try{atendimentoFora()}catch(e){}}});

try{['Bem-vindo de volta!','Que bom!'].forEach((k,i)=>TRX.ex.set(k,['Welcome back!','Great!'][i]))}catch(e){}
})();
