const $=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const {PAI,CAR,FAC,CRI,low,gn,hk,HY,CR,CH,MD,FM,lvOf,K,KN,GE,GK,TH,PL,SZ,TE,OF,MK,GO,EV,RV,rv,MODE,busy,fm,fn}=G,VERSAO='5.3.1';
// o idioma vem escolhido de arranque.js. Em inglês, o artigo acerta com a palavra que caiu depois dele
const IDI=window.IDI||'pt',VOG=/(^|[\s>(“])(a|(?<=^|>|[.!?:] |“)A) (?=(?:<[a-z][^>]*>)*(?!uni[a-mo-z]|us[ae]|eu|on[ce]|ut[ie]|ura)[aeiou])/gi,AN=h=>IDI==='en'&&h?String(h).replace(/(^|[\s>(“])a (?=(?:the|an?) )/g,'$1').replace(VOG,'$1$2n '):h;
// no computador, com mouse, os textos falam em clicar
const PC=matchMedia('(hover:hover) and (pointer:fine)').matches,TQ=PC?'Clique':'Toque',tqm=PC?'clique':'toque';
const KEY='estudio-garagem-1',MKEY='estudio-garagem-legado',OKEY='estudio-garagem-opcoes',still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ico=(h,c='')=>`<svg class="ic ${c}" viewBox="0 0 8 8" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">${h.match(/../g).map((b,y)=>[...parseInt(b,16).toString(2).padStart(8,'0')].map((v,x)=>v>0?`<path d="M${x} ${y}h1v1h-1z"/>`:'').join('')).join('')}</svg>`;
const IC={g:'ff818d8db1f9ff00',j:'003c7edbffe7c300',h:'7effffff7e302000',s:'0e0a080838787830'},NAV=[['studio','Estúdio','183c7eff7e666666'],['team','Equipe','183c3c187effff66'],['lab','Pesquisa','3c7e7e7e3c183c18'],['games','Jogos','7e7e42427e7e5a5a'],['market','Mercado','03031b1bdbdbdbdb'],['grupo','Grupo','3c24ffffe7ffff00']];
let S=null,W=null,C=null,L=null,alb='esp',T='titulo',B=null,pc=0,pv=0,fora=false,deJogo=false,M=null,tab='studio',seg={games:'meus',market:'paradas',lab:'tec',team:'gente',grupo:'visao'},spd=1,acc=0,locked=false,parts=[],ref=null,refM=null,remote=null,canSync=false,writing=false,studioName='',mode='classico',useM=true;
let O={som:1,mus:1,era:'auto',vista:'cima'};
const dlg=$('dlg'),panel=$('panel');
const eraOf=y=>y<1992?0:y<1998?1:y<2006?2:y<2014?3:y<2030?4:y<2048?5:6;

/* ---------- salvar: no app, em um arquivo do aparelho; na página, no navegador e na conta ---------- */
const NAT=window.Nativo||null;
/* quem escuta a página inteira para de escutar quando o jogo recomeça em outro idioma */
const ouve=(e,t,f,o)=>e.addEventListener(t,MGSC.vivo(f),o);
const rd=k=>{try{return JSON.parse((NAT?NAT.ler(k):localStorage.getItem(k))||'null')}catch(e){return null}};
const wr=(k,v)=>{try{const s=v===null?'':JSON.stringify(v);NAT?NAT.gravar(k,s):v===null?localStorage.removeItem(k):localStorage.setItem(k,s)}catch(e){}};
const store=()=>{if(!S)return;G.trapaca(S);S.at=Date.now();S.idi=IDI;wr(KEY,S);push()};
async function push(){if(!ref||!canSync||writing||!S)return;writing=true;try{await ref.set(await encolhe(S))}catch(e){}setTimeout(()=>writing=false,8000)}
/* na conta, a partida vai compactada: uma história longa passa do tamanho que cabe em um registro */
const encolhe=async s=>{const j=JSON.stringify(s);try{const z=new Response(new Blob([new TextEncoder().encode(j)]).stream().pipeThrough(new CompressionStream('gzip')));return{z:b64(new Uint8Array(await z.arrayBuffer())),id:s.id,at:s.at||0,week:s.week,studio:s.studio,v:s.v}}catch(e){return JSON.parse(j)}},estica=async d=>{if(!d?.z)return d;const t=await new Response(new Blob([u8(d.z)]).stream().pipeThrough(new DecompressionStream('gzip'))).text();return JSON.parse(t)};
function keep(){if(!S||!S.games.length)return;M=G.legacy(M,S);wr(MKEY,M);if(refM)refM.set(JSON.parse(JSON.stringify(M))).catch(()=>{})}
async function cloud(){try{const[d,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!d||!u)return;const id=await u.id();if(!id||!MGSC.viva())return;const c='data/users/'+id;
 const m=await d.doc(c+'/legado').get();if(!MGSC.viva())return;if(!(m.metadata?.fromCache&&!m.exists)){refM=d.doc(c+'/legado');if(m.exists&&!M){M=JSON.parse(JSON.stringify(m.data()));wr(MKEY,M);if(!S)paint()}}
 ref=d.doc(c+'/save');const s=await ref.get();if(s.metadata?.fromCache&&!s.exists)return;remote=s.exists?await estica(JSON.parse(JSON.stringify(s.data()))):null;if(!MGSC.viva())return;
 // aparelho sem partida nem escolha: vale o idioma da partida que está na conta
 if(remote&&!S&&!O.li&&T==='titulo'&&(remote.idi||'pt')!==IDI)return MGSC.idioma(remote.idi||'pt');
 if(!remote){canSync=true;return}
 if(!S){paint();return}
 if(remote.id===S.id){if((remote.at||0)>(S.at||0)+5000&&remote.week>S.week&&!dlg.open){S=G.up(remote);era(1);paint()}canSync=true;return}
 S.pend.push({t:'conflict'})}catch(e){}}
/* código para levar o estúdio de um aparelho para outro */
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function pack(){const t=JSON.stringify({s:S,m:M}),u=new TextEncoder().encode(t);try{const z=new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('gzip')));return'MGZ1:'+b64(new Uint8Array(await z.arrayBuffer()))}catch(e){return'MGS1:'+b64(u)}}
async function unpack(x){x=x.replace(/\s+/g,'');let u=u8(x.slice(5));if(x.startsWith('MGZ1:'))u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());else if(!x.startsWith('MGS1:'))throw 0;const o=JSON.parse(new TextDecoder().decode(u));if(!o.s||!Array.isArray(o.s.staff)||!Array.isArray(o.s.games)||typeof o.s.week!=='number')throw 0;return o}
