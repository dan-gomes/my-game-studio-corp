# a infância jogada pela tela, as abas novas da vida e as perguntas que voltam
import asyncio,json,sys,random
from playwright.async_api import async_playwright
E=json.load(open('teste/vida.json'));V3=json.load(open('teste/v3.json'));random.seed(4)
OV="[...document.querySelectorAll('#dlg,#panel,#dlg *,#panel *,.hud *,.lug')].filter(e=>e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1&&!e.closest('.cats')&&getComputedStyle(e).display!=='inline'&&!(e.className==='stack'&&e.querySelector(':scope>.cats,:scope>.fpe'))).map(e=>(e.id||e.className+':'+e.textContent.slice(0,26))+' '+e.scrollWidth+'>'+e.clientWidth)"
X=lambda g,s:g.evaluate('s=>__ev(s)',s)
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;P=f'teste/if{W}_'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        async def pg(st,vida=0):
            c=await b.new_context(viewport={'width':W,'height':844 if W<700 else 768},has_touch=W<700,device_scale_factor=2 if W<700 else 1);g=await c.new_page();g.set_default_timeout(5000);g.on('pageerror',lambda e:er.append(str(e.stack)[:500]));g.on('console',lambda m:er.append('C '+m.text[:300]) if m.type=='error' else None)
            await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;%s%s}"%("sessionStorage.vida=1;" if vida else "","localStorage.setItem('estudio-garagem-1',%s)"%json.dumps(json.dumps(st)) if st else ''));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(300);await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(250);await X(g,"spd=0;upd()");return g
        async def foto(g,k,esp=250):
            o=await X(g,OV);await g.wait_for_timeout(esp);h=await X(g,"dlg.open?[dlg.scrollHeight,dlg.clientHeight]:0");print(k,o or 'ok',h);await g.screenshot(path=f'{P}{k}.png')
        J=lambda g,s:X(g,f"(()=>{{const e=document.querySelector(`{s}`);if(!e)throw Error('sem {s}');e.click()}})()")
        # partida nova, nascendo
        g=await pg(None,1);await J(g,'[data-a=nova]');await g.fill('#nm','Games Dani');await J(g,'[data-a=psegue]');await J(g,'[data-a=psegue]');await J(g,'[data-a=begin]');await g.wait_for_timeout(300);await g.fill('#vnn','Dani');await J(g,'#dlg [data-a=vnp]');await foto(g,'novo');await J(g,'#dlg [data-a=vnok][data-x="1"]');await g.wait_for_timeout(300)
        for a in range(18):
            n=await g.locator('#dlg [data-a=infr]').count()
            if a in(0,2,5,8,10,13,16): await foto(g,f'a{a}')
            else: 
                o=await X(g,OV);print(a,await X(g,"S.vi.inf.ev"),o or 'ok',await X(g,"dlg.scrollHeight-dlg.clientHeight"))
            await J(g,f'#dlg [data-a=infr][data-x="{random.randrange(n)}"]')
            if a in(2,10): await foto(g,f'r{a}')
            if a==9: # fecha e abre no meio
                await g.reload(wait_until='domcontentloaded');await g.wait_for_timeout(400);await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(400);print('voltou no meio:',await X(g,"[S.vi.inf.a,dlg.open,!!S.vi.inf.r]+''"))
            await J(g,'#dlg [data-a=infn]')
        await g.wait_for_timeout(200);await foto(g,'fim');await J(g,'#dlg [data-a=ok]');await g.wait_for_timeout(400);await foto(g,'casa');print('jeito',await X(g,"[S.vi.t,S.vi.log.length,S.pend.map(p=>p.t)].join('|')"));await J(g,'[data-a=tabv][data-x=linha]');await foto(g,'linha0')
        # quem já tem partida
        for k,st in(('b',E['b']),('c',V3['c'])):
            g=await pg(st);await X(g,"S.pend=[];S.vi.log.forEach(()=>0);S.vi.dz=[{k:'coluna',w:1},{k:'insonia',w:1}];S.vi.hb={violao:62,cozinha:30};S.vi.c=5e6;S.vi.ho=4");await J(g,'#lug [data-x=vida]');await foto(g,k+'hoje',400);await J(g,'#panel [data-a=vcui]');await foto(g,k+'cui');await J(g,'#dlg [data-a=x]');await J(g,'[data-a=tabv][data-x=tempo]')
            for t in ['dia','apr','via','rede','rit']:
                if await g.locator(f'[data-a=vsegt][data-x={t}]').count(): await J(g,f'[data-a=vsegt][data-x={t}]');await foto(g,k+'_'+t)
            await J(g,'[data-a=vrit][data-x="2"]');await J(g,'[data-a=vsegt][data-x=apr]');await J(g,'#panel [data-a=vfo][data-x=violao]');await J(g,'#panel [data-a=vtre]:not([disabled])');print('treino',await X(g,"JSON.stringify([S.vi.hb,S.vi.fo,S.vi.ri])"))
            await J(g,'[data-a=tabv][data-x=linha]');await foto(g,k+'linha')
            await J(g,'#panel [data-a=vtits]');await foto(g,k+'tits');await J(g,'#dlg [data-a=x]');await J(g,'#panel [data-a=vconq]');await foto(g,k+'conq');await J(g,'#dlg [data-a=x]')
            await J(g,'#panel [data-a=infi]');await foto(g,k+'inf');await J(g,'#dlg [data-a=infp]');await J(g,'#dlg [data-a=infp]');await g.wait_for_timeout(300);await foto(g,k+'fimi');await J(g,'#dlg [data-a=ok]');await g.wait_for_timeout(200)
            await X(g,"for(const d of document.querySelectorAll('#panel details'))if(!d.open)d.querySelector('summary').click()");await g.wait_for_timeout(300);await foto(g,k+'linha2');await X(g,"document.querySelector('#panel [data-cap=\"0\"]')?.scrollIntoView()");await foto(g,k+'linha3')
            for f in('esc','mar','tudo'): await J(g,f'[data-a=vfil_][data-x={f}]')
            await X(g,"S.pend=[{t:'ev',id:'vd_sofa2',vid:S.vi.pa.find(p=>p.v&&p.k==='amigo').id,n:S.vi.pa.find(p=>p.v&&p.k==='amigo').n,c:300,de:[96,'Bia precisa do seu sofá','Pode ficar o tempo que precisar']}];next()");await foto(g,k+'ev');await J(g,'#dlg [data-a=ev]');await foto(g,k+'evr');await J(g,'#dlg [data-a=ok]')
            await X(g,"S.vi.c=0;S.pend=[{t:'ev',id:'vd_coral',vid:0,n:'',c:0},{t:'ev',id:'vd_doacao',vid:0,n:'',c:60000},{t:'ev',id:'vd_xadrezp',vid:0,n:'',c:0}];next()");await J(g,'#dlg [data-a=ev]');await J(g,'#dlg [data-a=ok]');await foto(g,k+'semd');print('sem dinheiro',await X(g,"[...dlg.querySelectorAll('[data-a=ev]')].map(b=>b.disabled).join()"));await J(g,'#dlg [data-a=ev]:not([disabled])');await J(g,'#dlg [data-a=ok]')
            await X(g,"if(dlg.open)close();S.pend=[];S.vi.ri=2;S.vi.nx=S.week;spd=2");await g.wait_for_timeout(5000);print('andou',await X(g,"[S.week,dlg.open,S.vi.nd]+''"))
        print('ERROS',er);await b.close()
asyncio.run(main())
