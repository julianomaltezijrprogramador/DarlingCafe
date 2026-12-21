// Nuvem: conta por código no e-mail, salvamento online, ranking e amigos (Supabase).
const NUVEM_URL='https://ojkrljywmrfyvzcfspmn.supabase.co';
const NUVEM_KEY='sb_publishable__EPy1EA2IkHyOqt0jWQ2pg_wWwBNpGc';
const NV_SES='dc-sessao',NV_ULT='dc-nuvem-ult',NV_PRESENTE=100;
let nvVer=0,NV=null,nvAba='rank',nvEmail='',nvPasso='entrar',nvMsg='',nvRank=null,nvAmigos=null,nvRec=[],nvEnviou=0,nvBusy=0,nvUltEnvio=0,VISITA=null;
const nvOk=()=>!/COLE_/.test(NUVEM_KEY);
try{NV=JSON.parse(localStorage.getItem(NV_SES))}catch(e){NV=null}
const nvGuarda=()=>{try{NV?localStorage.setItem(NV_SES,JSON.stringify(NV)):localStorage.removeItem(NV_SES)}catch(e){}};
const nvEsc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

async function nvAuth(caminho,corpo){
 const r=await fetch(NUVEM_URL+'/auth/v1/'+caminho,{method:'POST',headers:{apikey:NUVEM_KEY,'Content-Type':'application/json'},body:JSON.stringify(corpo)});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.error_description||j.message||('Erro '+r.status));return j
}
function nvSessao(j){NV={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,id:j.user.id,email:j.user.email};nvGuarda()}
async function nvToken(){
 if(!NV)throw new Error('Entre na sua conta');
 if(Date.now()>NV.exp-60000){
  try{nvSessao(await nvAuth('token?grant_type=refresh_token',{refresh_token:NV.rt}))}
  catch(e){if(navigator.onLine!==false){NV=null;nvGuarda()}throw new Error('Sua sessão expirou. Entre de novo.')}
 }
 return NV.at
}
async function nvApi(caminho,{metodo='GET',corpo,prefer,keep}={}){
 const h={apikey:NUVEM_KEY,Authorization:'Bearer '+await nvToken(),'Content-Type':'application/json'};if(prefer)h.Prefer=prefer;
 const r=await fetch(NUVEM_URL+'/rest/v1/'+caminho,{method:metodo,headers:h,body:corpo?JSON.stringify(corpo):undefined,keepalive:!!keep});
 if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.message||('Erro '+r.status))}
 return r.status===204?null:r.json().catch(()=>null)
}

// ---------- entrar / sair ----------
const nvRedir=()=>encodeURIComponent(location.origin+location.pathname);
function nvErro(m){m=String(m||'');
 if(/invalid login/i.test(m))return 'E-mail ou senha errados.';
 if(/already registered|already been registered|exists/i.test(m))return 'Esse e-mail já tem conta. Toque em Entrar.';
 if(/not confirmed/i.test(m))return 'Falta confirmar o e-mail: toque no link que enviamos (olhe o spam).';
 if(/password.*(6|short|weak|characters)/i.test(m))return 'A senha precisa ter pelo menos 6 caracteres.';
 if(/rate|seconds|limit|security purposes/i.test(m))return 'Muitas tentativas. Espere um pouco e tente de novo.';
 if(/fetch|network/i.test(m))return 'Sem internet agora.';
 return 'Não deu: '+m}
const nvCampos=()=>({em:($('nvEm')?.value||'').trim().toLowerCase(),se:$('nvSe')?.value||'',s2:$('nvS2')?.value||''});
async function nvEntrar(){
 const {em,se}=nvCampos();nvEmail=em;
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){nvMsg='Digite um e-mail válido.';return renderSheet()}
 if(!se){nvMsg='Digite sua senha.';return renderSheet()}
 nvBusy=1;nvMsg='';renderSheet();
 try{nvSessao(await nvAuth('token?grant_type=password',{email:em,password:se}));nvMsg='';sfx('level');toast('☁️ Conta conectada!');nvBusy=0;await nvAoEntrar();nvPresentes()}
 catch(e){nvMsg=nvErro(e.message)}
 nvBusy=0;renderSheet()
}
async function nvCriar(){
 const {em,se,s2}=nvCampos();nvEmail=em;
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){nvMsg='Digite um e-mail válido.';return renderSheet()}
 if(se.length<6){nvMsg='A senha precisa ter pelo menos 6 caracteres.';return renderSheet()}
 if(se!==s2){nvMsg='As duas senhas estão diferentes.';return renderSheet()}
 nvBusy=1;nvMsg='';renderSheet();
 try{const j=await nvAuth('signup?redirect_to='+nvRedir(),{email:em,password:se});
  if(j.access_token){nvSessao(j);sfx('level');toast('☁️ Conta criada!');nvBusy=0;nvPasso='entrar';await nvAoEntrar();nvPresentes()}
  else if(j.identities&&!j.identities.length){nvPasso='entrar';nvMsg='Esse e-mail já tem conta. Digite a senha e toque em Entrar.'}
  else{nvPasso='entrar';nvMsg='Conta criada! Enviamos um link para '+em+'. Toque nele para confirmar e depois entre aqui com a senha.'}
 }catch(e){nvMsg=nvErro(e.message)}
 nvBusy=0;renderSheet()
}
async function nvEsqueci(){
 const {em}=nvCampos();nvEmail=em;
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){nvMsg='Digite o e-mail da sua conta.';return renderSheet()}
 nvBusy=1;nvMsg='';renderSheet();
 try{await nvAuth('recover?redirect_to='+nvRedir(),{email:em});nvMsg='Se esse e-mail tiver conta, chega um link em 1 minuto. Toque nele para criar uma senha nova (olhe o spam).'}
 catch(e){nvMsg=nvErro(e.message)}
 nvBusy=0;renderSheet()
}
async function nvNovaSenha(){
 const {se,s2}=nvCampos();
 if(se.length<6){nvMsg='A senha precisa ter pelo menos 6 caracteres.';return renderSheet()}
 if(se!==s2){nvMsg='As duas senhas estão diferentes.';return renderSheet()}
 nvBusy=1;nvMsg='';renderSheet();
 try{const r=await fetch(NUVEM_URL+'/auth/v1/user',{method:'PUT',headers:{apikey:NUVEM_KEY,Authorization:'Bearer '+await nvToken(),'Content-Type':'application/json'},body:JSON.stringify({password:se})});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.message||('Erro '+r.status));
  nvPasso='entrar';nvMsg='';sfx('level');toast('🔑 Senha nova salva!')
 }catch(e){nvMsg=nvErro(e.message)}
 nvBusy=0;renderSheet()
}
function nvSair(){NV=null;nvGuarda();try{localStorage.removeItem(NV_ULT)}catch(e){}nvRank=nvAmigos=null;nvRec=[];nvBadge();toast('Você saiu da conta. O café continua salvo neste aparelho.');renderSheet()}

// entrada pelo link do e-mail (o link volta para o jogo com a sessão no endereço)
(async()=>{const h=new URLSearchParams(location.hash.slice(1));
 if(h.get('error_description')){history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>toast('O link do e-mail venceu ou já foi usado. Peça outro.'),2500);return}
 const at=h.get('access_token'),rt=h.get('refresh_token');if(!at||!rt||!nvOk())return;
 history.replaceState(null,'',location.pathname+location.search);
 try{const r=await fetch(NUVEM_URL+'/auth/v1/user',{headers:{apikey:NUVEM_KEY,Authorization:'Bearer '+at}});const u=await r.json();if(!r.ok||!u.id)throw 0;
  nvSessao({access_token:at,refresh_token:rt,expires_in:+h.get('expires_in')||3600,user:u});
  const rec=h.get('type')==='recovery';if(rec)nvPasso='novasenha';
  setTimeout(async()=>{toast(rec?'Crie sua senha nova':'☁️ Conta conectada!');if(rec)openSheet('nuvem');await nvAoEntrar();nvPresentes()},2500)
 }catch(e){setTimeout(()=>toast('Não deu para entrar pelo link. Tente de novo.'),2500)}
})();

// ---------- salvar / carregar ----------
const NV_PRIV=['daily','login','wk','adv','tips','inventory','centavos','dlv','jornada','snd','pmenu','seen','nb','news','tut','rv','wb','forceNY'];
function nvVitrine(){const v=JSON.parse(JSON.stringify(S));for(const k of NV_PRIV)delete v[k];v.coins=0;if(v.objs)for(const o of v.objs){delete o.c;delete o._s;delete o.port}return v}
const nvResumo=d=>`nível ${d.lv||1} · ${fmtN(d.coins||0)} moedas · ${(d.objs||[]).length} itens`;
async function nvEnviar(keep){
 if(!NV||VISITA||!nvOk())return;
 const ag=new Date().toISOString(),id=NV.id;
 await nvApi('saves?on_conflict=id',{metodo:'POST',corpo:{id,dados:S,versao:APP_VER,atualizado:ag},prefer:'resolution=merge-duplicates,return=minimal',keep});
 await nvApi('perfis?on_conflict=id',{metodo:'POST',corpo:{id,nome:(S.name||'Darling Café').slice(0,30),nivel:S.lv,estrelas:STARS||0,servidos:Math.floor(S.stats?.served||0),vitrine:nvVitrine(),atualizado:ag},prefer:'resolution=merge-duplicates,return=minimal',keep});
 nvUltEnvio=S.seen;try{localStorage.setItem(NV_ULT,ag)}catch(e){}
}
async function nvAoEntrar(){
 let r;try{r=await nvApi('saves?select=dados,atualizado&id=eq.'+NV.id)}catch(e){return toast('Sem conexão com a nuvem agora')}
 const c=r&&r[0];
 if(!c){await nvEnviar().catch(()=>{});toast('☁️ Seu café foi salvo na nuvem!');return}
 const d=c.dados||{},ult=localStorage.getItem(NV_ULT);
 if(ult&&ult>=c.atualizado){await nvEnviar().catch(()=>{});return}
 const novo=(S.lv||1)<=2&&(S.stats?.served||0)<20;
 if(novo)return nvUsarNuvem(c);
 nvPerguntar('Qual café você quer usar?',`Encontramos um café salvo nesta conta.<br><b>Na nuvem:</b> ${nvResumo(d)}<br><b>Neste aparelho:</b> ${nvResumo(S)}`,'Usar o da nuvem','Usar o deste aparelho',()=>nvUsarNuvem(c),()=>nvEnviar().then(()=>toast('☁️ Café deste aparelho salvo na nuvem')).catch(()=>{}))
}
function nvUsarNuvem(c){try{localStorage.setItem(KEY,JSON.stringify(c.dados));localStorage.setItem(NV_ULT,c.atualizado)}catch(e){}save=()=>{};toast('Carregando seu café...');setTimeout(()=>location.reload(),500)}
async function nvConferirOutroAparelho(){
 if(!NV||!nvOk())return;let r;try{r=await nvApi('saves?select=atualizado&id=eq.'+NV.id)}catch(e){return}
 const c=r&&r[0],ult=localStorage.getItem(NV_ULT);if(!c||!ult||c.atualizado<=ult)return;
 const d=(await nvApi('saves?select=dados,atualizado&id=eq.'+NV.id).catch(()=>null))?.[0];if(!d)return;
 nvPerguntar('Café atualizado em outro aparelho',`Você jogou em outro aparelho.<br><b>Na nuvem:</b> ${nvResumo(d.dados)}<br><b>Neste aparelho:</b> ${nvResumo(S)}`,'Usar o da nuvem','Manter este',()=>nvUsarNuvem(d),()=>nvEnviar().catch(()=>{}))
}
setInterval(()=>{if(NV&&!VISITA&&S&&S.seen!==nvUltEnvio&&document.visibilityState==='visible')nvEnviar().catch(()=>{})},60000);
document.addEventListener('visibilitychange',()=>{if(!NV||VISITA)return;if(document.hidden){if(S&&S.seen!==nvUltEnvio)nvEnviar(true).catch(()=>{})}else{nvConferirOutroAparelho();nvPresentes()}});

// ---------- modal ----------
function nvPerguntar(t,txt,a,b,fa,fb){
 let m=$('nvM');if(!m){m=document.createElement('div');m.id='nvM';document.body.appendChild(m)}
 m.innerHTML=`<div class="bx"><div style="font-size:40px">☁️</div><h3>${t}</h3><p>${txt}</p><div class="bt"><button id="nvMb">${b}</button><button id="nvMa" class="ok">${a}</button></div></div>`;
 m.classList.add('on');$('nvMa').onclick=()=>{m.classList.remove('on');fa&&fa()};$('nvMb').onclick=()=>{m.classList.remove('on');fb&&fb()}
}

// ---------- ranking, amigos, presentes ----------
async function nvCarregarRank(){try{nvRank=await nvApi('perfis?select=id,nome,nivel,estrelas,servidos&order=nivel.desc,servidos.desc&limit=50')}catch(e){nvRank={erro:e.message}}if(sheet==='nuvem')renderSheet()}
async function nvCarregarAmigos(){
 try{const me=await nvApi('perfis?select=codigo&id=eq.'+NV.id);NV.codigo=me?.[0]?.codigo||'';nvGuarda();
  const a=await nvApi('amigos?select=amigo&dono=eq.'+NV.id),ids=(a||[]).map(x=>x.amigo);
  nvAmigos=ids.length?await nvApi('perfis?select=id,nome,nivel,estrelas&id=in.('+ids.join(',')+')&order=nivel.desc'):[];
  const hj=new Date().toISOString().slice(0,10),env=await nvApi(`presentes?select=para&de=eq.${NV.id}&dia=eq.${hj}`);nvEnviou=new Set((env||[]).map(x=>x.para))
 }catch(e){nvAmigos={erro:e.message}}
 if(sheet==='nuvem')renderSheet()
}
async function nvAddAmigo(){
 const cod=($('nvAm')?.value||'').trim().toUpperCase();if(cod.length<4){nvMsg='Digite o código do seu amigo.';return renderSheet()}
 try{const p=await nvApi('perfis?select=id,nome&codigo=eq.'+encodeURIComponent(cod));
  if(!p||!p[0]){nvMsg='Nenhum café com esse código.';return renderSheet()}
  if(p[0].id===NV.id){nvMsg='Esse é o seu próprio código 😄';return renderSheet()}
  await nvApi('amigos',{metodo:'POST',corpo:{dono:NV.id,amigo:p[0].id},prefer:'resolution=ignore-duplicates,return=minimal'});
  nvMsg='';sfx('level');toast('👥 '+p[0].nome+' agora é seu amigo!');nvCarregarAmigos()
 }catch(e){nvMsg='Não deu: '+e.message;renderSheet()}
}
async function nvTirarAmigo(id){try{await nvApi('amigos?dono=eq.'+NV.id+'&amigo=eq.'+id,{metodo:'DELETE'});nvCarregarAmigos()}catch(e){toast(e.message)}}
async function nvPresentear(id,nome){
 try{await nvApi('presentes',{metodo:'POST',corpo:{para:id,moedas:NV_PRESENTE},prefer:'return=minimal'});nvEnviou.add(id);sfx('coin');toast(`🎁 Presente enviado para ${nome}!`);gainXP(5);save()}
 catch(e){toast(/duplicate|unique|23505/i.test(e.message)?'Você já mandou presente para esse amigo hoje':'Não deu para enviar o presente')}
 renderSheet()
}
async function nvPresentes(){if(!NV||!nvOk())return;try{nvRec=await nvApi(`presentes?select=id,moedas,de&para=eq.${NV.id}&pego=eq.false&order=criado.desc&limit=50`)||[]}catch(e){}nvBadge();if(sheet==='nuvem')renderSheet()}
async function nvPegarPresentes(){
 try{const r=await nvApi(`presentes?para=eq.${NV.id}&pego=eq.false`,{metodo:'PATCH',corpo:{pego:true},prefer:'return=representation'});
  const t=(r||[]).reduce((a,x)=>a+x.moedas,0);if(t){S.coins+=t;coinPop();sfx('coin');toast(`🎁 +${fmtN(t)} moedas de presentes dos amigos!`);save();hud()}nvRec=[];nvBadge();renderSheet()
 }catch(e){toast('Não deu para pegar os presentes agora')}
}
function nvBadge(){const b=$('socN');if(!b)return;const n=(nvRec||[]).length;b.textContent=n;b.classList.toggle('on',n>0)}

// ---------- visitar ----------
async function nvPublico(q){const r=await fetch(NUVEM_URL+'/rest/v1/'+q,{headers:{apikey:NUVEM_KEY}});if(!r.ok)throw new Error('Erro '+r.status);return r.json()}
async function nvVisitarDestaque(){try{const p=(await nvPublico('perfis?select=id&destaque=eq.true&order=nivel.desc&limit=1'))?.[0];if(!p)return toast('O café modelo ainda não abriu');nvVisitar(p.id,1)}catch(e){toast('Sem conexão agora')}}
async function nvVisitar(id,pub){
 if(VISITA)return;let p;
 try{const q='perfis?select=nome,nivel,vitrine&id=eq.'+id;p=(NV&&!pub?await nvApi(q):await nvPublico(q))?.[0]}catch(e){return toast('Sem conexão agora')}
 if(!p||!p.vitrine)return toast('Esse café ainda não abriu para visitas');
 closeSheet();if(typeof edit!=='undefined'&&edit)setEdit(false);
 VISITA={S:S,ents:ents.slice(),save:save,open:openSheet,nome:p.nome};
 save=()=>{};openSheet=()=>{};
 let v;try{v=migrate({...fresh(),...JSON.parse(JSON.stringify(p.vitrine)),tut:99,wb:1,rv:S.rv,coins:0})}catch(e){VISITA.erro=1}
 if(!v){nvVoltar();return toast('Não deu para abrir esse café')}
 v.trilha??={lv:1,feitos:0,baus:0};v.jornada??={got:{}};v.stats??={};v.daily??={d:'',m:[],chest:0};S=v;ents.length=0;try{buildScenery();syncWaiters();STARS=cafeStars();hud();resize();center()}catch(e){console.warn(e)}
 document.body.classList.add('visitando');
 let b=$('nvVis');if(!b){b=document.createElement('div');b.id='nvVis';document.body.appendChild(b)}
 b.innerHTML=`<div><b>☕ ${nvEsc(p.nome)}</b><span>Nível ${p.nivel} · visitando</span></div><button id="nvVolta">Voltar ao meu café</button>`;
 $('nvVolta').onclick=nvVoltar;sfx('pop')
}
function nvVoltar(){
 if(!VISITA)return;S=VISITA.S;F=S.n||8;ents.length=0;ents.push(...VISITA.ents);save=VISITA.save;openSheet=VISITA.open;VISITA=null;
 document.body.classList.remove('visitando');$('nvVis')?.remove();
 try{buildScenery();syncWaiters();STARS=cafeStars();hud();renderBar();resize();center()}catch(e){console.warn(e)}
 setTimeout(()=>{openSheet('nuvem')},250)
}

// ---------- tela ----------
const nvRei=()=>`<div class="row nvRei"><div style="font-size:32px;text-align:center">👑</div><div><div class="t">King's Café <span class="nvTag">amigo de todos</span></div><div class="s">O café modelo do Darling Café, tudo no máximo. Entre e se inspire!</div></div><button class="btn" data-nv="rei">Visitar</button></div>`;
function nuvemTela(B){
 $('shT').textContent='Amigos e ranking';
 if(!nvOk()){B.innerHTML='<p class="note">A conta online ainda não foi configurada neste jogo.</p>';return}
 if(!NV||nvPasso==='novasenha'){
  B.innerHTML=nvRei()+`<div class="row"><div style="font-size:34px;text-align:center">☁️</div><div><div class="t">Entre para jogar online</div><div class="s">Seu café fica salvo na nuvem, você entra no ranking, adiciona amigos, visita os cafés deles e troca presentes. Crie uma conta com e-mail e senha.</div></div><span></span></div>`+
  (()=>{const olho='<button class="nvOlho" data-nv="olho" aria-label="Mostrar senha">👁</button>',tp=nvVer?'text':'password',em=`<input id="nvEm" type="email" inputmode="email" autocomplete="email" placeholder="seu@email.com" value="${nvEsc(nvEmail)}">`,bt=(k,t)=>`<button class="btn nvBig" data-nv="${k}" ${nvBusy?'disabled':''}>${nvBusy?'Aguarde...':t}</button>`;
   if(nvPasso==='criar')return`<div class="nvTabs"><button data-nv="p-entrar">Entrar</button><button class="on">Criar conta</button></div><div class="nvG">${em}<div class="nvPw"><input id="nvSe" type="${tp}" autocomplete="new-password" placeholder="Crie uma senha (mínimo 6)">${olho}</div><input id="nvS2" type="${tp}" autocomplete="new-password" placeholder="Repita a senha">${bt('criar','Criar conta')}</div>`;
   if(nvPasso==='esqueci')return`<div class="nvG"><p class="note" style="margin:0">Digite o e-mail da conta. Mandamos um link para você criar uma senha nova.</p>${em}${bt('esqueci','Mandar link')}<p class="note" style="margin:0"><button class="nvLink" data-nv="p-entrar">Voltar para Entrar</button></p></div>`;
   if(nvPasso==='novasenha')return`<div class="nvG"><p class="note" style="margin:0">Crie sua senha nova.</p><div class="nvPw"><input id="nvSe" type="${tp}" autocomplete="new-password" placeholder="Senha nova (mínimo 6)">${olho}</div><input id="nvS2" type="${tp}" autocomplete="new-password" placeholder="Repita a senha">${bt('novasenha','Salvar senha')}</div>`;
   return`<div class="nvTabs"><button class="on">Entrar</button><button data-nv="p-criar">Criar conta</button></div><div class="nvG">${em}<div class="nvPw"><input id="nvSe" type="${tp}" autocomplete="current-password" placeholder="Sua senha">${olho}</div>${bt('entrar','Entrar')}<p class="note" style="margin:0;text-align:center"><button class="nvLink" data-nv="p-esqueci">Esqueci minha senha</button></p></div>`})()+
  (nvMsg?`<p class="note nvMsg">${nvEsc(nvMsg)}</p>`:'')+'<p class="note">Seu e-mail não aparece para os outros jogadores. Eles veem só o nome do seu café.</p>';
  return
 }
 const abas=`<div class="chips"><button data-nva="rank" class="${nvAba==='rank'?'on':''}">🏆 Ranking</button><button data-nva="amigos" class="${nvAba==='amigos'?'on':''}">👥 Amigos${nvRec.length?` (${nvRec.length})`:''}</button><button data-nva="conta" class="${nvAba==='conta'?'on':''}">☁️ Conta</button></div>`;
 let h=abas+(nvAba!=='conta'?nvRei():'');
 if(nvAba==='rank'){
  if(!nvRank){h+='<p class="note">Carregando ranking...</p>';nvCarregarRank()}
  else if(nvRank.erro)h+=`<p class="note">Não deu para carregar: ${nvEsc(nvRank.erro)}</p>`;
  else h+='<p class="note">Os 50 melhores cafés, por nível. Toque em Visitar para conhecer o café.</p>'+nvRank.map((p,i)=>`<div class="row nvR ${p.id===NV.id?'cur':''}"><div class="nvPos">${['🥇','🥈','🥉'][i]||i+1}</div><div><div class="t">${nvEsc(p.nome)}${p.id===NV.id?' (você)':''}</div><div class="s">Nível ${p.nivel} · ${'★'.repeat(p.estrelas||0)||'sem estrelas'} · ${fmtN(p.servidos||0)} clientes</div></div>${p.id===NV.id?'<span></span>':`<button class="btn b2" data-nvvis="${p.id}">Visitar</button>`}</div>`).join('')
 }
 else if(nvAba==='amigos'){
  if(!nvAmigos){h+='<p class="note">Carregando amigos...</p>';nvCarregarAmigos()}
  else{
   h+=`<div class="row cur"><div style="font-size:30px;text-align:center">🔑</div><div><div class="t">Seu código: <span class="nvCod">${nvEsc(NV.codigo||'...')}</span></div><div class="s">Passe para os amigos. Eles digitam aqui para adicionar você.</div></div><button class="btn b2" data-nv="copia">Copiar</button></div>`+
   `<div class="nvF"><input id="nvAm" maxlength="8" placeholder="Código do amigo" autocapitalize="characters"><button class="btn" data-nv="add">Adicionar</button></div>`+(nvMsg?`<p class="note nvMsg">${nvEsc(nvMsg)}</p>`:'');
   if(nvRec.length)h+=`<div class="row cur"><div style="font-size:30px;text-align:center">🎁</div><div><div class="t">Presentes recebidos</div><div class="s">${nvRec.length} presente${nvRec.length>1?'s':''} · +${fmtN(nvRec.reduce((a,x)=>a+x.moedas,0))} moedas</div></div><button class="btn" data-nv="pega">Pegar</button></div>`;
   if(nvAmigos.erro)h+=`<p class="note">Não deu para carregar: ${nvEsc(nvAmigos.erro)}</p>`;
   else if(!nvAmigos.length)h+='<p class="note">Você ainda não tem amigos aqui. Mande seu código para alguém!</p>';
   else h+=`<p class="note">Mande ${NV_PRESENTE} moedas de presente para cada amigo, uma vez por dia.</p>`+nvAmigos.map(p=>{const foi=nvEnviou.has&&nvEnviou.has(p.id);return`<div class="row"><div style="font-size:28px;text-align:center">☕</div><div><div class="t">${nvEsc(p.nome)}</div><div class="s">Nível ${p.nivel} · ${'★'.repeat(p.estrelas||0)||'sem estrelas'}</div><div class="nvBts"><button class="btn b2" data-nvvis="${p.id}">Visitar</button><button class="btn" data-nvgift="${p.id}" data-nome="${nvEsc(p.nome)}" ${foi?'disabled':''}>${foi?'Enviado hoje':'🎁 Presente'}</button></div></div><button class="nvX" data-nvdel="${p.id}" aria-label="Remover">✕</button></div>`}).join('')
  }
 }
 else{
  const ult=localStorage.getItem(NV_ULT);
  h+=`<div class="row"><div style="font-size:30px;text-align:center">☁️</div><div><div class="t">Conta conectada</div><div class="s">${nvEsc(NV.email)}<br>${ult?'Último salvamento: '+new Date(ult).toLocaleString(LANG==='en'?'en-US':'pt-BR',{dateStyle:'short',timeStyle:'short'}):'Ainda não salvou'}</div></div><span></span></div>`+
  `<p class="note">O jogo salva na nuvem sozinho a cada minuto e quando você fecha. Para jogar em outro celular, entre lá com o mesmo e-mail.</p>`+
  `<div class="row"><div style="font-size:28px;text-align:center">💾</div><div><div class="t">Salvar agora</div><div class="s">Manda o café deste aparelho para a nuvem</div></div><button class="btn" data-nv="salva">Salvar</button></div>`+
  `<div class="row"><div style="font-size:28px;text-align:center">🚪</div><div><div class="t">Sair da conta</div><div class="s">O café continua neste aparelho</div></div><button class="btn b3" data-nv="sair">Sair</button></div>`
 }
 B.innerHTML=h
}
$('shB').addEventListener('click',async e=>{
 const t=e.target.closest('[data-nv],[data-nva],[data-nvvis],[data-nvgift],[data-nvdel]');if(!t||sheet!=='nuvem')return;const d=t.dataset;
 if(d.nva){nvAba=d.nva;nvMsg='';if(d.nva==='rank')nvRank=null;if(d.nva==='amigos'){nvAmigos=null;nvPresentes()}renderSheet();return}
 if(d.nvvis)return nvVisitar(d.nvvis);
 if(d.nvgift)return nvPresentear(d.nvgift,d.nome);
 if(d.nvdel){if(t.classList.contains('arm'))return nvTirarAmigo(d.nvdel);t.classList.add('arm');t.textContent='Tirar?';return}
 const a=d.nv;
 if(a&&a.startsWith('p-')){const {em}=nvCampos();if(em)nvEmail=em;nvPasso=a.slice(2);nvMsg='';return renderSheet()}
 if(a==='olho'){const v=[$('nvSe')?.value,$('nvS2')?.value],em=$('nvEm')?.value;nvVer=!nvVer;renderSheet();if($('nvSe'))$('nvSe').value=v[0]||'';if($('nvS2'))$('nvS2').value=v[1]||'';if($('nvEm')&&em!=null)$('nvEm').value=em;return}
 if(a==='entrar')return nvEntrar();
 if(a==='criar')return nvCriar();
 if(a==='esqueci')return nvEsqueci();
 if(a==='novasenha')return nvNovaSenha();
 if(a==='rei')return nvVisitarDestaque();
 if(a==='add')return nvAddAmigo();
 if(a==='pega')return nvPegarPresentes();
 if(a==='copia'){try{await navigator.clipboard.writeText(NV.codigo);toast('Código copiado!')}catch(err){toast('Seu código: '+NV.codigo)}return}
 if(a==='salva'){try{await nvEnviar();toast('☁️ Salvo na nuvem!');renderSheet()}catch(err){toast('Não deu para salvar: '+err.message)}return}
 if(a==='sair')return nvPerguntar('Sair da conta?','O café continua salvo neste aparelho. Para voltar, é só entrar de novo com o mesmo e-mail.','Sair','Cancelar',nvSair)
});
$('shB').addEventListener('keydown',e=>{if(e.key!=='Enter'||sheet!=='nuvem'||e.target.tagName!=='INPUT')return;if(e.target.id==='nvAm')return nvAddAmigo();({entrar:nvEntrar,criar:nvCriar,esqueci:nvEsqueci,novasenha:nvNovaSenha}[nvPasso]||(()=>{}))()});

// botão lateral e textos em inglês
(()=>{
 const b=document.createElement('button');b.id='socB';b.setAttribute('aria-label','Amigos e ranking');b.innerHTML='👥<span class="badge" id="socN"></span>';
 ($('jornB')?.parentNode||document.body).appendChild(b);b.onclick=()=>{sfx('pop');openSheet('nuvem')};
 const en={"Amigos e ranking":"Friends & ranking","Entre para jogar online":"Sign in to play online","Enviar código":"Send code","Entrar":"Sign in","Enviando...":"Sending...","Entrando...":"Signing in...","Usar outro e-mail":"Use another email","Mandar o código de novo":"Send the code again","🏆 Ranking":"🏆 Ranking","☁️ Conta":"☁️ Account","Carregando ranking...":"Loading ranking...","Carregando amigos...":"Loading friends...","Visitar":"Visit","O café modelo do Darling Café, tudo no máximo. Entre e se inspire!":"The Darling Café model café, everything maxed out. Come in and get inspired!","amigo de todos":"everyone's friend","O café modelo ainda não abriu":"The model café is not open yet","Adicionar":"Add","Copiar":"Copy","🎁 Presente":"🎁 Gift","Enviado hoje":"Sent today","Presentes recebidos":"Gifts received","Pegar":"Claim","Conta conectada":"Account connected","Salvar agora":"Save now","Salvar":"Save","Sair da conta":"Sign out","Sair":"Sign out","Voltar ao meu café":"Back to my café","Qual café você quer usar?":"Which café do you want to use?","Usar o da nuvem":"Use the cloud one","Usar o deste aparelho":"Use this device's","Manter este":"Keep this one","☁️ Conta conectada!":"☁️ Account connected!","Código copiado!":"Code copied!","☁️ Salvo na nuvem!":"☁️ Saved to the cloud!","Sem conexão agora":"No connection right now","Carregando seu café...":"Loading your café...","Código do amigo":"Friend's code","sem estrelas":"no stars","Manda o café deste aparelho para a nuvem":"Sends this device's café to the cloud","O café continua neste aparelho":"The café stays on this device","Cancelar":"Cancel","Seu e-mail não aparece para os outros jogadores. Eles veem só o nome do seu café.":"Your email is not shown to other players. They only see your café name.","Os 50 melhores cafés, por nível. Toque em Visitar para conhecer o café.":"The top 50 cafés by level. Tap Visit to see a café.","Você ainda não tem amigos aqui. Mande seu código para alguém!":"You have no friends here yet. Send your code to someone!","Passe para os amigos. Eles digitam aqui para adicionar você.":"Share it with friends. They type it here to add you.","O jogo salva na nuvem sozinho a cada minuto e quando você fecha. Para jogar em outro celular, entre lá com o mesmo e-mail.":"The game saves to the cloud every minute and when you close it. To play on another phone, sign in there with the same email.","Seu café fica salvo na nuvem, você entra no ranking, adiciona amigos, visita os cafés deles e troca presentes. Sem senha: mandamos um e-mail para você entrar.":"Your café is saved to the cloud, you join the ranking, add friends, visit their cafés and swap gifts. No password: we email you a sign-in link."};
 Object.assign(en,{"Criar conta": "Create account", "Esqueci minha senha": "Forgot my password", "Mandar link": "Send link", "Voltar para Entrar": "Back to Sign in", "Salvar senha": "Save password", "Aguarde...": "Please wait...", "Sua senha": "Your password", "Repita a senha": "Repeat the password", "Crie uma senha (mínimo 6)": "Create a password (at least 6)", "Senha nova (mínimo 6)": "New password (at least 6)", "Crie sua senha nova.": "Create your new password.", "Crie uma conta com e-mail e senha.": "Create an account with email and password.", "E-mail ou senha errados.": "Wrong email or password.", "Conta criada!": "Account created!", "☁️ Conta criada!": "☁️ Account created!", "🔑 Senha nova salva!": "🔑 New password saved!", "Digite sua senha.": "Type your password.", "As duas senhas estão diferentes.": "The two passwords don't match.", "A senha precisa ter pelo menos 6 caracteres.": "The password needs at least 6 characters."});
 try{for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
 setTimeout(()=>{if(NV&&nvOk()){nvConferirOutroAparelho();nvPresentes()}},4000);
 setInterval(()=>{if(NV&&document.visibilityState==='visible')nvPresentes()},180000);
})();
