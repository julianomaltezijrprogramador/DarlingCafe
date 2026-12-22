/* ---- personagens (estilo chibi) ---- */
function drawPerson(bx,by,L,A){const Of=OUTF[L.out]||OUTF.casual,cas=L.out==='casual';const top=cas?L.shirt:Of.top,bot=cas?L.pants:Of.bot,fem=L.g==='f',skirt=fem,longDress=fem&&(L.out==='gala'||L.out==='princesa');
 const sw=A.walk?Math.sin(A.ph*9)*3.4:0,hy=by-39,tw=fem?8:10.5;
 if(!A.sit)E(bx,by,11,4,'rgba(0,0,0,.18)',0);
 if(Of.wings==='dragao'){const fl=Math.sin(T*8+A.ph)*.12;[-1,1].forEach(d=>{ctx.save();ctx.translate(bx+d*5,by-24);ctx.rotate(d*(.35+fl));P([[0,0],[d*16,-10],[d*13,-2],[d*17,2],[d*10,4]],'#2d6a4f',1.3);ctx.restore()})}
 else if(Of.wings){const fl=Math.sin(T*10+A.ph)*.15;[-1,1].forEach(d=>{ctx.save();ctx.translate(bx+d*4,by-24);ctx.rotate(d*(.45+fl));E(d*10,-5,10,6,'rgba(205,235,255,.8)',1.2);E(d*8,5,7,4.5,'rgba(255,210,240,.8)',1.2);ctx.restore()})}
 if(Of.tail){const tw=Math.sin(T*3+A.ph)*.5;if(Of.tail==='gato'){ctx.beginPath();ctx.moveTo(bx+5,by-12);ctx.quadraticCurveTo(bx+16,by-12+tw*4,bx+15+tw*6,by-26);ctx.lineWidth=5.4;ctx.strokeStyle=O;ctx.lineCap='round';ctx.stroke();ctx.lineWidth=3.2;ctx.strokeStyle=top;ctx.stroke()}else if(Of.tail==='dragao'){ctx.beginPath();ctx.moveTo(bx+5,by-10);ctx.quadraticCurveTo(bx+18,by-6+tw*3,bx+20+tw*4,by-18);ctx.lineWidth=6.4;ctx.strokeStyle=O;ctx.lineCap='round';ctx.stroke();ctx.lineWidth=4.2;ctx.strokeStyle='#52b788';ctx.stroke();P([[bx+19+tw*4,by-17],[bx+25+tw*4,by-22],[bx+22+tw*4,by-13]],'#ffd23f',1)}else if(Of.tail==='raposa'){ctx.save();ctx.translate(bx+7,by-13);ctx.rotate(-.7+tw*.4);E(7,-3,10,5.5,'#f4a261',1.4);E(14,-4,4,3,'#fff',0);ctx.restore()}else E(bx+8,by-12+tw,4.2,4.2,Of.tail==='pompom'&&L.out==='urso'?'#c48a5a':'#fff',1.4)}
 if(L.acc==='mochila'){rr(bx+4,by-30,11,15,3,'#3a86ff',1.4);rr(bx+6,by-23,7,4,1.5,'#2b6fd6',0)}
 if(L.hs==='longo')rr(bx-12.5,hy-6,25,26,10,L.hc,1.5);
 if(L.hs==='rabo'){const s2=Math.sin(T*3+A.ph)*2+(A.walk?Math.sin(A.ph*9)*2:0);ctx.beginPath();ctx.ellipse(bx+12+s2*.3,hy+4,4.6,10,.3+s2*.03,0,7);ctx.fillStyle=L.hc;ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.5;ctx.stroke()}
 if(L.hs==='cacheado')[[-11,4],[11,4],[-9,10],[9,10]].forEach(([a,b])=>E(bx+a,hy+b,5.6,5.6,L.hc,1.4));
 const leg=(x0,x1,y1)=>{line([[x0,by-9],[x1,y1]],O,6);line([[x0,by-9],[x1,y1]],skirt?L.skin:bot,3.8);E(x1,y1+1,3.4,2.2,L.out==='gala'?'#2b2b33':cas?'#5a3a2a':'#3a2a20',1.2)};
 if(!longDress&&!A.sf&&!A.costas){if(!A.sit){leg(bx-3.5,bx-3.5-sw,by-2);leg(bx+3.5,bx+3.5+sw,by-2)}else{leg(bx-4,bx-5,by-4);leg(bx+4,bx+5,by-4)}}
 if(skirt&&!longDress&&!A.sf)P([[bx-8,by-20],[bx+8,by-20],[bx+11.5,by-9],[bx-11.5,by-9]],bot,1.5);
 if(longDress){if(!A.sf)P([[bx-8,by-20],[bx+8,by-20],[bx+12,by-(A.costas?8:1)],[bx-12,by-(A.costas?8:1)]],bot,1.5);for(let i=0;i<4;i++){const k=(T*2+i*.7)%1;if(k<.5)star(bx-7+i*5,by-14+(i%2)*6,2.4*Math.sin(k*Math.PI*2),'#fff')}}
 let la=[bx-11+sw*.8,by-13],ra=[bx+11-sw*.8,by-13];
 if(A.carry)ra=[bx+12,by-34];
 if(A.eat){const k=(Math.sin(T*5+A.ph)+1)/2;ra=[bx+9-k*5,by-15-k*16]}
 if(A.stir){const k=T*8;ra=[bx+11+Math.cos(k)*3,by-22+Math.sin(k)*2];la=[bx-11,by-18]}
 if(A.happy){la=[bx-13,by-35+Math.sin(T*20)*2];ra=[bx+13,by-35-Math.sin(T*20)*2]}
 const arm=q=>{const sx=bx+(q[0]<bx?1-tw:tw-1);line([[sx,by-24],q],O,6);line([[sx,by-24],q],L.out==='urso'||L.out==='gatinho'?top:top,3.8);E(q[0],q[1],2.6,2.6,L.skin,1.2)};
 arm(la);
 rr(bx-tw,by-28,tw*2,longDress||skirt?10:19,fem?6:4,hgrad(bx-tw,bx+tw,[shade(top,-.12),shade(top,.14),top,shade(top,-.23)]),1.35);if(!(skirt||longDress))rr(bx-tw,by-14,tw*2,5,3,'rgba(0,0,0,.08)',0);
 E(bx-4,by-24,2.4,3.6,'rgba(255,255,255,.35)',0);if(Of.glitter)for(let i=0;i<3;i++){const k=(T*2+i*.33)%1;if(k<.5)star(bx-5+i*5,by-22+(i%2)*6,2.6*Math.sin(k*Math.PI*2),'#fff')}
 const ap=Of.ap;
 if(L.out==='garcom'){P([[bx-9,by-26],[bx-4,by-27],[bx-3,by-12],[bx-9,by-12]],'#2b2b33',0);P([[bx+9,by-26],[bx+4,by-27],[bx+3,by-12],[bx+9,by-12]],'#2b2b33',0);P([[bx-4,by-28],[bx+4,by-25],[bx+4,by-28],[bx-4,by-25]],'#e63946',1);rr(bx-7,by-15,14,8,2,'#fbfbf8',1.2)}
 else if(ap){rr(bx-6.5,by-23,13,skirt||longDress?16:14,3,hgrad(bx-7,bx+7,[shade(ap,.16),ap,shade(ap,-.25)]),1.25);
 rr(bx-4.5,by-15,9,5,1.8,shade(ap,-.17),.6);line([[bx-3.5,by-14],[bx+3.5,by-14]],'#ffda94',.6);
 for(const d of [-1,1])E(bx+4*d,by-21,1,1,'#ffd38a',.55);
 E(bx,by-18.2,1.9,2.25,'#ffebbe',0);line([[bx+.4,by-20],[bx-.45,by-18],[bx+.4,by-16.5]],ap,.7);line([[bx-6,by-23],[bx-4,by-28]],ap,1.6);line([[bx+6,by-23],[bx+4,by-28]],ap,1.6);if(L.out==='retro'){P([[bx-5,by-28],[bx,by-25],[bx+5,by-28]],'#fff',1)}}
 if(Of.trim){rr(bx-tw,by-16,tw*2,3.4,1.5,'#2b2b33',0);rr(bx-2.4,by-16.6,4.8,4.6,1,'#ffd23f',.8);P([[bx-6,by-28],[bx+6,by-28],[bx+4,by-25],[bx-4,by-25]],'#fbfbf8',1)}
 if(Of.collar){P([[bx-6,by-28],[bx+6,by-28],[bx,by-21]],'#3a86ff',1.2);P([[bx-1.5,by-21],[bx+1.5,by-21],[bx,by-17]],'#e63946',0)}
 if(L.out==='camiseta'){rr(bx-3,by-22,6,6,1.5,'#fff',1);ctx.beginPath();ctx.arc(bx+3.6,by-19,1.6,-1.4,1.4);ctx.stroke()}
 if(L.out==='caipira'){ctx.globalAlpha=.35;for(let i=-6;i<=6;i+=4)line([[bx+i,by-27],[bx+i,by-11]],'#fbfbf8',1.4);line([[bx-8,by-22],[bx+8,by-22]],'#fbfbf8',1.4);line([[bx-8,by-16],[bx+8,by-16]],'#fbfbf8',1.4);ctx.globalAlpha=1;P([[bx-3,by-28],[bx+3,by-28],[bx,by-24]],'#ffd23f',1)}
 if(L.out==='chef'){[-3,3].forEach(a=>[-23,-19,-15].forEach(b=>E(bx+a,by+b,1,1,O,0)));P([[bx-5,by-28],[bx+5,by-28],[bx,by-23]],'#e63946',1)}
 if(L.out==='gatinho'){E(bx,by-18,3,2.6,'#fff',1);[-3,0,3].forEach(a=>E(bx+a,by-22.5,1.2,1.2,'#fff',.8))}
 if(L.out==='coelho')[-6,-2,2,6].forEach(a=>E(bx+a,by-27,2.6,2.6,'#fff',1));
 if(L.out==='dragao')E(bx,by-17,4.6,4.6,'#ffd23f',1);
 if(L.out==='urso')E(bx,by-17,5,5,'#e8d5b5',1);
 if(L.out==='gala'&&!fem){P([[bx-4,by-28],[bx+4,by-28],[bx,by-16]],'#fbfbf8',1);P([[bx-4,by-28],[bx+4,by-25],[bx+4,by-28],[bx-4,by-25]],'#2b2b33',1)}
 if(cas&&!skirt)line([[bx-3,by-28],[bx,by-25],[bx+3,by-28]],shade(top,-.3),1.4);
 // sentado: coxas sobre o assento, joelhos dobrados e pés no chão, virados para a mesa
 if(A.sf){const f=A.sf,pe=L.out==='gala'?'#2b2b33':cas?'#5a3a2a':'#3a2a20',pn=skirt?L.skin:bot;
  for(const [h,d] of [[f*3.5,-1.4],[-f*3.2,1.6]]){const hx=bx+h,kx=bx+h+f*8.5,ky=by-6.5+d;
   line([[kx,ky],[kx+f*.6,by+4.5+d]],O,6);line([[kx,ky],[kx+f*.6,by+4.5+d]],longDress?bot:pn,3.8);E(kx+f*1.6,by+6+d,3.8,2.3,pe,1.2);
   line([[hx,by-10.5+d*.5],[kx,ky]],O,8);line([[hx,by-10.5+d*.5],[kx,ky]],bot,5.6)}
  if(skirt){const a=[bx,by-12.5],b=[bx+f*7,by-9];line([a,b],O,15.5);line([a,b],bot,12.8);line([[bx-5,by-16.5],[bx+f*5,by-14]],'rgba(255,255,255,.22)',1.6)}}
 arm(ra);
 if(A.carry){E(ra[0],ra[1]-2,12,4.2,'#c9d1d9',1.4);dish(A.carry,ra[0],ra[1]-4,.72,true)}
 if(A.eat)line([[ra[0],ra[1]],[ra[0]+3,ra[1]-6]],'#9aa0a6',1.6);
 if(A.stir){line([[ra[0],ra[1]],[ra[0]+2,ra[1]-12]],'#c98d5c',2)}
 /* Cabeça em camada independente, com o pivô abaixo da franja. */
 ctx.save();ctx.translate(bx,hy);ctx.scale(1.12,1.105);ctx.translate(-bx,-hy);
 const face=A.mood==='bravo'?'#ffb0a8':L.skin;
 if(Of.ears==='urso')[-9,9].forEach(a=>{E(bx+a,hy-9,4.6,4.6,'#a0673f',1.4);E(bx+a,hy-9,2.2,2.2,'#e8d5b5',0)});
 for(const d of [-1,1]) E(bx+d*11,hy+2,2.1,2.65,shade(face,-.09),1.1);
 E(bx,hy,11.6,11,vgrad(hy-8,hy+11,[shade(face,.16),face,shade(face,-.14)]),1.35);
 const hc=L.hc;
 if(A.costas){ctx.beginPath();ctx.arc(bx,hy-1,12.3,Math.PI*.93,Math.PI*2.07);ctx.quadraticCurveTo(bx+10.6,hy+7.4,bx+6,hy+8.4);ctx.quadraticCurveTo(bx+3,hy+7.6,bx,hy+9.4);ctx.quadraticCurveTo(bx-3,hy+7.6,bx-6,hy+8.4);ctx.quadraticCurveTo(bx-10.6,hy+7.4,bx-12,hy+1.7);ctx.closePath();ctx.fillStyle=vgrad(hy-13,hy+9,[shade(hc,.24),hc,shade(hc,-.27)]);ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.35;ctx.stroke();
  if(L.hs==='longo')rr(bx-12.4,hy-2,24.8,23,9,hc,1.4);
  for(const [a,b,k] of [[-6,-3,5],[-2.6,-5,4],[2.4,-4.5,5],[6.4,-2.5,4.5]]){ctx.beginPath();ctx.moveTo(bx+a*.75,hy+b);ctx.quadraticCurveTo(bx+a,hy+b+k*.5,bx+a*1.02,hy+b+k);ctx.strokeStyle=shade(hc,-.32);ctx.lineWidth=.9;ctx.stroke()}
  E(bx-4,hy-8,3.4,1.6,'rgba(255,255,255,.35)',0);
  if(L.hs==='rabo'){const s2=Math.sin(T*2+A.ph)*1.5;ctx.beginPath();ctx.ellipse(bx+s2*.4,hy+9,4.8,11,s2*.03,0,7);ctx.fillStyle=hc;ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.4;ctx.stroke()}}
 else{
 E(bx,hy+4,.85,.48,shade(face,-.23),0);
 E(bx-7,hy+5,2.4,1.4,'rgba(255,120,150,.45)',0);E(bx+7,hy+5,2.4,1.4,'rgba(255,120,150,.45)',0);
 const tilt=A.look||0,blink=((T+A.ph)*1000%3400)<130;
 if(blink){line([[bx-6+tilt,hy+2],[bx-2.5+tilt,hy+2]],O,1.5);line([[bx+2.5+tilt,hy+2],[bx+6+tilt,hy+2]],O,1.5)}
 else{[-4.2,4.2].forEach(a=>{E(bx+a+tilt,hy+1.5,fem?2.55:2.12,fem?3.36:2.9,vgrad(hy-2,hy+5,['#261827','#422531','#ac5b36']),0);E(bx+a+.65+tilt,hy+.25,1.04,1.04,'#fff',0);E(bx+a-.6+tilt,hy+2.8,.45,.45,'#fff',0)});if(fem)[-1,1].forEach(d=>{line([[bx+d*6.3+tilt,hy-.2],[bx+d*8.4+tilt,hy-1.6]],O,1.4);line([[bx+d*5.6+tilt,hy-1.2],[bx+d*7+tilt,hy-3.2]],O,1.3)})}
 const m=A.mood;
 if(A.eat){const o2=Math.abs(Math.sin(T*10+A.ph));E(bx+tilt,hy+6.4,1.9,.6+o2*1.5,'#8b3a3a',0)}
 else if(m==='bravo'){ctx.beginPath();ctx.arc(bx,hy+9,2.8,Math.PI*1.15,Math.PI*1.85);ctx.strokeStyle=O;ctx.lineWidth=1.4;ctx.stroke();line([[bx-6,hy-3],[bx-2.5,hy-1.6]],O,1.3);line([[bx+6,hy-3],[bx+2.5,hy-1.6]],O,1.3)}
 else if(m==='tenso')line([[bx-2.2,hy+6.4],[bx+2.2,hy+6.4]],O,1.4);
 else if(m==='feliz'){ctx.beginPath();ctx.arc(bx,hy+4.6,3,.15,Math.PI-.15);ctx.fillStyle='#c0504d';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.2;ctx.stroke()}
 else{ctx.beginPath();ctx.arc(bx,hy+5,2.6,.2,Math.PI-.2);ctx.strokeStyle=fem?'#d9466f':O;ctx.lineWidth=fem?1.8:1.4;ctx.stroke()}
 /* cabelo frente */
 ctx.beginPath();ctx.arc(bx,hy-1,12.4,Math.PI*1.03,Math.PI*1.97);ctx.quadraticCurveTo(bx+8,hy-4,bx+3,hy-3);ctx.quadraticCurveTo(bx-2,hy-7,bx-6,hy-2);ctx.quadraticCurveTo(bx-9,hy-2,bx-12.2,hy+2);ctx.closePath();ctx.fillStyle=vgrad(hy-14,hy,[shade(hc,.24),hc,shade(hc,-.27)]);ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.35;ctx.stroke();
 for(const d of [-1,1]){ctx.beginPath();ctx.moveTo(bx+d*2,hy-12);ctx.quadraticCurveTo(bx+d*7,hy-11,bx+d*9,hy-7);ctx.strokeStyle=shade(hc,.36);ctx.lineWidth=.85;ctx.stroke()}
 E(bx-4,hy-8,3.4,1.6,'rgba(255,255,255,.35)',0);if(!fem){const bc=shade(L.hc,-.3);line([[bx-6.8,hy-1.4],[bx-2.4,hy-2.2]],bc,2.2);line([[bx+2.4,hy-2.2],[bx+6.8,hy-1.4]],bc,2.2)}
 }
 if(L.hs==='longo'&&!A.costas){rr(bx-13,hy-2,5,16,3,hc,1.4);rr(bx+8,hy-2,5,16,3,hc,1.4)}
 if(L.hs==='coque'){E(bx,hy-13,5.6,5.2,hc,1.5);rr(bx-4,hy-10,8,2.4,1,'#ff8fc0',1)}
 if(L.hs==='cacheado')[[-10,-6],[-5,-11],[1,-12],[7,-10],[11,-5]].forEach(([a,b])=>E(bx+a,hy+b,4.6,4.6,hc,1.3));
 if(L.hs==='espetado'){ctx.beginPath();ctx.moveTo(bx-11,hy-5);for(let i=0;i<5;i++){ctx.lineTo(bx-9+i*5,hy-15-(i%2)*3);ctx.lineTo(bx-6.5+i*5,hy-9)}ctx.lineTo(bx+11,hy-5);ctx.closePath();ctx.fillStyle=hc;ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.4;ctx.stroke()}
 if(L.hs==='rabo')E(bx+(A.costas?0:10),hy-(A.costas?1:6),2.2,2.2,'#ff8fc0',1);
 /* chapéus e orelhas */
 const hat=Of.hat;
 if(hat==='chef'){rr(bx-8,hy-15,16,6,2,'#fbfbf8',1.4);[[-6,-19],[0,-22],[6,-19]].forEach(([a,b])=>E(bx+a,hy+b,6,5.4,'#fbfbf8',1.4));rr(bx-8,hy-15,16,6,2,'#fbfbf8',1.4)}
 else if(hat==='palha'){E(bx,hy-9,19,5,'#e9c46a',1.4);ctx.beginPath();ctx.ellipse(bx,hy-11,10,8,0,Math.PI,0);ctx.fillStyle='#e9c46a';ctx.fill();ctx.stroke();rr(bx-10,hy-13,20,3,1,'#e63946',0)}
 else if(hat==='gorro'){ctx.beginPath();ctx.ellipse(bx,hy-7,12,9,0,Math.PI,0);ctx.fillStyle='#2d6a4f';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.4;ctx.stroke();rr(bx-12.5,hy-8,25,4,2,'#40916c',1.2);E(bx,hy-17,3,3,'#fbfbf8',1.2)}
 else if(hat==='oculosdisco'){[-4.4,4.4].forEach(a=>star(bx+a,hy+1.6,6.4,'#ff6fb5'));line([[bx-1.4,hy+1],[bx+1.4,hy+1]],O,1.2)}
 else if(hat==='noel'){ctx.beginPath();ctx.moveTo(bx-11,hy-7);ctx.quadraticCurveTo(bx-2,hy-24,bx+12+Math.sin(T*3)*1.5,hy-18);ctx.lineTo(bx+10,hy-7);ctx.closePath();ctx.fillStyle='#d62828';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.4;ctx.stroke();rr(bx-12.5,hy-9,25,5,2.5,'#fbfbf8',1.2);E(bx+12+Math.sin(T*3)*1.5,hy-18,3.2,3.2,'#fbfbf8',1.2)}
 else if(hat==='coroa'){P([[bx-8,hy-9],[bx-8,hy-18],[bx-4,hy-13],[bx,hy-20],[bx+4,hy-13],[bx+8,hy-18],[bx+8,hy-9]],'#ffd23f',1.3);E(bx,hy-13,1.8,1.8,'#e63946',0);E(bx-5,hy-11,1.2,1.2,'#3a86ff',0);E(bx+5,hy-11,1.2,1.2,'#3a86ff',0)}
 else if(hat==='flor'){for(let i=0;i<6;i++){const a=Math.PI*(1.05+i*.18);E(bx+Math.cos(a)*11.5,hy-1+Math.sin(a)*10.5,3.2,3.2,['#ff8fc0','#ffd23f','#fff','#ff8fc0','#cdb4f0','#ffd23f'][i],1)}}
 else if(hat==='marujo'){ctx.beginPath();ctx.ellipse(bx,hy-9,11,6,0,Math.PI,0);ctx.fillStyle='#fbfbf8';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.4;ctx.stroke();rr(bx-11,hy-10,22,3.5,1.5,'#1d3557',1)}
 else if(hat==='tiara'){ctx.beginPath();ctx.arc(bx,hy-1,12.6,Math.PI*1.15,Math.PI*1.85);ctx.strokeStyle='#fbfbf8';ctx.lineWidth=3;ctx.stroke();P([[bx-1,hy-13],[bx-6,hy-17],[bx-6,hy-10]],'#fbfbf8',1);P([[bx+1,hy-13],[bx+6,hy-17],[bx+6,hy-10]],'#fbfbf8',1)}
 if(L.out==='gala'&&fem){P([[bx-5,hy-11],[bx-3,hy-16],[bx,hy-12],[bx+3,hy-16],[bx+5,hy-11]],'#ffd23f',1.1);E(bx,hy-13,1,1,'#e63946',0)}
 if(Of.ears==='chifre')[-1,1].forEach(d=>P([[bx+d*4,hy-9],[bx+d*8,hy-19],[bx+d*9.5,hy-8]],'#ffd23f',1.3));
 if(Of.ears==='gato'||Of.ears==='raposa')[-1,1].forEach(d=>{const ex=bx+d*7;P([[ex-4*d,hy-8],[ex+1*d,hy-19],[ex+5*d,hy-7]],Of.ears==='raposa'?'#f4a261':L.out==='gatinho'?'#ffafcc':hc,1.4);P([[ex-2*d,hy-9],[ex+.8*d,hy-15.5],[ex+3*d,hy-8.5]],Of.ears==='raposa'?'#fff':'#ff8fc0',0)});
 if(Of.ears==='coelho')[-1,1].forEach(d=>{const ex=bx+d*5,wob=Math.sin(T*2.5+d+A.ph)*.08;ctx.save();ctx.translate(ex,hy-9);ctx.rotate(d*.18+wob);E(0,-11,3.8,11,'#fbfbf8',1.4);E(0,-11,1.8,8,'#ffb3c6',0);ctx.restore()});
 if(A.costas&&/^oculos/.test(L.acc||'')){}
 else if(L.acc==='oculos'){[-4.2,4.2].forEach(a=>{ctx.beginPath();ctx.arc(bx+a,hy+1.6,3.1,0,7);ctx.strokeStyle=O;ctx.lineWidth=1.1;ctx.stroke()});line([[bx-1.1,hy+1.4],[bx+1.1,hy+1.4]],O,1)}
 else if(L.acc==='oculosescuros'){[-4.4,4.4].forEach(a=>rr(bx+a-3.4,hy-.6,6.8,4.4,1.8,'#1a1a22',1));line([[bx-1,hy+.6],[bx+1,hy+.6]],O,1);E(bx-5.6,hy+.4,1.2,.7,'rgba(255,255,255,.7)',0)}
 else if(L.acc==='boina'){E(bx-2,hy-9,12.5,4.6,'#c1121f',1.4);E(bx+5,hy-13,2,2,'#c1121f',1)}
 else if(L.acc==='detetive'){E(bx,hy-8,16,4,'#6b4a33',1.4);rr(bx-9,hy-18,18,10,4,'#6b4a33',1.4);rr(bx-9,hy-11.5,18,2.6,1,'#2b2b33',0)}
 if(fem&&!hat&&!Of.ears&&L.acc!=='boina'&&L.acc!=='detetive'){const x0=bx+9,y0=hy-9;P([[x0,y0],[x0-6.5,y0-4.5],[x0-6.5,y0+4.5]],'#ff6fae',1.2);P([[x0,y0],[x0+6.5,y0-4.5],[x0+6.5,y0+4.5]],'#ff6fae',1.2);E(x0,y0,2.2,2.2,'#ff94c2',1)};if(L.oc==='pixel'&&!A.costas&&window.pixelOculos)pixelOculos(bx,hy+1.6,.98);ctx.restore()}
function lookOf(e){return e.look}
