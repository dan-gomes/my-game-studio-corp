# perguntas do trabalho com cena, em janelas de verdade
import json,sys
from playwright.sync_api import sync_playwright
E=json.load(open('teste/v3.json'));W=int(sys.argv[1])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':W,'height':850 if W<900 else 768},device_scale_factor=2 if W<900 else 1);er=[];g.on('pageerror',lambda e:er.append(str(e.stack)[:500]))
    d=E['d'];d=d if isinstance(d,str) else json.dumps(d)
    g.add_init_script("localStorage.setItem('estudio-garagem-1',%s)"%json.dumps(d));g.goto('file://'+__import__('os').path.abspath('web/teste.html'));g.wait_for_timeout(500)
    ev=lambda s:g.evaluate("s=>__ev(s)",s)
    ini=g.query_selector('[data-a=cont]')
    if ini:ini.click();g.wait_for_timeout(400)
    ev("(()=>{T=null;fora=false;spd=0;S.pend=[];close();paint()})()")
    L={'cola':"(()=>{const a=S.esc.tu.flatMap(t=>t.al);return{t:'ev',id:'es_cola',pid:a[0].id,n:a[0].n,q:a[1].id,o:a[1].n}})()",'clone':"({t:'ev',id:'clone',name:S.games[0].name,wk:S.games[0].wk,clone:'Quase Igual',who:'carbono'})",'carta':"({t:'ev',id:'cartaSerie',v:0,serie:S.games[0].name,fan:'Paulinha, de Contagem'})",'talento':"(()=>{const r=S.cid.riv[0],m=S.cid.mo[0];return{t:'ev',id:'c_talento',ri:r.id,rn:'Porto Pixel',pid:m.id,n:m.n,pn:r.pf.n,c:2e6}})()",'racha':"(()=>{const s=S.staff.filter(x=>!x.me);return{t:'ev',id:'racha',a:s[0].id,b:s[1].id,n:s[0].n,o:s[1].n}})()"}
    al=lambda:g.evaluate("()=>{const d=document.querySelector('#dlg');const r=d.getBoundingClientRect();return [Math.round(r.height),d.scrollHeight,innerHeight,d.scrollWidth>d.clientWidth+1]}")
    for k,x in L.items():
        try:ev("(()=>{if(!S.dev)S.dev={name:'Teste',theme:'espaco',genre:S.games[0].genre,plat:'pc',wk:20,size:1,q:[1,1,1,1],hype:0,bugs:0,fa:{},g:1,j:1,h:1,s:1};S.pend=[%s];next()})()"%x)
        except Exception as e:print(k,str(e)[:300]);continue
        g.wait_for_timeout(500);g.screenshot(path=f'teste/tr{W}_{k}.png');print(k,al())
        o=g.query_selector('#dlg [data-a=ev]:not([disabled])')
        if o:o.click();g.wait_for_timeout(500);g.screenshot(path=f'teste/tr{W}_{k}r.png')
        ev("(()=>{S.pend=[];close();paint()})()")
    ev("(()=>{close();G.entrevista(S,'dev');const p=S.pend[S.pend.length-1];S.pend=[p];next()})()");g.wait_for_timeout(500);g.screenshot(path=f'teste/tr{W}_ent.png');print('ent',al())
    for i in range(6):
        o=g.query_selector('#dlg [data-a=resp]')
        if not o:break
        o.click();g.wait_for_timeout(300)
    g.wait_for_timeout(300);g.screenshot(path=f'teste/tr{W}_entf.png')
    ev("(()=>{close();const m=S.cid.mo;S.pend=[{t:'assembleia',a:0,b:2,pa:m[0].id,pb:m[1].id,na:m[0].n,nb:m[1].n}];next()})()");g.wait_for_timeout(500);g.screenshot(path=f'teste/tr{W}_ass.png');print('ass',al())
    print('ERROS',er);b.close()
