import asyncio,json,sys
from playwright.async_api import async_playwright
E=json.load(open('teste/vida.json'));V3=json.load(open('teste/v3.json'))
OV="[...document.querySelectorAll('#dlg,#panel,#dlg *,#panel *,.hud *,.lug')].filter(e=>e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1&&!e.closest('.cats')&&getComputedStyle(e).display!=='inline'&&!(e.className==='stack'&&e.querySelector(':scope>.cats,:scope>.fpe'))).map(e=>(e.id||e.className+':'+e.textContent.slice(0,26))+' '+e.scrollWidth+'>'+e.clientWidth)"
X=lambda g,s:g.evaluate('s=>__ev(s)',s)
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;P=f'teste/vd{W}_'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        async def pg(st,vida=0):
            c=await b.new_context(viewport={'width':W,'height':844 if W<700 else 768},has_touch=W<700,device_scale_factor=2 if W<700 else 1);g=await c.new_page();g.set_default_timeout(5000);g.on('pageerror',lambda e:er.append(str(e.stack)[:500]));g.on('console',lambda m:er.append('C '+m.text[:300]) if m.type=='error' else None)
            await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;%s%s}"%("sessionStorage.vida=1;" if vida else "","localStorage.setItem('estudio-garagem-1',%s)"%json.dumps(json.dumps(st)) if st else ''));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(300);await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(250);await X(g,"spd=0;upd()");return g
        async def foto(g,k,esp=250):
            o=await X(g,OV);await g.wait_for_timeout(esp);h=await X(g,"dlg.open?[dlg.scrollHeight,dlg.clientHeight]:0");print(k,o or 'ok',h);await g.screenshot(path=f'{P}{k}.png')
        J=lambda g,s:X(g,f"(()=>{{const e=document.querySelector(`{s}`);if(!e)throw Error('sem {s}');e.click()}})()")
        # partida nova
        g=await pg(None,1);await J(g,'[data-a=nova]');await g.fill('#nm','Games Dani');await J(g,'[data-a=psegue]');await J(g,'[data-a=psegue]');await J(g,'[data-a=begin]');await g.wait_for_timeout(300);await foto(g,'n0');await g.fill('#vnn','Dani');await J(g,'#dlg [data-a=vnl][data-x="hs:2"]');await J(g,'#dlg [data-a=vnp]');await J(g,'#dlg [data-a=vnt][data-x=nuvem]');await foto(g,'n1');await J(g,'#dlg [data-a=vnok][data-x="0"]');await g.wait_for_timeout(400);await foto(g,'n2',500);print('nome',await X(g,"[S.vi.n,G.idadeV(S),onde,S.staff[0].look.hs]+''"));await J(g,'#dlg [data-a=ev]');await J(g,'#dlg [data-a=ok]');await J(g,'#lug [data-x=estudio]');await g.wait_for_timeout(300);await foto(g,'n3');await J(g,'#lug [data-x=cidade]');await g.wait_for_timeout(200);await foto(g,'n4')
        # save antigo
        g=await pg(V3['b'],1);await foto(g,'velho');await J(g,'#dlg [data-a=vnp]');await J(g,'#dlg [data-a=vno][data-x="f:2"]');await foto(g,'velho1');await J(g,'#dlg [data-a=vnok][data-x="0"]');await foto(g,'velho2',500);print('velho',await X(g,"[S.vi.n,G.idadeV(S),S.vi.pa.length,S.v]+''"))
        for k in 'abcd':
            g=await pg(E[k]);await J(g,'#lug [data-x=vida]');await foto(g,k+'0',600)
            for i,t in enumerate(['familia','tempo','bens','linha']):
                await J(g,f'[data-a=tabv][data-x={t}]');await foto(g,k+str(i+1),200)
            if k=='b':
                await J(g,'[data-a=tabv][data-x=hoje]');await J(g,'[data-a=vcol]');await g.wait_for_timeout(300);await foto(g,'col');await J(g,'[data-a=tabv][data-x=familia]');await J(g,'#panel [data-a=vpes]');await foto(g,'pes');await J(g,'#dlg [data-a=vpa]:not([disabled])');await foto(g,'pes2');await J(g,'#dlg [data-a=x]');await J(g,'[data-a=tabv][data-x=tempo]');await J(g,'#panel [data-a=vat]:not([disabled])');await foto(g,'at');await J(g,'#dlg [data-a=x]')
                await X(g,"S.vi.ho=4;S.vi.c=9e7");await J(g,'#panel [data-a=vvis]');await foto(g,'vis');await J(g,'#dlg [data-a=x]')
                await X(g,"(()=>{const p=G.filhos(S.vi)[0];S.pend=[{t:'ev',id:'vd_festinha',vid:p.id,n:p.n,ida:6,c:300}];next()})()");await foto(g,'ev');await J(g,'#dlg [data-a=ev]');await foto(g,'evr');await J(g,'#dlg [data-a=ok]')
                await X(g,"(()=>{const p=G.filhos(S.vi)[0];S.pend=[{t:'vnasce',id:p.id}];next()})()");await foto(g,'nasce',500);await g.fill('#vbn','Estrela');await J(g,'#dlg [data-a=vbok]');print('nome do bebê',await X(g,"G.filhos(S.vi)[0].n"))
                await X(g,"(()=>{const p=S.vi.pa.find(p=>p.v&&p.k==='mae')||S.vi.pa.find(p=>p.v&&p.k!=='pet');p.v=0;p.fm=S.week;p.he=4000;S.pend=[{t:'vluto',id:p.id}];next()})()");await foto(g,'luto');await J(g,'#dlg [data-a=vlut]')
            if k=='a':
                await X(g,"S.vi.pa=S.vi.pa.filter(p=>!['amor','conj'].includes(p.k));S.vi.ho=4;S.vi.c=9e6;paint()");await J(g,'[data-a=tabv][data-x=familia]');await J(g,'[data-a=vconh]');await J(g,'#dlg [data-a=vconhk]');await foto(g,'conh');await X(g,"S.vi.cd[1].qi=99;S.vi.b.es=99");await J(g,'#dlg [data-a=vnam][data-x="1"]');await foto(g,'namo');await J(g,'#dlg [data-a=x]');await X(g,"(()=>{const q=G.paqsV(S.vi)[0];G.comecaNam(S,q);const p=G.parV(S.vi);p.ds=S.week-60;p.re=90;pesDlg(p.id)})()");await J(g,'#dlg [data-a=vped]');await foto(g,'ped');await X(g,"(()=>{G.parV(S.vi).nv=S.week;close();paint()})()");await J(g,'#panel [data-a=vfesta]');await J(g,'#dlg [data-a=vffe][data-x="1"]');await J(g,'#dlg [data-a=vcas]');await foto(g,'casou',700);print('casou',await X(g,"G.parV(S.vi).k"))
        g=await pg(E['fim']);await foto(g,'fim',500);await J(g,'#dlg [data-a=vher]');await g.wait_for_timeout(400);await foto(g,'her',400);print('herdeiro',await X(g,"[S.vi.n,G.idadeV(S),S.vi.ger,S.vi.pa.map(p=>p.k+':'+p.n).join(' ')]+''"));await J(g,'[data-a=tabv][data-x=linha]');await foto(g,'her2')
        # tempo correndo em cada lugar
        for onde in('vida','estudio'):
            await X(g,f"onde='{onde}';paint();spd=2");await g.wait_for_timeout(2500)
        print('ERROS',er);await b.close()
asyncio.run(main())
