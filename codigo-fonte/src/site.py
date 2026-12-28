# prepara a página pública: o mesmo jogo, com a capa e o texto que aparecem quando alguém compartilha o link
import os,re,shutil
E_='https://dan-gomes.github.io/my-game-studio-corp/';T='My Game Studio Corp';D='Crie jogos desde 1986, funde uma cidade e tenha uma vida no meio disso. Um jogo de gestão gratuito, em português e inglês, feito com IA sob direção humana.'
h=open('web/index.html',encoding='utf8').read();h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
m=f'''<meta name="description" content="{D}">
<link rel="canonical" href="{E_}">
<meta property="og:type" content="website">
<meta property="og:title" content="{T}">
<meta property="og:description" content="{D}">
<meta property="og:url" content="{E_}">
<meta property="og:image" content="{E_}capa.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="pt_BR">
<meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
'''
a=f'<title>{T}</title>\n';assert h.count(a)==1;h=h.replace(a,a+m)
os.makedirs('web/site/licencas',exist_ok=True);open('web/site/index.html','w',encoding='utf8').write(h);shutil.copy('../vitrine/capa.png','web/site/capa.png')
for n in os.listdir('fontes'):
    if n.endswith('.txt'):shutil.copy('fontes/'+n,'web/site/licencas/'+n)
print('página pronta em web/site',os.path.getsize('web/site/index.html')//1024,'KB')
