# o amor pela tela: preferência, encontro, paquera, namoro, pedido, festa, segredo, separação e volta. uso: amor.py [largura]
import asyncio,json,sys
from playwright.async_api import async_playwright
E=json.load(open('teste/vida.json'))
OV="[...document.querySelectorAll('#dlg,#panel,#dlg *,#panel *,.hud *,.lug,nav *')].filter(e=>e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1&&!e.closest('.cats')&&getComputedStyle(e).display!=='inline'&&!(e.className==='stack'&&e.querySelector(':scope>.cats,:scope>.fpe'))).map(e=>(e.id||e.className+':'+e.textContent.slice(0,26))+' '+e.scrollWidth+'>'+e.clientWidth)"
X=lambda g,s:g.evaluate('s=>__ev(s)',s)
W=int(sys.argv[1]) if len(sys.argv)>1 else 390;P=f'teste/am{W}_'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        c=await b.new_context(viewport={'width':W,'height':844 if W<700 else 768},has_touch=W<700,device_scale_factor=2 if W<700 else 1);g=await c.new_page();g.set_default_timeout(5000);g.on('pageerror',lambda e:er.append(str(e.stack)[:500]));g.on('console',lambda m:er.append('C '+m.text[:300]) if m.type=='error' else None)
        await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;sessionStorage.amor=1;localStorage.setItem('estudio-garagem-1',%s)}"%json.dumps(json.dumps(E['b'])));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(300);await X(g,"spd=0");await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(350);await X(g,"spd=0;upd()")
        async def foto(k,esp=350):
            o=await X(g,OV);await g.wait_for_timeout(esp);h=await X(g,"dlg.open?[dlg.scrollHeight,dlg.clientHeight]:0");print(k,o or 'ok',h);await g.screenshot(path=f'{P}{k}.png')
        J=lambda s:X(g,f"(()=>{{const e=document.querySelector(`{s}`);if(!e)throw Error('sem {s}');e.click()}})()")
        limpa=lambda:X(g,"S.pend=[];if(dlg.open)close();paint()")
        await foto('pref');print('pend',await X(g,"S.pend.map(p=>p.t)+''"));await J('#dlg [data-a=vprfok][data-x=f]');await limpa();print('pf',await X(g,"S.vi.pf"))
        # sem ninguém
        await X(g,"S.vi.pa=S.vi.pa.filter(p=>!['conj','amor','ex'].includes(p.k));S.vi.c=2e6;S.vi.ho=6;S.vi.mk={};0");await J('#lug [data-x=vida]');await J('[data-a=tabv][data-x=familia]');await foto('so')
        await J('#panel [data-a=vprf]');await foto('pref2');await J('#dlg [data-a=vprfok][data-x=t]');await J('#panel [data-a=vconh]');await foto('conh');await J('#dlg [data-a=vconhk][data-x=net]');await foto('cartas',500);await X(g,"S.vi.cd.forEach(p=>p.qi=99);S.vi.b.es=100;0");await J('#dlg [data-a=vnam][data-x="0"]');await foto('ligou');await J('#dlg [data-a=x]')
        # história de encontro, com a cena
        await X(g,"(()=>{const v=S.vi;v.enc=G.candV(S,{});S.pend=[{t:'ev',id:'vd_a_chuva',vid:v.enc.id,n:v.enc.n,ge:v.enc.ge,ida:G.idV(S,v.enc),c:0}];next()})()");await foto('chuva',700);await J('#dlg [data-a=ev]');await foto('chuvar',700);await limpa();print('paqueras',await X(g,"G.paqsV(S.vi).length"));await foto('paqs')
        await J('#panel .li[data-a=vpes]');await foto('paq');await X(g,"S.vi.ho=9;0");await J('#dlg [data-a=vpa][data-x^=cafe]');await foto('cafe')
        await X(g,"(()=>{const p=G.paqsV(S.vi)[0];p.re=88;p.qi=90;p.us=-1;p.fs=1;pesDlg(p.id)})()");await foto('paqb');await X(g,"(()=>{const p=G.paqsV(S.vi)[0];G.beijaP(S,p);p.us=-1;p.re=99;pesDlg(p.id)})()");await X(g,"Math.random_=Math.random;Math.random=()=>.01");await J('#dlg [data-a=vpa][data-x^=namoro]');await X(g,"Math.random=Math.random_;0");await foto('namoro');await J('#dlg [data-a=x]');await foto('casal',700)
        print('par',await X(g,"[G.parV(S.vi).n,G.parV(S.vi).k]+''"));await X(g,"(()=>{const p=G.parV(S.vi);p.ds=S.week-60;p.re=90;p.cf=88;p.px=80;p.je.ca=80;paint()})()");await J('#panel [data-a=vped]');await foto('pedido');await J('#dlg [data-a=vplu][data-x="3"]');await J('#dlg [data-a=vpan][data-x="2"]');await foto('pedido2');await X(g,"Math.random=()=>.01");await J('#dlg [data-a=vpgo]');await X(g,"Math.random=Math.random_;0");await foto('sim',700);await J('#dlg [data-a=vfesta]');await foto('festa');await J('#dlg [data-a=vffe][data-x="1"]');await J('#dlg [data-a=vcas]');await foto('casou',800);await J('#dlg [data-a=x]');await limpa()
        for n,s in(('lua','p.re=90;p.px=80;p.cf=80'),('rotina','p.re=60;p.px=20;p.cf=70'),('desc','p.re=60;p.px=60;p.cf=20'),('crise','p.re=15;p.px=20;p.cf=50'),('paz','p.re=55;p.px=50;p.cf=50')): await X(g,f"(()=>{{const p=G.parV(S.vi);{s};paint()}})()");await foto('c_'+n,600)
        await J('#panel [data-a=vpes]');await foto('par');await X(g,"document.querySelector('#dlg .moa').open=true;dlg.scrollTop=9999");await foto('par2');await limpa()
        for k in('pedem','querfil','data'): await X(g,f"(()=>{{const p=G.parV(S.vi);S.pend=[{{t:'ev',id:'vd_a_{k}',vid:p.id,n:p.n,ge:p.ge,ida:30,c:900}}];next()}})()");await foto(k,600);await limpa()
        await X(g,"(()=>{const v=S.vi,p=G.parV(v),c=G.candV(S,{});G.entraPaq(S,c,'no trabalho');G.beijaP(S,c);paint()})()");await foto('segredo');await X(g,"(()=>{const v=S.vi,p=G.parV(v),c=G.casoV(v);S.pend=[{t:'ev',id:'vd_a_flagra',vid:p.id,n:p.n,ge:p.ge,ida:30,c:0,cs:c.id,cn:c.n}];next()})()");await foto('flagra',600);await J('#dlg [data-a=ev]:nth-of-type(3)');await foto('flagrar',600);await limpa();await foto('depois')
        print('depois',await X(g,"S.vi.pa.filter(p=>['conj','amor','ex','paq'].includes(p.k)).map(p=>p.k+':'+p.n)+''"));await X(g,"(()=>{const v=S.vi;G.separa(S,G.parV(v));const e=v.pa.find(p=>p.k==='ex');e.re=60;paint();pesDlg(e.id)})()");await foto('ex');await limpa()
        for t in('sai','amg'): await X(g,"S.vi.ho=5;S.vi.cd=null;0");await J('#panel [data-a=vconh]');await X(g,f"(()=>{{const e=document.querySelector('#dlg [data-a=vconhk][data-x={t}]');if(!e.disabled)e.click()}})()");await foto('via_'+t);await limpa()
        await X(g,"S.cheat=1;S.chv=null;paint()");await foto('cheat_fam');await X(g,"S.cheat=0");await X(g,"S.vi.pf='n';paint()");await foto('nada')
        # criar alguém do zero
        await X(g,"VN=null;S.pend=[{t:'vnova'}];next()");await J('#dlg [data-a=vnp]');await foto('cria');await J('#dlg [data-a=vno][data-x="pf:2"]');await J('#dlg [data-a=vnok][data-x="0"]');print('criou com',await X(g,"S.vi.pf"));await limpa();await X(g,"spd=3;upd()");await g.wait_for_timeout(5000);print('ERROS',er);await b.close()
asyncio.run(main())
