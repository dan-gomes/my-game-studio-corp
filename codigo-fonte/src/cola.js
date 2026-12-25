/* ============================================================
   MODO CHEATER: as contas do próprio jogo, abertas para o jogador.
   Nada aqui muda nota ou venda: só calcula a melhor escolha.
   ============================================================ */
const cEst={};
// testa as 4.096 combinações de estilos e devolve a melhor
function melhorEst(d){const k=[d.genre,d.genre2||'',d.theme,d.gi?.join('')||''].join();if(cEst[k])return cEst[k];const o=AX.map(x=>Object.keys(ST[x].o)),f=d.gi||ideal(d.genre,d.genre2);let b=null,v=-1;for(const g of o[0])for(const j of o[1])for(const h of o[2])for(const s of o[3]){const e={g,j,h,s},x=estilos({...d,focus:f,est:e}).v;if(x>v+1e-9){v=x;b=e}}return cEst[k]=b}
/* o projeto com o gosto do público de agora */
const comG=(S,w)=>({...w,gi:ideal(w.genre,w.genre2,S),gv:altaG(S,w.genre)||undefined});
const melhorFase=(d,n)=>{const v=fv(d,n);return[0,1,2,3,4,5].sort((a,b)=>v[b]-v[a]).slice(0,2)};
const melhorCor=d=>[0,1,2,3,4,5,6,7].sort((a,b)=>capaBonus({c:b},d)-capaBonus({c:a},d))[0];
/* nota que o jogo tiraria com a equipe de hoje, sem bugs e sem virar noite */
function preve(S,W){const d={theme:W.theme,genre:W.genre,genre2:W.genre2||null,ser:W.ser||null,plat:W.plat,size:W.size||0,gi:ideal(W.genre,W.genre2,S),gv:altaG(S,W.genre)||undefined,focus:W.focus||ideal(W.genre,W.genre2,S),est:Object.keys(W.est||{}).length===4?W.est:melhorEst(comG(S,W)),mt:S.mt&&W.mt!=='mao'&&W.mt!=='al'?{b:Object.fromEntries(K.map(k=>[k,mtBon(S,k)]))}:null,bugs:0,tot:SZ[W.size||0].w,hype:0};d.fa={2:melhorFase(d,2),3:melhorFase(d,3)};
 d.pts=K.map((k,n)=>d.tot*S.staff.reduce((a,p)=>a+(naEq(p)?p[k]*(1+(CR[p.job].b[k]||0)*p.lv[p.job]):0),0)*d.focus[n]/10*mult(S,k,d)*power(S)*jornada(S));for(const n of[2,3])for(const i of d.fa[n])d.pts[K.indexOf(FA[n].o[i][1])]*=1.03;return rate(S,d).sc}
/* rendimento esperado, em dinheiro, de uma ideia */
function rende(S,W,sc){const gs=[W.genre,W.genre2].filter(Boolean),p=PL[W.plat],q=sc/10,f=fit(W.theme,W.genre,W.genre2),k=SZ[W.size].m*(gs.some(g=>p.f.includes(g))?1.25:1)*(S.trend&&gs.includes(S.trend.g)?1.35:1)*(1+.07*Math.max(0,lvOf(S.gl,W.genre)-1)+.07*Math.max(0,lvOf(S.tl,W.theme)-1))*(W.genre2&&f?(HYT[hk(W.genre,W.genre2)]?1.25:1.12):1)*(esp(W.theme,W.genre,W.genre2)?1.15:1)*1.12*(S.tt?.t===W.theme?1.2:1)*(S.wish&&S.wish.theme===W.theme&&gs.includes(S.wish.genre)&&sc>=6?1.2:1);
 return(base(W.plat,yf(S))*1000*(.0014+.031*q**3.3)*k+vf(S)*q*.33)*netOf(S,W.plat,W.size)-costOf(S,{...W,capa:null})-monthly(S)*SZ[W.size].w/4}
// melhor plataforma e tamanho que o caixa e a equipe permitem; o rendimento é por semana de trabalho
function melhorOnde(S,W){let b=null;for(const plat of plats(S))for(let size=0;size<SZ.length;size++){if(eqN(S)<SZ[size].q||SZ[size].a>yf(S))continue;const w={...W,plat,size},c=costOf(S,{...w,capa:null});if(c>S.cash*.85&&!(size===0&&c<=S.cash))continue;const n=preve(S,w),r=rende(S,w,n),v=r/(SZ[size].w+3)*(n<5&&size?.5:1);if(!b||v>b.v)b={plat,size,nota:n,r,v}}return b}
/* os melhores jogos para fazer agora: um por tema, com tudo preenchido */
function melhores(S,n=10,tema){const o=[],u=S.games.slice(0,2),pl=plats(S).filter(k=>!PL[k].mob).sort((a,b)=>base(b,yf(S))-base(a,yf(S)))[0]||plats(S)[0];
 for(const theme of tema?[tema]:S.themes)for(const a of S.genres){if(fit(theme,a)<1)continue;const l=[null];if(lvOf(S.gl,a)>=2)for(const b of S.genres)if(b!==a&&lvOf(S.gl,b)>=2&&fit(theme,a,b)===2)l.push(b);
  for(const b of l){const gs=b?[a,b]:[a],e=esp(theme,a,b),rep=u.some(g=>g.theme===theme&&g.genre===a&&(g.genre2||null)===b),q=(1+8.8*(.72+.17*fit(theme,a,b)/2)**1.42+(b&&fit(theme,a,b)===2?.25:0)+(e&&!rep?.2:0)-(rep?1.2:0))/10;
   let v=q**3.3*(e?1.15:1)*(b?(HYT[hk(a,b)]?1.25:1.12):1)*(1+.07*Math.max(0,lvOf(S.gl,a)-1)+.07*Math.max(0,lvOf(S.tl,theme)-1))*(S.trend&&gs.includes(S.trend.g)?1.35:1)*(S.tt?.t===theme?1.2:1)*(S.wish&&S.wish.theme===theme&&gs.includes(S.wish.genre)?1.2:1);if(plats(S).some(k=>gs.some(g=>PL[k].f.includes(g))))v*=1.12;if(e&&!S.esp.includes(e))v*=1.03;o.push({theme,genre:a,genre2:b,v})}}
 o.sort((a,b)=>b.v-a.v);const vi=new Set(),r=[];for(const w of o){if(r.length>=n)break;if(!tema&&vi.has(w.theme))continue;vi.add(w.theme);r.push(w)}
 return r.map(w=>completa(S,w)).filter(w=>w.plat).sort((a,b)=>b.r-a.r)}
function completa(S,w){const W={theme:w.theme,genre:w.genre,genre2:w.genre2||null,ser:w.ser||null,pub:TH[w.theme].p[0],focus:ideal(w.genre,w.genre2,S),est:{...melhorEst(comG(S,w))}},x=melhorOnde(S,W);return{...W,plat:x?.plat||null,size:x?.size||0,nota:x?.nota||0,r:x?x.v:-1e12}}
/* preço, formato e edição que mais rendem, usando a nota real do jogo pronto */
function melhorPreco(S,d){const sc=rate(S,d).sc,v=valor(S,sc,d),gs=[d.genre,d.genre2].filter(Boolean);let b={v:0,r:1};for(let r=.4;r<=2.001;r+=.05){const x=r*demanda(r,v);if(x>b.v)b={v:x,r:+r.toFixed(2)}}
 const m={cheio:b.v,demo:b.v*(sc>=7?1.2:sc<5.5?.8:1.03),gratis:5*(gs.some(x=>MOG.includes(x))?.27:.13)},mod=modos(S,d).sort((a,z)=>m[z]-m[a])[0],q=sc/10,rec=(base(d.plat,yf(S))*1000*(.0014+.031*q**3.3)*SZ[d.size].m*1.2+vf(S)*q*.33)*netOf(S,d.plat,d.size)*m[mod],ed=S.fans>2000&&mod!=='gratis'&&S.cash>=custoEd(S)&&rec*.22*Math.min(1,S.fans/3e4)*(sc>=7?1:sc>=5.5?.4:0)>custoEd(S)?1:0;return{nota:sc,limpo:rate(S,{...d,bugs:0}).sc,r:b.r,mod,ed}}
