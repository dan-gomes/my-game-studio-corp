# toca no que acontece na rua, nas surpresas do estúdio e de casa, e usa o sino. uso: rua.py largura
import asyncio,json,sys
from playwright.async_api import async_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;H={320:640,390:844,820:1100,1366:768}.get(W,844);E=json.load(open('teste/v3.json'))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        c=await b.new_context(viewport={'width':W,'height':H},has_touch=W<900,device_scale_factor=2);g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e.stack)[:400]));g.on('console',lambda m:er.append('C '+m.text[:300]) if m.type=='error' else None)
        await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;sessionStorage.v13=1;localStorage.setItem('estudio-garagem-1',%s)}"%json.dumps(json.dumps(E['e'])));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(300)
        X=lambda s:g.evaluate('s=>__ev(s)',s);bad=[]
        async def larg(n):
            r=await g.evaluate("()=>[...document.querySelectorAll('#panel,#dlg[open] .stack')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className+e.scrollWidth+'>'+e.clientWidth)")
            if r:bad.append((n,r))
        await g.evaluate("document.querySelector('.start [data-a=jogar]').click()");await g.wait_for_timeout(300)
        for i in range(12):
            if await X("dlg.open&&dlg.textContent.includes('ficou mais calmo')"):break
            await X("(()=>{const b=dlg.querySelector('[data-a=ok],[data-a=ev],[data-a=disp],[data-a=vot],[data-a=x]');if(b)b.click();else next()})()");await g.wait_for_timeout(80)
        print('aviso da versão',await X("dlg.open&&dlg.textContent.includes('ficou mais calmo')"));await larg('v13');await X("S.pend=[];close();spd=0;onde='cidade';paint()");await g.wait_for_timeout(500)
        # a rua: abre pelo mapa e pela lista
        await X("S.cid.ac=[];for(const k of ['feira','fogo','ovni','fila'])G.nasceR(S,k);S.cid.tp={k:'turismo',w:S.week,z:S.week+20};S.cash=9e8;S.cid.i=90;paint()");await g.wait_for_timeout(900);await larg('painel')
        n0=await X("S.cid.nac||0")
        for q in range(4):
            if q%2==0:
                await X("(()=>{const p=S.cid.ac[0];cam.x=p.x+.5;cam.y=p.y+.5;paint();vila()})()");await g.wait_for_timeout(500)
                bx=await g.locator('#cc').bounding_box();m=await X("(()=>{const r=ruaH.find(r=>r[3]===S.cid.ac[0]);return r&&[r[0]/cc.width,r[1]/cc.height]})()")
                await g.mouse.click(bx['x']+m[0]*bx['width'],bx['y']+m[1]*bx['height'])
            else:await g.click('#panel [data-a=ruav] >> nth=0')
            await g.wait_for_timeout(300);ab=await X("dlg.open&&!!dlg.querySelector('canvas.rua')");await larg('conversa');t=await g.locator('#dlg h2').inner_text();await g.click('#dlg [data-a=ruao]:not([disabled]) >> nth=%d'%(q%2));await g.wait_for_timeout(250);print('rua',ab,t,'|',await g.locator('#toast').inner_text(),'| fechou',not await X("dlg.open"))
        print('contou',await X("S.cid.nac")-n0,'restam',await X("S.cid.ac.length"))
        # o tempo passa e a rua se renova sozinha
        await X("spd=2");await g.wait_for_timeout(9000);await X("spd=0;S.pend=[];if(dlg.open)close()");print('na rua agora',await X("S.cid.ac.map(p=>p.k).join()"))
        # surpresas: todas as do estúdio e de casa desenham e respondem
        for o,l,cv in (('estudio','SURP','#cv'),('vida','SURC','#ch')):
            if o=='vida' and not await X('!!S.vi'):continue
            await X(f"onde='{o}';paint()");await g.wait_for_timeout(250);n=0
            for k in await X(f"Object.keys(G.{l})"):
                await X(f"(S.pend=[],dlg.open&&close(),{'S' if o=='estudio' else 'S.vi'}.sp={{k:'{k}',w:S.week,z:S.week+7,x:Math.random()}})");await X("spd=1;draw()" if o=='estudio' else "casaD()")
                bx=await g.locator(cv).bounding_box();m=await X("surpH" if o=='estudio' else "[surpC[0]/ch.width,surpC[1]/ch.height]")
                if o=='estudio':
                    # o caminho de volta: do ponto da sala para a tela
                    z=await X("(()=>{const r=cv.getBoundingClientRect(),st=getComputedStyle(cv),f=st.objectFit==='contain'?Math.min(r.width/208,r.height/132):Math.max(r.width/208,r.height/132),[a,b]=st.objectPosition.split(' ').map(v=>parseFloat(v)/100);return[r.left+(r.width-208*f)*a+surpH[0]*f,r.top+(r.height-132*f)*b+surpH[1]*f]})()")
                else:z=[bx['x']+m[0]*bx['width'],bx['y']+m[1]*bx['height']]
                await X("spd=0");await g.mouse.click(*z);await g.wait_for_timeout(30);n+=await X(f"!{'S' if o=='estudio' else 'S.vi'}.sp")*1
                if await X("dlg.open"):bad.append((k,'abriu janela'));await X("close()")
            print('surpresas',o,n,'de',await X(f"Object.keys(G.{l}).length"))
        # o sino
        await g.wait_for_timeout(200);await g.click('#sino');await g.wait_for_timeout(200);print('sino',await g.locator('#dlg .avi').count());await larg('sino')
        if await g.locator('#dlg [data-a=avf]').count()>1:await g.click('#dlg [data-a=avf] >> nth=1');await g.wait_for_timeout(100)
        await g.click('#dlg [data-a=avc]');await g.wait_for_timeout(150);await larg('ajuste');await g.click('#dlg [data-x="esc:2"]');await g.click('#dlg [data-x="rev:0"]');await g.click('#dlg [data-a=avrt]');print('ajuste',await X("JSON.stringify([S.av.m,S.av.rt])"));await g.click('#dlg [data-a=sino]');await g.click('#dlg [data-a=x]')
        await X("onde='estudio';tab='grupo';seg.grupo='escola';paint()");print('cartão na escola',await g.locator('#panel .qr').count())
        print('largura',bad,'ERROS',er[:5]);await b.close()
asyncio.run(main())
