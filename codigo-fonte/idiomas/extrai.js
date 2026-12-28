/* acha os textos do jogo dentro do código. Cada unidade é uma frase, com o lugar exato onde ela está.
   linha: textos em formato próprio (cenas, cartas), uma unidade por linha. nó: textos soltos no código. */
const ac=require('./acorn.js'),fs=require('fs'),path=require('path');const SRC=path.join(__dirname,'../src/');
const DADOS=/^(hist_[a-i]|fios_txt\d?|correio_txt|rua_txt)$/;
/* onde estão os textos de cada linha de dados: devolve [início, fim] */
function campos(l,arq){
 const sep=(i0,q)=>{const o=[];let p=i0,k=0;const f=[];while(p<=l.length){let e=l.indexOf('|',p);if(e<0)e=l.length;f.push([p,e]);p=e+1}for(const n of q)if(f[n])o.push(f[n]);return o.map(([a,b])=>{while(l[a]===' ')a++;while(b>a&&l[b-1]===' ')b--;return[a,b]}).filter(([a,b])=>b>a)};
 if(/^[TDFC] /.test(l))return[[2,l.length]];
 if(/^> /.test(l)){if(arq==='rua_txt')return sep(2,[0,2]);const r=sep(2,[0,1,3]);if(r[0]){const m=l.slice(...r[0]).match(/^\[[^\]]*\]\s*/);if(m)r[0][0]+=m[0].length}return r}
 if(/^\? /.test(l)){const r=sep(2,[0,1,4,6]);if(r[0]){const m=l.slice(...r[0]).match(/^\[[^\]]*\]\s*/);if(m)r[0][0]+=m[0].length}return r}
 if(/^# /.test(l)&&arq==='rua_txt')return sep(2,[4,5]);
 if(/^~ /.test(l)&&arq==='rua_txt')return sep(2,[1]);
 return[]}
/* linhas de dados misturadas com código: só os pedaços que alguém lê */
function camposX(l,arq){const o=[];const cp=(re,g=1)=>{for(const m of l.matchAll(re)){const a=m.index+m[0].indexOf(m[g]);if(m[g].trim())o.push([a,a+m[g].length])}return o};
 if(arq==='futuro'&&/^\d{4}-\d\d\|/.test(l)){if(+l.slice(0,4)<2027)return[];const p=l.split('|');return[[8,8+p[1].length]]}
 if(arq==='acervo'||arq==='futuro'){if(/^\*?[A-ZÀ-Ú]/.test(l))return null;if(/^[a-z]+\+[a-z]+=/.test(l))return cp(/=(.+)$/g);if(/^[a-z]+:[a-z]+=/.test(l))return cp(/=([^~=]+?)(?=~|,[a-z]+=|$)/g);if(/^[a-z0-9]+\|/.test(l)){let p=0;for(const f of l.split('|')){if(/[a-zà-ú]/.test(f)&&/[A-ZÀ-Ú]/.test(f))o.push([p,p+f.length]);p+=f.length+1}return o}}
 if(arq==='mundo_dados'){const cs=(...is)=>{let p=0;l.split('|').forEach((f,i)=>{if(is.includes(i)&&f.trim())o.push([p,p+f.length]);p+=f.length+1});return o};
  if(/^[a-z]+\|(o|a|os|as)\|/.test(l))return cs(2,7,8,9);if(/^[a-z]+\|(o|a|os|as) /.test(l))return cs(1,3,4,6,7,9,10);if(/^[a-z]+\|\{A\}/.test(l))return cs(1,2,3);if(/\|(culpa|dinheiro|sangue|nome|merito|saude|partida|traicao|amor|bondade)$/.test(l))return cs(0,1);if(/^[a-z]+\|/.test(l))return cs(1);return null}
 if(/^cenario/.test(arq)){const m=l.match(/^[\w]+:([^:|]+):[fm]:\d+$/);if(m){const a=l.indexOf(':')+1;return[[a,a+m[1].length]]}return/^[@\w]+[|:]/.test(l)?[]:null}
 return null}
const ATR=/(?:aria-label|placeholder|title|alt|data-leg)="([^"]*)"/g;
const palavra=s=>/[A-Za-zÀ-ÿ]{2,}/.test(s);
/* parece texto para gente ler? */
function texto(s){const t=s.replace(/§\d+/g,' ').replace(/&[a-z]+;/g,' ').trim();if(!palavra(t))return 0;if(/^(rgba?|hsla?)\(|px "|\[data-|\[aria-|[.#abw]{5}\/|^\(.*:.*\)$|^#[\w-]+|^\.[\w-]+|^https?:|^class=|^pt-BR$/.test(t))return 0;if(/^[a-z0-9_:.#\-+]+$/.test(t))return 0;if(/^(M|m)[\d., -]/.test(t)||/[{};]\s*[a-z-]+\s*:/.test(t)&&!/[à-ú“]/i.test(t))return 0;
 if(/^[a-z][a-z0-9_]*([ ,|+:;=~/.\-][a-z0-9_*#%.]+)+$/.test(t)&&!/[à-ú]/i.test(t))return 2;return 1}
function unidades(arq,src=fs.readFileSync(SRC+arq+'.js','utf8')){
 const U=[],ast=ac.parse(src,{ecmaVersion:2024,allowReturnOutsideFunction:true});
 const linhas=(ini,fim)=>{let p=ini;while(p<fim){let e=src.indexOf('\n',p);if(e<0||e>fim)e=fim;const l=src.slice(p,e),c=campos(l,arq);if(c.length)U.push({t:'l',a:p,z:e,ps:c.map(([a,b])=>[p+a,p+b]),s:c.map(([a,b])=>l.slice(a,b)).join(' | ')});p=e+1}};
 const V=(n,pai,k)=>{if(!n||typeof n.type!=='string')return;
  if(n.type==='Literal'){if(typeof n.value==='string'&&!(pai?.type==='Property'&&k==='key'&&!pai.computed))U.push({t:'s',a:n.start,z:n.end,s:n.value,pt:pai?.type,pk:k,q:src[n.start]});return}
  if(n.type==='TaggedTemplateExpression'){V(n.quasi,n,'quasi');return}
  if(n.type==='TemplateLiteral'){
   if(!n.expressions.length&&DADOS.test(arq)&&n.quasis[0].value.raw.split('\n').length>4&&/\n[TDF>#] /.test(n.quasis[0].value.raw)){linhas(n.start+1,n.end-1);return}
   /* partes: texto corrido entre as marcas de HTML, com §n no lugar de cada conta */
   let tag=0,run=null,cru='';const fecha=()=>{if(run&&run.pz.length){const s=run.s,t=s.trim();if(t&&/[A-Za-zÀ-ÿ]/.test(t.replace(/§\d+/g,'').replace(/&\w+;/g,'')))U.push({t:'t',a:run.a,z:run.z,s,ex:run.ex,pt:pai?.type,pk:k,no:n.start})}run=null};
   const poe=(a,z,s,ex)=>{if(!run)run={a,z,s:'',ex:[],pz:[]};run.z=z;if(ex){run.s+='§'+run.ex.length;run.ex.push(ex)}else{run.s+=s;run.pz.push(1)}};let atr=null;
   n.quasis.forEach((q,i)=>{const raw=q.value.raw;let j=0;
    while(j<raw.length){if(!tag){let e=raw.indexOf('<',j);while(e>=0&&!/[a-zA-Z/!]/.test(raw[e+1]||(n.expressions[i]?'a':'')))e=raw.indexOf('<',e+1);const f=e<0?raw.length:e;
      const nl=raw.slice(j,f);if(nl.includes('\n')&&!n.expressions.length&&!/</.test(raw)){let p=j;for(const l of nl.split('\n')){const cx=camposX(l,arq);if(cx){if(cx.length)U.push({t:'l',a:q.start+p,z:q.start+p+l.length,ps:cx.map(([a,b])=>[q.start+p+a,q.start+p+b]),s:cx.map(([a,b])=>l.slice(a,b)).join(' | ')});p+=l.length+1;continue}if(l.trim())poe(q.start+p,q.start+p+l.length,l);fecha();p+=l.length+1}}
      else if(f>j)poe(q.start+j,q.start+f,nl);
      if(e>=0){fecha();tag=1;cru=''}j=e<0?raw.length:e+1}
     else{let e=raw.indexOf('>',j);while(e>0&&raw[e-1]==='=')e=raw.indexOf('>',e+1);const f=e<0?raw.length:e,p=raw.slice(j,f);
      /* textos dentro de atributos */
      let x=0;while(x<p.length){if(atr){const y=p.indexOf('"',x),g=y<0?p.length:y;if(g>x)poe(q.start+j+x,q.start+j+g,p.slice(x,g));if(y>=0){fecha();atr=null;x=y+1}else x=p.length}else{const m=/(?:aria-label|placeholder|title|alt)="/g;m.lastIndex=x;const r=m.exec(p);if(!r)break;atr=1;x=r.index+r[0].length}}
      if(e>=0)tag=0;j=e<0?raw.length:e+1}}
    if(n.expressions[i]&&(!tag||atr)){const E=n.expressions[i];poe(q.end,q.end+0,'',[E.start,E.end]);run.z=E.end+1}
   });fecha();n.expressions.forEach(e=>V(e,n,'expr'));return}
  for(const c in n){if(c==='type'||c==='start'||c==='end')continue;const v=n[c];if(Array.isArray(v))v.forEach(x=>V(x,n,c));else if(v&&typeof v==='object'&&v.type)V(v,n,c)}};
 V(ast);U.sort((x,y)=>x.a-y.a||y.z-x.z);U.src=src;U.ast=ast;return U}
module.exports={unidades,texto,SRC,campos,DADOS};
if(require.main===module){const arq=process.argv[2];for(const u of unidades(arq))console.log(u.t,texto(u.s),JSON.stringify(u.s).slice(0,200))}
