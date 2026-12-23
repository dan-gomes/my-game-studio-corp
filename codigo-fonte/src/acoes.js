/* ---------- ações ---------- */
const A={
 mode(x){mode=x;again2()},...INI,
 cont(){T=null;S=G.up(remote);canSync=true;S.pend=S.pend.filter(p=>p.t!=='conflict');close();era(1);store();paint();next()},
 mine(){S.pend.shift();canSync=true;close();store()},
 tab(x){tab=x;S.props=S.dev?null:S.props;panel.scrollTop=0;paint()},spd(x){spd=+x;upd()},seg(x){dec=null;const[a,b]=x.split(':');if(a==='team')tab='team';if(a==='grupo')tab='grupo';seg[a]=b;panel.scrollTop=0;paint()},
 menu(){menu()},opt(k){O[k]=O[k]?0:1;wr(OKEY,O);if(k==='mus'&&O.mus){audio();musT=0}again(T?opcoes:menu)},optera(){O.era=O.era==='novo'?'auto':'novo';wr(OKEY,O);skin();again(T?opcoes:menu)},
 teclas(){teclasDlg()},exp(){exportar()},imp(){importar()},async copy(b){const t=$('cod');try{await navigator.clipboard.writeText(t.value)}catch(e){t.select();try{document.execCommand('copy')}catch(e){}}document.querySelector('[data-a=copy]').textContent='Copiado'},
 file(){NAT.exportar('estudio-'+S.studio.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,24)+'.txt',$('cod').value)},filein(){NAT.importar()},
 async impgo(){const e=$('cerr');try{const o=await unpack($('cod').value);if(S&&S.id!==o.s.id)arquivar();S=G.up(o.s);T=null;B=null;if(o.m)for(const r of o.m.runs||[]){M=M||{runs:[],gl:{},tl:{},known:{},learn:{}};if(!M.runs.some(x=>x.id===r.id))M.runs.push(r)}if(o.m){for(const a of['gl','tl','learn'])for(const[k,v]of Object.entries(o.m[a]||{}))M[a][k]=Math.max(M[a][k]||0,v);Object.assign(M.known,o.m.known);M.runs.sort((a,b)=>b.pts-a.pts);wr(MKEY,M)}canSync=!!ref;close();tab='studio';bgKey='';era(1);store();paint();toast(`${S.studio} chegou. Boas-vindas de volta.`);next()}catch(x){e.textContent='Esse código está incompleto ou não é deste jogo. Copie de novo, inteiro.'}},
 new(){if(busy(S))return;W={step:0,theme:null,genre:null,genre2:null,ser:null,plat:null,size:0,focus:[3,3,2,2],name:'',pub:null,est:{},capa:null,cat:'',sug:[],abre:1};wiz()},
 x(){W=C=null;close();paint();next()},wt(x){W.theme=x;W.abre=0;W.sug=[];wiz()},wg(x){W.genre=x;W.genre2=null;W.sug=[];wiz(1)},wh(x){W.genre2=W.genre2===x?null:x;W.sug=[];wiz(1)},
 wser(x){const e=S.series[x];Object.assign(W,{ser:x,theme:e.theme,genre:e.genre,pub:S.games.find(g=>(g.root||g.name)===x)?.pub||TH[e.theme].p[0],genre2:e.genre2||null,name:x+' '+(e.part+1),step:1});wiz()},seq(x){if(busy(S))return;A.new();A.wser(x)},
 per(x){per(+x)},train(x){again(()=>{G.train(S,S.staff[x]);G.goals(S);store();per(+x)});sfx('idea');upd();flush()},swap(x){const[i,j]=x.split(':');again(()=>{G.swap(S,S.staff[i],j);G.goals(S);store();per(+i)});upd();flush()},
 con(){if(busy(S))return;const l=a=>G.parts(S,a).pop().i;C={chip:l(CH),media:l(MD),form:0,name:S.studio.split(' ')[0].slice(0,12)+' '+(S.cons.length+1)};con()},cp(x){const[k,v]=x.split(':');C[k]=+v;again(con)},cgo(){if(G.conCost(C)>S.cash)return;C.name=C.name.trim()||'Garagem 1';G.conStart(S,C);C=null;close();tab='studio';if(!spd)spd=1;store();paint()},wp(x){W.plat=x;wiz(1)},ws(x){W.size=+x;wiz(1)},
 wn(){W.step++;if(W.step===3&&!Object.keys(W.est).length){const g=S.games.find(g=>g.genre===W.genre&&g.est);if(g)W.est={...g.est}}if(W.step===4){if(!W.sug.length)W.sug=G.nomes(S,W);if(!W.name)W.name=W.sug[0];if(!W.capa)W.capa=sugCapa()}wiz()},wb(){W.step--;if(!W.step&&W.ser)Object.assign(W,{ser:null,theme:null,genre:null,genre2:null,pub:null,abre:1});if(W.step<2&&!W.ser)W.name='';wiz()},wr(){W.sug=G.nomes(S,W);wiz(1)},
 wf(x){const[n,v]=x.split(':').map(Number),l=10-W.focus.reduce((a,b)=>a+b,0);if(v>0&&!l||v<0&&!W.focus[n])return;W.focus[n]+=v;wiz(1)},
 go(){W.name=W.name.trim()||G.nomes(S,W,1)[0];if(G.costOf(S,W)>S.cash)return;G.start(S,W);W=null;close();tab='studio';if(!spd)spd=1;nextBulb=50;store();paint()},
 job(){S.job=G.job(S);if(!spd)spd=1;store();paint()},cr(){S.dev.crunch=!S.dev.crunch;paint()},
 lanca(){if(!S.dev?.ready)return;L={r:1,mod:'cheio',ed:0};lancar()},lm(x){L.mod=x;again(lancar)},led(){L.ed=L.ed?0:1;again(lancar)},lr(x){L.r=+x;again(lancar)},
 rel(){const o=L||{};L=null;close();G.release(S,o);G.goals(S);S.pend.sort((a,b)=>(a.t==='rev'?0:1)-(b.t==='rev'?0:1));store();paint();next()},
 mk(){const d=S.dev,y=G.yf(S);open(`<h2>Divulgar ${esc(d.name)}</h2>${d.ent?'':'<button class="b on op" data-a="darent">Dar uma entrevista<small>De graça. Suas respostas viram manchete, e promessas são cobradas.</small></button>'}<p class="mut">A expectativa aumenta as vendas do lançamento, mas cai um pouco a cada semana.</p>${MK.filter(m=>y>=m.a&&y<m.z).map(m=>`<button class="b q op" data-a="mkb" data-x="${m.id}" ${d.mk.includes(m.id)||S.cash<m.c?'disabled':''}>${m.n}<small>${d.mk.includes(m.id)?'Já feito':`${fm(m.c)}, +${m.h} de expectativa`}</small></button>`).join('')}<button class="b" data-a="x">Fechar</button>`)},
 mkb(x){const m=MK.find(m=>m.id===x);S.cash-=m.c;S.dev.spent+=m.c;S.dev.hype+=m.h;S.dev.mk.push(x);sfx('coin');upd();A.mk()},
 hire(x){const p=S.cands[x];S.cands[x]=null;G.contrata(S,p);S.cash-=p.pay;S.staff.push(p);G.unlock(S);G.news(S,`${p.n} entrou na equipe.`);G.goals(S);sfx('coin');store();paint();next()},
 fire(x,b){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tem certeza?';return}const p=S.staff.splice(x,1)[0];if(S.dir===p.id)S.dir=null;for(const q of S.staff)if((q.m?.am[p.id]||0)>35)G.lembra(S,q,`Você dispensou ${p.n}`,-12);G.news(S,`${p.n} saiu da equipe.`);close();store();paint()},
 move(){if(!G.sedeOk(S))return;S.office++;S.cash-=OF[S.office].c;S.gas=100;G.news(S,`Mudança: agora o estúdio ocupa ${['','uma sala em cima da padaria','um andar inteiro no centro','um prédio com o nome na fachada','um campus com jardim e cúpula de vidro','uma estação em órbita, com a Terra na janela'][S.office]}.`);G.goals(S);sfx('award');store();paint();next()},
 res(x){const[t,k]=x.split(':'),c=t==='t'?G.custoTe(S,TE.find(e=>e.id===k)):TH[k].c;if(S.rp<c)return;S.rp-=c;(t==='t'?S.techs:S.themes).push(k);sfx('idea');store();paint()},
 ler(x){const r=G.ler(S,x);if(!r)return;G.goals(S);sfx('idea');store();paint();toast(r.novo?`Tema novo: ${TH[r.b.t].n.toLowerCase()}.`:`${TH[r.b.t].n}: a equipe já sabe com quais gêneros combina.`);flush()},
 ...MAIS,...CHE,game(x){gameDlg(x)},hit(x){hitDlg(+x)},dec(x){dec=+x;panel.scrollTop=0;paint()},ports(x){portDlg(x)},portgo(x){const i=x.indexOf('|'),g=find(x.slice(i+1));G.port(S,g,x.slice(0,i));close();tab='studio';if(!spd)spd=1;store();paint()},
 whyrev(x){S.pend.shift();G.goals(S);store();gameDlg(x)},
 buy(x,b){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Confirmar compra';return}G.buy(S,x);G.goals(S);sfx('award');store();paint();next()},
 raid(x){const t=G.raid(S,x);if(t)toast(t);G.goals(S);sfx('coin');store();paint();next()},
 ev(x){const p=S.pend.shift(),cs=/^(es_|ex_|desiste|vd_)/.test(p.id),a=cs&&foto_(p),h=cs&&txt(EV[p.id].t,p),r=G.choose(S,p.id,+x,p);close();if(cs){const l=mudou(p,a);if(r||l.length)S.pend.unshift({t:'conta',h,d:r||'Feito. O tempo vai dizer.',l,pid:p.pid,look:p.look||p.vid&&G.peV(S.vi,p.vid)?.look||(/^vd_/.test(p.id)&&S.vi?euL():undefined)})}else if(r)toast(r);store();paint();next()},
 ok(){const p=S.pend.shift();close();store();paint();next()},
 wipe(){onde='estudio';mira=null;keep();close();S=null;remote=null;wr(KEY,null);canSync=!!ref;parts=[];bugsV=[];bulbs=[];tq=[];ir('titulo')}};
let tcapa=0;const again2=()=>{studioName=$('nm')?.value||studioName;const y=panel.scrollTop;paint();panel.scrollTop=y};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;audio();if(AC?.state==='suspended')AC.resume();if(!['begin','rel'].includes(b.dataset.a))sfx('tap');A[b.dataset.a]?.(b.dataset.x,b)});
document.addEventListener('input',e=>{if(e.target.id==='gn'&&W){W.name=e.target.value;clearTimeout(tcapa);tcapa=setTimeout(prevCapa,250)}if(e.target.id==='pr'&&L){L.r=+e.target.value;precoUpd()}if(e.target.id==='cn'&&C)C.name=e.target.value;if(e.target.id==='nm')studioName=e.target.value;if(e.target.id==='lema'&&B)B.l=e.target.value});
/* ---------- teclado ---------- */
let comMouse=false;const setas=new Set(),RUMO={arrowleft:[1,0],a:[1,0],arrowright:[-1,0],d:[-1,0],arrowup:[0,1],w:[0,1],arrowdown:[0,-1],s:[0,-1]};
document.addEventListener('pointerdown',()=>comMouse=true,true);
const abaAo=d=>{const c=onde==='cidade',v=onde==='vida',l=(c?NAVC:v?NAVV:NAV).map(n=>n[0]),i=(l.indexOf(c?tabC:v?tabVi:tab)+d+l.length)%l.length;c?A.tabc(l[i]):v?A.tabv(l[i]):A.tab(l[i])};
document.addEventListener('keydown',e=>{const k=e.key.toLowerCase(),el=e.target.closest?e.target:document.body;if(e.key==='Tab')comMouse=false;if(e.key==='Enter'&&el.id==='nm')A.psegue();
 // o navegador fecharia à força, no segundo Esc, uma janela que pede uma escolha
 if(k==='escape'){e.preventDefault();if(e.repeat)return;if(dlg.open){if(!locked)A.x()}else if(T||fora||mira)window.voltar();else if(S)menu();return}
 if(e.ctrlKey||e.altKey||e.metaKey||!S||T||dlg.open||el.closest('input,textarea,select'))return;
 if(k===' '){if(el.closest('button,[role=button]')&&!comMouse)return;e.preventDefault();if(!e.repeat){spd=spd?0:1;upd()}return}
 if(naCid()){if(RUMO[k]){e.preventDefault();if(!setas.size)requestAnimationFrame(andaMapa);setas.add(k);return}if(k==='+'||k==='='){zoomV(1.18);return}if(k==='-'){zoomV(1/1.18);return}}
 if(e.repeat)return;if(k==='1'||k==='2'||k==='3'){spd=k==='1'?1:2;upd()}else if(k==='q')abaAo(-1);else if(k==='e')abaAo(1);else if(k==='c'&&S.cid)A.onde(onde==='cidade'?'estudio':'cidade');else if(k==='v'&&S.vi)A.onde(onde==='vida'?'estudio':'vida');else if(k==='?'||k==='h')A.teclas()});
document.addEventListener('keyup',e=>setas.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>setas.clear());
let andaT=0;const andaMapa=n=>{if(!setas.size||!naCid()||dlg.open){setas.clear();andaT=0;return}const dt=andaT?Math.min(60,n-andaT):16;andaT=n;let x=0,y=0;for(const k of setas){x+=RUMO[k][0];y+=RUMO[k][1]}const p=dt*.62*(cc.width/Math.max(1,cc.clientWidth)),u=x*p/U_,v=y*p*2/U_;cam.x-=(u+v)/2;cam.y-=(v-u)/2;limC();pedeV();requestAnimationFrame(andaMapa)};
const teclasDlg=()=>open(`<h2>Atalhos do teclado</h2><div>${[['Espaço','Pausar e continuar'],['1 e 3','Tempo normal e rápido'],['Q e E','Aba anterior e próxima'],['V','Ir para a sua vida ou voltar ao trabalho'],['C','Ir para a cidade ou voltar ao estúdio'],['Setas ou W A S D','Andar pelo mapa da cidade'],['+ e −, ou a roda do mouse','Aproximar e afastar o mapa'],['Esc','Fechar, cancelar ou abrir o menu'],['F11','Tela cheia'],['H','Ver esta lista']].map(([k,d])=>`<div class="why row"><b>${k}</b><span style="text-align:right">${d}</span></div>`).join('')}</div><button class="b" data-a="x">Fechar</button>`);

/* ---------- tempo: uma semana leva 2,2 s no 1x e 0,77 s no 3x ---------- */
setInterval(()=>{if(document.hidden)return;draw();if(!S||T||S.over||!spd||dlg.open){if(S&&!T&&!dlg.open)next();return}acc+=110;if(acc<(spd===1?2200:770))return;acc=0;
 const key=()=>[S.sales.length,!!S.job,!!S.build,!!S.port,!!S.wish,!!S.prom,S.dev?.ready,S.done.length,S.ano?.ok.length,S.genres.length,S.cons.length,G.conNeed(S).length,S.log[0]?.[1]].join(),k0=key(),cn=S.cands,ev=G.tick(S);if(!still)for(const[i,k]of ev){const d=cabeca(i);if(d&&parts.length<60)parts.push({x:d[0]-5+Math.random()*10,y:d[1]-1-Math.random()*5,n:k,l:26})}
 era();if(onde==='estudio'&&((tab==='studio'||tab==='market')&&k0!==key()||tab==='team'&&cn!==S.cands))paint();else if(onde!=='estudio'&&S.week%4===0&&!mira&&!panel.contains(document.activeElement?.closest?.('input'))&&!dedoP){const y=panel.scrollTop,x=[...panel.querySelectorAll('.cats')].map(e=>e.scrollLeft);paint();panel.scrollTop=y;panel.querySelectorAll('.cats').forEach((e,i)=>e.scrollLeft=x[i]||0)}else upd();if(S.week%4===0)store();next()},110);
// não redesenha o painel enquanto o dedo está nele
let dedoP=0;panel.addEventListener('pointerdown',()=>dedoP=1);for(const k of['pointerup','pointercancel'])document.addEventListener(k,()=>setTimeout(()=>dedoP=0,350));
const pausa=()=>{store();AC?.suspend?.()},volta=()=>{if(O.mus||O.som)AC?.resume?.();musT=0};
document.addEventListener('visibilitychange',()=>document.hidden?pausa():volta());
/* ganchos que o app Android chama */
window.pausar=pausa;window.voltarAoJogo=volta;window.receberArquivo=t=>importar(t);
window.voltar=()=>{if(dlg.open){if(!locked)A.x();return true}if(T==='criar'||T==='marca'){A.pvolta();return true}if(T)return false;if(fora){A.fora();return true}if(S&&onde==='vida'){if(tabVi!=='hoje')A.tabv('hoje');else A.onde('estudio');return true}if(S&&onde==='cidade'){if(mira)A.cbx();else if(tabC!=='cidade')A.tabc('cidade');else A.onde('estudio');return true}if(S&&tab!=='studio'){A.tab('studio');return true}if(S){A.titulo();return true}return false};
const boot=d=>{O={...O,...(rd(OKEY)||{})};M=rd(MKEY);try{S=G.up(d?.S||rd(KEY)||null)}catch(e){S=null}if(d?.tab)tab=d.tab;if(d?.onde&&(d.onde==='vida'?S?.vi:S?.cid))onde=d.onde;if(d?.tabVi)tabVi=d.tabVi;if(d?.tabC)tabC=d.tabC;if(d?.seg)seg={...seg,...d.seg};if(d?.spd!==undefined)spd=d.spd;if(d?.nm)studioName=d.nm;if(d&&'T'in d){T=d.T;B=d.B||null;pc=d.pc||0;pv=d.pv||0;fora=!!d.fora}if(!B&&(T==='criar'||T==='marca'))T='titulo';if(!S&&!T)T='titulo';skin();if(S&&S.flags.era===undefined)era(1);paint();if(S&&d?.W){W=d.W;wiz()}else next();if(window.claude?.use)cloud()};
window.claude?.hot?.snapshot(()=>({onde,tabVi,tabC,S,W,tab,seg,spd,nm:studioName,T,B,pc,pv,fora}));
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data??{});
