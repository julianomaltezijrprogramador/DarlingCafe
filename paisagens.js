// Cenários em coordenadas do mundo, ancorados atrás do café.
function luzCafe(x,y,r,c){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');E(x,y,r,r,g,0)
}
function paisagemCafe(){
 if(S.env&&S.env!=='campo')return
 const k=S.env||'campo',t=movCafe()?0:T,b=B(),p=iso(b,b),pi=Math.PI;
 ctx.save();ctx.translate(p[0],p[1]-184);ctx.lineJoin='round';ctx.lineCap='round';
 const ink='#503045',cream='#fff1cd',red='#c64c45',teal='#256568',gold='#ffc454';
 function windowPane(x,y){rr(x-5,y-8,10,15,4,'#ffdb80',1.5);line([[x,y-7],[x,y+6]],ink,1);line([[x-5,y-2],[x+5,y-2]],ink,1);luzCafe(x,y,17,'#ffcb5c77')}
 function roof(x,y,w,h,c){P([[x-w,y],[x,y-h],[x+w,y],[x+w-5,y+5],[x,y-h+8],[x-w+5,y+5]],c,1.8)}
 function drift(x,y){for(let i=0;i<4;i++){let a=(t*.42+i*.25)%1;E(x+12*a+Math.sin(a*5)*3,y-a*37,3+a*6,4+a*4,'rgba(255,255,255,'+(.65*(1-a))+')',0)}}
 function flower(x,y,c){line([[x,y],[x+2,y-9]],teal,1.5);for(let i=0;i<5;i++)E(x+2+Math.cos(i*1.257)*3,y-9+Math.sin(i*1.257)*3,2,2,c,0);E(x+2,y-9,2,2,gold,0)}
 E(0,0,98,23,'#233c3933',0);
 if(k==='campo'){
  for(let i=-5;i<=5;i++){let x=i*16;rr(x-3,-16,6,18,2,cream,1)}rr(-84,-11,168,5,2,cream,1);
  P([[-28,7],[-17,-61],[17,-61],[28,7]],hgrad(-28,28,[cream,'#ffcb85','#bd713e']));
  P([[-27,-57],[0,-85],[27,-57]],red);rr(-8,-14,16,23,7,teal);E(2,-1,2,2,gold,0);
  ctx.save();ctx.translate(0,-54);ctx.rotate(t*.55+.45);
  for(let i=0;i<4;i++){ctx.rotate(pi/2);line([[0,0],[0,-55]],ink,3);P([[0,-15],[13,-25],[13,-56],[0,-56]],cream,1.3);for(let j=0;j<4;j++)line([[0,-27-j*7],[13,-27-j*7]],'#c88252',1)}
  E(0,0,6,6,gold);ctx.restore();
  for(let i=0;i<26;i++)flower((i%2?-1:1)*(20+hash(i,7)*74),6+hash(6,i)*14,i%3?'#fff5c2':'#ff8b80');
 }
 ctx.restore()
}
function arredoresCafe(){
 if(S.env&&S.env!=='campo')return panoramaCafe(S.env)
 const t=movCafe()?0:T,k=S.env||'campo',h=iso(B(),B())[1]-184;
 ctx.save();ctx.translate(0,h);
 if(k==='campo'||k==='floresta'){
  for(let j=0;j<12;j++){
   let x=(j%2?1:-1)*(89+10*j),y=11+j*5;E(x,y,14,5,'#16353122',0);
   if(k==='campo'){E(x,y-5,9,8,'#3b9060',1);for(let i=-1;i<2;i++)E(x+i*5,y-7+Math.abs(i)*3,2.5,2.5,i?'#fff3c9':'#ff927c',0)}
   else{rr(x-2,y-9,5,10,2,'#fff1c7',1);E(x,y-9,7,5,'#d94946',1);E(x-2,y-11,1.6,1.5,'#fff',0);luzCafe(x,y-17,11+Math.sin(t*2+j)*4,'#eeff70aa')}
  }
 }
 ctx.restore()
}
// Panoramas desenhados em camadas. Só o cenário ativo ocupa o cache.
let fundoVila=null;
function panoramaCafe(k){
 const t=movCafe()?0:T,y=iso(B(),B())[1],night=LIT.n>.45;
 ctx.save();ctx.translate(0,y-180);
 ctx.lineJoin='round';ctx.lineCap='round';
 const dark='#39404a',white='#fffcf2',sun='#ffd37d';
 const path=(d,c,s,w=1.5)=>{
  const p=new Path2D(d);if(c){ctx.fillStyle=c;ctx.fill(p)}if(s){ctx.lineWidth=w;ctx.strokeStyle=s;ctx.stroke(p)}
 };
 function at(x,y,s,fn){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fn();ctx.restore()}
 function band(y,c,amp,seed){
  const pts=[[-850,900]];for(let x=-850;x<=850;x+=10)pts.push([x,y+amp*(Math.sin(x*.017+seed)+.35*Math.cos(x*.038)+.22*Math.sin(x*.005))]);
  P([...pts,[850,900]],c,0)
 }
 function fir(x,y,s,snow=false){
  at(x,y,s,()=>{
   E(5,0,24,5,'#15324630',0);rr(-3,-31,6,31,2,'#865748',1);
   for(let j=0;j<4;j++)at(0,-9-j*14,1-j*.14,()=>{
    path('M0 -34 Q-8 -14 -23 -2 Q-11 4 0 3 Q12 4 23 -2 Q8 -15 0 -34',hgrad(-20,20,['#71ba86','#2d8573','#194e57']),'#214952',1.6);
    path('M0 -34 Q-7 -17 -20 -6 Q-15 0 -9 -5 Q-5 1 1 -5 Q7 1 11 -5 Q18 -2 19 -6 Q7 -16 0 -34',snow?'#f9fdff':'#98cd7788')
   })
  })
 }
 function clouds(){
  for(let i=0;i<14;i++){let x=i*91-615,h=-152+hash(2,i)*55;for(let j=-2;j<=2;j++)E(x+j*13,h,19,6+(2-Math.abs(j))*6,'#fffaf1aa',0)}
 }
 function cabin(x,y,s,body,roof,snow){
  at(x,y,s,()=>{
   E(4,0,52,10,'#2f496038',0);rr(15,-67,10,30,1,'#935449');rr(13,-69,14,5,1,white,1);
   P([[-39,0],[-39,-34],[-7,-66],[39,-34],[39,0]],body);
   P([[15,0],[15,-35],[39,-35],[39,0]],'#37294638',0);
   for(let h=-30;h<0;h+=6)line([[-38,h],[38,h]],'#612e343f',1.2);
   P([[-47,-34],[-12,-73],[10,-73],[47,-34],[14,-34],[-12,-62],[-43,-29]],roof);
   line([[-45,-34],[-12,-71],[16,-34],[45,-34]],snow?'#effbff':'#ffd79e',snow?6:3);
   if(snow)for(let i=0;i<4;i++)E(19+i*7,-33,5,4,white,0);
   rr(-18,-22,13,22,3,'#3b5560',1);E(-8,-10,1,1,sun,0);
   for(let [x1,y1] of [[-29,-17],[5,-17],[27,-17],[-11,-40]]){
    rr(x1-5,y1-7,10,13,2,'#ffda88',1.6);line([[x1,y1-6],[x1,y1+5]],dark,1);line([[x1-5,y1],[x1+5,y1]],dark,1);luzCafe(x1,y1,15,'#ffae4f72')
   }
  })
 }
 function scene(){
  ctx.lineJoin='round';ctx.lineCap='round';
  const sky={neve:['#7596c7','#ffdbb0'],floresta:['#7ccfcd','#fff8ad'],cidade:['#94cde0','#ffebcc'],praia:['#60c7ef','#fffbce']}[k];
  ctx.fillStyle=vgrad(-228,-83,sky);ctx.fillRect(-850,-1250,1700,1550);
  luzCafe(-70,-119,80,'#fff5afdc');E(-70,-119,24,24,'#fff6c4',0);clouds();
  if(k==='floresta'){
   band(-100,'#82bfa3',24,8);band(-80,'#468f79',26,2);
   for(let i=-25;i<26;i++)fir(i*27,-19+hash(i,2)*25,.7+hash(i,8)*.75);
   band(-19,'#478456',14,4);band(0,'#65a962',12,3);
   path('M-800 25 Q-350 -5 -178 12 T-49 38 Q5 43 41 23 T183 14 T800 23 L800 72 Q225 32 112 51 Q11 85 -70 63 T-229 42 T-800 67Z','#97ead3','#376856',3);
   E(-42,18,102,31,'#3bafa8',0);E(-46,20,71,21,'#62d8c8',0);
   for(let j=0;j<19;j++){let x=-60+(j%2?-1:1)*(35+hash(j,5)*55);at(x,7-Math.floor(j/2)*6,1,()=>{path('M-22 5 L-17 -8 L-8 -15 L12 -14 L21 -7 L24 3 L12 10 L-12 11Z','#476760','#294e47',1);path('M-21 3 L-17 -9 L-7 -14 L10 -13 L2 -6 L-5 5Z','#7e9790');E(-1,-12,19,5,'#71ad60',0);E(-7,-14,10,3,'#a8ce70',0)})}
   path('M-89 -54 Q-80 -42 -100 16 Q-66 25 -23 13 Q-44 -26 -32 -54Z',hgrad(-95,-34,['#f5ffe9','#75cce1','#d9ffff','#66c5d7','#fff']), '#dbffff',2);
   for(let j=0;j<10;j++)E(-96+j*8,14+Math.sin(j)*3,10,5,'#defffa',0);
   for(let d of [-1,1])for(let i=0;i<10;i++)fir(d*(140+i*23),hash(i,6)*35,.8+hash(i,4)*.7);
   at(90,38,1,()=>{for(let j=-6;j<=6;j++){let x=j*7;rr(x-4,-9+j*j*.27,8,22,1,'#d89c5a',1)}
    for(let h of [-9,12]){for(let x of [-42,0,42])rr(x-2,h-19+x*x*.005,5,23,1,'#925331',1);path('M-42 '+(h-7)+' Q0 '+(h-25)+' 42 '+(h-7),null,'#633b27',3)}
   })
  }
  if(k==='praia'){
   band(-91,'#78c0c1',10,3);band(-83,'#439aa9',8,7);
   ctx.fillStyle=vgrad(-78,72,['#287caa','#18b5be','#65e1cb','#cbfbde']);ctx.fillRect(-850,-78,1700,205);
   for(let i=0;i<200;i++){let x=hash(9,i)*930-465;E(x,-75+hash(i,3)*120,2+hash(i,6)*14,.8,'#ffffff65',0)}
   for(let j=0;j<4;j++)band(41+j*6,['#abf6e3','#fffef1','#e9bf7a','#f1dba8'][j],11,4);
   at(-119,-5,.97,()=>{
    E(0,1,65,10,'#d9fff6',0);
    for(let j=-3;j<=3;j++){E(j*15,-4,17,12,'#89685b',1);E(j*15,-11,16,6,'#68994d',0)}
    P([[-17,-12],[-10,-77],[10,-77],[17,-12]],white);
    P([[-14,-34],[-12,-54],[12,-54],[14,-34]],'#df5043',0);
    P([[4,-12],[4,-77],[10,-77],[17,-12]],'#46284534',0);
    rr(-15,-95,30,20,3,'#2c555d');rr(-10,-92,20,14,2,sun);rr(-18,-78,36,5,2,'#344955');
    P([[-19,-95],[0,-111],[19,-95]],'#dc5340');E(0,-110,3,3,sun);rr(-5,-27,10,16,4,dark);
    for(let j of [-63,-44])E(0,j,3,4,dark,0)
   });
   for(let x of [-220,211,346,-352])at(x,90,1.17,()=>drawPalm({x:-.5,y:-.5,s:1,ph:1}));
  }
  if(k==='neve'){
   band(-65,'#97afcd',30,6);
   for(let j=-5;j<=5;j++){
    const h=94+hash(7,j)*73;at(j*105,-5,1,()=>{
     P([[-126,0],[0,-h],[118,0]],'#92bad6',0);P([[0,-h],[118,0],[-15,0],[13,-h*.43]],'#698cb5',0);
     P([[-61,-h*.52],[0,-h],[58,-h*.51],[18,-h*.7],[22,-h*.52],[0,-h*.68],[-20,-h*.5],[-19,-h*.72]],'#fffaff',0)
    })
   }
   band(-43,'#d4e4f6',18,7);
   for(let i=-25;i<=25;i++)fir(24*i,hash(1,i)*28-10,hash(i,12)*.6+.45,true);
   band(-1,'#afcbe6',19,1);band(15,'#eef4fa',16,1);
   for(let a of [[-130,14,.82,'#d28353','#773644'],[-39,0,.67,'#cd6c48','#365577'],[84,27,1.05,'#cd8557','#a73840']])cabin(...a,true);
   for(let d of [-1,1])for(let i=0;i<9;i++)fir(d*(165+i*31),45+hash(i,d)*45,.8+hash(i,6)*.72,true);
   fir(21,20,.93,true);fir(-84,24,.7,true);
   for(let i=0;i<25;i++){let x=-153+i*13,h=39+Math.cos(i*.28)*9;rr(x,h,4,13,1,'#99604b',1);line([[x,h+4],[x+13,43+Math.cos((i+1)*.28)*9]],'#ab775b',3);E(x+2,h,4,2,white,0)}
  }
  if(k==='cidade'){
   for(let j=-29;j<30;j++){let x=j*29,h=50+hash(8,j)*76;rr(x,-h,32,h,2,'#89a9bb',0);for(let a=0;a<3;a++)for(let l=0;l<4;l++)rr(x+4+a*9,-h+7+l*11,5,6,1,'#b8d3db',0)}
   ctx.fillStyle='#b6aca3';ctx.fillRect(-850,-15,1700,220);
   for(let i=-11;i<12;i++)at(i*73,-6,1,()=>{
    let c=['#e99c69','#7bbbb5','#db7d71','#e7bd77','#86a9bb'][Math.abs(i+2)%5],h=70+Math.floor(hash(i,3)*3)*19;
    rr(-36,-h,72,h,2,c);P([[-36,-h],[-26,-h-20],[26,-h-20],[36,-h]],'#3e5365');rr(-38,-h,76,5,1,white);
    for(let a of [-21,0,21]){
     for(let b=-h+11;b<-36;b+=21){rr(a-6,b,12,15,3,night?sun:'#4b6375',1);line([[a,b],[a,b+15]],white,1);line([[a-7,b+14],[a+7,b+14]],white,3)}
     rr(a-9,-30,18,30,1,'#38576a');rr(a-7,-24,14,17,2,'#ffe299',0);line([[a-6,-10],[a+5,-21]],'#ffffffa0',2)
    }
    for(let u=0;u<10;u++)rr(-35+7*u,-36,7,12,2,u%2?white:i%2?'#c64546':'#27715f',.7)
   })
   for(let a of [10,15])line([[-850,a],[850,a]],dark,2);
   for(let x=-800;x<820;x+=76)line([[x,-5],[x+22,-5]],'#ffe7a9',2);
   ctx.fillStyle='#c3c7cd';ctx.fillRect(-850,24,1700,180);
   for(let j=0;j<12;j++)for(let i=-22;i<=22;i++)rr(i*36+18*(j%2),24+j*13,35,12,2,j%3?'#d5cac0':'#e4d6c7',0)
  }
 }
 if(!fundoVila||fundoVila.k!==k||fundoVila.night!==night){
  const tile=document.createElement('canvas');tile.width=2600;tile.height=1040;
  const g=tile.getContext('2d');g.scale(2,2);g.translate(650,375);
  withCtx(g,scene);g.globalCompositeOperation='destination-in';
  for(let axis of [0,1]){
   const f=axis?g.createLinearGradient(0,-375,0,145):g.createLinearGradient(-650,0,650,0);
   f.addColorStop(0,'transparent');f.addColorStop(.09,'black');f.addColorStop(.89,'black');f.addColorStop(1,'transparent');
   g.fillStyle=f;g.fillRect(-650,-375,1300,520)
  }
  fundoVila={k,night,tile}
 }
 ctx.drawImage(fundoVila.tile,-650,-375,1300,520);
 if(k==='floresta'){
  for(let i=0;i<15;i++){let u=(i/15+t*.9)%1;E(-83+hash(i,8)*42,-48+u*62,1,5,'#d8ffffbc',0);E(-100+i*5.6,17+2*Math.cos(i+t*5),5,3,'#fffdf9d5',0)}
  for(let i=0;i<28;i++){const x=-225+hash(i,8)*450+10*Math.cos(i+t),y=hash(i,5)*120-39+Math.sin(i+t*1.6)*6;luzCafe(x,y,8+3*Math.cos(i+t*3),'#feff5fc9');E(x,y,1.7,1.7,'#fff9ab',0)}
 }
 if(k==='praia'){
  for(let i=0;i<2;i++)at(12+i*118+23*Math.sin(t*.23+i),-34+i*45+2*Math.sin(t*2+i),.8+i*.3,()=>{
   ctx.rotate(.075*Math.sin(t*2));E(0,7,29,2,'#fffcefaa',0);P([[-22,0],[22,0],[14,7],[-12,7]],'#b95242');P([[0,-36],[-19,-3],[0,-3]],white);P([[4,-28],[4,-3],[18,-3]],sun)
  });
  for(let j=0;j<2;j++){ctx.beginPath();for(let x=-490;x<=490;x+=8)ctx.lineTo(x,39+j*10+Math.sin(t*1.6+j)*4+11*(Math.sin(x*.017+4)+.35*Math.cos(x*.038)+.22*Math.sin(x*.005)));ctx.strokeStyle='#ffffffac';ctx.lineWidth=2;ctx.stroke()}
  luzCafe(-119,-87,19+6*Math.cos(t*2),'#fff587cd')
 }
 if(k==='neve'){
  for(let x of [-114,-26,105])for(let j=0;j<5;j++){let u=(t*.29+j*.2)%1;E(x+u*15+4*Math.cos(t+u*6),(x===-26?-45:-43)-u*46,4+7*u,4+6*u,'rgba(255,255,255,'+.68*(1-u)+')',0)}
  for(let j=0;j<78;j++)E(hash(j,7)*640-320+10*Math.cos(t+j),((hash(5,j)*355+t*24)%355)-220,1.5,1.5,'#ffffffce',0)
 }
 if(k==='cidade'){
  at(((t*37+420)%1020)-510,11,1,()=>{
   E(0,3,56,5,'#31425147',0);for(let x of [-29,29])E(x,0,5,5,dark);rr(-49,-35,98,33,7,'#b32b35');rr(-50,-39,100,7,3,'#325163');rr(-48,-32,96,20,4,'#ffcc69',0);
   for(let i=-3;i<=3;i++)rr(i*13-5,-29,10,14,2,'#455868',1);
   line([[-46,-9],[46,-9]],white,1.5);line([[-13,-40],[0,-48],[16,-40]],dark,2);E(47,-9,3,3,white);luzCafe(47,-9,12,'#ffda8d')
  });
  for(let x of [-208,-130,130,208]){line([[x,45],[x,1]],dark,3);rr(x-6,-11,12,15,3,sun);luzCafe(x,-4,20,'#ffe189b8');E(x,46,6,2,dark,0)}
 }
 ctx.restore()
}
