// Pets do café: comprar, vestir, dar nome e criar amizade. Também guarda os bônus das roupas da personagem
const BONUS_TXT={xp:v=>`+${v}% de XP`,gorjeta:v=>`+${v}% nas gorjetas`,cafes:v=>`+${v}% em café e cappuccino`,frios:v=>`+${v}% em suco e milkshake`,pratos:v=>`+${v}% em todos os pratos`,
 preparo:v=>`Cozinha ${v}% mais rápido`,andar:v=>`Você anda ${v}% mais rápido`,paciencia:v=>`Clientes ${v}% mais pacientes`,renda:v=>`+${v}% de renda passiva`,fora:v=>`+${v}% de moedas com o jogo fechado`,
 delivery:v=>`+${v}% em novos pedidos de delivery`,amizade:v=>`+${v}% de amizade com os pets`};
const ROUPA_BONUS={avental:['gorjeta',3],barista:['cafes',8],camiseta:['xp',3],caipira:['pratos',2],chef:['preparo',5],gatinho:['amizade',25],retro:['gorjeta',8],coelho:['andar',10],urso:['paciencia',5],gala:['gorjeta',12],
 fada:['xp',6],raposa:['delivery',8],marinheiro:['frios',15],princesa:['paciencia',8],dragao:['preparo',8],noel:['renda',10],disco:['fora',12]};
const PETS={
 gato:{n:'Gatinho',p:0,lv:1,b:['xp',.5],cor:'#9aa0a6',d:'O primeiro morador do café.'},
 hamster:{n:'Hamster',p:500,lv:3,b:['renda',1],cor:'#e0a458',d:'Guarda moedinhas nas bochechas.'},
 coelho:{n:'Coelhinho',p:700,lv:4,b:['andar',1],cor:'#fbf6f0',d:'Pula de um lado para o outro.'},
 cachorro:{n:'Cachorrinho',p:900,lv:5,b:['paciencia',1],cor:'#d29a62',d:'Faz companhia para quem espera.'},
 papagaio:{n:'Papagaio',p:1200,lv:7,b:['gorjeta',1],cor:'#e63946',d:'Elogia os clientes o dia todo.'},
 tartaruga:{n:'Tartaruga',p:1600,lv:9,b:['fora',1],cor:'#7fb069',d:'Cuida do café quando você sai.'},
 raposa:{n:'Raposinha',p:2500,lv:11,b:['delivery',1],cor:'#f08a3c',d:'Conhece todos os atalhos da cidade.'},
 pinguim:{n:'Pinguim',p:3200,lv:13,b:['frios',2],cor:'#2b3a55',d:'Adora tudo que é gelado.'},
 panda:{n:'Panda',p:4500,lv:16,b:['preparo',1],cor:'#fbfbf8',d:'Ajudante calmo da cozinha.'},
 dragao:{n:'Dragãozinho',p:9000,lv:20,b:['pratos',.5],cor:'#52b788',d:'Esquenta os pratos no capricho.'}};
const PET_ROUPAS={
 guizo:{n:'Coleira com guizo',p:100,lv:1,s:'pescoco'},laco:{n:'Laço rosa',p:150,lv:1,s:'cabeca'},gravata:{n:'Gravata borboleta',p:200,lv:2,s:'pescoco'},cachecol:{n:'Cachecol',p:250,lv:3,s:'pescoco'},
 bone:{n:'Boné',p:300,lv:4,s:'cabeca'},oculos:{n:'Óculos escuros',p:400,lv:5,s:'rosto'},pixel:{n:'Óculos Turn Down',p:1200,lv:5,s:'rosto'},flor:{n:'Coroa de flores',p:450,lv:6,s:'cabeca'},chef:{n:'Chapéu de chef',p:600,lv:8,s:'cabeca'},
 noel:{n:'Gorro de Noel',p:300,lv:1,s:'cabeca',ev:1},capa:{n:'Capa de herói',p:900,lv:10,s:'costas'},coroa:{n:'Coroa de ouro',p:2000,lv:15,s:'cabeca'},amizade:{n:'Colar da amizade',p:0,lv:1,s:'pescoco',pres:1}};
const PET_NV=[0,40,120,260,450],PET_NVN=['Conhecido','Colega','Amigo','Grande amigo','Melhor amigo'];

function petsInit(){
 if(!S)return;
 if(!S.pets||typeof S.pets!=='object')S.pets={};
 if(!S.pets.gato)S.pets.gato={a:0};
 S.petRoupas=S.petRoupas||[];delete S.petAtivos;if(!S.pets[S.petComp])S.petComp='gato';
 // as skins de aparelhos saíram do jogo: o que foi comprado volta em moedas
 if(S.ownSk){const pr={natal:300,neve:300,rosa:200,menta:200,ceu:200,lavanda:250,madeira:300,noite:600,ouro:1200,arco:900},v=S.ownSk.reduce((a,k)=>a+(pr[k]||0),0);
  if(S.ownSk.includes('amizade')&&!S.petRoupas.includes('amizade'))S.petRoupas.push('amizade');delete S.ownSk;
  for(const o of [...(S.objs||[]),...(S.inventory||[])])if(o)delete o.sk;
  if(v>0){S.coins+=v;setTimeout(()=>toast('🎨 As skins de aparelhos saíram do jogo. Devolvido: +'+fmtN(v)+' moedas'),7000)}}
 // pets antigos eram decoração: viram pets de verdade e os repetidos são devolvidos em moedas
 for(const k of ['cachorro','papagaio']){
  const a=(S.objs||[]).filter(o=>o.t===k&&!o.pend).length,b=(S.inventory||[]).filter(i=>i&&i.t===k).length,c=(S.free&&S.free[k])||0,n=a+b+c;if(!n)continue;
  S.objs=S.objs.filter(o=>o.t!==k||o.pend);if(S.inventory)S.inventory=S.inventory.filter(i=>!i||i.t!==k);if(S.free)delete S.free[k];
  const tinha=!!S.pets[k];if(!tinha){S.pets[k]={a:PET_NV[2]};if(S.petComp==='gato')S.petComp=k}
  const iVolta=(n-(tinha?0:1))*DEF[k].p;if(iVolta>0){S.coins+=iVolta;setTimeout(()=>toast('🐾 Pets repetidos devolvidos: +'+fmtN(iVolta)+' moedas'),4000)}
 }
}
const petTem=k=>!!(S&&S.pets&&S.pets[k]);
const petNv=k=>{const a=(S.pets&&S.pets[k]&&S.pets[k].a)||0;let n=1;PET_NV.forEach((v,i)=>{if(a>=v)n=i+1});return n};
const petNome=k=>(S.pets&&S.pets[k]&&S.pets[k].nome)||PETS[k].n;
const petBonusV=(k,nv)=>Math.round(PETS[k].b[1]*(5+nv)*10)/10;
const petBonusT=(k,nv)=>BONUS_TXT[PETS[k].b[0]](String(petBonusV(k,nv||petNv(k))).replace('.',','));
const roupaBonusT=k=>ROUPA_BONUS[k]?BONUS_TXT[ROUPA_BONUS[k][0]](ROUPA_BONUS[k][1]):'';
// soma do pet companheiro com a roupa que a personagem está vestindo
function bonusCafe(t){
 if(!S)return 0;let v=0;const r=S.av&&ROUPA_BONUS[S.av.out],c=S.petComp;
 if(r&&r[0]===t)v+=r[1];
 if(c&&PETS[c]&&petTem(c)&&PETS[c].b[0]===t)v+=petBonusV(c,petNv(c));
 return v
}

(()=>{
 const gxOrig=gainXP;
 gainXP=function(n){const b=bonusCafe('xp');return gxOrig.call(this,b?n+creditarExtra('bxp',n*b):n)};
 const esOrig=extraSala;
 extraSala=function(e,gorjeta,mult){
  let v=gorjeta*bonusCafe('gorjeta');const p=bonusCafe('pratos'),f=bonusCafe('frios'),c=bonusCafe('cafes');
  if(p||f||c)for(const r of [e.want,e.want2])if(r)v+=REC[r].p*mult*(p+(pratosFrios.includes(r)?f:0)+(r==='cafe'||r==='cappuccino'?c:0));
  return esOrig.apply(this,arguments)+(v?creditarExtra('bsala',v):0)
 };

 // ---------- desenho ----------
 const atual=()=>S&&PETS[S.petComp]&&petTem(S.petComp)?S.petComp:'gato';
 const etiqueta=(e,p)=>{if(!(e.tagT>T))return;const t=petNome(atual());ctx.save();ctx.font='800 10.5px "Baloo 2",sans-serif';const w=ctx.measureText(t).width+14;rr(p[0]-w/2,p[1]-66,w,16,8,'#738B72',1.3);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(t,p[0],p[1]-54);ctx.restore()};
 const catOrig=drawCat;
 drawCat=function(e,p){if(e.k!=='g')return catOrig.apply(this,arguments);
  const k=atual(),r=S.pets&&S.pets[k]&&S.pets[k].r;E(p[0],p[1],12,4.4,'rgba(0,0,0,.16)',0);
  petArte(k,p[0],p[1],.86,r,{anda:e.path.length>0&&e.st!=='eat',come:e.st==='eat',feliz:e.felT>T,dir:e.face||1});etiqueta(e,p)};
 const IC={};
 window.petIcone=(k,r)=>{const c=k+JSON.stringify(r||0);return IC[c]||(IC[c]=canvasIcon(()=>petArte(k,30,55,1.02,r,{t:2.2})))};
 const roupaIcone=r=>IC['r'+r]||(IC['r'+r]=canvasIcon(()=>petArte(atual(),30,55,1.02,{[PET_ROUPAS[r].s]:r},{t:2.2})));

 // ---------- no café ----------
 // só o pet atual passeia; ele também é quem come no pote
 const swOrig=syncWaiters;
 syncWaiters=function(){if(!(typeof VISITA!=='undefined'&&VISITA))petsInit();return swOrig.apply(this,arguments)};
 const noCafe=()=>ents.find(e=>e.k==='g');
 // clientes encantados param para tirar foto do pet
 let fotoT=rnd(20,40),FOTO=null;
 const upOrig=update;
 update=function(dt){const g=noCafe(),parado=g&&(g.felT>T||FOTO&&g.st!=='eat'),cam0=parado?g.path:null;if(parado)g.path=[];const w0=g&&g.wt;
  const r=upOrig.apply(this,arguments);if(parado&&!g.path.length){g.path=cam0;g.wt=w0}
  if(typeof GUIA!=='undefined'&&GUIA||!g)return r;
  if(FOTO){FOTO.t+=dt;if(FOTO.t>2.6||!ents.includes(FOTO.e))FOTO=null}
  else{fotoT-=dt;if(fotoT<=0){fotoT=rnd(25,55);const L=ents.filter(e=>e.k==='c'&&!e.wa&&(e.st==='eat'||e.st==='sit'||e.st==='queue')&&Math.hypot(e.x-g.x,e.y-g.y)<6);
   if(L.length&&g.st!=='eat'){const e=pick(L);e.face=e.x-e.y<g.x-g.y?1:-1;FOTO={e,g,t:0};g.felT=T+2.6;coracoes()}}}
  return r};
 const drOrig=draw;
 draw=function(){const r=drOrig.apply(this,arguments);if(FOTO)try{ctx.save();ctx.setTransform(DPR*cam.z,0,0,DPR*cam.z,DPR*(W/2-cam.x*cam.z),DPR*(H/2-cam.y*cam.z));
   const q=iso(FOTO.e.x+.5,FOTO.e.y+.5),p=iso(FOTO.g.x+.5,FOTO.g.y+.5),t=FOTO.t,y=q[1]-(FOTO.e.st==='queue'?74:FOTO.e.st==='eat'?84:104);
   rr(q[0]-13,y-11,26,20,8,'#fff',1.5);ctx.font='13px '+EMO;ctx.textAlign='center';ctx.fillText('📸',q[0],y+4);
   for(const c of [.5,1.5])if(t>c&&t<c+.3){const k=1-(t-c)/.3;ctx.globalAlpha=k*.75;const g=ctx.createRadialGradient(p[0],p[1]-20,2,p[0],p[1]-20,46);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p[0],p[1]-20,46,0,7);ctx.fill();star(q[0]+9,y-7,9*k,'#fff')}
   ctx.restore()}catch(e){}return r};
 const tapOrig=tap;
 tap=function(sx,sy){
  if(!edit&&!(typeof VISITA!=='undefined'&&VISITA)&&!hitCust(sx,sy)){const g=noCafe();if(g){const [wx,wy]=toWorld(sx,sy),p=iso(g.x+.5,g.y+.5);if(Math.abs(wx-p[0])<17&&wy<p[1]+5&&wy>p[1]-42){g.tagT=T+3;carinho(atual(),1);return}}}
  return tapOrig.apply(this,arguments)};

 // ---------- amizade ----------
 const T_CAR=10*60000,T_PET=60*60000,petiscoP=50;
 function amiga(k,n){const p=S.pets[k],a=petNv(k),g=Math.round(n*(1+bonusCafe('amizade')/100));p.a=(p.a||0)+g;const b=petNv(k);
  if(b>a){sfx('level');toast(`💞 ${petNome(k)} agora é ${PET_NVN[b-1]}! ${petBonusT(k,b)}`)}return g}
 const coracoes=()=>{const e=noCafe();if(!e)return;e.felT=Math.max(e.felT||0,T+1.8);const p=iso(e.x+.5,e.y+.5);for(let i=0;i<4;i++)part(p[0]+rnd(-8,8),p[1]-24,'heart',{life:1.2,vy:rnd(-40,-20)})};
 const espera=(k,c,ms)=>Math.max(0,ms-(Date.now()-(S.pets[k][c]||0)));
 const tempo=ms=>{const m=Math.ceil(ms/60000);return m>=60?'1h':m+' min'};
 function carinho(k,noCafe){const f=espera(k,'tc',T_CAR);if(k===atual())coracoes();felPalco();sfx('pop');
  if(f>0){if(!noCafe)toast(`${petNome(k)} já ganhou carinho. De novo em ${tempo(f)}`);return}
  S.pets[k].tc=Date.now();const n=petNv(k),g=amiga(k,4);if(petNv(k)===n)toast(`💗 Carinho em ${petNome(k)}: +${g} de amizade`);save()}
 function petisco(k){const f=espera(k,'tp',T_PET);if(f>0)return toast(`${petNome(k)} está de barriga cheia. De novo em ${tempo(f)}`);if(S.coins<petiscoP)return toast('Moedas insuficientes');
  gastar(petiscoP);S.pets[k].tp=Date.now();if(k===atual())coracoes();felPalco();sfx('serve');const n=petNv(k),g=amiga(k,10);if(petNv(k)===n)toast(`🦴 ${petNome(k)} adorou o petisco: +${g} de amizade`);save();hud()}
 function gastar(n){S.coins-=n;S.stats.spent=(S.stats.spent||0)+n}
 function comprar(k){const D=PETS[k];if(petTem(k)||S.lv<D.lv||S.coins<D.p)return;gastar(D.p);S.pets[k]={a:0};S.petComp=k;petSel=k;aba='cuidar';sfx('level');save();hud();renderSheet();$('shB').scrollTop=0;toast(`🐾 ${D.n} chegou ao café! Escolha um nome para ele.`)}
 function vestir(k,r){const R=PET_ROUPAS[r],p=S.pets[k];
  if(!S.petRoupas.includes(r)){if(R.pres||S.lv<R.lv||S.coins<R.p)return;gastar(R.p);S.petRoupas.push(r);hud()}
  p.r=p.r||{};if(p.r[R.s]===r)delete p.r[R.s];else{p.r[R.s]=r;if(r==='pixel')pixelCai();p.v=p.v||[];if(!p.v.includes(r)){p.v.push(r);const n=petNv(k),g=amiga(k,20);if(petNv(k)===n)toast(`👗 ${petNome(k)} amou a roupa nova: +${g} de amizade`);felPalco()}}
  sfx('pop');save()}

 // ---------- tela Pets: cuidar, roupas e comprar no mesmo lugar ----------
 let petSel='',aba='cuidar',felT=0;
 const felPalco=()=>{felT=performance.now()+1700};
 window.petsAba=a=>{aba=a};
 window.petSig=()=>aba+petSel+S.lv+[petiscoP,DEF.pote.p,...Object.values(PETS).map(p=>p.p),...Object.values(PET_ROUPAS).map(r=>r.p)].filter(v=>S.coins>=v).length+Math.floor(Date.now()/60000);
 const barra=k=>{const a=S.pets[k].a||0,n=petNv(k),de=PET_NV[n-1],ate=PET_NV[n];return`<div class="ptAm"><b>💞 ${PET_NVN[n-1]}</b><small>${ate?`${a} de ${ate}`:'Amizade máxima'}</small><div class="ptBar"><i style="width:${ate?(a-de)/(ate-de)*100:100}%"></i></div></div>`};
 const palco=()=>`<div class="ptPalco" data-ptpalco><canvas id="ptCv" width="600" height="420"></canvas><span>Toque para fazer carinho</span></div>`;
 function desenhaPalco(c){const x=c.getContext('2d'),k=petSel;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,600,420);
  try{withCtx(x,()=>{x.scale(2,2);x.fillStyle='rgba(139,85,69,.16)';x.beginPath();x.ellipse(150,190,76,13,0,0,7);x.fill();petArte(k,150,190,2.95,S.pets[k]&&S.pets[k].r,{t:performance.now()/1000,feliz:performance.now()<felT})})}catch(e){}}
 function telaPets(B){
  $('shT').textContent='Pets';if(!petTem(petSel)||aba==='roupas')petSel=atual();
  const k=petSel,p=S.pets[k],n=petNv(k),comp=atual()===k,fc=espera(k,'tc',T_CAR),fp=espera(k,'tp',T_PET);
  const abas=`<div class="chips">${[['cuidar','Cuidar'],['roupas','Roupas'],['loja','Comprar pets']].map(([a,t])=>`<button data-ptaba="${a}" class="${aba===a?'on':''}">${t}</button>`).join('')}</div>`;
  const lista=`<div class="ptLista">${Object.keys(PETS).filter(petTem).map(x=>`<button data-ptsel="${x}" class="${x===k?'on':''}"><img src="${petIcone(x,S.pets[x].r)}" alt=""><span>${nvEsc(petNome(x))}</span>${atual()===x?'<em>⭐</em>':''}</button>`).join('')}</div>`;
  let h='';
  if(aba==='cuidar')h=palco()+`<div class="ptNome"><input id="ptNm" maxlength="14" value="${nvEsc(p.nome||'')}" placeholder="Nome do ${PETS[k].n.toLowerCase()}" autocomplete="off"><button class="btn b2" data-ptnome>Salvar</button></div>${barra(k)}
   <div class="ptAc"><button class="btn" data-ptcar ${fc?'disabled':''}>💗 Carinho${fc?`<small>em ${tempo(fc)}</small>`:'<small>grátis</small>'}</button><button class="btn" data-ptpet ${fp||S.coins<petiscoP?'disabled':''}>🦴 Petisco${fp?`<small>em ${tempo(fp)}</small>`:`<small>${petiscoP} moedas</small>`}</button></div>
   <div class="ptBon ${comp?'on':''}"><b>${petBonusT(k,n)}</b><small>${comp?'É o seu pet atual: ele passeia no café e o bônus está valendo.':'Só o pet atual passeia no café e dá bônus.'}${n<5?' Próximo nível: '+petBonusT(k,n+1)+'.':''}</small></div>
   ${comp?'':`<button class="btn b2 ptIr" data-ptcomp>⭐ Levar ${nvEsc(petNome(k))} para o café</button>`}`;
  else if(aba==='roupas'){const rs=Object.entries(PET_ROUPAS).filter(([r,R])=>S.petRoupas.includes(r)||R.pres||!R.ev||XMAS());
   h=`<div class="palcoFixo">${palco()}</div><p class="note">Cada roupa que o pet veste pela primeira vez dá +20 de amizade. Comprou uma vez, todos os pets podem usar.</p><div class="ptRs">${rs.map(([r,R])=>{const tem=S.petRoupas.includes(r),us=p.r&&p.r[R.s]===r,lk=!tem&&(R.pres||R.lv>S.lv);return`<button data-ptr="${r}" class="${us?'on':''}" ${lk||(!tem&&S.coins<R.p)?'disabled':''}><img src="${roupaIcone(r)}" alt=""><b>${R.n}</b><small class="${tem?'az':''}">${us?'Tirar':tem?'Vestir':R.pres?'Presentes de amigos':lk?'Nível '+R.lv:fmtN(R.p)}</small></button>`}).join('')}</div>`}
  else h=`<p class="note">Só o pet atual passeia no café e dá bônus. Quanto maior a amizade, maior o bônus.</p>`+Object.entries(PETS).map(([x,D])=>{const t=petTem(x),lk=!t&&D.lv>S.lv;return`<div class="row ptLoja ${lk?'lock':''} ${t?'cur':''}" data-k="pet${x}"><img src="${petIcone(x,t?S.pets[x].r:null)}" alt=""><div><div class="t">${t?nvEsc(petNome(x)):D.n}</div><div class="s">${lk?'Libera no nível '+D.lv:D.d}<br><b>${petBonusT(x,t?petNv(x):1)}</b>${t?'':` até ${String(petBonusV(x,5)).replace('.',',')}%`}</div></div>${lk?'<span></span>':t?`<button class="btn b2" data-ptver="${x}">Cuidar</button>`:`<button class="btn" data-ptcompra="${x}" ${S.coins<D.p?'disabled':''}>${fmtN(D.p)}</button>`}</div>`}).join('')
   +`<h4>Acessórios</h4>`+itemRow('pote',DEF.pote,`<button class="btn" data-buy="pote" ${S.coins<DEF.pote.p?'disabled':''}>${DEF.pote.p}</button>`);
  B.innerHTML=abas+(aba==='cuidar'?lista:'')+h;
  const q=(s,f)=>B.querySelectorAll(s).forEach(b=>b.onclick=e=>{e.stopPropagation();f(b);if(sheet==='pets')renderSheet()});
  q('[data-ptaba]',b=>{sfx('pop');aba=b.dataset.ptaba;B.scrollTop=0});
  q('[data-ptsel]',b=>{sfx('pop');petSel=b.dataset.ptsel});
  q('[data-ptver]',b=>{sfx('pop');petSel=b.dataset.ptver;aba='cuidar';B.scrollTop=0});
  q('[data-ptcompra]',b=>comprar(b.dataset.ptcompra));
  q('[data-ptcar],[data-ptpalco]',()=>carinho(k,1));q('[data-ptpet]',()=>petisco(k));q('[data-ptr]',b=>vestir(k,b.dataset.ptr));
  q('[data-ptcomp]',()=>{S.petComp=k;felPalco();sfx('level');save();hud();toast(`⭐ ${petNome(k)} foi para o café: ${petBonusT(k)}`)});
  q('[data-ptnome]',()=>{const t=$('ptNm').value.replace(/\s+/g,' ').trim();if(t.length<2)return toast('Escolha um nome com pelo menos 2 letras');const prim=!p.nome;p.nome=t;sfx('pop');$('ptNm').blur();felPalco();const g=prim?amiga(k,10):0;toast(`🐾 Agora ele se chama ${t}!${g?` +${g} de amizade`:''}`);save()});
  if($('ptCv'))animaUma()
 }
 // um laço de animação só, mesmo quando a tela é redesenhada
 let laco=0;function animaUma(){const id=++laco;(function f(){if(id!==laco)return;const c=$('ptCv');if(!c||sheet!=='pets')return;desenhaPalco(c);LEVE?setTimeout(f,90):requestAnimationFrame(f)})()}
 const rsOrig=renderSheet;
 renderSheet=function(){
  if(sheet==='loja'&&shopCat==='pets'){sheet='pets';aba='loja'}
  if(sheet==='pets'&&S){petsInit();const sh=$('sheet');sh.dataset.view='pets';sh.classList.remove('fixh');sig=sheetSig();
   const a=document.activeElement;if(a&&a.id==='ptNm'&&$('shB').contains(a)&&a.value!==(S.pets[petSel]&&S.pets[petSel].nome||''))return;
   return telaPets($('shB'))}
  return rsOrig.apply(this,arguments)};

 // botão no menu lateral
 const mi=document.querySelector('#menuP [data-m="pets"]');
 if(mi)mi.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#5e372c" stroke-width="2.4"><ellipse cx="12" cy="22" rx="4.6" ry="6" fill="#E8A4A7"/><ellipse cx="20" cy="13" rx="4.6" ry="6.2" fill="#E8A4A7"/><ellipse cx="30" cy="13" rx="4.6" ry="6.2" fill="#E8A4A7"/><ellipse cx="38" cy="22" rx="4.6" ry="6" fill="#E8A4A7"/><path d="M25 22c7 0 13 8 13 14 0 5-6 6-13 4-7 2-13 1-13-4 0-6 6-14 13-14z" fill="#8B5545"/></g></svg>');

 window.petsDev=k=>{petsInit();if(k==='todos'){for(const x in PETS)if(!petTem(x))S.pets[x]={a:0};S.petRoupas=Object.keys(PET_ROUPAS);}else if(k==='ami'){amiga(petTem(petSel)?petSel:atual(),100)}else for(const x in S.pets){S.pets[x].tc=0;S.pets[x].tp=0}save()};
 if(S){petsInit();save()}

 try{const en={'Pets':'Pets','💗 Cuidar':'💗 Care','👒 Roupas':'👒 Outfits','🐾 Comprar':'🐾 Buy','Acessórios':'Accessories','Toque para fazer carinho':'Tap to pet','Pote de ração':'Food bowl','Colar da amizade':'Friendship necklace','Salvar':'Save','Cuidar':'Care','Vestir':'Wear','Tirar':'Take off','Gatinho':'Kitty','Hamster':'Hamster','Coelhinho':'Bunny','Tartaruga':'Turtle','Raposinha':'Little fox','Pinguim':'Penguin','Panda':'Panda','Dragãozinho':'Little dragon','Conhecido':'Acquaintance','Colega':'Pal','Amigo':'Friend','Grande amigo':'Great friend','Melhor amigo':'Best friend','Amizade máxima':'Max friendship'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
