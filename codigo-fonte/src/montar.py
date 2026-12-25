# junta as partes em um único index.html, com as fontes dentro
import base64,subprocess,sys,os
from fontTools import subset
from fontTools.ttLib import TTFont
D='/mnt/skills/examples/canvas-design/canvas-fonts/';os.makedirs('fontes',exist_ok=True)
CH=''.join(chr(c) for c in range(32,127))+'ÁÀÂÃÄÇÉÊÍÓÔÕÚÜÑáàâãäçéêíóôõúüñºª°“”‘’–−×…•\u00a0'
def f(src,out):
    if not os.path.exists(out):  # as fontes prontas já estão em fontes/
        o=subset.Options();o.flavor='woff';o.layout_features=['kern','liga','mark'];o.hinting=False
        t=TTFont(D+src);s=subset.Subsetter(o);s.populate(text=CH);s.subset(t);t.flavor='woff';t.save(out)
        cm=TTFont(out).getBestCmap();print(src,os.path.getsize(out)//1024,'KB, faltam:',[c for c in CH if ord(c) not in cm])
    return base64.b64encode(open(out,'rb').read()).decode()
NUM='0123456789.,%+×−-:$'
def num(out='fontes/numeros.woff'):
    if not os.path.exists(out):  # as fontes prontas já estão em fontes/
        o=subset.Options();o.flavor='woff';o.hinting=False;t=TTFont(D+'Silkscreen-Regular.ttf');s=subset.Subsetter(o);s.populate(text=NUM);s.subset(t);t.flavor='woff';t.save(out)
    return base64.b64encode(open(out,'rb').read()).decode()
css=''.join("@font-face{font-family:'%s';font-weight:%s;font-display:swap;src:url(data:font/woff;base64,%s) format('woff')}\n"%(n,w,f(s,o)) for n,w,s,o in [('Pixelify Sans','400 800','PixelifySans-Medium.ttf','fontes/pixelify.woff'),('Instrument Sans','400 500','InstrumentSans-Regular.ttf','fontes/instrument.woff'),('Instrument Sans','600 800','InstrumentSans-Bold.ttf','fontes/instrument-bold.woff')])
# a letra de quem escreve as cartas
MAO=[('Carta crianca','crianca'),('Carta jovem','jovem'),('Carta corrida','corrida'),('Carta firme','firme'),('Carta antiga','antiga'),('Carta maquina','maquina')]
css+=''.join("@font-face{font-family:'%s';font-display:swap;src:url(data:font/woff;base64,%s) format('woff')}\n"%(n,base64.b64encode(open('fontes/'+a+'.woff','rb').read()).decode()) for n,a in MAO)
css+="@font-face{font-family:'Numeros';font-display:swap;size-adjust:92%%;unicode-range:U+30-39,U+2C,U+2E,U+25,U+2B,U+2D;src:url(data:font/woff;base64,%s) format('woff')}\n"%num()
r=lambda n:open('src/'+n,encoding='utf8').read()
h=r('head.html').replace('{{FONTES}}',css.strip())
js='{\n'+'\n'.join(r(n) for n in ['base.js','sede.js','planta.js','cena.js','som.js','tv.js','capas.js','telas.js','telas2.js','inicio.js','cheater.js','vila.js','grupo_ui.js','formatura_ui.js','casa.js','vida_ui.js','infancia_ui.js','cenario_ui.js','rumo_cena.js','rumo_ui.js','amor_ui.js','cidade_ui.js','estudio_vivo.js','rua_ui.js','central_ui.js','mundo_ui.js','andar.js','correio_ui.js','estudio5_ui.js','acoes.js'])+'}\n'
logica=r('logic.js').replace('/*{{MERCADO_MUNDIAL}}*/',r('mercado_mundial.js')).replace('/*{{ACERVO}}*/',r('acervo.js')).replace('/*{{NOVIDADES}}*/',r('novidades.js')).replace('/*{{FUTURO}}*/',r('futuro.js')).replace('/*{{EVENTOS}}*/',r('eventos.js')).replace('/*{{GOSTO}}*/',r('gosto.js')).replace('/*{{V52}}*/','\n'.join(r(n) for n in ['correio_txt.js','correio.js','salas.js','frentes.js','novo15.js'])).replace('/*{{MENTE}}*/',r('mente.js')).replace('/*{{ESTUDIOS}}*/',r('estudios.js')).replace('/*{{REVISTA}}*/',r('revista.js')).replace('/*{{ESCOLA}}*/',r('escola.js')).replace('/*{{FORMATURA}}*/',r('formatura.js')).replace('/*{{VIDA}}*/',r('vida.js')).replace('/*{{HISTORIAS}}*/','\n'.join(r(n) for n in ['historias.js','hist_a.js','hist_b.js','hist_c.js','hist_i.js','cenario.js','cenario2.js'])).replace('/*{{INFANCIA}}*/',r('infancia.js')).replace('/*{{RUMO}}*/','\n'.join(r(n) for n in ['rumo.js','crime.js','paises.js','amor.js','hist_d.js','hist_e.js','hist_f.js','cenario3.js','hist_g.js','cenario4.js'])).replace('/*{{TITULOS}}*/',r('titulos.js')).replace('/*{{CIDADE}}*/',r('cidade.js')).replace('/*{{COLA}}*/',r('cola.js')).replace('/*{{AUTO}}*/',r('auto.js')).replace('/*{{TRAPACA}}*/',r('trapaca.js')).replace('/*{{CENTRAL}}*/','\n'.join(r(n) for n in ['mundo_dados.js','mundo.js','fios_txt.js','fios_txt2.js','fios_txt3.js','fios_txt4.js','fios_txt5.js','fios.js','rua_txt.js','rua.js','central.js']))
os.makedirs('web',exist_ok=True);open('web/logic.js','w',encoding='utf8').write(logica)
for a in (logica,js): assert '</script' not in a.lower()
os.makedirs('web',exist_ok=True)
open('web/index.html','w',encoding='utf8').write(h+'\n<script id="logic">\n'+logica+'</script>\n\n<script>\n'+js+'</script>\n</body>\n</html>\n')
print('index.html',os.path.getsize('web/index.html')//1024,'KB')

# versão do app: a mesma página, sem o que só serve para a web
APP='../app/src/main/assets/' if os.path.isfile('../LEIA-ME.md') else 'android/app/src/main/assets/'
if os.path.isdir(APP):
    os.makedirs(APP+'licencas',exist_ok=True);import re
    a=re.sub(r'<meta name="claude:search"[^>]*>\n','',open('web/index.html',encoding='utf8').read())
    aviso='<script>try{new Function("a?.b??1")}catch(e){document.body.innerHTML=\'<p style="padding:32px;color:#fff;font-size:18px">Atualize o app Android System WebView na Play Store para jogar.</p>\'}</script>'
    a=a.replace('class="b" target="_blank" rel="noopener" href=','class="b" href=');a=a.replace('<script id="logic">',aviso+'\n<script id="logic">',1);open(APP+'index.html','w',encoding='utf8').write(a)
    for n in [n for n in os.listdir('fontes') if n.endswith('.txt')]: open(APP+'licencas/'+n,'w').write(open('fontes/'+n).read())
    print('app',os.path.getsize(APP+'index.html')//1024,'KB')
