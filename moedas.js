// Moedas esquecidas na mesa voam sozinhas para o cofre depois de 20 a 30 segundos
(()=>{
 const cofre=()=>{const p=$('pc');return p?p.getBoundingClientRect():{left:innerWidth/2,top:20,width:40,height:30}};
 const naTela=(x,y)=>{const r=cv.getBoundingClientRect();return[r.left+(x-cam.x)*cam.z+W/2,r.top+(y-cam.y)*cam.z+H/2]};
 const ccOrig=collectDrop;

 function voar(d){
  d.got=1;
  const [sx,sy]=naTela(d.x,d.y),c=cofre(),ex=c.left+16,ey=c.top+c.height/2,iN=Math.min(6,3+Math.floor(d.v/40));
  let iChegou=0;
  for(let i=0;i<iN;i++){
   const m=document.createElement('div');m.className='mdVoa';document.body.appendChild(m);
   const ox=sx+(Math.random()*24-12),oy=sy+(Math.random()*12-6),mx=(ox+ex)/2+60+Math.random()*50,my=Math.max(70,(oy+ey)/2-30-Math.random()*40);
   const a=m.animate([
    {transform:`translate(${ox}px,${oy}px) scale(.6)`,opacity:0},
    {transform:`translate(${ox}px,${oy-18}px) scale(1.1)`,opacity:1,offset:.15},
    {transform:`translate(${mx}px,${my}px) scale(1)`,opacity:1,offset:.55},
    {transform:`translate(${ex}px,${ey}px) scale(.55)`,opacity:.9}],{duration:900+i*70,delay:i*80,easing:'cubic-bezier(.45,0,.55,1)',fill:'forwards'});
   a.onfinish=()=>{m.remove();if(++iChegou===1){ccOrig({...d,got:0},true)}};
  }
  setTimeout(()=>{if(!iChegou){iChegou=1;ccOrig({...d,got:0},true)}},2500);
 }

 collectDrop=function(d,auto){if(auto&&!d.got&&!document.hidden)return voar(d);return ccOrig.apply(this,arguments)};

 setInterval(()=>{
  if(!S||typeof SCN==='undefined'||!SCN.drops||(typeof VISITA!=='undefined'&&VISITA)||document.hidden)return;
  for(const d of SCN.drops){if(d.got)continue;d.lim??=20+Math.random()*10;if(d.t>=d.lim)voar(d)}
 },400);
})();
