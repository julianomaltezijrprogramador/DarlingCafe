// Mesa só para eles: crítico, famoso e milionário não dividem mesa com ninguém
const ehVip=e=>!!e&&e.k==='c'&&(e.ty==='critico'||e.ty==='famoso'||!!e.rico);
const naMesa=t=>ents.filter(e=>e.k==='c'&&e.st!=='out'&&e.chair&&tableOf(e.chair)===t);
function cadeirasDe(e,livres){
 for(const c of ents)if(c.reserva&&(c.qi==null||c.st==='out'||!S.objs.includes(c.reserva)))c.reserva=null;
 const outra=t=>ents.some(c=>c!==e&&c.reserva===t);
 if(!ehVip(e))return livres.filter(o=>{const t=tableOf(o);return!outra(t)&&!naMesa(t).some(ehVip)});
 const vazias=livres.filter(o=>{const t=tableOf(o);return!outra(t)&&!naMesa(t).some(c=>c!==e)});
 if(vazias.length)return vazias;
 // nenhuma vazia: guarda a mesa que deve esvaziar primeiro, e ninguém novo senta nela
 if(!e.reserva){const ms=[...new Set(S.objs.filter(o=>isChair(o)&&!o.pend).map(tableOf).filter(t=>t&&!t.pend))].filter(t=>!outra(t)&&!naMesa(t).some(ehVip)).sort((a,b)=>naMesa(a).length-naMesa(b).length);
  if(ms[0]){e.reserva=ms[0];toast('🪑 Cliente especial esperando uma mesa só para ele')}}
 return[]}
// plaquinha de reservado em cima da mesa
function drawReservas(){if(edit)return;const M=new Map();
 for(const e of ents){if(!ehVip(e)||e.st==='out')continue;const t=e.reserva||(e.chair&&e.st!=='eat'&&tableOf(e.chair));if(t)M.set(t,e)}
 for(const [t,e] of M){const p=iso(t.x+.5,t.y+.5),y=p[1]-(DEF[t.t].h||30)-4;rr(p[0]-23,y-8,46,14,4,e.rico?'#9ad0ec':e.ty==='famoso'?'#ffd23f':'#e8c9f0',1.4);ctx.fillStyle='#4a3320';ctx.font='800 7.5px "Baloo 2",sans-serif';ctx.textAlign='center';ctx.fillText(tr('RESERVADO'),p[0],y+1.8)}}
