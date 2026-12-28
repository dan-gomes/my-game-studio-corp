/* monta o jogo em outro idioma: escreve uma cópia de cada arquivo com as trocas marcadas.
   \x01 original \x02 traduzido \x03. O montar.py junta as cópias e separa o jogo original do pacote de trocas.
   uso: aplica.js en pasta_de_saída */
const fs=require('fs'),path=require('path');const{unidades,texto,SRC,DADOS}=require('./extrai.js'),{memoria}=require('./memoria.js'),{curtos,gerais}=require('./curtos.js');
const[,,li='en',sai='../web/marcado']=process.argv,M=memoria(li),C=require(`./${li}/_codigo.js`),LI={en:{decimal:'.',e:'and',local:'en-US'}}[li];
const falta=[],mau=[];let trocas=0;
const q_=(s,q)=>q+s.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').split(q).join('\\'+q)+q;
const esp=(o,t)=>o.match(/^\s*/)[0]+t+o.match(/\s*$/)[0];
fs.rmSync(sai,{recursive:true,force:true});fs.mkdirSync(sai,{recursive:true});
for(const f of fs.readdirSync(SRC).filter(f=>f.endsWith('.js')&&f!=='arranque.js')){const a=f.slice(0,-3),src=fs.readFileSync(SRC+f,'utf8'),U=unidades(a,src),cu=curtos(src,U.ast),L=[];
 /* 1. trocas escritas à mão, com prioridade */
 for(const[fa,de,pa]of C.trocas){if(fa!==a)continue;let i,n;if(de instanceof RegExp){const m=src.match(de);if(!m){mau.push(`${a}: troca sem alvo ${de}`);continue}i=m.index;n=m[0].length;if([...src.matchAll(new RegExp(de.source,'g'))].length>1)mau.push(`${a}: troca com dois alvos ${de}`)}else{i=src.indexOf(de);n=de.length;if(i<0){mau.push(`${a}: troca sem alvo «${de.slice(0,70)}»`);continue}if(src.indexOf(de,i+1)>=0)mau.push(`${a}: troca com dois alvos «${de.slice(0,70)}»`)}L.push({a:i,z:i+n,p:0,fixo:pa,uso:0})}
 for(const[x,z,t]of gerais(src,U.ast,LI))L.push({a:x,z,p:1,fixo:t});
 /* 2. palavras escondidas nos efeitos das cenas */
 if(/^hist_/.test(a))for(const m of src.matchAll(/(?<=[ |])(paq|novo|j):([\wÀ-ÿ,:-]+)/g)){const e=C.efeitos[m[2]];if(e===undefined){if(!/^[a-z]+$/.test(m[2]))falta.push(`${a} efeito ${m[0]}`);continue}const x=m.index+m[1].length+1;L.push({a:x,z:x+m[2].length,p:1,fixo:e.replace(/ /g,'_')})}
 /* 3. frases */
 for(const u of U){let t;if(texto(u.s)){t=M.pega(a,u.s);if(t===undefined){falta.push(`${a}: ${u.s.slice(0,80)}`);continue}}
  else if(u.t==='t'&&/[A-Za-zÀ-ÿ]/.test(u.s.replace(/§\d+/g,''))){t=C.trechos[u.s];if(t===undefined){if(!/rgba?\(|hsla?\(|px "|background:|\/\.|\/[a#wb.]{6}|^class=|\|§/.test(u.s))falta.push(`${a} trecho «${u.s}»`);t=u.s}}
  else if(u.t==='s'&&cu.has(u.a)){const w=u.s.trim();if(C.iguais.has(w)||C.iguais.has(u.s)||/^</.test(w)||/^x /.test(u.s))continue;const p=C.palavras[w];if(p===undefined){falta.push(`${a} palavra «${u.s}» ${src.slice(Math.max(0,u.a-40),u.z+20).replace(/\n/g,'⏎')}`);continue}t=esp(u.s,p)}
  else if(u.t!=='t')continue;
  if(t===undefined)continue;L.push({a:u.a,z:u.z,p:2,u,t,igual:t===u.s})}
 L.sort((x,y)=>x.a-y.a||x.p-y.p||y.z-x.z);
 /* o que há de topo dentro de um intervalo */
 const topo=(x,z,fora)=>{const o=[];let p=x;for(const e of L){if(e===fora||e.a<p||e.z>z)continue;if(e.fixo!==undefined){o.push(e);p=e.z;continue}
   /* uma troca à mão que começa antes de esta terminar manda nela, a não ser que caiba em uma conta */
   if(e.igual){continue}o.push(e);p=e.z}return o};
 /* uma unidade igual não esconde as que estão dentro dela: por isso a lista acima só a ignora */
 const ingles=e=>{if(e.fixo!==undefined){e.uso=1;return e.fixo}const u=e.u;if(u.t==='s')return q_(e.t,u.q);if(u.t==='l'){const ps=e.t.split(' | ');let o='',p=u.a;u.ps.forEach(([x,z],i)=>{o+=seco(p,x)+ps[i];p=z});return o+seco(p,u.z)}
  return e.t.replace(/§(\d+)/g,(m,n)=>{const[x,z]=u.ex[+n];return'${'+seco(x,z)+'}'})};
 const seco=(x,z)=>{let o='',p=x;for(const e of topo(x,z)){o+=src.slice(p,e.a)+ingles(e);p=e.z}return o+src.slice(p,z)};
 let o='',p=0;const poe=(x,z)=>{for(const e of topo(x,z)){o+=src.slice(p,e.a);const de=src.slice(e.a,e.z),pa=ingles(e);if(de===pa)o+=de;else{o+='\x01'+de+'\x02'+pa+'\x03';trocas++}p=e.z}};poe(0,src.length);o+=src.slice(p);
 for(const e of L)if(e.p===0&&!e.uso)mau.push(`${a}: troca coberta por uma frase «${src.slice(e.a,e.z).slice(0,70)}»`);
 fs.writeFileSync(path.join(sai,f),o);
 /* o resultado ainda é código válido? */
 const en=o.replace(/\x01[^\x02]*\x02([^\x03]*)\x03/g,'$1'),pt=o.replace(/\x01([^\x02]*)\x02[^\x03]*\x03/g,'$1');if(pt!==src)mau.push(a+': o original mudou');try{require('./acorn.js').parse(en,{ecmaVersion:2024,allowReturnOutsideFunction:true})}catch(e){mau.push(`${a}: ${e.message} ${en.slice(Math.max(0,e.pos-60),e.pos+40)}`)}
 fs.writeFileSync(path.join(sai,a+'.en'),en)}
for(const x of falta)console.log('falta',x);for(const x of mau)console.log('ERRO',x);console.log(trocas,'trocas,',falta.length,'faltas,',mau.length,'erros');if(mau.length||falta.length)process.exitCode=1;
