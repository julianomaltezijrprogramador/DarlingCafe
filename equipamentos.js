function drawPot(o,tc,st,pr){const hot=st==='cozinhando',rot=st==='estragado',jig=hot?Math.sin(T*(pr>.8?30:16))*(pr>.8?1.4:.6):0,px=tc[0],py=tc[1]-1;
 const mc=rot?['#b5c294','#6f7d4f']:['#eef1f4','#8f9aa6'],g=hgrad(px-13,px+13,[mc[1],mc[0],'#ffffff',mc[0],mc[1]]);
 E(px-14,py-9,3.4,2.2,mc[1],1.2);E(px+14,py-9,3.4,2.2,mc[1],1.2);cyl(px,py,12,6,13,g,mc[0]);E(px,py-13,9.6,4.8,rot?'#55603a':'#3b3f46',0);
 if(st==='pronto'){E(px,py-13.5,9.6,4.8,REC[o.c.r].col,1);E(px-3,py-15,3,1.3,'rgba(255,255,255,.45)',0);for(let i=0;i<3;i++){const k=(T*1.5+i/3)%1;E(px-5+i*5,py-15-k*4,1.6*(1-k)+.4,1.4*(1-k)+.3,'rgba(255,255,255,.85)',0)}steam(px,py-17,.9,px*.01)}
 else{const lift=hot&&pr>.8?Math.abs(Math.sin(T*30))*2.2:0,ly=py-14+jig-lift;E(px,ly,12.6,6.3,vgrad(ly-6,ly+6,['#ffffff',mc[0],mc[1]]),1.3);E(px-4,ly-2,4,1.4,'rgba(255,255,255,.7)',0);rr(px-3,ly-5,6,3.4,1.5,O,0);E(px,ly-5,3,1.4,'#6b4a33',0);
  if(hot){const k=(T*.7)%1;ctx.fillStyle='rgba(255,255,255,.8)';[0,.33,.66].forEach(f=>{const q=(k+f)%1;ctx.beginPath();ctx.arc(px+Math.sin(q*6+f*9)*5+wind(0)*q*4,ly-6-q*28,3+q*4,0,7);ctx.fill()})}}
 if(rot){ctx.strokeStyle='rgba(110,150,60,.8)';ctx.lineWidth=2;[-5,0,5].forEach((d,i)=>{ctx.beginPath();for(let j=0;j<6;j++){const yy=py-18-j*3,xx=px+d+Math.sin(T*4+j+i)*2;j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()});
  for(let i=0;i<2;i++){const a=T*5+i*Math.PI,fx2=px+Math.cos(a)*14,fy=py-26+Math.sin(a*1.3)*6;E(fx2,fy,1.8,1.8,'#222',0);E(fx2-1.5,fy-2,1.6,1,'rgba(255,255,255,.8)',0);E(fx2+1.5,fy-2,1.6,1,'rgba(255,255,255,.8)',0)}}}
function stBubble(o,tc,st,pr){if(st==='vazio')return;ctx.save();ctx.translate(tc[0],tc[1]-44);ctx.scale(.78,.78);
 if(st==='cozinhando'){const pu=1+Math.sin(T*4)*.05;ctx.scale(pu,pu);E(0,0,16,16,'#fff',2);ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,13,-Math.PI/2,-Math.PI/2+pr*Math.PI*2);ctx.closePath();ctx.fillStyle=STATION[o.t]==='gelo'?'#bde0fe':'#ffd59a';ctx.fill();dish(o.c.r,0,4,.62);P([[-4,15],[4,15],[0,20]],'#fff',0)}
 else if(st==='pronto'){const bo=-Math.abs(Math.sin(T*4))*6;ctx.fillStyle='rgba(255,240,150,.35)';ctx.beginPath();ctx.arc(0,bo,25+Math.sin(T*6)*2,0,7);ctx.fill();E(0,bo,18,18,'#7ed08a',2);dish(o.c.r,0,bo+4,.88);for(let i=0;i<3;i++){const a=T*2+i*2.09;star(Math.cos(a)*24,bo+Math.sin(a)*13,4+Math.sin(T*8+i)*1.5,'#ffe66d')}}
 else{E(0,0,15,15,'#e0e0e0',2);ctx.strokeStyle='#c0392b';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-6,-6);ctx.lineTo(6,6);ctx.moveTo(6,-6);ctx.lineTo(-6,6);ctx.stroke()}ctx.restore()}

// ---------- o nível aparece no aparelho: acabamento, peças novas e, no 6, modo turbo ----------
const NIVEL_COR=[null,['#cdbfa9','#a08c70'],['#dd9455','#8a4f22'],['#f2f6fa','#8f9eac'],['#ffd75e','#b97f0c'],['#ffd75e','#b97f0c'],['#8ff6ff','#2d7dff']];
const luzT=()=>.65+Math.sin(T*4)*.25;
// frisos nas quinas
function friso(b,H,lv,z0=4){if(lv<2)return;const c=NIVEL_COR[lv],tp=[up(b.D,H-1),up(b.C,H-1),up(b.B,H-1)],bs=[up(b.D,z0),up(b.C,z0),up(b.B,z0)],q=lv>=3?[[bs[0],tp[0]],[bs[1],tp[1]],[bs[2],tp[2]]]:[];
 if(lv>=6){ctx.save();ctx.globalCompositeOperation='lighter';for(const l of [tp,bs,...q])line(l,`rgba(60,190,255,${.3*luzT()})`,7);ctx.restore()}
 for(const l of [bs,...q,tp]){line(l,O,3.6);line(l,c[1],2.4);line(l,c[0],1.3)}
 if(lv>=4&&lv<6)for(const p of tp){E(p[0],p[1],2.6,2.6,'#ffe9a0',1)}}
// plaquinha com uma estrela por nível
function placaNivel(L,y,lv){const w=lv*4+5,x=L/2-w/2,t=lv>=6;rr(x,y-3.6,w,7.2,2.4,t?'#14182a':lv>=4?'#6e3a20':'#fffaf3',1);for(let i=0;i<lv;i++)star(x+4.5+i*4,y,2.5,t?(Math.floor(T*6)%6===i?'#fff':'#6ff0ff'):lv>=4?'#ffd75e':lv===3?'#8796a5':lv===2?'#b9692e':'#c9a883')}
// painel que sobe atrás do aparelho a partir do nível 3
function espaldar(x,y,rv,H,alt,lv,cor){const b=rv?box(x+.1,y+.1,x+.19,y+.9,H,alt,cor[0],cor[1],cor[2],1.4):box(x+.1,y+.1,x+.9,y+.19,H,alt,cor[0],cor[1],cor[2],1.4),A=rv?iso(x+.19,y+.9):iso(x+.1,y+.19),B2=rv?iso(x+.19,y+.1):iso(x+.9,y+.19);
 onFace(up(A,H),up(B2,H),L=>{const c=NIVEL_COR[lv];rr(1.5,-alt+1.5,L-3,alt-3,2,null,0);ctx.strokeStyle=c[0];ctx.lineWidth=1.2;ctx.stroke();
  if(lv>=6){rr(4,-alt+3.5,L-8,alt-8,2,'#0b1220',.8);for(let i=0;i<7;i++){const h=2+Math.abs(Math.sin(T*5+i*1.4))*(alt-13);ctx.fillStyle=i%2?'#6ff0ff':'#ff7ad0';ctx.fillRect(6+i*(L-13)/7,-6-h,(L-13)/7-1,h)}}
  else if(lv>=4){line([[3,-alt*.45],[L-3,-alt*.45]],O,2.6);line([[3,-alt*.45],[L-3,-alt*.45]],'#b8794a',1.4);[['#d8323c',.16],['#5aa64a',.34],['#ffd23f',.52],['#8a5236',.7],['#e8a4a7',.86]].forEach(([k,f])=>{rr(L*f-2,-alt*.45-6.4,4,5.6,1.2,k,.8);rr(L*f-1.5,-alt*.45-7.6,3,1.6,.6,'#fffaf3',.6)});[.25,.5,.75].forEach((f,i)=>{line([[L*f,-alt*.45+1],[L*f,-alt*.45+5]],'#8f9eac',1);E(L*f,-alt*.45+6.4,i===1?2:1.5,1.6,'#dfe6ec',.7)})}
  else{E(L*.5,-alt/2,3.4,3.4,'#fff',1);line([[L*.5,-alt/2],[L*.5,-alt/2-2.2]],O,.8);line([[L*.5,-alt/2],[L*.5+1.6,-alt/2]],O,.8)}});
 if(lv===5||lv===4&&0){const m=lerp(A,B2,.5);star(m[0],m[1]-H-alt-5+Math.sin(T*3)*.8,6,'#ffd75e')}
 if(lv>=6)for(const f of [.14,.86]){const p=up(lerp(A,B2,f),H+alt-2);cyl(p[0],p[1],2.6,1.4,9,hgrad(p[0]-3,p[0]+3,['#7d8894','#f2f6fa','#7d8894']),'#2b2f38',1.1);const k=(T*1.4+f)%1;E(p[0],p[1]-11-k*12,2+k*3,1.6+k*2.4,`rgba(140,235,255,${.5*(1-k)})`,0)}}
const faceG=(L,H,z,cols)=>{ctx.fillStyle=vgrad(-H,-z,cols);ctx.fillRect(.6,-H+.6,L-1.2,H-z-1)};

function drawStove(o,c){const{x,y,t}=o,lv=Math.min(6,o.lv||1),ind=t==='fogao2',rt=t==='fogao3',tb=lv>=6,rv=o.r===1,st=stoveState(o),pr=o.c?Math.min(1,(now()-o.c.t0)/o.c.d):0,hot=st==='cozinhando',H=26;
 const pl=tb?['#2a3042','#3a4258','#252b3c','#11151f','#1b2030']:rt?['#fbf6f8','#ffb9d2','#f08fb8','#fffaf3','#e05593']:ind?['#5b6472','#eef2f6','#bcc6d0','#d9e0e7','#7f8c9a']:['#fdf6ea','#fbeed6','#e4cda6','#fffaf0','#d8504f'];
 [[.13,.13],[.79,.13],[.13,.79],[.79,.79]].forEach(([a,b2])=>box(x+a,y+b2,x+a+.08,y+b2+.08,0,4,'#4a4a55','#3a3a44','#2b2b33',1));
 const b=box(x+.09,y+.09,x+.91,y+.91,3,H-3,pl[0],pl[1],pl[2]),FA=rv?b.C:b.D,FB=rv?b.B:b.C,KA=rv?b.D:b.C,KB=rv?b.C:b.B,fc=rv?pl[2]:pl[1],kc=rv?pl[1]:pl[2];
 onFace(FA,FB,L=>{faceG(L,H,3,[shade(fc,.12),fc,shade(fc,-.14)]);
  // painel com botões
  rr(1.6,-H+1.8,L-3.2,6,2,pl[4],1);[.2,.4,.6,.8].forEach((f,i)=>{E(L*f,-H+4.8,2.1,2.1,tb?'#0b1220':'#fffaf3',.9);const a=i*1.4+(hot?T*2:0);line([[L*f,-H+4.8],[L*f+Math.cos(a)*1.6,-H+4.8+Math.sin(a)*1.6]],tb?'#6ff0ff':O,1)});
  // porta do forno com janela
  const d0=L*.09,dw=L*.82;rr(d0,-17.4,dw,13,3.4,pl[3],1.2);rr(d0+3.4,-13.4,dw-6.8,7.4,2.6,hot?vgrad(-13.4,-6,tb?['#bff6ff','#3aa0ff','#1b3aa0']:['#ffe08a','#ff9434','#b8420e']):vgrad(-13.4,-6,['#6f7a8a','#262b35']),1);
  line([[d0+4.6,-9.4],[d0+dw-4.6,-9.4]],'rgba(255,255,255,.35)',.8);if(hot){E(L*.4,-9.8,2.6,1.4,'#c97a30',.6);E(L*.6,-9.8,2.6,1.4,'#d98a3a',.6)}
  ctx.fillStyle='rgba(255,255,255,.38)';ctx.beginPath();ctx.moveTo(d0+6,-13);ctx.lineTo(d0+9.6,-13);ctx.lineTo(d0+7,-6.4);ctx.lineTo(d0+4.4,-6.4);ctx.fill();
  const hc=lv>=2?NIVEL_COR[lv]:['#eef1f4','#9aa4af'];line([[d0+3,-15.5],[d0+dw-3,-15.5]],O,3.2);line([[d0+3,-15.5],[d0+dw-3,-15.5]],hc[0],1.8);
  // pano de prato: só os modelos caseiros usam
  if(!ind&&!tb){P([[L*.6,-15.6],[L*.82,-15.6],[L*.82,-7.6],[L*.6,-7]],rt?'#fffaf3':'#8fae8c',.9);[-13,-10.4].forEach(h=>line([[L*.61,h],[L*.81,h-.2]],rt?'#e05593':'#fffaf3',1))}});
 onFace(KA,KB,L=>{faceG(L,H,3,[shade(kc,.1),kc,shade(kc,-.16)]);if(ind||tb)for(const f of [.3,.42,.54,.66])line([[L*f,-H+4],[L*f+3,-H+4]],'rgba(20,25,35,.55)',1.3);else{heart(L*.5,-19,.5,rt?'#fff':'#e8a4a7')}rr(L*.14,-15.4,L*.72,10.4,2.4,null,0);ctx.strokeStyle='rgba(74,51,32,.25)';ctx.lineWidth=1;ctx.stroke();placaNivel(L,-10,lv)});
 friso(b,H,lv);
 if(lv>=3)espaldar(x,y,rv,H,lv>=4?21:10,lv,tb?['#2a3042','#1b2030','#141826']:rt?['#fff','#ffd3e2','#f3a9c6']:ind?['#dfe6ec','#c9d2db','#a9b5c1']:['#fdf6ea','#f7e6c8','#dcc49b']);
 topQuad(x,y,.16,H,tb?'#0e1320':ind?'#2a2e36':'#3a3c46');const tc=up(c,H+.5);
 // boca de trás com panela de cobre: fornada dupla no 5
 {const q=up(iso(x+(rv?.36:.74),y+(rv?.26:.36)),H+.5);if(lv<5||!TOPM[t]){}else{E(q[0],q[1],7,3.5,'#17171c',1);cyl(q[0],q[1]-1,6,3,8,hgrad(q[0]-6,q[0]+6,['#8f4a22','#f0a468','#b9652e','#7a3a18']),'#d98a4e',1.1);line([[q[0]+6,q[1]-7],[q[0]+12,q[1]-9]],O,3);line([[q[0]+6,q[1]-7],[q[0]+12,q[1]-9]],'#5e372c',1.6);if(hot)steam(q[0],q[1]-10,.5,x)}}
 E(tc[0],tc[1],17,8.5,'#15161b',1.4);E(tc[0],tc[1],14.4,7.2,null,0);ctx.strokeStyle=tb?`rgba(90,220,255,${luzT()})`:lv>=2?NIVEL_COR[lv][1]:'#5b5e69';ctx.lineWidth=1.5;ctx.stroke();E(tc[0],tc[1],11.5,5.7,hot?(tb?'#1c4a86':'#6a3a22'):'#4d4f5a',1);E(tc[0],tc[1],4.6,2.3,'#22242b',0);
 if(hot){ctx.fillStyle=tb?'rgba(80,190,255,.3)':'rgba(255,140,60,.25)';ctx.beginPath();ctx.ellipse(tc[0],tc[1],19,9.5,0,0,7);ctx.fill()}
 const fl=i=>{const a=i/12*Math.PI*2,h=(4.5+Math.abs(Math.sin(T*14+i*1.9))*4.5)*(tb?1.35:1),fx=tc[0]+Math.cos(a)*13.5,fy=tc[1]+Math.sin(a)*6.8;if(!tb)return flameAt(fx,fy,h);ctx.beginPath();ctx.moveTo(fx-2.6,fy);ctx.quadraticCurveTo(fx-1,fy-h,fx,fy-h*1.5);ctx.quadraticCurveTo(fx+1,fy-h,fx+2.6,fy);ctx.closePath();ctx.fillStyle=vgrad(fy-h*1.5,fy,['#eaffff','#6ff0ff','#2d6bff']);ctx.fill()};
 if(hot)for(let i=0;i<12;i++)if(Math.sin(i/12*Math.PI*2)<0)fl(i);
 [[1,.5],[-1,.5]].forEach(([a,b2])=>{line([[tc[0]-a*15,tc[1]-b2*15],[tc[0]+a*15,tc[1]+b2*15]],O,3.8);line([[tc[0]-a*15,tc[1]-b2*15],[tc[0]+a*15,tc[1]+b2*15]],tb?'#7fd8ff':'#a9b0ba',2)});
 if(st!=='vazio')drawPot(o,tc,st,pr);
 if(hot)for(let i=0;i<12;i++)if(Math.sin(i/12*Math.PI*2)>=0)fl(i);
 stBubble(o,tc,st,pr)}

function drawOven(o,c){const{x,y,t}=o,lv=Math.min(6,o.lv||1),tb=lv>=6,lw=t==='forno2',rv=o.r===1,st=stoveState(o),pr=o.c?Math.min(1,(now()-o.c.t0)/o.c.d):0,hot=st==='cozinhando';
 if(lw){const bh=15,bc=tb?['#4a5066','#363c52','#262b3d']:['#d8b08a','#c4703a','#9a5228'],b=box(x+.07,y+.07,x+.93,y+.93,0,bh,bc[0],bc[1],bc[2]),FA=rv?b.C:b.D,FB=rv?b.B:b.C,KA=rv?b.D:b.C,KB=rv?b.C:b.B;
  [[FA,FB],[KA,KB]].forEach(([p,q],k)=>onFace(p,q,L=>{for(let h=0,r=0;h<bh-1;h+=4.8,r++)for(let u=-(r%2)*5;u<L;u+=10){const w=Math.min(L,u+9.2)-Math.max(0,u);if(w>1){const s=((r*7+Math.round(u)*3)%5-2)*.05;rr(Math.max(0,u)+.4,-h-4.3,w,3.9,1,shade(k===(rv?1:0)?bc[1]:bc[2],s+.08),0)}}}));
  // lenha guardada embaixo, do lado
  onFace(KA,KB,L=>{rr(L*.16,-10.6,L*.68,10,2.4,'#2b1a12',1);[[.27,-3],[.44,-3],[.61,-3],[.76,-3],[.35,-6.6],[.53,-6.6],[.69,-6.6]].slice(0,3+lv).forEach(([f,h])=>{E(L*f,h,2.3,2,'#c98d5c',.8);E(L*f,h,1,.9,'#8a5a34',0)})});
  friso(b,bh,lv,2);
  const tc=up(c,bh),rx=27,ry=13.5,dh=31,dg=ctx.createRadialGradient(tc[0]-9,tc[1]-dh*.75,3,tc[0],tc[1]-8,42);(tb?['#7a86a8','#454d68','#232839']:['#ffc09a','#e2805a','#a4502e']).forEach((k,i)=>dg.addColorStop([0,.5,1][i],k));
  const casca=k=>{k.ellipse(tc[0],tc[1],rx,dh,0,Math.PI,Math.PI*2);k.ellipse(tc[0],tc[1],rx,ry,0,0,Math.PI)};
  // chaminé: cresce e ganha chapéu
  const ch=[tc[0]+(rv?-9:9),tc[1]-dh*.72],cA=12+Math.min(lv,5)*1.8,cm=lv>=2?NIVEL_COR[lv]:['#e08a64','#8b3f24'];
  formaP(casca,dg,1.8);ctx.save();ctx.beginPath();casca(ctx);ctx.clip();
  for(let r=0;r<6;r++){const k=.08+r*.17,f=Math.sqrt(Math.max(0,1-k*k));ctx.beginPath();ctx.ellipse(tc[0],tc[1]-k*dh,rx*f,ry*f,0,0,Math.PI);ctx.strokeStyle=tb?`rgba(110,230,255,${.25+.35*luzT()})`:'rgba(120,52,24,.4)';ctx.lineWidth=1.1;ctx.stroke();const k2=k+.17,f2=Math.sqrt(Math.max(0,1-k2*k2));for(let i=0;i<8;i++){const a=(i+(r%2)*.5)/8*Math.PI;line([[tc[0]+Math.cos(a)*rx*f,tc[1]-k*dh+Math.sin(a)*ry*f],[tc[0]+Math.cos(a)*rx*f2,tc[1]-k2*dh+Math.sin(a)*ry*f2]],tb?'rgba(110,230,255,.3)':'rgba(120,52,24,.32)',1)}}
  if(lv>=4){const k=.42,f=Math.sqrt(1-k*k);for(const [w,cl] of [[6,O],[4.2,NIVEL_COR[lv][1]],[2,NIVEL_COR[lv][0]]]){ctx.beginPath();ctx.ellipse(tc[0],tc[1]-k*dh,rx*f,ry*f,0,0,Math.PI);ctx.strokeStyle=cl;ctx.lineWidth=w;ctx.stroke()}}
  E(tc[0]-10,tc[1]-dh*.68,6.4,3.6,'rgba(255,255,255,.28)',0);ctx.restore();
  cyl(ch[0],ch[1]+4,4.8,2.4,cA,hgrad(ch[0]-5,ch[0]+5,tb?['#39415a','#8a98bc','#262c40']:['#b85f40','#eea27c','#8b3f24']),'#3a2a20',1.4);if(lv>=2)cyl(ch[0],ch[1]+7-cA,5.8,2.9,3.4,hgrad(ch[0]-6,ch[0]+6,[cm[1],cm[0],cm[1]]),'#3a2a20',1.2);
  const th=rv?Math.PI/4:Math.PI*3/4,mx=tc[0]+Math.cos(th)*rx*.93,my=tc[1]+Math.sin(th)*ry*.93;
  ctx.save();ctx.translate(mx,my);ctx.transform(1,rv?-.45:.45,0,1,0,0);
  const arco=(r,h)=>k=>{k.moveTo(-r,h);k.lineTo(-r,-7);k.arc(0,-7,r,Math.PI,0);k.lineTo(r,h)};
  formaP(arco(12,.6),lv>=2?vgrad(-19,0,[NIVEL_COR[lv][0],NIVEL_COR[lv][1]]):'#e9c3a2',1.4);for(let i=0;i<=6;i++){const a=Math.PI+i/6*Math.PI;line([[Math.cos(a)*8.8,-7+Math.sin(a)*8.8],[Math.cos(a)*11.8,-7+Math.sin(a)*11.8]],'rgba(74,40,20,.55)',.9)}
  formaP(arco(8.8,0),hot?vgrad(-16,0,tb?['#dffcff','#3a9cff','#122a6a']:['#ffd27a','#ff8a2e','#6a2208']):st==='pronto'?vgrad(-16,0,['#a8461c','#3a1a0a']):vgrad(-16,0,['#1a100b','#3a2418']),1.2);
  if(hot||st==='pronto'){const n=hot?4:2;for(let i=0;i<n;i++)fireAt(-6+i*12/(n-1||1),-1,(hot?6:3)+Math.abs(Math.sin(T*12+i*2))*(hot?6:2),2.6);if(tb&&hot){ctx.globalCompositeOperation='lighter';E(0,-6,8,7,'rgba(60,140,255,.45)',0);ctx.globalCompositeOperation='source-over'}E(0,-1,7,1.6,tb?'#a8f0ff':'#ffd27a',0)}
  rr(-12.6,-.6,25.2,3.6,1.4,lv>=3?NIVEL_COR[lv][1]:'#8a5a3a',1.1);if(lv>=5)star(0,-20.4,5,tb?'#8ff6ff':'#ffd75e');ctx.restore();
  // pináculo no alto da cúpula
  if(lv>=5){cyl(tc[0]-3,tc[1]-dh+1,3,1.5,4,NIVEL_COR[lv][1],NIVEL_COR[lv][0],1.1);bolaP(tc[0]-3,tc[1]-dh-6,3.4,3.4,NIVEL_COR[lv][0],1.1)}
  onFace(FA,FB,L=>placaNivel(L*(rv?.72:.28)*2>L?L*1.44:L*.56,-6.4,lv));
  if(o.c&&st!=='estragado')dish(o.c.r,mx,my-6,.42);
  if(hot){const k=(T*.6)%1;ctx.fillStyle=tb?'rgba(150,235,255,.55)':'rgba(200,200,200,.6)';[0,.5].forEach(f=>{const q=(k+f)%1;ctx.beginPath();ctx.arc(ch[0]+wind(0)*q*6,ch[1]-cA-q*24,3+q*4,0,7);ctx.fill()})}}
 else{[[.13,.13],[.79,.13],[.13,.79],[.79,.79]].forEach(([a,b2])=>box(x+a,y+b2,x+a+.08,y+b2+.08,0,4,'#4a4a55','#3a3a44','#2b2b33',1));
  const H=32,pl=tb?['#2a3042','#3a4258','#252b3c']:['#5b6472','#f3f6f9','#c4cdd6'],b=box(x+.09,y+.09,x+.91,y+.91,3,H-3,pl[0],pl[1],pl[2]),FA=rv?b.C:b.D,FB=rv?b.B:b.C,KA=rv?b.D:b.C,KB=rv?b.C:b.B,fc=rv?pl[2]:pl[1],kc=rv?pl[1]:pl[2];
  onFace(FA,FB,L=>{faceG(L,H,3,[shade(fc,.1),fc,shade(fc,-.14)]);rr(1.6,-H+1.8,L-3.2,6.4,2,'#2b2d36',1);rr(L*.34,-H+2.8,L*.32,4.4,1.2,'#0d1b14',.7);ctx.fillStyle=tb?'#6ff0ff':'#52ffa8';ctx.font='700 4px sans-serif';ctx.textAlign='center';ctx.fillText(hot?fmt((o.c.d-(now()-o.c.t0))/1000):'0:00',L*.5,-H+6.4);
   [.17,.83].forEach((f,i)=>{E(L*f,-H+5,2.3,2.3,'#e6ebf0',.9);const a=i+(hot?T*2:0);line([[L*f,-H+5],[L*f+Math.cos(a)*1.7,-H+5+Math.sin(a)*1.7]],O,.9)});
   rr(L*.08,-22,L*.84,17.4,3.6,tb?'#11151f':'#dfe5eb',1.2);rr(L*.16,-17.6,L*.68,11,2.8,hot?vgrad(-17.6,-6.6,tb?['#dffcff','#3a9cff','#122a6a']:['#ffe08a','#ff9434','#a83c10']):vgrad(-17.6,-6.6,['#66717f','#232831']),1.1);
   [-13.6,-9.8].forEach(h=>line([[L*.19,h],[L*.81,h]],'rgba(255,255,255,.35)',.8));if(hot)for(const f of [.34,.5,.66]){const u=1+pr*.5;E(L*f,-14.6,2*u,1.3*u,'#d98a3a',.6)}
   ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(L*.24,-17.2);ctx.lineTo(L*.36,-17.2);ctx.lineTo(L*.28,-7);ctx.lineTo(L*.18,-7);ctx.fill();
   const hc=lv>=2?NIVEL_COR[lv]:['#fff','#9aa4af'];line([[L*.16,-20],[L*.84,-20]],O,3.4);line([[L*.16,-20],[L*.84,-20]],hc[0],1.9)});
  onFace(KA,KB,L=>{faceG(L,H,3,[shade(kc,.1),kc,shade(kc,-.16)]);[.28,.42,.56,.7].forEach(f=>line([[L*f,-H+5],[L*f,-H+13]],'rgba(20,25,35,.45)',1.7));placaNivel(L,-10,lv)});
  friso(b,H,lv);
  if(o.c&&st!=='estragado'){const m=lerp(FA,FB,.5);ctx.save();ctx.globalAlpha=.9;dish(o.c.r,m[0],m[1]-11,.48);ctx.restore()}
  topQuad(x,y,.16,H,tb?'#0e1320':'#8b96a3',1);const tc=up(c,H);
  if(lv>=3)espaldar(x,y,rv,H,lv>=4?17:8,lv,tb?['#2a3042','#1b2030','#141826']:['#dfe6ec','#c9d2db','#a9b5c1']);
  // assadeira com pães em cima
  if(lv>=2){P([up(iso(x+.3,y+.34),H+1),up(iso(x+.84,y+.34),H+1),up(iso(x+.84,y+.8),H+1),up(iso(x+.3,y+.8),H+1)],tb?'#3a4258':'#b9c3cd',1.1);[[.42,.46],[.7,.46],[.42,.68],[.7,.68],[.56,.57]].slice(0,lv).forEach(([a,e])=>{const p=up(iso(x+a,y+e),H+3);bolaP(p[0],p[1],4.2,3,'#e09a44',1)})}
  if(hot){ctx.strokeStyle='rgba(255,170,90,.55)';ctx.lineWidth=1.6;[-8,0,8].forEach((d,i)=>{ctx.beginPath();for(let j=0;j<6;j++){const yy=tc[1]-4-j*4,xx=tc[0]+d+Math.sin(T*5+j+i)*2;j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()})}}
 if(st==='estragado'){const tc=up(c,bubY(o));ctx.fillStyle='rgba(70,70,70,.5)';for(let i=0;i<3;i++){const k=(T*.5+i/3)%1;ctx.beginPath();ctx.arc(tc[0]-6+i*6,tc[1]-k*24,3+k*4,0,7);ctx.fill()}}
 stBubble(o,[c[0],c[1]-bubY(o)],st,pr)}

function drawFridge(o,c){const{x,y,t}=o,lv=Math.min(6,o.lv||1),tb=lv>=6,fz=t==='geladeira2',rv=o.r===1,st=stoveState(o),pr=o.c?Math.min(1,(now()-o.c.t0)/o.c.d):0,cold=st==='cozinhando';
 [[.15,.15],[.77,.15],[.15,.77],[.77,.77]].forEach(([a,b2])=>box(x+a,y+b2,x+a+.08,y+b2+.08,0,4,'#9aa4af','#8a95a1','#6f7b88',1));
 const H=54,pl=tb?['#2a3042','#3a4258','#252b3c']:fz?['#eef2f6','#e2e9ef','#b3bec9']:['#e9fbf3','#bfeadb','#93d0ba'],b=box(x+.12,y+.12,x+.88,y+.88,3,H-3,pl[0],pl[1],pl[2]),FA=rv?b.C:b.D,FB=rv?b.B:b.C,KA=rv?b.D:b.C,KB=rv?b.C:b.B,fc=rv?pl[2]:pl[1],kc=rv?pl[1]:pl[2],hc=lv>=2?NIVEL_COR[lv]:['#fff','#9aa4af'];
 onFace(FA,FB,L=>{faceG(L,H,3,[shade(fc,.2),fc,shade(fc,-.12)]);
  rr(1.8,-H+2,L-3.6,15,3.4,shade(fc,.1),1.1);rr(1.8,-35.4,L-3.6,30.6,3.4,shade(fc,.06),1.1);
  if(lv>=5||fz){// porta de vidro com os doces dentro
   rr(L*.12,-32.6,L*.62,24.6,2.4,cold||lv>=5?vgrad(-32,-8,tb?['#c8fbff','#3a9cff','#1a2c66']:['#f4fdff','#bfe6fa','#8cc4e4']):vgrad(-32,-8,['#cfe9f6','#9cc6de']),1);[-24.4,-16.4].forEach(h=>line([[L*.14,h],[L*.72,h]],'rgba(255,255,255,.8)',1.2));
   [['pudim',.28,-26],['suco',.56,-25.4],['sorvete',.28,-17.6],['bolo',.57,-18],['acai',.29,-9.8],['milkshake',.57,-9.4]].forEach(([d,f,h])=>dish(d,L*f,h,.29));ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.moveTo(L*.2,-32);ctx.lineTo(L*.32,-32);ctx.lineTo(L*.2,-8.6);ctx.lineTo(L*.13,-8.6);ctx.lineTo(L*.13,-18);ctx.fill()}
  else{if(lv<3){heart(L*.3,-27,.55,'#ef7f9a');rr(L*.4,-24,9,10,1,'#fffaf3',.9);line([[L*.44,-20.6],[L*.62,-20.6]],'#e63946',.8);line([[L*.44,-17.6],[L*.58,-17.6]],'#4fb3ea',.8);E(L*.3,-13,2.6,2.6,'#ffd23f',.9)}
   else{rr(L*.2,-31,L*.42,14,2.4,'#34465a',1);rr(L*.27,-28.6,L*.28,3.4,1,'#9fe6ff',.6);line([[L*.41,-24.6],[L*.41,-21]],'#cfe9f6',1.4);rr(L*.25,-19.6,L*.32,1.8,.6,'#c4cdd6',.6);heart(L*.4,-11,.5,'#ef7f9a')}}
  if(fz||tb){rr(L*.14,-H+5,L*.46,8,2,'#0d1420',.8);ctx.fillStyle=tb?'#6ff0ff':'#9fe6ff';ctx.font='700 5px sans-serif';ctx.textAlign='center';ctx.fillText(tb?'-40°':'-18°',L*.37,-H+10.8)}else{star(L*.3,-H+9.6,3.6,'#fff')}
  [[-H+5,-H+14],[-32,-16]].forEach(([a,b2])=>{line([[L*.86,a],[L*.86,b2]],O,4.2);line([[L*.86,a],[L*.86,b2]],hc[0],2.3)})});
 onFace(KA,KB,L=>{faceG(L,H,3,[shade(kc,.12),kc,shade(kc,-.16)]);rr(L*.14,-H+6,L*.72,H-16,3,null,0);ctx.strokeStyle='rgba(40,60,60,.2)';ctx.lineWidth=1.1;ctx.stroke();if(tb)for(let i=0;i<4;i++){const k=(T*.8+i/4)%1;line([[L*.24,-10-k*34],[L*.76,-10-k*34]],`rgba(110,240,255,${.7*Math.sin(k*Math.PI)})`,1.4)}else star(L*.5,-H*.62,6,'rgba(255,255,255,.75)');placaNivel(L,-10,lv)});
 friso(b,H,lv);topQuad(x,y,.18,H,tb?'#0e1320':shade(pl[0],-.06),1.2);
 const tp=up(c,H);
 if(lv===4||lv===5){// caixote de frutas em cima
  box(x+.26,y+.26,x+.74,y+.74,H,6,'#6b4228','#c98d5c','#a5703e',1.2);[['#e8344a',-7,0],['#ffa22e',0,-3.4],['#7cc05a',7,0],['#ffa22e',-2,2.4],['#e8344a',4,2.6]].forEach(([k,a,b2])=>bolaP(tp[0]+a,tp[1]-7+b2,3.8,3.6,k,1));if(lv===5)star(tp[0],tp[1]-20+Math.sin(T*3)*.8,6,'#ffd75e')}
 if(tb){box(x+.3,y+.3,x+.7,y+.7,H,4,'#141826','#1b2030','#0e1320',1.2);const q=[tp[0],tp[1]-17+Math.sin(T*2)*1.6];ctx.save();ctx.globalCompositeOperation='lighter';E(q[0],q[1],12,12,`rgba(80,200,255,${.28*luzT()})`,0);ctx.restore();ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(T*.6);for(let i=0;i<3;i++){ctx.rotate(Math.PI/3);line([[-7.4,0],[7.4,0]],O,3.4);line([[-7.4,0],[7.4,0]],'#a8f6ff',1.9)}ctx.restore()}
 if(cold){for(let i=0;i<5;i++){const a=T*.8+i*1.256,r=18+Math.sin(T*2+i)*3;star(tp[0]+Math.cos(a)*r,tp[1]+8+Math.sin(a)*r*.45-Math.abs(Math.sin(T+i))*6,3.2,'#fff')}ctx.fillStyle='rgba(220,240,255,.45)';const k=(T*.5)%1;ctx.beginPath();ctx.ellipse(c[0],c[1]-4-k*6,22+k*6,6,0,0,7);ctx.fill()}
 stBubble(o,[c[0],c[1]-bubY(o)],st,pr)}
// figura do aparelho no nível certo, para as telas de melhoria
const APAR_FOTO={};
function aparelhoImg(t,lv){const k=t+lv;return APAR_FOTO[k]??=(()=>{const s=DEF[t].h>50?.58:.72;return`<img src="${canvasIcon(g=>{g.translate(28,56-32*s);g.scale(s,s);drawObj({t,x:0,y:0,lv})})}" alt="">`})()}
