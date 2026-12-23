// estados da vida para os testes de tela
const{vive,checa,G}=require('./vida.js');const{run}=require('./sim3.js');const fs=require('fs');const o={},cp=S=>JSON.parse(JSON.stringify(S));
function anda(S,ate){while(S.week<ate&&!S.over){const pe=S.pend.filter(p=>['vnasce','vluto','vfim'].includes(p.t)||p.t==='ev'&&/^vd_/.test(p.id));S.pend=S.pend.filter(p=>!pe.includes(p));for(const p of pe){if(p.t==='ev')G.choose(S,p.id,0,p);if(p.t==='vfim')return p}run(S,.7,S.week+1);if(S.week%4===1)vive(S,1)}}
for(let t=0;t<30;t++){const S=G.fresh('Games Dani');G.criaVida(S,{a:20,n:'Dani',t:['nuvem']});S.vi.ti=2;anda(S,48*2+10);if(!o.a){S.pend=[];S.vi.ho=4;S.vi.po=900;o.a=cp(S)}
 anda(S,48*16);const n=G.filhos(S.vi).length;if(!o.b&&n>1&&G.parV(S.vi)){S.pend=[];S.vi.ho=3;S.vi.lar=G.temB(S.vi,'casa')?'casa':S.vi.lar;o.b=cp(S)}
 if(!o.b)continue;anda(S,48*34);if(G.filhos(S.vi).length>1&&!o.c){S.pend=[];const v=S.vi;for(const k of['man','piano','fliper','arte','livros','conv','consoles','bateria','tele','game','tv'])if(!G.temB(v,k))v.be.push({k,wk:S.week,v:G.precoB(S,k)});v.lar='man';o.c=cp(S);const f=cp(S);f.vi.fim=null;G.partida(f);f.pend=f.pend.filter(p=>p.t==='vfim');o.fim=f}
 if(o.c){anda(S,48*64);S.pend=[];const v=S.vi;for(const k of['lua','robo','holo','voa'])if(!G.temB(v,k))v.be.push({k,wk:S.week,v:G.precoB(S,k)});v.lar='lua';o.d=cp(S);break}}
fs.writeFileSync('teste/vida.json',JSON.stringify(o));console.log(Object.entries(o).map(([k,S])=>[k,G.year(S),S.vi.n,G.idadeV(S),S.vi.pa.length,S.vi.lar].join(' ')))
