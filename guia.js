// Guia com dedinho: escurece a tela, só deixa tocar no lugar indicado e pausa o café enquanto isso
let GUIA=null;
(()=>{
 const el=document.createElement('div');el.id='guia';
 el.innerHTML='<div class="gLuz"></div><div class="gBl" data-l="t"></div><div class="gBl" data-l="b"></div><div class="gBl" data-l="l"></div><div class="gBl" data-l="r"></div><div class="gDedo">👆</div><button class="gPula">Pular tutorial</button><div class="gBalao"><span class="gTx"></span><button class="gProx">Próximo</button></div>';
 document.body.appendChild(el);
 const pula=el.querySelector('.gPula'),prox=el.querySelector('.gProx'),luz=el.querySelector('.gLuz'),dedo=el.querySelector('.gDedo'),bal=el.querySelector('.gBalao'),tx=el.querySelector('.gTx'),bl={};
 el.querySelectorAll('.gBl').forEach(b=>bl[b.dataset.l]=b);
 const bloqueio=e=>{e.stopPropagation();e.preventDefault()};
 Object.values(bl).forEach(b=>{b.addEventListener('pointerdown',bloqueio);b.addEventListener('click',bloqueio)});

 // passos: [{sel, txt, antes()}]; fim() roda depois do último toque
 window.guiaIniciar=(passos,fim,tut)=>{GUIA={passos,i:0,fim,tut:!!tut,t0:Date.now(),rolou:0};el.classList.toggle('tut',!!tut);document.body.classList.add('guiaOn');el.classList.add('on');try{passos[0].antes&&passos[0].antes()}catch(e){}};
 window.guiaParar=()=>{GUIA=null;el.classList.remove('on');document.body.classList.remove('guiaOn')};
 const alvo=()=>{if(!GUIA)return null;const p=GUIA.passos[GUIA.i];if(p&&p.info)return null;const a=p&&document.querySelector(p.sel);if(!a)return null;const r=a.getBoundingClientRect();return r.width>0&&r.height>0?{a,r}:null};

 function avancar(){if(!GUIA)return;GUIA.i++;GUIA.t0=Date.now();GUIA.rolou=0;const p=GUIA.passos[GUIA.i];
   if(!p){const f=GUIA.fim;guiaParar();try{f&&f()}catch(err){}return}
   try{p.antes&&p.antes()}catch(err){}}
 // toque no alvo avança
 document.addEventListener('click',e=>{if(!GUIA||GUIA.passos[GUIA.i].info)return;const x=alvo();if(!x||!x.a.contains(e.target))return;setTimeout(avancar,60)},true);
 pula.addEventListener('click',e=>{e.stopPropagation();if(!GUIA||!GUIA.tut)return;perguntaPular()});
 function pularTutorial(){guiaParar();if(sheet)closeSheet();const p=$('menuP'),b=$('menuB');p&&p.classList.remove('on');b&&b.classList.remove('aberto');S.tut=99;save();tutTick();toast('Tutorial pulado. Dá para ver de novo em Configurações.')}
 function perguntaPular(){sfx('pop');if(S.tutPremio||typeof nvPerguntar!=='function')return pularTutorial();
  nvPerguntar('Pular o tutorial?','Quem faz até o final ganha <b>🪙 '+fmtN(TUT_MOEDAS)+' moedas e um moedor de bronze</b>. Se pular, você fica sem a recompensa.','Continuar e ganhar','Pular',null,pularTutorial);const ic=document.querySelector('#nvM .bx>div');if(ic)ic.textContent='🎓'}
 prox.addEventListener('click',e=>{e.stopPropagation();if(GUIA&&GUIA.passos[GUIA.i].info){sfx('pop');avancar()}});
 const carregando=()=>{const sp=$('splash');return!!sp&&sp.isConnected&&getComputedStyle(sp).display!=='none'};

 function quadro(){
  el.classList.toggle('esconde',carregando());
  const pi=GUIA&&GUIA.passos[GUIA.i];el.classList.toggle('info',!!(pi&&pi.info));
  if(pi&&pi.info){
   GUIA.t0=Date.now();luz.style.opacity=0;dedo.style.opacity=0;
   Object.assign(bl.t.style,{left:0,top:0,width:'100%',height:'100%'});bl.b.style.height=bl.l.style.height=bl.r.style.height='0';
   tx.textContent=pi.txt;prox.textContent=pi.bt||'Próximo';const bw=Math.min(340,innerWidth-24);bal.style.width=bw+'px';bal.style.left=(innerWidth-bw)/2+'px';
   bal.style.top=Math.max(80,innerHeight*.5-(bal.offsetHeight||120)/2)+'px';bal.style.opacity=1;
  }
  else if(GUIA){
   const x=alvo();
   if(!x){if(Date.now()-GUIA.t0>8000)guiaParar();luz.style.opacity=0;dedo.style.opacity=0;bal.style.opacity=0;Object.values(bl).forEach(b=>Object.assign(b.style,{left:0,top:0,width:'100%',height:'100%'}));bl.b.style.height=bl.l.style.height=bl.r.style.height='0'}
   else{
    let r=x.r;
    if(!GUIA.rolou&&(r.top<0||r.bottom>innerHeight)){GUIA.rolou=1;x.a.scrollIntoView({block:'center'});r=x.a.getBoundingClientRect()}
    GUIA.t0=Date.now();
    const m=6,L=r.left-m,T=r.top-m,R=r.right+m,B=r.bottom+m;
    Object.assign(luz.style,{left:L+'px',top:T+'px',width:(R-L)+'px',height:(B-T)+'px',opacity:1});
    Object.assign(bl.t.style,{left:0,top:0,width:'100%',height:Math.max(0,T)+'px'});
    Object.assign(bl.b.style,{left:0,top:B+'px',width:'100%',height:Math.max(0,innerHeight-B)+'px'});
    Object.assign(bl.l.style,{left:0,top:T+'px',width:Math.max(0,L)+'px',height:(B-T)+'px'});
    Object.assign(bl.r.style,{left:R+'px',top:T+'px',width:Math.max(0,innerWidth-R)+'px',height:(B-T)+'px'});
    const baixo=r.top>innerHeight*.5;
    Object.assign(dedo.style,{left:(r.left+r.width/2-22)+'px',top:(baixo?r.top-56:r.bottom+4)+'px',opacity:1});
    dedo.classList.toggle('cima',!baixo);
    tx.textContent=GUIA.passos[GUIA.i].txt||'Toque aqui';
    const bw=Math.min(300,innerWidth-24);bal.style.width=bw+'px';
    bal.style.left=Math.max(12,Math.min(innerWidth-bw-12,r.left+r.width/2-bw/2))+'px';
    const bh=bal.offsetHeight||60;
    bal.style.top=(baixo?Math.max(10,r.top-70-bh):Math.min(innerHeight-bh-10,r.bottom+64))+'px';bal.style.opacity=1;
   }
  }
  requestAnimationFrame(quadro)
 }
 requestAnimationFrame(quadro);

 // o café fica parado enquanto o guia está na tela
 const upOrig=update;
 update=function(dt){if(GUIA){T+=dt;for(const o of S.objs)if(o.c&&o.c.t0)o.c.t0+=dt*1000;return}return upOrig.apply(this,arguments)};

 // ---------- tutorial guiado ----------
 const BAR=k=>`#bar [data-a="${k}"]`;
 const naBarra=(k,t)=>({sel:BAR(k),txt:t,antes:()=>{if(sheet)closeSheet()}});
 const fechaMenu=()=>{const p=$('menuP'),b=$('menuB');p&&p.classList.remove('on');b&&b.classList.remove('aberto')};
 const NOVO=[
  {t:'Bem-vindo ao Darling Café! Vamos cozinhar o primeiro prato.',guia:[{info:1,get txt(){return'Bem-vindo ao Darling Café! Vamos aprender rapidinho a cuidar do seu café.'+(S.tutPremio?'':' Faça até o final e ganhe 🪙 '+fmtN(TUT_MOEDAS)+' moedas e um moedor de bronze!')},bt:'Vamos lá!'},naBarra('cardapio','Toque no Cardápio'),{sel:'#shB [data-make="cafe"]',txt:'Toque em Fazer no Café coado'}],fechaFim:1,done:()=>S.objs.some(o=>isStove(o)&&o.c)||S.objs.some(o=>o.t==='balcao'&&o.dish)},
  ...TUT.slice(1,6),
  {t:'No Cardápio você vê o estoque de cada prato, quais fogões estão livres e quem está pedindo o quê. Cada nível novo libera receitas novas.',guia:[naBarra('cardapio','Toque no Cardápio')],ok:1,fecha:1},
  {t:'Na Loja você compra fogões, fornos, geladeiras, bancadas, mesas e decoração. Decoração deixa os clientes mais felizes e aumenta a gorjeta.',guia:[naBarra('loja','Toque na Loja')],ok:1,fecha:1},
  {t:'Em Melhorias você contrata a equipe (garçonete, cozinheiro e mais), aumenta o terreno, compra a moto e melhora seus aparelhos. Tem até um botão Melhorar tudo!',guia:[naBarra('melhor','Toque em Melhorias')],ok:1,fecha:1},
  {t:'No Delivery chegam pedidos grandes que pagam muito bem (abre no nível 5). Prepare os pratos e mande a moto entregar.',guia:[naBarra('delivery','Toque no Delivery')],ok:1,fecha:1},
  {t:'No Inventário ficam os itens que você guarda ou ganha de prêmio. Toque em um item para colocar no café.',guia:[naBarra('inventario','Toque no Inventário')],ok:1,fecha:1},
  {t:'No Menu ficam as Missões do dia, Conquistas, Presente diário, o Moedor da vovó, o Ranking e a Jornada com prêmios únicos. Os Amigos têm um botão só deles, acima do Inventário.',guia:[{sel:'#menuB',txt:'Toque no Menu',antes:()=>{if(sheet)closeSheet()}}],ok:1,fecha:'menu'},
  {t:'Na sua foto fica o seu perfil: personagem e roupas, nome do café e convite para amigos. Bom trabalho e bom jogo!',guia:[{sel:'.pfLogo',txt:'Toque na sua foto',antes:()=>{fechaMenu();if(sheet)closeSheet()}}],ok:1,last:1,fecha:1}];
 if(S&&S.tut!=null&&S.tut>=11&&S.tut<TUT.length)S.tut=S.tut>=14?12:11;
 for(const st of NOVO)if(st.ok){st.guia=[...(st.guia||[]),{info:1,txt:st.t,bt:st.last?'Começar!':'Próximo'}];st.infoFim=1}
 TUT.splice(0,TUT.length,...NOVO);

 let gPasso=-1;
 const ocupado=()=>!!document.querySelector('#lvup.on,#news.on,#cfm.on,#loot.on,#nvBoas.on,#cvM.on,#login.on,#nmM.on,#nvM.on')||edit||!!(window.inicioPendente&&inicioPendente());
 const ttOrig=tutTick;
 tutTick=function(){
  ttOrig.apply(this,arguments);
  if(!tutOn()){gPasso=-1;return}
  const st=TUT[S.tut];
  if(st.guia&&gPasso!==S.tut&&!GUIA&&!ocupado()&&sheet!=='login'&&!carregando()){
   gPasso=S.tut;
   guiaIniciar(st.guia,()=>{if(st.infoFim){$('tutOk').onclick();return}if(st.fechaFim&&sheet)setTimeout(closeSheet,500);tutTick()},1);
  }
 };
 const okOrig=$('tutOk').onclick;
 $('tutOk').onclick=function(){const st=TUT[S.tut];if(st&&st.fecha){if(st.fecha==='menu')fechaMenu();else if(sheet)closeSheet()}return okOrig.apply(this,arguments)};
 $('tutSkip').onclick=perguntaPular;

 // ---------- equipe liberada: leva até Melhorias para contratar ----------
 function guiaEquipe(k){
  const f=STAFF[k];S.guiaEq=S.guiaEq||{};S.guiaEq[k]=1;save();
  const pode=S.coins>=f.cost[0];
  const passos=[naBarra('melhor',`${f.n} ${k==='wt'?'liberada':'liberado'}! Toque em Melhorias`),
   {sel:`#shB [data-k="s${k}"] ${pode?`[data-hire2="${k}"]`:'.t'}`,txt:pode?`Contrate ${k==='ck'?'o cozinheiro':'a garçonete'}: ${k==='ck'?'ele cozinha e leva os pratos para a bancada':'ela serve os clientes para você'}!`:`Junte ${fmtN(f.cost[0])} moedas para contratar. Toque aqui`,antes:()=>{if(typeof melTab!=='undefined'&&melTab!=='cafe'){melTab='cafe';renderSheet()}}}];
  guiaIniciar(passos,()=>{if(pode)setTimeout(()=>toast(k==='ck'?'👨‍🍳 Agora o cozinheiro cozinha por você!':'💁‍♀️ A garçonete já está servindo!'),400)});
 }
 setInterval(()=>{
  if(!S||GUIA||tutOn()||ocupado()||sheet||(typeof VISITA!=='undefined'&&VISITA)||carregando())return;
  for(const k of ['ck']){
   if(!STAFF[k]||S.lv<STAFF[k].lv||(S.staff&&S.staff[k])||(S.guiaEq&&S.guiaEq[k]))continue;
   guiaEquipe(k);break;
  }
 },1500);

 try{const en={'Toque no Cardápio':'Tap the Menu','Toque em Fazer no Café coado':'Tap Make on Drip coffee','Toque na Loja':'Tap the Shop','Toque em Melhorias':'Tap Upgrades','Toque no Delivery':'Tap Delivery','Toque no Inventário':'Tap Inventory','Toque no Menu':'Tap the Menu','Toque na sua foto':'Tap your photo','Pular tutorial':'Skip tutorial','Pet do café: clientes 10% mais pacientes. Só 1 por café, e os pets não somam o bônus. Vale 1 decoração.':'Café pet: customers are 10% more patient. Only 1 per café, and pet bonuses don\'t stack. Counts as 1 decoration.','Pet do café: conversa com a fila, clientes 10% mais pacientes. Só 1 por café, e os pets não somam o bônus.':'Café pet: chats with the line, customers are 10% more patient. Only 1 per café, and pet bonuses don\'t stack.'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();

addEventListener('load',()=>{try{const en={"Bem-vindo ao Darling Café! Vamos aprender rapidinho a cuidar do seu café. Faça até o final e ganhe 🪙 500 moedas e um moedor de bronze!": "Welcome to Darling Café! Let's quickly learn how to run your café. Finish it and win 🪙 500 coins and a bronze chest!", "Pular o tutorial?": "Skip the tutorial?", "Quem faz até o final ganha": "Finish it and you win", "🪙 500 moedas e um moedor de bronze": "🪙 500 coins and a bronze chest", ". Se pular, você fica sem a recompensa.": ". If you skip, you don't get the reward.", "Continuar e ganhar": "Continue and win", "Pular": "Skip", "Tutorial pulado. Dá para ver de novo em Configurações.": "Tutorial skipped. You can replay it in Settings.", "🎓 Tutorial completo!": "🎓 Tutorial complete!", "🎓 Tutorial completo! +500 moedas e um moedor de bronze no Inventário": "🎓 Tutorial complete! +500 coins and a bronze chest in your Inventory", "Faça até o final e ganhe 500 moedas e um moedor de bronze.": "Finish it and win 500 coins and a bronze chest."};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}});
