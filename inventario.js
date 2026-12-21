// Inventário permanente: guarda equipamentos e móveis, preservando nível e visual.
function guardarSelecionado(){
 if(!sel||PEND)return;
 const o=sel;if(isChair(o))return toast('Guarde a mesa para levar as cadeiras juntas.');
 if(isStove(o)&&o.c)return toast('Finalize a receita antes de guardar o aparelho.');
 const item={t:o.t,lv:o.lv||1,r:o.r||0,sk:o.sk||'',sp:o.sp||0};
 if(isTable(o))item.ax=o.ax;
 S.inventory??=[];S.inventory.push(item);
 for(const e of ents)if(e.k==='c'&&e.table===o)e.table=null;
 for(const g of groupOf(o)){kickFrom(g);const idx=S.objs.indexOf(g);if(idx>=0)S.objs.splice(idx,1)}
 sel=null;sellArm=false;save();renderBar();hint();toast('📦 '+DEF[item.t].n+' guardado no inventário!');
}
// Agrupa apenas itens equivalentes: modelo, nível, skin, rotação e melhorias.
// Mantém o índice original para que o botão Colocar retire uma única unidade.
function gruposInventario(itens){
 const grupos=new Map();
 itens.forEach((it,i)=>{
  if(!it||!DEF[it.t])return;
  const chave=JSON.stringify([it.t,it.lv||1,it.r||0,it.sk||'',it.sp||0,it.ax??null]);
  if(!grupos.has(chave))grupos.set(chave,{item:it,indice:i,qtd:0});
  grupos.get(chave).qtd++;
 });
 return [...grupos.values()];
}
// Revenda opcional: 50% do preço de catálogo e dos investimentos registrados.
function valorVendaInventario(it){
 const d=DEF[it.t];
 return d?Math.max(1,Math.floor(((d.p||0)+(it.sp||0))/2)):0;
}
function venderInventario(i){
 const it=(S.inventory||[])[i];if(!it||!DEF[it.t])return;
 const valor=valorVendaInventario(it),nome=DEF[it.t].n;
 $('cfmT').textContent='Vender '+nome+'?';
 $('cfmS').textContent='Você receberá '+fmtN(valor)+' moedas. Esta venda é definitiva e remove apenas 1 unidade do inventário.';
 $('cfmY').textContent='Vender · '+fmtN(valor);
 $('cfm').classList.add('on');
 $('cfmN').onclick=()=>{$('cfm').classList.remove('on');sfx('pop')};
 $('cfmY').onclick=()=>{
  $('cfm').classList.remove('on');
  if(S.inventory[i]!==it)return toast('Inventário alterado. Tente novamente.');
  S.inventory.splice(i,1);S.coins+=valor;
  sfx('coin');save();hud();renderSheet();toast('🪙 '+nome+' vendido por '+fmtN(valor)+' moedas!');
 };
}
function mostrarInventario(B){
 $('shT').textContent='📦 Meu Inventário';
 const itens=S.inventory||[],grupos=gruposInventario(itens);
 const baus=Object.entries(S.chestInventory||{}).filter(([k,n])=>CHESTS[k]&&n>0);
 const livres=Object.entries(S.free||{}).filter(([k,n])=>n>0&&DEF[k]);
 B.innerHTML='<p class="note">Guarde mesas, fogões, fornos, geladeiras e decorações no modo edição. Os itens conservam suas melhorias. Baús recebidos ficam aqui até você decidir abri-los.</p>'+ 
 (baus.length?'<h4>🎁 Baús guardados</h4>'+baus.map(([k,n])=>'<div class="row"><div style="font-size:28px;text-align:center">🎁</div><div><div class="t">'+CHESTS[k].n+(n>1?' <span class="inv-stack">x'+n+'</span>':'')+'</div><div class="s">Abra quando quiser · '+n+' disponível(is)</div></div><button class="btn b2" data-invchest="'+k+'">Abrir</button></div>').join(''):'')+
 (grupos.map(({item:it,indice,qtd})=>'<div class="row"><div style="font-size:28px;text-align:center">'+img('o'+it.t)+'</div><div><div class="t">'+DEF[it.t].n+(qtd>1?' <span class="inv-stack">x'+qtd+'</span>':'')+'</div><div class="s">Nível '+(it.lv||1)+' · Seu para sempre</div></div><div class="inv-actions"><button class="btn b2" data-invplace="'+indice+'">Colocar</button><button class="btn inv-sell" data-invsell="'+indice+'">Vender · '+fmtN(valorVendaInventario(it))+'</button></div></div>').join('')||'<p class="note">Nenhum móvel guardado ainda.</p>')+
 (livres.length?'<h4>Presentes disponíveis</h4>'+livres.map(([k,n])=>'<div class="row"><div>'+img('o'+k)+'</div><div><div class="t">'+DEF[k].n+(n>1?' <span class="inv-stack">x'+n+'</span>':'')+'</div><div class="s">Disponível para colocar</div></div><button class="btn" data-buy="'+k+'">Colocar</button></div>').join(''):'');
}
function proximoInventarioIgual(it){
 const chave=x=>JSON.stringify([x.t,x.lv||1,x.r||0,x.sk||'',x.sp||0,x.ax??null]);
 return (S.inventory||[]).findIndex(x=>x&&chave(x)===chave(it));
}
function colocarInventario(i,chain=0){
 const it=(S.inventory||[])[i];if(!it||!DEF[it.t])return;
 const pos=freeTile(DEF[it.t].k==='mesa'?'pair':false);
 if(!pos)return toast('Sem espaço para colocar. Amplie o café ou guarde outro item.');
 if(PEND)cancelBuy();const o={...it,id:S.uid++,x:pos.x,y:pos.y,pend:1};delete o.c;
 S.objs.push(o);if(isTable(o)){addPair(o);S.objs.filter(c=>c.tb===o.id).forEach(c=>c.pend=1)}
 PEND={o,price:0,fr:true,inv:{...it},invIndex:i,chain};
 closeSheet();if(!edit)setEdit(true);sel=o;renderBar();hint();toast(chain?'Coloque o próximo item ou toque em Parar.':'Escolha a posição e confirme para recolocar gratuitamente.');
}
