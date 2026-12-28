# o mesmo rosto da infância à velhice
import json
from playwright.sync_api import sync_playwright
E=json.load(open('teste/vida.json'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1100,'height':900});er=[];g.on('pageerror',lambda e:er.append(str(e.stack)[:400]))
    g.add_init_script("localStorage.setItem('estudio-garagem-1',%s)"%json.dumps(json.dumps(E['b'])));g.goto('file://'+__import__('os').path.abspath('web/teste.html'));g.wait_for_timeout(400)
    print(g.evaluate("s=>__ev(s)","""(()=>{const v=S.vi,N=[['Você',voceL()],['Bia',G.lookN('Bia','f',10)],['Otávio',G.lookN('Otávio','m',10)],['Yumi',G.lookN('Yumi','f',10)]],A=[2,6,10,14,17,25,40,58,75];document.body.innerHTML='<div id=fo style="background:#fff;padding:8px;width:1080px"><canvas id=cv width=1080 height=800></canvas></div>';const c=document.getElementById('cv').getContext('2d');c.fillStyle='#e9efe8';c.fillRect(0,0,1080,800);const eq=[];N.forEach(([n,l],j)=>{A.forEach((a,i)=>{const m=G.lookN(n,j===2?'m':'f',a),q=j?jovem2(m,a):jovem2(l,a),k=q.sk+q.hc+q.sh;eq[j]=eq[j]||k;if(k!==eq[j]&&a<54)eq[j]='MUDOU '+a;const L=a>53?lookV({look:q,a}):q;if(a<2)bebe(c,70+i*115,180+j*195,L);else poeD(c,{...L,ex:i%3===1?'alegre':''},70+i*115,180+j*195,uDe(a),1);c.fillStyle='#222';c.font='14px sans-serif';c.fillText(n+', '+a,40+i*115,196+j*195)})});return eq.map(x=>x.startsWith('MUDOU')?x:'igual')})()"""),er)
    g.locator('#fo').screenshot(path='teste/idades.png');b.close()
