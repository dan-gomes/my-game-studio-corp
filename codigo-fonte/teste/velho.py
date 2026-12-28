# saves da versão 3.1: formatura antiga na fila, turma sem ficha, ex-alunos sem vida
import asyncio,json
from playwright.async_api import async_playwright
V=json.load(open('teste/v3.json'))
X=lambda g,s:g.evaluate('s=>__ev(s)',s)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        for k in V:
            st=V[k];
            if not st.get('esc'): continue
            st['pend']=[{'t':'forma','y':2000,'j':['Jogo',7.1,'Bia'],'l':[{'n':'Bia Rosa','f':'abriu a Pitanga','pq':'sonha com isso','look':st['staff'][0]['look'],'A':4}]}]
            c=await b.new_context(viewport={'width':390,'height':844},has_touch=True);g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e.stack)[:500]))
            await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;localStorage.setItem('estudio-garagem-1',%s)}"%json.dumps(json.dumps(st)));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'));await g.wait_for_timeout(300);await g.evaluate("document.querySelector('.start [data-a=jogar]')?.click()");await g.wait_for_timeout(400)
            t=await X(g,"dlg.open?dlg.innerText.slice(0,40):''");await X(g,"dlg.querySelector('[data-a=ok]')?.click()");await g.wait_for_timeout(200)
            await X(g,"(()=>{S.cheat=0;S.pend=[];close();onde='estudio';tab='grupo';seg.grupo='escola';paint()})()");ex=await g.locator('#panel [data-a=exv]').count()
            if ex: await X(g,"document.querySelector('#panel [data-a=exv]').click()");await g.wait_for_timeout(100);print(k,repr(t),'ex',ex,repr(await X(g,"dlg.innerText.slice(0,90)")));await X(g,"close()")
            # um ano inteiro clicando na primeira opção de tudo
            r=await X(g,"""(()=>{const v={};const w=S.week;while(S.week<w+60&&!S.over){G.tick(S);next();let k=0;while(dlg.open&&k++<60){const p=S.pend[0]?.t;v[p]=(v[p]||0)+1;const b=dlg.querySelector('.fpe button:not([disabled]),[data-a=fnext],[data-a=fchap],[data-a=fop],[data-a=ffim],[data-a=ok],[data-a=ev],[data-a=disp],[data-a=vot],[data-a=prok],[data-a=resp],[data-a=fs]:not([aria-pressed=true]),[data-a=verg]');if(!b){S.pend.shift();close();break}if(b.dataset.a==='fs'){S.pend.shift();close();next();continue}b.click();if(!dlg.open)next()}}return JSON.stringify([v,S.esc?.ft?.length,G.year(S)])})()""");print(k,r)
        print('ERROS',er);await b.close()
asyncio.run(main())
