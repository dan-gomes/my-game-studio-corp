import asyncio,json,sys
from playwright.async_api import async_playwright
E=json.load(open('teste/forma.json'))
OV="[...document.querySelectorAll('#dlg,#panel,#dlg *,#panel *')].filter(e=>e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1&&!e.closest('.cats')&&getComputedStyle(e).display!=='inline').map(e=>(e.id||e.className+':'+e.textContent.slice(0,26))+' '+e.scrollWidth+'>'+e.clientWidth)"
X=lambda g,s:g.evaluate('s=>__ev(s)',s)
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;LU=sys.argv[2] if len(sys.argv)>2 else 'teatro';CH=int(sys.argv[3]) if len(sys.argv)>3 else 0
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        async def pg(st,w=W,h=844 if W<700 else 768):
            c=await b.new_context(viewport={'width':w,'height':h},has_touch=W<700,device_scale_factor=2 if W<700 else 1);g=await c.new_page();g.set_default_timeout(5000);g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('console',lambda m:er.append('C '+m.text[:300]) if m.type=='error' else None)
            await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;localStorage.setItem('estudio-garagem-1',%s)}"%json.dumps(json.dumps(st)));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(300);await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(200);return g
        async def foto(g,k,esp=250):
            o=await X(g,OV);await g.wait_for_timeout(esp);h=await X(g,"dlg.open?[dlg.scrollHeight,dlg.clientHeight]:0");print(k,o or 'ok',h);await g.screenshot(path=f'teste/fm_{k}.png')
        J=lambda g,s:X(g,f"(()=>{{const e=document.querySelector(`{s}`);if(!e)throw Error('sem {s}');e.click()}})()")
        if LU=='teatro':
            g=await pg({**E['a'],'cheat':CH,'auto':0});await g.wait_for_selector('#dlg [data-a=fplok]');await foto(g,'plano');await J(g,'#dlg [data-x="lu:teatro"]');await X(g,"dlg.scrollTop=9999");await foto(g,'plano2');await J(g,'#dlg [data-a=fplok]');await g.wait_for_timeout(300);print('plano salvo',await X(g,"JSON.stringify(S.esc.tu[0].pl)"))
        st=E['b'];st['esc']['fo']['pl']['lu']=LU
        g=await pg({**st,'cheat':CH,'auto':0});await g.wait_for_selector('#dlg [data-a=fop]');await foto(g,LU+'_1cheg');await J(g,'#dlg [data-a=fop][data-x="0"]');await foto(g,LU+'_1chegr');await J(g,'#dlg [data-a=fnext]');await foto(g,LU+'_2disc');await J(g,'#dlg [data-a=fop][data-x="1"]');await foto(g,LU+'_2discr',900);await J(g,'#dlg [data-a=fnext]');await foto(g,LU+'_3ora');await J(g,'#dlg [data-a=fnext]');await foto(g,LU+'_4pre');await J(g,'#dlg [data-a=fop][data-x="1"]');await foto(g,LU+'_4prer',900);await J(g,'#dlg [data-a=fnext]');await foto(g,LU+'_5dip')
        await J(g,'#dlg [data-a=fop]:not([disabled])');await foto(g,LU+'_5dipr');await J(g,'#dlg .fpe [data-a=fnext]');await foto(g,LU+'_5dip2')
        await g.reload();await g.wait_for_timeout(300);await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_selector('#dlg [data-a=fnext]');print('voltou em',await X(g,"S.esc.fo.i+' '+S.esc.fo.p"))
        await J(g,'#dlg [data-a=fnext][data-x="1"]');await foto(g,LU+'_6foto');await J(g,'#dlg [data-a=fchap]');await foto(g,LU+'_6fotob',900);await J(g,'#dlg [data-a=fnext]');await foto(g,LU+'_7festa',2600);await J(g,'#dlg [data-a=fop][data-x="1"]');await foto(g,LU+'_7festar');await J(g,'#dlg [data-a=fnext]');await foto(g,LU+'_8fim');await J(g,'#dlg [data-a=ffim]');await g.wait_for_timeout(400);print('acabou',await X(g,"[!!S.esc.fo,S.pend.map(p=>p.t),S.esc.ft.length]+''"))
        if LU=='teatro':
            g=await pg({**E['c'],'cheat':CH,'auto':0});await J(g,'[data-a=tab][data-x=grupo]');await J(g,'[data-x="grupo:escola"]');await foto(g,'escola');await X(g,"document.querySelector('.turma').scrollIntoView()");await foto(g,'escola2');await J(g,'.turma button');await foto(g,'aluno');await J(g,'#dlg [data-a=agir]:not([disabled])');await foto(g,'aluno2');await J(g,'#dlg [data-a=x]');await X(g,"document.querySelector('.alb').scrollIntoView()");await foto(g,'album');await J(g,'.alb button');await foto(g,'album1');await J(g,'#dlg .li.tap');await foto(g,'ex');await J(g,'#dlg [data-a=x]')
            for i,ev in enumerate([{'t':'ev','id':'es_crush'},{'t':'ev','id':'es_bicho','b':'a gata Fase'},{'t':'ev','id':'ex_ajuda'}]):
                await X(g,"(()=>{const a=S.esc.tu[0].al[1],b=S.esc.tu[0].al[2],x=S.esc.ex[2];S.pend=[{...%s,pid:a.id,n:a.n,q:b.id,o:b.n,c:500}];if(S.pend[0].id==='ex_ajuda'){delete S.pend[0].pid;delete S.pend[0].q;Object.assign(S.pend[0],{xi:x.id,xn:x.n,n:x.n.split(' ')[0],y:x.y,look:x.look})}next()})()"%json.dumps(ev));await foto(g,f'ev{i}');await J(g,'#dlg [data-a=ev][data-x="1"]');await g.wait_for_timeout(200);await foto(g,f'ev{i}r');
                if await g.locator('dialog[open] [data-a=ok]').count(): await J(g,'#dlg [data-a=ok]')
        print('ERROS',er);await b.close()
asyncio.run(main())
