/* ============================================================
   O CORREIO
   As cartas esperam na caixa, sem parar o jogo. Quem escreve é gente
   do mundo: tem nome, cidade, idade e memória. A mesma pessoa volta
   anos depois, conforme o que você respondeu. De vez em quando, uma
   carta traz a pista de que o público precisa.
   ============================================================ */
const lerCarta=t=>{const o={};for(const b of t.split(/\n(?=@)/)){const l=b.trim().split('\n').map(x=>x.trim()).filter(Boolean);if(!l.length||l[0][0]!=='@')continue;const h=l[0].slice(1).split('|').map(x=>x.trim()),[pa,an]=(h[5]||'').split(';'),[e1,e2]=h[4].split('-').map(Number),c={id:h[0],a:h[1],p:+h[2],cd:h[3].split(/\s+/).filter(Boolean),es:[e1,e2??e1],pa:pa||'',an:an||'',t:[],o:[]};
 for(const x of l.slice(1)){const r=x.slice(2).trim();if(x[0]==='T')c.t.push(r);else if(x[0]==='>'||x[0]==='?'){const f=r.split('|').map(q=>q.trim()),ef=q=>q.split(/\s+/).filter(Boolean);if(f.length!==(x[0]==='>'?4:7))throw Error('carta torta: '+c.id+': '+r);c.o.push(x[0]==='>'?{n:f[0],s:f[1],e:ef(f[2]),r:f[3]}:{n:f[0],s:f[1],q:+f[2],e:ef(f[3]),r:f[4],e2:ef(f[5]),r2:f[6]})}else throw Error('linha estranha: '+c.id+': '+x)}
 if(o[c.id]||!c.t.length||c.o.length<2)throw Error('carta incompleta: '+c.id);o[c.id]=c}return o};
const CTAS=lerCarta(CARTA_T),SOLTAS=lerCarta(SOLTA_T),TODASL={...CTAS,...SOLTAS};
/* quem pode começar cada história: idade, e o que precisa existir antes */
const ARCO={
 crianca:{i:[7,10],w:1.6},avo:{i:[66,76],w:1.2},bravo:{i:[38,60],w:1.2},colec:{i:[26,44],if:S=>S.games.length>1},prof:{i:[28,45],if:S=>S.games.some(g=>g.score>=5)},casal:{i:[20,30],if:S=>S.fans>250},
 rival:{i:[34,52],if:S=>S.fans>600&&S.office>0&&S.week-S.games[0].wk<50&&!!rivalC(S)},ex:{i:[20,60],if:()=>false},misterio:{i:[24,48],if:S=>S.office>0&&S.games.length>2},fora:{i:[19,38],if:S=>S.fans>2500},aces:{i:[20,45],if:S=>S.fans>350},mae:{i:[34,44],if:S=>S.fans>250},hosp:{i:[8,11],if:S=>S.fans>250},
 banda:{i:[17,25],if:S=>S.fans>200},ideias:{i:[52,64]},carteiro:{i:[40,52],if:S=>year(S)<1999&&S.games.length>1},estrada:{i:[28,45],if:S=>year(S)>1989&&year(S)<2032},teoria:{i:[15,24],if:S=>S.games.length>2},estacao:{i:[30,46],if:S=>year(S)>2032},maquina:{i:[3,9],if:S=>year(S)>2028},
 gemeos:{i:[8,11],w:1.2},jornal:{i:[13,17],w:1.1,if:S=>S.games.length>1},biblio:{i:[36,54],if:S=>S.fans>300},locadora:{i:[27,44],w:1.3,if:S=>year(S)>1992&&year(S)<1999&&S.fans>150},vizinho:{i:[58,70],w:1.1,if:S=>S.games.length>1&&S.office<4}};
const FORAC=[['Helsinque','Aino','f'],['Osaka','Haruto','m'],['Lyon','Camille','f'],['Cracóvia','Ola','f'],['Lagos','Chidi','m'],['Montevidéu','Lucía','f'],['Reiquiavique','Sigga','f'],['Hanói','Linh','f'],['Cairo','Karim','m'],['Toronto','Priya','f'],['Tbilisi','Giorgi','m'],['Valparaíso','Matías','m']];
const BANDAS=['Ferro a Vapor','Os Centrífugos','Molho Escuro','Vizinhos de Cima','Pane Geral','Feijão Elétrico','Sabão em Pedra'];
const rivalC=S=>{const l=rivals(S).filter(r=>!S.rv[r.id]?.owned&&!(S.cx?.pe||[]).some(p=>p.a==='rival'&&!p.fim&&p.x.rid===r.id));return l.length?pick(l):null};
const NOVACX=()=>({l:[],pe:[],ag:[],nx:0,n:0,np:0,us:{},ua:{},te:0,tr:0,vg:null,nr:0});
const LMAX=70,MURAL=12;
const novasC=S=>(S.cx?.l||[]).filter(l=>!l.ld).length,muralC=S=>(S.cx?.l||[]).filter(l=>l.mu);

/* ---------- quem escreve ---------- */
/* uma pessoa do mundo com a idade certa, ou alguém novo da mesma cidade */
function remet(S,i,ge){const w=mundo(S),us=new Set([...S.cx.pe.map(p=>p.q.n),...S.staff.map(p=>p.n)]);if(i[0]>17){const g=livresG(S,g=>{const a=idG(S,g);return a>=i[0]&&a<=i[1]&&!us.has(g.n)&&(!ge||g.ge===ge)});if(g.length&&R()<.6){const x=g[Math.floor(R()*Math.min(4,g.length))];return{n:x.n,u:x.u,ge:x.ge,na:x.na,c:x.c,mg:x.i}}}
 const G_=ge||pick(['f','m']);let n,k=0;do n=pick(G_==='f'?NFE:NMA);while(us.has(n)&&++k<40);return{n,u:pick(SOBRE),ge:G_,na:year(S)-Math.round(rnd(i[0],i[1])),c:Math.floor(R()*w.cs.length)}}
const idadeC=(S,q)=>year(S)-q.na,cidadeC=(S,q)=>q.fo||mundo(S).cs[q.c]?.n||mundo(S).cs[0].n;
const lookC=(S,q)=>lookN(q.n+q.u,q.ge,Math.max(4,idadeC(S,q)));
/* a história de alguém começa: a pessoa guarda o jogo que conheceu primeiro */
function novoPal(S,a){const A=ARCO[a],C=S.cx,x={};let q;if(a==='fora'){const f=pick(FORAC);q={n:f[1],u:'',ge:f[2],na:year(S)-Math.round(rnd(...A.i)),c:0,fo:f[0]}}else if(a==='maquina')q={n:pick(['Setor 7','Unidade 12','Corredor 4','Balcão 9']),u:'',ge:'m',na:year(S)-Math.round(rnd(...A.i)),c:Math.floor(R()*mundo(S).cs.length)};else q=remet(S,A.i,a==='casal'?null:undefined);
 const g=jogoC(S,a);x.j=g.name;x.jw=g.wk;if(a==='rival'){const r=rivalC(S);if(!r)return null;x.rid=r.id;x.riv=r.n}const o=()=>{let n;do n=pick(R()<.5?NFE:NMA);while(n===q.n);return n};if(['avo','mae'].includes(a)){do x.fi=pick(NMA);while(x.fi===q.n)}else if(a==='crianca')x.fi=o();if(['colec','casal','gemeos'].includes(a))x.co=o();if(a==='vizinho')q.c=mundo(S).casa||0;if(a==='estrada'){do x.co=pick(NFE);while(x.co===q.n)}if(a==='banda')x.bd=pick(BANDAS);if(a==='misterio'){const w=mundo(S);x.cL=w.cs.filter(c=>c.k!==q.c)[Math.floor(R()*(w.cs.length-1))].n}
 const p={i:++C.np,a,q,st:0,v:0,tg:[],nx:S.week,w0:S.week,x,h:[]};C.pe.push(p);C.ua[a]=S.week;(S.vs=S.vs||{})['cx_'+a]=1;return p}
/* que jogo a pessoa conhece: um dos bons, de preferência recente */
function jogoC(S,a){const l=S.games.slice(0,14).map((g,i)=>[g,(g.score+1)**2*(1/(1+i*.18))*(a==='bravo'?(11-g.score):1)*(g.units>40?1:.2)]);let z=R()*l.reduce((s,x)=>s+x[1],0);for(const x of l){z-=x[1];if(z<=0)return x[0]}return l[0][0]}

/* ---------- condições ---------- */
const cmpC=(a,s,b)=>s==='<'?a<b:s==='>'?a>b:s==='>='?a>=b:s==='<='?a<=b:a===b;
/* devolve 1 se a carta cabe agora, e -1 se só falta idade */
function cabeCx(S,c,p){const y=year(S),g=S.games[0];let id=0;for(const t of c.cd){const m=t.match(/^([A-Za-z]+)(>=|<=|==|<|>)(-?[\d.]+)$/);let r;if(m){const k=m[1],b=+m[3];if(k==='i'&&!p)continue;const a=k==='i'?idadeC(S,p.q):k==='v'?p?.v||0:k==='y'?y:k==='n'?g?.score??0:k==='bv'?g?.bv||0:k==='r'?(g&&g.mod!=='gratis'&&S.week-g.wk<40?g.rn||1:1):k==='parado'?(S.dev||!g?0:S.week-g.wk):k==='anoJ'?(S.games.length?(S.week-S.games[S.games.length-1].wk)/48:0):k==='mes'?month(S):k==='jogos'?S.games.length:k==='anoE'?(S.week-(S.games[S.games.length-1]?.wk||S.week))/48:0;r=cmpC(a,m[2],b);if(!r&&k==='i'&&m[2][0]==='>'){id=1;continue}}
  else if(t[0]==='+')r=p?.tg.includes(t.slice(1));else if(t[0]==='!')r=!p?.tg.includes(t.slice(1));else if(t==='casa')r=!!p?.pid&&S.staff.some(s=>s.id===p.pid);else if(t==='nunca')r=false;else if(t==='cid')r=!!S.cid;else if(t==='rev')r=S.revs.length>0;else if(t==='esc')r=!!S.esc;else if(t==='trofeu')r=S.troph.some(t=>t.c!=='abacaxi'&&t.y>=y-1);else if(t==='porta')r=!!g&&g.score>=6&&portTo(S,g).length>0;else if(t==='serie')r=!S.prom&&seqs(S).some(e=>!e.wait&&S.week-e.last>70&&!e.dn);else if(t==='livre')r=!S.wish;else throw Error('condição de carta: '+t);
  if(!r)return 0}return id?-1:1}

/* ---------- o texto ---------- */
const CHAV=/\{([^{}]+)\}/g;
function valC(S,k,q,p,d){if(d&&d[k]!==undefined)return d[k];const w=mundo(S),x=p?.x||{},g0=S.games[0],rg=i=>REG[w.cs[i]?.b]||REG[w.bs[0][0]];if(k.includes('/')){const[a,b]=k.split('/');return q.ge==='f'?b:a}
 switch(k){case'n':return q.n;case'c':return cidadeC(S,q);case'i':return String(Math.max(1,idadeC(S,q)));case'est':return S.studio;case'j':return x.j||jogoC(S).name;case'jn':return g0?.name||S.studio;case'anos':return anosT(Math.max(1,Math.round((S.week-(p?.w0??S.week))/48)));case'a0':return String(1986+Math.floor((p?.w0??S.week)/48));case'com':return rg(q.c).com;case'cos':return rg(q.c).cos[S.week%3];
  case'fi':case'co':case'bd':case'riv':case'cL':return x[k]||'';case'ul':return p?.ul||''}return'{'+k+'}'}
/* quem viaja manda notícias de lugares diferentes */
const viajaC=(S,p)=>{const w=mundo(S),n=w.cs.length,a=(p.x.pa??p.q.c)%n,b=(a+1+Math.floor(R()*(n-1)))%n,r=REG[w.cs[b].b]||REG[w.bs[0][0]];p.x.pa=b;return{cP:w.cs[b].n,cQ:w.cs[(b+1+Math.floor(R()*(n-1)))%n].n,cosP:r.cos[S.week%3],comP:r.com,fesP:r.fes,cPk:b}};
const txC=(S,t,q,p,d)=>juntaT(t.replace(CHAV,(m,k,i)=>{const v=String(valC(S,k,q,p,d)),a=t.slice(0,i);return i===0||/[.!?]”? $|¶ $|“$/.test(a)?cap1(v):v}));
/* o papel de cada época. Histórias longas são de quem insiste em escrever à mão */
function papelC(S,c,q,solta){const i=idadeC(S,q),y=yf(S);if(c.pa)return c.pa;if(!solta)return'sulfite';const r=R();if(y>=2032&&r<.6)return'luz';if(y>=2012&&i<56&&r<(y<2032?.5:.72))return'rede';if(y>=1997&&i<62&&r<(y<2012?.52:.76))return'email';return i<13?pick(['caderno','xadrez']):i>61?'pautado':i<24?pick(['xadrez','sulfite','caderno']):'sulfite'}
const letraC=(S,pa,q)=>['datilo','timbrado'].includes(pa)?'mq':['email','rede','luz'].includes(pa)?'tx':(i=>i<13?'cr':i<24?'jo':i>61?'id':(q.n.length+q.u.length)%2?'a2':'ad')(idadeC(S,q));

/* ---------- chega uma carta ---------- */
function poeCarta(S,c,q,p,d={},solta){const C=S.cx,us=C.us[c.id]||0;C.us[c.id]=us+1;C.ut=C.ut||{};C.ut[c.id]=S.week;let t=c.t[(us+(p?.i||0))%c.t.length];if(solta&&/71 anos|I.m 71/.test(t))q.na=year(S)-71;else if(solta&&/professora|esqueci de pedir|Desenhei a capa|teacher|forgot to ask|I drew the cover/.test(t))q.na=year(S)-Math.round(rnd(9,13));
 if(p?.a==='estrada')Object.assign(d,viajaC(S,p));const pa=papelC(S,c,q,solta),x=txC(S,t,q,p,d),ks=new Set();for(const o of c.o)for(const s of[o.n,o.s,o.r,o.r2||''])for(const m of s.matchAll(CHAV))ks.add(m[1]);const D={...d};for(const k of ks)if(!k.includes('/'))D[k]=valC(S,k,q,p,d);
 const l={i:++C.n,w:S.week,k:c.id,q:{...q},x:(p?.sr&&!p.an?'Vocês não responderam à minha última carta. Deve ter se perdido. ¶ ':'')+x,op:c.o.map(o=>[txC(S,o.n,q,p,D),((s,ch)=>s+(ch?`${/[.?!]$/.test(s)?'':'.'} Custa ${fm(ch)}`:''))(txC(S,o.s,q,p,D),custoC(S,o)),o.q||0]),pa,an:c.an,le:letraC(S,pa,q),d:D,ld:0};if(p){l.p=p.i;if(p.a==='misterio'&&p.st<3)l.ano=1;if(p.a==='rival')l.d.riv=p.x.riv}if(solta&&R()<.34&&!['datilo','luz','convite'].includes(pa)&&c.id!=='s_bilhete')l.ps=txC(S,pick(PS_T),q,p,D);
 C.l.unshift(l);if(C.l.length>LMAX){let i=C.l.length-1;while(i>30&&(C.l[i].mu||!C.l[i].ld&&S.week-C.l[i].w<240))i--;C.l.splice(i,1)}if(chk(S,'a_carta'))respAutoC(S,l);return l}
const custoC=(S,o)=>{const t=o.e.concat(o.e2||[]).filter(t=>/^c-/.test(t)).map(t=>+t.slice(1));return t.length?Math.round(-Math.min(...t)*110*sc(S)/10)*10:0};
/* o próximo passo de uma história */
function passoP(S,p){const l=k=>Object.values(CTAS).filter(c=>c.a===p.a&&c.p===k);for(let k=p.st+1;k<p.st+3;k++){const a=l(k);if(!a.length)break;const v=a.map(c=>[c,cabeCx(S,c,p)]),ok=v.filter(x=>x[1]===1);if(ok.length){const c=ok[Math.floor(R()*ok.length)][0];p.st=k;return c}if(v.some(x=>x[1]===-1)){p.nx=S.week+48;return 0}}p.fim=1;return null}
const esperaP=(S,p)=>{const a=Object.values(CTAS).filter(c=>c.a===p.a&&c.p===p.st+1);if(!a.length){p.fim=1;return}const e=a[0].es;p.nx=S.week+Math.round(Math.max(.35,rnd(e[0],e[1]+.3))*48)};
function escreveP(S,p){const m=p.q.mg!==undefined&&pG(S,p.q.mg);if(m&&m.mo&&p.a!=='avo'){p.fim=1;return null}if(p.a==='rival'&&(S.rv[p.x.rid]?.owned||!rivals(S).some(r=>r.id===p.x.rid))){p.fim=1;return null}const u=S.cx.l.find(l=>l.p===p.i);if(u&&u.r===undefined){u.r=-1;p.v=Math.max(-100,p.v-6);p.sr=1}else p.sr=0;const c=passoP(S,p);if(!c)return null;let q=p.q;if(p.a==='avo'&&p.st>3)q={n:p.x.fi,u:p.q.u,ge:'m',na:p.x.fn||(p.x.fn=year(S)-Math.round(rnd(19,24))),c:p.q.c};if(p.a==='misterio')p.an=p.st<4;const l=poeCarta(S,c,q,p,c.t.some(t=>t.includes('{gq}'))?pedeC(S):{});p.sr=0;esperaP(S,p);if(p.a==='avo'&&p.st===4)l.luto=1;return l}
/* carta solta que combina com o momento */
function cartaS(S){const C=S.cx,l=Object.values(SOLTAS).filter(c=>cabeCx(S,c,null)===1&&(!C.us[c.id]||['s_serie','s_pedido'].includes(c.id)&&S.week-(C.ut[c.id]||0)>90||S.week-(C.ut[c.id]||0)>1900)).map(c=>[c,(c.cd.some(t=>!/^[iy]/.test(t))?2.1:1)*(c.id==='s_prim'?50:1)*(['s_serie','s_pedido'].includes(c.id)?1.6:1)*(C.us[c.id]?.35:1)*viuEv(S,'cx_'+c.id)]);if(!l.length)return null;let z=R()*l.reduce((a,x)=>a+x[1],0),c=l[0][0];for(const x of l){z-=x[1];if(z<=0){c=x[0];break}}
 (S.vs=S.vs||{})['cx_'+c.id]=1;const f=c.cd.map(t=>t.match(/^i(>=|<)(\d+)$/)).find(Boolean),q=remet(S,f?f[1]==='<'?[8,+f[2]-1]:[+f[2],+f[2]>60?88:+f[2]+26]:c.pa==='datilo'?[42,68]:[14,54]),d={};
 if(c.cd.some(t=>/^anoJ/.test(t)))d.j=S.games[S.games.length-1].name;if(c.id==='s_serie'){const e=pick(seqs(S).filter(e=>!e.wait&&S.week-e.last>70&&!e.dn));d.sr=e.n}if(c.id==='s_pedido')Object.assign(d,pedeC(S));return poeCarta(S,c,q,null,d,1)}
const pedeC=S=>{const g=pick(S.genres),t=pick(S.themes.filter(t=>fit(t,g)>0))||S.themes[0];return{gk:g,tk:t,gq:low(g),gQ:GE[g].n,tq:TH[t].n.toLowerCase()}};
/* carta com pista: conta para onde foi o gosto do público de um gênero */
function cartaP(S){const l=mudosG(S);if(!l.length)return null;const nv=(S.go.nv||[]).filter(g=>l.includes(g)),us=[...new Set(S.games.slice(0,6).flatMap(g=>[g.genre,g.genre2]))].filter(g=>l.includes(g)),g=nv.length&&R()<.7?nv[0]:us.length&&R()<.7?pick(us):pick(l),p=saboG(S,g),o=movG(S,g),qm=!p?.m,qd=!p?.d&&(!qm||R()<.32+salX(S,'fic')),C=S.cx,q=remet(S,pick([[9,12],[14,22],[24,52],[24,52],[63,78]])),d={gk:g,gq:low(g)},vez=(k,a)=>{const n=C.us[k]||0;C.us[k]=n+1;return a[(n+S.mu.s.length)%a.length]},t=[pick(PIST_T.ab),qm?vez('pm'+K[o.pa],PIST_T.m[K[o.pa]]):'',qd?vez('pd'+K[o.de],PIST_T.d[K[o.de]]):'',pick(PIST_T.fim)].filter(Boolean),i=idadeC(S,q),pa=papelC(S,{pa:''},q,1);
 S.go.nv=(S.go.nv||[]).filter(x=>x!==g);const L={i:++C.n,w:S.week,k:'pista',q,x:txC(S,t.length>2?`${t[0]} ¶ ${t.slice(1,-1).join(' ')} ¶ ${t[t.length-1]}`:t.join(' ¶ '),q,null,d),op:[['Colar no quadro de pistas','A equipe consulta na hora de dividir o foco. Mais 2 ideias',0,'C'],...(saboTudo(S,g,qm,qd)?[]:[['Escrever pedindo mais detalhes','Descobre a outra metade do gosto deste público',0,'E']]),['Agradecer com um pôster','Uns fãs a mais',0,'A']],pa,an:'',le:letraC(S,pa,q),d:{gk:g,m:qm?1:0,d:qd?1:0},ld:0};if(i<9)L.an='desenho';C.l.unshift(L);if(C.l.length>LMAX)C.l.pop();if(chk(S,'a_carta'))respAutoC(S,L);return L}
const saboTudo=(S,g,m,d)=>{const p=saboG(S,g);return(p?.m||m)&&(p?.d||d)};
/* toda semana: a caixa recebe, no ritmo dos seus fãs */
function correioS(S){if(S.sem||S.over||!S.cx||!S.mu)return;const C=S.cx;{const i=C.ag.findIndex(a=>a.w<=S.week);if(i>=0){const a=C.ag.splice(i,1)[0],c=TODASL[a.id];if(c)poeCarta(S,c,a.q,null,a.d||{},1);return}}
 if(S.week%4===2){const m=muralC(S).length;if(m){S.gas=cl(S.gas+Math.min(3,m*.3),0,100);for(const p of S.staff)enche(p,4,Math.min(2,m*.2))}if(C.vg&&S.week-C.vg.w>72)C.vg=null;C.pe=C.pe.filter(p=>!p.fim||S.week-p.nx<960||C.l.some(l=>l.p===p.i)).slice(-40)}
 if(!S.games.length||S.week<C.nx||S.week-S.games[S.games.length-1].wk<5)return;C.nx=S.week+Math.round(rnd(7.5,12)*(S.fans<150?1.6:S.fans<1500?1.2:1)*(1-.1*nivS(S,'corr')));
 const at=C.pe.filter(p=>!p.fim),du=at.filter(p=>p.nx<=S.week).sort((a,b)=>a.nx-b.nx),mu=mudosG(S).length;if(!C.us.s_prim&&S.games.length===1)return cartaS(S);
 if(mu&&S.week-(C.up||-99)>30&&R()<(S.go.nv?.length?.3:.1)+.06*nivS(S,'corr')&&cartaP(S)){C.up=S.week;return}
 if(du.length&&R()<.8){for(const p of du)if(escreveP(S,p))return}
 if(at.length<4+(S.fans>5e4?1:0)+(S.fans>1e6?1:0)+salX(S,'cor2')&&R()<.6){const l=Object.keys(ARCO).filter(a=>!at.some(p=>p.a===a)&&(C.ua[a]===undefined||S.week-C.ua[a]>1300)&&(!ARCO[a].if||ARCO[a].if(S))).map(a=>[a,(ARCO[a].w||1)*(C.ua[a]===undefined?1:.3)*viuEv(S,'cx_'+a)]);if(l.length){let z=R()*l.reduce((s,x)=>s+x[1],0),a=l[0][0];for(const x of l){z-=x[1];if(z<=0){a=x[0];break}}const p=novoPal(S,a);if(p&&escreveP(S,p))return}}
 if(cartaS(S))return;if(mu&&S.week-(C.up||-99)>30&&cartaP(S))C.up=S.week}
/* as cenas da vida e do estúdio mantêm o ritmo de sempre. As cartas têm o delas */
function letters(S){if(S.week>=60&&S.week>=(S.flags.let||0)&&R()<=.09){S.flags.let=S.week+26;if(R()<.6)proxMu(S,R()<.5?'f':'e')}correioS(S)}

/* ---------- responder ---------- */
const acheL=(S,i)=>S.cx.l.find(l=>l.i===i),palC=(S,l)=>l.p?S.cx.pe.find(p=>p.i===l.p):null;
function abreC(S,i){const l=acheL(S,i);if(!l||l.ld)return l;l.ld=1;if(l.k==='pista'){if(l.d.m)pistaG(S,l.d.gk,'m');if(l.d.d)pistaG(S,l.d.gk,'d')}return l}
/* a pessoa da carta vira candidata de verdade, com a memória do que você escreveu */
function vagaC(S,q,p){const C=S.cx;let g=p?.pp&&(S.livres.find(x=>x.id===p.pp.id)||null);if(!g&&p?.pp){g=JSON.parse(JSON.stringify(p.pp))}if(!g){const a=Math.max(18,idadeC(S,q));g=gente(S,{a,f:1.08+(p?Math.max(0,p.v)/500:0),n:q.n});g.u=q.u;g.look=lookN(q.n+q.u,q.ge,a);g.m.v=Math.round(20+(p?.v||0)*.4);g.m.me=[[S.week,p?`Escreveu a primeira carta para vocês em ${1986+Math.floor(p.w0/48)}`:'Chegou por causa de uma carta',12]];if(q.mg!==undefined)g.mgc=q.mg}
 g.de=p&&p.a!=='ex'?`uma carta de ${1986+Math.floor(p.w0/48)}`:p?'uma carta de saudade':'uma carta';if(p){p.pid=g.id}C.vg={p:g,w:S.week};S.cands=null;return g}
function fxC(S,l,e,p){const C=S.cx,dob=1+salX(S,'car');for(const t of e){const m=t.match(/^([a-z]+)([+-][\d.]+)$/),k=m?m[1]:t,x=m?+m[2]:0;
  if(m)switch(k){case'v':if(p)p.v=cl(p.v+x,-100,100);break;case'f':S.fans=Math.max(0,Math.round(S.fans+x*.38*sc(S)*dob));break;case'r':S.rp=Math.max(0,S.rp+x);break;case'g':S.gas=cl(S.gas+x*.7,0,100);break;case'c':S.cash+=Math.round(x*110*sc(S)/10)*10;break;case'i':S.imp=cl(S.imp+x,0,100);break;case'h':if(S.dev)S.dev.hype=Math.max(0,S.dev.hype+x);break;case'b':if(S.dev)S.dev.bugs=Math.max(0,S.dev.bugs+x);else C.te=Math.max(C.te,S.week+24);break;case'bv':if(S.games[0]?.bv)S.games[0].bv=Math.max(0,S.games[0].bv+x);break;case'pop':if(S.cid)S.cid.pop+=x;break;default:throw Error('efeito de carta: '+t)}
  else if(k[0]==='+'){if(p&&!p.tg.includes(k.slice(1)))p.tg.push(k.slice(1))}else if(k==='fim'){if(p)p.fim=1}else if(k==='vaga')vagaC(S,l.q,p);else if(k==='vaga2')vagaC(S,remet(S,[21,27]),null);else if(k==='testa1'||k==='testa3')C.te=Math.max(C.te,S.week)+48*+k[5];else if(k==='trilha'){if(S.dev&&!S.dev.ready)lift(S.dev,3,1.12);else C.tr=1}else if(k==='tregua')S.flags.ass=Math.max(S.flags.ass||0,S.week+96);else if(k==='prom')S.prom={n:l.d.sr,until:S.week+96};
  else if(k==='pedido'){const d=l.d.gk?l.d:Object.assign(l.d,pedeC(S));S.wish={theme:d.tk,genre:d.gk,until:S.week+96,fan:`${l.q.n}, de ${cidadeC(S,l.q)}`,q:l.q}}else if(k==='versao'){const g=S.games[0];if(g)C.vr={wk:g.wk,n:g.name,z:S.week+60}}else throw Error('efeito de carta: '+t)}}
function respondeC(S,i,n){const l=acheL(S,i);if(!l||l.r!==undefined)return'';abreC(S,i);const p=palC(S,l),C=S.cx;let t='';if(l.k==='pista'){const o=l.op[n][3]||l.op[n][0][0];if(o==='C'){S.rp+=2;t='A pista ficou no quadro, com um alfinete vermelho.'}else if(o==='E'){pistaG(S,l.d.gk,'m');pistaG(S,l.d.gk,'d');l.d.m=l.d.d=1;t=`A resposta chegou em dez dias. ${fraseG(S,l.d.gk)}`}else{S.fans+=Math.round(18*sc(S)*(1+salX(S,'car')));t='O pôster chegou sem amassar. Virou assunto na rua.'}}
 else{const o=TODASL[l.k].o[n],cu=custoC(S,o);if(cu&&S.cash<cu)return'';const ok=!o.q||R()*100<o.q;fxC(S,l,ok?o.e:o.e2,p);t=txC(S,ok?o.r:o.r2,l.q,p,l.d);l.ok=ok?1:0}
 l.r=n;l.rx=t;l.rl=l.op[n][0];C.nr++;if(p){p.ul=l.rl;p.h.push([l.w,l.i,l.rl]);if(p.h.length>8)p.h.shift()}return t}
/* no modo cheater, a equipe responde. Você lê quando quiser */
function respAutoC(S,l){abreC(S,l.i);l.ld=0;const v=l.k==='pista'?l.op.map((o,i)=>(o[3]||o[0][0])==='E'?9:(o[3]||o[0][0])==='C'?4:1):TODASL[l.k].o.map(o=>o.q?-5:o.e.reduce((a,t)=>{const m=t.match(/^([a-z]+)([+-][\d.]+)$/);return a+(m?({v:.5,f:.08,r:1,g:.5,c:.6,i:.6,h:.3}[m[1]]||.3)*+m[2]:t==='vaga'||t==='fim'?0:t==='prom'?-4:3)},0)-(custoC(S,o)>S.cash*.1?99:0));respondeC(S,l.i,maior(v))}
const muralL=(S,i)=>{const l=acheL(S,i);if(!l)return 0;if(l.mu){delete l.mu;return 1}if(muralC(S).length>=MURAL)return 0;l.mu=1;return 1};
/* o que se sabe do gosto, em uma frase */
const fraseG=(S,g)=>{const p=saboG(S,g),o=movG(S,g);if(!p)return'';const a=[p.m&&`quer ${o.q>1?'bem ':''}mais ${KN[K[o.pa]]} do que antes`,p.d&&`liga ${o.q>1?'bem ':''}menos para ${KN[K[o.de]]}`].filter(Boolean);return a.length?`O público de ${low(g)} ${a.join(' e ')}.`:''};
/* quem saiu da equipe escreve, meses depois */
function saiuC(S,p){const C=S.cx;if(!C||!p?.m||p.me||C.pe.some(x=>x.a==='ex'&&!x.fim)||S.week-(C.ua.ex??-999)<300||C.pe.some(x=>x.pid===p.id))return;const c=S.mu&&p.mg!==undefined?pG(S,p.mg)?.c:undefined,o={...p,m:{...p.m,am:{},me:p.m.me.slice(0,3)}};delete o.fr;delete o.fo;C.ua.ex=S.week;C.pe.push({i:++C.np,a:'ex',q:{n:p.n,u:p.u||'',ge:NFE.includes(String(p.n).split(' ')[0])?'f':'m',na:p.na||year(S)-30,c:c??Math.floor(R()*mundo(S).cs.length)},st:0,v:Math.round(p.m.v*.4),tg:[],nx:S.week+Math.round(rnd(20,44)),w0:S.week,x:{j:S.games[0]?.name||S.studio},h:[],pid:p.id,pp:o})}
