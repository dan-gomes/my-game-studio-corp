// guarda uma leva traduzida. uso: guarda.js arquivo leva.txt   (linhas: número|texto; o que faltar fica igual ao original)
const{unidades,texto}=require('./extrai.js'),{memoria}=require('./memoria.js'),fs=require('fs');const[,,arq,leva,ate]=process.argv,M=memoria('en'),U=unidades(arq);let er=0,n=0,mx=0;const bad=(i,m)=>{er++;console.log('!',i,m)};
const apo=s=>s.replace(/([A-Za-zÀ-ÿ0-9}])'(?=[A-Za-z])/g,'$1’').replace(/([A-Za-z}])'(?=[\s.,;:!?)|”]|$)/g,'$1’').replace(/(^|[\s(“|])'(?=(\d0s|em|til|cause)\b)/g,'$1’');
const T=new Map;for(const l of fs.readFileSync(leva,'utf8').split('\n')){if(!l.trim())continue;const m=l.match(/^(\d+)[|~](.*)$/);if(!m){bad('linha',l.slice(0,80));continue}T.set(+m[1],m[2])}
for(const[i,t0]of T){mx=Math.max(mx,i);const u=U[i];if(!u){bad(i,'não existe');continue}let t=apo(t0).replace(/⏎/g,'\n');
 if(t==='=')t=u.s;const c=(s,r)=>(s.match(r)||[]).length;
 if(u.t==='l'&&c(u.s,/ \| /g)!==c(t,/ \| /g))bad(i,'campos '+c(u.s,/ \| /g)+' x '+c(t,/ \| /g)+': '+t.slice(0,90));
 if(c(u.s,/ \/\/ /g)!==c(t,/ \/\/ /g))bad(i,'versões //');if(c(u.s,/¶/g)!==c(t,/¶/g))bad(i,'¶');if(u.t==='l'&&c(u.s,/~/g)!==c(t,/~/g))bad(i,'~');
 const p=s=>[...new Set(s.match(/§\d+/g)||[])].sort().join();if(p(u.s)!==p(t))bad(i,'partes '+p(u.s)+' x '+p(t)+': '+t.slice(0,90));
 const k=s=>[...new Set((s.match(/\{[^{}]+\}/g)||[]).filter(x=>!x.includes('/')))],a=k(u.s),b=k(t);for(const x of b)if(!a.includes(x))bad(i,'chave nova '+x);for(const x of a)if(!b.includes(x)&&!process.env.SOLTA)console.log('  sumiu',i,x);
 if(/—/.test(t))bad(i,'travessão');if(u.t!=='l'&&/^\s/.test(u.s)&&!/^\s/.test(t))t=u.s.match(/^\s+/)[0]+t;if(u.t!=='l'&&/\s$/.test(u.s)&&!/\s$/.test(t))t+=u.s.match(/\s+$/)[0];
 M.poe(arq,u.s,t);n++}
const fim=ate?+ate:mx,ig=[];U.forEach((u,i)=>{if(i>fim||M.tem(arq,u.s)||!texto(u.s))return;ig.push(i+'|'+u.s.slice(0,40));M.poe(arq,u.s,u.s)});M.salva(arq);console.log(arq,n,'guardadas,',er,'problemas; iguais',ig.length,ig.slice(0,60).join(' ¦ '));
