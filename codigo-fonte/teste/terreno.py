# a cidade em terrenos gerados: várias sementes, de dia, com prédios e gente
import asyncio,json,sys
from playwright.async_api import async_playwright
C=json.load(open('teste/v3.json'));W=int(sys.argv[1]) if len(sys.argv)>1 else 1000
X=lambda g,s:g.evaluate('s=>__ev(s)',s)
SE=sys.argv[2:] or ['cacto azul','trovão de vidro','maré alta','garoa','bússola','jangada']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        c=await b.new_context(viewport={'width':W,'height':700});g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e.stack)[:500]))
        st=C.get('c') or list(C.values())[0]
        await g.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;localStorage.setItem('estudio-garagem-1',%s)}"%json.dumps(json.dumps(st)));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(500)
        for i,s in enumerate(SE):
            r=await X(g,f"(()=>{{T=null;S.pend=[];close();S.vi=S.vi||null;G.nasceMundo(S,{json.dumps(s)});const l=G.sitiosMu(S),q=l[{i%3}];const n=S.cid.b.filter(b=>b.t!=='casa').slice(0,14).map(b=>b.t),h=S.cid.b.length;S.cid.t=q.t;S.cid.b=[];const te=G.MGE.terG(q.t);for(const t of n)0;S._n=n;let k=0;for(let x=0;x<15;x++)for(let y=0;y<15;y++)if(!G.chaoT(q.t,x,y)&&k<h&&(x*7+y*13)%5<3){{S.cid.b.push({{t:n[k%n.length]||'casa',x,y,l:1+k%2,wk:0,by:0}});k++}}onde='cidade';tabC='cidade';tab='studio';fixo&&(fixo.U=0);bgKey='';paint();return[q.n,te.nm,te.nag,k].join()}})()")
            await g.wait_for_timeout(900);print(s,r);await g.screenshot(path=f'teste/te_{i}.png')
        print(er or 'sem erros');await b.close()
asyncio.run(main())
