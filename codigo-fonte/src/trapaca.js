/* ============================================================
   PAINEL DO CHEATER
   d_: dicas que aparecem na tela. a_: o que se responde sozinho.
   p_: trapaças que mudam a partida. Cada uma liga e desliga só.
   ============================================================ */
const CHA={
 jogo:{n:'Criar jogos',d:[['d_comb','Melhores combinações','A aba Cola, a receita de cada tema e o botão de preencher o melhor'],['d_nota','Nota prevista','Antes de gastar o dinheiro'],['d_fase','Decisões certas na produção','As prioridades de cada fase e a melhor saída nos imprevistos'],['d_preco','Preço e formato ideais','Na hora de lançar']],
  a:[['a_jogo','Fases e imprevistos','O jogo escolhe por você durante a produção'],['a_lanc','Análises e prêmios','As notas e a premiação viram um aviso rápido']],
  p:[['p_bug','Nenhum bug','Todo jogo sai limpo'],['p_rap','Produção em dobro','Duas semanas de trabalho em uma'],['p_nota','Nota mínima 9,5','Qualquer ideia vira clássico']]},
 comp:{n:'Competições',d:[['d_comp','Força do adversário','O número exato, na Copa dos Estúdios']],a:[['a_comp','Festival, feira e copa','Inscreve o melhor jogo e joga todas as rodadas']],p:[['p_win','Vencer sempre','Festival, feira, copa e disputas entre cidades']]},
 din:{n:'Dinheiro, fãs e ideias',d:[['d_neg','Melhor resposta nos negócios','Convites de sócio, crises e ONGs']],a:[['a_neg','Convites de negócio e ONGs','Aceita só o que vale a pena']],p:[['p_cx','Caixa sem fim','Ao desligar, volta o valor de antes'],['p_rp','Ideias sem fim','Ao desligar, volta o valor de antes'],['p_fa','Fãs em dobro','Cada fã novo traz mais um']]},
 equipe:{n:'Equipe',d:[['d_eq','Melhor resposta marcada','Nos pedidos e acontecimentos do estúdio']],a:[['a_eq','Pedidos e acontecimentos','Aumento, brigas, cartas de fã e visitas'],['a_msg','Avisos com um botão só','Aparecem no alto e somem sozinhos']],p:[['p_gas','A equipe nunca cansa','Gás sempre em 100%'],['p_fel','Todo mundo feliz','Humor cheio e confiança em você']]},
 midia:{n:'Imprensa e revista',d:[['d_ent','Efeito de cada resposta','Nas entrevistas'],['d_rev','Nota justa','Nos jogos que a sua revista analisa']],a:[['a_ent','Entrevistas','Responde com cuidado'],['a_rev','Cartas, edição e jogo do ano','Tudo o que chega para a revista']],p:[['p_hs','Horas de jogo sem fim','Para analisar a pilha inteira']]},
 escola:{n:'Escola e formatura',d:[['d_esc','Melhor escolha marcada','Na turma, no plano da festa e na noite inteira']],a:[['a_esc','Turma e cartas de ex-alunos','Cola, trote, paixão, eleição e visitas'],['a_form','Formatura inteira','A noite acontece sem parar o jogo']],p:[['p_con','Conversas sem limite','Com qualquer aluno, quantas vezes quiser'],['p_gen','Turma de gênios','Notas altas e talento crescendo rápido']]},
 vida:{n:'A sua vida',d:[['d_vida','Melhor escolha marcada','Nos acontecimentos, no amor e na herança']],a:[['a_col','Coletar o dinheiro','O que o estúdio separa cai direto na carteira'],['a_vida','Acontecimentos','Família, saúde, dinheiro e vizinhos'],['a_fam','Nascimentos, despedidas e herança','Os grandes momentos também se resolvem sozinhos']],p:[['p_cart','Carteira sem fim','Ao desligar, volta o valor de antes'],['p_hora','Horas livres sem fim','E a mesma pessoa quantas vezes quiser'],['p_bar','Barras sempre cheias','Humor, saúde, cabeça e estilo'],['p_idade','Você não envelhece','O tempo passa, você não'],['p_fami','A família não envelhece','Crianças crescem, adultos param no tempo'],['p_amor','Todo mundo ama você','Ninguém recusa um convite']]},
 cidade:{n:'Cidade',d:[['d_cid','Melhor escolha marcada','Nas disputas, assembleias e acontecimentos']],a:[['a_cid','Disputas, assembleias e acontecimentos','A cidade se resolve sozinha'],['a_cidg','Mudança de tamanho da cidade','Vira um aviso rápido']],p:[['p_insp','Inspiração sem fim','Poderes sem gastar e sem esperar'],['p_fe','Moradores sempre felizes','Felicidade em 100%'],['p_obra','Construir de graça','Prédios e ampliações']]}};
const CHK=Object.values(CHA).flatMap(a=>[...a.d,...a.a,...a.p].map(x=>x[0])),CHG=['a_lanc','a_form','a_fam','a_cidg'],CH0=Object.fromEntries(CHK.map(k=>[k,k[0]==='d'||k[0]==='a'&&!CHG.includes(k)?1:0]));
/* quem já usava o modo cheater mantém o que tinha escolhido */
const chv=S=>{if(!S.chv){S.chv={...CH0};if(S.auto===0)for(const k of CHK)if(k[0]==='a')S.chv[k]=0;if(S.auto===2)for(const k of CHK)if(k[0]==='a')S.chv[k]=1}return S.chv};
const chk=(S,k)=>!!S?.cheat&&!!(chv(S)[k]??CH0[k]);
const PREC=[['Só dicas',k=>k[0]==='d'?1:0],['Dicas e respostas',k=>CH0[k]],['Sem limites',k=>k[0]==='p'?1:CH0[k]]],presetCh=S=>PREC.findIndex(([,f])=>CHK.every(k=>(chv(S)[k]??CH0[k])===f(k))),aplicaCh=(S,i)=>{for(const k of CHK)chv(S)[k]=PREC[i][1](k);trapaca(S)};
/* de que área é cada mensagem */
const EVN=/^(og_|socio$|socorro$|crise$)/,areaEv=id=>/^vd_/.test(id)?'vida':/^(es_|ex_|desiste$)/.test(id)?'esc':/^c_/.test(id)?'cid':/^(rv_|replica$)/.test(id)?'rev':EVN.test(id)?'neg':EV[id]?.x||GEV[id]?'eq':'jogo';
const areaP=p=>({ev:areaEv(p.id||''),fase:'jogo',rev:'lanc',aw:'lanc',ent:'ent',fest:'comp',feira:'comp',copa:'comp',premioRev:'rev',edicao:'rev',disputa:'cid',assembleia:'cid',ranking:'cid',eraC:'cidg',plano:'form',forma:'form',msg:'msg',vnasce:'fam',vluto:'fam',vfim:'fam'}[p.t]),autoOk=(S,p)=>{const a=areaP(p);return!!a&&chk(S,'a_'+a)},dicaP=(S,p)=>chk(S,'d_'+({jogo:'fase',cid:'cid',form:'esc',fam:'vida'}[areaP(p)]||areaP(p)));
/* o que não acaba guarda o valor de antes, e devolve quando você desliga */
function semFim(S,k,o,c,mx,ao){const g=S.chg=S.chg||{};if(chk(S,k)&&o){if(g[k]===undefined)g[k]=o[c];if(o[c]<mx){ao?.(mx-o[c]);o[c]=mx}}else if(g[k]!==undefined){if(o)o[c]=g[k];delete g[k];ao?.(0,1)}}
function trapaca(S,semana){if(!S.cheat&&!S.chg)return;const on=k=>chk(S,k),v=S.vi&&!S.vi.fim?S.vi:null,c=S.cid;
 semFim(S,'p_cx',S,'cash',5e9,(d,z)=>{if(v)v.r0=z?S.cash:(v.r0??S.cash)+d});semFim(S,'p_rp',S,'rp',9999);if(v)semFim(S,'p_cart',v,'c',5e9);if(!S.cheat)return;
 if(on('p_fa')){const d=S.fans-(S.chg?.fa??S.fans);if(d>0&&semana)S.fans=Math.min(8e9,S.fans+d);(S.chg=S.chg||{}).fa=S.fans}else if(S.chg)delete S.chg.fa;
 if(on('p_bug')&&S.dev)S.dev.bugs=0;if(on('p_gas'))S.gas=100;if(on('p_fel'))for(const p of S.staff)if(p.m){p.m.q=p.m.q.map(q=>Math.max(q,88));p.m.v=Math.max(p.m.v,70)}
 if(on('p_hs'))for(const r of S.revs)r.hs=Math.max(r.hs,20);
 if(S.esc){const t=S.esc.tu[0];if(on('p_con')){S.esc.ac=9;for(const a of t?.al||[])a.ag=-1}if(on('p_gen')&&semana)for(const a of t?.al||[]){fichaAl(a);a.no=Math.max(a.no,96);a.po=Math.max(a.po,75);for(const k of K)a[k]=+Math.min(9.5,a[k]+.06).toFixed(2)}}
 if(v){if(on('p_hora')){v.ho=Math.max(v.ho,9);for(const p of v.pa)p.us=-1}if(on('p_bar'))for(const k in v.b)v.b[k]=100;if(on('p_amor'))for(const p of v.pa)if(p.v)p.re=100;if(semana){if(on('p_idade'))v.nw++;if(on('p_fami'))for(const p of v.pa)if(p.v&&idV(S,p)>=(p.k==='pet'?2:30))p.nw++}}
 if(c){if(on('p_insp')){c.i=tetoI(S);c.cd={}}if(on('p_fe')){c.fe=100;for(const p of c.mo)if(p.m)p.m.q=p.m.q.map(q=>Math.max(q,85))}}}
/* mudanças na hora: k é o que mudar, x é o valor novo ou o quanto somar */
const redV=v=>{const p=10**Math.floor(Math.log10(Math.max(1,v)));return Math.round(v/p)*p},somaCh=S=>[1,10,100].map(m=>redV(5e4*escala(S)**.8*m)),somaF=S=>[1,10,100].map(m=>redV(1e3*sc(S)**.8*m));
function mudaJa(S,k,x){x=+x;const gq={cash:'p_cx',rp:'p_rp',cart:'p_cart'}[k];if(gq&&S.chg?.[gq]!==undefined)S.chg[gq]+=x;const v=S.vi,c=S.cid,L=(n)=>cl(Math.round(x),0,n);switch(k){
 case'cash':S.cash+=x;if(v)v.r0=(v.r0??S.cash)+x;return`+${fm(x)} no caixa`;case'fans':S.fans+=x;if(S.chg)S.chg.fa=S.fans;return`+${fn(x)} fãs`;case'rp':S.rp+=x;return`+${x} ideias`;
 case'temas':{const n=S.themes.length;for(const t in TH)if(!S.themes.includes(t)&&!(TH[t].y>yf(S)))S.themes.push(t);return`${S.themes.length-n} temas novos`}
 case'gens':{const n=S.genres.length;for(const g of GK)if(!S.genres.includes(g)&&!(GE[g].y>yf(S)))S.genres.push(g);return`${S.genres.length-n} gêneros novos`}
 case'tecs':{const n=S.techs.length;for(const t of TE)if(t.y<=year(S)&&!S.techs.includes(t.id))S.techs.push(t.id);return`${S.techs.length-n} técnicas novas`}
 case'pronto':{let i=0;while(S.dev&&!S.dev.ready&&i++<200)work(S);S.pend=S.pend.filter(p=>p.t!=='fase');const d=S.dev;if(d)for(const n of[2,3])if(!d.fa?.[n]){d.fa=d.fa||{};fase(S,n,melhorFase(d,n))}return'O jogo ficou pronto'}
 case'hype':if(S.dev)S.dev.hype+=50;return'+50 de expectativa';
 case'talento':for(const p of S.staff)for(const q of K)p[q]=+cl(p[q]+1,0,12).toFixed(2);return'Todo mundo ganhou 1 de talento';case'nivel':for(const p of S.staff){p.lv[p.job]=Math.min(5,(p.lv[p.job]||0)+1)}unlock(S);return'Todo mundo subiu um nível na carreira';
 case'imp':S.imp=L(100);return;case'cr':for(const r of S.revs)r.cr=L(100);return;case'fm':if(S.esc)S.esc.fm=L(100);return;
 case'cart':if(v)v.c+=x;return`+${fm(x)} na carteira`;case'idade':if(v){v.nw=S.week-x*48-20;v.id0=x}return;case'hu':case'sa':case'ca':case'es':if(v)v.b[k]=L(100);return;
 case'c_fe':case'c_fa':case'c_cu':case'c_te':if(c)c[k.slice(2)]=L(100);return;case'pop':if(c)c.pop+=x;return`+${x.toLocaleString('pt-BR')} pessoas na cidade`}}
