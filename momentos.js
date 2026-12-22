// Vinhetas curtas, sem bloquear toques nem mexer na câmera do jogador.
let destaqueCafe=null,proximoAmbiente=0;
function tocarTema(tipo){
 if(!AC||!S.snd.sfx||S.snd.mute)return;
 const t=AC.currentTime;
 const notas={vip:[55,62,67,71,74,79,78,79],critico:[50,57,62,65,64,57],partida:[65,69,72,77],volta:[72,76,79,84,88],gema:[55,62,67,74,79,86],nota:[72,74,76,79,84]}[tipo];
 notas?.forEach((m,i)=>{
  let a=t+i*(tipo==='critico'?.29:tipo==='nota'?.18:.115);
  tone(mf(m),a,.56,'triangle',.17);tone(mf(m+12),a+.018,.38,'sine',.045);
  if(tipo==='vip'&&i%2===0)noise(a,.16,.09,1550)
 })
}
function vinheta(tipo){
 const textos={vip:['Tapete vermelho','Uma estrela chegou!'],critico:['Visita do crítico','Capriche no atendimento'],partida:['Pedido a caminho','Entrega em andamento'],volta:['Entrega concluída','Toque na moto para receber'],rico:['Milionário a bordo','Chegou de helicóptero!'],pico:['Hora do café','Mais clientes chegando']};
 destaqueCafe={tipo,t:T,txt:textos[tipo]};tocarTema(tipo)
}
function mostrarMomento(){
 if(!destaqueCafe)return;
 const {t,tipo,txt}=destaqueCafe,u=T-t,d=tipo==='vip'?4.8:3.2;
 if(u>d){destaqueCafe=null;return}
 if(edit||sheet||SLEIGH||$('loot').classList.contains('on')||$('lvup').classList.contains('on'))return;
 const vip=tipo==='vip',crit=tipo==='critico',rico=tipo==='rico',pico=tipo==='pico',v=movCafe()?1:Math.max(0,Math.min(u*3,(d-u)*3,1));
 ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);const sc=Math.min(1,(W-120)/314,H/395),ab=document.getElementById('achB'),yT=(ab&&ab.classList.contains('on')?ab.getBoundingClientRect().bottom+8:66)+41*sc;ctx.translate(W/2-22,yT-65*(1-v));ctx.scale(sc,sc);ctx.globalAlpha=v;
 rr(-157,-41,314,82,22,vgrad(-41,41,pico?['#b5541c','#4a1f0c']:rico?['#6b5212','#1f1608']:vip?['#681742','#281531']:crit?['#354668','#19243e']:['#17766c','#0f3f43']),2);
 rr(-153,-37,306,74,19,null,0);ctx.strokeStyle='#ffda87';ctx.lineWidth=1.4;ctx.stroke();
 ctx.save();ctx.beginPath();ctx.roundRect(-152,-36,100,72,16);ctx.clip();
 if(vip){
  P([[-157,29],[-88,6],[-46,11],[-70,41],[-162,42]],'#c62943',0);
  const l=FAME.lim;
  if(l){let p=iso(LIMX()+.45,limoY()+LIML/2);ctx.save();ctx.translate(-103+(movCafe()?0:Math.max(0,1-u/2)*70),13);ctx.scale(.75,.75);ctx.translate(-p[0],-p[1]);drawLimo();ctx.restore()}
  for(let j=0;j<4;j++)star(-139+j*22,-22+j%2*9,movCafe()?4:3+3*Math.sin(u*6+j*3),'#fff4aa')
 }else if(pico){
  E(-106,0,29,29,'#fff0cc',1);ctx.font='36px '+EMO;ctx.textAlign='center';ctx.fillText(destaqueCafe.ic||'☕',-106,12);
  for(let j=0;j<3;j++){const ox=-136+j*30,bo=movCafe()?0:Math.abs(Math.sin(u*6+j))*3;ctx.font='13px '+EMO;ctx.fillText('🚶',ox,30-bo)}
 }else if(rico&&typeof heliIcone==='function'){
  heliIcone(-104,6+(movCafe()?0:Math.sin(u*5)*3),.95,u);for(let j=0;j<3;j++)star(-140+j*30,26,movCafe()?3:2+2*Math.sin(u*6+j*2),'#ffe398')
 }else if(crit){
  E(-106,0,29,29,'#fff0cc',1);ctx.font='38px '+EMO;ctx.textAlign='center';ctx.fillStyle='#342536';ctx.fillText('🧐',-106,12);
  for(let j=0;j<5;j++)star(-136+15*j,23,5,u>.28*j?'#ffd756':'#aca798')
 }else{
  let a=movCafe()?0:Math.sin(u*12)*1.6;
  ctx.translate(-106+(movCafe()?0:tipo==='partida'?u*11-16:Math.max(0,1-u)*52),4+a);
  for(let x of [-18,18]){E(x,12,9,9,'#24242e');E(x,12,4,4,'#cad2d8',0)}
  rr(-25,-7,40,15,7,'#ff714f');line([[6,3],[11,-17],[18,8]],'#ffb657',5);rr(-29,-25,22,19,3,'#ffcd68');line([[-18,-25],[-18,-6]],'#fff3cb',4);E(14,-14,5,5,'#fffcc3');luzCafe(17,-14,13,'#fff1a390')
 }
 ctx.restore();ctx.textAlign='left';ctx.fillStyle='#ffe398';ctx.font='800 16px "Baloo 2", sans-serif';ctx.fillText(txt[0],-48,-3,190);ctx.fillStyle='#fff';ctx.font='700 13px "Baloo 2", sans-serif';ctx.fillText(txt[1],-48,17,192);ctx.restore()
}
function estrelasCritica(){
 const n=S.cs||0;return Array.from({length:5},(_,i)=>'<i style="animation-delay:'+i*.18+'s">'+(i<n?'★':'☆')+'</i>').join('')
}
function climaSonoro(){
 if(T<proximoAmbiente||!AC||AC.state!=='running'||!S.snd.sfx||S.snd.mute||PARTY()||SLEIGH||destaqueCafe||document.hidden)return;
 proximoAmbiente=T+rnd(7,13);let t=AC.currentTime,k=S.env||'campo';
 if(k==='campo'||k==='floresta'){
  let f=k==='floresta'?1450:1900;
  for(let j=0;j<3;j++)tone(f+j*130,t+j*.16,.135,'sine',.04,SG,f+560-j*70);
  if(k==='floresta')noise(t,1.8,.055,1100)
 }else if(k==='praia'){for(let j=0;j<5;j++)noise(t+j*.28,1.5,[.02,.044,.07,.05,.025][j],510+j*125)}
 else if(k==='cidade'){tone(760,t,.38,'sine',.045);tone(920,t+.15,.49,'sine',.04);noise(t,1,.065,230)}
 else if(k==='neve'){noise(t,2.4,.075,430);tone(1320,t+.15,1.1,'sine',.034);tone(1760,t+.43,1.5,'sine',.024)}
}
function vidaCafe(){
 if(movCafe())return;
 const k=S.env||'campo',b=iso(B(),B())[1];
 ctx.save();ctx.translate(0,b);
 if(k==='campo'||k==='floresta'){
  for(let i=0;i<4;i++){
   const x=(i%2?1:-1)*(126+49*Math.sin(T*.47+i)),y=-39+24*Math.sin(T*.89+i*2),w=1+Math.abs(Math.sin(T*10+i))*4;
   for(let d of [-1,1]){E(x+d*w*.62,y-2,w*.67,3.4,i%2?'#ff99ba':'#ffd465',.8);E(x+d*w*.5,y+2,w*.45,2,'#fff0cc',.6)}
   line([[x,y-3],[x,y+3]],O,1)
  }
 }
 for(let j=0;j<3;j++){
  const x=(T*29+j*24)%1020-510,y=-218+Math.sin(T*.85+j)*8-j*12,f=4*Math.sin(T*5+j);
  line([[x-8,y-f],[x-4,y-2],[x,y+1],[x+4,y-2],[x+8,y-f]],k==='floresta'?'#fff6d4':'#3a4960',1.6)
 }
 if(k==='neve'||k==='campo'){
  let x=195+Math.sin(T*.35)*11,y=-18-Math.abs(Math.sin(T*2.2))**5*6;
  E(x,y+2,10,3,'#27313c35',0);E(x,y-4,7,6,'#fff3dc',1);E(x-4,y-13,2,6,'#ffe9de',1);E(x,y-14,2,6,'#ffe9de',1);E(x-5,y-7,5,5,'#fff5e9',1);E(x-7,y-8,1,1,O,0);E(x+7,y-5,3,3,'white',1)
 }
 ctx.restore()
}
function gestosCafe(e,x,y){
 if((e.k!=='c'&&!e.visita)||movCafe())return;
 const phase=T+e.seed;
 if(e.st==='sit'&&!e.wa&&e.chair&&Math.floor(T/4)%3===1){
  const tb=tableOf(e.chair);if(!tb)return;
  const amigo=ents.find(z=>z!==e&&z.k==='c'&&z.chair&&['sit','eat'].includes(z.st)&&tableOf(z.chair)===tb);
  if(amigo&&((e.x+e.y>amigo.x+amigo.y)===!!(Math.floor(T)%2))){
   const px=x+(e.x-e.y>amigo.x-amigo.y?-22:22);
   rr(px-10,y-51,20,12,5,'#fff9e8',1);
   for(let j=-1;j<=1;j++)E(px+j*5,y-45+Math.sin(T*8+j),1.5,1.5,O,0)
  }
 }
 if(e.st==='eat'&&e.want){
  const sip=[...pratosQuentes,...pratosFrios].includes(e.want),u=(1+Math.sin(phase*3))*.5;
  const px=x+11-u*9,py=y-15-u*15;
  line([[x+10,y-20],[px,py]],e.look.skin,4);
  if(sip){E(px+4,py-2,3,3,null,1.5);rr(px-5,py-6,10,8,2,'#fffaf1',1);E(px,py-6,4,1.5,REC[e.want].col,0);if(pratosQuentes.includes(e.want))steam(px,py-7,.48,e.seed)}
  else{line([[px+4,py+4],[px-2,py-2]],'#637285',2);E(px-3,py-3,3,2,REC[e.want].col,1)}
 }
}
function fachadaJanela(){
 const i=classeCafe(),c=etapasCafe[i];if(i===0)return;
 ctx.save();rr(1,2,48,7,2,c[2],1);
 for(let j=0;j<8;j++){E(4+j*6,1,4,3,'#307257',.5);E(4+j*6,-1,2,2,j%2?c[3]:'#ff9496',0)}
 if(i>=2){for(let j=0;j<9;j++)rr(-2+j*6,-37,6,10,2,j%2?'#fff1ce':c[2],.7);line([[-3,-37],[53,-37]],c[3],2)}
 if(i>=3){for(let x of [-6,56]){rr(x-3,-20,6,11,2,'#ffd885',1);luzCafe(x,-15,15,'#ffbd58a0')}}
 if(i>=4)for(let x of [0,50])P([[x,-33],[x+4,-27],[x,-21],[x-4,-27]],'#98eeff',1);
 ctx.restore()
}
function brasaoCafe(w){
 const i=classeCafe();if(!i)return;
 const c=etapasCafe[i];ctx.save();
 for(const d of [-1,1]){
  const x=d*(w/2+1);
  E(x,-32,6,6,c[3],1);E(x,-32,3,3,c[2],0);
  if(i>=3){line([[x,-28],[x,-16]],c[3],2);rr(x-4,-18,8,11,2,'#ffda80',1);luzCafe(x,-13,16,'#ffce6699')}
 }
 if(i>=4){P([[-25,-47],[-16,-53],[0,-50],[16,-53],[25,-47]],c[3],1);
  P([[0,-61],[8,-52],[0,-44],[-8,-52]],'#9ef7ff',1)}
 if(i===5){
  P([[-14,-50],[-18,-64],[-7,-58],[0,-70],[7,-58],[18,-64],[14,-50]],'#ffd167');
  E(0,-57,3,4,'#f15264',.8);for(let j=0;j<6;j++)star((j-2.5)*14,-64+Math.cos(j)*6,movCafe()?3:3+Math.sin(T*3+j)*2,'#fff2a0')
 }
 ctx.restore()
}
function destaquesItem(o,c){
 const d=DEF[o.t];if(!d||o.pend||movCafe())return;
 const r=raridadeItem(o.t,d);if(r<2)return;
 const n=r>=4?3:1,col=['','','#b4f1ff','#ebbdff','#ffe079','#ffb4d3'][r];
 for(let i=0;i<n;i++){
  const a=(T*.45+o.id*.73+i/n)%1;
  if(a<.48)star(c[0]+Math.cos(a*10+i)*17,c[1]-(d.h||26)*.66-a*20,Math.sin(a*6.54)*4,col)
 }
}
function sombraObjetoCafe(c,o){
 const h=Math.min(80,DEF[o.t]?.h||26),d=h*.115;
 sShadow(c[0]+d,c[1]+d*.52,29+d,14+d*.4,isStove(o)?.26:.19);
 sShadow(c[0],c[1],18,8,.18)
}
function estreiaCafe(){
 const l=FAME.lim;
 if(!l||movCafe()||l.st==='out'||l.st==='park'&&l.t>5)return;
 const p=iso(LIMX()+.5,limoY()+LIML/2);
 ctx.save();ctx.globalAlpha=l.st==='park'?Math.min(1,5-l.t):Math.min(1,l.t);
 const g=vgrad(p[1]-193,p[1],['#ffdd8600','#ffefaf83']);
 for(let d of [-1,1]){
  const x=p[0]+d*36,y=p[1]+d*17;
  P([[x+d*(90+Math.sin(T*2)*55),y-201],[x-34,y],[x+34,y]],g,0);
  E(x,y,34,10,'#ffeb983e',0);
  const a=(T*1.3+d*.25)%1;if(a<.35){luzCafe(x,y-35,39,'#fffde491');star(x,y-35,14*(1-a/.35),'#fff')}
 }
 ctx.restore()
}
