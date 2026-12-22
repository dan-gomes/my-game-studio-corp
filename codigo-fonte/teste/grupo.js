// partidas em que o robô usa tudo do grupo: sócio, negócios, revista, escola, ONGs
const{G,run}=require('./sim3.js');const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0,pick=a=>a[Math.random()*a.length|0];
function joga(S,ate,o){const fluxo={};const log=(k,v)=>fluxo[k]=(fluxo[k]||0)+v;let t0=Date.now();
 while(S.week<ate&&!S.over){const c0=S.cash;run(S,o.sk,S.week+1);if(S.over)break;
  // resolve janelas novas
  S.pend=S.pend.filter(p=>{if(p.t==='ev'&&G.EV[p.id].x){G.choose(S,p.id,Math.random()*G.EV[p.id].o.length|0,p);return false}return!['edicao','forma','premioRev','novo3','msg','toast'].includes(p.t)});
  if(!o.grupo||S.week%4!==1)continue;const y=G.yf(S),folga=S.cash-G.monthly(S)*8;
  if(!S.revs.length&&y>1988&&folga>G.custoRev(S,0))G.fundaRev(S,{n:'Pixel Livre',sy:0,co:'#c2311b',li:pick(Object.keys(G.LI))});
  for(const r of S.revs){if(G.ME[r.me+1]?.a<=y&&folga>G.ME[r.me+1].c*2)G.subirMe(S,r);if(r.eq.length<(r.me>0?2:0)&&folga>2e4*G.escala(S)*.3){const q=G.criticos(S);r.eq.push(q[0])}
   for(let i=0;i<Math.min(3,r.fi.length);i++){const x=r.fi[i];if(x.nota!=null)continue;while(r.hs>0&&x.hr<3)G.jogaHora(r,i);x.nt={};for(const k of G.K)x.nt[k]=x.fx[k]?(x.fx[k][0]+x.fx[k][1])/2:6;x.nota=G.notaDe(x.nt);x.el=[0,2];x.de=5}}
  if(!S.esc&&y>1990&&folga>2e4)G.fundaEsc(S,'Escola');if(S.esc){const e=G.EN[S.esc.l+1];if(e&&e.a<=y&&folga>e.c*3)G.sobeEsc(S);if(S.staff.filter(p=>p.prof).length<1&&S.staff.length>3&&S.staff[1].m)S.staff[1].prof=1}
  for(const k of ['comp','acess','enferm'])if(folga>G.custoAp(S,2)*40)G.apoia(S,k,2);
  if(folga>0)for(const e of S.es)if(e.pt<.25&&e.fm>25&&folga>G.valorEst(S,e)*.8&&Math.random()<.05)G.investe(S,e.id,.25);
  for(const k in G.NEG)if(y>=G.NEG[k].a){const c=G.custoNeg(S,k);if(c&&folga>c*3&&Math.random()<.2){if(S.neg[k])G.cresceNeg(S,k);else G.abreNeg(S,k,G.diretores(S)[0])}}
 }return S}
module.exports={joga,G,run,avg};
if(require.main===module){const N=+process.argv[2]||4,ate=+process.argv[3]||2026;
for(const gr of[0,1])for(const sk of[.5,.95]){const o=[];for(let i=0;i<N;i++){const S=G.fresh('R');for(let y=1996;y<=ate;y+=10)joga(S,(y-1986)*48,{sk,grupo:gr});o.push(S)}
 console.log('grupo',gr,'hab',sk,'caixa M',avg(o.map(S=>S.cash/1e6)).toFixed(1),'fãs M',avg(o.map(S=>S.fans/1e6)).toFixed(2),'nota',avg(o.map(S=>avg(S.games.map(g=>g.score)))).toFixed(2),'jogos',avg(o.map(S=>S.games.length)).toFixed(0),'faliu',avg(o.map(S=>S.over?1:0)),'pts',avg(o.map(S=>G.finalScore(S))).toFixed(0),'KB',avg(o.map(S=>JSON.stringify(S).length/1024)).toFixed(0));
 const S=o[0];console.log('  estúdios',S.es.length,'fecharam',S.fech.length,'nota média',avg(S.es.flatMap(e=>e.hs.map(h=>h.s))).toFixed(1),'caixa med',(avg(S.es.map(e=>e.cx))/1e3|0)+'k','valor med',(avg(S.es.map(e=>G.valorEst(S,e)))/1e3|0)+'k');
 if(gr){const e=S.es.filter(e=>e.pt);console.log('  sócio de',e.length,'recebido',e.reduce((a,x)=>a+(x.pago||0),0)/1e6);for(const r of S.revs)console.log('  revista',G.ME[r.me].n,'cr',r.cr,'leitores',r.le,'alc',G.alcance(S,r)|0,'lucro total',(r.lu/1e3|0)+'k','último',r.hi[0]?.luc);if(S.esc)console.log('  escola',G.EN[S.esc.l].n,'fama',S.esc.fm|0,'custo mês',S.esc.cu,'gasto',(S.esc.tot/1e3|0)+'k','ult',JSON.stringify(S.esc.ult?.slice(0,6)));console.log('  ongs',JSON.stringify(Object.fromEntries(Object.entries(S.ong?.c||{}).map(([k,o])=>[k,o.l]))),'gasto',S.ong?.tot/1e3|0,'conf',S.ong?.cf|0);console.log('  neg',Object.entries(S.neg).map(([k,n])=>`${k} n${n.l} pôs ${(n.tot/1e6).toFixed(1)} voltou ${(n.ga/1e6).toFixed(1)} s${n.sa}`).join(' | '))}
 const an=S.staff.filter(p=>p.m).map(p=>G.animo(p));console.log('  ânimo',an.join(' '),'v',S.staff.filter(p=>p.m).map(p=>p.m.v).join(' '),'sonhos',S.staff.filter(p=>p.m).map(p=>p.m.ok||0).join(''))}
}
