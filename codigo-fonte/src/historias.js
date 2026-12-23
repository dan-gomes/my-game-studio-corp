/* ============================================================
   HISTÓRIAS
   Cada acontecimento é um bloco de texto. O jogo lê e monta:
     @id | condições
     T título
     D texto
     > resposta | detalhe | efeitos | resultado
     ? resposta | detalhe | chance | efeitos | deu certo | efeitos | deu errado
   Uma resposta pode começar com [exigência]. Um efeito ">id@3-6"
   marca outro acontecimento para daqui a 3 a 6 anos.
   ============================================================ */
const HI={},HIA=[],HII=[];
/* nomes e detalhes que entram no texto */
const nmV=v=>{if(!v.nm){const n=[];for(const L of[R()<.5?NFE:NMA,NFE,NMA]){let x;do x=pick(L);while(n.includes(x)||v.pa.some(p=>p.n===x)&&R()<.9);n.push(x)}v.nm={rival:n[0],prof:n[1],dono:n[2]}}return v.nm};
const quemV=(v,k,alt)=>{const p=v.pa.find(p=>p.k===k&&p.v)||v.pa.find(p=>p.k===k);return p?p.n:alt};
function tx(S,p,s){if(!s||!s.includes('{'))return s||'';const v=S.vi;return s.replace(/\{([^{}]+)\}/g,(m,k,i)=>{const t=subst_(S,v,p,m,k);return i===0||/[.!?…]”? $|“$|^“$/.test(s.slice(0,i))?t[0].toUpperCase()+t.slice(1):t}).replace(/\b([Dd])e a sua\b/g,'$1a sua').replace(/\b([Dd])e o seu\b/g,'$1o seu').replace(/\bem a sua\b/g,'na sua').replace(/\bem o (seu|próximo)\b/g,'no $1')}
function subst_(S,v,p,m,k){if(k.includes('/')){const[a,b]=k.split('/');return p.ge==='f'?b:a}
 switch(k){case'n':return p.n||'alguém';case'i':return String(p.ida);case'i1':return String(p.ida+1);case'$':return fm(p.c);case'est':return S.studio;case'cid':return S.cid?.n||'a sua cidade';case'jogo':return S.games[0]?.name||'o seu jogo';case'dev':return S.dev?.name||'o próximo jogo';case'melhor':return(S.games.slice().sort((a,b)=>b.score-a.score)[0]||{}).name||'o seu jogo';case'primeiro':return S.games[S.games.length-1]?.name||'o seu primeiro jogo';case'rev':return S.revs?.[0]?.n||'a revista';case'esc':return S.esc?.n||'a escola';case'eu':return v.n==='Você'||!v.n?'você':v.n;
  case'mae':return quemV(v,'mae','a sua mãe');case'pai':return quemV(v,'pai','o seu pai');case'irm':return quemV(v,'irm','Duda');case'avo':return v.pa.find(q=>q.k==='avo'&&q.ge==='f')?.n||'a sua avó';case'amg':return v.nm?.amg||quemV(v,'amigo','Duda');case'par':return parV(v)?.n||'alguém';case'fam':{for(const q of['mae','pai','irm','avo','conj','amor','amigo','filho']){const z=deK(v,q).filter(z=>idV(S,z)>13)[0];if(z)return z.n}return'a vizinha'}case'rival':case'prof':case'dono':return nmV(v)[k];case'pet':return quemV(v,'pet','o cachorro');case'ano':return String(year(S))}return m}
/* ---------- habilidades que você treina a vida inteira ---------- */
const HB={violao:['Violão','ts',30,['Toca três acordes, e todas as músicas viram essas três','Já pedem para você levar o violão nas festas','Tocou em um bar cheio, e ninguém foi embora','Compôs uma música que a rua inteira assobia']],
 cozinha:['Cozinha','hu',35,['O arroz parou de grudar','Todo mundo passou a jantar na sua casa','Uma receita sua saiu no jornal','Um restaurante colocou o seu nome em um prato']],
 idioma:['Outro idioma','ca',45,['Pede café em outro idioma, e vem café','Entendeu uma piada inteira, e riu na hora certa','Sonhou em outro idioma','Discutiu com um taxista estrangeiro, e venceu']],
 desenho:['Desenho','tg',25,['As mãos pararam de parecer garfos','Desenha a equipe inteira nos guardanapos','Uma parede da cidade tem um desenho seu','Fez uma exposição, com vinho morno e tudo']],
 escrita:['Escrita','th',20,['Escreve um diário, e não mostra','Um conto seu fez alguém perder o ponto de ônibus','Terminou um romance, na terceira tentativa','O livro ganhou uma segunda edição']],
 xadrez:['Xadrez','tj',20,['Descobriu para que servem os cavalos','Ganhou de quem ensinou','Venceu o torneio do bairro, contra um menino de nove anos','As pessoas da praça levantam quando você chega']],
 mecanica:['Consertos','sa',30,['Trocou uma tomada sem levar choque','Os vizinhos batem na porta com liquidificadores','Consertou um carro com um clipe de papel','Fez um relógio, do começo ao fim']],
 luta:['Arte marcial','sa',40,['Aprendeu a cair. É mais importante do que parece','Trocou de faixa, com o quimono do lado certo','Ficou calmo em uma situação que pedia briga','Hoje, quem ensina é você']],
 jardim:['Jardinagem','hu',20,['O primeiro cacto sobreviveu','A varanda virou uma pequena floresta','Colheu o suficiente para dividir com a rua','Uma rosa do seu quintal tem o nome da sua mãe']],
 foto:['Fotografia','es',50,['Parou de cortar a cabeça das pessoas','Fez o retrato que a família colocou na sala','Uma foto sua ganhou um concurso','Um museu pediu três fotos emprestadas']]};
const nivH=(v,k)=>v.hb?.[k]||0;
function treina(S,k,q){const v=S.vi,h=HB[k],c=cV(S,h[2]);if(!h||q===undefined&&(v.ho<1||v.c<c))return;v.hb=v.hb||{};const a=nivH(v,k);if(q===undefined){v.ho--;v.c-=c;q=(13-a*.09)*(.8+v.b.ca/250)}const b=v.hb[k]=+cl(a+q,0,100).toFixed(1),e=h[1];if(e[0]==='t'&&e.length===2){const m=euV(S);m[e[1]]=+cl(m[e[1]]+q*.008,0,12).toFixed(3)}else bV(v,e,2.5);bV(v,'hu',1.5);let t='';for(const[i,x]of[25,50,75,100].entries())if(a<x&&b>=x){t=h[3][i];diz(S,`${h[0]}: ${t[0].toLowerCase()+t.slice(1)}`,'m');bV(v,'hu',6);bV(v,'es',3);S.rp+=4+i*4;fzV(v,'arte')}
 return t?t+'.':pick(['Um pouco melhor que ontem. É assim que funciona.','Foi difícil do começo ao fim. Ótimo sinal.','Você errou coisas novas hoje. As antigas já saem.','O tempo passou sem você olhar o relógio.'])}
/* ---------- saúde: o que aparece e como se cuida ---------- */
const DZ={miopia:{n:'Vista cansada',a:38,p:.012,sa:0,hu:-3,c:260,t:'Fazer óculos',r:'As letras voltaram ao tamanho normal. As rugas também apareceram.',fim:1},
 coluna:{n:'Dor nas costas',a:28,p:.008,cr:.03,sa:-6,hu:-5,c:180,t:'Fisioterapia e uma cadeira decente',r:'Você descobriu que tinha músculos ali.',k:.7},
 insonia:{n:'Insônia',a:20,p:.005,cr:.035,hb:1,sa:-5,hu:-7,c:140,t:'Mudar a rotina do sono',r:'Sem telas depois das dez. Na quarta noite, funcionou.',k:.65},
 enxaq:{n:'Enxaqueca',a:18,p:.005,cr:.015,sa:-3,hu:-6,c:120,t:'Consultar um neurologista',r:'Era café demais e água de menos. Quase sempre é.',k:.7},
 pressao:{n:'Pressão alta',a:42,p:.009,cr:.01,sa:-9,hu:0,c:160,t:'Tratar e acompanhar',r:'Remédio na hora certa, sal longe da mesa.',k:.8},
 ansied:{n:'Ansiedade',a:18,p:.004,cr:.03,hb:1,sa:-2,hu:-9,c:200,t:'Fazer terapia',r:'O peito desapertou aos poucos. Você aprendeu a pedir ajuda antes.',k:.6},
 burnout:{n:'Esgotamento',a:22,p:0,cr:.05,sa:-8,hu:-14,c:300,t:'Parar um mês e se tratar',r:'Um mês sem estúdio. O mundo não acabou. Você também não.',k:.85,ho:1},
 joelho:{n:'Joelho ruim',a:40,p:.008,sa:-5,hu:-3,c:350,t:'Tratar o joelho',r:'Já dá para subir a escada sem negociar com ela.',k:.7},
 alergia:{n:'Alergia',a:18,p:.004,sa:-2,hu:-3,c:90,t:'Descobrir a causa',r:'Era o tapete. Sempre foi o tapete.',k:.8},
 colest:{n:'Colesterol alto',a:38,p:.008,sa:-6,hu:0,c:110,t:'Mudar o prato e caminhar',r:'O exame seguinte veio sem asterisco.',k:.7},
 ouvido:{n:'Ouvindo pouco',a:60,p:.012,sa:0,hu:-6,c:900,t:'Usar um aparelho',r:'Você ouviu um passarinho, e depois todas as conversas que perdeu.',fim:1},
 coracao:{n:'Coração pedindo cuidado',a:55,p:.005,cr:.02,sa:-15,hu:-5,c:2600,t:'Fazer o tratamento completo',r:'Deu tudo certo. Agora vocês dois, você e ele, andam juntos toda manhã.',k:.75}};
const temD=(v,k)=>!!v.dz?.some(d=>d.k===k);
function adoece(S,k){const v=S.vi;v.dz=v.dz||[];if(!DZ[k]||temD(v,k)||v.imu?.includes(k))return;v.dz.push({k,w:S.week});diz(S,`Descobriu: ${DZ[k].n.toLowerCase()}`);S.pend.push({t:'toast',d:`Saúde: ${DZ[k].n.toLowerCase()}. Dá para cuidar disso na sua página.`})}
function cuida(S,k){const v=S.vi,d=DZ[k],c=cV(S,d.c);if(!temD(v,k)||v.ho<1||v.c<c)return;v.ho--;v.c-=c;fzV(v,'corpo');if(d.fim||R()<d.k+(v.b.sa-50)*.003){v.dz=v.dz.filter(x=>x.k!==k);if(d.fim)v.imu=[...(v.imu||[]),k];bV(v,'sa',7);bV(v,'hu',5);diz(S,`Cuidou da saúde: ${d.n.toLowerCase()} ficou para trás`);return d.r}bV(v,'sa',2);return'Melhorou um pouco. Pediram para continuar no mês que vem.'}
function mesSaude(S,v,a){const cr=S.dev?.crunch?1:0;if((v.dz||[]).length<4&&!v.fim)for(const k in DZ){const d=DZ[k];if(a<d.a||temD(v,k)||v.imu?.includes(k))continue;const p=(d.p+(d.cr||0)*cr*(v.b.sa<60?1.6:.7))*(1.55-v.b.sa/90)*(v.chk>S.week?.4:1)*(d.hb&&v.b.hu<40?2.2:1)*.55;if(R()<p){adoece(S,k);break}}
 return(v.dz||[]).reduce((o,d)=>{o.sa+=DZ[d.k].sa;o.hu+=DZ[d.k].hu;return o},{sa:0,hu:0})}
/* ---------- redes sociais, quando elas existirem ---------- */
const PST=[['Bastidores do estúdio','Quem gosta dos jogos adora',S=>[1.1,.86,'f']],['Uma opinião forte','Pode crescer muito, ou dar errado',S=>[2.4,.55,'r']],['Uma foto da família','Carinho em forma de coração',S=>[.8,.95,'h']],['Um bicho fazendo graça','A internet foi feita para isso',S=>[1.3,.9,'h']],['Ajudar quem está começando','Cresce devagar, dura mais',S=>[.7,.97,'b']]];
const temR=S=>yf(S)>=2005;
function posta(S,i){const v=S.vi;if(!temR(S)||v.ho<1)return;v.ho--;v.sg=v.sg||Math.round(120+S.fans*.004);const[m,ok,k]=PST[i][2](S),bom=R()<ok*(.9+v.b.es/500),vi=bom&&R()<.05+v.b.es/900,g=Math.round((60+v.sg*.09)*m*(.5+R())*(vi?9:1)*Math.min(1,3e8/Math.max(1,v.sg)));fzV(v,'rede');if(bom){v.sg+=g;S.fans+=Math.round(g*.02+sc(S)*4);bV(v,'es',2);bV(v,'hu',k==='h'?4:2);if(k==='b'){fzV(v,'bem');S.rp+=3}if(k==='f'&&S.dev)S.dev.hype+=2+(vi?10:0);if(vi)diz(S,`Uma publicação sua rodou o mundo: ${fn(g)} pessoas novas`,'m');return vi?`Você foi dormir com ${fn(v.sg-g)} pessoas. Acordou com ${fn(v.sg)}. Até o seu dentista compartilhou.`:`Chegaram ${fn(g)} pessoas novas. ${pick(['Uma delas mandou um poema.','Alguém corrigiu uma vírgula. Educadamente.','A sua mãe comentou em maiúsculas.'])}`}
 const q=Math.round(v.sg*(k==='r'?.12:.03));v.sg=Math.max(20,v.sg-q);bV(v,'hu',-6);if(k==='r'){S.imp=cl(S.imp-4,0,100);diz(S,'Uma opinião sua deu o que falar, e não foi elogio');return`Tiraram uma frase do contexto. ${fn(q)} pessoas foram embora, e a hashtag durou três dias.`}return`Ninguém viu. ${fn(q)} pessoas foram embora sem se despedir.`}
/* ---------- condições ---------- */
const faixa_=(s,x)=>{const[a,b]=s.split('-');return x>=+a&&(b===''||b===undefined||x<=+b)};
const cmp_=(s,x)=>s[0]==='<'?x<+s.slice(1):s[0]==='>'?x>+s.slice(1):x>=+s;
function condH(l){const o={c:0,w:1,r:0,f:[]},q=o.f;let ks=null,pi=null,re=null,pg=null,pf=null;for(const t of l.split(/\s+/).filter(Boolean)){const i=t.indexOf(':'),n=t[0]==='!',k=(i<0?t:t.slice(0,i)).replace('!',''),x=i<0?'':t.slice(i+1),A=f=>q.push(n?(...a)=>!f(...a):f);
 if(k==='c')o.c=+x;else if(k==='w')o.w=+x;else if(k==='rep')o.r=1;else if(k==='seg')o.seg=1;else if(k==='p')ks=x.split(',');else if(k==='pi')pi=x;else if(k==='re')re=x;else if(k==='pg')pg=x;else if(k==='pj')pf=1;
 else if(k==='a'){o.a=x;A((S,v,a)=>faixa_(x,a))}else if(k==='y'){o.y=x;A(S=>faixa_(x,year(S)))}else if(k==='m')A((S,v,a,m)=>x.split(',').includes(String(m)));
 else if(k==='mk'){if(!n)o.mk=x;A((S,v)=>!!v.mk?.[x])}else if(k==='hb')A((S,v)=>nivH(v,x)>=25);else if(k==='tr')A((S,v)=>v.t.includes(x));else if(k==='dz')A((S,v)=>temD(v,x));
 else if(k==='pais')A((S,v)=>v.lar==='pais');else if(k==='lar')A((S,v)=>v.lar!=='pais');else if(k==='carro')A((S,v)=>v.be.some(b=>BE[b.k].g==='rua'&&b.k!=='bici'));else if(k==='be')A((S,v)=>temB(v,x));else if(k==='cf')A((S,v)=>confV(v)>=+x);
 else if(k==='par')A((S,v)=>!!parV(v));else if(k==='conj')A((S,v)=>parV(v)?.k==='conj');else if(k==='fil')A((S,v)=>filhos(v).length>=(+x||1));else if(k==='tem')A((S,v)=>deK(v,...x.split(',')).length>0);
 else if(k==='din')A((S,v)=>v.c>=cV(S,+x));else if(k==='aperto')A((S,v)=>v.c<cV(S,600));else if(k==='hu'||k==='sa'||k==='ca'||k==='es')A((S,v)=>cmp_(x,v.b[k]));
 else if(k==='cid')A(S=>!!S.cid);else if(k==='esc')A(S=>!!S.esc);else if(k==='rev')A(S=>!!S.revs?.length);else if(k==='dev')A(S=>!!S.dev);else if(k==='jogo')A(S=>S.games.length>=(+x||1));else if(k==='hit')A(S=>S.games[0]&&S.games[0].score>=8.5&&S.week-S.games[0].wk<26);else if(k==='flop')A(S=>S.games[0]&&S.games[0].score<5.5&&S.week-S.games[0].wk<26);else if(k==='fas')A(S=>S.fans>=+x);else if(k==='trof')A(S=>S.troph.length>=(+x||1));else if(k==='seguid')A((S,v)=>(v.sg||0)>=+x);else if(k==='ger')A((S,v)=>v.ger>=+x);else if(k==='eq')A(S=>S.staff.length>=+x);else throw Error('condição desconhecida: '+t)}
 o.p=ks;o.pi=pi;o.sel=(S,v)=>{const l=deK(v,...ks).filter(p=>(!pi||faixa_(pi,idV(S,p)))&&(!re||cmp_(re,p.re))&&(!pg||p.ge===pg)&&(!pf||S.staff.some(s=>s.id===p.id)));return l.length?pick(l):null};return o}
/* ---------- efeitos ---------- */
const lerE=s=>s.split(/\s+/).filter(Boolean).map(t=>{if(t[0]==='>'){const[id,q]=t.slice(1).split('@'),[a,b]=q.split('-');return{k:'>',id,a:+a,b:+(b||a)}}let m=t.match(/^(mk-|mk|dz-|dz|novo|j|f|tr|pet|cid):(.*)$/);if(m)return{k:m[1]+':',x:m[2]};m=t.match(/^hb:([a-z]+)\+([\d.]+)$/);if(m)return{k:'hb',x:m[1],v:+m[2]};m=t.match(/^([a-z]+)([+-][\d.]+)$/);if(!m)throw Error('efeito desconhecido: '+t);return{k:m[1],v:+m[2]}});
const GRP={par:['conj','amor'],fam:['mae','pai','avo','irm'],fil:['filho'],amg:['amigo'],mae:['mae'],pai:['pai'],irm:['irm'],avo:['avo'],net:['neto'],ex:['ex']};
function aplica(S,p,l){const v=S.vi,q=peV(v,p.vid);for(const e of l){const x=e.v;switch(e.k){case'hu':case'sa':case'ca':case'es':bV(v,e.k,x);break;case're':reV(q,x);break;case'casa':casaTodos(S,x);break;case'tod':for(const r of vivos(v))if(r.k!=='ex')reV(r,x);break;case'par':case'fam':case'fil':case'amg':case'mae':case'pai':case'irm':case'avo':case'net':case'ex':for(const r of deK(v,...GRP[e.k]))reV(r,x);break;
  case'c':v.c+=Math.round(p.c*x);break;case'rp':S.rp=Math.max(0,S.rp+x);break;case'gas':S.gas=cl(S.gas+x,0,100);break;case'fas':S.fans=Math.max(0,S.fans+Math.round(x*(30*sc(S)+S.fans*.0015)));break;case'imp':S.imp=cl(S.imp+x,0,100);break;case'trab':trab(S,x);break;case'hype':if(S.dev)S.dev.hype=Math.max(0,S.dev.hype+x);break;case'ho':v.ho=Math.max(0,v.ho+x);break;case'sg':if(temR(S))v.sg=Math.max(20,Math.round((v.sg||150)*(1+x/100)));break;
  case'go':case'ap':case'pr':case'h':if(q)q[e.k]=cl((q[e.k]??(e.k==='pr'?0:50))+x,0,100);break;case'tg':case'tj':case'th':case'ts':{const m=euV(S);m[e.k[1]]=+cl(m[e.k[1]]+x,0,12).toFixed(2);break}
  case'hb':treina(S,e.x,e.v);break;case'mk:':v.mk=v.mk||{};v.mk[e.x]=S.week||1;break;case'mk-:':if(v.mk)delete v.mk[e.x];break;case'dz:':adoece(S,e.x);break;case'dz-:':if(v.dz)v.dz=v.dz.filter(d=>d.k!==e.x);break;case'f:':{const[k,n]=e.x.split('*');fzV(v,k,+n||1);break}case'tr:':if(!v.t.includes(e.x))v.t=[...v.t,e.x].slice(-3);break;
  case'j:':if(q)q.j=e.x.replace(/_/g,' ');break;case'novo:':{const no=nmV(v)[e.x],np=!no&&npcEv(p.id?.slice(3)||''),r=gentV(S,'amigo',{a:np&&np.a>17?np.a:e.x==='prof'||e.x==='dono'?Math.min(92,idadeV(S)+rnd(20,30)):Math.max(18,idadeV(S)+rnd(-8,8)),u:pick(SOBRE),re:58,n:no,ge:no?(NFE.includes(no)?'f':'m'):np&&np.a>17?np.ge:e.x?(/a$/.test(e.x)?'f':'m'):undefined,look:no?lookN(no):np&&np.a>17?npcL(np.k):undefined});if(e.x)r.rt={rival:'Da escola',prof:'Quem ensinou você',dono:'Do fliperama'}[e.x]||e.x;v.pa.push(r);diz(S,`${r.n} entrou na sua vida`);break}
  case'pet:':{const li=PETS.filter(x=>!v.pa.some(z=>z.n===x[2]&&z.v)),z=pick(li.length?li:PETS),r=gentV(S,'pet',{n:z[2],a:1,re:80});r.esp=z[0];r.nc=z[1];v.pa.push(r);break}case'cid:':if(S.cid)S.cid[e.x.slice(0,2)]=cl(S.cid[e.x.slice(0,2)]+ +e.x.slice(2),0,100);break;
  case'>':v.fu=v.fu||[];v.fu.push({w:S.week+Math.round(rnd(e.a,e.b)*48)+2,id:e.id,vid:p.vid||0,n:p.n||'',ge:p.ge});break;default:throw Error('efeito sem regra: '+e.k)}}}
const chance_=(S,p,s)=>{const m=s.match(/^(\d+)([a-z]*)$/),v=S.vi,b=+m[1],k=m[2];if(!k)return b/100;const x=k==='re'?peV(v,p.vid)?.re??50:v.b[k];return cl(b+(x-50)*.55,8,95)/100};
const alt_=s=>s.includes(' // ')?pick(s.split(' // ')):s;
/* o que uma resposta exige: '' pode, texto diz o que falta, null nem aparece */
const exige=(S,p,o)=>{const v=S.vi,g=o.g;if(g){const[k,x]=g.split(':');if(k==='hb'&&nivH(v,x)<25)return`Precisa treinar: ${HB[x][0].toLowerCase()}`;if(k==='mk'&&!v.mk?.[x]||k==='tr'&&!v.t.includes(x)||k==='be'&&!temB(v,x)||k==='tem'&&!deK(v,x).length||k==='par'&&!parV(v)||k==='fil'&&!filhos(v).length||k==='cid'&&!S.cid||k==='esc'&&!S.esc)return null}return o.cu&&v.c<p.c*o.cu?'Falta dinheiro':''};
/* ---------- leitura ---------- */
function lerH(txt,inf){for(const b of txt.split(/\n(?=@)/)){const l=b.trim().split('\n').map(x=>x.trim()).filter(Boolean);if(!l.length||l[0][0]!=='@')continue;const[id,...cd]=l[0].slice(1).split('|').map(x=>x.trim()),h={id,t:'',d:'',o:[]};if(HI[(inf?'i_':'')+id])throw Error('história repetida: '+id);
 for(const x of l.slice(1)){const r=x.slice(1).trim();if(x[0]==='T')h.t=r;else if(x[0]==='D')h.d=r;else if(x[0]==='>'||x[0]==='?'){const f=r.split('|').map(q=>q.trim()),m=f[0].match(/^\[([^\]]+)\]\s*(.*)$/),o={g:m?m[1]:'',n:m?m[2]:f[0],s:f[1]||''};if(x[0]==='>'){if(f.length<4)throw Error('resposta curta em '+id+': '+r);o.e=lerE(f[2]);o.r=f[3]}else{if(f.length<7)throw Error('chance curta em '+id+': '+r);o.q=f[2];o.e=lerE(f[3]);o.r=f[4];o.e2=lerE(f[5]);o.r2=f[6]}{const cu=l=>Math.max(0,...l.filter(z=>z.k==='c'&&z.v<0).map(z=>-z.v));o.cu=o.q?Math.min(cu(o.e),cu(o.e2)):cu(o.e)}h.o.push(o)}else throw Error('linha estranha em '+id+': '+x)}
 h.k=condH(cd.join(' '));if(!h.t||!h.d||h.o.length<2)throw Error('história incompleta: '+id);HI[(inf?'i_':'')+id]=h;(inf?HII:HIA).push(h);
 if(!inf)EV['vd_'+id]={x:1,t:(S,p)=>tx(S,p,h.t),d:(S,p)=>tx(S,p,h.d),o:h.o.map(o=>[(S,p)=>tx(S,p,o.n),(S,p)=>tx(S,p,o.s),(S,d,p)=>{const ok=!o.q||R()<chance_(S,p,o.q);p.ok_=ok;aplica(S,p,ok?o.e:o.e2);return tx(S,p,alt_(ok?o.r:o.r2))},(S,p)=>exige(S,p,o)])}}}
/* respostas que valem agora. Se nenhuma puder, a última sempre pode */
const podeEv=(S,p)=>{const o=EV[p.id].o,r=o.map(x=>x[3]?x[3](S,p):'');if(!r.some(x=>x===''))r[r.map(x=>x!==null).lastIndexOf(true)]='';return r};
/* ---------- o ritmo da vida ---------- */
const RIT=[['Tranquila',1.3,'Poucas surpresas por ano'],['Normal',3,'Uma surpresa a cada poucos meses'],['Agitada',5.5,'Quase todo mês acontece alguma coisa']];
const lancaV=(S,v,e,r,x={})=>{const p=r.p;S.pend.push({t:'ev',id:e,vid:p?.id||x.vid||0,n:p?.n||x.n||'',ge:p?.ge||x.ge,ida:p?idV(S,p):0,c:cV(S,r.c||0),...(x.de?{de:x.de}:{}),...(r.x||{})})};
function acasoV(S,v,a,y,m){if(S.pend.some(q=>q.t==='ev'))return;v.fu=v.fu||[];
 const i=v.fu.findIndex(f=>f.w<=S.week);if(i>=0){const f=v.fu.splice(i,1)[0],h=HI[f.id],p=f.vid?peV(v,f.vid):null;if(h&&(!f.vid||p?.v)){lancaV(S,v,'vd_'+f.id,{p,c:h.k.c},f);v.nx=Math.max(v.nx,S.week+8);return}}
 if(S.week<v.nx)return;const c=[],vu=S.vus=S.vus||{};for(const e of VE_){if(v.us.includes(e.id)||e.w<1&&R()>e.w)continue;const r=e.f(S,v,a,m);if(r)c.push([e.id,r,r.p?1.3:1])}
 for(const h of HIA){const k=h.k,id='vd_'+h.id;if(k.seg||v.us.includes(id)||!k.f.every(f=>f(S,v,a,m)))continue;let p=null;if(k.p&&!(p=k.sel(S,v)))continue;const f=k.a?k.a.split('-'):null,l=f?(+f[1]||95)-f[0]:60;c.push([id,{p,c:k.c},k.w*(p?1.25:1)*(l<14?2.4:l<26?1.5:1)*(k.y&&!k.y.endsWith('-')?1.6:1)])}
 if(!c.length){v.us=v.us.slice(-12);v.nx=S.week+12;return}for(const x of c)if(vu[x[0]])x[2]*=.4**Math.min(3,vu[x[0]]);let z=R()*c.reduce((a,x)=>a+x[2],0),e=c[0];for(const x of c){z-=x[2];if(z<=0){e=x;break}}
 v.us.push(e[0]);vu[e[0]]=(vu[e[0]]||0)+1;const h=HI[e[0].slice(3)];if(h?.k.r)(v.ru=v.ru||[]).push([S.week+48*9,e[0]]);v.ru=(v.ru||[]).filter(([w,q])=>w>S.week||(v.us=v.us.filter(u=>u!==q),0));
 v.nx=S.week+Math.round(48/RIT[v.ri??1][1]*rnd(.55,1.35));lancaV(S,v,e[0],e[1],h?.k.mk&&v.mko?.[h.k.mk]?{de:v.mko[h.k.mk]}:{})}
/* cada decisão fica na sua história, com o que ela causou */
const anota=(S,p,n,r)=>{const e=EV[p.id],t=e&&tx_(e.t,S,p);if(t&&S.vi)diz(S,t,'e',tx_(e.o[n][0],S,p),r||'')};
