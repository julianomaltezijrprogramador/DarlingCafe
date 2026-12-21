function drawLimo(){const y=limoY();if(y==null)return;const x0=LIMX(),x1=x0+.95,y0=y,y1=y+LIML,fade=y<-3?Math.max(0,1-(-3-y)/5):1;ctx.save();ctx.globalAlpha=fade;
 if(FAME.lim.st==='park'){const dd=DY()-1;P([iso(F+.05,.7+dd),iso(x0+.05,.7+dd),iso(x0+.05,1.3+dd),iso(F+.05,1.3+dd)],'#c1121f',1);P([iso(F+.05,.78+dd),iso(x0,.78+dd),iso(x0,1.22+dd),iso(F+.05,1.22+dd)],'#e63946',0);line([iso(F+.05,.78+dd),iso(x0,.78+dd)],'#ffd23f',1);line([iso(F+.05,1.22+dd),iso(x0,1.22+dd)],'#ffd23f',1)}
 P([iso(x0-.05,y0+.1),iso(x1+.15,y0+.1),iso(x1+.15,y1+.2),iso(x0-.05,y1+.2)],'rgba(0,0,0,.25)',0);
 const wh=(yy)=>{const p=iso(x1,yy);E(p[0],p[1]-4,5.5,6,'#111',1.2);E(p[0],p[1]-4,2.6,2.8,'#c9ccd2',0)};
 box(x0+.04,y0,x1-.04,y1,4,11,'#2c2c36','#16161c','#202029');wh(y0+.5);wh(y1-.5);
 line([up(iso(x1-.04,y0+.04),9),up(iso(x1-.04,y1-.04),9)],'#e3e6ea',1.6);line([up(iso(x0+.04,y1-.04),9),up(iso(x1-.04,y1-.04),9)],'#e3e6ea',1.6);
 box(x0+.12,y0+.3,x1-.14,y1-.55,15,9,'#33333f','#111118','#18181f');
 for(let k=0;k<4;k++){const a=y0+.42+k*.5,b=a+.4;P([up(iso(x1-.14,a),17),up(iso(x1-.14,b),17),up(iso(x1-.14,b),22.5),up(iso(x1-.14,a),22.5)],'#4f6d8f',.8);line([up(iso(x1-.14,a+.06),21.5),up(iso(x1-.14,a+.2),18)],'rgba(255,255,255,.45)',1)}
 P([up(iso(x0+.2,y1-.55),17),up(iso(x1-.2,y1-.55),17),up(iso(x1-.2,y1-.55),22.5),up(iso(x0+.2,y1-.55),22.5)],'#4f6d8f',.8);
 const hl=iso(x0+.25,y1),hr=iso(x1-.25,y1);E(hl[0],hl[1]-10,2.6,1.8,'#fff7c2',.8);E(hr[0],hr[1]-10,2.6,1.8,'#fff7c2',.8);
 const fl=up(iso(x0+.5,y1),15.5);star(fl[0],fl[1]-1,2.2,'#e3e6ea');
 ctx.restore()}
