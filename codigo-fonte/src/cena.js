/* ---------- cena ---------- */
const cv=$('cv'),cx=cv.getContext('2d'),bg=document.createElement('canvas');bg.width=208;bg.height=132;let bgKey='',fr=0;
const box=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const SKY=[['#7cc8e8','#a9dcec','#d3eef0','#6fa58f'],['#e2603f','#f08a4a','#ffbf5e','#7b3c4a'],['#1b2450','#28346b','#3c4a85','#141b3c'],['#e79aa0','#f3bd9d','#fbdcae','#7d7a92']];
const DESK=[[[70,122],[128,122]],[[14,122],[62,122],[110,122],[158,122]],[[12,100],[60,100],[108,100],[156,100],[34,127],[84,127],[134,127]],[[8,90],[56,90],[104,90],[150,90],[30,109],[80,109],[130,109],[8,129],[58,129],[108,129]]];
function sky(c,x,y,w,h,p){const s=SKY[p];for(let i=0;i<3;i++)box(c,x,y+Math.floor(h*i/3),w,Math.ceil(h/3),s[i]);if(p===2){for(let i=0;i<9;i++)box(c,x+(i*37+5)%w,y+(i*17+3)%Math.floor(h*.6),1,1,'#fff');box(c,x+w-12,y+5,5,5,'#fff3c4')}else box(c,x+w-(p===0?14:20),y+(p===0?5:Math.floor(h*.45)),7,7,p===0?'#fff6cf':'#fff1b0')}
function town(c,x,y,w,b,p){const f=SKY[p][3];for(let i=0,k=x;k<x+w;i++){const bw=9+i*7%8,bh=b+i*13%Math.max(6,b);box(c,k,y-bh,Math.min(bw,x+w-k),bh,f);for(let q=2;q<bh-2;q+=4)if((i+q)%3)box(c,Math.min(k+2+q%4,x+w-2),y-bh+q,2,2,p===2?'#ffd86b':'rgba(255,255,255,.28)');k+=bw+1}}
function scene(o,p,t){const c=bg.getContext('2d');
 if(o===0){box(c,0,0,208,100,'#e39a55');for(let y=0;y<100;y+=6)for(let x=(y/6%2)*7-7;x<208;x+=14)if((x*7+y*13)%5<2)box(c,x,y,13,5,'#d3833f');box(c,0,0,208,5,'#8f4b2b');box(c,0,96,208,4,'#b96a38');
  // portão aberto para a rua
  box(c,6,14,58,86,'#6b3622');box(c,9,20,52,80,'#000');sky(c,9,20,52,62,p);town(c,9,82,52,8,p);box(c,9,82,52,18,p===2?'#2d2f45':'#8f8791');box(c,9,82,52,3,p===2?'#494c66':'#c9bfb4');box(c,46,28,3,54,'#4a3429');box(c,40,32,15,2,'#4a3429');for(const y of[35,39])for(let x=9;x<61;x++)box(c,x,y+Math.round(Math.sin((x-9)/52*3.14)*3),1,1,'#2a1c18');
  for(let y=14;y<24;y+=3){box(c,9,y,52,2,'#c9d3d1');box(c,9,y+2,52,1,'#8a9997')}
  // prateleira, pôster, bicicleta
  box(c,150,30,50,3,'#7a4526');box(c,150,54,50,3,'#7a4526');[['#3457c9',7,12],['#ffcb3d',5,10],['#d23a20',8,14],['#f5f0e6',6,9],['#0b7d78',8,12]].forEach(([f,w,h],i)=>{box(c,153+i*9,30-h,w,h,f);box(c,154+i*9,32-h,w-2,2,'rgba(255,255,255,.45)')});[['#d9d2bf',14,11],['#8c2f1f',9,9],['#4f6967',12,13]].forEach(([f,w,h],i)=>{box(c,154+i*15,54-h,w,h,f);box(c,154+i*15,54-h,w,2,'rgba(255,255,255,.3)')});
  box(c,78,22,26,34,'#f5f0e6');box(c,80,24,22,24,'#0b5558');box(c,86,30,10,8,'#ffcb3d');box(c,88,33,2,2,'#14302f');box(c,92,33,2,2,'#14302f');box(c,84,40,14,3,'#d23a20');box(c,82,50,18,2,'#14302f');
  for(const x of[118,136]){c.strokeStyle='#33302e';c.lineWidth=1.5;c.beginPath();c.arc(x,40,7,0,7);c.stroke()}c.strokeStyle='#0b7d78';c.beginPath();c.moveTo(118,40);c.lineTo(124,30);c.lineTo(133,30);c.lineTo(127,40);c.lineTo(118,40);c.moveTo(136,40);c.lineTo(132,27);c.lineTo(136,26);c.stroke();box(c,121,28,6,2,'#33302e');
  box(c,0,100,208,32,'#8d8078');for(let x=0;x<208;x+=26)box(c,x,100,1,32,'#7b6e67');box(c,0,114,208,1,'#7b6e67');box(c,64,121,84,9,'#0b7d78');box(c,66,123,80,5,'#ffcb3d');box(c,68,124,76,3,'#d23a20')}
 else if(o===1){box(c,0,0,208,100,'#e8d9b0');box(c,0,66,208,34,'#5aa79b');box(c,0,64,208,3,'#3d8479');for(let x=0;x<208;x+=8)box(c,x,67,1,33,'#4f998e');
  for(const x of[14,120]){box(c,x-3,11,62,43,'#7a4526');sky(c,x,14,56,37,p);town(c,x,51,56,10,p);box(c,x+27,14,2,37,'#7a4526');box(c,x-4,54,64,3,'#5e3418')}
  box(c,82,14,28,16,'#f5f0e6');for(let y=18;y<28;y+=3)box(c,84,y,24,1,'#b9b39f');box(c,84,40,24,18,'#c98a4b');[['#ffcb3d',86,42],['#e87fa5',94,43],['#fff',101,42],['#7cc8e8',88,50],['#ffcb3d',98,50]].forEach(([f,x,y])=>box(c,x,y,5,5,f));
  box(c,192,66,12,34,'#7a4526');box(c,0,100,208,32,'#b9774a');for(let y=100;y<132;y+=8){box(c,0,y,208,1,'#9c5f38');for(let x=y*3%40;x<208;x+=40)box(c,x,y,1,8,'#9c5f38')}}
 else if(o===2){box(c,0,0,208,84,'#0b4a4d');sky(c,6,6,196,62,p);town(c,6,68,196,16,p);for(let x=6;x<=202;x+=28)box(c,x-1,4,3,66,'#083336');box(c,4,4,200,3,'#083336');box(c,4,68,200,4,'#083336');box(c,0,72,208,8,'#0f6a6d');
  box(c,0,80,208,52,'#d9c9a4');for(let y=80;y<132;y+=13)box(c,0,y,208,1,'#c5b38b');for(let x=0;x<208;x+=26)box(c,x,80,1,52,'#c5b38b')}
 else{box(c,0,0,208,66,'#234a63');for(const x of[6,142]){sky(c,x,8,60,46,p);town(c,x,54,60,14,p);for(let k=0;k<=60;k+=20)box(c,x+k-1,7,2,48,'#16323f');box(c,x-1,6,62,2,'#16323f');box(c,x-1,54,62,3,'#16323f')}
  // letreiro: um controle aceso
  box(c,72,8,64,36,'#0f2430');box(c,74,10,60,32,'#ffcb3d');box(c,76,12,56,28,'#0f2430');box(c,86,20,36,13,'#fff3d6');box(c,83,24,4,12,'#fff3d6');box(c,121,24,4,12,'#fff3d6');box(c,90,25,8,2,'#0f2430');box(c,93,22,2,8,'#0f2430');box(c,109,26,3,3,'#d23a20');box(c,114,23,3,3,'#0b7d78');
  box(c,0,62,208,5,'#1a3a4d');box(c,0,67,208,65,'#cfd8d4');for(let y=67;y<132;y+=13)box(c,0,y,208,1,'#b7c3be');for(let x=0;x<208;x+=26)box(c,x,67,1,65,'#b7c3be');
  box(c,186,58,16,30,'#7a3fa0');box(c,188,61,12,9,'#9cf0c8');box(c,187,72,14,4,'#ffcb3d');box(c,189,71,2,2,'#d23a20');box(c,72,50,64,10,'#0f2430');for(let k=0;k<6;k++)box(c,75+k*10,52,7,6,['#d23a20','#ffcb3d','#0b7d78','#e87fa5','#3457c9','#fff3d6'][k])}
 for(let i=0;i<Math.min(t,o===0?7:o===1?4:12);i++){const x=(o===0?153:o===1?84:12)+i*6.5|0,y=o===0?65:o===1?33:o===2?73:63;box(c,x,y,4,3,'#ffcb3d');box(c,x+1,y+3,2,2,'#c98f10')}
}
// a marca também aparece dentro do estúdio
function marcaDentro(o,m,n){const c=bg.getContext('2d'),C=MCO[m.c];if(o===0){box(c,78,22,26,34,'#f5f0e6');box(c,80,24,22,22,mixc(C[1],m.c>7?'#777777':'#ffffff',m.c>7?.35:.72));emblema(c,83,27,1,m,n);box(c,82,49,18,2,C[1]);box(c,85,52,12,1,C[3]);box(c,64,121,84,9,C[1]);box(c,66,123,80,5,C[2]);box(c,68,124,76,3,C[1])}
 else if(o===1){box(c,84,11,24,22,'#7a4526');box(c,85,12,22,20,'#f5f0e6');emblema(c,88,14,1,m,n)}
 else if(o===2){box(c,92,4,1,6,'#fff');box(c,112,4,1,6,'#fff');box(c,90,10,25,22,'#083336');box(c,91,11,23,20,'#f5f0e6');emblema(c,94.5|0,13,1,m,n)}
 else{box(c,72,4,64,44,'#0f2430');box(c,74,6,60,40,C[2]);box(c,76,8,56,36,mixc(C[1],m.c>7?'#444444':'#ffffff',m.c>7?.3:.8));emblema(c,88,10,2,m,n)}}
function guy(c,x,y,l,f,era,desk=true){const dk='#2a1c18';
 box(c,x-1,y,desk?36:12,2,'rgba(0,0,0,.18)');box(c,x-3,y-16,2,11,'#33454a');box(c,x-2,y-6,10,2,'#33454a');box(c,x+2,y-4,2,4,'#33454a');
 box(c,x+3,y-7,8,3,'#2d3c63');box(c,x+9,y-5,3,4,'#2d3c63');box(c,x+9,y-1,5,2,dk);
 box(c,x,y-16,8,10,l.sh);box(c,x,y-16,2,10,'rgba(0,0,0,.18)');
 box(c,x+4,y-14,3,3,l.sh);box(c,x+6,y-13+(f?1:0),7,2,l.sk);
 box(c,x+2,y-17,4,2,l.sk);box(c,x,y-25,9,9,l.sk);box(c,x+9,y-21,1,2,l.sk);box(c,x+6,y-22,1,2,dk);box(c,x+6,y-18,3,1,'rgba(90,20,10,.5)');
 const h=l.hc;if(l.hs===0){box(c,x-1,y-27,10,3,h);box(c,x-1,y-25,3,6,h)}else if(l.hs===1){box(c,x-1,y-27,10,3,h);box(c,x-2,y-26,4,14,h)}else if(l.hs===2){box(c,x-3,y-31,13,7,h);box(c,x-3,y-26,5,7,h)}else if(l.hs===3){box(c,x-1,y-28,10,4,l.sh);box(c,x+8,y-25,5,1,l.sh);box(c,x-1,y-24,2,4,h)}else{box(c,x-1,y-27,9,2,h);box(c,x-1,y-25,2,7,h);box(c,x+3,y-18,6,3,h);box(c,x+5,y-22,4,3,'rgba(255,255,255,.7)');box(c,x+6,y-21,1,1,dk)}
 if(!desk)return;box(c,x+11,y-11,25,2,'#a5643a');box(c,x+11,y-9,25,1,'#7a4526');box(c,x+12,y-8,2,8,'#7a4526');box(c,x+33,y-8,2,8,'#7a4526');box(c,x+13,y-12,5,1,'#e9e2cf');
 if(era<2004){box(c,x+21,y-24,12,12,'#d9d2bf');box(c,x+31,y-22,3,8,'#b8b09a');box(c,x+20,y-23,2,10,f?'#9cf0c8':'#7fe0b5');box(c,x+23,y-12,8,1,'#b8b09a')}else{box(c,x+22,y-26,2,13,'#1c2526');box(c,x+21,y-25,1,11,f?'#a9e4ff':'#8fd2f2');box(c,x+24,y-20,3,8,'#33454a')}}
function dog(c,x,y,f){const a='#c98434',b='#a9651f';box(c,x-1,y,22,2,'rgba(0,0,0,.18)');box(c,x+2,y-6,14,6,a);box(c,x+2,y-1,15,1,b);box(c,x+13,y-9,7,6,a);box(c,x+19,y-6,3,3,a);box(c,x+21,y-6,1,1,'#2a1c18');box(c,x+13,y-10,2,4,b);box(c,x+17,y-7,2,1,'#2a1c18');box(c,x-1,y-6-(f?2:0),3,2,b)}
function cat(c,x,y,f){const a='#3b3436';box(c,x,y-5,10,5,a);box(c,x+8,y-9,6,6,a);box(c,x+8,y-11,2,2,a);box(c,x+12,y-11,2,2,a);box(c,x+10,y-7,1,1,'#ffcb3d');box(c,x+12,y-7,1,1,'#ffcb3d');box(c,x-2,y-8-(f?1:0),2,6,a)}
// a tela de 8 bits usa poucas cores; depois entra luz de verdade
const step8=(v,n)=>Math.round(v/n)*n;
function finish(e){if(e===0){const d=cx.getImageData(0,0,208,132),a=d.data;for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2];if(Math.max(r,g,b)-Math.min(r,g,b)<34){const v=(r+g+b)/3;a[i]=a[i+1]=step8(v,25.5);a[i+2]=a[i+1]-(r-b>12?14:0);continue}a[i]=step8(a[i],36.4);a[i+1]=step8(a[i+1]+8,36.4);a[i+2]=step8(a[i+2],51)}cx.putImageData(d,0,0)}
 else if(e>=2){const g=cx.createLinearGradient(20,0,130,132);g.addColorStop(0,`rgba(255,240,200,${e>2?.2:.13})`);g.addColorStop(.55,'rgba(255,240,200,0)');g.addColorStop(1,`rgba(10,20,40,${e>2?.24:.16})`);cx.fillStyle=g;cx.fillRect(0,0,208,132)}}
/* insetos para esmagar e ideias para pegar */
let bugsV=[],bulbs=[],pops=[],nextBulb=70;
function critters(){const d=S?.dev,go=spd&&!dlg.open;
 if(d?.ready&&d.bugs>.9){if(bugsV.length<Math.min(5,Math.ceil(d.bugs))&&(still||Math.random()<.14))bugsV.push({x:20+Math.random()*165,y:104+Math.random()*22,v:Math.random()<.5?-1:1,t:0})}else bugsV=[];
 for(const b of bugsV){if(!still){b.t++;b.x+=b.v*1.3;if(b.t%9===0)b.y+=Math.random()*4-2;if(b.x<6||b.x>198)b.v*=-1;b.y=Math.max(102,Math.min(128,b.y))}const x=b.x|0,y=b.y|0,k=b.t%4<2?1:0;box(cx,x-4,y-2,9,6,'#1c1016');box(cx,x-3,y-1,7,4,'#8bdc4a');box(cx,x+(b.v>0?3:-3),y,1,1,'#1c1016');for(const q of[-3,0,3])box(cx,x+q,y+4-(k&&q?1:0),1,2,'#1c1016')}
 if(d&&!d.ready&&go&&--nextBulb<=0){nextBulb=110+Math.random()*90;const i=Math.floor(Math.random()*S.staff.length),p=DESK[S.office][i];if(p)bulbs.push({x:p[0]+4,y:p[1]-38,t:0})}
 bulbs=bulbs.filter(b=>b.t<60);for(const b of bulbs){b.t++;const x=b.x|0,y=(b.y+(still?0:Math.sin(b.t/4)*1.5))|0;box(cx,x-5,y-6,11,13,'#1c1016');box(cx,x-4,y-5,9,7,b.t%8<5?'#ffe27a':'#ffcb3d');box(cx,x-2,y+2,5,2,'#ffcb3d');box(cx,x-2,y+4,5,2,'#b9b0a0');box(cx,x-2,y-4,2,3,'#fff')}
 pops=pops.filter(p=>p.t<9);for(const p of pops){p.t++;for(let i=0;i<6;i++){const a=i*1.05;box(cx,p.x+Math.cos(a)*p.t*1.6|0,p.y+Math.sin(a)*p.t*1.6|0,2,2,p.c)}}}
function toScene(e){const r=cv.getBoundingClientRect(),st=getComputedStyle(cv),f=st.objectFit==='contain'?Math.min(r.width/208,r.height/132):Math.max(r.width/208,r.height/132),[px,py]=st.objectPosition.split(' ').map(v=>parseFloat(v)/100);return[(e.clientX-r.left-(r.width-208*f)*px)/f,(e.clientY-r.top-(r.height-132*f)*py)/f]}
let petAt=0;cv.addEventListener('pointerdown',e=>{if(!S||dlg.open||T||fora)return;const[x,y]=toScene(e),near=a=>a.filter(b=>Math.hypot(b.x-x,b.y-y)<14).sort((p,q)=>Math.hypot(p.x-x,p.y-y)-Math.hypot(q.x-x,q.y-y))[0];let b=near(bugsV);
 if(b&&S.dev){bugsV=bugsV.filter(q=>q!==b);S.dev.bugs=Math.max(0,S.dev.bugs-1);pops.push({x:b.x,y:b.y,t:0,c:'#8bdc4a'});sfx('squash');upd();return}
 b=near(bulbs);if(b){bulbs=bulbs.filter(q=>q!==b);S.rp+=1;pops.push({x:b.x,y:b.y,t:0,c:'#ffe27a'});sfx('idea');upd();return}
 const dx=[176,186,182,176][S.office];if(x>dx-6&&y>108){pops.push({x:dx+10,y:114,t:0,c:'#e87fa5'});sfx('pet');if(S.week-petAt>8){petAt=S.week;S.gas=Math.min(100,S.gas+2);upd()}}});
function draw(){if(T||fora&&S){const x=S||remote,no=T==='criar',m=B||marcaDe(x),o=no||T==='marca'?pv:x?.office||0,p=no?0:x?Math.floor(x.week/12)%4:1,y=no||!x?1986:G.year(x),n=nomeAtual(),t=x&&!no?x.troph.length:0,k=['f',o,p,n,t>9,JSON.stringify(m)].join();if(k!==bgKey){fachada(bg.getContext('2d'),o,m,n,p,y,t);bgKey=k;cv.parentNode.style.background=SKY[p][0]}cx.drawImage(bg,0,0);vida(cx,o,m,still?40:fr,y,no?0:x?.fans||0);if(p===2){cx.fillStyle='rgba(14,22,54,.12)';cx.fillRect(0,104,208,28)}finish(eraNow());fr++;return}
 const o=S?S.office:0,era=S?G.year(S):1986,p=S?Math.floor(S.week/12)%4:1,t=S?S.troph.filter(t=>t.c!=='abacaxi').length:0,mk=marcaDe(S),k=[o,p,t,S?.cons.length,JSON.stringify(mk),S?.studio].join();if(k!==bgKey){scene(o,p,t);marcaDentro(o,mk,S?.studio);if(S?.cons.length){const c=bg.getContext('2d');const X=o===2?100:o===1?118:o===3?170:86,Y=o===2?73:o===1?33:o===3?74:60;box(c,X-2,Y,14,5,'#14302f');box(c,X,Y-1,10,1,'#d23a20');box(c,X+9,Y+2,2,1,'#ffcb3d')}bgKey=k;cv.parentNode.style.background=['#8f4b2b','#e8d9b0','#083336','#234a63'][o]}
 cx.drawImage(bg,0,0);const ps=S?S.staff:[{look:{sk:'#d99a68',hc:'#1d1412',hs:0,sh:'#d23a20'}}],busy=S&&G.busy(S)&&spd&&!dlg.open;
 ps.forEach((q,i)=>{const d=DESK[o][i];if(d)guy(cx,d[0],d[1],q.look,busy&&!still?(fr+i)%2:0,era)});
 dog(cx,[176,186,182,176][o],o===2?129:130,!still&&fr%6<2);if(S?.flags.gato)cat(cx,[157,100,12,156][o],[130,66,131,131][o],!still&&fr%10<3);
 if(!S){box(cx,0,0,208,132,'rgba(120,40,20,.12)')}
 if(!still){const col=['#d23a20','#17b3a9','#ffcb3d','#6f92ff'];parts=parts.filter(a=>a.y>4&&a.l>0);for(const a of parts){box(cx,a.x-1,a.y-1,6,6,'#14302f');box(cx,a.x,a.y,4,4,col[a.n]);box(cx,a.x,a.y,2,1,'#fff');a.y-=2.4;a.l--}}if(S)critters();finish(eraNow());fr++}
const eraNow=()=>O.era==='novo'?4:eraOf(T==='criar'?1986:S||remote?G.year(S||remote):1986);
function faces(){document.querySelectorAll('canvas[data-p]').forEach(c=>{const p=(c.dataset.p[0]==='c'?S.cands:S.staff)?.[+c.dataset.p.slice(1)];if(p){const x=c.getContext('2d');x.clearRect(0,0,26,30);guy(x,8,38,p.look,0,1990,false)}})}

