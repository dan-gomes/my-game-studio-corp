// estados com escola para os testes de tela: a (planejar), b (noite), c (escola com álbum)
const{vida,G}=require('./escola.js');const fs=require('fs');const o={};
for(let k=0;k<40&&Object.keys(o).length<3;k++){const S=G.fresh('Games Dani');S.week=4*48;S.cash=5e6;S.office=2;S.staff.push(...G.candidatos(S).slice(0,3));G.fundaRev(S,{n:'Pixel',sy:0,co:'#c2311b',li:Object.keys(G.LI)[0]});G.fundaEsc(S,'Escola Controle Azul');S.staff[1].prof=1;
 vida(S,48*22+36,0);if(!S.esc.masc||!S.esc.tu[0])continue;S.esc.tu[0].rep=S.esc.tu[0].al[0].id;
 let g=0;while(g++<200&&S.pend[0]?.t!=='plano'){S.pend=S.pend.filter(p=>p.t==='plano');if(!S.pend.length)G.tick(S)}
 S.sales=[];o.a=JSON.parse(JSON.stringify(S));G.planeja_(S,{lu:'teatro',te:'pixel',pa:'voce',or:G.oradores(S,S.esc.tu[0])[0][0].id});S.pend=[];g=0;while(g++<200&&S.pend[0]?.t!=='forma'){S.pend=S.pend.filter(p=>p.t==='forma');if(!S.pend.length)G.tick(S)}
 o.b=JSON.parse(JSON.stringify(S));S.pend=[];G.autoForma(S);for(let i=0;i<18;i++){G.tick(S);S.pend=[]}o.c=JSON.parse(JSON.stringify(S))}
fs.writeFileSync('teste/forma.json',JSON.stringify(o));console.log(Object.keys(o),o.b.esc.fo.al.length,o.b.esc.masc)
