// Amigos da lista visitam o café a cada 5 a 10 minutos: vêm com o visual deles, furam a fila e a sua personagem vai cumprimentar
(()=>{
 if(typeof nvOk!=='function'||!nvOk())return;
 let AMG=null,amgT=0,amgCarregado=0,amgUlt={},SAUDA=null;
 const ativo=()=>S&&typeof NV!=='undefined'&&NV&&!(typeof VISITA!=='undefined'&&VISITA)&&!tutOn();

 async function carregar(){
  if(!NV)return;amgCarregado=Date.now();
  try{const a=await nvApi('amigos?select=amigo&dono=eq.'+NV.id),ids=(a||[]).map(x=>x.amigo);
   AMG=ids.length?(await nvApi(`perfis?select=id,nome,av:vitrine->av&destaque=eq.false&id=in.(${ids.join(',')})`)||[]):[]}catch(e){AMG=AMG||[]}
 }

 function chegar(f){
  const n=ents.length;spawn('normal');if(ents.length===n)return false;
  const e=ents[ents.length-1];
  e.amigo={id:f.id,nome:(f.nome||'Amigo').slice(0,18)};
  if(f.av&&typeof f.av==='object')e.look={...e.look,...f.av};
  e.pat*=1.3;
  if(e.qi!=null){e.qi=-1;requeue()}           // fura a fila
  amgUlt[f.id]=Date.now();
  sfx('bell');toast('💞 Seu amigo '+e.amigo.nome+' veio visitar o café!');
  SAUDA={e,t:0,fase:'espera'};
  return true
 }
 window.amgSauda=()=>SAUDA;
 window.amigoVisitar=()=>{if(!AMG||!AMG.length){toast('Sem amigos para visitar');return false}const f=[...AMG].sort((a,b)=>(amgUlt[a.id]||0)-(amgUlt[b.id]||0))[0];return chegar(f)};

 // a sua personagem fica feliz, vai até o amigo e cumprimenta
 function saudar(dt){
  const s=SAUDA;if(!s)return;s.t+=dt;const p=player(),e=s.e;
  if(!p||!ents.includes(e)||s.t>25){SAUDA=null;return}
  if(s.fase==='espera'){if(e.x<F-.4||s.t>8){
    if(!p.job&&!(p.jobs||[]).length){const fx=Math.round(e.x),fy=Math.round(e.y),en=ENT();let c=bfs(p.x,p.y,(x,y)=>Math.abs(x-fx)+Math.abs(y-fy)===1);if(!c)c=bfs(p.x,p.y,(x,y)=>x===en.x&&y===en.y);p.path=c||[];s.fase='indo'}
    else if(s.t>8){s.fase='oi';s.t2=0}}}
  else if(s.fase==='indo'){
   if(p.job||(p.jobs||[]).length){s.fase='oi';s.t2=0;return}
   if(step(p,dt,3.2*(typeof SPx==='function'?SPx(p):1))){p.face=e.x>p.x||e.y<p.y?1:-1;s.fase='oi';s.t2=0;sfx('pop');const q=iso(p.x+.5,p.y+.5);for(let i=0;i<5;i++)part(q[0],q[1]-80,'heart',{life:1,vy:rnd(-40,-20),vx:rnd(-20,20)})}}
  else if(s.fase==='oi'){s.t2+=dt;if(s.t2>3.2)SAUDA=null}
 }

 function desenhar(){
  for(const e of ents){if(!e.amigo||e.k!=='c'||e.st==='out')continue;
   const p=iso(e.x+.5,e.y+.5),sent=e.st==='sit',y=p[1]-(sent?112:96),t=e.amigo.nome;
   ctx.save();ctx.font='800 10.5px "Baloo 2",sans-serif';const tw=ctx.measureText('💞 '+t).width+14;
   rr(p[0]-tw/2,y-9,tw,17,8.5,'#E8A4A7',1.4);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('💞 '+t,p[0],y+3.5);ctx.restore()}
  const s=SAUDA;if(s&&s.fase==='oi'){const p=player();if(p){const q=iso(p.x+.5,p.y+.5),k=Math.min(1,s.t2*4),y=q[1]-98-Math.sin(T*4)*2;
   ctx.save();ctx.globalAlpha=Math.min(1,(3.2-s.t2)*2);ctx.translate(q[0],y);ctx.scale(k,k);ctx.font='800 11px "Baloo 2",sans-serif';
   const txt='👋 Oi, '+s.e.amigo.nome+'!',tw=ctx.measureText(txt).width+18;rr(-tw/2,-12,tw,22,10,'#fff',1.6);P([[-4,10],[4,10],[0,15]],'#fff',0);
   ctx.fillStyle='#8B5545';ctx.textAlign='center';ctx.fillText(txt,0,3.5);ctx.restore()}}
 }


 const upOrig=update;
 update=function(dt){const r=upOrig.apply(this,arguments);
  try{if(!(typeof GUIA!=='undefined'&&GUIA))saudar(dt);
   if(ativo()&&T-LASTIN<45){
    if(!AMG||Date.now()-amgCarregado>5*60000){if(!amgCarregado||Date.now()-amgCarregado>60000)carregar()}
    amgT-=dt;if(amgT<=0){amgT=rnd(300,600);if(AMG&&AMG.length&&!ents.some(x=>x.amigo&&x.st!=='out')){
     const L=AMG.filter(f=>Date.now()-(amgUlt[f.id]||0)>20*60000);if(L.length)chegar(pick(L))}}}
  }catch(e){}return r};
 amgT=rnd(300,600);
 const drOrig=draw;
 draw=function(){const r=drOrig.apply(this,arguments);try{if(ents.some(e=>e.amigo)||SAUDA){ctx.save();ctx.setTransform(DPR*cam.z,0,0,DPR*cam.z,DPR*(W/2-cam.x*cam.z),DPR*(H/2-cam.y*cam.z));desenhar();ctx.restore()}}catch(e){}return r};

 // a personagem fica feliz enquanto o amigo está no café
 try{const eoOrig=emoOf;emoOf=function(e){if(e&&e.amigo&&(e.st==='walk'||e.qi!=null))return'😊';return eoOrig.apply(this,arguments)}}catch(e){}

 try{const en={'Sem amigos para visitar':'No friends to visit'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
