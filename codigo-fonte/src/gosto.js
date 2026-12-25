/* ============================================================
   O GOSTO DO PÚBLICO
   O que cada público espera de um gênero muda de tempos em tempos, e
   muda de um jeito diferente em cada mundo. A palavra do mundo decide
   quando muda e para onde. A história real dos games não muda: o que
   muda é o público daqui. Cartas, testes e jogos novos dão as pistas.
   ============================================================ */
const GOC=new Map();
/* em que fase está o gosto de um gênero: n é o número da fase, a e z são o começo e o fim */
function ondaG(S,g,y=yf(S)){const s=MGE.semN(S.mu.s),k=GK.indexOf(g),h=(...a)=>MGE.hs(s,801,k,...a);let t=1986-h(0)*3,n=0;while(n<60){const d=4+h(1,n)*3.6;if(y<t+d)return{n,a:t,z:t+d};t+=d;n++}return{n,a:t,z:t+5}}
/* de onde saem e para onde vão as fichas nesta fase */
function moveG(S,g,n){const s=MGE.semN(S.mu.s),k=GK.indexOf(g),q=s+'|'+k+'|'+n;if(GOC.has(q))return GOC.get(q);const h=(...a)=>MGE.hs(s,802,k,...a),b=GE[g].i,sorte=(l,r)=>{let z=r*l.reduce((a,x)=>a+x[1],0);for(const x of l){z-=x[1];if(z<=0)return x[0]}return l[0][0]},an=n>0?moveG(S,g,n-1):null;
 let de,pa,v=0;do{de=sorte([0,1,2,3].filter(i=>b[i]>1).map(i=>[i,b[i]]),h(1,n,v));pa=sorte([0,1,2,3].filter(i=>i!==de).map(i=>[i,b[i]?1.2:.7]),h(2,n,v))}while(an&&an.de===de&&an.pa===pa&&++v<9);
 const r=h(3,n),o={de,pa,q:Math.min(b[de]-(b[de]>3?2:1),n===0?1:r<.34?1:2)};if(o.q<1)o.q=1;if(GOC.size>900)GOC.clear();GOC.set(q,o);return o}
const movG=(S,g)=>moveG(S,g,ondaG(S,g).n);
const idealG=(S,g)=>{const o=movG(S,g),v=GE[g].i.slice();v[o.de]-=o.q;v[o.pa]+=o.q;return v};
/* o que está em alta e em baixa, para as prioridades de cada fase da produção */
const altaG=(S,g)=>{if(!S?.mu)return null;const o=movG(S,g);return{m:o.pa,n:o.de}};
/* regiões deste mundo que adoram um gênero */
const RGO=new Map();
function adoraG(S){if(!S?.mu)return[];const k=S.mu.s;if(RGO.has(k))return RGO.get(k);const w=mundo(S),q={};for(const[b,f]of w.bs)for(const g of REG[b]?.g||[]){const o=q[g]=q[g]||{g,f:0,r:[]};o.f+=f;o.r.push(b)}const l=Object.values(q).sort((a,b)=>b.f-a.f).map(o=>({...o,m:+(1+Math.min(.2,o.f*.55)).toFixed(2)}));if(RGO.size>8)RGO.clear();RGO.set(k,l);return l}
const pesoR=(S,gs)=>{const l=adoraG(S).filter(o=>gs.includes(o.g));return l.length?l[0]:null};
/* o que você já sabe do gosto de agora. m: o que subiu, d: o que desceu */
const saboG=(S,g)=>{const p=S.go?.p?.[g];return p&&p.n===ondaG(S,g).n?p:null};
function pistaG(S,g,t){const o=ondaG(S,g),p=saboG(S,g)||{n:o.n};p[t]=1;S.go.p[g]=p;return p}
/* gêneros em que o gosto mudou e você ainda não sabe para onde */
const mudosG=S=>S.genres.filter(g=>lvOf(S.gl,g)&&!(saboG(S,g)?.m&&saboG(S,g)?.d));
const PESG=8;
function pesquisaG(S,g){const p=saboG(S,g);if(S.rp<PESG||p?.m&&p?.d)return 0;S.rp-=PESG;pistaG(S,g,p?.m?'d':'m');return 1}
/* todo mês: quem mudou de gosto. O que a equipe sabia vale menos */
function mesGosto(S){const G_=S.go;for(const g of GK){if(GE[g].y>yf(S))continue;const n=ondaG(S,g).n,a=G_.o[g];if(a===undefined){G_.o[g]=n;continue}if(a===n)continue;G_.o[g]=n;delete G_.p[g];for(const k in S.learn)if(k.split('+').includes(g))S.learn[k]=Math.max(0,S.learn[k]-2);if(lvOf(S.gl,g)>1){G_.nv=[g,...(G_.nv||[]).filter(x=>x!==g)].slice(0,6);const t=`O público de ${low(g)} anda diferente.`;news(S,t);guarda(S,'mun',t,'Cartas, testes e jogos novos mostram para onde o gosto foi.',0,'gosto')}}}
