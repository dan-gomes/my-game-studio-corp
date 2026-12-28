// mostra o que falta traduzir. uso: mostra.js arquivo [quantas letras] ; ~ marca o que talvez seja código
const{unidades,texto}=require('./extrai.js'),{memoria}=require('./memoria.js');const arq=process.argv[2],lim=+process.argv[3]||1e9,M=memoria('en'),vis=new Set;let n=0,q=0;
unidades(arq).forEach((u,i)=>{const k=texto(u.s);if(!k||vis.has(u.s)||M.tem(arq,u.s))return;vis.add(u.s);if(n>lim){q++;return}const s=u.s.replace(/\n/g,'⏎');n+=s.length;console.log(i+(k===2?'~':'|')+s)});if(q)console.log('… faltam mais',q);
