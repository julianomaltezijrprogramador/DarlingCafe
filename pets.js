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
 bone:{n:'Boné',p:300,lv:4,s:'cabeca'},oculos:{n:'Óculos escuros',p:400,lv:5,s:'rosto'},flor:{n:'Coroa de flores',p:450,lv:6,s:'cabeca'},chef:{n:'Chapéu de chef',p:600,lv:8,s:'cabeca'},
 noel:{n:'Gorro de Noel',p:300,lv:1,s:'cabeca',ev:1},capa:{n:'Capa de herói',p:900,lv:10,s:'costas'},coroa:{n:'Coroa de ouro',p:2000,lv:15,s:'cabeca'}};
const PET_NV=[0,40,120,260,450],PET_NVN=['Conhecido','Colega','Amigo','Grande amigo','Melhor amigo'];

function petsInit(){
 if(!S)return;
 if(!S.pets||typeof S.pets!=='object')S.pets={};
 if(!S.pets.gato)S.pets.gato={a:0};
 S.petRoupas=S.petRoupas||[];S.petAtivos=S.petAtivos||[];if(!S.pets[S.petComp])S.petComp='gato';
 // pets antigos eram decoração: viram pets de verdade e os repetidos são devolvidos em moedas
 for(const k of ['cachorro','papagaio']){
  const a=(S.objs||[]).filter(o=>o.t===k&&!o.pend).length,b=(S.inventory||[]).filter(i=>i&&i.t===k).length,c=(S.free&&S.free[k])||0,n=a+b+c;if(!n)continue;
  S.objs=S.objs.filter(o=>o.t!==k||o.pend);if(S.inventory)S.inventory=S.inventory.filter(i=>!i||i.t!==k);if(S.free)delete S.free[k];
  const tinha=!!S.pets[k];if(!tinha){S.pets[k]={a:PET_NV[2]};if(S.petAtivos.length<3)S.petAtivos.push(k);if(S.petComp==='gato')S.petComp=k}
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
 const ANC={gato:[7,-12,5.5],cachorro:[8,-14,6.2],hamster:[5,-9,5.4],coelho:[6,-13,5.6],tartaruga:[11,-9,4.2],raposa:[8,-13,5.8],pinguim:[1,-21,6],panda:[7,-15,6.6],papagaio:[2,-20,5.4],dragao:[8,-16,6.2]};
 const olho=(x,y)=>{const bl=((T*1000)%4200)<150;if(bl)line([[x-1,y],[x+1,y]],O,1);else E(x,y,1,1.4,O,0)};
 const patas=(xs,sw,cor,y=-4)=>xs.forEach((a,i)=>line([[a,y],[a+(i%2?-sw:sw),0]],cor||O,3));
 function corpo(k,and){
  const c=PETS[k].cor,sw=and?Math.sin(T*11)*2.2:0,rab=Math.sin(T*(k==='cachorro'?10:3))*.5;
  if(k==='cachorro'){ctx.save();ctx.translate(-9,-8);ctx.rotate(-2.4+rab);E(5,0,6,2.2,'#b07a45',1.2);ctx.restore();patas([-6,-3,4,7],sw,'#a8733f');E(0,-7,10,5.6,c,1.4);E(1,-4.6,6,2.4,'#f3d3a8',0);E(8,-14,6.2,5.8,c,1.4);E(12,-12,3.6,2.7,'#f3d3a8',1);E(14.6,-13,1.5,1.2,'#2b1d16',0);olho(9.6,-15.4);ctx.save();ctx.translate(4,-17);ctx.rotate(.35);E(0,4,2.8,5.4,'#8b5a3c',1.1);ctx.restore()}
  else if(k==='hamster'){patas([-3,3],sw*.6,'#c98a42',-2);E(0,-6,8.4,6.2,c,1.4);E(1,-3.6,5.4,3,'#fff3df',0);E(5,-9,5.4,5,c,1.4);E(3,-13.6,2,2,'#f7b7b0',1.1);E(7.4,-13.6,2,2,'#f7b7b0',1.1);E(8.6,-7.4,2.6,2.2,'#fff3df',0);olho(5,-9.8);olho(8.8,-9.8);E(8,-8,.9,.7,'#b5651d',0)}
  else if(k==='coelho'){E(-9,-7,3.2,3.2,'#fff',1.1);patas([-5,4],sw*.6,'#e4d6c8',-2.5);E(-1,-6.4,8.2,5.8,c,1.4);[-1,1].forEach(d=>{ctx.save();ctx.translate(6+d*2.2,-17);ctx.rotate(d*.16+Math.sin(T*2.4+d)*.06);E(0,-5,2.1,6.4,c,1.2);E(0,-5,1,4.4,'#ffb3c7',0);ctx.restore()});E(6,-13,5.6,5.2,c,1.4);olho(5.6,-13.6);olho(9.4,-13.6);E(8,-11.2,1,.7,'#ff8fc0',0)}
  else if(k==='tartaruga'){patas([-6,5],sw*.5,'#5f8f4c',-2.5);E(11,-9,4.2,3.8,c,1.3);olho(12.4,-10);line([[12,-7.4],[14,-7.8]],O,.9);P([[-10,-4],[-8,-11],[-1,-14.5],[6,-11],[8,-4]],'#8a6a3a',1.4);P([[-5,-6],[-3.5,-11],[1.5,-11],[3,-6]],'#b08d52',.9);rr(-10.5,-5,19.5,3,1.5,'#d8c08a',1.1)}
  else if(k==='raposa'){ctx.save();ctx.translate(-8,-7);ctx.rotate(-2.6+rab*.6);E(7,0,8.4,3.8,c,1.3);E(12.6,0,3.2,2.6,'#fff',0);ctx.restore();patas([-5,-2,3,6],sw,'#5a3322');E(0,-7,9,4.8,c,1.4);E(8,-13,5.8,5,c,1.4);P([[3.6,-15.5],[4.6,-22],[8,-17.4]],c,1.2);P([[8.8,-17.4],[12,-22],[13,-15]],c,1.2);P([[8,-10.4],[13.6,-12],[9.6,-8.6]],'#fff',0);E(14,-11.8,1.2,1,'#2b1d16',0);olho(6.8,-13.6);olho(10.8,-13.6)}
  else if(k==='pinguim'){E(-3+sw*.5,-1,3,1.5,'#ffb347',1);E(4-sw*.5,-1,3,1.5,'#ffb347',1);const w=and?Math.sin(T*11)*.3:0;ctx.save();ctx.rotate(w*.25);E(0,-11,7,10,c,1.4);E(1.4,-9.6,4.8,7.8,'#fff',0);E(-6.4,-11,2,5.4,'#22304a',1);E(1,-21,6,5.6,c,1.4);E(2.4,-20,4.2,3.8,'#fff',0);olho(1,-21);olho(4.6,-21);P([[2,-19.4],[7.6,-18.6],[2.4,-17.4]],'#ffb347',1);ctx.restore()}
  else if(k==='panda'){patas([-6,-2,3,7],sw,'#2b2b33',-4);E(0,-8,10,6.4,c,1.4);E(5,-6.6,3.4,4.6,'#2b2b33',0);E(2.4,-20.6,2.4,2.4,'#2b2b33',1);E(11.4,-20.6,2.4,2.4,'#2b2b33',1);E(7,-15,6.6,6,c,1.4);E(5,-15.4,2,2.3,'#2b2b33',0);E(9.8,-15.4,2,2.3,'#2b2b33',0);E(5.2,-15.6,.8,.9,'#fff',0);E(9.8,-15.6,.8,.9,'#fff',0);E(7.8,-12.6,1.2,.9,'#2b2b33',0)}
  else if(k==='papagaio'){const fl=and?Math.sin(T*16)*.7:.25;line([[-1,-2],[-1,0]],'#8b5a3c',1.6);line([[2,-2],[2,0]],'#8b5a3c',1.6);P([[-4,-6],[-1,-4],[-9,3],[-11,1]],'#3a86ff',1);E(0,-10,6,8,c,1.4);ctx.save();ctx.translate(-2,-13);ctx.rotate(fl);E(-1,5,3.2,6.4,'#2b9348',1.1);E(-1,8.6,2.2,2.8,'#3a86ff',0);ctx.restore();E(2,-20,5.4,5.2,c,1.3);E(3.6,-20.6,2.4,2.5,'#fff',0);olho(4,-20.6);P([[6.4,-21.4],[10.4,-18.6],[6,-17]],'#ffd23f',1)}
  else if(k==='dragao'){ctx.save();ctx.translate(-8,-5);ctx.rotate(rab*.4);P([[0,-3],[-10,1],[-13,-3],[-11,3],[0,3]],c,1.2);ctx.restore();patas([-5,4],sw,'#3f9d72',-3);const fl=Math.sin(T*(and?12:4))*.35;ctx.save();ctx.translate(-3,-11);ctx.rotate(fl);P([[0,0],[-9,-9],[-11,-2],[-6,0],[-6,3]],'#ffd9a0',1.2);ctx.restore();E(0,-7,8.4,6,c,1.4);E(2.4,-5.4,4.4,3.8,'#ffe9b0',0);P([[4.4,-20],[3.4,-25],[7.2,-21.6]],'#ffd23f',1);P([[9.4,-21.6],[12.6,-25],[12,-19.6]],'#ffd23f',1);E(8,-16,6.2,5.6,c,1.4);E(12,-13.8,3,2.3,'#7fd1a8',.9);olho(7,-17);olho(11,-17);if((T*.6)%5<.5){E(17,-13.6,2.6,1.6,'#ff8c42',0);E(16,-13.6,1.4,.9,'#ffe98a',0)}}
  else return false;
  return true
 }
 function roupas(k,r){
  if(!r)return;const [x,y,t]=ANC[k],top=y-t+.6,nx=k==='pinguim'||k==='papagaio'?x-1:x-2.6,ny=y+t-.4,w=k==='tartaruga'?2.6:t*.72;
  if(r.costas==='capa'){const o=Math.sin(T*5)*1.4;P([[nx-1,ny-1],[nx+1,ny+2.4],[nx-13,ny+6+o],[nx-15,ny+o]],'#d62839',1.2);E(nx,ny,1.5,1.5,'#ffd23f',.8)}
  if(r.pescoco==='guizo'){E(nx,ny,w,1.7,'#d62839',1);E(nx+1.6,ny+2,1.7,1.7,'#ffd23f',.9)}
  else if(r.pescoco==='gravata'){P([[nx+1,ny],[nx-4,ny-2.8],[nx-4,ny+2.8]],'#5b3fa0',1);P([[nx+1,ny],[nx+6,ny-2.8],[nx+6,ny+2.8]],'#5b3fa0',1);E(nx+1,ny,1.3,1.4,'#ffd23f',.8)}
  else if(r.pescoco==='cachecol'){rr(nx-5,ny+1,3.4,7,1.5,'#738B72',1);E(nx,ny,w+.8,2.2,'#8fae8d',1.1);line([[nx-2,ny-1.6],[nx-2,ny+1.6]],'#fff',1);line([[nx+2,ny-1.6],[nx+2,ny+1.6]],'#fff',1)}
  if(r.rosto==='oculos'){const ex=k==='pinguim'||k==='papagaio'?2.6:1.4;rr(x+ex-4.6,y-2.4,4,3,1.2,'#22222b',.8);rr(x+ex+.2,y-2.4,4,3,1.2,'#22222b',.8);line([[x+ex-1,y-1.6],[x+ex+.4,y-1.6]],'#22222b',1.1)}
  const c=r.cabeca;
  if(c==='laco'){P([[x,top],[x-5,top-3.4],[x-5,top+2.6]],'#ff8fc0',1);P([[x,top],[x+5,top-3.4],[x+5,top+2.6]],'#ff8fc0',1);E(x,top-.3,1.5,1.6,'#ff5fa2',.8)}
  else if(c==='bone'){ctx.beginPath();ctx.ellipse(x,top+1,t*.9,4.6,0,Math.PI,0);ctx.closePath();ctx.fillStyle='#3a86ff';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.1;ctx.stroke();rr(x+t*.4,top,6,1.8,.9,'#2366c9',.9)}
  else if(c==='flor'){for(let i=-2;i<=2;i++)E(x+i*2.4,top+Math.abs(i)*.6,1.7,1.7,['#ff8fc0','#ffd23f','#fff','#cdb4f0','#ff8c8c'][i+2],.8)}
  else if(c==='chef'){rr(x-3.8,top-2.6,7.6,3.6,1,'#fff',1);E(x-2.6,top-4.6,2.8,2.6,'#fff',1);E(x+2.6,top-4.6,2.8,2.6,'#fff',1);E(x,top-5.6,3,2.8,'#fff',1)}
  else if(c==='noel'){P([[x-5,top+.6],[x+5,top+.6],[x-5.6,top-8]],'#d62828',1.1);rr(x-5.6,top-.6,11.2,2.6,1.3,'#fff',.9);E(x-5.8,top-8.2,1.9,1.9,'#fff',.8)}
  else if(c==='coroa'){P([[x-4.8,top+1],[x-5.4,top-5],[x-2.4,top-2.2],[x,top-6.4],[x+2.4,top-2.2],[x+5.4,top-5],[x+4.8,top+1]],'#ffd23f',1.1);E(x,top-.8,1.1,1.1,'#e63946',0)}
 }
 const etiqueta=(e,p)=>{if(!(e.tagT>T))return;const t=petNome(e.k==='g'?'gato':e.p);ctx.save();ctx.font='800 10.5px "Baloo 2",sans-serif';const w=ctx.measureText(t).width+14;rr(p[0]-w/2,p[1]-54,w,16,8,'#738B72',1.3);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(t,p[0],p[1]-42);ctx.restore()};
 function petDesenha(k,x,y,esc,and,r,d){ctx.save();ctx.translate(x,y);ctx.scale(esc*(d||1),esc);if(k==='gato'){catOrig({seed:1,path:and?[1]:[],st:'idle',fur:PETS.gato.cor,face:1},[0,0])}else corpo(k,and);roupas(k,r);ctx.restore()}
 const catOrig=drawCat;
 drawCat=function(e,p){catOrig.apply(this,arguments);if(e.k!=='g'||!S.pets||!S.pets.gato)return;
  const r=S.pets.gato.r;if(r){const and=e.path.length>0,bob=and?Math.abs(Math.sin((T+e.seed)*10))*1.5:0;ctx.save();ctx.translate(p[0],p[1]-bob);ctx.scale(e.face||1,1);roupas('gato',r);ctx.restore()}
  etiqueta(e,p)};
 const dcOrig=drawChar;
 drawChar=function(e){if(e.k!=='pet')return dcOrig.apply(this,arguments);
  const p=iso(e.x+.5,e.y+.5),and=e.path.length>0,ave=e.p==='papagaio',pul=e.p==='coelho',bob=and?Math.abs(Math.sin(T*(pul?8:10)+e.seed))*(pul?7:1.6)+(ave?9:0):0;
  E(p[0],p[1],11,4,'rgba(0,0,0,.15)',0);petDesenha(e.p,p[0],p[1]-bob,1.2,and,S.pets&&S.pets[e.p]&&S.pets[e.p].r,e.face||1);etiqueta(e,p)};
 const IC={};
 window.petIcone=(k,r,apag)=>{const c=k+JSON.stringify(r||0)+(apag?1:0);return IC[c]||(IC[c]=canvasIcon(q=>{if(apag)q.globalAlpha=.45;petDesenha(k,k==='pinguim'||k==='papagaio'?32:33,50,1.35,false,r,1)}))};
 const roupaIcone=k=>IC['r'+k]||(IC['r'+k]=canvasIcon(q=>{const s=PET_ROUPAS[k].s,o={};o[s]=k;petDesenha('gato',31,47,1.4,false,o,1)}));

 // ---------- no café ----------
 function sincroniza(){if(!S)return;ents=ents.filter(e=>e.k!=='pet');
  for(const k of (S.petAtivos||[]).slice(0,3)){if(!PETS[k]||!petTem(k)||k==='gato')continue;const L=[];for(let x=B();x<F;x++)for(let y=B();y<F;y++)if(walkable(x,y))L.push([x,y]);const c=L.length?pick(L):[B(),B()];ents.push({k:'pet',p:k,x:c[0],y:c[1],path:[],st:'idle',seed:rnd(0,6),face:1,wt:rnd(1,4)})}}
 const swOrig=syncWaiters;
 syncWaiters=function(){if(!(typeof VISITA!=='undefined'&&VISITA))petsInit();const r=swOrig.apply(this,arguments);sincroniza();return r};
 const upOrig=update;
 update=function(dt){const r=upOrig.apply(this,arguments);
  if(!(typeof GUIA!=='undefined'&&GUIA))for(const e of ents)if(e.k==='pet'){
   if(e.path.length)step(e,dt,{tartaruga:.6,coelho:1.9,cachorro:1.7}[e.p]||1.3);
   else{e.wt-=dt;if(e.wt<=0){const tx=B()+Math.floor(Math.random()*N()),ty=B()+Math.floor(Math.random()*N());if(walkable(tx,ty))go(e,(x,y)=>x===tx&&y===ty);e.wt=rnd(3,9)}}}
  return r};
 const tapOrig=tap;
 tap=function(sx,sy){
  if(!edit&&!(typeof VISITA!=='undefined'&&VISITA)&&!hitCust(sx,sy)){const [wx,wy]=toWorld(sx,sy),e=ents.find(e=>{if(e.k!=='pet'&&e.k!=='g')return false;const p=iso(e.x+.5,e.y+.5);return Math.abs(wx-p[0])<15&&wy<p[1]+5&&wy>p[1]-28});
   if(e){e.tagT=T+3;carinho(e.k==='g'?'gato':e.p,1);return}}
  return tapOrig.apply(this,arguments)};

 // ---------- amizade ----------
 const T_CAR=10*60000,T_PET=60*60000,petiscoP=50;
 function amiga(k,n){const p=S.pets[k],a=petNv(k),g=Math.round(n*(1+bonusCafe('amizade')/100));p.a=(p.a||0)+g;const b=petNv(k);
  if(b>a){sfx('level');toast(`💞 ${petNome(k)} agora é ${PET_NVN[b-1]}! ${petBonusT(k,b)}`)}return g}
 const coracoes=k=>{const e=ents.find(e=>k==='gato'?e.k==='g':e.p===k);if(!e)return;const p=iso(e.x+.5,e.y+.5);for(let i=0;i<4;i++)part(p[0]+rnd(-8,8),p[1]-24,'heart',{life:1.2,vy:rnd(-40,-20)})};
 const espera=(k,c,ms)=>Math.max(0,ms-(Date.now()-(S.pets[k][c]||0)));
 const tempo=ms=>{const m=Math.ceil(ms/60000);return m>=60?'1h':m+' min'};
 function carinho(k,noCafe){const f=espera(k,'tc',T_CAR);coracoes(k);sfx('pop');
  if(f>0){if(!noCafe)toast(`${petNome(k)} já ganhou carinho. De novo em ${tempo(f)}`);return}
  S.pets[k].tc=Date.now();const n=petNv(k),g=amiga(k,4);if(petNv(k)===n)toast(`💗 Carinho em ${petNome(k)}: +${g} de amizade`);save()}
 function petisco(k){const f=espera(k,'tp',T_PET);if(f>0)return toast(`${petNome(k)} está de barriga cheia. De novo em ${tempo(f)}`);if(S.coins<petiscoP)return toast('Moedas insuficientes');
  gastar(petiscoP);S.pets[k].tp=Date.now();coracoes(k);sfx('serve');const n=petNv(k),g=amiga(k,10);if(petNv(k)===n)toast(`🦴 ${petNome(k)} adorou o petisco: +${g} de amizade`);save();hud()}
 function gastar(n){S.coins-=n;S.stats.spent=(S.stats.spent||0)+n}
 function comprar(k){const D=PETS[k];if(petTem(k)||S.lv<D.lv||S.coins<D.p)return;gastar(D.p);S.pets[k]={a:0};if(S.petAtivos.length<3)S.petAtivos.push(k);if(S.petComp==='gato')S.petComp=k;sincroniza();sfx('level');save();hud();petSel=k;openSheet('pets');toast(`🐾 ${D.n} chegou ao café! Escolha um nome para ele.`)}
 function vestir(k,r){const R=PET_ROUPAS[r],p=S.pets[k];
  if(!S.petRoupas.includes(r)){if(S.lv<R.lv||S.coins<R.p)return;gastar(R.p);S.petRoupas.push(r);hud()}
  p.r=p.r||{};if(p.r[R.s]===r)delete p.r[R.s];else{p.r[R.s]=r;p.v=p.v||[];if(!p.v.includes(r)){p.v.push(r);const n=petNv(k),g=amiga(k,20);if(petNv(k)===n)toast(`👗 ${petNome(k)} amou a roupa nova: +${g} de amizade`);coracoes(k)}}
  sfx('pop');save()}

 // ---------- telas ----------
 let petSel='gato';
 const barra=k=>{const a=S.pets[k].a||0,n=petNv(k),de=PET_NV[n-1],ate=PET_NV[n];return`<div class="ptAm"><b>💞 ${PET_NVN[n-1]}</b><small>${ate?`${a} de ${ate}`:'Amizade máxima'}</small><div class="ptBar"><i style="width:${ate?(a-de)/(ate-de)*100:100}%"></i></div></div>`};
 function telaPets(B){
  $('shT').textContent='Meus pets';if(!petTem(petSel))petSel=S.petComp||'gato';
  const k=petSel,p=S.pets[k],n=petNv(k),comp=S.petComp===k,at=k==='gato'||S.petAtivos.includes(k),fc=espera(k,'tc',T_CAR),fp=espera(k,'tp',T_PET),rs=Object.entries(PET_ROUPAS).filter(([r,R])=>!R.ev||XMAS()||S.petRoupas.includes(r));
  B.innerHTML=`<div class="ptLista">${Object.keys(PETS).filter(petTem).map(x=>`<button data-ptsel="${x}" class="${x===k?'on':''}"><img src="${petIcone(x,S.pets[x].r)}" alt=""><span>${nvEsc(petNome(x))}</span>${S.petComp===x?'<em>⭐</em>':''}</button>`).join('')}<button data-ptloja class="mais"><i>+</i><span>Mais pets</span></button></div>
  <div class="ptPalco"><img src="${petIcone(k,p.r)}" alt=""></div>
  <div class="ptNome"><input id="ptNm" maxlength="14" value="${nvEsc(p.nome||'')}" placeholder="Nome do ${PETS[k].n.toLowerCase()}" autocomplete="off"><button class="btn b2" data-ptnome>Salvar</button></div>
  ${barra(k)}
  <div class="ptBon ${comp?'on':''}"><b>${petBonusT(k,n)}</b><small>${comp?'Companheiro: este bônus está valendo.':'Só o companheiro dá bônus.'} ${n<5?'No próximo nível de amizade: '+petBonusT(k,n+1)+'.':''}</small></div>
  <div class="ptAc"><button class="btn" data-ptcar ${fc?'disabled':''}>💗 Carinho${fc?`<small>em ${tempo(fc)}</small>`:'<small>grátis</small>'}</button><button class="btn" data-ptpet ${fp||S.coins<petiscoP?'disabled':''}>🦴 Petisco${fp?`<small>em ${tempo(fp)}</small>`:`<small>${petiscoP} moedas</small>`}</button></div>
  <div class="ptAc"><button class="btn b2" data-ptcomp ${comp?'disabled':''}>⭐ ${comp?'É o companheiro':'Tornar companheiro'}</button>${k==='gato'?'<button class="btn b2" disabled>🏠 Sempre no café</button>':`<button class="btn b2" data-ptat>${at?'🏠 Tirar do café':'🚶 Levar ao café'}</button>`}</div>
  <h4>Roupas</h4><p class="note">Cada roupa que ele veste pela primeira vez dá +20 de amizade. Comprou uma vez, todos os pets podem usar.</p>
  <div class="ptRs">${rs.map(([r,R])=>{const tem=S.petRoupas.includes(r),us=p.r&&p.r[R.s]===r,lk=!tem&&R.lv>S.lv;return`<button data-ptr="${r}" class="${us?'on':''} ${lk?'lk':''}" ${lk||(!tem&&S.coins<R.p)?'disabled':''}><img src="${roupaIcone(r)}" alt=""><b>${R.n}</b><small>${us?'Tirar':tem?'Vestir':lk?'Nível '+R.lv:'🪙 '+fmtN(R.p)}</small></button>`}).join('')}</div>`;
  const q=(s,f)=>B.querySelectorAll(s).forEach(b=>b.onclick=e=>{e.stopPropagation();f(b);if(sheet==='pets')renderSheet()});
  q('[data-ptsel]',b=>{sfx('pop');petSel=b.dataset.ptsel});
  B.querySelector('[data-ptloja]').onclick=e=>{e.stopPropagation();sfx('pop');shopCat='pets';openSheet('loja')};
  q('[data-ptcar]',()=>carinho(k));q('[data-ptpet]',()=>petisco(k));q('[data-ptr]',b=>vestir(k,b.dataset.ptr));
  q('[data-ptcomp]',()=>{S.petComp=k;sfx('level');save();hud();toast(`⭐ ${petNome(k)} é o companheiro: ${petBonusT(k)}`)});
  q('[data-ptat]',()=>{if(at)S.petAtivos=S.petAtivos.filter(x=>x!==k);else{if(S.petAtivos.length>=3)return toast('Cabem 3 pets passeando, além do gatinho. Tire um antes.');S.petAtivos.push(k)}sfx('pop');sincroniza();save()});
  q('[data-ptnome]',()=>{const t=$('ptNm').value.replace(/\s+/g,' ').trim();if(t.length<2)return toast('Escolha um nome com pelo menos 2 letras');const prim=!p.nome;p.nome=t;sfx('pop');$('ptNm').blur();const g=prim?amiga(k,10):0;toast(`🐾 Agora ele se chama ${t}!${g?` +${g} de amizade`:''}`);save()});
 }
 function lojaPets(B){
  const ch=B.querySelector('.chips'),d=document.createElement('div');
  d.innerHTML=`<p class="note">Todos os seus pets passeiam pelo café (até 3 de cada vez, além do gatinho), mas só o <b>companheiro</b> dá bônus. Quanto maior a amizade, maior o bônus.</p><button class="btn b2 ptIr" data-ptmeus>🐾 Cuidar dos meus pets</button>`
  +Object.entries(PETS).map(([k,D])=>{const t=petTem(k),lk=!t&&D.lv>S.lv;return`<div class="row ${lk?'lock':''} ${t?'cur':''}" data-k="pet${k}"><img src="${petIcone(k,t?S.pets[k].r:null)}" alt=""><div><div class="t">${t?nvEsc(petNome(k)):D.n}</div><div class="s">${lk?'Libera no nível '+D.lv:D.d}<br><b>${petBonusT(k,t?petNv(k):1)}</b>${t?'':` <small>até ${String(petBonusV(k,5)).replace('.',',')}%</small>`}</div></div>${lk?'<span></span>':t?`<button class="btn b2" data-ptver="${k}">Cuidar</button>`:`<button class="btn" data-ptcompra="${k}" ${S.coins<D.p?'disabled':''}>${fmtN(D.p)}</button>`}</div>`}).join('')
  +`<h4>Para os pets</h4>`+itemRow('pote',DEF.pote,`<button class="btn" data-buy="pote" ${S.coins<DEF.pote.p?'disabled':''}>${DEF.pote.p}</button>`)
  +`<p class="note">As roupinhas ficam na tela de cada pet.</p>`;
  ch?ch.after(d):B.prepend(d);
  const on=ch&&ch.querySelector('.on');if(on)ch.scrollLeft=on.offsetLeft-ch.offsetLeft-(ch.clientWidth-on.offsetWidth)/2;
  d.querySelector('[data-ptmeus]').onclick=e=>{e.stopPropagation();sfx('pop');openSheet('pets')};
  d.querySelectorAll('[data-ptver]').forEach(b=>b.onclick=e=>{e.stopPropagation();sfx('pop');petSel=b.dataset.ptver;openSheet('pets')});
  d.querySelectorAll('[data-ptcompra]').forEach(b=>b.onclick=e=>{e.stopPropagation();comprar(b.dataset.ptcompra)});
 }
 const rsOrig=renderSheet;
 renderSheet=function(){
  if(sheet==='pets'&&S){petsInit();const sh=$('sheet');sh.dataset.view='pets';sh.classList.remove('fixh');sig=sheetSig();
   if(document.activeElement&&document.activeElement.id==='ptNm'&&$('shB').contains(document.activeElement)&&document.activeElement.value!==(S.pets[petSel]&&S.pets[petSel].nome||''))return;
   return telaPets($('shB'))}
  const r=rsOrig.apply(this,arguments);
  if(sheet==='loja'&&shopCat==='pets'&&S){petsInit();lojaPets($('shB'))}
  return r};

 // botão no menu lateral
 const mi=document.querySelector('#menuP [data-m="pets"]');
 if(mi)mi.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#5e372c" stroke-width="2.4"><ellipse cx="12" cy="22" rx="4.6" ry="6" fill="#E8A4A7"/><ellipse cx="20" cy="13" rx="4.6" ry="6.2" fill="#E8A4A7"/><ellipse cx="30" cy="13" rx="4.6" ry="6.2" fill="#E8A4A7"/><ellipse cx="38" cy="22" rx="4.6" ry="6" fill="#E8A4A7"/><path d="M25 22c7 0 13 8 13 14 0 5-6 6-13 4-7 2-13 1-13-4 0-6 6-14 13-14z" fill="#8B5545"/></g></svg>');

 window.petsDev=k=>{petsInit();if(k==='todos'){for(const x in PETS)if(!petTem(x))S.pets[x]={a:0};S.petRoupas=Object.keys(PET_ROUPAS);sincroniza()}else if(k==='ami'){amiga(petSel,100)}else for(const x in S.pets){S.pets[x].tc=0;S.pets[x].tp=0}save()};
 if(S){petsInit();sincroniza();save()}

 try{const en={'Pets':'Pets','Meus pets':'My pets','Mais pets':'More pets','Salvar':'Save','Para os pets':'For pets','🐾 Cuidar dos meus pets':'🐾 Care for my pets','Cuidar':'Care','Vestir':'Wear','Tirar':'Take off','Gatinho':'Kitty','Hamster':'Hamster','Coelhinho':'Bunny','Tartaruga':'Turtle','Raposinha':'Little fox','Pinguim':'Penguin','Panda':'Panda','Dragãozinho':'Little dragon','Conhecido':'Acquaintance','Colega':'Pal','Amigo':'Friend','Grande amigo':'Great friend','Melhor amigo':'Best friend','Amizade máxima':'Max friendship'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
