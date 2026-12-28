/* ============================================================
   O MOTOR DE HISTÓRIAS
   Cada mundo tem gente com vontade, segredo e laço. Uma história é um
   fio entre você e alguém: quatro medidas, um passado e nenhuma linha
   final escrita. O fio escolhe a próxima cena pelo estado em que está,
   e termina conforme o que aconteceu nele.
   ============================================================ */
const LUM={teatro:'palco',rodov:'estrada',mudanca:'porta',chuva:'rua',sombras:'noite'},OBM={xicara:'cafe',foto:'retrato',caneca:'cafe',papel:'carta',flor:'flores',balao:'fogos',caderno:'livro',moeda:'dinheiro',estrela:'cafe',disquete:'cartucho',tela:'tv',copo:'copos',concha:'nota',pao:'pao',telefone:'celular',lista:'carta',panela:'panela',tinta:'tinta',cano:'lanterna',drone:'robo',giz:'giz',cortina:'nota',teatro:'palco'};
const lerCena=(txt,tp)=>{const o={};for(const b of txt.split(/\n(?=@)/)){const l=b.trim().split('\n').map(x=>x.trim()).filter(Boolean);if(!l.length||l[0][0]!=='@')continue;const h=l[0].slice(1).split('|').map(x=>x.trim()),[lu,ac,ob,ex]=h[4].split(';'),c={id:h[0],ar:h[1],cd:h[2].split(/\s+/),w:+h[3],sc:{lu:LUM[lu]||lu,ac,ob:OBM[ob]||ob||'',ex:ex==='amor'?'amor':ex||''},t:[],d:[],o:[],F:''};if(tp)c.tp=tp;
 for(const x of l.slice(1)){const r=x.slice(2).trim();if(x[0]==='T')c.t=r.split(' // ');else if(x[0]==='D')c.d=r.split(' // ');else if(x[0]==='F')c.F=r;else if(x[0]==='>'||x[0]==='?'){const f=r.split('|').map(q=>q.trim()),m=f[0].match(/^\[([^\]]+)\]\s*(.*)$/),p={g:m?m[1]:'',n:m?m[2]:f[0],s:f[1]||''},E=t=>{const[a,b]=t.split(' ~');return[a.trim(),b?.trim()||'']},ef=t=>t.split(/\s+/).filter(Boolean);
   if(x[0]==='>'){if(f.length!==4)throw Error('cena torta: '+c.id+': '+r);p.e=ef(f[2]);[p.r,p.ec]=E(f[3])}else{if(f.length!==7)throw Error('cena torta: '+c.id+': '+r);p.q=+f[2];p.e=ef(f[3]);[p.r,p.ec]=E(f[4]);p.e2=ef(f[5]);p.r2=E(f[6])[0]}c.o.push(p)}else throw Error('linha estranha: '+c.id+': '+x)}
 if(o[c.id])throw Error('cena repetida: '+c.id);if(!c.t.length||!c.d.length||c.o.length<2)throw Error('cena incompleta: '+c.id);o[c.id]=c}return o};
const CENAS=lerCena(CENA_T+CENA_T2+CENA_T3+CENA_T4),SINAIS=lerCena(SINAL_T,'s'),FINAIS=lerCena(FIM_T,'f'),TODASC={...CENAS,...SINAIS,...FINAIS};
const AMF={a:'amor',f:'vida',e:'eq',c:'cid'},NAF={a:'Amor',f:'Amizade',e:'Estúdio',c:'Cidade'};

/* ---------- gente ---------- */
const pG=(S,i)=>i===null||i===undefined?null:S.mu.g.find(g=>g.i===i)||null,botG=(S,g)=>!g?.bi?null:(S.vi&&S.vi.pa.find(p=>p.id===g.bi))||deQuem(S,g.bi),nomeG=(S,g)=>botG(S,g)?.n||g.n,idG=(S,g)=>(g.mo||year(S))-g.na,vivaG=(S,g)=>!!g&&!g.mo&&(botG(S,g)?.v??1)!==0;
const lacosG=(S,g)=>{const o=g.la.map(([b,k])=>[b,k,1]);for(const x of S.mu.g)if(x!==g)for(const[b,k]of x.la)if(b===g.i&&!o.some(z=>z[0]===x.i))o.push([x.i,k,0]);const n=nomeG(S,g);return o.filter(([b])=>{const x=pG(S,b);return x&&nomeG(S,x)!==n})};
/* que lugar a pessoa ocupa na sua vida */
const papelG=(S,g)=>{const b=botG(S,g);if(!b)return'';if(S.vi?.pa.includes(b))return['conj','amor','paq'].includes(b.k)?'a':'f';return S.staff.includes(b)?'e':S.cid?.mo.includes(b)?'c':''};
const NUA=['','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze'],anosT=n=>n<1?'alguns meses':n===1?'um ano':`${NUA[n]||n} anos`;
const cap1=t=>t?t[0].toUpperCase()+t.slice(1):t;
/* uma vontade nova: do lugar, da região ou da vida dela */
function vontadeG(S,g,r=R){const w=mundo(S),m=S.mu,C=w.cs[g.c]||w.cs[0],ow=g.ow||[],o=[];
 w.lu.forEach((l,i)=>{if(!m.z[i]&&l.pe.indexOf(g.c)<3)for(let u=0;u<3;u++)if(!ow.includes('L'+i))o.push([{k:'L',z:i,u},(l.pe[0]===g.c?1.5:.8)*(.5+(REG[C.b]?.c[u===0&&LUG[l.k].u[0][2]==='t'?0:LUG[l.k].u[u][2]==='a'?1:LUG[l.k].u[u][2]==='g'?2:0]||.4))])});
 const la=lacosG(S,g).map(x=>x[0]);for(const k in VON){if(ow.includes(k))continue;const x={k};if(VON[k][1]){if(!la.length)continue;x.b=la[Math.floor(r()*la.length)]}let c;do c=Math.floor(r()*w.cs.length);while(c===g.c&&w.cs.length>1);x.x=c;o.push([x,.52*(g.w?.k===k?0:1)])}
 let z=r()*o.reduce((a,x)=>a+x[1],0);for(const x of o){z-=x[1];if(z<=0)return x[0]}return o[0]?.[0]||{k:'sossego',x:0}}
const laco_=(S,g,b,k)=>{const x=pG(S,b);if(g&&x&&b!==g.i&&x.n!==g.n&&!g.la.some(x=>x[0]===b))g.la.push([b,k])};
/* a gente que nasce com o mundo, sempre a mesma para a mesma palavra */
function povoaMu(S){const w=mundo(S),m=S.mu,h=(...a)=>w.r(700,...a),us=new Set();let i=0;
 for(const c of w.cs)for(let j=0;j<3;j++){const ge=h(1,i)<.5?'f':'m',L=ge==='f'?NFE:NMA;let n,k=0;do n=L[Math.floor(h(2,i,k)*L.length)];while(us.has(n)&&++k<40);us.add(n);const t=[TRV[Math.floor(h(4,i)*TRV.length)]];let q=0;do t[1]=TRV[Math.floor(h(5,i,q)*TRV.length)];while((t[1]===t[0]||NAOJ.some(([a,b])=>t.includes(a)&&t.includes(b)))&&++q<30);
  m.g.push({i,n,u:SOBRE[Math.floor(h(3,i)*SOBRE.length)],ge,na:1986-Math.round(18+h(6,i)*(j?28:46)),t,c:c.k,la:[],a0:0});i++}
 m.n=i;for(const g of m.g){const p=m.g.filter(x=>x!==g).map(x=>[w.DD[g.c][x.c]*.04+h(8,g.i,x.i)*2.2,x]).sort((a,b)=>a[0]-b[0]);laco_(S,g,p[0][1].i,Math.floor(h(9,g.i)*LAC.length));if(h(10,g.i)<.5)laco_(S,g,p[2][1].i,Math.floor(h(11,g.i)*LAC.length))}
 let s=0;for(const g of m.g){let z=0;g.w=vontadeG(S,g,()=>h(20,g.i,z++));const la=lacosG(S,g).map(x=>x[0]);g.a0=g.na+Math.min(16+Math.floor(h(12,g.i)*9),1985-g.na);if(h(13,g.i)<.72){g.s=Math.floor(h(14,g.i)*SEG.length);g.q=la[Math.floor(h(15,g.i)*la.length)]??m.g[0].i}s++}}
/* qualquer pessoa da sua vida também é gente do mundo */
function ligaG(S,p,ar){if(!S.mu||!p)return null;const m=S.mu,ja=p.mg!==undefined&&pG(S,p.mg);if(ja)return ja;const w=mundo(S),ge=p.ge||(NFE.includes(String(p.n).split(' ')[0])?'f':'m'),na=p.na||(p.nw!==undefined?year(S)-idV(S,p):year(S)-30),pt=w.lu.length?w.cs.map(c=>[w.DD[m.ci][c.k]+R()*50,c.k]).sort((a,b)=>a[0]-b[0]):[[0,0]];
 const g={i:m.n++,n:p.n,u:p.u||'',ge,na,t:(p.m?.t||p.t||['calma']).filter(t=>REA[t]).slice(0,2),c:R()<.36?m.ci:pt[Math.floor(R()*Math.min(4,pt.length))][1],la:[],a0:Math.min(year(S)-1,na+16+Math.floor(R()*9)),bi:p.id};if(!g.t.length)g.t=['calma'];if(g.a0<1950)g.a0=1950;
 // metade dos laços é com alguém que você já conhece, de outra parte da sua vida
 const circ=m.g.filter(x=>x.bi&&x.i!==g.i&&vivaG(S,x)&&papelG(S,x)&&papelG(S,x)!==ar),per=m.g.filter(x=>!x.bi&&!x.mo&&!circ.includes(x)).map(x=>[w.DD[g.c][x.c]*.05+R()*3,x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);m.g.push(g);p.mg=g.i;
 for(let k=0;k<2+(R()<.5?1:0);k++){const b=circ.length&&R()<.55?pick(circ):per[k]||per[0]||circ[0];if(b)laco_(S,g,b.i,Math.floor(R()*LAC.length))}
 g.w=vontadeG(S,g);if(R()<.62){const l=lacosG(S,g);g.s=Math.floor(R()*SEG.length);g.q=l.length?pick(l)[0]:undefined;if(g.q===undefined)delete g.s}podaG(S);return g}
/* esquece quem não tem mais nenhum fio com você */
function podaG(S){const m=S.mu;if(m.g.length<96)return;const us=new Set(m.f.flatMap(f=>[f.A,f.B]).concat(m.ec.map(e=>e.A)));for(const g of m.g)if(botG(S,g)){us.add(g.i);for(const[b]of g.la)us.add(b);us.add(g.q)}m.g=m.g.filter((g,i)=>us.has(g.i)||!g.mo&&!g.bi||i>70)}
const lookG=(S,g)=>botG(S,g)?.look||lookN(g.n+g.u,g.ge,idG(S,g));
/* alguém do mundo entra na sua vida de verdade */
function chegaG(S,g,k,re=48){const p=gentV(S,k,{n:g.n,u:g.u,ge:g.ge,a:Math.max(18,idG(S,g)),t:g.t.slice(0,2),re,look:lookN(g.n+g.u,g.ge,idG(S,g))});p.mg=g.i;g.bi=p.id;return p}
/* gente do mundo, livre e perto, para romance, equipe e vizinhança */
function livresG(S,f){const m=S.mu;if(!m)return[];const w=mundo(S);return m.g.filter(g=>!g.bi&&!g.mo&&!m.f.some(x=>x.A===g.i)&&f(g)).map(g=>[w.DD[m.ci][g.c]*.05+R()*3.2,g]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
function candG(S,a,d,ge){if(!S.mu||R()>.55)return null;const l=livresG(S,g=>{const x=idG(S,g);return x>=18&&Math.abs(x-a)<=d+3&&(!ge||g.ge===ge)});return l[0]||null}
function staffG(S){if(!S.mu||R()>.62)return null;const g=livresG(S,g=>{const a=idG(S,g);return a>=18&&a<58})[0];if(!g)return null;const p=person(S);p.n=g.n;p.u=g.u;p.look=lookN(g.n+g.u,g.ge,idG(S,g));mente(S,p,idG(S,g));p.m.t=g.t.slice();p.de=mundo(S).cs[g.c].n;p.mgc=g.i;return p}

/* ---------- o texto ---------- */
const juntaT=t=>t.replace(/(?<![\wÀ-ÿ])([Dd])e (o|a|os|as)(?![\wÀ-ÿ])/g,'$1$2').replace(/(?<![\wÀ-ÿ])([Ee])m (o|a|os|as)(?![\wÀ-ÿ])/g,(m,a,b)=>(a==='E'?'N':'n')+b).replace(/(?<![\wÀ-ÿ])([Pp])or (o|a|os|as)(?![\wÀ-ÿ])/g,'$1el$2').replace(/(?<![\wÀ-ÿ])a (o|os)(?![\wÀ-ÿ])/g,'a$1').replace(/(?<![\wÀ-ÿ])a a(?![\wÀ-ÿ])/g,'à');
const BQ_={m_usar:'{Q} nem desconfia.',c_obra:'{B} passa todo dia para olhar, e não diz nada.',z_leilao:'{B} também leu a notícia.',z_fogo:'{B} estava por perto, e não soube explicar por quê.',c_placa:'{B} já deu a opinião, sem ninguém pedir.'};
const FESM=t=>cap1(t);
function txG(S,x,s,n=0){if(!s||!s.includes('{'))return s||'';const w=mundo(S),A=x.A,B=x.B,g=A,Z=x.z===null||x.z===undefined?null:LUG[w.lu[x.z].k],cid=i=>w.cs[i]?.n||w.cs[0].n,rg=i=>{const b=w.cs[i]?.b;return REG[b]||REG[w.bs[0][0]]},W=A?.w||{},R_=A?rg(A.c):rg(S.mu.ci),Q=pG(S,A?.q),nm=(y,f)=>y?nomeG(S,y):f,use=u=>Z?Z.u[u??0][1]:'',lug=Z?Z.n:'';
 const v=k=>{if(k.includes('/')){const[o,a]=k.split(':')[0].split('/'),q=k.endsWith(':B')?B:A;return q?.ge==='f'?a:o}
  switch(k){case'A':return nm(A,'alguém');case'B':case'Bn':case'Bv':return nm(B,nm(Q,'alguém da família'));case'Q':case'Qn':return nm(Q,nm(B,'alguém'));case'C':return nm(x.C,'alguém');case'E':return x.E||'alguém';case'eco':return x.eco||'';case'anoE':return String(x.anoE||year(S));
  case'cA':case'cX2':return cid(A?A.c:S.mu.ci);case'cC':return cid(x.C?.c??0);case'cX':case'quer0':return cid(W.x!==undefined&&W.x!==A?.c?W.x:x.cb??(A?.c?0:1));case'cB2':return cid(x.cb??0);case'cZ':return cid(x.z===null||x.z===undefined?S.mu.ci:w.lu[x.z].pe[0]);
  case'cos':return R_.cos[(x.h||0)%3];case'cos2':return R_.cos[((x.h||0)+1)%3];case'com':return R_.com;case'comM':return cap1(R_.com);case'comC':return rg(x.C?.c??0).com;case'fes':return R_.fes;case'fesm':return FESM(R_.fes);case'bomT':return R_.bom[0];case'bomD':return R_.bom[1];case'mauT':return R_.mau[0];case'mauD':return R_.mau[1];
  case'est':return S.studio;case'par':return parV(S.vi)?.n||'alguém';case'par2':return parV(S.vi)?.n||(S.vi&&vivos(S.vi).find(p=>['mae','pai','irm','amigo'].includes(p.k)&&p.id!==A?.bi&&idV(S,p)>17)?.n)||'alguém da equipe';
  case'Z':case'Z1':case'Z2':return lug;case'nZ':return'em '+lug;case'dZ':return'de '+lug;case'vira':return use(W.k==='L'?W.u:x.u);case'viraB':return use(x.zb);case'viraN':return use(Z?Z.u.findIndex(u=>u[2]==='g'):0);
  case'quer':return W.k==='L'?`ficar com ${LUG[w.lu[W.z].k].n} e ${LUG[w.lu[W.z].k].u[W.u][0]}`:VON[W.k]?.[0]||'mudar de vida';case'quer1':return W.k==='L'?LUG[w.lu[W.z].k].n:VOK[W.k]?.[0]||'uma vida nova';case'quer1M':return cap1(txG(S,x,W.k==='L'?LUG[w.lu[W.z].k].n:VOK[W.k]?.[0]||'uma vida nova',n+1));case'feito':return W.k==='L'?`conseguiu ${LUG[w.lu[W.z].k].n}`:VOK[W.k]?.[1]||'mudou de vida';case'querB':return Z?`${Z.u[x.zb??0][0]}`:'exatamente o contrário';
  case'pq':return x.mo;case'pq2':return`Tudo isso ${x.mo}.`;case'ano0':return String(A?.a0||1980);case'anoF':return String(1986+Math.floor((x.w??S.week)/48));case'tempo':return anosT(Math.floor((S.week-(x.w??S.week))/48));case'tempo2':return['cinco semanas','um inverno','quatro meses','quarenta e um dias'][(x.h||0)%4];case'cenaF':return{bar:'noite no bar',cozinha:'almoço',parque:'domingo no parque',onibus:'ônibus'}[x.lg]||'primeiro dia';case'id':return String(A?idG(S,A):70);
  case'seg':return A?.s!==undefined?SEG[A.s].t:'guarda uma coisa que ainda não contou';case'seg3':case'Segm':return cap1(txG(S,x,A?.s!==undefined?SEG[A.s].t:'guarda uma coisa',n+1));case'pista':return A?.s!==undefined?SEG[A.s].p:'';case'pistam':{const t=A?.s!==undefined?SEG[A.s].p:'';return t?t[0].toLowerCase()+t.slice(1):''}
  case'pistam2':{const t=A?.s!==undefined?SEG[A.s].p:'';return t?`Você lembrou de uma coisa: ${t[0].toLowerCase()+t.slice(1)}.`:'Também não disse o motivo.'}case'laco':return LAC[x.lk??0][0];case'lacoC':return LAC[x.lc??0][0];case'reaN':return REA[x.tr||A?.t[0]||'calma'][0];case'reaS':return REA[x.tr||A?.t[0]||'calma'][1];case'reaD':return REA[x.tr||A?.t[0]||'calma'][2];
  case'Qreage':{const l=QRE[SEG[A?.s??0].k];return l[(x.h||0)%l.length]}case'Bq':case'Bq2':return x.id==='m_usar'||B?BQ_[x.id]||'':'';case'quase':return x.qs?'{A} contou, olhando para o chão: {seg}. {reaD}':['{A} abriu a boca, fechou, e falou do tempo.','{A} quase contou. Ficou para outro dia.','{A} disse “um dia eu te conto”, e parecia verdade.'][(x.h||0)%3];
  case'x':return x.x||'';case'c':return cid(x.c??0);case'c2':return cid(x.c2??0);case'n':return x.nn||''}return'{'+k+'}'};
 let t=s.replace(/\{([^{}]+)\}/g,(m,k,i)=>{const r=v(k),a=s.slice(0,i);return r&&(i===0||/[.!?…]”? $|^“$|[.!?] “$/.test(a))?cap1(r):r});if(n<4&&/\{[^{}]+\}/.test(t)&&t!==s)t=txG(S,x,t,n+1);return n?t:juntaT(t).replace(/ {2,}/g,' ').replace(/ ([.,!?])/g,'$1').replace(/([^.])\.\.(?!\.)/g,'$1.').trim()}

/* ---------- começar, seguir e terminar um fio ---------- */
const relG=(S,g)=>{const b=botG(S,g);return!b?0:b.re!==undefined?b.re-52:b.m?b.m.v*.5:0};
const inS=S=>S.mu?.f||[];
const NMAX={a:1,f:2,e:2,c:2};
/* o fio ainda vale? Quem mudou de papel leva a história junto */
function valeF(S,f){const A=pG(S,f.A);if(!A)return 0;if(!vivaG(S,A))return 0;if(f.B!==null&&!pG(S,f.B))f.B=null;const b=botG(S,A);if(f.nb&&!b)return f.a==='c';if(!b){return 0}const p=papelG(S,A);if(p){f.a=p==='e'&&S.sem?'f':p;if(p==='f'&&b.k==='pet')return 0;return 1}return 0}
function novoFio(S,ar,g0){const m=S.mu,v=S.vi,w=mundo(S),oc=new Set(m.f.map(f=>f.A)),da=g=>g&&!oc.has(g.i)&&S.week-(g.uf??-999)>70;let A=g0||null,nb=0;
 if(!A&&m.fi?.length){const k=m.fi.findIndex(([i,a])=>a===ar&&pG(S,i));if(k>=0){A=pG(S,m.fi.splice(k,1)[0][0]);if(A&&(oc.has(A.i)||!vivaG(S,A)))A=null;if(A&&ar==='f'&&!botG(S,A)){v.pa.push(chegaG(S,A,'amigo',52));diz(S,`${A.n} voltou para a sua vida`)}}}
 if(!A&&ar==='a'){const q=parV(v),l=q&&perto(v,q)?[q]:paqsV(v).filter(p=>p.re>24);const p=l.filter(p=>p.mg===undefined||da(pG(S,p.mg)))[0];if(p)A=ligaG(S,p,'a')}
 else if(!A&&ar==='f'){const l=deK(v,'amigo','irm','ex','sobr','mae','pai','filho').filter(p=>idV(S,p)>17&&perto(v,p)&&(p.k!=='ex'||p.re>32)&&(p.mg===undefined||da(pG(S,p.mg)))).map(p=>[p,p.k==='amigo'?3:p.k==='irm'?1.6:.8]),nv=livresG(S,g=>idG(S,g)>=18&&Math.abs(idG(S,g)-idadeV(S))<24&&da(g)).slice(0,3);if(nv.length&&deK(v,'amigo').length<7&&(!l.length||R()<.4)){A=nv[0];v.pa.push(chegaG(S,A,'amigo',46));diz(S,`${A.n}, de ${w.cs[A.c].n}, entrou na sua vida`)}else if(l.length){let z=R()*l.reduce((a,x)=>a+x[1],0),e=l[0];for(const x of l){z-=x[1];if(z<=0){e=x;break}}A=ligaG(S,e[0],'f')}}
 else if(!A&&ar==='e'){const l=S.staff.filter(p=>!p.me&&p.m&&(p.mg===undefined||da(pG(S,p.mg))));if(l.length)A=ligaG(S,pick(l),'e')}
 else if(!A&&ar==='c'){const l=S.cid.mo.filter(p=>p.m&&!S.staff.some(s=>s.id===p.id)&&(p.mg===undefined||da(pG(S,p.mg)))),nv=livresG(S,g=>idG(S,g)>=20&&da(g)).slice(0,4);if(nv.length&&(!l.length||R()<.5)){A=pick(nv);nb=1}else if(l.length)A=ligaG(S,pick(l),'c')}
 if(!A)return null;if(!A.w||A.w.k==='L'&&m.z[A.w.z]||VON[A.w.k]?.[1]&&!pG(S,A.w.b))A.w=vontadeG(S,A);
 // com quem isso esbarra: quem quer o mesmo lugar, ou quem tem laço. De preferência, alguém de outra parte da sua vida
 let B=null,lk=0;const la=lacosG(S,A).filter(([b])=>vivaG(S,pG(S,b)));if(VON[A.w.k]?.[1])B=pG(S,A.w.b);if(!B&&A.w.k==='L'){const r=m.g.filter(g=>g!==A&&vivaG(S,g)&&nomeG(S,g)!==nomeG(S,A)&&g.w?.k==='L'&&g.w.z===A.w.z)[0];if(r)B=r}if(!B&&la.length&&R()<.86){const c=la.filter(([b])=>{const q=papelG(S,pG(S,b));return q&&q!==ar});B=pG(S,(c.length&&R()<.72?pick(c):pick(la))[0])}
 if(B){const l=lacosG(S,A).find(x=>x[0]===B.i);if(l)lk=l[1];else{lk=Math.floor(R()*LAC.length);laco_(S,A,B.i,lk)}}
 let cb;do cb=Math.floor(R()*w.cs.length);while(cb===A.c&&w.cs.length>1);const z=A.w.k==='L'?A.w.z:null,ub=z!==null?(B?.w?.k==='L'&&B.w.z===z&&B.w.u!==A.w.u?B.w.u:(A.w.u+1+Math.floor(R()*2))%3):0,sg=A.s!==undefined;
 const f={i:++m.nf,a:ar,A:A.i,B:B?B.i:null,lk,z,zb:ub,cb,mo:juntaT(txG(S,{A,B},pick(MOT.filter(t=>B||!t.includes('{B}'))),1)),x:{c:Math.round(cl(44+relG(S,A)*.45+rnd(-6,6),16,72)),t:Math.round(rnd(8,26)),d:Math.round(rnd(4,18)),r:Math.round(sg?rnd(18,34):rnd(4,16))},ab:LAC[lk][1]*14,m:sg&&A.sab?{sab:1}:{},n:0,al:3+Math.floor(R()*4),w:S.week,nx:0,h:[],nb,...(A.vo?{vo:1}:{})};delete A.vo;m.f.push(f);return f}
/* condições de uma cena */
function cabeC(S,c,f,A,B){const x=f.x,y=year(S),W=A.w;return c.cd.every(q=>{const n=q[0]==='!',t=n?q.slice(1):q;let r;const k=t.match(/^(AB|[cdtrn])(>=|<=|<|>)(-?\d+)$/);
 if(k){const a=k[1]==='AB'?(B?f.ab:null):k[1]==='n'?f.n:x[k[1]],b=+k[3];r=a!==null&&(k[2]==='<'?a<b:k[2]==='>'?a>b:k[2]==='>='?a>=b:a<=b)}
 else if(t==='x')r=1;else if(t==='n0')r=f.n===0;else if(t==='B')r=!!B;else if(t==='Z')r=f.z!==null;else if(t==='S')r=A.s!==undefined;else if(t==='sab')r=!!f.m.sab;else if(t==='dist')r=A.c!==S.mu.ci;else if(t==='tie0')r=!!B&&LAC[f.lk][1]===0;else if(t==='par')r=!!(S.vi&&parV(S.vi)&&parV(S.vi).id!==A.bi);else if(t==='g')r=!!S.vi&&S.vi.c>cV(S,300);else if(t==='din'||t==='rev'||t==='prom'||t==='ladoA'||t==='ladoB')r=t==='din'?!!f.m.din:t==='rev'?!!f.m.rev:t==='prom'?!!f.m.prom:f.m.lado===t.slice(4);
 else if(t[0]==='y'){const[a,b]=t.slice(1).split('-');r=y>=+a&&(!b||y<=+b)}else if(t.startsWith('w:'))r=t.slice(2).split(',').includes(W.k);else if(t.startsWith('A:'))r=A.t.includes(t.slice(2));else if(t.startsWith('sk:'))r=A.s!==undefined&&SEG[A.s].k===t.slice(3);
 else if(t==='perda')r=1;else if(t==='novo')r=!A.bi;else if(t==='velho')r=!A.bi&&idG(S,A)>=71;else if(t==='volta')r=!!f.vo;else if(t==='livre'){const b=botG(S,A),v=S.vi;r=!!v&&abertoV(S,v)&&!!v.pf&&!parV(v)&&b?.k==='amigo'&&idV(S,b)>=18&&Math.abs(idV(S,b)-idadeV(S))<16&&(v.pf==='t'||v.pf===b.ge)}else throw Error('condição de cena: '+q);return n?!r:!!r})}
const ctxF=(S,f,c)=>{const A=pG(S,f.A),B=pG(S,f.B);return{A,B,z:f.z,zb:f.zb,cb:f.cb,lk:f.lk,mo:f.mo,w:f.w,lg:f.lg,h:f.i+f.n+(c?.id.length||0),tr:A.t[(f.i+f.n)%A.t.length],id:c?.id}};
const uniG=S=>S.vi?cV(S,88):0,uniC=(S,a)=>a==='c'&&S.cid?cM(S,.8):S.sem?uniG(S)*4:Math.max(monthly(S)*.3,500*escala(S));
/* transforma a cena em uma pergunta pronta, com todas as respostas já calculadas */
function montaC(S,f,c,x,ar,mais={}){const vu=S.mu.us,j=c.t.length>1?(vu[c.id]||0)+(f?.i||0):0,T=s=>txG(S,x,s),cu=l=>{let g=0,k=0;for(const t of l){const q=t.match(/^(g|cx)(-[\d.]+)$/);if(q)q[1]==='g'?g-=+q[2]:k-=+q[2]}return[Math.round(g*uniG(S)),Math.round(k*uniC(S,ar))]};
 x.qs=x.A&&x.A.s!==undefined&&!(f?.m.sab)&&R()<cl(.25+(f?.x.c||40)/170,.2,.8);
 const op=c.o.map(o=>{const E=l=>l.flatMap(t=>t==='sab?'?(x.qs?['sab']:[]):[t]),[g,k]=cu(o.q?o.e.concat(o.e2):o.e);return{g:o.g,n:T(o.n),s:T(o.s)+(g||k?`. Custa ${fm(g||k)}`:''),e:E(o.e),r:T(o.r),...(o.ec?{ec:T(o.ec)}:{}),...(o.q?{q:o.q,e2:E(o.e2),r2:T(o.r2)}:{}),...(g?{cg:g}:{}),...(k?{ck:k}:{})}}).map(o=>o.q?{...o,s:/\d+%/.test(o.s)?o.s:o.s}:o);
 vu[c.id]=(vu[c.id]||0)+1;return{t:'ev',id:'mu'+op.length,ce:c.id,am:AMF[ar],ar,fi:f?f.i:null,tt:T(c.t[j%c.t.length]),dd:T(c.d[(c.d.length===c.t.length?j:j>>1)%c.d.length]),op,cn:c.sc,pe:[x.C||x.A,x.B].filter(Boolean).map(g=>g.i),...(c.F?{F:T(c.F)}:{}),...(f?.ul?{de:f.ul}:{}),...mais}}
/* escolhe a próxima cena de um fio */
function passoF_(S,f){const m=S.mu,A=pG(S,f.A),B=pG(S,f.B),vis=S.vis||{};let c=null;const pesa=l=>{if(!l.length)return null;const z0=l.map(x=>[x,x.w*.3**(m.us[x.id]||0)*(vis[x.id]!==undefined?.3+viuEv(S,x.id)*.7:1)*(x.cd.some(q=>/^(w:|A:|sk:|y\d+-)/.test(q))?1.7:1)]);let z=R()*z0.reduce((a,x)=>a+x[1],0);for(const x of z0){z-=x[1];if(z<=0)return x[0]}return z0[0][0]};
 if(f.n>=f.al){let l=Object.values(FINAIS).filter(c=>c.ar.includes(f.a)&&cabeC(S,c,f,A,B)&&!(c.cd.includes('perda')&&f.a==='a'&&!['amor','conj','paq'].includes(botG(S,A)?.k)));const es=l.filter(c=>!c.cd.includes('x'));if(es.length&&R()<.9)l=es;c=pesa(l);if(c?.cd.includes('perda')&&!f.m.sg){const s=Object.values(SINAIS).filter(c=>c.ar===f.a&&!f.h.includes(c.id)&&(c.cd.includes('x')||cabeC(S,c,f,A,B)));if(s.length){c=pesa(s);f.al=f.n+1+(R()<.5?1:0)}}}
 if(!c&&f.vo&&!f.n)c=pesa(Object.values(CENAS).filter(c=>c.cd.includes('volta')));
 if(!c)c=pesa(Object.values(CENAS).filter(c=>c.ar.includes(f.a)&&!c.cd[0].startsWith('eco')&&!f.h.includes(c.id)&&cabeC(S,c,f,A,B)));
 if(!c)c=pesa(Object.values(FINAIS).filter(c=>c.ar===f.a&&c.cd.includes('x')));return montaC(S,f,c,ctxF(S,f,c),f.a)}
const ecoC=(S,ar,e)=>{const l=Object.values(CENAS).filter(c=>{const k=c.cd[0];return k.startsWith('eco')&&c.ar.includes(ar)&&(k==='eco'||k===(e.s>0?'eco+':'eco-'))&&(!c.cd.includes('Z')||e.z!==null&&e.z!==undefined)}).map(c=>[c,c.w*.25**(S.mu.us[c.id]||0)*(.4+viuEv(S,c.id)*.6)]);let z=R()*l.reduce((a,x)=>a+x[1],0);for(const x of l){z-=x[1];if(z<=0)return x[0]}return l[0][0]};
/* uma escolha antiga bate na porta, trazida por outra pessoa */
function ecoF(S,ar){const m=S.mu,i=m.ec.findIndex(e=>e.w<=S.week&&(e.vt?ar==='f':ar!=='a'||R()<.5));if(i<0)return null;const e=m.ec.splice(i,1)[0],A=pG(S,e.A);if(!A)return null;if(e.vt){if(!vivaG(S,A)||papelG(S,A)&&botG(S,A)?.k!=='ex')return null;A.vo=1;A.uf=-999;(m.fi=m.fi||[]).push([A.i,'f']);const f=novoFio(S,'f');return f?lancaF(S,f):null}
 let l=lacosG(S,A).map(x=>[pG(S,x[0]),x[1]]).filter(([g])=>vivaG(S,g)&&idG(S,g)>15&&!m.f.some(f=>f.A===g.i));{const b=l.filter(x=>LAC[x[1]][1]>0);if(e.s>0&&b.length)l=b;else if(e.s<0&&l.some(x=>LAC[x[1]][1]>=0))l=l.filter(x=>LAC[x[1]][1]>=0)}if(!l.length){const g=livresG(S,g=>g!==A&&g.n!==nomeG(S,A))[0];if(!g)return null;const k=Math.floor(R()*LAC.length);laco_(S,A,g.i,k);l=[[g,k]]}const[C,lc]=pick(l),c=ecoC(S,ar,e),x={A:C,C,lc,E:e.n,eco:e.e,anoE:e.y,z:e.z??null,h:S.week%7,id:c.id,mo:'',cb:0};return montaC(S,null,c,x,ar,{co:C.i,eA:e.A})}
const lancaF=(S,f)=>{if(!valeF(S,f)){fechaF(S,f);return null}const p=passoF_(S,f);if(p)f.lg=f.lg||p.cn.lu;return p};
/* a história parou sozinha, porque a vida mudou */
function fechaF(S,f,t){const m=S.mu,A=pG(S,f.A);m.f=m.f.filter(x=>x!==f);if(A)A.uf=S.week;if(f.n>1)livroG(S,f.a,t||`A história com ${A?nomeG(S,A):'alguém'} ficou pela metade.`,A?.i,0,'meio')}
const livroG=(S,a,t,i,n,k)=>{const l=S.mu.li;l.push([year(S),a,t,i??null,n,k]);if(l.length>70)l.splice(l.findIndex(x=>!x[4]),1)};
/* a porta de entrada: cada área chama no próprio ritmo. Devolve 1 quando uma cena entrou na fila */
function proxMu(S,ar){const m=S.mu,v=S.vi;if(!m||m.of||S.over||S.pend.some(p=>p.t==='ev'))return 0;if((ar==='a'||ar==='f')&&(!v||v.fim||v.pri||idadeV(S)<18||ar==='f'&&foraV_(v)))return 0;if(ar==='e'&&(S.sem||S.staff.length<2)||ar==='c'&&!S.cid)return 0;
 for(const f of m.f.slice())if(!valeF(S,f))fechaF(S,f);let p=null;if(R()<.75)p=ecoF(S,ar);if(!p){const l=m.f.filter(f=>f.a===ar),pr=l.filter(f=>f.nx<=S.week).sort((a,b)=>a.nx-b.nx),nv=l.length<NMAX[ar]&&(!l.length||R()<.24);let f=null;if(nv||!pr.length&&l.length<NMAX[ar])f=novoFio(S,ar);if(!f)f=pr[0];if(!f)return 0;p=lancaF(S,f)}
 if(!p)return 0;S.pend.push(p);m.nb=(m.nb||0)+1;return 1}

/* ---------- o que cada resposta faz ---------- */
const sentG=(S,g,x,t)=>{const b=g&&botG(S,g);if(!b||!x)return;if(b.re!==undefined&&S.vi?.pa.includes(b)){reV(b,x*.42);if(['amor','conj'].includes(b.k)){garP(S,b);upA(b,'cf',x*.28);upA(b,'px',x*.16)}}if(b.m)lembra(S,b,t||'Vocês conversaram de verdade',Math.round(x*.36))};
/* o que era de alguém agora existe no mapa */
function usaLug(S,z,u,g){const m=S.mu;if(z===null||z===undefined||m.z[z])return;m.z[z]={u,g:g?.i??null,y:year(S)};const w=mundo(S),l=w.lu[z];crG(S,cap1(LUG[l.k].n)+' '+LUG[l.k].u[u][1]+(g?`. Foi ideia de ${nomeG(S,g)}`:''),'lu',l.pe[0],1);for(const x of m.g)if(x!==g&&x.w?.k==='L'&&x.w.z===z&&!m.f.some(f=>f.A===x.i))x.w=vontadeG(S,x)}
const crG=(S,t,k,c,v)=>{const l=S.mu.cr;l.unshift([year(S),juntaT(t),k,c,v?1:0]);if(l.length>130)l.length=130};
function conseguiu(S,f,A){const W=A.w;if(!W)return;if(W.k==='L')usaLug(S,W.z,W.u,A);else crG(S,txG(S,{A,B:pG(S,f?.B),cb:f?.cb,mo:''},'{A} {feito}'),'ok',A.c,1);if(['partir','voltar'].includes(W.k)&&!botG(S,A))A.c=W.x;A.ok=(A.ok||0)+1;(A.ow=A.ow||[]).push(W.k==='L'?'L'+W.z:W.k);A.w=null}
const TPB={t:['lab','escola'],a:['teatro','biblio'],g:['loja','loja']};
const REAL={
 nam:(S,f,b)=>{if(b&&S.vi&&!parV(S.vi))comecaNam(S,b)},cas:(S,f,b)=>{if(b?.k==='amor'&&!b.nv)noivaV(S,b)},
 sepA:(S,f,b)=>{if(!b)return;if(['amor','conj'].includes(b.k))separa(S,b,1);else if(b.k==='paq')somePaq(S,b,`A história com ${b.n} acabou antes de começar`)},
 ir:(S,f,b,A)=>{S.mu.ci=A.c;if(!S.mu.vi.includes(A.c))S.mu.vi.push(A.c);if(S.vi){fzV(S.vi,'via');diz(S,`Foi morar um tempo em ${mundo(S).cs[A.c].n}, por causa de ${nomeG(S,A)}`,'m')}},
 some:(S,f,b,A)=>{if(b){if(S.vi?.pa.includes(b)){S.vi.pa=S.vi.pa.filter(p=>p!==b);diz(S,`${b.n} foi embora`)}else if(S.staff.includes(b))sai(S,b,`${b.n} deixou o estúdio.`);else if(S.cid?.mo.includes(b)){const c=S.cid;c.mo=c.mo.filter(q=>q!==b);for(const j of c.pj)j.eq=j.eq.filter(i=>i!==b.id);c.pj=c.pj.filter(j=>j.eq.length&&j.li!==b.id);cron(S,`${nomeC(b)} foi embora`)}}A.bi=null;A.c=A.w?.x??f.cb;A.so=S.week},
 saiE:(S,f,b)=>{if(b&&S.staff.includes(b)&&!b.me){lembra(S,b,'Saiu pela porta da frente',4);vaiPara(S,b)}},
 abreE:(S,f,b,A)=>{if(b&&S.staff.includes(b)&&!b.me){sai(S,b,`${b.n} abriu o próprio estúdio em ${mundo(S).cs[A.c].n}.`);novoEstudio(S,{dono:b})}},
 tal:(S,f,b)=>{if(b?.m)for(const k of K)b[k]=+cl(b[k]+.5,0,12).toFixed(2)},
 eq:(S,f,b,A)=>{if(!b||S.sem||S.staff.length>=OF[S.office].cap)return;const p=person(S);p.n=b.n;p.u=b.u;p.look=b.look;mente(S,p,Math.max(18,idV(S,b)));p.m.t=A.t.slice();p.id=b.id;p.mg=A.i;contrata(S,p);S.staff.push(p);news(S,`${b.n} entrou para o ${S.studio}.`)},
 mor:(S,f,b,A)=>{const c=S.cid;if(!c||b||c.mo.length>38)return;const p=gente(S,{a:idG(S,A),f:1.05,n:A.n});p.u=A.u;p.look=lookG(S,A);p.m.t=A.t.slice();p.mg=A.i;A.bi=p.id;p.ch=S.week;c.mo.push(p);c.pop+=3;cron(S,`${nomeC(p)} veio de ${mundo(S).cs[A.c].n} e ficou`,'vida');f.nb=0},
 morre:(S,f,b,A)=>{if(!b){A.mo=year(S);crG(S,`${A.n} ${A.u} partiu, aos ${idG(S,A)} anos`,'morre',A.c,1)}},
 casaAB:(S,f,b,A)=>{const B=pG(S,f.B),q=botG(S,B);A.ca=f.B;if(B)B.ca=A.i;if(b?.m&&q?.m){junto(b,q,40);b.m.par=q.id;q.m.par=b.id}if(B)crG(S,`${nomeG(S,A)} e ${nomeG(S,B)} se casaram`,'casa',A.c,1)},
 zB:(S,f)=>usaLug(S,f.z,f.zb,pG(S,f.B)),zN:(S,f)=>{if(f.z!==null)usaLug(S,f.z,Math.max(0,LUG[mundo(S).lu[f.z].k].u.findIndex(u=>u[2]==='g')),null)},
 pre:(S,f,b,A,p)=>{if(!S.cid||f.z===null)return;const w=mundo(S),L=LUG[w.lu[f.z].k],u=S.mu.z[f.z]?.u??f.zb??0,t=TPB[L.u[u][2]][S.cid.era?0:1],o=poe(S,t);if(o){o.n=cap1(L.n.replace(/^(o|a|os|as|the) /,''));cron(S,`${cap1(L.n)} agora faz parte da vida da cidade`,'marco')}},
 volt:(S,f,b,A)=>{S.mu.ec.push({w:S.week+Math.round(rnd(3,9)*48),y:year(S),A:A.i,vt:1})}};
/* tudo o que uma resposta move: o fio, você, quem está perto e o mundo */
function aplMu(S,f,l,p,o){const m=S.mu,v=S.vi,A=f&&pG(S,f.A),B=f&&pG(S,f.B),b=A&&botG(S,A),ar=p.ar,c=S.cid,tx=o.ec?'Você '+o.ec:'';let dc=0;
 for(const t of l){const q=t.match(/^([A-Za-z]+)([+-][\d.]+)$/),k=q?q[1]:t,x=q?+q[2]:0;
  if(q)switch(k){
   case'c':dc=x;if(f)f.x.c=cl(f.x.c+x*(x>0?cl(1.3-f.x.c/90,.3,1):1),0,100);break;case'd':case't':case'r':if(f)f.x[k]=cl(f.x[k]+x*rnd(.8,1.2),0,100);break;
   case'AB':if(f&&B){f.ab=cl(f.ab+x,-100,100);const y=botG(S,B);if(b?.m&&y?.m)junto(b,y,Math.round(x*.8))}break;
   case'B':if(B){sentG(S,B,x,p.tt);for(const g of m.f)if(g.A===B.i)g.x.c=cl(g.x.c+x*.6,0,100)}break;case'C':{const C=pG(S,p.co);if(C){C.de=(C.de||0)+x;sentG(S,C,x,p.tt)}break}
   case'g':if(v)v.c+=Math.round(x*uniG(S));break;case'cx':{const z=Math.round(x*uniC(S,ar));if(S.sem&&v)v.c+=z;else S.cash+=z;break}
   case'hu':case'ca':case'es':case'sa':if(v)bV(v,k,x);break;case'gas':S.gas=cl(S.gas+x,0,100);break;case'hype':if(S.dev)S.dev.hype=Math.max(0,S.dev.hype+x);break;case'rp':S.rp=Math.max(0,S.rp+x);break;case'fas':S.fans=Math.max(0,Math.round(S.fans*(1+x*.04)+x*30*sc(S)));break;
   case'fe':case'fa':case'te':case'cu':if(c)c[k]=+cl(c[k]+x*1.4,0,100).toFixed(1);break;case'pop':if(c)c.pop=Math.max(c.mo.length,Math.round(c.pop*(1+x*.012)+x*4));break;default:throw Error('efeito de cena: '+t)}
  else if(k==='sab'){if(f&&A&&!f.m.sab){f.m.sab=1;A.sab=1;m.ns=(m.ns||0)+1}}else if(k==='rev'){if(f&&A){f.m.rev=1;f.m.sab=1;A.sab=A.rv=1;const Q=pG(S,A.q);if(Q)crG(S,txG(S,{A,B,mo:''},'{Q} ficou sabendo: {A} {seg}'),'seg',A.c,1)}}
  else if(k==='prom'||k==='sg'||k==='din'){if(f)f.m[k]=1}else if(k==='ladoA'||k==='ladoB'){if(f)f.m.lado=k[4]}else if(k==='fio'){const C=pG(S,p.co??f?.B);if(C)(m.fi=m.fi||[]).push([C.i,S.cid&&p.ar==='c'?'c':'f'])}
  else if(k==='ok'){if(f&&A)conseguiu(S,f,A)}else if(REAL[k]){if(f&&A)REAL[k](S,f,b,A,p)}else if(k)throw Error('efeito de cena: '+t)}
 if(A&&dc)sentG(S,A,dc,tx||p.tt);return dc}
const AGORA_=new Set(['saiE','sepA','some']);
function resMu(S,p,i){const m=S.mu,o=p.op[i];if(!o||!m)return'';const f=p.fi?m.f.find(x=>x.i===p.fi):null,ok=!o.q||R()*100<o.q,l=ok?o.e:o.e2,r=ok?o.r:o.r2,ff=p.F!==undefined,A=f&&pG(S,f.A);p.ok_=ok;if(p.fi&&!f)return r;
 // primeiro as medidas, por último o que tira alguém de perto
 const dc=aplMu(S,f,l.slice().sort((a,b)=>(AGORA_.has(a)?1:0)-(AGORA_.has(b)?1:0)),p,ok?o:{});
 const ec=ok&&o.ec||(dc<=-8?txG(S,{A,mo:''},pick(['virou as costas para {A}','deixou {A} falando sem ninguém ouvir','não acreditou em {A}','pensou em você antes de pensar em {A}','fechou uma porta na cara de {A}','fez {A} se sentir pequen{o/a}'])):'');
 if(ec&&f&&A&&R()<(Math.abs(dc)>11?.5:.3)&&m.ec.length<14)m.ec.push({w:S.week+Math.round(rnd(2,9)*48),y:year(S),e:ec,n:nomeG(S,A),A:A.i,s:dc>=0?1:-1,z:f.z});
 if(f){f.n++;f.h.push(p.ce);if(!ff){const y=f.x;y.d=cl(y.d+rnd(2,11),0,100);y.c=cl(y.c-rnd(0,6.5),0,100);y.t=cl(y.t+rnd(-2,5),0,100);y.r=cl(y.r+rnd(-1,5),0,100)}f.nx=S.week+Math.round(rnd(10,26));f.ul=[S.week,p.tt,o.n];
  if(ff){const fica=['fa_seg','fa_lado','fe_seg'].includes(p.ce);if(p.F)livroG(S,f.a,p.F,A?.i,dc>4?1:dc<-4?-1:0,p.ce);
   if(fica&&f.n<13)f.al=f.n+2;else{m.f=m.f.filter(x=>x!==f);if(A){A.uf=S.week;if(A.w&&f.x.d<46){(A.ow=A.ow||[]).push(A.w.k==='L'?'L'+A.w.z:A.w.k);A.w=null}if(f.nb)delete A.bi}m.fe=(m.fe||0)+1;m.tf=m.tf||{};m.tf[p.ce]=(m.tf[p.ce]||0)+1}}}
 else if(p.eA!==undefined){m.eq=m.eq||[0,0];const mau=CENAS[p.ce].cd[0]==='eco-';m.eq[mau?1:0]++;if(p.F)livroG(S,p.ar,p.F,p.eA,mau?-1:1,'eco')}
 return r}
const trava=(S,p,i)=>{const o=p.op[i],v=S.vi,f=p.fi&&S.mu?.f.find(x=>x.i===p.fi),b=f&&botG(S,pG(S,f.A));if(o.g){if(o.g==='par'&&!(b?.k==='amor'&&!b.nv)||o.g==='paq'&&!(b?.k==='paq'&&!parV(v))||o.g==='est'&&(S.sem||S.staff.length>=OF[S.office].cap||S.staff.some(s=>s.id===b?.id)))return null}if(o.cg&&(!v||v.c<o.cg)||o.ck&&(S.sem?(v?.c||0)<o.ck:S.cash<o.ck))return'Falta dinheiro';return''};
for(const k of[2,3,4])EV['mu'+k]={x:1,mu:1,t:(S,p)=>p?.tt||'',d:(S,p)=>p?.dd||'',o:Array.from({length:k},(_,i)=>[(S,p)=>p?.op[i].n||'',(S,p)=>p?.op[i].s||'',(S,d,p)=>resMu(S,p,i),(S,p)=>p?trava(S,p,i):''])};

/* ---------- o mundo anda sem você ---------- */
function aconteceMu(S,q=1){const m=S.mu,w=mundo(S),l=m.g.filter(g=>!g.bi&&!g.mo&&!m.f.some(f=>f.A===g.i)&&idG(S,g)>15);if(!l.length)return;const g=pick(l),la=lacosG(S,g).map(x=>pG(S,x[0])).filter(x=>x&&!x.mo),B=la.length?pick(la):null,x={A:g,B,mo:'',c:g.c,cb:(g.c+1)%w.cs.length,h:S.week%5},T=(k,mais)=>{const L=CRON[k].filter(t=>B||!t.includes('{B}'));return txG(S,{...x,...mais},pick(L.length?L:CRON[k])).replace(/\.$/,'')},D=(k,v,mais)=>{crG(S,T(k,mais),k,g.c,v);return 1};if(!g.w)g.w=vontadeG(S,g);const a=idG(S,g),r=R();
 if(a>70&&R()<(a-68)*.03){D('morre',0);g.mo=year(S);return g}
 if(r<.4){const L=g.w.k==='L';if(L){if(m.z[g.w.z]){g.w=null;return}if((m.zl||0)>year(S))return;m.zl=year(S)+6+Math.floor(R()*7);const Z=LUG[w.lu[g.w.z].k];crG(S,T('lu',{z:g.w.z}),'lu',g.c);m.z[g.w.z]={u:g.w.u,g:g.i,y:year(S)}}else D('ok');(g.ow=g.ow||[]).push(L?'L'+g.w.z:g.w.k);if(['partir','voltar'].includes(g.w.k))g.c=g.w.x;g.w=null;return g}
 if(r<.56){D('nao');(g.ow=g.ow||[]).push(g.w.k==='L'?'L'+g.w.z:g.w.k);g.w=null}else if(r<.68&&g.s!==undefined&&!g.rv){D('seg');g.rv=1}else if(r<.8){let c;do c=Math.floor(R()*w.cs.length);while(c===g.c&&w.cs.length>1);D('muda',0,{c2:c});g.c=c}else if(B&&r<.9&&!g.ca&&!B.ca&&!B.bi&&idG(S,B)>19&&a>19){D('casa');g.ca=B.i;B.ca=g.i}else if(B)D('briga');return g}
function chegante(S){const m=S.mu,w=mundo(S),c=Math.floor(R()*w.cs.length),ge=pick(['f','m']),us=new Set(m.g.map(g=>g.n));let n,k=0;do n=pick(ge==='f'?NFE:NMA);while(us.has(n)&&++k<40);const t=[];while(t.length<2){const x=pick(TRV);if(!t.includes(x)&&!NAOJ.some(([a,b])=>x===a&&t.includes(b)||x===b&&t.includes(a)))t.push(x)}const a=Math.round(rnd(17,30)),g={i:m.n++,n,u:pick(SOBRE),ge,na:year(S)-a,t,c,la:[],a0:year(S)-Math.round(rnd(1,4))};m.g.push(g);const l=m.g.filter(x=>x!==g&&!x.mo).map(x=>[w.DD[c][x.c]*.05+R()*3-(x.bi?1:0),x]).sort((p,q)=>p[0]-q[0]);for(const[,x]of l.slice(0,2))laco_(S,g,x.i,Math.floor(R()*LAC.length));g.w=vontadeG(S,g);if(R()<.68&&l.length){g.s=Math.floor(R()*SEG.length);g.q=l[0][1].i}return g}
/* uma vez por ano: gente chega, parte, briga e consegue. O console novo entra pelo porto */
function anoMu(S,mudo){const m=S.mu;if(!m)return;const w=mundo(S),y=year(S),n0=m.cr.length;for(let i=0;i<2+(R()<.5?1:0);i++)aconteceMu(S);if(m.g.filter(g=>!g.bi&&!g.mo).length<w.cs.length*2.6&&R()<.8){const g=chegante(S);if(R()<.5)crG(S,txG(S,{A:g,mo:'',c:g.c,cb:0},pick(CRON.nasce)).replace(/\.$/,''),'nasce',g.c)}
 const no=Object.values(PL).filter(p=>!p.own&&Math.floor(p.a)===y&&p.n).sort((a,b)=>(b.u||0)-(a.u||0))[0],ve=w.atr>0&&Object.values(PL).filter(p=>!p.own&&Math.floor(p.a)===y-w.atr&&p.n).sort((a,b)=>(b.u||0)-(a.u||0))[0];if(no)crG(S,txG(S,{mo:'',x:no.n,c:w.porta},pick(CRON.porta)).replace(/\.$/,''),'porta',w.porta);if(ve&&R()<.6)crG(S,txG(S,{mo:'',x:ve.n,c:w.longe,nn:anosT(w.atr)},pick(CRON.longe)).replace(/\.$/,''),'longe',w.longe);
 // o que foi inaugurado um dia fecha, e volta a esperar por alguém
 m.z.forEach((z,i)=>{if(z&&y-z.y>16&&R()<.09&&!m.f.some(f=>f.z===i)){m.z[i]=null;const L=LUG[w.lu[i].k];crG(S,`${pick(['Fechou as portas','Apagaram as luzes','Ficou sem ninguém outra vez'])}: ${L.n}. Durou ${y-z.y} anos`,'fe',w.lu[i].pe[0])}});
 if(R()<.4){const q=pick(w.cs),Q=REG[q.b];if(Q){const k=R()<.55?'bom':'mau';crG(S,`${Q[k][0]}, em ${q.n}`,k,q.k)}}
 // o que acontece com uma pessoa chega em quem tem laço com ela
 for(const f of m.f)if(R()<.2)f.x.t=cl(f.x.t+rnd(2,8),0,100);if(!mudo&&m.cr.length&&R()<.7){const t=m.cr.find(x=>x[0]===y&&!x[4]&&x[2]!=='longe');if(t)news(S,t[1]+'.')}podaG(S)}
/* o mundo nasce: uma palavra, e o que ficou da partida anterior */
function nasceMundo(S,txt,o={}){const t=String(txt||'').trim()||sementeN();S.mu={v:1,s:t,eco:o.eco||null,ci:0,vi:[],g:[],n:0,z:[],f:[],nf:0,ec:[],li:[],cr:[],us:{},fi:[]};const w=mundo(S);S.mu.ci=w.casa;S.mu.vi=[w.casa];S.mu.z=w.lu.map(()=>null);povoaMu(S);if(o.vis&&Object.keys(o.vis).length)S.vis={...o.vis};if(o.nr)S.nr=o.nr;
 if(o.velho){const wk=S.week,y1=year(S)-1;for(let y=1987;y<=y1;y++){S.week=(y-1986)*48+4;anoMu(S,1)}S.week=wk}return S.mu}
const SEM1=['cacto','trovão','marmelada','bússola','capivara','maré','vagalume','tamanduá','garoa','pandeiro','cometa','moringa','lampião','jangada','caleidoscópio','rapadura','aurora','neblina','girassol','relâmpago','farofa','ipê','saracura','maresia','carambola','redemoinho','cuíca','lagartixa','sereno','fagulha'],SEM2=['azul','de papel','em chamas','no quintal','sem dono','de março','ao contrário','de vidro','distante','que canta','de bolso','às três da manhã','de cobre','sem mapa','de ontem','em silêncio','de açúcar','do avesso','em órbita','que ri','de fevereiro','sem pressa'];
const sementeN=()=>pick(SEM1)+' '+pick(SEM2)+(R()<.35?' '+Math.floor(2+R()*97):'');

/* ---------- andar pelo mapa ---------- */
const custoAnda=(S,k)=>{const m=S.mu,w=mundo(S);if(chk(S,'p_vmu'))return{c:0,h:0};const d=w.DD[m.ci][k];return{c:Math.round(cV(S,40+d*4.4)/5)*5,h:m.vi.includes(k)?1:d>60?2:1}},podeAnda=(S,k)=>{const v=S.vi;if(!v||v.pri||idadeV(S)<16||k===S.mu.ci)return'';const o=custoAnda(S,k);return v.ho<o.h?`Precisa de ${o.h} ${o.h>1?'horas livres':'hora livre'}`:v.c<o.c?'Falta dinheiro':'ok'};
function andaMu(S,k){if(podeAnda(S,k)!=='ok')return null;const m=S.mu,v=S.vi,w=mundo(S),o=custoAnda(S,k),novo=!m.vi.includes(k),C=w.cs[k],R_=REG[C.b]||REG[w.bs[0][0]];v.ho-=o.h;v.c-=o.c;m.ci=k;bV(v,'hu',novo?9:4);fzV(v,'via');if(novo){m.vi.push(k);S.rp+=5;bV(v,'ca',2);diz(S,`Conheceu ${C.n}, ${artN(R_.a)} ${R_.n}`,m.vi.length===w.cs.length?'m':'')}
 const g=m.g.filter(g=>g.c===k&&!g.mo&&!g.bi&&idG(S,g)>=18)[0];let ac='';if(novo&&g&&g.s!==undefined&&!g.sab&&R()<.45){ac=txG(S,{A:g,mo:'',cb:0},`Você conheceu {A}. {pista}. Guardou isso.`);g.vt=1}else if(g){g.vt=1;ac=txG(S,{A:g,B:pG(S,lacosG(S,g)[0]?.[0]),mo:'',cb:0},'Você conheceu {A}, que quer {quer}.')}if(g&&R()<.5)(m.fi=m.fi||[]).push([g.i,'f']);
 return{n:C.n,novo,t:`${novo?R_.d:pick(['Está igual, com uma placa nova.','Reconheceram você na padaria.','A rua principal mudou de lado.'])} Por lá, ${R_.cos[S.week%3]}.${ac?' '+ac:''}`,g:g?.i}}
/* o que se sabe de cada um */
const sabeG=(S,g)=>!!(g.sab||g.rv||chk(S,'d_seg')),conheceG=(S,g)=>!!(botG(S,g)||g.vt||g.sab||S.mu.f.some(f=>f.A===g.i||f.B===g.i)||S.mu.vi.includes(g.c));

/* ---------- como terminou ---------- */
function destinoMu(S){const m=S.mu;if(!m)return null;const v=S.vi,w=mundo(S),l=m.li,b=l.filter(x=>x[4]>0).length,r=l.filter(x=>x[4]<0).length,eq=m.eq||[0,0],per=v?vivos(v).filter(p=>p.k!=='pet'&&p.re>58).length:0,q=v&&parV(v),an=q?(S.week-(q.ds||S.week))/48:0,fim=k=>Object.entries(m.tf||{}).filter(([x])=>k.test(x)).reduce((a,x)=>a+x[1],0),z=m.z.filter(x=>x&&x.g!==null).length;
 const n={mesa:Math.min(2.7,per*.22+b*.05),placa:(S.troph.length>9?1.1:0)+(S.fans>3e5?.9:0)+(per<4?1.2:-.6),ficou:an>18?1.7+an*.02:-1,favor:Math.min(3.2,eq[0]*.24+b*.05),conta:Math.min(3,Math.max(0,eq[1]-eq[0]*.75)*.55+r*.16),segredo:Math.min(3.2,(m.ns||0)*.24)-m.g.filter(g=>g.rv).length*.05,estrada:m.vi.length>=w.cs.length?3.6:m.vi.length*.3,partida:Math.min(3,fim(/^(fa_vai|fa_fim|ff_sumiu|ff_sozinho|fe_vai|fe_abre|fc_leva)$/)*.3),dois:fim(/^(ff_dois|fa_lado|fc_racha|fc_outro)$/)*.75,sonho:fim(/^(fa_sim|ff_feito|fe_feito|fc_abriu)$/)*.26+z*.1,quieto:1.5+(l.length<5?1:0),meio:l.filter(x=>x[5]==='meio').length*.5};
 return Object.entries(n).map(([k,x])=>[k,x+R()*.7]).sort((a,b)=>b[1]-a[1])[0][0]}
/* o epílogo sai do que foi vivido: as frases do livro, o mapa como ficou e quem sobrou para contar */
function epilogo(S){const m=S.mu;if(!m||m.li.length<2)return null;const k=destinoMu(S),D=DESTI.find(d=>d[0]===k),l=m.li.filter(x=>x[5]!=='meio'&&!(m.ej||[]).includes(x[2])),pt=x=>(x[5]==='eco'?1:2)+Math.abs(x[4])*1.4+R()*2,es=l.slice().sort((a,b)=>pt(b)-pt(a)).slice(0,5).sort((a,b)=>a[0]-b[0]),w=mundo(S),lu=m.z.map((z,i)=>z&&[z,i]).filter(Boolean).sort((a,b)=>b[0].y-a[0].y).slice(0,2).map(([z,i])=>`${cap1(LUG[w.lu[i].k].n)} ${LUG[w.lu[i].k].u[z.u][1]}${z.g!==null&&pG(S,z.g)?`, por causa de ${nomeG(S,pG(S,z.g))}`:''}.`),sg=m.g.filter(g=>g.sab&&!g.rv&&g.s!==undefined).slice(-1)[0];
 return{k,ti:D[1],a:D[2],l:es.map(x=>[x[0],x[2]]),m:lu,s:sg?txG(S,{A:sg,mo:'',cb:0},'Um segredo foi com você: {A} {seg}.'):'',z:D[3]}}
/* a geração seguinte começa outros fios, no mesmo mundo */
function viraMu(S){const m=S.mu;if(!m)return;m.ej=[...(m.ej||[]),...m.li.map(x=>x[2])].slice(-80);m.li=[];m.tf={};m.eq=[0,0];m.ns=0;m.f=m.f.filter(f=>f.a==='e'||f.a==='c')}
/* o que esta partida deixa para a próxima */
const ecoDe=S=>{const b=S.games.slice().sort((a,b)=>b.score-a.score)[0];return b?{est:S.studio,jogo:b.name,ano:1986+Math.floor(S.week/48)}:null};
const juntaVis=(a,S)=>{const o={...(a||{})};for(const k in S.vs||{})o[k]=S.nr||0;return o},viuEv=(S,k)=>{const n=S.vis?.[k];if(n===undefined)return 1;const d=(S.nr||1)-n;return d<2?.07:d<3?.2:d<4?.45:d<6?.75:1};
/* sorteia dando preferência ao que você ainda não viu em outra partida */
const pickVis=(S,l,f=x=>x)=>{if(!S.vis||l.length<2)return pick(l);const w=l.map(x=>viuEv(S,f(x)));let z=R()*w.reduce((a,b)=>a+b,0);for(let i=0;i<l.length;i++){z-=w[i];if(z<=0)return l[i]}return l[0]};
/* quem veio do mapa e ficou na sua vida leva o que tinha antes: vontade, laço e segredo */
const casaG=(S,p)=>{if(!S.mu||p.mg!==undefined)return;const g=p.mgc!==undefined&&pG(S,p.mgc);delete p.mgc;if(g&&!g.bi&&!g.mo){p.mg=g.i;g.bi=p.id}};
/* os acontecimentos que se repetem na rotina também mudam de rosto */
const VARI={
 proposta:[[p=>`${p.n} não dormiu esta noite`,p=>`Chegou com olheiras e uma ideia: ${low(p.genre)}, com ${TH[p.theme].n.toLowerCase()}. Já tem o final. Falta todo o resto. O motivo: ${p.pq}.`],[p=>`Tem um desenho novo no quadro`,p=>`Ninguém assinou, mas a letra é de ${p.n}. É um jogo de ${low(p.genre)} com ${TH[p.theme].n.toLowerCase()}, e a equipe está rindo no lugar certo. O motivo: ${p.pq}.`],[p=>`${p.n} fez um protótipo no almoço`,p=>`Durou o tempo de um sanduíche e já dá para jogar. Gênero: ${low(p.genre)}. Tema: ${TH[p.theme].n.toLowerCase()}. O motivo: ${p.pq}.`],[p=>`“Você tem um minuto?”`,p=>`Era ${p.n}, e foram quarenta. O jogo é de ${low(p.genre)}, com ${TH[p.theme].n.toLowerCase()}, e tem um truque na segunda fase. O motivo: ${p.pq}.`],[p=>`${p.n} perdeu o ônibus de propósito`,p=>`Queria falar com você sem ninguém por perto. A ideia é ${low(p.genre)} com ${TH[p.theme].n.toLowerCase()}, e a voz tremeu um pouco. O motivo: ${p.pq}.`]],
 aumento:[[p=>`${p.n} fez as contas em voz alta`,p=>`Aluguel, comida, dentista. No fim, sobrou um silêncio do tamanho de um salário. O motivo: ${p.pq}.`],[p=>`${p.n} deixou um papel na sua mesa`,p=>`Um número só, sublinhado duas vezes. Embaixo: “podemos conversar?”. O motivo: ${p.pq}.`],[p=>`${p.n} pediu uma reunião de verdade`,p=>`Marcou hora, trouxe água e uma lista do que fez no ano. A lista é boa. O motivo: ${p.pq}.`],[p=>`O sapato de ${p.n} abriu a boca`,p=>`Fez uma piada sobre isso, e ninguém riu direito. Depois ficou para falar de salário. O motivo: ${p.pq}.`]],
 clone:[[p=>'Um primo muito parecido',p=>`${p.clone} chegou às lojas pela ${rv(p.who).n}. Quem jogou ${p.name} acha os segredos sem procurar.`],[p=>'“Não vi nenhuma semelhança”',p=>`Foi o que a ${rv(p.who).n} disse sobre ${p.clone}. A segunda fase tem até o erro da sua.`],[p=>`${p.name} ganhou um irmão gêmeo`,p=>`Chama ${p.clone}, é da ${rv(p.who).n} e custa um pouco menos.`]],
 assedio:[[p=>`${p.staff} recebeu um telefonema longo`,p=>`Era da ${rv(p.who).n}. Falaram de dinheiro, de futuro e de uma máquina de café italiana.`],[p=>`Um cartão da ${rv(p.who).n} na mesa de ${p.staff}`,p=>`No verso, um salário escrito à mão e a frase “sem pressa”. Tem pressa.`],[p=>`${p.staff} veio de roupa nova`,p=>`Tinha uma entrevista na ${rv(p.who).n}, na hora do almoço. Contou para você antes de responder.`]],
 pirata:[[p=>'Acharam uma cópia do seu jogo na feira',p=>'A capa veio de cabeça para baixo e o nome tem uma letra a mais. Vende bem.'],[p=>'O dono da banca ofereceu o seu próprio jogo',p=>'Metade do preço, com garantia de sete dias. Ele não reconheceu você.'],[p=>'O seu jogo está em um pacote com outros noventa e nove',p=>'“Cem em um”, diz a etiqueta. O seu é o primeiro da lista, pelo menos.']],
 racha:[[p=>`Uma linha de fita no chão, entre ${p.n} e ${p.o}`,p=>'Apareceu na segunda-feira. A impressora ficou bem no meio.'],[p=>`${p.n} e ${p.o} chegam em horários diferentes agora`,p=>'O elevador agradece. O jogo, nem tanto.'],[p=>`${p.o} pediu para trocar de mesa`,p=>`O motivo senta ao lado e se chama ${p.n}. A versão de ${p.n} é igual, ao contrário.`]],
 ensinar:[[p=>`${p.n} explicou uma coisa difícil para o rapaz da entrega`,p=>'Ele entendeu. Os dois ficaram surpresos. Agora essa pessoa quer dar aula de verdade.'],[p=>`${p.n} esqueceu a hora ensinando`,p=>'Era para ser uma dúvida rápida. Encheram três quadros. “E se eu fizesse isso toda semana?”']],
 abrir:[[p=>`${p.n} alugou uma sala`,p=>'Doze metros quadrados, uma janela e um contrato assinado com caneta emprestada daqui.'],[p=>`${p.n} quer errar com o próprio nome na porta`,p=>'Agradeceu por tudo antes de dar a notícia. Foi assim que você soube qual era a notícia.']],
 despede:[[p=>`${p.n} limpou a mesa`,p=>'Ninguém limpa a mesa daquele jeito em uma quarta-feira.'],[p=>`${p.n} pediu para falar com você em pé`,p=>'Gente que vai ficar costuma sentar.']],
 coluna:[[p=>`${p.n} escreveu uma crítica no guardanapo`,p=>'Era sobre o almoço, e era ótima. Agora quer um espaço na sua revista.']]};
const hsV=(S,k,p)=>{let h=7;for(const c of k+(S.mu?.s||'')+[p.pid,p.n,p.theme,p.genre,p.staff,p.clone,p.who,p.name,p.o,p.pq].join())h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return(h^h>>>13)>>>0};
for(const k in VARI){const e=EV[k],l=VARI[k],a=[e.t,e.d],v=(S,p)=>p?hsV(S,k,p)%(l.length+1):l.length;e.t=(S,p)=>{const i=v(S,p);return i<l.length?l[i][0](p):tx_(a[0],S,p)};e.d=(S,p)=>{const i=v(S,p);return i<l.length?l[i][1](p):tx_(a[1],S,p)}}
