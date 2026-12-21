# ícone em pixels: um controle embaixo de um telhado
from PIL import Image,ImageDraw
M=["........RR...rr...",".......RRRR..rr...","......RRRRRR.rr...",".....RRRRRRRRrr...","....RRRRRRRRRRr...","...RRRRRRRRRRRR...","..RRRRRRRRRRRRRR..",".rrrrrrrrrrrrrrrr.","..WWWWWWWWWWWWWW..","..WSSSSSSSSSSSSW..","..WssssssssssssW..","..WNNNNNNNNNNNNW..","..WNCCCCCCCCCCNW..","..WNCDCCCCCYCCNW..","..WNDDDCCCGCBCNW..","..WNCDCCCCCPCCNW..","..WNCCCNNNNCCCNW..","..WNCCNNNNNNCCNW.."]
C={'W':'#FFF0CC','S':'#C9D3D1','s':'#93A3A1','N':'#0F2A2B','P':'#D23A20','R':'#FF6A45','r':'#D13C1C','L':'#FFF9E8','C':'#FFCB3D','c':'#E3C98D','D':'#14302F','Y':'#FFF9E8','G':'#17A398','R2':'#D23A20','B':'#3457C9'}
W,H=len(M[0]),len(M);col=lambda ch,y:C[ch]
RES='android/app/src/main/res/'
def vetor(path,mono=False,cel=3.0,lado=108):
    ox,oy=(lado-W*cel)/2,(lado-H*cel)/2;g={}
    for y,l in enumerate(M):
        x=0
        while x<W:
            ch=l[x]
            if ch=='.' or mono and ch in 'DYGBPN': x+=1;continue
            c='#FFFFFF' if mono else col(ch,y);x2=x
            while x2<W and l[x2]!='.' and (not mono and col(l[x2],y)==c or mono and l[x2] not in 'DYGBPN'): x2+=1
            g.setdefault(c,[]).append('M%.2f,%.2fh%.2fv%.2fh%.2fz'%(ox+x*cel,oy+y*cel,(x2-x)*cel,cel+.04,-(x2-x)*cel));x=x2
    open(RES+path,'w').write('<?xml version="1.0" encoding="utf-8"?>\n<vector xmlns:android="http://schemas.android.com/apk/res/android"\n    android:width="108dp"\n    android:height="108dp"\n    android:viewportWidth="108"\n    android:viewportHeight="108">\n'+''.join('    <path\n        android:fillColor="%s"\n        android:pathData="%s" />\n'%(c,''.join(p)) for c,p in g.items())+'</vector>\n')
vetor('drawable/icone_frente.xml');vetor('drawable/icone_mono.xml',True)
def png(n,cel,raio=0,luz=True):
    k=4;im=Image.new('RGBA',(n*k,n*k),(0,0,0,0));d=ImageDraw.Draw(im)
    if raio: d.rounded_rectangle((0,0,n*k-1,n*k-1),raio*k,fill='#0B5558')
    else: d.rectangle((0,0,n*k,n*k),fill='#0B5558')
    if luz and n>=192:
        for i in range(0,n*k,n*k//16): d.rectangle((0,i,n*k,i+n*k//32),fill='#0A4D50')
        if raio:
            m=Image.new('L',im.size,0);ImageDraw.Draw(m).rounded_rectangle((0,0,n*k-1,n*k-1),raio*k,fill=255);im.putalpha(m);d=ImageDraw.Draw(im)
    c=n*cel*k;ox,oy=(n*k-W*c)/2,(n*k-H*c)/2
    for pas in (1,0):
        for y,l in enumerate(M):
            for x,ch in enumerate(l):
                if ch!='.': d.rectangle((ox+x*c+pas*c*.6,oy+y*c+pas*c*.6,ox+(x+1)*c-1+pas*c*.6,oy+(y+1)*c-1+pas*c*.6),fill='#073A3C' if pas else col(ch,y))
    return im.resize((n,n),Image.LANCZOS)
for p,n in dict(mdpi=48,hdpi=72,xhdpi=96,xxhdpi=144,xxxhdpi=192).items(): png(n,.042,n*.2,False).save(RES+f'mipmap-{p}/ic_launcher.png')
png(512,.044).convert('RGB').save('android/loja/icone-512.png')
# prévia: círculo, quadrado arredondado e monocromático
S=Image.new('RGB',(900,320),'#d9d9d9');i=png(280,.0287*1.5);m=Image.new('L',(280,280),0);ImageDraw.Draw(m).ellipse((0,0,279,279),fill=255);S.paste(i,(10,20),m);m=Image.new('L',(280,280),0);ImageDraw.Draw(m).rounded_rectangle((0,0,279,279),62,fill=255);S.paste(i,(310,20),m);S.paste(png(48,.042,10,False),(640,60));S.paste(png(96,.042,20,False),(720,60));S.save('teste/icone.png')
