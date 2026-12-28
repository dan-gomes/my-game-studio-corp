# alguém que aperta tudo: cliques ao acaso nos caminhos novos, procurando erro e texto quebrado. uso: macaco.py semente passos [largura]
import asyncio,json,sys
from playwright.async_api import async_playwright
sem,N=int(sys.argv[1]),int(sys.argv[2]);W=int(sys.argv[3]) if len(sys.argv)>3 else 390
JS="""(()=>{let s=%d;const R=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};const nao=/^(wipe|reset|recomeca|exp|imp|file|filein|impgo|titulo|nova|apagar|apaga|menu|slot|cola|colar|copiar|compart|yt|trailer|cht|chp)/;window.__er=[];window.__n={};
const txt=()=>{const t=(dlg.open?dlg:panel).innerText;const m=/.{0,40}(undefined|NaN|\\[object|\\bnull\\b|\\{[a-z]+\\}).{0,40}/.exec(t);if(m)__er.push('TEXTO '+m[0].replace(/\\n/g,' | ')+' @'+onde+tabT+tabVi+tab+' '+(S.pend[0]?.id||S.pend[0]?.t||''))};
window.__passo=n=>{for(let i=0;i<n;i++){try{const L=[...(dlg.open?dlg:document.querySelector('#app')).querySelectorAll('button[data-a]:not([disabled]),input[type=range]')].filter(b=>b.offsetParent&&!nao.test(b.dataset.a||'')&&!(b.dataset.a==='spd'));
 if(!dlg.open&&R()<.45){for(let k=0;k<4;k++)if(!S.pend.length&&!S.over)G.tick(S);G.goals(S);store();paint();next()}else{let b=L[Math.floor(R()*L.length)];if(b){const k=b.dataset.a;__n[k]=(__n[k]||0)+1;b.click();if(b.dataset.sure&&b.isConnected)b.click()}else if(dlg.open){close();next()}}
 if(S.over&&!dlg.open)next();txt();if(!S)return'perdeu o jogo'}catch(e){__er.push(String(e.stack).slice(0,400));if(__er.length>12)return'muitos erros'}}return S?[G.date(S),S.sem?'sem':'est',S.vi?.tr?.k||'',S.vi?.pri?'preso':'',S.vi?.ps||'br',S.games.length,'ger',S.vi?.ger||1].join(' '):'sem S'}})()"""%sem
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
        g=await b.new_page(viewport={'width':W,'height':844 if W<700 else 768});g.on('pageerror',lambda e:er.append(str(e.stack)[:500]))
        await g.add_init_script("sessionStorage.vida=1;sessionStorage.mu=1");await g.goto('file://'+__import__('os').path.abspath('web/teste.html'),wait_until='domcontentloaded');await g.wait_for_timeout(300)
        X=lambda s:g.evaluate('s=>__ev(s)',s)
        await X("(()=>{document.querySelector('[data-a=nova]').click()})()");await g.fill('#nm','Games Dani');await X("(()=>{for(const a of['psegue','psegue','begin'])document.querySelector('[data-a='+a+']').click()})()");await g.wait_for_timeout(300);await X("(()=>{document.querySelector('#dlg [data-a=vnp]').click();document.querySelector('#dlg [data-a=vnok][data-x=\"0\"]').click()})()");await g.wait_for_timeout(200);await X("(()=>{document.querySelectorAll('#dlg [data-a=ev]')[%d].click()})()"%(1+sem%2))
        await X("spd=0;upd()");await X(JS)
        cid=len(sys.argv)>4 and sys.argv[4]=="cidade"
        if cid:
            await X("(()=>{const e=%s;S=G.up(e);S.pend=S.pend.filter(p=>p.t!=='vpref');S.cash=6e8;if(S.vi)S.vi.pf='t';onde='cidade';paint()})()"%json.dumps(json.load(open('teste/v3.json'))[['e','c','f'][sem%3]]));sys.argv.pop()
        elif sem%3==1: await X("S.vi.c=4e5;0")
        if sem%4==3 and not cid: await X("G.mudaPais(S,['jp','fr','ca'][%d],'trab');S.vi.c=9e4;0"%(sem%3))
        if sem%4==0 and not cid: await X("G.prende(S,60,'hack');S.pend=[];paint();0")
        if len(sys.argv)>4: await X("(()=>{const v=S.vi;v.pf='t';S.pend=S.pend.filter(p=>p.t!=='vpref');G.namora||0;for(let i=0;i<3;i++){const p=G.candV(S,{});G.entraPaq(S,p,'na rua')}if(%d%%2){const p=G.paqsV(v)[0];G.comecaNam(S,p);p.ds=S.week-90}onde='vida';tabVi='familia';v.c=9e5;paint()})()"%sem)
        for i in range(N//60):
            r=await X("__passo(60)");await g.wait_for_timeout(30)
            if i%4==3: print(r,flush=True)
            if 'erros' in r or 'perdeu' in r or 'sem S' in r: break
        print(await X("JSON.stringify(__er.slice(0,8),null,1)"));print(await X("JSON.stringify(__n)"));print('ERROS',er[:5]);await b.close()
asyncio.run(main())
