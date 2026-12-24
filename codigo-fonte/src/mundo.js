/* ============================================================
   O MUNDO POR SEMENTE
   Uma palavra vira um mundo: relevo, mar, rios, regiões, cidades,
   estradas, lugares raros, gente, laços e segredos. A mesma palavra
   cria sempre o mesmo mundo. Nada aqui usa sorteio solto.
   ============================================================ */
const MGE=(()=>{const N=60;
const semN=t=>{let h=2166136261;for(const c of String(t).trim().toLowerCase()){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0};
const hs=(s,...a)=>{let h=s^0x9e3779b9;for(const v of a){h=Math.imul(h^(v|0)+0x7f4a7c15,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16}return(h>>>0)/4294967296};
const ruido=(s,x,y)=>{const a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b,u=f*f*(3-2*f),v=g*g*(3-2*g),q=(i,j)=>hs(s,a+i,b+j);return(q(0,0)*(1-u)+q(1,0)*u)*(1-v)+(q(0,1)*(1-u)+q(1,1)*u)*v};
const fbm=(s,x,y,o=4)=>{let t=0,a=.5,m=0;for(let i=0;i<o;i++){t+=ruido(s+i*977,x,y)*a;m+=a;a*=.5;x*=2.03;y*=2.03}return t/m};
const norma=l=>{const n=l.length,o=new Array(n);for(let i=0;i<n;i++)o[i]=i;o.sort((a,b)=>l[a]-l[b]);const r=new Float32Array(n);for(let k=0;k<n;k++)r[o[k]]=k/(n-1);return r};
const TU=['Ita','Pira','Jaca','Gua','Ira','Mara','Cara','Ubi','Tapi','Japu','Ara','Sapo','Buri','Aca','Igua','Tia','Uru','Mbo','Ira','Tucu','Pary','Xapu'],TV=['pema','tinga','ré','ju','runa','rana','poti','nema','çu','mirim','baré','coara','tuba','quara','guá','cema','bira','pora'],PA={costa:['Porto','Barra','Enseada','Ponta'],rio:['Passo','Ribeira','Ponte','Vau'],alto:['Monte','Alto','Serra','Pedra'],plano:['Campo','Vila','Boa Vista','Chã']},PB=['do Cedro','da Lua','das Flores','do Meio','das Almas','do Vento','de Dentro','do Sal','da Onça','dos Reis','do Sino','da Neblina','do Pavão','da Lenha','das Garças','do Fio','da Estrela','do Relâmpago','da Vírgula','do Quintal','da Espera','do Avesso'];
const FORMA=['Uma ilha','Uma costa longa','Uma terra estreita entre dois mares','Duas ilhas','Um anel de terra em volta de um mar','Um arquipélago'];
const idx=(x,y)=>y*N+x,den=(x,y)=>x>=0&&y>=0&&x<N&&y<N,VZ=[[1,0],[-1,0],[0,1],[0,-1]];
function cria(txt,eco){const s=semN(txt),r=(...a)=>hs(s,...a),alt=new Float32Array(N*N),tipo=Math.floor(r(1)*6),ang=r(2)*6.283;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=(x/N-.5)*2,v=(y/N-.5)*2,a=u*Math.cos(ang)+v*Math.sin(ang),b=-u*Math.sin(ang)+v*Math.cos(ang),d=Math.hypot(u,v);const q=tipo===0?1.02-d*1.04:tipo===1?.62-a*.72-Math.abs(b)*.12:tipo===2?.66-Math.abs(a)*1.05+(.2-d*.2):tipo===3?Math.max(.74-Math.hypot(a+.48,b)*1.3,.7-Math.hypot(a-.5,b-.12)*1.38):tipo===4?.95-Math.abs(d-.62)*1.75:.62+(ruido(s+71,x/11,y/11)-.5)*1.5-d*.5;alt[idx(x,y)]=fbm(s+11,x/13,y/13,5)*.95+q*.72-.5}
 const ord=Array.from(alt).sort((a,b)=>a-b),mar=ord[Math.floor(N*N*(.32+r(3)*.14))],mx=ord[N*N-1];for(let i=0;i<alt.length;i++)alt[i]=alt[i]<=mar?-cl((mar-alt[i])*2.6,.02,1):Math.pow((alt[i]-mar)/(mx-mar),1.25);
 const terra=i=>alt[i]>0,viz=(i,f)=>{const x=i%N,y=i/N|0;for(const[a,b]of VZ)if(den(x+a,y+b))f(idx(x+a,y+b))};
 const dm=new Int16Array(N*N).fill(-1);let q=[];for(let i=0;i<N*N;i++)if(!terra(i)){dm[i]=0;q.push(i)}while(q.length){const n=[];for(const i of q)viz(i,j=>{if(dm[j]<0){dm[j]=dm[i]+1;n.push(j)}});q=n}
 // rios: nascem no alto e descem até o mar
 const rio=new Uint8Array(N*N),pic=[];for(let i=0;i<N*N;i++)if(alt[i]>.5)pic.push([r(4,i),i]);pic.sort((a,b)=>a[0]-b[0]);const rios=[];for(const[,o]of pic){if(rios.length>3)break;if(rios.some(l=>Math.hypot(l[0]%N-o%N,(l[0]/N|0)-(o/N|0))<13))continue;const l=[o],ja=new Set(l);let i=o;for(let k=0;k<160;k++){let b=-1,bv=9;viz(i,j=>{if(ja.has(j))return;const v=alt[j]+dm[j]*.022+r(5,j)*.02;if(v<bv){bv=v;b=j}});if(b<0||!terra(b)){if(b>=0&&l.length>7){rios.push(l);for(const j of l)rio[j]=1}break}i=b;ja.add(i);l.push(i);if(rio[i]){if(l.length>7){rios.push(l);for(const j of l)rio[j]=1}break}}}
 // clima cultural: três mapas suaves, empurrados pela geografia
 const camp=(k,f)=>{const t=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++)t[idx(x,y)]=fbm(s+k,x/15,y/15,3)+f(idx(x,y));return norma(t)};
 const tec=camp(101,i=>alt[i]*.06),arte=camp(202,i=>rio[i]?.05:0),grana=camp(303,i=>terra(i)?Math.max(0,.14-dm[i]*.014):0);
 // cada mundo tem dez jeitos de viver, escolhidos bem diferentes entre si
 const dk=(a,b)=>Math.hypot(REG[a].c[0]-REG[b].c[0],REG[a].c[1]-REG[b].c[1],REG[a].c[2]-REG[b].c[2]),pal=[REGK[Math.floor(r(40)*REGK.length)]];while(pal.length<10){const l=REGK.filter(k=>!pal.includes(k)).map(k=>[Math.min(...pal.map(p=>dk(p,k)))+r(41,semN(k),pal.length)*.55,k]).sort((a,b)=>b[0]-a[0]);pal.push(l[0][1])}
 const bio=new Array(N*N).fill('');for(let i=0;i<N*N;i++){if(!terra(i)){bio[i]='mar';continue}if(alt[i]>.74){bio[i]='serra';continue}let b='',bv=9;for(const k of pal){const c=REG[k].c,d=Math.hypot(tec[i]-c[0],arte[i]-c[1],grana[i]-c[2]);if(d<bv){bv=d;b=k}}bio[i]=b}
 // manchas muito pequenas somem na vizinha
 const reg=new Int16Array(N*N);for(let v=0;v<3;v++){reg.fill(-1);const regs=[];for(let o=0;o<N*N;o++){if(reg[o]>=0||bio[o]==='mar')continue;const l=[o];reg[o]=regs.length;for(let k=0;k<l.length;k++)viz(l[k],j=>{if(reg[j]<0&&bio[j]===bio[o]){reg[j]=regs.length;l.push(j)}});regs.push({b:bio[o],l})}
  if(v<2)for(const g of regs)if(g.l.length<34&&g.b!=='serra'){const c={};for(const i of g.l)viz(i,j=>{const b=bio[j];if(b!=='mar'&&b!==g.b&&b!=='serra')c[b]=(c[b]||0)+1});const b=Object.keys(c).sort((a,z)=>c[z]-c[a])[0];if(b)for(const i of g.l)bio[i]=b}}
 // cidades: perto de água, em terreno baixo, longe umas das outras e com culturas diferentes
 const cs=[],temRio=i=>{const x=i%N,y=i/N|0;for(let u=-2;u<3;u++)for(let v=-2;v<3;v++)if(den(x+u,y+v)&&rio[idx(x+u,y+v)])return 1;return 0},nota=i=>(dm[i]>1&&dm[i]<5?.5:0)+temRio(i)*.45-alt[i]*1.1+grana[i]*.5+r(6,i)*.5,cand=[];for(let i=0;i<N*N;i++){const x=i%N,y=i/N|0;if(alt[i]>.03&&alt[i]<.6&&!rio[i]&&dm[i]>1&&x>2&&x<N-3&&y>2&&y<N-3&&bio[i]!=='serra')cand.push([nota(i),i])}cand.sort((a,b)=>b[0]-a[0]);
 const qt=6+Math.floor(r(7)*3),bu={};for(const mu of[0,1,9])for(const[,i]of cand){if(cs.length>=qt)break;if((bu[bio[i]]||0)>mu)continue;if(cs.every(c=>Math.hypot(c.x-i%N,c.y-(i/N|0))>10.5)){cs.push({i,x:i%N,y:i/N|0});bu[bio[i]]=(bu[bio[i]]||0)+1}}
 const us=new Set(),un=f=>{let k=0,t;do t=f(k++);while(us.has(t)&&k<60);us.add(t);return t};
 cs.forEach((c,k)=>{c.on=dm[c.i]<5?'costa':alt[c.i]>.34?'alto':temRio(c.i)?'rio':'plano';c.b=bio[c.i];c.n=un(t=>{if(r(8,k,t)<.55)return TU[Math.floor(r(9,k,t)*TU.length)]+TV[Math.floor(r(10,k,t)*TV.length)];const p=PA[c.on];return p[Math.floor(r(9,k,t)*p.length)]+' '+PB[Math.floor(r(10,k,t)*PB.length)]});c.p=Math.round((1.4+nota(c.i)*2.2+r(11,k)*3)*(.6+grana[c.i]*1.3)*4000/100)*100;c.k=k;c.g=[tec[c.i],arte[c.i],grana[c.i]].map(v=>+v.toFixed(2))});
 // estradas: o caminho mais barato, que desvia do morro e evita ponte
 const est=new Uint8Array(N*N),lig=[],caminho=(a,b)=>{const D=new Float64Array(N*N).fill(1e9),P=new Int32Array(N*N).fill(-1),B=Array.from({length:400},()=>[]);let bx=0;const poe=(d,i)=>B[Math.min(399,Math.floor(d*1.6))].push([d,i]);D[a]=0;poe(0,a);while(bx<400){const L=B[bx];if(!L.length){bx++;continue}let m=0;for(let k=1;k<L.length;k++)if(L[k][0]<L[m][0])m=k;const[d,i]=L.splice(m,1)[0];if(d>D[i])continue;if(i===b)break;viz(i,j=>{const c=(terra(j)?1+Math.abs(alt[j]-alt[i])*42+alt[j]*3+(rio[j]?5:0):15)*(est[j]?.3:1),n=d+c;if(n<D[j]){D[j]=n;P[j]=i;poe(n,j)}})}const l=[];for(let i=b;i>=0;i=P[i])l.push(i);return l.reverse()};
 const dentro=[0],fora=cs.map((_,i)=>i).slice(1);while(fora.length){let m=null;for(const a of dentro)for(const b of fora){const d=Math.hypot(cs[a].x-cs[b].x,cs[a].y-cs[b].y);if(!m||d<m[0])m=[d,a,b]}const l=caminho(cs[m[1]].i,cs[m[2]].i);for(const i of l)est[i]=1;lig.push([m[1],m[2],l.length]);dentro.push(m[2]);fora.splice(fora.indexOf(m[2]),1)}
 const DD=cs.map((_,a)=>{const d=cs.map(()=>1e9);d[a]=0;for(let v=0;v<cs.length;v++)for(const[x,y,l]of lig){if(d[x]+l<d[y])d[y]=d[x]+l;if(d[y]+l<d[x])d[x]=d[y]+l}return d});
 // lugares raros: só onde fazem sentido
 const lu=[],perto=(i,d)=>cs.some(c=>Math.hypot(c.x-i%N,c.y-(i/N|0))<=d),serve={costa:i=>dm[i]===1&&alt[i]>.02,alto:i=>alt[i]>.52,rio:i=>{if(!(alt[i]>.03&&alt[i]<.5)||rio[i])return 0;let o=0;viz(i,j=>{if(rio[j])o=1});return o},plano:i=>alt[i]>.05&&alt[i]<.4&&!rio[i],longe:i=>alt[i]>.04&&alt[i]<.55&&!perto(i,7)},LK=Object.keys(LUG).filter(k=>k!=='ruina').sort((a,b)=>r(12,semN(a))-r(12,semN(b)));if(eco)LK.unshift('ruina');
 for(const k of LK){if(lu.length>6)break;let m=null;for(let i=0;i<N*N;i++){const x=i%N,y=i/N|0;if(x<2||x>N-3||y<2||y>N-3||est[i]||!serve[LUG[k].on](i)||perto(i,3.9)||lu.some(z=>Math.hypot(z.x-x,z.y-y)<=7.5))continue;const v=r(13,i,semN(k));if(!m||v<m[0])m=[v,i]}if(m)lu.push({k,i:m[1],x:m[1]%N,y:m[1]/N|0,b:bio[m[1]]})}
 for(const z of lu)z.pe=cs.map(c=>[Math.hypot(c.x-z.x,c.y-z.y),c.k]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
 const porTipo={};for(let i=0;i<N*N;i++)if(bio[i]!=='mar'&&bio[i]!=='serra')porTipo[bio[i]]=(porTipo[bio[i]]||0)+1;const tot=Object.values(porTipo).reduce((a,b)=>a+b,0)||1,bs=Object.entries(porTipo).map(([k,v])=>[k,v/tot]).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>.025);
 // por onde a novidade entra e quem fica no fim da estrada
 const porta=cs.slice().sort((a,b)=>(b.on==='costa')+b.g[2]-(a.on==='costa')-a.g[2])[0].k,longe=cs.slice().sort((a,b)=>DD[porta][b.k]-DD[porta][a.k])[0],atr=Math.max(1,Math.min(4,Math.round(DD[porta][longe.k]/45+(1-longe.g[0])*1.4)));
 // você nasce em uma cidade do meio do mapa, nem a primeira a saber, nem a última
 const casa=cs.map(c=>[Math.abs(DD[porta][c.k]-DD[porta][longe.k]*.45)+r(25,c.k)*14,c.k]).sort((a,b)=>a[0]-b[0])[0][1];
 return{txt:String(txt).trim(),s,N,alt,rio,rios,bio,cs,lig,est,lu,dm,bs,DD,forma:FORMA[tipo],casa,porta,longe:longe.k,atr,r}}
/* o terreno da sua cidade: água, mata e campo, do mesmo jeito que o mundo foi feito.
   nome: g|semente|número|estilo (n comum, c cerrado, s serra) */
const TG={},GR_=15;
function terG(t){if(TG[t])return TG[t];const[,se,k,es]=t.split('|'),s=semN(se)+k*7919>>>0,r=(...a)=>hs(s,...a),jeito=[0,0,1,1,2,2,3,3,4][Math.floor(r(1)*9)],ang=r(2)*6.283,ca=Math.cos(ang),sa=Math.sin(ang),des=(r(3)-.5)*3;
 // campo contínuo: maior que zero é água
 const f=(x,y)=>{const u=(x-7.5)*ca+(y-7.5)*sa,v=-(x-7.5)*sa+(y-7.5)*ca,n=(fbm(s+5,x/4.5+9,y/4.5+9,3)-.5)*4.6;if(jeito===0)return u-5+n;if(jeito===1)return 1.05-Math.abs(u+des+Math.sin(v*.42+r(4)*6)*1.7+n*.5);if(jeito===2)return Math.max(2.7-Math.hypot(u-3.2,v+2.4)+n*.45,2.3-Math.hypot(u+4.6,v-3.6)+n*.45);if(jeito===3)return Math.max(.85-Math.abs(u+des+n*.45),u-8.4+n);return u-9.2+n*1.2};
 const ag=new Set(),ma=new Set(),K=(x,y)=>x+','+y,emR=(x,y)=>x%4===3||y%4===3;let lv=0;const cel=[];for(let x=-9;x<25;x++)for(let y=-9;y<25;y++){const v=f(x+.5,y+.5);if(v>0)ag.add(K(x,y));if(x>=0&&y>=0&&x<GR_&&y<GR_&&!emR(x,y)){cel.push([v,x,y]);if(v<=0)lv++}}
 // sobra sempre bastante chão para construir. O centro nunca alaga
 cel.sort((a,b)=>a[0]-b[0]);for(const[,x,y]of cel)if(lv<96&&ag.has(K(x,y))){ag.delete(K(x,y));lv++}for(let x=4;x<7;x++)for(let y=4;y<7;y++)ag.delete(K(x,y));
 const mt=cel.filter(([,x,y])=>!ag.has(K(x,y))&&!(x>3&&x<8&&y>3&&y<8)).map(([,x,y])=>[ruido(s+31,x/3.4,y/3.4),x,y]).sort((a,b)=>b[0]-a[0]).slice(0,4+Math.floor(r(6)*10));for(const[,x,y]of mt)ma.add(K(x,y));
 const nag=cel.filter(([,x,y])=>ag.has(K(x,y))).length;return TG[t]={f:(x,y)=>x>3.6&&x<7.4&&y>3.6&&y<7.4?-1:f(x,y),ag,ma,es,jeito,nag,nm:['Costa','Rio','Dois lagos','Foz de rio','Campo aberto'][jeito],q:(x,y)=>{const k=K(x,y);if(x<0||y<0||x>=GR_||y>=GR_)return ag.has(k)?2:3;if(emR(x,y))return 1;return ag.has(k)?2:ma.has(k)?3:0},molha:(x,y)=>ag.has(K(x,y))}}
return{N,cria,terG,semN,hs,fbm,ruido}})();
const ehG=t=>t[1]==='|';
/* o que o terreno muda na cidade */
const TGD={};function terD(t){if(!ehG(t))return TER[t];if(TGD[t])return TGD[t];const g=MGE.terG(t),m=t.split('|')[3];return TGD[t]={n:g.nm+(m==='s'?', na serra':m==='c'?', no cerrado':''),d:['Mar de um lado, com o recorte que só este mundo tem.','Um rio cruza a cidade. As pontes viram ponto de encontro.','Água parada, peixe e reflexo.','O rio encontra o mar aqui dentro.','Muito espaço, pouca água.'][g.jeito],fe:g.jeito===0?6:g.jeito===3?4:0,te:g.jeito===1?6:g.jeito===3?3:0,cu:g.jeito===2?4:m==='s'?5:0,co:g.jeito===4||m==='c'?.82:1}}
/* três lugares do mapa onde a sua cidade pode nascer, cada um com o terreno que combina com o que está em volta */
function sitiosMu(S){const w=mundo(S),q={costa:[0,3,1,2],rio:[1,3,2],alto:[2,1,4],plano:[4,1,2]},us=new Set(),uj=new Set(),o=[];for(const k of[w.casa,w.porta,w.longe,...w.cs.map(c=>c.k)]){if(o.length>2)break;if(us.has(k))continue;us.add(k);const c=w.cs[k],es=c.on==='alto'?'s':['feiras','campo','fabricas'].includes(c.b)||c.on==='plano'&&c.k%2?'c':'n';let t='',n=0;const po=[...new Set(q[c.on])].filter(j=>!uj.has(j)),al=po.length?po[Math.floor(w.r(60,k)*po.length)]:[0,1,2,3,4].find(j=>!uj.has(j));do t=`g|${S.mu.s}|${k*40+n}|${es}`;while(MGE.terG(t).jeito!==al&&++n<39);uj.add(MGE.terG(t).jeito);const T=terD(t),R_=REG[c.b];o.push({t,k,n:`Perto de ${c.n}`,d:`${T.d}${R_?` ${cap1(artN(R_.a))} ${R_.n}.`:''}`,e:[T.fe?'Quem chega fica feliz mais fácil.':T.te?'Quem trabalha com tecnologia adora.':T.cu?'Bom para criar.':'',T.co<1?'Construir custa menos.':''].filter(Boolean).join(' ')})}return o}
const cidMu=S=>S.cid&&S.mu?ehG(S.cid.t)&&S.cid.t.split('|')[1]===S.mu.s?Math.floor(+S.cid.t.split('|')[2]/40):mundo(S).casa:-1;
const MUC=new Map();
function mundo(S){const k=S.mu.s+(S.mu.eco?'|e':'');if(MUC.has(k))return MUC.get(k);const w=MGE.cria(S.mu.s,!!S.mu.eco);if(MUC.size>5)MUC.delete(MUC.keys().next().value);MUC.set(k,w);return w}
