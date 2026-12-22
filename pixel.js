// Óculos "Turn Down": pixelado, desce do alto quando a pessoa coloca. Vale para o pet e para a personagem
const PIXEL_P=1200,PIXEL_LV=5;
(()=>{
 const G=['BBBBBBBBBBBBBBBBBBBBBBB','..BWBWBBBBB.BWBWBBBBB..','..BBWBWBBBB.BBWBWBBBB..','...BBWBWBB...BBWBWBB...','....BBBBB.....BBBBB....'];
 let t0=-1e9,icone=0;
 window.pixelCai=()=>{t0=performance.now()};
 const ciOrig=canvasIcon;canvasIcon=function(){icone++;try{return ciOrig.apply(this,arguments)}finally{icone--}};
 // x,y: meio dos olhos; c: tamanho de cada quadradinho
 window.pixelOculos=(x,y,c)=>{
  const k=icone?1:Math.min(1,(performance.now()-t0)/1100),q=1-Math.pow(1-k,3),oy=-(1-q)*34;
  ctx.save();ctx.translate(x,y+oy);ctx.rotate((1-q)*-.25);
  for(const cor of ['B','W']){ctx.fillStyle=cor==='B'?'#141418':'#fff';G.forEach((l,j)=>{for(let i=0;i<l.length;){if(cor==='B'?l[i]==='.':l[i]!==cor){i++;continue}let f=i;while(f<l.length&&(cor==='B'?l[f]!=='.':l[f]===cor))f++;ctx.fillRect((i-11.5)*c,(j-1.6)*c,(f-i)*c,c+.12);i=f}})}
  ctx.restore()};
 const tem=()=>(S.petRoupas||[]).includes('pixel');
 // linha de acessório na tela Visual
 window.acessorioHTML=()=>{const t=tem(),us=S.av.oc==='pixel',lk=!t&&S.lv<PIXEL_LV;return`<h4>Acessório</h4><div class="row ${us?'cur':''} ${lk?'lock':''}"><img src="${avatarIcon({...S.av,oc:'pixel'})}" alt=""><div><div class="t">Óculos Turn Down</div><div class="s">${lk?'Libera no nível '+PIXEL_LV:'Combina com qualquer roupa. O seu pet também pode usar.'}</div></div>${lk?'<span></span>':`<button class="btn ${t?'b2':''}" data-oc ${!t&&S.coins<PIXEL_P?'disabled':''}>${us?'Tirar':t?'Usar':fmtN(PIXEL_P)}</button>`}</div>`};
 $('shB').addEventListener('click',e=>{const b=e.target.closest('[data-oc]');if(!b||b.disabled)return;
  if(!tem()){if(S.coins<PIXEL_P||S.lv<PIXEL_LV)return;S.coins-=PIXEL_P;S.stats.spent=(S.stats.spent||0)+PIXEL_P;S.petRoupas=S.petRoupas||[];S.petRoupas.push('pixel')}
  if(S.av.oc==='pixel')delete S.av.oc;else{S.av.oc='pixel';pixelCai();const p=player();if(p)p.cheer=T+1.6;toast('😎 TURN DOWN FOR WHAT!')}
  sfx('level');save();hud();renderSheet()});
 try{const en={'Acessório':'Accessory','Óculos Turn Down':'Turn Down glasses','Combina com qualquer roupa. O seu pet também pode usar.':'Goes with any outfit. Your pet can wear it too.'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}
})();
