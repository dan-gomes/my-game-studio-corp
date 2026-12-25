/* ============================================================
   A MENTE DOS BOTS
   Toda pessoa do jogo pensa do mesmo jeito: equipe, alunos, críticos,
   donos de estúdio, prefeitos e moradores. Ela tem necessidades, traços,
   gostos, um sonho, amizades e memória. Para decidir, dá valor a cada
   opção, sorteia entre as melhores e guarda o motivo.
   ============================================================ */
const NQ=['Descanso','Amizade','Reconhecimento','Curiosidade','Propósito','Segurança'];
const NQR=['estava no limite do cansaço','sentia falta de companhia','queria que alguém notasse o seu trabalho','não aguentava mais fazer a mesma coisa','queria que o trabalho valesse a pena','andava com medo do amanhã'];
// p: completa a frase "porque...". q: o que gasta mais ou menos rápido. o: peso em cada tipo de opção
const TR={
 teima:{n:'Cabeça-dura',p:'é cabeça-dura',o:{mudar:-1,criar:.5,brigar:.4,copiar:-.8}},
 coracao:{n:'Coração mole',p:'tem coração mole',o:{ajuda:1,brigar:-.8,social:.3}},
 capricho:{n:'Perfeccionismo',p:'só sossega quando fica perfeito',q:[0,0,.2],o:{trabalho:.6,copiar:-.8,solo:.3}},
 pavio:{n:'Pavio curto',p:'tem pavio curto',o:{brigar:1.1}},
 gente:{n:'Gente fina',p:'faz amizade até com a cafeteira',o:{social:.8,brigar:-.6}},
 ambicao:{n:'Ambição de sobra',p:'quer chegar longe',q:[0,0,.4],o:{risco:.5,vaidade:.6,lider:.5}},
 curioso:{n:'Curiosidade sem fim',p:'não resiste a uma novidade',q:[0,0,0,.4],o:{estudo:.8,mudar:.4,criar:.3}},
 timidez:{n:'Timidez',p:'prefere ficar no próprio canto',o:{social:-.5,solo:.7,vaidade:-.6,lider:-.6}},
 piada:{n:'Vive de piada',p:'perde o amigo, mas não perde a piada',o:{festa:.7,social:.4}},
 madruga:{n:'Acorda com o galo',p:'rende mais de manhã cedo',q:[-.2],o:{trabalho:.4,festa:-.4}},
 coruja:{n:'Só funciona à noite',p:'só tem ideia boa depois da meia-noite',o:{solo:.3,festa:.5,trabalho:.2}},
 elefante:{n:'Memória de elefante',p:'nunca esquece nada',o:{tradicao:.4}},
 nuvem:{n:'Cabeça nas nuvens',p:'vive sonhando acordado',o:{criar:.9,trabalho:-.3}},
 chao:{n:'Pé no chão',p:'gosta de pisar em terra firme',o:{seguro:.9,risco:-.7}},
 rebelde:{n:'Rebeldia',p:'não aceita ordem calado',o:{mudar:.5,risco:.5,tradicao:-.6,brigar:.3}},
 lider:{n:'Jeito para liderar',p:'leva jeito para juntar gente',o:{lider:1.1,ajuda:.2}},
 mestre:{n:'Nasceu para ensinar',p:'adora explicar as coisas',o:{ensinar:1.1,ajuda:.4}},
 pressa:{n:'Pressa',p:'não sabe esperar',o:{risco:.4,trabalho:.3,estudo:-.3}},
 calma:{n:'Calma de monge',p:'nunca perde a calma',q:[-.15,-.1,-.15,0,0,-.2],o:{brigar:-.9,solo:.2}},
 coragem:{n:'Coragem',p:'não tem medo de errar',o:{risco:.9,seguro:-.5}},
 medo:{n:'Medo de mudança',p:'gosta das coisas como estão',q:[0,0,0,0,0,.3],o:{mudar:-1,seguro:.6}},
 crenca:{n:'Superstição',p:'acredita em sinais',o:{tradicao:1}},
 mao:{n:'Mão aberta',p:'divide tudo o que tem',o:{ajuda:.7,festa:.3}},
 vaca:{n:'Mão de vaca',p:'não gasta um centavo à toa',o:{seguro:.5,festa:-.5,ajuda:-.3}}};
const NAOJ=[['coragem','medo'],['chao','nuvem'],['mao','vaca'],['madruga','coruja'],['gente','timidez'],['calma','pavio'],['teima','calma'],['rebelde','medo']];
const SO={infancia:{n:'Fazer o jogo da infância',d:'Um jogo com o tema preferido.'},estudio:{n:'Abrir o próprio estúdio',d:'Um dia, com o próprio nome na porta.'},escola:{n:'Ensinar a próxima geração',d:'Dar aula em uma escola de games.'},premio:{n:'Subir ao palco e ganhar um troféu',d:'Já ensaiou o discurso no espelho.'},chorar:{n:'Fazer alguém chorar com uma história',d:'De emoção. De preferência.'},radio:{n:'Ouvir a própria trilha no rádio',d:'Um jogo com som inesquecível.'},grande:{n:'Fazer o jogo mais vendido do país',d:'Primeiro lugar das paradas.'},espaco:{n:'Ver a Terra do espaço',d:'Trabalhar em órbita, com janela.'},levar:{n:'Levar games a quem nunca jogou',d:'As ONGs do estúdio podem ajudar.'},critica:{n:'Escrever para uma revista',d:'Uma coluna, nem que seja pequena.'},amigos:{n:'Ter a mesa cheia de amigos',d:'Três amizades de verdade.'},legado:{n:'Deixar algo que dure cem anos',d:'Um jogo entre os maiores da história.'}};
const SOBRE=['Moreira','Nogueira','Tavares','Figueira','Sampaio','Brandão','Cardoso','Pimenta','Valadares','Serrano','Quintela','Barros','Lacerda','Peixoto','Amorim','Falcão','Ribeirinho','Teles','Monteiro','Severo','Vilela','Aragão','Batista','Couto','Dantas','Esteves','Fontes','Guerra','Leitão','Macedo','Naves','Oliva','Paiva','Rangel','Salgado','Toledo','Uchoa','Veloso','Xavier','Zanetti','Kuhn','Yamada','Potiguara','Tupinambá','Okoro','Haddad','Rossi','Nakamura'];
const idade=(S,p)=>year(S)-(p.na||year(S)-30);
const umSonho=S=>pick(Object.keys(SO).filter(k=>k!=='espaco'||yf(S)>2035));
function mente(S,p,a){S.nid=(S.nid||0)+1;p.id=S.nid;p.na=year(S)-(a||Math.round(rnd(19,33)));const t=[];while(t.length<(R()<.4?3:2)){const x=pick(Object.keys(TR));if(!t.includes(x)&&!NAOJ.some(([a,b])=>a===x&&t.includes(b)||b===x&&t.includes(a)))t.push(x)}
 p.m={t,q:NQ.map(()=>Math.round(rnd(48,90))),g:[pick(gks(S)),pick(Object.keys(TH))],so:umSonho(S),am:{},me:[],v:0};return p}
// alguém novo, com nome e sobrenome e talento próprio
function gente(S,o={}){const p=person(S);p.n=o.n||pick(FN);semBarba(p);p.u=pick(SOBRE);mente(S,p,o.a);if(o.f)for(const k of K)p[k]=+cl(p[k]*o.f,1,11).toFixed(1);return p}
const nomeC=p=>p.u&&!p.n.includes(' ')?p.n+' '+p.u:p.n;
const animo=p=>p.m?Math.round(.6*p.m.q.reduce((a,b)=>a+b,0)/6+.4*Math.min(...p.m.q)):60;
const enche=(p,i,v)=>{if(p.m)p.m.q[i]=Math.round(cl(p.m.q[i]+v,0,100))};
const gosta=(p,o,v)=>{if(!p?.m||!o?.id||p===o)return;const a=p.m.am;a[o.id]=Math.round(cl((a[o.id]||0)+v,-100,100));const k=Object.keys(a);if(k.length>9){k.sort((x,y)=>Math.abs(a[x])-Math.abs(a[y]));delete a[k[0]]}};
// amizade e raiva perdem força quando ninguém cuida delas
const esfria=p=>{const a=p.m.am;for(const k in a){const v=a[k]*(p.m.par==k?1:.965);if(Math.abs(v)<3)delete a[k];else a[k]=Math.round(v)}};
const junto=(p,o,v)=>{gosta(p,o,v);gosta(o,p,v)};
// v muda o que a pessoa sente por você
function lembra(S,p,t,v=0){if(!p?.m)return;const e=p.m.t.includes('elefante')?1.5:1;p.m.me.unshift([S.week,t,v]);p.m.v=Math.round(cl(p.m.v+v*e,-100,100));if(p.m.me.length>8){let i=p.m.me.length-1;for(let k=i;k>2;k--)if(Math.abs(p.m.me[k][2])<Math.abs(p.m.me[i][2]))i=k;p.m.me.splice(i,1)}}
// cada opção: k nome, b valor de partida, q necessidades que ela atende, t tipos, p outra pessoa, w peso extra com motivo pq
function pensar(p,ops){const m=p.m||{t:[],q:[60,60,60,60,60,60],am:{}},l=ops.filter(Boolean).map(o=>{let s=o.b||0,g=[.12,o.pq0||'deu vontade'];const c=(v,t)=>{s+=v;if(v>g[0])g=[v,t]};
  for(const i in o.q||{}){const d=(100-m.q[i])/100;c(d*d*o.q[i]*1.5,NQR[i])}
  for(const t of o.t||[])for(const r of m.t)c((TR[r].o[t]||0)*.55,TR[r].p);
  if(o.p){const a=(m.am[o.p.id]||0)/100*(o.am??1);c(a*.7,o.am<0?`não engole ${o.p.n}`:`gosta muito de ${o.p.n}`)}
  if(o.w)c(o.w,o.pq);return{o,s:s+R()*.4,pq:g[1]}}).sort((a,b)=>b.s-a.s).slice(0,3);
 const w=l.map(x=>Math.exp((x.s-l[0].s)*4)),r=R()*w.reduce((a,b)=>a+b,0);let a=0;for(let i=0;i<l.length;i++){a+=w[i];if(r<=a)return{k:l[i].o.k,o:l[i].o,pq:l[i].pq}}return{k:l[0].o.k,o:l[0].o,pq:l[0].pq}}
const GASTA=[1.15,.95,.85,.95,.75,.6];
const cansa=(p,k=1)=>{for(let i=0;i<6;i++){const x=1+p.m.t.reduce((a,t)=>a+(TR[t].q?.[i]||0),0);p.m.q[i]=+cl(p.m.q[i]-GASTA[i]*x*k,0,100).toFixed(1)}};
const diario=(S,t,pq,k='')=>{S.dia.unshift([S.week,t,pq||'',k]);S.dia.length=Math.min(S.dia.length,60)};
const amigos=(p,l)=>l.filter(x=>x.m&&x!==p).sort((a,b)=>(p.m.am[b.id]||0)-(p.m.am[a.id]||0));
const deQuem=(S,id)=>S.staff.find(p=>p.id===id)||S.es?.map(e=>e.dono).find(p=>p.id===id)||S.cid?.mo.find(p=>p.id===id)||S.esc?.tu.flatMap(t=>t.al).find(p=>p.id===id)||S.esc?.fo?.al.find(p=>p.id===id)||S.esc?.pf.find(p=>p.id===id)||S.livres?.find(p=>p.id===id)||S.esc?.ex.find(x=>x.p?.id===id)?.p||S.revs?.flatMap(r=>r.eq).find(p=>p.id===id)||null;

/* ---------- a vida no seu estúdio ---------- */
const ASSUNTO=['xadrez','origami','sintetizadores','história do Brasil','animação de água','inteligência dos polvos','tipografia','mapas antigos','código em assembly','mitologia tupi','fotografia noturna','arquitetura','piadas ruins','baralho cigano','ritmos de maracatu','astronomia','receitas de pão','robôs de lego','libras','poesia de cordel'];
function vidaEquipe(S){for(const p of S.staff)if(!p.me&&!p.m)mente(S,p);const E=S.staff.filter(p=>p.m);if(!E.length)return;const d=S.dev;
 for(const p of E){if(S.week%4===0)esfria(p);cansa(p,(S.gas<35?1.35:1)*(S.flags.quatro?.85:1));if(p.prof){enche(p,4,.9);enche(p,0,-.3)}if(p.fo||R()>.27)continue;
  const a=amigos(p,E),b=a.length?a[Math.floor(R()**1.8*a.length)]:null,x=a.length?a[a.length-1]:null,xa=x?p.m.am[x.id]||0:0,novo=pick(ASSUNTO);
  const r=pensar(p,[{k:'casa',q:{0:1.3},t:['solo','seguro']},b&&{k:'almoco',q:{1:1.3},t:['social'],p:b},d&&!d.ready&&{k:'mostra',q:{2:1.3},t:['vaidade','trabalho']},{k:'estuda',q:{3:1.3},t:['estudo','solo']},b&&{k:'ajuda',q:{4:1.3},t:['ajuda','ensinar'],p:b},{k:'cabos',q:{5:1.1},t:['trabalho','seguro']},{k:'festa',b:-.25,q:{1:.8,0:.3},t:['festa']},{k:'cao',b:-.05,q:{0:.7,1:.3},t:['solo']},{k:'rabisco',b:-.05,q:{3:.7,4:.3},t:['criar']},
   !S.prop&&!S.pend.some(q=>q.t==='ev')&&S.week>30&&S.week>(S.flags.prop||0)&&{k:'propoe',b:-.1,q:{2:.7,4:.7,3:.4},t:['criar','lider','risco']},
   x&&E.length>2&&{k:'briga',b:-.75-xa/140,q:{0:.35},t:['brigar']},
   S.week>(p.m.au||60)&&!S.pend.some(q=>q.t==='ev')&&{k:'aumento',b:-.7,q:{5:1.3,2:.5},t:['vaidade','risco']},
   animo(p)<34&&{k:'sair',b:.1-p.m.v/90,q:{5:.5,4:.6},t:['mudar']}]);
  const n=p.n,D=(t,k)=>diario(S,t,r.pq,k);
  switch(r.k){
   case'casa':enche(p,0,38);D(`${n} foi para casa mais cedo`);break;
   case'almoco':enche(p,1,30);enche(b,1,16);junto(p,b,9);D(`${n} almoçou com ${b.n}`);break;
   case'mostra':{if(p.fr)break;enche(p,2,30);const k=K.reduce((q,c)=>p[c]>p[q]?c:q,'g');d.pts[K.indexOf(k)]*=1.012;D(`${n} mostrou uma parte de ${d.name} para a equipe`);break}
   case'estuda':{enche(p,3,34);const k=pick(K);p[k]=+cl(p[k]+.05,0,12).toFixed(2);S.rp+=.5;D(`${n} passou a tarde estudando ${novo}`);break}
   case'ajuda':enche(p,4,28);junto(p,b,8);{const k=pick(K);b[k]=+cl(b[k]+.05,0,12).toFixed(2)}D(`${n} ajudou ${b.n} a resolver um problema difícil`);break;
   case'cabos':enche(p,5,26);if(d)d.bugs=Math.max(0,d.bugs-.7);D(`${n} arrumou os cabos e fez cópia de segurança de tudo`);break;
   case'festa':for(const o of E)enche(o,1,9);enche(p,1,14);D(`${n} inventou uma festa na copa`);break;
   case'cao':enche(p,0,20);enche(p,1,8);D(`${n} levou o cachorro para passear`);break;
   case'rabisco':enche(p,3,22);S.rp+=.6;D(`${n} rabiscou um personagem no guardanapo`);break;
   case'propoe':{if(R()<.58&&proxMu(S,'e')){S.flags.prop=S.week+30;break}const o=quer(S,p);if(o){S.flags.prop=S.week+40;enche(p,2,10);S.pend.push({t:'ev',id:'proposta',pid:p.id,n,...o,pq:r.pq})}break}
   case'briga':{const v=Math.round(rnd(10,20));junto(p,x,-v);enche(p,1,-8);enche(x,1,-10);S.gas=Math.max(0,S.gas-1);D(`${n} discutiu com ${x.n}`,'mau');if((p.m.am[x.id]||0)<-50&&S.week>(S.flags.bri||0)&&!S.pend.some(q=>q.t==='ev')){S.flags.bri=S.week+60;S.pend.push({t:'ev',id:'racha',a:p.id,b:x.id,n,o:x.n})}break}
   case'aumento':p.m.au=S.week+130;enche(p,5,12);if(R()<.5&&proxMu(S,'e'))break;S.pend.push({t:'ev',id:'aumento',pid:p.id,n,pq:r.pq});break;
   case'sair':p.m.sai=(p.m.sai||0)+1;D(`${n} fez uma entrevista de emprego em outro lugar`,'mau');if(p.m.sai>1&&!S.pend.some(q=>q.t==='ev')){p.m.sai=0;S.pend.push({t:'ev',id:'despede',pid:p.id,n})}break}}
 // a cada mês, sonhos que dependem do que existe em volta, e a hora de parar
 if(S.week%4===2)for(const p of E){const m=p.m,ev=!S.pend.some(q=>q.t==='ev');
  if(m.so==='amigos'&&Object.values(m.am).filter(v=>v>=45).length>2)realiza(S,p,'juntou três grandes amizades');
  else if(m.so==='levar'&&S.ong&&Object.values(S.ong.c).reduce((a,o)=>a+o.l,0)>4)realiza(S,p,'viu crianças jogarem pela primeira vez, graças às ONGs do estúdio');
  else if(m.so==='espaco'&&S.office>4)realiza(S,p,'viu a Terra pela janela do trabalho');
  else if(ev&&m.so==='critica'&&S.revs?.length&&S.week>(S.flags.col||0)){S.flags.col=S.week+170;S.pend.push({t:'ev',id:'coluna',pid:p.id,n:p.n})}
  else if(ev&&m.so==='escola'&&S.esc&&!p.prof&&S.week>(S.flags.ens||0)){S.flags.ens=S.week+130;S.pend.push({t:'ev',id:'ensinar',pid:p.id,n:p.n})}
  else if(ev&&m.so==='estudio'&&S.week>(S.flags.abr||150)&&K.reduce((a,k)=>a+p[k],0)>24+Math.min(12,(yf(S)-1986)*.25)&&S.staff.length>2&&R()<.05){S.flags.abr=S.week+140;S.pend.push({t:'ev',id:'abrir',pid:p.id,n:p.n})}
  else if(ev&&idade(S,p)>=(yf(S)>2035?76:67)&&R()<.05)S.pend.push({t:'ev',id:'aposenta',pid:p.id,n:p.n})}}
// que jogo a pessoa quer fazer agora
function quer(S,p){const l=[];for(const g of S.genres)for(let i=0;i<2;i++){const t=R()<.35&&S.themes.includes(p.m.g[1])?p.m.g[1]:pick(S.themes),f=fit(t,g);if(f)l.push([t,g,f+(g===p.m.g[0]?1.2:0)+(t===p.m.g[1]?1.2:0)+(esp(t,g)?.5:0)+R()])}l.sort((a,b)=>b[2]-a[2]);return l[0]?{theme:l[0][0],genre:l[0][1]}:null}
function realiza(S,p,t){const s=SO[p.m.so];for(const k of K)p[k]=+cl(p[k]+.6,0,12).toFixed(2);p.m.q=p.m.q.map(()=>100);p.m.ok=(p.m.ok||0)+1;lembra(S,p,`Realizou um sonho: ${t}`,22);news(S,`${p.n} realizou um sonho.`);diario(S,`${p.n} ${t}`,'era o sonho da sua vida','bom');S.pend.push({t:'msg',h:`${p.n} realizou um sonho`,d:`“${s.n}.” ${p.n} ${t}. A equipe parou para aplaudir. Todos os talentos dessa pessoa aumentaram.`});p.m.so=umSonho(S)}
// o jogo saiu: cada um sente do seu jeito
function aposLancar(S,g,d){for(const p of S.staff){if(!p.m||!naEq(p))continue;const v=g.score-6.2;enche(p,2,v*7);enche(p,4,v*4);enche(p,5,v*3);if(g.theme===p.m.g[1]||g.genre===p.m.g[0])enche(p,3,14);
  if(g.score>=8.8)lembra(S,p,`Fez parte de ${g.name}, nota ${d1_(g.score)}`,7);else if(g.score<4.5)lembra(S,p,`Passou vergonha com ${g.name}`,-5);if(d.crunch||d.virou>3)lembra(S,p,`Virou noites para terminar ${g.name}`,-8);
  const s=p.m.so;if(s==='infancia'&&g.theme===p.m.g[1]&&g.score>=6.5)realiza(S,p,`fez o jogo que queria jogar quando era criança: ${g.name}`);else if(s==='chorar'&&g.cat.h>=9)realiza(S,p,`recebeu a carta de alguém que chorou com ${g.name}`);else if(s==='radio'&&g.cat.s>=9)realiza(S,p,`ouviu no rádio do ônibus a trilha de ${g.name}`);else if(s==='legado'&&g.score>=9.4)realiza(S,p,`ajudou a fazer ${g.name}, que vai durar mais do que todos nós`)}
 const q=S.prop;if(q&&q.theme===g.theme&&(q.genre===g.genre||q.genre===g.genre2)){const p=S.staff.find(x=>x.id===q.pid);if(p){lembra(S,p,g.score>=7?`Teve uma ideia que virou ${g.name}, e deu certo`:`Teve a ideia de ${g.name}, que não foi bem`,g.score>=7?18:4);enche(p,2,40);enche(p,4,40);diario(S,`A ideia de ${p.n} chegou às lojas`,'alguém acreditou','bom')}S.prop=null}}
const d1_=v=>v.toFixed(1).replace('.',',');
// quem gosta do que está fazendo rende mais. Quem dá aula, produz menos no estúdio
const paixao=(S,p)=>{if(!p.m)return 1;const d=S.dev;let k=.9+.2*animo(p)/100;if(d){if(d.genre===p.m.g[0]||d.genre2===p.m.g[0])k*=1.05;if(d.theme===p.m.g[1])k*=1.05;if(S.prop?.pid===p.id&&S.prop.theme===d.theme&&(S.prop.genre===d.genre||S.prop.genre===d.genre2))k*=1.35}return k*(p.prof?.55:1)};
const acheP=(S,p)=>S.staff.find(x=>x.id===p.pid);
function sai(S,p,t){const i=S.staff.indexOf(p);if(i>0)S.staff.splice(i,1);delete p.fr;delete p.fo;if(S.dir===p.id)S.dir=null;if(t)news(S,t)}
// quem se aposenta deixa alguém que aprendeu com ela
function aprendiz(S,p){const a=gente(S,{a:Math.round(rnd(20,26))});for(const k of K)a[k]=+cl(p[k]*.8,1,11).toFixed(1);a.job=p.job;a.lv={...p.lv,[p.job]:Math.max(1,p.lv[p.job]-1)};a.pay=Math.round(p.pay*.6/50)*50;a.m.g=[...p.m.g];a.m.me=[[S.week,`Aprendeu tudo com ${p.n}`,10]];a.m.v=Math.max(10,Math.round(p.m.v*.5));if(S.staff.some(x=>x.n===a.n))a.n=nomeC(a);return a}

Object.assign(EV,{
 proposta:{x:1,t:(S,p)=>`${p.n} teve uma ideia`,d:(S,p)=>`${p.n} quer fazer um jogo de ${low(p.genre)} com ${TH[p.theme].n.toLowerCase()}. Trouxe três folhas de desenho e nenhuma pergunta. O motivo: ${p.pq}.`,o:[['Vamos fazer','Quem propôs trabalha muito melhor nesse jogo. Vale por 2 anos',(S,d,p)=>{S.prop={pid:p.pid,n:p.n,theme:p.theme,genre:p.genre,until:S.week+96};lembra(S,acheP(S,p),'Você acreditou em uma ideia',8);return'A ideia foi para o quadro.'}],['Agora não, mas guarda isso','A pessoa entende. Mais ou menos',(S,d,p)=>{S.rp+=4;const e=acheP(S,p);if(e){lembra(S,e,'Você pediu para uma ideia esperar',e.m.t.includes('calma')?1:-3);enche(e,2,-8)}}],['Não combina com a gente','Sinceridade tem preço',(S,d,p)=>{const e=acheP(S,p);if(e){lembra(S,e,'Você recusou uma ideia',e.m.t.includes('teima')?-12:-7);enche(e,4,-14)}return`${p.n} guardou os desenhos sem dizer nada.`}]]},
 aumento:{x:1,t:(S,p)=>`${p.n} quer conversar sobre salário`,d:(S,p)=>`A conversa começou pelo clima e chegou rápido ao assunto. O motivo: ${p.pq}.`,o:[['Aumentar 20%','A pessoa sente que tem futuro aqui',(S,d,p)=>{const e=acheP(S,p);if(e){e.pay=Math.round(e.pay*1.2/50)*50;enche(e,5,45);lembra(S,e,'Você deu um aumento',9)}return`${p.n} saiu da sala sorrindo.`}],['Explicar as contas com calma','Funciona melhor com quem confia em você',(S,d,p)=>{const e=acheP(S,p);if(!e)return;if(R()<.45+e.m.v/160){enche(e,5,20);return`${p.n} entendeu e agradeceu a sinceridade.`}lembra(S,e,'Você negou um aumento',-9);return`${p.n} entendeu, mas não gostou.`}],['Oferecer um curso no lugar','Gasta 8 ideias, a pessoa aprende',(S,d,p)=>{const e=acheP(S,p);S.rp=Math.max(0,S.rp-8);if(e){for(const k of K)e[k]=+cl(e[k]+.2,0,12).toFixed(2);enche(e,3,40);enche(e,5,10);lembra(S,e,'Você pagou um curso',5)}}]]},
 racha:{x:1,t:(S,p)=>`${p.n} e ${p.o} não se falam mais`,d:(S,p)=>'Eles mandam recados pelo cachorro. O cachorro está exausto.',o:[['Sentar com os dois','Pode resolver de vez, ou piorar',(S,d,p)=>{const a=deQuem(S,p.a),b=deQuem(S,p.b);if(!a||!b)return;const c=.55+((a.m.v+b.m.v)/400)+(a.m.t.includes('calma')||b.m.t.includes('calma')?.15:0);if(R()<c){a.m.am[b.id]=15;b.m.am[a.id]=15;lembra(S,a,`Fez as pazes com ${b.n}`,5);lembra(S,b,`Fez as pazes com ${a.n}`,5);return'Três horas depois, os dois riam da mesma piada.'}junto(a,b,-10);S.gas-=6;return'A conversa terminou com uma porta batendo.'}],[(S,p)=>`Dar razão para ${p.n}`,'Um fica feliz, o outro não esquece',(S,d,p)=>{lembra(S,deQuem(S,p.a),'Você ficou do seu lado em uma briga',9);lembra(S,deQuem(S,p.b),`Você deu razão para ${p.n}`,-12)}],['Mudar as mesas de lugar','Esfria a briga e a equipe',(S,d,p)=>{const a=deQuem(S,p.a),b=deQuem(S,p.b);if(a&&b)junto(a,b,18);S.gas-=4}]]},
 despede:{x:1,t:(S,p)=>`${p.n} quer ir embora`,d:(S,p)=>'“Não é uma coisa só”, disse. “São várias, faz tempo.”',o:[['Pedir desculpas e ouvir','Quanto mais a pessoa gosta de você, maior a chance',(S,d,p)=>{const e=acheP(S,p);if(!e)return;if(R()<.5+e.m.v/140){e.m.q=e.m.q.map(v=>Math.max(v,55));lembra(S,e,'Você parou para ouvir',12);return`${p.n} ficou. Falar ajudou.`}vaiPara(S,e);return`${p.n} agradeceu a conversa, e foi mesmo assim.`}],['Oferecer um mês de folga','Paga dois salários, a pessoa volta renovada',(S,d,p)=>{const e=acheP(S,p);if(!e)return;S.cash-=e.pay*2;e.m.q=e.m.q.map(v=>Math.max(v,72));lembra(S,e,'Você deu um mês de folga',10);return`${p.n} viajou para a praia e voltou com três ideias.`}],['Desejar sorte','A pessoa segue o caminho dela',(S,d,p)=>{const e=acheP(S,p);if(!e)return;lembra(S,e,'Você deixou a porta aberta',8);vaiPara(S,e);return`${p.n} foi embora com um abraço.`}]]},
 coluna:{x:1,t:(S,p)=>`${p.n} quer escrever na sua revista`,d:(S,p)=>'Já tem até o nome da coluna: “Controle na Mão”.',o:[['Dar a coluna','A revista ganha leitores, e alguém realiza um sonho',(S,d,p)=>{const e=acheP(S,p),r=S.revs[0];if(r){r.le=Math.round(r.le*1.12+50);r.cr=cl(r.cr+3,0,100)}if(e)realiza(S,e,`estreou uma coluna na ${r?.n||'revista'}`)}],['Separar as coisas','Mais credibilidade para a revista',(S,d,p)=>{const r=S.revs[0];if(r)r.cr=cl(r.cr+5,0,100);lembra(S,acheP(S,p),'Você negou uma coluna na revista',-5)}]]},
 ensinar:{x:1,t:(S,p)=>`${p.n} quer dar aula`,d:(S,p)=>'“Eu aprendi com alguém. Agora é a minha vez.”',o:[['Liberar meio período','A escola ganha um professor. A pessoa produz menos no estúdio',(S,d,p)=>{const e=acheP(S,p);if(e){e.prof=1;realiza(S,e,`deu a primeira aula na ${S.esc?.n||'escola'}`)}}],['Preciso dessa pessoa aqui','Fica para depois',(S,d,p)=>{lembra(S,acheP(S,p),'Você não deixou dar aula',-7)}]]},
 abrir:{x:1,t:(S,p)=>`${p.n} vai abrir um estúdio`,d:(S,p)=>'O nome já está pintado na porta de uma garagem. Parece familiar.',o:[['Investir e ficar com 30%','Você vira sócio do estúdio novo',(S,d,p)=>{const e=acheP(S,p);if(!e)return;const c=Math.round(9e3*escala(S)/1e3)*1e3;S.cash-=c;lembra(S,e,'Você investiu quando ninguém investia',30);sai(S,e,`${p.n} abriu o próprio estúdio, com o seu apoio.`);const n=novoEstudio(S,{dono:e});n.pt=.3;n.cx+=c;return`Nasceu a ${n.n}. Você tem 30%.`}],['Dar um abraço e torcer','Uma amizade que pode voltar um dia',(S,d,p)=>{const e=acheP(S,p);if(!e)return;lembra(S,e,'Você torceu de verdade na despedida',14);sai(S,e,`${p.n} abriu o próprio estúdio.`);const n=novoEstudio(S,{dono:e});return`Nasceu a ${n.n}.`}],['Pedir para ficar mais um pouco','Dobra o salário',(S,d,p)=>{const e=acheP(S,p);if(!e)return;e.pay*=2;enche(e,5,50);enche(e,2,30);if(R()<.6+e.m.v/200)return`${p.n} fica. O sonho espera.`;lembra(S,e,'Preferiu o sonho ao dinheiro',4);sai(S,e,`${p.n} abriu o próprio estúdio.`);const n=novoEstudio(S,{dono:e});return`Não foi pelo dinheiro. Nasceu a ${n.n}.`}]]},
 aposenta:{x:1,t:(S,p)=>`${p.n} vai se aposentar`,d:(S,p)=>'Limpou a mesa, regou a planta e deixou um bilhete: “foi divertido”.',o:[['Fazer a maior festa que o estúdio já viu','A equipe se emociona, e quem aprendeu com essa pessoa assume o lugar',(S,d,p)=>{const e=acheP(S,p);if(!e)return;const a=aprendiz(S,e),i=S.staff.indexOf(e);S.staff[i]=a;S.gas=100;for(const x of S.staff)enche(x,4,20);if(S.dir===e.id)S.dir=null;news(S,`${p.n} se aposentou. ${a.n} assumiu a mesa.`);return`${a.n}, que aprendeu tudo com ${p.n}, assume a mesa.`}],['Convidar para ensinar na escola','A escola ganha uma lenda',(S,d,p)=>{const e=acheP(S,p);if(!e)return;const a=aprendiz(S,e);S.staff[S.staff.indexOf(e)]=a;if(S.dir===e.id)S.dir=null;news(S,`${p.n} se aposentou. ${a.n} assumiu a mesa.`);if(S.esc){S.esc.pf.push(e);S.esc.fm=cl(S.esc.fm+8,0,100);return`${p.n} vai dar aula na ${S.esc.n}. ${a.n} assume a mesa.`}S.rp+=20;return`Ainda não existe uma escola, mas ${p.n} deixou um caderno cheio de ideias. ${a.n} assume a mesa.`}]]}});
// quem sai procura outro estúdio de bots, ou fica livre no mercado
function vaiPara(S,e){sai(S,e);saiuC(S,e);const l=(S.es||[]).filter(x=>x.eq<14);if(l.length&&R()<.7){const x=pick(l);x.s=+cl(x.s+.25,1,9.4).toFixed(2);x.eq++;junto(e,x.dono,20);news(S,`${e.n} foi para a ${x.n}.`);diario(S,`${e.n} foi trabalhar na ${x.n}`,'queria recomeçar','mau')}else{e.job=e.job||'prog';S.livres.push(e);S.livres.length=Math.min(8,S.livres.length);news(S,`${e.n} saiu do estúdio.`)}}
/* quem procura emprego: gente nova, ex-alunos e quem já fechou um estúdio */
function candidatos(S){const o=[0,1,2].map(()=>{const p=person(S);mente(S,p);return p});const e=S.esc?.ex.filter(x=>x.p)||[];if(e.length){const x=pick(e);o[0]=x.p;o[0].de=S.esc.n}if(S.livres.length&&R()<.6){o[1]=pick(S.livres);o[1].de='o próprio estúdio, que fechou'}{const q=staffG(S);if(q&&!S.staff.some(x=>x.n===q.n))o[2]=q}{const v=S.cx?.vg?.p;if(v&&!S.staff.some(x=>x.id===v.id))o[0]=v}return o}
function contrata(S,p){S.livres=S.livres.filter(x=>x!==p&&x.id!==p.id);if(S.esc)S.esc.ex=S.esc.ex.map(x=>x.p&&x.p.id===p.id?(({p:_,...z})=>({...z,f:'trabalha com você',r:'equipe',vi:[...(z.vi||[]),[year(S),`entrou para o ${S.studio}`]]}))(x):x);if(!p.m)mente(S,p);delete p.de;p.m.uf=S.week;if(S.cx?.vg?.p.id===p.id)S.cx.vg=null;casaG(S,p);if(!p.pay)p.pay=Math.round((400+(p.g+p.j+p.h+p.s)*90)*(1+Math.min(yf(S)-1986,40)*.16+Math.max(0,yf(S)-2026)*.3)/50)*50;if(S.staff.some(x=>x.n===p.n))p.n=nomeC(p);lembra(S,p,`Entrou para o ${S.studio}`,6)}
