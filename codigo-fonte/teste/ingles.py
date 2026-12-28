# alguém que aperta tudo no jogo em inglês, procurando português que sobrou, erro e texto cortado. antes, uma vez: IDI=en node teste/estado52.js. uso: ingles.py semente passos [largura]
import asyncio,json,sys
from playwright.async_api import async_playwright
ON=__import__('os').environ.get('ONDE','estudio');sem,N=int(sys.argv[1]),int(sys.argv[2]);W=int(sys.argv[3]) if len(sys.argv)>3 else 390
JS="""(()=>{let s=%d;const R=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};const SO=new Set(%s),viu=new Set;const nao=/^(idi|onde|fora|marca|wipe|reset|recomeca|exp|imp|file|filein|impgo|titulo|nova|apagar|apaga|menu|slot|cola|colar|copiar|compart|yt|trailer|cht|chp)/;window.__er=[];window.__pt=[];window.__co=[];window.__n={};
const txt=()=>{const t=(dlg.open?dlg:panel).innerText;const m=/.{0,40}(undefined|NaN|\\[object|\\bnull\\b|\\{[a-z]+\\}).{0,40}/.exec(t);for(const x of t.matchAll(/(^|[^A-Za-zÀ-ÿ])([a-zà-ÿ]{2,})/g))if(SO.has(x[2])&&!viu.has(x[2])){viu.add(x[2]);__pt.push(x[2]+': '+t.slice(Math.max(0,x.index-60),x.index+60).replace(/\\n/g,' | ')+' @'+onde+' '+tab+' '+(S.pend[0]?.id||S.pend[0]?.t||'')+(dlg.open?' dlg':''))}for(const e of (dlg.open?dlg:document.querySelector('#app')).querySelectorAll('button,h2,h3,b,small'))if(e.offsetParent&&e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&getComputedStyle(e).display!=='inline'&&!viu.has('c'+e.textContent)&&!e.closest('.cats')){viu.add('c'+e.textContent);__co.push(e.textContent.slice(0,50)+' '+e.scrollWidth+'>'+e.clientWidth)}if(m)__er.push('TEXTO '+m[0].replace(/\\n/g,' | ')+' @'+onde+tabT+tabVi+tab+' '+(S.pend[0]?.id||S.pend[0]?.t||''))};
window.__passo=n=>{for(let i=0;i<n;i++){try{const L=[...(dlg.open?dlg:document.querySelector('#app')).querySelectorAll('button[data-a]:not([disabled]),input[type=range]')].filter(b=>b.offsetParent&&!nao.test(b.dataset.a||'')&&!(b.dataset.a==='spd'));
 if(!dlg.open&&R()<.45){for(let k=0;k<4;k++)if(!S.pend.length&&!S.over)G.tick(S);G.goals(S);store();paint();next()}else{let b=L[Math.floor(R()*L.length)];if(b){const k=b.dataset.a;__n[k]=(__n[k]||0)+1;b.click();if(b.dataset.sure&&b.isConnected)b.click()}else if(dlg.open){close();next()}}
 if(S.over&&!dlg.open)next();txt();if(!S)return'perdeu o jogo'}catch(e){__er.push(String(e.stack).slice(0,400));if(__er.length>12)return'muitos erros'}}return S?[G.date(S),S.sem?'sem':'est',S.vi?.tr?.k||'',S.vi?.pri?'preso':'',S.vi?.ps||'br',S.games.length,'ger',S.vi?.ger||1].join(' '):'sem S'}})()"""%(sem,__import__('subprocess').run(['node','-e',"console.log(JSON.stringify([...require('./teste/ingles.js').so]))"],capture_output=True,text=True,encoding='utf8').stdout.split('\n')[0])
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        c=await b.new_context(locale='en-US',viewport={'width':W,'height':844 if W<700 else 768});g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e.stack)[:500]))
        await g.add_init_script("sessionStorage.vida=1;sessionStorage.mu=1");await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(300)
        X=lambda s:g.evaluate('s=>__ev(s)',s)
        await X("(()=>{document.querySelector('[data-a=nova]').click()})()");await g.fill('#nm','Games Dani');await X("(()=>{for(const a of['psegue','psegue','begin'])document.querySelector('[data-a='+a+']').click()})()");await g.wait_for_timeout(300);await X("(()=>{document.querySelector('#dlg [data-a=vnp]').click();document.querySelector('#dlg [data-a=vnok][data-x=\"0\"]').click()})()");await g.wait_for_timeout(200);await X("(()=>{document.querySelectorAll('#dlg [data-a=ev]')[%d].click()})()"%(1+sem%2))
        await X("spd=0;upd()");await X(JS)
        await X("(()=>{const e=%s;S=G.up(e);S.pend=S.pend.filter(p=>p.t!=='vpref');if(S.vi)S.vi.pf='t';onde='%s';tab='team';paint()})()"%(json.dumps(json.load(open(__import__('os').environ.get('EST','teste/e52_en.json')))['abcd'[sem%4]]),ON))
        for i in range(N//60):
            r=await X("__passo(60)");await g.wait_for_timeout(30)
            if i%4==3: print(r,flush=True)
            if 'erros' in r or 'perdeu' in r or 'sem S' in r: break
        print('PORTUGUES',await X("JSON.stringify(__pt.slice(0,40),null,1)"));print('CORTADO',await X("JSON.stringify(__co.slice(0,25))"));print(await X("JSON.stringify(__er.slice(0,8),null,1)"));print(await X("JSON.stringify(__n)"));print('ERROS',er[:5]);await b.close()
asyncio.run(main())
