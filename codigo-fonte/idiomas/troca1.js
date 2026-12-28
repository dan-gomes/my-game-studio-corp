// muda uma tradução já guardada. uso: troca1.js arquivo "texto original" "tradução nova"
const{memoria}=require('./memoria.js');const[,,a,k,t]=process.argv,M=memoria('en');if(!M.A[a]?.has(k)){console.log('não achei em',a,'«'+k+'»');process.exit(1)}M.poe(a,k,t);M.salva(a);console.log('ok',a)
