// O centro da célula fica em (36, 48) em uma prancheta de 72 × 64.
const tecidosMesa = new Map();
function pintarMesa(t,c){
 const img=tecidosMesa.get(t);
 if(!img)return false;
 ctx.drawImage(img,c[0]-36,c[1]-48,72,64);return true
}
function carregarMesas(){
 for(const t of Object.keys(CHAIR_OF)){
  const img=new Image();
  img.onload=()=>{tecidosMesa.set(t,img);ICONS['o'+t]=img.src};
  img.src=t+'.webp'
 }
}
function drawTable(o,c){const{x,y,t}=o;let top;
 if(pintarMesa(t,c)) { /* Os pratos continuam sendo desenhados por cima. */ }
 else
 if(t==='mesa'){[[.18,.18],[.76,.18],[.18,.76],[.76,.76]].forEach(([a,b2])=>box(x+a,y+b2,x+a+.07,y+b2+.07,0,18,'#8f5a30','#8f5a30','#6b4228',1.2));box(x+.1,y+.1,x+.9,y+.9,18,4,'#dcaa6e','#b07a45','#8f5a30');[.37,.63].forEach(f=>line([up(iso(x+.1,y+f),22),up(iso(x+.9,y+f),22)],'rgba(122,74,40,.45)',1));[[.25,.22],[.6,.75]].forEach(([a,b2])=>{const q=up(iso(x+a,y+b2),22);ctx.strokeStyle='rgba(122,74,40,.35)';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(q[0],q[1],3,1.4,0,0,7);ctx.stroke()});top=up(c,22);vase(top,'#ff8fc0')}
 else if(t==='mesa2'){box(x+.45,y+.45,x+.55,y+.55,0,18,'#555','#555','#444');E(c[0],c[1]-18,25,12.5,'#dfe3e8');E(c[0],c[1]-21,25,12.5,'#fbfbf8');E(c[0]-8,c[1]-24,8,3,'rgba(255,255,255,.9)',0);top=up(c,21);vase(top,'#ffd23f')}
 else if(t==='mesa3'){box(x+.44,y+.44,x+.56,y+.56,0,18,'#7a4a28','#7a4a28','#5e381e');const b=box(x+.08,y+.08,x+.92,y+.92,18,4,'#e63946','#e63946','#c1121f');
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2){const g=.21;const a=[x+.08+i*g,y+.08+j*g];P([up(iso(a[0],a[1]),22),up(iso(a[0]+g,a[1]),22),up(iso(a[0]+g,a[1]+g),22),up(iso(a[0],a[1]+g),22)],'#fff',0)}
  const sw=Math.sin(T*1.8)*1;[[b.D,b.C],[b.C,b.B]].forEach(([p,q],k)=>{ctx.beginPath();const s=up(p,22);ctx.moveTo(s[0],s[1]);const e=up(q,22);ctx.lineTo(e[0],e[1]);for(let i=8;i>=0;i--){const m=lerp(p,q,i/8);ctx.lineTo(m[0],m[1]-10+(i%2?2:0)+sw)}ctx.closePath();ctx.fillStyle=k?'#c1121f':'#e63946';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.4;ctx.stroke()});top=up(c,22);rr(top[0]-4,top[1]-9,8,9,3,'#2b9348',1.2);E(top[0],top[1]-9,2,1.2,'#ffd23f',0)}
 else if(t==='mesa10'){box(x+.44,y+.44,x+.56,y+.56,0,18,'#7a4a28','#7a4a28','#5e381e');E(c[0],c[1]-16,27,13.5,'#a4161a');E(c[0],c[1]-19,27,13.5,'#d62828');ctx.save();ctx.beginPath();ctx.ellipse(c[0],c[1]-19,27,13.5,0,0,7);ctx.clip();P([up(iso(x+.42,y),19),up(iso(x+.58,y),19),up(iso(x+.58,y+1),19),up(iso(x+.42,y+1),19)],'#2d6a4f',0);ctx.restore();for(let i=0;i<10;i++){const a=i/10*Math.PI;E(c[0]+Math.cos(a)*26,c[1]-13+Math.sin(a)*10,1.4,1.4,'#fbfbf8',0)}top=up(c,19);rr(top[0]-2.5,top[1]-12,5,12,1,'#fbfbf8',1);const fl=Math.sin(T*12);E(top[0],top[1]-15+fl*.3,2.2,3.4,'#ffb347',0);E(top[0],top[1]-15,6,6,'rgba(255,200,100,.25)',0);E(top[0]-6,top[1]+1,3,1.6,'#2d6a4f',.8);E(top[0]+6,top[1]+1,3,1.6,'#2d6a4f',.8);E(top[0],top[1]+2,1.6,1.6,'#e63946',0)}
 else if(t==='mesa4'){box(x+.43,y+.43,x+.57,y+.57,0,18,'#e9c46a','#e9c46a','#d4a73c');E(c[0],c[1]-1,10,5,'#e9c46a',1.4);E(c[0],c[1]-18,26,13,'#d8d4cf');E(c[0],c[1]-21,26,13,'#f7f5f2');ctx.strokeStyle='rgba(150,140,130,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(c[0]-18,c[1]-25);ctx.quadraticCurveTo(c[0]-4,c[1]-18,c[0]+10,c[1]-28);ctx.stroke();top=up(c,21);vase(top,'#cdb4f0')}
 else if(t==='mesa6'){rr(c[0]-5,c[1]-18,10,18,3,'#fbf3e6',1.4);E(c[0],c[1]-18,27,11,'#c1121f');E(c[0],c[1]-21,27,11,'#e63946');[[-14,-22],[8,-25],[15,-19],[-4,-17],[1,-27],[-10,-26]].forEach(([a,b])=>E(c[0]+a,c[1]+b,3,1.6,'#fff',0));top=up(c,22)}
 else if(t==='mesa7'){ctx.beginPath();ctx.moveTo(c[0]-16,c[1]-22);ctx.lineTo(c[0]-16,c[1]-2);ctx.ellipse(c[0],c[1]-2,16,8,0,Math.PI,0,true);ctx.lineTo(c[0]+16,c[1]-22);ctx.closePath();ctx.fillStyle='#a0673f';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.6;ctx.stroke();[6,15].forEach(h=>{ctx.beginPath();ctx.ellipse(c[0],c[1]-h,16,8,0,0,Math.PI);ctx.strokeStyle=O;ctx.lineWidth=2.2;ctx.stroke()});E(c[0],c[1]-22,16,8,'#c98d5c');E(c[0],c[1]-22,9,4.5,null,1);top=up(c,22);line([top,[top[0],top[1]-14]],O,1.4);P([[top[0],top[1]-14],[top[0]+9,top[1]-11],[top[0],top[1]-8]],'#3a86ff',1)}
 else if(t==='mesa8'){box(x+.44,y+.44,x+.56,y+.56,0,16,'#ffd23f','#e0a800','#c99700');E(c[0],c[1]-14,27,13.5,'#7b2cbf');E(c[0],c[1]-17,27,13.5,'#9d4edd');E(c[0],c[1]-21,24,12,'#fbfbf8');ctx.strokeStyle='#ffd23f';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(c[0],c[1]-21,24,12,0,0,7);ctx.stroke();top=up(c,21);rr(top[0]-2,top[1]-12,4,12,1,'#fbfbf8',1);const fl=Math.sin(T*12)*1;E(top[0],top[1]-15+fl*.3,2.2,3.4+fl*.4,'#ffb347',0)}
 else if(t==='mesa9'){box(x+.46,y+.46,x+.54,y+.54,0,18,'#c9d1d9','#c9d1d9','#aab4bf');const b=box(x+.1,y+.1,x+.9,y+.9,18,4,'#1a1a2e','#2b2d42','#1a1a2e');ctx.save();ctx.shadowColor='#ff6fb5';ctx.shadowBlur=6+Math.sin(T*4)*4;P([up(b.A,22),up(b.B,22),up(b.C,22),up(b.D,22)],null,0);ctx.strokeStyle='#ff6fb5';ctx.lineWidth=2;ctx.stroke();ctx.restore();top=up(c,22)}
 else{[[.12,.12],[.8,.8],[.8,.12],[.12,.8]].forEach(([a,b2])=>box(x+a,y+b2,x+a+.08,y+b2+.08,0,18,'#f2a7c3','#f2a7c3','#d987a6'));
  box(x+.08,y+.08,x+.92,y+.92,18,4,'#ffd1e0','#f2a7c3','#d987a6');top=up(c,22);vase(top,'#e63946');vase([top[0]+6,top[1]+2],'#ffffff')}
 for(const e of ents)if((e.k==='c'||e.visita)&&(e.st==='eat'||e.st==='hap')&&e.table===o){const dx=e.x-o.x,dy=e.y-o.y,p=iso(o.x+.5+dx*.28,o.y+.5+dy*.28);dish(e.want,p[0],p[1]-(t==='mesa2'||t==='mesa4'?21:22),.8,e.st==='eat');if(e.want2)dish(e.want2,p[0]+(dx?0:9),p[1]-20+(dx?5:0),.6)}}
