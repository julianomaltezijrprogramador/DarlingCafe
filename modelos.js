/* ---- personagens (estilo chibi) ---- */
// várias bolinhas que viram uma forma só: primeiro o contorno de todas, depois o preenchimento
const nuvemP=(L,f,lw=1.3)=>{for(const[x,y,r,q]of L)E(x,y,r+lw*.55,(q||r)+lw*.55,O,0);for(const[x,y,r,q]of L)E(x,y,r-lw*.45,(q||r)-lw*.45,f,0)};
const fioP=(p,c,w)=>{ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=4)ctx.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()};
const membroP=(p,c,w)=>{fioP(p,O,w+2.5);fioP(p,c,w)};

/* cabelo: tudo em volta do centro da cabeça (0,0) */
const CAB={
 // parte de trás, desenhada antes do corpo
 tras(h,c,t,mv){const e=shade(c,-.22),b=Math.sin(t*2.4)*.7+mv*.5,g=()=>vgrad(-6,20,[c,e]);
  if(h==='longo')formaP(k=>{k.moveTo(-12.6,-4);k.bezierCurveTo(-15.5,4,-14.6,13,-13.4+b,18);k.quadraticCurveTo(-10.6+b,20.4,-8+b,17.6);k.quadraticCurveTo(-4+b,21.4,0+b,18.4);k.quadraticCurveTo(4+b,21.4,8+b,17.6);k.quadraticCurveTo(10.6+b,20.4,13.4+b,18);k.bezierCurveTo(14.6,13,15.5,4,12.6,-4)},g());
  else if(h==='ondulado')nuvemP([[-11,2,5],[11,2,5],[-12.4,8,5],[12.4,8,5],[-11.6+b*.5,14,5],[11.6+b*.5,14,5],[-7+b,17.6,4.6],[7+b,17.6,4.6],[0+b,17,6],[0,8,10]],g());
  else if(h==='chanel')formaP(k=>{k.moveTo(-12.4,-4);k.bezierCurveTo(-15.4,3,-15,8,-13.6,11.6);k.quadraticCurveTo(-9,14,-5,11.6);k.lineTo(5,11.6);k.quadraticCurveTo(9,14,13.6,11.6);k.bezierCurveTo(15,8,15.4,3,12.4,-4)},g());
  else if(h==='rabo')formaP(k=>{k.moveTo(7,-9);k.bezierCurveTo(16,-13,20,-6,18.6+b,2);k.bezierCurveTo(18+b,8,16+b,12,12.6+b*1.6,15);k.quadraticCurveTo(13.4+b,9.6,11.6+b,8.6);k.bezierCurveTo(9,4,11,-2,7,-4)},g());
  else if(h==='maria')for(const d of[-1,1])formaP(k=>{k.moveTo(d*10,-5);k.bezierCurveTo(d*17,-10,d*20,-2,d*18.6+b,5);k.bezierCurveTo(d*18+b,10,d*16+b,12,d*14+b,14);k.quadraticCurveTo(d*14+b,10,d*12+b,9);k.bezierCurveTo(d*10,5,d*11.4,0,d*10,-5)},g());
  else if(h==='cacheado')nuvemP([[-11.6,-2,5],[11.6,-2,5],[-13,4.4,5],[13,4.4,5],[-11.6,10.6,4.8],[11.6,10.6,4.8],[-7,13.6,4],[7,13.6,4],[0,6,10]],g());
  else if(h==='black')nuvemP([[0,-8,11],[-9.6,-7.6,7.4],[9.6,-7.6,7.4],[-13,-1,6],[13,-1,6],[-12,5.4,5],[12,5.4,5],[-5,-14,6.4],[5,-14,6.4]],vgrad(-20,10,[shade(c,.16),c,e]))},
 // franja e topo
 frente(h,c,t,f){const cl=shade(c,.2),es=shade(c,-.24),g=vgrad(-15,3,[cl,c,es]),br='rgba(255,255,255,.34)';
  if(h==='cacheado'){nuvemP([[-10.6,-4,4.6],[-7,-9.6,5],[-.6,-11.8,5.2],[6,-10.4,5],[10.4,-5,4.6],[-4.6,-5.6,3.6],[1,-6.4,3.6],[6,-5.6,3.4]],g);for(const[x,y]of[[-8,-9],[-1,-11.4],[5.6,-10]]){ctx.beginPath();ctx.arc(x,y,2.5,-2.8,.4);ctx.strokeStyle=br;ctx.lineWidth=1.2;ctx.stroke()}return}
  if(h==='black'){formaP(k=>{k.moveTo(-12,1.6);k.bezierCurveTo(-13.6,-9,-6,-13,0,-13);k.bezierCurveTo(6,-13,13.6,-9,12,1.6);k.quadraticCurveTo(10.6,-3.4,7,-4.8);k.quadraticCurveTo(3.6,-6.6,0,-6);k.quadraticCurveTo(-3.6,-6.6,-7,-4.8);k.quadraticCurveTo(-10.6,-3.4,-12,1.6)},c,0);fioP([-12,1.6,-10.6,-3.4,-7,-4.8,-3.6,-6.6,0,-6],O,1.1);fioP([0,-6,3.6,-6.6,7,-4.8,10.6,-3.4,12,1.6],O,1.1);for(const[x,y]of[[-9,-13],[-2,-16.4],[6,-14],[11.6,-7],[-13,-5]]){ctx.beginPath();ctx.arc(x,y,2.6,-2.9,.2);ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=1.2;ctx.stroke()}return}
  if(h==='espetado'){formaP(k=>{k.moveTo(-12,2.4);k.quadraticCurveTo(-14.6,-3,-13.4,-7);k.lineTo(-16,-9.4);k.quadraticCurveTo(-12,-9.8,-10.6,-11.4);k.lineTo(-11.4,-16.4);k.quadraticCurveTo(-7,-14.4,-4.6,-14.6);k.lineTo(-2,-19.8);k.quadraticCurveTo(.6,-16,3.6,-15);k.lineTo(8.6,-18);k.quadraticCurveTo(8.4,-13.6,10,-11.6);k.lineTo(15.4,-11);k.quadraticCurveTo(12.8,-7.4,13.2,-5);k.quadraticCurveTo(14,-1,12,2.4);k.quadraticCurveTo(11.4,-1.6,9.4,-3.8);k.lineTo(6.6,-1.4);k.quadraticCurveTo(6,-4,4.2,-5.4);k.lineTo(.6,-1);k.quadraticCurveTo(-.6,-4,-2.4,-5.2);k.lineTo(-6.4,-1.2);k.quadraticCurveTo(-7.2,-3.4,-8.8,-4);k.quadraticCurveTo(-11.4,-1.4,-12,2.4)},g);
   fioP([-7.6,-9.6,-5,-11.8,-1.4,-12],br,1.8);fioP([2.4,-11.8,5,-11.2,6.6,-9.8],br,1.6);return}
  if(h==='topete'){formaP(k=>{k.moveTo(-11.8,2);k.quadraticCurveTo(-13.4,-4,-11.4,-8.6);k.bezierCurveTo(-12.6,-15,-5,-20.6,3,-18.6);k.bezierCurveTo(10.6,-17.6,14.6,-11,12.4,-5);k.quadraticCurveTo(12.8,-1,11.8,2);k.quadraticCurveTo(10.8,-2.6,9.4,-4.8);k.bezierCurveTo(6,-9.4,-3,-3.6,-8.6,-7);k.quadraticCurveTo(-11,-3,-11.8,2)},g);
   fioP([-7.6,-9.4,-5,-15.4,3,-15.2],br,2);fioP([-3,-7.6,3,-11.6,8.6,-9.4],es,.9);fioP([-1,-10.6,4,-14,9.4,-12],es,.9);return}
  const base=k=>{k.moveTo(-12.3,3.4);k.bezierCurveTo(-14.8,-7,-9,-14.6,0,-14.6);k.bezierCurveTo(9,-14.6,14.8,-7,12.3,3.4)};
  if(h==='curto')formaP(k=>{k.moveTo(-12,1.6);k.bezierCurveTo(-14.6,-7.4,-9.4,-15,-1,-15);k.quadraticCurveTo(1,-16.4,3.6,-15.6);k.bezierCurveTo(10.6,-14.6,14.4,-7,12,1.6);k.quadraticCurveTo(11.4,-2.4,9.6,-4.6);k.quadraticCurveTo(6.4,-2.4,2.6,-2.6);k.quadraticCurveTo(4.4,-4.2,4.8,-5.8);k.quadraticCurveTo(.4,-2,-4.8,-2.2);k.quadraticCurveTo(-3.6,-3.8,-3.6,-5.2);k.quadraticCurveTo(-6.6,-2.2,-9.8,-2.4);k.quadraticCurveTo(-11.4,-.8,-12,1.6)},g);
  else if(h==='chanel')formaP(k=>{base(k);k.lineTo(10.2,-1.8);k.quadraticCurveTo(7.6,-.2,5.6,-1.8);k.quadraticCurveTo(3,-.2,.6,-1.8);k.quadraticCurveTo(-2,-.2,-4.6,-1.8);k.quadraticCurveTo(-7.4,-.2,-10.2,-1.8);k.lineTo(-12.3,3.4)},g);
  else formaP(k=>{base(k);k.quadraticCurveTo(11.6,-4,4.8,-9);k.quadraticCurveTo(3.4,-2.8,-3.4,-1.2);k.quadraticCurveTo(-1.8,-3,-1.4,-4.6);k.quadraticCurveTo(-5.4,-.8,-9.6,-.2);k.quadraticCurveTo(-11.2,1,-12.3,3.4)},g);
  if(h!=='curto'&&h!=='chanel'){fioP([5,-9.6,8.6,-7,10.4,-2.6],es,.9);fioP([3.6,-9.6,1.6,-5.6,-1,-3.8],es,.9)}else if(h==='chanel'){fioP([5.6,-3,5.4,-5.4,4.6,-7],es,.9);fioP([.6,-3,.6,-5.4,.4,-7],es,.9);fioP([-4.6,-3,-4.4,-5.4,-3.8,-7],es,.9)}else fioP([4,-7,2,-10,-2,-11],es,.9);
  fioP([-9.4,-6.4,-7.4,-10.8,-2.6,-11.8],br,2);fioP([-.4,-12.1,1,-12.2,1.6,-12],br,1.6);
  // mechas laterais na frente do ombro
  if(h==='longo'||h==='ondulado')for(const d of[-1,1])formaP(k=>{k.moveTo(d*12.6,-2);k.bezierCurveTo(d*14.6,4,d*14,10,d*12.6,15);k.quadraticCurveTo(d*10,13,d*9.6,9);k.quadraticCurveTo(d*10.4,4,d*10.2,-.4)},vgrad(-3,15,[c,es]),1.2);
  if(h==='trancas')for(const d of[-1,1]){for(let i=3;i>=0;i--)E(d*(12.4+i*.4),5+i*4.2,3.4-i*.2,2.9,i%2?c:cl,1.2);E(d*13.8,20.4,1.9,2.8,c,1.1);rr(d*13.7-2.2,17,4.4,2.2,1,f?'#ff7eb0':'#5aa847',.9)}
  if(h==='maria')for(const d of[-1,1])E(d*11.8,-5,2.4,2.4,'#ff7eb0',1.1);
  if(h==='rabo')E(9.4,-7.6,2.5,2.5,'#ff7eb0',1.1);
  if(h==='coque'){bolaP(0,-16,6.4,5.8,c,1.3);fioP([-3.6,-15,0,-19,3.4,-15.6],es,.9);fioP([-1.8,-14,.4,-16.4,2,-14],es,.9);rr(-4.6,-12.6,9.2,2.6,1.3,'#ff7eb0',1)}},
 // cabeça vista de costas
 costas(h,c,t,mv){const es=shade(c,-.24),g=vgrad(-15,12,[shade(c,.2),c,es]),b=Math.sin(t*2.4)*.7+mv*.5;
  if(h==='cacheado'||h==='black'||h==='ondulado')nuvemP(h==='black'?[[0,-2,13],[-10,-8,6.6],[10,-8,6.6],[-5,-14,6.4],[5,-14,6.4],[-13,0,5.6],[13,0,5.6],[-9,7,5],[9,7,5],[0,9,6]]:[[0,-2,12.4],[-9,-9,4.6],[-3,-12,4.8],[4,-12,4.8],[10,-8,4.6],[-12,-2,4.6],[12,-2,4.6],[-12,5,5],[12,5,5],[-7,h==='ondulado'?15:11,5],[0,h==='ondulado'?17:12,5.4],[7,h==='ondulado'?15:11,5],[0,8,9]],g);
  else formaP(k=>{k.moveTo(-12.3,2);k.bezierCurveTo(-14.8,-8,-9,-14.8,0,-14.8);k.bezierCurveTo(9,-14.8,14.8,-8,12.3,2);const y=h==='longo'?19:h==='chanel'?11:8;if(y>8)k.bezierCurveTo(14.4,8,14,y-4,12.6+(y>12?b:0),y);else k.quadraticCurveTo(11,7,6.4,8.6);k.quadraticCurveTo(3.4,y>8?y+2.6:7.8,0,y>8?y:9.8);k.quadraticCurveTo(-3.4,y>8?y+2.6:7.8,y>8?-12.6+(y>12?b:0):-6.4,y>8?y:8.6);if(y>8)k.bezierCurveTo(-14,y-4,-14.4,8,-12.3,2);else k.quadraticCurveTo(-11,7,-12.3,2)},g);
  for(const[a,y,d]of[[-6.4,-3,6],[-2.2,-5,6.4],[2.6,-4.6,6.4],[6.8,-2.6,5.4]])fioP([a*.7,y,a,y+d*.5,a*1.04,y+d],es,.95);
  fioP([-9,-6.4,-7,-11,-2.4,-12],'rgba(255,255,255,.34)',2);
  if(h==='espetado')formaP(k=>{k.moveTo(-11,-8);k.lineTo(-11.4,-16.4);k.lineTo(-5,-13.6);k.lineTo(-2,-19.8);k.lineTo(3.4,-14);k.lineTo(8.6,-18);k.lineTo(10.4,-9);k.quadraticCurveTo(0,-15,-11,-8)},shade(c,.12),1.2);
  if(h==='topete')formaP(k=>{k.moveTo(-10,-9);k.bezierCurveTo(-9,-19,9,-20,11,-9);k.quadraticCurveTo(0,-14.6,-10,-9)},shade(c,.12),1.2);
  if(h==='rabo'){formaP(k=>{k.moveTo(-3,-3);k.bezierCurveTo(-7,4,-6+b,12,b*1.4,18);k.bezierCurveTo(6+b,12,7,4,3,-3)},vgrad(-3,18,[c,es]),1.2);E(0,-3,3.2,2.4,'#ff7eb0',1.1)}
  if(h==='maria')for(const d of[-1,1]){formaP(k=>{k.moveTo(d*10,-5);k.bezierCurveTo(d*17,-10,d*20,-2,d*18.6+b,5);k.bezierCurveTo(d*18+b,10,d*16+b,12,d*14+b,14);k.quadraticCurveTo(d*13+b,9,d*10,3)},c,1.2);E(d*11.4,-4.6,2.4,2.4,'#ff7eb0',1.1)}
  if(h==='trancas')for(const d of[-1,1]){for(let i=3;i>=0;i--)E(d*(7+i*.3),9+i*4.2,3.3-i*.2,2.9,i%2?c:shade(c,.2),1.2);rr(d*8-2.2,23,4.4,2.2,1,'#ff7eb0',.9)}
  if(h==='coque'){bolaP(0,-13,6.6,6,c,1.3);rr(-4.4,-9,8.8,2.6,1.3,'#ff7eb0',1)}}
};

function drawPerson(bx,by,L,A){
 const Of=OUTF[L.out]||OUTF.casual,cas=L.out==='casual',fem=L.g==='f',mod=cas?L.mod||'':'',vest=mod==='vestido';
 const top=cas?L.shirt:Of.top,bot=vest?top:cas?L.pants:Of.bot,longo=fem&&(L.out==='gala'||L.out==='princesa'),saia=fem&&mod!=='macacao'&&!L.calca;
 const bk=A.costas||A.tras,pele=L.skin,pelE=shade(pele,-.16),ph=A.ph||0,s9=A.walk?Math.sin(ph*9):0,c9=A.walk?Math.cos(ph*9):0,vira=A.vira||0;
 const curta=cas?/^(|listra|polo|bolinha|vestido|macacao)$/.test(mod):/^(camiseta|retro|fada|disco|princesa|garcom)$/.test(L.out)&&(fem||L.out==='camiseta'),sap=L.out==='gala'?'#2b2b33':L.out==='noel'?'#2b2b33':fem?(L.out==='avental'?'#7a4636':shade(bot,-.3)):cas?L.sap||'#5a3a2a':'#4a2f26';
 ctx.save();ctx.translate(bx,by);
 if(!A.sit)E(0,0,11.4,4,'rgba(50,25,10,.2)',0);
 if(A.walk){ctx.translate(0,-2);ctx.rotate(s9*.025+vira*.03);ctx.translate(0,2)}
 // asas, rabo e mochila ficam atrás do corpo
 const atras=()=>{
  if(Of.wings==='dragao'){const f=Math.sin(T*8+ph)*.12;for(const d of[-1,1]){ctx.save();ctx.translate(d*5,-24);ctx.rotate(d*(.35+f));formaP(k=>{k.moveTo(0,0);k.quadraticCurveTo(d*8,-12,d*18,-11);k.quadraticCurveTo(d*14,-6,d*18.6,-1);k.quadraticCurveTo(d*13,-1,d*13,5);k.quadraticCurveTo(d*7,1,0,5)},vgrad(-11,5,['#52b788','#2d6a4f']),1.3);line([[d*2,1],[d*15,-9]],'#1b4332',.9);line([[d*2,2],[d*14,-1]],'#1b4332',.9);ctx.restore()}}
  else if(Of.wings){const f=Math.sin(T*10+ph)*.15;for(const d of[-1,1]){ctx.save();ctx.translate(d*4,-24);ctx.rotate(d*(.45+f));formaP(k=>{k.moveTo(0,0);k.bezierCurveTo(d*4,-14,d*20,-15,d*20,-6);k.bezierCurveTo(d*20,0,d*10,2,0,2)},'rgba(205,235,255,.86)',1.2);formaP(k=>{k.moveTo(0,1);k.bezierCurveTo(d*6,1,d*16,3,d*14,9);k.bezierCurveTo(d*11,13,d*3,9,0,3)},'rgba(255,205,238,.86)',1.2);E(d*13,-7,2.6,2,'rgba(255,255,255,.8)',0);ctx.restore()}}
  if(Of.tail){const w=Math.sin(T*3+ph)*.5;
   if(Of.tail==='gato')membroP([5,-12,17,-10+w*4,15+w*6,-27],'#ff9cbd',3.4);
   else if(Of.tail==='dragao'){membroP([4,-10,19,-4+w*3,20+w*4,-18],'#52b788',4.8);P([[18+w*4,-17],[25+w*4,-24],[23.6+w*4,-13]],'#ffd23f',1.1)}
   else if(Of.tail==='raposa'){ctx.save();ctx.translate(6,-12);ctx.rotate(-.75+w*.4);formaP(k=>{k.moveTo(0,-2);k.bezierCurveTo(5,-10,17,-9,20,-2);k.bezierCurveTo(15,5,5,5,0,2)},vgrad(-8,4,['#f9b172','#e8813a']),1.3);formaP(k=>{k.moveTo(13.4,-6.8);k.quadraticCurveTo(18,-6,20,-2);k.quadraticCurveTo(17,1.6,13.6,2.6);k.quadraticCurveTo(15.6,-2,13.4,-6.8)},'#fffaf3',0);ctx.restore()}
   else bolaP(bk?0:8.6,-11.6+w,4.4,4.2,L.out==='urso'?'#c48a5a':'#fff',1.2)}
  if(L.acc==='mochila'){rr(-9.6,-28,19.2,17,6,vgrad(-28,-11,['#5c9dff','#2b6fd6']),1.3);if(bk){rr(-6,-19,12,6.6,2.4,'#2b6fd6',1);line([[-4,-17],[4,-17]],'#ffd75e',.9)}}};
 if(!bk)atras();
 const cab=f=>{ctx.save();ctx.translate(0,-39+(A.walk?Math.abs(c9)*.5:0));ctx.rotate(-s9*.03);ctx.scale(1.12,1.105);f();ctx.restore()};
 if(!bk)cab(()=>CAB.tras(L.hs,L.hc,T+ph,s9));
 // pernas
 const pern=saia?(L.meia||pele):bot,pe=(x,y,d=0)=>{formaP(k=>{k.moveTo(x-3+d*.6,y+1.2);k.bezierCurveTo(x-3.4+d*.6,y-2.8,x+3.4+d*.6,y-2.8,x+3.2+d*1.2,y+1.2);k.quadraticCurveTo(x+d,y+2.4,x-3+d*.6,y+1.2)},vgrad(y-2,y+2,[shade(sap,.18),sap]),1.2);line([[x-2.4+d*.6,y+1.3],[x+2.6+d,y+1.3]],shade(sap,-.4),.8)};
 if(!longo&&!A.sf&&!A.costas){for(const d of[-1,1]){const x=d*3.5,m=d*s9,sobe=A.walk?Math.max(0,d*c9)*2.6:0,fx=A.sit?x+d*1.2:x+m*3.2,fy=A.sit?-3.4:-1.4-sobe;
   membroP([x,-12,x+m*1.4,-7-sobe*.6,fx,fy-1],pern,4.1);if(saia&&!L.meia&&fem&&(cas?L.sd2:1))line([[fx-1.7,fy-3.2],[fx+1.7,fy-3.2]],'#fffaf3',2.4);pe(fx,fy,vira)}}
 // saia
 const cinS=mod==='vestido'?-19:-18.6;
 if(saia&&!A.sf){const bal=s9*1.2,h=longo?(A.costas?-8:.6):-8.4,w=longo?12.4:11.4;
  formaP(k=>{k.moveTo(-6.4,cinS);k.bezierCurveTo(-8,-14,-w+1,h-4,-w+bal,h);const n=longo?5:4;for(let i=0;i<n;i++){const x0=-w+2*w*i/n,x1=-w+2*w*(i+1)/n;k.quadraticCurveTo((x0+x1)/2+bal,h+2.4,x1+bal,h)}k.bezierCurveTo(w-1,h-4,8,-14,6.4,cinS)},hgrad(-w,w,[shade(bot,-.14),shade(bot,.12),bot,shade(bot,-.22)]),1.35);
  for(const x of[-5.4,0,5.4])fioP([x*.55,cinS+3,x*.8,(cinS+h)/2,x+bal,h-.6],'rgba(40,15,20,.16)',1);
  if(mod==='vestido'||mod==='bolinha')for(const[x,y]of[[-6,-12],[0,-14.6],[6,-12],[-2.6,-10.4],[3.2,-10.2]])E(x+bal*.6,y,.95,.95,'rgba(255,255,255,.85)',0);
  if(L.out==='princesa'){fioP([-w+1.4+bal,h-2.4,0,h+1.4,w-1.4+bal,h-2.4],'#fff3c4',1.4);heart(0,-7,.42,'#fff3c4')}
  if(longo)for(let i=0;i<4;i++){const q=(T*2+i*.7)%1;if(q<.5)star(-7+i*5,-13+(i%2)*7,2.3*Math.sin(q*Math.PI*2),'#fff')}}
 // braços: ombro, cotovelo e mão
 let la=[-11.4-s9*.6,-13.4-Math.max(0,-s9)*2],ra=[11.4-s9*.6,-13.4-Math.max(0,s9)*2],lc=[-12.4,-20],rc=[12.4,-20];
 if(A.carry){ra=[12,-33];rc=[14.6,-22]}
 if(A.eat){const k=(Math.sin(T*5+ph)+1)/2;ra=[9.6-k*5,-15-k*15];rc=[14,-18-k*3]}
 if(A.stir){const k=T*8;ra=[11+Math.cos(k)*3,-21+Math.sin(k)*2];la=[-10.4,-17];rc=[13.6,-20]}
 if(A.happy){const k=Math.sin(T*20)*2;la=[-14,-36+k];ra=[14,-36-k];lc=[-15,-26];rc=[15,-26]}
 const omb=fem?6.2:7.2,manga=L.out==='avental'||L.out==='barista'?shade(top,.04):top;
 const braco=(q,c,d)=>{const s=[d*omb,-24.4];
  if(curta){membroP([...s,...c,...q],pele,3.5);const m=[s[0]*.45+c[0]*.4+q[0]*.15,s[1]*.45+c[1]*.4+q[1]*.15];membroP([...s,(s[0]+c[0])/2,(s[1]+c[1])/2,...m],manga,4.6)}
  else{membroP([...s,...c,...q],manga,4.3);const u=.84,px=(1-u)*(1-u)*s[0]+2*u*(1-u)*c[0]+u*u*q[0],py=(1-u)*(1-u)*s[1]+2*u*(1-u)*c[1]+u*u*q[1];line([[px,py],[px*.6+q[0]*.4,py*.6+q[1]*.4]],L.out==='noel'?'#fffaf3':shade(manga,-.2),4.4)}
  E(q[0],q[1],2.7,2.7,pele,1.2);E(q[0]-.7,q[1]-.8,.9,.7,'rgba(255,255,255,.35)',0)};
 const solto=!bk&&!A.sf&&!A.carry&&!A.eat&&!A.stir&&!A.happy;
 braco(la,lc,-1);if(solto)braco(ra,rc,1);
 // tronco
 const yb=saia?cinS+1.6:-11.4,wb=fem?(saia?6.6:7.4):8.9,wo=fem?6.8:8.4;
 const tronco=k=>{k.moveTo(-3.6,-28.6);k.quadraticCurveTo(-wo,-28,-wo-.5,-24.4);k.quadraticCurveTo(-wo+(fem?1.6:.2),-20,-wb,yb);k.quadraticCurveTo(0,yb+2,wb,yb);k.quadraticCurveTo(wo-(fem?1.6:.2),-20,wo+.5,-24.4);k.quadraticCurveTo(wo,-28,3.6,-28.6)};
 if(!saia&&!A.sf&&!A.costas)rr(-wb+.4,-13.6,wb*2-.8,5,2.2,bot,1.2);
 formaP(tronco,hgrad(-9,9,[shade(top,-.14),shade(top,.15),top,shade(top,-.22)]),1.35);
 const dentro=f=>{ctx.save();ctx.beginPath();tronco(ctx);ctx.closePath();ctx.clip();f();ctx.restore()},esc=shade(top,-.26),gola=(c='#fffaf3')=>{for(const d of[-1,1])formaP(k=>{k.moveTo(0,-26.2);k.lineTo(d*5.4,-28.8);k.lineTo(d*4.8,-24.2)},c,.95)};
 if(L.out==='avental'||L.out==='retro'||L.out==='barista'){const ap=Of.ap;
  if(bk){line([[-5.6,-28],[5,yb+(saia?-1:4)-2]],O,3);line([[5.6,-28],[-5,yb+(saia?-1:4)-2]],O,3);line([[-5.6,-28],[5,yb+(saia?-1:4)-2]],ap,1.7);line([[5.6,-28],[-5,yb+(saia?-1:4)-2]],ap,1.7);const y=-16.4;for(const d of[-1,1]){formaP(k=>{k.moveTo(0,y);k.quadraticCurveTo(d*6,y-5,d*6.4,y);k.quadraticCurveTo(d*6,y+4,0,y)},ap,1);line([[0,y],[d*2.6,y+6.4]],O,2.4);line([[0,y],[d*2.6,y+6.4]],ap,1.2)}E(0,y,1.6,1.6,shade(ap,.14),.9)}
  else{if(L.out==='retro')gola();else gola(shade(top,L.out==='barista'?.12:-.06));
   for(const d of[-1,1])line([[d*4.4,-23],[d*4.9,-28]],shade(ap,-.1),1.9);
   const h=saia?-7.6:-8.6;formaP(k=>{k.moveTo(-4.8,-23.6);k.quadraticCurveTo(0,-22.6,4.8,-23.6);k.quadraticCurveTo(5.2,-19.6,7.4,-18);k.bezierCurveTo(8.2,-14,8.4,-11,7.8,h);k.quadraticCurveTo(0,h+2.4,-7.8,h);k.bezierCurveTo(-8.4,-11,-8.2,-14,-7.4,-18);k.quadraticCurveTo(-5.2,-19.6,-4.8,-23.6)},hgrad(-8,8,[shade(ap,-.1),shade(ap,.18),ap,shade(ap,-.24)]),1.25);
   line([[-7.2,-17.6],[7.2,-17.6]],shade(ap,-.3),1.1);formaP(k=>{k.moveTo(-4.4,-14.6);k.lineTo(4.4,-14.6);k.quadraticCurveTo(4.6,-10.2,2.8,-9.8);k.lineTo(-2.8,-9.8);k.quadraticCurveTo(-4.6,-10.2,-4.4,-14.6)},shade(ap,.06),.9);line([[-3.4,-13.4],[3.4,-13.4]],L.out==='retro'?'#ff8fc0':'#ffda94',.7);
   for(const d of[-1,1])E(d*4,-22.2,.95,.95,'#ffd38a',.5);
   if(L.out==='retro'){heart(0,-20.4,.3,'#ff7eb0');for(let i=-3;i<=3;i++)E(i*2.3,h+.9,1.4,1.2,'#fff',.6)}else{ctx.save();ctx.translate(0,-20.6);ctx.rotate(.35);E(0,0,1.75,2.2,'#ffebbe',0);fioP([.2,-2,-.9,0,.2,2],ap,.75);ctx.restore()}}}
 else if(L.out==='garcom'){if(!bk){dentro(()=>{for(const d of[-1,1])formaP(k=>{k.moveTo(d*2.2,-29);k.lineTo(d*10,-29);k.lineTo(d*10,-8);k.lineTo(d*1,-8);k.lineTo(d*1.4,-19)},'#2b2b33',0)});gola();for(const d of[-1,1])P([[0,-25.6],[d*4,-27.6],[d*4,-23.6]],'#e63946',.9);E(0,-25.6,1.1,1.1,'#ff6b6b',.7);formaP(k=>{k.moveTo(-6.8,-17.4);k.lineTo(6.8,-17.4);k.quadraticCurveTo(7.4,-11,6.2,-8);k.quadraticCurveTo(0,-6,-6.2,-8);k.quadraticCurveTo(-7.4,-11,-6.8,-17.4)},'#fffaf3',1.1);line([[-6,-15.8],[6,-15.8]],'#e8d9c8',.9);rr(-3.4,-13.6,6.8,3.8,1.4,'#f4e8db',.8)}else dentro(()=>{ctx.fillStyle='#2b2b33';ctx.fillRect(-10,-26,20,20);line([[-9,-16.4],[9,-16.4]],'#fffaf3',2)})}
 else if(L.out==='camiseta'){if(!bk){rr(-3,-23.4,5.4,5.8,1.7,'#fffaf3',.9);ctx.beginPath();ctx.arc(3,-20.6,1.7,-1.3,1.3);ctx.strokeStyle='#fffaf3';ctx.lineWidth=1.2;ctx.stroke();heart(-.3,-20.2,.24,'#e63946');fioP([-3.6,-28,0,-25.4,3.6,-28],esc,1.4)}}
 else if(L.out==='caipira'){dentro(()=>{ctx.globalAlpha=.4;for(let i=-8;i<=8;i+=4)line([[i,-30],[i,-8]],'#fffaf3',1.3);for(let y=-26;y<-9;y+=4.4)line([[-10,y],[10,y]],'#fffaf3',1.3);ctx.globalAlpha=1;for(const d of[-1,1])line([[d*4.6,-29],[d*4.6,-16]],'#3d5a80',2.6);rr(-5.6,-19,11.2,14,1.6,'#3d5a80',1)});if(!bk){for(const d of[-1,1])E(d*4.2,-18,1,1,'#ffd75e',.5);formaP(k=>{k.moveTo(-4,-28.6);k.lineTo(4,-28.6);k.lineTo(0,-23.6)},'#ffd23f',1);rr(-2.4,-15.6,4.8,3.4,.8,'#e9b44c',.8)}}
 else if(L.out==='chef'){if(!bk){fioP([-4.4,-28,-1,-20,-1.2,yb],esc,1);for(const a of[-3.6,2.4])for(const y of[-23,-19.4,-15.8])if(y<yb-1||!saia)E(a,y,.95,.95,'#4a3320',0);for(const d of[-1,1])P([[0,-26],[d*5.6,-28.8],[d*3.4,-24]],'#e63946',.95);E(0,-25.8,1.3,1.3,'#ff6b6b',.8);if(!saia)rr(-7.2,-14.4,14.4,6.8,1.8,'#fffdf8',1)}}
 else if(L.out==='gatinho'){if(!bk){E(0,-18.6,2.7,2.2,'#fff',.9);for(const a of[-3,0,3])E(a,-22.4+(a?.6:0),1.15,1.2,'#fff',.7);line([[-4.4,-27.4],[4.4,-27.4]],'#e63946',1.8);E(0,-26.2,1.5,1.5,'#ffd23f',.8)}}
 else if(L.out==='coelho'){nuvemP([[-6,-27,2.4],[-2,-26.2,2.6],[2,-26.2,2.6],[6,-27,2.4]],'#fff',1);if(!bk){P([[0,-23.4],[-3.6,-25.4],[-3.6,-21.6]],'#ff8fc0',.8);P([[0,-23.4],[3.6,-25.4],[3.6,-21.6]],'#ff8fc0',.8)}}
 else if(L.out==='urso'){if(!bk){E(0,-18,4.8,5.2,'#ecd9b8',.9);heart(0,-18,.34,'#d98a5a')}}
 else if(L.out==='dragao'){if(!bk){E(0,-18.4,4.8,6,'#ffe58a',.9);for(const y of[-21,-18.4,-15.8])line([[-3.6,y],[3.6,y]],'#e0b53a',.8)}else for(const y of[-25,-21,-17])P([[-2.4,y+1.6],[0,y-2],[2.4,y+1.6]],'#ffd23f',.9)}
 else if(L.out==='raposa'){if(!bk){formaP(k=>{k.moveTo(-4,-27.6);k.quadraticCurveTo(0,-29,4,-27.6);k.quadraticCurveTo(5,-21,0,-16);k.quadraticCurveTo(-5,-21,-4,-27.6)},'#fffaf3',.9)}}
 else if(L.out==='gala'){if(!bk){if(fem){fioP([-5.6,-26.4,0,-22,5.6,-26.4],'#e0b3ff',1.4);star(0,-23.4,2.6,'#ffd75e')}else{formaP(k=>{k.moveTo(-3.8,-28.6);k.lineTo(3.8,-28.6);k.lineTo(0,-16.6)},'#fffaf3',.9);for(const d of[-1,1])formaP(k=>{k.moveTo(d*3.6,-28.6);k.lineTo(d*7,-26);k.lineTo(d*5,-22.6);k.lineTo(0,-15.6)},shade(top,.16),.9);for(const d of[-1,1])P([[0,-25.8],[d*3.6,-27.8],[d*3.6,-23.8]],'#2b2b33',.8);E(0,-13.6,.9,.9,'#ffd75e',.4);formaP(k=>{k.moveTo(-6.4,-21.4);k.lineTo(-3.6,-21.4);k.lineTo(-5,-23.6)},'#ffd75e',.6)}}}
 else if(L.out==='fada'){if(!bk){fioP([-5,-27,0,-23.4,5,-27],'#fff',1.4);for(const x of[-3,0,3])E(x,-25+(x?-.6:0),1.3,1.3,['#ff8fc0','#ffd23f','#9ad07e'][(x+3)/3],.6)}}
 else if(L.out==='marinheiro'){if(bk){formaP(k=>{k.moveTo(-6.6,-28);k.lineTo(6.6,-28);k.lineTo(6.6,-20.6);k.lineTo(-6.6,-20.6)},'#3a5f9e',1);rr(-5,-26.4,10,4.2,.5,null,0);line([[-5.2,-22],[5.2,-22]],'#fff',.9)}else{for(const d of[-1,1])formaP(k=>{k.moveTo(d*3.6,-28.8);k.lineTo(d*7.4,-27);k.lineTo(d*6,-23.4);k.lineTo(0,-19.6)},'#3a5f9e',1);fioP([-5.4,-24.6,-2,-22,0,-21],'#fff',.8);fioP([5.4,-24.6,2,-22,0,-21],'#fff',.8);for(const d of[-1,1])P([[0,-20],[d*4,-22],[d*3.4,-17]],'#e63946',.9);E(0,-20,1.1,1.1,'#ff6b6b',.7)}}
 else if(L.out==='princesa'){if(!bk){if(fem){fioP([-5.6,-26,0,-22.6,5.6,-26],'#fff3c4',1.5);heart(0,-23.4,.3,'#e63946')}else{line([[0,-27],[0,-12]],'#fff3c4',1.6);for(const y of[-23,-19,-15])E(0,y,1,1,'#ffd23f',.5);for(const d of[-1,1])line([[d*7.6,-26.6],[d*4.6,-27.4]],'#ffd23f',2)}}}
 else if(L.out==='noel'){dentro(()=>{if(!bk)rr(-1.9,-30,3.8,24,1,'#fffaf3',0);if(!saia)rr(-10,-13.4,20,5,1.8,'#fffaf3',0)});rr(-wb-.2,-18.4,wb*2+.4,3.4,1.2,'#2b2b33',.8);if(!bk)rr(-2.3,-19,4.6,4.6,1.1,'#ffd23f',.9);nuvemP([[-4.6,-27.2,2.2],[-1.6,-26.4,2.2],[1.6,-26.4,2.2],[4.6,-27.2,2.2]],'#fffaf3',.9)}
 else if(L.out==='disco'){if(!bk){formaP(k=>{k.moveTo(-3.6,-28.6);k.lineTo(3.6,-28.6);k.lineTo(0,-20)},pele,.8);for(const d of[-1,1])formaP(k=>{k.moveTo(d*3.2,-28.8);k.lineTo(d*7.8,-27.6);k.lineTo(d*6,-22);k.lineTo(0,-19.4)},shade(top,.3),.9);E(0,-21.6,1.3,1.3,'#fff',.6)}for(let i=0;i<4;i++){const k=(T*2+i*.27)%1;if(k<.5)star(-6+i*4,-22+(i%2)*6,2.5*Math.sin(k*Math.PI*2),'#fff')}}
 else if(cas){
  if(mod==='listra')dentro(()=>{for(let y=-26;y<-9;y+=4)line([[-11,y],[11,y]],'rgba(255,255,255,.72)',1.7)});
  else if(mod==='bolinha'||vest)dentro(()=>{for(const[x,y]of[[-5,-25],[0,-22.6],[5,-25],[-3,-19.4],[3.6,-19.4],[-5.6,-15.6],[0,-15.8],[5.6,-15.6]])E(x,y,.95,.95,'rgba(255,255,255,.85)',0)});
  else if(mod==='xadrez')dentro(()=>{ctx.globalAlpha=.34;for(let i=-8;i<=8;i+=4)line([[i,-30],[i,-8]],'#2b1d16',1.3);for(let y=-26;y<-9;y+=4.4)line([[-10,y],[10,y]],'#fffaf3',1.4);ctx.globalAlpha=1});
  if(mod==='macacao'){dentro(()=>{for(const d of[-1,1])line([[d*4.4,-29],[d*4.4,-18]],'#4a6fa5',2.6);rr(-5.8,-21,11.6,16,1.6,'#4a6fa5',1)});if(!bk){for(const d of[-1,1])E(d*4.4,-20,1,1,'#ffd75e',.5);rr(-2.8,-18.4,5.6,3.8,1,'#5c82ba',.8)}}
  if(!bk){
   if(mod==='polo'||mod==='xadrez'){gola(shade(top,.3));line([[0,-25.6],[0,mod==='polo'?-21:-12]],esc,.9);E(0,-23.4,.65,.65,'#fffaf3',0);E(0,-21.2,.65,.65,'#fffaf3',0)}
   else if(mod==='moletom'){formaP(k=>{k.moveTo(-6.4,-28);k.quadraticCurveTo(0,-22.4,6.4,-28);k.quadraticCurveTo(0,-25.6,-6.4,-28)},shade(top,-.16),1);for(const d of[-1,1])line([[d*1.8,-25],[d*2.2,-20.6]],'#fffaf3',1);if(!saia)formaP(k=>{k.moveTo(-3.6,-17);k.lineTo(3.6,-17);k.lineTo(5.6,-12.4);k.lineTo(-5.6,-12.4)},shade(top,-.1),.9)}
   else if(mod==='jaqueta'){dentro(()=>formaP(k=>{k.moveTo(-3,-30);k.lineTo(3,-30);k.lineTo(2.4,-8);k.lineTo(-2.4,-8)},'#fffaf3',0));for(const d of[-1,1]){line([[d*2.6,-28],[d*2.4,yb]],O,1);formaP(k=>{k.moveTo(d*2.6,-28.8);k.lineTo(d*7,-27);k.lineTo(d*4.6,-22.6);k.lineTo(d*2.4,-24)},shade(top,.2),.9)}}
   else if(mod==='sobretudo'){for(const d of[-1,1])formaP(k=>{k.moveTo(0,-23);k.lineTo(d*3,-29);k.lineTo(d*7.4,-27);k.lineTo(d*5,-21.6)},shade(top,.14),1);line([[-8,-16.6],[8,-16.6]],shade(top,-.4),2.4);rr(-1.8,-18,3.6,3,.7,'#d9a441',.8);for(const a of[-2.6,2.6])E(a,-20,.8,.8,'#4a3320',0)}
   else if(mod==='xale'){formaP(k=>{k.moveTo(-9,-26);k.quadraticCurveTo(0,-29.4,9,-26);k.quadraticCurveTo(8,-21,0,-17);k.quadraticCurveTo(-8,-21,-9,-26)},'#c9a4e0',1.1);fioP([-7,-24.4,0,-19,7,-24.4],'#fff',.9);E(0,-22.6,1.3,1.3,'#ffd75e',.7)}
   else if(mod==='colete'){dentro(()=>{for(const d of[-1,1])formaP(k=>{k.moveTo(d*3,-29);k.lineTo(d*7,-29);k.lineTo(d*8.6,-9);k.lineTo(0,-9);k.lineTo(0,-20)},'#7a5a44',.9)});gola();for(const y of[-17.6,-14.8])E(0,y,.8,.8,'#ffd75e',.4)}
   else if(mod!=='macacao')fioP([-3.8,-28,0,-25,3.8,-28],esc,1.5);
   if(L.colar)for(const x of[-3.4,-1.8,0,1.8,3.4])E(x,-25.4+Math.abs(x)*-.35,.95,.95,'#fff',.5)}
  if(L.cachecol){rr(-7,-29.6,14,4.6,2.2,L.cachecol,1.1);if(!bk){rr(2.4,-27,4,9,1.5,L.cachecol,1);line([[3,-20],[5.8,-20]],'#fffaf3',1)}}}
 if(L.acc==='mochila'&&!bk)for(const d of[-1,1])line([[d*5.6,-28],[d*6.2,-17]],'#2b6fd6',2);
 // sentado: coxas sobre o assento, joelhos dobrados e pés no chão, virados para a mesa
 if(A.sf){const f=A.sf,pn=saia?(L.meia||pele):bot;
  for(const[h,d]of[[f*3.5,-1.4],[-f*3.2,1.6]]){const hx=h,kx=h+f*8.5,ky=-6.5+d;
   membroP([kx,ky,kx+f*1,ky+5,kx+f*.6,4.5+d],longo?bot:pn,4);pe(kx+f*1.2,5.6+d,f);
   membroP([hx,-11+d*.5,hx+f*4,-10.4+d,kx,ky],bot,5.8)}
  if(saia){formaP(k=>{k.moveTo(-6.4,cinS);k.quadraticCurveTo(0,cinS-1.4,6.4,cinS);k.bezierCurveTo(f>0?11:8,-15,f>0?15:8,-13,f>0?15.4:7.4,-7);k.quadraticCurveTo(f*5,-2.6,f>0?-7.4:-15.4,-7);k.bezierCurveTo(f>0?-8:-15,-13,f>0?-8:-11,-15,-6.4,cinS)},hgrad(-12,12,[shade(bot,-.1),shade(bot,.14),bot,shade(bot,-.18)]),1.35);fioP([f*2,-15,f*6,-12,f*9,-6.4],'rgba(40,15,20,.16)',1);if(L.out==='avental'||L.out==='retro'){const ap=Of.ap;formaP(k=>{k.moveTo(-5,-17.6);k.lineTo(5,-17.6);k.quadraticCurveTo(f*13,-14,f*12.6,-7.6);k.quadraticCurveTo(f*5,-4.4,-f*4,-7);k.quadraticCurveTo(-f*6,-12,-5*f,-17.6)},ap,1)}}}
 const prato=()=>{if(A.carry){E(ra[0],ra[1]-2.4,11.6,4,'#c9d1d9',1.3);E(ra[0],ra[1]-3.2,9,2.7,'#eef2f5',0);dish(A.carry,ra[0],ra[1]-4,.72,true)}
  if(A.eat){line([[ra[0],ra[1]],[ra[0]+3,ra[1]-6]],O,2.6);line([[ra[0],ra[1]],[ra[0]+3,ra[1]-6]],'#dfe4e8',1.4)}
  if(A.stir){line([[ra[0],ra[1]],[ra[0]+2,ra[1]-12]],O,3.2);line([[ra[0],ra[1]],[ra[0]+2,ra[1]-12]],'#d9a066',1.8);E(ra[0]+2.2,ra[1]-13,1.9,2.5,'#d9a066',.9)}};
 if(bk){atras();if(A.carry)prato();braco(ra,rc,1)}else if(!solto){braco(ra,rc,1);prato()}

 /* ---------- cabeça ---------- */
 cab(()=>{
 const m=A.mood,face=m==='bravo'?'#ffb0a8':pele,hc=L.hc,hat=Of.hat,tilt=(A.look||0)+vira*2.2;
 if(Of.ears==='urso')for(const a of[-9.4,9.4]){bolaP(a,-9.6,4.6,4.4,'#a0673f',1.2);if(!bk)E(a,-9.2,2.3,2.2,'#ecd5b5',0)}
 if(bk){for(const d of[-1,1])E(d*11.4,2,2.2,2.7,shade(face,-.08),1.1);CAB.costas(L.hs,hc,T+ph,s9)}
 else{
 for(const d of[-1,1]){E(d*11.4+tilt*.2,2.2,2.4,2.8,shade(face,-.06),1.1);E(d*11.5+tilt*.2,2.5,1,1.3,shade(face,-.22),0);if(fem&&L.brinco!==0&&!/^(cosplay)/.test(''))E(d*11.7+tilt*.2,5.4,.9,.9,'#ffd75e',.5)}
 formaP(k=>{k.moveTo(-11.6,-1);k.bezierCurveTo(-12.2,6.4,-7.6,11.2,0,11.2);k.bezierCurveTo(7.6,11.2,12.2,6.4,11.6,-1);k.bezierCurveTo(11.6,-13,-11.6,-13,-11.6,-1)},vgrad(-8,11,[shade(face,.14),face,shade(face,-.09)]),1.3);
 // barba e bigode
 if(L.brb==='barba')formaP(k=>{k.moveTo(-11.4,1);k.bezierCurveTo(-12,8,-7.6,12.4,0,12.4);k.bezierCurveTo(7.6,12.4,12,8,11.4,1);k.quadraticCurveTo(9.6,5.2,6.4,4.9);k.quadraticCurveTo(0+tilt*.4,3,-6.4,4.9);k.quadraticCurveTo(-9.6,5.2,-11.4,1)},vgrad(2,12,[hc,shade(hc,-.2)]),1.1);
 for(const d of[-1,1])E(d*7.5+tilt*.7,5.5,2.5,1.5,L.brb==='barba'?'rgba(0,0,0,0)':'rgba(255,105,130,.4)',0);
 if(L.sardas)for(const[x,y]of[[-7.6,4.4],[-5.8,5.2],[5.8,5.2],[7.6,4.4]])E(x+tilt*.7,y,.45,.45,shade(face,-.4),0);
 const blink=((T+ph)*1000%3400)<130,ry=fem?3.35:3,rx=fem?2.45:2.2;
 for(const d of[-1,1]){const x=d*4.7+tilt;
  if(blink||(m==='feliz'&&A.happy)){ctx.beginPath();ctx.arc(x,blink?1:3.2,2.5,blink?.25:Math.PI*1.12,blink?Math.PI-.25:Math.PI*1.88);ctx.strokeStyle='#3a2230';ctx.lineWidth=1.5;ctx.lineCap='round';ctx.stroke()}
  else{E(x,1.9,rx,ry,vgrad(-1.4,5.2,['#24151f','#3a2230',L.olho||'#8a4a2c']),0);E(x,3.7,rx*.62,1.1,'rgba(255,200,150,.28)',0);E(x+.75,.55,1.05,1.15,'#fff',0);E(x-.8,3,.5,.5,'rgba(255,255,255,.9)',0);
   ctx.beginPath();ctx.ellipse(x,1.7,rx+.25,ry+.15,0,Math.PI*1.12,Math.PI*1.88);ctx.strokeStyle='#2a1822';ctx.lineWidth=fem?1.35:1.05;ctx.stroke()}
  if(fem&&!blink){line([[x+d*2.3,.3],[x+d*4,-1]],'#2a1822',1.15);line([[x+d*2.5,1.5],[x+d*4,.9]],'#2a1822',.9)}}
 E(tilt*1.1,4.9,.95,.6,shade(face,-.22),0);
 const my=7.3,mx=tilt;
 if(A.eat){const o2=Math.abs(Math.sin(T*10+ph));E(mx,my,2,.7+o2*1.5,'#8b3a3a',.7);E(mx-7.4,6.2,1.7,1.2,'rgba(255,255,255,.12)',0)}
 else if(m==='bravo'){ctx.beginPath();ctx.arc(mx,my+2.4,2.6,Math.PI*1.18,Math.PI*1.82);ctx.strokeStyle='#5a2a2a';ctx.lineWidth=1.4;ctx.stroke()}
 else if(m==='tenso')fioP([mx-2.4,my+.2,mx-1.2,my-.8,mx,my+.2,mx+1.2,my+1.2,mx+2.4,my+.2],'#5a2a2a',1.2);
 else if(m==='feliz'){formaP(k=>{k.moveTo(mx-3.1,my-.9);k.quadraticCurveTo(mx,my-.2,mx+3.1,my-.9);k.quadraticCurveTo(mx+2.6,my+2.8,mx,my+2.8);k.quadraticCurveTo(mx-2.6,my+2.8,mx-3.1,my-.9)},'#8f2f3a',1);E(mx,my+1.8,1.5,.8,'#ff8a93',0)}
 else{fioP([mx-2.5,my-.3,mx,my+2,mx+2.5,my-.3],fem?'#c43f5e':'#6b3030',fem?1.5:1.3)}
 if(L.brb==='bigode'||L.brb==='barba')formaP(k=>{k.moveTo(mx,5.6);k.quadraticCurveTo(mx+3.4,4.6,mx+5.4,7.4);k.quadraticCurveTo(mx+2.6,7.8,mx,6.7);k.quadraticCurveTo(mx-2.6,7.8,mx-5.4,7.4);k.quadraticCurveTo(mx-3.4,4.6,mx,5.6)},shade(hc,-.08),.8);
 /* cabelo e sobrancelhas */
 CAB.frente(L.hs,hc,T+ph,fem);
 const sb=hc==='#2b1d16'?'#1f1410':shade(hc,-.42),sy=m==='tenso'?-3.6:-3;
 for(const d of[-1,1]){const x=d*4.9+tilt;if(m==='bravo')line([[x-d*2.2,-1.6],[x+d*2.2,-3.6]],sb,1.5);else fioP([x-d*2,sy+(m==='tenso'?-.9:.3),x+d*.2,sy-1.1,x+d*2.3,sy+.5],sb,fem?1:1.5)}
 }
 /* chapéus e orelhas */
 if(hat==='chef'){nuvemP([[-6.6,-19.4,5.6],[6.6,-19.4,5.6],[0,-22.6,6.8],[-3,-17,4],[3,-17,4]],vgrad(-29,-12,['#fff','#f4ece4']),1.3);formaP(k=>{k.moveTo(-9,-15.4);k.quadraticCurveTo(0,-13,9,-15.4);k.lineTo(9.6,-9.6);k.quadraticCurveTo(0,-7,-9.6,-9.6)},'#fffdf8',1.3);for(const x of[-4.6,0,4.6])fioP([x,-15,x*1.05,-18,x*1.2,-20],'rgba(120,90,70,.28)',1)}
 else if(hat==='palha'){E(0,-8.4,19.4,5.4,vgrad(-14,-3,['#f3d58a','#d9ad52']),1.3);formaP(k=>{k.moveTo(-10,-9);k.bezierCurveTo(-10,-20,10,-20,10,-9);k.quadraticCurveTo(0,-5.6,-10,-9)},vgrad(-18,-7,['#f6dc97','#e3bb63']),1.2);fioP([-10,-10,0,-6.4,10,-10],'#e63946',3);for(const x of[-15,-12.6,12.6,15])line([[x,-9.6],[x*1.06,-6.8]],'rgba(130,85,30,.4)',.9)}
 else if(hat==='gorro'){formaP(k=>{k.moveTo(-12,-6);k.bezierCurveTo(-13,-19,13,-19,12,-6)},vgrad(-17,-6,['#4c9470','#2d6a4f']),1.3);for(const x of[-7,-2.4,2.4,7])fioP([x,-8,x*.8,-12,x*.5,-15.4],'rgba(10,40,25,.3)',1);formaP(k=>{k.moveTo(-13,-8);k.quadraticCurveTo(0,-11,13,-8);k.lineTo(12.6,-3.6);k.quadraticCurveTo(0,-6.8,-12.6,-3.6)},'#5fae86',1.2);bolaP(0,-17.4,3.6,3.4,'#fffaf3',1.1)}
 else if(hat==='oculosdisco'){if(!bk){for(const a of[-4.7,4.7]){star(a+tilt,1.9,7.6,O);star(a+tilt,1.9,6.2,'#ff6fb5');E(a+tilt-1,.8,1.2,.7,'rgba(255,255,255,.8)',0)}line([[-1.4+tilt,1.4],[1.4+tilt,1.4]],O,1.2)}}
 else if(hat==='noel'){const w=Math.sin(T*3)*1.5;formaP(k=>{k.moveTo(-11.6,-6);k.bezierCurveTo(-10,-17,0,-24,13+w,-18);k.bezierCurveTo(9,-17,11,-12,11.4,-6)},vgrad(-22,-6,['#ee4141','#b81d1d']),1.3);nuvemP([[-10.4,-6.4,3],[-5.4,-7.8,3.2],[0,-8.4,3.3],[5.4,-7.8,3.2],[10.4,-6.4,3]],'#fffaf3',1.1);bolaP(13+w,-17.6,3.5,3.4,'#fffaf3',1.1)}
 else if(hat==='coroa'){formaP(k=>{k.moveTo(-8.6,-9.4);k.lineTo(-9.4,-18);k.lineTo(-4.6,-14);k.lineTo(0,-21);k.lineTo(4.6,-14);k.lineTo(9.4,-18);k.lineTo(8.6,-9.4);k.quadraticCurveTo(0,-7,-8.6,-9.4)},vgrad(-21,-8,['#ffe98a','#f2b52c']),1.3);for(const[x,y]of[[-9.4,-18.4],[0,-21.4],[9.4,-18.4]])E(x,y,1.4,1.4,'#fff3c4',.8);E(0,-12.2,1.9,2,'#e63946',.7);E(-5,-12,1.3,1.4,'#4f8ff0',.6);E(5,-12,1.3,1.4,'#4f8ff0',.6)}
 else if(hat==='flor'){for(let i=0;i<7;i++){const a=Math.PI*(1.06+i*.147),x=Math.cos(a)*12,y=-1+Math.sin(a)*11.6,c=['#ff8fc0','#ffd75e','#fff','#ff9f6b','#cdb4f0','#fff','#ff8fc0'][i];if(i%2){ctx.save();ctx.translate(x,y);ctx.rotate(a+1.57);E(0,1.4,1.8,3.2,'#7cc06a',.8);ctx.restore()}nuvemP([0,1,2,3,4].map(q=>[x+Math.cos(q*1.257+i)*1.9,y+Math.sin(q*1.257+i)*1.9,1.8]),c,.8);E(x,y,1.2,1.2,c==='#ffd75e'?'#ff9f6b':'#ffd75e',0)}}
 else if(hat==='marujo'){formaP(k=>{k.moveTo(-10,-10);k.bezierCurveTo(-15,-17,-8,-19,0,-18.6);k.bezierCurveTo(8,-19,15,-17,10,-10)},vgrad(-19,-9,['#fff','#ece6df']),1.3);formaP(k=>{k.moveTo(-11.6,-10.6);k.quadraticCurveTo(0,-13.6,11.6,-10.6);k.lineTo(11.4,-6.4);k.quadraticCurveTo(0,-9.4,-11.4,-6.4)},'#24467c',1.2);if(!bk){E(0,-10,1.9,1.9,'#ffd75e',.7)}}
 else if(hat==='tiara'){fioP([-11.8,-4.4,-9,-13.4,0,-13.8,9,-13.4,11.8,-4.4],O,4.6);fioP([-11.8,-4.4,-9,-13.4,0,-13.8,9,-13.4,11.8,-4.4],'#fffaf3',2.8);for(const d of[-1,1])formaP(k=>{k.moveTo(0,-14.6);k.quadraticCurveTo(d*7,-21,d*7.6,-15);k.quadraticCurveTo(d*7,-10.6,0,-14.6)},'#fffaf3',1.1);E(0,-14.6,1.8,1.8,'#ff8fc0',.9)}
 if(L.out==='gala'&&fem&&!bk){formaP(k=>{k.moveTo(-6,-11.4);k.lineTo(-5,-16);k.lineTo(-2.4,-13.4);k.lineTo(0,-18);k.lineTo(2.4,-13.4);k.lineTo(5,-16);k.lineTo(6,-11.4);k.quadraticCurveTo(0,-13.4,-6,-11.4)},'#ffe07a',1.1);E(0,-14,1.1,1.1,'#e63946',.4)}
 if(Of.ears==='chifre')for(const d of[-1,1]){formaP(k=>{k.moveTo(d*3.8,-11.4);k.quadraticCurveTo(d*5,-19,d*10,-20.4);k.quadraticCurveTo(d*8.6,-15,d*9.4,-9)},vgrad(-20,-9,['#fff3c4','#ffc93a']),1.2);line([[d*5.4,-14],[d*8.6,-13]],'#d99a1e',.8)}
 if(Of.ears==='gato'||Of.ears==='raposa')for(const d of[-1,1]){const c=Of.ears==='raposa'?'#f0924a':'#ffafcc';formaP(k=>{k.moveTo(d*2.8,-12.4);k.quadraticCurveTo(d*6,-20,d*10,-21.4);k.quadraticCurveTo(d*13,-14,d*12,-6.6);k.quadraticCurveTo(d*7,-11,d*2.8,-12.4)},c,1.25);if(!bk)formaP(k=>{k.moveTo(d*5.6,-12.6);k.quadraticCurveTo(d*7.6,-17,d*9.4,-18);k.quadraticCurveTo(d*11,-13,d*10.4,-9.4)},Of.ears==='raposa'?'#fff3e6':'#ff7eb0',0);if(Of.ears==='raposa')formaP(k=>{k.moveTo(d*8,-18.6);k.quadraticCurveTo(d*9,-21,d*10,-21.4);k.quadraticCurveTo(d*11,-19,d*11.4,-17)},'#5a3a2a',0)}
 if(Of.ears==='coelho')for(const d of[-1,1]){const w=Math.sin(T*2.5+d+ph)*.08;ctx.save();ctx.translate(d*5,-11);ctx.rotate(d*.16+w);formaP(k=>{k.moveTo(-3,2);k.bezierCurveTo(-5.6,-10,-3.6,-21,0,-22);k.bezierCurveTo(3.6,-21,5.6,-10,3,2)},'#fffdf8',1.25);if(!bk)formaP(k=>{k.moveTo(-1.4,-1);k.bezierCurveTo(-2.6,-9,-1.6,-17,0,-18);k.bezierCurveTo(1.6,-17,2.6,-9,1.4,-1)},'#ffb3c6',0);ctx.restore()}
 /* acessórios */
 const ac=L.acc;
 if(ac==='oculos'&&!bk){for(const a of[-4.7,4.7]){ctx.beginPath();ctx.arc(a+tilt,1.9,3.9,0,7);ctx.fillStyle='rgba(230,245,255,.1)';ctx.fill();ctx.strokeStyle=L.aro||'#5a3a2a';ctx.lineWidth=1.25;ctx.stroke();}line([[-.9+tilt,1.6],[.9+tilt,1.6]],L.aro||'#5a3a2a',1.2)}
 else if(ac==='oculosescuros'&&!bk){for(const d of[-1,1])formaP(k=>{const x=d*4.8+tilt;k.moveTo(x-3.9,-.8);k.quadraticCurveTo(x,-1.6,x+3.9,-.8);k.quadraticCurveTo(x+3.6,4.8,x,4.8);k.quadraticCurveTo(x-3.6,4.8,x-3.9,-.8)},vgrad(-1,5,['#15151c','#4a3a5c']),1);line([[-11+tilt*.5,0],[11+tilt*.5,0]],'#15151c',1.2);line([[-6.6+tilt,.6],[-4.6+tilt,2.8]],'rgba(255,255,255,.6)',1)}
 else if(ac==='boina'){formaP(k=>{k.moveTo(-12.6,-6.6);k.bezierCurveTo(-17,-14,-8,-18,1,-17.4);k.bezierCurveTo(12,-17,15,-11,11.4,-7);k.quadraticCurveTo(0,-10.8,-12.6,-6.6)},vgrad(-18,-6,['#e0323c','#a31420']),1.3);fioP([-9.6,-10.6,-7,-14.4,-1,-14.8],'rgba(255,255,255,.3)',1.8);line([[1,-17.2],[2.4,-20]],O,2.6);line([[1,-17.2],[2.4,-20]],'#c1121f',1.3)}
 else if(ac==='detetive'){E(0,-7.4,16.6,4.6,vgrad(-12,-3,['#8a6245','#5e4130']),1.3);formaP(k=>{k.moveTo(-9.6,-8.4);k.bezierCurveTo(-10.4,-20,-3,-20.4,0,-17.6);k.bezierCurveTo(3,-20.4,10.4,-20,9.6,-8.4);k.quadraticCurveTo(0,-5.4,-9.6,-8.4)},vgrad(-19,-7,['#94694a','#6b4a33']),1.2);fioP([-9.6,-9.8,0,-6.8,9.6,-9.8],'#2b2b33',2.6)}
 else if(ac==='bone'){const c=L.corB||'#3a86ff';formaP(k=>{k.moveTo(-12,-5);k.bezierCurveTo(-13,-18,13,-18,12,-5);k.quadraticCurveTo(0,-9,-12,-5)},vgrad(-16,-5,[shade(c,.2),c,shade(c,-.16)]),1.3);if(!bk){formaP(k=>{k.moveTo(-9.4+tilt,-6.2);k.quadraticCurveTo(tilt,-10,9.4+tilt,-6.2);k.quadraticCurveTo(10.6+tilt,-2.4,6+tilt,-3);k.quadraticCurveTo(tilt,-4.6,-6+tilt,-3);k.quadraticCurveTo(-10.6+tilt,-2.4,-9.4+tilt,-6.2)},shade(c,-.22),1.2);star(0,-11,2.8,'#fff')}E(0,-15,1.3,1.1,shade(c,-.2),.8)}
 else if(ac==='fone'){fioP([-12.4,1,-14,-15,0,-15.6,14,-15,12.4,1],O,4);fioP([-12.4,1,-14,-15,0,-15.6,14,-15,12.4,1],L.corB||'#ff7eb0',2.2);for(const d of[-1,1])rr(d*12.6-2.4,-1.6,4.8,7.4,2.3,L.corB||'#ff7eb0',1.1)}
 // laço: sempre na equipe e na jogadora, só em algumas clientes
 if(fem&&!hat&&!Of.ears&&!/^(boina|detetive|bone|fone)$/.test(ac||'')&&L.out!=='gala'&&(!cas||L.laco)){const x=bk?-8:8.6,y=-10.2,c=L.laco||'#ff6fae';ctx.save();ctx.translate(x,y);ctx.rotate(bk?-.35:.35);for(const d of[-1,1]){formaP(k=>{k.moveTo(0,0);k.bezierCurveTo(d*2.6,-5.4,d*7.6,-5.6,d*7.4,-1);k.bezierCurveTo(d*7.8,4.6,d*2.6,4.4,0,0)},vgrad(-5,4,[shade(c,.22),c]),1.15);line([[d*1.6,0],[d*4.4,-.6]],shade(c,-.3),.8)}E(0,0,1.9,2.1,shade(c,.2),1);ctx.restore()}
 if(L.oc==='pixel'&&!bk&&window.pixelOculos)pixelOculos(tilt*.6,1.9,.98)
 });
 ctx.restore()}
function lookOf(e){return e.look}
