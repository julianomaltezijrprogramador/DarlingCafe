// Novidades do jogo. Toda versão publicada entra aqui, no topo: a tela Novidades e o README saem desta lista
const NOVIDADES=[
 {v:'2026.12.22.82',d:'22/12',t:'Seu café mais protegido',l:['Corrigido: abrir o jogo em outro aparelho podia trazer de volta um café mais antigo','Agora vale sempre o café mais adiantado, e o outro fica guardado como cópia','Se este aparelho tiver uma cópia mais adiantada do seu café, o jogo oferece para recuperar']},
 {v:'2026.12.22.81',d:'22/12',t:'Botão de Amigos na tela',l:['Amigos saiu do Menu e ganhou um botão próprio, logo acima do Inventário','O botão avisa quando tem presente, pedido de amizade ou prêmio, e mostra quantos amigos estão online','O Ranking continua no Menu']},
 {v:'2026.12.22.80',d:'22/12',t:'Ajude os seus amigos',l:['Na visita, toque em Ajudar no café e faça 5 tarefas: limpar mesas, regar plantas, varrer e mais','Você ganha moedas e XP, e o seu amigo também recebe um agradecimento','Meta da semana com amigos: cada ajuda e cada presente enchem a barra de todos, com 3 moedores de prêmio','Dá para ajudar cada amigo uma vez por dia, até 5 amigos']},
 {v:'2026.12.22.79',d:'22/12',t:'Moedores de café e um aparelho por vez',l:['Os prêmios agora vêm em moedores de café: gire a manivela 4 vezes, e cada volta pode melhorar o que sai da gaveta','Quem já tinha prêmios guardados continua com todos, agora como moedores','Moto e entregador redesenhados: ele sobe na moto, dá a partida e sai para entregar','Papai Noel, trenó e renas novos. Os presentes caem em lugares livres e ficam mais tempo no chão','Abriu o jogo em outro aparelho? O anterior salva e sai, e o café mais atual abre no novo','O jogo fica parado enquanto você lê as novidades']},
 {v:'2026.12.22.78',d:'22/12',t:'Café e cenários de cara nova',l:['Mesas e cadeiras redesenhadas, com um conjunto que combina para cada modelo','Pisos, paredes e janelas novos. A vista da janela mostra o cenário do seu café','Os 5 cenários foram refeitos: campo, floresta, praia, montanha nevada e cidade, de dia e de noite','Tocou no crítico? Ele passa na frente de todos os pedidos','Placa de ampliar maior e sempre legível, até de noite','Esta tela de Novidades, em Configurações']},
 {v:'2026.12.22.77',d:'22/12',t:'Personagens novos e cozinha equilibrada',l:['Jogador, clientes e equipe redesenhados. Quem anda para o fundo aparece de costas','6 cortes de cabelo novos','Limite de fogões, fornos e geladeiras por nível, e 1 bancada para cada receita. Quem passou do limite recebeu as moedas de volta','Botão de recusar entrega em vermelho']},
 {v:'2026.12.22.76',d:'22/12',t:'Começo mais claro e mais equilíbrio',l:['Tutorial com prêmio: 500 moedas e um moedor de bronze para quem faz até o final','Pular tutorial disponível desde o primeiro passo','Toque na placa do café para ver suas estrelas','Melhorias liberadas por nível, com preços novos','Balcões de venda novos, com limite por nível','Entregas com prazo de 2 minutos','Veja quando cada amigo jogou pela última vez']},
 {v:'2026.12.21.73',d:'21/12',t:'Comidas e aparelhos com arte nova',l:['Pratos redesenhados','Fogões, fornos e geladeiras mudam de visual a cada nível','Nível 6 nos aparelhos industriais, com modo turbo','Equipe separada em ativos no salão e bônus passivo']},
 {v:'2026.12.21.71',d:'21/12',t:'Amigos online',l:['Veja quais amigos estão jogando agora','Visite um café com o seu personagem e o seu pet e sente para tomar café com o amigo','Moedores respondem mais rápido ao toque']},
 {v:'2026.12.21.70',d:'21/12',t:'Modo Leve',l:['Opção para celulares mais simples: menos efeitos e jogo mais fluido']},
 {v:'2026.12.21.69',d:'21/12',t:'Moto e atendimento',l:['Moto e entregador novos, com vaga fixa e poste de luz','Clientes especiais têm uma mesa só para eles']},
 {v:'2026.12.21.68',d:'21/12',t:'Decorar e visitas',l:['Menu Decorar com fachada, paredes, pisos, janelas e cenários','Óculos Turn Down para você e para o pet']},
 {v:'2026.12.21.66',d:'21/12',t:'Pets',l:['Pets com amizade, nome e roupas','Cada roupa do personagem dá um bônus','Arte nova de todos os pets']},
 {v:'2026.12.21.65',d:'21/12',t:'Ranking e horário de pico',l:['Ranking da semana, geral e entre amigos','Aviso quando começa o horário de pico','Amigos aparecem para visitar o seu café']},
 {v:'2026.12.21.60',d:'21/12',t:'Milionário de helicóptero',l:['Um milionário pousa perto do café e gasta alto','Estrelas do café mais difíceis e com prêmios melhores']},
 {v:'2026.12.21.52',d:'21/12',t:'Moedor da vovó e moedas voando',l:['Moedor da vovó cheio a cada 15 minutos: 4 voltas para abrir a gaveta','Moedas voam até o contador quando você recebe']},
 {v:'2026.12.21.44',d:'21/12',t:'Convide amigos',l:['Convite pelo WhatsApp, bônus de amizade e prêmios para os dois','Tutorial com o dedinho mostrando cada passo']},
 {v:'2026.12.21.41',d:'21/12',t:'Conta e convidado',l:['Jogue como convidado ou crie uma conta com e-mail','Convidado também aparece no ranking']}
];
(()=>{
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const lista=n=>`<ul class="novL">${n.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
 const rsOrig=renderSheet;
 renderSheet=function(){
  if(sheet==='novidades'){const B=$('shB');$('sheet').dataset.view=sheet;$('sheet').classList.add('fixh');sig='novidades';$('shT').textContent='Novidades';S.novV=NOVIDADES[0].v;B.innerHTML=NOVIDADES.map((n,i)=>`<div class="novC ${i?'':'nv0'}"><div class="novT"><b>${esc(n.t)}</b><small>${n.d}</small></div>${lista(n)}<small class="novV">versão ${n.v}</small></div>`).join('');return}
  const r=rsOrig.apply(this,arguments);
  if(sheet==='config'){const h=[...$('shB').querySelectorAll('[data-hopen]')][0]?.closest('.row');if(h&&!$('shB').querySelector('[data-nov]')){const d=document.createElement('div');d.className='row';d.innerHTML=`<span class="e" style="font-size:28px;text-align:center">✨</span><div><div class="t">Novidades</div><div class="s">O que mudou em cada versão do jogo</div></div><button class="btn b2" data-nov>Ver</button>`;h.after(d)}}
  return r};
 const sgOrig=sheetSig;try{sheetSig=()=>sheet==='novidades'?'novidades':sgOrig()}catch(e){}
 $('shB').addEventListener('click',e=>{if(e.target.closest('[data-nov]')){sfx('pop');openSheet('novidades')}});
 // depois de uma atualização, mostra uma vez o que chegou. Quem acabou de começar não vê
 const t=setInterval(()=>{
  if(!S||document.getElementById('splash'))return;const n=NOVIDADES[0];if(S.novV===n.v)return;
  if(tutOn()||S.lv<2){if(S.lv<2)S.novV=n.v;return}
  if(inicioPendente()||sheet||edit||S.maqBack||typeof VISITA!=='undefined'&&VISITA||(typeof GUIA!=='undefined'&&GUIA)||document.querySelector('#lvup.on,#news.on,#cfm.on,#loot.on,#cvM.on,#login.on,#nmM.on,#nvM.on,#nvBoas.on'))return;
  S.novV=n.v;save();clearInterval(t);cvModal('✨',n.t,lista(n),'Entendi',()=>{})},1500);
})();
addEventListener('load',()=>{try{const en={'Novidades':"What's new",'O que mudou em cada versão do jogo':'What changed in each version','Ver':'View'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}});
