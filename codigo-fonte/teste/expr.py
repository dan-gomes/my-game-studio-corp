# folha com as expressões, os braços, sentar e andar
import asyncio,json
from playwright.async_api import async_playwright
E=json.load(open('teste/vida.json'))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=await b.new_page(viewport={'width':1500,'height':1150});er=[];g.on('pageerror',lambda e:er.append(str(e.stack)[:300]))
        await g.add_init_script("localStorage.setItem('estudio-garagem-1',%s)"%json.dumps(json.dumps(E['b'])));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'));await g.wait_for_timeout(400)
        await g.evaluate("s=>__ev(s)","""(()=>{document.body.innerHTML='<canvas id=q width=1480 height=1130 style="background:#f3e6cc"></canvas>';const c=document.getElementById('q').getContext('2d');c.fillStyle='#f3e6cc';c.fillRect(0,0,1480,1130);c.font='16px sans-serif';const L=[{sk:'#f1c49c',hc:'#6b3d1c',hs:1,sh:'#e87fa5'},{sk:'#7d4a2b',hc:'#1d1412',hs:0,sh:'#3457c9'},{sk:'#d99a68',hc:'#c98a34',hs:4,sh:'#2f9e5b'},{sk:'#b06f42',hc:'#1d1412',hs:2,sh:'#ffcb3d'}];
        ['','alegre','amor','triste','choro','raiva','susto','cansado','dorme','serio','vergonha','duvida'].forEach((ex,i)=>{const x=65+i*121;for(let j=0;j<2;j++)poeD(c,{...L[(i+j)%4],ex},x,275+j*270,115);c.fillStyle='#333';c.fillText(ex||'normal',x-26,300)});
        Object.keys(BRA).concat('rosto').forEach((br,i)=>{poeD(c,{...L[i%4],br,ex:br==='rosto'?'choro':''},70+i*128,810,92,i%2?1:-1);c.fillStyle='#333';c.fillText(br,45+i*128,835)});
        for(let i=0;i<8;i++)poeD(c,{...L[i%4],pa:.01+i*.785},65+i*110,1085,92,1);poeD(c,{...L[0],se:1},980,1085,92);poeD(c,{...L[1],se:1,ex:'alegre'},1110,1085,92,1);poeD(c,{...L[2],se:1,br:'le'},1240,1085,92);poeD(c,{...L[3],pi:1},1380,1085,92)})()""")
        await g.screenshot(path='teste/expr.png');print(er);await b.close()
asyncio.run(main())
