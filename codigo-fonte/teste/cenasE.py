# folhas com a cena de cada pergunta. uso: cenasE.py inicio quantos [fim]
import asyncio,json,sys
from playwright.async_api import async_playwright
E=json.load(open('teste/vida.json'))
async def main():
    a,n=int(sys.argv[1]),int(sys.argv[2]);fim=len(sys.argv)>3
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=await b.new_page(viewport={'width':1600,'height':1500});er=[];g.on('pageerror',lambda e:er.append(str(e.stack)[:400]))
        await g.add_init_script("localStorage.setItem('estudio-garagem-1',%s)"%json.dumps(json.dumps(E['b'])));await g.goto('file://'+__import__('os').path.abspath('web/teste.html'));await g.wait_for_timeout(400)
        r=await g.evaluate("s=>__ev(s)","""(()=>{const v=S.vi;G.nmV(v);v.nm.amg='Bia';const ids=Object.keys(G.CNQ).slice(%d,%d),er=[];document.body.innerHTML='<div id="fo" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;background:#fff;padding:6px;font:12px sans-serif;color:#222">'+ids.map(i=>{const k=i.startsWith('i_'),h=G.HI[k?i:i],pk=h?.k.p,pi=h?.k.pi;let x={};if(pk||!h){let q=v.pa.find(z=>z.v&&(pk||['filho','irm','amigo']).includes(z.k)&&(!pi||(()=>{const[a,b]=pi.split('-'),y=G.idV(S,z);return y>=+a&&(!b||y<=+b)})()));if(!q){q={...v.pa.find(z=>z.v&&z.k!=='pet'),id:9e5+Math.random()*1e4|0,k:(pk||['amigo'])[0],n:'Nina',nw:S.week-48*(+(pi||'30').split('-')[0]+1)-9};if(q.k==='pet'){q.esp='cachorro';q.nc='o cachorro Batata'}v.pa.push(q)}x={vid:q.id}}const a=k?+(h.k.a||'7').split('-')[0]+1:undefined;let t='';try{t=cenaEv(k?i:i,x,{kid:k?Math.min(17,a):undefined,y:k?1966+a:undefined,fim:%s?{v:14,re:9}:null})}catch(e){er.push(i+' '+e.message+e.stack.slice(0,200))}return '<div>'+t+i+'</div>'}).join('')+'</div>';document.querySelectorAll('canvas').forEach(c=>{c.style.cssText='width:100%%;height:auto;max-height:none;border-radius:4px;display:block'});cenas();return er})()"""%(a,a+n,'true' if fim else 'false'))
        await g.wait_for_timeout(2300);await g.locator('#fo').screenshot(path=f'teste/ce{a}.png');print(r,er);await b.close()
asyncio.run(main())
