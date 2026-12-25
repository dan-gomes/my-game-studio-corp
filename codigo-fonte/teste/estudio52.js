// partidas em que o robô usa salas, outras equipes, motor, publicadoras, testes, correções e cartas. Confere textos e números
const{G,run}=require('./sim3.js');const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0,pick=a=>a[Math.random()*a.length|0];let er=0;const bad=(...a)=>{er++;if(er<15)console.log('ERRO',...a)};
const ruim=(t,w)=>{if(typeof t!=='string'||/undefined|NaN|\bnull\b|\[object|[{}]|—|\.\.(?!\.)|  /.test(t))bad('texto em '+w+': '+JSON.stringify(t).slice(0,220))};
const st={sala:0,fr:0,mt:0,pat:0,pub:0,tst:0,mexe:0,lic:0,resg:0,cartas:0,hist:0};
/* publicadora entra pelo start: o robô aceita a melhor proposta quando tem pouco dinheiro */
const s0=G.start;let USA=1;G.start=(S,W)=>{if(USA&&S.office<2){const o=G.ofertasP(S,W);for(const x of o){ruim(x.d,'publicadora');if(!Number.isFinite(x.adv)||x.pz<8)bad('proposta',x)}if(o.length&&Math.random()<.6){W.pb=pick(o);st.pub++}}return s0(S,W)};
function usa(S){const folga=S.cash-G.monthly(S)*6;
 if(!process.env.SEMSALA)for(const k of Object.keys(G.SAL)){if(G.podeSala(S,k))continue;const c=G.custoSala(S,k);if(folga>c*2.5&&Math.random()<.25){if(G.fazSala(S,k,Math.random()*2|0))st.sala++;break}}
 S.rt.cu=S.office>0?1:0;S.rt.jo=S.office>2?1:0;S.rt.fe=S.week%960<480?0:1;
 if(!process.env.SEMFR&&S.fr.length<G.maxF(S)&&G.podeEq(S).length>2){const l=G.podeEq(S).sort((a,b)=>(b.lv.dir||0)-(a.lv.dir||0)),f=G.novaFr(S,{li:l[0].id,eq:l.slice(1,3).map(p=>p.id),md:pick(Object.keys(G.FRM)),or:1});if(f)st.fr++}
 if(!G.mtFalta(S).length&&!G.busy(S)&&S.cash>G.custoMt(S)*5&&(!S.mt||G.mtIdade(S)<.6)&&G.fazMotor(S,{n:'Trovão',ar:['g','j'],ab:1}))st.mt++;
 for(const g of S.games.slice(0,3))if(!G.busy(S)&&g.bv>5&&G.opsDe(S,g).includes('pat')){G.op(S,g,'pat');st.pat++}
 if(S.dev&&G.podeTst(S)&&S.cash>G.custoTst(S,'pub')*15&&Math.random()<.5){const r=G.testa(S,pick(['ami','pub',...(G.year(S)>1989?['prof']:[])]));st.tst++;if(r.f>=0&&r.mx&&r.t>=0&&G.mexeD(S,r.t,r.f))st.mexe++}
 for(const n in S.series)if(S.series[n].dn&&!S.series[n].ended&&S.cash>G.custoResg(S,n)*6&&G.resgata(S,n))st.resg++;
 for(const l of S.cx.l)if(l.r===undefined){const t=G.respondeC(S,l.i,Math.random()*l.op.length|0);st.cartas++;for(const x of[l.x,...l.op.flatMap(o=>[o[0],o[1]]),l.ps||'.'])ruim(x,l.k);if(t)ruim(t,l.k+' resposta')}}
const N=+process.argv[2]||4,sk=+(process.argv[3]||.5),anos=+process.argv[4]||60,u=process.argv[5]!=='0';USA=u;const o=[];
for(let i=0;i<N;i++){const S=G.fresh('T');let nf=0,gf=[],ab=0,sem=0;while(S.week<48*anos&&!S.over){run(S,sk,S.week+4);if(u&&!S.over)usa(S);for(const x of S.dia.slice(0,3)){ruim(x[1],'diário')}for(const x of S.log.slice(0,3))ruim(x[1],'jornal');const f=S.staff.filter(p=>G.fora_p(S,p)).length;ab+=f;sem+=S.staff.length-1;for(const f of S.fr){for(const h of f.h)ruim(h[1],'equipe');if(f.dev&&f.dev.pts.some(v=>!Number.isFinite(v)))bad('pts',f)}for(const p of S.staff)if(p.fr&&!S.fr.some(f=>f.i===p.fr))bad('gente em equipe que não existe',p.n)}
 gf=S.games.filter(g=>g.fr);S.q_=[ab/Math.max(1,sem),gf.length,avg(gf.map(g=>g.score)),avg(S.games.filter(g=>!g.fr).map(g=>g.score))];st.lic+=S.mt?.lic.length||0;st.hist+=S.cx.np;o.push(S);if(!i)console.log('KB',JSON.stringify(S).length/1024|0)}
const f=(g,d=1)=>avg(o.map(g)).toFixed(d);
console.log(u?'usa tudo':'só o básico','sk',sk,'anos',anos,'| faliu',o.filter(S=>S.over).length+'/'+N,'nota',f(S=>S.q_[3],2),'jogos',f(S=>S.games.length,0),'das outras equipes',f(S=>S.q_[1],0),'nota delas',f(S=>S.q_[2],2),'| fãs k',f(S=>S.fans/1e3,0),'caixa M',f(S=>S.cash/1e6,0),'sede',f(S=>S.office),'| fora por vez',(avg(o.map(S=>S.q_[0]))*100).toFixed(1)+'%','motor q',f(S=>S.mt?.q||0,2),'ganho M',f(S=>(S.mt?.ga||0)/1e6,1),JSON.stringify(st));
console.log(er?er+' ERROS':'TUDO CERTO');process.exitCode=er?1:0;
