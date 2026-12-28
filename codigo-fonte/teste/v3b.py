import asyncio,json,sys
from playwright.async_api import async_playwright
E=json.load(open('teste/v3.json'))
OV="[...document.querySelectorAll('#dlg,#panel,#dlg *')].filter(e=>e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1&&!e.closest('.cats')&&getComputedStyle(e).display!=='inline').map(e=>(e.id||e.className+':'+e.textContent.slice(0,26))+' '+e.scrollWidth+'>'+e.clientWidth)"
X=lambda g,s:g.evaluate('s=>__ev(s)',s)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        async def pg(st,w,h,onde='estudio'):
            c=await b.new_context(viewport={'width':w,'height':h},has_touch=True,device_scale_factor=2);g=await c.new_page();g.set_default_timeout(5000);g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('console',lambda m:er.append('C '+m.text[:300]) if m.type=='error' else None)
            await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;localStorage.setItem('estudio-garagem-1',%s)}"%json.dumps(json.dumps(st)));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(300);await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(100);await g.click('[data-a=spd][data-x="0"]')
            if onde=='cidade': await g.click('#lug [data-x=cidade]');await g.wait_for_timeout(500)
            return g
        W=int(sys.argv[1]) if len(sys.argv)>1 else 390;n=[0]
        async def foto(g,k):
            o=await X(g,OV);print(k,o or 'ok');await g.wait_for_timeout(120);await g.screenshot(path=f'teste/w3_{k}.png')
        J=lambda g,s:X(g,f"(()=>{{const e=document.querySelector(`{s}`);if(!e)throw Error('sem {s}');e.click()}})()")
        x=lambda g:g.click('#dlg [data-a=x]')
        # grupo
        g=await pg(E['b'],W,820)
        await g.click('[data-a=tab][data-x=team]');await J(g,'[data-a=per][data-x="1"]');await foto(g,'per');await J(g,'#dlg [data-a=vida]');await foto(g,'vida');await x(g)
        await J(g,'[data-x="team:dec"]');await J(g,'[data-a=deleg][data-x="1"]');await g.click('[data-a=tab][data-x=studio]')
        if await g.locator('[data-a=props]').count(): await J(g,'[data-a=props]');await foto(g,'props')
        await g.click('[data-a=tab][data-x=grupo]');await J(g,'[data-x="grupo:revista"]')
        if await g.locator('[data-a=mesa]').count():
            await J(g,'[data-a=mesa]');await J(g,'#dlg [data-a=mzjoga]');await J(g,'#dlg [data-a=mzjoga]');await J(g,'#dlg [data-a=mzjoga]');await J(g,'#dlg [data-a=mzel][data-x="2"]');await g.fill('#nt-g','8.5');await foto(g,'mesa');await X(g,"dlg.scrollTop=700");await foto(g,'mesa2');await J(g,'#dlg [data-a=mzpub]')
        await J(g,'#panel [data-a=revnova]') if await g.locator('#panel [data-a=revnova]:not([disabled])').count() else None
        if await g.locator('dialog[open]').count(): await foto(g,'revnova');await x(g)
        if await g.locator('[data-a=crit]').count(): await J(g,'[data-a=crit]');await foto(g,'crit');await J(g,'#dlg [data-a=critok]')
        await J(g,'[data-x="grupo:ests"]');await J(g,'[data-a=est]');await foto(g,'est');await x(g)
        await J(g,'[data-x="grupo:negs"]');await J(g,'[data-a=negv]');await foto(g,'neg');await x(g)
        await J(g,'[data-x="grupo:escola"]');await foto(g,'escola');await J(g,'.turma [data-a=alu]');await foto(g,'aluno');await x(g)
        # fundar
        g=await pg({**E['g'],'cash':9e8},W,820);await g.click('[data-a=tab][data-x=grupo]');await J(g,'[data-x="grupo:cidade"]');await foto(g,'fund0');print('requisitos',await g.locator('.ok3 .v').count());await J(g,'[data-a=cidnova]');await foto(g,'fund1');await J(g,'.chips button[data-a=fct]:nth-child(2)');await J(g,'[data-a=fcv]');await foto(g,'fund2');await J(g,'[data-a=fcd]');await foto(g,'fund3');await J(g,'#dlg [data-a=fce]:last-child');await J(g,'[data-a=fcok]');await g.wait_for_timeout(500);await foto(g,'fund4');await g.click('#dlg [data-a=ok]');await g.wait_for_timeout(600);await foto(g,'fund5')
        # construir tocando no mapa
        await J(g,'[data-a=cbn][data-x=cafe]');await g.wait_for_timeout(300);await foto(g,'constr');n0=await X(g,"S.cid.b.length")
        bx=await g.locator('#cc').bounding_box();ok=False
        for dx in range(40,W-60,34):
            for dy in range(60,320,34):
                if not await X(g,"!!mira"): ok=True;break
                await g.touchscreen.tap(bx['x']+dx,bx['y']+dy);await g.wait_for_timeout(30)
            if ok: break
        print('construiu pelo toque',await X(g,"S.cid.b.length")-n0,await X(g,"!!mira"));await g.wait_for_timeout(300);await foto(g,'constr2')
        # cidade adiantada
        g=await pg({**E['e'],'cash':3e8},W,820,'cidade');await X(g,"S.cid.i=100;paint()")
        await J(g,'[data-a=tabc][data-x=povo]');await J(g,'#panel [data-a=vida]');await foto(g,'morador');await x(g)
        await X(g,"A.cpred(S.cid.b.findIndex(b=>b.t==='museu'||b.t==='arena'))");await foto(g,'predio');await x(g);await X(g,"A.cpred(S.cid.b.findIndex(b=>b.t==='sede'))");await foto(g,'psede');await x(g)
        await J(g,'[data-a=tabc][data-x=rivais]');await J(g,'[data-a=riv]');await foto(g,'rival');await J(g,'#dlg [data-a=dip]:not([disabled])');await foto(g,'rival2');await x(g)
        await J(g,'[data-a=tabc][data-x=poderes]');await J(g,'[data-a=pod][data-x=encontro]');await foto(g,'mira');await J(g,'#panel [data-a=palvo]');await J(g,'#panel [data-a=palvo]');await g.wait_for_timeout(700);await foto(g,'pod1')
        for k in ['tempestade','cometa','sol','apagao']:
            await X(g,f"S.cid.i=100;S.cid.cd={{}};while(dlg.open){{const b=dlg.querySelector('[data-a=ok],[data-a=ev],[data-a=x]');b.click()}};A.pod('{k}')");await g.wait_for_timeout(1300);await X(g,"while(dlg.open){const b=dlg.querySelector('[data-a=ok],[data-a=ev],[data-a=x]');b.click()}");await foto(g,'ef_'+k);await X(g,"efe=null")
        for nm,js in [('disputa',"{t:'disputa',k:'feira'}"),('assembleia',"{t:'assembleia',a:0,b:1,pa:S.cid.mo[0].id,pb:S.cid.mo[1].id,na:G.nomeC(S.cid.mo[0]),nb:G.nomeC(S.cid.mo[1])}"),('ranking',"(S.cid.rk=[[2032,1,'x',9],[2031,3,'x',9]],{t:'ranking',y:2032,po:1,l:G.posto(S).map(x=>[x.n,Math.round(x.v),x.eu])})"),('vitoria',"{t:'vitoria',h:'Capital mundial dos games',d:'Cinco anos seguidos em primeiro.'}"),('era',"{t:'eraC',n:3}"),('ev',"{t:'ev',id:'c_racha',pid:S.cid.mo[0].id,n:S.cid.mo[0].n,qid:S.cid.mo[1].id,o:S.cid.mo[1].n,ri:'neon',rn:'Porto Neon',pn:'x',c:1e6}"),('cfim',"{t:'cfim',n:'Pixelândia',anos:12,r:'neon'}")]:
            await X(g,f"while(dlg.open){{const b=dlg.querySelector('[data-a=ok],[data-a=ev],[data-a=x],[data-a=disp],[data-a=vot]');b.click()}};S.pend=[];S.pend.push({js});next()");await foto(g,'d_'+nm)
            if nm in('disputa','assembleia'): await J(g,'#dlg .b >> nth=0' if False else '#dlg [data-a=disp],#dlg [data-a=vot]');await foto(g,'d_'+nm+'2')
        # noite
        g=await pg({**E['d']},W,820,'cidade');await X(g,"(()=>{const o=performance.now.bind(performance);performance.now=()=>o()+77000})()");await g.wait_for_timeout(700);await foto(g,'noite')
        # tempo correndo na cidade por um pouco
        await g.click('[data-a=spd][data-x="2"]');
        for i in range(24):
            await g.wait_for_timeout(500)
            if await g.locator('dialog[open]').count(): await X(g,"dlg.querySelector('[data-a=ok],[data-a=ev],[data-a=x],[data-a=disp],[data-a=vot],[data-a=fs]')?.click()")
        print('andou',await X(g,"[G.date(S),vCusto.toFixed(1)]"))
        print('erros',list(dict.fromkeys(er)));await b.close()
asyncio.run(main())
