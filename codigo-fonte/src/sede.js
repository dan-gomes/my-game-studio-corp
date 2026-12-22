/* ---------- marca da empresa: símbolo, forma e cores ---------- */
// 12 por 12. Linhas de 6 letras são espelhadas. # escuro, a destaque, b claro, w branco
const MS0=Object.fromEntries(`controle ............/............/..aaaaaaaa../.aaaaaaaaaa./aaa#aaaaabaa/aa###aabaaaa/aaa#aaaaabaa/aaaaaaaaaaaa/aaaa....aaaa/aaa......aaa/.a........a./............
coroa ....../a....a/aa..aa/aaa.aa/aaaaaa/aabaaa/aaaaaa/aaaaaa/bbbbbb/aaaaaa/....../......
raio .......aaa../......aaa.../.....aaa..../....aaaa..../...aaaaaaa../..aaaaaaa.../.....aaa..../....aaa...../....aa....../...aa......./...a......../............
estrela .....a/.....a/....aa/....aa/aaaaaa/.aaaaa/..aaaa/..aaaa/.aaaaa/.aaa../aa..../......
planeta ............/....aaaa..../...aaaaaa..b/..aaaaaaabb./..aaaaabbaa./..aaabbaaa../..abbaaaaa../.bbaaaaaaa../b..aaaaaa.../....aaaa..../............/............
lampada ..aaaa/.aaaaa/.awaaa/.awaaa/.aaaaa/..aaaa/...aaa/...aaa/...bbb/...###/...bbb/....##
cafe ...w..w...../..w..w....../...w..w...../............/.aaaaaaaa.../.aaaaaaaabb./.aaaaaaaa.b./.aaaaaaaa.b./.aaaaaaaabb./..aaaaaa..../...aaaa...../.bbbbbbbb...
capivara ............/............/.......aa.../......aaaaa./......aa#aaa/..aaaaaaaaa#/.aaaaaaaaaab/aaaaaaaaaa../aaaaaaaaa.../aaaaaaaaa.../.a.a..a.a.../.#.#..#.#...
polvo ....../...aaa/..aaaa/.aaaaa/.aa#aa/.aa#aa/.aaaaa/..aaaa/.aaaaa/a.a.aa/a.a.a./..a.a.`.split('\n').map(l=>{const[k,v]=l.split(' ');return[k,v.split('/').map(r=>r.length===6?r+[...r].reverse().join(''):r)]}));
const MSI=[['inicial','Inicial do nome'],['controle','Controle'],['espaco','Foguete'],['coroa','Coroa'],['raio','Raio'],['estrela','Estrela'],['planeta','Planeta'],['lampada','Lâmpada'],['cafe','Café'],['capivara','Capivara'],['caramelo','Vira-lata'],['bicho','Filhote'],['polvo','Polvo'],['dragoes','Dragão'],['dino','Dinossauro'],['ninja','Estrela ninja'],['samurai','Elmo'],['robos','Robô'],['romance','Coração'],['pipa','Pipa'],['imperios','Castelo'],['piratas','Caveira'],['baile','Caixa de som'],['bruxas','Caldeirão']];
const MFO=[['Quadrado',[1,0]],['Círculo',[5,3,2,1,1]],['Escudo',[0,0,0,0,0,0,0,0,0,0,1,1,2,3,5,7]],['Hexágono',[5,3,1,0,0,0,0,0]],['Sem fundo',null]];
// nome, fundo, destaque, escuro, claro
const MCO=[['Petróleo e ouro','#0b5558','#ffcb3d','#062b2d','#fff3d6'],['Vermelho e ouro','#c2311b','#ffd75a','#3a0d08','#fff3d6'],['Azul e céu','#24408e','#7cd0f5','#0c1736','#ffffff'],['Verde e limão','#1f7a4a','#d8f26a','#0a2c1a','#ffffff'],['Roxo e rosa','#5a2f9c','#ff9ad0','#1d0d3a','#ffffff'],['Preto e turquesa','#1d2030','#39f0c8','#000000','#ffffff'],['Laranja e creme','#d9641a','#fff0c8','#4a1f05','#ffffff'],['Rosa e creme','#d63d74','#ffe6a8','#4a0f28','#ffffff'],['Ouro e vermelho','#ffcb3d','#c2311b','#4a3200','#7a1c10'],['Branco e azul','#f5f0e6','#24408e','#141d3d','#c2311b']];
/* temáticas: mudam a sede por fora e dão uma pequena ajuda por mês (a conta fica em novidades.js) */
const TEMA={classica:{n:'Tijolinho',d:'Tijolo à vista, toldo e árvore na calçada.',fx:'Custo mensal 5% menor',w:'#c8693f',w2:'#a94f2c',tr:'#f2e6cf',rf:'#7a3420',wi:'#9fd4e8'},
 futuro:{n:'Futurista',d:'Vidro, luz de neon e antena no telhado.',fx:'Ideias extras todo mês',w:'#2b4468',w2:'#3d5f8c',tr:'#14233a',rf:'#14233a',wi:'#63e0ff'},
 natureza:{n:'Jardim',d:'Madeira, trepadeira e telhado verde.',fx:'A equipe recupera mais gás',w:'#e9dfc4',w2:'#cdbd96',tr:'#8a5a34',rf:'#3f8f4a',wi:'#a9dcd0'},
 castelo:{n:'Castelo',d:'Pedra, torres e bandeiras ao vento.',fx:'Jogos em criação ganham expectativa',w:'#a9a9b5',w2:'#8b8b99',tr:'#5f5f70',rf:'#5a4a7a',wi:'#ffe0a0'},
 praia:{n:'Beira-mar',d:'Cores claras, coqueiros e mar ao fundo.',fx:'Fãs novos todo mês',w:'#ffe2ad',w2:'#ffc98a',tr:'#ffffff',rf:'#e2725b',wi:'#7fd6e8'},
 industrial:{n:'Galpão',d:'Chapa de metal, chaminé e telhado de fábrica.',fx:'Menos bugs em cada jogo',w:'#7b8c94',w2:'#66757d',tr:'#ffb000',rf:'#4a5960',wi:'#c9e4ea'}};
const MARCA0={s:'controle',f:0,c:0,t:'classica',l:''},marcaDe=x=>({...MARCA0,...(x?.marca||{})});
/* letrinhas de 3 por 5, para placas */
const F35=Object.fromEntries('A25755 B65656 C34443 D65556 E74647 F74644 G34553 H55755 I72227 J11152 K55655 L44447 M57755 N65555 O75557 P65644 Q75571 R65655 S34216 T72222 U55557 V55552 W55775 X55255 Y55222 Z71247 025552 126227 261247 361216 455711 574616 634757 771222 875757 975716'.split(' ').map(x=>[x[0],x.slice(1)])),limpa=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9 ]/g,'').replace(/ +/g,' ').trim();
const t35=(c,s,x,y,f,k=1)=>{c.fillStyle=f;for(const q of s){const g=F35[q];if(g)for(let r=0;r<5;r++)for(let b=0;b<3;b++)if(+g[r]>>(2-b)&1)c.fillRect(x+b*k,y+r*k,k,k);x+=4*k}};
const placa=(c,s,cx,y,mx,m)=>{const C=MCO[m.c];let t=limpa(s)||'STUDIO';while(t.length*4+3>mx&&t.includes(' '))t=t.slice(0,t.lastIndexOf(' '));t=t.slice(0,Math.floor((mx-3)/4)).replace(/ (DE|DA|DO|DOS|DAS|E)$/,'').trim();const w=t.length*4+3,x=Math.round(cx-w/2);box(c,x-1,y-1,w+2,11,C[3]);box(c,x,y,w,9,C[1]);t35(c,t,x+2,y+2,C[4]===C[1]?C[3]:m.c>7?C[3]:C[4])};
// emblema de 16 por 16, no tamanho k
function emblema(c,x,y,k,m,nome){const C=MCO[m.c]||MCO[0],f=MFO[m.f]?.[1],nf=!f,P=(i,j,w,h,q)=>{c.fillStyle=q;c.fillRect(x+i*k,y+j*k,w*k,h*k)};
 if(f)for(let j=0;j<16;j++){const v=f.length===16?f[j]:f[Math.min(j,15-j)]??0;P(v,j,16-v*2,1,C[1]);P(v,j,1,1,C[3]);P(15-v,j,1,1,C[3]);const n=j+1>15?8:f.length===16?f[j+1]:f[Math.min(j+1,14-j)]??0,o=j<1?8:f.length===16?f[j-1]:f[Math.min(j-1,16-j)]??0;if(o>v){P(v,j,o-v,1,C[3]);P(16-o,j,o-v,1,C[3])}if(n>v){P(v,j,n-v,1,C[3]);P(16-n,j,n-v,1,C[3])}}
 const cor={'#':C[3],a:nf?C[1]:C[2],b:nf?C[2]:C[4],w:nf?C[4]:C[4]};
 if(m.s==='inicial'){const g=F35[limpa(nome||'M')[0]]||F35.M;for(const[d,q]of[[1,C[3]],[0,cor.a]])for(let r=0;r<5;r++)for(let b=0;b<3;b++)if(+g[r]>>(2-b)&1)P(5+b*2+d,3+r*2+d,2,2,q);return}
 const r=MS0[m.s]||SI[m.s]||MS0.controle;if(nf)r.forEach((l,j)=>[...l].forEach((q,i)=>{if(q!=='.')P(i+1,j+1,3,3,C[3])}));const s=1;r.forEach((l,j)=>[...l].forEach((q,i)=>{if(cor[q])P(8+(i-6)*s,(m.f===2?7:8)+(j-6)*s,s+.02,s+.02,cor[q])}))}
const mTag=(m,nome,cl='',px=48)=>`<canvas class="mrc ${cl}" data-m="${esc(JSON.stringify([m,nome]))}" width="${px}" height="${px}" aria-hidden="true"></canvas>`;
function marcas(){document.querySelectorAll('canvas[data-m]').forEach(e=>{const[m,n]=JSON.parse(e.dataset.m);emblema(e.getContext('2d'),0,0,e.width/16,m,n);e.removeAttribute('data-m')});
 document.querySelectorAll('canvas[data-f]').forEach(e=>{const[o,m,n,y]=JSON.parse(e.dataset.f);fachada(e.getContext('2d'),o,m,n,0,y||1990,0);e.removeAttribute('data-f')})}
const fTag=(o,m,n,y,l)=>`<canvas class="fch" data-f="${esc(JSON.stringify([o,m,n,y]))}" width="208" height="132" role="img" aria-label="${esc(l)}"></canvas>`;

/* ---------- a sede vista de longe ---------- */
function fachada(c,o,m,nome,p,yr,tro){const T=TEMA[m.t]||TEMA.classica,C=MCO[m.c]||MCO[0],te=m.t,noite=p===2;
 const N=f=>noite?mixc(f,'#0e1636',.5):p===1?mixc(f,'#ff7a3a',.12):f,X=(x,y,w,h,f)=>box(c,x,y,w,h,N(f)),luz='#ffd86b';
 if(o===5)return orbita(c,m,nome,T,C);
 sky(c,0,0,208,104,p);
 // horizonte
 if(te==='praia'){X(0,82,208,22,'#2f8fc4');for(let i=0;i<16;i++)X(i*37%200,84+i*5%17,9,1,'#9fdcf0')}
 else{if(te==='natureza'||te==='castelo')for(const[a,h,w,f]of te==='natureza'?[[30,26,70,'#7fbf8a'],[120,34,90,'#69ad78'],[190,24,60,'#7fbf8a']]:[[24,46,54,'#8f97b8'],[96,34,60,'#7d86aa'],[178,52,60,'#8f97b8']])for(let j=0;j<h;j++){const q=te==='natureza'?Math.sqrt(1-((h-j)/h)**2):j/h;X(a-w*q/2,104-h+j,w*q,1,f)}
  town(c,0,104,208,o>1?30:te==='natureza'?5:12,p)}
 // rua
 const ch=te==='praia'?'#f0d9a0':te==='natureza'?'#7dbb62':'#c9bfb4';X(0,104,208,10,ch);if(te!=='praia'&&te!=='natureza')for(let x=0;x<208;x+=16)X(x,104,1,10,'#b0a598');X(0,114,208,18,'#565b68');X(0,114,208,1,'#8f8b86');for(let x=4;x<208;x+=22)X(x,122,12,2,'#e8d9b0');
 // peças
 const parede=(x,y,w,h)=>{X(x,y,w,h,T.w);if(te==='classica'||te==='castelo'){const a=te==='classica'?4:7,b=te==='classica'?8:11;for(let j=0;j<h;j+=a)for(let i=(j/a%2)*b/2;i<w;i+=b)if((i*7+j*13)%5<3)X(x+i|0,y+j,Math.min(b-1,w-i),Math.min(a-1,h-j),T.w2)}
   else if(te==='futuro')for(let i=6;i<w;i+=10)X(x+i,y,1,h,T.w2);else if(te==='natureza')for(let j=3;j<h;j+=5)X(x,y+j,w,1,T.w2);else if(te==='industrial')for(let i=1;i<w;i+=4)X(x+i,y,2,h,T.w2);else X(x,y+h*.6,w,h*.4,T.w2);X(x+w-2,y,2,h,mixc(T.w,'#000000',.25))};
 const topo=(x,y,w)=>{if(te==='castelo'){X(x-2,y-2,w+4,3,T.tr);for(let i=0;i<w+2;i+=8)X(x-2+i,y-6,5,4,T.w)}
   else if(te==='industrial'){for(let i=0;i+13<=w+2;i+=14)for(let j=0;j<7;j++){X(x+i,y-7+j,2+Math.round(j*1.8),1,T.rf);X(x+i,y-7+j,2,1,'#c9e4ea')};X(x-1,y-1,w+2,2,T.tr)}
   else if(te==='natureza'){X(x-2,y-2,w+4,3,T.tr);for(let i=0;i<w+2;i+=5)X(x-2+i,y-4-i*7%3,6,3+i*7%3,i%2?'#3f8f4a':'#58a94f')}
   else if(te==='praia'){X(x-4,y-1,w+8,2,'#b9503c');X(x-3,y-4,w+6,3,T.rf);X(x-1,y-6,w+2,2,T.rf)}
   else if(te==='futuro'){X(x-2,y-3,w+4,4,T.rf);box(c,x-2,y,w+4,1,C[2])}
   else{X(x-2,y-3,w+4,3,T.tr);X(x-1,y,w+2,1,T.rf)}};
 const jan=(x,y,w,h,on)=>{X(x-1,y-1,w+2,h+2,T.tr);box(c,x,y,w,h,on||noite&&(x*3+y)%5<3?luz:N(T.wi));if(!on&&!noite)box(c,x+1,y+1,Math.max(1,w/3|0),1,'rgba(255,255,255,.7)');if(te==='castelo'){X(x-1,y-1,2,2,T.w);X(x+w-1,y-1,2,2,T.w)}if(w>8)X(x+(w>>1),y,1,h,T.tr)};
 const arv=(x,y,g=1)=>{if(te==='praia'){for(let j=0;j<24*g;j++)X(x+Math.sin(j/11)*3,y-j,2,1,'#9a6a3c');const Y=y-24*g|0;for(const[a,b,w]of[[-10,0,10],[2,0,11],[-7,-3,9],[2,-4,8],[-11,3,4],[10,3,4]])X(x+a+2,Y+b,w,2,a%2?'#2f8a4a':'#3fa85a');X(x+1,Y+2,2,2,'#7a4526');return}
   if(te==='castelo'){X(x,y-4,3,4,'#6b4226');for(let j=0;j<20*g;j++)X(x+1-j*.33,y-4-20*g+j,1+j*.66,1,j%5<4?'#2f6b4a':'#245539');return}
   if(te==='futuro'){X(x,y-26,2,26,'#14233a');box(c,x-2,y-28,6,3,C[2]);return}if(te==='industrial'){X(x-4,y-8,8,8,'#b0702f');X(x-4,y-5,8,1,'#7d4c1c');X(x+3,y-14,7,14,T.tr);X(x+3,y-10,7,1,'#8a5a00');return}
   X(x,y-10,3,10,'#7a4a2a');for(const[a,b,w,h,f]of[[-6,-20,15,9,'#3f8f4a'],[-4,-25,11,7,'#58a94f'],[-7,-15,17,5,'#327a3f']])X(x+a*g,y+b*g,w*g,h*g,f)};
 const poste=(x,b,y,h)=>X(x,b,2,h,'#3a3f45'),letreiro=(cx,y,b)=>{poste(cx-12,y+34,0,b-y-34);poste(cx+10,y+34,0,b-y-34);if(m.f===4){box(c,cx-19,y-1,38,38,C[3]);box(c,cx-18,y,36,36,m.c===5?'#e9f2f0':'#fffaf0')}else if(m.f!==0){box(c,cx-19,y-1,38,38,C[3]);box(c,cx-18,y,36,36,mixc(C[1],m.c>7?'#8a8a8a':'#ffffff',m.c>7?.4:.78))}if(noite){c.fillStyle='rgba(255,230,150,.16)';c.fillRect(cx-23,y-5,46,46)}emblema(c,cx-16,y+2,2,m,nome)};
 const cone=(x,b,w,h)=>{for(let j=0;j<h;j++){const q=w*j/h;X(x-q/2,b-h+j,q,1,T.rf)}};
 if(o===0){// a casa dos seus pais e a garagem
  arv(14,106);arv(192,106,1);X(30,74,2,30,'#6b4a34');
  parede(42,70,58,34);if(te==='castelo'){topo(42,70,58);parede(38,52,16,52);topo(38,52,16);cone(46,47,22,16)}else if(te==='futuro'||te==='industrial'){topo(42,70,58);X(52,56,1,12,'#dfe7ea');X(48,57,9,3,'#dfe7ea')}else{for(let j=0;j<20;j++){const q=5+j*1.75;X(71-q,50+j,q*2,1,j%5===4?mixc(T.rf,'#000000',.2):T.rf)}X(84,48,6,12,T.w2)}
  jan(48,80,13,10,0);X(69,83,12,21,T.tr);X(70,84,10,20,mixc(C[1],'#000000',.1));box(c,77,94,1,2,C[2]);jan(86,80,9,10,1);
  parede(106,76,66,28);topo(106,76,66);letreiro(139,30,74);
  // portão aberto: dá para ver a equipe lá dentro
  box(c,113,87,52,17,'#8f4b2b');box(c,115,89,48,15,'#f3dcae');box(c,115,100,48,4,'#8d8078');for(let j=0;j<3;j++)X(115,87+j*1,48,1,j%2?'#8a9997':'#c9d3d1');box(c,140,96,16,1,'#7a4526');box(c,141,97,1,5,'#7a4526');box(c,154,97,1,5,'#7a4526');box(c,148,91,6,5,'#d9d2bf');box(c,148,92,1,3,'#7fe0b5');box(c,134,93,4,3,'#d99a68');box(c,134,92,4,1,'#1d1412');box(c,134,96,4,5,C[1]);box(c,120,94,8,6,C[2]);placa(c,nome,139,77,72,m)}
 else if(o===1){// sala em cima da padaria
  X(8,74,40,30,'#d9b48a');X(6,71,44,4,'#8f4b2b');for(const x of[14,32])box(c,x,80,9,10,noite?luz:N('#9fd4e8'));X(164,66,40,38,'#b9c7c0');X(162,63,44,4,'#6f7f86');for(const x of[170,188])for(const y of[72,86])box(c,x,y,8,8,noite&&x<180?luz:N('#9fd4e8'));
  arv(56,107,.8);arv(158,107,.8);parede(66,60,82,44);topo(66,60,82);letreiro(107,18,57);placa(c,nome,107,58,80,m);
  for(let i=0;i<5;i++)jan(71+i*16,71,9,7,1);X(66,80,82,1,T.tr);
  X(70,91,46,13,'#5e3418');box(c,72,93,42,11,noite?luz:'#ffe9b0');for(let i=0;i<5;i++){box(c,75+i*8,97,5,3,'#c98434');box(c,76+i*8,97,3,1,'#e8b46a')}X(72,101,42,3,'#a5643a');for(let i=0;i<12;i++)X(68+i*4,86,4,5+i%2,i%2?'#ffffff':'#c5341c');box(c,77,81,31,7,'#5e3418');t35(c,'PADARIA',79,82,'#ffe9b0');
  X(124,85,18,19,T.tr);box(c,126,87,14,17,C[1]);box(c,137,95,1,2,C[2]);emblema(c,129,88,.5,m,nome)}
 else if(o===2){// um andar inteiro no centro
  for(const[x,y,w,f]of[[0,62,30,'#8c9aa6'],[32,78,24,'#b08a78'],[156,70,26,'#97a58f'],[184,52,24,'#8a86a0']]){X(x,y,w,104-y,f);for(let j=y+5;j<98;j+=8)for(let i=x+4;i<x+w-4;i+=7)box(c,i,j,4,4,noite&&(i+j)%3?luz:N('#b9d8e4'))}
  parede(62,58,86,46);topo(62,58,86);letreiro(105,16,55);
  for(let r=0;r<4;r++){const y=62+r*9;if(r===1){box(c,60,y-2,90,10,C[1]);box(c,60,y-2,90,1,C[2]);box(c,60,y+7,90,1,C[2])}for(let i=0;i<8;i++)jan(66+i*10+(i>3?1:0),y,6,5,r===1)}
  X(62,98,86,6,T.tr);box(c,94,97,22,7,noite?luz:N('#9fd4e8'));X(104,97,1,7,T.tr);X(90,95,30,2,C[1]);placa(c,nome,105,85,84,m);arv(52,107,.8);arv(154,107,.8)}
 else if(o===4){// campus com jardim e cúpula
  X(0,98,208,8,te==='praia'?'#f0d9a0':'#6fb35c');parede(8,70,44,34);topo(8,70,44);parede(156,70,44,34);topo(156,70,44);for(const x of[13,24,35,161,172,183])for(const y of[76,88])jan(x,y,8,7,(x+y)%3===0);
  for(let j=0;j<58;j++){const w=Math.sqrt(1-(1-(j+1)/58)**2)*52;X(104-w,46+j,w*2,1,j<2?'#ffffff':'#bfe6ea');if(noite)box(c,104-w,46+j,w*2,1,'rgba(255,216,107,.35)')}
  for(const[x,h,f]of[[66,18,'#3f8f4a'],[80,26,'#58a94f'],[122,24,'#3f8f4a'],[138,17,'#58a94f'],[94,14,'#327a3f'],[110,12,'#327a3f']]){X(x,104-h+7,2,h-7,'#7a4a2a');for(let j=0;j<h*.7;j++){const w=Math.sin((j+1)/(h*.7+1)*3.14)*h*.36;X(x+1-w,104-h+j,w*2,1,f)}}
  for(let k=-2;k<=2;k++)for(let j=0;j<58;j++){const w=Math.sqrt(1-(1-(j+1)/58)**2)*52;X(104+w*k/2.6,46+j,1,1,'#f4f6f4')}for(const y of[62,80])X(104-Math.sqrt(1-((104-y)/58)**2)*52,y,Math.sqrt(1-((104-y)/58)**2)*104,1,'#f4f6f4');
  letreiro(104,6,45);placa(c,nome,104,92,80,m);X(94,101,20,3,T.tr);arv(58,106,.8);arv(150,106,.8);X(36,30,1,38,'#dfe7ea');X(172,30,1,38,'#dfe7ea')}
 else{// prédio com o nome na fachada
  arv(12,107);arv(194,107);parede(26,72,46,32);topo(26,72,46);parede(136,72,46,32);topo(136,72,46);for(const x of[31,42,53,141,152,163])for(const y of[78,90])jan(x,y,8,7,(x+y)%3===0);
  parede(68,22,72,82);topo(68,22,72);if(te==='castelo'){for(const x of[62,136]){parede(x,16,12,88);topo(x,16,12);cone(x+6,11,16,11)}}else if(te==='futuro'){X(103,6,2,14,'#dfe7ea');box(c,102,5,4,3,'#ff5a4a');box(c,68,22,1,82,C[2]);box(c,139,22,1,82,C[2])}else if(te==='industrial'){X(126,4,9,16,'#8f4b2b');X(125,4,11,3,'#f2e6cf')}else if(te==='natureza')for(let i=0;i<9;i++)X(68+i*8,24,5,4+i*11%13,i%2?'#3f8f4a':'#58a94f');
  letreiro(104,27,60);placa(c,nome,104,67,70,m);
  for(let r=0;r<1;r++)for(let i=0;i<6;i++)jan(73+i*11,80+r*8,7,5,(i+r)%3<2);box(c,68,88,72,2,C[1]);box(c,68,90,72,1,C[2]);
  X(88,91,32,13,T.tr);box(c,90,93,28,11,noite?luz:N('#9fe0f0'));X(103,93,2,11,T.tr);box(c,84,104,40,4,C[1]);box(c,84,108,40,1,C[3]);
  for(const x of[36,172])X(x,44,1,24,'#dfe7ea');if(tro>9){X(148,101,14,7,'#8f8791');box(c,151,89,8,6,'#ffcb3d');box(c,149,90,12,2,'#c98f10');box(c,153,95,4,3,'#c98f10');box(c,152,98,6,3,'#ffcb3d')}}
 if(te==='natureza')for(let i=0;i<14;i++)X(i*31%205,105+i*5%8,2,2,['#ffcb3d','#e87fa5','#ffffff'][i%3]);
 if(te==='praia'&&o<3){X(24,96,1,11,'#fff');X(16,93,17,3,'#e87fa5');X(19,91,11,2,'#fff')}}
function orbita(c,m,nome,T,C){box(c,0,0,208,132,'#070b1e');for(let i=0;i<120;i++)box(c,i*73%208,i*41%104,1,1,i%5?'#cfd8f5':'#ffe9a8');for(let j=0;j<40;j++){const w=Math.sqrt(1-(1-(j+1)/90)**2)*190;box(c,104-w,92+j,w*2,1,j<1?'#c9ecff':j<3?'#7cc4f5':'#2b7fd0')}
 for(const[x,y,w,h]of[[30,104,36,6],[44,110,40,7],[120,100,44,5],[134,105,52,9],[92,120,30,6],[4,118,24,8]])box(c,x,y,w,h,'#4f9f6c');for(const[x,y,w]of[[16,100,40],[74,107,34],[150,114,40],[60,124,50]])box(c,x,y,w,2,'#eaf5ff');for(let j=0;j<14;j++){const w=Math.sqrt(1-(1-(j+.5)/7)**2)*7;box(c,186-w,12+j,w*2,1,'#d9d8e6')}box(c,183,16,3,2,'#b9b8cc');
 // anel, braços, painéis e módulo central
 for(let a=0;a<220;a++){const q=a/220*6.283,x=104+Math.cos(q)*72,y=56+Math.sin(q)*24;box(c,x-2,y-3,5,7,Math.sin(q)>0?T.w:mixc(T.w,'#0a1028',.45));if(a%9===0)box(c,x-1,y-1,3,2,'#ffd86b')}
 for(const[x,w]of[[36,40],[132,40]]){box(c,x,54,w,4,'#8f9cb0');box(c,x,54,w,1,'#dfe7ea')}for(const x of[8,176]){box(c,x,38,24,14,'#1f3f86');box(c,x,60,24,14,'#1f3f86');for(let i=0;i<24;i+=6){box(c,x+i,38,1,14,'#5f8fe0');box(c,x+i,60,1,14,'#5f8fe0')}box(c,x+10,52,4,8,'#8f9cb0')}
 box(c,80,30,48,52,'#5f6c84');box(c,82,28,44,54,'#eef2f5');box(c,120,28,6,54,'#b9c4d2');box(c,82,28,44,2,C[2]);emblema(c,87,32,2,m,nome);box(c,103,14,2,14,'#dfe7ea');box(c,102,12,4,3,'#ff5a4a');for(let i=0;i<5;i++)box(c,86+i*7,68,4,3,'#ffd86b');placa(c,nome,104,74,90,m)}
/* o que se mexe: rua, gente, bandeira, fumaça */
function vida(c,o,m,f,yr,fas){if(o===5){for(let i=0;i<2;i++){const x=(f*(.7+i*.4)+i*120)%250-20|0,y=24+i*66+Math.sin(f/12+i)*3|0;box(c,x,y,9,3,'#f4f6f4');box(c,x+9,y+1,2,1,MCO[m.c][2]);box(c,x-3-(f&1),y+1,3,1,'#ffb347');box(c,x+2,y-1,3,1,'#9fdcff')}if(f%14<7)box(c,102,12,4,3,'#ffd0c8');return}const C=MCO[m.c],G2=['#d23a20','#3457c9','#7a3fa0','#0b7d78','#e0a020','#e87fa5'],n=Math.min(9,2+Math.floor(Math.log10(fas+1)*1.2));
 for(let i=0;i<n;i++){const v=(i%2?1:-1)*(.35+i%3*.12),x=(((i*47+f*v)%228)+228)%228-10|0,y=105+i%3,k=still?0:(f>>2)+i&1;box(c,x,y-7,3,3,['#e9b48a','#b06f42','#7d4a2b'][i%3]);box(c,x,y-8,3,1,['#2a1c18','#6b3d1c','#1d1412'][i%3]);box(c,x-(i%3===0),y-4,3+(i%3===0),4,i%4===0?C[1]:G2[i%6]);box(c,x+k,y,1,3,'#22303a');box(c,x+2-k,y,1,3,'#22303a')}
 const car=(x,y,w,f1,bus,d)=>{box(c,x,y,w,bus?10:5,f1);if(!bus)box(c,x+4,y-4,w-9,4,f1);for(let i=0;i<(bus?5:2);i++)box(c,x+(bus?3:6)+i*(bus?6:5),bus?y+2:y-3,bus?4:4,3,'#bfe6f2');box(c,x+3,y+(bus?9:4),4,4,'#1c1c22');box(c,x+w-7,y+(bus?9:4),4,4,'#1c1c22');box(c,d>0?x+w-1:x,y+(bus?7:2),1,2,'#fff3a0')},a=(f*1.7)%420-60|0,b=360-(f*1.2)%460|0;car(a,117,20,G2[(f*1.7/420|0)%6],0,1);car(b,120,34,yr<2010?'#e8a21a':'#2f8f5a',1,-1);
 if(o===3||o===4)for(const x of[37,173])for(let i=0;i<14;i++)box(c,x+i,(o===4?31:45)+Math.round(Math.sin(i/3-f/3)*1.2),1,8,i>4&&i<9?C[2]:C[1]);
 if(m.t==='industrial')for(let i=0;i<3;i++){const t=(f+i*14)%42,X=o===3?129:o===2?142:o===1?142:84,Y=o===3?3:o===2?48:o===1?50:60;box(c,X+Math.sin(t/7)*3|0,Y-t*.5|0,3+t/10|0,3+t/12|0,`rgba(235,240,240,${.55-t/90})`)}
 if(m.t==='castelo'&&o<3)for(const x of o===0?[46]:o===1?[66,147]:[62,147]){const y=o===0?22:o===1?42:40;box(c,x,y,1,14,'#dfe7ea');for(let i=0;i<8;i++)box(c,x+1+i,y+Math.round(Math.sin(i/2-f/3)),1,5,C[1])}
 for(let i=0;i<3;i++){const x=(f*.6+i*90)%260-20|0,y=9+i*4+Math.sin(f/9+i)*2|0;box(c,x,y,2,1,'#33404a');box(c,x+3,y,2,1,'#33404a');box(c,x+2,y+(f>>2&1),1,1,'#33404a')}}
