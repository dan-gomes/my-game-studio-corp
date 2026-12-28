const fs=require('fs');const G=new Function(fs.readFileSync(process.env.IDI==='en'?'web/logic_en.js':'web/logic.js','utf8')+';return G')();
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function run(S,sk,end){const st={ev:{},port:0,aw:0,seq:0,seq8:0,hyb:0,riv:0,raid:0,left:0,why:0};let guard=0;
 while(S.week<end&&!S.over&&guard++<30000){
  while(S.pend.length){const p=S.pend.shift();st.ev[p.t==='ev'?p.id:p.t]=(st.ev[p.t==='ev'?p.id:p.t]||0)+1;if(p.t==='aw')st.aw+=p.res.filter(r=>r.noms[0].mine).length;
   if(p.t==='fase'){if(!S.dev)continue;const v=G.fv(S.dev,p.n),o=[0,1,2,3,4,5].sort((a,b)=>Math.random()<Math.max(0,sk)?v[b]-v[a]:Math.random()-.5);G.fase(S,p.n,o.slice(0,2));continue}
   if(p.t==='ent'){while(p.i<p.q.length){if(p.q[p.i].id!=='x'){const W=G.IVw?.[p.q[p.i].id];}const o=G.opsEnt(S,p),q=G.pergunta(S,p);if(/undefined|NaN|null/.test(q+JSON.stringify(o)))throw Error('ent '+q+JSON.stringify(o));G.responder(S,p,Math.floor(Math.random()*o.length))}continue}
   if(p.t==='fest'){const r=G.recentes(S,60);if(r.length){const x=G.festival(S,r.indexOf(r.slice().sort((a,b)=>b.score-a.score)[0]));st.fest=(st.fest||0)+(x.po===1)}continue}
   if(p.t==='feira'){if(S.cash>250*G.OF[S.office].s*3)G.feira(S,S.cash>20000*G.OF[S.office].s?2:0);continue}
   if(p.t==='copa'){let m=1;while(m){const r=G.recentes(S,290),i=r.map((g,i)=>i).filter(i=>!p.us.includes(r[i].wk+'|'+r[i].name)).sort((a,b)=>G.val(r[b],p.adv.k)-G.val(r[a],p.adv.k))[0];if(i===undefined)break;m=G.copaJoga(S,p,i)}if(p.fim){st.copas=(st.copas||0)+1;st.copa=(st.copa||0)+p.fim.win}continue}
   if(p.t==='ev'){const e=G.EV[p.id];if(e.x||S.dev||p.id==='pirata'||true){for(const k of['t','d'])if(typeof e[k]==='function'){const v=e[k](S,p);if(!v||/undefined|NaN/.test(v))throw Error(p.id+' '+v)}const n=S.staff.length;if(p.id==='excl'&&!S.dev)continue;G.choose(S,p.id,Math.floor(Math.random()*e.o.length),p);if(S.staff.length<n)st.left++}}}
  if(S.dev&&!S.dev.ready&&!S.dev.te&&sk>0&&G.podeTst?.(S)&&S.cash>G.custoTst(S,'pub')*20)G.testa(S,'pub');
  if(S.dev&&S.dev.ready&&S.dev.bugs<1.5){const d=S.dev,pv=G.valor(S,G.palpite(S),d);let R=1;if(sk>0){let b=0;for(let r=.5;r<1.9;r+=.1){const x=r*G.demanda(r,pv);if(x>b){b=x;R=r}}}const g=G.release(S,{r:R,mod:sk>0&&G.modos(S,d).includes('demo')&&G.palpite(S)>7?'demo':'cheio',ed:sk>0&&S.fans>1e4});if(d.pub)st.pub=1;const sum=1+g.why.reduce((a,w)=>a+w[1],0);if(Math.abs(sum-g.score)>1.1)st.why++;if(/undefined|NaN/.test(JSON.stringify([g.why,g.mul,g.tip,S.pend])))throw Error('texto '+JSON.stringify([g.tip,g.mul,S.pend]));if(d.genre2)st.hyb++;if(d.ser){st.seq++;if(g.score>=8)st.seq8++}G.goals(S);continue}
  if(!G.busy(S)){const y=G.year(S);
   for(const t of G.TE)if(t.y<=y&&!S.techs.includes(t.id)&&S.rp>=t.c){S.rp-=t.c;S.techs.push(t.id)}
   for(const b of G.livrosDe(S))if(S.rp>b.c+15&&sk>0&&Math.random()<.3)G.ler(S,b.id);
   for(const p of S.staff)if(S.rp>30){const t=['prog','rote','arte','som','dir','prod','eng'].find(j=>j!==p.job&&G.can(p,j)&&!p.lv[j]);if(p.lv[p.job]>=(p.me?3:5)&&t)G.swap(S,p,t);else G.train(S,p)}
   const nx=G.sedeOk(S);if(nx&&S.cash>nx.c*(sk<0?1.02:1.6)){S.office++;S.cash-=nx.c}
   while(S.staff.length<G.OF[S.office].cap&&S.cash>(sk<0?2500:G.monthly(S)*8+9000)){const p=(p=>(G.contrata(S,p),p))(G.candidatos(S)[0]);S.cash-=p.pay;S.staff.push(p)}
   if(sk>0){for(const r of G.rivals(S))if(!S.rv[r.id]?.owned&&S.cash>G.price(S,r.id)*3&&S.office>1){G.buy(S,r.id);if(S.rv[r.id].owned)st.riv++}
    const g=S.games.slice(0,4).find(g=>g.score>=7&&G.portTo(S,g).length&&!g.ports);if(g){const k=G.portTo(S,g).sort((a,b)=>G.base(b,G.yf(S))-G.base(a,G.yf(S)))[0];if(S.cash>G.portCost(S,g,k)*4){G.port(S,g,k);st.port++;continue}}}
   if(!G.conNeed(S).length){const l=a=>G.parts(S,a).pop().i,C={chip:l(G.CH),media:l(G.MD),form:0,name:'X'};if(S.cash>G.conCost(C)*1.6){G.conStart(S,C);continue}}
   const ps=G.plats(S).filter(p=>G.PL[p].l<S.cash*.3).sort((a,b)=>G.base(b,G.yf(S))*(b==='telinha'?.3:1)-G.base(a,G.yf(S))*(a==='telinha'?.3:1));
   let size=0;for(let i=0;i<4;i++)if(S.staff.length>=G.SZ[i].q&&!(G.SZ[i].a>y)&&S.cash>(sk<0?G.SZ[i].c*1.3:G.SZ[i].c*2.2+G.monthly(S)*G.SZ[i].w/4*1.3))size=i;
   let genre=G.pick(S.genres),genre2=null,ser=null,theme=G.pick(S.themes);const smart=Math.random()<Math.max(0,sk),sq=G.seqs(S).filter(e=>!e.wait&&S.techs.length>e.techs);
   if(S.wish&&smart){genre=S.wish.genre;theme=S.wish.theme}
   else if(sq.length&&smart&&Math.random()<.6){const e=G.pick(sq);ser=e.n;theme=e.theme;genre=e.genre;genre2=e.genre2||null}
   else{const mx=G.lvOf(S.gl,genre)>=2?S.genres.filter(k=>k!==genre&&G.lvOf(S.gl,k)>=2):[];if(mx.length&&Math.random()<.5)genre2=G.pick(mx);if(smart)theme=S.themes.slice().sort((a,b)=>G.fit(b,genre,genre2)-G.fit(a,genre,genre2)+Math.random()-.5)[0]}
   if(sk>0&&size>1){const pv=[];for(let q=0;q<=size;q++)pv.push(G.preve(S,{theme,genre,genre2,ser,plat:ps[0]||'pc',size:q}));while(size>1&&pv[size]<7.5&&pv[size-1]>pv[size]+.4)size--}
   const W={theme,genre,genre2,ser,plat:ps[0]||'pc',size,focus:smart?G.ideal(genre,genre2,process.env.VELHO?undefined:S).slice():[3,3,2,2],name:G.nomes(S,{theme,genre,genre2},1)[0]+(S.games.length)};W.pub=smart?G.TH[theme].p[0]:G.pick(['L','J','A']);if(smart){let b=-1;for(let i=0;i<60;i++){const e={};for(const k in G.ST)e[k]=G.pick(Object.keys(G.ST[k].o));const v=G.estilos({...W,est:e}).v;if(v>b){b=v;W.est=e}}}W.capa={l:0,c:G.pick([0,1,2,3,4,5,6,7]),a:sk>0&&S.cash>30000*G.OF[S.office].s?'fama':'casa'};
   if(G.costOf(S,W)>S.cash)S.job=G.job(S);else G.start(S,W)}
  G.tick(S);for(const v of[S.cash,S.fans,S.rp,S.gas])if(!Number.isFinite(v))throw Error('NaN '+G.date(S))}
 return st}
module.exports={G,run};
if(require.main===module){
for(const[sk,mode,n]of[[-1,'classico',50],[0,'classico',40],[.5,'classico',50],[.95,'classico',40],[.5,'cruel',25],[.5,'aperto',25],[.5,'relax',25],[.5,'mono',25],[.5,'noventa',25]]){const o=[],snap={};for(let i=0;i<n;i++){const S=G.fresh('R',mode);const st=run(S,sk,1968);o.push({S,st})}
 const a=(f,d=1)=>avg(o.map(f)).toFixed(d);
 console.log(mode,'hab',sk,'| faliu',o.filter(x=>x.S.over).length+'/'+n,'ano',a(x=>G.year(x.S),0),'| nota',a(x=>avg(x.S.games.map(g=>g.score))),'1º',a(x=>x.S.games.at(-1)?.score||0),'jogos',a(x=>x.S.games.length,0),'| caixa mi',a(x=>x.S.cash/1e6,0),'fãs mil',a(x=>x.S.fans/1e3,0),'| seq',a(x=>x.st.seq),'≥8',a(x=>x.st.seq8),'| ports',a(x=>x.st.port),'troféus',a(x=>x.S.troph.length),'comprou',a(x=>x.st.riv),'consoles',a(x=>x.S.cons.length),'saíram',a(x=>x.st.left),'metas',a(x=>x.S.done.length)+'/'+G.GO.length,'pts',a(x=>G.finalScore(x.S),0),'esp',a(x=>x.S.esp.length,0),'rec',a(x=>x.S.rec.length,0),'hib',a(x=>x.S.hyb.length,0),'mês',a(x=>x.S.mes.length),'topo',a(x=>x.S.topo),'ano',a(x=>x.S.anos),'fest',a(x=>x.st.fest||0),'copa',a(x=>x.st.copa||0),'ent',a(x=>x.S.nent),'no hall',a(x=>G.hall(x.S).filter(g=>g.mine).length),'soma≠',a(x=>x.st.why))
 if(sk===.5&&mode==='classico'){const e={};o.forEach(x=>Object.entries(x.st.ev).forEach(([k,v])=>e[k]=(e[k]||0)+v/n));console.log('por partida:',Object.entries(e).map(([k,v])=>k+' '+v.toFixed(1)).join(', '));const S=o[0].S;console.log('save KB',(JSON.stringify(S).length/1024).toFixed(0),'boost',JSON.stringify(S.bo),JSON.stringify(S.ex));console.log(G.hall(S).map(g=>g.n+' ('+g.who+') '+g.score).join(' | '))}}
// saves antigos
if(fs.existsSync('teste/antigo.json')){const old=JSON.parse(fs.readFileSync('teste/antigo.json'));const U=G.up(JSON.parse(JSON.stringify(old)));console.log('v1->',U.v,U.games.length,U.cash===old.cash);run(U,.5,900);console.log('segue',G.date(U));}
const dani={"at":1,"cands":null,"cash":11100,"dev":null,"fans":0,"flags":{},"games":[],"gas":100,"genres":["acao","aventura","esporte","puzzle"],"goal":0,"held":0,"id":"mxxhta205f1j","job":null,"known":{},"learn":{},"log":[[0,"Você abriu um estúdio na garagem dos seus pais."]],"office":0,"over":0,"pend":[],"rp":6.7,"sales":[],"staff":[{"g":3,"h":3,"j":3.6,"look":{"hc":"#1d1412","hs":0,"sh":"#d23a20","sk":"#d99a68"},"me":1,"n":"Você","pay":0,"s":2.4}],"studio":"Games Dani","techs":[],"themes":["varzea","folclore","caramelo","espaco","boteco","onibus"],"trend":null,"v":1,"week":7};
const D=G.up(dani);run(D,.6,1920);console.log('Games Dani chega a',G.date(D),D.games.length,'jogos');
const M=G.legacy(null,D),N=G.fresh('Neto','classico',JSON.parse(JSON.stringify(M)));console.log('legado',M.runs[0].pts,G.rank(M.runs[0].pts),JSON.stringify(N.gl).slice(0,120));run(N,.5,400);
}
