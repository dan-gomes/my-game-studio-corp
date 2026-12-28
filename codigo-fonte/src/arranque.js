/* escolhe o idioma antes de o jogo começar. O jogo original está em português; o pacote de trocas traz o texto em inglês.
   A ordem é: o que a pessoa escolheu, o que o link pede (#en ou #pt), o idioma da partida guardada (as antigas são em português) e, por fim, o do aparelho. */
(function(){
 var D=document,W=window,N=W.Nativo||null,q=function(i){return D.getElementById(i)},ler=function(k){try{return JSON.parse((N?N.ler(k):W.localStorage.getItem(k))||'null')}catch(e){return null}};
 var o=ler('estudio-garagem-opcoes'),L,m;
 /* o nome da janela guarda a troca feita agora mesmo, para o caso de o aparelho ainda estar gravando a escolha */
 try{m=/^idioma:(pt|en)$/.exec(W.name||'')}catch(e){}
 L=m?m[1]:o&&o.li;
 if(!L){m=/^#(pt|en)$/.exec(W.location.hash||'');if(m)L=m[1]}
 if(!L){m=ler('estudio-garagem-1');L=m?m.idi||'pt':/^pt/i.test(W.navigator.language||'pt')?'pt':'en'}
 if(L!=='en')L='pt';W.IDI=L;
 var a=q('logic').textContent,b=q('ui').textContent;
 var troca=function(s,p){var r=[],i=0,k=0;for(;k<p.length;k+=3){r.push(s.substr(i,p[k]),p[k+2]);i+=p[k]+p[k+1]}r.push(s.slice(i));return r.join('')};
 if(L==='en'){var P=JSON.parse(q('en').textContent),T=P[2];a=troca(a,P[0]);b=troca(b,P[1]);D.documentElement.lang='en';
  [].forEach.call(D.querySelectorAll('[aria-label]'),function(e){var t=T[e.getAttribute('aria-label')];if(t)e.setAttribute('aria-label',t)});
  [].forEach.call(D.querySelectorAll('.hud span'),function(e){var t=T[e.textContent];if(t)e.textContent=t})}
 ['logic','ui','en'].forEach(function(i){var e=q(i);if(e)e.parentNode.removeChild(e)});
 /* o caminho normal é um script na própria página. Se ela não deixar, tenta de outros dois jeitos */
 var poe=function(c,u){var s=D.createElement('script');if(u)s.src=u;else s.textContent=c;D.body.appendChild(s);return s},fim=';window.IDIOK=1;';
 poe(a+fim);if(W.IDIOK){poe(b);return}
 var tudo=a+'\n'+b,rest=function(){(0,eval)(tudo)};
 try{var s=poe('',URL.createObjectURL(new Blob([tudo+fim],{type:'text/javascript'})));s.onerror=rest}catch(e){rest()}
})();
