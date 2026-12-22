// Milionário chega de helicóptero: pousa ao lado da calçada, ele desce, toma o café e vai embora voando
let HELI=null;
(()=>{
 const HX=()=>F+3.4,HY=()=>Math.min(DY()+6.2,F-.8),ALT=300;
 const ez=k=>1-Math.pow(1-Math.min(1,Math.max(0,k)),3);
 function altura(){if(!HELI)return 0;const t=HELI.t;
  if(HELI.st==='in')return ALT*Math.pow(1-Math.min(1,t/3.6),1.6);
  if(HELI.st==='out')return ALT*Math.pow(Math.min(1,t/3.6),1.7);return 0}
 function desvio(){if(!HELI)return 0;const t=HELI.t;
  if(HELI.st==='in')return 170*Math.pow(1-Math.min(1,t/3.6),1.6);
  if(HELI.st==='out')return -170*Math.pow(Math.min(1,t/3.6),1.5);return 0}

 function somHeli(seg){
  try{if(!AC||AC.state!=='running'||!S.snd||!S.snd.sfx||S.snd.mute||typeof noise!=='function')return;
   const t=AC.currentTime,n=Math.floor(seg/.085);
   for(let i=0;i<n;i++){const k=i/n,v=.07*Math.sin(Math.PI*k);noise(t+i*.085,.05,Math.max(.01,v),240)}}catch(e){}
 }

 window.heliChegar=()=>{
  if(HELI||!S||(typeof VISITA!=='undefined'&&VISITA))return false;
  HELI={st:'in',t:0,rot:0,vel:32,e:null};
  if(typeof vinheta==='function')vinheta('rico');
  sfx('bell');toast('🚁 Um milionário está chegando de helicóptero!');somHeli(4);
  return true
 };

 function descer(){
  const n=ents.length;spawn('normal');if(ents.length===n)return false;
  const e=ents[ents.length-1],hy=HY();
  e.x=F;e.y=hy;
  e.rico=1;e.extraCafe=300;e.chair=null;const cs=usableChairs(e);if(cs.length)toChair(e,pick(cs));else{e.qi=-1;requeue()}e.pat*=1.5;
  e.look={...e.look,shirt:'#1d1f2b',pants:'#1d1f2b',acc:'oculosescuros'};
  HELI.e=e;
  const p=iso(HX()+.5,HY()+.5);for(let i=0;i<6;i++)part(p[0]-20,p[1]-10,'spark',{vy:rnd(-60,-20),vx:rnd(-30,30),life:.8,col:'#ffd23f'});
  toast('💎 O milionário desceu! Gorjeta de 300 moedas se for bem atendido');
  return true
 }

 function tick(dt){
  if(!HELI)return;const h=HELI;h.t+=dt;
  const alvo=h.st==='park'&&!h.subindo?(h.t>2.5?0:Math.max(0,32*(1-h.t/2.5))):32;h.vel+=(alvo-h.vel)*Math.min(1,dt*2);h.rot+=h.vel*dt;
  if(h.st==='in'&&h.t>=3.6){h.st='park';h.t=0;const p=iso(HX()+.5,HY()+.5);for(let i=0;i<12;i++)part(p[0]+rnd(-30,30),p[1]-4,'puff',{life:.9,vy:rnd(-25,-6),vx:rnd(-70,70)});sfx('pop')}
  if(h.st==='park'){
   if(!h.e&&!h.tentou&&h.t>.9){h.tentou=1;if(!descer())h.semCliente=1}
   if(h.semCliente&&h.t>2){h.subindo=1}
   const e=h.e;
   if(e&&!ents.includes(e)){h.e=null;h.subindo=1;h.tSub=h.tSub||h.t}
   else if(e&&e.st==='out'&&Math.abs(e.x-F)<.35&&e.y>=HY()-.3){ents.splice(ents.indexOf(e),1);h.e=null;h.subindo=1;h.tSub=h.t;sfx('pop')}
   if(h.t>300&&!h.subindo){h.subindo=1;h.tSub=h.t}
   if(h.subindo&&h.t-(h.tSub||h.t)>1.2){h.st='out';h.t=0;somHeli(4)}
  }
  if(h.st==='out'&&h.t>=3.8)HELI=null;
 }

 function desenhar(){
  if(!HELI||typeof VISITA!=='undefined'&&VISITA)return;
  const a=altura(),dx=desvio(),p=iso(HX()+.5,HY()+.5),x=p[0]+dx,y=p[1]-a,r=HELI.rot;
  ctx.save();
  // heliponto
  if(HELI.st==='park'||(HELI.st==='in'&&HELI.t>1.5)||(HELI.st==='out'&&HELI.t<1)){
   ctx.globalAlpha=HELI.st==='in'?Math.min(1,(HELI.t-1.5)):HELI.st==='out'?1-HELI.t:1;
   E(p[0],p[1],48,24,'#e8e1cf',1.6);ctx.beginPath();ctx.ellipse(p[0],p[1],39,19.5,0,0,7);ctx.strokeStyle='#ffd23f';ctx.lineWidth=2;ctx.stroke();
   ctx.fillStyle='#8B5545';ctx.font='900 22px "Baloo 2",sans-serif';ctx.textAlign='center';ctx.save();ctx.translate(p[0],p[1]+1);ctx.scale(1,.55);ctx.fillText('H',0,8);ctx.restore();ctx.globalAlpha=1}
  // sombra
  const sc=Math.max(.35,1-a/ALT*.6);ctx.globalAlpha=.25*sc;E(p[0]+dx*.6,p[1],44*sc,14*sc,'#000',0);ctx.globalAlpha=1;
  ctx.translate(x,y-24);ctx.scale(1.5,1.5);
  // cauda
  line([[-10,-2],[-46,-14]],'#1d1f2b',6);line([[-10,-2],[-46,-14]],'#ffd23f',1.4);
  rr(-52,-24,8,14,3,'#1d1f2b',1.2);
  const tr=r*2.5;line([[-48+Math.cos(tr)*7,-17+Math.sin(tr)*7],[-48-Math.cos(tr)*7,-17-Math.sin(tr)*7]],'#c9cdd3',1.6);
  // esquis
  line([[-14,14],[18,14]],'#4a3320',2.4);line([[-12,14],[-6,6]],'#4a3320',1.8);line([[12,14],[8,6]],'#4a3320',1.8);
  // corpo
  E(2,-2,26,14,'#1d1f2b',1.8);
  ctx.save();ctx.beginPath();ctx.ellipse(2,-2,26,14,0,0,7);ctx.clip();ctx.fillStyle='#ffd23f';ctx.fillRect(-26,2,56,3.5);ctx.restore();
  ctx.save();ctx.beginPath();ctx.ellipse(13,-5,12,9,0,0,7);ctx.fillStyle='#8fd3ff';ctx.fill();ctx.strokeStyle='#1d1f2b';ctx.lineWidth=1.4;ctx.stroke();ctx.restore();
  E(10,-9,3.5,2,'rgba(255,255,255,.7)',0);
  star(-8,-4,3.2,'#ffd23f');
  // rotor
  line([[2,-15],[2,-21]],'#1d1f2b',2.4);
  if(HELI.vel>8){ctx.globalAlpha=Math.min(.35,HELI.vel/90);E(2,-22,46,10,'#fff',0);ctx.globalAlpha=1}
  for(const k of [0,Math.PI]){const c=Math.cos(r+k),s=Math.sin(r+k);line([[2,-22],[2+c*46,-22+s*10]],'#2b2d3a',2.6)}
  E(2,-22,3,2,'#ffd23f',1);
  ctx.restore();
 }
 window.heliIcone=(cx,cy,sc,t)=>{ctx.save();ctx.translate(cx,cy);ctx.scale(sc,sc);
  line([[-10,-2],[-40,-12]],'#1d1f2b',5);rr(-45,-20,7,12,3,'#1d1f2b',1);line([[-14,14],[18,14]],'#ffd23f',2.2);
  E(2,-2,24,13,'#1d1f2b',1.6);E(13,-5,11,8,'#8fd3ff',1.2);line([[2,-14],[2,-19]],'#1d1f2b',2);
  const r=t*30;for(const k of [0,Math.PI])line([[2,-20],[2+Math.cos(r+k)*40,-20+Math.sin(r+k)*8]],'#fff',2.4);ctx.restore()};

 // liga no jogo: anda junto com o update e desenha por cima do cenário
 const upOrig=update;
 update=function(dt){const r=upOrig.apply(this,arguments);try{if(!GUIA_PAUSA())tick(dt)}catch(e){}return r};
 const GUIA_PAUSA=()=>typeof GUIA!=='undefined'&&!!GUIA;
 const drOrig=draw;
 draw=function(){const r=drOrig.apply(this,arguments);try{if(HELI){ctx.save();ctx.setTransform(DPR*cam.z,0,0,DPR*cam.z,DPR*(W/2-cam.x*cam.z),DPR*(H/2-cam.y*cam.z));desenhar();ctx.restore()}}catch(e){}return r};

 try{const en={'🚁 Um milionário está chegando de helicóptero!':'🚁 A millionaire is arriving by helicopter!','💎 O milionário desceu! Gorjeta de 300 moedas se for bem atendido':'💎 The millionaire is here! 300-coin tip if served well','Milionário a bordo':'Millionaire on board','Chegou de helicóptero!':'Arrived by helicopter!'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
