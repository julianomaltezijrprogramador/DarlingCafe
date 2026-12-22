// Balcões de venda: pegam porções das bancadas comuns e vendem sozinhos. A quantidade é limitada pelo nível do café
const MAQ={
 vitrine:{t:30,m:1.2,p:['bolo','brigadeiro','pudim','torta','croissant','panqueca','panetone','rabanada'],q:'doces e folhados',i:'🍰'},
 vsalgado:{t:28,m:1.2,p:['paodequeijo','coxinha','pastel','pizza','lasanha','feijoada'],q:'salgados e massas',i:'🥟'},
 vbebida:{t:25,m:1.2,p:['cafe','cappuccino','choco','suco','milkshake'],q:'bebidas',i:'🥤'},
 vsorvete:{t:25,m:1.3,p:['sorvete','acai','milkshake','pudim'],q:'gelados',i:'🍨'},
 vtotem:{t:18,m:1.35,p:null,q:'qualquer prato',i:'⭐'}};
// nível do café que libera a 1ª, 2ª, 3ª... máquina
const MAQ_LIM=[3,8,13,18,24,30,38,46],MAQ_RESERVA=5;
const ehMaq=t=>!!MAQ[t];
const limMaq=(lv=S.lv)=>MAQ_LIM.filter(l=>l<=lv).length;
const temMaq=()=>S.objs.filter(o=>ehMaq(o.t)&&!o.pend).length;
const maqCheio=t=>{if(!ehMaq(t)||temMaq()<limMaq())return false;const px=MAQ_LIM[limMaq()];toast(`No nível ${S.lv} cabem ${limMaq()} ${limMaq()===1?'balcão':'balcões'} de venda.${px?` O próximo libera no nível ${px}.`:''}`);return true};
// decoração não tem limite de quantidade, mas a gorjeta extra para de crescer num teto que sobe com o nível
const decorTeto=()=>20+S.lv*2;
// de onde ela vai tirar a próxima porção: do prato com mais estoque, deixando uma reserva para os clientes
function maqFonte(o){const M=MAQ[o.t],est={};for(const b of S.objs)if(b.t==='balcao'&&!b.pend&&b.dish&&b.serv>0&&(!M.p||M.p.includes(b.dish)))est[b.dish]=(est[b.dish]||0)+b.serv;
 const r=Object.keys(est).filter(k=>est[k]>MAQ_RESERVA).sort((a,b)=>est[b]-est[a])[0];return r?S.objs.filter(b=>b.t==='balcao'&&b.dish===r&&b.serv>0).sort((a,b)=>b.serv-a.serv)[0]:null}
function maqTick(dt){
 let n=0;const lim=limMaq();
 for(const o of S.objs){if(!ehMaq(o.t)||o.pend||++n>lim)continue;const M=MAQ[o.t];
  o.vt=(o.vt||0)+dt;if(o.vt<M.t)continue;
  const b=maqFonte(o);if(!b){o.vt=M.t-3;o.seca=1;continue}
  o.vt=0;o.seca=0;o.ult=b.dish;const R=REC[b.dish],v=Math.max(3,Math.round(R.p*M.m)),q=iso(o.x+.5,o.y+.5);
  b.serv--;if(b.serv<=0){b.dish=null;b.serv=0}
  o.vend=(o.vend||0)+1;SCN.drops.push({x:q[0],y:q[1]-46,v,t:0});if(!LEVE)burst(q[0],q[1]-70,'Vendido!','#4aa24a')}}
function maqInfo(o){const M=MAQ[o.t],b=maqFonte(o);return`${DEF[o.t].n}: vende ${M.q}, 1 a cada ${M.t} s. ${b?`Próxima venda: ${REC[b.dish].n}`:`Sem estoque: deixe mais de ${MAQ_RESERVA} porções na bancada`}`}
function maqLoja(){const n=temMaq(),L=limMaq(),px=MAQ_LIM[L];
 return`<div class="grupo pas"><b>💰 Vendem sozinhos</b><small>${L?`Você usa ${n} de ${L}`:'Liberam no nível '+MAQ_LIM[0]}${px?` · mais um no nível ${px}`:''}</small></div><p class="note">Pegam porções das suas bancadas e vendem por um preço maior. Cada um vende um tipo de prato e sempre deixa ${MAQ_RESERVA} porções para os clientes.</p>`}

// quem passou do limite: sai do café e o valor pago volta inteiro
function corrigirMaquinas(){
 const L=limMaq(),pago=o=>(o.t==='vitrine'&&!o.novo?260:DEF[o.t].p)+(o.sp||0);let fica=0,n=0,v=0;
 S.objs=S.objs.filter(o=>{if(!ehMaq(o.t))return true;if(o.pend)return false;if(++fica<=L)return true;n++;v+=pago(o);return false});
 S.inventory=(S.inventory||[]).filter(o=>{if(!o||!ehMaq(o.t))return true;if(++fica<=L)return true;n++;v+=pago(o);return false});
 if(!n)return;S.coins+=v;const a=S.maqBack||{n:0,v:0};S.maqBack={n:a.n+n,v:a.v+v};save()}
function avisarMaquinas(){const a=S.maqBack;if(!a||!window.cvModal)return;
 cvModal('⚖️','Ajuste de equilíbrio',`Os balcões que vendem sozinhos agora têm limite por nível, para o jogo ficar justo para todos. No nível ${S.lv} cabem <b>${limMaq()}</b>.<br><br>Retiramos <b>${a.n}</b> do seu café e devolvemos <b>🪙 ${fmtN(a.v)} moedas</b>, o valor inteiro que você pagou.${MAQ_LIM[limMaq()]?`<br><br>O próximo libera no nível ${MAQ_LIM[limMaq()]}.`:''}`,'Entendi',()=>{delete S.maqBack;save()})}

// ---------- desenho ----------
function drawMaquina(o,c){const{x,y,t}=o,rv=o.r===1,faces=b=>rv?[b.C,b.B,b.D,b.C]:[b.D,b.C,b.C,b.B];
 const amostra=(k,L,l)=>l.forEach(([d,f,h,s])=>dish(d,L*f,h,s||.5)),vidro=(L,x0,y0,w,h)=>{ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.moveTo(x0+w*.12,y0+1);ctx.lineTo(x0+w*.3,y0+1);ctx.lineTo(x0+w*.16,y0+h-1);ctx.lineTo(x0+w*.04,y0+h-1);ctx.fill()};
 if(t==='vsalgado'){// estufa quente com luz âmbar
  const b=box(x+.08,y+.12,x+.92,y+.88,0,17,'#e9b44c','#d8504f','#a93436'),[A,Bq,K,K2]=faces(b);onFace(A,Bq,L=>{for(let i=0;i<5;i++)if(i%2)rr(L*i/5,-16.4,L/5,16,0,'#fffaf3',0);rr(L*.22,-12.6,L*.56,8,2.4,'#6b2a1c',1);ctx.fillStyle='#ffd75e';ctx.font='800 5.4px "Baloo 2",sans-serif';ctx.textAlign='center';ctx.fillText('QUENTINHO',L*.5,-6.8,L*.5)});
  const g=box(x+.11,y+.15,x+.89,y+.85,17,19,'#c98a4b','rgba(255,214,140,.9)','rgba(240,180,100,.9)'),[A2,B2]=faces(g);onFace(A2,B2,L=>{line([[1,-26],[L-1,-26]],'#8a4f22',1.6);amostra(0,L,[['coxinha',.22,-18.6],['pastel',.52,-18.6],['pizza',.82,-18.4],['paodequeijo',.3,-28],['lasanha',.7,-28]]);vidro(L,0,-36,L,18)});
  const tp=up(c,37);steam(tp[0],tp[1],.7,x);for(const f of [-9,9]){E(tp[0]+f,tp[1]+(rv?-f:f)*.0,3,1.6,'#ffe58a',.9)}}
 else if(t==='vbebida'){// geladeira de bebidas com porta de vidro e letreiro
  const b=box(x+.14,y+.14,x+.86,y+.86,0,50,'#cfe9f6','#3f8fc4','#2c6a99'),[A,Bq,K,K2]=faces(b);onFace(A,Bq,L=>{rr(1.6,-48.6,L-3.2,9,2.4,'#fffaf3',1);heart(L*.2,-43.6,.36,'#ef7f9a');ctx.fillStyle='#2c6a99';ctx.font='800 6px "Baloo 2",sans-serif';ctx.textAlign='center';ctx.fillText('GELADO',L*.58,-41.8,L*.6);
   rr(2.4,-37.6,L-4.8,31,2.6,vgrad(-37,-6,['#f2fcff','#bfe6fa','#8cc4e4']),1.1);[-27.4,-17,-7].forEach(h=>line([[3.4,h],[L-3.4,h]],'#fff',1.4));amostra(0,L,[['suco',.27,-29,.36],['milkshake',.53,-29,.36],['suco',.78,-29,.36],['milkshake',.27,-18.6,.36],['suco',.53,-18.6,.36],['cappuccino',.78,-18.6,.38],['cafe',.27,-8.4,.38],['choco',.53,-8.4,.38],['cappuccino',.78,-8.4,.38]]);vidro(L,2.4,-37.6,L-4.8,31);line([[L-4.6,-26],[L-4.6,-15]],O,2.8);line([[L-4.6,-26],[L-4.6,-15]],'#e9ecef',1.5)});
  onFace(K,K2,L=>{rr(L*.16,-44,L*.68,34,3,'rgba(255,255,255,.12)',0);star(L*.5,-28,6,'rgba(255,255,255,.8)')})}
 else if(t==='vsorvete'){// carrinho de sorvete com toldo
  [[.24,.3],[.76,.7]].forEach(([a,e])=>{const p=iso(x+(rv?e:a),y+(rv?a:e));E(p[0],p[1]-4,5.4,5.4,'#4a4a55',1.3);E(p[0],p[1]-4,2,2,'#e9ecef',.8)});
  const b=box(x+.12,y+.16,x+.88,y+.84,5,17,'#fffaf3','#f7a9c4','#d97f9f'),[A,Bq]=faces(b);onFace(A,Bq,L=>{for(let i=0;i<4;i++)E(L*(i+.5)/4,-20.6,L/8,3,'#fffaf3',.8);ctx.save();ctx.translate(L*.5,-6.4);dish('sorvete',0,0,.52);ctx.restore()});
  const tc=up(c,22);[['#fff3dc',-10,-1],['#ff9cbd',0,2],['#8a5236',10,-1],['#b8dba4',0,-5]].forEach(([k,a,e])=>{E(tc[0]+a,tc[1]+e,5.6,2.8,'#c4cdd6',1);bolaP(tc[0]+a,tc[1]+e-2,4,3.2,k,.9)});
  line([[tc[0],tc[1]-4],[tc[0],tc[1]-32]],O,3.6);line([[tc[0],tc[1]-4],[tc[0],tc[1]-32]],'#fffaf3',2);const ty=tc[1]-30;for(let i=0;i<6;i++){const a=Math.PI-i/6*Math.PI,b2=Math.PI-(i+1)/6*Math.PI,X=q=>tc[0]+Math.cos(q)*25,Y=q=>ty+Math.sin(q)*7;formaP(k=>{k.moveTo(tc[0],ty-16);k.quadraticCurveTo(X(a)*.6+tc[0]*.4,ty-13,X(a),Y(a));k.quadraticCurveTo((X(a)+X(b2))/2,Y((a+b2)/2)+4,X(b2),Y(b2));k.quadraticCurveTo(X(b2)*.6+tc[0]*.4,ty-13,tc[0],ty-16)},i%2?'#fffaf3':'#ef7f9a',1.1)}bolaP(tc[0],ty-18,2.6,2.6,'#ffd75e',.9)}
 else{// totem expresso dourado: vende qualquer prato
  const b=box(x+.14,y+.16,x+.86,y+.84,0,52,'#ffe9a8','#5a3a78','#3f2858'),[A,Bq,K,K2]=faces(b),l=b;friso(l,52,5,3);const pr=S.objs.includes(o)&&o.ult||'bolo';onFace(A,Bq,L=>{rr(3,-48.6,L-6,22,2.6,'#141826',1.1);ctx.fillStyle='rgba(255,122,208,.25)';ctx.fillRect(4,-47.6,L-8,20);dish(pr,L*.5,-31,.86);for(let i=0;i<3;i++){const u=(T*.8+i/3)%1;star(6+u*(L-12),-45+i*4,2.4*Math.sin(u*Math.PI),'#ffd75e')}
   rr(4,-23.6,L-8,5.4,1.6,'#ffd75e',.9);ctx.fillStyle='#4a2a10';ctx.font='800 4.6px "Baloo 2",sans-serif';ctx.textAlign='center';ctx.fillText('EXPRESSO',L*.5,-19.4,L-10);rr(4,-15.6,L-8,9,2,'#2a1a3a',1);E(L*.76,-20.8+.0,0,0,null,0)});
  onFace(K,K2,L=>{star(L*.5,-30,8,'#ffd75e');line([[L*.2,-14],[L*.8,-14]],'rgba(255,215,94,.6)',1.2)});const p=up(c,58+Math.sin(T*3)*.8);star(p[0],p[1]-4,8,'#ffd75e')}
 maqLuz(o,c)}
// luzinha: verde vendendo, amarela esperando estoque
function maqLuz(o,c){if(!S||!S.objs.includes(o)||typeof VISITA!=='undefined'&&VISITA)return;const h=(DEF[o.t].h||40)+8,p=up(c,h),M=MAQ[o.t],k=Math.min(1,(o.vt||0)/M.t);E(p[0]+18,p[1]+6,6.2,6.2,'#fffaf3',1.2);ctx.beginPath();ctx.moveTo(p[0]+18,p[1]+6);ctx.arc(p[0]+18,p[1]+6,4.8,-Math.PI/2,-Math.PI/2+k*Math.PI*2);ctx.closePath();ctx.fillStyle=o.seca?'#ffb703':'#5aa847';ctx.fill()}
addEventListener('load',()=>{try{const en={'💰 Vendem sozinhos':'💰 Sell by themselves','📥 Recebem os pratos':'📥 Hold the dishes','Ajuste de equilíbrio':'Balance update'};for(const k in en)TRX.ex.set(k,en[k])}catch(e){}});
