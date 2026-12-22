// Salão mais limpo: balão grande só quando o jogador precisa agir, menos textos voando e moedas juntas por mesa
(()=>{
 const temGarcom=()=>ents.some(x=>x.k==='wt'||x.k==='w');
 const menos=()=>LEVE;
 // a garçonete "marca" no máximo 5 clientes por vez (os que está levando + os próximos da vez); o resto continua com balão
 let mkT=-1,mk=new Set();
 function marcados(){
  if(mkT===T)return mk;mkT=T;mk=new Set();
  const g=ents.filter(x=>x.k==='wt'||x.k==='w');if(!g.length)return mk;
  let iLevando=0;for(const w of g){if(w.job&&w.job.c)iLevando++;iLevando+=(w.jobs||[]).filter(j=>j.c).length}
  const iVagas=Math.max(0,5-iLevando);
  ents.filter(c=>c.k==='c'&&c.st==='sit'&&!c.wa&&c.want&&c.wtOk&&custReady(c)).slice(0,iVagas).forEach(c=>mk.add(c));
  return mk
 }

 // quando o jogador toca num balão, o atendimento é dividido entre ele e a garçonete
 const fila=x=>x?((x.job?1:0)+(x.jobs||[]).length):99;
 let bVez=0;
 const scOrig=serveCust;
 serveCust=function(c,by,quiet){
  // só passa para ela quem já estava na porcentagem de ajuda dela (wtOk), então a % nunca passa do nível dela
  if(!by&&c&&!c.wa&&c.wtOk){const w=ents.find(x=>x.k==='wt'),p=player();
   if(w&&p){const iW=fila(w),iP=fila(p);
    if(iW<5&&(iW<iP||(iW===iP&&(bVez^=1))))by=w}}
  return scOrig.call(this,c,by,quiet)
 };

 const qbOrig=queueBub;
 queueBub=function(e,bx,by,em,fade){
  if(e.st==='sit'){
   if(e.wa)return;                                   // já estão levando o pedido
   if(e.want&&custReady(e)&&temGarcom()&&marcados().has(e)){if(e.pat/PAT>=.35)return;BUBS.push({e,bx,by,em,fade,sit:1,mini:1,w:e.want2?48:32,h:32,cy:by-64,cx:bx});return}
   BUBS.push({e,bx,by,em,fade,sit:1,limpo:1,w:(e.want2?26:16)*2+12,h:34,cy:by-72,cx:bx});return
  }
  if(menos())return;
  if(em==='😍')return;                                // cliente feliz saindo não precisa de balão
  return qbOrig.apply(this,arguments)
 };

 const dbOrig=drawBub;
 drawBub=function(b){
  if(b.limpo)return balaoLimpo(b);
  if(!b.mini)return dbOrig.apply(this,arguments);
  const e=b.e,bx=b.bx,by=b.by+b.oy,f=Math.max(0,Math.min(1,e.pat/PAT)),wob=Math.sin(T*3+e.seed)*1;
  ctx.globalAlpha=b.fade*.92;ctx.save();ctx.translate(bx,by-64+wob);
  if(e.want2){rr(-23,-14,46,28,13,'#fff',1.6);if(f<.35){ctx.strokeStyle=Math.sin(T*8)>0?'#e63946':'#f4a261';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-14,14);ctx.lineTo(-14+28*f,14);ctx.stroke()}dish(e.want,-10,4,.6);dish(e.want2,10,4,.6)}
  else{E(0,0,15,15,'#fff',1.6);
  if(f<.35){ctx.strokeStyle=Math.sin(T*8)>0?'#e63946':'#f4a261';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,0,17.5,-Math.PI/2,-Math.PI/2+Math.PI*2*f);ctx.stroke()}
  if(e.want)dish(e.want,0,4,.68)}
  ctx.restore();ctx.globalAlpha=1;
  BUBHIT.push({e,x:bx,y:by-64,w:e.want2?24:17,h:17});
 };

 // balão do pedido sem enfeites: só o prato, a paciência quando está acabando e o 👆 quando dá para servir
 function balaoLimpo(b){
  const e=b.e,bx=b.bx,by=b.by+b.oy,f=Math.max(0,Math.min(1,e.pat/PAT)),rdy=!!(e.want&&custReady(e)),bw=e.want2?26:16;
  ctx.globalAlpha=b.fade;
  if(b.oy<-4){ctx.save();ctx.setLineDash([3,3]);line([[bx,b.by-56],[bx,by-56]],'rgba(74,51,32,.4)',1.2);ctx.restore()}
  const ap=Math.min(1,(T-(e.sat||0))*4),wob=Math.sin(T*3+e.seed)*1.2;ctx.save();ctx.translate(bx,by-72+wob);ctx.scale(ap,ap);
  if(rdy){ctx.fillStyle='rgba(126,208,138,.5)';ctx.beginPath();ctx.arc(0,-1,24+Math.sin(T*6)*3,0,7);ctx.fill()}
  rr(-bw,-15,bw*2,28,10,rdy?'#e9fbe6':'#fff',1.8);P([[-4,13],[4,13],[0,18]],rdy?'#e9fbe6':'#fff',0);
  if(e.want2){dish(e.want,-10,4,.64);dish(e.want2,10,4,.64)}else if(e.want)dish(e.want,0,4,.78);
  else{ctx.fillStyle='#4a3320';[-5,0,5].forEach((a,i)=>{ctx.beginPath();ctx.arc(a,-1-Math.abs(Math.sin(T*5+i))*2,1.8,0,7);ctx.fill()})}
  if(e.want&&f<.5){ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(-bw+3,15,bw*2-6,3.5);ctx.fillStyle=f>.3?'#f4a261':(Math.sin(T*10)>0?'#e63946':'#ff6b6b');ctx.fillRect(-bw+3,15,(bw*2-6)*f,3.5)}
  if(e.want&&f<.3)emoji('😠',bw+3,-13,.9);
  const te=e.rico?'💎':e.amigo?'💞':CT[e.ty||'normal'].e;if(te)emoji(te,-bw-3,-13,.8);
  if(rdy&&!temGarcom())emoji('👆',-20,12+Math.sin(T*8)*2,1.1);
  ctx.restore();ctx.globalAlpha=1;
  BUBHIT.push({e,x:bx,y:by-72,w:bw+6,h:22});
 }

 // textos voando: no máximo 3 de cada vez; moedas da mesma mesa viram uma pilha só
 const upOrig=update;
 update=function(){
  const r=upOrig.apply(this,arguments);
  const iMax=menos()?1:3;if(fx.length>iMax)fx.splice(0,fx.length-iMax);
  if(typeof SCN!=='undefined'&&SCN){
   if(menos()){if(SCN.parts.length>15)SCN.parts.splice(0,SCN.parts.length-15);if(SCN.leaves)SCN.leaves.length=0}
   const L=SCN.drops;
   for(let i=0;i<L.length;i++){const a=L[i];if(a.got)continue;
    for(let j=i+1;j<L.length;j++){const b=L[j];if(b.got)continue;if(Math.abs(a.x-b.x)<14&&Math.abs(a.y-b.y)<14){a.v+=b.v;a.t=Math.min(a.t,b.t);b.got=1}}}
   // cliente pagou: a moeda já sobe direto para o cofre, sem ficar na mesa
   if(typeof mdVoar==='function'&&!(typeof VISITA!=='undefined'&&VISITA)&&!document.hidden)for(const d of L)if(!d.got)mdVoar(d);
  }
  return r
 };

 // faixa do horário de pico com o tempo que falta
 const pp=document.createElement('div');pp.id='picoP';document.body.appendChild(pp);
 setInterval(()=>{const a=S&&S.agenda,on=!!(a&&a.pico>0&&!(typeof VISITA!=='undefined'&&VISITA)&&!(typeof destaqueCafe!=='undefined'&&destaqueCafe)&&!sheet);
  pp.classList.toggle('on',on);if(on){const tm=a.picoTema||{i:'☕',t:'Hora do café'};pp.innerHTML=`<span>${tm.i}</span>${tm.t}<b>${Math.ceil(a.pico)}s</b>`}},500);

 // opção nos Ajustes
 const rsOrig=renderSheet;
 renderSheet=function(){
  rsOrig.apply(this,arguments);
  if(sheet!=='config'||!S)return;
  const ref=document.querySelector('#shB [data-pmenu]');if(!ref||document.querySelector('#shB [data-menosfx]'))return;
  const row=document.createElement('div');row.className='row';
  row.innerHTML=`<span class="e" style="font-size:28px;text-align:center">🪶</span><div><div class="t">Modo Leve</div><div class="s">${LEVE?'Ligado':'Desligado'} · Para celular que trava ou esquenta. A imagem fica mais simples e gasta menos bateria.</div></div><button class="btn ${LEVE?'b2':''}" data-menosfx>${LEVE?'Desligar':'Ligar'}</button>`;
  ref.closest('.row').after(row);
  row.querySelector('button').onclick=e=>{e.stopPropagation();leveLigar(!LEVE);save();sfx('pop');toast(LEVE?'🪶 Modo Leve ligado':'Modo Leve desligado');renderSheet()};
 };

 try{const en={'Modo Leve':'Light mode','🪶 Modo Leve ligado':'🪶 Light mode on','Modo Leve desligado':'Light mode off','Para celular que trava ou esquenta. A imagem fica mais simples e gasta menos bateria.':'For phones that lag or get hot. Simpler image, less battery.','🪶 O jogo está lento? Ligue o Modo Leve nas Configurações':'🪶 Is the game slow? Turn on Light mode in Settings','Personagem':'Character','Corte':'Haircut','Cor':'Color','Acessórios':'Accessories'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
