// Decorar: cenário, paredes, pisos e janelas num lugar só, com o café aparecendo atrás
(()=>{
 const ABAS=[['ambiente','Cenário'],['parede','Paredes'],['piso','Pisos'],['janela','Janelas']];
 let aba='ambiente',ordem=null,cam0=null;
 const lista=()=>aba==='parede'?WALLS.map((w,i)=>({a:'wall',i,k:'w'+i,n:w[0],p:w[3],lv:w[4],own:S.ownW.includes(i),on:S.wall===i,bau:w[6]==='bau',im:img('w'+i)}))
  :aba==='piso'?FLOORS.map((f,i)=>({a:'floor',i,k:'f'+i,n:f[0],p:f[3],lv:f[4],own:S.ownF.includes(i),on:S.floor===i,im:img('f'+i)}))
  :aba==='janela'?WINS.map((w,i)=>({a:'win',i,k:'j'+i,n:w[0],p:w[1],lv:w[2],own:S.ownWin.includes(i),on:(S.win||0)===i,im:img('j'+i)}))
  :Object.entries(ENVS).map(([k,e])=>({a:'env',i:k,k:'env'+k,n:e.n,p:e.p,lv:e.lv,own:k==='campo'||(S.ownEnv||[]).includes(k),on:(S.env||'campo')===k,im:`<i style="background:linear-gradient(${e.g},${e.g2})">${e.i}</i>`,b:vantagensCafe[k]}));
 // sobe a câmera para o café aparecer acima da janela
 function mostrarCafe(){if(cam0)return;cam0={x:cam.x,y:cam.y,z:cam.z};center();cam.y+=H*.2/cam.z}
 const csOrig=closeSheet;
 closeSheet=function(){if(cam0){Object.assign(cam,cam0);cam0=null}ordem=null;return csOrig.apply(this,arguments)};
 const rsOrig=renderSheet;
 renderSheet=function(){
  if(sheet==='loja'&&ABAS.some(a=>a[0]===shopCat)){aba=shopCat;shopCat='fogao';ordem=null;sheet='decorar'}
  if(sheet!=='decorar'||!S){if(cam0){Object.assign(cam,cam0);cam0=null}ordem=null;return rsOrig.apply(this,arguments)}
  mostrarCafe();const sh=$('sheet'),B=$('shB'),L=lista(),tem=L.filter(x=>x.own).length;sh.dataset.view='decorar';sh.classList.remove('fixh');sig=sheetSig();$('shT').textContent='Decorar o café';
  // a ordem é decidida ao abrir a aba, para nada pular de lugar depois do toque
  if(!ordem)ordem=[...L].sort((a,b)=>b.on-a.on||b.own-a.own||a.bau-b.bau||a.lv-b.lv).map(x=>x.k);
  B.innerHTML=`<div class="chips">${ABAS.map(([k,t])=>`<button data-dea="${k}" class="${k===aba?'on':''}">${t}</button>`).join('')}</div><p class="note">Toque para trocar e veja o café mudar ali em cima. Você tem <b>${tem} de ${L.length}</b>.</p>
  <div class="deGr">${ordem.map(k=>L.find(x=>x.k===k)).filter(Boolean).map(x=>{const lk=!x.own&&(x.bau||x.lv>S.lv);return`<button data-k="${x.k}" data-${x.a}="${x.i}" class="${x.on?'on':''}" ${lk||x.on||(!x.own&&S.coins<x.p)?'disabled':''}>${x.im}<b>${x.n}</b>${x.b?`<small>${x.b}</small>`:''}<em class="${x.on?'uso':x.own?'az':lk?'tr':''}">${x.on?'Em uso':x.own?'Usar':x.bau?'Nos moedores':lk?'Nível '+x.lv:x.p?fmtN(x.p):'Grátis'}</em></button>`}).join('')}</div>${aba==='ambiente'?painelFachada():''}`;
  B.querySelectorAll('[data-dea]').forEach(b=>b.onclick=e=>{e.stopPropagation();sfx('pop');aba=b.dataset.dea;ordem=null;B.scrollTop=0;renderSheet()});
 };
 const mi=document.querySelector('#menuP [data-m="decorar"]');
 if(mi)mi.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#5e372c" stroke-width="2.4" stroke-linejoin="round"><rect x="7" y="7" width="29" height="13" rx="4" fill="#E8A4A7"/><path d="M36 13h5v12H24v6" fill="none" stroke-linecap="round"/><rect x="20" y="30" width="8" height="13" rx="3" fill="#8B5545"/></g><path d="M12 11h12" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/></svg>');
 try{const en={'Decorar':'Decorate','Decorar o café':'Decorate the café','Cenário':'Scenery','Paredes':'Walls','Pisos':'Floors','Janelas':'Windows','Em uso':'In use','Nos moedores':'In chests','Comprar pets':'Buy pets'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
