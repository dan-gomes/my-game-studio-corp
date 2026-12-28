// aplica o pacote de inglês como o jogo faz e confere se o resultado é o esperado. uso: node confere.js pagina.html logic_en.js ui_en.js
const fs=require('fs'),vm=require('vm'),[,,pg,le,ue]=process.argv,h=fs.readFileSync(pg,'utf8');
const pega=(a)=>{const i=h.indexOf(a);if(i<0)throw Error('sem '+a);return h.slice(i+a.length,h.indexOf('</script>',i))};
const a=pega('<script type="text/plain" id="logic">'),b=pega('<script type="text/plain" id="ui">'),P=JSON.parse(pega('<script type="application/json" id="en">'));
const troca=(s,p)=>{const r=[];let i=0;for(let k=0;k<p.length;k+=3){r.push(s.substr(i,p[k]),p[k+2]);i+=p[k]+p[k+1]}r.push(s.slice(i));return r.join('')};
const lim=s=>s.replace(/ target="_blank" rel="noopener"/g,'').replace(/\s+/g,' ').trim();
for(const[n,s,p,f]of[['regras',a,P[0],le],['telas',b,P[1],ue]]){const t=troca(s,p);new vm.Script(s);new vm.Script(t);if(lim(t)!==lim(fs.readFileSync(f,'utf8'))){console.error(pg,n,': o pacote em inglês não encaixa');process.exit(1)}}
console.log('inglês encaixa em',pg);
