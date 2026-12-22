// Moto e entregador: vaga fixa na frente do café, com poste de luz. Não muda de lugar com a porta
const MOTO_COR=[['#ef5b5f','#b3262b'],['#f08a4b','#b85a1f'],['#5fb0a0','#2f7466'],['#8f79d6','#5a46a0'],['#f2c23c','#b9860f']];
const motoPoste=()=>iso(MOTO.x+.45,MOTO.y-.75);
const entLook=()=>({...STAFF.en.look,out:'casual',mod:'jaqueta',hs:'curto',shirt:MOTO_COR[motoLv()-1][0],pants:'#3b4257'});
// tempos da saída e da volta, em ms: subir na moto, ligar, percorrer a rua, descer
const MT={monta:1000,liga:750,anda:4300,desce:1000};
function motoRota(k){const x=MOTO.x,y=MOTO.y,c=.46;if(k<c){const t=k/c,u=1-t,b=(a,b2,d,e)=>u*u*u*a+3*u*u*t*b2+3*u*t*t*d+t*t*t*e;return[b(x,x,F,F),b(y,y+1.9,y+2.2,y+4.3)]}return[F,y+4.3+(ROAD()+1-y-4.3)*(k-c)/(1-c)]}
function motoPos(){const d=S.dlv,r={fase:'parada',k:0,v:0,vis:true,dir:-1,mov:false,sobe:false};let w=[MOTO.x,MOTO.y];
 if(d&&d.st==='out'){const e=now()-d.t0,a=MT.monta,b=a+MT.liga,c=b+MT.anda,f=d.dur-MT.desce,g=f-MT.anda;
  if(e<a){r.fase='monta';r.k=e/a}
  else if(e<b){r.fase='liga';r.k=(e-a)/MT.liga}
  else if(e<c){r.fase='vai';r.k=(e-b)/MT.anda;w=motoRota(Math.pow(r.k,1.75));r.v=Math.min(1,r.k*2.2);r.mov=true}
  else if(e>=f){r.fase='desce';r.k=Math.min(1,(e-f)/MT.desce);r.dir=r.k<.5?1:-1}
  else if(e>g){r.fase='volta';r.k=(e-g)/MT.anda;w=motoRota(Math.pow(1-r.k,1.75));r.v=Math.min(1,(1-r.k)*2.6);r.sobe=true;r.dir=1;r.mov=true}
  else r.vis=false}
 const p=iso(w[0]+.5,w[1]+.5);return{...r,wx:w[0],wy:w[1],sx:p[0],sy:p[1],fade:w[1]>F+6.6?Math.max(0,1-(w[1]-F-6.6)/3.2):1}}
// capacete aberto por cima da cabeça desenhada em (x,y)
function capacete(x,y,cor,lado){const c=MOTO_COR[cor];formaP(k=>{k.moveTo(x-14.6,y+1);k.bezierCurveTo(x-16,y-13,x-8,y-17.4,x,y-17.4);k.bezierCurveTo(x+8,y-17.4,x+16,y-13,x+14.6,y+1);k.quadraticCurveTo(x+12,y-4.8,x,y-5.4);k.quadraticCurveTo(x-12,y-4.8,x-14.6,y+1)},vgrad(y-17,y,[shade(c[0],.32),c[0],c[1]]),1.5);
 formaP(k=>{k.moveTo(x-3+lado*2,y-17);k.lineTo(x+3+lado*2,y-17);k.lineTo(x+3.6+lado*3,y-6);k.lineTo(x-3.6+lado*3,y-6)},'#fffaf3',0);
 rr(x-13+lado*2,y-10.4,26,5.4,2.7,'#5e372c',1.1);for(const d of[-1,1]){rr(x+d*5.6+lado*2-4.6,y-11.6,9.2,7.2,3.2,vgrad(y-11,y-4,['#d7f2fb','#7cc4e2']),1.2);line([[x+d*5.6+lado*2-2.4,y-6.6],[x+d*5.6+lado*2,y-10]],'rgba(255,255,255,.9)',1.2)}E(x-8+lado,y-14,2.6,1.3,'rgba(255,255,255,.6)',0)}
// moto vista de lado, virada para a direita, com o chão em y=0
function motoArte(nv,mov,noite,montado){const c=MOTO_COR[nv-1],cr='#d3dbe3',cre='#fff3dd',ouro=nv>=5?'#ffe07a':cr;
 const roda=(x)=>{E(x,-7.4,8.4,8.4,'#2b2a33',1.5);E(x,-7.4,5.9,5.9,cre,.7);E(x,-7.4,4.6,4.6,'#8e99a5',.8);const a=mov?T*24:.4;if(mov){for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x,-7.4,3.4,a+i*2.09,a+i*2.09+1.1);ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1.5;ctx.stroke()}}else for(let i=0;i<5;i++){const q=a+i*1.257;line([[x,-7.4],[x+Math.cos(q)*4,-7.4+Math.sin(q)*4]],'#eef2f5',1.1)}E(x,-7.4,1.7,1.7,ouro,.7);ctx.beginPath();ctx.arc(x,-7.4,7.2,3.6,4.8);ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=1.1;ctx.stroke()};
 // escapamento
 fioP([-6,-6,-14,-4,-22,-5.4],O,4.6);fioP([-6,-6,-14,-4,-22,-5.4],'#aab3bd',2.6);rr(-32,-8,13,4.6,2.3,vgrad(-8,-3,['#eef2f5','#8f9aa6']),1.1);E(-32,-5.7,1.2,1.8,'#4a4a55',.7);
 roda(-16);
 // garfo e para-lama da frente
 line([[19.5,-7.4],[13.4,-27]],O,5.4);line([[19.5,-7.4],[13.4,-27]],cr,3);roda(19.5);
 formaP(k=>{k.moveTo(9.4,-9.4);k.bezierCurveTo(10,-20,24,-21.6,29.6,-11.4);k.quadraticCurveTo(27.4,-10.4,26.4,-11.8);k.bezierCurveTo(22,-17,15,-15.4,13.6,-8.8)},vgrad(-20,-9,[shade(c[0],.26),c[0],c[1]]),1.4);
 // assoalho e escudo
 formaP(k=>{k.moveTo(-8,-13);k.lineTo(5,-13);k.bezierCurveTo(9,-14.6,9.4,-24,7.6,-33.6);k.lineTo(13.6,-35.4);k.bezierCurveTo(18.6,-24,16.6,-12,9.4,-7.4);k.lineTo(-8,-7.4)},hgrad(-8,17,[c[1],c[0],shade(c[0],.2)]),1.5);
 formaP(k=>{k.moveTo(11.2,-32);k.bezierCurveTo(14.4,-24,13.6,-15,10,-10.6);k.bezierCurveTo(12.6,-17,12.2,-25,9.8,-31.6)},cre,.6);line([[-4,-10.6],[5.6,-10.6]],'#4a4048',2.6);for(let i=0;i<3;i++)line([[-2.6+i*3,-11.4],[-2.6+i*3,-9.8]],cr,.8);
 // traseira arredondada
 formaP(k=>{k.moveTo(-29,-13);k.bezierCurveTo(-32,-25,-22,-29,-12,-28);k.bezierCurveTo(-4,-28,-.4,-23,-1,-15);k.quadraticCurveTo(-1.4,-9,-6,-7.6);k.quadraticCurveTo(-6.6,-17.6,-16,-17.8);k.quadraticCurveTo(-24.6,-17.6,-26,-9.6)},vgrad(-29,-8,[shade(c[0],.34),c[0],c[1]]),1.6);
 fioP([-26,-22,-17,-26.4,-6,-24.6],'rgba(255,255,255,.7)',1.8);fioP([-27.6,-15.6,-16,-22.6,-3.6,-15.6],ouro,1.4);
 E(-29.2,-18.6,2.1,2.9,'#ff4545',1.1);E(-29.6,-19.4,.7,.9,'#ffd0d0',0);if(mov||noite>.3)luzCafe(-30,-18.6,9,'#ff505088');
 if(nv>=3){line([[-22,-12.4],[-28,-3.4]],O,3);line([[-22,-12.4],[-28,-3.4]],ouro,1.5)}
 // banco
 formaP(k=>{k.moveTo(-23,-28);k.bezierCurveTo(-22,-34,-12,-32.4,-8,-32.6);k.bezierCurveTo(-2,-33,2,-30.4,.6,-27);k.quadraticCurveTo(-10,-25.6,-23,-28)},vgrad(-34,-26,['#93614b','#5e372c']),1.3);fioP([-20,-30.4,-10,-31.4,-2,-30.6],'rgba(255,235,210,.5)',1.1);
 // caixa térmica: cresce com o nível
 {const bw=18+nv*1.3,bh=15+nv*1.4,x=-23-bw/2,y=-30-bh;line([[-30,-26.6],[-17,-26.6]],O,3.4);line([[-30,-26.6],[-17,-26.6]],cr,1.6);rr(x,y,bw,bh,3.6,hgrad(x,x+bw,[shade(c[0],.2),c[0],c[1]]),1.5);rr(x+1.4,y+bh-4.6,bw-2.8,2,.8,'rgba(255,255,255,.75)',0);
  formaP(k=>{k.moveTo(x-1.4,y+3.4);k.quadraticCurveTo(x-1.6,y-3.6,x+3,y-3.8);k.lineTo(x+bw-3,y-3.8);k.quadraticCurveTo(x+bw+1.6,y-3.6,x+bw+1.4,y+3.4)},vgrad(y-4,y+3,['#ffffff','#f0dfc8']),1.3);rr(x+bw/2-2.2,y+1.4,4.4,3.6,1.1,ouro,.9);
  E(x+bw/2,y+bh/2+1.6,5.6+nv*.3,5.4+nv*.3,'#fffaf3',1);formaP(k=>{const a=x+bw/2,b=y+bh/2+1;k.moveTo(a-3.2,b-1.4);k.lineTo(a+3,b-1.4);k.quadraticCurveTo(a+2.8,b+3.8,a,b+3.8);k.quadraticCurveTo(a-3,b+3.8,a-3.2,b-1.4)},c[1],0);ctx.beginPath();ctx.arc(x+bw/2+3.4,y+bh/2+1.4,1.5,-1.4,1.6);ctx.strokeStyle=c[1];ctx.lineWidth=1.1;ctx.stroke();if(nv>=4)steam(x+bw/2,y-4,.55,2);if(nv>=5)star(x+bw/2,y-8,3.8,'#ffd23f')}
 // guidão, farol, retrovisor e para-brisa
 if(nv>=2)formaP(k=>{k.moveTo(13,-41);k.quadraticCurveTo(17,-50,14.4,-56);k.quadraticCurveTo(21,-49,18,-38)},'rgba(190,230,248,.72)',1.1);
 line([[11.4,-34],[8.4,-42]],O,4.4);line([[11.4,-34],[8.4,-42]],cr,2.4);formaP(k=>{k.moveTo(8.6,-41);k.quadraticCurveTo(11,-45,17,-43);k.quadraticCurveTo(21,-40,19,-35);k.quadraticCurveTo(14,-32.4,9.6,-35)},vgrad(-44,-33,[shade(c[0],.3),c[0],c[1]]),1.3);E(19,-39,2.9,3.7,'#fff2ae',1.2);E(18.6,-40,1,1.2,'#fff',0);line([[3.4,-41.4],[9.6,-42.4]],O,4.8);line([[3.4,-41.4],[7,-42]],'#5e372c',2.8);
 line([[9.6,-43],[7.4,-49]],O,1.6);E(6.4,-50.4,3.4,2.7,'#d9ecf5',1.2);E(5.6,-51,1.1,.8,'#fff',0);
 if(!montado){line([[-4,-8],[-8,-.4]],O,2.8);line([[-4,-8],[-8,-.4]],'#8f9aa6',1.2)}
 if(noite>.3){ctx.save();ctx.globalCompositeOperation='lighter';const f=noite,g=ctx.createRadialGradient(22,-38,1,28,-34,38);g.addColorStop(0,`rgba(255,240,170,${.25+f*.45})`);g.addColorStop(1,'rgba(255,240,170,0)');P([[20,-41],[64,-54],[66,-6],[20,-36]],g,0);ctx.restore()}}
// entregador pilotando, de lado
function piloto(nv,v=1){const L=entLook(),c=MOTO_COR[nv-1],o=Math.sin(T*15)*2*v;
 // cachecol voando em ondas
 for(const[k,w]of[[O,7.4],['#fffaf3',4.8]]){ctx.beginPath();ctx.moveTo(-5,-50);for(let i=1;i<=6;i++)ctx.lineTo(-5-i*(1.6+v*2.6),-50+i*(1.9-v*1.2)+Math.sin(T*13-i*.9)*i*.55*v);ctx.strokeStyle=k;ctx.lineWidth=w;ctx.lineCap=ctx.lineJoin='round';ctx.stroke()}
 // pernas
 membroP([-8,-31,0,-32,5,-28],L.pants,6);membroP([5,-28,6.4,-21,4,-15],L.pants,5);formaP(k=>{k.moveTo(.6,-12);k.bezierCurveTo(0,-17.6,6,-17.4,7,-15);k.quadraticCurveTo(12,-14.6,11.6,-11.6)},'#fffaf3',1.2);line([[1,-12],[11.4,-11.8]],c[1],1.5);
 // tronco inclinado para a frente
 ctx.save();ctx.translate(-8,-30);ctx.rotate(.18+v*.1);formaP(k=>{k.moveTo(-7.6,1);k.bezierCurveTo(-10,-12,-7,-21,0,-21);k.bezierCurveTo(7,-21,8.6,-12,7,1);k.quadraticCurveTo(0,3.4,-7.6,1)},hgrad(-9,8,[c[1],c[0],shade(c[0],.24)]),1.4);rr(-8,-9.6,15.6,3.4,0,'#fff3b8',0);line([[2.6,-19],[3.4,1]],'rgba(50,20,20,.35)',1);ctx.restore();
 // braço até o guidão
 membroP([-1.4,-45,3.6,-37,8,-41.6],c[0],4.8);bolaP(8.4,-42,3.4,3.2,'#5e4a42',1.1);
 // cabeça no estilo dos personagens, olhando para a frente
 const x=1.6,y=-60+Math.abs(o)*.12;formaP(k=>{k.moveTo(x-12,y-1);k.bezierCurveTo(x-12.4,y+7,x-7,y+11.6,x+1,y+11.6);k.bezierCurveTo(x+9,y+11.6,x+13,y+6,x+12.4,y-1);k.bezierCurveTo(x+12,y-13,x-12,y-13,x-12,y-1)},vgrad(y-8,y+11,[shade(L.skin,.14),L.skin,shade(L.skin,-.1)]),1.4);
 for(const a of[1.4,9]){E(x+a,y+2,2.1,3,vgrad(y-1,y+5,['#24151f','#8a4a2c']),0);E(x+a+.7,y+.8,.95,1,'#fff',0)}E(x-1.4,y+6,2.5,1.5,'rgba(255,105,130,.45)',0);formaP(k=>{k.moveTo(x+3.4,y+6.4);k.quadraticCurveTo(x+6.4,y+7,x+9.2,y+6);k.quadraticCurveTo(x+7.6,y+10,x+5.4,y+9.4);k.quadraticCurveTo(x+3.8,y+8.8,x+3.4,y+6.4)},'#8f2f3a',.9);
 capacete(x,y,nv-1,1);line([[x-10,y-1],[x-5,y+10]],O,1.4)}
// nuvenzinhas do escapamento e riscos de velocidade
function motoRastro(m){const v=m.v,liga=m.fase==='liga';for(let i=0;i<(LEVE?3:6);i++){const u=(T*(liga?1.5:2.2)+i/6)%1;E(-34-u*(12+v*34),-5-u*(9-v*3)+Math.sin(i*2.4)*2,2.4+u*6.4,2.2+u*5,`rgba(255,255,255,${(1-u)*.72})`,0)}
 if(v>.45&&!LEVE)for(let i=0;i<5;i++){const u=(T*2.6+hash(i,3))%1,y=-12-hash(i,7)*46;line([[-30-u*40,y],[-46-u*46,y]],`rgba(255,255,255,${.75*Math.sin(u*3.14)*v})`,1.8)}
 if(m.mov)for(const x of[-16,19.5]){const u=(T*3+x)%1;E(x-6-u*8,-1-u*2,1.6+u*2.4,1.2+u*1.6,`rgba(190,165,135,${.55*(1-u)})`,0)}}
function drawMoto(){const d=S.dlv;if(!d||!d.own)return;const nv=motoLv(),X=MOTO.x,Y=MOTO.y,m=motoPos();
 // piso da vaga
 const q=(a,b)=>iso(X+a,Y+b);P([q(-.15,-.7),q(1.2,-.7),q(1.2,1.6),q(-.15,1.6)],'#b9aca0',1.6);P([q(-.05,-.6),q(1.1,-.6),q(1.1,1.5),q(-.05,1.5)],'#d8ccbf',0);
 for(let i=0;i<4;i++)P([q(.96,-.55+i*.52),q(1.1,-.55+i*.52),q(1.1,-.3+i*.52),q(.96,-.2+i*.52)],'#e8a4a7',0);
 // poste de luz com a placa do delivery
 const p=motoPoste(),x=p[0]+3,y=p[1]+3,al=.35+Math.sin(T*2)*.06;
 E(x,y,9,3.8,'rgba(0,0,0,.2)',0);line([[x,y],[x,y-84]],O,5.6);line([[x,y],[x,y-84]],'#738B72',3.4);rr(x-4.5,y-7,9,8,2.5,'#5c7a5a',1.3);
 ctx.beginPath();ctx.moveTo(x,y-83);ctx.quadraticCurveTo(x-2,y-96,x-14,y-94);ctx.strokeStyle=O;ctx.lineWidth=4.8;ctx.stroke();ctx.strokeStyle='#738B72';ctx.lineWidth=2.8;ctx.stroke();
 {const g=ctx.createRadialGradient(x-14,y-86,2,x-14,y-86,30);g.addColorStop(0,`rgba(255,230,140,${al})`);g.addColorStop(1,'rgba(255,230,140,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x-14,y-86,30,0,7);ctx.fill()}
 E(x-14,y-86.5,4.6,5,'#ffe58a',1.2);P([[x-21,y-88],[x-7,y-88],[x-10,y-95],[x-18,y-95]],'#5c7a5a',1.4);
 rr(x-27,y-76,54,17,5,'#8B5545',1.6);rr(x-25,y-74,50,13,3.5,'#fffaf3',0);ctx.fillStyle='#8B5545';ctx.font='800 9.5px "Baloo 2",sans-serif';ctx.textAlign='center';ctx.fillText('DELIVERY',x,y-64);
 const pronto=d.st==='idle'&&d.order&&d.order.items.every(([r,k])=>stockOf(r)>=k),chama=d.st==='back'||pronto;
 if(m.vis){const ex=m.sx+33,ey=m.sy+10,naMoto=m.mov||m.fase==='liga'||m.fase==='monta'&&m.k>.62||m.fase==='desce'&&m.k<.35,pe=(x,y,o)=>{drawPerson(x,y,entLook(),{ph:T+2,...o});capacete(x,y-40.4,nv-1,0)};
  ctx.save();ctx.globalAlpha=m.fade;ctx.translate(m.sx+(m.mov?0:-4),m.sy+4);E(0,0,32,8.4,'rgba(50,30,20,.24)',0);ctx.scale(m.dir,1);ctx.transform(1,m.sobe||m.fase==='desce'&&m.dir>0?-.2:.2,0,1,0,0);ctx.scale(1.12,1.12);
  // empina de leve ao arrancar, balança no caminho e mergulha ao frear
  let inc=0,sob=0;if(m.fase==='liga'){inc=Math.sin(T*46)*.012;sob=Math.abs(Math.sin(T*38))*.7}else if(m.fase==='vai'){inc=-.3*Math.sin(Math.min(1,m.k/.2)*Math.PI)+Math.sin(T*9)*.012;sob=Math.abs(Math.sin(T*13))*1.3}else if(m.fase==='volta'){inc=(m.k>.86?.13*Math.sin((m.k-.86)/.14*Math.PI):0)+Math.sin(T*9)*.012;sob=Math.abs(Math.sin(T*13))*1.3}else if(m.fase==='monta'&&m.k>.62)sob=-Math.sin((m.k-.62)/.38*Math.PI)*2.2;
  if(m.mov||m.fase==='liga')motoRastro(m);ctx.translate(-16,0);ctx.rotate(inc);ctx.translate(16,-sob);
  motoArte(nv,m.mov,LIT.n,naMoto);if(naMoto)piloto(nv,m.mov?m.v:0);ctx.restore();
  if(!naMoto){
   if(m.fase==='monta'){const u=m.k/.62,q=u*u*(3-2*u);pe(ex+(m.sx+4-ex)*q,ey+(m.sy-22-ey)*q-Math.sin(u*Math.PI)*26,{happy:true,mood:'feliz'})}
   else if(m.fase==='desce'){const u=(m.k-.35)/.65,q=u*u*(3-2*u);pe(m.sx+4+(ex-m.sx-4)*q,m.sy-22+(ey-m.sy+22)*q-Math.sin(u*Math.PI)*24,{happy:true,mood:'feliz'})}
   else pe(ex,ey-(chama?Math.abs(Math.sin(T*6))*3:0),{happy:chama,mood:chama?'feliz':'',look:Math.sin(T*.7)*1.6})}}
 if(d.st==='back'||(d.st==='idle'&&d.order)){const bx=m.sx-10,by=m.sy-78-Math.abs(Math.sin(T*4))*5;ctx.save();if(chama){ctx.fillStyle='rgba(255,230,120,.45)';ctx.beginPath();ctx.arc(bx,by,22+Math.sin(T*6)*2,0,7);ctx.fill()}E(bx,by,15,15,d.st==='back'?'#fff3c4':pronto?'#e9fbe6':'#fff',1.8);P([[bx-4,by+13],[bx+4,by+13],[bx,by+19]],'#fff',0);emoji(d.st==='back'?'💰':'📦',bx,by,1.2);if(d.st!=='back'&&!d.order.estreia){const r=Math.max(0,d.order.resta??DLV_PRAZO),k=r/DLV_PRAZO,cr=k>.5?'#5aa847':k>.25?'#ffb703':'#e63946';ctx.beginPath();ctx.arc(bx,by,17.5,-Math.PI/2,-Math.PI/2+k*Math.PI*2);ctx.strokeStyle=cr;ctx.lineWidth=3.4;ctx.stroke();rr(bx+9,by+5,24,11,5.5,cr,1.2);ctx.fillStyle='#fff';ctx.font='800 8.5px "Baloo 2",sans-serif';ctx.textAlign='center';ctx.fillText(fmt(r),bx+21,by+13.4)}ctx.restore()}}
