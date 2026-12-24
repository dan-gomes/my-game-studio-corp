/* ============================================================
   A RUA: coisas acontecem sozinhas no mapa, no estúdio e em casa.
   Nada interrompe: aparece na tela, e quem quiser toca. Se ninguém
   aparecer, a cidade resolve do jeito dela.
   ============================================================ */
const RUA=(()=>{const o={};let e;for(const l of RUA_T.split('\n')){const p=l.slice(2).split('|').map(x=>x.trim());if(l[0]==='#')e=o[p[0]]={cena:p[1],cond:p[2].split(' ').filter(Boolean),du:+p[3],t:p[4],d:p[5],o:[]};else if(l[0]==='>')e.o.push(p);else if(l[0]==='~')e.ig=p}return o})();
const tC=(S,t)=>S.cid.b.filter(b=>b.t===t).length;
const condR=(S,l)=>{const c=S.cid;return l.every(q=>{let m;if(q==='b'||q==='noite')return true;if(q==='porto')return tC(S,'porto')>0;if(m=q.match(/^era(\d)/))return c.era>=+m[1];if(m=q.match(/^y(\d+)/))return yf(S)>=+m[1];if(m=q.match(/^te(\d+)/))return c.te>=+m[1];if(m=q.match(/^fa(\d+)/))return c.fa>=+m[1];if(m=q.match(/^gs(\d+)/))return c.gs.length>=+m[1];if(m=q.match(/^fe<(\d+)/))return c.fe<+m[1];return true})};
/* aplica um efeito escrito. Devolve quem chegou para morar, se chegou alguém */
function efR(S,str,p={}){const c=S.cid,v=S.vi;let novo=null;for(const q of String(str||'').split(' ')){const m=q.match(/^([a-z$0-9:]+?)([+-]\d*\.?\d+)?$/i);if(!m)continue;const k=m[1],n=m[2]===undefined?1:+m[2];
  if(k==='$')S.cash+=n<0&&S.cash<0?0:cM(S,n*(.16+c.era*.2));else if(['fe','fa','te','cu'].includes(k))c[k]=+cl(c[k]+(n>0?n*Math.max(.12,1-c[k]/104):n),0,100).toFixed(1);else if(k==='i')c.i=+cl(c.i+n,0,tetoI(S)).toFixed(1);
  else if(k==='pop')c.pop=Math.max(c.mo.length,Math.round(c.pop*(1+n/100)+(n>0?n*1.5:0)));else if(/^q\d$/.test(k)&&c)for(const o of c.mo)enche(o,+k[1],n);else if(k==='pj')for(const j of c.pj)j.p=cl(j.p+n,0,97);
  else if(k==='rv'){const r=c.riv.find(r=>r.id===p.ri)||c.riv[0];if(r)r.v=Math.round(cl(r.v+n,-100,100))}else if(k==='je:g'||k==='je:p'||k==='je:a')c.je[k[3]]+=n;
  else if(k==='mo'){if(c.mo.length<46){const g=gente(S,{a:Math.round(rnd(20,52)),f:1.1});g.ch=S.week;c.mo.push(g);c.pop+=3;novo=g;lembra(S,g,`Chegou a ${c.n} por acaso, e ficou`,12)}}
  else if(k==='tp:circo')temporada(S,'circo');
  else if(k==='gas')S.gas=cl(S.gas+n,0,100);else if(k==='rp')S.rp=+(S.rp+n).toFixed(1);else if(k==='hy'){if(S.dev)S.dev.hype+=n}else if(k==='bug'){if(S.dev)S.dev.bugs=Math.max(0,S.dev.bugs+n)}else if(k==='fas')S.fans=Math.round(S.fans*(1+n/100)+n*30*sc(S));
  else if(k==='q1')for(const s of S.staff)if(s.m)enche(s,1,14);
  else if(k==='$v'){if(v)v.c+=Math.round(120*escala(S)**.5)}else if(['hu','sa','ca','es'].includes(k)&&v)bV(v,k,n);else if(k==='re'&&v)for(const p of G_mora(S,v))p.re=cl(p.re+n,0,100)}
 return novo}
const G_mora=(S,v)=>moraC(S,v).filter(p=>p.k!=='pet');
const txR=(S,t,p)=>t.replace(/\{(\w)\}/g,(_,k)=>k==='c'?S.cid.n:k==='r'?p.rn:p[k]||'Alguém');
/* ---------- na cidade ---------- */
// um pedaço de rua livre perto do centro, ou um prédio
function lugR(S,cond){const c=S.cid;if(cond.includes('b')){const l=c.b.filter(b=>!['praca','horta','parque','estatua','porto'].includes(b.t)&&!(c.ac||[]).some(a=>a.bx===b.x&&a.by===b.y));if(l.length){const b=pick(l);return{x:b.x,y:b.y,bx:b.x,by:b.y}}}
 const l=[];for(let x=0;x<GR;x++)for(let y=0;y<GR;y++){if(!rua(x,y)||c.t==='litoral'&&x+y>21||c.t==='rio'&&x>3&&x<7||ehG(c.t)&&MGE.terG(c.t).molha(x,y))continue;const cruz=[3,7,11].includes(x)&&[3,7,11].includes(y);if((c.ac||[]).some(a=>Math.abs(a.x-x)+Math.abs(a.y-y)<3))continue;const d=c.b.reduce((m,b)=>Math.min(m,Math.abs(b.x-x)+Math.abs(b.y-y)),99);if(d<3)l.push([x,y,(cruz?-1.5:0)-(Math.abs(x-6)+Math.abs(y-6))*.12+R()*2])}
 l.sort((a,b)=>b[2]-a[2]);return l[0]?{x:l[0][0],y:l[0][1]}:{x:7,y:7}}
function nasceR(S,k){const c=S.cid,A=RUA[k];if(!A)return;c.ac=c.ac||[];const g=c.mo.slice().sort(()=>R()-.5),r=pick(c.riv.filter(r=>!r.sua))||c.riv[0],p={k,...lugR(S,A.cond),w:S.week,z:S.week+A.du,n:g[0]?.n,o:g[1]?.n,ri:r?.id,rn:r?rci(r.id).n:''};c.ac.push(p);c.ur=c.ur||[];c.ur.push(k);if(c.ur.length>Object.keys(RUA).length-14)c.ur.shift();diaC(S,txR(S,A.t,p),'','rua',g[0]?.id);return p}
// 1 ou 2: a resposta. Devolve o texto do que aconteceu
function tocaR(S,p,i){const c=S.cid,A=RUA[p.k];if(!A||!c.ac?.includes(p))return'';c.ac=c.ac.filter(x=>x!==p);(S.vs=S.vs||{})['rua_'+p.k]=1;const o=A.o[i],q=efR(S,o[1],p);p.m=q?nomeC(q):'Alguém';const t=txR(S,o[2],p);c.nac=(c.nac||0)+1;c.nxr=Math.min(c.nxr||0,S.week+3);diaC(S,t.replace(/\.$/,''),'','rua');const v=avS(S);if(!v.a)anoA_(S);v.a.ac++;marca_(S,1.5);metasC(S);return t}
const temporada=(S,k)=>{const c=S.cid,T=TEMP[k];if(!T)return;c.tp={k,w:S.week,z:S.week+T[3]*4};cron(S,`Começou: ${T[0].toLowerCase()}`,'');diaC(S,T[0],'','festa')};
function semanaRua(S){const c=S.cid;if(!c)return;c.ac=c.ac||[];if(!c.mt)c.mt=METC.filter(m=>okM(S,m)).map(m=>m[0]);
 for(const p of c.ac.slice())if(S.week>=p.z){if(chk(S,'a_cid')){tocaR(S,p,R()<.5?0:1);continue}c.ac=c.ac.filter(x=>x!==p);const A=RUA[p.k];if(A?.ig){efR(S,A.ig[0],p);diaC(S,txR(S,A.ig[1],p),'','rua')}}
 if(S.week>=(c.nxr||0)&&c.ac.length<2+Math.min(3,c.era)){const l=Object.keys(RUA).filter(k=>!(c.ur||[]).includes(k)&&!c.ac.some(p=>p.k===k)&&condR(S,RUA[k].cond));if(l.length)nasceR(S,pickVis(S,l,k=>'rua_'+k));c.nxr=S.week+Math.round(rnd(3,5.6)-c.era*.45)}
 // de tempos em tempos, uma fase muda o clima da cidade por meses
 if(c.tp&&S.week>=c.tp.z){cron(S,`Acabou: ${TEMP[c.tp.k][0].toLowerCase()}`,'');c.utp=[c.tp.k,...(c.utp||[])].slice(0,9);c.tp=null;c.ntp=S.week+Math.round(rnd(14,30))}
 if(!c.tp&&S.week>=(c.ntp||c.a+16)){const l=Object.keys(TEMP).filter(k=>k!=='circo'&&!(c.utp||[]).includes(k)&&(!TEMP[k][4]||TEMP[k][4](S)));if(l.length){const k=pick(l);temporada(S,k);S.pend.push({t:'toast',a:'cid',i:1,d:`${TEMP[k][0]}. ${TEMP[k][1]}`})}}
 if(c.tp&&S.week%4===0)efR(S,TEMP[c.tp.k][2]);
 metasC(S)}
const okM=(S,m)=>{const[a,b,inv]=m[2](S);return inv?a<=b:a>=b};
// o quanto falta, de 0 a 1. Aparecem as três mais perto de acontecer
const andaM=(S,m)=>{const[a,b,inv]=m[2](S);return cl(inv?b/Math.max(1,a):a/b,0,1)};
const metasT=S=>METC.filter(m=>m[4]<=S.cid.era&&!(S.cid.mt||[]).includes(m[0])),metasA=S=>metasT(S).filter((m,i,l)=>l.findIndex(q=>q[0].replace(/\d+/,'')===m[0].replace(/\d+/,''))===i).map(m=>[andaM(S,m),m]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]);
function metasC(S){const c=S.cid;if(!c?.mt)return;for(const m of metasT(S))if(okM(S,m)){c.mt.push(m[0]);efR(S,m[3]);cron(S,`Meta cumprida: ${m[1].toLowerCase()}`,'marco');S.pend.push({t:'toast',a:'cid',i:1,me:1,d:`Meta da cidade: ${m[1].toLowerCase()}. ${premM(S,m[3])}`});return}}
const premM=(S,e)=>{const N={fe:'felicidade',fa:'fama',te:'tecnologia',cu:'cultura',i:'inspiração'},l=[];for(const q of e.split(' ')){const m=q.match(/^([a-z$]+)\+?([\d.]+)$/);if(!m)continue;l.push(m[1]==='$'?fm(cM(S,+m[2]*(.16+S.cid.era*.2))):m[1]==='pop'?`${m[2]}% mais gente`:m[1]==='pj'?'projetos mais rápidos':`${m[2]} de ${N[m[1]]}`)}const t=l.length>1?l.slice(0,-1).join(', ')+' e '+l[l.length-1]:l[0]||'';return`Prêmio: ${t}.`};
/* ---------- no estúdio e em casa ---------- */
const listaS=(S,L)=>Object.keys(L).filter(k=>!L[k][2]||L[k][2](S));
function semanaSurp(S){const v=S.vi;if(!S.sem&&S.staff.length&&S.week>6){if(S.sp&&S.week>=S.sp.z)S.sp=null;if(!S.sp&&S.week>=(S.nsp||0)){const l=listaS(S,SURP).filter(k=>!(S.usp||[]).includes(k));if(l.length){const k=pick(l);S.sp={k,w:S.week,z:S.week+7,x:R()};S.usp=[...(S.usp||[]),k].slice(-14)}S.nsp=S.week+Math.round(rnd(9,16))}}
 if(v&&!v.fim&&!v.pri){if(v.sp&&S.week>=v.sp.z)v.sp=null;if(!v.sp&&S.week>=(v.nsp||0)&&v.b){const l=listaS(S,SURC).filter(k=>!(v.usp||[]).includes(k));if(l.length){const k=pick(l);v.sp={k,w:S.week,z:S.week+8,x:R()};v.usp=[...(v.usp||[]),k].slice(-10)}v.nsp=S.week+Math.round(rnd(9,16))}}}
// onde: e estúdio, c casa
function tocaS(S,onde){const o=onde==='c'?S.vi:S,p=o?.sp,L=onde==='c'?SURC:SURP;if(!p||!L[p.k])return'';const[t,e]=pick(L[p.k][3]);o.sp=null;S.nsup=(S.nsup||0)+1;efR(S,e);return[L[p.k][1],t]}
