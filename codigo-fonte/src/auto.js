/* ============================================================
   RESPOSTAS AUTOMÁTICAS (modo cheater)
   Para cada mensagem com opções, o jogo testa cada resposta em
   cópias da partida, compara o resultado e fica com a melhor.
   ============================================================ */
/* um número só para dizer o quanto a partida está boa */
function util(S){const z=escala(S),b=monthly(S)*4+6e3*z,md=(l,f)=>l.length?l.reduce((a,p)=>a+f(p),0)/l.length:0,c=S.cash;let u=c>0?16*Math.log(1+c/b):-60+c/b*30;
 u+=42*Math.log(S.fans+300*sc(S))+Math.min(S.rp,60)*.22+Math.max(0,S.rp-60)*.05+S.gas*.13+S.imp*.14;
 const E=S.staff.filter(p=>p.m);u+=S.staff.reduce((a,p)=>a+3+mediaH(p)*1.3,0)*Math.min(1,6/Math.max(1,S.staff.length))+md(E,p=>animo(p)*.2+p.m.v*.12);
 const d=S.dev;if(d)u+=Math.min(d.hype,140)*.13-d.bugs*.55+(d.wk/d.tot)*7+Math.log(1+d.pts.reduce((a,b)=>a+b,0))*14;
 for(const r of S.revs)u+=r.cr*.22+4*Math.log(r.le+50);for(const e of S.es)if(e.pt)u+=e.pt*(3+e.fm*.08)+(e.dono.m?.v||0)*.01;
 const e=S.esc;if(e){u+=e.fm*.26+(e.masc?1.5:0);const t=e.tu[0];if(t?.al.length)u+=t.al.length*.7+md(t.al,a=>animo(a)*.14+a.m.v*.1+(a.no||50)*.06+(a.po||50)*.03+mediaH(a)*2)}
 if(S.ong){u+=S.ong.cf*.16;for(const o of Object.values(S.ong.c))u+=o.x*.16}for(const n of Object.values(S.neg||{}))u+=n.sa*.07;
 const k=S.cid;if(k)u+=k.fe*.34+k.fa*.36+k.cu*.26+k.te*.26+k.i*.05+9*Math.log(k.pop+50)-(k.ten||0)*.06+md(k.mo,p=>animo(p)*.1+p.m.v*.08)+k.mo.length*.5+k.riv.reduce((a,r)=>a+(r.v||0)*.012+(r.al?1.2:0),0);
 return u+utilV(S)}
const vezes=(S,n,f,ms=140)=>{const js=JSON.stringify(S),so=Array(n).fill(0),t0=Date.now();let k=0;while(k<6&&(k<2||Date.now()-t0<ms)){k++;for(let i=0;i<n;i++){const C=JSON.parse(js);let v;try{f(C,i);v=util(C)}catch(e){v=-1e4}so[i]+=Number.isFinite(v)?v:-1e4}}return so.map(v=>v/k)};
const maior=l=>l.reduce((a,v,i)=>v>l[a]?i:a,0);
/* qual a melhor resposta para a primeira mensagem da fila */
let moC={k:'',v:0};
function melhorOpcao(S){const p=S.pend[0];if(!p)return 0;const k=[S.id,S.week,S.pend.length,p.t,p.id,p.k,p.n].join();if(moC.k===k)return moC.v;let v=0;
 if(p.t==='ev'){const g=EV[p.id].o[0][3]?podeEv(S,p):null;v=maior(vezes(S,EV[p.id].o.length,(C,i)=>{const q=C.pend.shift();choose(C,q.id,i,q)}).map((x,i)=>g&&g[i]!==''?-1e6:x))}
 else if(p.t==='disputa'){const al=S.cid.riv.some(r=>r.al&&!r.sua),o=al?[0,1,2,3]:[0,1,2];v=o[maior(vezes(S,o.length,(C,i)=>{const q=C.pend.shift();joga_(C,q.k,o[i])},200))]}
 else if(p.t==='assembleia')v=['a','b',null][maior(vezes(S,3,(C,i)=>{const q=C.pend.shift();vota(C,q,['a','b',null][i])},200))];
 else if(p.t==='premioRev')v=maior(p.l.map(x=>x.v+(x.me?-.4:0)));
 moC={k,v};return v}
/* o jogo do ano da sua revista */
function elegeRev(S,p,i){const g=p.l[i],r=S.revs[p.i],top=Math.max(...p.l.map(q=>q.v)),ok=g.v>=top-.45;r.pr.unshift({y:year(S),n:g.n,o:g.o});r.pr.length=Math.min(12,r.pr.length);r.cr=cl(r.cr+(g.me?(ok?-1:-8):ok?5:-4),0,100);const e=g.id?.[0]==='#'&&est(S,g.id.split('|')[0]);if(e){e.fm=cl(e.fm+14,0,100);lembra(S,e.dono,`Ganhou o jogo do ano da ${r.n}`,30)}news(S,`${g.n} é o jogo do ano para a ${r.n}.`);return g.me?(ok?'Alguns leitores torceram o nariz, mas o jogo merecia.':'Premiar um jogo seu que não merecia custou caro.'):ok?`${g.n} mereceu. Os leitores aplaudiram.`:'Muita gente discordou da escolha.'}
const tx_=(v,S,p)=>typeof v==='function'?v(S,p):v;
/* responde a primeira mensagem da fila. Devolve [título, resposta, resultado], ou nada se for uma tela para você ver.
   nv 1: perguntas e avisos. nv 2: também as notas, os prêmios e a formatura */
function autoResp(S,nv){const p=S.pend[0];if(!p||!nv)return;const fim=(t,r,x)=>{S.pend.shift();S.alog=S.alog||[];S.alog.unshift([S.week,t,r,x||'']);if(S.alog.length>40)S.alog.length=40;goals(S);return[t,r,x]},n1=v=>String(v.toFixed(1)).replace('.',',');
 if(p.t==='ev'){const e=EV[p.id];if(!e||!S.dev&&!e.x&&!GEV[p.id]&&p.id!=='pirata'||p.id==='assedio'&&!S.staff.some(s=>s.n===p.staff)){S.pend.shift();return[]}const i=melhorOpcao(S),t=tx_(e.t,S,p),r=tx_(e.o[i][0],S,p);S.pend.shift();const x=choose(S,p.id,i,p);S.pend.unshift(p);return fim(t,r,x)}
 if(p.t==='fase'){const d=S.dev;if(!d||d.fa?.[p.n]){S.pend.shift();return[]}const f=melhorFase(d,p.n);fase(S,p.n,f);return fim(`${d.name}: ${FA[p.n].n.toLowerCase()}`,f.map(i=>FA[p.n].o[i][0]).join(' e '))}
 if(p.t==='ent'){const D=['foco','nota','preco','parece','estilo','pesado','prazo'],R1=[];while(p.i<p.q.length){if(D.includes(p.q[p.i].id)&&!S.dev){S.pend.shift();return[]}const o=opsEnt(S,p),v=o.map(([,e])=>(S.dev?(e.h||0)*(.6+p.m*.4)*.13:0)+42*(e.f||0)*p.m*sc(S)*.6/(S.fans+300*sc(S))+(e.i||0)*.09+(e.g||0)*.13+(e.r||0)*.22+(e.l?1:0)+(e.st?1:0)+(e.ap?(S.dev&&preve(S,S.dev)>=8.9?1:-4):0)-(e.pb?.8:0)-(e.pr?2:0)-(e.md?1.2:0)),i=maior(v);R1.push(o[i][0].replace(/[“”]/g,''));responder(S,p,i)}return fim(`Entrevista para ${p.ve}`,R1.length>1?`${R1.length} respostas, com cuidado`:'Uma resposta, com cuidado',p.ti)}
 if(p.t==='fest'){if(p.r){S.pend.shift();return[]}const r=recentes(S,60),c=60*sc(S);if(!r.length||S.cash<c){S.pend.shift();return[]}const i=maior(r.slice(0,6).map(g=>g.score*.55+orig(S,g)*.45)),x=festival(S,i);return fim('Festival Primeiro Play',`Inscrevi ${r[i].name}`,`${x.po}º lugar`)}
 if(p.t==='feira'){if(p.r){S.pend.shift();return[]}let i=-1;FE.forEach(([n,c],k)=>{if(k<=S.office&&c*sc(S)<Math.max(0,S.cash)*(S.dev?.09:.04))i=k});if(i<0)return fim('Feira mundial de games','Ficar em casa este ano');const x=feira(S,i);return fim('Feira mundial de games',FE[i][0],`${x.po}º estande mais visitado`)}
 if(p.t==='copa'){let m=1;while(m&&!p.fim){const r=recentes(S,290),i=r.map((g,i)=>i).filter(i=>!p.us.includes(r[i].wk+'|'+r[i].name)).sort((a,b)=>val(r[b],p.adv.k)-val(r[a],p.adv.k))[0];if(i===undefined)break;m=copaJoga(S,p,i)}if(!p.fim&&!p.hi.length){S.pend.shift();return[]}return fim('Copa dos Estúdios','Mandei os melhores jogos para cada rodada',p.fim?p.fim.win?'Campeões!':['Caímos nas quartas','Caímos na semifinal','Vice-campeões'][p.fim.ro]:'')}
 if(p.t==='premioRev'){const i=melhorOpcao(S),n=S.revs[p.i]?.n;if(!n){S.pend.shift();return[]}return fim(`Prêmio ${n}`,p.l[i].n,elegeRev(S,p,i))}
 if(p.t==='disputa'){if(!S.cid||p.r){S.pend.shift();return[]}const i=melhorOpcao(S),r=joga_(S,p.k,i);return fim(DIS[p.k].n,['Ficar de fora','Participar do nosso jeito','Pedir um esforço de todos','Montar uma equipe com as aliadas'][i],r.fora?`${r.w} venceu`:`${r.po}º lugar`)}
 if(p.t==='assembleia'){if(!S.cid||p.r){S.pend.shift();return[]}const i=melhorOpcao(S),r=vota(S,p,i);return fim('Assembleia da cidade',i?`Apoiei: ${PROP[p[i]][0].toLowerCase()}`:'Deixei que decidissem',`Venceu: ${r.t.toLowerCase()}`)}
 if(p.t==='msg')return fim(p.h,'Lida',p.d);
 if(p.t==='edicao'){const r=S.revs[p.i],h=r?.hi[0];return fim(r?`${r.n} nº ${h?.ed||r.ed}`:'Revista','Edição nas bancas',h?`Resultado do mês: ${h.luc<0?'−':'+'}${fm(Math.abs(h.luc))}`:'')}
 if(p.t==='ranking')return fim(`As cidades de ${p.y}`,`${p.po}º lugar`);
 if(nv<2)return;
 if(p.t==='vnasce'){const f=S.vi&&peV(S.vi,p.id);return f?fim('Família maior',`Chegou ${f.n}`):(S.pend.shift(),[])}
 if(p.t==='vluto'){const f=S.vi&&peV(S.vi,p.id);if(S.vi)bV(S.vi,'hu',7);return f?fim(`Adeus, ${f.n}`,'Reunimos a família'):(S.pend.shift(),[])}
 if(p.t==='vfim'){if(!S.vi?.fim){S.pend.shift();return[]}const f=S.vi.fim,n=herda(S,melhorH(S));return fim(`${f.n}, ${f.y0} a ${f.y1}`,`${n.n} continua a história`)}
 if(p.t==='plano'){if(!S.esc?.tu[0]?.al.length){S.pend.shift();return[]}const pl=melhorPlano(S);planeja_(S,pl);return fim('Planejar a formatura',`${LUF[pl.lu].n}, com ${TEF[pl.te].n.toLowerCase()}`)}
 if(p.t==='forma'){if(p.l||!S.esc?.fo){S.pend.shift();return[]}const y=S.esc.fo.y,r=autoForma(S);return fim(`Formatura de ${y}`,r?.ti||'Entreguei os diplomas','A foto está no álbum da escola')}
 if(p.t==='rev')return fim(`Análises de ${p.name}`,`Nota ${n1(p.score)}`,p.extra?.[0]||'');
 if(p.t==='aw'){const m=p.res.filter(r=>r.noms[0].mine);return fim(`Troféu Fliperama ${p.y}`,m.length?`Ganhamos: ${m.map(r=>r.label.toLowerCase()).join(', ')}`:'Desta vez, só aplausos')}
 if(p.t==='eraC')return fim(S.cid?.n||'Cidade','Mudou de tamanho',ERC[p.n]?.n);
}
