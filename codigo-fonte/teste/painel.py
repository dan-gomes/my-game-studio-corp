# o painel do cheater na tela: cada chave, os pontos de partida, os controles e o que muda no jogo
import asyncio,json,sys
from playwright.async_api import async_playwright
V=json.load(open('teste/vida.json'));C=json.load(open('teste/v3.json'));F=json.load(open('teste/forma.json'))
OV="[...document.querySelectorAll('#dlg,#dlg *')].filter(e=>e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1&&!e.closest('.cats')&&getComputedStyle(e).display!=='inline'&&!(e.className==='stack'&&e.querySelector(':scope>.fpe'))).map(e=>(e.id||e.className+':'+e.textContent.slice(0,26))+' '+e.scrollWidth+'>'+e.clientWidth)"
X=lambda g,s:g.evaluate('s=>__ev(s)',s)
W=int(sys.argv[1]) if len(sys.argv)>1 else 390
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        async def pg(st):
            c=await b.new_context(viewport={'width':W,'height':844 if W<700 else 768},has_touch=W<700,device_scale_factor=2 if W<700 else 1);g=await c.new_page();g.set_default_timeout(5000);g.on('pageerror',lambda e:er.append(str(e.stack)[:500]));g.on('console',lambda m:er.append('C '+m.text[:300]) if m.type=='error' else None)
            await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;localStorage.setItem('estudio-garagem-1',%s)}"%json.dumps(json.dumps(st)));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(300);await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(200);await X(g,"spd=0;upd();S.pend=[];if(dlg.open)close()");return g
        J=lambda g,s:X(g,f"(()=>{{const e=document.querySelector(`{s}`);if(!e)throw Error('sem {s}');e.click()}})()")
        async def foto(g,k):
            o=await X(g,OV);await g.wait_for_timeout(250);print(k,o or 'ok',await X(g,"dlg.open?[dlg.scrollHeight,dlg.clientHeight]:0"));await g.screenshot(path=f'teste/pn{W}_{k}.png')
        st=C['c'];g=await pg({**st,'cheat':0});await J(g,'[data-a=menu]');await foto(g,'menu');await J(g,'#dlg [data-a=cheatp]');await foto(g,'0');await J(g,'#dlg [data-a=cheat]');await foto(g,'1')
        for a in ['jogo','din','vida','cidade','midia','escola','equipe','comp']:
            await g.evaluate(f"(()=>{{for(const d of document.querySelectorAll('#dlg details'))d.open=d.dataset.ar==='{a}'}})()");await g.wait_for_timeout(60);await g.evaluate(f"document.querySelector('#dlg [data-ar={a}]').scrollIntoView()");await foto(g,'a_'+a)
        # cada chave liga e desliga pela tela, e a lista continua aberta
        n=await X(g,"G.CHK.length");e=0
        for k in await X(g,"G.CHK"):
            a=await X(g,f"ck('{k}')");await J(g,f'#dlg [data-a=chk][data-x={k}]');c=await X(g,f"ck('{k}')");await J(g,f'#dlg [data-a=chk][data-x={k}]');d=await X(g,f"ck('{k}')");e+=(a==c)+(a!=d)
        print('chaves',n,'com defeito',e,'área aberta',await X(g,"[...arAb].join()"))
        await J(g,'#dlg [data-a=chpre][data-x="2"]');await foto(g,'2');print('sem limites',await X(g,"[S.cash,S.rp,S.vi.c,S.gas,S.cid.i].join()"));await J(g,'#dlg [data-a=chpre][data-x="0"]');print('voltou',await X(g,"[S.cash,S.rp].join()"),st['cash'],st['rp'])
        await g.evaluate("document.querySelector('#dlg [data-ar=vida]').open=true");await g.wait_for_timeout(60);await g.locator('#ch-idade').evaluate("e=>{e.value=25;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}");print('idade',await X(g,"G.idadeV(S)"));await J(g,'#dlg [data-a=chj][data-x^=cash]');print('caixa',await X(g,"S.cash"))
        await J(g,'#dlg [data-a=x]')
        # dicas: aparecem só onde estão ligadas
        async def tema(k):
            await X(g,"S.dev=S.job=S.port=S.build=null;S.cash=9e8;tab='studio';onde='estudio';paint()");await X(g,"A.new()");r=await X(g,"dlg.innerText.includes('Preencher o melhor')");await X(g,"close()");return r
        for v in(1,0): await X(g,f"S.cheat=1;G.chv(S).d_comb={v};store()");print('dica de combinação',v,await tema(v),'cartão',await X(g,"panel.innerText.includes('Cola: melhor jogo')"))
        for v in(1,0):
            await X(g,f"G.chv(S).d_cid={v};G.chv(S).a_cid=0;S.pend=[{{t:'disputa',k:'feira'}}];next()");print('dica de disputa',v,await g.locator('#dlg .mlh').count());await X(g,"S.pend=[];close()")
        await X(g,"G.chv(S).a_cid=1;S.pend=[{t:'disputa',k:'feira'},{t:'ev',id:'aumento',pid:S.staff.find(p=>p.m).id,n:S.staff.find(p=>p.m).n,v:100}];G.chv(S).a_eq=0;next()");print('responde só a cidade: sobrou',await X(g,"S.pend.map(p=>p.id||p.t).join()"),'aberta',await X(g,"dlg.open"))
        print('ERROS',er);await b.close()
asyncio.run(main())
