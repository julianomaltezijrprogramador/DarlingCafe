function drawSky(){const n=LIT.n,du=LIT.dusk,wd=WXD;const g=ctx.createLinearGradient(0,0,0,H);
 g.addColorStop(0,mixC(mixH('#6cc4f0','#8a96a3',wd*.7),'#0b1a4a',n));g.addColorStop(.35,mixC(mixH(mixH('#c8ecfb','#ffb38a',du*.85),'#b7c0c8',wd*.6),'#2a3a7a',n));g.addColorStop(.351,ENV().g);g.addColorStop(1,ENV().g2);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 if(n>.05){ctx.globalAlpha=n*(1-wd*.8);for(const st of SCN.stars){const tw=.5+.5*Math.sin(T*2+st.p);star(st.x*W,st.y*H*.33,1.4+tw*1.8,'#fff')}ctx.globalAlpha=1}
 const dt2=Math.max(0,Math.min(1,(LIT.h-6)/13)),sx=40+(W-80)*dt2,sy=40+(1-Math.sin(Math.PI*dt2))*50;
 if(n<1&&wd<.95){ctx.save();ctx.globalAlpha=(1-n)*(1-wd*.8);ctx.translate(sx,sy);ctx.rotate(T*.15);ctx.fillStyle=du>.3?'rgba(255,170,90,.45)':'rgba(255,240,150,.45)';for(let i=0;i<10;i++){ctx.rotate(Math.PI/5);ctx.beginPath();ctx.moveTo(0,-30);ctx.lineTo(7,-52);ctx.lineTo(-7,-52);ctx.closePath();ctx.fill()}ctx.restore();ctx.save();ctx.globalAlpha=(1-n)*(1-wd*.8);E(sx,sy,24,24,du>.3?'#ffb347':'#ffd23f',2.4);E(sx-7,sy-7,6,4,'rgba(255,255,255,.5)',0);ctx.restore()}
 if(n>0){const mx=W-60,my=52;ctx.save();ctx.globalAlpha=n;const gg=ctx.createRadialGradient(mx,my,10,mx,my,60);gg.addColorStop(0,'rgba(255,250,220,.35)');gg.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(mx,my,60,0,7);ctx.fill();E(mx,my,18,18,'#fff6d6',2);E(mx-5,my-4,4,3,'#ece2c0',0);E(mx+6,my+5,3,2.4,'#ece2c0',0);E(mx+2,my-8,2,1.6,'#ece2c0',0);ctx.restore()}
 const cc=mixC(mixH('#ffffff','#9aa3ad',wd),'#3a4a7a',n*.7);
 for(const c of SCN.clouds){const x=c.x*(W+200)-100,y=c.y*H;[[0,0,22],[20,-8,18],[38,0,20],[18,6,18]].forEach(([a,b,r])=>E(x+a*c.s,y+b*c.s,r*c.s*(1+wd*.3),r*.8*c.s*(1+wd*.3),cc,0))}
 if(n<.6)for(const b of SCN.birds){const f=Math.sin(T*14+b.ph)*5;ctx.strokeStyle=O;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(b.x-7,b.y-f);ctx.quadraticCurveTo(b.x-3,b.y-3,b.x,b.y);ctx.quadraticCurveTo(b.x+3,b.y-3,b.x+7,b.y-f);ctx.stroke()}}
function nightFx(){const n=LIT.n,du=LIT.dusk,dk=n*.42+WXD*.1,dkIn=n*.08;
 // por dentro o café fica bem iluminado; só a área de fora escurece
 const b=B(),cafe=()=>{const q=[iso(b,F+.1),up(iso(b,F+.1),WH+10),up(iso(b,b),WH+10),up(iso(F+.1,b),WH+10),iso(F+.1,b),iso(F+.1,F+.1)];ctx.moveTo(q[0][0],q[0][1]);for(let i=1;i<q.length;i++)ctx.lineTo(q[i][0],q[i][1]);ctx.closePath()};
 const big=()=>{const a=toWorld(-50,-50),c=toWorld(W+50,H+50);ctx.rect(a[0],a[1],c[0]-a[0],c[1]-a[1])};
 // embaixo do poste do delivery a noite clareia aos poucos, sem recorte duro
 const sombra=(r,g,b2,al)=>{ctx.save();ctx.beginPath();big();cafe();ctx.clip('evenodd');ctx.fillStyle=`rgba(${r},${g},${b2},${al})`;ctx.beginPath();big();
  if(!dlvOwn()){ctx.fill();ctx.restore();return}
  const p=iso(MOTO.x+.5,MOTO.y+.4),y=p[1]-26,R=118;
  const gr=ctx.createRadialGradient(p[0],y,30,p[0],y,R);gr.addColorStop(0,`rgba(${r},${g},${b2},${al*.12})`);gr.addColorStop(.45,`rgba(${r},${g},${b2},${al*.42})`);gr.addColorStop(1,`rgba(${r},${g},${b2},${al})`);ctx.fillStyle=gr;ctx.fill();ctx.restore()};
 if(dk>.005){sombra(16,22,64,dk);if(dkIn>.005){ctx.beginPath();cafe();ctx.fillStyle=`rgba(30,30,70,${dkIn})`;ctx.fill()}}
 if(du>.01){sombra(255,120,60,.1*du);ctx.beginPath();cafe();ctx.fillStyle=`rgba(255,150,80,${.04*du})`;ctx.fill()}
 if(dk>.03){WB=B();if(n>.05){const q=up(iso(WB,WB),WH+28),g=ctx.createRadialGradient(q[0],q[1],8,q[0],q[1],96);g.addColorStop(0,`rgba(255,214,130,${.42*n})`);g.addColorStop(1,'rgba(255,214,130,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(q[0],q[1],96,46,0,0,7);ctx.fill()}placaCafe()}
 if(n<.05||LEVE)return;ctx.save();ctx.globalCompositeOperation='lighter';
 const glow=(x,y,r,col,a,sy=1)=>{ctx.save();ctx.translate(x,y);ctx.scale(1,sy);const g=ctx.createRadialGradient(0,0,1,0,0,r);g.addColorStop(0,`rgba(${col},${a*n})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore()};
 const m=(b+F)/2,cm=iso(m,m);glow(cm[0],cm[1],N()*HW*.95,'255,185,105',.1,.5);
 const lp=iso(F+1.25,.2);if(dlvOwn()){const mp=motoPoste();glow(mp[0]-11,mp[1]-84,42,'255,220,140',.36);glow(mp[0]-14,mp[1]+22,84,'255,210,130',.16,.5)}glow(lp[0],lp[1]-64,60,'255,220,140',.6);glow(lp[0],lp[1],55,'255,210,130',.4,.5);
 for(let u=1.2;u<N()-1.6;u+=3.4){const q=WP('L',u+1.4+.7,40);glow(q[0],q[1],42,'255,200,120',.3)}for(let u=4.4;u<N()-1.4;u+=3.4){const q=WP('R',u+.7,40);glow(q[0],q[1],42,'255,200,120',.3)}
 for(const o of S.objs){const c=iso(o.x+.5,o.y+.5);if(o.t==='luminaria'){glow(c[0],c[1]-46,70,'255,210,120',.32);glow(c[0],c[1],50,'255,200,110',.22,.5)}else if(o.t==='arvorenatal'||o.t==='arvoreluz')glow(c[0],c[1]-36,62,'255,150,200',.4);else if(o.t==='jukebox'||o.t==='globo'||o.t==='mesa9')glow(c[0],c[1]-30,52,'210,120,255',.32);else if(isStove(o)&&stoveState(o)==='cozinhando')glow(c[0],c[1]-20,42,'255,140,60',.38);else if(o.t==='mesa8'||o.t==='mesa10')glow(c[0],c[1]-34,30,'255,200,120',.5);else if(o.t==='aquario')glow(c[0],c[1]-30,36,'120,200,255',.35)}
 ctx.restore()}
