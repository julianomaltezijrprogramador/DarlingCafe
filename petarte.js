// Desenho dos pets: de frente, cabeção, olhos brilhando. Medida base: pés em y=0 e cerca de 46 de altura
(()=>{
 const L='#4b2e22';
 const bola=(x,y,r,c,k=.2)=>{const g=ctx.createRadialGradient(x-r*.35,y-r*.45,r*.1,x,y,r*1.25);g.addColorStop(0,shade(c,k));g.addColorStop(.55,c);g.addColorStop(1,shade(c,-.2));return g};
 const el=(x,y,rx,ry,f,w=1.3,r=0)=>{ctx.beginPath();ctx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),r,0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(w){ctx.strokeStyle=L;ctx.lineWidth=w;ctx.stroke()}};
 // forma suave: pontos ligados por curvas
 const forma=(p,f,w=1.3)=>{ctx.beginPath();const n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let s=m(p[n-1],p[0]);ctx.moveTo(s[0],s[1]);for(let i=0;i<n;i++){const e=m(p[i],p[(i+1)%n]);ctx.quadraticCurveTo(p[i][0],p[i][1],e[0],e[1])}ctx.closePath();if(f){ctx.fillStyle=f;ctx.fill()}if(w){ctx.strokeStyle=L;ctx.lineWidth=w;ctx.lineJoin='round';ctx.stroke()}};
 const traco=(p,c,w)=>{ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);if(p.length===3)ctx.quadraticCurveTo(p[1][0],p[1][1],p[2][0],p[2][1]);else for(const q of p.slice(1))ctx.lineTo(q[0],q[1]);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.stroke()};
 // cabeça larga nas bochechas
 const cabeca=(x,y,a,b,f,q=1.08)=>forma([[x,y-b*1.13],[x+a*.7,y-b*1.09],[x+a*1.12,y-b*.55],[x+a*1.17*q,y+b*.38],[x+a*.8*q,y+b*1.06],[x,y+b*1.1],[x-a*.8*q,y+b*1.06],[x-a*1.17*q,y+b*.38],[x-a*1.12,y-b*.55],[x-a*.7,y-b*1.09]],f);
 function olhos(x,y,d,o,cor='#6b3d22',r=1){
  for(const s of [-1,1]){const ex=x+s*d;
   if(o.feliz){traco([[ex-2.6*r,y+.8],[ex,y-2.8*r],[ex+2.6*r,y+.8]],L,1.7);continue}
   if(o.dorme||o.pisca){traco([[ex-2.5*r,y],[ex,y+2*r],[ex+2.5*r,y]],L,1.6);continue}
   const g=ctx.createLinearGradient(0,y-3.6*r,0,y+3.6*r);g.addColorStop(0,'#1d100b');g.addColorStop(.55,'#2c1810');g.addColorStop(1,cor);
   el(ex,y,2.8*r,3.6*r,g,0);el(ex-.9*r,y-1.4*r,1.15*r,1.35*r,'#fff',0);el(ex+1*r,y+1.5*r,.65*r,.7*r,'rgba(255,255,255,.85)',0)}
 }
 const blush=(x,y,d)=>{for(const s of [-1,1])el(x+s*d,y,2.7,1.6,'rgba(255,120,140,.42)',0)};
 const focinho=(x,y,o,c='#f0788c')=>{forma([[x-2,y-1.1],[x+2,y-1.1],[x+.2,y+1.6],[x-.2,y+1.6]],c,.8);el(x-.6,y-.5,.6,.35,'rgba(255,255,255,.75)',0);
  if(o.come||o.feliz){forma([[x-2.7,y+2],[x+2.7,y+2],[x+1.6,y+5.6],[x-1.6,y+5.6]],'#8c2f3a',.9);el(x,y+4.4,1.4,1,'#ff9aa8',0)}else{traco([[x-2.8,y+2.2],[x-1.4,y+3.7],[x,y+1.9]],L,1.1);traco([[x,y+1.9],[x+1.4,y+3.7],[x+2.8,y+2.2]],L,1.1)}};
 const luz=(x,y,a,b)=>el(x,y,a,b,'rgba(255,255,255,.28)',0,-.35);
 const pes=(d,o,c,rx=4,ry=2.7)=>{const s=o.anda?Math.sin(o.t*11):0;el(-d,-2+Math.min(0,s*2.4),rx,ry,c,1.2);el(d,-2+Math.min(0,-s*2.4),rx,ry,c,1.2)};
 const maos=(d,y,o,c,rx=2.7,ry=4)=>{const s=o.anda?Math.sin(o.t*11)*1.3:0;el(-d,y+s,rx,ry,c,1.2,.22);el(d,y-s,rx,ry,c,1.2,-.22)};
 const bigode=(x,y)=>{for(const s of [-1,1]){traco([[x+s*9,y],[x+s*15.5,y-1.2]],'rgba(75,46,34,.55)',.7);traco([[x+s*9,y+1.9],[x+s*15,y+2.5]],'rgba(75,46,34,.55)',.7)}};
 const rabo=(x,y,a,fn)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);fn();ctx.restore()};
 const orelha=(s,p,q,c,i,mx=0)=>{const v=l=>l.map(([a,b])=>[s*a,b]);forma(v(p),c);forma(v(q),i,0)};

 // cy: centro da cabeça; a/b: tamanho da cabeça; olho: altura e distância dos olhos; pesc: altura do pescoço
 const M={
  gato:{cy:-28,a:13,b:11.5,oy:-27,od:6.2,pesc:-16.4,des(o){const c='#a3a9b3',e='#7c8390',w='#fffaf3';
   rabo(8,-6,Math.sin(o.t*2.6)*.2,()=>{ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(12,1,14,-9,9,-18);ctx.lineCap='round';ctx.strokeStyle=L;ctx.lineWidth=7;ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=4.6;ctx.stroke();traco([[10.6,-14],[9,-18]],w,4.4);traco([[8.6,-3.4],[11.4,-1.4]],e,1.6);traco([[10,-7],[13.6,-6.4]],e,1.6)});
   el(0,-9.5,9.6,9.6,bola(0,-9.5,10,c));el(0,-8,5.6,7,w,0);pes(5.2,o,w);maos(4,-7,o,w,2.5,4);
   for(const s of [-1,1])orelha(s,[[3.4,-36],[8,-49],[12.6,-47],[14.4,-31]],[[6.6,-37],[9.4,-44.5],[11.4,-43],[12.2,-34]],c,'#ffb9c4');
   cabeca(0,-28,13,11.5,bola(0,-28,15,c));el(0,-22.4,6.6,4.8,w,0);[-3.6,0,3.6].forEach((x,i)=>traco([[x,-38.6],[x*.8,i===1?-33.6:-35]],e,1.8));for(const s of [-1,1]){traco([[s*14.4,-27],[s*11.4,-26.6]],e,1.6);traco([[s*14,-23.4],[s*11.4,-23.8]],e,1.6)}luz(-6,-35,3.6,1.7)},cara(o){olhos(0,-27,6.2,o,'#5f9a5a');blush(0,-22,9.4);focinho(0,-23.4,o);bigode(0,-23)}},
  cachorro:{cy:-28,a:12.6,b:11.6,oy:-27.6,od:6,pesc:-16.4,des(o){const c='#e0a76a',e='#a56a3c',w='#fff6e8';
   rabo(8,-8,-.5+Math.sin(o.t*(o.feliz?22:11))*.35,()=>{forma([[0,2.6],[8,0],[13,-6],[12,-9],[7,-6],[0,-3]],c)});
   el(0,-9.5,10,9.6,bola(0,-9.5,10,c));el(0,-8,6,7.4,w,0);pes(5.4,o,w,4.3,2.8);maos(4.3,-7,o,c,2.8,4.2);
   cabeca(0,-28,12.6,11.6,bola(0,-28,15,c),1);forma([[-2.6,-39.5],[2.6,-39.5],[3.6,-30],[8.6,-22],[5,-17],[-5,-17],[-8.6,-22],[-3.6,-30]],w,0);
   const ab=Math.sin(o.t*3)*.05+(o.anda?Math.sin(o.t*11)*.12:0);for(const s of [-1,1]){ctx.save();ctx.translate(s*10,-37);ctx.rotate(s*(-.18+ab));forma([[s*-2.4,-2],[s*4.4,-2.4],[s*8.4,7],[s*6.4,16.5],[s*1,15],[s*-1.4,6]],bola(s*3,5,12,e));ctx.restore()}luz(-6.4,-36.6,2.6,1.3)},cara(o){olhos(0,-27.6,6,o,'#7a4a26');blush(0,-22.2,9);
   el(0,-24,2.7,1.9,'#3a211a',0);el(-.8,-24.7,.9,.5,'rgba(255,255,255,.7)',0);if(o.dorme)traco([[-2.4,-20.4],[0,-19.4],[2.4,-20.4]],L,1.1);else{traco([[-3.6,-21.4],[0,-19],[3.6,-21.4]],L,1.2);forma([[-2,-20.2],[2,-20.2],[1.7,-15.6],[-1.7,-15.6]],'#ff8fa0',.9);traco([[0,-20],[0,-17.4]],'#d9667a',.7)}}},
  coelho:{cy:-25,a:12,b:10.8,oy:-24.4,od:5.8,pesc:-14.4,des(o){const c='#fff4ea',w='#fff';
   el(9.4,-6.4,4,4,w,1.2);const m=Math.sin(o.t*2.4)*.07;for(const s of [-1,1]){ctx.save();ctx.translate(s*5.2,-33);ctx.rotate(s*(.13+m)+(s>0&&!o.feliz?.12:0));el(0,-9,3.7,11.5,bola(0,-9,11,c));el(0,-8.4,1.8,8.4,'#ffb7c6',0);ctx.restore()}
   el(0,-8.6,9.4,8.8,bola(0,-8.6,9,c,.6));el(0,-7,5.4,6,w,0);pes(5.6,o,w,4.6,2.7);maos(3.4,-7.6,o,w,2.4,3.4);
   cabeca(0,-25,12,10.8,bola(0,-25,15,c,.6),1.12);luz(-6,-32,3,1.5);forma([[-3,-15],[0,-17],[3,-15],[1.6,-12.4],[-1.6,-12.4]],w,0)},cara(o){olhos(0,-24.4,5.8,o,'#b0475f');blush(0,-19.8,8.6);focinho(0,-20.8,o,'#ff90a6');if(!o.feliz&&!o.come)rrDente(0,-17.4)}},
  hamster:{cy:-20,a:13.4,b:11.4,oy:-20,od:6.2,pesc:-9,des(o){const c='#efb565',w='#fff7ea';
   for(const s of [-1,1]){el(s*9.4,-31,3.9,3.9,c);el(s*9.4,-30.6,2.2,2.2,'#ffb0b0',0)}pes(5,o,'#ffc3b0',3.3,2.2);
   forma([[0,-34],[11,-32.6],[17,-19],[14.6,-3],[0,-.6],[-14.6,-3],[-17,-19],[-11,-32.6]],bola(0,-18,18,c));
   forma([[-2.4,-32.6],[2.4,-32.6],[4,-22],[15,-17],[12,-3.4],[0,-1.8],[-12,-3.4],[-15,-17],[-4,-22]],w,0);luz(-7,-28.6,3.2,1.6);
   for(const s of [-1,1])el(s*3.2,-7+(o.come?Math.sin(o.t*18)*.7:0),1.9,2.3,'#ffc3b0',1);forma([[0,-11.4],[2.4,-8],[0,-3.6],[-2.4,-8]],'#5a4334',1);traco([[-.7,-9],[-.4,-5.6]],'#efe2cf',.8);traco([[.8,-9],[.5,-5.6]],'#efe2cf',.8)},cara(o){olhos(0,-20,6.2,o,'#4a2716',.95);blush(0,-15.4,9.6);focinho(0,-17,o)}},
  tartaruga:{cy:-24,a:11,b:10,oy:-24,od:5.2,pesc:-14.6,des(o){const c='#9ccf86',w='#f4efc4';
   el(0,-12.4,15,12.6,bola(0,-14,16,'#9a6b3f',.25));for(const [x,y,r] of [[-10.6,-14,3],[10.6,-14,3],[-8,-6.6,2.6],[8,-6.6,2.6]])el(x,y,r,r*1.1,'#b98a56',.9);el(0,-12.4,15,12.6,null,1.4);
   pes(7,o,c,4.2,2.8);el(0,-8.4,8,8,w,1.2);traco([[-6.4,-9.4],[0,-8],[6.4,-9.4]],'#d6cd93',1);traco([[-5.8,-5],[0,-3.8],[5.8,-5]],'#d6cd93',1);maos(9.4,-9,o,c,2.8,4);
   cabeca(0,-24,11,10,bola(0,-24,13,c,.35),1.04);luz(-5,-30.6,3,1.5);el(5.4,-31.4,1.3,1,'#7fb069',0);el(8,-29,1,.8,'#7fb069',0)},cara(o){olhos(0,-24,5.2,o,'#3f6b3a');blush(0,-19.6,7.8);el(-1.1,-20.8,.45,.45,L,0);el(1.1,-20.8,.45,.45,L,0);if(o.feliz||o.come)forma([[-3,-19],[3,-19],[1.8,-15.8],[-1.8,-15.8]],'#8c2f3a',.9);else traco([[-3.2,-18.8],[0,-16.2],[3.2,-18.8]],L,1.2)}},
  raposa:{cy:-27,a:13,b:11,oy:-26.4,od:6.2,pesc:-15.8,des(o){const c='#f2883a',w='#fff8ee',e='#5b3324';
   rabo(7,-6,Math.sin(o.t*2.4)*.16,()=>{forma([[0,3],[10,4],[19,-4],[19,-17],[13,-24],[9,-17],[8,-8],[0,-4]],bola(12,-8,16,c));forma([[19,-13],[18.4,-19],[13,-24.6],[9.6,-17.4],[12.6,-15.6],[15,-17]],w,1)});
   el(0,-9,9.2,9.2,bola(0,-9,10,c));forma([[-5,-16],[5,-16],[5.6,-8],[0,-2.4],[-5.6,-8]],w,0);pes(5,o,e,3.8,2.6);maos(4,-6.8,o,e,2.4,4);
   for(const s of [-1,1]){orelha(s,[[2.6,-34],[8,-50],[13,-48],[15,-30]],[[6.2,-36],[9.4,-45],[11.6,-43.4],[12.4,-33.6]],c,'#fff0e2');forma([[s*7.4,-46.6],[s*9.4,-50],[s*12.4,-48.4],[s*13,-43.4]],e,.9)}
   cabeca(0,-27,13,11,bola(0,-27,15,c),1.16);for(const s of [-1,1])forma([[s*3.6,-24.4],[s*10,-25.4],[s*16.4,-23],[s*11,-15.8],[0,-15.4],[s*.6,-20]],w,0);luz(-6,-34,3.4,1.6)},cara(o){olhos(0,-26.4,6.2,o,'#a8551f');blush(0,-21.2,9.6);focinho(0,-22,o,'#3a211a')}},
  pinguim:{cy:-26,a:12.4,b:11.4,oy:-25.4,od:5.4,pesc:-14.6,des(o){const c='#3f5a80',w='#fffdf8';
   const f=o.feliz?Math.sin(o.t*18)*.5-.7:o.anda?Math.sin(o.t*11)*.3:Math.sin(o.t*2)*.06;for(const s of [-1,1]){ctx.save();ctx.translate(s*9.4,-15);ctx.rotate(-s*(.35-f));el(s*1.6,5,3,7.4,bola(0,3,8,c));ctx.restore()}pes(4.8,o,'#ffb13d',4.4,2.4);
   el(0,-10.4,10.6,10.4,bola(0,-10.4,11,c));el(0,-9,7.4,8.2,w,0);cabeca(0,-26,12.4,11.4,bola(0,-26,14,c,.25),.98);
   forma([[0,-30],[4,-34.4],[10.6,-31.4],[11.2,-22],[5,-16],[-5,-16],[-11.2,-22],[-10.6,-31.4],[-4,-34.4]],w,0);traco([[-1.4,-37.6],[-2.4,-41],[-.4,-39.4]],L,1.4);traco([[1,-37.8],[2.4,-41.4],[2.6,-38]],L,1.4);luz(-6.6,-35,2.8,1.2)},cara(o){olhos(0,-25.4,5.4,o,'#2f4b73');blush(0,-20.8,7.8);const a=o.feliz||o.come?1.5:0;forma([[-3.2,-22.6],[3.2,-22.6],[1.4,-19.6],[-1.4,-19.6]],'#ffb13d',1);if(a)forma([[-2.4,-19.4],[2.4,-19.4],[.8,-17],[-.8,-17]],'#e88a1d',.9)}},
  panda:{cy:-27,a:13.4,b:11.6,oy:-26,od:6.2,pesc:-15.4,des(o){const c='#fffdf8',e='#3a3440';
   for(const s of [-1,1]){el(s*10.6,-37.6,4.4,4.4,bola(s*10.6,-38,5,e));el(s*10.4,-37,2.1,2.1,'#6b6173',0)}
   el(0,-9.6,10.6,9.8,bola(0,-9.6,11,c,.5));pes(5.8,o,e,4.5,3);for(const s of [-1,1])el(s*5.8,-1.8,1.7,1.2,'#8a7d92',0);
   cabeca(0,-27,13.4,11.6,bola(0,-27,17,c,.5),1.08);for(const s of [-1,1])el(s*6.6,-25.8,4.5,5.2,e,0,s*.35);
   traco([[7,-3],[10,-19]],L,4);traco([[7,-3],[10,-19]],'#8cc063',2.4);traco([[8,-9],[9.6,-8.6]],'#5f9440',1);forma([[9.6,-18],[14,-23],[16,-19],[12,-16.4]],'#8cc063',1);forma([[9.4,-14],[14.6,-14.6],[14,-11.4],[10,-11.4]],'#a7d67c',1);maos(6.4,-10,o,e,3.1,4.4);luz(-6,-35,3.6,1.6)},cara(o){if(o.feliz||o.pisca||o.dorme){for(const s of [-1,1]){const y=-26;traco(o.feliz?[[s*6.2-2.4,y+1],[s*6.2,y-2.4],[s*6.2+2.4,y+1]]:[[s*6.2-2.3,y],[s*6.2,y+1.9],[s*6.2+2.3,y]],'#fff',1.5)}}else olhos(0,-26,6.2,o,'#6a5a86',.82);blush(0,-20.4,10);focinho(0,-21.8,o,'#3a3440')}},
  papagaio:{cy:-29,a:11.4,b:11,oy:-29,od:5.2,pesc:-18,des(o){const c='#ee4b4b';
   rabo(0,-4,Math.sin(o.t*2.4)*.06,()=>{forma([[-3.4,-3],[3.4,-3],[4,8],[0,11],[-4,8]],'#3f86e8');forma([[-1.4,0],[1.4,0],[1.6,9],[-1.6,9]],'#ffd34d',.8)});for(const s of [-1,1]){traco([[s*3,-3],[s*3,0]],'#f0a030',2);traco([[s*1.4,.2],[s*5,.2]],'#f0a030',1.7)}
   el(0,-13,9.4,11,bola(0,-13,12,c));el(0,-11,5.4,8,'#ff9c6b',0);
   const f=o.feliz?.75+Math.sin(o.t*20)*.5:o.anda?.45+Math.sin(o.t*14)*.35:.08+Math.sin(o.t*2)*.03;for(const s of [-1,1]){ctx.save();ctx.translate(s*8.2,-19);ctx.rotate(-s*f);forma([[s*-1.4,-2],[s*4,-1],[s*5.6,8],[s*2,16],[s*-1.4,11]],bola(s*2,4,11,'#3f86e8'));forma([[s*-.6,-1],[s*3.2,0],[s*3.8,5],[s*-.4,5.4]],'#ffd34d',.8);ctx.restore()}
   forma([[-1.6,-38],[-5.6,-46],[-.6,-43.4],[1,-49],[3,-43],[7,-44.6],[2.8,-37.6]],'#ffd34d');cabeca(0,-29,11.4,11,bola(0,-29,13,c),.98);for(const s of [-1,1])el(s*5.6,-28.4,4.9,5.4,'#fff6ea',0);luz(-5,-36.4,2.8,1.3)},cara(o){olhos(0,-29,5.2,o,'#7a3b16',.92);blush(0,-23.8,8.4);forma([[-3.6,-26.6],[0,-28.6],[3.6,-26.6],[2,-21.4],[0,-19.6],[-2,-21.4]],'#ffc247',1.1);traco([[-1.6,-26.2],[-.6,-24]],'rgba(255,255,255,.8)',1);if(o.feliz||o.come)forma([[-1.8,-20.6],[1.8,-20.6],[0,-17.4]],'#d98a1c',.9)}},
  dragao:{cy:-27,a:13,b:11.4,oy:-26.4,od:6.2,pesc:-15.8,des(o){const c='#5fc79a',w='#fff3c9';
   const f=o.feliz?Math.sin(o.t*18)*.35:Math.sin(o.t*(o.anda?10:3))*.14;for(const s of [-1,1]){ctx.save();ctx.translate(s*7,-15);ctx.rotate(-s*(.1+f));ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*8,-14,s*18,-13);ctx.quadraticCurveTo(s*15,-8,s*16.6,-3);ctx.quadraticCurveTo(s*12,-4,s*10,1);ctx.quadraticCurveTo(s*6,-1,s*2,4);ctx.closePath();ctx.fillStyle='#ffc98a';ctx.fill();ctx.strokeStyle=L;ctx.lineWidth=1.3;ctx.stroke();traco([[s*2,-1],[s*14,-10]],'#e79f5c',1);traco([[s*2,0],[s*11,-3]],'#e79f5c',1);ctx.restore()}
   rabo(8,-4,Math.sin(o.t*2.6)*.18,()=>{forma([[0,2.4],[9,3],[14,-3],[15,-9],[11,-5],[6,-3],[0,-4]],c);forma([[13.4,-6],[11.4,-11],[16.4,-14],[18,-8]],'#ffd34d',1)});
   el(0,-9.4,10,9.6,bola(0,-9.4,11,c));el(0,-7.8,6.2,7.6,w,0);for(const y of [-11,-7.6,-4.2])traco([[-4.6,y],[0,y+1.2],[4.6,y]],'#e6cf8a',1);pes(5.4,o,c,4.3,2.8);for(const s of [-1,1])for(const x of [-1.8,0,1.8])el(s*5.4+x,-.4,.7,.6,'#fff',0);maos(6.6,-9.4,o,c,2.6,3.8);
   for(const s of [-1,1]){forma([[s*4.4,-36],[s*6,-46.6],[s*9.4,-47],[s*10.6,-34]],'#ffd98a');traco([[s*6.2,-40],[s*9.2,-39.4]],'#e0a94e',1);forma([[s*11.6,-31],[s*19,-34],[s*18,-27],[s*13,-24]],c)}forma([[-2.6,-37],[0,-43.6],[2.6,-37]],'#ffd34d');
   cabeca(0,-27,13,11.4,bola(0,-27,15,c,.3),1.06);luz(-6,-34.6,3.4,1.6);el(6,-34,1.1,.9,'#46ad80',0);el(8.6,-31.8,.9,.7,'#46ad80',0)},cara(o){olhos(0,-26.4,6.2,o,'#8a4fb0');blush(0,-21.2,9.6);el(-1.5,-22.6,.6,.7,L,0);el(1.5,-22.6,.6,.7,L,0);if(o.feliz||o.come)forma([[-3.4,-20.4],[3.4,-20.4],[2,-16],[-2,-16]],'#8c2f3a',.9);else{traco([[-3.8,-20.2],[0,-17.2],[3.8,-20.2]],L,1.2);forma([[1.6,-18.8],[3.4,-19.6],[2.8,-16.8]],'#fff',.6)}
   if(!o.dorme&&(o.t*.5)%4<.6){const k=((o.t*.5)%4)/.6;ctx.globalAlpha*=1-k*.8;forma([[-2,-15],[2,-15],[2.6,-11-k*3],[0,-7-k*5],[-2.6,-11-k*3]],'#ff9a3d',0);el(0,-12-k*2,1.2,2.2,'#ffe98a',0)}}}};
 const rrDente=(x,y)=>{ctx.beginPath();ctx.roundRect(x-1.3,y-.6,2.6,2.3,.6);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle=L;ctx.lineWidth=.7;ctx.stroke()};

 function costas(k,r,o){if(!r||r.costas!=='capa')return;const y=M[k].pesc,v=Math.sin(o.t*3.4)*1.6+(o.anda?2:0),g=ctx.createLinearGradient(-14,0,14,0);g.addColorStop(0,'#a91d30');g.addColorStop(.5,'#e2394c');g.addColorStop(1,'#a91d30');forma([[-6,y-3],[6,y-3],[14,y+7],[17+v,-1.4],[6,-3.4+v*.4],[0,-1.4],[-6,-3.4-v*.4],[-17+v,-1.4],[-14,y+7]],g)}
 function pescoco(k,r,o){if(!r)return;const m=M[k],y=m.pesc+(k==='hamster'?1:0),a=k==='hamster'?11:8.4;
  if(r.costas==='capa'){for(const s of [-1,1])traco([[s*(a+.6),y-1.6],[0,y+2.6]],'#c4283b',3);el(0,y+2.4,2.5,2.5,'#ffd34d',1);star(0,y+2.4,2,'#fff')}
  if(r.pescoco==='guizo'){traco([[-a,y-1],[0,y+3.4],[a,y-1]],L,4.4);traco([[-a,y-1],[0,y+3.4],[a,y-1]],'#e2394c',2.8);el(0,y+4,2.9,2.9,bola(0,y+4,3,'#ffcf3d',.6),1);traco([[-1.7,y+4.4],[1.7,y+4.4]],L,.8);el(0,y+5.6,.6,.6,L,0)}
  else if(r.pescoco==='gravata'){for(const s of [-1,1])forma([[0,y+1.4],[s*7.6,y-2.8],[s*8.4,y+5.4],[0,y+2.6]],bola(s*5,y,7,'#7552c9',.3),1.1);el(0,y+1.8,2.1,2.3,'#5b3fa0',1);for(const s of [-1,1])el(s*5,y+1.4,.8,.8,'#fff',0)}
  else if(r.pescoco==='cachecol'){forma([[3,y+1],[8.4,y+1],[8.8,y+11],[3.4,y+11.6]],'#8fae8d',1.1);traco([[3.6,y+8.4],[8.4,y+8]],'#fff6e6',1.5);forma([[-a-1.6,y-3],[0,y+.6],[a+1.6,y-3],[a+1,y+3],[0,y+5.6],[-a-1,y+3]],'#9dbb9b',1.2);for(const x of [-6,-1.4,3.4])traco([[x,y-.4],[x+.8,y+4.2]],'#fff6e6',1.5)}
  else if(r.pescoco==='amizade'){traco([[-a,y-1],[0,y+3.4],[a,y-1]],L,4);const cs=['#ff8fb0','#ffd34d','#8fd3ff','#9be0a8'];for(let i=0;i<9;i++){const t=i/8,x=-a+2*a*t,yy=(1-t)*(1-t)*(y-1)+2*t*(1-t)*(y+3.4)+t*t*(y-1);el(x,yy,1.5,1.5,cs[i%4],.5)}heart(0,y+4.4,1.05,'#ff4f7b')}}
 function rosto(k,r,o){if(!r||!r.rosto)return;const m=M[k],y=m.oy+.2,d=m.od;if(r.rosto==='pixel')return pixelOculos(0,y,d/5*1.04);if(r.rosto!=='oculos')return;
  traco([[-m.a*1.12,y-2],[-d-4.6,y-1.6]],'#c99a2e',1.4);traco([[m.a*1.12,y-2],[d+4.6,y-1.6]],'#c99a2e',1.4);
  for(const s of [-1,1]){const x=s*d,g=ctx.createLinearGradient(x-4,y-5,x+3,y+5);g.addColorStop(0,'#4a2b6b');g.addColorStop(.5,'#b0487f');g.addColorStop(1,'#ffab7a');
   const f=[[x-s*4.6,y-4.4],[x+s*5,y-5],[x+s*6,y+.4],[x+s*2,y+5.6],[x-s*3.4,y+4.6],[x-s*5.2,y]];forma(f,g,0);ctx.beginPath();const br=((o.t*.35)%1)*26-13;ctx.save();{const n=f.length,q=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],p0=q(f[n-1],f[0]);ctx.moveTo(p0[0],p0[1]);for(let i=0;i<n;i++){const e=q(f[i],f[(i+1)%n]);ctx.quadraticCurveTo(f[i][0],f[i][1],e[0],e[1])}ctx.closePath();ctx.clip()}
   traco([[x-3.4,y+1.4],[x-.6,y-3.6]],'rgba(255,255,255,.75)',1.5);traco([[x-1.2,y+2],[x+.6,y-1.4]],'rgba(255,255,255,.4)',1);traco([[br-2,y+6],[br+3,y-6]],'rgba(255,255,255,.55)',2.2);ctx.restore();forma(f,null,2.6);ctx.save();ctx.globalAlpha*=1;{ctx.beginPath();const n=f.length,q=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],p0=q(f[n-1],f[0]);ctx.moveTo(p0[0],p0[1]);for(let i=0;i<n;i++){const e=q(f[i],f[(i+1)%n]);ctx.quadraticCurveTo(f[i][0],f[i][1],e[0],e[1])}ctx.closePath();ctx.strokeStyle='#f2c14e';ctx.lineWidth=1.3;ctx.stroke()}ctx.restore()}
  traco([[-d+4.4,y-2],[0,y-3.4],[d-4.4,y-2]],L,2.4);traco([[-d+4.4,y-2],[0,y-3.4],[d-4.4,y-2]],'#f2c14e',1.2);
  const b=(o.t*.7)%3;if(b<.7)star(d+4.6,y-4.6,5*Math.sin(b/.7*Math.PI),'#fff')}
 function chapeu(k,r,o){const c=r&&r.cabeca;if(!c)return;const m=M[k],y=k==='hamster'?-32:m.cy-m.b*.86,a=m.a;
  if(c==='laco'){const x=a*.62,yy=y+1;ctx.save();ctx.translate(x,yy);ctx.rotate(.28+Math.sin(o.t*2)*.03);for(const s of [-1,1])forma([[0,0],[s*8.6,-5.6],[s*9.6,4.6],[0,1.4]],bola(s*5,-1,8,'#ff86b0',.35),1.2);for(const s of [-1,1])traco([[s*2,0],[s*6,-1]],'#e0608f',1);el(0,.2,2.5,2.7,'#ff5d97',1.1);el(-.7,-.7,.8,.7,'rgba(255,255,255,.7)',0);ctx.restore()}
  else if(c==='bone'){ctx.beginPath();ctx.moveTo(-a*.86,y+2.4);ctx.bezierCurveTo(-a*.8,y-9.4,a*.8,y-9.4,a*.86,y+2.4);ctx.quadraticCurveTo(0,y-.8,-a*.86,y+2.4);ctx.fillStyle=bola(0,y-3,a,'#4d8df0',.3);ctx.fill();ctx.strokeStyle=L;ctx.lineWidth=1.3;ctx.stroke();traco([[0,y-6.6],[0,y+.4]],'#2f66bf',.9);forma([[-a*.9,y+1.4],[0,y-1.6],[a*.9,y+1.4],[a*.8,y+5],[0,y+3],[-a*.8,y+5]],'#2f66bf',1.2);el(0,y-6.8,1.3,1,'#ffd34d',.8);star(0,y-2.6,3,'#fff')}
  else if(c==='flor'){for(let i=-3;i<=3;i++)forma([[i*3.4-2,y+3+Math.abs(i)*.9],[i*3.4+1,y-.4+Math.abs(i)*.9],[i*3.4+3,y+3.4+Math.abs(i)*.9]],'#8cc063',.7);const cs=['#ff8fb0','#fff','#ffd34d','#fff','#c9a8f0'];for(let i=-2;i<=2;i++){const x=i*4.8,yy=y+.6+Math.abs(i)*1.1,rr=i===0?1.25:1;for(let j=0;j<5;j++){const an=j*1.257+i;el(x+Math.cos(an)*2*rr,yy+Math.sin(an)*2*rr,1.6*rr,1.6*rr,cs[i+2],.5)}el(x,yy,1.3*rr,1.3*rr,i===0?'#e98a2e':'#f2b53c',.5)}}
  else if(c==='chef'){for(const [x,yy,q] of [[-5.4,-8,4.6],[5.4,-8,4.6],[0,-10.4,5.6]])el(x,y+yy,q,q*.9,'#fff',1.2);forma([[-7,y-8],[7,y-8],[7,y+3],[0,y+1.4],[-7,y+3]],'#fff',1.2);el(0,y-7,6.4,2.6,'#fff',0);for(const x of [-3,0,3])traco([[x,y-5],[x,y-.4]],'#e3dcd2',.9)}
  else if(c==='noel'){const b=Math.sin(o.t*2.4)*.8;forma([[-a*.78,y+2],[0,y-4],[a*.78,y+2],[a*.7,y-7],[a*1.05+b,y-10],[a*.1,y-13],[-a*.6,y-7]],bola(0,y-5,a,'#df3340',.2));forma([[-a*.95,y+.6],[0,y-2.6],[a*.95,y+.6],[a*.92,y+4.8],[0,y+2],[-a*.92,y+4.8]],'#fff',1.2);el(a*.98+b,y-7.6,3.1,3.1,'#fff',1.1)}
  else if(c==='coroa'){const g=ctx.createLinearGradient(0,y-10,0,y+2);g.addColorStop(0,'#ffe98a');g.addColorStop(1,'#f0ae22');P2([[-8.4,y+2.6],[-9.6,y-7],[-4.6,y-2.6],[0,y-10.4],[4.6,y-2.6],[9.6,y-7],[8.4,y+2.6]],g);for(const [x,yy] of [[-9.6,-7.4],[0,-10.8],[9.6,-7.4]])el(x,y+yy,1.5,1.5,'#fff3c0',.9);traco([[-8,y+.6],[8,y+.6]],'#c98612',1);el(0,y-1.6,1.7,1.9,'#e2394c',.8);el(-5,y-.9,1.1,1.2,'#4d8df0',.7);el(5,y-.9,1.1,1.2,'#4d8df0',.7);const b=(o.t*.8+1)%3;if(b<.6)star(-9.6,y-8,4*Math.sin(b/.6*Math.PI),'#fff')}}
 const P2=(p,f)=>{ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fillStyle=f;ctx.fill();ctx.strokeStyle=L;ctx.lineWidth=1.3;ctx.lineJoin='round';ctx.stroke()};

 // o: {t, anda, feliz, come, dorme}
 window.petArte=(k,x,y,esc,r,op)=>{const m=M[k];if(!m)return;const o={t:T,...op};o.pisca=o.t%3.7<.13||o.t%8.3<.12;
  const re=o.feliz?Math.abs(Math.sin(o.t*8))*5:o.anda?Math.abs(Math.sin(o.t*11))*(k==='coelho'?5:1.6):0,am=o.anda||o.feliz?1:r&&r.rosto==='pixel'?1+Math.sin(o.t*8)*.035:1+Math.sin(o.t*2.2)*.014;
  ctx.save();ctx.translate(x,y-re*esc);ctx.scale(esc*(op&&op.dir||1)*(2-am),esc*am);if(o.anda)ctx.rotate(Math.sin(o.t*11)*.05);if(o.come){ctx.translate(0,1);ctx.rotate(Math.sin(o.t*12)*.04)}
  costas(k,r,o);m.des(o);pescoco(k,r,o);m.cara(o);rosto(k,r,o);chapeu(k,r,o);ctx.restore()};
})();
