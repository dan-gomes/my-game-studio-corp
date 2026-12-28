# a escolha do idioma: aparelho, botão, partida que continua, e nenhum erro. uso: idioma.py [largura]
import asyncio,sys,os,json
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
        sv=json.dumps({**json.loads(await X('JSON.stringify(S)')),'idi':'en'});nav=[];g.on('framenavigated',lambda f:nav.append(f.url));await g.click('#dlg [data-a=idi][data-x=en]')
        await g.wait_for_timeout(600);ok(await X("JSON.stringify([S.week,S.studio,S.cash,S.id])")==a,'a partida continua a mesma '+a);ok(await X('IDI')=='en','trocou para inglês');ok(await X('T')is None,'volta direto para a partida, não para o menu');await g.screenshot(path='/tmp/en/jogo_en.png')
        await X("(()=>{S.cash=1e7;for(let k=0;k<96;k++){S.pend=[];G.tick(S)}S.pend=[];close();store();paint();menu()})()");await g.wait_for_timeout(200);await g.screenshot(path='/tmp/en/menu_en.png')
        await g.click('#dlg [data-a=idi][data-x=pt]')
        await g.wait_for_timeout(500);ok(await X('IDI')=='pt' and await X('S.week')==296,'volta para o português na mesma semana');ok(nav==[],'a página não recarrega: há aparelhos que recusam')
        # muitas trocas seguidas: o tempo não acelera, um toque vale por um, e nada da rodada anterior continua vivo
        async def ritmo():
            await X("(()=>{close();S.pend=[];S.cash=1e9;spd=2;acc=0;window.__n=0;const t=G.tick;if(!t.c){G.tick=s=>{window.__n++;const r=t(s);s.pend=[];return r};G.tick.c=1}})()");await g.wait_for_timeout(4000);n=await g.evaluate('__n');await X("(()=>{spd=0;S.pend=[];close();paint()})()");return n
        await ritmo();r1=await ritmo() # a primeira vez passa pelo aviso de época nova
        for k in range(10):
            await X("A.idi(IDI==='pt'?'en':'pt')");await g.wait_for_timeout(350)
        r2=await ritmo();ok(abs(r1-r2)<=1,f'o tempo anda igual depois de dez trocas: {r1} e {r2} semanas');ok(await g.evaluate("document.querySelectorAll('#jogo').length+','+document.querySelectorAll('#app').length+','+document.querySelectorAll('dialog').length")=='1,1,1','a página continua com uma peça de cada')
        o=await X('O.som');await X("menu()");await X("A.opcoes()");await g.wait_for_timeout(200);await g.click('#dlg [data-a=opt][data-x=som]');await g.wait_for_timeout(150);ok(await X('O.som')!=o,'um toque vale por um');await g.keyboard.press('Escape');await g.wait_for_timeout(200)
        for k in ['som']: await X("(O.som=1,close(),onde='estudio',tab='team',paint())")
        await X("A.idi(IDI==='pt'?'en':'pt')");await g.wait_for_timeout(400);ok(await X('tab')=='team','volta para a mesma aba');await c.close()
        # aparelho que não deixa guardar nada: a troca vale na hora mesmo assim
        SEM="Object.defineProperty(window,'localStorage',{get(){throw new DOMException('bloqueado','SecurityError')}});Object.defineProperty(window,'sessionStorage',{value:{vida:1,mu:1}});"
        c,g=await nova('pt-BR',U,SEM);await g.click('#panel [data-a=idi][data-x=en]');await g.wait_for_timeout(500);ok('Start my company' in await tx(g) and await g.get_attribute('#panel [data-a=idi][data-x=en]','aria-pressed')=='true','troca sem armazenamento');await c.close()
        # partida em inglês só na conta: o aparelho novo, em português, abre em inglês
        NUV=SEM+"window.claude={use:async n=>n==='user'?{id:async()=>'eu'}:{doc:c=>({get:async()=>({exists:c.endsWith('/save'),metadata:{},data:()=>window.__salvo}),set:async()=>{}})}};window.__salvo=JSON.parse("+__import__('json').dumps(sv)+");"
        c,g=await nova('pt-BR',U,NUV);await g.wait_for_timeout(900);ok('Games Dani' in await tx(g) and 'Continue' in await tx(g),'a partida da conta traz o idioma dela');await g.click('#panel [data-a=idi][data-x=pt]');await g.wait_for_timeout(900);ok('Continuar' in await tx(g),'e a escolha da pessoa vale mais');await c.close()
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
