// Ranking: semana (zera toda segunda), geral (pontuação do café) e entre amigos
(()=>{
 if(typeof nvOk!=='function'||!nvOk())return;
 const RK_PREMIOS=[{ate:1,b:'diamante',c:5000,t:'Moedor de diamante + 5.000 moedas'},{ate:2,b:'diamante',c:2500,t:'Moedor de diamante + 2.500 moedas'},{ate:3,b:'ouro',c:1500,t:'Moedor de ouro + 1.500 moedas'},{ate:10,b:'prata',c:500,t:'Moedor de prata + 500 moedas'}];
 let rkAba='semana',rkDados={},rkEu=null,rkCarregando=0,rkFotos=0;

 const rkHojeSP=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'});
 function rkSem(ymd){
  const [y,m,d]=(ymd||rkHojeSP()).split('-').map(Number),t=new Date(Date.UTC(y,m-1,d)),dia=t.getUTCDay()||7;
  t.setUTCDate(t.getUTCDate()+4-dia);const ini=new Date(Date.UTC(t.getUTCFullYear(),0,1)),iSem=Math.ceil(((t-ini)/864e5+1)/7);
  return t.getUTCFullYear()+'-S'+String(iSem).padStart(2,'0')
 }
 const rkStat=()=>{const s=S.stats||{};return{sv:s.served||0,ck:s.cooked||0,dv:s.deliv||0,er:s.earned||0}};
 function rkAtualiza(){
  if(!S)return;const cur=rkSem();
  if(!S.rk||!S.rk.base){S.rk={sem:cur,base:rkStat()};return}
  if(S.rk.sem!==cur){S.rk.ant={sem:S.rk.sem,pts:rkPts()};S.rk.sem=cur;S.rk.base=rkStat();save()}
 }
 function rkPts(){const a=rkStat(),b=(S.rk&&S.rk.base)||a;return Math.max(0,Math.round((a.sv-b.sv)*10+(a.ck-b.ck)*3+(a.dv-b.dv)*40+(a.er-b.er)/50))}
 function rkPontos(){
  const decor=S.objs.filter(o=>DEF[o.t]&&DEF[o.t].k==='decor').length,col=(S.ownO||[]).length+(S.ownW||[]).length+(S.decGot||[]).length+Object.keys(S.pets||{}).length+(S.petRoupas||[]).length;
  return Math.round((S.lv||1)*100+(typeof STARS!=='undefined'?STARS:0)*300+(S.stats?.served||0)+decor*20+col*50)
 }
 window.rkCampos=()=>{rkAtualiza();return{semana:S.rk.sem,pts_semana:rkPts(),semana_ant:S.rk.ant?S.rk.ant.sem:null,pts_ant:S.rk.ant?S.rk.ant.pts:0,pontos:rkPontos()}};

 function rkFim(){
  const ag=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Sao_Paulo'})),dia=ag.getDay()||7,fim=new Date(ag);fim.setHours(24,0,0,0);fim.setDate(fim.getDate()+(7-dia));
  const iMs=fim-ag,iD=Math.floor(iMs/864e5),iH=Math.floor(iMs/36e5)%24;return iD?`${iD} dia${iD>1?'s':''} e ${iH}h`:`${iH}h e ${Math.floor(iMs/6e4)%60}min`
 }

 async function rkCarregar(aba){
  if(!NV||rkCarregando)return;rkCarregando=1;const sem=rkSem();
  try{
   await nvEnviar().catch(()=>{});
   if(!rkFotos){try{const f=await nvApi('fotos?select=id,foto');for(const x of f||[])NV_FOTOS[x.id]=x.foto;rkFotos=1}catch(e){}}
   let L;
   if(aba==='semana'){
    // quem pontuou primeiro, depois todo o resto que ainda não pontuou nesta semana
    const a=await nvApi(`perfis?select=id,nome,nivel,pts_semana&destaque=eq.false&semana=eq.${sem}&pts_semana=gt.0&order=pts_semana.desc,nivel.desc&limit=50`)||[];
    const b=await nvApi(`perfis?select=id,nome,nivel&destaque=eq.false&or=(semana.is.null,semana.neq.${sem},pts_semana.eq.0)&order=nivel.desc,atualizado.desc&limit=50`)||[];
    L=[...a,...b.map(x=>({...x,pts_semana:0}))]}
   else if(aba==='geral')L=(await nvApi('perfis?select=id,nome,nivel,estrelas,servidos,pontos&destaque=eq.false&order=nivel.desc&limit=200')||[]).map(x=>({...x,pontos:x.pontos||(x.nivel||1)*100+(x.estrelas||0)*300+(x.servidos||0)})).sort((x,y)=>y.pontos-x.pontos||y.nivel-x.nivel).slice(0,50);
   else{const a=await nvApi('amigos?select=amigo&dono=eq.'+NV.id),ids=[NV.id,...(a||[]).map(x=>x.amigo)];
    L=(await nvApi(`perfis?select=id,nome,nivel,semana,pts_semana&destaque=eq.false&id=in.(${ids.join(',')})`)||[]).map(p=>({...p,pts_semana:p.semana===sem?p.pts_semana:0})).sort((x,y)=>y.pts_semana-x.pts_semana||y.nivel-x.nivel)}
   rkDados[aba]={L:L||[],t:Date.now()};
   rkEu=await nvApi('rpc/minha_posicao',{metodo:'POST',corpo:{sem}}).catch(()=>rkEu);
  }catch(e){rkDados[aba]={erro:e.message,t:Date.now()}}
  rkCarregando=0;if(sheet==='nuvem'&&nvAba==='rank')renderSheet()
 }

 const linha=(p,i,val,zero)=>{const med=zero?'':['🥇','🥈','🥉'][i]||'',num=zero?'–':i+1,eu=p.id===NV.id,foto=eu?pfValor():nvFotoDe(p.id);
  return`<div class="row nvR ${eu?'cur':''} ${zero?'rkZero':''}"><div class="nvPos">${(foto||eu)&&typeof pfImg==='function'?`<span class="nvPosF">${pfImg(foto)}<em>${num}</em></span>`:(med||num)}</div><div><div class="t">${med&&(foto||eu)?med+' ':''}${nvEsc(p.nome)}${eu?' (você)':''}</div><div class="s">${val} · nível ${p.nivel}</div></div>${eu?'<span></span>':`<button class="btn b2" data-nvvis="${p.id}">Visitar</button>`}</div>`};

 const ntOrig=nuvemTela;
 nuvemTela=function(B){
  ntOrig.apply(this,arguments);
  if(!NV||nvAba!=='rank')return;
  rkAtualiza();
  const ch=B.querySelector('.chips'),rei='';
  const sub=`<div class="rkAbas">${[['semana','📅 Semana'],['geral','🏆 Geral'],['amigos','👥 Amigos']].map(([k,t])=>`<button data-rka="${k}" class="${rkAba===k?'on':''}">${t}</button>`).join('')}</div>`;
  let h='';
  if(rkAba==='semana'||rkAba==='amigos')h+=`<div class="rkTopo"><div class="rkTit">${rkAba==='semana'?'Ranking da semana':'Semana entre amigos'}</div><div class="rkSub">Termina em <b>${rkFim()}</b> · zera toda segunda. Só vale o que foi feito nesta semana, por isso é diferente do Geral.</div>
   <div class="rkComo">Pontos: cliente servido 10 · prato feito 3 · entrega 40 · cada 50 moedas ganhas 1</div>
   ${rkAba==='semana'?`<div class="rkPrem">${RK_PREMIOS.map((p,i)=>`<span>${['🥇','🥈','🥉','🏅'][i]} ${i<3?p.ate+'º':'4º a 10º'}: ${p.t}</span>`).join('')}</div>`:''}</div>`;
  else h+=`<div class="rkTopo"><div class="rkTit">Ranking geral</div><div class="rkComo">Pontuação do café: nível, estrelas, clientes servidos, decoração e coleção (roupas, paredes, exclusivos e skins)</div></div>`;
  const D=rkDados[rkAba];
  if(!D||Date.now()-D.t>30000){if(!D)h+='<p class="note">Carregando ranking...</p>';rkCarregar(rkAba)}
  if(D&&D.erro)h+=`<p class="note">Não deu para carregar: ${nvEsc(D.erro)}</p>`;
  else if(D){
   if(!D.L.some(p=>rkAba==='geral'||p.pts_semana>0))h+=`<p class="note">${rkAba==='semana'?'Ninguém pontuou ainda nesta semana. Sirva clientes e seja o primeiro!':'Nada por aqui ainda.'}</p>`;
   if(rkAba==='geral')h+=D.L.map((p,i)=>linha(p,i,`${fmtN(p.pontos||0)} pontos`)).join('');
   else{const com=D.L.filter(p=>p.pts_semana>0),semP=D.L.filter(p=>!(p.pts_semana>0));
    h+=com.map((p,i)=>linha(p,i,`${fmtN(p.pts_semana)} pts na semana`)).join('');
    if(semP.length)h+=`<div class="rkDiv">Ainda sem pontos nesta semana</div>`+semP.map((p,i)=>linha(p,i,'0 pts na semana',1)).join('')}
   const meuPts=rkPts();
   if(rkEu&&rkAba!=='amigos'){const iL=D.L.findIndex(p=>p.id===NV.id&&(rkAba==='geral'||p.pts_semana>0)),pos=iL>=0?iL+1:rkAba==='geral'?rkEu.geral:meuPts>0?rkEu.semana:0;
    h+=`<div class="rkEu"><span class="rkEuPos">${pos?pos+'º':'–'}</span><div><b>Você</b><small>${rkAba==='geral'?fmtN(rkEu.pontos||rkPontos())+' pontos':fmtN(meuPts)+' pts na semana'}</small></div></div>`}
  }
  B.innerHTML='';if(ch)B.appendChild(ch);B.insertAdjacentHTML('beforeend',rei+sub+h);
  B.querySelectorAll('[data-rka]').forEach(b=>b.onclick=e=>{e.stopPropagation();sfx('pop');rkAba=b.dataset.rka;renderSheet()});
 };

 // prêmio da semana que passou
 let rkChecou='';
 async function rkPremio(){
  rkAtualiza();const ant=S.rk&&S.rk.ant;if(!NV||!ant||S.rkPremio===ant.sem||rkChecou===ant.sem)return;rkChecou=ant.sem;
  try{const r=await nvApi('rpc/resultado_semana',{metodo:'POST',corpo:{sem:ant.sem}});S.rkPremio=ant.sem;save();
   if(!r||!r.pts||r.pts<=0)return;const p=RK_PREMIOS.find(x=>r.pos<=x.ate);if(!p)return;
   S.coins+=p.c;hud();giveChest(p.b);save();sfx('level');
   let m=$('cvM');if(!m){m=document.createElement('div');m.id='cvM';document.body.appendChild(m)}
   m.innerHTML=`<div class="bx"><div class="cvIc">${['🥇','🥈','🥉'][r.pos-1]||'🏅'}</div><h3>Você ficou em ${r.pos}º na semana!</h3><p>Fez ${fmtN(r.pts)} pontos no ranking da semana passada. Prêmio: <b>${p.t}</b>. O moedor já está no Inventário.</p><button class="ok">Oba!</button></div>`;
   m.classList.add('on');m.querySelector('button').onclick=()=>{m.classList.remove('on');sfx('pop')};
  }catch(e){rkChecou=''}
 }
 setInterval(()=>{if(S&&typeof NV!=='undefined'&&NV&&!(typeof VISITA!=='undefined'&&VISITA)){rkAtualiza();rkPremio()}},20000);
 setTimeout(()=>{if(S){rkAtualiza();if(NV)rkPremio()}},6000);

 try{const en={'📅 Semana':'📅 Week','🏆 Geral':'🏆 Overall','👥 Amigos':'👥 Friends','Ranking da semana':'Weekly ranking','Ranking geral':'Overall ranking','Semana entre amigos':'Friends this week','Você':'You','Ainda sem pontos nesta semana':'No points yet this week'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
