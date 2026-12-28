# modo cheater: menu, marcas de melhor resposta e respostas automáticas rodando sozinhas
import asyncio,json,sys
from playwright.async_api import async_playwright
E=json.load(open('teste/forma.json'));V=json.load(open('teste/v3.json'))
X=lambda g,s:g.evaluate('s=>__ev(s)',s)
W=int(sys.argv[1]) if len(sys.argv)>1 else 390
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        async def pg(st):
            c=await b.new_context(viewport={'width':W,'height':844 if W<700 else 768},has_touch=W<700,device_scale_factor=2 if W<700 else 1);g=await c.new_page();g.set_default_timeout(5000);g.on('pageerror',lambda e:er.append(str(e.stack)[:500]));g.on('console',lambda m:er.append('C '+m.text[:300]) if m.type=='error' else None)
            await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;localStorage.setItem('estudio-garagem-1',%s)}"%json.dumps(json.dumps(st)));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(300);await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(200);return g
        J=lambda g,s:X(g,f"(()=>{{const e=document.querySelector(`{s}`);if(!e)throw Error('sem {s}');e.click()}})()")
        foto=lambda g,k:g.screenshot(path=f'teste/fm_{k}.png')
        g=await pg({**E['c'],'pend':[]});await J(g,'[data-a=menu]');await J(g,'#dlg [data-a=cheatp]');await J(g,'#dlg [data-a=cheat]');await g.wait_for_timeout(300);await X(g,"document.querySelector('#dlg [data-a=cheat]').scrollIntoView()");await foto(g,'menuc');print('auto',await X(g,"[S.cheat,G.presetCh(S),ck('a_eq')]+''"))
        await J(g,'#dlg [data-a=chpre][data-x="0"]');await J(g,'#dlg [data-a=x]')
        await X(g,"(()=>{const a=S.esc.tu[0].al[1],b=S.esc.tu[0].al[2];S.pend=[{t:'ev',id:'es_hack',pid:a.id,n:a.n,q:b.id,o:b.n,c:500}];next()})()");await g.wait_for_timeout(300);await foto(g,'marca');print('marcas',await g.locator('#dlg .mlh').count());await J(g,'#dlg [data-a=ev]');await g.wait_for_timeout(100);await J(g,'#dlg [data-a=ok]')
        # agora sozinho, em ritmo acelerado
        for nv in(1,2):
            for nome,st in(('escola',E['c']),('cidade',V['c'])):
                g=await pg({**st,'cheat':1,'auto':nv,'pend':[],'cash':max(9e6,st['cash'])});r=await X(g,"""(()=>{let ab={},n=0,mx=0;const w0=S.week;while(S.week<w0+48*4&&!S.over){G.tick(S);const t=performance.now();next();mx=Math.max(mx,performance.now()-t);if(!S.dev&&!G.busy(S)&&S.week%30===0){const w=G.melhores(S,1)[0];if(w&&w.plat&&S.cash>5e4){w.name='Teste '+S.week;try{G.start(S,w)}catch(e){}}}if(S.dev?.ready){const m=G.melhorPreco(S,S.dev);G.release(S,m)}
                 let k=0;while(dlg.open&&k++<30){const p=S.pend[0];ab[p?.t]=(ab[p?.t]||0)+1;n++;if(p?.t==='forma'){G.autoForma(S)}S.pend.shift();close();next()}}return JSON.stringify({anos:G.year(S),abertas:ab,respondidas:S.alog?.length,mx:Math.round(mx),fim:S.over,ult:S.alog?.slice(0,3)})})()""");print(nv,nome,r)
                if nv==1 and nome=='escola': await J(g,'[data-a=menu]');await J(g,'#dlg [data-a=cheatp]');await J(g,'#dlg [data-a=autol]');await g.wait_for_timeout(200);await foto(g,'alog');await J(g,'#dlg [data-a=cheatp]');await J(g,'#dlg [data-a=x]');await g.wait_for_timeout(1500);await foto(g,'toast')
        print('ERROS',er);await b.close()
asyncio.run(main())
