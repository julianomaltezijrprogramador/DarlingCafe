// Amigos da lista visitam o café a cada 5 a 10 minutos: vêm com o visual deles, furam a fila e a sua personagem vai cumprimentar
(()=>{
 if(typeof nvOk!=='function'||!nvOk())return;
 let AMG=null,amgT=0,amgCarregado=0,amgUlt={},SAUDA=null;
 const ativo=()=>S&&typeof NV!=='undefined'&&NV&&!(typeof VISITA!=='undefined'&&VISITA)&&!tutOn();

 async function carregar(){
  if(!NV)return;amgCarregado=Date.now();
  try{const a=await nvApi('amigos?select=amigo&dono=eq.'+NV.id),ids=(a||[]).map(x=>x.amigo);
   AMG=ids.length?(await nvApi(`perfis?select=id,nome,av:vitrine->av,pets:vitrine->pets,comp:vitrine->petComp&destaque=eq.false&id=in.(${ids.join(',')})`)||[]):[]}catch(e){AMG=AMG||[]}
 }

 function chegar(f){
  const n=ents.length;spawn('normal');if(ents.length===n)return false;
  const e=ents[ents.length-1];
  e.amigo={id:f.id,nome:(f.nome||'Amigo').slice(0,18)};
  if(f.av&&typeof f.av==='object')e.look={...e.look,...f.av};
  e.pat*=1.3;
  if(e.qi!=null){e.qi=-1;requeue()}           // fura a fila
  // o pet atual do amigo vem junto, andando atrás dele
  const pk=typeof f.comp==='string'&&PETS[f.comp]?f.comp:'gato',pd=f.pets&&typeof f.pets==='object'&&f.pets[pk]||{};
  ents.push({k:'petv',p:pk,r:pd.r&&typeof pd.r==='object'?pd.r:null,dono:e,x:e.x,y:e.y,path:[],seed:rnd(0,6),face:1,tr:[]});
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

 // o pet segue os passos do dono e para ao lado dele
 function petsVisita(dt){for(const q of ents.filter(x=>x.k==='petv')){const d=q.dono;
  if(!ents.includes(d)){ents.splice(ents.indexOf(q),1);continue}
  const u=q.tr[q.tr.length-1]||[q.x,q.y];if(Math.hypot(d.x-u[0],d.y-u[1])>.12)q.tr.push([d.x,d.y]);
  let v=dt*(q.tr.length>12?3.4:2.4);q.anda=q.tr.length>7;
  while(q.tr.length>7&&v>0){const [tx,ty]=q.tr[0],dx=tx-q.x,dy=ty-q.y,h=Math.hypot(dx,dy);if(Math.abs(dx-dy)>.01)q.face=dx-dy>0?1:-1;if(h<=v){q.x=tx;q.y=ty;q.tr.shift();v-=h}else{q.x+=dx/h*v;q.y+=dy/h*v;v=0}}}}
 const dcOrig=drawChar;
 drawChar=function(e){if(e.k!=='petv')return dcOrig.apply(this,arguments);const p=iso(e.x+.5,e.y+.5),f=e.dono.y>F+5?Math.max(0,1-(e.dono.y-F-5)/3.5):1;ctx.save();ctx.globalAlpha=f;E(p[0],p[1],12,4.4,'rgba(0,0,0,.16)',0);petArte(e.p,p[0],p[1],.82,e.r,{anda:e.anda,feliz:e.felT>T||e.dono.st==='hap',dir:e.face});ctx.restore()};

 // visitando um café: o dono e o pet dele vêm receber na entrada
 let visAnt=null,BOAS=null;
 function receber(dt){
  if(typeof VISITA==='undefined'||!VISITA){visAnt=BOAS=null;return}
  if(visAnt!==VISITA){const p=player(),g=ents.find(e=>e.k==='g');if(!p)return;visAnt=VISITA;BOAS={t:0,oi:0};
   const en=ENT(),L=[];for(let x=en.x-4;x<F-1;x++)for(let y=B();y<F;y++)if(walkable(x,y)&&(x!==en.x||y!==en.y))L.push([x,y,Math.hypot(x-en.x,y-en.y)]);L.sort((a,b)=>a[2]-b[2]);
   const c1=L[0],c2=c1&&L.slice(1).sort((a,b)=>Math.hypot(a[0]-c1[0]+1,a[1]-c1[1])-Math.hypot(b[0]-c1[0]+1,b[1]-c1[1]))[0];[[p,c1],[g,c2]].forEach(([q,c])=>{if(!q||!c)return;q.path=bfs(q.x,q.y,(x,y)=>x===c[0]&&y===c[1])||[];q.wt=9})}
  if(!BOAS)return;BOAS.t+=dt;const p=player();if(p&&(!p.path.length||BOAS.t>7)&&!BOAS.oi){BOAS.oi=BOAS.t;p.cheer=T+2;const g=ents.find(e=>e.k==='g');if(g)g.felT=T+3;const q=iso(p.x+.5,p.y+.5);for(let i=0;i<5;i++)part(q[0],q[1]-70,'heart',{life:1.1,vy:rnd(-40,-20),vx:rnd(-20,20)})}
 }
 function desenharDono(){const p=player();if(!p||!BOAS)return;const q=iso(p.x+.5,p.y+.5),n=String(VISITA.nome||'').slice(0,18);
  ctx.save();ctx.textAlign='center';ctx.font='800 10.5px "Baloo 2",sans-serif';const tw=ctx.measureText('👑 '+n).width+14,y=q[1]-90;rr(q[0]-tw/2,y-9,tw,17,8.5,'#738B72',1.4);ctx.fillStyle='#fff';ctx.fillText('👑 '+n,q[0],y+3.5);
  const t=BOAS.oi?BOAS.t-BOAS.oi:-1;if(t>=0&&t<4.5){const k=Math.min(1,t*4),x='👋 Bem-vindo ao meu café!';ctx.globalAlpha=Math.min(1,(4.5-t)*2);ctx.translate(q[0],y-24);ctx.scale(k,k);const w=ctx.measureText(x).width+18;rr(-w/2,-12,w,22,10,'#fff',1.6);P([[-4,10],[4,10],[0,15]],'#fff',0);ctx.fillStyle='#8B5545';ctx.fillText(x,0,3.5)}ctx.restore()}

 function desenhar(){
  if(typeof VISITA!=='undefined'&&VISITA)return desenharDono();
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
  try{receber(dt);if(!(typeof GUIA!=='undefined'&&GUIA)){petsVisita(dt);saudar(dt)}
   if(ativo()&&T-LASTIN<45){
    if(!AMG||Date.now()-amgCarregado>5*60000){if(!amgCarregado||Date.now()-amgCarregado>60000)carregar()}
    amgT-=dt;if(amgT<=0){amgT=rnd(300,600);if(AMG&&AMG.length&&!ents.some(x=>x.amigo&&x.st!=='out')){
     const L=AMG.filter(f=>Date.now()-(amgUlt[f.id]||0)>20*60000);if(L.length)chegar(pick(L))}}}
  }catch(e){}return r};
 amgT=rnd(300,600);
 const drOrig=draw;
 draw=function(){const r=drOrig.apply(this,arguments);try{if(ents.some(e=>e.amigo)||SAUDA||BOAS){ctx.save();ctx.setTransform(DPR*cam.z,0,0,DPR*cam.z,DPR*(W/2-cam.x*cam.z),DPR*(H/2-cam.y*cam.z));desenhar();ctx.restore()}}catch(e){}return r};

 // a personagem fica feliz enquanto o amigo está no café
 try{const eoOrig=emoOf;emoOf=function(e){if(e&&e.amigo&&(e.st==='walk'||e.qi!=null))return'😊';return eoOrig.apply(this,arguments)}}catch(e){}

 try{const en={'RESERVADO':'RESERVED','🪑 Cliente especial esperando uma mesa só para ele':'🪑 Special customer waiting for a table of their own','Sem amigos para visitar':'No friends to visit'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
