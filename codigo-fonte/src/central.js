/* ============================================================
   CENTRAL DE AVISOS
   Quem cuida de cada área resolve o dia a dia sozinho. Só chega até
   você o que importa. O resto fica guardado, e em janeiro vira a
   retrospectiva do ano, em uma tela só.
   ============================================================ */
// área: nome, o que muda em cada jeito, e de quantas em quantas semanas uma pergunta pode chegar no jeito do meio
const AVA={
 esc:{n:'Escola e ONGs',d:['Toda pergunta, carta e formatura chega até você.','A direção da escola resolve o dia a dia. Uma pergunta por ano chega até você, e as formaturas especiais também.','A direção resolve tudo e conta no fim do ano.'],g:52},
 rev:{n:'Revistas',d:['Toda edição, carta e prêmio chega até você.','A redação fecha as edições e responde às cartas. Chega até você um assunto por ano, e os escândalos.','A redação resolve tudo e conta no fim do ano.'],g:60},
 cid:{n:'Cidade',d:['Toda assembleia, disputa e classificação chega até você.','O conselho resolve as assembleias. As disputas e as grandes histórias chegam até você.','O conselho resolve tudo. Você acompanha pelo mapa.'],g:6},
 est:{n:'Estúdio',d:['Todos os avisos do estúdio aparecem.','Aparecem metas, conquistas e lançamentos que surpreendem.','Nada aparece na tela. Fica tudo guardado aqui.']},
 mun:{n:'Mundo dos games',d:['Toda novidade do mercado aparece.','Aparecem os consoles, os trailers e as modas novas.','Nada aparece na tela. Fica tudo guardado aqui.']}};
const avS=S=>S.av=S.av||{m:{esc:1,rev:1,cid:1,est:1,mun:1},l:[],n:0,u:{},rt:1},modoA=(S,a)=>AVA[a]?avS(S).m[a]??1:0;
// t: tipo do registro. 0 notícia, 1 decisão de quem cuida, 2 resposta do modo cheater. k: registros com a mesma chave se juntam
const umPt=t=>String(t||'').replace(/([^.])\.\.(?!\.)/g,'$1.');
function guarda(S,a,h,d,t=0,k=''){const v=avS(S);h=umPt(h);d=umPt(d);if(k){const i=v.l.findIndex(x=>x[5]===k&&S.week-x[0]<40);if(i>=0){const x=v.l.splice(i,1)[0];v.l.unshift([S.week,a,h,d,t,k,(x[6]||1)+1]);v.n=1;return}}v.l.unshift([S.week,a,h,d||'',t,k]);if(v.l.length>90)v.l.length=90;v.n=1}
const areaAv=p=>{if(p.a&&AVA[p.a])return p.a;const id=p.id||'';if(p.t==='ev')return/^(es_|ex_|og_)|^desiste$/.test(id)?'esc':/^(rv_|replica$)/.test(id)?'rev':/^c_/.test(id)?'cid':'';return{edicao:'rev',premioRev:'rev',plano:'esc',forma:'esc',disputa:'cid',assembleia:'cid',ranking:'cid'}[p.t]||''};
/* quem responde no seu lugar: gente de verdade, com nome */
const quemCuida=(S,a,p)=>{if(a==='esc'){const l=totProf(S).filter(x=>x.m);return l.length?pick(l).n:'A direção'}if(a==='rev'){const r=S.revs[p?.ri??p?.i??0];return r?.eq.length?pick(r.eq).n:'A redação'}const l=S.cid?.mo.filter(x=>idade(S,x)>25)||[],b=l.slice().sort((x,y)=>(TR_ama(y,['lider'])?4:0)+R()*4-(TR_ama(x,['lider'])?4:0)-R()*4)[0];return b?b.n:'O conselho'};
const curto=(t,n=150)=>{t=String(t||'');return t.length>n?t.slice(0,t.lastIndexOf(' ',n-2)).replace(/[,.:;]$/,'')+'…':t};
function equipeR(S,p,a){const e=EV[p.id];if(!e)return;const g=e.o[0][3]?podeEv(S,p):null,l=e.o.map((_,i)=>i).filter(i=>!g||g[i]==='');if(!l.length)return;const i=pick(l),q=quemCuida(S,a,p),t=tx_(e.t,S,p),r=tx_(e.o[i][0],S,p),x=choose(S,p.id,i,p);conta_(S,a,'dec');guarda(S,a,t,`${q} decidiu: ${r[0].toLowerCase()+r.slice(1)}${/[.!?”]$/.test(r)?'':'.'}${x?' '+curto(x,170):''}`,1)}
/* o que o ano deixou, área por área */
const anoA_=S=>{const c=S.cid,v=avS(S);v.a={y:year(S),d:{},ed:{},cr:S.revs.map(r=>r.cr),pop:c?.pop||0,lg:c?lugar(S):0,era:c?.era||0,b:c?.b.length||0,fa:S.fans,g:S.games.length,tr:S.troph.length,ac:0}};
const conta_=(S,a,k,v=1)=>{const x=avS(S);if(!x.a)anoA_(S);const o=x.a.d[a]=x.a.d[a]||{};o[k]=(o[k]||0)+v};
/* a turma de formandos merece a sua presença? */
const formaEsp=S=>{const t=S.esc?.fo||S.esc?.tu[0],n=(S.esc?.ft||[]).length;return n<2||n%10===9||t?.al.some(a=>a.fam)};
/* passa a fila a limpo depois de cada semana */
function peneira(S){if(!S.pend.length)return;const v=avS(S);if(!v.a)anoA_(S);const l=S.pend;S.pend=[];for(const p of l){const a=areaAv(p);if(!a){S.pend.push(p);continue}const m=modoA(S,a);
  if(p.t==='edicao'){const r=S.revs[p.i],h=r?.hi[0];if(!h)continue;const e=v.a.ed[p.i]=v.a.ed[p.i]||{n:r.n,q:0,l:0,b:null};e.q++;e.l+=h.luc;for(const x of h.l)if(!e.b||x.nota>e.b[1])e.b=[x.n,x.nota];if(m===0||h.l.some(x=>x.por==='você')&&m<2){S.pend.push(p);continue}const t=h.l.slice().sort((x,y)=>y.nota-x.nota)[0];guarda(S,'rev',`${r.n} nº ${h.ed}`,`${h.l.length} ${h.l.length>1?'análises':'análise'}. ${t?`A maior nota foi ${d1_(t.nota)}, para ${t.n}. `:''}Resultado do mês: ${h.luc<0?'−':'+'}${fm(Math.abs(h.luc))}.`,0,'ed'+p.i);continue}
  if(p.t==='toast'){if(m===0||m===1&&(p.i||p.k&&a==='mun')){S.pend.push(p);continue}guarda(S,a,p.d,'',0,p.kk||'');continue}
  if(p.t==='msg'){if(m<2&&(m===0||p.i)){S.pend.push(p);continue}guarda(S,a,p.h,p.d);continue}
  if(m===0||autoOk(S,p)){S.pend.push(p);continue}
  if(p.t==='premioRev'){const r=S.revs[p.i];if(!r)continue;if(m===1&&!r.eq.length&&p.i===0){S.pend.push(p);continue}const i=maior(p.l.map(x=>x.v+(x.me?-.5:0)+R()*1.4)),t=elegeRev(S,p,i);v.a.pr=v.a.pr||[];v.a.pr.push([r.n,p.l[i].n]);guarda(S,'rev',`Prêmio ${r.n}: ${p.l[i].n}`,t,1);continue}
  if(p.t==='plano'){if(m===1&&formaEsp(S)){S.pend.push(p);continue}if(S.esc?.tu[0]?.al.length)planeja_(S,melhorPlano(S));continue}
  if(p.t==='forma'){const f=S.esc?.fo;if(!f)continue;if(m===1&&formaEsp(S)){S.pend.push(p);continue}const n=f.al.length,r=autoForma(S);v.a.fo=[n,r?.ti||'',f.j?.[0]||'',f.j?.[1]||0];guarda(S,'esc',`Formatura de ${f.y}`,`${n} pessoas receberam o diploma. A noite ficou conhecida como “${r?.ti||'a formatura'}”. A foto está no álbum da escola.`,1);continue}
  if(p.t==='ranking'){const o=S.cid?.rk[1]?.[1];if(m===1&&(p.po===1&&o!==1||o===undefined)){S.pend.push(p);continue}guarda(S,'cid',`As cidades de ${p.y}`,`${S.cid?.n||'A cidade'} terminou em ${p.po}º lugar. ${p.l[0][0]} ficou em primeiro.`);continue}
  if(p.t==='disputa'){if(m<2){S.pend.push(p);continue}if(!S.cid)continue;const r=joga_(S,p.k,1);conta_(S,'cid','dis');guarda(S,'cid',DIS[p.k].n,r.po===1?`${S.cid.n} venceu, do jeito dela.`:`${S.cid.n} ficou em ${r.po}º lugar. ${r.w} venceu.`,1);continue}
  if(p.t==='assembleia'){if(!S.cid)continue;const r=vota(S,p,null);guarda(S,'cid',`Assembleia: ${r.t.toLowerCase()}`,`Venceu por ${r.a} a ${r.b}.`,1);conta_(S,'cid','dec');continue}
  if(p.t==='ev'){const u=v.u[a];if(m===1&&(u===undefined||S.week-u>=AVA[a].g)){v.u[a]=S.week;S.pend.push(p);continue}equipeR(S,p,a);continue}
  S.pend.push(p)}}
/* a retrospectiva: uma tela em janeiro no lugar de dezenas durante o ano */
function retro(S){const v=avS(S),a=v.a;anoA_(S);if(!a||a.y>=year(S))return;if(!v.rt)return;const l=[],c=S.cid;
 const gs=S.games.slice(0,Math.max(0,S.games.length-a.g));if(gs.length){const b=gs.slice().sort((x,y)=>y.score-x.score)[0];l.push(['est',S.studio,`${gs.length} ${gs.length>1?'jogos lançados':'jogo lançado'}. ${gs.length>1?'O melhor foi':'Foi'} ${b.name}, nota ${d1_(b.score)}. ${S.fans>a.fa*1.02?`Os fãs passaram de ${fn(a.fa)} para ${fn(S.fans)}.`:''}`.trim(),{g:[b.name,b.theme,b.genre]}])}
 for(const i in a.ed){const r=S.revs[i],e=a.ed[i];if(!r)continue;const d=r.cr-(a.cr[i]??r.cr),p=a.pr?.find(x=>x[0]===r.n);l.push(['rev',r.n,`${e.q} ${e.q>1?'edições':'edição'}, ${e.l<0?'prejuízo':'lucro'} de ${fm(Math.abs(e.l))}. Credibilidade ${d>1?`subiu para ${Math.round(r.cr)}`:d<-1?`caiu para ${Math.round(r.cr)}`:`parada em ${Math.round(r.cr)}`}.${p?` Jogo do ano: ${p[1]}.`:e.b?` Maior nota: ${e.b[0]}, ${d1_(e.b[1])}.`:''}`])}
 if(S.esc&&(a.fo||a.d.esc)){const f=a.fo,n=a.d.esc?.dec||0;l.push(['esc',S.esc.n,`${f?`${f[0]} formandos.${f[2]?` O jogo da turma foi ${f[2]}, nota ${d1_(f[3])}.`:''} `:''}${n?`A direção resolveu ${n>1?`${n} assuntos`:'um assunto'} sem precisar de você.`:''}`.trim()])}
 if(c&&a.pop){const lg=lugar(S);l.push(['cid',c.n,`De ${mil(a.pop)} para ${mil(c.pop)} pessoas. ${c.b.length>a.b?`${c.b.length-a.b} ${c.b.length-a.b>1?'prédios novos':'prédio novo'}. `:''}${lg<a.lg?`Subiu para o ${lg}º lugar.`:lg>a.lg?`Caiu para o ${lg}º lugar.`:`Continua em ${lg}º lugar.`}${a.ac?` Você apareceu em ${a.ac} ${a.ac>1?'acontecimentos':'acontecimento'} da rua.`:''}`])}
 if(l.filter(x=>x[0]!=='est').length)S.pend.push({t:'retro',y:a.y,l:l.map(([a,b,c,d])=>[a,b,umPt(c),d])})}
const mil=n=>Math.round(n).toLocaleString('pt-BR');
