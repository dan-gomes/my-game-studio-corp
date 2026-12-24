// a sua vida: salário, bens, família, saúde, morte e herdeiros, por 80 anos ou mais
const{G,run}=require('./sim3.js');const R=Math.random,pick=a=>a[R()*a.length|0];
const ruim=(t,w)=>{if(typeof t!=='string'||!t||/undefined|NaN|null|\[object|  |\{n\}|\.\.(?!\.)|—|\bde os? /.test(t.replace('...','')))throw Error('texto ruim em '+w+': '+t)};
const ex={},ver=(k,t)=>{ruim(t,k);(ex[k]=ex[k]||new Set()).add(t);return t},st={ev:{},mortes:[],fx:{},ger:[],hu:[],sa:[],ho:[],lar:{},casou:0,filhos:[],ev_ano:0,anos:0,pat:[],vida:[]};
function checa(S){const v=S.vi;for(const k in v.b)if(!(v.b[k]>=0&&v.b[k]<=100))throw Error('barra '+k+v.b[k]);if(!Number.isFinite(v.c)||!Number.isFinite(v.po))throw Error('carteira '+v.c+' '+v.po);const ids=v.pa.map(p=>p.id);if(new Set(ids).size!==ids.length)throw Error('id repetido '+JSON.stringify(v.pa.map(p=>[p.id,p.k,p.n])));for(const p of v.pa)if(!(p.re>=0&&p.re<=100)||!G.REL[p.k]&&p.k!=='eq')throw Error('pessoa '+JSON.stringify(p))}
function vive(S,modo){const v=S.vi;if(!v||v.fim)return;if(v.po>0)G.coleta(S);if(modo===0)return;
 const n=v.ho;for(let i=0;i<n;i++){const l=G.vivos(v).filter(p=>p.k!=='ex'),pq=G.paqsV(v);if(R()<.5&&l.length){const p=pq.length&&!G.parV(v)&&R()<.6?pick(pq):pick(l),k=pick(G.acoesP(S,p));if(k&&G.podePa(S,p,k))ver('pa.'+k,G.fazPa(S,p.id,k))}else{const k=pick(Object.keys(G.ATV));const r=G.fazAt(S,k);if(r)ver('at.'+k,r)}}
 for(let i=0;i<G.VIA.length;i++)if(R()<.03&&G.podeVia(S,i)&&v.c>G.custoVia(S,i)*4)ver('via',G.viaja(S,i));
 if(!G.parV(v)&&G.idadeV(S)>21&&R()<.12&&G.conhece(S,pick(['sai','net','amg']))){for(const p of v.cd)ver('como',p.co);const b=v.cd.map((p,i)=>[p.qi,i]).sort((a,b)=>b[0]-a[0])[0][1];ver('namora',G.namora(S,b))}
 const p=G.parV(v);if(p&&G.podePedir(S,p)&&p.re>60&&R()<.1){const a=R()*4|0,l=R()*5|0;if(G.temAnel(S,a)&&G.temLug(S,l)&&v.c>G.custoPed(S,a,l)*2){const r=G.pedeCas(S,a,l);if(r)ver('pede.'+l+r.ok,r.t)}}if(p&&G.podeCasa(S,p)&&R()<.3){const i=[2,1,0].find(i=>v.c>G.cV(S,G.FES[i][1])*3);if(i!==undefined){const r=G.casaV(S,i,R()<.3?1:0);if(r)st.casou++}}
 if(p?.k==='conj'&&G.podeFi(S)&&G.filhos(v).length<3&&R()<.05){const r=G.terFilho(S,R()<.2);if(r)ver('filho',r)}
 for(const f of G.filhos(v))if(G.idV(S,f)>20&&!S.staff.some(s=>s.id===f.id)&&f.go>50&&R()<.02)G.empregaV(S,f.id);
 for(const k in G.BE){if(R()<.12&&G.podeB_(S,k)&&!G.temB(v,k)&&v.c>G.precoB(S,k)*1.4){const b=G.BE[k];if(b.g!=='lar'||b.cf>G.confV(v))G.compraB(S,k)}}
 if(S.week%480<4)v.ti=1+(R()*3|0)}
function joga(S,ate,modo,ti){let g=0;while(S.week<ate&&!S.over){
  run(S,.7,S.week+1);S.pend=S.pend||[];if(S.over)break}return S}
// o simulador do estúdio joga fora as janelas que não conhece: aqui elas são tratadas antes
const tick0=G.tick;
module.exports={vive,checa,ver,ex,st,G};
if(require.main===module){const N=+process.argv[2]||4,modo=process.argv[3]===undefined?1:+process.argv[3],anos=+process.argv[4]||80,semvida=process.argv[5]==='sem';
 for(let q=0;q<N;q++){const S=G.fresh('Teste');if(!semvida)G.criaVida(S,{a:18+(R()*14|0),f:R()<.3?1:0,o:R()*3|0,n:'Dani'});else{S.vi={fim:{}}};if(q%2){S.cash+=4e4}
  while(S.week<anos*48&&!S.over){if(semvida&&!S.pend.some(p=>p.t==='vfim'))S.pend.push({t:'vfim'});const pe=semvida?[]:S.pend.filter(p=>['vnova','vnasce','vluto','vfim','vpref'].includes(p.t)||p.t==='ev'&&/^vd_/.test(p.id));S.pend=S.pend.filter(p=>!pe.includes(p));
   for(const p of pe){if(p.t==='ev'){const e=G.EV[p.id],f=v=>typeof v==='function'?v(S,p):v;st.ev[p.id]=(st.ev[p.id]||0)+1;ver(p.id+'.t',f(e.t));ver(p.id+'.d',f(e.d));for(const o of e.o){ver(p.id+'.o',f(o[0]));ver(p.id+'.s',f(o[1]))}const r=G.choose(S,p.id,R()*e.o.length|0,p);if(r!=null&&r!=='')ver(p.id+'.r',r)}
    else if(p.t==='vfim'){const f=S.vi.fim;st.mortes.push(f.a);st.fx[f.k]=(st.fx[f.k]||0)+1;st.filhos.push(f.fi.length);const h=G.herdeiros(S);if(!h.length)throw Error('sem herdeiro');st.ho.push(h[0].k);for(const x of h)ver('her',`${x.n} ${x.k} ${G.idV(S,x)}`);G.herda(S,R()*h.length|0)}
    else if(p.t==='vpref')S.vi.pf=['t','f','m'][q%3];else if(p.t==='vnasce'){if(!G.peV(S.vi,p.id))throw Error('nasceu ninguém')}else if(p.t==='vluto'&&!G.peV(S.vi,p.id))throw Error('luto')}
   if(!semvida&&S.week%4===1){vive(S,modo);checa(S);{const b=Math.floor(G.idadeV(S)/10)*10;(st.id=st.id||{})[b]=st.id[b]||[0,0,0];const z=st.id[b];z[0]++;z[1]+=S.vi.b.hu;z[2]+=S.vi.b.sa}if(S.week%480===1){for(const k of['hu','sa'])st[k].push(Math.round(S.vi.b[k]));st.lar[S.vi.lar]=(st.lar[S.vi.lar]||0)+1;st.pat.push(Math.round(G.patri(S.vi)/G.zv(S)/1e3)+'k')}}
   const w=S.week;run(S,.7,S.week+1);if(S.week===w)break;if(S.week%960===0){const i=JSON.parse(JSON.stringify(S));for(const k in S)delete S[k];Object.assign(S,i)}}
  if(!semvida)for(const l of S.vi.log)ver('log',l[1]);console.log('ano',G.year(S),S.over?'FALIU':'','caixa',(S.cash/1e6).toFixed(1)+'M','jogos',S.games.length,'pts',G.finalScore(S),...(semvida?[]:['geração',S.vi.ger,'idade',G.idadeV(S),'carteira',(S.vi.c/1e3|0)+'k','bens',S.vi.be.map(b=>b.k).join(),'gente',S.vi.pa.length,'KB vida',JSON.stringify(S.vi).length/1024|0,'KB',JSON.stringify(S).length/1024|0]))}
 if(!semvida){for(const b in st.id)st.id[b]=[Math.round(st.id[b][1]/st.id[b][0]),Math.round(st.id[b][2]/st.id[b][0])].join(' ');const o={...st,mortes:st.mortes.join(),hu:st.hu.join(),sa:st.sa.join(),ho:st.ho.join(),filhos:st.filhos.join(),pat:st.pat.join()};console.log(JSON.stringify(o,null,1).slice(0,2600))}
 if(process.argv[6])for(const k in ex)if(k.startsWith(process.argv[6])||process.argv[6]==='*')console.log('##',k,ex[k].size,'\n   '+[...ex[k]].slice(0,+process.argv[7]||5).join('\n   '))}
