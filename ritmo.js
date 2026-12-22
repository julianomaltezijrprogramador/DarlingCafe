// Custos por nível, em XP. Depois do nível 10 o custo cresce linearmente.
const curvaCafe=[0,24,76,110,136,180,275,350,425,525];
function needXP(l){return curvaCafe[l]??(545+(l-10)*45)}

function liberarMoto(){
 if(S.lv<DLV_LV||dlvOwn())return;
 const items=[['cafe',8],['paodequeijo',10]];
 const pay=30+items.reduce((v,[r,n])=>v+REC[r].p*n,0)*MOTO_UP[0].mul;
 S.dlv={own:1,lv:1,st:'idle',nextAt:now()+90000,order:{items,pay,xp:9,who:'☕ Café da manhã da vizinhança',estreia:1}};
}
function prepararRitmo(){
 if(!S.trilha){
  const anterior=xpAntigo(S.lv);
  S.xp=Math.min(needXP(S.lv)-1,Math.round(S.xp/anterior*needXP(S.lv)));
  // Não pagar de novo os trechos já percorridos.
  S.trilha={lv:S.lv,feitos:Math.floor(4*S.xp/needXP(S.lv)),baus:0};
 }
 liberarMoto();
}
function receitaMarco(l){
 return Object.keys(REC).filter(k=>recOk(k)&&REC[k].lv<=l&&REC[k].eq==='fogao')
  .sort((a,b)=>REC[b].lv-REC[a].lv)[0]||'cafe';
}
function premiarTrechos(){
 const m=S.trilha;
 if(m.lv!==S.lv){m.lv=S.lv;m.feitos=0}
 const alvo=Math.min(3,Math.floor(4*S.xp/needXP(S.lv)));
 while(m.feitos<alvo){
  const i=++m.feitos;
  if(i===1)S.coins+=25;
  if(i===2)giveChest('bronze');
  if(i===3)addMast(receitaMarco(S.lv),5);
  if(S.xp<needXP(S.lv))if(i!==2)toast(['','🪙 +25 moedas','🎁 Moedor de bronze! Ele foi para o Inventário','⭐ +5 de maestria em '+REC[receitaMarco(S.lv)].n][i]);
 }
}
function protegerCozinha(desde){
 if(!desde||desde>=now())return;
 for(const o of S.objs){
  if(!isStove(o)||!o.c)continue;
  const c=o.c,pronto=c.t0+c.d;
  if(pronto<now())c.t0+=now()-Math.max(pronto,desde);
 }
}
// tema do horário de pico conforme a hora do dia
function temaPico(){
 const h=new Date().getHours(),L=h>=5&&h<10?[{i:'🌅',t:'Café da manhã',s:'Quem vai para o trabalho passa por aqui'},{i:'🚌',t:'Saída do ônibus',s:'O ponto aqui na frente lotou'}]
  :h<14?[{i:'🏢',t:'Hora do almoço',s:'O pessoal da empresa aqui perto está vindo'},{i:'🏗️',t:'Intervalo da obra',s:'A turma da construção quer um café'}]
  :h<18?[{i:'🎒',t:'Saída da escola',s:'Os estudantes estão chegando'},{i:'🛍️',t:'Tarde de compras',s:'Quem passeia na rua quer uma pausa'}]
  :h<23?[{i:'🌆',t:'Fim do expediente',s:'Todo mundo saindo do trabalho veio para cá'},{i:'🎬',t:'Saída do cinema',s:'A sessão acabou e bateu a fome'}]
  :[{i:'🌙',t:'Turma da madrugada',s:'Quem trabalha de noite precisa de café'}];
 return L[Math.floor(Math.random()*L.length)]
}
function agendaLivre(){
 return !(S.agenda?.pausa>0||S.agenda?.pico>0||SLEIGH||FAME.lim||FAME.e||ents.some(e=>e.ty==='critico'||e.extraCafe));
}
function reservarEvento(){S.agenda.pausa=40}
function agendaTick(dt){
 const a=S.agenda??={cliente:rnd(180,300),especial:rnd(300,480),picoEm:rnd(720,1080),vip:rnd(900,1500),rico:rnd(1800,2700),pausa:0,pico:0};
 if(tutOn()||T-LASTIN>45)return;
 for(const k of ['cliente','picoEm','vip','rico','pausa','pico'])if(a[k]>0)a[k]-=dt;
 if(dlvOwn())a.especial-=dt;
 if(!agendaLivre()||S.critIn<=30||(XMAS()&&sleighT<=15))return;
 const d=S.dlv;
 if(a.rico<=0||a.cliente<=0){
  if(queue().length>=4)return;
  const rico=a.rico<=0,n=ents.length;
  if(rico&&typeof heliChegar==='function'&&S.lv>=3){a.rico=rnd(1800,2700);heliChegar();return}
  spawn('normal');if(ents.length===n)return;
  const e=ents[ents.length-1];e.extraCafe=rico?300:50;e.pat*=1.5;
  if(rico)a.rico=rnd(1800,2700);else a.cliente=rnd(180,300);
  toast(rico?'💎 Milionário! Gorjeta de 300 moedas':'💛 Cliente generoso! Gorjeta de 50 moedas');
 }else if(a.vip<=0&&S.lv>=4&&S.objs.some(isChair)){
  a.vip=rnd(900,1500);famArrive();
 }else if(a.especial<=0&&d?.st==='idle'&&d.order&&!d.order.especial&&!d.order.estreia){
  a.especial=rnd(300,480);d.order.especial=1;d.order.pay=Math.round(d.order.pay*1.25);
  d.order.who='⭐ '+d.order.who;toast('🛵 Pedido especial! Pagamento aumentado em 25%');
 }else if(a.picoEm<=0){
  a.picoEm=rnd(720,1080);a.pico=60;const tm=temaPico();a.picoTema=tm;if(typeof vinheta==='function'){vinheta('pico');if(destaqueCafe){destaqueCafe.txt=[tm.t,tm.s];destaqueCafe.ic=tm.i}}toast(tm.i+' '+tm.t+'! Mais clientes por um minuto');
 }else return;
 reservarEvento();save();
}

function destaqueNivel(l){
 if(l===DLV_LV)return '🛵 Moto grátis';
 const env=Object.values(ENVS).find(e=>e.lv===l);
 if(env)return env.i+' '+env.n;
 const f=Object.values(STAFF).find(e=>e.lv===l);
 if(f)return f.n;
 const r=Object.keys(REC).find(k=>REC[k].lv===l&&recOk(k));
 if(r)return REC[r].n;
 const tam=SIZES.find(z=>z[2]===l);
 if(tam)return 'Terreno '+tam[0]+'×'+tam[0];
 return '+'+LVREW(l)+' moedas';
}
function atualizarRota(){
 const l=S.lv+1,b=$('rotaCafe'),n=needXP(S.lv),m=S.trilha;
 const key=[l,S.xp,m.baus].join('/');
 if(b.dataset.etapa===key)return;
 b.dataset.etapa=key;
 b.innerHTML='<span>Nv. '+l+' · '+destaqueNivel(l)+'</span><strong>'+(n-S.xp)+' XP</strong>'+(m.baus?'<em>🎁 '+m.baus+'</em>':'');
 b.setAttribute('aria-label','Ver trilha. Faltam '+(n-S.xp)+' XP para o nível '+l+'. Moedores disponíveis: '+m.baus);
}
function mostrarTrilha(B){
 const l=S.lv,n=needXP(l),m=S.trilha;
 $('shT').textContent='Trilha do café';
 const etapas=['25 moedas','Moedor de bronze','+5 de maestria em '+REC[receitaMarco(l)].n,'Nível '+(l+1)+' · '+destaqueNivel(l+1)];
 const linhas=etapas.map((t,i)=>{
  const falta=Math.ceil(n*(i+1)/4)-S.xp;
  return '<li><b>'+25*(i+1)+'%</b><span>'+t+'</span><small>'+(falta<=0?'✓ Ganho':falta+' XP')+'</small></li>';
 }).join('');
 let futuro='';
 for(let v=l+1;v<=l+4;v++){
  const itens=newAt(v).map(x=>x.n);
  futuro+='<p><b>Nível '+v+' · +'+LVREW(v)+' moedas</b><br>'+itens.join(' · ')+'</p>';
 }
 B.innerHTML='<section class="trilha"><header>Nível '+l+'<strong>'+S.xp+' / '+n+' XP</strong></header><progress max="'+n+'" value="'+S.xp+'"></progress><ol>'+linhas+'</ol>'+
 (m.baus?'<button class="btn" data-abrirtrilha>Abrir moedor de bronze ('+m.baus+')</button>':'')+
 '<h4>Próximos níveis</h4>'+futuro+'<small>Itens e contratações aparecem na loja ao liberar. A primeira moto é grátis.</small></section>';
}
