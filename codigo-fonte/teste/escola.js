// escola, formatura, vida de quem se formou e respostas automáticas
const{G,run}=require('./sim3.js');const pick=a=>a[Math.random()*a.length|0],R=Math.random;
const ruim=(t,w)=>{if(typeof t!=='string'||!t||/undefined|NaN|null|\[object|  |\{n\}|\.\.(?!\.)|—|\bde os? /.test(t.replace('...','')))throw Error('texto ruim em '+w+': '+t)};
const cont={ev:{},ch:{},fx:{},ti:{},dest:{},desc:{},cartas:0,toast:0,auto:0,t:{}};const ex={};
const ver=(k,t)=>{ruim(t,k);(ex[k]=ex[k]||new Set()).add(t)};
function noite(S,modo){let g=0,F=S.esc.fo;cont.ch[F.ch.k]=(cont.ch[F.ch.k]||0)+1;while(g++<99){const p=G.passoF(S);if(!p)throw Error('sem passo');if(p.t){ver('cheg.t',p.t);ver('cheg.d',p.d)}for(const o of p.o||[]){ver(p.k+'.o',o[0]);ver(p.k+'.s',o[1])}
  if(p.k==='orador'){ver('ora',F.or.fa);if(F.or.m)ver('ora.m',F.or.m);ver('ora.f',F.or.fi)}
  if(p.k==='fim'){const r=F.res;cont.ti[r.ti]=(cont.ti[r.ti]||0)+1;for(const x of r.l){ver('dest',`${x.f}, porque ${x.pq}`);cont.fx[x.fx]=(cont.fx[x.fx]||0)+1}G.encerraF(S);if(S.esc.fo)throw Error('fo ficou');return r}
  if(!F.re){if(p.k==='diplomas'){const l=G.acoesF(S,F,p.a);for(const x of l){ver('aco',x[1]);ver('aco.s',x[2])}const o=l.filter(x=>x[3]);if(o.length&&R()<.6)ver('com',G.respF(S,pick(o)[0]))}
   else if(p.k==='premio'){for(const n of F.nm)ver('nom',n[2]);ver('pre',G.respF(S,R()*F.nm.length|0))}
   else if(p.o){const i=R()*p.o.length|0,t=G.respF(S,i);ver(p.k+'.r',t);if(p.k==='discurso'){ver('fala',F.dc.fa);for(const x of F.dc.l)ver('reac',x);cont.desc[F.dc.k]=cont.desc[F.dc.k]||[];cont.desc[F.dc.k].push(F.dc.ap)}}}
  if(p.k==='festa')for(const x of F.fl)ver('festa',x[1]);
  G.avancaF(S)}throw Error('noite sem fim')}
function vida(S,ate,auto){while(S.week<ate&&!S.over){
  const m0=S.week;for(const k in G.AVA)G.avS(S).m[k]=0;G.tick(S);
  let g=0;while(S.pend.length&&g++<60){const p=S.pend[0];if(p.t==='toast'){S.pend.shift();cont.toast++;if(!p.k)ver('toast',p.d);continue}
   if(auto){const t0=performance.now(),r=G.autoResp(S,auto);const dt=performance.now()-t0;if(r){cont.auto++;const c=cont.t[p.t]=cont.t[p.t]||[0,0,0];c[0]++;c[1]+=dt;c[2]=Math.max(c[2],dt);if(r[0]){ver('auto.t',r[0]);ver('auto.r',r[1]);if(r[2])ver('auto.x',r[2])}continue}}
   if(p.t==='retro'||p.t==='v13'){S.pend.shift();continue}
   if(p.t==='plano'){S.pend.shift();const h=G.anfitrioes(S),o=G.oradores(S,S.esc.tu[0]);if(!o.length)throw Error('sem orador');const l=G.lugaresF(S).filter(k=>G.custoLu(S,k)<S.cash);G.planeja_(S,{lu:pick(l)||'patio',te:pick(Object.keys(G.TEF)),pa:pick(h).k,or:pick(o)[0].id});continue}
   if(p.t==='forma'){S.pend.shift();noite(S);continue}
   if(p.t==='ev'){const e=G.EV[p.id];if(!e.x&&!S.dev&&!G.any(p.id)){S.pend.shift();continue}if(p.id==='excl'&&!S.dev){S.pend.shift();continue}const f=v=>typeof v==='function'?v(S,p):v;if(/^(es_|ex_|desiste)/.test(p.id)){cont.ev[p.id]=(cont.ev[p.id]||0)+1;ver(p.id+'.t',f(e.t));ver(p.id+'.d',f(e.d));for(const o of e.o){ver(p.id+'.o',f(o[0]));ver(p.id+'.s',f(o[1]))}}S.pend.shift();const r=G.choose(S,p.id,R()*e.o.length|0,p);if(r!=null&&/^(es_|ex_|desiste)/.test(p.id))ver(p.id+'.r',r);continue}
   if(p.t[0]==='v'&&p.t!=='vitoria'){S.pend.shift();if(p.t==='vfim')return;continue}
   if(['end','over','marco','conflict','fase','ent','fest','feira','copa','ready','rev','aw','msg','era','edicao','premioRev','novo3','disputa','assembleia','ranking','eraC','vitoria','cfim'].includes(p.t)){S.pend.shift();if(p.t==='over')return;continue}
   throw Error('pend '+p.t)}
  if(S.esc){const e=S.esc,t=e.tu[0];if(t&&e.ac>0&&R()<.3){const a=pick(t.al),k=pick(Object.keys(G.AGI));if(a&&G.podeAg(S,a,k)){const r=G.agirAl(S,a.id,k);ver('agir.'+k,r)}}
   for(const a of t?.al||[])if(!(a.no>=0&&a.no<=100&&a.po>=0&&a.po<=100))throw Error('ficha '+a.no+' '+a.po);
   const u=G.EN[e.l+1];if(u&&u.a<=G.yf(S)&&S.cash>u.c)G.sobeEsc(S);
   for(const x of e.ex)for(const v of x.vi||[])ver('vida',v[1])}
  if(S.cash<2e5)S.cash=2e6;if(S.week%480===0)S=Object.assign(S,JSON.parse(JSON.stringify(S)))}}
module.exports={vida,noite,cont,ex,G};
if(require.main===module){const N=+process.argv[2]||4,auto=+process.argv[3]||0;for(let i=0;i<N;i++){const S=G.fresh('Teste');S.week=4*48;S.cash=5e6;S.staff.push(...G.candidatos(S).slice(0,2));S.office=2;G.fundaRev(S,{n:'Pixel',sy:0,co:'#c2311b',li:Object.keys(G.LI)[0]});G.fundaEsc(S,'Escola');if(S.staff[1])S.staff[1].prof=1;for(const k of['comp','meninas'])G.apoia(S,k,2);vida(S,48*(80),auto);const e=S.esc;console.log('ano',G.year(S),'prestígio',e.fm|0,'ex',e.ex.length,'fotos',e.ft?.length,'KB',JSON.stringify(S).length/1024|0,'escola KB',JSON.stringify(e).length/1024|0,'estúdios',S.es.length,'recorde',e.rec,'staff',S.staff.length)}
 for(const k in cont.desc)cont.desc[k]=Math.round(cont.desc[k].reduce((a,b)=>a+b,0)/cont.desc[k].length);for(const k in cont.t)cont.t[k]=cont.t[k][0]+'x média '+(cont.t[k][1]/cont.t[k][0]).toFixed(0)+'ms máx '+cont.t[k][2].toFixed(0);console.log(JSON.stringify(cont,null,1));
 if(process.argv[4])for(const k in ex)if(k.startsWith(process.argv[4])||process.argv[4]==='*')console.log('##',k,ex[k].size,'\n   '+[...ex[k]].slice(0,+process.argv[5]||6).join('\n   '))}
