// Visitar café: a sua personagem e o seu pet entram no café do amigo, e dá para sentar e tomar café com ele
(()=>{
 let V=null;
 const emVisita=()=>typeof VISITA!=='undefined'&&!!VISITA,CONV=['☕','😄','❤️','🐾','🍰','✨','😂','👏','🎵','🥰'];
 const dono=()=>player();
 // na visita não chega cliente nenhum
 const spOrig=spawn;spawn=function(){if(emVisita())return;return spOrig.apply(this,arguments)};

 function chegar(){
  const m=VISITA.S,p=dono(),g=ents.find(e=>e.k==='g'),en=ENT();if(!p)return;
  const fim=q=>q?(q.path&&q.path.length?q.path[q.path.length-1]:[Math.round(q.x),Math.round(q.y)]):[-9,-9],oc=[fim(p),fim(g),[en.x,en.y]],L=[];
  for(let x=B();x<F-1;x++)for(let y=B();y<F;y++)if(walkable(x,y)&&!oc.some((o,i)=>Math.hypot(o[0]-x,o[1]-y)<(i?1:1.9)))L.push([x,y]);
  const a=oc[0];L.sort((q,w)=>Math.hypot(q[0]-a[0],q[1]-a[1]-1)-Math.hypot(w[0]-a[0],w[1]-a[1]-1));
  const eu={k:'eu',visita:1,x:F,y:DY()+5,path:[],st:'walk',seed:4.2,look:{...m.av},face:1};
  const c=L[0]||[en.x,en.y];go(eu,(x,y)=>x===c[0]&&y===c[1],[en.x,en.y]);ents.push(eu);
  const k=m.pets&&PETS[m.petComp]?m.petComp:'gato',pt=m.pets&&m.pets[k]||{};
  ents.push({k:'petv',p:k,r:pt.r||null,dono:eu,x:F,y:eu.y+.6,path:[],seed:2,face:1,tr:[]});
  V={v:VISITA,eu,fase:'chegando',t:0,fala:null,falaT:0,vez:0};botao()
 }
 function botao(){
  const b=$('nvVis');if(!b)return;let el=$('nvCafe');if(!el){el=document.createElement('button');el.id='nvCafe';b.insertBefore(el,b.children[b.querySelector('.nvFoto')?2:1]);el.onclick=()=>V&&(V.fase==='livre'||V.fase==='chegando'?sentar():levantar())}
  const s=V&&V.fase!=='livre'&&V.fase!=='chegando';el.textContent=s?'🚶 Levantar da mesa':'☕ Sentar e tomar café';el.className=s?'':'rosa'
 }
 function sentar(){if(V.aj)return toast('Termine de ajudar primeiro');
  const M=new Map();for(const c of S.objs)if(isChair(c)){const t=tableOf(c);if(t&&!ents.some(e=>e.chair===c)){if(!M.has(t))M.set(t,[]);M.get(t).push(c)}}
  const e=V.eu,L=[...M].filter(([,cs])=>bfs(e.x,e.y,(x,y)=>x===cs[0].x&&y===cs[0].y)).sort((a,b)=>(b[1].length>1)-(a[1].length>1)||Math.hypot(a[0].x-e.x,a[0].y-e.y)-Math.hypot(b[0].x-e.x,b[0].y-e.y));
  if(!L.length)return toast('Esse café não tem mesa livre agora');
  const [t,cs]=L[0],p=dono();V.mesa=t;V.quem=[e];V.fase='indo';V.t=0;V.fala=null;
  const ir=(q,c)=>{q.chair=c;q.st='walk';q.visita=1;q.cheer=0;go(q,(x,y)=>x===c.x&&y===c.y,[c.x,c.y])};
  // cada um senta de um lado da mesma mesa
  const c1=cs[0],c2=cs.find(c=>c!==c1&&c.x+c1.x===2*t.x&&c.y+c1.y===2*t.y)||cs[1];
  ir(e,c1);if(p&&c2){ir(p,c2);V.quem.push(p)}
  sfx('pop');botao()
 }
 function levantar(){
  for(const q of V.quem||[]){q.st='walk';q.table=q.want=null;const c=q.chair;q.chair=null;go(q,(x,y)=>walkable(x,y)&&Math.abs(x-c.x)+Math.abs(y-c.y)<=2&&!ents.some(o=>o!==q&&Math.round(o.x)===x&&Math.round(o.y)===y));if(q.k==='p'){q.visita=0;q.wt=6}}
  V.fase='livre';V.quem=null;V.mesa=null;V.fala=null;sfx('pop');botao()
 }
 // ---------- ajudar no café: 5 tarefinhas pelo salão ----------
 const TAR={mesa:['🧽','Limpar a mesa'],planta:['💧','Regar a planta'],chao:['🧹','Varrer o chão'],balcao:['☕','Repor a bancada'],fogao:['🍳','Mexer a panela']},N_TAR=5;
 const perto=(x,y)=>[[1,0],[0,1],[-1,0],[0,-1]].map(([a,b])=>[x+a,y+b]).filter(([a,b])=>walkable(a,b));
 function sorteia(){
  const e=V.eu,L=[],D=new Set();for(let i=0,q=[[Math.round(e.x),Math.round(e.y)]];i<q.length&&i<1700;i++){const[x,y]=q[i],k=x+','+y;if(D.has(k)||x<B()||y<B()||x>=F||y>=F)continue;if(i&&!walkable(x,y))continue;D.add(k);q.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}
  const cabe=(x,y)=>perto(x,y).some(([a,b])=>D.has(a+','+b));
  for(const o of S.objs){const t=isTable(o)?'mesa':o.t==='balcao'?'balcao':isStove(o)&&STATION[o.t]==='fogao'?'fogao':/planta|vaso|flor|cacto|arvore/.test(o.t)?'planta':'';if(t&&cabe(o.x,o.y))L.push({t,x:o.x,y:o.y,o})}
  for(const k of D){const[x,y]=k.split(',').map(Number);if(x<F-1&&hash(x,y+3)>.6)L.push({t:'chao',x,y})}
  // perto de onde a pessoa está, variando o tipo e sem amontoar
  L.forEach(a=>a.d=Math.hypot(a.x-e.x,a.y-e.y)+Math.random()*5);L.sort((a,b)=>a.d-b.d);const R=[],n={};
  for(const folga of[2.2,1.2,0])for(const a of L){if(R.length>=N_TAR)break;if(R.includes(a)||(n[a.t]||0)>=(folga?2:9)||R.some(r=>Math.hypot(r.x-a.x,r.y-a.y)<folga))continue;R.push(a);n[a.t]=(n[a.t]||0)+1}
  return R}
 window.visAjudar=(fim,conta)=>{if(!V||V.aj)return;if(V.fase!=='livre'&&V.fase!=='chegando'){levantar()}const L=sorteia();if(L.length<3)return toast('Este café está pequeno demais para ajudar');V.fase='livre';V.aj={L,fila:[],at:null,fim,conta,t:0};sfx('level');conta&&conta(0,L.length)};
 window.visAjudando=()=>!!(V&&V.aj);
 // em café grande a câmera vai até os balões quando nenhum que falta está à vista (e no começo)
 function camAjuda(a){const L=a.L.filter(m=>!m.feito&&m!==a.at&&!a.fila.includes(m));if(!L.length)return;
  const P=L.map(balao),emb=($('nvVis')?.offsetHeight||190)+34,ve=p=>{const x=(p[0]-cam.x)*cam.z+W/2,y=(p[1]-cam.y)*cam.z+H/2;return x>26&&x<W-26&&y>84&&y<H-emb},n=P.filter(ve).length;
  if(a.vai==null)a.vai=n<P.length;else if(!n)a.vai=true;if(!a.vai)return;
  const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),mx=(Math.min(...xs)+Math.max(...xs))/2,my=(Math.min(...ys)+Math.max(...ys))/2+(emb-84)/2/cam.z;
  cam.x+=(mx-cam.x)*.12;cam.y+=(my-cam.y)*.12;if(Math.hypot(mx-cam.x,my-cam.y)<2)a.vai=false}
 function ajuda(dt){const a=V.aj,e=V.eu;a.t+=dt;if(!a.fimT)camAjuda(a);
  if(a.fimT){if((a.fimT-=dt)<=0){const f=a.fim;V.aj=null;botao();f&&f()}return}
  if(!a.at&&a.fila.length){a.at=a.fila.shift();a.at.k=0;const m=a.at;if(m.t==='chao')go(e,(x,y)=>x===m.x&&y===m.y);else go(e,(x,y)=>Math.abs(x-m.x)+Math.abs(y-m.y)===1);e.st='walk'}
  if(e.path.length){step(e,dt,3.6);return}
  if(!a.at){e.st='idle';return}
  const m=a.at;e.st='stir';m.k+=dt/1.25;const q=iso(m.x+.5,m.y+.5);if(Math.random()<dt*9)part(q[0]+rnd(-14,14),q[1]-(m.t==='chao'?4:26),m.t==='planta'?'spark':'puff',{life:.5,vy:-14,vx:rnd(-14,14),col:'#8fd8ff'});
  if(m.k>=1){m.feito=1;a.at=null;e.st='idle';e.cheer=T+.5;sfx('combo');const n=a.L.filter(x=>x.feito).length;a.conta&&a.conta(n,a.L.length);burst(q[0],q[1]-60,n+'/'+a.L.length+'!','#4aa24a');for(let i=0;i<5;i++)part(q[0]+rnd(-16,16),q[1]-30,'spark',{life:.8});
   if(n===a.L.length){a.fimT=1.3;const p=dono();if(p)p.cheer=T+2.4;e.cheer=T+2.4;for(let i=0;i<8;i++){const z=iso(e.x+.5,e.y+.5);part(z[0]+rnd(-30,30),z[1]-60,'heart',{life:1.4,vy:rnd(-45,-20),vx:rnd(-20,20)})}}}}
 const balao=m=>{const q=iso(m.x+.5,m.y+.5),h=m.t==='chao'?30:m.t==='mesa'?56:62;return[q[0],q[1]-h-Math.abs(Math.sin(T*3+m.x))*4]};
 function drawAjuda(){const s=Math.max(1,.85/cam.z);for(const m of V.aj.L){if(m.feito)continue;const q=iso(m.x+.5,m.y+.5),p=balao(m),f=V.aj.fila.includes(m)||V.aj.at===m,k=1-(m.k||0);ctx.globalAlpha=1;
   if(m.t==='chao'){ctx.globalAlpha=.85*k;for(let i=0;i<7;i++)E(q[0]+(hash(i,m.x)-.5)*34,q[1]+(hash(m.y,i)-.5)*15,3+hash(i,2)*3,1.6+hash(i,4)*1.4,i%2?'#9a6b45':'#b98d63',0)}
   else if(m.t==='mesa'){ctx.globalAlpha=.9*k;for(let i=0;i<4;i++)E(q[0]+(hash(i,m.x)-.5)*30,q[1]-22+(hash(m.y,i)-.5)*12,3.4,1.7,'rgba(120,75,45,.7)',0)}
   ctx.globalAlpha=1;ctx.save();ctx.translate(p[0],p[1]);ctx.scale(s,s);P([[-5,11],[5,11],[0,19]],'#fff',1.4);E(0,0,16,16,f?'#e6f6df':'#fff',1.8);P([[-4,11],[4,11],[0,16]],f?'#e6f6df':'#fff',0);emoji(TAR[m.t][0],0,0,1.25);
   if(V.aj.at===m){ctx.beginPath();ctx.arc(0,0,18.4,-Math.PI/2,-Math.PI/2+Math.min(1,m.k)*Math.PI*2);ctx.strokeStyle='#5aa847';ctx.lineWidth=4;ctx.stroke()}else if(f){E(12,-11,5.6,5.6,'#5aa847',1);line([[9.6,-11],[11.4,-9],[14.6,-13]],'#fff',1.7)}ctx.restore()}}
 function passo(dt){
  if(!emVisita()){V=null;return}
  if(!V||V.v!==VISITA){V=null;if(ents.length)chegar();return}
  V.t+=dt;const e=V.eu;
  if(V.aj)return ajuda(dt);
  if(V.fase==='chegando'||V.fase==='livre'){if(e.path.length)step(e,dt,2.7);else{if(V.fase==='chegando'){V.fase='livre';e.cheer=T+1.6}e.st='idle'}return}
  if(V.fase==='indo'){let ok=true;for(const q of V.quem)if(q.st==='walk'){if(step(q,dt,2.6)){q.st='sit';q.sat=T;q.x=q.chair.x;q.y=q.chair.y}else ok=false}
   if(ok){V.fase='mesa';V.t=0;V.gole=0}return}
  // tomam café, conversam um pouco e a xícara é servida de novo
  const c=V.t%13;
  if(c>.9&&c<9.5){if(!V.gole){V.gole=1;sfx('serve');for(const q of V.quem){q.st='eat';q.want='cafe';q.table=V.mesa}}}
  else if(V.gole){V.gole=0;for(const q of V.quem){q.st='sit';q.table=null}const q=iso(V.mesa.x+.5,V.mesa.y+.5);for(let i=0;i<4;i++)part(q[0]+rnd(-14,14),q[1]-50,'heart',{life:1.2,vy:rnd(-35,-18)})}
  V.falaT-=dt;if(V.falaT<=0){V.falaT=2.6;V.fala={q:V.quem[V.vez++%V.quem.length],e:pick(CONV),t:T}}
 }
 const upOrig=update;update=function(dt){const r=upOrig.apply(this,arguments);try{passo(dt)}catch(e){console.warn(e)}return r};

 // tocar no chão leva a sua personagem até lá
 const tapOrig=tap;tap=function(sx,sy){if(!emVisita())return tapOrig.apply(this,arguments);if(V&&V.aj)V.aj.vai=false;
  if(V&&V.aj){let m=null,d=44;for(const a of V.aj.L){if(a.feito||V.aj.fila.includes(a)||V.aj.at===a)continue;const p=balao(a),k=Math.hypot(sx-((p[0]-cam.x)*cam.z+W/2),sy-((p[1]-cam.y)*cam.z+H/2));if(k<d){d=k;m=a}}if(m){V.aj.fila.push(m);sfx('pop')}return}
  if(!V||V.fase!=='livre'&&V.fase!=='chegando')return;const t=tileAt(sx,sy);if(!walkable(t.x,t.y))return;const c=bfs(V.eu.x,V.eu.y,(x,y)=>x===t.x&&y===t.y);if(!c)return;V.eu.path=c;V.eu.st='walk';V.fase='livre';const p=iso(t.x+.5,t.y+.5);part(p[0],p[1],'puff',{life:.4,vy:-6})};

 const drOrig=draw;draw=function(){const r=drOrig.apply(this,arguments);
  if(!V||!emVisita())return r;
  try{ctx.save();ctx.setTransform(DPR*cam.z,0,0,DPR*cam.z,DPR*(W/2-cam.x*cam.z),DPR*(H/2-cam.y*cam.z));ctx.textAlign='center';if(V.aj)drawAjuda();
   {const q=iso(V.eu.x+.5,V.eu.y+.5),y=q[1]-90,x=tr('Você');ctx.font='800 10.5px "Baloo 2",sans-serif';const w=ctx.measureText(x).width+16;rr(q[0]-w/2,y-9,w,17,8.5,'#E8A4A7',1.4);ctx.fillStyle='#fff';ctx.fillText(x,q[0],y+3.5)}
   const f=V.fala;if(f&&T-f.t<2.1&&V.fase==='mesa'){const u=T-f.t,k=Math.min(1,u*5),q=iso(f.q.x+.5,f.q.y+.5);ctx.globalAlpha=Math.min(1,(2.1-u)*3);ctx.translate(q[0]+20,q[1]-74);ctx.scale(k,k);P([[-10,7],[-3,9],[-12,15]],'#fff',1.3);E(0,0,13,12,'#fff',1.5);P([[-8,6],[-3,8],[-10,13]],'#fff',0);emoji(f.e,0,0,1)}
   ctx.restore()}catch(e){ctx.restore()}return r};
 try{const en={'Estrelas do café':'Café stars','de gorjeta':'tips','de clientes':'customers','de renda por minuto':'income per minute','Seu café tem todas as estrelas!':'Your café has every star!','Seu café ainda não tem estrelas':'Your café has no stars yet','Suba o nível do café para liberar as próximas':'Level up your café to unlock more','ENTRADA':'ENTRANCE','🧑‍🍳 Ativos no salão':'🧑‍🍳 Active in the café','Trabalham andando pelo café':'They walk around and work','✨ Bônus passivo':'✨ Passive bonus','Ajudam o tempo todo, sem aparecer no salão':'Always helping, even out of sight','Você':'You','☕ Sentar e tomar café':'☕ Sit and have coffee','🚶 Levantar da mesa':'🚶 Leave the table','Esse café não tem mesa livre agora':'This café has no free table right now','Online agora':'Online now'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
