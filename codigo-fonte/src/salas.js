/* ============================================================
   AS SALAS E A ROTINA
   Cada sala é uma escolha só: o que é e de que jeito. O espaço é
   pouco, então escolher uma é deixar outra para depois. A rotina é
   da equipe: férias, gripe e curso acontecem sozinhos, e você só
   decide a regra da casa.
   ============================================================ */
/* efeitos por nível: g j h s talento da área, bug defeitos a menos, mkh campanha rende mais, mkc campanha custa menos, hyd a expectativa dura,
   gas descanso, doe menos doença, fer férias melhores, apr aprendem sozinhos, tre treino mais barato, rp ideias, tec técnicas mais baratas,
   car cartas rendem fãs, fic pistas completas, cor2 mais gente escrevendo, onl jogo vende por mais tempo, pat correção rápida, tes teste melhor */
const SAL={
 som:{n:'Estúdio de som',a:1986,c:2200,co:'#3457c9',d:'Espuma na parede e uma luz vermelha escrito “gravando”.',j:[['Banda ao vivo','Som 8% melhor por nível. A trilha faz barulho na imprensa',{s:.08,mkh:.03}],['Teclados e gravadores','Som 6% melhor por nível. Custa menos',{s:.06},.6]]},
 arte:{n:'Ateliê de arte',a:1986,c:2200,co:'#c5341c',d:'Tinta no chão, referência no teto e um boneco de madeira que muda de pose.',j:[['Pintura e modelo','Gráficos 8% melhores por nível',{g:.08}],['Mesa de luz e lápis','Gráficos 6% melhores por nível. Custa menos',{g:.06},.6]]},
 rot:{n:'Sala de roteiro',a:1986,c:2000,co:'#8f5a00',d:'Uma mesa redonda e uma parede inteira de papel colado.',j:[['Parede de papéis','História 8% melhor por nível',{h:.08}],['Biblioteca com poltrona','História 6% melhor por nível, e a equipe descansa lendo',{h:.06,gas:.25}]]},
 prot:{n:'Oficina de protótipos',a:1986,c:2400,co:'#0b7470',d:'Papelão, fita, cabo solto e uma ideia por hora.',j:[['Maquetes de papel','Jogabilidade 8% melhor por nível',{j:.08}],['Cabos e gambiarras','Jogabilidade 6% melhor por nível, e sobram ideias',{j:.06,rp:.08}]]},
 test:{n:'Sala de testes',a:1986,c:1800,co:'#6a5a86',d:'Três cadeiras, um caderno e a ordem de não ajudar ninguém.',j:[['Crianças do bairro','Defeitos aparecem 14% menos por nível, e o teste com o público rende o dobro',{bug:.14,tes:1}],['Gente que lê o manual','Defeitos aparecem 22% menos por nível',{bug:.22}]]},
 copa:{n:'Copa com sofá',a:1986,c:1500,co:'#b5643c',d:'Onde os melhores jogos começam, com a boca cheia.',j:[['Comida de verdade','A equipe cansa menos e adoece menos',{gas:.45,doe:.18}],['Rede e silêncio','As férias rendem mais, e a gripe passa longe',{gas:.25,doe:.25,fer:.3}]]},
 aula:{n:'Sala de treino',a:1987,c:2000,co:'#2f9e5b',d:'Um quadro, uma pessoa que sabe e outra que pergunta.',j:[['Oficina toda sexta','Todo mês, alguém aprende alguma coisa',{apr:1}],['Estante técnica','Treinos e mudanças de carreira 12% mais baratos por nível',{tre:.12}]]},
 banc:{n:'Bancada de pesquisa',a:1987,c:2400,co:'#1f8f85',d:'Nada aqui funciona ainda. É esse o assunto.',j:[['Bagunça organizada','Mais ideias toda semana',{rp:.22}],['Caderno de anotações','Técnicas 9% mais baratas por nível',{tec:.09}]]},
 div:{n:'Sala de divulgação',a:1988,c:2200,co:'#d9893f',d:'Três telefones, e os três tocando.',j:[['Telefone que não para','Campanhas rendem 14% mais por nível',{mkh:.14}],['Parede de recortes','Campanhas 10% mais baratas, e a expectativa dura mais',{mkc:.1,hyd:.2}]]},
 corr:{n:'Sala das cartas',a:1986,c:1400,co:'#c0487f',d:'Uma mesa grande, um abridor de envelopes e tempo.',j:[['Respostas à mão','Responder cartas rende 40% mais fãs por nível',{car:.4}],['Fichário de pistas','As cartas contam mais sobre o gosto do público, e mais gente escreve',{fic:.22,cor2:1}]]},
 capt:{n:'Captura de movimento',a:1995,c:4200,co:'#4a5578',d:'Alguém de macacão com bolinhas, lutando contra o ar.',j:[['Atores e dublês','Gráficos e jogabilidade 4% melhores por nível',{g:.04,j:.04}],['Dança e teatro','Gráficos e história 4% melhores por nível',{g:.04,h:.04}]]},
 serv:{n:'Sala dos servidores',a:1999,c:4200,co:'#26303c',d:'Faz frio, faz barulho e ninguém sabe qual cabo é qual.',j:[['Sempre no ar','Os jogos vendem por mais tempo',{onl:.05}],['Equipe de plantão','Correções saem na metade do tempo, e o jogo com defeito perde menos',{pat:.28,onl:.02}]]}};
const VAGAS_S=[1,2,4,6,8,10],NSAL=[0,1,1.75,2.4];
const nivS=(S,k)=>S.sl?.[k]?.l||0,salX=(S,e)=>{let v=0;for(const k in S.sl||{}){const x=SAL[k]?.j[S.sl[k].j][2][e];if(x)v+=x*NSAL[S.sl[k].l]}return v};
const custoSala=(S,k,j=S.sl[k]?.j??0,n=(S.sl[k]?.l||0)+1)=>Math.round(SAL[k].c*(SAL[k].j[j][3]||1)*[0,1,2.6,6][n]*sc(S)/100)*100;
const vagasS=S=>VAGAS_S[S.office]-Object.keys(S.sl||{}).length;
const podeSala=(S,k)=>{const n=nivS(S,k);if(n>2)return'No máximo';if(!n&&vagasS(S)<1)return'Falta espaço';if(!n&&SAL[k].a>yf(S))return`A partir de ${SAL[k].a}`;if(n&&S.office<n)return'Precisa de um lugar maior';return''};
function fazSala(S,k,j){const n=nivS(S,k);if(podeSala(S,k))return 0;const c=custoSala(S,k,n?S.sl[k].j:j);if(S.cash<c)return 0;S.cash-=c;if(n)S.sl[k].l++;else S.sl[k]={l:1,j:j|0,w:S.week};S.sl[k].c=(S.sl[k].c||0)+c;news(S,n?`${SAL[k].n}: a sala cresceu.`:`O estúdio ganhou uma sala nova: ${SAL[k].n.toLowerCase()}.`);for(const p of S.staff)enche(p,5,6);return 1}
function tiraSala(S,k){const s=S.sl[k];if(!s)return 0;const v=Math.round(s.c*.3);S.cash+=v;delete S.sl[k];return v}
const mesSalas=S=>Object.keys(S.sl||{}).reduce((a,k)=>a+SAL[k].c*.022*NSAL[S.sl[k].l]*sc(S),0);
/* talento de cada área: técnicas, salas e, no jogo, o motor */
const tcS=(S,p)=>Math.round(tc(p)*(1-Math.min(.36,salX(S,'tre')))),swS=(S,j)=>Math.max(2,Math.round(sw(j)*(1-Math.min(.36,salX(S,'tre')))));
const mkS=(S,m)=>({c:Math.round(m.c*(1-Math.min(.3,salX(S,'mkc')))/50)*50,h:Math.round(m.h*(1+salX(S,'mkh')))});

/* ---------- a rotina ---------- */
const ROT_F=[['Quando a pessoa quiser','Quem cansa, para. Pode ser no meio do projeto'],['Só entre um jogo e outro','A equipe espera a hora certa, até onde der'],['Deixar para depois','Ninguém para. O corpo cobra mais tarde']],ROT_J=[['Normal','Oito horas e um café'],['Flexível','Cada pessoa faz o seu horário. Rende 4% menos e cansa bem menos'],['Puxada','Rende 10% mais. Cansa, adoece e lembra']],ROT_C=[['Nenhum','Quem quiser aprender, aprende sozinho'],['Um por vez','Uma pessoa a cada poucos meses faz um curso'],['Sempre alguém','Sempre tem alguém estudando fora']];
const NOVART=()=>({fe:0,jo:0,cu:0});
const fora_p=(S,p)=>!!p.fo&&p.fo.a>S.week,MOTF={fer:'de férias',doe:'com gripe',cur:'em um curso'};
/* quem está trabalhando na equipe da vez. FRA é 0 na equipe principal */
let FRA=0;const naEq=p=>(p.fr||0)===FRA,eqN=S=>S.staff.filter(naEq).length,ativo=(S,p)=>naEq(p)&&!fora_p(S,p);
const FERIAS=['voltou com cor de sol','voltou falando de um rio','voltou com queijo para todo mundo','voltou sem saber que dia era','voltou com três ideias e uma rede','voltou dormindo melhor'],CURSOS=['um curso de luz e sombra','uma oficina de roteiro','um curso de som, em outra cidade','uma semana de matemática para jogos','um curso de liderança com biscoito','uma oficina de animação'];
function semanaRot(S){if(S.sem)return;const E=S.staff.filter(p=>p.m),r=S.rt||(S.rt=NOVART());if(!E.length)return;const m=month(S),d=S.dev,D=(p,t,pq='',k='')=>diario(S,`${p.n} ${t}`,pq,k);
 for(const p of E){if(p.fo&&p.fo.a<=S.week){const f=p.fo;delete p.fo;if(f.k==='fer'){p.m.uf=S.week;enche(p,0,70*(1+salX(S,'fer')));for(let i=1;i<6;i++)enche(p,i,14*(1+salX(S,'fer')));lembra(S,p,'Tirou férias de verdade',4);if(R()<.3)S.rp+=2;D(p,pick(FERIAS),'descansou')}else if(f.k==='cur'){const k=K.reduce((a,c)=>p[c]>p[a]?c:a,'g');p[k]=+cl(p[k]+.45,0,12).toFixed(2);if(R()<.3&&p.lv[p.job]<5){p.lv[p.job]++;unlock(S)}enche(p,3,55);enche(p,5,14);lembra(S,p,`Fez ${f.t}, por conta do estúdio`,5);D(p,`voltou de ${f.t}`,'queria aprender','bom')}else{enche(p,0,22);D(p,'voltou, com a voz ainda estranha','a gripe passou')}continue}
  if(p.fo)continue;if(p.m.uf===undefined)p.m.uf=S.week-Math.round(R()*30);const aus=S.staff.filter(x=>fora_p(S,x)).length,lim=Math.max(1,Math.floor(S.staff.length*.3)),ds=S.week-p.m.uf;
  // gripe: cansaço, inverno e noites viradas chamam. Copa boa espanta
  const pr=.0034*(p.m.q[0]<30?2.2:p.m.q[0]<50?1.3:.8)*(S.gas<35?1.5:1)*(m>4&&m<8?1.6:1)*(r.jo===2?1.5:r.jo===1?.75:1)*(ds>96?1.5:1)*Math.max(.25,1-salX(S,'doe'));
  if(aus<lim&&R()<pr){p.fo={a:S.week+1+Math.floor(R()*2.4),k:'doe'};enche(p,0,12);const o=amigos(p,E.filter(x=>!x.fo))[0];if(o&&(p.m.am[o.id]||0)>20){junto(p,o,7);D(p,`ficou em casa, com gripe. ${o.n} levou sopa`,'')}else D(p,'ficou em casa, com gripe','');continue}
  // férias: cada política tem o seu jeito
  const meio=d&&!d.ready&&d.wk>3&&!p.fr,quer_=ds>44&&(p.m.q[0]<55||ds>66);if(quer_&&aus<lim){const ok=r.fe===0?R()<(p.m.q[0]<35?.3:.12):r.fe===1?(!meio?R()<.4:ds>92&&R()<.1):ds>150&&R()<.02;if(ok&&!(d?.crunch&&!p.fr)){p.fo={a:S.week+3,k:'fer'};D(p,'saiu de férias',p.m.q[0]<40?'estava no limite do cansaço':'já era hora');continue}}
  if(r.fe===2&&ds>96&&ds%48===0){lembra(S,p,'Faz anos que não tira férias',-6);enche(p,0,-14)}
  if(r.fe===1&&meio&&ds>78&&d.wk>d.tot*.7&&S.week>(S.flags.pfe||0)&&!S.pend.some(q=>q.t==='ev')&&R()<.05){S.flags.pfe=S.week+110;S.pend.push({t:'ev',id:'ferias',pid:p.id,n:p.n,m:Math.round(ds/4)});continue}
  // curso: quem anda sem novidade vai primeiro
  if(r.cu&&aus<lim&&!E.some(x=>x.fo?.k==='cur')&&S.week>(r.nc||0)&&p===E.filter(x=>!x.fo).sort((a,b)=>a.m.q[3]-b.m.q[3])[0]){const c=custoCurso(S);if(S.cash>c*8){S.cash-=c;r.nc=S.week+(r.cu===2?4:20);p.fo={a:S.week+3,k:'cur',t:pick(CURSOS)};D(p,`foi fazer ${p.fo.t}`,'queria aprender')}}}
 if(S.week%4===1){const a=salX(S,'apr');if(a&&R()<.45*a){const p=pick(E),k=pick(K);p[k]=+cl(p[k]+.12,0,12).toFixed(2);enche(p,3,14);D(p,`aprendeu ${{g:'um truque de luz',j:'um jeito novo de fazer o pulo',h:'a cortar um diálogo pela metade',s:'a gravar chuva com arroz'}[k]} na sala de treino`,'')}}
 S.gas=cl(S.gas+salX(S,'gas')+(r.jo===1?.35:r.jo===2?-.45:0),0,100);S.rp+=salX(S,'rp')*Math.sqrt(S.staff.length)}
const custoCurso=S=>Math.round(520*sc(S)**.92/50)*50,jornada=S=>[1,.96,1.1][S.rt?.jo||0];
EV.ferias={x:1,t:(S,p)=>`${p.n} trouxe uma foto da praia`,d:(S,p)=>`Colou no monitor, sem dizer nada. Faz ${p.m>12?`${p.m} meses`:'mais de um ano'} que não tira férias, e o jogo está quase pronto.`,o:[['Vai agora. O jogo espera','Três semanas a menos de uma pessoa, e a equipe vê',(S,d,p)=>{const e=acheP(S,p);if(!e)return'A foto continua no monitor.';e.fo={a:S.week+3,k:'fer'};lembra(S,e,'Você liberou as férias no meio do aperto',12);for(const x of S.staff)if(x!==e)enche(x,5,8);return`${p.n} deixou um bilhete com todas as senhas e um coração torto.`}],['Só mais um pouco, com pagamento em dobro','Paga dois salários. O cansaço continua',(S,d,p)=>{const e=acheP(S,p);if(!e)return'A foto continua no monitor.';S.cash-=e.pay*2;enche(e,5,24);enche(e,0,-10);lembra(S,e,'Trocou as férias por dinheiro',1);return'A foto continua no monitor.'}],['Agora não dá','Sinceridade tem preço',(S,d,p)=>{const e=acheP(S,p);if(e){lembra(S,e,'Você negou as férias',-12);enche(e,0,-16)}return`${p.n} tirou a foto do monitor e guardou na gaveta.`}]]};
