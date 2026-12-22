// Progressão local. Os centésimos de moeda e XP sobrevivem à troca de cenário.
const etapasCafe=[
 [1,'Simples','#8f5a33','#b8794a','Placa de madeira'],
 [5,'Aconchegante','#94453b','#ffd496','Jardineiras floridas e placa de cobre'],
 [10,'Popular','#126059','#ffe4a1','Toldos listrados e entrada verde'],
 [20,'Sofisticada','#303f66','#ffcf76','Luzes douradas e lanternas'],
 [30,'De luxo','#622d59','#ffdb82','Cristais e moldura de ouro'],
 [50,'Lendária','#174356','#ffd059','Coroa e estrelas em movimento']
];
const vantagensCafe={campo:'+5% de XP',floresta:'+10% nas gorjetas',praia:'+20% em suco e milkshake',neve:'+20% em café, cappuccino e chocolate quente',cidade:'+15% em novos pedidos de delivery'};
const pratosQuentes=['cafe','cappuccino','choco'],pratosFrios=['suco','milkshake'];
function classeCafe(){return etapasCafe.filter(e=>S.lv>=e[0]).length-1}
function vantagemEquipe(k,l=S.staff?.[k]||0){
 if(!l)return 0;
 return ({ck:4,ba:9,ge:14,en:9}[k]||0)+Math.min(l,25)
}
function creditarExtra(id,centesimos){
 S.centavos??={};const t=(S.centavos[id]||0)+Math.round(centesimos);
 S.centavos[id]=t%100;return Math.floor(t/100)
}
function extraSala(e,gorjeta,mult){
 let valor=S.env==='floresta'?gorjeta*10:0;
 for(const r of [e.want,e.want2]){
  if(!r)continue;
  const bonus=(S.env==='praia'&&pratosFrios.includes(r))||(S.env==='neve'&&pratosQuentes.includes(r))?20:0;
  valor+=REC[r].p*mult*(bonus+(['cafe','cappuccino'].includes(r)?vantagemEquipe('ba'):0))
 }
 return creditarExtra('sala',valor)
}
function equipeInfo(k,l){
 const p=vantagemEquipe(k,l);
 if(k==='ck')return 'Automatiza '+Math.round(STAFF.ck.pct[l-1]*100)+'% das tentativas e reduz o preparo em '+p+'%';
 if(k==='wt')return 'Atende '+Math.round(STAFF.wt.pct[l-1]*100)+'% dos clientes e anda '+Math.round((STAFF.wt.sp[l-1]-1)*100)+'% mais rápido';
 return {ba:'Café e cappuccino valem mais '+p+'% no salão',ge:'Aumenta a renda offline em '+p+'%',en:'Reduz o tempo de novas viagens em '+p+'%'}[k]
}
function painelFachada(){
 const i=classeCafe(),e=etapasCafe[i],prox=etapasCafe[i+1];
 return '<h4>Fachada do café</h4><div class="row fach" data-k="fachada"><span class="e">🏡</span><div><div class="t">'+e[1]+'</div><div class="s">'+e[4]+'. Muda sozinha quando você sobe de nível.</div><details><summary>'+(prox?'Próxima fachada no nível '+prox[0]:'Todas as fachadas liberadas')+'</summary>'+etapasCafe.map(([l,n,a,b,d])=>'<div class="'+(S.lv>=l?'ok':'')+'">'+(S.lv>=l?'✓ ':'')+'Nível '+l+' · '+n+': '+d+'</div>').join('')+'</details></div></div>'
}
const raridadesCafe=['Comum','Incomum','Raro','Épico','Lendário','Mítico'];
const coresColecao=['#5c6572','#2a7355','#2a63a1','#834898','#955412','#b6335b'];
let filtroAlbum='todos';
function lembrarItens(){
 S.album??={};
 for(const o of S.objs)if(!o.pend)S.album[o.t]=1;
 for(const k of S.decGot||[])S.album[k]=1
}
function raridadeItem(k,d){
 if(d.ev||['noel','disco','caipira'].includes(k))return 5;
 if(['fonte','arvoreluz','dragao','princesa','mesa9','fogao3'].includes(k))return 4;
 if(d.bau||['fada','raposa','marinheiro'].includes(k)||d.lv>=15)return 3;
 return d.lv>=8?2:d.lv>=3?1:0
}
function itensCafe(){
 lembrarItens();let a=[];
 for(const [k,d] of Object.entries(DEF)){
  if(d.k==='cadeira'||d.pet)continue;
  a.push({k,n:d.n,g:!!S.album[k],r:raridadeItem(k,d),how:d.bau?'Nos moedores':d.ev?'Evento de Natal':'Loja · Nv. '+(d.lv||1),icon:()=>img('o'+k)})
 }
 for(const k in PETS)a.push({k:'pet'+k,n:PETS[k].n,g:petTem(k),r:raridadeItem(k==='dragao'?'':k,PETS[k]),how:'Loja · Pets · Nv. '+PETS[k].lv,icon:()=>'<img src="'+petIcone(k)+'" alt="">'});
 for(const [k,d] of Object.entries(OUTF)){
  if(d.lv===99)continue;
  const ex=[...EX_C,...EX_R].some(e=>e[0]==='out'&&e[1]===k);
  a.push({k,n:d.n,g:S.ownO.includes(k)||S.av.out===k,r:raridadeItem(k,d),how:ex?'Nos moedores':k==='noel'?'Natal':'Visual · Nv. '+(d.lv||1),icon:()=>exImg(['out',k])})
 }
 for(const [k,d] of Object.entries(ENVS))a.push({k,n:d.n,g:k==='campo'||(S.ownEnv||[]).includes(k)||S.env===k,r:raridadeItem(k,d),how:'Ambiente · Nv. '+d.lv,icon:()=>d.i})
 for(const e of [...EX_R,...EX_C].filter(e=>e[0]==='wall'))a.push({k:exKey(e),n:exName(e),g:exOwn(e),r:EX_R.includes(e)?4:3,how:'Nos moedores',icon:()=>exImg(e)});
 return a
}
function albumCafe(){
 const a=itensCafe(),n=a.filter(i=>i.g).length;
 const abas=[['todos','Todos'],['faltam','Faltam'],...raridadesCafe.map((r,i)=>[String(i),r])];
 const lista=a.filter(x=>filtroAlbum==='todos'||(filtroAlbum==='faltam'?!x.g:String(x.r)===filtroAlbum)).sort((a,b)=>b.r-a.r);
 return '<section class="casa"><small>ÁLBUM DO CAFÉ</small><strong>'+n+' de '+a.length+' descobertos</strong><progress value="'+n+'" max="'+a.length+'"></progress><div>Móveis, pets, roupas, ambientes e paredes de moedores. As cadeiras acompanham as mesas.</div></section><div class="chips">'+abas.map(([k,r])=>'<button class="'+(k===filtroAlbum?'on':'')+'" data-album="'+k+'">'+r+'</button>').join('')+'</div><div class="figurinhas">'+(lista.map(x=>'<article style="--rar:'+coresColecao[x.r]+'" class="'+(x.g?'tenho':'falta')+'"><small>'+raridadesCafe[x.r]+'</small><div>'+x.icon()+'</div><b>'+x.n+'</b><span class="album-owned">'+(x.g?'✓ Descoberto':'🔒 Não descoberto')+'</span><span class="album-source">Como conseguir: '+x.how+'</span></article>').join('')||'Nenhum item pendente.')+'</div>'
}
function postoCafe(px,py){
 let pos={x:px,y:py},min=Infinity;
 for(let x=B();x<F;x++)for(let y=B();y<F;y++){
  const d=(px-x)**2+(py-y)**2;
  if(d>=min||!walkable(x,y)||(x===2&&y===1)||ents.some(e=>Math.round(e.x)===x&&Math.round(e.y)===y))continue;
  pos={x,y};min=d
 }
 return pos
}

// estrelas do café: aparece ao tocar na placa com o nome e no fim do perfil
function painelEstrelas(cheio){
 const st=STARS,min=Math.max(1,Math.round((S.critIn==null?240:S.critIn)/60));
 return '<div class="estr"><div class="estS">'+[1,2,3,4,5].map(i=>'<span class="'+(i<=st?'on':'')+'">★</span>').join('')+'</div><b>'+(st>=5?'Seu café tem todas as estrelas!':st?st+(st>1?' de 5 estrelas':' de 5 estrelas'):'Seu café ainda não tem estrelas')+'</b><div class="estG"><div><b>+'+st*10+'%</b><span>de gorjeta</span></div><div><b>+'+st*6+'%</b><span>de clientes</span></div><div><b>+'+st*3+'</b><span>de renda por minuto</span></div></div></div>'+
 '<div class="row"><div style="font-size:30px;text-align:center">🧐</div><div><div class="t">Próximo crítico em cerca de '+min+' min</div><div class="s">Nota necessária: '+critNeed()+' de 100</div><button class="btn b2" data-rev style="margin-top:7px">Última avaliação</button></div><span></span></div>'+
 (cheio?'<p class="note">As estrelas vêm do crítico gastronômico, que visita o café a cada 8 a 12 minutos de jogo. Ele avalia rapidez, prato, ambiente e satisfação, e fica mais exigente a cada visita. Mais estrelas também atraem mais famosos.</p>':'')
}
