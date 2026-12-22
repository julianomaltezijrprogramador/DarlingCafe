// encosto: desenha só o encosto, por cima de quem está sentado de costas
function drawChair(o,c,encosto){const{x,y,t}=o;if(encosto&&t==='cadeira6')return;const tb=tableOf(o);let dx=1,dy=0;if(tb){dx=tb.x-x;dy=tb.y-y}
 const C={cadeira10:['#fbfbf8','#2d6a4f','#1b4332'],cadeira6:['#e8c99a','#a86f3c','#8f5a30'],cadeira7:['#e9d8a6','#1d3557','#14273f'],cadeira8:['#c1121f','#9d0208','#6a040f'],cadeira9:['#ff6fb5','#c9d1d9','#aab4bf'],cadeira:['#efbb7d','#b77549','#895131'],cadeira3:['#fbf3e6','#c1121f','#9d0208'],cadeira5:['#ffd1e2','#f28cb1','#d96f97'],cadeira2:['#f3e3c3','#d9c49c','#c4ad80'],poltrona:['#e05a6a','#b8404f','#9e3343']}[t]||['#efbb7d','#b77549','#895131'];
 const FR={cadeira:'#8f5a30',cadeira3:'#7a4a28',cadeira5:'#f2a7c3',cadeira8:'#e0a800',cadeira10:'#7a4a28',cadeira2:'#2b2b33'}[t];
 const behind=dx===1||dy===1;
 if(t==='cadeira6'){box(x+.24,y+.24,x+.76,y+.76,0,12,C[0],C[1],C[2]);const p=up(iso(x+.5,y+.5),12);ctx.strokeStyle='#a86f3c';ctx.lineWidth=1;[8,4].forEach(r=>{ctx.beginPath();ctx.ellipse(p[0],p[1],r,r/2,0,0,7);ctx.stroke()})}
 else if(t==='cadeira7'||t==='cadeira9'||t==='poltrona'){const CB=t==='cadeira9'?['#c9d1d9','#aab4bf','#9aa4af']:t==='cadeira7'?['#1d3557','#14273f','#0d1b2a']:C;
  const back=()=>{let bx0=x+.24,by0=y+.24,bx1=x+.76,by1=y+.76;if(dx===1)bx1=x+.34;else if(dx===-1)bx0=x+.66;else if(dy===1)by1=y+.34;else by0=y+.66;box(bx0,by0,bx1,by1,12,t==='poltrona'?20:t==='cadeira9'?12:18,CB[0],CB[1],CB[2])};
  if(encosto){if(!behind)back();return}
  if(behind)back();box(x+.24,y+.24,x+.76,y+.76,0,12,C[0],C[1],C[2]);if(t==='cadeira7'){const p=up(iso(x+.5,y+.5),12);ctx.strokeStyle='#c9a66b';ctx.lineWidth=1.4;[3,6].forEach(r=>{ctx.beginPath();ctx.ellipse(p[0],p[1],r*1.6,r*.8,0,0,7);ctx.stroke()})}
  if(t==='poltrona'){if(dx)[[y+.18,y+.3],[y+.7,y+.82]].forEach(([a,b])=>box(x+.24,a,x+.76,b,12,6,C[0],C[1],C[2]));else[[x+.18,x+.3],[x+.7,x+.82]].forEach(([a,b])=>box(a,y+.24,b,y+.76,12,6,C[0],C[1],C[2]));const p=up(iso(x+.5,y+.5),13);E(p[0],p[1],10,5,'rgba(255,255,255,.18)',0)}if(!behind)back()}
 else{const hb=t==='cadeira8'?28:t==='cadeira2'?17:19,ladder=t==='cadeira'||t==='cadeira2';
  const e1=dx?[dx===1?x+.29:x+.71,y+.27]:[x+.27,dy===1?y+.29:y+.71],e2=dx?[e1[0],y+.73]:[x+.73,e1[1]];
  const back=()=>{const a=iso(e1[0],e1[1]),b2=iso(e2[0],e2[1]),A0=up(a,12),A1=up(a,12+hb),B0=up(b2,12),B1=up(b2,12+hb),mid=lerp(A1,B1,.5);
   if(ladder){[[A0,A1],[B0,B1]].forEach(([p,q])=>{line([p,q],O,4.6);line([p,q],FR,2.8)});[.45,.75].forEach(f=>{const p=lerp(A0,A1,f),q=lerp(B0,B1,f);line([p,q],O,4);line([p,q],FR,2.4)});ctx.beginPath();ctx.moveTo(A1[0],A1[1]);ctx.quadraticCurveTo(mid[0],mid[1]-6,B1[0],B1[1]);ctx.strokeStyle=O;ctx.lineWidth=6;ctx.stroke();ctx.strokeStyle=t==='cadeira2'?'#2b2b33':C[0];ctx.lineWidth=4;ctx.stroke()}
   else{ctx.beginPath();ctx.moveTo(A0[0],A0[1]);ctx.lineTo(A1[0],A1[1]);ctx.quadraticCurveTo(mid[0],mid[1]-(t==='cadeira8'?14:8),B1[0],B1[1]);ctx.lineTo(B0[0],B0[1]);ctx.closePath();const pc=t==='cadeira8'?'#c1121f':t==='cadeira10'?'#d62828':t==='cadeira3'?'#e63946':'#ff9ec4';ctx.fillStyle=vgrad(A1[1]-8,A0[1],[shade(pc,.25),pc,shade(pc,-.2)]);ctx.fill();ctx.strokeStyle=FR;ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle=O;ctx.lineWidth=1.2;ctx.stroke();
    const m2=lerp(lerp(A0,A1,.6),lerp(B0,B1,.6),.5);if(t==='cadeira5')heart(m2[0],m2[1],.55,'#e63946');else if(t==='cadeira8'){E(mid[0],mid[1]-12,2.8,2.8,'#4fb3ea',1);[A1,B1].forEach(q=>E(q[0],q[1]-1,2.4,2.4,'#ffd23f',1))}else if(t==='cadeira10'){star(m2[0],m2[1],4,'#ffd23f');E(m2[0],m2[1]+5,3,1.6,'#2d6a4f',0)}else if(t==='cadeira3'){ctx.save();ctx.clip();for(let i=0;i<4;i++)for(let j2=0;j2<4;j2++)if((i+j2)%2){const p=lerp(lerp(A0,B0,i/4),lerp(A1,B1,i/4),j2/4);ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(p[0]-2,p[1]-hb/4,4,hb/4)}ctx.restore()}}};
  if(encosto){if(!behind)back();return}
  if(behind)back();
  [[.29,.29],[.71,.29],[.29,.71],[.71,.71]].forEach(([a,b2])=>{const p=iso(x+a,y+b2);line([p,up(p,11)],O,4);line([p,up(p,11)],FR,2.4)});
  box(x+.24,y+.24,x+.76,y+.76,10,3,C[0],C[1],C[2]);
  if(t!=='cadeira'&&t!=='cadeira2'){const p=up(iso(x+.5,y+.5),14);E(p[0],p[1],13,6.4,C[0],1.3);E(p[0]-3,p[1]-1.6,5,2,'rgba(255,255,255,.45)',0);if(t==='cadeira3')[[-5,0],[5,0],[0,-2.5],[0,2.5]].forEach(([a,b2])=>E(p[0]+a,p[1]+b2,2.4,1.2,'#e63946',0))}
  else{const p=up(iso(x+.5,y+.5),13);E(p[0]-3,p[1]-1,6,2,'rgba(255,255,255,.3)',0)}
  if(!behind)back()}
 if(!tb){const bc=up(c,48+Math.sin(T*4)*2);E(bc[0],bc[1],9,9,'#ffd23f',1.6);ctx.fillStyle=O;ctx.font='800 13px "Baloo 2",sans-serif';ctx.textAlign='center';ctx.fillText('!',bc[0],bc[1]+5)}}

