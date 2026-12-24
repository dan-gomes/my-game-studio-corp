# cópia da página com uma porta de teste para ler e mudar o estado
s=open('web/index.html',encoding='utf8').read();i=s.rindex('}\n</script>');# os testes antigos não respondem à pergunta "quem é você": a vida começa sozinha, a não ser que o teste peça
hook="{const u=G.up;G.up=s=>{const r=u(s);if(r&&!sessionStorage.vida)r.pend=r.pend.filter(p=>p.h!=='A sua vida ficou maior');if(r)r.pend=r.pend.filter(p=>p.h!=='A vida ganhou outros caminhos'&&(sessionStorage.amor||p.t!=='vpref'));if(r&&!sessionStorage.amor&&r.vi)r.vi.pf=r.vi.pf||'t';if(r&&!r.vi&&!sessionStorage.vida&&!r.over){r.pend=r.pend.filter(p=>p.t!=='vnova');G.criaVida(r,{a:30});r.vi.nx=1e9}return r};const n=G.vidaNova;G.vidaNova=S=>{if(sessionStorage.vida)return n(S);G.criaVida(S,{a:20}).nx=1e9}}"
j=s.index('</script>',s.index('<script id="logic">'));s=s[:j]+hook+s[j:];i=s.rindex('}\n</script>')
open('web/teste.html','w',encoding='utf8').write(s[:i]+'window.__ev=s=>eval(s);}\n</script>'+s[i+len('}\n</script>'):])
