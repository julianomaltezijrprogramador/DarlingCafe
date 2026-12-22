// Papai Noel: trenó, renas e presentes que caem em lugares fáceis de tocar
(()=>{
 const pelo='#c08552',peloE='#8f5c34',creme='#f6e2c6';
 function rena(x0,y0,lider,ph,longe){
  const g=T*10+ph,b=Math.sin(g)*2.6,c=longe?shade(pelo,-.16):pelo,ce=longe?shade(peloE,-.14):peloE;
  ctx.save();ctx.translate(x0,y0+b);ctx.rotate(Math.cos(g)*.05-.05);
  const perna=(hx,hy,a,dobra,cc)=>{const k=[hx+Math.sin(a)*8.5,hy+Math.cos(a)*8.5],f=[k[0]+Math.sin(a-dobra)*8.5,k[1]+Math.cos(a-dobra)*8.5];line([[hx,hy],k,f],O,6.4);line([[hx,hy],k,f],cc,4);line([k,f],shade(cc,.1),3);E(f[0]+.6,f[1]+.8,3.2,2.3,'#3b2a24',1)};
  const s=Math.sin(g),q=Math.cos(g);
  perna(-10,5,-.5+s*.85,.5+q*.4,ce);perna(12,5,.45-s*.85,-.35-q*.4,ce);
  // rabinho, corpo e barriga
  formaP(k=>{k.moveTo(-17,-5);k.quadraticCurveTo(-27,-13+b,-24,-3);k.quadraticCurveTo(-22,2,-16,2)},'#fffaf3',1.2);
  formaP(k=>{k.moveTo(-18,1);k.bezierCurveTo(-19,-12,-4,-12,6,-10);k.bezierCurveTo(16,-10,22,-4,19,4);k.bezierCurveTo(16,12,-14,13,-18,1)},vgrad(-12,11,[shade(c,.22),c,shade(c,-.16)]),1.5);
  recorte(k=>{k.moveTo(-18,1);k.bezierCurveTo(-19,-12,-4,-12,6,-10);k.bezierCurveTo(16,-10,22,-4,19,4);k.bezierCurveTo(16,12,-14,13,-18,1)},()=>{E(0,11,15,5,creme,0);for(const[a,e]of[[-10,-6],[-4,-8],[-7,-2]])E(a,e,1.5,1.2,'rgba(255,250,240,.8)',0)});
  // manta com borda dourada
  if(!longe){formaP(k=>{k.moveTo(-8,-11);k.quadraticCurveTo(0,-12.4,6,-10.6);k.lineTo(7,3);k.quadraticCurveTo(-1,5.6,-9,3)},vgrad(-12,5,['#ef5a5a','#c22b3a']),1.2);line([[-8.6,1],[-1,2.8],[6.8,1]],'#ffd75e',1.7);star(-1,-4,3.4,'#ffd75e')}
  // pescoço e cabeça grande
  formaP(k=>{k.moveTo(8,-7);k.quadraticCurveTo(12,-16,15,-22);k.lineTo(27,-18);k.quadraticCurveTo(24,-7,18,3)},hgrad(8,26,[c,shade(c,-.1)]),1.4);
  for(const d of[1,0]){ctx.save();ctx.translate(17+d*5,-32+d*.6);ctx.scale(d?1:.92,1);ctx.rotate(-.1+d*.22);const p=()=>{ctx.beginPath();ctx.moveTo(0,2);ctx.quadraticCurveTo(-5,-6,-3,-15);ctx.moveTo(-3,-6);ctx.quadraticCurveTo(-9,-7,-10,-13);ctx.moveTo(-3.4,-10);ctx.quadraticCurveTo(2,-12,4,-17)};ctx.lineCap='round';p();ctx.strokeStyle=O;ctx.lineWidth=5;ctx.stroke();p();ctx.strokeStyle=d?'#f0d3a4':'#d9b684';ctx.lineWidth=2.8;ctx.stroke();ctx.restore()}
  formaP(k=>{k.moveTo(12,-29);k.quadraticCurveTo(4,-36,3,-29);k.quadraticCurveTo(5,-24,13,-25)},c,1.2);formaP(k=>{k.moveTo(11,-28.6);k.quadraticCurveTo(6.4,-32,6,-29);k.quadraticCurveTo(8,-26,12,-26.4)},'#f3b9a8',0);
  E(21,-23,11,9.6,vgrad(-33,-14,[shade(c,.24),c,shade(c,-.08)]),1.4);E(29.6,-19.4,6.6,5.2,creme,1.2);
  const pisca=((T+ph)*1000%3100)<130;if(pisca)line([[21,-25],[25.6,-25]],'#3a2230',1.5);else{E(23.4,-25.4,2.3,3.1,vgrad(-29,-22,['#24151f','#8a4a2c']),0);E(24.1,-26.8,1,1,'#fff',0)}
  line([[21,-30.6],[25,-30.4]],ce,1.4);E(19.4,-19.6,2.3,1.4,'rgba(255,110,120,.45)',0);fioP([28,-16.4,30.6,-14.8,32.6,-16.8],'#6b3030',1.2);
  if(lider){luzCafe(34.6,-22,15+Math.sin(T*8)*2,'#ff5050cc');bolaP(34.4,-22,3.9,3.6,'#ff3b3b',1.1)}else E(34.4,-22,2.8,2.4,'#3b2a24',1);
  // coleira de guizos
  fioP([10,-9,18,-1,25,-11],O,6);fioP([10,-9,18,-1,25,-11],lider?'#3f9a63':'#d23c44',3.8);for(const[a,e]of[[12.6,-5.6],[18,-3.6],[23,-7]])bolaP(a+Math.sin(g*1.4+a)*.4,e+1.6,2.1,2.1,'#ffd75e',.8);
  perna(-12,6,-.5-s*.85,.5-q*.4,c);perna(14,6,.45+s*.85,-.35+q*.4,c);ctx.restore()}

 function noel(){const w=Math.sin(T*6.5),r=Math.sin(T*3)*.03;ctx.save();ctx.translate(-4,-14);ctx.rotate(r);
  // corpo e barriga
  formaP(k=>{k.moveTo(-16,16);k.bezierCurveTo(-20,-4,-10,-13,0,-13);k.bezierCurveTo(10,-13,20,-4,16,16)},hgrad(-18,18,['#d8303a','#f05058','#d8303a','#a51d28']),1.4);
  formaP(k=>{k.moveTo(-3,-12);k.lineTo(3,-12);k.lineTo(4,16);k.lineTo(-4,16)},'#fffaf3',.8);rr(-16.6,5,33.2,5,1.6,'#33303a',1);rr(-4.4,4,8.8,7,1.8,'#ffd75e',1.1);rr(-2.2,6,4.4,3,.6,'#33303a',0);
  // braço das rédeas
  membroP([10,-6,19,-1,23,5],'#e0404a',5.2);E(20.6,2.6,3.6,3,'#fffaf3',1);bolaP(24,6,3.6,3.4,'#3f8f5a',1.1);
  // braço que acena
  ctx.save();ctx.translate(-11,-5);ctx.rotate(-.25+w*.28);membroP([0,0,-9,-5,-10,-17],'#e0404a',5.4);E(-10,-17,4,3,'#fffaf3',1);bolaP(-10,-22,4,4.4,'#3f8f5a',1.1);ctx.restore();
  // cabeça grande, no estilo dos personagens
  ctx.translate(1,-24);E(0,0,12.4,11.4,vgrad(-9,11,['#ffe3cf','#f7c9a8']),1.4);
  for(const d of[-1,1]){E(d*4.6+1,-.4,2.1,2.8,'#2a1822',0);E(d*4.6+1.7,-1.5,.95,.95,'#fff',0);E(d*7.4+.6,3.4,2.7,1.7,'rgba(255,105,120,.55)',0);fioP([d*4.6-1.4,-5.4,d*4.6+1,-7,d*4.6+3.4,-5.2],'#fffaf3',2.6)}
  // barba fofa
  nuvemP([[-10.4,4,4.6],[10.8,4,4.6],[-8.4,9.6,5],[8.8,9.6,5],[-3.6,13.4,5.2],[4.2,13.4,5.2],[0,16.6,4.4],[0,8.6,7.6]],vgrad(0,20,['#ffffff','#eee6e2']),1.3);for(const l of[[-6,9,-5,12,-2.6,13],[6.4,9,5.4,12,3,13]])fioP(l,'rgba(150,140,150,.45)',1.1);
  formaP(k=>{k.moveTo(-3,7);k.quadraticCurveTo(.4,12.4,4,7)},'#8f2f3a',.8);nuvemP([[-3.6,5.6,3.6,2.4],[4.4,5.6,3.6,2.4]],'#fffdfb',1);bolaP(.6,2.8,2.7,2.3,'#f59a8c',.9);
  // gorro
  const h=Math.sin(T*4)*2.4;formaP(k=>{k.moveTo(-12,-7);k.bezierCurveTo(-12,-14,-13,-17,-18,-10+h);k.lineTo(-24,-14+h);k.bezierCurveTo(-20,-26,-8,-28,0,-27);k.bezierCurveTo(9,-26,13,-16,12.6,-7)},vgrad(-27,-6,['#f05058','#bf2430']),1.4);fioP([-10,-14,-8,-19,-3,-21],'rgba(90,10,20,.35)',1.3);nuvemP([[-10.6,-7,3.4],[-5.4,-8.6,3.6],[0,-9.2,3.7],[5.4,-8.6,3.6],[10.8,-7,3.4]],'#fffaf3',1.2);bolaP(-21.6,-11+h,4.2,4.2,'#fffaf3',1.2);ctx.restore()}

 function treno(){
  // saco cheio atrás
  ctx.save();ctx.translate(-40,-16);ctx.rotate(Math.sin(T*5)*.02);drawGift(-9,-17,['#4fa8e0','#fffaf3'],.95,-.28);drawGift(9,-19,['#63bd74','#e0404a'],.86,.24);drawGift(0,-23,['#f58ab2','#ffd75e'],.9,-.02);line([[-15,-24],[-15,-40],[-10,-43]],O,4.4);line([[-15,-24],[-15,-40]],'#fff',2.6);line([[-15,-40],[-10,-43]],'#e0404a',2.6);
  formaP(k=>{k.moveTo(-15,14);k.bezierCurveTo(-24,-4,-15,-16,-10,-17);k.quadraticCurveTo(0,-12,12,-17);k.bezierCurveTo(18,-14,22,-2,13,14)},vgrad(-17,14,['#c08a54','#8a5a34']),1.5);fioP([-11,-15,0,-10,12,-15],'#e9d6a8',2);fioP([-9,-8,-12,0,-9,8],'rgba(70,40,20,.35)',1.4);fioP([5,-6,9,2,6,9],'rgba(70,40,20,.35)',1.4);ctx.restore();
  noel();
  // corpo entalhado
  const corpo=k=>{k.moveTo(-60,-34);k.bezierCurveTo(-72,-36,-72,-20,-62,-20);k.bezierCurveTo(-60,-8,-60,8,-46,15);k.lineTo(24,15);k.bezierCurveTo(46,14,54,-2,48,-14);k.bezierCurveTo(44,-22,32,-19,34,-11);k.bezierCurveTo(36,-6,42,-8,41,-12);k.bezierCurveTo(38,-1,30,-5,22,-5);k.lineTo(-26,-5);k.bezierCurveTo(-42,-6,-46,-14,-48,-26);k.quadraticCurveTo(-50,-35,-60,-34)};
  ctx.lineJoin='round';ctx.beginPath();corpo(ctx);ctx.closePath();ctx.strokeStyle=O;ctx.lineWidth=7;ctx.stroke();ctx.strokeStyle='#ffd052';ctx.lineWidth=4.4;ctx.stroke();ctx.fillStyle=vgrad(-34,15,['#f2555c','#d42f3a','#9a1a26']);ctx.fill();
  recorte(corpo,()=>{E(-16,-3,40,3.4,'rgba(255,255,255,.3)',0);for(const x of[-30,-4,20]){ctx.beginPath();ctx.arc(x,5,4.4,.3,5.2);ctx.strokeStyle='#ffd66b';ctx.lineWidth=1.7;ctx.stroke();E(x,5,1.3,1.3,'#fff0b8',0)}fioP([-48,-4,-44,8,-34,9],'#ffd66b',1.6);fioP([-25,8,-17,1,-9,8],'#ffd66b',1.6);fioP([1,8,8,1,15,8],'#ffd66b',1.6)});
  // guirlanda com luzinhas
  const L=[];for(let i=0;i<=11;i++){const u=i/11;L.push([-52+u*88,-14+Math.sin(u*Math.PI*3)*2.2+(u<.2?-(.2-u)*50:0)+6])}nuvemP(L.map(p=>[p[0],p[1],3.8,3]),'#3f8f5a',1);L.forEach((p,i)=>{const on=(Math.floor(T*4)+i)%3;if(on)luzCafe(p[0],p[1],7,['#ff8a8acc','#ffe07acc','#8fd8ffcc'][i%3]);E(p[0],p[1]+.6,1.8,1.8,['#ff5c5c','#ffd23f','#5fc4ff'][i%3],.5)});
  for(const d of[-1,1])formaP(k=>{k.moveTo(-54,-20);k.quadraticCurveTo(-54+d*9,-28,-54+d*9,-19);k.quadraticCurveTo(-54+d*8,-14,-54,-20)},'#ffd75e',1);E(-54,-20,2.2,2.2,'#fff0b8',.8);
  // lanterna da frente
  line([[47,-14],[56,-25]],O,3.6);line([[47,-14],[56,-25]],'#ffd052',1.8);luzCafe(57,-19,26,'#ffd97acc');rr(53.4,-25,7.4,10,2,'#fff0a8',1.2);line([[53.4,-20],[60.8,-20]],O,.8);formaP(k=>{k.moveTo(52.4,-24.6);k.lineTo(61.8,-24.6);k.lineTo(57,-29)},'#ffd052',1);
  // esquis
  const esq=()=>{ctx.beginPath();ctx.moveTo(-64,19);ctx.quadraticCurveTo(-62,24,-56,24);ctx.lineTo(36,24);ctx.bezierCurveTo(58,24,66,10,58,3);ctx.bezierCurveTo(52,-1,46,5,51,8)};for(const a of[-44,-8,24]){line([[a,14],[a+3,24]],O,5);line([[a,14],[a+3,24]],'#ffd052',2.8)}ctx.lineCap='round';esq();ctx.strokeStyle=O;ctx.lineWidth=6.4;ctx.stroke();esq();ctx.strokeStyle='#ffd052';ctx.lineWidth=4;ctx.stroke();esq();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1.1;ctx.stroke()}

 drawSleigh=function(){if(!SLEIGH&&!SCN.sk.length)return;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
  for(const p of SCN.sk){ctx.globalAlpha=Math.max(0,1-p.t/1.1);star(p.x,p.y,1.5+3.4*(1-p.t),p.c)}ctx.globalAlpha=1;
  if(SLEIGH&&SLEIGH.t>=0){const q=SLEIGH;ctx.translate(q.x,q.y);ctx.scale(q.sc,q.sc);ctx.rotate(Math.cos(q.t*2.2)*.035);luzCafe(70,-4,190,'#fff3c066');
   // rastro mágico atrás do trenó
   for(let j=0;j<3;j++){ctx.beginPath();for(let i=0;i<=14;i++)ctx.lineTo(-62-i*13,14+j*5+Math.sin(T*5+i*.6+j)*(3+i*.5));ctx.strokeStyle=['rgba(255,236,150,.5)','rgba(255,255,255,.42)','rgba(255,170,200,.4)'][j];ctx.lineWidth=5-j*1.2;ctx.lineCap='round';ctx.stroke()}
   const rd=(y,c)=>{const P0=[[22,-8+y],[96,-4+y],[164,-4+y],[232,-6+y]];for(let i=1;i<P0.length;i++){const a=P0[i-1],b=P0[i];fioP([a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2+7+Math.sin(T*6+i)*2,b[0],b[1]],O,3.4);fioP([a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2+7+Math.sin(T*6+i)*2,b[0],b[1]],c,1.6)}};
   rd(-9,'#c9903a');rena(182,-9,0,2.4,1);rena(114,-9,0,.9,1);
   rena(240,0,1,1.7);rena(170,1,0,.2);rena(102,1,0,3.1);treno();rd(0,'#ffd052')}
  ctx.restore()};

 // presentes: caem só em chão livre e visível, longe dos botões, dos móveis e uns dos outros
 function lugarBom(){
  const L=[],placa=lotSign(),x0=34,x1=W-84,y0=Math.max(150,H*.2),y1=H-128,longe=(p,d)=>SCN.gifts.every(g=>{const q=[(g.x1-cam.x)*cam.z+W/2,(g.y1-cam.y)*cam.z+H/2];return Math.hypot(q[0]-p[0],q[1]-p[1])>d});
  const poe=(x,y,peso)=>{const c=iso(x+.5,y+.5),p=[(c[0]-cam.x)*cam.z+W/2,(c[1]-cam.y)*cam.z+H/2];if(p[0]<x0||p[0]>x1||p[1]<y0||p[1]>y1)return;if(ents.some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<1.3)||dlvOwn()&&Math.hypot(x-MOTO.x,y-MOTO.y)<2.8||placa&&Math.hypot(x-placa.x,y-placa.y)<2.2)return;L.push({c,p,peso})};
  // atrás de móvel alto o presente ficaria escondido: o quadro da frente também precisa estar livre
  for(let x=B();x<F;x++)for(let y=B();y<F;y++)if(!objAt(x,y)&&!objAt(x+1,y)&&!objAt(x,y+1)&&!objAt(x+1,y+1))poe(x,y,1);
  const dentro=L.length;for(let x=B();x<F+8;x++)for(let y=F+1;y<F+9;y++)if(!blocked(x,y)&&!SCN.trees.some(t=>Math.hypot(t.x-x,t.y-y)<2.2))poe(x,y,dentro>6?.25:1);
  for(const d of[92,64,44]){const b=L.filter(l=>longe(l.p,d));if(b.length){const s=b.reduce((a,l)=>a+l.peso,0);let r=Math.random()*s;for(const l of b)if((r-=l.peso)<=0)return l.c;return b[0].c}}
  return null}
 const dgOrig=dropGift;
 dropGift=function(sx,sy){const c=lugarBom();dgOrig(sx,sy);const g=SCN.gifts[SCN.gifts.length-1];if(!g)return;g.life=45;if(c){g.x1=c[0];g.y1=c[1]+4}};
 // área de toque do tamanho de um dedo, em qualquer zoom. Vale o presente mais perto
 hitGift=function(sx,sy){let m=null,d=38;for(const g of SCN.gifts){if(g.got||g.t<.4)continue;const p=giftPos(g),k=Math.hypot(sx-((p[0]-cam.x)*cam.z+W/2),sy-((p[1]-10-cam.y)*cam.z+H/2));if(k<d){d=k;m=g}}return m||undefined};
 // de longe o presente cresce um pouco, para continuar visível
 drawGifts=function(){for(const g of SCN.gifts){const p=giftPos(g),cai=g.t<1.3,f=g.t>g.life-3?(g.life-g.t)/3:1,s=Math.min(2.4,Math.max(1.25,1.15/cam.z)),pulo=cai?0:Math.abs(Math.sin(T*2.6+g.r*3))*3;ctx.save();ctx.globalAlpha=f;ctx.translate(p[0],p[1]);ctx.scale(s,s);
  if(!cai){luzCafe(0,-8,30,'#fff09a99');ctx.save();ctx.translate(0,-8);ctx.rotate(T*.5);for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);P([[0,-10],[3,-26],[-3,-26]],'rgba(255,240,160,.32)',0)}ctx.restore();E(0,1,11-pulo*.6,4.4-pulo*.3,'rgba(60,35,20,.28)',0);const k=(T*1.4+g.r)%1.5;if(k<.6)star(9,-20-pulo,4.4*Math.sin(k/.6*Math.PI),'#fff')}
  drawGift(0,-pulo,g.c,1.1,cai?g.t*5*g.r:Math.sin(T*2.6+g.r)*.05);ctx.restore()}};
})();
