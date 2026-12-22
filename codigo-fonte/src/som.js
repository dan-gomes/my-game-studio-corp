/* ---------- som: tudo gerado na hora, e muda com a época ---------- */
let AC=null,out=null,musT=0,musI=0;
const WAVE=[['square','square'],['square','triangle'],['sawtooth','triangle'],['triangle','sine'],['triangle','sine'],['sine','triangle'],['sine','sine']];
function audio(){if(AC||(!O.som&&!O.mus))return AC;try{AC=new(window.AudioContext||window.webkitAudioContext)();out=AC.createGain();out.gain.value=.5;out.connect(AC.destination)}catch(e){}return AC}
function tone(f,t,d,w='square',v=.08,to){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=w;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)}
function noise(t,d,v){if(!AC)return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(out);s.start(t)}
const hz=n=>440*2**((n-69)/12);
function sfx(k){if(!O.som||!audio())return;const t=AC.currentTime+.01,w=WAVE[eraNow()][0],s=(ns,g=.08,d=.12,v=.09)=>ns.forEach((n,i)=>tone(hz(n),t+i*g,d,w,v));
 ({tap:()=>tone(hz(76),t,.05,w,.035),squash:()=>{noise(t,.09,.22);tone(220,t,.12,w,.09,70)},idea:()=>s([79,84,88],.06),pet:()=>s([72,76],.09,.1,.06),good:()=>s([67,72,76,79,84],.09,.2),bad:()=>s([64,60,55],.16,.24,.08),note:()=>tone(hz(74+Math.random()*4|0),t,.09,w,.06),award:()=>s([72,72,72,77,81,84],.11,.24,.1),coin:()=>s([83,88],.07,.14,.07),era:()=>s([60,64,67,72,76,79,84],.07,.22,.08)})[k]?.()}
// música: acordes próprios de cada época e um arpejo que varia com o ano
const CH8=[[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],[[62,65,69],[58,62,65],[60,64,67],[57,60,64]],[[52,55,59],[60,64,67],[55,59,62],[50,54,57]],[[53,57,60],[57,60,64],[50,53,57],[55,58,62]],[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],[[57,64,69],[60,64,71],[55,62,67],[53,60,64]],[[60,67,74],[57,64,71],[53,60,69],[55,62,71]]];
function music(){if(!O.mus||!AC||document.hidden||!S)return;const e=eraNow(),bt=[.17,.16,.15,.19,.2,.18,.23][e];if(musT<AC.currentTime)musT=AC.currentTime+.06;
 while(musT<AC.currentTime+.35){const i=musI++,bar=(i>>4)%4,c=CH8[e][bar],q=i%16,y=S?G.year(S):1986,pat=(y*7+(i>>6))%5,vol=busy(S)?1:.6;
  if(q%2===0||(pat%2&&q%4===3)){const n=c[(q/2+pat|0)%3]+(q%8<4?12:24)+(pat===3&&q===14?2:0);tone(hz(n),musT,bt*1.6,WAVE[e][0],(e<3?.022:.05)*vol)}
  if(q%4===0)tone(hz(c[0]-12),musT,bt*3.4,WAVE[e][1],(e<1?.03:.07)*vol);
  if(e>0&&q%8===4)noise(musT,.05,.05*vol);if(e>1&&q%8===0)tone(110,musT,.14,'sine',.13*vol,45);if(e>2&&q===0)for(const n of c)tone(hz(n),musT,bt*15,'sine',.022*vol);
  musT+=bt}}
setInterval(music,150);
