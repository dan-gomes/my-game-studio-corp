# a escolha do idioma: aparelho, botão, partida que continua, e nenhum erro. uso: idioma.py [largura]
import asyncio,sys,os
from playwright.async_api import async_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;U='file://'+os.path.abspath('web/teste.html');er=[]
def ok(c,t):
    print(('ok   ' if c else 'ERRO ')+t)
    if not c: er.append(t)
os.makedirs('/tmp/en',exist_ok=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        async def nova(loc,url=U,sem=None):
            c=await b.new_context(viewport={'width':W,'height':844 if W<700 else 768},locale=loc);g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e.stack)[:500]));g.on('console',lambda m:er.append('console '+m.text) if m.type=='error' else None)
            if sem: await g.add_init_script(sem)
            await g.goto(url,wait_until='domcontentloaded');await g.wait_for_timeout(400);return c,g
        tx=lambda g:g.evaluate('document.getElementById("panel").innerText')
        c,g=await nova('en-US');ok('Create my company' in await tx(g) or 'company' in await tx(g),'aparelho em inglês começa em inglês');ok(await g.evaluate('document.documentElement.lang')=='en','lang=en');ok(await g.evaluate('document.querySelector(".gear").getAttribute("aria-label")')=='Game menu','rótulos da página');await g.screenshot(path='/tmp/en/t_en.png');await c.close()
        c,g=await nova('fr-FR',U+'#pt');ok('Criar minha empresa' in await tx(g),'link com #pt abre em português');await c.close()
        c,g=await nova('pt-BR',U+'#en');ok('Criar minha empresa' not in await tx(g),'link com #en abre em inglês');await c.close()
        c,g=await nova('pt-PT');ok('Criar minha empresa' in await tx(g),'aparelho em português começa em português');await g.screenshot(path='/tmp/en/t_pt.png')
        X=lambda s:g.evaluate('s=>__ev(s)',s)
        await X("document.querySelector('[data-a=nova]').click()");await g.fill('#nm','Games Dani');await X("(()=>{for(const a of['psegue','psegue','begin'])document.querySelector('[data-a='+a+']').click()})()");await g.wait_for_timeout(300)
        await X("(()=>{spd=0;S.cash=1e7;for(let k=0;k<200;k++){S.pend=[];G.tick(S)}S.pend=[];close();store();paint()})()");a=await X("JSON.stringify([S.week,S.studio,S.cash,S.id])")
        await X("menu()");await g.wait_for_timeout(200);await g.screenshot(path='/tmp/en/menu_pt.png')
        async with g.expect_navigation(): await g.click('#dlg [data-a=idi][data-x=en]')
        await g.wait_for_timeout(600);ok(await X("JSON.stringify([S.week,S.studio,S.cash,S.id])")==a,'a partida continua a mesma '+a);ok(await X('IDI')=='en','trocou para inglês');ok(await X('T')is None,'volta direto para a partida, não para o menu');await g.screenshot(path='/tmp/en/jogo_en.png')
        await X("(()=>{S.cash=1e7;for(let k=0;k<96;k++){S.pend=[];G.tick(S)}S.pend=[];close();store();paint();menu()})()");await g.wait_for_timeout(200);await g.screenshot(path='/tmp/en/menu_en.png')
        async with g.expect_navigation(): await g.click('#dlg [data-a=idi][data-x=pt]')
        await g.wait_for_timeout(500);ok(await X('IDI')=='pt' and await X('S.week')==296,'volta para o português na mesma semana');await c.close()
        # quem começa em inglês, sem escolher nada, volta em inglês
        c,g=await nova('en-US');X=lambda s:g.evaluate('s=>__ev(s)',s);await X("document.querySelector('[data-a=nova]').click()");await g.fill('#nm','Games Dani');await X("(()=>{for(const a of['psegue','psegue','begin'])document.querySelector('[data-a='+a+']').click()})()");await g.wait_for_timeout(300);await X("store()");await g.reload();await g.wait_for_timeout(500);ok(await g.evaluate('IDI')=='en' and 'Continue' in await tx(g),'quem começou em inglês reabre em inglês');await c.close()
        # quem já jogava, em um aparelho em inglês, não troca de idioma sozinho
        c,g=await nova('en-US',U,"if(!localStorage.getItem('estudio-garagem-1'))localStorage.setItem('estudio-garagem-1','{}')");ok(await g.evaluate('IDI')=='pt','quem já tem partida continua em português');await c.close()
        # página que não deixa criar um script no lugar: vale o plano B (blob) e o C (eval)
        h=open('web/teste.html',encoding='utf8').read();k=h.rindex('<script>')
        for n,csp in [('blob',"script-src 'nonce-x' blob:"),('eval',"script-src 'nonce-x' 'unsafe-eval'")]:
            open('web/plano.html','w',encoding='utf8').write(h[:k].replace('<title>','<meta http-equiv="Content-Security-Policy" content="'+csp+'"><title>',1)+'<script nonce="x">'+h[k+8:])
            c=await b.new_context(viewport={'width':W,'height':800},locale='en-US');g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));await g.goto('file://'+os.path.abspath('web/plano.html'));await g.wait_for_timeout(700);ok('company' in await tx(g),'plano '+n+' funciona');await c.close()
        os.remove('web/plano.html')
        await b.close()
    print('ERROS',er)
asyncio.run(main())
