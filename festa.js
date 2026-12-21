// Efeitos em coordenadas do mundo e fogos em coordenadas de tela.
const reduzirCafe=matchMedia('(prefers-reduced-motion: reduce)');
function movCafe(){return reduzirCafe.matches}
const pulsosCafe=[],fogosCafe=[];
function pulsoCafe(x,y,c){
 if(movCafe())return;
 if(pulsosCafe.length>=8)pulsosCafe.shift();
 pulsosCafe.push({x,y,c,t:T})
}
function brilhosCafe(){
 ctx.save();
 for(let i=pulsosCafe.length-1;i>=0;i--){
  const b=pulsosCafe[i],u=(T-b.t)/.72;if(u>=1){pulsosCafe.splice(i,1);continue}
  let r=6+50*(1-(1-u)**3);ctx.globalAlpha=(1-u)**2;
  luzCafe(b.x,b.y,r,'#fff6aacc');E(b.x,b.y,r,r*.67,null,0);ctx.strokeStyle=b.c[0];ctx.lineWidth=3*(1-u);ctx.stroke();
  for(let j=0;j<9;j++){let a=j*6.283/9+u*.3;star(b.x+r*Math.cos(a),b.y+.67*r*Math.sin(a),5*(1-u),b.c[j%b.c.length])}
 }
 ctx.restore()
}
function lancarCafe(cols){
 if(fogosCafe.length>=4)return;
 fogosCafe.push({t:T,x:rnd(.22,.78),y:rnd(.16,.35),c:cols,seed:Math.random()*10});if(!movCafe())sfx('subida')
}
function festivalCafe(){
 if(!fogosCafe.length)return;
 ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.lineCap='round';
 for(let i=fogosCafe.length-1;i>=0;i--){
  const f=fogosCafe[i],u=(T-f.t-.52)/1.65,x=f.x*W,y=f.y*H,R=Math.min(W*.26,H*.22,156);
  if(u>=1){fogosCafe.splice(i,1);continue}
  ctx.globalAlpha=1;
  if(u<0){if(!movCafe()){let h=-u*3.17;for(let j=0;j<13;j++){let a=h+j*.018;ctx.globalAlpha=1-j/13;E(x-R*.3*a,y+H*.56*a*a,2,3,'#fff3ad',0)}}continue}
  if(!f.hit){f.hit=true;sfx('fogo')}
  if(movCafe()){ctx.globalAlpha=Math.sin(u*Math.PI)*.7;for(let j=0;j<12;j++)star(x+R*.6*Math.cos(j*.524),y+R*.6*Math.sin(j*.524),5,f.c[j%3]);continue}
  ctx.globalAlpha=(1-u)**2;luzCafe(x,y,R,'#fff1b695');
  for(let j=0;j<56;j++){
   let a=f.seed+j*2.39996,d=R*(j%3===0?.62:1)*(.89+hash(j,1)*.18),dx=d*Math.cos(a),dy=d*Math.sin(a);
   const point=v=>[x+dx*(1-Math.pow(1-v,4)),y+dy*(1-Math.pow(1-v,4))+R*.59*v*v];
   const end=point(u),start=point(Math.max(0,u-.065)),col=f.c[j%f.c.length];
   ctx.globalAlpha=(1-u*u)*(.8+.2*Math.sin(j+u*34));line([start,end],col,2.3-u);if(j%4===0)star(...end,4*(1-u),'#fffbe8')
  }
 }
 ctx.restore()
}
function somFesta(n,t){
 const acorde=(notes,step,dur,vol)=>notes.forEach((m,i)=>{let f=mf(m),a=t+i*step;tone(f,a,dur,'triangle',vol);tone(f*2.003,a+.016,dur*.68,'sine',vol*.34)});
 switch(n){
 case 'subida':tone(390,t,.52,'sine',.095,SG,1680);noise(t,.46,.08,2300);break;
 case 'fogo':tone(144,t,.55,'sine',.43,SG,39);noise(t,.48,.48,320);for(let i=0;i<8;i++)noise(t+.13+i*.046,.077,.105,1800+i*250);break;
 case 'coin':acorde([83,88],.064,.28,.20);break;
 case 'combo':acorde([67,71,74,79,83],.058,.34,.17);break;
 case 'level':tone(131,t,.8,'sine',.3);acorde([60,67,72,76,79,84],.085,.64,.23);[60,64,67].forEach(m=>tone(mf(m),t+.44,.95,'sine',.10));break;
 case 'chave':tone(220,t,.115,'triangle',.34,SG,100);noise(t,.122,.2,950);acorde([72,76,79],.13,.37,.13);break;
 default:{
  const rank=['bronze','prata','ouro','diamante'].indexOf(n);if(rank<0)return false;
  noise(t,.32,.32,550);tone(161,t,.47,'sine',.45,SG,50);
  acorde([60,64,67,72,76,79,84,88,91].slice(0,3+rank*2),.071,.64,.18);
  if(rank>=2)[48,55,64].forEach(m=>tone(mf(m),t+.35,1.1,'sine',.125))
 }}
 return true
}
