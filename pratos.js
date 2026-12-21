/* ---- pratos ---- */
function dish(id,x,y,s=1,anim){ctx.save();ctx.translate(x,y);ctx.scale(s,s);E(0,2,12,5,'#fff',1.4);E(0,1.2,8,3,'#f1ece2',0);
 switch(id){
 case'cafe':case'cappuccino':rr(-5,-11,10,11,2,'#fff',1.4);ctx.beginPath();ctx.arc(6,-6,3,-1.4,1.4);ctx.strokeStyle=O;ctx.lineWidth=1.4;ctx.stroke();E(0,-11,5,1.8,id==='cafe'?'#5a3218':'#f3dfc0',1.2);if(id==='cappuccino')heart(0,-11.2,.28,'#8b5a3c');break;
 case'paodequeijo':[[-5,-2],[5,-2],[0,-6]].forEach(([a,b])=>{E(a,b,4.6,4,'#f2c14e',1.3);E(a-1.4,b-1.4,1.2,.9,'#fff3c4',0)});break;
 case'coxinha':ctx.beginPath();ctx.moveTo(0,-14);ctx.quadraticCurveTo(9,-2,6,1);ctx.quadraticCurveTo(0,4,-6,1);ctx.quadraticCurveTo(-9,-2,0,-14);ctx.fillStyle='#e08a3c';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.3;ctx.stroke();E(-2,-6,1.4,2.4,'#ffc078',0);break;
 case'bolo':P([[-8,0],[8,0],[8,-9],[-8,-9]],'#6b3a2a',1.3);P([[-8,-5],[8,-5],[8,-6.5],[-8,-6.5]],'#ff8fc0',0);E(0,-11,2.6,2.6,'#e63946',1.2);E(-.8,-11.8,.8,.6,'#fff',0);break;
 case'brigadeiro':[[-5,-2],[5,-2],[0,-2],[-2.5,-6],[2.5,-6]].forEach(([a,b])=>E(a,b,3.6,3.4,'#4a2a1a',1.1));['#ffd23f','#ff8fc0','#7ed08a'].forEach((c,i)=>{ctx.fillStyle=c;[[-5,-4],[4,-3],[0,-7],[2,-1],[-3,-6]].forEach(([a,b],j)=>{if(j%3===i)ctx.fillRect(a,b,1.3,1.3)})});break;
 case'pastel':ctx.beginPath();ctx.moveTo(-10,0);ctx.quadraticCurveTo(0,-14,10,0);ctx.closePath();ctx.fillStyle='#e9b44c';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.3;ctx.stroke();for(let i=-7;i<=7;i+=3.5)line([[i,-1],[i*1.05,-3]],'#b5762b',1);break;
 case'croissant':ctx.beginPath();ctx.moveTo(-11,-2);ctx.quadraticCurveTo(-6,-13,0,-11);ctx.quadraticCurveTo(6,-13,11,-2);ctx.quadraticCurveTo(0,-6,-11,-2);ctx.fillStyle='#e9a23b';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.3;ctx.stroke();[-4,0,4].forEach(a=>line([[a,-10],[a*1.2,-5]],'#b5762b',1));break;
 case'pizza':E(0,-2,11,5.5,'#f4c06a',1.3);E(0,-2.6,9,4.4,'#e63946',0);[[-4,-3],[3,-1],[1,-5],[-1,0],[5,-4]].forEach(([a,b])=>E(a,b,1.6,1,'#ffd23f',0));line([[0,-2.6],[9,-2.6]],'#b5762b',1);line([[0,-2.6],[-4,1.4]],'#b5762b',1);break;
 case'torta':P([[-9,0],[9,0],[0,-10]],'#d9a066',1.3);line([[-5,-4],[5,-4]],'#a86f3c',1.2);line([[-3,-7],[3,-7]],'#a86f3c',1.2);line([[-2,0],[1,-9]],'#a86f3c',1);line([[3,0],[-1,-9]],'#a86f3c',1);break;
 case'suco':P([[-5,-15],[5,-15],[4,1],[-4,1]],'#ff9f1c',1.3);P([[-5,-15],[5,-15],[4.8,-12],[-4.8,-12]],'#ffd8a8',0);line([[2,-15],[5,-21]],'#e63946',1.6);E(-4,-15,3,3,'#ffd23f',1);break;
 case'sorvete':P([[-4,-6],[4,-6],[0,3]],'#e9b44c',1.2);E(0,-9,5,4.5,'#fbfbf8',1.2);E(0,-14,4.5,4,'#ffafcc',1.2);E(1,-18,1.6,1.6,'#e63946',.8);break;
 case'milkshake':P([[-5,-14],[5,-14],[3.5,1],[-3.5,1]],'#ff8fc0',1.3);E(0,-15,5.6,2.8,'#fff',1);E(0,-17,3.6,2.4,'#fff',1);E(0,-20,1.6,1.6,'#e63946',.8);line([[2,-15],[4,-24]],'#3a86ff',1.4);break;
 case'pudim':ctx.beginPath();ctx.moveTo(-9,0);ctx.lineTo(-6,-9);ctx.quadraticCurveTo(0,-11,6,-9);ctx.lineTo(9,0);ctx.closePath();ctx.fillStyle='#f6c66b';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.3;ctx.stroke();E(0,-9,6,2,'#8b4513',0);P([[-6,-9],[-5,-5],[-4,-8.5]],'#8b4513',0);P([[4,-8.5],[5,-5],[6,-9]],'#8b4513',0);break;
 case'acai':ctx.beginPath();ctx.ellipse(0,-3,10,5,0,0,Math.PI);ctx.closePath();ctx.fillStyle='#fbfbf8';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.3;ctx.stroke();E(0,-3,9,3.6,'#6a2c70',1);[[-4,-4],[3,-3]].forEach(([a,b])=>E(a,b,2.4,1.4,'#fff3c4',.8));E(0,-5,1.6,1.6,'#e63946',0);break;
 case'panqueca':[0,-3,-6].forEach(h=>E(0,h,9,3.4,'#e9b44c',1.2));E(0,-7,6,2,'#a0522d',0);E(1,-9,2,1.4,'#fff',0);break;
 case'feijoada':ctx.beginPath();ctx.ellipse(0,-3,11,5,0,0,Math.PI);ctx.closePath();ctx.fillStyle='#8b5a3c';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.3;ctx.stroke();E(0,-3,10,4,'#3a2a20',1);[[-4,-4],[3,-3],[0,-5]].forEach(([a,b])=>E(a,b,1.6,1.2,'#7a4a28',0));E(4,-5,1.4,1,'#52b788',0);break;
 case'choco':rr(-6,-12,12,12,3,'#d62828',1.4);ctx.beginPath();ctx.arc(7,-6,3,-1.4,1.4);ctx.strokeStyle=O;ctx.lineWidth=1.4;ctx.stroke();E(0,-12,6,2,'#6b3a2a',1.1);[[-2.5,-13.5],[1.5,-14],[3,-12.6]].forEach(([a,b])=>rr(a-1.6,b-1.6,3.2,3.2,1,'#fff',.8));line([[-6,-6],[6,-6]],'#fff',1.4);break;
 case'panetone':ctx.beginPath();ctx.moveTo(-9,0);ctx.lineTo(-9,-8);ctx.quadraticCurveTo(-9,-16,0,-16);ctx.quadraticCurveTo(9,-16,9,-8);ctx.lineTo(9,0);ctx.closePath();ctx.fillStyle='#e9b44c';ctx.fill();ctx.strokeStyle=O;ctx.lineWidth=1.3;ctx.stroke();P([[-9,-5],[9,-5],[9,0],[-9,0]],'#c1121f',1);[[-4,-11,'#e63946'],[3,-12,'#52b788'],[0,-8,'#ffd23f'],[5,-8,'#e63946']].forEach(([a,b,cl])=>E(a,b,1.2,1.2,cl,0));E(-3,-13,3,1.2,'rgba(255,255,255,.5)',0);break;
 case'rabanada':[[-5,-2],[4,-3],[0,-7]].forEach(([a,b])=>{rr(a-6,b-4,12,7,3,'#d9a066',1.2);ctx.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<5;i++)ctx.fillRect(a-4+i*2,b-3+(i%2),1,1)});break;
 case'lasanha':P([[-9,1],[9,1],[9,-7],[-9,-7]],'#f4a261',1.3);P([[-9,-3],[9,-3],[9,-4.5],[-9,-4.5]],'#e63946',0);P([[-9,-7],[9,-7],[9,-8.5],[-9,-8.5]],'#ffd23f',0);E(-3,-8,1.6,.8,'#7ed08a',0);break}
 if(anim){if(HOT.includes(id))steam(0,-13,.8,x*.01);else{const k=(T*1.3+x*.03)%2;if(k<.5)star(6,-10,4*Math.sin(k*Math.PI*2),'#fff7b0')}}
 ctx.restore()}

