function drawCat(e,p){const tt=T+e.seed,walking=e.path.length>0,bob=walking?Math.abs(Math.sin(tt*10))*1.5:0;const bx=p[0],by=p[1]-bob,d=e.face||1;
 E(bx,p[1],9,3.5,'rgba(0,0,0,.15)',0);ctx.save();ctx.translate(bx,by);ctx.scale(d,1);if(e.st==='eat')ctx.rotate(.18+Math.sin(T*12)*.06);
 const tail=Math.sin(tt*3)*.6;ctx.beginPath();ctx.moveTo(-7,-5);ctx.quadraticCurveTo(-14,-8,-13+tail*5,-17);ctx.strokeStyle=O;ctx.lineWidth=4.4;ctx.lineCap='round';ctx.stroke();ctx.strokeStyle=e.fur;ctx.lineWidth=2.6;ctx.stroke();
 if(e.st==='sleep'){E(0,-5,10,5.5+Math.sin(tt*2)*.6,e.fur,1.4);E(6,-6,5,4.5,e.fur,1.4);line([[4,-6],[6,-6]],O,1);line([[7,-6],[9,-6]],O,1);ctx.restore();const k=(T*.5)%1;ctx.globalAlpha=1-k;ctx.fillStyle=O;ctx.font=`800 ${8+k*4}px "Baloo 2",sans-serif`;ctx.fillText('z',bx+10+k*6,by-14-k*12);ctx.globalAlpha=1;return}
 const sw=walking?Math.sin(tt*10)*2:0;[[-5,sw],[-2,-sw],[3,sw],[6,-sw]].forEach(([a,s])=>line([[a,-4],[a+s,0]],O,2.4));
 E(0,-6,9,5,e.fur,1.4);E(7,-12,5.5,5,e.fur,1.4);P([[3,-15],[4.5,-20],[7,-16]],e.fur,1.2);P([[8,-16],[10.5,-20],[11.5,-14]],e.fur,1.2);
 const bl=((tt*1000)%4000)<150;if(bl)line([[6,-12],[8,-12]],O,1);else{E(6.2,-12.4,.9,1.2,O,0);E(9.4,-12.4,.9,1.2,O,0)}E(8,-10,.9,.6,'#ff8fc0',0);ctx.restore()}

/* ---- cenário ---- */
