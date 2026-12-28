# a casa viva: quadros ao longo do tempo, em telas e famílias diferentes
import asyncio,json,sys
from playwright.async_api import async_playwright
from PIL import Image
E=json.load(open('teste/vida.json'));X=lambda g,s:g.evaluate('s=>__ev(s)',s)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        for W,k in((390,'b'),(1366,'c'),(390,'d'),(390,'a')):
            g=await b.new_page(viewport={'width':W,'height':844 if W<700 else 768});g.on('pageerror',lambda e:er.append(str(e.stack)[:400]));g.on('console',lambda m:er.append('C '+m.text[:300]) if m.type=='error' else None)
            await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;localStorage.setItem('estudio-garagem-1',%s)}"%json.dumps(json.dumps(E[k])));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'));await g.wait_for_timeout(300);await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(200);await X(g,"spd=0;S.pend=[];if(dlg.open)close();S.vi.dz=[]");await X(g,"document.querySelector('#lug [data-x=vida]').click()")
            im=[];vis=set()
            for i in range(12):
                await g.wait_for_timeout(1900);vis|=set(await X(g,"[...casaP.values()].map(a=>a.m==='anda'?'anda':a.ac||'parado')"));d=await g.locator('#ch').screenshot(path='/tmp/q.png');im.append(Image.open('/tmp/q.png').convert('RGB'))
            w,h=im[0].size;n=4 if W<700 else 3;fo=Image.new('RGB',(w*n+4*n,(h+4)*(len(im)//n)),'white')
            for i,q in enumerate(im): fo.paste(q,((i%n)*(w+4),(i//n)*(h+4)))
            fo.thumbnail((1700,1700));fo.save(f'teste/casa_{k}{W}.png');q=await X(g,"(()=>{let n=0;return new Promise(z=>{const a=performance.now(),o=casaD;let c=0,t0=performance.now();for(let i=0;i<60;i++)casaD();z((performance.now()-t0)/60)})})()");print(k,W,sorted(vis),'ms por quadro',round(q,2));await g.close()
        print('ERROS',er[:4]);await b.close()
asyncio.run(main())
