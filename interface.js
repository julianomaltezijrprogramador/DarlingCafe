// Interface: ícones novos da barra, coluna lateral redonda e menu que abre uma aba.
(()=>{
const L='stroke="#5e372c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
const sv=b=>`<svg viewBox="0 0 48 48" aria-hidden="true">${b}</svg>`;
const IC={
 inv:sv(`<path d="M8 21h32l-3.5 19a3 3 0 0 1-3 2.5h-19a3 3 0 0 1-3-2.5z" fill="#C6905A" ${L}/><path d="M14 26l2 12M22 26v13M30 26l-1 13M36 26l-2 12M11 31h26" fill="none" stroke="#a87449" stroke-width="2"/><path d="M13 21c0-7 5-12 11-12s11 5 11 12" fill="none" stroke="#a87449" stroke-width="3.2"/><path d="M13 21c0-7 5-12 11-12s11 5 11 12" fill="none" ${L} stroke-width="1.4"/><path d="M12 20c1-5 6-7 10-5 2-3 8-3 9 2-4 0-7 2-9 3z" fill="#d9a65e" ${L}/><path d="M29 12h9v6a4.5 4.5 0 0 1-9 0z" fill="#fff" ${L}/><path d="M38 14h2a2 2 0 0 1 0 4h-2" fill="none" ${L}/><path d="M6 20h36v4H6z" fill="#a87449" ${L}/>`),
 moto:sv(`<path d="M5 15h13v12H5z" fill="#E8A4A7" ${L}/><path d="M9 19c0-1.6 2.6-1.6 2.6 0 0-1.6 2.6-1.6 2.6 0 0 2-2.6 3.6-2.6 3.6S9 21 9 19z" fill="#fff"/><path d="M7 27h21l4-9h5l3 9" fill="none" ${L}/><path d="M6 27h24c2 0 4-2 5-4l1 7H8z" fill="#D9B45B" ${L}/><path d="M33 12h5l1 6" fill="none" ${L}/><circle cx="12" cy="34" r="5.5" fill="#6b4a3e" ${L}/><circle cx="12" cy="34" r="2" fill="#d8d0c8"/><circle cx="37" cy="34" r="5.5" fill="#6b4a3e" ${L}/><circle cx="37" cy="34" r="2" fill="#d8d0c8"/><path d="M37 11h4" ${L} fill="none"/>`),
 shop:sv(`<path d="M8 20h32v21H8z" fill="#fbf3e8" ${L}/><path d="M21 28h8v13h-8z" fill="#8fa58e" ${L}/><path d="M11 25h7v6h-7z" fill="#dfe6d8" ${L}/><path d="M6 12h36l-2 8H8z" fill="#fff" ${L}/><path d="M9 12h6l-1 8H8zM21 12h6v8h-6zM33 12h6l1 8h-6z" fill="#d98a90"/><path d="M6 12h36l-2 8H8z" fill="none" ${L}/><path d="M8 20a3 3 0 0 0 6 0 3 3 0 0 0 7 0 3 3 0 0 0 6 0 3 3 0 0 0 7 0 3 3 0 0 0 6 0" fill="#fff" ${L}/><path d="M10 7h28l4 5H6z" fill="#8B5545" ${L}/>`),
 menu:sv(`<path d="M24 11c-5-3-12-3-17-1v28c5-2 12-2 17 1z" fill="#fbf3e8" ${L}/><path d="M24 11c5-3 12-3 17-1v28c-5-2-12-2-17 1z" fill="#F5E6D3" ${L}/><path d="M24 11v28" ${L}/><path d="M11 22h7v4a3.5 3.5 0 0 1-7 0z" fill="#a87449" ${L} stroke-width="1.8"/><path d="M18 23h1.5a1.5 1.5 0 0 1 0 3H18" fill="none" ${L} stroke-width="1.8"/><path d="M13 19c0-1 1-1 1-2M16 19c0-1 1-1 1-2" fill="none" stroke="#a87449" stroke-width="1.6" stroke-linecap="round"/><path d="M28 18h9M28 23h9M28 28h6" stroke="#c9a48f" stroke-width="2.2" stroke-linecap="round"/><path d="M29 6l-3 6 4-1 1 4 2-7z" fill="#d98a90" ${L} stroke-width="1.8"/>`),
 me:sv(`<path d="M24 8a3.5 3.5 0 1 1 3.5 3.5c-2 0-3.5 1.2-3.5 3" fill="none" ${L}/><path d="M24 14.5L7 22h34z" fill="none" ${L}/><path d="M18 21l6-3 6 3 2 6-3 1 5 14H14l5-14-3-1z" fill="#E8A4A7" ${L}/><path d="M20 27h8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M15 39c3-2 6 1 9-1s6 1 9-1" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`),
 up:sv(`<circle cx="24" cy="25" r="16" fill="#738B72" ${L}/><path d="M24 34V17M16 24l8-8 8 8" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 6l1.6 3.4L43 11l-3.4 1.6L38 16l-1.6-3.4L33 11l3.4-1.6z" fill="#D9B45B" ${L} stroke-width="1.6"/>`),
 swap:sv(`<path d="M10 20a14 14 0 0 1 25-6" fill="none" stroke="#5e372c" stroke-width="7" stroke-linecap="round"/><path d="M10 20a14 14 0 0 1 25-6" fill="none" stroke="#8fa58e" stroke-width="3.6" stroke-linecap="round"/><path d="M38 28a14 14 0 0 1-25 6" fill="none" stroke="#5e372c" stroke-width="7" stroke-linecap="round"/><path d="M38 28a14 14 0 0 1-25 6" fill="none" stroke="#8fa58e" stroke-width="3.6" stroke-linecap="round"/><path d="M30 8l7 5-6 5z" fill="#8fa58e" ${L}/><path d="M18 40l-7-5 6-5z" fill="#8fa58e" ${L}/>`),
 sell:sv(`<path d="M17 13h14l-3 5c8 3 12 10 12 16 0 5-4 8-16 8S8 39 8 34c0-6 4-13 12-16z" fill="#d8aa78" ${L}/><path d="M17 13c2-4 12-4 14 0" fill="none" ${L}/><circle cx="24" cy="31" r="7" fill="#D9B45B" ${L}/><path d="M24 27v8M22 29h3.5M22.5 33H26" stroke="#5e372c" stroke-width="1.8" stroke-linecap="round"/>`),
 rot:sv(`<path d="M37 26a13 13 0 1 1-4-12" fill="none" stroke="#5e372c" stroke-width="7" stroke-linecap="round"/><path d="M37 26a13 13 0 1 1-4-12" fill="none" stroke="#C6905A" stroke-width="3.6" stroke-linecap="round"/><path d="M36 7v11H25z" fill="#C6905A" ${L}/>`),
 back:sv(`<circle cx="24" cy="24" r="17" fill="#E8A4A7" ${L}/><path d="M27 15l-9 9 9 9" fill="none" stroke="#fff" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>`),
 ok:sv(`<circle cx="24" cy="24" r="17" fill="#738B72" ${L}/><path d="M15 25l6 6 12-13" fill="none" stroke="#fff" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>`),
 // coluna lateral e menu
 mis:sv(`<path d="M11 9h26v33H11z" fill="#C6905A" ${L}/><path d="M14 13h20v26H14z" fill="#fbf3e8" ${L} stroke-width="1.8"/><path d="M18 6h12v6H18z" fill="#c9cdd2" ${L}/><path d="M17 20l2 2 4-4M17 28l2 2 4-4" fill="none" stroke="#738B72" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 20h5M26 28h5M17 35h14" stroke="#c9a48f" stroke-width="2.2" stroke-linecap="round"/>`),
 trof:sv(`<path d="M14 7h20v10a10 10 0 0 1-20 0z" fill="#D9B45B" ${L}/><path d="M14 10H8v3a7 7 0 0 0 7 7M34 10h6v3a7 7 0 0 1-7 7" fill="none" ${L}/><path d="M24 27v6" ${L}/><path d="M16 41h16l-2-8H18z" fill="#C6905A" ${L}/><path d="M13 41h22v3H13z" fill="#8B5545" ${L}/><path d="M19 11v6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M24 12l1.5 3 3 .4-2.2 2 .6 3-2.9-1.5-2.9 1.5.6-3-2.2-2 3-.4z" fill="#fbf3e8"/>`),
 gift:sv(`<path d="M8 19h32v8H8z" fill="#d98a90" ${L}/><path d="M10 27h28v15H10z" fill="#E8A4A7" ${L}/><path d="M21 19h6v23h-6z" fill="#D9B45B" ${L}/><path d="M24 19c-3-7-12-9-12-3 0 4 7 3 12 3zM24 19c3-7 12-9 12-3 0 4-7 3-12 3z" fill="#D9B45B" ${L}/>`),
 lapis:sv(`<g transform="rotate(45 24 24)"><rect x="19" y="3" width="10" height="7" rx="2.5" fill="#E8A4A7" ${L}/><rect x="19" y="10" width="10" height="4" fill="#e6d9c8" ${L}/><path d="M19 14h10v18H19z" fill="#D9B45B" ${L}/><path d="M19 32l5 9 5-9z" fill="#f3dcc0" ${L}/><path d="M22.6 38l1.4 3 1.4-3z" fill="#5e372c"/></g>`),
 disco:sv(`<path d="M24 4v6" ${L}/><circle cx="24" cy="26" r="15" fill="#c9b29b" ${L}/><path d="M10 22h28M9.5 30h29M14 15h20M14 37h20M24 11v30M17 12c-3 9-3 19 0 28M31 12c3 9 3 19 0 28" fill="none" stroke="#8B5545" stroke-width="1.4"/><path d="M15 19l4 0 0 4-4 0zM28 28l4 0 0 4-4 0z" fill="#fbf3e8"/><path d="M40 6l1.4 3 3 1.4-3 1.4L40 15l-1.4-3-3-1.4 3-1.4z" fill="#E8A4A7"/>`),
 arraia:sv(`<path d="M8 40l16-30 16 30z" fill="#C6905A" ${L}/><path d="M24 10v30" ${L}/><path d="M14 40c2-6 7-8 10-8s8 2 10 8" fill="#D9B45B" ${L}/><path d="M20 32c1-4 3-6 4-9 1 3 3 5 4 9" fill="#E8A4A7" ${L} stroke-width="2"/><path d="M4 8l8 4 8-4 8 4 8-4 8 4" fill="none" stroke="#738B72" stroke-width="2.4" stroke-linecap="round"/>`),
 ham:sv(`<rect x="8" y="10" width="32" height="7" rx="3.5" fill="#738B72" ${L}/><rect x="8" y="20.5" width="32" height="7" rx="3.5" fill="#D9B45B" ${L}/><rect x="8" y="31" width="32" height="7" rx="3.5" fill="#d98a90" ${L}/>`),
 amigos:sv(`<circle cx="17" cy="19" r="7" fill="#f6c9a0" ${L}/><path d="M10 17c1-6 13-6 14 0-4-2-10-2-14 0z" fill="#8B5545" ${L} stroke-width="1.8"/><path d="M5 40c0-8 5-12 12-12s12 4 12 12z" fill="#8fa58e" ${L}/><circle cx="32" cy="21" r="6.5" fill="#d9a98a" ${L}/><path d="M25 20c0-6 14-7 14 0l1 6c-2-3-3-5-3-8-3 1-8 2-12 2z" fill="#5e372c"/><path d="M21 41c0-7 5-11 11-11s11 4 11 11z" fill="#E8A4A7" ${L}/>`),
 rank:sv(`<path d="M18 16h12v26H18z" fill="#D9B45B" ${L}/><path d="M6 24h12v18H6z" fill="#e6d9c8" ${L}/><path d="M30 29h12v13H30z" fill="#C6905A" ${L}/><path d="M24 4l2 4.2 4.6.6-3.3 3.2.8 4.5L24 14.4l-4.1 2.1.8-4.5-3.3-3.2 4.6-.6z" fill="#D9B45B" ${L} stroke-width="1.8"/><path d="M23 23h2v9M10.5 31h3c0 2-3 3-3 5h3M34.5 34h3l-2 1.6c2 0 2 3 0 3h-1" fill="none" stroke="#5e372c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`),
 jorn:sv(`<path d="M12 9h24a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H12z" fill="#F5E6D3" ${L}/><path d="M12 9a4 4 0 0 0-4 4v4h8v-4a4 4 0 0 0-4-4z" fill="#e3c6a6" ${L}/><path d="M12 41a4 4 0 0 1-4-4v-4h8v4a4 4 0 0 1-4 4z" fill="#e3c6a6" ${L}/><path d="M21 17h13M21 23h13M21 29h9" stroke="#c9a48f" stroke-width="2.4" stroke-linecap="round"/><circle cx="34" cy="33" r="5" fill="#d98a90" ${L} stroke-width="1.8"/>`),
 arrumar:sv(`<path d="M25 21l14 14a3 3 0 0 1-4 4L21 25" fill="#C6905A" ${L}/><path d="M12 9l9-3 9 9-4 4-3-1-5 5-9-9 5-5z" fill="#b8aa9c" ${L}/><path d="M14 13l6 6" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`),
 cfg:sv(`<g fill="#c9b29b" ${L}>${[0,45,90,135,180,225,270,315].map(a=>`<rect x="20.5" y="4" width="7" height="9" rx="2.4" transform="rotate(${a} 24 24)"/>`).join('')}<circle cx="24" cy="24" r="14"/></g><circle cx="24" cy="24" r="12.6" fill="#c9b29b"/><path d="M15 19a10 10 0 0 1 8-6" fill="none" stroke="#f3e7d8" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="24" r="5.5" fill="#fbf3e8" ${L}/>`)
};
Object.assign(SV,{inv:IC.inv,moto:IC.moto,shop:IC.shop,menu:IC.menu,me:IC.me,up:IC.up,swap:IC.swap,sell:IC.sell,rot:IC.rot,back:IC.back,ok:IC.ok});

// coluna da direita: missões, presente, conquistas e o menu
const col=$('zoomCol');
const pega=(id,ic)=>{const b=$(id);if(!b)return null;const badge=b.querySelector('.badge,.jorn-badge');b.innerHTML=ic;if(badge)b.appendChild(badge);b.classList.add('dcR');col.appendChild(b);return b};
// fora da caixa só ficam: Ajustes, Jornada (enquanto tiver prêmio), Editar café e o botão da caixa
pega('cfgB',IC.cfg);
const jb=null;{const j=$('jornB');if(j)j.classList.add('dcEsc')}
pega('editB',IC.lapis);
['misB','trofB','advB','socB','jornB'].forEach(id=>{const e=$(id);if(e)e.classList.add('dcEsc')});
const mb=document.createElement('button');mb.id='menuB';mb.className='dcR';mb.setAttribute('aria-label','Menu');mb.innerHTML=IC.ham+'<span class="badge" id="menuN">!</span>';col.appendChild(mb);
['disco','arraia'].forEach(id=>{const e=$(id);if(e)e.classList.add('dcEvt')});

// Amigos: botão próprio, no canto de baixo à esquerda, logo acima do Inventário
const amB=document.createElement('button');amB.id='amgB';amB.setAttribute('aria-label','Amigos');amB.innerHTML=IC.amigos+'<span class="badge" id="amgN"></span><i id="amgOn"></i>';
($('app')||document.body).appendChild(amB);
const abreSocial=k=>{if(typeof nvAba!=='undefined'){nvAba=k;nvMsg='';if(k==='rank')nvRank=null;else{nvAmigos=null;try{nvPresentes()}catch(err){}}}openSheet('nuvem')};
amB.onclick=e=>{e.stopPropagation();sfx('pop');abreSocial('amigos')};
const olhaOn=()=>{try{if(NV&&!document.hidden&&!VISITA&&!sheet)nvOlhaOnline()}catch(e){}};setTimeout(olhaOn,9000);setInterval(olhaOn,120000);

// caixa do menu: cresce para baixo, 3 por linha
const P=document.createElement('div');P.id='menuP';
const it=[['mis','Missões',IC.mis],['trof','Conquistas',IC.trof],['cal','Presente',IC.gift],['caixote','Moedor',''],['pets','Pets',''],['decorar','Decorar',''],['rank','Ranking',IC.rank],['jorn','Jornada',IC.jorn],['disco','Discoteca',IC.disco],['arraia','Arraiá',IC.arraia]];
P.innerHTML=it.map(([k,t,i])=>`<button data-m="${k}">${i}<b>${t}</b><span class="badge" id="mb_${k}"></span></button>`).join('');
$('app')?$('app').appendChild(P):document.body.appendChild(P);
const fecha=()=>{P.classList.remove('on');mb.classList.remove('aberto')};
mb.onclick=e=>{e.stopPropagation();sfx('pop');const r=mb.getBoundingClientRect();P.style.top=Math.max(60,Math.min(r.top,innerHeight-P.offsetHeight-110))+'px';P.classList.toggle('on');mb.classList.toggle('aberto',P.classList.contains('on'))};
P.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;e.stopPropagation();fecha();sfx('pop');const k=b.dataset.m;
 if(k==='rank')abreSocial('rank')
 else if(k==='mis')$('misB')?.click();
 else if(k==='trof')$('trofB')?.click();
 else if(k==='cal')$('advB')?.click();
 else if(k==='jorn')openSheet('jornada');
 else if(k==='caixote')openSheet('caixote');
 else if(k==='pets')openSheet('pets');
 else if(k==='decorar')openSheet('decorar');
 else if(k==='disco')$('disco')?.click();
 else if(k==='arraia')$('arraia')?.click()});
document.addEventListener('pointerdown',e=>{if(P.classList.contains('on')&&!P.contains(e.target)&&e.target!==mb&&!mb.contains(e.target))fecha()},true);
setInterval(()=>{const num=id=>{const b=$(id);if(!b)return 0;const on=b.classList.contains('on')||b.style.display==='block';return on?(parseInt(b.textContent)||1):0};
 const adv=$('advB'),cal=P.querySelector('[data-m=cal]'),vis=adv&&adv.style.display!=='none';if(cal)cal.style.display=vis?'':'none';
 const v={mis:num('misN'),trof:num('trofN'),cal:vis&&adv.classList.contains('on')?1:0,caixote:S&&S.caixa?S.caixa.n:0,rank:0,jorn:num('jornN')};let tot=0;
 for(const k in v){const g=$('mb_'+k);if(g){g.textContent=k==='cal'?'!':v[k];g.classList.toggle('on',v[k]>0)}tot+=v[k]}
 $('menuN').classList.toggle('on',tot>0);
 {const n=num('socN')+(window.cvPend?window.cvPend():0),g=$('amgN'),o=$('amgOn'),q=typeof nvOn!=='undefined'?nvOn.size:0;g.textContent=n;g.classList.toggle('on',n>0);o.textContent=q;o.classList.toggle('on',q>0);amB.classList.toggle('some',!!edit)}
 let pend=0;try{pend=jornadaPendentes()}catch(e){}
 
 ['disco','arraia'].forEach(k=>{const o=$(k),i=P.querySelector('[data-m='+k+']');if(i)i.style.display=o&&o.style.display!=='none'?'':'none';if(i&&o)i.classList.toggle('ativo',k==='disco'?(typeof DISCO!=='undefined'&&DISCO):(typeof ARRAIA!=='undefined'&&ARRAIA))})},900);

// "!" no Inventário quando chega item novo
const invTotal=()=>(S.inventory||[]).length+Object.values(S.free||{}).reduce((a,v)=>a+(+v||0),0)+Object.values(S.chestInventory||{}).reduce((a,v)=>a+(+v||0),0);
if(S&&S.invVisto==null)S.invVisto=invTotal();
setInterval(()=>{if(!S||typeof VISITA!=='undefined'&&VISITA)return;const n=invTotal();if(sheet==='inventario'&&$('sheet').classList.contains('open'))S.invVisto=n;else if(n<S.invVisto)S.invVisto=n;
 const b=document.querySelector('#bar [data-a="inventario"]');if(!b)return;let g=b.querySelector('.badge');if(!g){g=document.createElement('span');g.className='badge';g.textContent='!';b.appendChild(g)}g.classList.toggle('on',n>S.invVisto)},700);
// botão ativo na barra conforme a aba aberta
const mapa={inventario:'inventario',delivery:'delivery',loja:'loja',cardapio:'cardapio',visual:'visual',melhor:'melhor'};
setInterval(()=>{const k=$('sheet').classList.contains('open')?mapa[sheet]:null;document.querySelectorAll('#bar [data-a]').forEach(b=>b.classList.toggle('dcAt',!!k&&b.dataset.a===k))},300);

try{TRX.ex.set('Discoteca','Disco');TRX.ex.set('Arraiá','Festival');TRX.ex.set('Conquistas','Achievements');TRX.ex.set('Missões','Missions');TRX.ex.set('Presente','Gift');TRX.ex.set('Ajustes','Settings');TRX.ex.set('Arrumar','Arrange');TRX.ex.set('Jornada','Journey');TRX.ex.set('Amigos','Friends')}catch(e){}
if(typeof renderBar==='function'&&S)renderBar();
})();
