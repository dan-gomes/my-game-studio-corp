// lista os textos curtos que o filtro automático não mostra
const{unidades,texto}=require('./extrai.js'),fs=require('fs');const m=new Map;
for(const f of fs.readdirSync('../src').filter(f=>f.endsWith('.js'))){const a=f.slice(0,-3),U=unidades(a);U.forEach((u,i)=>{if(texto(u.s))return;const t=u.s.replace(/§\d+/g,'§');if(!/[A-Za-zÀ-ÿ]/.test(t.replace(/§/g,'')))return;const k=u.t+'|'+u.s;const s=U.src;if(!m.has(k))m.set(k,[]);m.get(k).push([a,i,u.pt,u.pk,s.slice(Math.max(0,u.a-40),u.z+25).replace(/\n/g,'⏎')])})}
module.exports=m;
if(require.main===module){const q=process.argv[2];for(const[k,v]of m)if(k[0]===q)console.log(k+'  ['+v.length+'] '+v[0][0]+':'+v[0][1]+' '+v[0][2]+' '+v[0][4])}
