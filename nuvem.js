// Nuvem: conta por código no e-mail, salvamento online, ranking e amigos (Supabase).
const NUVEM_URL='https://ojkrljywmrfyvzcfspmn.supabase.co';
const NUVEM_KEY='sb_publishable__EPy1EA2IkHyOqt0jWQ2pg_wWwBNpGc';
const NV_SES='dc-sessao',NV_ULT='dc-nuvem-ult',NV_PRESENTE=100,NV_FRAG='sk:amizade',NV_FRAG_N=10;
const nvFrag=()=>(S.frag&&S.frag[NV_FRAG])||0,nvTemSkin=()=>(S.petRoupas||[]).includes('amizade');
const NV_FOTOS={},NV_AV={};
const nvFotoDe=id=>NV_FOTOS[id]||(NV_AV[id]?'av:'+JSON.stringify(NV_AV[id]):'');
const nvGuardaAv=L=>{for(const p of L||[])if(p&&p.av)NV_AV[p.id]=p.av};let nvVer=0,NV=null,nvAba='rank',nvEmail='',nvPasso='entrar',nvMsg='',nvRank=null,nvAmigos=null,nvRec=[],nvEnviou=0,nvBusy=0,nvUltEnvio=0,VISITA=null;
const nvOk=()=>!/COLE_/.test(NUVEM_KEY);
try{NV=JSON.parse(localStorage.getItem(NV_SES))}catch(e){NV=null}
const nvGuarda=()=>{try{NV?localStorage.setItem(NV_SES,JSON.stringify(NV)):localStorage.removeItem(NV_SES)}catch(e){}};
const nvEsc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

async function nvAuth(caminho,corpo){
 const r=await fetch(NUVEM_URL+'/auth/v1/'+caminho,{method:'POST',headers:{apikey:NUVEM_KEY,'Content-Type':'application/json'},body:JSON.stringify(corpo)});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.error_description||j.message||('Erro '+r.status));return j
}
function nvSessao(j){NV={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,id:j.user.id,email:j.user.email||'',anon:!!(j.user.is_anonymous||!j.user.email)};nvGuarda()}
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
 const r=await fetch(NUVEM_URL+'/rest/v1/'+caminho,{method:metodo,headers:h,body:corpo?JSON.stringify(corpo):undefined,...(keep&&(!corpo||JSON.stringify(corpo).length<50000)?{keepalive:true}:{})});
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
const NV_DOM='@jogador.darlingcafe.app';
const nvLogin=t=>{t=(t||'').trim().toLowerCase();return t.includes('@')?t:t+NV_DOM};
const nvNomeConta=e=>(e||'').endsWith(NV_DOM)?e.slice(0,-NV_DOM.length):e;
const nvValido=t=>t.includes('@')?/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t):/^[a-z0-9._-]{3,30}$/.test(t);
const nvCampos=()=>({em:($('nvEm')?.value||'').trim().toLowerCase(),se:$('nvSe')?.value||'',s2:$('nvS2')?.value||''});
// convidado: conta anônima do Supabase, aparece no ranking e salva na nuvem sem e-mail
async function nvConvidado(silencioso){
 if(NV||!nvOk())return;
 try{const j=await nvAuth('signup',{data:{}});if(!j.access_token)throw new Error('sem sessão');nvSessao(j);nvPasso='criar';try{localStorage.setItem('dc-convidado','1');if(!localStorage.getItem(NV_DONO))localStorage.setItem(NV_DONO,NV.id)}catch(e){}
  await nvAssumir();nvPresentes()}
 catch(e){try{localStorage.setItem('dc-convidado','local')}catch(x){}if(!silencioso)console.warn('Convidado só neste aparelho:',e.message)}
}
async function nvEntrar(){
 if(NV&&NV.anon){try{localStorage.setItem('dc-dono-anon',NV.id)}catch(e){}NV=null;nvGuarda()}
 const {em,se}=nvCampos();nvEmail=em;
 if(!nvValido(em)){nvMsg='Digite um e-mail válido.';return renderSheet()}
 if(!se){nvMsg='Digite sua senha.';return renderSheet()}
 nvBusy=1;nvMsg='';renderSheet();
 try{nvSessao(await nvAuth('token?grant_type=password',{email:nvLogin(em),password:se}));nvMsg='';sfx('level');toast('☁️ Conta conectada!');nvBusy=0;await nvAoEntrar();nvPresentes()}
 catch(e){nvMsg=nvErro(e.message)}
 nvBusy=0;renderSheet()
}
async function nvCriar(){
 const {em,se,s2}=nvCampos();nvEmail=em;
 if(!nvValido(em)){nvMsg='Digite um e-mail válido.';return renderSheet()}
 if(se.length<6){nvMsg='A senha precisa ter pelo menos 6 caracteres.';return renderSheet()}
 if(se!==s2){nvMsg='As duas senhas estão diferentes.';return renderSheet()}
 nvBusy=1;nvMsg='';renderSheet();
 if(NV&&NV.anon){try{const r=await fetch(NUVEM_URL+'/auth/v1/user',{method:'PUT',headers:{apikey:NUVEM_KEY,Authorization:'Bearer '+await nvToken(),'Content-Type':'application/json'},body:JSON.stringify({email:nvLogin(em),password:se})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.message||j.error_description||('Erro '+r.status));
   NV.email=j.email||nvLogin(em);NV.anon=false;nvGuarda();try{localStorage.removeItem('dc-convidado')}catch(e){}sfx('level');toast('☁️ Conta criada! Seu café continua o mesmo.');nvPasso='entrar';nvAba='conta';nvEnviar().catch(()=>{})}
  catch(e){nvMsg=/already|exists|registered/i.test(e.message)?'Esse e-mail já tem conta. Toque em Entrar.':nvErro(e.message)}
  nvBusy=0;return renderSheet()}
 try{const j=await nvAuth('signup?redirect_to='+nvRedir(),{email:nvLogin(em),password:se});
  if(j.access_token){nvSessao(j);sfx('level');toast('☁️ Conta criada!');nvBusy=0;nvPasso='entrar';await nvAoEntrar();nvPresentes()}
  else if(j.identities&&!j.identities.length){nvPasso='entrar';nvMsg='Esse e-mail já tem conta. Digite a senha e toque em Entrar.'}
  else{nvPasso='entrar';nvMsg='A conta foi criada, mas o servidor ainda pede confirmação por e-mail. Avise o administrador do jogo.'}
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
async function nvSair(){if(NV&&NV.anon)return;try{if(S&&!VISITA)await nvEnviar(false,true)}catch(e){}NV=null;ses=0;nvGuarda();nvRank=nvAmigos=null;nvRec=[];nvBadge();toast('Você saiu. Seu café ficou salvo na nuvem.');renderSheet()}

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
const NV_PRIV=['foto','daily','login','wk','adv','tips','inventory','centavos','dlv','jornada','snd','pmenu','seen','nb','news','tut','rv','wb','forceNY'];
function nvVitrine(){const v=JSON.parse(JSON.stringify(S));for(const k of NV_PRIV)delete v[k];v.coins=0;v.motoN=S.dlv&&S.dlv.lv||1;if(v.objs)for(const o of v.objs){delete o.c;delete o._s;delete o.port}return v}
const nvResumo=d=>`nível ${d.lv||1} · ${fmtN(d.coins||0)} moedas · ${(d.objs||[]).length} itens`;
// Uma conta joga em um aparelho por vez. Quem abre por último pede a vez: o outro grava tudo, sai, e só então o café mais atual é carregado aqui
const NV_DONO='dc-nuvem-dono',NV_VOLTA='dc-ses-volta';
const SES_ID=(()=>{let v='';try{v=sessionStorage.getItem(NV_VOLTA)||'';sessionStorage.removeItem(NV_VOLTA)}catch(e){}return v||(self.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2))})();
// ses: 0 ainda conferindo, 1 jogando aqui, -1 aberto em outro aparelho
let ses=0,sesRpc=true,sesOcup=null,ultBase=localStorage.getItem(NV_ULT),seenBase=BOOT_SEEN;
const espera=ms=>new Promise(r=>setTimeout(r,ms)),mesmaHora=(a,b)=>!!a&&!!b&&Math.abs(Date.parse(a)-Date.parse(b))<2;
const semFuncao=e=>/could not find|schema cache|PGRST202|does not exist/i.test(e&&e.message||'');
function sesTela(modo){let m=$('dcOutro');if(!m){m=document.createElement('div');m.id='dcOutro';document.body.appendChild(m)}
 if(!modo){m.className='';return}
 m.innerHTML=modo==='busca'?`<div class="bx"><div class="gira"></div><h3>Buscando seu café</h3><p style="margin:0">Carregando o progresso mais recente da sua conta.</p></div>`:`<div class="bx"><div style="font-size:42px">📱</div><h3>Seu café está aberto em outro aparelho</h3><p>O progresso daqui já foi salvo. Só dá para jogar em um lugar por vez com a mesma conta.</p><button id="dcAqui">Jogar aqui</button></div>`;
 m.className='on '+modo;const b=$('dcAqui');if(b)b.onclick=()=>{ses=0;sesTela('busca');nvAssumir(true)}}
const sesFora=()=>{if(ses<0)return;ses=-1;save=()=>{};if(VISITA)VISITA.save=()=>{};sesTela('fora')};
window.jogoParado=()=>!!document.querySelector('#dcOutro.on')||!!document.querySelector('#cvM.on .novL')||sheet==='novidades';

// recarregar mantendo a vez deste aparelho
function nvRecarregar(){try{sessionStorage.setItem(NV_VOLTA,SES_ID)}catch(e){}save=()=>{};if(VISITA)VISITA.save=()=>{};ses=-2;setTimeout(()=>location.reload(),500)}
// quem está mais adiantado: nível, depois clientes servidos, depois XP. A hora do aparelho não serve: abrir um café parado já deixa ela nova
const nvAdiante=(a,b)=>{const p=d=>[+d.lv||1,+(d.stats&&d.stats.served)||0,+d.xp||0],x=p(a),y=p(b);for(let i=0;i<3;i++)if(x[i]!==y[i])return x[i]-y[i];return 0};
// cópias deste aparelho: o café que perde a vez nunca é jogado fora. A mais adiantada de cada conta sempre fica
const NV_COP='dc-copias',nvCopias=()=>{try{return JSON.parse(localStorage.getItem(NV_COP))||[]}catch(e){return[]}};
function nvGuardaCopia(txt,id){try{const d=JSON.parse(txt);if(!d||!d.objs)return;let L=nvCopias();
  // a cópia única das versões anteriores entra na lista antes de qualquer coisa
  const v=localStorage.getItem('dc-copia');if(v){const o=JSON.parse(v);if(o&&o.objs)L.push({id:'',t:o.seen||0,d:o})}
  L.push({id:id||'',t:Date.now(),d});L=L.filter((c,i)=>!L.some((o,j)=>j>i&&o.id===c.id&&o.d.seen===c.d.seen));
  const m=L.filter(c=>!L.some(o=>o.id===c.id&&nvAdiante(o.d,c.d)>0)),r=L.filter(c=>!m.includes(c)).sort((a,b)=>b.t-a.t);L=[...m.slice(-4),...r.slice(0,2)];
  for(;L.length;L.pop())try{localStorage.setItem(NV_COP,JSON.stringify(L));localStorage.removeItem('dc-copia');return}catch(e){}}catch(e){}}
// existe aqui uma cópia mais adiantada deste mesmo café?
function nvCopiaMelhor(todas){if(!NV||!S||VISITA)return null;const v=localStorage.getItem('dc-copia'),L=nvCopias();if(v)try{L.push({id:'',t:0,d:JSON.parse(v)})}catch(e){}
 return L.filter(c=>c.d&&c.d.objs&&(c.id?c.id===NV.id:!!c.d.name&&c.d.name===S.name)&&(todas||!c.nao)&&((c.d.lv||1)>(S.lv||1)||(c.d.lv||1)===(S.lv||1)&&(c.d.stats?.served||0)>(S.stats?.served||0)+20)).sort((a,b)=>nvAdiante(b.d,a.d))[0]||null}
function nvRecuperar(c){nvPerguntar('Recuperar seu café?',`Este aparelho guardou uma cópia mais adiantada: <b>${nvResumo(c.d)}</b>.<br><br>O café de agora: ${nvResumo(S)}. Ele também fica guardado.`,'Recuperar','Agora não',()=>{
  if(ses!==1)return toast('Sem conexão agora. Tente de novo.');const atual=JSON.stringify(S);
  try{nvGuardaCopia(atual,NV.id);localStorage.setItem(KEY,JSON.stringify({...c.d,seen:Date.now()}));localStorage.setItem(NV_DONO,NV.id);localStorage.setItem(NV_ULT,ultBase)}catch(e){try{localStorage.setItem(KEY,atual)}catch(x){}return toast('Não deu para recuperar neste aparelho')}
  sesTela('busca');nvRecarregar()},()=>{const v=localStorage.getItem('dc-copia');if(v)nvGuardaCopia(JSON.stringify(S),NV.id);const L=nvCopias();for(const x of L)if((!x.id||x.id===NV.id)&&nvAdiante(x.d,S)>0)x.nao=1;try{localStorage.setItem(NV_COP,JSON.stringify(L))}catch(e){}})}
let copT=0;setInterval(()=>{if(copT||ses!==1||!S||VISITA||sheet||document.hidden||tutOn()||document.getElementById('splash')||document.querySelector('#news.on,#cvM.on,#lvup.on,#nvM.on,#loot.on'))return;copT=1;const c=nvCopiaMelhor();if(c)nvRecuperar(c)},1500);
function nvUsarNuvem(c){try{const at=localStorage.getItem(KEY);if(at)nvGuardaCopia(at,localStorage.getItem(NV_DONO)||'');localStorage.setItem(KEY,JSON.stringify(c.dados));localStorage.setItem(NV_ULT,c.atualizado);localStorage.setItem(NV_DONO,NV.id)}catch(e){}sesTela('busca');nvRecarregar()}

function nvAssumir(mostra){if(sesOcup)return sesOcup;return sesOcup=(async()=>{
 if(!NV||!nvOk())return;let t=null;
 try{
  if(mostra)sesTela('busca');else t=setTimeout(()=>{if(ses===0)sesTela('busca')},900);
  if(sesRpc){try{
   for(let i=0;;i++){if(await nvApi('rpc/sessao_pedir',{metodo:'POST',corpo:{p_sessao:SES_ID,p_forcar:i>=9}}))break;await espera(1200)}
  }catch(e){if(semFuncao(e))sesRpc=false;else throw e}}
  const r=await nvApi('saves?select=dados,atualizado&id=eq.'+NV.id),c=r&&r[0],dono=localStorage.getItem(NV_DONO),meu=dono===NV.id;
  if(c&&c.dados&&c.dados.objs){
   // o da nuvem vale quando é de outra conta, ou quando outro aparelho gravou depois da última gravação deste e está igual ou mais adiantado
   if(!meu)return nvUsarNuvem(c);
   if(!mesmaHora(c.atualizado,ultBase)){const G=VISITA?VISITA.S:S,igual=(c.dados.seen||0)===seenBase;
    // igual: é a própria gravação deste aparelho, só faltou a confirmação chegar. Empate: fica o da nuvem
    if(!igual){if(nvAdiante(c.dados,G)>=0)return nvUsarNuvem(c);nvGuardaCopia(JSON.stringify(c.dados),NV.id)}}
  }else if(dono&&!meu&&localStorage.getItem('dc-dono-anon')!==dono){try{localStorage.removeItem(KEY);localStorage.setItem(NV_DONO,NV.id);localStorage.removeItem(NV_ULT)}catch(e){}toast('Criando seu café...');return nvRecarregar()}
  try{localStorage.setItem(NV_DONO,NV.id)}catch(e){}
  // voltou depois de ter saído para outro aparelho e não há nada mais novo: recomeça daqui
  if(mostra&&S&&save.toString().length<12)return nvRecarregar();
  ses=1;await nvEnviar().catch(()=>{});nvPing(true)
 }catch(e){}finally{clearTimeout(t);
  // sem internet ao tentar voltar: continua bloqueado, porque aqui nada seria salvo
  if(ses===0&&mostra&&save.toString().length<12&&!VISITA){ses=-1;sesTela('fora');toast('Sem internet agora. Tente de novo.')}else if(ses!==-1&&ses!==-2)sesTela('')}
})().finally(()=>{sesOcup=null})}

// grava na nuvem. soltar: entrega a vez para outro aparelho logo depois de gravar
async function nvEnviar(keep,soltar){
 if(!NV||!nvOk()||ses!==1)return;const vis=!!VISITA,G=vis?VISITA.S:S;if(vis&&!soltar)return;
 G.coins=moedasInteiras(G.coins);
 let ag=new Date().toISOString();const id=NV.id,seen=G.seen;
 if(sesRpc){const at=await nvApi('rpc/salvar_jogo',{metodo:'POST',corpo:{p_sessao:SES_ID,p_dados:G,p_versao:APP_VER,p_soltar:!!soltar},keep});if(!at)return sesFora();ag=at}
 else await nvApi('saves?on_conflict=id',{metodo:'POST',corpo:{id,dados:G,versao:APP_VER,atualizado:ag},prefer:'resolution=merge-duplicates,return=minimal',keep});
 nvUltEnvio=seenBase=seen;ultBase=ag;try{localStorage.setItem(NV_ULT,ag)}catch(e){}
 if(vis)return;
 await nvApi('perfis?on_conflict=id',{metodo:'POST',corpo:{id,nome:(S.name||'Darling Café').slice(0,30),nivel:S.lv,estrelas:STARS||0,servidos:Math.floor(S.stats?.served||0),vitrine:nvVitrine(),...(typeof rkCampos==='function'?rkCampos():{}),atualizado:new Date().toISOString()},prefer:'resolution=merge-duplicates,return=minimal',keep});
 try{const fv=typeof pfValor==='function'?pfValor():'';if(fv&&fv.length<60000&&localStorage.getItem('dc-foto-env')!==id+fv.length+fv.slice(-40)){await nvApi('fotos?on_conflict=id',{metodo:'POST',corpo:{id,foto:fv,atualizado:new Date().toISOString()},prefer:'resolution=merge-duplicates,return=minimal',keep});localStorage.setItem('dc-foto-env',id+fv.length+fv.slice(-40))}}catch(e){}
}
async function nvAoEntrar(){nvPing(true);ses=0;return nvAssumir(true)}
// sinal de vida: descobre em poucos segundos se outro aparelho quer entrar
setInterval(async()=>{if(!NV||!sesRpc||document.hidden||STANDBY&&ses!==1)return;if(ses===0)return;if(ses!==1)return;
 try{const r=await nvApi('rpc/sessao_bate',{metodo:'POST',corpo:{p_sessao:SES_ID}});if(ses!==1)return;if(r==='fora')sesFora();else if(r==='pedido'){if(!VISITA)save();await nvEnviar(false,true).catch(()=>{});sesFora()}}catch(e){}},4000);
setInterval(()=>{if(!NV||document.hidden)return;if(ses===0)return void nvAssumir();if(ses===1&&!VISITA&&S&&S.seen!==nvUltEnvio)nvEnviar().catch(()=>{})},25000);
document.addEventListener('visibilitychange',()=>{if(!NV||ses<0)return;
 // saiu da tela: grava e entrega a vez. Voltou: confere se alguém jogou enquanto isso
 if(document.hidden){if(ses===1){if(!VISITA)save();nvEnviar(true,true).catch(()=>{});ses=0}}else{nvAssumir();if(!VISITA)nvPresentes()}});
addEventListener('pageshow',e=>{if(e.persisted)try{sessionStorage.removeItem(NV_VOLTA)}catch(x){}});
addEventListener('pagehide',()=>{if(NV&&ses>=0)try{sessionStorage.setItem(NV_VOLTA,SES_ID)}catch(e){}if(NV&&ses===1){if(!VISITA)save();nvEnviar(true,true).catch(()=>{});ses=0}});
addEventListener('online',()=>{if(NV&&ses===0&&!document.hidden)nvAssumir()});

// ---------- modal ----------
function nvPerguntar(t,txt,a,b,fa,fb){
 let m=$('nvM');if(!m){m=document.createElement('div');m.id='nvM';document.body.appendChild(m)}
 m.innerHTML=`<div class="bx"><div style="font-size:40px">☁️</div><h3>${t}</h3><p>${txt}</p><div class="bt"><button id="nvMb">${b}</button><button id="nvMa" class="ok">${a}</button></div></div>`;
 m.classList.add('on');$('nvMa').onclick=()=>{m.classList.remove('on');fa&&fa()};$('nvMb').onclick=()=>{m.classList.remove('on');fb&&fb()}
}

// ---------- quem está online ----------
let nvOn=new Set();
const nvPing=(on,keep)=>NV&&nvOk()?nvApi('rpc/presenca_ping',{metodo:'POST',corpo:{ligado:on},keep}).catch(()=>{}):null;
setInterval(()=>{if(!document.hidden&&!STANDBY)nvPing(true)},45000);setTimeout(()=>{if(!document.hidden)nvPing(true)},5000);
document.addEventListener('visibilitychange',()=>nvPing(!document.hidden,document.hidden));
let nvVisto={},nvVistoT=0;
async function nvOlhaOnline(){try{const r=await nvApi('rpc/amigos_presenca',{metodo:'POST',corpo:{}})||[];nvOn=new Set(r.filter(x=>x.online).map(x=>x.id));nvVisto={};for(const x of r)nvVisto[x.id]=x.segundos;nvVistoT=Date.now()}catch(e){}
 const q0=id=>nvOn.has(id)?-1:nvVisto[id]??1e12;if(Array.isArray(nvAmigos))nvAmigos.sort((a,b)=>q0(a.id)-q0(b.id)||b.nivel-a.nivel);
 nvPintaOnline()}
// "há 30 min", "há 1 dia": conta a partir do que o servidor respondeu
function nvHa(id){if(nvOn.has(id))return'Online agora';const v=nvVisto[id];if(v==null)return'';const m=Math.floor((v+(Date.now()-nvVistoT)/1000)/60),h=Math.floor(m/60),d=Math.floor(h/24);
 const en=LANG==='en',n=(v,um,mais)=>v+' '+(v>1?mais:um);if(m<2)return en?'Left just now':'Saiu agora há pouco';
 const t=m<60?m+' min':h<24?(en?n(h,'hour','hours'):n(h,'hora','horas')):d<30?(en?n(d,'day','days'):n(d,'dia','dias')):d<365?(en?n(Math.floor(d/30),'month','months'):n(Math.floor(d/30),'mês','meses')):en?'over a year':'mais de 1 ano';return en?'Seen '+t+' ago':'Visto há '+t}
function nvPintaOnline(){document.querySelectorAll('#shB [data-amg]').forEach(el=>{const id=el.dataset.amg;el.classList.toggle('online',nvOn.has(id));const t=el.querySelector('.nvOnT'),x=nvHa(id);if(t&&t.textContent!==x)t.textContent=x});const q=$('nvQtdOn');if(q)q.textContent=nvTxtOn()}
const nvTxtOn=()=>{const n=Array.isArray(nvAmigos)?nvAmigos.filter(a=>nvOn.has(a.id)).length:0;return n?`🟢 ${n} ${n>1?'amigos online':'amigo online'} agora`:'Nenhum amigo online agora'};
setInterval(()=>{if(NV&&sheet==='nuvem'&&nvAba==='amigos'&&Array.isArray(nvAmigos)&&nvAmigos.length&&!document.hidden)nvOlhaOnline()},15000);

// ---------- ranking, amigos, presentes ----------
async function nvCarregarRank(){try{nvRank=await nvApi('perfis?select=id,nome,nivel,estrelas,servidos&order=nivel.desc,servidos.desc&limit=50');try{const f=await nvApi('fotos?select=id,foto');for(const x of f||[])NV_FOTOS[x.id]=x.foto}catch(e){}}catch(e){nvRank={erro:e.message}}if(sheet==='nuvem')renderSheet()}
async function nvCarregarAmigos(){
 try{const me=await nvApi('perfis?select=codigo&id=eq.'+NV.id);NV.codigo=me?.[0]?.codigo||'';nvGuarda();
  await nvCarregarPedidos().catch(()=>{});const a=await nvApi('amigos?select=amigo&dono=eq.'+NV.id),ids=(a||[]).map(x=>x.amigo);
  nvAmigos=ids.length?await nvApi('perfis?select=id,nome,nivel,estrelas,av:vitrine->av&id=in.('+ids.join(',')+')&order=nivel.desc'):[];nvGuardaAv(nvAmigos);await nvOlhaOnline();
  if(ids.length){try{const f=await nvApi('fotos?select=id,foto&id=in.('+ids.join(',')+')');for(const x of f||[])NV_FOTOS[x.id]=x.foto}catch(e){}}
  const hj=new Date().toISOString().slice(0,10),env=await nvApi(`presentes?select=para&de=eq.${NV.id}&dia=eq.${hj}`);nvEnviou=new Set((env||[]).map(x=>x.para))
 }catch(e){nvAmigos={erro:e.message}}
 if(sheet==='nuvem')renderSheet()
}
let nvPedRec=[],nvPedEnv=[];
async function nvCarregarPedidos(){
 const L=await nvApi(`pedidos?select=de,para&or=(de.eq.${NV.id},para.eq.${NV.id})`)||[];
 const ids=[...new Set(L.map(x=>x.de===NV.id?x.para:x.de))];let nomes={};
 if(ids.length){const P=await nvApi('perfis?select=id,nome,nivel,av:vitrine->av&id=in.('+ids.join(',')+')')||[];nvGuardaAv(P);for(const p of P)nomes[p.id]=p}
 nvPedRec=L.filter(x=>x.para===NV.id).map(x=>({id:x.de,...(nomes[x.de]||{nome:'Café'})}));
 nvPedEnv=L.filter(x=>x.de===NV.id).map(x=>({id:x.para,...(nomes[x.para]||{nome:'Café'})}));
 try{if(ids.length){const f=await nvApi('fotos?select=id,foto&id=in.('+ids.join(',')+')');for(const x of f||[])NV_FOTOS[x.id]=x.foto}}catch(e){}
 nvBadge()
}
async function nvAddAmigo(){
 const cod=($('nvAm')?.value||'').trim().toUpperCase();if(cod.length<4){nvMsg='Digite o código do seu amigo.';return renderSheet()}
 try{const p=await nvApi('perfis?select=id,nome&codigo=eq.'+encodeURIComponent(cod));
  if(!p||!p[0]){nvMsg='Nenhum café com esse código.';return renderSheet()}
  const o=p[0];if(o.id===NV.id){nvMsg='Esse é o seu próprio código 😄';return renderSheet()}
  if(Array.isArray(nvAmigos)&&nvAmigos.some(a=>a.id===o.id)){nvMsg=o.nome+' já é seu amigo.';return renderSheet()}
  if(nvPedRec.some(x=>x.id===o.id))return nvAceitar(o.id,o.nome);
  if(nvPedEnv.some(x=>x.id===o.id)){nvMsg='Você já mandou um pedido para '+o.nome+'. Agora é só esperar.';return renderSheet()}
  await nvApi('pedidos',{metodo:'POST',corpo:{para:o.id},prefer:'return=minimal'});
  nvMsg='';sfx('pop');toast('📨 Pedido de amizade enviado para '+o.nome+'!');await nvCarregarPedidos();renderSheet()
 }catch(e){nvMsg=/foreign|23503/i.test(e.message)?'Esse café precisa abrir o jogo atualizado uma vez.':/row-level|policy/i.test(e.message)?'Vocês já são amigos.':'Não deu: '+e.message;renderSheet()}
}
async function nvAceitar(id,nome){try{await nvApi('rpc/aceitar_amizade',{metodo:'POST',corpo:{quem:id}});sfx('level');toast('👥 '+(nome||'Seu amigo')+' agora é seu amigo!');nvMsg='';await nvCarregarPedidos();nvCarregarAmigos()}catch(e){toast('Não deu para aceitar agora')}}
async function nvRecusar(id,meu){try{await nvApi(meu?`pedidos?de=eq.${NV.id}&para=eq.${id}`:`pedidos?de=eq.${id}&para=eq.${NV.id}`,{metodo:'DELETE'});await nvCarregarPedidos();renderSheet()}catch(e){toast('Não deu agora')}}
async function nvTirarAmigo(id){try{await nvApi('amigos?dono=eq.'+NV.id+'&amigo=eq.'+id,{metodo:'DELETE'});nvCarregarAmigos()}catch(e){toast(e.message)}}
async function nvPresentear(id,nome){
 try{await nvApi('presentes',{metodo:'POST',corpo:{para:id,moedas:NV_PRESENTE},prefer:'return=minimal'});if(!(nvEnviou instanceof Set))nvEnviou=new Set();nvEnviou.add(id);sfx('coin');toast(`💞 Presente enviado para ${nome}!`);if(!VISITA){gainXP(5);save()}}
 catch(e){toast(/duplicate|unique|23505/i.test(e.message)?'Você já mandou presente para esse amigo hoje':/foreign|23503|violates/i.test(e.message)?'Seu amigo precisa abrir o jogo atualizado uma vez para receber presentes':'Não deu para enviar o presente agora')}
 renderSheet();if(VISITA)nvVisBotao()
}
async function nvPresentes(){if(!NV||!nvOk())return;try{nvRec=await nvApi(`presentes?select=id,moedas,de&para=eq.${NV.id}&pego=eq.false&order=criado.desc&limit=50`)||[]}catch(e){}try{await nvCarregarPedidos()}catch(e){}nvBadge();if(sheet==='nuvem')renderSheet()}
async function nvPegarPresentes(){
 try{const r=await nvApi(`presentes?para=eq.${NV.id}&pego=eq.false`,{metodo:'PATCH',corpo:{pego:true},prefer:'return=representation'});
  const n=(r||[]).length;if(!n){nvRec=[];nvBadge();return renderSheet()}
  S.frag=S.frag||{};let moedas=0,fr=0;
  for(let i=0;i<n;i++){if(nvTemSkin())moedas+=NV_PRESENTE;else{S.frag[NV_FRAG]=nvFrag()+1;fr++;if(nvFrag()>=NV_FRAG_N){S.petRoupas=S.petRoupas||[];S.petRoupas.push('amizade');delete S.frag[NV_FRAG]}}}
  if(moedas){S.coins+=moedas;coinPop()}sfx('level');
  if(nvTemSkin()&&fr)toast('💞 Colar da amizade liberado! Vista em Pets, Roupas.');
  else toast(fr?`💞 +${fr} fragmento${fr>1?'s':''} do Colar da amizade (${nvFrag()}/${NV_FRAG_N})`:`🎁 +${fmtN(moedas)} moedas de presentes dos amigos!`);
  save();hud();nvRec=[];nvBadge();renderSheet()
 }catch(e){toast('Não deu para pegar os presentes agora')}
}
function nvBadge(){const b=$('socN');if(!b)return;const n=(nvRec||[]).length+(nvPedRec||[]).length;b.textContent=n;b.classList.toggle('on',n>0)}

// ---------- visitar ----------
async function nvPublico(q){const r=await fetch(NUVEM_URL+'/rest/v1/'+q,{headers:{apikey:NUVEM_KEY}});if(!r.ok)throw new Error('Erro '+r.status);return r.json()}
async function nvVisitarDestaque(){try{const p=(await nvPublico('perfis?select=id&destaque=eq.true&order=nivel.desc&limit=1'))?.[0];if(!p)return toast('O café modelo ainda não abriu');nvVisitar(p.id,1)}catch(e){toast('Sem conexão agora')}}
async function nvVisitar(id,pub){
 if(VISITA)return;let p;
 try{const q='perfis?select=nome,nivel,vitrine&id=eq.'+id;p=(NV&&!pub?await nvApi(q):await nvPublico(q))?.[0]}catch(e){return toast('Sem conexão agora')}
 if(!p||!p.vitrine)return toast('Esse café ainda não abriu para visitas');
 closeSheet();if(typeof edit!=='undefined'&&edit)setEdit(false);
 VISITA={S:S,ents:ents.slice(),save:save,open:openSheet,nome:p.nome,T:T,t0:now()};
 save=()=>{};openSheet=()=>{};
 let v;try{const vit=JSON.parse(JSON.stringify(p.vitrine));for(const k of['daily','login','wk','jornada','trilha','agenda','tips','inventory','centavos','adv','seen','tut','rv','wb','snd','pmenu','critIn','wx','free'])delete vit[k];
  v=JSON.parse(JSON.stringify(S));Object.assign(v,{pets:{gato:{a:0}},petComp:'gato'},vit);v.tut=99;v.coins=0;v.dlv=(v.lv||1)>=5?{own:1,st:'idle',order:null,lv:vit.motoN||1,nextAt:9e15}:null;v=migrate(v);
  // quem ainda não abriu a versão com pets de verdade: o cachorro ou papagaio antigo vira o pet do café
  if(!vit.pets){const o=v.objs.find(o=>o.t==='cachorro'||o.t==='papagaio');if(o){v.pets[o.t]={a:0};v.petComp=o.t}}v.objs=v.objs.filter(o=>!(DEF[o.t]&&DEF[o.t].pet))}catch(e){console.warn(e);v=null}
 if(!v){nvVoltar();return toast('Não deu para abrir esse café')}
 S=v;F=S.n||8;ents.length=0;
 const recs=Object.keys(REC).filter(k=>typeof recOk!=='function'||recOk(k));let ri=0;for(const o of S.objs)if(o.t==='balcao'){o.dish=recs[ri++%recs.length];o.serv=99}
 try{buildScenery();syncWaiters();STARS=cafeStars();hud();resize();nvLeve();center()}catch(e){console.warn(e)}
 document.body.classList.add('visitando');
 let b=$('nvVis');if(!b){b=document.createElement('div');b.id='nvVis';document.body.appendChild(b)}
 b.innerHTML=`${nvFotoDe(id)&&typeof pfImg==='function'?`<span class="nvFoto">${pfImg(nvFotoDe(id))}</span>`:''}<div><b>☕ ${nvEsc(p.nome)}</b><span>Nível ${p.nivel}</span></div><button id="nvVolta">Voltar ao meu café</button>`;
 $('nvVolta').onclick=nvVoltar;sfx('pop');VISITA.id=id;VISITA.pub=!!pub;nvVisBotao()
}
// visita mais leve em cafés grandes
function nvLeve(){if(VISITA&&S.n>=24){DPR=1;cv.width=W;cv.height=H}}
setInterval(()=>{if(!VISITA)return;try{for(const o of S.objs)if(o.t==='balcao'&&(o.serv||0)<20){o.serv=99}}catch(e){}},900);
// visita é só para ver: nada de pegar moedas ou atender
(()=>{const t0=tap,c0=collectDrop;tap=function(){if(VISITA)return;return t0.apply(this,arguments)};collectDrop=function(d,auto){if(VISITA&&!auto)return;return c0.apply(this,arguments)}})();
// um quadro com erro não pode travar o jogo
(()=>{const u0=update,d0=draw;let n=0;update=function(dt){try{u0(dt)}catch(e){if(n++<5)console.warn(e)}};draw=function(){try{d0()}catch(e){if(n++<5)console.warn(e)}}})();
// botão da visita: pedir amizade ou mandar presente
async function nvVisBotao(){
 const b=$('nvVis');if(!b||!VISITA||VISITA.pub||!NV||VISITA.id===NV.id)return;const id=VISITA.id;
 let el=$('nvVisAc');if(!el){el=document.createElement('button');el.id='nvVisAc';b.insertBefore(el,$('nvVolta'))}
 el.disabled=true;el.textContent='...';
 try{if(!Array.isArray(nvAmigos))await nvCarregarAmigos();else await nvCarregarPedidos()}catch(e){}
 if(!VISITA||VISITA.id!==id)return;
 const amigo=Array.isArray(nvAmigos)&&nvAmigos.some(a=>a.id===id),nome=VISITA.nome;
 if(amigo){const foi=nvEnviou instanceof Set&&nvEnviou.has(id);el.textContent=foi?'Presente enviado hoje':'🎁 Mandar presente';el.disabled=foi;el.className=foi?'':'rosa';el.onclick=()=>{el.disabled=true;nvPresentear(id,nome)}}
 else if(nvPedRec.some(x=>x.id===id)){el.textContent='Aceitar amizade';el.disabled=false;el.className='rosa';el.onclick=async()=>{el.disabled=true;await nvAceitar(id,nome);nvVisBotao()}}
 else if(nvPedEnv.some(x=>x.id===id)){el.textContent='Pedido enviado';el.disabled=true;el.className=''}
 else{el.textContent='➕ Pedir amizade';el.disabled=false;el.className='rosa';el.onclick=async()=>{el.disabled=true;try{await nvApi('pedidos',{metodo:'POST',corpo:{para:id},prefer:'return=minimal'});sfx('pop');toast('📨 Pedido de amizade enviado para '+nome+'!')}catch(e){toast(/foreign|23503/i.test(e.message)?'Esse café precisa abrir o jogo atualizado uma vez.':'Não deu para pedir agora')}nvVisBotao()}}
}
function nvVoltar(){
 if(!VISITA)return;S=VISITA.S;F=S.n||8;T=VISITA.T;try{protegerCozinha(VISITA.t0)}catch(e){}try{LASTIN=T}catch(e){}ents.length=0;ents.push(...VISITA.ents);save=VISITA.save;openSheet=VISITA.open;VISITA=null;
 document.body.classList.remove('visitando');$('nvVis')?.remove();
 try{buildScenery();syncWaiters();STARS=cafeStars();hud();renderBar();resize();center()}catch(e){console.warn(e)}
}

// ---------- tela ----------
const nvRei=()=>`<div class="row nvRei"><div style="font-size:32px;text-align:center">👑</div><div><div class="t">King's Café <span class="nvTag">amigo de todos</span></div><div class="s">O café modelo do Darling Café, tudo no máximo. Entre e se inspire!</div></div><button class="btn" data-nv="rei">Visitar</button></div>`;
const nvForm=()=>(()=>{const olho='<button class="nvOlho" data-nv="olho" aria-label="Mostrar senha">👁</button>',tp=nvVer?'text':'password',em=`<input id="nvEm" type="text" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="email" placeholder="seu@email.com" value="${nvEsc(nvEmail)}">`,bt=(k,t)=>`<button class="btn nvBig" data-nv="${k}" ${nvBusy?'disabled':''}>${nvBusy?'Aguarde...':t}</button>`;
   if(nvPasso==='criar')return`<div class="nvTabs"><button data-nv="p-entrar">Entrar</button><button class="on">Criar conta</button></div><div class="nvG">${em}<div class="nvPw"><input id="nvSe" type="${tp}" autocomplete="new-password" placeholder="Crie uma senha (mínimo 6)">${olho}</div><input id="nvS2" type="${tp}" autocomplete="new-password" placeholder="Repita a senha">${bt('criar','Criar conta')}</div>`;
   if(nvPasso==='esqueci')return`<div class="nvG"><p class="note" style="margin:0">Digite o e-mail da conta. Mandamos um link para você criar uma senha nova.</p>${em}${bt('esqueci','Mandar link')}<p class="note" style="margin:0"><button class="nvLink" data-nv="p-entrar">Voltar para Entrar</button></p></div>`;
   if(nvPasso==='novasenha')return`<div class="nvG"><p class="note" style="margin:0">Crie sua senha nova.</p><div class="nvPw"><input id="nvSe" type="${tp}" autocomplete="new-password" placeholder="Senha nova (mínimo 6)">${olho}</div><input id="nvS2" type="${tp}" autocomplete="new-password" placeholder="Repita a senha">${bt('novasenha','Salvar senha')}</div>`;
   return`<div class="nvTabs"><button class="on">Entrar</button><button data-nv="p-criar">Criar conta</button></div><div class="nvG">${em}<div class="nvPw"><input id="nvSe" type="${tp}" autocomplete="current-password" placeholder="Sua senha">${olho}</div>${bt('entrar','Entrar')}</div>`})();
function nuvemTela(B){
 $('shT').textContent='Amigos e ranking';
 if(!nvOk()){B.innerHTML='<p class="note">A conta online ainda não foi configurada neste jogo.</p>';return}
 if(!NV||nvPasso==='novasenha'){
  B.innerHTML=nvRei()+`<div class="row"><div style="font-size:34px;text-align:center">☁️</div><div><div class="t">Entre para jogar online</div><div class="s">Seu café fica salvo na nuvem, você entra no ranking, adiciona amigos, visita os cafés deles e troca presentes. Crie uma conta com e-mail e senha.</div></div><span></span></div>`+
  nvForm()+
  (nvMsg?`<p class="note nvMsg">${nvEsc(nvMsg)}</p>`:'')+'<p class="note">Não precisa confirmar o e-mail: crie a conta e já pode jogar. Os outros jogadores veem só o nome do seu café.</p>';
  return
 }
 const abas=`<div class="chips"><button data-nva="rank" class="${nvAba==='rank'?'on':''}">🏆 Ranking</button><button data-nva="amigos" class="${nvAba==='amigos'?'on':''}">👥 Amigos${nvRec.length?` (${nvRec.length})`:''}</button><button data-nva="conta" class="${nvAba==='conta'?'on':''}">☁️ Conta</button></div>`;
 let h=abas+(nvAba!=='conta'?nvRei():'');
 if(nvAba==='rank'){
  if(!nvRank){h+='<p class="note">Carregando ranking...</p>';nvCarregarRank()}
  else if(nvRank.erro)h+=`<p class="note">Não deu para carregar: ${nvEsc(nvRank.erro)}</p>`;
  else h+='<p class="note">Os 50 melhores cafés, por nível. Toque em Visitar para conhecer o café.</p>'+nvRank.map((p,i)=>`<div class="row nvR ${p.id===NV.id?'cur':''}"><div class="nvPos">${(nvFotoDe(p.id)||p.id===NV.id)&&typeof pfImg==='function'?`<span class="nvPosF">${pfImg(p.id===NV.id?pfValor():nvFotoDe(p.id))}<em>${i+1}</em></span>`:(['🥇','🥈','🥉'][i]||i+1)}</div><div><div class="t">${nvEsc(p.nome)}${p.id===NV.id?' (você)':''}</div><div class="s">Nível ${p.nivel} · ${'★'.repeat(p.estrelas||0)||'sem estrelas'} · ${fmtN(p.servidos||0)} clientes</div></div>${p.id===NV.id?'<span></span>':`<button class="btn b2" data-nvvis="${p.id}">Visitar</button>`}</div>`).join('')
 }
 else if(nvAba==='amigos'){
  if(!nvAmigos){h+='<p class="note">Carregando amigos...</p>';nvCarregarAmigos()}
  else{
   h+=`<div class="row cur"><div style="font-size:30px;text-align:center">🔑</div><div><div class="t">Seu código: <span class="nvCod">${nvEsc(NV.codigo||'...')}</span></div><div class="s">Passe para os amigos. Eles digitam aqui e você aceita o pedido.</div></div><button class="btn b2" data-nv="copia">Copiar</button></div>`+
   `<div class="nvF"><input id="nvAm" maxlength="8" placeholder="Código do amigo" autocapitalize="characters"><button class="btn" data-nv="add">Pedir</button></div>`+(nvMsg?`<p class="note nvMsg">${nvEsc(nvMsg)}</p>`:'')+`<div class="row"><div class="nvAmz">💞</div><div><div class="t">Colar da amizade ${nvTemSkin()?'· liberado!':`· ${nvFrag()}/${NV_FRAG_N} fragmentos`}</div><div class="s">${nvTemSkin()?'Vista no seu pet em Pets, Roupas. Presentes novos viram moedas.':'Só vem de presentes dos amigos. Junte '+NV_FRAG_N+' para liberar.'}</div>${nvTemSkin()?'':`<div class="pb"><i style="width:${nvFrag()/NV_FRAG_N*100}%;background:#E8A4A7"></i></div>`}</div><span></span></div>`;
   if(nvPedRec.length)h+=`<h4>📨 Pedidos de amizade</h4>`+nvPedRec.map(p=>`<div class="row cur"><div class="nvFoto">${typeof pfImg==='function'?pfImg(nvFotoDe(p.id)):'☕'}</div><div><div class="t">${nvEsc(p.nome)}</div><div class="s">Quer ser seu amigo${p.nivel?' · nível '+p.nivel:''}</div><div class="nvBts"><button class="btn" data-nvaceita="${p.id}" data-nome="${nvEsc(p.nome)}">Aceitar</button><button class="btn b3" data-nvrecusa="${p.id}">Recusar</button></div></div><span></span></div>`).join('');
   if(nvPedEnv.length)h+=`<p class="note">Esperando resposta: ${nvPedEnv.map(p=>`${nvEsc(p.nome)} <button class="nvLink" data-nvcancela="${p.id}">cancelar</button>`).join(' · ')}</p>`;
   if(nvRec.length)h+=`<div class="row cur"><div style="font-size:30px;text-align:center">🎁</div><div><div class="t">Presentes recebidos</div><div class="s">${nvRec.length} presente${nvRec.length>1?'s':''} · ${nvTemSkin()?'+'+fmtN(nvRec.length*NV_PRESENTE)+' moedas':nvRec.length+' fragmento'+(nvRec.length>1?'s':'')+' do Colar da amizade'}</div></div><button class="btn" data-nv="pega">Pegar</button></div>`;
   if(nvAmigos.erro)h+=`<p class="note">Não deu para carregar: ${nvEsc(nvAmigos.erro)}</p>`;
   else if(!nvAmigos.length)h+='<p class="note">Você ainda não tem amigos aqui. Mande seu código para alguém!</p>';
   else h+=`<p class="note">Mande um presente para cada amigo, uma vez por dia. Cada presente é um fragmento do Colar da amizade para ele.</p><div class="nvQtd" id="nvQtdOn">${nvTxtOn()}</div>`+nvAmigos.map(p=>{const foi=nvEnviou.has&&nvEnviou.has(p.id);return`<div class="row nvAmg ${nvOn.has(p.id)?'online':''}" data-amg="${p.id}"><div class="nvFt"><div class="nvFoto">${typeof pfImg==='function'?pfImg(nvFotoDe(p.id)):'☕'}</div><i></i></div><div><div class="t">${nvEsc(p.nome)}</div><em class="nvOnT">${nvHa(p.id)}</em><div class="s">Nível ${p.nivel} · ${'★'.repeat(p.estrelas||0)||'sem estrelas'}</div><div class="nvBts"><button class="btn b2" data-nvvis="${p.id}">Visitar</button><button class="btn" data-nvgift="${p.id}" data-nome="${nvEsc(p.nome)}" ${foi?'disabled':''}>${foi?'Enviado hoje':'🎁 Presente'}</button></div></div><button class="nvX" data-nvdel="${p.id}" aria-label="Remover">✕</button></div>`}).join('')
  }
 }
 else if(NV.anon){
  h+=`<div class="row cur"><div style="font-size:30px;text-align:center">🙋</div><div><div class="t">Você está como convidado</div><div class="s">Seu café já aparece no ranking e é salvo neste aparelho. Crie uma conta com e-mail e senha para não perder o café se trocar de celular ou limpar o navegador.</div></div><span></span></div>`+nvForm()+(nvMsg?`<p class="note nvMsg">${nvEsc(nvMsg)}</p>`:'');
 }
 else{
  const ult=localStorage.getItem(NV_ULT);
  h+=`<div class="row"><div style="font-size:30px;text-align:center">☁️</div><div><div class="t">Conta conectada</div><div class="s">E-mail: ${nvEsc(nvNomeConta(NV.email))}<br>${ult?'Último salvamento: '+new Date(ult).toLocaleString(LANG==='en'?'en-US':'pt-BR',{dateStyle:'short',timeStyle:'short'}):'Ainda não salvou'}</div></div><span></span></div>`+
  `<p class="note">O jogo salva na nuvem sozinho a cada minuto e quando você fecha. Para jogar em outro celular, entre lá com o mesmo e-mail.</p>`+
  `<div class="row"><div style="font-size:28px;text-align:center">💾</div><div><div class="t">Salvar agora</div><div class="s">Manda o café deste aparelho para a nuvem</div></div><button class="btn" data-nv="salva">Salvar</button></div>`+
  (nvCopiaMelhor(1)?`<div class="row cur"><div style="font-size:28px;text-align:center">🛟</div><div><div class="t">Recuperar café</div><div class="s">Há uma cópia mais adiantada neste aparelho: ${nvResumo(nvCopiaMelhor(1).d)}</div></div><button class="btn" data-nv="recupera">Ver</button></div>`:'')+
  `<div class="row"><div style="font-size:28px;text-align:center">🚪</div><div><div class="t">Sair da conta</div><div class="s">O café continua neste aparelho</div></div><button class="btn b3" data-nv="sair">Sair</button></div>`
 }
 B.innerHTML=h
}
$('shB').addEventListener('click',async e=>{
 const t=e.target.closest('[data-nv],[data-nva],[data-nvvis],[data-nvgift],[data-nvdel],[data-nvaceita],[data-nvrecusa],[data-nvcancela]');if(!t||sheet!=='nuvem')return;const d=t.dataset;
 if(d.nva){nvAba=d.nva;nvMsg='';if(d.nva==='rank')nvRank=null;if(d.nva==='amigos'){nvAmigos=null;nvPresentes()}renderSheet();return}
 if(d.nvaceita)return nvAceitar(d.nvaceita,d.nome);
 if(d.nvrecusa)return nvRecusar(d.nvrecusa,0);
 if(d.nvcancela)return nvRecusar(d.nvcancela,1);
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
 if(a==='recupera'){const c=nvCopiaMelhor(1);if(c){closeSheet();nvRecuperar(c)}return}
 if(a==='rei')return nvVisitarDestaque();
 if(a==='add')return nvAddAmigo();
 if(a==='pega')return nvPegarPresentes();
 if(a==='copia'){try{await navigator.clipboard.writeText(NV.codigo);toast('Código copiado!')}catch(err){toast('Seu código: '+NV.codigo)}return}
 if(a==='salva'){try{await nvEnviar();toast('☁️ Salvo na nuvem!');renderSheet()}catch(err){toast('Não deu para salvar: '+err.message)}return}
 if(a==='sair')return nvPerguntar('Sair da conta?','Antes de sair, o café é salvo na nuvem. Para voltar, é só entrar de novo com o mesmo e-mail.','Sair','Cancelar',nvSair)
});
$('shB').addEventListener('keydown',e=>{if(e.key!=='Enter'||sheet!=='nuvem'||e.target.tagName!=='INPUT')return;if(e.target.id==='nvAm')return nvAddAmigo();({entrar:nvEntrar,criar:nvCriar,esqueci:nvEsqueci,novasenha:nvNovaSenha}[nvPasso]||(()=>{}))()});

// primeira tela: avisa que dá para criar conta, ou seguir como convidado
(()=>{
 if(!nvOk())return;let feito=0,decidindo=0;
 // enquanto a pessoa não escolhe entre conta e convidado, nada mais aparece por cima
 window.contaPendente=()=>decidindo||!NV&&!localStorage.getItem('dc-convidado')&&!localStorage.getItem('dc-aviso-conta');
 // abriu a tela de conta: se entrou, segue; se fechou sem entrar, a escolha volta
 setInterval(()=>{if(!decidindo)return;if(NV){decidindo=0;try{localStorage.setItem('dc-aviso-conta','1')}catch(e){}setTimeout(()=>{if(sheet==='nuvem')closeSheet()},900)}else if(sheet!=='nuvem'){decidindo=0;mostrar()}},500);
 const livre=()=>{const sp=$('splash');return!sp||sp.style.display==='none'||!sp.isConnected||getComputedStyle(sp).display==='none'};
 const t=setInterval(()=>{if(feito)return clearInterval(t);if(NV||localStorage.getItem('dc-convidado')||localStorage.getItem('dc-aviso-conta')){feito=1;return}if(!livre())return;feito=1;mostrar()},700);
 function mostrar(){
  let m=$('nvBoas');if(!m){m=document.createElement('div');m.id='nvBoas';document.body.appendChild(m)}
  m.innerHTML=`<div class="bx"><img src="darling-logo.webp" alt="Darling Café" class="nvBoasLogo"><h3>Salve seu café com e-mail</h3>
  <ul><li>☁️ Jogue em qualquer celular sem perder nada</li><li>👥 Adicione amigos e troque presentes</li><li>🏆 Apareça no ranking com o seu nome</li></ul>
  <button id="nvBoasCria" class="ok">Criar conta ou entrar</button><button id="nvBoasConv">Jogar como convidado</button>
  <p>Convidado também aparece no ranking. Dá para criar a conta depois, em Ajustes ou no seu perfil, sem perder o café.</p></div>`;
  m.classList.add('on');document.body.classList.add('nvBoasOn');
  const fecha=()=>{m.classList.remove('on');document.body.classList.remove('nvBoasOn');try{localStorage.setItem('dc-aviso-conta','1')}catch(e){}};
  $('nvBoasCria').onclick=()=>{m.classList.remove('on');document.body.classList.remove('nvBoasOn');decidindo=1;sfx('pop');if(sheet)closeSheet();nvPasso='criar';nvMsg='';openSheet('nuvem')};
  $('nvBoasConv').onclick=()=>{fecha();sfx('pop');nvConvidado();toast('🙋 Jogando como convidado. Crie a conta quando quiser!')};
 }
})();

// botão lateral e textos em inglês
(()=>{
 const b=document.createElement('button');b.id='socB';b.setAttribute('aria-label','Amigos e ranking');b.innerHTML='👥<span class="badge" id="socN"></span>';
 ($('jornB')?.parentNode||document.body).appendChild(b);b.onclick=()=>{sfx('pop');openSheet('nuvem')};
 const en={"Amigos e ranking":"Friends & ranking","Entre para jogar online":"Sign in to play online","Enviar código":"Send code","Entrar":"Sign in","Enviando...":"Sending...","Entrando...":"Signing in...","Usar outro e-mail":"Use another email","Mandar o código de novo":"Send the code again","🏆 Ranking":"🏆 Ranking","☁️ Conta":"☁️ Account","Carregando ranking...":"Loading ranking...","Carregando amigos...":"Loading friends...","Visitar":"Visit","Salve seu café com e-mail":"Save your café with email","Criar conta ou entrar":"Create account or sign in","Jogar como convidado":"Play as guest","Você está como convidado":"You are playing as a guest","☁️ Conta criada! Seu café continua o mesmo.":"☁️ Account created! Your café stays the same.","➕ Pedir amizade":"➕ Add friend","🎁 Mandar presente":"🎁 Send gift","Presente enviado hoje":"Gift sent today","Pedido enviado":"Request sent","Aceitar amizade":"Accept friend","Pedir":"Request","Aceitar":"Accept","Recusar":"Decline","📨 Pedidos de amizade":"📨 Friend requests","cancelar":"cancel","Seu amigo precisa abrir o jogo atualizado uma vez para receber presentes":"Your friend needs to open the updated game once to receive gifts","Presentes recebidos":"Gifts received","Criando seu café...":"Creating your café...","Você saiu. Seu café ficou salvo na nuvem.":"Signed out. Your café was saved to the cloud.","O café modelo do Darling Café, tudo no máximo. Entre e se inspire!":"The Darling Café model café, everything maxed out. Come in and get inspired!","amigo de todos":"everyone's friend","O café modelo ainda não abriu":"The model café is not open yet","Adicionar":"Add","Copiar":"Copy","🎁 Presente":"🎁 Gift","Enviado hoje":"Sent today","Presentes recebidos":"Gifts received","Pegar":"Claim","Conta conectada":"Account connected","Salvar agora":"Save now","Salvar":"Save","Sair da conta":"Sign out","Sair":"Sign out","Voltar ao meu café":"Back to my café","Qual café você quer usar?":"Which café do you want to use?","Usar o da nuvem":"Use the cloud one","Usar o deste aparelho":"Use this device's","Manter este":"Keep this one","☁️ Conta conectada!":"☁️ Account connected!","Código copiado!":"Code copied!","☁️ Salvo na nuvem!":"☁️ Saved to the cloud!","Sem conexão agora":"No connection right now","Carregando seu café...":"Loading your café...","Código do amigo":"Friend's code","sem estrelas":"no stars","Manda o café deste aparelho para a nuvem":"Sends this device's café to the cloud","O café continua neste aparelho":"The café stays on this device","Cancelar":"Cancel","Seu e-mail não aparece para os outros jogadores. Eles veem só o nome do seu café.":"Your email is not shown to other players. They only see your café name.","Os 50 melhores cafés, por nível. Toque em Visitar para conhecer o café.":"The top 50 cafés by level. Tap Visit to see a café.","Você ainda não tem amigos aqui. Mande seu código para alguém!":"You have no friends here yet. Send your code to someone!","Passe para os amigos. Eles digitam aqui para adicionar você.":"Share it with friends. They type it here to add you.","O jogo salva na nuvem sozinho a cada minuto e quando você fecha. Para jogar em outro celular, entre lá com o mesmo e-mail.":"The game saves to the cloud every minute and when you close it. To play on another phone, sign in there with the same email.","Seu café fica salvo na nuvem, você entra no ranking, adiciona amigos, visita os cafés deles e troca presentes. Sem senha: mandamos um e-mail para você entrar.":"Your café is saved to the cloud, you join the ranking, add friends, visit their cafés and swap gifts. No password: we email you a sign-in link."};
 Object.assign(en,{"Seu café está aberto em outro aparelho":"Your café is open on another device","O progresso daqui já foi salvo. Só dá para jogar em um lugar por vez com a mesma conta.":"Your progress here is saved. You can only play in one place at a time with the same account.","Jogar aqui":"Play here","Buscando seu café":"Fetching your café","Carregando o progresso mais recente da sua conta.":"Loading the latest progress from your account.","Criar conta": "Create account", "Esqueci minha senha": "Forgot my password", "Mandar link": "Send link", "Voltar para Entrar": "Back to Sign in", "Salvar senha": "Save password", "Aguarde...": "Please wait...", "Sua senha": "Your password", "Repita a senha": "Repeat the password", "Crie uma senha (mínimo 6)": "Create a password (at least 6)", "Senha nova (mínimo 6)": "New password (at least 6)", "Crie sua senha nova.": "Create your new password.", "Crie uma conta com e-mail e senha.": "Create an account with email and password.", "E-mail ou senha errados.": "Wrong email or password.", "Conta criada!": "Account created!", "☁️ Conta criada!": "☁️ Account created!", "🔑 Senha nova salva!": "🔑 New password saved!", "Digite sua senha.": "Type your password.", "As duas senhas estão diferentes.": "The two passwords don't match.", "A senha precisa ter pelo menos 6 caracteres.": "The password needs at least 6 characters."});
 try{for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
 setTimeout(()=>{if(!NV&&nvOk()&&localStorage.getItem('dc-convidado')==='1')nvConvidado(1);if(NV&&nvOk()){nvPresentes()}},4000);
 // quem já tem conta: confere o café mais atual assim que o jogo abre, antes de começar a jogar
 if(NV&&nvOk()){if(!localStorage.getItem(NV_DONO))try{localStorage.setItem(NV_DONO,NV.id)}catch(e){}nvAssumir()}
 setInterval(()=>{if(NV&&document.visibilityState==='visible')nvPresentes()},180000);
})();
