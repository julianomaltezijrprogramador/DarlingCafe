const SKINS=['#fbe0cc','#f3c6a0','#d9a172','#a86f48','#6f4630'];
const HAIRC=['#2b1d16','#6b3e26','#b5763a','#f1c75b','#d9542b','#ff8fc0','#8e6bd1','#9aa0a6'];
const HSTY={curto:'Curto',longo:'Longo',coque:'Coque',rabo:'Rabo de cavalo',cacheado:'Cacheado',espetado:'Espetado',ondulado:'Ondulado',chanel:'Chanel',maria:'Maria-chiquinha',trancas:'Tranças',black:'Black power',topete:'Topete'};
const OUTF={
 avental:{n:'Avental clássico',p:0,lv:1,top:'#fff0cf',bot:'#663845',ap:'#207569'},
 barista:{n:'Barista',p:0,lv:1,top:'#2b2b33',bot:'#4a5568',ap:'#bd633b',hat:'gorro'},
 camiseta:{n:'Camiseta do café',p:0,lv:1,top:'#e63946',bot:'#3d5a80'},
 caipira:{n:'Caipira de arraiá',p:250,lv:1,top:'#e63946',bot:'#3d5a80',hat:'palha'},
 chef:{n:'Chef de cozinha',p:350,lv:2,top:'#fbfbf8',bot:'#2b2b33',hat:'chef'},
 gatinho:{n:'Cosplay de gatinho',p:450,lv:2,top:'#ffafcc',bot:'#fbfbf8',ears:'gato',tail:'gato'},
 retro:{n:'Garçonete retrô',p:550,lv:3,top:'#ff8fc0',bot:'#ff8fc0',ap:'#fbfbf8',hat:'tiara'},
 coelho:{n:'Cosplay de coelhinho',p:650,lv:3,top:'#fbfbf8',bot:'#ffd1e0',ears:'coelho',tail:'pompom'},
 urso:{n:'Cosplay de ursinho',p:750,lv:4,top:'#a0673f',bot:'#a0673f',ears:'urso',tail:'pompom'},
 gala:{n:'Traje de gala',p:1000,lv:5,top:'#7b2cbf',bot:'#7b2cbf'},
 fada:{n:'Fadinha das flores',p:0,lv:1,bau:1,top:'#cdb4f0',bot:'#ffd1e0',hat:'flor',wings:1},
 raposa:{n:'Cosplay de raposinha',p:0,lv:1,bau:1,top:'#f4a261',bot:'#fbfbf8',ears:'raposa',tail:'raposa'},
 marinheiro:{n:'Marinheiro',p:0,lv:1,bau:1,top:'#fbfbf8',bot:'#1d3557',hat:'marujo',collar:1},
 princesa:{n:'Realeza do café',p:0,lv:1,bau:1,rare:1,top:'#ffafcc',bot:'#ff8fc0',hat:'coroa'},
 dragao:{n:'Cosplay de dragãozinho',p:0,lv:1,bau:1,rare:1,top:'#52b788',bot:'#52b788',ears:'chifre',tail:'dragao',wings:'dragao'},
 noel:{n:'Mamãe/Papai Noel',p:600,lv:1,top:'#d62828',bot:'#d62828',hat:'noel',trim:1},
 disco:{n:'Estrela do disco',p:800,lv:4,top:'#ffd23f',bot:'#7b2cbf',hat:'oculosdisco',glitter:1},
 casual:{n:'',p:0,lv:99},garcom:{n:'',p:0,lv:99,top:'#fbfbf8',bot:'#2b2b33',ap:'#fbfbf8'}};
const PLAYER_OUT=Object.keys(OUTF).filter(k=>OUTF[k].lv<99);
