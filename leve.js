// Modo Leve: menos pontos na tela, 30 quadros por segundo e desenhos guardados para não refazer tudo a cada quadro
(()=>{
 const KEY_L='dc-leve';
 const emVisita=()=>typeof VISITA!=='undefined'&&!!VISITA;
 const tela=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
 let fundo=null,fKey='',fCam=null,fT=0,OBJ=new Map(),PES=new WeakMap(),CERCA={},atual=null,nNovos=0,nPes=0,zAnt=0,zT=0;
 const limpar=()=>{fundo=null;fKey='';OBJ.clear();PES=new WeakMap();CERCA={}};
 window.leveLigar=v=>{LEVE=!!v;try{localStorage.setItem(KEY_L,LEVE?'1':'0')}catch(e){}if(S)delete S.menosFx;limpar();document.body.classList.toggle('leve',LEVE);resize();if(typeof nvLeve==='function')nvLeve()};
 // roda um desenho em outra tela, com o relógio parado para nada pular quando for refeito
 const pintar=(c,fn)=>{const t=T;T=0;try{withCtx(c.getContext('2d'),fn)}finally{T=t}};

 // quadros: 30 por segundo no salão e 10 com um menu aberto por cima
 window.levePula=ms=>LEVE&&ms<(sheet&&sheet!=='decorar'?95:30);

 // 1) céu, terreno, piso e paredes viram uma foto só
 window.leveFundo=fn=>{
  if(!LEVE||edit){fundo=null;return fn()}
  const k=[cam.z,W,H,DPR,F,N(),S.wall,S.floor,S.win,S.env,S.door,S.name,STARS,S.lv,XMAS()?1:0,Math.round(LIT.n*12),Math.round(LIT.dusk*12),Math.round(WXD*6),LANG,DISCO?1:0,ARRAIA?1:0,emVisita()?1:0].join('|'),ag=performance.now();
  const mesma=fundo&&k===fKey,dx=mesma?(fCam[0]-cam.x)*cam.z*DPR:0,dy=mesma?(fCam[1]-cam.y)*cam.z*DPR:0,mexeu=Math.abs(dx)+Math.abs(dy)>.5;
  // com o dedo arrastando, a mesma foto desliza e só é refeita algumas vezes por segundo
  if(!mesma||(mexeu?ag-fT>110:ag-fT>6000)){
   if(!fundo||fundo.width!==cv.width||fundo.height!==cv.height)fundo=tela(cv.width,cv.height);
   pintar(fundo,fn);fKey=k;fCam=[cam.x,cam.y];fT=ag;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.drawImage(fundo,0,0)
  }else{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;if(mexeu){ctx.fillStyle=ENV().g2;ctx.fillRect(0,0,cv.width,cv.height)}ctx.drawImage(fundo,dx,dy)}
  ctx.setTransform(DPR*cam.z,0,0,DPR*cam.z,DPR*(W/2-cam.x*cam.z),DPR*(H/2-cam.y*cam.z))};

 const escala=()=>Math.min(2.4,Math.max(.5,cam.z*DPR));
 const parado=()=>{const a=performance.now();if(zAnt!==cam.z){zAnt=cam.z;zT=a}return a-zT>220};
 // 2) móveis: cada um é desenhado uma vez e reaproveitado enquanto não mudar
 const OX=66,OY=152,OH=196,doOrig=drawObj;
 drawObj=function(o,a){
  if(!LEVE||edit||a!==undefined||!cv||ctx.canvas!==cv||!o.id||o.c||o.pend||(o.pop&&now()-o.pop<900)||(o.drop&&now()-o.drop<900)||(o.hop&&now()-o.hop<500)||ehMaq(o.t)||(isTable(o)&&ents.some(e=>e.table===o&&(e.st==='eat'||e.st==='hap'))))return doOrig.apply(this,arguments);
  const tb=isChair(o)?tableOf(o):null,k=o.t+'|'+o.x+'|'+o.y+'|'+(o.lv||1)+'|'+(o.dish||'')+'|'+(o.serv||0)+'|'+(o.food?1:0)+'|'+(o.rot||0)+'|'+(tb?tb.x+','+tb.y:'')+'|'+(o.on?1:0),z=escala(),p=iso(o.x+.5,o.y+.5);
  let s=OBJ.get(o.id);
  if(!s||s.k!==k||(s.z!==z&&parado()&&nNovos<10)){nNovos++;const c=s&&s.z===z?s.c:tela(OX*2*z,OH*z);c.getContext('2d').setTransform(1,0,0,1,0,0);c.getContext('2d').clearRect(0,0,c.width,c.height);
   pintar(c,()=>{ctx.setTransform(z,0,0,z,(OX-p[0])*z,(OY-p[1])*z);doOrig(o)});s={k,z,c};OBJ.set(o.id,s)}
  ctx.globalAlpha=1;ctx.drawImage(s.c,p[0]-OX,p[1]-OY,s.c.width/s.z,s.c.height/s.z)};

 // 3) pessoas: o corpo é redesenhado algumas vezes por segundo (8 no Modo Leve, até 25 no normal), mas anda liso
 const PX=46,PY=92,PH=124,dpOrig=drawPerson,dcOrig=drawChar;
 drawChar=function(e){atual=!edit&&e.k!=='g'&&e.k!=='petv'?e:null;try{return dcOrig.apply(this,arguments)}finally{atual=null}};
 drawPerson=function(bx,by,L,A){
  const e=atual;if(!e||ctx.canvas!==cv||(e.k==='p'&&L.oc))return dpOrig.apply(this,arguments);
  const k=[A.sf,A.costas,A.tras,A.vira,L.mod,L.brb,L.laco,A.sit,A.eat,A.stir,A.happy,A.carry,A.mood,A.walk,L.out,L.hs,L.hc,L.skin,L.shirt,L.pants,L.acc,L.g,L.oc].join('|'),z=LEVE?escala():Math.min(3.4,Math.max(.6,cam.z*DPR)),ag=performance.now();let s=PES.get(e);
  // no modo normal só um terço das pessoas é refeito por quadro, assim celular fraco não engasga
  const vez=LEVE||nPes<Math.max(3,ents.length/3)||s&&ag-s.t>260;
  if(!s||s.k!==k||vez&&ag-s.t>(LEVE?A.walk?110:A.eat||A.happy||A.stir?140:260:A.walk?38:A.eat||A.happy||A.stir?55:95)||(s.z!==z&&parado())){
   nPes++;const c=s&&s.z===z?s.c:tela(PX*2*z,PH*z),x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,c.width,c.height);
   withCtx(x,()=>{ctx.setTransform(z,0,0,z,PX*z,PY*z);dpOrig(0,0,L,A)});s={k,z,c,t:s&&s.k===k?ag:ag-Math.random()*80};PES.set(e,s)}
  ctx.drawImage(s.c,bx-PX,by-PY,s.c.width/s.z,s.c.height/s.z)};

 // 4) cerca: só existem dois pedaços diferentes
 const fsOrig=fenceSeg;
 fenceSeg=function(a,b){
  if(!LEVE||edit||ctx.canvas!==cv)return fsOrig.apply(this,arguments);
  const d=b[0]>a[0]?'d':'e',z=escala();let s=CERCA[d];
  if(!s||(s.z!==z&&parado())){const c=tela(48*z,52*z);withCtx(c.getContext('2d'),()=>{const x0=d==='d'?8:40;ctx.setTransform(z,0,0,z,(x0-a[0])*z,(26-a[1])*z);fsOrig(a,b)});s=CERCA[d]={z,c}}
  ctx.drawImage(s.c,a[0]-(d==='d'?8:40),a[1]-26,s.c.width/s.z,s.c.height/s.z)};

 // 5) enfeites que só pesam
 const bcOrig=brilhosCafe;brilhosCafe=function(){if(LEVE){pulsosCafe.length=0;return}return bcOrig.apply(this,arguments)};
 const wxOrig=drawWx;drawWx=function(){if(!LEVE)return wxOrig.apply(this,arguments)};
 const luzes=(c)=>{ctx.save();cafePath();ctx.fillStyle=c;ctx.fill();ctx.restore()};
 const diOrig=discoFx;discoFx=function(){if(!LEVE)return diOrig.apply(this,arguments);luzes(['rgba(255,0,110,.2)','rgba(58,134,255,.2)','rgba(131,56,236,.22)','rgba(6,214,160,.18)'][Math.floor(T/.76)%4])};
 const arOrig=arraiaFx;arraiaFx=function(){if(!LEVE)return arOrig.apply(this,arguments);luzes('rgba(255,140,40,.1)')};
 const upOrig=update;
 update=function(){nNovos=nPes=0;const r=upOrig.apply(this,arguments);if(LEVE&&SCN){if(SCN.wxp)SCN.wxp.length=0;if(edit&&OBJ.size)OBJ.clear();if(OBJ.size>S.objs.length+40)OBJ.clear()}return r};

 // celular sofrendo: avisa uma vez que o Modo Leve existe
 let ult=0,soma=0,nq=0;
 (function mede(t){requestAnimationFrame(mede);const d=t-ult;ult=t;if(LEVE||!S||document.hidden||STANDBY||emVisita()||d>400||S.dicaLeve)return;soma+=d;if(++nq<400)return;const med=soma/nq;soma=nq=0;
  if(med>48&&!sheet&&!(typeof GUIA!=='undefined'&&GUIA)&&!tutOn()){S.dicaLeve=1;toast('🪶 O jogo está lento? Ligue o Modo Leve nas Configurações')}})(0);
 document.body.classList.toggle('leve',LEVE);
})();
