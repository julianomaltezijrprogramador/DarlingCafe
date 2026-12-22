// Moedas voando até o cofre: nas mesas (tocando ou sozinhas depois de 20 a 30 s) e em qualquer prêmio pego
(()=>{
 const cofre=()=>{const p=$('pc');return p?p.getBoundingClientRect():{left:innerWidth/2,top:20,width:40,height:30}};
 const naTela=(x,y)=>{const r=cv.getBoundingClientRect();return[r.left+(x-cam.x)*cam.z+W/2,r.top+(y-cam.y)*cam.z+H/2]};
 const ccOrig=collectDrop;
 let iSkip=0,iAnt=null,iToqueT=0,iToqueX=0,iToqueY=0;

 function animar(sx,sy,iN,aoChegar){
  const c=cofre(),ex=c.left+16,ey=c.top+c.height/2;let iChegou=0;
  for(let i=0;i<iN;i++){
   const m=document.createElement('div');m.className='mdVoa';document.body.appendChild(m);
   const ox=sx+(Math.random()*24-12),oy=sy+(Math.random()*12-6),mx=(ox+ex)/2+60+Math.random()*50,my=Math.max(70,(oy+ey)/2-30-Math.random()*40);
   const a=m.animate([
    {transform:`translate(${ox}px,${oy}px) scale(.6)`,opacity:0},
    {transform:`translate(${ox}px,${oy-18}px) scale(1.1)`,opacity:1,offset:.15},
    {transform:`translate(${mx}px,${my}px) scale(1)`,opacity:1,offset:.55},
    {transform:`translate(${ex}px,${ey}px) scale(.55)`,opacity:.9}],{duration:850+i*60,delay:i*70,easing:'cubic-bezier(.45,0,.55,1)',fill:'forwards'});
   a.onfinish=()=>{m.remove();if(++iChegou===1&&aoChegar)aoChegar()};
  }
  if(aoChegar)setTimeout(()=>{if(!iChegou){iChegou=1;aoChegar()}},2500);
 }
 const qtd=v=>LEVE?1:Math.max(3,Math.min(9,3+Math.floor(Math.log10(Math.max(1,v))*1.5)));

 // moedas da mesa: voam e o valor entra quando chegam
 function voar(d,auto){
  d.got=1;const [sx,sy]=naTela(d.x,d.y);
  animar(sx,sy,qtd(d.v),()=>{iSkip+=d.v;ccOrig({...d,got:0},auto)});
 }
 window.mdVoar=d=>{d.hov=1;voar(d,false)};
 collectDrop=function(d,auto){if(!d.got&&!document.hidden&&!(typeof VISITA!=='undefined'&&VISITA))return voar(d,auto);return ccOrig.apply(this,arguments)};

 setInterval(()=>{
  if(!S||typeof SCN==='undefined'||!SCN.drops||(typeof VISITA!=='undefined'&&VISITA)||document.hidden)return;
  for(const d of SCN.drops){if(d.got)continue;d.lim??=20+Math.random()*10;if(d.t>=d.lim)voar(d,true)}
 },400);

 // qualquer outro dinheiro pego com um toque (missões, conquistas, moedores, presentes...) sai de onde a pessoa tocou
 document.addEventListener('pointerdown',e=>{iToqueT=Date.now();iToqueX=e.clientX;iToqueY=e.clientY},true);
 const hudOrig=hud;
 hud=function(){
  hudOrig.apply(this,arguments);
  if(!S||(typeof VISITA!=='undefined'&&VISITA)){iAnt=null;return}
  const c=S.coins;
  if(iAnt!=null&&c>iAnt){const iGanho=c-iAnt,iUsa=Math.min(iSkip,iGanho);iSkip-=iUsa;
   if(iGanho-iUsa>0&&Date.now()-iToqueT<2500&&!document.hidden)animar(iToqueX,iToqueY,qtd(iGanho-iUsa))}
  else if(iAnt!=null&&c<iAnt)iSkip=0;
  iAnt=c;
 };
})();
