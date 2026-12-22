// Aba de desenvolvedor: testes organizados por assunto
(()=>{
 const bt=(id,t,cls)=>`<button class="dvB ${cls||''}" data-dv="${id}">${t}</button>`;
 const card=(ic,tit,sub,btns)=>`<div class="dvC"><div class="dvH"><span>${ic}</span><div><b>${tit}</b>${sub?`<small>${sub}</small>`:''}</div></div><div class="dvG">${btns}</div></div>`;
 const liga=(v,a,b)=>v?a:b;

 function tela(){
  const est=S.cs||0,req=typeof critReq==='function'?critReq():0,cx=S.caixa?S.caixa.n:0;
  return `<div class="dvTopo"><div><b>Versão ${APP_VER}</b><small>Só aparece neste aparelho, com o modo desenvolvedor ativo.</small></div></div>
  <div class="dvInfo"><span>💰 ${fmtN(S.coins)}</span><span>⭐ Nível ${S.lv}</span><span>🏅 ${est}★ · ${S.critOk||0}/${req}</span><span>📦 Caixote ${cx}/2</span></div>`
  +card('💰','Recursos','Moedas, nível e XP',bt('c50k','+50.000 moedas')+bt('c1m','+1.000.000 moedas')+bt('lv1','+1 nível')+bt('lv5','+5 níveis')+bt('xp','+200 XP'))
  +card('🎨','Liberar coisas','Tudo de visual, sem gastar moedas',bt('tudo','Liberar tudo','ok')+bt('skins','Skins de aparelho')+bt('roupas','Roupas')+bt('casa','Paredes, pisos e janelas')+bt('amb','Ambientes')+bt('excl','Exclusivos e raros'))
  +card('🐾','Pets','Amizade vale para o pet aberto na tela Pets',bt('pt:todos','Liberar pets e roupas')+bt('pt:ami','+100 amizade')+bt('pt:tempo','Zerar esperas')+bt('ptela','Abrir tela Pets'))
  +card('🎁','Baús','Abrir mostra a animação de 4 toques',bt('ab:caixote','Abrir caixote')+bt('ab:bronze','Abrir bronze')+bt('ab:prata','Abrir prata')+bt('ab:ouro','Abrir ouro')+bt('ab:diamante','Abrir diamante')+bt('inv','1 de cada no inventário')+bt('cxcheio','Encher caixote (2/2)'))
  +card('🙋','Clientes especiais','Chamam na hora',bt('heli','🚁 Milionário')+bt('cl:famoso','⭐ Famoso (limusine)')+bt('cl:critico','🧐 Crítico')+bt('cl:disfarcado','🕵️ Crítico disfarçado')+bt('cl:vovo','👵 Vovó')+bt('cl:misterioso','❓ Mistério')+bt('cl:estudante','🎒 Estudante')+bt('amigo','💞 Visita de amigo')+bt('lotar','Encher o salão'))
  +card('🏅','Estrelas do café',`Agora: ${est}★ e ${S.critOk||0} de ${req} aprovações`,bt('st+','+1 estrela')+bt('ap+','+1 aprovação')+bt('rep','Simular reprovação')+bt('st0','Zerar estrelas','no'))
  +card('🎉','Eventos e ambiente','',bt('pico','☕ Horário de pico')+bt('ny',liga(S.forceNY,'Fogos: ligado','Fogos de Ano Novo'))+bt('xmas',liga(S.forceXmas,'Natal: forçado','Natal: automático'))+bt('treno','Trenó do Noel')+bt('disco','Discoteca')+bt('arraia','Arraiá')+bt('tempo',liga(S.tfast,'Dia/noite: rápido','Dia/noite: normal'))+bt('clima','Trocar clima'))
  +card('🧭','Telas e guias','Para ver de novo o que o jogador novo vê',bt('tut','Rever tutorial')+bt('ck','Guia do cozinheiro')+bt('nome','Tela de nome do café')+bt('conta','Aviso de criar conta')+bt('semana','Prêmio da semana'))
  +card('⏱️','Tempo','',bt('desc','Modo descanso')+bt('fora','Simular 2h fora')+bt('cx15','Avançar caixote 15 min')+bt('meta','Completar meta da semana'));
 }

 function liberar(o){
  const add=(arr,v)=>{if(!arr.includes(v))arr.push(v)};
  if(o.skins){S.ownSk=Object.keys(MSKIN)}
  if(o.roupas){S.ownO=S.ownO||[];Object.keys(OUTF).forEach(k=>add(S.ownO,k))}
  if(o.casa){S.ownW=S.ownW||[];WALLS.forEach((_,i)=>add(S.ownW,i));S.ownF=S.ownF||[];FLOORS.forEach((_,i)=>add(S.ownF,i));S.ownWin=S.ownWin||[];WINS.forEach((_,i)=>add(S.ownWin,i))}
  if(o.amb){S.ownEnv=S.ownEnv||[];Object.keys(ENVS).forEach(k=>add(S.ownEnv,k))}
  if(o.excl){S.decGot=S.decGot||[];[...EX_C,...EX_R].forEach(e=>{if(!exOwn(e))grantEx(e)});S.frag={}}
 }

 function acao(id){
  const [k,v]=id.split(':');let fecha=0;
  switch(k){
   case 'c50k':S.coins+=50000;break;
   case 'c1m':S.coins+=1000000;break;
   case 'lv1':gainXP(needXP(S.lv)-S.xp);break;
   case 'lv5':for(let i=0;i<5;i++)gainXP(needXP(S.lv)-S.xp);break;
   case 'xp':gainXP(200);break;
   case 'tudo':liberar({skins:1,roupas:1,casa:1,amb:1,excl:1});toast('🎨 Tudo de visual liberado!');break;
   case 'skins':liberar({skins:1});toast('Skins de aparelho liberadas');break;
   case 'roupas':liberar({roupas:1});toast('Roupas liberadas');break;
   case 'casa':liberar({casa:1});toast('Paredes, pisos e janelas liberados');break;
   case 'amb':liberar({amb:1});toast('Ambientes liberados');break;
   case 'excl':liberar({excl:1});toast('Exclusivos e raros liberados');break;
   case 'pt':petsDev(v);toast('🐾 Feito');break;
   case 'ptela':openSheet('pets');fecha=1;break;
   case 'ab':closeSheet();setTimeout(()=>abrirBauPremio(v),150);fecha=1;break;
   case 'inv':S.chestInventory=S.chestInventory||{};for(const c of ['bronze','prata','ouro','diamante'])S.chestInventory[c]=(S.chestInventory[c]||0)+1;toast('🎁 Baús no inventário');break;
   case 'cxcheio':S.caixa={n:2,t:Date.now()};toast('📦 Caixote cheio');break;
   case 'cx15':if(S.caixa)S.caixa.t-=15*60000;toast('⏱️ Caixote adiantado 15 min');break;
   case 'heli':closeSheet();if(!heliChegar())toast('Já tem um helicóptero no café');fecha=1;break;
   case 'cl':closeSheet();spawn(v);toast('Cliente a caminho!');fecha=1;break;
   case 'amigo':closeSheet();if(typeof amigoVisitar==='function')amigoVisitar();else toast('Precisa estar conectado');fecha=1;break;
   case 'lotar':closeSheet();for(let i=0;i<8;i++)setTimeout(()=>spawn('normal'),i*500);fecha=1;break;
   case 'st+':S.cs=Math.min(5,(S.cs||0)+1);S.critOk=0;STARS=S.cs;break;
   case 'ap+':S.critOk=(S.critOk||0)+1;if(S.critOk>=critReq()&&(S.cs||0)<5){S.cs=(S.cs||0)+1;S.critOk=0;STARS=S.cs;toast('+1 estrela!')}break;
   case 'rep':closeSheet();criticReview({critNm:'Teste'},false);fecha=1;break;
   case 'st0':S.cs=0;S.critOk=0;STARS=0;break;
   case 'pico':{closeSheet();const tm=temaPico(),a=S.agenda||(S.agenda={});a.pico=60;a.picoTema=tm;vinheta('pico');if(destaqueCafe){destaqueCafe.txt=[tm.t,tm.s];destaqueCafe.ic=tm.i}toast(tm.i+' '+tm.t+'! Mais clientes por um minuto');fecha=1;break}
   case 'ny':S.forceNY=S.forceNY?0:1;break;
   case 'xmas':S.forceXmas=!S.forceXmas;break;
   case 'treno':closeSheet();audioInit();startSleigh();fecha=1;break;
   case 'disco':closeSheet();audioInit();setDisco(!DISCO);fecha=1;break;
   case 'arraia':closeSheet();audioInit();setArraia(!ARRAIA);fecha=1;break;
   case 'tempo':S.tfast=!S.tfast;break;
   case 'clima':{const ks=['sol','chuva','neve'];setWx(ks[(ks.indexOf(S.wx?S.wx.k:'sol')+1)%3]);break}
   case 'tut':closeSheet();S.tut=0;save();tutTick();fecha=1;break;
   case 'ck':closeSheet();S.guiaEq={};if(S.staff)S.staff.ck=0;ents=ents.filter(e=>e.k!=='ck');if(S.lv<3)S.lv=3;toast('Guia do cozinheiro em instantes');fecha=1;break;
   case 'nome':closeSheet();S.name='Darling Café';S.nomeEscolhido=0;fecha=1;break;
   case 'conta':closeSheet();try{localStorage.removeItem('dc-aviso-conta')}catch(e){}toast('Recarregue a página para ver o aviso');fecha=1;break;
   case 'semana':if(!(typeof NV!=='undefined'&&NV)){toast('Precisa estar conectado');break}S.rk=S.rk||{};S.rk.ant={sem:'2000-S01',pts:999};S.rkPremio=null;toast('O prêmio aparece em até 20 segundos');break;
   case 'desc':closeSheet();setTimeout(()=>{enterStandby();STANDBY_AT-=10*60000},50);fecha=1;break;
   case 'fora':{const g=offGold(2*3600e3);S.coins+=g;toast(`Em 2 horas fora o café renderia ${fmtN(g)} moedas`);break}
   case 'meta':weekState().s0=S.stats.served-WK_GOAL;toast('Meta da semana completa');break;
  }
  sfx('pop');save();hud();if(!fecha)renderSheet();
 }

 const rsOrig=renderSheet;
 renderSheet=function(){
  rsOrig.apply(this,arguments);
  if(sheet!=='loja'||shopCat!=='dev'||!S||!DEVM())return;
  const B=$('shB');B.innerHTML=tela();
  B.querySelectorAll('[data-dv]').forEach(b=>b.onclick=e=>{e.stopPropagation();acao(b.dataset.dv)});
 };
})();
