// Perfil: foto no canto de cima e aba com os dados do jogador
(()=>{
const lg=document.querySelector('.hud .logo');

const Lw=w=>`stroke="#5e372c" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`,L=Lw(2.6);
const PFI={
 xicara:['#f6d6d7',`<path d="M16 30h26v8a13 13 0 0 1-26 0z" fill="#fbf3e8" ${L}/><path d="M42 33h4a5 5 0 0 1 0 10h-3" fill="none" ${L}/><ellipse cx="29" cy="30" rx="13" ry="3.4" fill="#a87449" ${L}/><path d="M29 33c-3-3-6 0-3 2l3 2 3-2c3-2 0-5-3-2z" fill="#E8A4A7"/><path d="M24 22c0-3 3-3 3-6M31 22c0-3 3-3 3-6" fill="none" stroke="#c9a48f" stroke-width="2.4" stroke-linecap="round"/><path d="M12 48h34" ${L}/>`],
 croissant:['#f5e6d3',`<path d="M10 38c2-12 12-20 22-20s20 8 22 20c-5-3-9-3-12-1-2-6-6-9-10-9s-8 3-10 9c-3-2-7-2-12 1z" fill="#d9a65e" ${L}/><path d="M24 27l3 9M32 25v10M40 27l-3 9" stroke="#a87449" stroke-width="2.2" stroke-linecap="round"/>`],
 cupcake:['#e3ecd9',`<path d="M18 34h28l-4 16H22z" fill="#E8A4A7" ${L}/><path d="M24 36l2 13M32 36v13M40 36l-2 13" stroke="#d98a90" stroke-width="2"/><path d="M16 34c0-8 7-13 16-13s16 5 16 13z" fill="#fbf3e8" ${L}/><circle cx="32" cy="17" r="4" fill="#d9534f" ${L}/><circle cx="25" cy="28" r="1.4" fill="#738B72"/><circle cx="37" cy="27" r="1.4" fill="#D9B45B"/><circle cx="31" cy="30" r="1.4" fill="#E8A4A7"/>`],
 gatinho:['#f6d6d7',`<path d="M16 22l3-10 9 7h8l9-7 3 10v12a16 14 0 0 1-32 0z" fill="#c9a48f" ${L}/><circle cx="25" cy="31" r="2.6" fill="#5e372c"/><circle cx="39" cy="31" r="2.6" fill="#5e372c"/><path d="M30 37h4l-2 2z" fill="#E8A4A7" ${Lw(1.6)}/><path d="M32 39c0 3-4 3-4 1M32 39c0 3 4 3 4 1" fill="none" ${Lw(1.8)}/><path d="M14 36h7M14 40h7M43 36h7M43 40h7" stroke="#5e372c" stroke-width="1.6" stroke-linecap="round"/>`],
 coelho:['#e3ecd9',`<path d="M22 26c-3-10-3-18 1-18s5 9 5 17M42 26c3-10 3-18-1-18s-5 9-5 17" fill="#fbf3e8" ${L}/><path d="M24 24c-1-6-1-10 0-11M40 24c1-6 1-10 0-11" stroke="#E8A4A7" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="32" cy="37" rx="15" ry="13" fill="#fbf3e8" ${L}/><circle cx="26" cy="35" r="2.4" fill="#5e372c"/><circle cx="38" cy="35" r="2.4" fill="#5e372c"/><path d="M30 41h4l-2 2z" fill="#E8A4A7"/><circle cx="22" cy="40" r="2.4" fill="#f6c5c7"/><circle cx="42" cy="40" r="2.4" fill="#f6c5c7"/>`],
 flor:['#f5e6d3',`<path d="M32 40v14" stroke="#738B72" stroke-width="3.4" stroke-linecap="round"/><path d="M32 50c-6 0-9-4-9-7 5 0 9 3 9 7z" fill="#8fa58e" ${Lw(2)}/>${[0,72,144,216,288].map(a=>`<ellipse cx="32" cy="17" rx="7" ry="9" fill="#E8A4A7" ${Lw(2.2)} transform="rotate(${a} 32 28)"/>`).join('')}<circle cx="32" cy="28" r="6" fill="#D9B45B" ${Lw(2.2)}/>`],
 coracao:['#e3ecd9',`<path d="M32 50C14 38 12 28 16 22c4-6 12-6 16 1 4-7 12-7 16-1 4 6 2 16-16 28z" fill="#E8A4A7" ${L}/><path d="M22 24c-2 2-3 5-2 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`],
 urso:['#f6d6d7',`<circle cx="19" cy="20" r="6" fill="#a87449" ${L}/><circle cx="45" cy="20" r="6" fill="#a87449" ${L}/><circle cx="32" cy="34" r="16" fill="#c6905a" ${L}/><ellipse cx="32" cy="40" rx="7" ry="5.5" fill="#f3dcc0" ${Lw(2)}/><circle cx="26" cy="31" r="2.4" fill="#5e372c"/><circle cx="38" cy="31" r="2.4" fill="#5e372c"/><ellipse cx="32" cy="38" rx="2.6" ry="2" fill="#5e372c"/><path d="M40 14l4 2-1 4-4-1z" fill="#E8A4A7" ${Lw(1.6)}/>`]};
const pfIcone=k=>{const v=PFI[k];if(!v)return'';return 'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="${v[0]}"/>${v[1]}</svg>`)};
// rosto do personagem: recorta a cabeça do desenho completo
const ROSTO={};
function pfRosto(look){look=look||S.av;const k=JSON.stringify(look);if(ROSTO[k])return ROSTO[k];ROSTO[k]=avatarIcon(look,true);const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=im.width;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height).data;let top=0;achou:for(let y=0;y<c.height;y++)for(let i=0;i<c.width;i++)if(d[(y*c.width+i)*4+3]>40){top=y;break achou}
 const t=Math.round(im.width*.62),sx=Math.round(im.width*.517-t/2),sy=Math.max(0,top-Math.round(t*.08)),o=document.createElement('canvas');o.width=o.height=160;const ox=o.getContext('2d');ox.fillStyle='#F5E6D3';ox.fillRect(0,0,160,160);ox.drawImage(im,sx,sy,t,t,0,0,160,160);ROSTO[k]=o.toDataURL('image/png');ultFoto='';document.querySelectorAll('img[data-rosto="'+CSS.escape(k)+'"]').forEach(e=>e.src=ROSTO[k])};im.src=ROSTO[k];return ROSTO[k]}
// valor guardado na nuvem para os amigos: foto, ícone ou o visual do personagem
window.pfValor=()=>S.foto||('av:'+JSON.stringify(S.av));
window.pfImg=(v,cls)=>{if(!v)return`<div class="${cls||''} pfVazio">☕</div>`;if(v.startsWith('ic:'))return`<img class="${cls||''}" src="${pfIcone(v.slice(3))}" alt="">`;if(v.startsWith('av:')){let lk;try{lk=JSON.parse(v.slice(3))}catch(e){}if(!lk)return`<div class="${cls||''} pfVazio">☕</div>`;return`<img class="${cls||''}" data-rosto="${JSON.stringify(lk).replace(/"/g,'&quot;')}" src="${pfRosto(lk)}" alt="">`}return`<img class="${cls||''}" src="${v.replace(/"/g,'')}" alt="">`};
const foto=()=>S.foto?(S.foto.startsWith('ic:')?pfIcone(S.foto.slice(3)):S.foto):pfRosto(S.av);
if(lg){lg.classList.add('pfLogo');lg.setAttribute('role','button');lg.setAttribute('aria-label','Seu perfil');const im=document.createElement('img');im.id='pfImg';im.alt='';lg.appendChild(im);
 lg.addEventListener('click',()=>{if(typeof VISITA!=='undefined'&&VISITA)return;sfx('pop');openSheet('perfil')})}
var ultFoto='';setInterval(()=>{if(!S)return;const f=foto();if(f!==ultFoto){ultFoto=f;const i=$('pfImg');if(i){i.src=f;i.classList.remove('pfAv')}}},1500);

const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function perfilTela(B){
 $('shT').textContent='Seu perfil';
 const logado=typeof NV!=='undefined'&&NV,st=S.stats||{},email=logado?(typeof nvNomeConta==='function'?nvNomeConta(NV.email):NV.email):'';
 const ult=localStorage.getItem('dc-nuvem-ult');
 B.innerHTML=`<div class="pfTopo"><div class="pfGrande"><img src="${foto()}" alt=""></div><div class="pfBts"><label class="btn">📷 Escolher foto<input type="file" accept="image/*" id="pfArq" hidden></label><button class="btn b2" data-pf="avatar" ${S.foto?'':'disabled'}>Usar meu personagem</button></div></div>
 <div class="pfIcones">${Object.keys(PFI).map(k=>`<button data-pfic="${k}" class="${S.foto==='ic:'+k?'on':''}" aria-label="${k}"><img src="${pfIcone(k)}" alt=""></button>`).join('')}</div>
 <button class="pfVisual" data-pf="visual"><span class="pfVisAv"><img src="${avatarIcon(S.av)}" alt=""></span><span class="pfVisTx"><b>Visual · personagem e roupas</b><small>Roupas, cabelo e o jeito da sua personagem</small></span><span class="pfVisSeta">›</span></button>
 <h4>Nome do café</h4><div class="nm"><input id="pfNome" maxlength="20" value="${esc(S.name)}" aria-label="Nome do café"><button class="btn" data-pf="nome">Salvar</button></div>
 <h4>Conta</h4>`+(logado?
 (NV.anon?`<div class="row cur"><div class="pfIc">🙋</div><div><div class="t">Convidado</div><div class="s">Você já aparece no ranking. Crie uma conta com e-mail para não perder o café.</div></div><button class="btn" data-pf="entrar">Criar conta</button></div>`:`<div class="row"><div class="pfIc">☁️</div><div><div class="t">Conectado</div><div class="s">E-mail: ${esc(email)}<br>${ult?'Salvo na nuvem em '+new Date(ult).toLocaleString(LANG==='en'?'en-US':'pt-BR',{dateStyle:'short',timeStyle:'short'}):'Salvando...'}</div></div><button class="btn b3" data-pf="conta">Sair</button></div>`)+
 (NV.codigo?`<div class="row"><div class="pfIc">🔑</div><div><div class="t">Código de amigo: <span class="nvCod">${esc(NV.codigo)}</span></div><div class="s">Passe para os amigos te adicionarem.</div></div><button class="btn b2" data-pf="copia">Copiar</button></div>`:'')
 :`<div class="row"><div class="pfIc">☁️</div><div><div class="t">Não conectado</div><div class="s">Entre para salvar o café na nuvem, jogar em outro celular e ter amigos.</div></div><button class="btn" data-pf="entrar">Entrar</button></div>`)+
 `<h4>Seu café em números</h4><div class="pfNum">
  <div><b>${S.lv}</b><span>Nível</span></div><div><b>${'★'.repeat(STARS||0)||'0'}</b><span>Estrelas</span></div>
  <div><b>${fmtN(st.served||0)}</b><span>Clientes</span></div><div><b>${fmtN(st.cooked||0)}</b><span>Pratos</span></div>
  <div><b>${fmtN(st.earned||0)}</b><span>Moedas ganhas</span></div><div><b>${S.n}x${S.n}</b><span>Terreno</span></div></div>
 <h4>Estrelas do café</h4>${painelEstrelas(1)}`;
 const a=$('pfArq');if(a)a.onchange=()=>trocarFoto(a.files&&a.files[0]);
}
function trocarFoto(f){if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const t=160,c=document.createElement('canvas');c.width=c.height=t;const x=c.getContext('2d'),m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,t,t);S.foto=c.toDataURL('image/jpeg',.82);save();sfx('level');toast('📷 Foto atualizada!');renderSheet()};im.onerror=()=>toast('Não deu para abrir essa imagem');im.src=r.result};r.readAsDataURL(f)}

const r0=renderSheet;
renderSheet=function(){if(sheet==='perfil'){$('sheet').classList.add('fixh');$('sheet').dataset.view='perfil';if(document.activeElement&&document.activeElement.id==='pfNome'){sig=sheetSig();return}perfilTela($('shB'));sig=sheetSig();return}return r0.apply(this,arguments)};

$('shB').addEventListener('click',async e=>{const ic=e.target.closest('[data-pfic]');if(ic&&sheet==='perfil'){S.foto='ic:'+ic.dataset.pfic;save();sfx('pop');ultFoto='';renderSheet();return}const b=e.target.closest('[data-pf]');if(!b||sheet!=='perfil')return;const k=b.dataset.pf;
 if(k==='nome'){const v=($('pfNome').value||'').trim().slice(0,20);S.name=v||'Darling Café';save();hud();sfx('level');toast('Nome salvo: '+S.name);$('pfNome').blur();renderSheet()}
 else if(k==='avatar'){delete S.foto;save();toast('Foto: seu personagem');renderSheet()}
 else if(k==='entrar'){if(typeof nvPasso!=='undefined')nvPasso=NV&&NV.anon?'criar':'entrar';if(NV&&NV.anon)nvAba='conta';openSheet('nuvem')}
 else if(k==='conta'){if(typeof nvAba!=='undefined')nvAba='conta';openSheet('nuvem')}
 else if(k==='copia'){try{await navigator.clipboard.writeText(NV.codigo);toast('Código copiado!')}catch(err){toast('Seu código: '+NV.codigo)}}
 else if(k==='visual')openSheet('visual')});
$('shB').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='pfNome'){e.preventDefault();$('shB').querySelector('[data-pf=nome]')?.click()}});

try{const en={'Seu perfil':'Your profile','Visual · personagem e roupas':'Look · character & outfits','Roupas, cabelo e o jeito da sua personagem':'Outfits, hair and style of your character','Convidado':'Guest','Criar conta':'Create account','📷 Escolher foto':'📷 Choose photo','Usar meu personagem':'Use my character','Conta':'Account','Conectado':'Signed in','Não conectado':'Not signed in','Seu café em números':'Your café in numbers','Clientes':'Customers','Pratos':'Dishes','Moedas ganhas':'Coins earned','Terreno':'Lot','Personagem e roupas':'Character & outfits','Mude o visual da sua personagem.':'Change your character\'s look.','Entre para salvar o café na nuvem, jogar em outro celular e ter amigos.':'Sign in to save your café to the cloud, play on another phone and have friends.','Passe para os amigos te adicionarem.':'Share it so friends can add you.','📷 Foto atualizada!':'📷 Photo updated!'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
