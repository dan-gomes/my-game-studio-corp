// cada chave do painel faz o que diz, sozinha, e desliga sem deixar rastro
const fs=require('fs');const{G}=require('./sim3.js');const V=JSON.parse(fs.readFileSync('teste/vida.json')),F=JSON.parse(fs.readFileSync('teste/forma.json')),C=JSON.parse(fs.readFileSync('teste/v3.json'));let bom=0;const ok=(n,c,x='')=>{if(c)bom++;else{console.log('ERRO',n,x);process.exitCode=1}};
const cp=S=>{const s=G.up(JSON.parse(JSON.stringify(S)));s.pend=s.pend.filter(p=>p.t!=='vnova');if(!s.vi)G.criaVida(s,{a:35,f:2});return s},so=(S,...k)=>{S.cheat=1;S.chv=Object.fromEntries(G.CHK.map(q=>[q,k.includes(q)?1:0]));G.trapaca(S);return S},anda=(S,n)=>{for(let i=0;i<n;i++){G.tick(S);S.pend=S.pend.filter(p=>p.t==='forma'?(G.autoForma(S),0):p.t==='vfim'?(G.herda(S),0):0)}return S};
const jogo=(S,k)=>{S.dev=S.job=S.port=S.build=null;const w=G.melhores(S,1)[0];w.name='Teste';G.start(S,w);return S};
let S=so(cp(V.b),'p_cx');const c0=V.b.cash;ok('caixa',S.cash>=5e9);anda(S,40);ok('caixa segue',S.cash>=5e9);ok('salário não explode',S.vi.po<1e9,S.vi.po);so(S);ok('caixa volta',S.cash===c0,S.cash+' '+c0);
S=so(cp(V.b),'p_rp');ok('ideias',S.rp>=9999);so(S);ok('ideias voltam',S.rp===V.b.rp);
S=so(cp(V.b),'p_cart');ok('carteira',S.vi.c===5e9);anda(S,12);so(S);ok('carteira volta',Math.abs(S.vi.c-V.b.vi.c)<1,S.vi.c);
{const a=cp(V.b),b=cp(V.b);so(a);so(b,'p_fa');a.fans=b.fans=1000;b.chg.fa=1000;for(const x of[a,b]){G.tick(x);x.fans+=0}ok('fãs',b.fans>=a.fans,a.fans+' '+b.fans)}
S=jogo(so(cp(V.b),'p_bug','p_cx'),1);let mb=0;for(let i=0;i<6;i++){G.tick(S);S.pend=[];mb=Math.max(mb,S.dev?.bugs||0)}ok('bugs',mb===0,mb);
S=jogo(so(cp(V.b),'p_cx','p_rap'),1);const w0=S.dev.wk;G.tick(S);ok('dobro',S.dev.wk-w0===2,S.dev.wk);
for(let k=0;k<25;k++){S=jogo(so(cp(V.b),'p_cx','p_nota'),1);for(let i=0;i<120&&!S.dev.ready;i++){G.tick(S);S.pend=[]}G.release(S,{r:1,mod:'cheio',ed:0});ok('nota',S.games[0].score>=9.5,S.games[0].score)}
S=so(cp(V.b),'p_gas');S.gas=10;anda(S,1);ok('gás',S.gas===100);S=so(cp(V.b),'p_fel');anda(S,3);ok('feliz',S.staff.filter(p=>p.m).every(p=>G.animo(p)>80));
{const s=so(cp(V.b),'p_win');let v=0;s.pend=[];for(let i=0;i<8;i++){v+=G.festival(s,0).po===1;v+=G.feira(s,0).po===1}ok('vencer',v===16,v)}
S=so(cp(C.c),'p_win');ok('disputa',[1,2,3,4,5,6].every(()=>G.joga_(S,'feira',1).po===1));
S=so(cp(F.c),'p_hs');ok('horas da revista',S.revs.every(r=>r.hs>=20));S=so(cp(F.c),'p_con');{const a=S.esc.tu[0].al[0];for(let i=0;i<12;i++){ok('conversa '+i,!!G.agirAl(S,a.id,'conversar'));G.trapaca(S)}}S=so(cp(F.c),'p_gen');anda(S,4);ok('gênios',S.esc.tu[0].al.every(a=>a.no>=90));
S=so(cp(V.b),'p_hora');{const p=S.vi.pa.find(p=>p.v&&p.k!=='pet');for(let i=0;i<14;i++){ok('hora '+i,!!G.fazPa(S,p.id,'conversa'));G.trapaca(S)}}
S=so(cp(V.b),'p_bar');anda(S,8);ok('barras',Object.values(S.vi.b).every(v=>v===100));S=so(cp(V.c),'p_idade');{const a=G.idadeV(S);anda(S,48*30);ok('idade',G.idadeV(S)===a&&S.vi.ger===V.c.vi.ger,a+' '+G.idadeV(S))}
S=so(cp(V.b),'p_fami','p_idade');{const p=S.vi.pa.filter(p=>p.v&&p.k!=='pet'&&G.idV(S,p)>=30),a=p.map(q=>G.idV(S,q)),cr=S.vi.pa.find(p=>p.k==='filho'),ac=cr&&G.idV(S,cr);anda(S,48*20);ok('família',p.every((q,i)=>q.v&&G.idV(S,q)===a[i]));ok('criança cresce',!cr||G.idV(S,cr)>ac||ac>=30)}
S=so(cp(V.a),'p_amor','p_hora','p_cart');S.vi.pa=S.vi.pa.filter(p=>!['amor','conj'].includes(p.k));{G.conhece(S);G.namora(S,2);const p=G.parV(S.vi);ok('amor',!!p);G.trapaca(S);ok('ama',p.re===100)}
S=so(cp(C.c),'p_insp');S.cid.i=0;anda(S,1);ok('inspiração',S.cid.i>=100);S=so(cp(C.c),'p_fe');anda(S,5);ok('felicidade',S.cid.fe===100);{const s=so(cp(C.c)),a=G.custoB(s,'cafe');so(s,'p_obra');ok('obra',a>0&&G.custoB(s,'cafe')===0)}
for(const k of['temas','gens','tecs','talento','nivel'])ok('já '+k,typeof G.mudaJa(so(cp(V.b)),k,0)==='string');{const s=jogo(so(cp(V.b),'p_cx'));G.mudaJa(s,'pronto',0);ok('pronto',s.dev.ready&&s.dev.fa[2]&&s.dev.fa[3])}{const s=so(cp(V.b));G.mudaJa(s,'idade',25);ok('mudar idade',G.idadeV(s)===25);G.mudaJa(s,'hu',12);ok('mudar humor',s.vi.b.hu===12);G.mudaJa(s,'cash',1e6);ok('mudar caixa',s.cash===V.b.cash+1e6)}
{const s=so(cp(V.b),'p_cx','p_rp','p_cart');G.mudaJa(s,'cash',1e6);G.mudaJa(s,'rp',50);G.mudaJa(s,'cart',7e3);so(s);ok('o que somou com o sem fim ligado fica',s.cash===V.b.cash+1e6&&s.rp===V.b.rp+50&&Math.abs(s.vi.c-V.b.vi.c-7e3)<1)}
// respostas: cada chave só responde à sua área
const ex={a_jogo:{t:'fase'},a_lanc:{t:'aw'},a_comp:{t:'copa'},a_neg:{t:'ev',id:'og_dir'},a_eq:{t:'ev',id:'aumento'},a_msg:{t:'msg'},a_ent:{t:'ent'},a_rev:{t:'ev',id:'rv_furo'},a_esc:{t:'ev',id:'es_cola'},a_form:{t:'forma'},a_vida:{t:'ev',id:'vd_natal'},a_fam:{t:'vluto'},a_cid:{t:'disputa'},a_cidg:{t:'eraC'}};
for(const k in ex)for(const q in ex){const s=so({pend:[]},k);ok(k+' com '+q,G.autoOk(s,ex[q])===(k===q))}for(const id in G.EV)ok('área de '+id,G.CHK.includes('a_'+G.areaP({t:'ev',id})));ok('toda resposta tem exemplo',G.CHK.filter(k=>k[0]==='a').every(k=>k==='a_col'||ex[k]));
for(const[a,l]of[[0,0],[1,1],[2,2]]){const s={cheat:1,auto:a,pend:[]};G.chv(s);ok('migra '+a,a===0?!G.chk(s,'a_eq')&&G.chk(s,'d_comb'):a===1?G.chk(s,'a_eq')&&!G.chk(s,'a_form'):G.chk(s,'a_form'))}ok('desligado não faz nada',!G.CHK.some(k=>G.chk({cheat:0,chv:Object.fromEntries(G.CHK.map(k=>[k,1]))},k)));
// tudo ligado por 60 anos
S=cp(C.c);S.cheat=1;G.aplicaCh(S,2);{let n=0;for(let i=0;i<48*60;i++){G.tick(S);let g=0;while(S.pend.length&&g++<60){const p=S.pend[0];if(G.autoOk(S,p)){if(G.autoResp(S,2)){n++;continue}}if(p.t==='forma')G.autoForma(S);S.pend.shift()}if(!Number.isFinite(S.cash+S.fans+S.rp+S.vi.c+S.cid.fe))throw Error('número quebrado')}ok('60 anos sem limites',!S.over&&G.idadeV(S)<60&&n>200,n);console.log('sem limites: fãs',S.fans,'respondidas',n,'idade',G.idadeV(S),'ano',G.year(S))}
console.log(bom,'verificações certas');
