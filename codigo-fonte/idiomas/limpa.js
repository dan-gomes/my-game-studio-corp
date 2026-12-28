// tira das tabelas o que não existe mais no jogo. uso: limpa.js en
const fs=require('fs'),{unidades,texto}=require('./extrai.js'),{memoria}=require('./memoria.js');const li=process.argv[2]||'en',M=memoria(li);const usa={};const todos=new Set;
for(const f of fs.readdirSync('../src').filter(f=>f.endsWith('.js')&&f!=='arranque.js')){const a=f.slice(0,-3);usa[a]=new Set(unidades(a).filter(u=>texto(u.s)).map(u=>u.s));for(const s of usa[a])todos.add(s)}
for(const a in M.A){let n=0;for(const k of[...M.A[a].keys()])if(!usa[a]?.has(k)){/* outra parte do jogo pode estar usando esta frase */if(todos.has(k)&&!Object.entries(M.A).some(([b,m])=>b!==a&&m.has(k)&&usa[b]?.has(k)))continue;M.A[a].delete(k);n++}if(n){M.salva(a);console.log(a,n,'tiradas')}}
