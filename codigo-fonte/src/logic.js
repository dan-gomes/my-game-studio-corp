const G=(()=>{
const K=['g','j','h','s'],KN={g:'gráficos',j:'jogabilidade',h:'história',s:'som'};
const GE={
 acao:{n:'Ação',i:[3,5,0,2]},aventura:{n:'Aventura',i:[2,2,5,1]},esporte:{n:'Esporte',i:[3,6,0,1]},puzzle:{n:'Quebra-cabeça',i:[2,6,0,2]},
 corrida:{n:'Corrida',i:[4,4,0,2],u:['prog',2]},rpg:{n:'RPG',i:[2,3,4,1],u:['rote',4]},simulacao:{n:'Simulação',i:[2,6,1,1],u:['prog',4]},terror:{n:'Terror',i:[3,1,3,3],u:['rote',2]},
 luta:{n:'Luta',i:[4,5,0,1],u:['arte',3]},ritmo:{n:'Ritmo',i:[2,3,0,5],u:['som',3]},estrategia:{n:'Estratégia',i:[1,6,2,1],u:['dir',1]},cartas:{n:'Cartas',i:[4,5,1,0],u:['prod',1]}};
// carreiras: b = quanto cada nível soma em cada área; q = o que a pessoa precisa ter antes; k = peso no custo do treino
const CR={prog:{n:'Programação',k:1,b:{j:.09},d:'+9% de jogabilidade por nível'},rote:{n:'Roteiro',k:1,b:{h:.09},d:'+9% de história por nível'},arte:{n:'Arte',k:1,b:{g:.09},d:'+9% de gráficos por nível'},som:{n:'Som',k:1,b:{s:.09},d:'+9% de som por nível'},
 dir:{n:'Direção',k:1.6,b:{g:.05,j:.05,h:.05,s:.05},q:{prog:3,rote:3},d:'+5% em tudo por nível'},prod:{n:'Produção',k:1.6,b:{g:.03,j:.03,h:.03,s:.03},q:{arte:3,som:3},d:'Jogos 4% mais baratos e mais expectativa por nível'},eng:{n:'Engenharia',k:2.2,b:{g:.06,j:.06},q:{dir:3,prod:3},d:'Permite criar o seu console'}};
// misturas com nome próprio, sempre na ordem dos gêneros
const HY={'acao+aventura':'Ação e aventura','acao+puzzle':'Quebra-cabeça de ação','acao+corrida':'Combate sobre rodas','acao+rpg':'RPG de ação','acao+terror':'Sobrevivência','acao+luta':'Briga de rua','acao+ritmo':'Pancadaria musical','acao+estrategia':'Tática em tempo real',
 'aventura+puzzle':'Aponte e clique','aventura+rpg':'Jornada épica','aventura+simulacao':'Vida virtual','aventura+terror':'Casa assombrada','esporte+rpg':'Carreira de craque','esporte+simulacao':'Técnico do time','esporte+luta':'Vale-tudo','esporte+cartas':'Álbum de figurinhas',
 'puzzle+rpg':'Masmorra de peças','puzzle+terror':'Sala sem saída','puzzle+ritmo':'Blocos no compasso','corrida+simulacao':'Simulador de direção','corrida+ritmo':'Trio elétrico','rpg+simulacao':'Vida no interior','rpg+luta':'Torneio de lendas','rpg+estrategia':'RPG tático','rpg+cartas':'Baralho de heróis',
 'simulacao+terror':'Plantão da noite','simulacao+ritmo':'Banda de garagem','simulacao+estrategia':'Construtor de cidades','terror+cartas':'Baralho maldito','estrategia+cartas':'Duelo de baralho'};
const CH=[{n:'16 bits',a:1990,c:12e5},{n:'32 bits',a:1995,c:3e6},{n:'64 bits',a:2001,c:8e6},{n:'Alta definição',a:2007,c:2e7}],MD=[{n:'Cartucho',a:1986,c:4e5},{n:'CD',a:1994,c:8e5},{n:'DVD',a:2001,c:2e6},{n:'Só download',a:2009,c:3e6}],FM=[{n:'De mesa',c:8e5,m:1,y:7},{n:'Portátil',c:5e5,m:.75,y:8}];
const GK=Object.keys(GE),hk=(a,b)=>GK.indexOf(a)<GK.indexOf(b)?a+'+'+b:b+'+'+a,gn=(a,b,t)=>!b?(t&&ES[t+'|'+a]?ES[t+'|'+a].n:GE[a].n):t==='onibus'&&hk(a,b)==='corrida+simulacao'?'Simulador de ônibus':HY[hk(a,b)]||`${GE[a].n} com ${low(b)}`,low=(a,b,t)=>{const n=gn(a,b,t);return n.startsWith('RPG')?n:n[0].toLowerCase()+n.slice(1)};
const ideal=(a,b)=>{const x=GE[a].i;if(!b)return x;const v=x.map((q,i)=>q*.6+GE[b].i[i]*.4),o=v.map(Math.floor);let l=10-o.reduce((p,q)=>p+q,0);v.map((q,i)=>[q-o[i],i]).sort((p,q)=>q[0]-p[0]).forEach(e=>{if(l-->0)o[e[1]]++});return o};
// afinidade do tema com cada gênero, na ordem de GK: 0 estranho, 1 funciona, 2 combina muito
const TH={
 varzea:{n:'Futebol de várzea',f:'102001200022',t:['Craque da Várzea','Domingo de Pelada','Bola Murcha']},
 folclore:{n:'Folclore',f:'120102021112',t:['Noite do Saci','Mata do Curupira','Boitatá']},
 caramelo:{n:'Vira-lata caramelo',f:'220111201001',t:['Caramelo','Dono da Rua','Latido Final']},
 espaco:{n:'Espaço',f:'210122121021',t:['Órbita Perdida','Foguete de Quintal','Estação Vazia']},
 boteco:{n:'Boteco',f:'012100202202',t:['Rei da Sinuca','Saideira','Mesa do Canto']},
 onibus:{n:'Ônibus lotado',f:'100220211020',t:['Último Ônibus','Catraca','Passa pro Fundo']},
 pipa:{n:'Pipa',f:'202110102010',t:['Céu de Pipa','Linha Solta','Rabiola'],c:10},
 dino:{n:'Dinossauros',f:'210111222012',t:['Vale dos Dinos','Fóssil Vivo','Rex na Rua'],c:12},
 escola:{n:'Escola',f:'121101221111',t:['Recreio','Prova Surpresa','Turma do Fundão'],c:14},
 junina:{n:'Festa junina',f:'112200200201',t:['Arraial','Correio Elegante','Pula Fogueira'],c:14},
 piratas:{n:'Piratas',f:'220112101022',t:['Baía dos Piratas','Mapa Rasgado','Maré Alta'],c:18},
 detetive:{n:'Detetive',f:'020201120012',t:['Caso Arquivado','Pista Falsa','Detetive de Bairro'],c:20},
 cangaco:{n:'Cangaço',f:'220012012121',t:['Sol do Sertão','Bando da Caatinga','Chapéu de Couro'],c:22},
 fazenda:{n:'Fazenda',f:'010201210021',t:['Roça Nova','Galo das Cinco','Colheita Boa'],c:24},
 carnaval:{n:'Carnaval',f:'111210200210',t:['Rainha da Bateria','Bloco na Rua','Quarta de Cinzas'],c:26},
 novela:{n:'Novela',f:'020101201101',t:['Capítulo Final','A Gêmea Má','Cenas do Próximo'],c:28}};
/*{{MERCADO_MUNDIAL}}*/
/*{{ACERVO}}*/
const SZ=[{n:'Pequeno',w:10,c:1500,e:.8,m:1,p:14,q:1,r:4},{n:'Médio',w:20,c:12000,e:1.75,m:1.5,p:26,q:2,r:10},{n:'Grande',w:34,c:80000,e:3.4,m:2.2,p:45,q:4,r:24}];
const TE=[['sprites','Sprites grandes','g',.25,18,1986],['fm','Trilha com sintetizador','s',.35,15,1986],['save','Salvar o progresso','h',.3,22,1987],['fases','Editor de fases','j',.25,26,1988],['camadas','Fundo em camadas','g',.25,40,1990],['voz','Vozes gravadas','h',.35,55,1993],['cd','Música em CD','s',.4,50,1994],['tri','Gráficos 3D','g',.45,85,1995],['ia','Inimigos espertos','j',.35,80,1997],['online','Modo online','j',.4,120,2000],['ramos','História com escolhas','h',.5,130,2003],['fisica','Física realista','j',.35,140,2004],['orq','Orquestra de verdade','s',.5,140,2005],['hd','Gráficos em HD','g',.5,190,2007],['mundo','Mundo aberto','j',.5,250,2010],['captura','Captura de movimento','h',.5,240,2011],['gerado','Mundos que se criam sozinhos','j',.5,270,2014],['luz','Luz realista','g',.55,300,2018],['espacial','Som em três dimensões','s',.5,260,2019],['vivo','Jogo que muda toda semana','j',.5,320,2020],['conversa','Personagens que conversam','h',.55,340,2023]].map(([id,n,k,m,c,y])=>({id,n,k,m,c,y}));
const OF=[{n:'Garagem dos seus pais',cap:2,m:900,c:0,s:1},{n:'Sala em cima da padaria',cap:4,m:4500,c:60000,s:5},{n:'Andar inteiro no centro',cap:7,m:24000,c:700000,s:22},{n:'Prédio com o seu nome',cap:10,m:95000,c:9e6,s:70}];
const MK=[{id:'cartaz',n:'Cartaz na locadora',c:400,h:10,a:1986,z:2005},{id:'revista',n:'Anúncio em revista',c:4000,h:24,a:1986,z:2011},{id:'feira',n:'Estande em feira de games',c:25000,h:42,a:1993,z:2099},{id:'tv',n:'Comercial de TV',c:160000,h:75,a:1996,z:2099},{id:'stream',n:'Enviar para streamers',c:15000,h:40,a:2011,z:2099}];
const GO=[['l1','Lance seu primeiro jogo',S=>S.games.length>0,8],['es1','Faça uma combinação especial, como Ação criminal',S=>S.esp.length>0,8],['rc1','Descubra uma receita entre design, jogabilidade, história e som',S=>S.rec.length>0,8],['en1','Dê uma entrevista',S=>S.nent>0,8],['n6','Receba nota 6 ou mais',S=>S.games.some(g=>g.score>=6),10],['tr','Treine alguém até o nível 2 da carreira',S=>S.staff.some(p=>Object.values(p.lv).some(v=>v>1)),8],['c1','Contrate alguém',S=>S.staff.length>1,12],['gm','Lance um jogo de tamanho médio',S=>S.games.some(g=>g.size>0),15],['mx','Misture dois gêneros em um jogo',S=>S.hyb.length>0,15],['v10','Venda 10 mil cópias de um jogo',S=>S.games.some(g=>g.units>=1e4),20],['of1','Saia da garagem',S=>S.office>0,25],['n8','Receba nota 8 ou mais',S=>S.games.some(g=>g.score>=8),30],['sq','Lance uma continuação com nota 8 ou mais',S=>S.games.some(g=>g.part>1&&g.score>=8),30],['df','Forme alguém em direção ou produção',S=>S.staff.some(p=>p.lv.dir||p.lv.prod),30],['f50','Junte 50 mil fãs',S=>S.fans>=5e4,40],['of2','Ocupe um andar inteiro',S=>S.office>1,50],['rf','Vire referência em um tema',S=>Object.values(S.tl).some(o=>o.l>=5),50],['n9','Receba nota 9 ou mais',S=>S.games.some(g=>g.score>=9),60],['tf','Ganhe um troféu na festa de fim de ano',S=>S.troph.some(t=>t.c!=='abacaxi'),30],['pt','Leve um jogo para outra plataforma',S=>S.games.some(g=>g.ports?.length),20],['bs','Compre um estúdio rival',S=>Object.values(S.rv).some(r=>r.owned),60],['of3','Tenha um prédio com o seu nome',S=>S.office>2,80],['con','Lance o seu próprio console',S=>S.cons.length>0,80],['v1m','Venda 1 milhão de cópias de um jogo',S=>S.games.some(g=>g.units>=1e6),90],['mes1','Ganhe o jogo do mês',S=>S.mes.length>0,12],['top1','Chegue ao primeiro lugar das paradas',S=>S.topo>0,20],['fe1','Suba ao pódio do Festival Primeiro Play',S=>S.troph.some(t=>t.c==='fest'),25],['co1','Vença a Copa dos Estúdios',S=>S.troph.some(t=>t.c==='copa'),40],['ap1','Complete um ano perfeito',S=>S.anos>0,30],['es10','Faça 10 combinações especiais',S=>S.esp.length>9,30],['rc10','Descubra 10 receitas de estilos',S=>S.rec.length>9,30],['hy10','Descubra 10 misturas de gêneros',S=>S.hyb.length>9,30],['op1','Lance uma expansão ou uma nova versão de um clássico',S=>S.games.some(g=>g.ops?.some(o=>o==='exp'||o==='rem')),25],['gl12','Lance jogos de 12 gêneros',S=>Object.keys(S.gl).length>11,50],['n95','Receba nota 9,5 ou mais',S=>S.games.some(g=>g.score>=9.5),80],['es30','Faça 30 combinações especiais',S=>S.esp.length>29,70],['rc25','Descubra 25 receitas de estilos',S=>S.rec.length>24,70],['gl20','Lance jogos de todos os 20 gêneros',S=>Object.keys(S.gl).length>19,90],['ap10','Complete 10 anos perfeitos',S=>S.anos>9,90]],OLDGO=['l1','n6','c1','gm','v10','of1','n8','f50','of2','n9','v1m'];
const FN=['Bia','Rafa','Dudu','Tainá','Jorge','Lívia','Caio','Naná','Wesley','Yumi','Tonho','Carol','Iara','Beto','Sueli','Davi','Mirela','Zeca','Kátia','Ruan','Jandira','Otávio','Lia','Moacir','Pilar','Edu','Rosana','Vitor','Cida','Heitor','Malu','Nando','Teca','Ubiratan','Zuleica','Gael'];
const R=Math.random,rnd=(a,b)=>a+R()*(b-a),pick=a=>a[Math.floor(R()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const year=S=>1986+Math.floor(S.week/48),yf=S=>1986+S.week/48,month=S=>Math.floor(S.week%48/4);
const MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const date=S=>`${MES[month(S)]} ${year(S)}`;
const base=(id,y)=>{const p=PL[id];if(!p)return 0;const z=p.z+(p.ex||0);if(y<p.a||y>=z)return 0;
 if(id==='pc')return (45+(y-1986)*42)*(y>=1992.8?1.3:1)*(y>=1998&&y<2009?1.3:1);
 const a=(y-p.a)/(Math.min(z,p.a+9)-p.a);if(p.fim)return p.p*(p.bo||1)*(a<.35?.3+a*2:y<p.fim?1:Math.max(.12,1-(y-p.fim)/(z-p.fim)));return p.p*(p.bo||1)*(a<.35?.3+a*2:a<.65||p.z>2050?1:Math.max(.2,1-(a-.65)*2.3))};
const plats=S=>Object.keys(PL).filter(k=>base(k,yf(S))>0);
const fit=(t,g,b)=>Math.min(+TH[t].f[GK.indexOf(g)],b?+TH[t].f[GK.indexOf(b)]:2);
const topL=(S,j,now)=>S.staff.reduce((a,p)=>Math.max(a,now&&p.job!==j?0:p.lv[j]||0),0);
const mult=(S,k)=>TE.reduce((a,t)=>a+(t.k===k&&S.techs.includes(t.id)?t.m:0),1);
const expct=S=>4.8*Math.exp(.0905*(yE(yf(S))-1986))*(M0(S).bar||1)*barI(S);
const look=()=>({sk:pick(['#f1c49c','#d99a68','#b06f42','#7d4a2b','#5e3620']),hc:pick(['#1d1412','#3b2314','#6b3d1c','#c98a34','#8c2f1f']),hs:Math.floor(R()*5),sh:pick(['#d23a20','#3457c9','#ffcb3d','#7a3fa0','#f5f0e6','#2f9e5b','#e87fa5'])});
const person=S=>{const y=yf(S)-1986,p={n:pick(FN.filter(n=>!S.staff.some(s=>s.n===n))),look:look()},top=pick(K);
 for(const k of K)p[k]=+cl(rnd(1.2,3.4)+Math.min(y,40)*.13+(k===top?rnd(1.6,2.8):0),1,10).toFixed(1);
 p.pay=Math.round((400+(p.g+p.j+p.h+p.s)*90)*(1+Math.min(y,40)*.16+Math.max(0,y-40)*.3)/50)*50;const j={g:'arte',j:'prog',h:'rote',s:'som'}[top];p.job=j;p.lv={[j]:cl(1+Math.floor(Math.min(y,34)/9+R()*1.6),1,4)};return semBarba(p)};
const NEW=()=>({rv:{},rg:[],hr:[],bo:{},ex:{},troph:[],wish:null,prom:null,port:null,off:[],...NOVO(),...NOVO8()});
const fresh=(name,mode='classico',M=null,mu={})=>{const S={v:14,vi:null,mode,marca:null,...NEW(),gl:{},tl:{},hyb:[],series:{},cons:[],build:null,done:[],id:Date.now().toString(36)+Math.floor(R()*1e6).toString(36),studio:name||'Pixel de Quintal',week:0,cash:12000,fans:0,rp:6,gas:100,office:0,staff:[{n:'Você',me:1,job:'prog',lv:{prog:1},g:3,j:3.6,h:3,s:2.4,pay:0,look:{sk:'#d99a68',hc:'#1d1412',hs:0,sh:'#d23a20'}}],themes:Object.keys(TH).filter(k=>!TH[k].c),genres:GK.filter(k=>!GE[k].u),techs:[],known:{},learn:{},dev:null,job:null,sales:[],games:[],log:[],pend:[],flags:{},held:0,trend:null,cands:null,over:0};
 if(M){for(const a of['gl','tl'])for(const[k,l]of Object.entries(M[a]||{})){const n=Math.max(1,Math.ceil(l/2));if(n>1)S[a][k]={l:n,x:XP[n-1]}}Object.assign(S.known,M.known);Object.assign(S.learn,M.learn);S.fx={...M.fx};S.legado=1}
 if(mode==='aperto')S.cash=3000;
 if(mode==='mono')S.themes=[pick(Object.keys(TH).filter(k=>!TH[k].liv))];
 if(mode==='noventa'){Object.assign(S,{week:48*9,cash:95000,office:1,rp:25,fans:1500});S.techs=TE.filter(t=>t.y<=1993).map(t=>t.id);S.staff[0].lv.prog=3;for(const k of K)S.staff[0][k]+=1.5;S.staff.push(person(S),person(S));unlock(S);S.pend=[]}
 news(S,mode==='noventa'?'Você abriu um estúdio em cima da padaria.':'Você abriu um estúdio na garagem dos seus pais.');S.off=Object.keys(PL).filter(k=>PL[k].z<=yf(S));sync(S);semear(S);novoAno(S);povoa(S);nasceMundo(S,mu?.s,{eco:mu?.eco,vis:mu?.vis,nr:mu?.nr,velho:mode==='noventa'});return S};
// consoles do jogador entram na lista de plataformas; saves antigos ganham os campos novos
function sync(S){for(const k of Object.keys(PL)){if(PL[k].own)delete PL[k];else{PL[k].bo=S?.bo?.[k]||1;PL[k].ex=S?.ex?.[k]||0}}for(const c of S?.cons||[])PL[c.id]={n:c.name,d:'seu console',a:c.a,z:c.z,p:c.p,l:0,f:c.f,own:1};return S}
function up(S){if(!S)return S;if(!(S.v>=2)){S.gl={};S.tl={};S.hyb=[];S.series={};S.cons=[];S.build=null;S.done=OLDGO.slice(0,S.goal||0);
  for(const g of S.games.slice().reverse()){xp(S.gl,g.genre,g.size,g.score);xp(S.tl,g.theme,g.size,g.score);if(g.score>=8)S.series[g.name]={part:1,last:g.wk,score:g.score,techs:S.techs.length,theme:g.theme,genre:g.genre}}
  for(const p of S.staff){const t=K.reduce((a,k)=>p[k]>p[a]?k:a,'j');p.job={g:'arte',j:'prog',h:'rote',s:'som'}[t];p.lv={[p.job]:cl(1+Math.floor((p[t]-3)/2),1,4)}}
  S.cands=null;S.v=2}
 if(S.v<3){for(const[k,v]of Object.entries(NEW()))if(S[k]===undefined)S[k]=v;S.mode='classico';S.off=Object.keys(PL).filter(k=>!PL[k].own&&PL[k].z<=yf(S));
  for(const g of S.games)g.cat=g.cat||{g:g.score,j:g.score,h:g.score,s:g.score};for(const[n,e]of Object.entries(S.series))e.fans=e.fans??Math.round(S.games.filter(g=>(g.root||g.name)===n).reduce((a,g)=>a+g.units,0)*.05);S.v=3}
 if(S.v<4){const t=k=>TROCA[k]||k;for(const g of S.games){g.plat=t(g.plat);if(g.ports)g.ports=g.ports.map(t)}if(S.dev)S.dev.plat=t(S.dev.plat);if(S.port)S.port.plat=t(S.port.plat);for(const g of [...S.rg,...S.hr])g.plat=t(g.plat);
  S.log=S.log.map(([w,x])=>[w,Object.entries(NOMES_ANTIGOS).sort((a,b)=>b[0].length-a[0].length).reduce((q,[a,b])=>q.replaceAll(a,b),x)]);S.bo={};S.ex={};S.off=Object.keys(PL).filter(k=>PL[k].z<=yf(S));sync(S);semear(S);S.v=4}
 if(S.v<5){for(const[k,v]of Object.entries(NOVO()))if(S[k]===undefined)S[k]=v;if(S.mode!=='mono')for(const k in TH)if(!TH[k].c&&!S.themes.includes(k))S.themes.push(k);for(const k of GK)if(!GE[k].u&&!S.genres.includes(k))S.genres.push(k);
  for(const g of S.games){const e=esp(g.theme,g.genre,g.genre2);if(e&&!S.esp.includes(e))S.esp.push(e)}novoAno(S);S.v=5}
 if(S.v<6){S.marca=S.marca||null;S.v=6}
 if(S.v<7){S.livros=S.livros||[];S.insp=S.insp||{};S.v=7}
 if(S.v<8){for(const[k,v]of Object.entries(NOVO8()))if(S[k]===undefined)S[k]=v;sync(S);povoa(S);S.pend.push({t:'novo3'});S.v=8}
 if(S.v<9){S.vi=null;if(!S.over)S.pend.push({t:'vnova'});S.v=9}
 if(S.v<10){if(S.vi&&!S.over)S.pend.push({t:'msg',h:'A sua vida ficou maior',d:'Agora acontece muito mais coisa, e o que você escolhe volta anos depois. Você também pode viver a sua infância: o cartão está em Vida, na aba História.'});S.v=10}
 if(S.v<11){if(S.vi&&!S.over)S.pend.push({t:'msg',h:'A vida ganhou outros caminhos',d:'Agora dá para morar em outro país, fazer faculdade, sair da linha e pagar por isso. E dá para vender o estúdio e viver de outra profissão. Está tudo em Vida, na aba Tempo, e no menu.'});S.v=11}
 if(S.v<12){const v=S.vi;if(v&&!v.fim){for(const p of v.pa)if(['conj','amor','ex'].includes(p.k))garP(S,p);v.nxa=S.week+Math.round(rnd(4,12));if(!S.over)S.pend.push({t:'vpref',nova:1})}S.v=12}
 if(S.v<13){if(S.week>96&&!S.over)S.pend.push({t:'v13'});S.v=13}
 if(S.v<14){if(!S.mu){nasceMundo(S,'',{velho:1});if(S.week>96&&!S.over)S.pend.push({t:'v14'})}S.v=14}
 rostos(S);return sync(S)}
/* nome de mulher nunca com barba, também para quem já estava no jogo */
const rostos=S=>{const f=p=>{if(p?.look?.hs===4&&NFE.includes(String(p.n).split(' ')[0]))p.look={...p.look,hs:p.n.length%3}};for(const l of[S.staff,S.cands,S.livres,S.cid?.mo,S.cid?.riv.map(r=>r.pf),S.es?.map(e=>e.dono),S.revs?.flatMap(r=>r.eq),S.esc?.pf,S.esc?.tu.flatMap(t=>t.al),S.esc?.fo?.al,S.esc?.ex,S.esc?.ex.map(x=>x.p),Object.values(S.neg||{}).map(n=>n.dir),Object.values(S.ong?.c||{}).map(o=>o.dir)])(l||[]).forEach(f)};
const XP=[0,3,7,13,21];
// todo janeiro: quem abre e quem fecha as portas
function portas(S,y){for(const r of RV){if(r.a===y&&S.week>4){const t=`Rival novo: ${r.n}. ${r.d}`;news(S,t);S.pend.push({t:'toast',a:'mun',i:1,d:t})}if(r.z===y&&!S.rv[r.id]?.owned){const t=`A ${r.n} fechou as portas depois de ${y-r.a} anos.`;news(S,t);S.pend.push({t:'toast',d:t});if(S.staff.length<OF[S.office].cap){S.cands=[0,1,2].map(()=>person(S));for(const p of S.cands)for(const k of K)p[k]=+cl(p[k]+.8,1,11).toFixed(1)}}}}
function xp(o,k,size,score){const e=o[k]=o[k]||{l:1,x:0};e.x+=1+size+(score>=7?1:0);if(e.l<5&&e.x>=XP[e.l]){e.l++;return e.l}return 0}
const lvOf=(o,k)=>o[k]?o[k].l:0;
/* carreiras */
const TC=[0,6,10,16,24],tc=p=>Math.round((TC[p.lv[p.job]]||0)*CR[p.job].k),can=(p,j)=>Object.entries(CR[j].q||{}).every(([a,n])=>(p.lv[a]||0)>=n),sw=j=>CR[j].q?12:5;
function train(S,p){const c=tc(p);if(!c||S.rp<c)return;S.rp-=c;p.lv[p.job]++;p.pay=Math.round(p.pay*1.08/50)*50;for(const k in CR[p.job].b)p[k]=+cl(p[k]+(CR[p.job].q?.25:.5),0,12).toFixed(2);unlock(S)}
function swap(S,p,j){const c=sw(j);if(!can(p,j)||S.rp<c)return;S.rp-=c;p.job=j;p.lv[j]=p.lv[j]||1;unlock(S)}
function unlock(S){for(const k of GK){const u=GE[k].u;if(u&&!S.genres.includes(k)&&!(GE[k].y>yf(S))&&topL(S,u[0])>=u[1]){S.genres.push(k);news(S,`A equipe aprendeu a fazer jogos de ${low(k)}.`);S.pend.push({t:'toast',d:`Gênero novo: ${low(k)}. Veio de ${CR[u[0]].n.toLowerCase()} nível ${u[1]}.`})}}}
/* continuações */
const seqs=S=>Object.entries(S.series).filter(([,e])=>!e.ended).map(([n,e])=>({n,...e,wait:Math.max(0,40-(S.week-e.last))}));
/* console próprio */
const parts=(S,l)=>l.map((x,i)=>({...x,i})).filter(x=>!x.a||x.a<=yf(S));
const conCost=C=>CH[C.chip].c+MD[C.media].c+FM[C.form].c;
const conQ=(S,C)=>{const a=parts(S,CH).length,b=parts(S,MD).length,e=S.staff.reduce((t,p)=>t+(p.job==='eng'?p.lv.eng:0),0),f=15000*Math.exp(.1*(yE(yf(S))-1990));return cl(.3*((C.chip+1)/a)**1.5+.12*(C.media+1)/b+.33*Math.min(1,e/6)+.25*Math.min(1,S.fans/f)+.03*nivelNeg(S,'fabrica'),0,1)};
const conNeed=S=>{const n=[];if(yf(S)<1990)n.push('esperar os chips de 1990');if(S.office<2)n.push('ocupar o andar inteiro no centro');if(!topL(S,'eng',1))n.push('ter alguém trabalhando em engenharia');if(S.cons.some(c=>c.z>yf(S)))n.push('esperar o console atual sair de linha');return n};
function conStart(S,C){S.cash-=conCost(C);S.build={...C,wk:0,tot:30}}
function conLaunch(S){const b=S.build,q=conQ(S,b),y=yf(S),ct={};for(const g of S.games)for(const k of [g.genre,g.genre2])if(k)ct[k]=(ct[k]||0)+1;
 const c={id:'meu'+(S.cons.length+1),name:b.name,a:y,z:y+FM[b.form].y,p:Math.round(500*Math.exp(.085*(Math.min(y,2026)-1990))*(.15+q*.95)*FM[b.form].m),f:Object.keys(ct).sort((a,z)=>ct[z]-ct[a]).slice(0,3),q:+(1+q*9).toFixed(1),units:0};
 S.cons.push(c);S.build=null;S.rp+=25;sync(S);news(S,`O estúdio lançou o próprio console: ${c.name}.`);S.pend.push({t:'msg',h:`${c.name} está nas lojas`,x:1,d:`A imprensa deu nota ${String(c.q).replace('.',',')} ao console. ${c.f.length?`O público dele gosta do que vocês mais fazem: ${c.f.map(k=>low(k)).join(', ')}. `:''}Jogos seus com nota 8 ou mais aumentam as vendas do aparelho.`})}
function news(S,t){S.log.unshift([S.week,t]);S.log.length=Math.min(S.log.length,90)}
const custoCapa=(S,W)=>(ART.find(a=>a[0]===W.capa?.a)||ART[0])[2]*sc(S);
const costOf=(S,W)=>custoCapa(S,W)+Math.round(SZ[W.size].c*caro(S,W.size)*(W.genre2?1.25:1)*(1-.04*topL(S,'prod',1))/100)*100+Math.round(lic(S,W.plat)*(S.flags.dolar>S.week?1.3:1)/100)*100;
function start(S,W){S.cash-=costOf(S,W);const e=W.ser&&S.series[W.ser],li=S.insp?.[W.theme]?14:0;if(li)delete S.insp[W.theme];S.dev={name:W.name,theme:W.theme,genre:W.genre,genre2:W.genre2||null,ser:W.ser||null,plat:W.plat,size:W.size,focus:[...W.focus],wk:0,tot:SZ[W.size].w,pts:[0,0,0,0],bugs:0,pub:W.pub||null,est:Object.fromEntries(AX.map(k=>[k,W.est?.[k]||pick(Object.keys(ST[k].o))])),capa:W.capa||null,fa:{},hype:(ART.find(a=>a[0]===W.capa?.a)||ART[0])[3]+(S.tt?.t===W.theme?6:0)+li+3*topL(S,'prod',1)+(lvOf(S.tl,W.theme)>=5?15:0)+(e?Math.round(e.score*3+8)+(S.prom?.n===W.ser?20:0):0),mk:[],used:[],crunch:false,ready:false,spent:costOf(S,W)}}
const power=S=>.6+.4*S.gas/100;
function work(S){const d=S.dev,out=[];
 if(d.ready){const f=.9+S.staff.length*.55;d.bugs=Math.max(0,d.bugs-f*power(S));S.gas=cl(S.gas-.3,0,100);return out}
 const c=d.crunch?1.45:1,eu_=S.vi?.pri?.08:longeE(S)&&S.deleg!==2?.62:1;
 if(d.crunch)d.virou=(d.virou||0)+1;
 S.staff.forEach((p,i)=>{const pa=paixao(S,p);K.forEach((k,n)=>{const v=p[k]*d.focus[n]/10*mult(S,k)*(1+(CR[p.job].b[k]||0)*p.lv[p.job])*power(S)*c*pa*(p.me?eu_:1);d.pts[n]+=v;if(v>.15&&R()<.4+v*.1)out.push([i,n])})});
 d.wk++;d.bugs+=(.22+d.size*.28)*(d.crunch?2.2:1)*rnd(.6,1.5)*(1+(100-S.gas)/120);
 S.gas=cl(S.gas-(d.crunch?3.6:.9),0,100);S.rp+=.2*S.staff.length+.12;
 if(d.wk>=d.tot){d.ready=true;d.crunch=false;S.pend.push({t:'ready'})}
 else if(!d.fa)d.fa={};
 if(!d.ready)for(const[n,at]of[[2,.36],[3,.78]])if(d.wk>=Math.round(d.tot*at)&&!d.fa?.[n]&&!S.pend.some(p=>p.t==='fase')){S.pend.push({t:'fase',n});break}
 if(!d.ready)for(const at of [.3,.65])if(d.wk===Math.round(d.tot*at)&&R()<.85){if(R()<.52&&proxMu(S,'e'))break;const e=pickVis(S,Object.keys(EV).filter(k=>!d.used.includes(k)&&!EV[k].x&&!GEV[k]&&k!=='pirata'&&!(S.flags.last||[]).includes(k)&&(!EV[k].if||EV[k].if(S,d))));if(e){d.used.push(e);S.flags.last=[e,...(S.flags.last||[])].slice(0,14);S.pend.push({t:'ev',id:e})}}
 return out}
function rate(S,d){const id=ideal(d.genre,d.genre2),e=d.ser&&S.series[d.ser];
 const diff=id.reduce((a,v,n)=>a+Math.abs(v-d.focus[n]),0),m=cl(1-diff/10,0,1),f=fit(d.theme,d.genre,d.genre2)/2;
 const ratio=d.pts.reduce((a,b)=>a+b,0)/d.tot/(expct(S)*SZ[d.size].e*(e?1.04+.07*(e.part-1):1)),E=estilos(d),P=(faseQ(d,2)+faseQ(d,3))/2,A=.28*m,B=.17*f,D=.1*E.v,Q=.07*P,C=.38*Math.min(ratio,1.2)/1.2,x=A+B+C+D+Q,main=8.8*x**1.42,why=[];
 // cada linha da explicação soma na nota; o começo de todo jogo é 1
 for(const[l,v,mx]of[['Equilíbrio do foco',A,.28],['Tema com gênero',B,.17],['Estilos que se completam',D,.1],['Prioridades de cada fase',Q,.07],['Capricho da equipe',C,.38]])why.push([l,x?main*v/x:0,9*mx]);
 let sc=1+main;const bug=sc*Math.min(.35,d.bugs*.018);sc-=bug;if(bug>.05)why.push(['Bugs',-bug]);
 const rep=!e&&S.games.slice(0,2).some(g=>g.theme===d.theme&&g.genre===d.genre&&(g.genre2||null)===(d.genre2||null));if(rep){sc-=1.2;why.push(['Fórmula repetida',-1.2])}
 const fresh=e?S.techs.length>e.techs:null;if(e){const v=(fresh?.2:-.6)-.2*(e.part-1);sc+=v;why.push([fresh?'Continuação com novidade':'Continuação sem novidade',v])}
 if(d.genre2&&f===1){sc+=.25;why.push(['Mistura que deu certo',.25])}
 if(esp(d.theme,d.genre,d.genre2)&&!rep){sc+=.2;why.push(['Combinação especial',.2])}
 if(chk(S,'p_nota')&&sc<9.5){why.push(['Modo cheater',9.6-sc]);sc=9.6}
 return{sc:cl(sc,1,10),m,f,E,ratio,rep,fresh,why:why.map(w=>w.map(v=>typeof v==='number'?+v.toFixed(2):v))}}
function tip(S,d,r,id){const w=r.why.slice(0,5).map(([l,v,m])=>m-v),k=w.indexOf(Math.max(...w));
 if(k===0){const df=id.map((v,n)=>[v-d.focus[n],KN[K[n]]]).sort((a,b)=>b[0]-a[0]);return df[0][0]>0?`Da próxima vez, tire fichas de ${df[3][1]} e coloque em ${df[0][1]}.`:'O foco estava certo. Agora é evoluir a equipe.'}
 if(k===1){const o=S.genres.filter(g=>fit(d.theme,g)===2).slice(0,3).map(g=>low(g));return o.length?`${TH[d.theme].n} combina melhor com ${o.join(', ')}.`:`Nenhum gênero que vocês dominam combina muito com ${TH[d.theme].n.toLowerCase()}.`}
 if(k===2){const u=r.E.a.slice().sort((a,b)=>a[2]-b[2])[0];return u&&u[2]<1?`${ST[u[0]].n}: ${ST[u[0]].o[u[1]][0].toLowerCase()} não conversa com ${low(d.genre,d.genre2,d.theme)}. Teste outro estilo.`:'Os estilos combinam com o jogo, mas não entre si. Procure uma receita nova entre design, jogabilidade, história e som.'}
 if(k===3){const n=faseQ(d,2)<=faseQ(d,3)?2:3,v=fv(d,n),b=v.indexOf(Math.max(...v.map((x,i)=>d.fa?.[n]?.includes(i)?-1:x)));return`Na fase de ${FA[n].n.toLowerCase()}, ${low(d.genre,d.genre2,d.theme)} pede ${FA[n].o[b][0].toLowerCase()}.`}
 const pc=Math.round(r.ratio*100);return pc>=120?'Não sobrou quase nada para melhorar. Guarde esta receita.':pc>=95?`A equipe entregou ${pc}% do que ${year(S)} pede. Com 120%, essa parte da nota chega ao máximo.`:`A equipe entregou ${pc}% do que ${year(S)} pede. Treine gente, pesquise técnicas ou faça um jogo menor.`}
// fãs que compram no lançamento: acima de 600 mil, cada fã novo pesa menos
const vf=S=>S.fans<6e5?S.fans:6e5*(S.fans/6e5)**.45;
function release(S,L={}){const d=S.dev,r=rate(S,d),e=d.ser&&S.series[d.ser],id=ideal(d.genre,d.genre2),y=year(S),yy=yf(S);
 const revs=(y<2004?['Joga Mais','Pixel Popular','Fliperama News','Fita Cassete']:y<2014?['Joga Mais','Portal Pixel','Fliperama TV','Fórum da Fita']:['Joga Mais','Pixel Diário','Canal do Zeca','Podcast da Fita']).map(n=>[n,Math.round(cl(r.sc+rnd(-.75,.75),1,10))]);if(chk(S,'p_nota'))revs.forEach((v,i)=>v[1]=Math.max(v[1],i%2?10:9));
 const score=+(revs.reduce((a,b)=>a+b[1],0)/4).toFixed(1),say=[],q=score/10,gs=[d.genre,d.genre2].filter(Boolean);
 const df=id.map((v,n)=>[v-d.focus[n],K[n]]).sort((a,b)=>Math.abs(b[0])-Math.abs(a[0])),nm=low(d.genre,d.genre2,d.theme);
 if(Math.abs(df[0][0])>=2)say.push(df[0][0]>0?`Para ${nm}, faltou ${KN[df[0][1]]}.`:`Gastaram tempo demais com ${KN[df[0][1]]}.`);else say.push(pick(['O equilíbrio está no ponto. Dá gosto de jogar.','Cada parte está onde deveria estar.','Sabe exatamente que jogo quer ser.']));
 say.push(r.f===1?pick(['Tema e gênero nasceram um para o outro.',`Quem diria: ${TH[d.theme].n.toLowerCase()} pedia um jogo de ${nm}.`]):r.f?`${TH[d.theme].n} com ${nm}? Funciona.`:`${TH[d.theme].n} com ${nm} não faz o menor sentido.`);
 say.push(d.bugs>=6?pick(['Travou três vezes durante o teste.','O personagem atravessou o chão. Duas vezes.']):r.ratio<.65?`Ficou devendo para os padrões de ${y}.`:r.ratio>1.05?pick(['Tecnicamente, impressiona.','Ninguém está fazendo nada tão bem-feito.']):'Feito com cuidado, sem grandes surpresas.');
 say.push(e&&!r.fresh?'É o mesmo jogo com outro número na capa.':e&&score>e.score?'Continuação que supera o anterior. Raro.':r.rep?'De novo a mesma fórmula? Cansou.':score>=8.5?pick(['Já está na lista dos melhores do ano.','Perdi o ônibus jogando isso.','Cancelei um jantar por causa deste jogo.']):score>=6.5?(y<2004?'Vale alugar no fim de semana. E talvez comprar.':'Vale o preço cheio, sem esperar promoção.'):score>=4.5?'Tem boas ideias, mas falta alguma coisa.':(y<2004?'Devolva a fita antes do prazo.':'Peça o reembolso enquanto dá.'));
 // o que pesou nas vendas
 const extra=[],mul=[],m=(l,v)=>{if(Math.abs(v-1)>.005)mul.push([l,+v.toFixed(2)]);return v},pl=PL[d.plat],own=pl.own,tr=S.trend&&gs.includes(S.trend.g),fv=gs.some(g=>pl.f.includes(g));
 let k=m('Tamanho do jogo',SZ[d.size].m)*m('Expectativa',1+Math.min(d.hype,90+d.hype*.2)/125)*m(`Público do ${pl.n}`,fv?1.25:1)*m('Gênero na moda',tr?1.35:1)*m('Plano Real',yy>=1994.5&&yy<1995.5?1.2:1)*m('Todo mundo em casa',S.flags.casa>S.week?1.25:1)*m('Nível do gênero e do tema',1+.07*Math.max(0,lvOf(S.gl,d.genre)-1)+.07*Math.max(0,lvOf(S.tl,d.theme)-1))*m('Mistura de gêneros',d.genre2&&r.f?(HYT[hk(d.genre,d.genre2)]?1.25:1.12):1)*m('Nome da série',e?1.25:1)*m(psE(S)?`Estúdio ${PAI[S.ps].em}`:'',psE(S)&&gs.some(g=>psE(S).g.includes(g))?psE(S).gv||1.12:1);
 const es=esp(d.theme,d.genre,d.genre2),pi=d.pub?TH[d.theme].p.indexOf(d.pub):1,cb=capaBonus(d.capa,d),mod=L.mod&&modos(S,d).includes(L.mod)?L.mod:'cheio',pr=mod==='gratis'?1:cl(L.r||1,.4,2),va=valor(S,score,d),D=mod==='gratis'?1:demanda(pr,va);
 k*=m(es?ES[es].n:'',es?1.15:1)*m(['Público acertado em cheio','Público certo','Público errado'][pi],[1.12,1,.82][pi])*m('Tema na moda',S.tt?.t===d.theme?1.2:1)*m('Capa que chama atenção',1+cb*.03)*m('Demonstração grátis',mod==='demo'?(score>=7?1.2:score<5.5?.8:1.03):1);for(const[l,v]of forcaGrupo(S,d))k*=m(l,v);
 const cp=S.rg.filter(g=>g.i<10&&gs.includes(g.genre)).sort((a,b)=>b.score-a.score)[0];if(cp){if(cp.score>score+.3){k*=m(`Disputa com ${cp.n}`,.8);extra.push(`${cp.n} (${quem(cp.o)}) disputou o mesmo público.`)}else{cp.tot*=.75;k*=m(`Ganhou de ${cp.n}`,1.08);extra.push(`Você tirou público de ${cp.n} (${quem(cp.o)}).`)}}
 if(S.wish&&S.wish.theme===d.theme&&gs.includes(S.wish.genre)){if(score>=6){k*=m('Pedido dos fãs',1.2);S.fans+=Math.round(S.fans*.05+200);S.rp+=10;extra.push(`${S.wish.fan}, escreveu de novo. Só tinha a palavra "OBRIGADO", em letras enormes.`)}else extra.push(`${S.wish.fan}, disse que o irmão estava certo.`);S.wish=null}
 const total=(base(d.plat,yy)*1000*(.0014+.031*q**3.3)*k+vf(S)*q*.33+(e?Math.min(e.fans||0,3e6)*q*.4:0))*rnd(.9,1.12)*m('Preço',D)*(mod==='gratis'?m('Grátis',5):1);
 const cat={};K.forEach((c,n)=>cat[c]=+cl(score*.7+3*Math.min(1,d.pts[n]/d.tot/(expct(S)*SZ[d.size].e*.4)),0,10).toFixed(1));
 const g={name:d.name,theme:d.theme,genre:d.genre,genre2:d.genre2||null,root:d.ser||d.name,part:e?e.part+1:1,plat:d.plat,size:d.size,focus:d.focus,score,wk:S.week,units:0,money:0,spent:d.spent,cat,excl:d.excl||0,why:r.why,mul,tip:tip(S,d,r,id),pub:d.pub||null,est:d.est,capa:d.capa,r:pr,rn:pr,mod,bugs:+d.bugs.toFixed(1),fa:d.fa,nv:(es&&!S.esp.includes(es)?1:0)+(d.genre2&&!S.hyb.includes(hk(d.genre,d.genre2))?1:0)};
 S.games.unshift(g);const co=L.ed&&S.cash>=custoEd(S)?1+.22*Math.min(1,S.fans/3e4)*(score>=7?1:score>=5.5?.4:0):1;if(co>1||L.ed){S.cash-=custoEd(S);g.spent+=custoEd(S);g.ed=1}
 sell(S,d.name,S.week,total,netOf(S,d.plat,d.size)*pr*co*(mod==='gratis'?(gs.some(x=>MOG.includes(x))?.27:.13):1),{r:pr,v:va,gr:mod==='gratis'?1:0,lg:gs.includes('mmo')?1:0,ff:pr<=.75?1.15:pr>va?.6:1});
 if(mod!=='gratis'&&pr>va)extra.push('Muita gente achou caro para o que o jogo entrega.');else if(pr<=.7&&score>=7.5)extra.push('Com esse preço, virou presente de aniversário no país inteiro.');cobrar(S,g,extra);
 for(const x of gs)S.known[d.theme+'|'+x]=fit(d.theme,x);const lk=lkey(d.genre,d.genre2);S.learn[lk]=Math.min(4,learnt(S,d.genre,d.genre2)+1);
 S.rp+=SZ[d.size].r+Math.round(score/2);S.gas=cl(S.gas+18,0,100);
 for(const p of S.staff)K.forEach((c,n)=>{p[c]=+cl(p[c]+d.focus[n]/10*(.3+d.size*.28)*(p[c]>8?.4:1),0,12).toFixed(2)});
 aposLancar(S,g,d);
 if(tr)extra.push(`${GE[S.trend.g].n} está na moda: vendas maiores.`);
 if(d.genre2){const h=hk(d.genre,d.genre2);if(HY[h]&&!S.hyb.includes(h)){S.hyb.push(h);S.rp+=5;extra.push(`Mistura descoberta: ${HY[h]}. Mais 5 ideias.`)}}
 if(es&&!S.esp.includes(es)){S.esp.push(es);S.rp+=5;extra.push(`Combinação especial: ${ES[es].n}. Mais 5 ideias.`)}
 for(const h of r.E.r)if(!S.rec.includes(h)){S.rec.push(h);S.rp+=5;extra.push(`Receita de estilos: ${RC[h]}. Mais 5 ideias.`)}
 if(d.est)for(const k of AX)S.est[d.genre+'|'+d.est[k]]=bate(ST[k].o[d.est[k]][1],GM[d.genre]);
 for(const x of gs){const l=xp(S.gl,x,d.size,score);if(l)extra.push(`${GE[x].n} subiu para o nível ${l}.`)}
 const tl=xp(S.tl,d.theme,d.size,score);if(tl)extra.push(tl===5?`O estúdio virou referência em ${TH[d.theme].n.toLowerCase()}.`:`${TH[d.theme].n} subiu para o nível ${tl}.`);
 if(e){Object.assign(e,{part:e.part+1,last:S.week,score,techs:S.techs.length});if(S.prom?.n===d.ser){S.prom=null;extra.push('Promessa cumprida. Os fãs da série comemoraram.')}if(score<8){e.ended=1;if(score<6)S.fans=Math.round(S.fans*.93);extra.push(`Ficou abaixo de 8, e a série ${d.ser} acabou aqui.`)}else extra.push(`A série ${d.ser} continua viva.`)}
 else if(score>=8){S.series[d.name]={part:1,last:S.week,score,techs:S.techs.length,theme:d.theme,genre:d.genre,genre2:d.genre2||null,fans:0};extra.push('Dá para fazer uma continuação daqui a alguns meses.')}
 if(own&&score>=8){const c=S.cons.find(c=>c.id===d.plat);c.p=Math.round(c.p*1.12);sync(S);extra.push(`O jogo fez mais gente comprar o ${c.name}.`)}else if(score>=8&&!pl.ab){hit(S,d.plat,d.size);extra.push(`Seu jogo fez as vendas do ${pl.n} subirem.`)}
 S.dev=null;if(S.week>=(S.flags.ent||0)&&S.week>12&&(score>=7.5&&R()<.55||score<4.5&&R()<.5))entrevista(S,score>=7.5?'pos':'flop',g);S.pend.push({t:'rev',name:g.name,wk:g.wk,score,revs,say,extra,genre:d.genre});news(S,`${g.name} foi lançado e levou nota ${score.toFixed(1).replace('.',',')}.`);
 if(score>=6.5&&yy<2010&&R()<.3)S.flags.pir={at:S.week+3,name:g.name,wk:g.wk};return g}
const lkey=(a,b)=>b?hk(a,b):a,learnt=(S,a,b)=>S.learn[lkey(a,b)]??(b?Math.floor(((S.learn[a]||0)+(S.learn[b]||0))/2):0);
const sc=S=>OF[S.office].s;
const back=(d,n)=>{d.wk=Math.max(1,d.wk-n);d.tot=Math.max(d.tot,d.wk+1)};
const best=d=>d.focus.indexOf(Math.max(...d.focus));
const EV={
 luz:{t:'Faltou luz no bairro',d:'O computador desligou e ninguém tinha salvado o trabalho.',o:[['Refazer de madrugada','A equipe cansa',(S,d)=>{S.gas-=14}],['Aceitar o prejuízo','Perde 2 semanas',(S,d)=>back(d,2)]]},
 primo:{t:'Seu primo quer testar o jogo',d:'Ele tem 11 anos, quebra tudo e não tem filtro nenhum.',o:[['Deixar jogar a tarde toda','Menos bugs, 1 semana a mais',(S,d)=>{d.bugs*=.55;back(d,1)}],['Melhor outro dia','A equipe respira',S=>{S.gas+=5}]]},
 revista:{t:'Uma revista pediu uma prévia',d:'O fechamento da edição é amanhã.',if:S=>yf(S)<2012,o:[['Mandar do jeito que está','Expectativa sobe, se não travar',(S,d)=>{if(d.bugs>5){d.hype-=6;return'O jogo travou na redação. Pegou mal.'}d.hype+=18;return'Saiu uma matéria de meia página.'}],['Preparar uma demo caprichada','Expectativa sobe muito, 2 semanas a mais',(S,d)=>{d.hype+=30;back(d,2)}]]},
 locadora:{t:'A locadora quer exclusividade',d:'O dono paga para ter o jogo uma semana antes de todo mundo.',if:S=>yf(S)<2006,o:[['Topar','Dinheiro agora, expectativa menor',(S,d)=>{S.cash+=1500*sc(S);d.hype-=8}],['Recusar','Expectativa sobe um pouco',(S,d)=>{d.hype+=7}]]},
 ideia:{t:'Uma ideia às três da manhã',d:'Alguém da equipe ligou empolgado. A ideia é boa. O prazo, nem tanto.',o:[['Colocar no jogo','Mais qualidade e mais bugs',(S,d)=>{d.pts[best(d)]*=1.18;d.bugs+=3}],['Guardar para o próximo','Ganha 8 ideias',S=>{S.rp+=8}]]},
 mae:{t:'Sua mãe precisa da garagem',d:'Domingo tem churrasco da família e o carro do seu tio não cabe na rua.',if:S=>S.office===0&&temPa(S,'mae'),o:[['Parar e ir ao churrasco','Equipe descansada, 1 semana a mais',(S,d)=>{S.gas+=18;back(d,1)}],['Trabalhar no quarto','A equipe cansa',S=>{S.gas-=9}]]},
 rival:{t:'Um rival anunciou um jogo parecido',d:'Mesmo tema, mesma época do ano. A capa deles é melhor.',o:[['Correr para lançar antes','Adianta 2 semanas, com mais bugs e cansaço',(S,d)=>{d.wk=Math.min(d.tot-1,d.wk+2);d.bugs+=4;S.gas-=10}],['Caprichar mais que eles','Mais qualidade, expectativa menor',(S,d)=>{d.pts=d.pts.map(v=>v*1.08);d.hype-=6}]]},
 disco:{t:'O disco com o projeto deu defeito',d:'Dá para recuperar, mas o rapaz da assistência cobra caro.',o:[['Pagar o conserto','Sai do seu caixa',S=>{S.cash-=700*sc(S)}],['Refazer o que sumiu','Perde 2 semanas',(S,d)=>back(d,2)]]},
 calor:{t:'Quarenta graus e o ventilador quebrou',d:'As máquinas estão reclamando. As pessoas também.',o:[['Comprar um novo','Sai do seu caixa, equipe feliz',S=>{S.cash-=300*sc(S);S.gas+=7}],['Abrir a porta e aguentar','A equipe cansa',S=>{S.gas-=12}]]},
 cansaco:{t:'A equipe está no limite',d:'Teve gente dormindo em cima do teclado.',if:S=>S.gas<45,o:[['Dar uma semana de folga','Equipe descansada, 1 semana a mais',(S,d)=>{S.gas+=35;d.crunch=false;back(d,1)}],['Só mais um pouquinho','Mais bugs e mais cansaço',(S,d)=>{d.bugs+=4;S.gas-=8}]]},
 fas:{t:'Criaram um fã-clube do estúdio',d:'Eles pedem camisetas para o primeiro encontro.',if:S=>S.fans>1500,o:[['Mandar uma caixa cheia','Sai do seu caixa, ganha fãs',S=>{S.cash-=900*sc(S);S.fans=Math.round(S.fans*1.12)}],['Mandar uma carta','Expectativa sobe um pouco',(S,d)=>{d.hype+=6}]]},
 pirata:{t:'Seu jogo apareceu no camelô',d:'Cópia com capa de xerox, vendida por um terço do preço.',o:[['Deixar para lá','Vende menos, fica mais famoso',S=>{const s=S.sales[S.sales.length-1];if(s){const left=s.plan.slice(s.i).reduce((a,b)=>a+b,0);s.plan=s.plan.map((v,i)=>i<s.i?v:Math.round(v*.72));S.fans+=Math.round(left*.12)}}],['Lançar uma edição popular','Vende mais, por um preço menor',S=>{const s=S.sales[S.sales.length-1];if(s){s.plan=s.plan.map((v,i)=>i<s.i?v:Math.round(v*1.3));s.net*=.7}}]]}};
/* ============================================================
   MUNDO: rivais, paradas, prêmios, séries com fãs, legado
   ============================================================ */
const RV=[
 {id:'saci',n:'Saci Soft',d:'Pequeno, teimoso e cheio de ideia estranha.',g:['aventura','rpg','terror'],a:1987,s:5.3,w:26,v:1,c:'#d23a20'},
 {id:'carbono',n:'Carbono Arcade',d:'Espera alguém acertar e lança igual.',g:['acao','luta'],a:1986,s:4.7,w:22,v:1,copy:1,c:'#6b7a80'},
 {id:'koji',n:'Koji Denshi',d:'Veteranos do outro lado do mundo. Perfeccionistas.',g:['luta','rpg','cartas'],a:1988,s:6.9,w:38,v:4,c:'#3457c9'},
 {id:'capivara',n:'Capivara Interativa',d:'Calmos. Lançam pouco, e quase sempre bem.',g:['simulacao','puzzle','estrategia'],a:1990,s:6.5,w:44,v:2,c:'#a8662a'},
 {id:'mangue',n:'Mangue Games',d:'Barulhentos, rápidos e ótimos de trilha.',g:['ritmo','acao','corrida'],a:1992,s:5.7,w:24,v:1.5,c:'#0b7d78'},
 {id:'norte',n:'Estrela do Norte',d:'Gastam como cinema e querem ser gigantes.',g:['acao','corrida','esporte'],a:1994,s:6.9,w:32,v:9,big:1,c:'#7a3fa0'}];
const RF=[n=>'Super '+n,n=>'Mega '+n,n=>'Ultra '+n,n=>n+' Total',n=>n+' Zero',n=>n+' 2000',n=>'Operação '+n,n=>'Projeto '+n,n=>'Código '+n,n=>n+' Clube',n=>n+' em Fúria',n=>'Capitão '+n],CL=[n=>'Super '+n,n=>n+' Mania',n=>n+' do Mal',n=>'Turma do '+n,n=>n+' Turbo'];
const rv=id=>RV.find(r=>r.id===id),rst=(S,id)=>S.rv[id]=S.rv[id]||{next:S.week+Math.round(rnd(4,20)),up:0,hits:0,games:0,cd:0};
const rivals=S=>{const y=yf(S);return RV.filter(r=>r.a<=y&&(!(r.z<=y)||S.rv[r.id]?.owned))};
const OUT=['Doze Bits','Pão de Pixel','Norma Jogos','Trem das Onze Soft','Quintal Digital','Ilha 8','Estúdio Marimbondo','Vento Sul'];
const quem=o=>o[0]==='@'?o.slice(1):o[0]==='#'?o.split('|')[1]:rv(o).n;
const M0=S=>MODE[S.mode]||MODE.classico;
const MODE={classico:{n:'Clássico',d:'A história completa, do começo.',m:1},relax:{n:'Tranquilo',d:'Críticos mais gentis. Bom para conhecer o jogo.',bar:.86,m:.6},aperto:{n:'No aperto',d:'Você começa com só R$ 3 mil no caixa.',m:1.3},cruel:{n:'Mercado cruel',d:'Rivais melhores e críticos mais duros.',bar:1.1,rv:.8,m:1.5},mono:{n:'Um tema só',d:'Um tema sorteado, a vida inteira com ele.',m:1.4},noventa:{n:'Começo em 1995',d:'Já com sala, equipe e concorrência pesada.',m:1.1}};

function rivalRelease(S,r){const st=rst(S,r.id),y=yf(S);let g,t,name,ref=null;
 const h=S.games.find(x=>x.score>=7.5&&S.week-x.wk>10&&S.week-x.wk<70&&!x.cloned);
 if(h&&!st.owned&&(r.copy||R()<.08)){ref=h;h.cloned=1;g=h.genre;t=h.theme;name=pick(CL)((h.root||h.name).slice(0,22))}
 else{g=R()<.6?pick(r.g):S.trend&&R()<.5?S.trend.g:pick(gks(S));t=pick(Object.keys(TH));if(st.last&&R()<.3&&st.last.p<6){name=st.last.r+' '+(st.last.p+1);g=st.last.g;t=st.last.t;st.last.p++}else{let k=0;do name=nomeRival(t,g);while(S.rg.some(x=>x.n===name)&&++k<9)}}
 const size=r.big&&y>1996?2:Math.min(2,Math.floor(rnd(0,y<1992?1.7:3))),score=+cl(r.s+st.up+(M0(S).rv||0)+(fit(t,g)-1)*.5+rnd(-1.9,1.7)-(ref?.8:0),1.2,9.8).toFixed(1);
 const own=st.owned&&S.cons.find(c=>c.z>y),pl=own?own.id:pick(plats(S).filter(k=>!PL[k].own).sort((a,b)=>base(b,y)-base(a,y)).slice(0,3)),q=score/10;
 const tot=Math.round(base(pl,y)*1000*(.0015+.04*q**3.3)*SZ[size].m*(1+Math.min(1,st.hits*.05))*(S.trend&&S.trend.g===g?1.35:1)*rnd(.9,1.15));
 const c=()=>+cl(score+rnd(-1.3,1.1),1,9.9).toFixed(1),e={n:name,o:r.id,theme:t,genre:g,score,plat:pl,size,wk:S.week,units:0,tot,i:0,cat:{g:c(),j:c(),h:c(),s:c()}};
 S.rg.push(e);st.games++;if(score>=8){st.hits++;hit(S,pl,size,.5);if(!st.last||st.last.r!==name.replace(/ \d+$/,''))st.last={r:name,p:1,g,t}}
 if(score>=8.7&&!ref){news(S,`${name}, do estúdio ${r.n}, levou nota ${String(score).replace('.',',')}.`);S.pend.push({t:'toast',a:'mun',d:`${r.n} lançou ${name}: nota ${String(score).replace('.',',')}.`})}
 if(ref)S.pend.push({t:'ev',id:'clone',name:ref.name,wk:ref.wk,clone:name,who:r.id});return e}
function hit(S,pl,size,k=1){if(!PL[pl]||PL[pl].own||PL[pl].ab)return;S.bo[pl]=+Math.min(1.7,(S.bo[pl]||1)*(1+.03*(size+1)*k)).toFixed(3);S.ex[pl]=+Math.min(2,(S.ex[pl]||0)+.12*(size+1)*k).toFixed(2);sync(S)}
function rivalWeek(S){const y=yf(S);for(const r of rivals(S)){const st=rst(S,r.id);if(S.week>=st.next){rivalRelease(S,r);st.next=S.week+Math.round(r.w*rnd(.75,1.35))}}
 for(const g of S.rg)if(g.i<22){const u=Math.round(g.tot*.2*.8**g.i++);g.w=u;g.units+=u;if(S.rv[g.o]?.owned)S.cash+=u*SZ[g.size].p*.18}else g.w=0;
 if(S.week%48===0){const o=S.rg.filter(g=>g.i>=22&&S.week-g.wk>96);if(o.length){S.hr=[...S.hr,...o].sort((a,b)=>hp(b)-hp(a)).slice(0,30);S.rg=S.rg.filter(g=>!o.includes(g))}}
 // assédio à equipe
 const f=S.flags;if(S.week>110&&S.staff.length>1&&S.week>=(f.ass||0)&&R()<.012*(S.staff.length>3?1.5:1)){const rs=rivals(S).filter(r=>!S.rv[r.id]?.owned),i=S.staff.reduce((b,p,i)=>!p.me&&(b<0||p.lv[p.job]*2+p.g+p.j+p.h+p.s>S.staff[b].lv[S.staff[b].job]*2+S.staff[b].g+S.staff[b].j+S.staff[b].h+S.staff[b].s)?i:b,-1);if(rs.length&&i>0){f.ass=S.week+100;const mad=rs.filter(r=>(S.rv[r.id].mad||0)>S.week);S.pend.push({t:'ev',id:'assedio',who:pick(mad.length?mad:rs).id,staff:S.staff[i].n})}}}
const price=(S,id)=>Math.round((.8+rst(S,id).hits*.22)*rv(id).v*18e5*Math.exp(.075*(yE(yf(S))-1990))/1e5)*1e5;
// alcance dos sucessos reais na escala do jogo
const forca=(u,y)=>21000*Math.exp(.06*(yE(y)-1986))*u**.62;
const mundial=(h,wk)=>{const c=()=>+cl(h.s+rnd(-.7,.3),1,9.9).toFixed(1);return{n:h.n,o:'@'+h.c,theme:null,genre:h.g,genre2:h.g2,score:h.s,plat:h.pl,size:2,wk,units:0,tot:Math.round(forca(h.u,h.y+h.m/12)*rnd(.9,1.1)),i:0,cat:{g:c(),j:c(),h:c(),s:c()}}};
const kindOf=t=>/celular|iPhone|iPad|App Store/i.test(t)?'celular':/Game Boy|Game Gear|DS |3DS|PSP|Tamagotchi|Steam Deck/.test(t)?'portatil':/console|Mega Drive|Super |PlayStation|Xbox|Saturn|Dreamcast|Nintendo 64|GameCube|Wii|Switch|PC Engine|Master System|Neo Geo/.test(t)?'console':/computador|PC|Steam|internet/.test(t)?'computador':'mundo';
function mundoMes(S,y,m){for(const h of HITS)if(h.y===y&&h.m===m){S.rg.push(mundial(h,S.week));if(h.moda&&!(S.trend&&S.trend.g===h.g)){S.trend={g:h.g,z:S.week+40,por:h.n};const t=`Febre de ${h.n}: todo mundo quer jogo de ${low(h.g)}.`;news(S,t);S.pend.push({t:'toast',d:t,k:h.g})}else if(h.s>=9.5){news(S,`${h.n} (${h.c}) é o assunto do mês.`);S.pend.push({t:'toast',a:'mun',d:`${h.n} (${h.c}) é o assunto do mês.`,k:h.g})}}
 for(const[a,b,t,f,k]of NEWS)if(a===y&&b===m){news(S,t);if(f)S.pend.push({t:'toast',a:'mun',d:t,k:k||kindOf(t)})}}
// quem entra no meio da história já encontra os sucessos anteriores
function semear(S){const at=yf(S);for(const h of HITS){const t=h.y+h.m/12;if(t>=at)continue;const e=mundial(h,Math.round((t-1986)*48)),i=S.week-e.wk;let u=0;for(let k=0;k<Math.min(22,i);k++)u+=Math.round(e.tot*.2*.8**k);e.units=u;e.i=Math.min(22,i);(i<96?S.rg:S.hr).push(e)}S.hr=S.hr.sort((a,b)=>hp(b)-hp(a)).slice(0,30)}
const linha=S=>{const y=yf(S)+.001;return[...MUSEU.map(([a,m,t])=>({y:a,m,t})),...NEWS.map(([a,m,t,f,k])=>({y:a,m,t,k:k||kindOf(t)})),...HITS.map(h=>({y:h.y,m:h.m,h})),...LINE.filter(l=>l[4]).map(l=>({y:l[0],m:l[1],t:l[2],br:1}))].filter(e=>e.y+e.m/12<=y).sort((a,b)=>b.y-a.y||b.m-a.m)};
function buy(S,id){const c=price(S,id);if(S.office<2||S.cash<c||S.rv[id].owned)return;S.cash-=c;Object.assign(S.rv[id],{owned:1,up:S.rv[id].up+.4});news(S,`O estúdio comprou a ${rv(id).n}.`);S.pend.push({t:'msg',h:`A ${rv(id).n} agora é sua`,d:'Eles continuam lançando os jogos deles, e parte da venda cai no seu caixa. Se você tiver um console, os próximos saem nele.'})}
const raidCost=S=>Math.round((400+20*90)*(1+Math.min(yf(S)-1986,40)*.16+Math.max(0,yf(S)-2026)*.3)*7/500)*500;
function raid(S,id){const c=raidCost(S),st=rst(S,id);if(S.cash<c||S.week<st.cd||S.staff.length>=OF[S.office].cap)return'';st.cd=S.week+60;st.mad=S.week+90;
 if(R()<.3){S.cash-=Math.round(c*.2);return'Ela quase aceitou. Você gastou só com os almoços.'}
 S.cash-=c;const p=person(S);for(const k of K)p[k]=+cl(p[k]+1.3,1,11).toFixed(1);p.lv[p.job]=Math.min(5,p.lv[p.job]+1);p.pay=Math.round(p.pay*1.25/50)*50;S.staff.push(p);st.up-=.25;unlock(S);news(S,`${p.n} saiu da ${rv(id).n} para trabalhar com você.`);return`${p.n} trocou a ${rv(id).n} por você. Eles não gostaram.`}
/* parada de sucessos da semana */
const chart=S=>[...S.sales.map(s=>({n:s.name,who:S.studio,u:s.hist[s.hist.length-1]||0,mine:1,p:s.hist[s.hist.length-2]})),...S.rg.filter(g=>g.i<22&&g.w).map(g=>({n:g.n,who:quem(g.o),u:g.w,sub:S.rv[g.o]?.owned||g.o[0]==='#'&&est(S,g.o.split('|')[0])?.pt>=.5,wk:g.wk,mundo:g.o[0]==='@'}))].filter(x=>x.u>0).sort((a,b)=>b.u-a.u);
/* hall da fama */
const hp=g=>g.score*10+Math.log10((g.units||0)+1)*8;
const hall=S=>[...S.games.map(g=>({n:g.name,who:S.studio,mine:1,score:g.score,units:g.units,wk:g.wk,genre:g.genre,genre2:g.genre2,theme:g.theme})),...S.rg,...S.hr].map(g=>({...g,n:g.n||g.name,who:g.who||quem(g.o),h:hp(g)})).sort((a,b)=>b.h-a.h).slice(0,15);
const CATS=[['jogo','Jogo do ano no mundo',g=>g.score*10+Math.log10(g.units+1)],['br','Melhor jogo brasileiro',g=>g.score*10+Math.log10(g.units+1),g=>g.br],['g','Melhor design',g=>g.cat.g],['j','Melhor jogabilidade',g=>g.cat.j],['h','Melhor história',g=>g.cat.h],['s','Melhor trilha',g=>g.cat.s],['sq','Melhor continuação',g=>g.score,g=>g.pt>1],['ino','Ideia mais original',g=>g.orig],['pub','Voto do público',g=>g.voto],['est','Estúdio brasileiro do ano',g=>g.est,g=>g.est],['abacaxi','Abacaxi de Ouro',g=>-g.score,g=>!g.mundo&&!g.est]],TROF={...Object.fromEntries(CATS.map(c=>[c[0],c[1]])),copa:'Copa dos Estúdios',fest:'Festival Primeiro Play',ano:'Ano perfeito'};
function awards(S){const y=year(S),mine=S.games.filter(g=>g.cat&&1986+Math.floor(g.wk/48)===y).map(g=>({n:g.name,score:g.score,units:g.units,cat:g.cat,who:S.studio,mine:1,br:1,pt:g.part,orig:orig(S,g)})),all=[...mine,...S.rg.filter(g=>1986+Math.floor(g.wk/48)===y).map(g=>({n:g.n,score:g.score,units:g.units,cat:g.cat,who:quem(g.o),pt:/ (\d{1,2}|I{2,3}|IV|V|VI|VII)\b/.test(g.n)||/:/.test(g.n)&&g.o[0]==='@'?2:1,orig:+cl(g.score*.7+rnd(-.5,2.6),1,9.6).toFixed(1),mundo:g.o[0]==='@',br:g.o[0]!=='@'&&!rv(g.o)?.ex}))];
 // estúdios menores completam a lista, para nenhum ano ser fácil
 for(let i=0,n=Math.max(7+(y>1994)*2+(y>2004)*2,12-all.filter(g=>g.br).length);i<n;i++){const v=()=>+cl(rnd(4.6,9.5),1,9.8).toFixed(1),t=pick(Object.keys(TH)),a=v();all.push({n:nomeRival(t,pick(gks(S))),orig:v(),pt:rnd(1,2)>1.8?2:1,score:a,units:rnd(2e3,8e4)*Math.exp(.06*(yE(y)-1986)),cat:{g:v(),j:v(),h:v(),s:v()},who:pick(OUT),br:1})}
 for(const g of all)g.voto=g.score*4+Math.log10(g.units+1)*6+(g.mine?Math.log10(S.fans+1)*2+S.imp*.05:rnd(0,9));
 const es={};for(const g of all)if(g.br)(es[g.who]=es[g.who]||[]).push(g.score);const lista=Object.entries(es).map(([w,a])=>{a.sort((x,y)=>y-x);return{n:w,who:`${a.length} ${a.length>1?'jogos':'jogo'} no ano`,mine:w===S.studio,est:a[0]+(a[1]||3)*.5,br:0}});
 const res=CATS.map(([c,label,f,q])=>{const o=(c==='est'?lista:all).filter(q||(()=>1)).sort((a,b)=>f(b)-f(a));return{c,label,noms:o.slice(0,3).map(g=>({n:g.n,who:g.who,mine:g.mine}))}}).filter(r=>r.noms.length),won=res.filter(r=>r.noms[0].mine);let cash=0,rp=0,fans=0;
 for(const r of won){S.troph.push({y,c:r.c,n:r.noms[0].n});if(r.c==='jogo'){cash+=40000*sc(S);rp+=60;fans+=Math.round(S.fans*.05+800)}else if(r.c==='br'){cash+=10000*sc(S);rp+=25;fans+=Math.round(S.fans*.02+250)}else if(r.c==='abacaxi'){rp+=8;fans+=Math.round(S.fans*.01+60)}else if(r.c==='est'){cash+=8000*sc(S);rp+=20;fans+=Math.round(S.fans*.01+150)}else{rp+=8;fans+=Math.round(S.fans*.005+90)}}
 if(won.some(r=>r.c!=='abacaxi')){const p=S.staff.find(p=>p.m?.so==='premio');if(p)realiza(S,p,`subiu ao palco do Troféu Fliperama de ${y} e esqueceu o discurso`);for(const p of S.staff)enche(p,2,22)}
 S.cash+=cash;S.rp+=rp;S.fans+=fans;news(S,`Troféu Fliperama ${y}: ${res[0].noms[0].n} foi o jogo do ano no mundo, e ${res[1].noms[0].n}, o melhor do Brasil.`);
 if(mine.length){S.pend.push({t:'aw',y,res,cash,rp,fans});if(won.some(r=>r.c!=='abacaxi')&&R()<.6)entrevista(S,'premio')}else S.pend.push({t:'toast',a:'mun',d:`Troféu Fliperama: ${res[0].noms[0].n} foi o jogo do ano.`})}
/* outras plataformas */
const portTo=(S,g)=>g.excl||g.score<5||S.week-g.wk>150||S.week-g.wk<6?[]:plats(S).filter(k=>k!==g.plat&&!(g.ports||[]).includes(k));
const portCost=(S,g,k)=>Math.round(SZ[g.size].c*.3/100)*100+lic(S,k);
function port(S,g,k){const c=portCost(S,g,k);if(S.cash<c||busy(S))return;S.cash-=c;g.spent+=c;S.port={name:g.name,wk:g.wk,plat:k,left:5+g.size*2,tot:5+g.size*2}}
function portDone(S){const p=S.port,g=S.games.find(g=>g.wk===p.wk&&g.name===p.name);S.port=null;if(!g)return;if(p.k)return opDone(S,p,g);(g.ports=g.ports||[]).push(p.plat);const q=g.score/10,fv=[g.genre,g.genre2].some(k=>k&&PL[p.plat].f.includes(k)),tot=(base(p.plat,yf(S))*1000*(.0014+.031*q**3.3)*SZ[g.size].m*.42*(fv?1.25:1)+vf(S)*q*.1)*rnd(.9,1.1);
 sell(S,g.name,g.wk,tot,netOf(S,p.plat,g.size));if(g.score>=8)hit(S,p.plat,g.size,.6);news(S,`${g.name} chegou ao ${PL[p.plat].n}.`);S.pend.push({t:'toast',a:'est',i:1,d:`${g.name} chegou ao ${PL[p.plat].n}.`})}
const busy=S=>!!(S.dev||S.job||S.build||S.port);
const netOf=(S,k,size)=>SZ[size].p*(PL[k].own?.95:PL[k].ab?.8:.62)*(PL[k].mob?.3:1)*(yf(S)>=2008?1.1:1);
function sell(S,name,wk,total,net,x={}){const w=[];let a=1;for(let i=0;i<(x.lg?30:16);i++){w.push(a);a*=x.lg?.9:.8}const sm=w.reduce((x,z)=>x+z,0);S.sales.push({name,wk,i:0,plan:w.map(x=>Math.round(total*x/sm)),net,hist:[],...x})}
/* cartas de fãs */
const FAN=['Júlia, de Recife','Marcos, de Belém','Dona Neide, de Bauru','Téo, de Manaus','Paulinha, de Contagem','Igor, de Pelotas','Rosa, de Feira de Santana','Kenji, de Londrina','Bento, de Natal','Aline, de Goiânia'];
const LS=[n=>`Joguei ${n} até gastar o controle. Quando sai o próximo? Pode ser em qualquer dia, menos quinta, que eu tenho inglês.`,n=>`Terminei ${n} onze vezes. Na décima segunda minha mãe escondeu o cabo. Façam outro, por favor, ela não sabe onde fica a loja.`,n=>`Eu e meu pai não conversávamos muito. Aí a gente jogou ${n} junto. Ele perguntou se vai ter continuação. Eu também quero saber.`,n=>`Tenho uma teoria de quatro páginas sobre o final de ${n}. Está em anexo. Só um jogo novo pode provar que estou errado.`,n=>`Meu cachorro se chama ${n}. Isso não é brincadeira. Ele merece uma continuação.`],
 LP=[(g,t)=>`Meu sonho é um jogo de ${g} com ${t}. Meu irmão disse que é bobagem. Provem que ele está errado.`,(g,t)=>`Desenhei a capa de um jogo de ${g} com ${t}. Só falta vocês fazerem o jogo.`,(g,t)=>`Aqui na rua a gente brinca de ${t} e finge que é um jogo de ${g}. Seria mais fácil se existisse.`,(g,t)=>`Por que ninguém nunca fez um jogo de ${g} com ${t}? Estou perguntando faz seis anos.`,(g,t)=>`Se sair um jogo de ${g} com ${t}, eu compro dois. Um para jogar e um para guardar.`,(g,t)=>`Minha professora disse que ${t} não combina com ${g}. Ela nunca errou, e eu queria muito que errasse.`,(g,t)=>`Tenho 71 anos e só jogo ${g}. Se tiver ${t}, prometo viver até o lançamento.`,(g,t)=>`Fiz as contas: um jogo de ${g} com ${t} custa menos do que o aparelho nos dentes do meu filho.`,(g,t)=>`A minha banda se chama ${t}. A gente toca com o controle no colo, esperando um jogo de ${g}.`,(g,t)=>`Eu sonhei que jogava um jogo de ${g} com ${t}. Acordei antes do chefão. Por favor.`,(g,t)=>`Aposto uma caixa de bombom que vocês não fazem um jogo de ${g} com ${t}. Eu queria perder.`,(g,t)=>`No meu trabalho ninguém fala comigo. Se existisse um jogo de ${g} com ${t}, eu teria assunto.`,(g,t)=>`Escrevi esta carta três vezes. Nas duas primeiras, esqueci de pedir: ${g}, com ${t}.`];
function letters(S){if(S.week<60||S.week<(S.flags.let||0)||R()>.09)return;S.flags.let=S.week+26;if(R()<.6&&proxMu(S,R()<.5?'f':'e'))return;const q=seqs(S).filter(e=>!e.wait&&S.week-e.last>70);
 if(q.length&&!S.prom&&R()<.55)return S.pend.push({t:'ev',id:'cartaSerie',serie:pick(q).n,fan:pick(FAN),v:Math.floor(R()*LS.length)});
 if(!S.wish){const g=pick(S.genres),t=pick(S.themes.filter(t=>fit(t,g)>0));if(t)S.pend.push({t:'ev',id:'cartaPedido',theme:t,genre:g,fan:pick(FAN),v:Math.floor(R()*LP.length)})}}
/* pontuação e legado */
const finalScore=S=>Math.round((S.games.map(g=>g.score).sort((a,b)=>b-a).slice(0,12).reduce((a,b)=>a+b*60,0)+S.troph.reduce((a,t)=>a+({abacaxi:0,jogo:300,br:200,est:180,copa:150}[t.c]??90),0)+S.esp.length*20+S.rec.length*20+S.mes.length*15+Math.log10(S.games.reduce((a,g)=>a+g.units,0)+1)*500+Math.sqrt(S.fans)*4+Object.values(S.rv).filter(r=>r.owned).length*600+S.cons.length*500+S.revs.reduce((a,r)=>a+r.cr*8,0)+(S.esc?S.esc.fm*12+S.esc.l*150:0)+Object.values(S.ong?.c||{}).reduce((a,o)=>a+o.l*110,0)+Object.values(S.neg||{}).reduce((a,n)=>a+n.l*130,0)+pontosCid(S))*M0(S).m);
const rank=(p,y=2026)=>(p/=1+cl((y-2026)/40,0,1)*.5)>55000?'Criador de mundos':p>42000?'Lenda viva':p>32000?'Estúdio histórico':p>22000?'Queridinho do público':p>14000?'Veterano respeitado':p>7000?'Batalhador':'Sonhador';
function legacy(M,S){M=M||{runs:[],gl:{},tl:{},known:{},learn:{}};for(const a of['gl','tl'])for(const[k,e]of Object.entries(S[a]))M[a][k]=Math.max(M[a][k]||0,e.l);Object.assign(M.known,S.known);M.fx={...M.fx,...S.fx};M.cq={...M.cq,...S.cq};for(const[k,v]of Object.entries(S.learn))M.learn[k]=Math.max(M.learn[k]||0,v);
 const b=S.games.slice().sort((a,b)=>b.score-a.score)[0],r={id:S.id,studio:S.studio,mode:S.mode||'classico',y:year(S),pts:finalScore(S),best:b?{n:b.name,s:b.score}:null,units:S.games.reduce((a,g)=>a+g.units,0),troph:S.troph.length,over:S.over,cola:S.colou?1:0};
 if(S.games.length)M.runs=[r,...M.runs.filter(x=>x.id!==S.id)].sort((a,b)=>b.pts-a.pts).slice(0,12);return M}
/* acontecimentos que não dependem de um jogo em produção */
const temPa=(S,k)=>S.vi?S.vi.pa.some(p=>p.v&&p.k===k&&(k!=='avo'||p.ge==='f')):k!=='avo'||yf(S)<2008;
const GEV={
 estagio:{t:'Tem um estagiário na porta',d:'Dezessete anos, currículo de uma linha: "termino tudo que jogo".',o:[['Dar uma cadeira e um projeto','Ideias novas, a equipe para um pouco para ensinar',S=>{S.rp+=10;S.gas-=5}],['Convidar para testar jogos','Ganha uns fãs na escola dele',S=>{S.fans+=120*sc(S)}]]},
 palestra:{t:'A faculdade chamou para uma palestra',d:'Auditório cheio, microfone ruim, coxinha de graça.',o:[['Contar tudo que deu errado','Os alunos adoram, ganha fãs',S=>{S.fans+=200*sc(S);S.gas-=3}],['Ouvir mais do que falar','Volta com ideias',S=>{S.rp+=9}]]},
 jam:{t:'Maratona de 48 horas',d:'Fazer um jogo em um fim de semana, com pizza fria e gente dormindo no tapete.',o:[['Entrar com tudo','Muitas ideias, a equipe cansa',S=>{S.rp+=18;S.gas-=20}],['Ir só para torcer','Fim de semana leve',S=>{S.gas+=8}]]},
 gato:{t:'Um gato entrou no estúdio',d:'Deitou em cima do teclado e apagou meia fase. A fase ficou melhor.',if:S=>!S.flags.gato,o:[['Adotar','Ele fica, e a equipe descansa mais rápido',S=>{S.flags.gato=1;S.gas+=10}],['Procurar o dono','Fãs na vizinhança',S=>{S.fans+=80*sc(S)}]]},
 casorio:{t:'Dois da equipe vão se casar',d:'Eles se conheceram discutindo a altura de um pulo.',if:S=>S.staff.length>3,o:[['Dar folga e um presente bom','Sai do seu caixa, equipe feliz',S=>{S.cash-=800*sc(S);S.gas+=25}],['Colocar os dois nos créditos como chefões','Eles amam, os fãs também',S=>{S.fans+=150*sc(S);S.gas+=6}]]},
 cafe:{t:'A cafeteira morreu',d:'Eram dez e meia da manhã. Ninguém trabalhou depois disso.',o:[['Comprar uma de padaria','Sai do seu caixa, equipe ligada',S=>{S.cash-=350*sc(S);S.gas+=14}],['Garrafa térmica e fé','A equipe cansa',S=>{S.gas-=8}]]},
 chuva:{t:'A garagem alagou',d:'O computador está em cima da geladeira. O tapete já era.',if:S=>S.office===0,o:[['Salvar o equipamento','Sai do seu caixa',S=>{S.cash-=600}],['Trabalhar de galocha','A equipe cansa',S=>{S.gas-=14}]]},
 investidor:{t:'Um investidor bateu na porta',d:'Terno claro, aperto de mão forte. Quer 10% das vendas por três anos.',if:S=>!S.flags.inv&&S.games.length>2,o:[['Aceitar o dinheiro','Dinheiro agora, 10% a menos nas vendas por 3 anos',S=>{S.cash+=9000*sc(S);S.flags.inv=S.week+144}],['Agradecer e recusar','Você continua dono de tudo',S=>{S.rp+=5}]]},
 escola:{t:'Uma escola veio visitar',d:'Trinta crianças, uma pergunta: "vocês ganham para jogar?"',o:[['Deixar jogarem o que está pronto','Fãs para a vida toda',S=>{S.fans+=260*sc(S);S.gas-=4}],['Pedir que desenhem personagens','Desenhos ótimos, ideias melhores ainda',S=>{S.rp+=11}]]},
 fliper:{t:'O fliperama da rodoviária vai fechar',d:'O dono oferece a máquina em que você jogava quando era criança.',if:S=>yf(S)>1995,o:[['Comprar e pôr na recepção','Sai do seu caixa, equipe inspirada',S=>{S.cash-=500*sc(S);S.gas+=10;S.rp+=8}],['Jogar uma última ficha','Uma boa lembrança',S=>{S.rp+=6}]]},
 streamer:{t:'Estão jogando seu jogo ao vivo',d:'Quarenta mil pessoas assistem alguém preso na segunda fase.',if:S=>yf(S)>2011&&S.games.length>0,o:[['Entrar no chat e dar a dica','Muitos fãs novos',S=>{S.fans+=500*sc(S)}],['Esconder uma fase secreta em homenagem','Fãs e ideias, a equipe cansa',S=>{S.fans+=300*sc(S);S.rp+=8;S.gas-=6}]]},
 servidor:{t:'O servidor caiu no sábado à noite',d:'Tem gente perguntando se o estúdio faliu.',if:S=>S.techs.includes('online'),o:[['Todo mundo para o escritório','Resolve, mas a equipe cansa',S=>{S.gas-=15}],['Pagar uma equipe de plantão','Sai do seu caixa',S=>{S.cash-=1100*sc(S)}]]},
 museu:{t:'Um museu quer o seu primeiro computador',d:'Aquele que ficava na garagem. Ainda liga, se bater do lado certo.',if:S=>yf(S)>2008,o:[['Emprestar','Fãs de todas as idades',S=>{S.fans+=400*sc(S)}],['Ligar de novo e jogar com a equipe','Equipe feliz, ideias antigas voltam',S=>{S.gas+=15;S.rp+=10}]]},
 festa:{t:'A rua fechou para a festa junina',d:'Tem quentão, correio elegante e um pedido para o estúdio montar uma barraca.',o:[['Barraca de fliperama','Sai do seu caixa, ganha fãs',S=>{S.cash-=250*sc(S);S.fans+=180*sc(S)}],['Só dançar quadrilha','Equipe descansada',S=>{S.gas+=16}]]}};
Object.assign(GEV,{
 radio:{t:'A rádio quer uma entrevista',d:'Ao vivo, às seis da manhã, entre a previsão do tempo e o horóscopo.',if:S=>yf(S)<2015,o:[['Ir com a equipe inteira','Fãs, e todo mundo com sono',S=>{S.fans+=240*sc(S);S.gas-=8}],['Mandar uma fita com a trilha do último jogo','Fãs que gostam de música',S=>{S.fans+=130*sc(S)}]]},
 pelada:{t:'Desafio de futebol',d:'A Carbono Arcade chamou o estúdio para uma pelada valendo o orgulho.',if:S=>S.staff.length>2,o:[['Jogar para ganhar','Metade de chance. Glória ou vergonha',S=>{if(R()<.5){S.gas+=16;S.fans+=150*sc(S);return'Três a dois, gol no último minuto. Saiu até no jornal do bairro.'}S.gas-=6;return'Sete a um. Ninguém quer falar sobre isso.'}],['Propor um campeonato de fliperama','Vocês são melhores nisso',S=>{S.rp+=7;S.gas+=5}]]},
 vizinho:{t:'O vizinho reclamou do barulho',d:'O mesmo efeito de explosão, tocado quatrocentas vezes desde as oito da manhã.',o:[['Convidar o vizinho para testar','Ele encontra defeitos que ninguém viu',S=>{S.rp+=8}],['Colocar caixa de ovo na parede','Sai do seu caixa, trilha mais tranquila',S=>{S.cash-=200*sc(S);S.gas+=6}]]},
 livro:{t:'Querem escrever um livro sobre vocês',d:'A autora já tem o título: "Tudo começou com um tapete".',if:S=>yf(S)>2004&&S.games.length>9,o:[['Contar a verdade, com as brigas','O livro vende muito',S=>{S.fans+=450*sc(S);S.gas-=5}],['Contar só a parte bonita','O livro vira presente de Natal',S=>{S.fans+=220*sc(S);S.gas+=5}]]},
 filme:{t:'Querem filmar um jogo seu',d:'O diretor nunca jogou, mas viu a capa e chorou.',if:S=>yf(S)>1997&&S.games.some(g=>g.score>=8),o:[['Vender os direitos','Muito dinheiro. O filme pode sair bom ou não',S=>{S.cash+=6000*sc(S);if(R()<.45){S.fans+=600*sc(S);return'O filme é ótimo. Tem gente comprando o jogo na saída do cinema.'}S.fans=Math.round(S.fans*.95);return'O filme é muito ruim. Virou meme.'}],['Só se a equipe escrever o roteiro','Dá trabalho, e os fãs respeitam',S=>{S.fans+=300*sc(S);S.gas-=12;S.rp+=8}]]},
 maratona:{t:'Uma maratona beneficente',d:'Vinte e quatro horas de jogo ao vivo para reformar o hospital infantil da cidade.',if:S=>yf(S)>2003,o:[['Jogar as 24 horas','A equipe cansa, a cidade não esquece',S=>{S.gas-=14;S.fans+=420*sc(S)}],['Doar uma parte do caixa','Sai do seu caixa, ganha fãs',S=>{S.cash-=700*sc(S);S.fans+=300*sc(S);S.gas+=6}]]}});
const lift=(d,i,v)=>{d.pts[i]=(d.pts[i]||0)*v};
Object.assign(EV,{
 musica:{t:'A trilha grudou na cabeça de todo mundo',d:'O entregador de gás estava assobiando a música da primeira fase.',o:[['Fazer dela o tema do jogo inteiro','Som muito melhor',(S,d)=>lift(d,3,1.3)],['Vender a trilha na banca','Dinheiro e um pouco de expectativa',(S,d)=>{S.cash+=500*sc(S);d.hype+=5}]]},
 nome:{t:'O nome do jogo é um palavrão em finlandês',d:'Quem avisou foi um fã de Helsinque, rindo muito.',o:[['Refazer capa, manual e cartaz','Sai do seu caixa',(S,d)=>{S.cash-=600*sc(S);d.hype+=4}],['Manter e assumir a piada','Expectativa pode subir muito ou cair',(S,d)=>{if(R()<.6){d.hype+=20;return'A Finlândia inteira quer o jogo.'}d.hype-=8;return'A loja se recusou a pôr na vitrine.'}]]},
 fase3:{t:'A fase 3 é impossível',d:'Ninguém da equipe passou dela. Nem quem fez.',o:[['Deixar. Vai virar lenda','Expectativa sobe, alguns bugs ficam',(S,d)=>{d.hype+=12;d.bugs+=2}],['Ajustar pulo por pulo','Jogabilidade melhor, 1 semana a mais',(S,d)=>{lift(d,1,1.14);back(d,1)}]]},
 bugbom:{t:'Um bug ficou divertido',d:'Se você apertar pulo duas vezes, o personagem voa. Era para ele cair.',o:[['Transformar em habilidade','Jogabilidade melhor',(S,d)=>{lift(d,1,1.12);d.bugs=Math.max(0,d.bugs-1)}],['Corrigir como manda o manual','Menos bugs',(S,d)=>{d.bugs*=.5}]]},
 dublador:{t:'O dublador só pode hoje',d:'É a voz daquele comercial de geladeira que todo mundo conhece.',if:S=>yf(S)>=1993,o:[['Gravar tudo em uma noite','História melhor, a equipe cansa',(S,d)=>{lift(d,2,1.18);S.gas-=10}],['Usar as vozes da equipe','Ficou estranho e adorável',(S,d)=>{d.hype+=8;S.gas+=4}]]},
 capa:{t:'Chegaram duas capas',d:'Uma é bonita. A outra tem um cavalo que não existe no jogo.',o:[['A bonita','Sai do seu caixa, expectativa sobe',(S,d)=>{S.cash-=300*sc(S);d.hype+=11}],['A do cavalo','Tudo pode acontecer',(S,d)=>{if(R()<.5){d.hype+=26;return'Todo mundo quer saber do cavalo.'}d.hype-=7;return'As pessoas acharam que era jogo de fazenda.'}]]},
 vazou:{t:'Vazou um vídeo do jogo',d:'Está sem som, sem luz e com o nariz de alguém na frente. Já tem fã analisando.',if:S=>yf(S)>=1999,o:[['Assumir e mostrar mais','Expectativa sobe, com uns bugs à mostra',(S,d)=>{d.hype+=17;d.bugs+=2}],['Pedir com educação para tirarem','A equipe trabalha em paz',(S,d)=>{d.hype-=4;S.gas+=6}]]},
 chefao:{t:'O chefão final não tem graça',d:'Ele fica parado e pede desculpas quando apanha.',o:[['Refazer do zero','Mais qualidade, 2 semanas a mais',(S,d)=>{lift(d,best(d),1.17);back(d,2)}],['Deixar assim. É o mais original','Metade ama, metade não entende',(S,d)=>{if(R()<.5){d.hype+=15;return'Virou o vilão mais querido do ano.'}lift(d,2,.94);return'Acharam que era defeito.'}]]},
 cego:{t:'Um jogador cego escreveu para vocês',d:'Ele zerou o último jogo só pelo som e mandou uma lista do que daria para melhorar.',if:S=>S.games.length>2,o:[['Seguir a lista inteira','Som melhor, 1 semana a mais, fãs novos',(S,d)=>{lift(d,3,1.2);back(d,1);S.fans+=180*sc(S)}],['Convidar para testar com a equipe','Menos bugs e ideias novas',(S,d)=>{d.bugs*=.6;S.rp+=6}]]},
 traducao:{t:'A tradução voltou errada',d:'"Salvar jogo" virou "resgatar brincadeira". O resto está pior.',o:[['Corrigir linha por linha','História melhor, 1 semana a mais',(S,d)=>{lift(d,2,1.12);back(d,1)}],['Corrigir tudo, menos uma frase','Vai virar camiseta',(S,d)=>{d.hype+=9}]]},
 caixinha:{t:'Querem vender caixinhas surpresa no jogo',d:'O gráfico do consultor sobe. O sorriso dele também.',if:S=>yf(S)>=2011,o:[['Recusar e contar para os fãs','Fãs felizes',S=>{S.fans=Math.round(S.fans*1.04+100)}],['Aceitar','Dinheiro agora, fãs irritados',(S,d)=>{S.cash+=2500*sc(S);S.fans=Math.round(S.fans*.94);d.hype-=6}]]},
 avo:{t:'Sua avó quer entender o que você faz',d:'Ela acha que você conserta televisão.',if:S=>temPa(S,'avo'),o:[['Explicar com calma e bolo','Equipe descansada',S=>{S.gas+=12}],['Colocar a avó no jogo','Personagem favorita de todo mundo',(S,d)=>{lift(d,2,1.08);d.hype+=6}]]},
 natal:{t:'O Natal está chegando',d:'As lojas já montaram a vitrine e perguntaram se o jogo fica pronto.',if:S=>month(S)>7&&month(S)<11,o:[['Correr para pegar o Natal','Adianta 3 semanas, expectativa sobe, equipe cansa',(S,d)=>{d.wk=Math.min(d.tot-1,d.wk+3);d.hype+=14;d.bugs+=4;S.gas-=15}],['Jogo bom não tem data','Mais qualidade',(S,d)=>{d.pts=d.pts.map(v=>v*1.06)}]]}});
Object.assign(EV,GEV,{
 clone:{t:'Copiaram o seu jogo',d:(S,p)=>`A ${rv(p.who).n} lançou ${p.clone}. Mesmo tema, mesmo gênero, até a fonte do título é parecida com a de ${p.name}.`,x:1,o:[['Processar','Caro. Pode render uma bolada ou nada',(S,d,p)=>{S.cash-=900*sc(S);const g=S.rg.find(g=>g.n===p.clone);if(R()<.6){S.cash+=5000*sc(S);if(g)g.tot*=.25;return'O juiz jogou os dois e deu razão para você.'}return'O juiz achou o jogo deles mais divertido. Perdeu.'}],['Fazer piada na próxima revista','Ganha fãs',S=>{S.fans=Math.round(S.fans*1.03+90);return'A piada virou camiseta.'}],['Fingir que não viu','Eles levam parte das suas vendas',(S,d,p)=>{for(const s of S.sales)if(s.wk===p.wk)s.plan=s.plan.map((v,i)=>i<s.i?v:Math.round(v*.8))}]]},
 assedio:{t:(S,p)=>`Querem levar ${p.staff}`,d:(S,p)=>`A ${rv(p.who).n} ofereceu salário maior, plano de saúde e uma cadeira que reclina.`,x:1,o:[['Cobrir a oferta','Salário 30% maior',(S,d,p)=>{const e=S.staff.find(s=>s.n===p.staff);if(e){e.pay=Math.round(e.pay*1.3/50)*50;S.gas+=4}return`${p.staff} fica.`}],['Chamar para uma conversa','Quanto mais descansada a equipe, maior a chance',(S,d,p)=>{if(R()<S.gas/110+.1)return`${p.staff} riu, chorou e ficou.`;leave(S,p);return`${p.staff} agradeceu por tudo e foi embora.`}],['Desejar boa sorte','Perde a pessoa, a equipe respeita',(S,d,p)=>{leave(S,p);S.gas+=6;S.rp+=6;return`${p.staff} foi embora com bolo de despedida.`}]]},
 cartaSerie:{t:'Carta de fã',d:(S,p)=>`“${(LS[p.v]||LS[0])(p.serie)}” ${p.fan}.`,x:1,o:[['Prometer para os próximos 2 anos','Expectativa alta. Se não cumprir, perde fãs',(S,d,p)=>{S.prom={n:p.serie,until:S.week+96};return'Promessa anotada no quadro.'}],['Responder com carinho, sem prometer','Uns fãs a mais',S=>{S.fans+=60*sc(S)}]]},
 cartaPedido:{t:'Carta de fã',d:(S,p)=>`“${(LP[p.v]||LP[0])(low(p.genre),TH[p.theme].n.toLowerCase())}” ${p.fan}.`,x:1,o:[['Colar a carta no quadro','Se vocês fizerem em até 2 anos, vende mais',(S,d,p)=>{S.wish={theme:p.theme,genre:p.genre,until:S.week+96,fan:p.fan}}],['Mandar um pôster autografado','Uns fãs a mais',S=>{S.fans+=50*sc(S)}]]},
 excl:{t:(S,p)=>'Querem exclusividade',d:(S,p)=>`A fabricante do ${PL[S.dev.plat].n} oferece ${fm(exclPay(S))} para o jogo não sair em nenhum outro lugar.`,if:(S,d)=>d&&!d.excl&&d.size>0&&PL[d.plat].d==='console'&&!PL[d.plat].own,o:[['Assinar','Dinheiro agora e mais expectativa, sem outras plataformas depois',(S,d)=>{S.cash+=exclPay(S);d.excl=1;d.hype+=10}],['Manter o jogo livre','Pode levar para outros aparelhos depois',S=>{S.rp+=4}]]}});
const exclPay=S=>S.dev&&PL[S.dev.plat]?Math.round(base(S.dev.plat,yf(S))*1000*.05*SZ[S.dev.size].m*(1+Math.min(1,S.fans/2e5))/1000)*1000:0;
function leave(S,p){const i=S.staff.findIndex(s=>s.n===p.staff);if(i>0){if(S.staff[i].id===S.dir)S.dir=null;S.staff.splice(i,1);rst(S,p.who).up+=.2;news(S,`${p.staff} foi para a ${rv(p.who).n}.`)}}
function life(S){if(S.week<20||S.pend.some(p=>p.t==='ev')||S.week<(S.flags.vida||0)||R()>.06)return;if(R()<.74&&proxMu(S,'e')){S.flags.vida=S.week+15;return}const used=S.flags.gev=S.flags.gev||[],o=Object.keys(GEV).filter(k=>!used.includes(k)&&(!GEV[k].if||GEV[k].if(S)));if(!o.length){S.flags.gev=used.slice(-12);return}const e=pickVis(S,o);used.push(e);S.flags.vida=S.week+15;S.pend.push({t:'ev',id:e})}
function choose(S,id,n,p){(S.vs=S.vs||{})[p?.ce||id]=1;const mu=S.vi&&!!EV[id].mu,vd=S.vi&&/^vd_/.test(id),tv=vd&&[tx_(EV[id].t,S,p),tx_(EV[id].o[n][0],S,p)],nf=vd&&S.vi.fu?.length||0,r=EV[id].o[n][2](S,S.dev||{pts:[],focus:[0],hype:0,bugs:0,wk:1,tot:2},p);S.fans=Math.round(S.fans);S.gas=cl(S.gas,0,100);if(S.dev)S.dev.hype=Math.max(0,S.dev.hype);if(vd&&S.vi){for(const f of(S.vi.fu||[]).slice(nf))f.de=[S.week,tv[0],tv[1]];diz(S,tv[0],'e',tv[1],r||'');S.vi.nd=(S.vi.nd||0)+1;const m=HI[id.slice(3)]?.k.mk;if(m&&HIMK.has(m))fzV(S.vi,'volta')}if(mu)diz(S,p.tt,'e',p.op[n].n,r||'');return r}
const LINE=[
 
 [1990,2,'As contas bancárias foram bloqueadas.',S=>{S.held=Math.round(Math.max(0,S.cash-8000)*.4);S.cash-=S.held;S.pend.push({t:'msg',h:'As contas foram bloqueadas',d:S.held?`Março de 1990. ${fm(S.held)} do seu caixa ficaram presos no banco. O dinheiro volta em setembro de 1991.`:'Março de 1990. O dinheiro de muita gente ficou preso no banco. Seu caixa era pequeno demais para ser afetado.'})}],
 
 [1991,8,'O banco devolveu o dinheiro bloqueado.',S=>{if(S.held){S.cash+=S.held;S.pend.push({t:'msg',h:'Seu dinheiro voltou',d:`O banco liberou ${fm(S.held)}.`});S.held=0}}],
 [1992,9,'Fim da reserva de mercado de informática. Tem mais PC nas casas.'],[1994,6,'Chegou o Real. As vendas crescem 20% por um ano.'],[1998,0,'As lan houses se espalharam. O público de PC cresceu.'],
 [2008,0,'Lojas digitais: sobra mais dinheiro por cópia vendida.'],
 [1999,0,'O dólar disparou. Licenças de console custam 30% a mais este ano.',S=>{S.flags.dolar=S.week+48;S.pend.push({t:'msg',h:'O dólar disparou',d:'Janeiro de 1999. Tudo que vem de fora ficou caro. As licenças de console custam 30% a mais por um ano.'})}],
 [1999,10,'Todo mundo fala do bug do milênio.',S=>{S.pend.push({t:'msg',h:'O bug do milênio',d:S.techs.length>8?'A equipe revisou todos os computadores e foi dormir tranquila. À meia-noite, nada aconteceu.':'Ninguém sabe se os computadores vão funcionar em janeiro. À meia-noite, a única coisa que parou foi a cafeteira.'});S.rp+=6}],
 [2001,5,'Racionamento de energia. O estúdio trabalha de janela aberta.',S=>{const c=700*sc(S);if(S.cash>c*6){S.cash-=c;S.pend.push({t:'msg',h:'Racionamento de energia',d:`Junho de 2001. Você alugou um gerador por ${fm(c)}, e a equipe não parou.`})}else{S.gas=Math.max(10,S.gas-25);S.pend.push({t:'msg',h:'Racionamento de energia',d:'Junho de 2001. Sem dinheiro para um gerador, a equipe trabalhou no calor e no escuro. O gás caiu.'})}}],
 [2006,0,'Seu estúdio fez 20 anos. Teve bolo em formato de cartucho.',S=>{S.gas=100;S.fans=Math.round(S.fans*1.05);S.pend.push({t:'msg',h:'Vinte anos de estúdio',d:'Teve bolo em formato de cartucho e uma foto da garagem na parede. A equipe está descansada, e os fãs mandaram cartas.'})}],
 [2016,0,'Seu estúdio fez 30 anos.',S=>{S.gas=100;S.pend.push({t:'msg',h:'Trinta anos de estúdio',d:'Crianças que jogaram seu primeiro jogo hoje trabalham com você. E ainda tem meio século de história pela frente.'})}],
 [2020,2,'A equipe foi trabalhar de casa, e as pessoas passaram a jogar mais.',S=>{S.flags.casa=S.week+64;S.gas=Math.max(20,S.gas-15);S.pend.push({t:'msg',h:'Todo mundo em casa',d:'Março de 2020. A equipe passou a trabalhar de casa, cada um no seu canto. As pessoas estão jogando mais: vendas 25% maiores por mais de um ano.'})}],
 [2026,0,'Seu estúdio fez 40 anos.',S=>{S.gas=100;S.pend.push({t:'msg',h:'Quarenta anos de estúdio',d:'A garagem ainda está lá, com o mesmo portão. O mundo inteiro espera um certo jogo em novembro. Depois dele, começa a parte da história que ninguém escreveu ainda.'})}]];
/*{{NOVIDADES}}*/
/*{{FUTURO}}*/
/*{{EVENTOS}}*/
LINE.forEach(l=>{l[3]=l[3]||null;l[4]=/^Seu estúdio/.test(l[2])?0:1});
/*{{MENTE}}*/
/*{{ESTUDIOS}}*/
/*{{REVISTA}}*/
/*{{ESCOLA}}*/
/*{{FORMATURA}}*/
/*{{VIDA}}*/
/*{{HISTORIAS}}*/
/*{{INFANCIA}}*/
/*{{RUMO}}*/
/*{{TITULOS}}*/
/*{{CIDADE}}*/
/*{{COLA}}*/
/*{{AUTO}}*/
/*{{TRAPACA}}*/
/*{{CENTRAL}}*/
const fm=n=>{const a=Math.abs(n),s=n<0?'−':'';return s+'R$\u00a0'+(a>=1e9?(a/1e9).toLocaleString('pt-BR',{maximumFractionDigits:2})+' bi':a>=1e6?(a/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mi':a>=1e5?Math.round(a/1e3)+' mil':Math.round(a).toLocaleString('pt-BR'))};
const fn=n=>n>=1e9?(n/1e9).toLocaleString('pt-BR',{maximumFractionDigits:2})+' bi':n>=1e6?(n/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mi':n>=1e5?Math.round(n/1e3)+' mil':Math.round(n).toLocaleString('pt-BR');
const monthly=S=>Math.round((OF[S.office].m+S.staff.reduce((a,p)=>a+p.pay,0))*(1-.02*nOng(S,'verde'))*(psE(S)?.c||1));
const custoTe=(S,t)=>Math.round(t.c*(1-.08*nivelNeg(S,'lab')));
const CUP=[];for(let y=1986;y<2067;y+=4)CUP.push(y);
/* a semana, as surpresas e, no fim, a fila de avisos passada a limpo */
function tick(S){const y=year(S),r=passo(S);if(!S.over){semanaRua(S);semanaSurp(S);if(year(S)!==y){anoMu(S);retro(S)}peneira(S)}return r}
function passo(S){if(S.over)return[];if(S.sem)return tickSem(S);S.week++;let out=[];const inv=S.flags.inv>S.week?.9:1;
 for(const s of S.sales){const u=s.plan[s.i++]||0,g=S.games.find(g=>g.wk===s.wk&&g.name===s.name),m=u*s.net*inv;s.hist.push(u);S.cash+=m;if(g){g.units+=u;g.money+=m;S.fans+=Math.round(u*(s.gr?.2:1)*Math.max(-.02,(g.score/10-.42)*.14*(s.ff||1)));const e=S.series[g.root||g.name];if(e)e.fans=Math.round((e.fans||0)+u*.06)}}
 S.fans=Math.max(0,Math.round(S.fans*(1-.0016*(1-.12*nivelNeg(S,'parque'))*Math.min(3,S.fans/(25e5+Math.max(0,yf(S)-2026)*3e5)))));S.sales=S.sales.filter(s=>s.i<s.plan.length);rivalWeek(S);semanaEst(S);semana(S);vidaEquipe(S);semanaCid(S);if(S.prop&&S.week>S.prop.until)S.prop=null;
 if(S.week%4===0){S.cash-=monthly(S);const y=year(S),m=month(S),Y=yf(S);for(const[a,b,t,f]of LINE)if(a===y&&b===m){news(S,t);f?f(S):S.pend.push({t:'toast',a:'mun',k:kindOf(t),d:t})}
  for(const[k,p]of Object.entries(PL))if(!p.own&&!S.off.includes(k)&&Y>=p.z+(p.ex||0)){S.off.push(k);news(S,`Os estúdios pararam de fazer jogos para ${p.n}.`);S.pend.push({t:'toast',a:'mun',i:1,d:`Os estúdios pararam de fazer jogos para ${p.n}.`})}
  for(const e of Object.values(S.series))if(S.week-e.last>200)e.fans=Math.round((e.fans||0)*.97);
  if(m===(y===2022?10:5)&&CUP.includes(y)&&S.week>4){S.trend={g:'esporte',z:S.week+16};const t='Ano de Copa: jogos de esporte estão na moda até setembro.';news(S,t);S.pend.push({t:'toast',a:'mun',i:1,d:t})}
  mundoMes(S,y,m);mesNovo(S,y,m);mesGrupo(S,y,m);mesVida(S,y,m);if(S.cid)mesCid(S,y,m);if(m===11)awards(S);if(y===2026&&m===11&&!S.flags.fim)S.flags.fim=1,S.pend.push({t:'marco'});if(y===2066&&m===11&&!S.flags.fim2){S.flags.fim2=1;S.pend.push({t:'end'})}if(m===0)portas(S,y)}
 if(S.week%12===0)S.cands=null;
 if(S.trend&&S.week>=S.trend.z)S.trend=null;
 if(!S.trend&&S.week>40&&R()<.012){S.trend={g:pick(gks(S)),z:S.week+44};const t=`Moda nova: agora todo mundo quer jogo de ${low(S.trend.g)}.`;news(S,t);S.pend.push({t:'toast',a:'mun',i:1,d:t})}
 if(S.dev){out=work(S);if(S.dev&&!S.dev.ready&&chk(S,'p_rap'))out.push(...work(S))}
 else if(S.job){S.job.left--;S.gas=cl(S.gas-.4,0,100);if(S.job.left<=0){S.cash+=S.job.pay;S.rp+=1;S.pend.push({t:'toast',d:`Bico entregue: ${fm(S.job.pay)} no caixa.`});S.job=null}}
 else if(S.port){S.port.left--;S.gas=cl(S.gas-.6,0,100);S.rp+=.1*S.staff.length;if(S.port.left<=0)portDone(S)}
 else if(S.build){S.build.wk++;S.gas=cl(S.gas-.5,0,100);S.rp+=.1*S.staff.length;if(S.build.wk>=S.build.tot)conLaunch(S)}
 else{S.gas=cl(S.gas+(S.flags.gato?6:4)+(S.flags.quatro?2:0),0,100);S.rp+=.1*S.staff.length}
 for(const c of S.cons){const u=Math.round(base(c.id,yf(S))*1000);if(u>c.units){S.cash+=(u-c.units)*5;c.units=u}if(u&&S.week%4===0)S.cash+=u*.03;if(!u&&!c.off){c.off=1;S.pend.push({t:'msg',x:1,h:`${c.name} saiu de linha`,d:`Foram ${fn(c.units)} aparelhos vendidos. Se quiser, já dá para pensar no próximo.`})}}
 unlock(S);if(S.dev&&S.dev.hype>0)S.dev.hype=Math.max(0,S.dev.hype-.6);
 if(S.wish&&S.week>S.wish.until)S.wish=null;
 if(S.prom&&S.week>S.prom.until){S.fans=Math.round(S.fans*.94);S.pend.push({t:'toast',d:`Você prometeu ${S.prom.n} e não cumpriu. Parte dos fãs foi embora.`});S.prom=null}
 letters(S);life(S);dirige(S);
 const p=S.flags.pir;if(p&&S.week>=p.at){delete S.flags.pir;const l=S.sales[S.sales.length-1];if(l&&l.wk===p.wk)S.pend.push({t:'ev',id:'pirata',name:p.name})}
 trapaca(S,1);goals(S);
 if(!S.cid&&S.cash<-4000*sc(S)){if(!S.flags.tio){S.flags.tio=1;const v=12000*sc(S);S.cash+=v;S.pend.push({t:'msg',h:'O caixa zerou',d:`Seu tio emprestou ${fm(v)} e pediu para você tomar jeito. Ele não vai emprestar de novo.`})}else{S.over=1;S.pend.push({t:'over'})}}
 return out}
function goals(S){for(const g of GO)if(!S.done.includes(g[0])&&g[2](S)){S.done.push(g[0]);S.rp+=g[3];S.pend.push({t:'toast',d:`Meta cumprida: “${g[1]}”. Mais ${g[3]} ideias.`})}}
const JOB=['Sistema de caixa para a padaria','Cadastro de clientes da locadora','Folha de ponto da oficina','Controle de estoque da farmácia','Site da imobiliária'];
const job=S=>({n:JOB[Math.floor(S.week/4)%(yf(S)<1997?4:5)],left:4,pay:Math.round((1500+S.staff.length*500)*sc(S)*.8*(1+(yf(S)-1986)*.05)/100)*100});
marcaH();
return{REG,REGK,LUG,VON,SEG,LAC,MGE,mundo,terD,sitiosMu,cidMu,ehG,artN,artD,CENAS,SINAIS,FINAIS,NAF,pG,botG,nomeG,idG,vivaG,papelG,lacosG,lookG,sabeG,conheceG,txG,proxMu,anoMu,nasceMundo,sementeN,vontadeG,custoAnda,podeAnda,andaMu,epilogo,destinoMu,ecoDe,juntaVis,trava,ligaG,novoFio,montaC,ctxF,cabeC,passoF_,resMu,AVA,avS,modoA,guarda,areaAv,peneira,retro,RUA,TEMP,METC,SURP,SURC,condR,nasceR,tocaR,txR,temporada,trocaB,metasA,metasT,andaM,okM,premM,tocaS,efR,PREFA,abertoV,paqsV,casoV,FASEP,SON,garP,climaP,candV,somePaq,entraPaq,viraAmigo,beijaP,comecaNam,voltaEx,canalN,CANAL,podeConh,PROG,chBeijo,chNam,chVolta,ANEL,LUGP,temAnel,temLug,podePedir,custoPed,chPed,pedeCas,REGC,mesAmor,acasoA,CAR,FAC,CRI,PRA,PAI,PAK,VISTO,ABR,AT_T,RIT_T,ENTR,NCR,SOVC,faltaC,nivC,salT,vagasT,vagaT,criseT,contrataT,saiT,fazT,custoFac,chFac,entraFac,temDip,hobJ,largaEst,podeSair,valeEst,fechaEst,vendeSe,precoEs,custoAb,abreEst,barI,evP,exc,custoCr,chCr,riscoCr,faltaCr,cometeC,mesesT,acusa,prende,fazPr,solta,foge:fugaV,perto,foraV_,aoP,linP,linV,custoVs,chVs,cidV,pedeV,mudaPais,visitaBr,vaiBr,psE,longeE,psV,custoLev,falProm,cabeH,CNQ,NPC,lookN,npcL,HI,HIA,HII,HB,nivH,treina,DZ,temD,cuida,PST,temR,posta,RIT,podeEv,tx,abreInf,anoNovoInf,respondeInf,melhorInf,pulaInf,fechaInf,anoInf,LUI,CQ,CQT,vigiaCq,pontosX,nmV,CHA,CHK,chk,chv,PREC,presetCh,aplicaCh,areaP,autoOk,dicaP,trapaca,mudaJa,somaCh,somaF,vidaNova,faixaV,separa,contaVida:utilV,criaVida,BE,TIR,ATV,PAC,VIA,FES,FAX,REL:ROT,rotV,zv,cV,idV,idadeV,vivos,deK,parV,filhos,peV,temB,confV,moraC,patri,contasV,coleta,precoB,podeB_,compraB,vendaB,vendeB,mudaL,aporte,custoAt,fazAt,podeVia,custoVia,viaja,maxHo,conhece,namora,podeCasa,casaV,separa,podeFi,terFilho,custoPa,podePa,acoesP,fazPa,empregaV,partida,herdeiros,herda,melhorH,talV,utilV,VE_,LUF,TEF,FX,FXD,LIVF,DIF,PAF,QUER,AGI,podeAg,agirAl,alu,fichaAl,mediaH,lugaresF,custoLu,gostoT,anfitrioes,oradores,planoPadrao,planeja_,melhorPlano,passoF,respF,avancaF,acoesF,autoForma,encerraF,melhorF,melhorDip,vagaF,custoE,tipoEx,quemEx,util,melhorOpcao,autoResp,elegeRev,ritmo,limiteB,GR,TER,rua,chaoT,BT,ERC,RCI,rci,custoCid,fund,convida,fundaCid,poe,podeB,custoB,constroi,amplia,derruba,vagasM,empregos,talento,indice,posto,lugar,TAX,OBR,contas,noP,mor,FAMP,POD,podeP,usaP,jeito,JEI,tetoI,DIP,custoDip,podeDip,dip,DIS,joga_,PROP,vota,CE,cM,pontosCid,NQ,TR,SO,animo,idade,nomeC,deQuem,candidatos,contrata,enche,lembra,gosta,est,valorEst,custoEst,investe,vendeP,sugere,trocaDono,novoEstudio,PLN,NEG,custoNeg,nivelNeg,diretores,abreNeg,cresceNeg,trocaDir,vendeNeg,DEL,propostas,aprova,direcao,ME,LI,TOM,ELO,DEF,PIS,verdade,alcance,custoRev,melhorMe,fundaRev,donoDe,nomeO,jogaHora,parecer,notaDe,pesoRev,subirMe,criticos,EN,DI,totProf,fundaEsc,sobeEsc,ONG,APN,XPO,custoAp,apoia,nOng,custoTe,montaEd,fechaEd,escala,LIV,ler,livrosDe,visao,lic,sc,sedeOk,melhorEst,melhorFase,melhorCor,preve,melhorOnde,melhores,completa,melhorPreco,ES,HYT,ST,RC,FA,CAT,ART,MO,ANO,OPS,TROF,FE,esp,estilos,rcPares,faseQ,fv,fase,ref$,valor,demanda,palpite,modos,custoEd,setPreco,custoCapa,nomes,ideia,PESQ,pesquisar,opsDe,op,entrevista,opsEnt,pergunta,responder,nivelImp,VE,recentes,copaJoga,festival,feira,DISP,val,doAno,bate,GM,gks,orig,capaBonus,HITS,linha,quem,forca,any:id=>!!(EV[id].x||GEV[id]||id==='pirata'),RV,rv,rst,rivals,MODE,buy,price,raid,raidCost,chart,hall,CATS,portTo,portCost,port,busy,finalScore,rank,legacy,netOf,low,gn,hk,HY,ideal,CR,CH,MD,FM,tc,can,sw,train,swap,unlock,topL,lvOf,learnt,seqs,parts,conCost,conQ,conNeed,conStart,up,sync,K,KN,GE,GK,TH,PL,SZ,TE,OF,MK,GO,EV,year,yf,date,base,plats,fit,mult,person,fresh,news,costOf,start,release,choose,tick,job,monthly,fm,fn,rate,MES,cl,pick,goals}
})();
