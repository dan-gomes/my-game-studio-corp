# abre cada tipo de carta e fotografa; confere se nada estoura a largura
import asyncio,json,sys
from playwright.async_api import async_playwright
E=json.load(open('teste/e52.json'));K=sys.argv[1] if len(sys.argv)>1 else 'g';WS=[int(x) for x in (sys.argv[2] if len(sys.argv)>2 else '390').split(',')];SO=sys.argv[3].split(',') if len(sys.argv)>3 else None
OV="[...document.querySelectorAll('#dlg,#dlg .papel,#dlg .b,#panel')].filter(e=>e.offsetParent!==null&&e.scrollWidth>e.clientWidth+2).map(e=>(e.className||e.id)+' '+e.scrollWidth+'>'+e.clientWidth)"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        for w in WS:
            c=await b.new_context(viewport={'width':w,'height':800 if w<900 else 760},device_scale_factor=1);g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else None)
            await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;localStorage.setItem('estudio-garagem-1',%s)}"%json.dumps(json.dumps(E[K])));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(700)
            await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(300);await g.evaluate("__ev('spd=0')")
            await g.evaluate("__ev('correio()')");await g.wait_for_timeout(900);await g.screenshot(path=f'teste/cx{w}_lista.png')
            ids=await g.evaluate("__ev('S.cx.l.map(l=>[l.i,l.k,l.pa,l.an])')")
            for i,k,pa,an in ids:
                if SO and k not in SO: continue
                await g.evaluate(f"__ev('cartaV_({i})')");await g.wait_for_timeout(60);ov=await g.evaluate(OV)
                if ov: print(w,k,pa,ov)
                if SO: 
                    h=await g.evaluate("document.querySelector('#dlg .stack').scrollHeight+60");await g.set_viewport_size({'width':w,'height':min(1700,h)});await g.wait_for_timeout(150);await g.screenshot(path=f'teste/cx{w}_{k}.png');await g.set_viewport_size({'width':w,'height':800})
                n=await g.locator('#dlg [data-a=cxr]').count()
                if n:
                    await g.locator('#dlg [data-a=cxr]').nth(i%n).evaluate("e=>e.click()");await g.wait_for_timeout(20)
        print('cartas',len(ids),'erros',list(dict.fromkeys(er))[:8]);await b.close()
asyncio.run(main())
