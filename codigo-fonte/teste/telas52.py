# abre todas as telas novas da 5.2 em várias larguras, usa os botões e confere estouros e erros
import asyncio,json,sys
from playwright.async_api import async_playwright
E=json.load(open('teste/e52.json'));WS=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '390').split(',')];KS=(sys.argv[2] if len(sys.argv)>2 else 'b').split(',');FOTO=len(sys.argv)>3
OV="[...document.querySelectorAll('#dlg,#panel,#dlg .b,#panel .b,#dlg .chips button,#panel .chips button,#panel .card,#dlg .card,.slg button,.turma button,.four div,.seg button,.lug')].filter(e=>e.offsetParent!==null&&e.scrollWidth>e.clientWidth+2).map(e=>(e.className||e.id||e.tagName)+':'+e.textContent.slice(0,24)+' '+e.scrollWidth+'>'+e.clientWidth)"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        for w in WS:
          for K in KS:
            H=800 if w<900 else 760;c=await b.new_context(viewport={'width':w,'height':H});g=await c.new_page();g.on('pageerror',lambda e:er.append(f'{w}{K} '+str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' and 'ERR_' not in m.text else None)
            await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;localStorage.setItem('estudio-garagem-1',%s)}"%json.dumps(json.dumps(E[K])));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(500)
            await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(250);ev=lambda s:g.evaluate("s=>__ev(s)",s);await ev('spd=0')
            async def foto(n,alto=False):
                await g.wait_for_timeout(120);ov=await g.evaluate(OV)
                if ov: print(w,K,n,ov[:4])
                if FOTO:
                    if alto:
                        h=await g.evaluate("Math.min(2300,(document.querySelector('#dlg[open] .stack')?.scrollHeight||document.querySelector('#panel').scrollHeight+(innerWidth<860?380:0))+70)");await g.set_viewport_size({'width':w,'height':max(H,h)});await g.wait_for_timeout(200)
                    await g.screenshot(path=f'teste/n{w}{K}_{n}.png')
                    if alto: await g.set_viewport_size({'width':w,'height':H})
            fecha=lambda:ev("close();W=C=null;paint()")
            await foto('estudio');await ev("O.vista='salas';paint()");await foto('andar');await ev("O.vista='cima';paint()")
            for t in ['salas','eqs','rot','gente','dia','dec']: await ev(f"A.seg('team:{t}')");await foto('eq_'+t,True)
            for t in ['gos','mt','tec']: await ev(f"tab='lab';A.seg('lab:{t}')");await foto('lab_'+t,True)
            await ev("A.tab('studio')")
            k=await ev("Object.keys(S.sl)[0]||''")
            if k: await ev(f"salaDlg('{k}')");await foto('sala',True);await fecha()
            nk=await ev("Object.keys(G.SAL).find(k=>!S.sl[k])||''")
            if nk: await ev(f"slJ=0;salaDlg('{nk}')");await foto('sala_nova',True);await fecha()
            if await ev("S.fr.length"): await ev("frVer(S.fr[0].i)");await foto('eq_ver',True);await ev("A.frmd('novo')");await fecha()
            await ev("if(G.podeEq(S).length>2){NF={li:G.podeEq(S)[0].id,eq:[G.podeEq(S)[1].id],md:'livre',or:1};frNova()}");await foto('eq_nova',True);await fecha()
            await ev("S.dev=S.port=S.job=S.build=null;MTn={n:'Trovão',ar:['g'],ab:0};mtNovo()");await foto('mt_novo',True);await fecha()
            await ev("bicoDlg()");await foto('bico',True);await ev("A.bico(0)");await foto('fazendo_bico');await ev("S.job=null;paint()")
            # um jogo novo, do começo ao fim, com pistas, motor e publicadora
            await ev("A.new();A.ideia();A.wpub('J');A.wn();A.wp(G.plats(S)[0]);A.wn()");await foto('foco',True);await ev("S.rp+=50;A.wgpq();A.wgpq();A.wn();A.wn()");await ev("A.wpb(G.ofertasP(S,W)[0]?.id||'')");await foto('nome',True);await ev("S.cash+=1e6;wiz(1);A.go()")
            for i in range(5): await ev("G.tick(S);S.pend=[]")
            await ev("tab='studio';paint()");await foto('producao',True);await ev("A.teste()");await foto('teste1',True);await ev("A.tsg('pub')");await foto('teste2',True);await ev("if(S.dev.te.mx){A.tsm(0);A.tsp(1)}");await foto('teste3');await fecha()
            await ev("S.pend=[];S.games[0].bv=9;gameDlg(S.games[0].wk+'|'+S.games[0].name)");await foto('ficha',True);await fecha()
            await ev("per(1)");await foto('pessoa',True);await fecha();await ev("S.dev.ready=true;mk_=0;A.mk()");await foto('divulgar',True);await fecha()
            await ev("S.pend=[{t:'v15'}];next()");await foto('v15');await ev("A.cxabre()");await foto('caixa');await ev("cartaV_(S.cx.l[0].i)");await foto('carta',True)
            await ev("close();O.vista='cima';A.tab('studio')");await foto('fim')
        print('erros',list(dict.fromkeys(er))[:10]);await b.close()
asyncio.run(main())
