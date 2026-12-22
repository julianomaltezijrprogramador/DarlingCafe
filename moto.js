// Moto e entregador: vaga fixa na frente do café, com poste de luz. Não muda de lugar com a porta
const MOTO_COR=[['#ef5b5f','#b3262b'],['#f08a4b','#b85a1f'],['#5fb0a0','#2f7466'],['#8f79d6','#5a46a0'],['#f2c23c','#b9860f']];
const motoPoste=()=>iso(MOTO.x+.45,MOTO.y-.75);
const entLook=()=>({...STAFF.en.look,out:'casual',hs:'curto',shirt:MOTO_COR[motoLv()-1][0],pants:'#3b4257'});
function motoPos(){const d=S.dlv,park=[MOTO.x,MOTO.y],rua=[F,MOTO.y+2.4],fim=[F,ROAD()+1];let w=park,vis=true,dir=-1,mov=false,sobe=false;
 if(d&&d.st==='out'){const e=now()-d.t0,L=5200,path=k=>k<.4?[park[0]+(rua[0]-park[0])*k/.4,park[1]+(rua[1]-park[1])*k/.4]:[rua[0],rua[1]+(fim[1]-rua[1])*(k-.4)/.6];
  if(e<L)w=path(Math.pow(e/L,1.5));
  else if(e>d.dur-L){w=path(Math.pow(Math.max(0,1-(e-(d.dur-L))/L),1.5));sobe=true;dir=1}else vis=false;
  mov=vis}
 const p=iso(w[0]+.5,w[1]+.5);return{wx:w[0],wy:w[1],sx:p[0],sy:p[1],vis,dir,mov,sobe,fade:w[1]>F+6?Math.max(0,1-(w[1]-F-6)/3.5):1}}
// capacete aberto por cima da cabeça desenhada em (x,y)
function capacete(x,y,cor,lado){const c=MOTO_COR[cor];ctx.beginPath();ctx.arc(x,y-1.5,14,Math.PI*.98,Math.PI*2.02);ctx.quadraticCurveTo(x+11,y-5,x,y-5.4);ctx.quadraticCurveTo(x-11,y-5,x-14,y-.5);ctx.closePath();ctx.fillStyle=vgrad(y-16,y,[shade(c[0],.28),c[0],c[1]]);ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.5;ctx.stroke();
 P([[x-2.6+lado*2,y-15.2],[x+2.6+lado*2,y-15.2],[x+3+lado*3,y-5.6],[x-3+lado*3,y-5.6]],'#fffaf3',0);rr(x-12.5+lado*2,y-8.6,25,3.6,1.8,'rgba(120,190,225,.92)',1.1);E(x-6+lado*2,y-12,3,1.4,'rgba(255,255,255,.55)',0)}
// moto vista de lado, virada para a direita, com o chão em y=0
function motoArte(nv,mov,noite,montado){const c=MOTO_COR[nv-1],cin='#c9d1d9';
 const roda=x=>{E(x,-6.5,7.6,7.6,'#26262e',1.4);E(x,-6.5,4.4,4.4,cin,1);const a=mov?T*22:.4;for(let i=0;i<3;i++){const q=a+i*2.094;line([[x,-6.5],[x+Math.cos(q)*4,-6.5+Math.sin(q)*4]],'#7d8894',1)}E(x,-6.5,1.5,1.5,'#5b6570',0)};
 // escapamento
 rr(-27,-7.5,15,3.6,1.8,'#9aa4af',1.1);
 roda(-15);roda(17);
 // garfo e para-lama da frente
 line([[17,-7],[12.5,-24]],O,5);line([[17,-7],[12.5,-24]],cin,2.8);
 ctx.beginPath();ctx.arc(17,-6.5,9.6,Math.PI*1.05,Math.PI*1.86);ctx.lineTo(23,-10.5);ctx.arc(17,-6.5,6.8,Math.PI*1.8,Math.PI*1.1,true);ctx.closePath();ctx.fillStyle=c[0];ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.3;ctx.stroke();
 // corpo: traseira, assoalho e escudo num traço só
 ctx.beginPath();ctx.moveTo(-26,-11);ctx.quadraticCurveTo(-28,-23,-15,-24);ctx.lineTo(-4,-24);ctx.quadraticCurveTo(0,-22,0,-12.5);ctx.lineTo(6,-12.5);ctx.quadraticCurveTo(9.5,-20,8.5,-31);ctx.lineTo(13,-32.5);ctx.quadraticCurveTo(17.5,-20,11.5,-8);ctx.lineTo(-5,-7.5);ctx.quadraticCurveTo(-6,-15,-14.5,-15.5);ctx.quadraticCurveTo(-22,-15.5,-23.5,-9.5);ctx.closePath();
 ctx.fillStyle=vgrad(-32,-7,[shade(c[0],.3),c[0],c[1]]);ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.6;ctx.stroke();
 ctx.beginPath();ctx.moveTo(-22,-20);ctx.quadraticCurveTo(-14,-22.5,-5,-21.5);ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.6;ctx.stroke();line([[11.6,-29],[12.6,-20]],'rgba(255,255,255,.6)',1.4);
 line([[-1,-10.2],[8,-10.2]],'rgba(40,30,30,.45)',1.6);E(-25.6,-16.5,1.9,2.4,'#ff3b3b',1);
 // banco
 rr(-19,-28.4,19,5.4,2.7,'#5e372c',1.3);line([[-16,-27],[-4,-27]],'rgba(255,255,255,.3)',1);
 // caixa térmica: cresce com o nível
 {const bw=17+nv*1.3,bh=15+nv*1.3,x=-21-bw/2,y=-27-bh;line([[-26,-23],[-19,-23]],O,2.4);rr(x,y,bw,bh,3,hgrad(x,x+bw,[shade(c[0],.12),c[0],c[1]]),1.5);rr(x-1,y-2,bw+2,5,2.2,'#fffaf3',1.2);rr(x+2.4,y+5.4,bw-4.8,bh-8.4,2,'#fffaf3',.8);heart(x+bw/2,y+bh/2+1.4,.42,c[0]);if(nv>=5)star(x+bw/2,y-6,3.6,'#ffd23f')}
 // guidão, painel, farol e retrovisor
 line([[11,-31],[8.6,-38]],O,4);line([[11,-31],[8.6,-38]],cin,2.2);line([[4.2,-37.4],[11,-39]],O,4);line([[4.2,-37.4],[7,-38]],'#3a3a44',2.4);
 if(nv>=2)P([[12,-37],[15.5,-47],[17,-46],[15.6,-34]],'rgba(170,220,245,.75)',1);
 rr(10,-37.5,7,7.4,3,c[0],1.3);E(16.4,-33.8,2.5,3.1,'#fff1b0',1.1);line([[9,-38.5],[7.6,-44]],O,1.3);E(7,-45.4,2.8,2.2,'#d9ecf5',1.1);
 if(!montado)line([[-3,-8],[-6.5,-.5]],O,2.2);
 if(noite>.3){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(20,-33,1,26,-30,30);g.addColorStop(0,`rgba(255,240,170,${.3+noite*.4})`);g.addColorStop(1,'rgba(255,240,170,0)');ctx.fillStyle=g;P([[18,-35],[54,-46],[56,-8],[18,-32]],g,0);ctx.restore()}}
// entregador pilotando, de lado
function piloto(nv){const L=entLook(),c=MOTO_COR[nv-1],v=Math.sin(T*16)*1.5;
 // perna
 line([[-8,-28],[4,-25]],O,8.4);line([[-8,-28],[4,-25]],L.pants,5.8);line([[4,-25],[3.4,-14.5]],O,7);line([[4,-25],[3.4,-14.5]],L.pants,4.6);rr(1,-15.6,9,4.6,2.2,'#fffaf3',1.2);
 // tronco inclinado para a frente
 ctx.save();ctx.translate(-8,-28);ctx.rotate(.2);rr(-7.5,-20,15,21,5.5,hgrad(-8,8,[c[1],c[0],shade(c[0],.2)]),1.4);rr(-7.2,-10,14.4,3,0,'#fff3b8',0);ctx.restore();
 // lenço no vento
 P([[-6,-46],[-20,-49+v],[-17,-44+v*.6],[-21,-41-v],[-5,-42.5]],'#fffaf3',1.2);
 // braço até o guidão
 line([[-2.5,-42],[3,-34.5]],O,6.6);line([[3,-34.5],[8,-38]],O,6.2);line([[-2.5,-42],[3,-34.5],[8,-38]],c[0],4.2);E(8.4,-38.4,2.9,2.8,'#4a3b36',1.1);
 // cabeça
 const x=1,y=-56;E(x,y,11.8,11.2,vgrad(y-8,y+11,[shade(L.skin,.16),L.skin,shade(L.skin,-.14)]),1.35);
 [1.2,8.2].forEach(a=>{E(x+a,y+1.6,1.9,2.7,'#2b1b22',0);E(x+a+.6,y+.6,.8,.8,'#fff',0)});E(x+.4,y+5.4,2,1.2,'rgba(255,120,150,.5)',0);ctx.beginPath();ctx.arc(x+5,y+4.6,2.6,.2,Math.PI-.2);ctx.strokeStyle=O;ctx.lineWidth=1.3;ctx.stroke();
 capacete(x,y,nv-1,1);line([[x-9,y-1],[x-4,y+9.6]],O,1.3)}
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
 if(m.vis){
  ctx.save();ctx.globalAlpha=m.fade;ctx.translate(m.sx+(m.mov?0:-4),m.sy+4);E(0,0,30,8,'rgba(0,0,0,.22)',0);ctx.scale(m.dir,1);ctx.transform(1,m.sobe?-.2:.2,0,1,0,0);ctx.scale(1.12,1.12);if(m.mov)ctx.translate(0,Math.sin(T*30)*.5);
  motoArte(nv,m.mov,LIT.n,m.mov);if(m.mov)piloto(nv);ctx.restore();
  // parado: espera em pé ao lado da moto
  if(!m.mov){const ex=m.sx+31,ey=m.sy+9;drawPerson(ex,ey-(chama?Math.abs(Math.sin(T*6))*2.5:0),entLook(),{ph:T+2,happy:chama,mood:chama?'feliz':'',look:Math.sin(T*.7)*1.6});capacete(ex,ey-40-(chama?Math.abs(Math.sin(T*6))*2.5:0),nv-1,0)}}
 if(d.st==='back'||(d.st==='idle'&&d.order)){const bx=m.sx-10,by=m.sy-78-Math.abs(Math.sin(T*4))*5;ctx.save();if(chama){ctx.fillStyle='rgba(255,230,120,.45)';ctx.beginPath();ctx.arc(bx,by,22+Math.sin(T*6)*2,0,7);ctx.fill()}E(bx,by,15,15,d.st==='back'?'#fff3c4':pronto?'#e9fbe6':'#fff',1.8);P([[bx-4,by+13],[bx+4,by+13],[bx,by+19]],'#fff',0);emoji(d.st==='back'?'💰':'📦',bx,by,1.2);if(d.st!=='back'&&!d.order.estreia){const r=Math.max(0,d.order.resta??DLV_PRAZO),k=r/DLV_PRAZO,cr=k>.5?'#5aa847':k>.25?'#ffb703':'#e63946';ctx.beginPath();ctx.arc(bx,by,17.5,-Math.PI/2,-Math.PI/2+k*Math.PI*2);ctx.strokeStyle=cr;ctx.lineWidth=3.4;ctx.stroke();rr(bx+9,by+5,24,11,5.5,cr,1.2);ctx.fillStyle='#fff';ctx.font='800 8.5px "Baloo 2",sans-serif';ctx.textAlign='center';ctx.fillText(fmt(r),bx+21,by+13.4)}ctx.restore()}}
