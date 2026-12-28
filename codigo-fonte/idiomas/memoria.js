/* as traduções guardadas: um arquivo por parte do jogo, com o texto original e o traduzido */
const fs=require('fs'),path=require('path');const esc=s=>s.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/\t/g,'\\t'),des=s=>s.replace(/\\(.)/g,(m,c)=>c==='n'?'\n':c==='t'?'\t':c);
function memoria(li){const D=path.join(__dirname,li),A={},G=new Map;for(const f of fs.existsSync(D)?fs.readdirSync(D).filter(f=>f.endsWith('.tsv')):[]){const m=A[f.slice(0,-4)]=new Map;for(const l of fs.readFileSync(path.join(D,f),'utf8').split('\n')){if(!l)continue;const[a,b]=l.split('\t').map(des);m.set(a,b);if(!G.has(a))G.set(a,b)}}
 return{tem:(f,s)=>A[f]?.has(s)||G.has(s),pega:(f,s)=>A[f]?.get(s)??G.get(s),poe(f,s,t){(A[f]=A[f]||new Map).set(s,t);if(!G.has(s))G.set(s,t)},salva(f){fs.writeFileSync(path.join(D,f+'.tsv'),[...A[f]].map(([a,b])=>esc(a)+'\t'+esc(b)).join('\n')+'\n')},A,G}}
module.exports={memoria};
