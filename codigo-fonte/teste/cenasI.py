# folha com os cenários da infância, em épocas diferentes
import asyncio,json
from playwright.async_api import async_playwright
E=json.load(open('teste/vida.json'))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=await b.new_page(viewport={'width':1480,'height':1260});er=[];g.on('pageerror',lambda e:er.append(str(e)))
        await g.add_init_script("localStorage.setItem('estudio-garagem-1',%s)"%json.dumps(json.dumps(E['b'])));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'));await g.wait_for_timeout(400)
        await g.evaluate("""s=>__ev(s)""","""(()=>{if(!S.vi.nm)G.nmV(S.vi);S.vi.nm.amg='Bia';const l=[['nascer',0,1950],['parede',3,1956],['avocolo',6,1978],['tv',7,1994],['tela',5,2016],['caderno',10,1975],['micro',13,1985],['mundo',12,2018],['prof',9,1983],['ultimoano',17,2004],['arvore',8,1980],['mar',7,1979],['dono',11,1984],['banda',15,1983],['noite_acamp',11,1990],['bailei',16,1984]];document.body.innerHTML='<div id=\"fo\" style=\"display:grid;grid-template-columns:repeat(4,1fr);gap:8px;background:#fff;padding:8px\">'+l.map(([i,a,y])=>cenaI(i,a,y)+'').join('')+'</div>';document.querySelectorAll('canvas').forEach(c=>{c.style.cssText='width:100%;height:auto;max-height:none'});cenas()})()""")
        await g.wait_for_timeout(400);await g.locator('#fo').screenshot(path='teste/cenasI.png');print(er);await b.close()
asyncio.run(main())
