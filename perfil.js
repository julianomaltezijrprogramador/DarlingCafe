// Perfil: foto no canto de cima e aba com os dados do jogador
(()=>{
const lg=document.querySelector('.hud .logo');
const foto=()=>S.foto||avatarIcon(S.av,true);
if(lg){lg.classList.add('pfLogo');lg.setAttribute('role','button');lg.setAttribute('aria-label','Seu perfil');const im=document.createElement('img');im.id='pfImg';im.alt='';lg.appendChild(im);
 lg.addEventListener('click',()=>{if(typeof VISITA!=='undefined'&&VISITA)return;sfx('pop');openSheet('perfil')})}
let ultFoto='';setInterval(()=>{if(!S)return;const f=foto();if(f!==ultFoto){ultFoto=f;const i=$('pfImg');if(i){i.src=f;i.classList.toggle('pfAv',!S.foto)}}},1500);

const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function perfilTela(B){
 $('shT').textContent='Seu perfil';
 const logado=typeof NV!=='undefined'&&NV,st=S.stats||{},email=logado?(typeof nvNomeConta==='function'?nvNomeConta(NV.email):NV.email):'';
 const ult=localStorage.getItem('dc-nuvem-ult');
 B.innerHTML=`<div class="pfTopo"><div class="pfGrande"><img src="${foto()}" alt="" class="${S.foto?'':'pfAv'}"></div><div class="pfBts"><label class="btn">📷 Escolher foto<input type="file" accept="image/*" id="pfArq" hidden></label><button class="btn b2" data-pf="avatar" ${S.foto?'':'disabled'}>Usar meu personagem</button></div></div>
 <h4>Nome do café</h4><div class="nm"><input id="pfNome" maxlength="20" value="${esc(S.name)}" aria-label="Nome do café"><button class="btn" data-pf="nome">Salvar</button></div>
 <h4>Conta</h4>`+(logado?
 `<div class="row"><div class="pfIc">☁️</div><div><div class="t">Conectado</div><div class="s">E-mail: ${esc(email)}<br>${ult?'Salvo na nuvem em '+new Date(ult).toLocaleString(LANG==='en'?'en-US':'pt-BR',{dateStyle:'short',timeStyle:'short'}):'Salvando...'}</div></div><button class="btn b3" data-pf="conta">Sair</button></div>`+
 (NV.codigo?`<div class="row"><div class="pfIc">🔑</div><div><div class="t">Código de amigo: <span class="nvCod">${esc(NV.codigo)}</span></div><div class="s">Passe para os amigos te adicionarem.</div></div><button class="btn b2" data-pf="copia">Copiar</button></div>`:'')
 :`<div class="row"><div class="pfIc">☁️</div><div><div class="t">Não conectado</div><div class="s">Entre para salvar o café na nuvem, jogar em outro celular e ter amigos.</div></div><button class="btn" data-pf="entrar">Entrar</button></div>`)+
 `<h4>Seu café em números</h4><div class="pfNum">
  <div><b>${S.lv}</b><span>Nível</span></div><div><b>${'★'.repeat(STARS||0)||'0'}</b><span>Estrelas</span></div>
  <div><b>${fmtN(st.served||0)}</b><span>Clientes</span></div><div><b>${fmtN(st.cooked||0)}</b><span>Pratos</span></div>
  <div><b>${fmtN(st.earned||0)}</b><span>Moedas ganhas</span></div><div><b>${S.n}x${S.n}</b><span>Terreno</span></div></div>
 <div class="row"><div class="pfIc">👗</div><div><div class="t">Personagem e roupas</div><div class="s">Mude o visual da sua personagem.</div></div><button class="btn b2" data-pf="visual">Abrir</button></div>`;
 const a=$('pfArq');if(a)a.onchange=()=>trocarFoto(a.files&&a.files[0]);
}
function trocarFoto(f){if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const t=160,c=document.createElement('canvas');c.width=c.height=t;const x=c.getContext('2d'),m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,t,t);S.foto=c.toDataURL('image/jpeg',.82);save();sfx('level');toast('📷 Foto atualizada!');renderSheet()};im.onerror=()=>toast('Não deu para abrir essa imagem');im.src=r.result};r.readAsDataURL(f)}

const r0=renderSheet;
renderSheet=function(){if(sheet==='perfil'){$('sheet').classList.add('fixh');$('sheet').dataset.view='perfil';if(document.activeElement&&document.activeElement.id==='pfNome'){sig=sheetSig();return}perfilTela($('shB'));sig=sheetSig();return}return r0.apply(this,arguments)};

$('shB').addEventListener('click',async e=>{const b=e.target.closest('[data-pf]');if(!b||sheet!=='perfil')return;const k=b.dataset.pf;
 if(k==='nome'){const v=($('pfNome').value||'').trim().slice(0,20);S.name=v||'Darling Café';save();hud();sfx('level');toast('Nome salvo: '+S.name);$('pfNome').blur();renderSheet()}
 else if(k==='avatar'){delete S.foto;save();toast('Foto: seu personagem');renderSheet()}
 else if(k==='entrar'){if(typeof nvPasso!=='undefined')nvPasso='entrar';openSheet('nuvem')}
 else if(k==='conta'){if(typeof nvAba!=='undefined')nvAba='conta';openSheet('nuvem')}
 else if(k==='copia'){try{await navigator.clipboard.writeText(NV.codigo);toast('Código copiado!')}catch(err){toast('Seu código: '+NV.codigo)}}
 else if(k==='visual')openSheet('visual')});
$('shB').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='pfNome'){e.preventDefault();$('shB').querySelector('[data-pf=nome]')?.click()}});

try{const en={'Seu perfil':'Your profile','📷 Escolher foto':'📷 Choose photo','Usar meu personagem':'Use my character','Conta':'Account','Conectado':'Signed in','Não conectado':'Not signed in','Seu café em números':'Your café in numbers','Clientes':'Customers','Pratos':'Dishes','Moedas ganhas':'Coins earned','Terreno':'Lot','Personagem e roupas':'Character & outfits','Mude o visual da sua personagem.':'Change your character\'s look.','Entre para salvar o café na nuvem, jogar em outro celular e ter amigos.':'Sign in to save your café to the cloud, play on another phone and have friends.','Passe para os amigos te adicionarem.':'Share it so friends can add you.','📷 Foto atualizada!':'📷 Photo updated!'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
