# o mapa do mundo na tela: abrir, tocar, viajar, histórias, gente, livro, pergunta com cena, criação com a palavra e epílogo
import asyncio,json,sys
from playwright.async_api import async_playwright
C=json.load(open('teste/v3.json'));VI=json.load(open('teste/vida.json'));W=int(sys.argv[1]) if len(sys.argv)>1 else 390
X=lambda g,s:g.evaluate('s=>__ev(s)',s)
OV="[...document.querySelectorAll('#dlg,#dlg *,#panel *,#lug,#lug button')].filter(e=>e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1&&!e.closest('.cats')&&getComputedStyle(e).display!=='inline'&&!(e.className==='stack'&&e.querySelector(':scope>.fpe'))).map(e=>(e.id||e.className+':'+e.textContent.slice(0,26))+' '+e.scrollWidth+'>'+e.clientWidth)"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        async def pg(st,**k):
            c=await b.new_context(viewport={'width':W,'height':844 if W<700 else 768},has_touch=W<700,device_scale_factor=2 if W<700 else 1);g=await c.new_page();g.set_default_timeout(6000);g.on('pageerror',lambda e:er.append(str(e.stack)[:600]))
            js="if(!sessionStorage.ok){sessionStorage.ok=1;sessionStorage.mu=1;"+''.join(f"sessionStorage.{a}=1;" for a in k)+("localStorage.setItem('estudio-garagem-1',%s)"%json.dumps(json.dumps(st)) if st else '')+"}"
            await g.add_init_script(js);await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(400);return g
        J=lambda g,s:X(g,f"(()=>{{const e=document.querySelector(`{s}`);if(!e)throw Error('sem {s}');e.click()}})()")
        n=[0]
        async def foto(g,k,ms=350):
            await g.wait_for_timeout(ms);o=await X(g,OV);print(k,o or 'ok');await g.screenshot(path=f'teste/mu{W}_{k}.png')
        st=C['c'];g=await pg(st,v14=1);await J(g,'[data-a=jogar]');await foto(g,'0v14');await J(g,'#dlg [data-a=vermu]');await foto(g,'1mapa',700)
        print('mundo',await X(g,"[S.mu.s,S.mu.g.length,S.mu.cr.length,G.mundo(S).forma,S.v].join()"))
        await X(g,"spd=0;S.vi.c=9e6;S.vi.ho=6;0");k=await X(g,"G.mundo(S).cs.findIndex(c=>!S.mu.vi.includes(c.k))")
        await X(g,f"selMu='c{k}';centraM({k});paint()");await foto(g,'2desc');await J(g,'#panel [data-a=muvai]');await foto(g,'3chegou');await J(g,'#dlg [data-a=ok]');await X(g,f"selMu='c{k}';paint()");await foto(g,'4cidade')
        z=await X(g,"G.mundo(S).lu.findIndex((l,i)=>MAPU.vejoL(i))")
        if z>=0:await X(g,f"selMu='l{z}';{{const l=G.mundo(S).lu[{z}],[a,b]=MAPU.P(l.x+.5,l.y+.5,0);camM.x=a;camM.y=b;camM.z*=1.5}}paint()");await foto(g,'5lugar')
        # toque de verdade no mapa
        h=await X(g,"(()=>{selMu=null;centraM(S.mu.ci);mapaD();const q=hitM.find(q=>q[0]==='c'+S.mu.ci),r=cm.getBoundingClientRect(),k=cm.width/r.width;return[r.left+q[1]/k,r.top+q[2]/k]})()");await g.mouse.click(h[0],h[1]);await g.wait_for_timeout(150);print('toque',await X(g,"selMu"))
        # as quatro áreas em uma pergunta, com cena e consequência
        for a in 'afec':
            r=await X(g,f"(()=>{{S.pend=[];close();S.vi.pf='t';if('{a}'==='a'&&!G.parV(S.vi))G.comecaNam(S,G.candV(S));for(let i=0;i<60;i++){{S.mu.f=S.mu.f.filter(f=>f.a!=='{a}');if(G.proxMu(S,'{a}'))break}}const p=S.pend[0];next();return p?[p.ce,p.tt,dlg.open].join(' | '):'nada'}})()");print(a,r);await foto(g,'p_'+a,500)
            if await X(g,"dlg.open"):
                await X(g,"[...dlg.querySelectorAll('[data-a=ev]')].find(b=>!b.disabled).click()");await foto(g,'r_'+a,500)
                for _ in range(4):
                    if await X(g,"dlg.open&&!!dlg.querySelector('[data-a=ok]')"):await J(g,'#dlg [data-a=ok]');await g.wait_for_timeout(60)
        await X(g,"S.pend=[];close();MAIS.onde('mundo');MAIS.tabm('fios')");await foto(g,'6fios');await X(g,"MAIS.tabm('gente')");await foto(g,'7gente');await X(g,"MAIS.mugente(S.mu.f[0].A)");await foto(g,'8pessoa');await X(g,"close();MAIS.tabm('livro')");await foto(g,'9livro');await X(g,"MAIS.museg('mundo')");await foto(g,'9mundo')
        await X(g,"S.cheat=1;G.chv(S);G.aplicaCh(S,2);MAPU.limpa();MAIS.tabm('mapa');camM.z=0;paint()");await foto(g,'10nevoa',600);await X(g,"MAIS.tabm('fios')");await foto(g,'11cheat')
        # epílogo
        await X(g,"(()=>{for(let i=0;i<9;i++)S.mu.li.push([1990+i*3,'f','Alguém fez alguma coisa importante, e você estava lá.',S.mu.g[0].i,1,'ff_feito']);S.vi.fim=null;G.partida(S);S.pend=S.pend.filter(p=>p.t==='vfim');onde='vida';paint();next()})()");await foto(g,'12fim',600)
        # criação
        g=await pg(None);await J(g,'[data-a=nova]');await foto(g,'13cria',500);s1=await X(g,"$('sem').value");await J(g,'[data-a=musem]');await foto(g,'14cria2',400);s2=await X(g,"$('sem').value");print('palavras',s1,'→',s2,s1!=s2);await X(g,"$('sem').value='cacto azul';$('sem').dispatchEvent(new Event('input',{bubbles:true}))");await g.wait_for_timeout(400);print(await X(g,"$('mures').textContent"));await J(g,'[data-a=psegue]');await J(g,'[data-a=psegue]');await J(g,'[data-a=begin]');await g.wait_for_timeout(400);print('nasceu',await X(g,"S.mu.s+' '+S.v+' '+S.mu.g.length+' '+S.nr"))
        print(er or 'sem erros');await b.close()
asyncio.run(main())
