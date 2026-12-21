// Minha Jornada: objetivos permanentes, independentes das missões diárias.
// Cada etapa é resgatável uma única vez e os contadores são acumulativos.
const JORNADA=[
 [1,'Primeiro cafezinho','Prepare 1 receita','cooked',1,'coins',250],
 [1,'Primeiro sorriso','Atenda 1 cliente','served',1,'coins',300],
 [2,'Casa cheia','Atenda 10 clientes','served',10,'coins',400],
 [2,'Meu primeiro forno','Alcance o nível 2','lv',2,'item','forno'],
 [2,'Primeiros investimentos','Invista 150 moedas','spent',150,'coins',450],
 [3,'Hora de gelar','Alcance o nível 3','lv',3,'item','geladeira'],
 [3,'Mão na massa','Prepare 15 receitas','cooked',15,'coins',500],
 [3,'Clientes felizes','Atenda 25 clientes','served',25,'coins',450],
 [4,'Mais lugares','Alcance o nível 4','lv',4,'item','mesa'],
 [4,'Café movimentado','Atenda 40 clientes','served',40,'coins',550],
 [4,'Uma conquista por vez','Complete 1 missão diária','mis',1,'coins',400],
 [5,'Nas ruas!','Alcance o nível 5','lv',5,'coins',750],
 [5,'Primeira entrega','Conclua 1 entrega','deliv',1,'coins',600],
 [6,'O segredo do sabor','Prepare 25 cafés','cafe',25,'mast',12],
 [6,'Primeiros pedidos','Conclua 3 entregas','deliv',3,'coins',450],
 [7,'Receita especial','Consiga 1 estrela de maestria','stars',1,'coins',600],
 [7,'Um novo ajudante','Contrate um funcionário','hire',1,'chest','bronze'],
 [8,'Mais experiência','Prepare 80 receitas','cooked',80,'mast',20],
 [8,'Clientes fiéis','Atenda 120 clientes','served',120,'coins',700],
 [9,'Mestre dos sabores','Consiga 2 estrelas de maestria','stars',2,'chest','prata'],
 [9,'Equipe eficiente','Evolua um funcionário ao nível 2','staff2',1,'coins',700],
 [10,'Um novo capítulo','Alcance o nível 10','lv',10,'manager',1],
 [10,'Gestão profissional','Tenha o gerente contratado','manager',1,'coins',900],
 [11,'Nova cozinha','Alcance o nível 11','lv',11,'item','forno2'],
 [11,'Estrada afora','Conclua 20 entregas','deliv',20,'moto',1],
 [12,'Receitas memoráveis','Consiga 4 estrelas de maestria','stars',4,'mast',30],
 [13,'Equipe em evolução','Evolua um funcionário ao nível 3','staff3',1,'staff',1],
 [14,'Crescimento do café','Invista 10000 moedas','spent',10000,'chest','prata'],
 [15,'Refrigeração profissional','Alcance o nível 15','lv',15,'item','geladeira2'],
 [15,'Casa de respeito','Alcance o nível 15','lv',15,'chest','ouro'],
 [16,'Salão movimentado','Atenda 1500 clientes','served',1500,'coins',1500],
 [17,'Entregador experiente','Conclua 80 entregas','deliv',80,'moto',1],
 [18,'Crítica gastronômica','Agrade 3 críticos','crit',3,'chest','ouro'],
 [19,'Equipe dos sonhos','Faça 500 tarefas com funcionários','staffJ',500,'staff',1],
 [20,'Um salão elegante','Alcance o nível 20','lv',20,'item','mesa4'],
 [20,'Grande cafeteria','Alcance o nível 20','lv',20,'chest','ouro'],
 [21,'Sabores inesquecíveis','Consiga 10 estrelas de maestria','stars',10,'mast',50],
 [22,'Café famoso','Atenda 3500 clientes','served',3500,'chest','ouro'],
 [23,'Reconhecimento','Agrade 6 críticos','crit',6,'chest','diamante'],
 [24,'Gerente veterano','Evolua o gerente ao nível 10','manager10',1,'staffge',1],
 [25,'Cozinha de mestre','Alcance o nível 25','lv',25,'item','fogao3'],
 [25,'Lenda da cafeteria','Alcance o nível 25','lv',25,'chest','diamante']
].map(([lv,n,d,k,g,r,v],i)=>({id:'j'+i,lv,n,d,k,g,r,v}));
// Bancadas de prêmio: ids próprios para não mudar o progresso já salvo
[[2,'Mais um balcão','Atenda 15 clientes','served',15,'item','balcao'],
 [6,'Balcão de apoio','Prepare 40 receitas','cooked',40,'item','balcao'],
 [12,'Linha de serviço','Alcance o nível 12','lv',12,'item','balcao'],
 [18,'Serviço rápido','Atenda 800 clientes','served',800,'item','balcao'],
 [24,'Balcão de mestre','Conclua 50 entregas','deliv',50,'item','balcao']
].forEach(([lv,n,d,k,g,r,v],i)=>JORNADA.push({id:'jb'+i,lv,n,d,k,g,r,v}));
JORNADA.sort((a,b)=>a.lv-b.lv);
function jornadaInit(){
 S.jornada??={got:{}};
 // Gerente é um desbloqueio do nível 10, mesmo se o jogador ainda não abrir a jornada.
 jornadaGerente();
}
function jornadaGerente(){
 if(!S||S.lv<10)return;
 S.jornada??={got:{}};
 if(S.jornada.gerenteEntregue)return;
 if(!(S.staff.ge>0)){
  S.staff.ge=1;
  S.jornada.gerenteEntregue=true;
  S.jornada.gerenteNovo=true;
 }else{
  // Quem já pagou pela contratação recebe uma compensação uma única vez.
  S.coins+=STAFF.ge.cost[0];
  S.jornada.gerenteEntregue=true;
  S.jornada.gerenteCompensado=true;
 }
 save();
}
function jornadaValor(m){
 const st=S.stats||{};
 switch(m.k){
  case 'lv':return S.lv;
  case 'stars':return Object.keys(REC).reduce((n,r)=>n+stars(r),0);
  case 'hire':return Object.values(S.staff).filter(v=>v>0).length;
  case 'staff2':return Object.values(S.staff).some(v=>v>=2)?1:0;
  case 'staff3':return Object.values(S.staff).some(v=>v>=3)?1:0;
  case 'manager':return S.staff.ge>0?1:0;
  case 'manager10':return S.staff.ge>=10?1:0;
  default:return st[m.k]||0;
 }
}
function jornadaPronta(m){return S.lv>=m.lv&&!S.jornada.got[m.id]&&jornadaValor(m)>=m.g}
function jornadaPendentes(){return JORNADA.filter(jornadaPronta).length}
function jornadaPremiar(m){
 switch(m.r){
  case 'coins':S.coins+=m.v;coinPop();break;
  case 'item':S.free[m.v]=(S.free[m.v]||0)+1;break;
  case 'mast':{
   const r=Object.keys(REC).filter(k=>REC[k].lv<=S.lv&&recOk(k)).sort((a,b)=>((S.mast[a]||0)-(S.mast[b]||0)))[0]||'cafe';
   addMast(r,m.v);break;
  }
  case 'chest':giveChest(m.v);break;
  case 'moto':if(S.dlv&&S.dlv.own&&S.dlv.lv<MOTO_UP.length)S.dlv.lv++;else S.coins+=350;break;
  case 'staff':{
   const k=['wt','ck','ba','ge','en'].filter(k=>S.staff[k]>0&&S.staff[k]<STAFF_MAX).sort((a,b)=>S.staff[a]-S.staff[b])[0];
   if(k)S.staff[k]++;else S.coins+=500;break;
  }
  case 'staffge':if(S.staff.ge>0&&S.staff.ge<STAFF_MAX)S.staff.ge++;else S.coins+=500;break;
  case 'manager':jornadaGerente();break;
 }
}
function jornadaPegar(id){
 const m=JORNADA.find(m=>m.id===id);
 if(!m||!jornadaPronta(m))return;
 S.jornada.got[id]=1; // marca antes de conceder, inclusive para baús
 jornadaPremiar(m);sfx('level');toast('🏆 Jornada: '+m.n+' concluída!');save();hud();renderSheet();
}
function jornadaPegarTudo(){
 const prontos=JORNADA.filter(jornadaPronta);
 if(!prontos.length)return toast('Nenhuma recompensa disponível para resgatar.');
 // Marcar antes de pagar impede resgates repetidos, inclusive quando há XP em baús.
 for(const m of prontos)S.jornada.got[m.id]=1;
 let totalMoedas=0,baus=0;
 for(const m of prontos){
  if(m.r==='coins')totalMoedas+=m.v;
  if(m.r==='chest')baus++;
  jornadaPremiar(m);
 }
 sfx('level');save();hud();renderSheet();
 toast('🏆 '+prontos.length+' prêmios recebidos!'+(totalMoedas?' +'+fmtN(totalMoedas)+' moedas':'')+(baus?' · '+baus+' baú(s)':'') );
}
function jornadaPremio(m){return {item:'📦 '+(DEF[m.v]?.n||m.v)+' grátis (Inventário)',coins:'🪙 '+m.v+' moedas',mast:'⭐ +'+m.v+' maestria',chest:'🎁 Baú '+m.v,moto:'🛵 Melhoria grátis da moto',staff:'👩‍🍳 Melhoria de ajudante',staffge:'💼 Melhoria do gerente',manager:'💼 Gerente grátis'}[m.r]}
// A lista de objetivos recebidos começa recolhida para priorizar as tarefas úteis.
let jornadaConcluidasAbertas=false;
function jornadaCartao(m){
 const got=!!S.jornada.got[m.id],locked=S.lv<m.lv,p=jornadaValor(m),ready=jornadaPronta(m);
 return '<div class="jorn-item '+(got?'jorn-done':ready?'jorn-ready':locked?'jorn-lock':'')+'" data-jorn-item="'+m.id+'"><div class="jorn-top"><b>Nv. '+m.lv+' · '+m.n+'</b><span>'+(got?'✓ Recebido':locked?'🔒 Nível '+m.lv:ready?'🎁 Disponível':Math.min(p,m.g)+' / '+m.g)+'</span></div><div>'+m.d+'</div>'+
 (!got&&!ready&&!locked?'<div class="jorn-progress"><i style="width:'+Math.min(100,Math.max(0,p/m.g*100))+'%"></i></div>':'')+
 '<small>'+jornadaPremio(m)+'</small>'+(ready?'<button class="btn" data-jornada="'+m.id+'">Resgatar prêmio</button>':'')+'</div>';
}
function jornadaTela(B){
 $('shT').textContent='📜 Minha Jornada';
 const concluidas=JORNADA.filter(m=>S.jornada.got[m.id]);
 const prontas=JORNADA.filter(jornadaPronta);
 const andamento=JORNADA.filter(m=>!S.jornada.got[m.id]&&!jornadaPronta(m));
 const prox=andamento.find(m=>S.lv>=m.lv)||andamento[0];
 let resumo='';
 if(prox){
  const valor=jornadaValor(prox),bloqueada=S.lv<prox.lv;
  resumo='<div class="jorn-next"><b>🎯 Próximo objetivo</b><div>'+prox.n+'</div><small>'+prox.d+'</small>'+
   (bloqueada?'<div class="jorn-next-meta">Libera no nível '+prox.lv+'</div>':'<div class="jorn-next-meta">'+Math.min(valor,prox.g)+' / '+prox.g+'</div><div class="jorn-progress"><i style="width:'+Math.min(100,Math.max(0,valor/prox.g*100))+'%"></i></div>')+'</div>';
 }
 B.innerHTML='<div class="jorn-head"><b>'+concluidas.length+' / '+JORNADA.length+' objetivos concluídos</b><p>Missões únicas até o nível 25. Sem prazo para completar!</p>'+
 (prontas.length?'<button class="btn" data-jorn-all style="width:100%;margin:8px 0">🎁 Receber tudo ('+prontas.length+')</button>':'')+'</div>'+resumo+
 (prontas.length?'<h4 class="jorn-section">🎁 Disponíveis ('+prontas.length+')</h4>'+prontas.map(jornadaCartao).join(''):'')+
 (andamento.length?'<h4 class="jorn-section">🎯 Em andamento ('+andamento.length+')</h4>'+andamento.map(jornadaCartao).join(''):'')+
 (concluidas.length?'<button type="button" class="jorn-collapse" data-jorn-toggle aria-expanded="'+jornadaConcluidasAbertas+'">✓ Concluídas ('+concluidas.length+') <span>'+(jornadaConcluidasAbertas?'▲ Recolher':'▼ Mostrar')+'</span></button>'+
 (jornadaConcluidasAbertas?concluidas.map(jornadaCartao).join(''):''):'');
}

// Rola apenas na abertura da aba; não interfere na leitura ou no resgate.
function jornadaRolarAoPremio(){
 const B=$('shB');
 requestAnimationFrame(()=>{
  if(sheet!=='jornada')return;
  const alvo=B.querySelector('.jorn-ready')||B.querySelector('.jorn-next');
  if(!alvo)return;
  const topo=alvo.getBoundingClientRect().top-B.getBoundingClientRect().top+B.scrollTop;
  B.scrollTop=Math.max(0,topo-12);
 });
}
