/* escolhe o idioma antes de o jogo começar. O jogo original está em português; o pacote de trocas traz o texto em inglês.
   A ordem é: o que a pessoa escolheu, o que o link pede (#en ou #pt), o idioma da partida guardada (as antigas são em português) e, por fim, o do aparelho. */
(function(){
 var D=document,W=window,N=W.Nativo||null,q=function(i){return D.getElementById(i)},ler=function(k){try{return JSON.parse((N?N.ler(k):W.localStorage.getItem(k))||'null')}catch(e){return null}};
 var o=ler('estudio-garagem-opcoes'),L=o&&o.li,m;
 if(!L){m=/^#(pt|en)$/.exec(W.location.hash||'');if(m)L=m[1]}
 if(!L){m=ler('estudio-garagem-1');L=m?m.idi||'pt':/^pt/i.test(W.navigator.language||'pt')?'pt':'en'}
 var A=q('logic').textContent,B=q('ui').textContent,E=q('en').textContent,P=null;
 ['logic','ui','en'].forEach(function(i){var e=q(i);if(e)e.parentNode.removeChild(e)});
 var troca=function(s,p){var r=[],i=0,k=0;for(;k<p.length;k+=3){r.push(s.substr(i,p[k]),p[k+2]);i+=p[k]+p[k+1]}r.push(s.slice(i));return r.join('')};
 /* Trocar de idioma não recarrega a página, porque o app de Android e algumas janelas recusam. A tela volta ao que era
    antes de o jogo começar, os relógios da rodada anterior param e o jogo começa de novo com a mesma partida. */
 var pecas=['app','dlg'].map(function(i){return[i,q(i).cloneNode(true)]}),rodada=0,relogios=[];
 function roda(L,volta){
  var g=++rodada,a=A,b=B,vivo=function(f){return function(){if(g===rodada)return f.apply(this,arguments)}};
  relogios.forEach(function(i){W.clearInterval(i)});relogios=[];
  if(L!=='en')L='pt';W.IDI=L;D.documentElement.lang=L==='en'?'en':'pt-BR';
  if(L==='en'){P=P||JSON.parse(E);var T=P[2];a=troca(a,P[0]);b=troca(b,P[1]);
   [].forEach.call(D.querySelectorAll('[aria-label]'),function(e){var t=T[e.getAttribute('aria-label')];if(t)e.setAttribute('aria-label',t)});
   [].forEach.call(D.querySelectorAll('.hud span'),function(e){var t=T[e.textContent];if(t)e.textContent=t})}
  W.MGSC={vivo:vivo,viva:function(){return g===rodada},volta:volta||null,
   st:function(f,t){return W.setTimeout(vivo(f),t)},si:function(f,t){var i=W.setInterval(vivo(f),t);relogios.push(i);return i},ra:function(f){return W.requestAnimationFrame(vivo(f))},
   idioma:function(x,d){W.setTimeout(function(){if(g!==rodada)return;pecas.forEach(function(p){var e=q(p[0]);e.parentNode.replaceChild(p[1].cloneNode(true),e)});roda(x,d)},0)}};
  /* o caminho normal é um script na própria página. Se ela não deixar, tenta de outros dois jeitos */
  var c='window.IDIOK='+g+';(function(MGSC,setTimeout,setInterval,requestAnimationFrame){'+a+'\n'+b+'\n})(MGSC,MGSC.st,MGSC.si,MGSC.ra);',v=q('jogo');
  if(v)v.parentNode.removeChild(v);
  var poe=function(u){var s=D.createElement('script');s.id='jogo';if(u)s.src=u;else s.textContent=c;D.body.appendChild(s);return s},rest=function(){(0,eval)(c)};
  poe();if(W.IDIOK===g)return;
  v=q('jogo');v.parentNode.removeChild(v);
  try{poe(URL.createObjectURL(new Blob([c],{type:'text/javascript'}))).onerror=rest}catch(e){rest()}
 }
 roda(L);
})();
