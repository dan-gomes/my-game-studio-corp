// quantas vezes por ano o jogo interrompe quem joga, e quantas coisas só ficam guardadas no sino.
// uso: avisos.js anos [jeito 0|1|2] [cheater]
const{G,run}=require('./sim3.js');const N=+process.argv[2]||20,J=process.argv[3]===undefined?1:+process.argv[3],CH=process.argv[4];let er=0;const bad=(...a)=>{er++;if(er<12)console.log('ERRO',...a)};
const ruim=(t,w)=>{if(typeof t!=='string'||/undefined|NaN|\bnull\b|\[object|  |[{}|]|—|\.\.(?!\.)/.test(t))bad('texto em '+w+': '+JSON.stringify(t))};
const cat=p=>p.t==='toast'?'aviso curto':/^edicao|^premioRev/.test(p.t)||p.t==='ev'&&/^rv_|^replica/.test(p.id)?'revista':['plano','forma'].includes(p.t)||p.t==='ev'&&/^es_|^ex_|^desiste/.test(p.id)?'escola':['eraC','disputa','vitoria','assembleia','ranking'].includes(p.t)||p.t==='ev'&&/^c_/.test(p.id)?'cidade':p.t==='retro'?'retrospectiva':p.t==='ev'&&/^vd_/.test(p.id)||/^v/.test(p.t)?'vida':'estúdio';
const S=G.fresh('T');S.week=48*16;S.cash=3e8;S.office=G.OF.length-1;S.fans=4e6;S.vi||G.criaVida(S,{a:30,n:'D',pf:'t'});G.fundaEsc(S);S.esc.l=3;for(let i=0;i<3;i++){const r=G.fundaRev(S,{n:'Revista '+i,sy:'gd',co:0,li:['popular','exigente','indie'][i]});if(r)r.eq=G.criticos(S).slice(0,2)}
G.fundaCid(S,{n:'Pix',t:'rio'});for(const k in G.AVA)G.avS(S).m[k]=J;if(CH){S.cheat=1;G.chv(S);G.aplicaCh(S,1)}
const an={},tx={};let gu=0;const t0=G.tick;let ult=S.av.l[0];
G.tick=s=>{const r=t0(s);for(const p of s.pend){if(G.autoOk(s,p))continue;const c=cat(p),y=G.year(s);(an[c]=an[c]||[]).push(y);const k=p.t==='ev'?p.id:p.t;tx[k]=(tx[k]||0)+1;if(p.t==='retro')for(const x of p.l){ruim(x[1],'retro');ruim(x[2],'retro '+x[0])}if(p.t==='toast')ruim(p.d,'toast')}for(const x of s.av.l){if(x[0]!==s.week)break;gu++;ruim(x[2],'sino '+x[1]);ruim(x[3]||'','sino '+x[1])}ult=s.av.l[0];return r};
const orig=run;const fim=S.week+48*N;while(S.week<fim&&!S.over&&S.cid){if(S.cash<5e7)S.cash=2e8;const w=S.week;
 // a direção responde o que o cheater responderia
 orig(S,.8,S.week+1);if(S.week===w)break}
const an_=N,tot=Object.values(an).reduce((a,l)=>a+l.length,0);console.log('jeito',['tudo','só o importante','quase nada'][J],CH?'com cheater':'','| por ano:',Object.entries(an).sort((a,b)=>b[1].length-a[1].length).map(([k,l])=>k+' '+(l.length/an_).toFixed(1)).join(', '),'| total',(tot/an_).toFixed(1),'| guardado no sino',(gu/an_).toFixed(1));console.log(Object.entries(tx).sort((a,b)=>b[1]-a[1]).slice(0,22).map(x=>x.join(':')).join(' '));// o limite que nasceu da reclamação de quem jogou: no jeito normal, o jogo não pode interromper mais do que isso por ano
if(J===1&&!CH&&tot/an_>45)bad('avisos demais por ano: '+(tot/an_).toFixed(1));
console.log(er?er+' ERROS':'TUDO CERTO');process.exitCode=er?1:0;
