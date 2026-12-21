function drawPot(o,tc,st,pr){const hot=st==='cozinhando',rot=st==='estragado',jig=hot?Math.sin(T*(pr>.8?30:16))*(pr>.8?1.4:.6):0,px=tc[0],py=tc[1]-1;
 const mc=rot?['#b5c294','#6f7d4f']:['#eef1f4','#8f9aa6'],g=hgrad(px-13,px+13,[mc[1],mc[0],'#ffffff',mc[0],mc[1]]);
 E(px-14,py-9,3.4,2.2,mc[1],1.2);E(px+14,py-9,3.4,2.2,mc[1],1.2);cyl(px,py,12,6,13,g,mc[0]);E(px,py-13,9.6,4.8,rot?'#55603a':'#3b3f46',0);
 if(st==='pronto'){E(px,py-13.5,9.6,4.8,REC[o.c.r].col,1);E(px-3,py-15,3,1.3,'rgba(255,255,255,.45)',0);for(let i=0;i<3;i++){const k=(T*1.5+i/3)%1;E(px-5+i*5,py-15-k*4,1.6*(1-k)+.4,1.4*(1-k)+.3,'rgba(255,255,255,.85)',0)}steam(px,py-17,.9,px*.01)}
 else{const lift=hot&&pr>.8?Math.abs(Math.sin(T*30))*2.2:0,ly=py-14+jig-lift;E(px,ly,12.6,6.3,vgrad(ly-6,ly+6,['#ffffff',mc[0],mc[1]]),1.3);E(px-4,ly-2,4,1.4,'rgba(255,255,255,.7)',0);rr(px-3,ly-5,6,3.4,1.5,O,0);E(px,ly-5,3,1.4,'#6b4a33',0);
  if(hot){const k=(T*.7)%1;ctx.fillStyle='rgba(255,255,255,.8)';[0,.33,.66].forEach(f=>{const q=(k+f)%1;ctx.beginPath();ctx.arc(px+Math.sin(q*6+f*9)*5+wind(0)*q*4,ly-6-q*28,3+q*4,0,7);ctx.fill()})}}
 if(rot){ctx.strokeStyle='rgba(110,150,60,.8)';ctx.lineWidth=2;[-5,0,5].forEach((d,i)=>{ctx.beginPath();for(let j=0;j<6;j++){const yy=py-18-j*3,xx=px+d+Math.sin(T*4+j+i)*2;j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()});
  for(let i=0;i<2;i++){const a=T*5+i*Math.PI,fx2=px+Math.cos(a)*14,fy=py-26+Math.sin(a*1.3)*6;E(fx2,fy,1.8,1.8,'#222',0);E(fx2-1.5,fy-2,1.6,1,'rgba(255,255,255,.8)',0);E(fx2+1.5,fy-2,1.6,1,'rgba(255,255,255,.8)',0)}}}
function drawStove(o,c){const{x,y,t}=o,ind=t==='fogao2',rt=t==='fogao3',rv=o.r===1,st=stoveState(o),pr=o.c?Math.min(1,(now()-o.c.t0)/o.c.d):0,hot=st==='cozinhando',H=26;
 const pl=rt?['#f4f6f8','#ffadcb','#f084b2','#fbfbf8','#e05593']:ind?['#4a505c','#e3e8ed','#b4bdc7','#c9d1d9','#8d99a6']:['#fbf5ea','#f7e9d2','#e2cdaa','#fbfbf8','#e63946'];
 [[.15,.15],[.79,.15],[.15,.79],[.79,.79]].forEach(([a,b2])=>box(x+a,y+b2,x+a+.06,y+b2+.06,0,3,'#3a3a44','#3a3a44','#2b2b33',1));
 const b=box(x+.1,y+.1,x+.9,y+.9,3,H-3,pl[0],pl[1],pl[2]);const FA=rv?b.C:b.D,FB=rv?b.B:b.C,KA=rv?b.D:b.C,KB=rv?b.C:b.B;
 onFace(FA,FB,L=>{P([[0,-H+2],[L,-H+2],[L,-H+5],[0,-H+5]],pl[4],0);const d0=L*.13,dw=L*.74;rr(d0,-19.5,dw,14,3,pl[3],1.3);
  rr(d0+3,-17,dw-6,9,2,hot?vgrad(-17,-8,['#ffd27a','#ff8c2a','#c2410c']):vgrad(-17,-8,['#677180','#2b2f38']),1);
  if(hot){ctx.strokeStyle=`rgba(255,80,40,${.6+Math.sin(T*9)*.3})`;ctx.lineWidth=1.4;ctx.beginPath();for(let i=0;i<=8;i++){const xx=d0+5+(dw-10)*i/8;ctx.lineTo(xx,-15.5+(i%2)*1.6)}ctx.stroke()}
  ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(d0+6,-16.5);ctx.lineTo(d0+11,-16.5);ctx.lineTo(d0+8,-8.5);ctx.lineTo(d0+4.5,-8.5);ctx.fill();
  line([[d0+4,-21.5],[d0+dw-4,-21.5]],O,3.6);line([[d0+4,-21.5],[d0+dw-4,-21.5]],'#eef1f4',2);
  if(ind)[.2,.35,.5,.65,.8].forEach(f=>line([[L*f-2,-3],[L*f+2,-3]],'#8d99a6',1.2))});
 onFace(KA,KB,L=>{[.28,.52,.76].forEach((f,i)=>{const kx=L*f,ky=-15;E(kx,ky+1,3.2,3.2,'rgba(0,0,0,.18)',0);E(kx,ky,3.1,3.1,'#fbfbf8',1.1);const a=i*1.3+(hot?T*2.2:0);line([[kx,ky],[kx+Math.cos(a)*2.3,ky+Math.sin(a)*2.3]],O,1.1)});E(L*.9,-21,1.7,1.7,hot?'#ff4d4d':'#7a7a84',.8);if(hot)E(L*.9,-21,4,4,'rgba(255,80,80,.25)',0)});
 topQuad(x,y,.17,H,ind?'#23252b':'#33343c');const tc=up(c,H);
 E(tc[0],tc[1],17,8.5,'#17171c',1.4);E(tc[0],tc[1],12.5,6.2,hot?'#5a3a2a':'#4d4d57',1);E(tc[0],tc[1],5,2.5,'#26262c',0);
 if(hot){ctx.fillStyle='rgba(255,140,60,.25)';ctx.beginPath();ctx.ellipse(tc[0],tc[1],19,9.5,0,0,7);ctx.fill()}
 const fl=i=>{const a=i/12*Math.PI*2;flameAt(tc[0]+Math.cos(a)*13.5,tc[1]+Math.sin(a)*6.8,4.5+Math.abs(Math.sin(T*14+i*1.9))*4.5)};
 if(hot)for(let i=0;i<12;i++)if(Math.sin(i/12*Math.PI*2)<0)fl(i);
 [[1,.5],[-1,.5]].forEach(([a,b2])=>{line([[tc[0]-a*16,tc[1]-b2*16],[tc[0]+a*16,tc[1]+b2*16]],O,3.6);line([[tc[0]-a*16,tc[1]-b2*16],[tc[0]+a*16,tc[1]+b2*16]],'#9aa1ab',2)});
 if(st!=='vazio')drawPot(o,tc,st,pr);
 if(hot)for(let i=0;i<12;i++)if(Math.sin(i/12*Math.PI*2)>=0)fl(i);
 stBubble(o,tc,st,pr)}
function stBubble(o,tc,st,pr){if(st==='vazio')return;ctx.save();ctx.translate(tc[0],tc[1]-44);ctx.scale(.78,.78);
 if(st==='cozinhando'){const pu=1+Math.sin(T*4)*.05;ctx.scale(pu,pu);E(0,0,16,16,'#fff',2);ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,13,-Math.PI/2,-Math.PI/2+pr*Math.PI*2);ctx.closePath();ctx.fillStyle=STATION[o.t]==='gelo'?'#bde0fe':'#ffd59a';ctx.fill();dish(o.c.r,0,4,.62);P([[-4,15],[4,15],[0,20]],'#fff',0)}
 else if(st==='pronto'){const bo=-Math.abs(Math.sin(T*4))*6;ctx.fillStyle='rgba(255,240,150,.35)';ctx.beginPath();ctx.arc(0,bo,25+Math.sin(T*6)*2,0,7);ctx.fill();E(0,bo,18,18,'#7ed08a',2);dish(o.c.r,0,bo+4,.88);for(let i=0;i<3;i++){const a=T*2+i*2.09;star(Math.cos(a)*24,bo+Math.sin(a)*13,4+Math.sin(T*8+i)*1.5,'#ffe66d')}}
 else{E(0,0,15,15,'#e0e0e0',2);ctx.strokeStyle='#c0392b';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-6,-6);ctx.lineTo(6,6);ctx.moveTo(6,-6);ctx.lineTo(-6,6);ctx.stroke()}ctx.restore()}
function drawOven(o,c){const{x,y,t}=o,lw=t==='forno2',rv=o.r===1,st=stoveState(o),pr=o.c?Math.min(1,(now()-o.c.t0)/o.c.d):0,hot=st==='cozinhando';
 if(lw){const bh=14,b=box(x+.08,y+.08,x+.92,y+.92,0,bh,'#c9a27a','#b5651d','#8b4513');const FA=rv?b.C:b.D,FB=rv?b.B:b.C,KA=rv?b.D:b.C,KB=rv?b.C:b.B;
  [[FA,FB],[KA,KB]].forEach(([p,q],k)=>onFace(p,q,L=>{ctx.strokeStyle=k?'rgba(70,30,10,.45)':'rgba(90,40,15,.45)';ctx.lineWidth=1;for(let h=4.7,r=0;h<bh;h+=4.7,r++){ctx.beginPath();ctx.moveTo(0,-h);ctx.lineTo(L,-h);ctx.stroke();for(let u=(r%2)*7;u<L;u+=14){ctx.beginPath();ctx.moveTo(u,-h);ctx.lineTo(u,-h+4.7);ctx.stroke()}}}));
  if(!rv){onFace(KA,KB,L=>{for(let i=0;i<3;i++)rr(L*.25+i*7,-bh+2,6,10,2,'#8b5a3c',1)})}else{onFace(FA,FB,()=>{})}
  const tc=up(c,bh),rx=27,ry=13.5,dh=31;
  const dg=ctx.createRadialGradient(tc[0]-9,tc[1]-dh*.75,3,tc[0],tc[1]-8,40);dg.addColorStop(0,'#f2a27e');dg.addColorStop(.55,'#d9744f');dg.addColorStop(1,'#9c4a2c');
  ctx.beginPath();ctx.ellipse(tc[0],tc[1],rx,dh,0,Math.PI,Math.PI*2);ctx.ellipse(tc[0],tc[1],rx,ry,0,0,Math.PI);ctx.closePath();ctx.fillStyle=dg;ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.8;ctx.stroke();
  ctx.save();ctx.clip();ctx.strokeStyle='rgba(110,45,20,.35)';ctx.lineWidth=1;[.28,.52,.74].forEach(k=>{const f=Math.sqrt(1-k*k);ctx.beginPath();ctx.ellipse(tc[0],tc[1]-k*dh,rx*f,ry*f,0,0,Math.PI);ctx.stroke()});ctx.restore();
  E(tc[0]-9,tc[1]-dh*.7,6,3.4,'rgba(255,255,255,.3)',0);
  const ch=[tc[0]+(rv?-9:9),tc[1]-dh*.72];cyl(ch[0],ch[1]+4,4.5,2.3,13,hgrad(ch[0]-5,ch[0]+5,['#c8694a','#e08a64','#8b3f24']),'#3a2a20',1.4);
  const th=rv?Math.PI/4:Math.PI*3/4,mx=tc[0]+Math.cos(th)*rx*.93,my=tc[1]+Math.sin(th)*ry*.93;
  ctx.save();ctx.translate(mx,my);ctx.transform(1,rv?-.45:.45,0,1,0,0);
  ctx.beginPath();ctx.moveTo(-9,0);ctx.lineTo(-9,-7);ctx.arc(0,-7,9,Math.PI,0);ctx.lineTo(9,0);ctx.closePath();ctx.fillStyle=hot?vgrad(-16,0,['#ffb347','#7a2a0a']):st==='pronto'?vgrad(-16,0,['#a8461c','#3a1a0a']):'#2b1d16';ctx.fill();ctx.strokeStyle='#f1c4a6';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle=O;ctx.lineWidth=1.2;ctx.stroke();
  if(hot||st==='pronto'){const n=hot?4:2;for(let i=0;i<n;i++)fireAt(-6+i*12/(n-1||1),-1,(hot?6:3)+Math.abs(Math.sin(T*12+i*2))*(hot?6:2),2.6);E(0,-1,7,1.6,'#ffd27a',0)}
  rr(-8,-1,16,2.6,1,'#5a3a2a',0);ctx.restore();
  if(o.c&&st!=='estragado')dish(o.c.r,mx,my-6,.42);
  if(hot){const k=(T*.6)%1;ctx.fillStyle='rgba(200,200,200,.6)';[0,.5].forEach(f=>{const q=(k+f)%1;ctx.beginPath();ctx.arc(ch[0]+wind(0)*q*6,ch[1]-12-q*24,3+q*4,0,7);ctx.fill()})}}
 else{[[.14,.14],[.8,.14],[.14,.8],[.8,.8]].forEach(([a,b2])=>box(x+a,y+b2,x+a+.06,y+b2+.06,0,3,'#3a3a44','#3a3a44','#2b2b33',1));
  const H=32,b=box(x+.1,y+.1,x+.9,y+.9,3,H-3,'#41434d','#eceff2','#c3cad2');const FA=rv?b.C:b.D,FB=rv?b.B:b.C,KA=rv?b.D:b.C,KB=rv?b.C:b.B;
  onFace(FA,FB,L=>{P([[0,-H],[L,-H],[L,-H+7],[0,-H+7]],'#2b2d33',0);rr(L*.38,-H+1.6,L*.24,4,1,'#0d1b14',.8);if(hot){ctx.fillStyle='#52ffa8';ctx.font='700 4px sans-serif';ctx.textAlign='center';ctx.fillText(fmt((o.c.d-(now()-o.c.t0))/1000),L*.5,-H+4.8)}
   [.16,.84].forEach(f=>{E(L*f,-H+3.6,2.3,2.3,'#d5dbe1',.9)});
   line([[L*.14,-H+9.5],[L*.86,-H+9.5]],O,3.6);line([[L*.14,-H+9.5],[L*.86,-H+9.5]],'#eef1f4',2);
   rr(L*.08,-21,L*.84,17,3,'#d5dbe1',1.3);rr(L*.15,-18.5,L*.7,12,2,hot?vgrad(-18.5,-6.5,['#ffcf70','#ff7b2e','#9a3412']):vgrad(-18.5,-6.5,['#5a6270','#22262e']),1.1);
   if(hot){ctx.strokeStyle=`rgba(255,70,30,${.7+Math.sin(T*8)*.3})`;ctx.lineWidth=1.3;ctx.beginPath();for(let i=0;i<=10;i++)ctx.lineTo(L*.18+L*.64*i/10,-16.5+(i%2)*1.4);ctx.stroke()}
   ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.moveTo(L*.2,-18);ctx.lineTo(L*.28,-18);ctx.lineTo(L*.22,-7);ctx.lineTo(L*.16,-7);ctx.fill()});
  onFace(KA,KB,L=>{[.3,.45,.6,.75].forEach(f=>line([[L*f,-H+8],[L*f,-H+18]],'rgba(74,51,32,.35)',1.4))});
  if(o.c&&st!=='estragado'){const m=lerp(FA,FB,.5);ctx.save();ctx.globalAlpha=.9;dish(o.c.r,m[0],m[1]-11,.48);ctx.restore()}
  topQuad(x,y,.2,H,null,1);
  if(hot){const tc=up(c,H);ctx.strokeStyle='rgba(255,170,90,.55)';ctx.lineWidth=1.6;[-8,0,8].forEach((d,i)=>{ctx.beginPath();for(let j=0;j<6;j++){const yy=tc[1]-4-j*4,xx=tc[0]+d+Math.sin(T*5+j+i)*2;j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()})}}
 if(st==='estragado'){const tc=up(c,bubY(o));ctx.fillStyle='rgba(70,70,70,.5)';for(let i=0;i<3;i++){const k=(T*.5+i/3)%1;ctx.beginPath();ctx.arc(tc[0]-6+i*6,tc[1]-k*24,3+k*4,0,7);ctx.fill()}}
 stBubble(o,[c[0],c[1]-bubY(o)],st,pr)}
function drawFridge(o,c){const{x,y,t}=o,fz=t==='geladeira2',rv=o.r===1,st=stoveState(o),pr=o.c?Math.min(1,(now()-o.c.t0)/o.c.d):0,cold=st==='cozinhando';
 [[.17,.17],[.77,.17],[.17,.77],[.77,.77]].forEach(([a,b2])=>box(x+a,y+b2,x+a+.06,y+b2+.06,0,3,'#9aa4af','#9aa4af','#7c8794',1));
 const H=54,b=box(x+.13,y+.13,x+.87,y+.87,3,H-3,fz?'#e3e8ed':'#f4fcf8',fz?'#d5dbe1':'#d3f2e5',fz?'#aab4bf':'#a8dcc8');const FA=rv?b.C:b.D,FB=rv?b.B:b.C;
 onFace(FA,FB,L=>{ctx.fillStyle=hgrad(0,L,['rgba(255,255,255,.45)','rgba(255,255,255,0)','rgba(255,255,255,.18)','rgba(255,255,255,0)']);ctx.fillRect(1,-H+1,L-2,H-4);
  line([[0,-36],[L,-36]],O,1.5);
  [[-50,-40],[-31,-12]].forEach(([a,b2])=>{line([[L*.86,a],[L*.86,b2]],O,4);line([[L*.86,a],[L*.86,b2]],'#e9ecef',2.2)});
  if(fz){rr(L*.1,-32,L*.66,24,2,'rgba(190,230,255,.75)',1.2);[-24,-16].forEach(h=>line([[L*.12,h],[L*.74,h]],'rgba(120,160,190,.7)',1));[['#ffafcc',.22,-26],['#ff9f1c',.4,-26],['#fff',.58,-18],['#6a2c70',.3,-18]].forEach(([cl,f,h])=>rr(L*f,h-3,L*.1,4,1,cl,.8));ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.moveTo(L*.14,-31);ctx.lineTo(L*.22,-31);ctx.lineTo(L*.16,-9);ctx.lineTo(L*.1,-9);ctx.fill();
   rr(L*.12,-50,L*.4,7,2,'#2b2d33',0);ctx.fillStyle='#7fdbff';ctx.font='700 5px sans-serif';ctx.textAlign='left';ctx.fillText('-18°',L*.16,-45)}
  else{heart(L*.3,-45,.5,'#ff8fc0');E(L*.5,-20,3,3,'#ffd23f',1);rr(L*.22,-27,8,10,1,'#fff',1);line([[L*.24,-24],[L*.22+6,-24]],'#e63946',.8);line([[L*.24,-21],[L*.22+6,-21]],'#4fb3ea',.8)}});
 topQuad(x,y,.17,H,null,1.2);
 if(cold){const tc=up(c,H);for(let i=0;i<5;i++){const a=T*.8+i*1.256,r=18+Math.sin(T*2+i)*3;star(tc[0]+Math.cos(a)*r,tc[1]+8+Math.sin(a)*r*.45-Math.abs(Math.sin(T+i))*6,3.2,'#fff')}ctx.fillStyle='rgba(220,240,255,.45)';const k=(T*.5)%1;ctx.beginPath();ctx.ellipse(c[0],c[1]-4-k*6,22+k*6,6,0,0,7);ctx.fill()}
 stBubble(o,[c[0],c[1]-bubY(o)],st,pr)}
