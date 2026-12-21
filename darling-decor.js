/* Darling Café · detalhes de arquitetura e decoração (só desenho).
   Não cria objetos, não altera posições, salvamentos ou área clicável. */
function darlingFlor(x,y,t=1,cor='#e78ca1'){
 ctx.save();ctx.translate(x,y);ctx.scale(t,t);
 for(let i=0;i<5;i++){
  const a=i*Math.PI*2/5-Math.PI/2;
  E(Math.cos(a)*3.5,Math.sin(a)*3.5,3.1,2.3,cor,.55);
 }
 E(0,0,2.1,2.1,'#f7cf7b',.8);ctx.restore();
}
function darlingPendente(s,u){
 onWall(s,u,WH-5,()=>{
  // Suporte de madeira e hera suspensa: fica na parede, não ocupa células.
  line([[-10,0],[10,0]],'#744535',2.8);
  line([[0,0],[0,12]],'#aa744c',1.5);
  P([[-10,12],[10,12],[7,22],[-7,22]],'#b97c55',1);
  line([[-8,15],[8,15]],'#ffe5b0',1);
  for(let i=0;i<6;i++){
   const px=-7+i*2.8,len=10+(i%3)*6+(Math.sin(T*.9+i)*1.5);
   line([[px,12],[px+(i%2?2:-2),12+len]],'#4d7547',1.7);
   E(px+(i%2?2:-2),12+len,3,2.1,i%2?'#7da563':'#91bd7a',.4);
   if(i%2===0)darlingFlor(px,13+len*.65,.7,i%3?'#e78ca1':'#f6c2c1');
  }
 });
}
function darlingLuminaria(s,u){
 onWall(s,u,WH-4,()=>{
  line([[0,-3],[0,8]],'#79513b',2.1);
  E(0,14,5.5,5,'#f6b763',1);
  E(-1.8,13,1.5,2,'#ffefd0',0);
  ctx.save();ctx.globalAlpha=.12+Math.sin(T*1.4+u)*.035;
  E(0,14,14,13,'#ffdb9a',0);ctx.restore();
  P([[-4,20],[4,20],[2,24],[-2,24]],'#976342',1);
 });
}
function darlingPiso(){
 const n=N(),b=B(),f=b+n;
 ctx.save();
 // Filete de madeira e brilho claro nos cantos, visíveis sem esconder pisos comprados.
 ctx.beginPath();
 const pts=[iso(b+.12,b+.12),iso(f-.12,b+.12),iso(f-.12,f-.12),iso(b+.12,f-.12)];
 pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
 ctx.strokeStyle='rgba(123,66,47,.3)';ctx.lineWidth=2.4;ctx.stroke();
 ctx.beginPath();
 const pts2=[iso(b+.23,b+.23),iso(f-.23,b+.23),iso(f-.23,f-.23),iso(b+.23,f-.23)];
 pts2.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
 ctx.strokeStyle='rgba(255,244,221,.46)';ctx.lineWidth=1.2;ctx.stroke();
 // Pequenos motivos no contorno; são texturas, não itens de jogo.
 const passo=n>24?3.4:2.35;
 for(let u=1;u<n-.5;u+=passo){
  const a=iso(b+.45,b+u),d=iso(b+u,b+.45);
  E(a[0],a[1],2.6,1.3,'#f2b1ae',0);
  E(d[0],d[1],2.6,1.3,'#f2b1ae',0);
 }
 ctx.restore();
}
function darlingSala(){
 const n=N();ctx.save();
 // Fitas delicadas ao alto das paredes, respeitando janelas, pisos e papéis adquiridos.
 for(const s of ['L','R']){
  const p=[];
  for(let u=0;u<=n;u+=.4){
   const q=WP(s,u,WH-3-Math.sin(u*1.3)*1.2);
   p.push(q);
  }
  line(p,'#7b9b65',2.4);
  for(let u=.6;u<n-.25;u+=1.55){
   const q=WP(s,u,WH-3);
   E(q[0],q[1],3,2.4,u%3<1?'#f4afb4':'#a6bb77',.4);
  }
 }
 for(let u=1.2;u<n-.35;u+=4.5)darlingPendente('L',u);
 for(let u=2.0;u<n-.35;u+=4.5)darlingPendente('R',u);
 for(let u=3.4;u<n-.35;u+=5.5)darlingLuminaria('L',u);
 for(let u=3.8;u<n-.35;u+=5.5)darlingLuminaria('R',u);
 ctx.restore();
}
