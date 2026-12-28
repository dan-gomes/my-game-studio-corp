# o caminho de quem não abre o estúdio, pela tela. uso: rumo.py [largura]
import asyncio,json,sys
from playwright.async_api import async_playwright
E=json.load(open('teste/vida.json'))
OV="[...document.querySelectorAll('#dlg,#panel,#dlg *,#panel *,.hud *,.lug,nav *')].filter(e=>e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1&&!e.closest('.cats')&&getComputedStyle(e).display!=='inline'&&!(e.className==='stack'&&e.querySelector(':scope>.cats,:scope>.fpe'))).map(e=>(e.id||e.className+':'+e.textContent.slice(0,26))+' '+e.scrollWidth+'>'+e.clientWidth)"
X=lambda g,s:g.evaluate('s=>__ev(s)',s)
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;P=f'teste/ru{W}_'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        async def pg(st,vida=0):
            c=await b.new_context(viewport={'width':W,'height':844 if W<700 else 768},has_touch=W<700,device_scale_factor=2 if W<700 else 1);g=await c.new_page();g.set_default_timeout(5000);g.on('pageerror',lambda e:er.append(str(e.stack)[:500]));g.on('console',lambda m:er.append('C '+m.text[:300]) if m.type=='error' else None)
            await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;%s%s}"%("sessionStorage.vida=1;" if vida else "","localStorage.setItem('estudio-garagem-1',%s)"%json.dumps(json.dumps(st)) if st else ''));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(300);await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(250);await X(g,"spd=0;upd()");return g
        async def foto(g,k,esp=300):
            o=await X(g,OV);await g.wait_for_timeout(esp);h=await X(g,"dlg.open?[dlg.scrollHeight,dlg.clientHeight]:0");print(k,o or 'ok',h);await g.screenshot(path=f'{P}{k}.png')
        J=lambda g,s:X(g,f"(()=>{{const e=document.querySelector(`{s}`);if(!e)throw Error('sem {s}');e.click()}})()")
        limpa=lambda g:X(g,"S.pend=[];if(dlg.open)close();paint()")
        # partida nova, sem estúdio
        g=await pg(None,1);await J(g,'[data-a=nova]');await g.fill('#nm','Games Dani');await J(g,'[data-a=psegue]');await J(g,'[data-a=psegue]');await J(g,'[data-a=begin]');await g.wait_for_timeout(300);await g.fill('#vnn','Dani');await J(g,'#dlg [data-a=vnp]');await J(g,'#dlg [data-a=vnok][data-x="0"]');await g.wait_for_timeout(300);await foto(g,'rumo',500)
        n=await g.locator('#dlg [data-a=ev]').count();print('opcoes',n);await J(g,'#dlg [data-a=ev]:nth-of-type(2)');await foto(g,'rumor');await J(g,'#dlg [data-a=ok]');await g.wait_for_timeout(400);print('estado',await X(g,"[S.sem,onde,tabT,S.vi.ho,S.vi.c]+''"));await foto(g,'vagas',500)
        for t in('hoje','estudo','sonho'): await J(g,f'[data-a=tabt][data-x={t}]');await foto(g,'n_'+t)
        await J(g,'[data-a=tabt][data-x=vagas]');await X(g,"S.vi.b.hu=95;S.vi.b.ca=95;Math.r_=Math.random");await J(g,'#panel [data-a=tent]:not([disabled])');await foto(g,'entrev');await J(g,'#dlg [data-a=ev]');await foto(g,'entrevr');await J(g,'#dlg [data-a=ok]')
        await X(g,"if(!S.vi.tr)G.contrataT(S,{k:'cozi',n:0,em:'Cantina da Vó Emprestada',cn:'Regina'});S.pend=[];tabT='hoje';paint()");await foto(g,'emprego',500);await J(g,'#panel [data-a=tatt]');await foto(g,'tatt');await limpa(g);await J(g,'#panel [data-a=trit][data-x="2"]')
        for k in('prog','musi','espo','bomb','medi','cien'): await X(g,f"S.vi.tr.k='{k}';S.vi.tr.n=2;paint()");await g.wait_for_timeout(700);await g.screenshot(path=f'{P}posto_{k}.png',clip={'x':0,'y':0,'width':W,'height':420})
        # promoção, demissão, aposentadoria, diploma
        for k in('promo','demit','aposent','canudo','pendura'):
            await X(g,f"S.vi.tr={{k:'cozi',n:1,d:80,ch:70,w:0,w0:0,m:40,em:'Cantina',cn:'Regina',eq:['Otávio','Lia'],ri:1,ac:2,sx:1}};S.vi.cv={{cozi:{{m:40,n:1,w:0}}}};S.pend=[G.evP(S,'vd_{k}',{{k:{'`med`' if k=='canudo' else '`cozi`'},n:2}})];next()");await foto(g,k);await J(g,'#dlg [data-a=ev]');await foto(g,k+'r');await limpa(g)
        await X(g,"S.vi.apo=0;S.vi.tr=S.vi.tr||{k:'cozi',n:1,d:80,ch:70,w:0,w0:0,m:40,em:'Cantina',cn:'Regina',eq:['Otávio','Lia'],ri:1,ac:2,sx:1};S.vi.c=9e4;S.vi.ho=4;tabT='sonho';paint()");await J(g,'#panel [data-a=thob]');await foto(g,'hob');await limpa(g);await foto(g,'sonho')
        # vida de quem trabalha fora
        await J(g,'#lug [data-x=vida]')
        for t in('hoje','familia','tempo','bens','linha'): await J(g,f'[data-a=tabv][data-x={t}]');await foto(g,'v_'+t)
        await J(g,'[data-a=tabv][data-x=tempo]')
        for t in('fac','via','cri'): await J(g,f'[data-a=vsegt][data-x={t}]');await foto(g,'t_'+t)
        # crime, delegacia, julgamento e cadeia
        await X(g,"S.vi.ho=4;S.vi.c=5e4;paint()");await J(g,'#panel [data-a=vcri]:not([disabled])');await foto(g,'crime');await limpa(g)
        await X(g,"S.pend=[G.evP(S,'vd_deleg',{k:'hack',cu:80})];next()");await foto(g,'deleg');i=0
        while await X(g,"dlg.open&&!!document.querySelector('#dlg [data-a=ev],#dlg [data-a=ok]')") and i<12:
            await X(g,"document.querySelector('#dlg [data-a=ev]:not([disabled]),#dlg [data-a=ok]').click()");await g.wait_for_timeout(250);await foto(g,f'just{i}',60);i+=1
        print('depois do julgamento',await X(g,"JSON.stringify([S.vi.pri,S.vi.fic,S.pend.map(p=>p.id||p.t)])"))
        await X(g,"S.pend=[];if(dlg.open)close();if(!S.vi.pri)G.prende(S,36,'hack');S.vi.pri.fu=35;onde='vida';tabVi='hoje';paint()");await foto(g,'pris',800);await J(g,'#panel [data-a=vpri]');await foto(g,'prisa');await limpa(g);await J(g,'#lug [data-x=estudio]');await foto(g,'pristrab')
        for t in('familia','tempo','bens'): await J(g,'#lug [data-x=vida]');await J(g,f'[data-a=tabv][data-x={t}]');await foto(g,'pr_'+t)
        await X(g,"S.pend=[];spd=3;upd()");await g.wait_for_timeout(4000);await X(g,"spd=0;upd()");await foto(g,'pristempo');await limpa(g)
        await X(g,"S.vi.pri.t=S.week;G.solta(S);S.pend=S.pend.filter(p=>p.id);paint();next()");await foto(g,'solto');await limpa(g)
        # morar fora
        await X(g,"S.vi.c=4e5;S.vi.fic=[];S.vi.ho=4;onde='vida';tabVi='tempo';paint()");await J(g,'[data-a=vsegt][data-x=via]');await J(g,'#panel [data-a=vpais]');await foto(g,'paises',600);await J(g,'#dlg [data-a=vpai1][data-x=jp]');await foto(g,'pais',500);await J(g,'#dlg [data-a=vvis1]:not([disabled])');await foto(g,'visto');await limpa(g)
        await X(g,"S.pend=[G.evP(S,'vd_visto',{k:'jp',v:'trab',ok:1})];next()");await foto(g,'vistok');await limpa(g)
        for k in('jp','ca','pt'):
            await X(g,f"S.vi.vst=null;G.mudaPais(S,'{k}','trab');S.pend=[];onde='vida';tabVi='hoje';casaK='';paint()");await foto(g,'mora_'+k,900)
        await J(g,'[data-a=tabv][data-x=tempo]');await foto(g,'foravia');await J(g,'[data-a=tabv][data-x=familia]');await foto(g,'forafam');await J(g,'#panel [data-a=vpes]');await foto(g,'forapes');await limpa(g);await J(g,'[data-a=tabv][data-x=bens]');await foto(g,'forabens')
        await J(g,'#lug [data-x=estudio]');await J(g,'[data-a=tabt][data-x=vagas]');await foto(g,'foravagas')
        # abrir o estúdio tarde
        await X(g,"G.mudaPais(S,'br','',1);S.pend=[];S.week=48*22+5;S.vi.c=9e6;tabT='sonho';paint()");await foto(g,'tarde');await X(g,"(()=>{const b=document.querySelector('#panel [data-a=tabre][data-x=sala]');b.click();b.click()})()");await foto(g,'abriu',700);await J(g,'#dlg [data-a=x]');await g.wait_for_timeout(400);print('aberto',await X(g,"[S.sem,S.office,S.staff.length,S.cash,onde,tab]+''"));await foto(g,'aberto',600);await limpa(g)
        await X(g,"S.pend=[];A.menu?A.menu():0");await g.wait_for_timeout(200);await foto(g,'menu');await J(g,'#dlg [data-a=tvende]');await foto(g,'vende');await J(g,'#dlg [data-a=tvendeok]');await g.wait_for_timeout(300);await foto(g,'vendido');print('vendeu',await X(g,"[S.sem,onde,tabT,S.vi.c]+''"))
        await X(g,"(()=>{const b=document.querySelector('[data-a=tabt][data-x=sonho]');b.click()})()");await X(g,"(()=>{const b=document.querySelector('#panel [data-a=tabre][data-x=gar]');b.click();b.click()})()");await X(g,"close();S.pend=[{t:'over'}];next()");await foto(g,'over');await J(g,'#dlg [data-a=tsegue]');await foto(g,'segue')
        # quem já tem partida
        g=await pg(E['b']);await X(g,"S.pend=[];S.vi.c=5e6;S.vi.ho=4");await J(g,'#lug [data-x=vida]');await J(g,'[data-a=tabv][data-x=tempo]');await J(g,'[data-a=vsegt][data-x=via]');await foto(g,'velho_via');await X(g,"G.prende(S,24,'golp');S.pend=[];tabVi='hoje';paint()");await foto(g,'velho_pri',700);await J(g,'#lug [data-x=estudio]');await foto(g,'velho_est',500)
        await X(g,"S.vi.pri=null;S.pend=[G.evP(S,'vd_estmuda',{k:'jp'})];next()");await foto(g,'estmuda');await limpa(g)
        for onde in('vida','estudio'):
            await X(g,f"onde='{onde}';paint();spd=2");await g.wait_for_timeout(2500)
        print('ERROS',er);await b.close()
asyncio.run(main())
