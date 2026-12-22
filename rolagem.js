// Listas que rolam para o lado não voltam mais para o começo quando a tela se atualiza
(()=>{
 const SEL='.chips,.ptLista,.rkAbas,.sw';let iMexeu=0,bDedo=0,ult='';
 const B=$('shB');
 B.addEventListener('pointerdown',()=>{bDedo=1;iMexeu=Date.now()},true);
 for(const ev of ['pointerup','pointercancel','touchend','touchcancel'])addEventListener(ev,()=>{bDedo=0;iMexeu=Date.now()},true);
 B.addEventListener('touchmove',()=>{iMexeu=Date.now()},{capture:true,passive:true});
 B.addEventListener('scroll',()=>{iMexeu=Date.now()},true);
 // enquanto a pessoa está rolando ou com o dedo na tela, a atualização automática espera
 window.rolandoAgora=()=>Date.now()-iMexeu<(bDedo?4000:700);
 const vista=()=>[sheet,sheet==='loja'?shopCat:'',sheet==='melhor'?melTab:'',sheet==='visual'?visAba:'',typeof nvAba!=='undefined'&&sheet==='nuvem'?nvAba:''].join('|');
 const rsOrig=renderSheet;
 renderSheet=function(){
  const mesma=ult.split('|')[0]===String(sheet),igual=ult===vista(),lados=mesma?[...B.querySelectorAll(SEL)].map(e=>[e.className.split(' ')[0],e.scrollLeft]):[],topo=B.scrollTop,cont={};
  const r=rsOrig.apply(this,arguments);
  const antes={};for(const [c,x] of lados)(antes[c]=antes[c]||[]).push(x);
  B.querySelectorAll(SEL).forEach(e=>{if(e.scrollWidth<=e.clientWidth+2)return;const c=e.className.split(' ')[0],i=cont[c]=(cont[c]??-1)+1,x=antes[c]&&antes[c][i];
   if(x!=null)e.scrollLeft=x;else{const on=e.querySelector('.on');if(on)e.scrollLeft=on.getBoundingClientRect().left-e.getBoundingClientRect().left+e.scrollLeft-(e.clientWidth-on.offsetWidth)/2}});
  if(igual&&topo&&B.scrollTop!==topo)B.scrollTop=topo;
  ult=vista();return r};
 const csOrig=closeSheet;closeSheet=function(){ult='';return csOrig.apply(this,arguments)};
})();
