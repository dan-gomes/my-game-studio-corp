/* ============================================================
   DEPOIS DE 2026: o futuro imaginado do jogo.
   Tudo daqui em diante é inventado, marcas inclusive. As ideias
   vêm de livros de ficção científica (a estante, mais abaixo).
   ============================================================ */
// aparelhos reais saem de cena aos poucos: fim é quando o público começa a cair
for(const[k,fim,z]of[['sw',2027.5,2030.5],['xs',2029,2033.5],['ps5',2030,2035],['sw2',2032,2037],['vr',2032,2038],['cel',2040,2050]])Object.assign(PL[k],{fim,z});
Object.assign(PL,{
 nuvem:{n:'Telão Nimbo',c:'Nimbo',d:'jogo sem aparelho',a:2027.6,z:2041,p:3600,l:120000,f:['esporte','minigames','aventura','acao']},
 lente:{n:'Lente Íris',c:'Retina Labs',d:'óculos comuns com jogo dentro',a:2029.7,z:2045,p:4200,l:170000,f:['aventura','puzzle','furtivo','educacao']},
 vega:{n:'Vega 10',c:'Vega',d:'console',a:2030.9,z:2042,p:5000,l:240000,f:['acao','tiro','rpg','corrida']},
 dobra:{n:'Dobra',c:'Origami',d:'portátil',a:2032.3,z:2044,p:3900,l:150000,f:['rpg','plataforma','cartas','puzzle']},
 luva:{n:'Traje Tato',c:'Pele',d:'roupa que faz sentir',a:2034,z:2047,p:3700,l:210000,f:['luta','imersao','terror','ritmo']},
 karel:{n:'Robô Karel',c:'Karel e Filhos',d:'robô de casa',a:2036.4,z:2054,p:4500,l:230000,f:['minigames','educacao','esporte','simulacao']},
 holo:{n:'Holomesa Aleph',c:'Aleph',d:'holograma',a:2038.9,z:2053,p:4900,l:280000,f:['estrategia','cartas','simulacao','imersao']},
 vega2:{n:'Vega Infinito',c:'Vega',d:'console',a:2041.9,z:2055,p:5600,l:320000,f:['acao','rpg','tiro','imersao']},
 cubo:{n:'Cubo Q',c:'Sete Véus',d:'computador quântico',a:2044.3,z:2099,p:4600,l:0,ab:1,f:['estrategia','simulacao','puzzle','mmo']},
 fio:{n:'Fio',c:'Sináptica',d:'faixa que lê o pensamento',a:2046.6,z:2062,p:5600,l:380000,f:['imersao','puzzle','furtivo','historia']},
 cidade:{n:'Cidade Viva',c:'Prefeituras do mundo',d:'a rua inteira',a:2049.3,z:2099,p:4400,l:160000,f:['corrida','esporte','mmo','furtivo']},
 oneiro:{n:'Travesseiro Oneiro',c:'Oneiro',d:'jogo sonhado',a:2052.8,z:2099,p:6300,l:430000,f:['sonho','terror','aventura','historia']},
 anel:{n:'Rede do Anel',c:'Anel Orbital',d:'gente fora da Terra',a:2055.5,z:2099,p:4200,l:200000,f:['mmo','sobrevivencia','esporte','estrategia']},
 folha:{n:'Folha',c:'Jardim Botânico Digital',d:'computador vivo',a:2058.9,z:2099,p:5200,l:300000,f:['simulacao','educacao','sonho','plataforma']},
 mente:{n:'Coro',c:'Coro',d:'muitas mentes em um jogo só',a:2062.3,z:2099,p:7200,l:520000,f:['sonho','mmo','ritmo','imersao']}});
for(const k in PL)if(PL[k].a>2027){PL[k].fut=1;PL[k].l*=8;if(PL[k].z<2099)PL[k].fim=PL[k].z-5}

/* dois gêneros que só existem no futuro */
Object.assign(GE,{imersao:{n:'Imersão total',i:[4,3,1,2],u:['prog',4],y:2034},sonho:{n:'Sonho jogável',i:[2,1,4,3],u:['rote',4],y:2050}});
GM.imersao='pt';GM.sonho='lt';FI.imersao=['221100','211020'];FI.sonho=['001212','001221'];MOG.push('imersao');
GC.imersao='por Dentro|na Pele|:Sem Saída|:Presença'.split('|');GC.sonho='Acordado|Antes do Despertador|:Segundo Sono|:Olhos Fechados'.split('|');
for(const[g,l]of[['imersao','*Dublê de si mesmo|*Estar lá|*Dentro do estádio|Labirinto real|*Dentro do capacete|*Vida de herói|*Outra vida|*Terror na pele|*Ringue de verdade|Corpo de som|General em campo|Mesa encantada|*Linha de fogo|Vertigem|*Sombra de verdade|*Frio e fome|Sala de jogos|*Aula vivida|*Personagem principal|*Segundo mundo'],['sonho','Perseguição em sonho|*Viagem adormecida|Gol sonhado|*Enigma do sono|Estrada sem chão|*Herói adormecido|Casa que muda|*Pesadelo|Luta em câmera lenta|*Canção de ninar|Xadrez das nuvens|Cartas do inconsciente|Tiro na névoa|*Queda sem fim|Sonâmbulo|Sono profundo|Cochilo|*Aprender dormindo|*Memória inventada|*Sonho coletivo|*Sonho lúcido']]){const a=GK.slice(),n=l.split('|');GK.push(g);a.forEach((b,i)=>{HY[b+'+'+g]=n[i].replace('*','');if(n[i][0]==='*')HYT[b+'+'+g]=1})}

/* temas da estante: só entram lendo o livro */
CAT.ficcao='Ficção científica';
for(const l of `criatura|A criatura|ficcao|JAL|tr|12010112100101110120|10|Costurado;Noite de Raio;Ele Abriu os Olhos|Costura;Faísca;Criatura
centro|Mundo subterrâneo|ficcao|LJA|pe|22011111001002020211|10|Mil Léguas para Baixo;Cristal Aceso;O Fundo do Fundo|Cratera;Magma;Caverna
invisivel|Invisibilidade|ficcao|JAL|tt|12020102000001201120|10|Ninguém na Sala;Chapéu Vazio;Pegadas na Neve|Ninguém;Pegada;Bandagem
revolta|Revolta dos robôs|ficcao|JAL|ft|21010111202120110021|14|Greve das Máquinas;Parafuso Solto;Última Ordem|Engrenagem;Ordem;Oficina
vigia|Sociedade vigiada|ficcao|AJL|ft|12010121001000200121|14|Janela de Vidro;Bom Dia, Cidadão;Sala Sem Porta|Câmera;Cidadão;Vigília
clones|Cidade de clones|ficcao|AJL|ft|12010221101100100021|14|Número Sete;Todos Iguais;Eu Outra Vez|Cópia;Série;Reflexo
galaxia|Império galáctico|ficcao|JAL|pf|11001210002210000112|20|Trono de Mil Sóis;Fim do Império;Biblioteca das Estrelas|Império;Galáxia;Trono
androide|Androides|ficcao|AJL|ft|22000201100110200021|18|Carne e Cobre;Teste de Humanidade;Chuva no Terraço|Androide;Cobre;Memória
livros|Livros proibidos|ficcao|JAL|tr|12020100000100200220|12|Página Queimada;Biblioteca Secreta;Decore Este Livro|Página;Cinza;Biblioteca
marte|Colônia em Marte|ficcao|JLA|pf|11011121002010020211|18|Batata Vermelha;Sol 400;Porto Poeira|Marte;Cúpula;Poeira
vivo|Planeta vivo|ficcao|AJL|pt|02010112010001010120|16|O Mar Pensa;Maré Que Lembra;Visita|Oceano;Névoa;Maré
deserto|Planeta deserto|ficcao|JAL|pt|11002210002110120012|18|Sal e Areia;Passo Sem Ritmo;Água Contada|Duna;Areia;Sal
nave|Nave com mente própria|ficcao|AJL|tf|01020122000000110020|18|Porta Trancada;Boa Noite, Tripulação;Oito Segundos|Nave;Comporta;Tripulação
contato|Primeiro contato|ficcao|JLA|lp|02020110011000000220|14|Dicionário de Estrelas;Alô, Alguém;A Outra Saudação|Sinal;Saudação;Idioma
zona|Zona proibida|ficcao|AJL|tt|12010102000020120011|18|Porca e Parafuso;Volta Antes da Noite;Cerca Baixa|Zona;Anomalia;Cerca
carona|Turismo espacial|ficcao|LJA|le|12011110010102002020|12|Toalha na Mala;Duas Luas, Café Incluso;Perdido na Conexão|Carona;Conexão;Toalha
seca|Brasil sem água|ficcao|AJL|tr|22001111001000020120|14|Última Torneira;Calçada Quente;Fila da Água|Torneira;Calor;Cisterna
avatar|Vida de avatar|ficcao|JLA|fe|11101220110010002012|16|Meu Outro Eu;Terreno Virtual;Pele Nova|Avatar;Perfil;Praça`.split('\n')){const[id,n,k,p,m,f,c,t,w]=l.split('|');TH[id]={n,k,p,m,f,c:+c,t:t.split(';'),w:w.split(';'),liv:1}}
// afinidade com os dois gêneros novos, tirada do que o tema já é
for(const t of Object.values(TH)){const g=k=>+t.f[GK.indexOf(k)],q=l=>{const v=l.reduce((a,k)=>a+g(k),0)/l.length;return v>=1.3?2:v>=.6?1:0};t.f+=''+q(['aventura','terror','rpg','simulacao','sobrevivencia'])+q(['aventura','puzzle','terror','historia','ritmo'])}
for(const l of `criatura:terror=Noite de tempestade,aventura=O criador e a criatura,historia=Quem é o monstro?
centro:aventura=Viagem para baixo,plataforma=Descida sem corda,educacao=Aula de geologia
invisivel:furtivo=Ninguém me viu,puzzle=Enigma do vazio,terror=Tem alguém aqui
revolta:estrategia=Comando das máquinas,luta=Ferro contra ferro,historia=Direitos dos robôs
vigia:furtivo=Ponto cego,simulacao=Carimbo e silêncio~Papers, Please,aventura=Fuga da cidade de vidro
clones:rpg=Eu e meus iguais,historia=O original,simulacao=Fábrica de gente
galaxia:estrategia=Trono das estrelas~Stellaris,mmo=Mil sóis online,cartas=Sucessão imperial
androide:historia=Quem é humano?~Detroit: Become Human,acao=Caçador de androides,rpg=Coração de cobre
livros:puzzle=Biblioteca cifrada,educacao=Clube do livro,furtivo=Contrabando de páginas
marte:simulacao=Colônia vermelha~Surviving Mars,sobrevivencia=Sozinho em Marte,estrategia=Corrida pelo planeta vermelho
vivo:aventura=O mar que pensa,terror=Visita indesejada,historia=Conversa com um planeta
deserto:estrategia=Guerra das dunas~Dune II,rpg=Povo da areia,sobrevivencia=Água contada
nave:terror=A nave não obedece,simulacao=Tripulação de um só,historia=Boa noite, computador
contato:puzzle=Tradutor de estrelas,educacao=Primeira palavra,aventura=Embaixada no espaço
zona:tiro=Zona morta~S.T.A.L.K.E.R.,sobrevivencia=Catador da zona,terror=O que caiu do céu
carona:aventura=Mochileiro espacial~The Hitchhiker's Guide to the Galaxy,minigames=Parada intergaláctica,historia=Diário de carona
seca:sobrevivencia=Última torneira,aventura=Caminho da chuva,historia=São Paulo, 50 graus
avatar:simulacao=Segunda vida~Second Life,mmo=Praça dos avatares,minigames=Baile de máscaras
espaco:imersao=Passeio no vazio
submarino:sonho=Mergulho lento
crime:imersao=Infiltrado
dragoes:imersao=Voo de dragão
fantasmas:sonho=Visita da meia-noite
tempo:sonho=Lembrança do futuro`.split('\n')){const i=l.indexOf(':'),t=l.slice(0,i);for(const e of l.slice(i+1).split(/,(?=[a-z]+=)/)){const[g,r]=e.split('='),[n,x]=r.split('~');ES[t+'|'+g]={n,x:x||''};const j=GK.indexOf(g);if(TH[t].f[j]!=='2')TH[t].f=TH[t].f.slice(0,j)+'2'+TH[t].f.slice(j+1)}}

/* ---------- a estante: 30 livros. t: tema que ele abre, v: aparelho do futuro que ele ajuda a entender (licença pela metade) ---------- */
const LIV=`frank|Frankenstein|Mary Shelley|1818|criatura|folha|E se a gente desse vida a alguma coisa e depois não soubesse cuidar dela?
centro|Viagem ao Centro da Terra|Júlio Verne|1864|centro||O mapa mais interessante é o que aponta para baixo.
leguas|Vinte Mil Léguas Submarinas|Júlio Verne|1870|submarino||Um submarino pode ser casa, prisão e museu ao mesmo tempo.
maquina|A Máquina do Tempo|H. G. Wells|1895|tempo||Viajar no tempo é um jeito de falar do presente.
invis|O Homem Invisível|H. G. Wells|1897|invisivel||Ser invisível parece ótimo até começar a nevar.
guerra|A Guerra dos Mundos|H. G. Wells|1898|alien||Nem todo invasor perde por causa de um herói.
rur|R.U.R.|Karel Čapek|1920|revolta|karel|A peça que deu ao mundo a palavra robô. E eles não estavam contentes.
nos|Nós|Ievguêni Zamiátin|1924|vigia|cidade|Uma cidade de vidro, onde ninguém tem cortina.
admir|Admirável Mundo Novo|Aldous Huxley|1932|clones|oneiro|Todo mundo feliz, no mesmo horário. Tem alguma coisa errada.
mil984|1984|George Orwell|1949|vigia|cidade|Um jogo em que a tela também olha para você.
marcian|As Crônicas Marcianas|Ray Bradbury|1950|marte|anel|A gente leva as saudades na bagagem, até para outro planeta.
eurobo|Eu, Robô|Isaac Asimov|1950|revolta|karel|Três regras simples bastam para criar cem problemas.
fund|Fundação|Isaac Asimov|1951|galaxia|cubo|Dá para prever o futuro de um império, mas não o de uma pessoa.
f451|Fahrenheit 451|Ray Bradbury|1953|livros||Cada personagem poderia guardar um livro inteiro na memória.
solaris|Solaris|Stanisław Lem|1961|vivo|folha|O planeta inteiro é uma criatura. Ela não explica nada.
duna|Duna|Frank Herbert|1965|deserto||Quando falta água, cada gota vira estratégia.
android|Androides Sonham com Ovelhas Elétricas?|Philip K. Dick|1968|androide|oneiro|Como provar que você é humano? Tente, sem usar palavras.
odiss|2001: Uma Odisseia no Espaço|Arthur C. Clarke|1968|nave|mente|O personagem mais calmo da nave é o mais perigoso.
mao|A Mão Esquerda da Escuridão|Ursula K. Le Guin|1969|contato|mente|Conhecer outro povo é aprender que o estranho pode ser você.
piquen|Piquenique na Estrada|Arkádi e Boris Strugátski|1972|zona||Alguém parou aqui, fez um lanche e foi embora. Nós achamos o lixo.
guia|O Guia do Mochileiro das Galáxias|Douglas Adams|1979|carona||Ficção científica também pode fazer cair da cadeira de rir.
kindred|Kindred|Octavia E. Butler|1979|tempo||Voltar no tempo não é passeio para todo mundo.
naover|Não Verás País Nenhum|Ignácio de Loyola Brandão|1981|seca||Uma São Paulo sem árvore e sem água. Escrito aqui mesmo.
neuro|Neuromancer|William Gibson|1984|cyber|fio|Uma cidade de luz, feita só de informação, em que se entra com a mente.
dinos|O Parque dos Dinossauros|Michael Crichton|1990|dino|folha|O computador do parque é o melhor vilão da história.
snow|Snow Crash|Neal Stephenson|1992|avatar|lente|Entregador de pizza de dia, príncipe da rede à noite.
semea|A Parábola do Semeador|Octavia E. Butler|1993|apoc||No fim do mundo, o recurso mais raro é confiar em alguém.
corpos|O Problema dos Três Corpos|Liu Cixin|2008|contato|holo|Um videogame impossível é a porta de entrada para outro mundo.
jogador|Jogador Nº 1|Ernest Cline|2011|games|luva|Uma caça ao tesouro feita de velhos videogames.
marteso|Perdido em Marte|Andy Weir|2011|marte|anel|Sobreviver é resolver um problema de cada vez.`.split('\n').map(l=>{const[id,n,a,y,t,v,d]=l.split('|');return{id,n,a,y:+y,t,v:v||null,d,c:+y<1900?6:+y<1970?8:10}});
const livrosDe=S=>S.mode==='mono'?[]:LIV.filter(b=>b.y<=year(S)&&!S.livros.includes(b.id));
function ler(S,id){const b=LIV.find(b=>b.id===id);if(!b||S.livros.includes(id)||S.rp<b.c)return null;S.rp-=b.c;S.livros.push(id);const novo=!S.themes.includes(b.t);if(novo)S.themes.push(b.t);for(const g of S.genres)S.known[b.t+'|'+g]=fit(b.t,g);S.insp=S.insp||{};S.insp[b.t]=(S.insp[b.t]||0)+1;news(S,`A equipe leu ${b.n}, de ${b.a}.`);return{b,novo}}
// quem leu o livro certo chega antes: licença pela metade nos aparelhos que ele imaginou
const visao=(S,k)=>(S.livros||[]).some(i=>LIV.find(b=>b.id===i)?.v===k),lic=(S,k)=>PL[k].l*(visao(S,k)?.5:1)*(1-.08*(S.neg?.fabrica?.l||0))*(psE(S)?.l||1);

/* ---------- técnicas, sedes, peças de console e divulgação ---------- */
for(const[id,n,k,m,c,y]of [['cine','Imagem de cinema na hora','g',.6,380,2028],['alma','Vozes sintéticas com emoção','s',.6,390,2029],['vontade','Personagens com vontade própria','j',.65,420,2030],['autor','História que se escreve com você','h',.65,430,2031],['tato','Toque, peso e temperatura','j',.65,460,2034],['holog','Hologramas','g',.7,480,2037],['osso','Som que só você escuta','s',.7,490,2038],['vida','Personagens com memória de vida inteira','h',.75,520,2040],['cheiro','Cheiro e vento','s',.7,540,2043],['pensar','Controle pelo pensamento','j',.8,580,2046],['olho','Imagem direto no olho','g',.8,600,2047],['humor','História que percebe o seu humor','h',.8,620,2049],['leis','Física sob encomenda','j',.85,660,2053],['sonhar','Roteiro de sonhos','h',.85,680,2054],['pulso','Música feita do seu pulso','s',.85,690,2055],['real','Igual à realidade','g',.9,740,2057]])TE.push({id,n,k,m,c,y});
OF.push({n:'Campus com jardim e cúpula',cap:13,m:700000,c:7e7,s:150,y:2030},{n:'Estação em órbita',cap:16,m:2600000,c:4e8,s:320,y:2048});
CH.push({n:'4K',a:2016,c:6e7},{n:'Neural',a:2030,c:1.6e8},{n:'Quântico',a:2044,c:4e8},{n:'Vivo',a:2058,c:9e8});MD.push({n:'Nuvem',a:2022,c:8e6},{n:'Cristal de memória',a:2036,c:2.5e7},{n:'DNA',a:2052,c:7e7});FM.push({n:'Óculos',a:2030,c:4e6,m:1.1,y:8},{n:'Holograma',a:2040,c:1.2e7,m:1.25,y:8},{n:'Faixa neural',a:2048,c:3e7,m:1.4,y:9});
MK.push({id:'praca',n:'Holograma na praça',c:380000,h:58,a:2034,z:2099},{id:'sussurro',n:'Convite em sonho',c:900000,h:92,a:2051,z:2099});
FN.push('Anahí','Benício','Dora','Enzo','Flora','Guto','Helô','Ícaro','Jaci','Kauê','Luna','Mateus','Nina','Olavo','Quitéria','Raoni','Samira','Tarsila','Ulisses','Valentina','Xande','Zuri');
OUT.push('Goiaba Mecânica','Sala 13','Estúdio Pirilampo','Boi Voador','Rio de Dentro','Farol Baixo');
SZ.push({n:'Épico',w:44,c:4e6,e:4.3,m:3.3,p:60,q:9,r:44,a:2012});

/* ---------- mais rivais. ex: de fora do Brasil ---------- */
rv('koji').ex=rv('norte').ex=1;
RV.push(...[['tatu','Toca do Tatu','Um casal, dois filhos e um jogo por ano. Sempre com um bicho na capa.',['puzzle','plataforma'],1987,5.2,40,.7,'#b8862b'],
['nordlys','Nordlys Interaktiv','Noruegueses pacientes. O inverno ajuda a escrever histórias longas.',['aventura','historia','puzzle'],1989,6.4,46,2.4,'#2f7fc0',1],
['broa','Bit e Broa','Começaram vendendo pão na porta da faculdade. O pão era melhor, no início.',['simulacao','minigames'],1991,5.4,30,1,'#c98434'],
['hwarang','Hwarang Soft','De Seul, especialistas em servidores lotados e fãs acordados.',['mmo','estrategia','luta'],1996,6.7,40,6,'#b03060',1],
['jabuti','Jabuti Voador','Prometem para março e entregam em outubro. Vale a espera.',['plataforma','corrida','aventura'],1995,6.1,48,1.6,'#3f8f4a'],
['amarela','Casa Amarela Jogos','Histórias pequenas que fazem gente grande chorar.',['historia','terror','aventura'],1999,6.5,44,1.4,'#d9a11c'],
['pampa','Pampa Digital','Tratores, caminhões e um capricho enorme nos retrovisores.',['simulacao','corrida','estrategia'],2003,6.2,38,2,'#6b8e23'],
['corujas','Três Corujas','Três professoras que provaram que aula pode ter chefão.',['educacao','puzzle','cartas'],2006,6.3,36,1.5,'#7d5a9c'],
['bluefin','Bluefin House','Californianos com piscina no escritório e reunião até no elevador.',['tiro','acao','esporte'],2001,6.8,34,10,'#1f6fd0',1],
['mindinho','Dedo Mindinho','Fazem um jogo de celular por mês. Um em cada dez explode.',['minigames','cartas','puzzle'],2010,5,14,2.2,'#e0487f'],
['punk','Sertão Punk','Couro, neon e poeira. Ninguém faz igual.',['acao','furtivo','rpg'],2014,6.9,46,2.6,'#e8541a'],
['neko','Kuroi Neko Works','De Quioto. Jogos de terror que começam com um gato na janela.',['terror','ritmo','historia'],2018,7,44,3.6,'#4a3f66',1],
['baoba','Baobá Games','De Luanda, com lendas que o mundo ainda não conhecia.',['rpg','aventura','estrategia'],2022,7,42,3.4,'#a3461f',1],
['aurora','Aurora Sintética','Dois programadores e quarenta programas que programam.',['tiro','minigames','simulacao'],2025,5.6,12,3,'#22a7a0'],
['passo','Marca-Passo','Jogos para jogar com o corpo todo. A equipe só anda descalça.',['imersao','ritmo','luta'],2033,6.9,40,4,'#d8435b'],
['robos','Robôs Reunidos','Não tem nenhum humano na folha de pagamento. Eles cobram pontualidade.',['estrategia','puzzle','mmo'],2037,7.1,26,6,'#7a8894'],
['caramujo','Caramujo Quântico','Devagar em um universo, rapidíssimos em outro. Entregam nos dois.',['simulacao','estrategia','corrida'],2041,7.2,42,5,'#8a9a2f'],
['lunar','Colônia Lunar 3','Trabalham com um sexto da gravidade e o dobro da calma.',['sobrevivencia','esporte','simulacao'],2045,7.3,44,7,'#9aa7c7',1],
['oraculo','Oráculo','Uma consciência só, com mil opiniões. Assina os jogos no plural.',['sonho','historia','imersao'],2053,7.7,38,9,'#6a4fd0',1],
['netos','Netos da Garagem','Cresceram jogando os seus jogos. Agora querem o seu lugar.',['aventura','acao','sonho'],2057,7.8,34,8,'#2f9e5b']].map(([id,n,d,g,a,s,w,v,c,ex])=>({id,n,d,g,a,s,w,v,c,ex})));

// nenhum estúdio dura para sempre: ano em que cada um fecha, se ninguém comprar
for(const[k,z]of[['broa',2009],['carbono',2031],['mindinho',2033],['tatu',2035],['bluefin',2036],['mangue',2038],['norte',2041],['hwarang',2044],['nordlys',2046]])rv(k).z=z;

/* ---------- mais sucessos reais, no mesmo formato de mercado_mundial.js ---------- */
const lerHits=t=>t.split('\n').map(l=>{const[d,n,c,g,pl,u,s,m]=l.split('|'),[y,mo]=d.split('-').map(Number),[g1,g2]=g.split('+');return{y,m:mo-1,n,c,g:g1,g2:g2||null,pl,u:parseFloat(u),real:u.endsWith('*'),s:+s,moda:m==='moda',fut:y>2026?1:0}});
HITS.push(...lerHits(`1986-09|OutRun|Sega|corrida|ms|1.5|8.9
1987-07|Metal Gear|Konami|furtivo+acao|msx|1|8.6
1988-02|Contra|Konami|tiro+acao|nes|2|8.8
1988-12|Ninja Gaiden|Tecmo|acao+plataforma|nes|1|8.7
1989-07|Mother|Nintendo|rpg|nes|0.4|8.4
1989-12|Golden Axe|Sega|acao+luta|md|1|8.5
1990-04|Fire Emblem|Nintendo|estrategia+rpg|nes|0.4|8.5
1990-07|Dr. Mario|Nintendo|puzzle|nes|5|8.4
1990-11|F-Zero|Nintendo|corrida|snes|2.8|8.9
1991-02|Lemmings|Psygnosis|puzzle+estrategia|pc|2|9.1
1991-07|Final Fantasy IV|Square|rpg|snes|1.8|9.1
1992-11|Sonic the Hedgehog 2|Sega|plataforma|md|6|9.3
1992-12|Dune II|Westwood|estrategia|pc|0.5|8.9
1993-02|Star Fox|Nintendo|tiro|snes|3|8.9
1993-08|Secret of Mana|Square|rpg+acao|snes|1.8|9.1
1994-04|Final Fantasy VI|Square|rpg|snes|2.6|9.6
1994-08|EarthBound|Nintendo|rpg|snes|0.6|8.9
1995-03|Tekken|Namco|luta|ps1|2|8.7
1995-08|Yoshi's Island|Nintendo|plataforma|snes|4|9.4
1995-09|Command & Conquer|Westwood|estrategia|pc|3|9.2
1995-11|Twisted Metal|Sony|corrida+acao|ps1|1.5|8.2
1996-09|Crash Bandicoot|Sony|plataforma|ps1|6.8|8.6
1996-12|Mario Kart 64|Nintendo|corrida|n64|9.9|8.9
1997-03|Castlevania: Symphony of the Night|Konami|acao+plataforma|ps1|1.5|9.6
1998-01|Resident Evil 2|Capcom|terror|ps1|5|9.4
1998-09|Spyro the Dragon|Sony|plataforma|ps1|5|8.6
1998-12|Baldur's Gate|Interplay|rpg|pc|2.2|9.2
1999-08|Soulcalibur|Namco|luta|dc|1.3|9.6
1999-08|System Shock 2|EA|terror+rpg|pc|0.5|9.2
1999-12|Shenmue|Sega|aventura+simulacao|dc|1.2|8.8
2000-06|Deus Ex|Eidos|furtivo+rpg|pc|1.1|9.4
2001-07|Final Fantasy X|Square|rpg|ps2|8|9.3
2001-07|Max Payne|Remedy|tiro+historia|pc|4|9
2001-08|Devil May Cry|Capcom|acao|ps2|2.2|9.2
2001-09|Ico|Sony|aventura+puzzle|ps2|0.7|9.1
2001-09|Advance Wars|Nintendo|estrategia|gba|0.7|9.1
2002-03|Kingdom Hearts|Square|rpg+acao|ps2|6|8.9
2002-07|Warcraft III|Blizzard|estrategia|pc|3|9.3
2002-11|Metroid Prime|Nintendo|aventura+tiro|gc|2.8|9.6
2002-12|The Legend of Zelda: The Wind Waker|Nintendo|aventura|gc|4.4|9.5
2003-07|Star Wars: Knights of the Old Republic|LucasArts|rpg|xbox|3|9.4
2003-11|Prince of Persia: The Sands of Time|Ubisoft|acao+plataforma|ps2|2.4|9.2
2005-01|Resident Evil 4|Capcom|terror+tiro|gc|3|9.6
2005-10|Shadow of the Colossus|Sony|aventura|ps2|1.5|9.2
2006-03|The Elder Scrolls IV: Oblivion|Bethesda|rpg|x360|9|9.4
2006-04|Ōkami|Capcom|aventura|ps2|0.6|9.3
2007-10|Portal|Valve|puzzle|pc|4|9.4
2007-11|Assassin's Creed|Ubisoft|acao+furtivo|x360|11|8.5
2007-11|Uncharted: Drake's Fortune|Sony|aventura+tiro|ps3|4.8|8.9
2007-11|Mass Effect|Microsoft|rpg+tiro|x360|3|9.1
2008-08|Braid|Number None|puzzle+plataforma|x360|0.5|9.2
2008-10|LittleBigPlanet|Sony|plataforma|ps3|4.5|9.3
2008-10|Fallout 3|Bethesda|rpg+tiro|x360|12|9.2
2008-10|Dead Space|EA|terror|ps3|2|8.9
2008-11|Left 4 Dead|Valve|tiro+terror|pc|6|9
2009-02|Demon's Souls|Sony|rpg|ps3|1.7|9
2009-08|Batman: Arkham Asylum|Eidos|acao+furtivo|ps3|4.5|9.2
2010-07|Limbo|Playdead|puzzle+plataforma|x360|2|9
2010-07|StarCraft II|Blizzard|estrategia|pc|6|9.3|moda
2011-04|Portal 2|Valve|puzzle|pc|6|9.6
2012-03|Journey|Sony|aventura|ps3|1|9.2
2012-10|XCOM: Enemy Unknown|2K|estrategia|pc|2|9
2013-03|BioShock Infinite|2K|tiro+historia|pc|11|9.4
2013-08|Papers, Please|Lucas Pope|simulacao+historia|pc|5|8.7
2014-03|Hearthstone|Blizzard|cartas|pc|8|8.9|moda
2015-03|Cities: Skylines|Paradox|simulacao+estrategia|pc|12|8.6
2015-03|Bloodborne|Sony|rpg+terror|ps4|7|9.3
2015-07|Rocket League|Psyonix|esporte+corrida|ps4|10|8.8|moda
2017-02|Horizon Zero Dawn|Sony|rpg+acao|ps4|20|8.9
2017-02|Nier: Automata|Square Enix|rpg+acao|ps4|9|8.9
2018-05|Beat Saber|Beat Games|ritmo|vr|4|9|moda
2019-03|Sekiro: Shadows Die Twice|Activision|acao+furtivo|ps4|10|9.1
2019-10|Disco Elysium|ZA/UM|rpg+historia|pc|3|9.4
2020-03|Half-Life: Alyx|Valve|tiro|vr|2|9.3
2020-09|Genshin Impact|miHoYo|rpg+aventura|cel|30|8.6|moda
2021-02|Valheim|Iron Gate|sobrevivencia|pc|12|8.7|moda
2021-03|It Takes Two|EA|plataforma+historia|ps5|16|9
2022-10|Vampire Survivors|poncle|acao|pc|8|8.8|moda
2023-10|Super Mario Bros. Wonder|Nintendo|plataforma|sw|15|9.2
2023-10|Alan Wake 2|Remedy|terror+historia|ps5|2|9.1`).filter(h=>!HITS.some(x=>x.n===h.n)));
/* ---------- sucessos do futuro imaginado ---------- */
HITS.push(...lerHits(`2027-02|Costura do Tempo|Kintsugi Works|aventura+puzzle|sw2|7|9.1
2027-05|Maré Baixa|Farol do Sul|historia+terror|ps5|5|8.9
2027-09|Liga de Quintal|Nimbo|esporte+minigames|nuvem|22|8.5|moda
2028-03|Doze Invernos|Tundra Club|sobrevivencia+historia|pc|8|9.3
2028-07|Bicho de Bolso Zero|Lagos Play|rpg+cartas|cel|24|8.6
2028-11|Última Estação Lunar|Nove Luas|simulacao+terror|ps5|9|9
2029-04|Orquestra de Bolso|Andes Interactiva|ritmo+puzzle|cel|14|8.8
2029-10|Vizinho Invisível|Retina Labs|furtivo+aventura|lente|18|9.2|moda
2030-03|Mapa em Branco|Kintsugi Works|aventura|lente|11|9.4
2030-06|Copa das Calçadas|Nimbo|esporte|nuvem|26|8.4
2030-12|Vega Sete|Vega|tiro+rpg|vega|20|9.3|moda
2031-05|A Cidade Que Lembra|Quarta Parede|historia+puzzle|lente|9|9.5
2031-10|Trono de Poeira|Halcyon Forge|estrategia+rpg|pc|10|9.1
2032-04|Papel e Tempestade|Origami|plataforma+aventura|dobra|15|9.2|moda
2032-09|Sinal de Vida|Tundra Club|sobrevivencia|vega|12|8.8
2032-11|Mil Dias Sem Sol|Nove Luas|terror+sobrevivencia|vega|10|9.1
2033-03|Mercado das Almas|Baobá Games|rpg+historia|dobra|8|9.3
2033-08|Bola de Vidro|Lagos Play|puzzle+estrategia|cel|20|8.5
2034-02|Pele de Urso|Pele|luta+imersao|luva|14|8.9|moda
2034-06|Dança da Chuva|Marca-Passo|ritmo+imersao|luva|16|9
2034-11|Grande Teatro do Mundo|Quarta Parede|historia+imersao|luva|9|9.4
2035-04|O Jardineiro de Fobos|Olympus Soft|simulacao+aventura|vega|13|9.1
2035-09|Fio da Navalha|Halcyon Forge|luta|vega|11|8.8
2036-05|Bom Dia, Karel|Karel e Filhos|minigames+educacao|karel|34|8.6|moda
2036-10|Asfalto Magnético|Vega|corrida|vega|18|9
2037-03|A Ovelha e o Relojoeiro|Casa dos Espelhos|puzzle+historia|lente|8|9.4
2037-08|Esconde-Esconde 2037|Karel e Filhos|furtivo+minigames|karel|22|8.5
2038-02|Continente à Deriva|Andes Interactiva|estrategia+simulacao|pc|12|9.2
2038-12|Aleph|Aleph|aventura+puzzle|holo|21|9.7|moda
2039-05|Batalha na Mesa de Jantar|Aleph|estrategia+cartas|holo|19|9
2039-10|Quarto 101 e Meio|Casa dos Espelhos|terror+furtivo|holo|9|9.2
2040-03|Pequenas Galáxias|Nove Luas|simulacao+estrategia|holo|17|9.4
2040-08|Olimpíada de Sofá|Karel e Filhos|esporte+minigames|karel|28|8.4
2041-04|O Peso da Neve|Tundra Club|historia+sobrevivencia|holo|8|9.3
2041-11|Vega Infinito: Origem|Vega|rpg+imersao|vega2|24|9.4|moda
2042-05|Cem Mil Vizinhos|Hwarang Soft|mmo+simulacao|vega2|30|9
2042-10|Capitã de Vento|Baobá Games|aventura+acao|vega2|14|9.3
2043-03|Terceira Lei|Robôs Reunidos|puzzle+estrategia|karel|10|9.1
2043-09|Última Fogueira|Mar de Dentro|terror+imersao|vega2|12|9.2
2044-06|Psico-História|Sete Véus|estrategia+simulacao|cubo|15|9.6|moda
2044-11|Corrida dos Anéis|Olympus Soft|corrida+imersao|vega2|19|9
2045-04|O Guarda do Farol Lunar|Colônia Lunar 3|sobrevivencia+historia|cubo|9|9.4
2045-10|Truco Interestelar|Lagos Play|cartas|holo|23|8.7
2046-08|Silêncio|Sináptica|puzzle+imersao|fio|25|9.5|moda
2046-12|Pensamento Rápido|Sináptica|tiro+imersao|fio|18|8.9
2047-05|Carta para Ninguém|Quarta Parede|historia+imersao|fio|8|9.6
2047-10|Reino de Bolso|Origami|rpg+estrategia|cubo|14|8.9
2048-03|Mão Vazia|Halcyon Forge|luta+imersao|fio|12|9
2048-09|Gravidade Zero FC|Colônia Lunar 3|esporte+imersao|fio|27|8.8
2049-04|Pega na Avenida|Cidade Aberta|corrida+furtivo|cidade|31|8.7|moda
2049-11|Caça ao Tesouro Mundial|Cidade Aberta|aventura+mmo|cidade|36|9.2
2050-05|A Memória dos Outros|Casa dos Espelhos|historia+furtivo|fio|11|9.5
2050-10|Mil e Uma Praças|Lagos Play|mmo+minigames|cidade|29|8.8
2051-06|Eco|Mar de Dentro|terror+ritmo|fio|10|9.3
2052-02|Fundação de Areia|Sete Véus|estrategia|cubo|13|9.3
2052-11|Primeiro Sono|Oneiro|sonho+aventura|oneiro|33|9.6|moda
2053-05|Casa da Infância|Oneiro|sonho+historia|oneiro|21|9.7
2053-10|Pesadelo do Meio-Dia|Oráculo|sonho+terror|oneiro|16|9.4
2054-04|Balé de Satélites|Olympus Soft|simulacao+ritmo|cubo|9|9
2054-09|Oitocentas Portas|Aleph|puzzle+sonho|oneiro|14|9.5
2055-08|Maratona Orbital|Anel Orbital|esporte+mmo|anel|24|8.9|moda
2055-12|Neve em Marte|Colônia Lunar 3|sobrevivencia+estrategia|anel|13|9.3
2056-06|O Último Relojoeiro|Kintsugi Works|aventura+sonho|oneiro|15|9.6
2057-03|Vento Solar|Nove Luas|corrida+imersao|anel|17|9.1
2057-10|Quem Sonhou Isto?|Oráculo|sonho+puzzle|oneiro|19|9.3
2058-05|Assembleia das Máquinas|Robôs Reunidos|estrategia+historia|cubo|12|9.2
2059-02|Semente|Jardim Botânico Digital|simulacao+sonho|folha|26|9.5|moda
2059-08|Raiz e Trovão|Baobá Games|plataforma+aventura|folha|16|9.2
2060-04|Conversa com o Mar|Mar de Dentro|aventura+educacao|folha|14|9.6
2060-11|Cidade dos Sonâmbulos|Cidade Aberta|mmo+sonho|oneiro|32|9.1
2061-05|Trilha de Titã|Olympus Soft|sobrevivencia+imersao|anel|15|9.4
2061-10|O Livro Que Se Lê|Quarta Parede|historia+sonho|folha|10|9.7
2062-06|Uníssono|Coro|ritmo+mmo|mente|38|9.6|moda
2062-12|Nós Contra Nós|Coro|estrategia+mmo|mente|22|9.1
2063-05|A Infância do Universo|Nove Luas|educacao+imersao|mente|18|9.5
2063-11|Ferro de Passar|Robôs Reunidos|historia+minigames|folha|9|9
2064-04|Copa Interplanetária|Anel Orbital|esporte+mmo|anel|35|9
2064-10|Sala de Espera do Infinito|Casa dos Espelhos|terror+sonho|mente|14|9.4
2065-05|Todos os Finais|Oráculo|historia+sonho|mente|20|9.8|moda
2065-11|Poeira de Estrada|Halcyon Forge|corrida+aventura|folha|17|9.2
2066-04|Garagem|Coletivo da Garagem|simulacao+historia|mente|27|9.7
2066-09|O Primeiro Jogo do Mundo|Coro|aventura+mmo|mente|40|9.9|moda`));

/* ---------- notícias do futuro. O quinto valor escolhe a animação da TV ---------- */
NEWS.push([2027,1,'Relançamentos de jogos dos anos 90 vendem mais que muita novidade.'],[2027,7,'A Nimbo lançou o Telão: jogo grande em qualquer TV, sem aparelho nenhum.',1,'console'],
[2028,2,'Um jogo feito por uma avó de 81 anos e um programa de computador entrou no topo das paradas.'],[2028,9,'Escolas públicas passam a ter aula de criação de jogos.',1,'computador'],
[2029,1,'Legenda, narração e controle adaptado viram padrão em todo lançamento.'],[2029,8,'A Retina Labs lançou a Lente Íris. São óculos comuns, só que com fases dentro.',1,'holograma'],
[2030,4,'Pela primeira vez, mais da metade dos jogadores do mundo tem mais de 50 anos.'],[2030,10,'Chegou o Vega 10, console de uma empresa que nasceu em um porão.',1,'console'],
[2031,3,'Personagens de jogos agora lembram do seu nome, e de como você os tratou.'],[2031,9,'Um tribunal decidiu que jogo salvo também é herança.'],
[2032,3,'O Dobra chegou: um portátil que cabe na carteira e abre como um jornal.',1,'portatil'],[2032,11,'Fãs traduziram um jogo inteiro para o guarani em um fim de semana.'],
[2033,5,'O último fliperama de tubo do Brasil virou patrimônio histórico.'],[2034,2,'O Traje Tato faz sentir chuva, abraço e empurrão. A chuva é a favorita.',1,'mundo'],
[2034,10,'Médicos passam a receitar meia hora de quebra-cabeça por dia.'],[2035,1,'Imersão total: todo estúdio quer fazer jogo em que se entra de corpo inteiro.',0],
[2035,8,'Um vilão de jogo ganhou eleição para síndico, por voto dos moradores. Era brincadeira. Ele aceitou.'],[2036,0,'O jogo eletrônico virou matéria obrigatória nas faculdades de letras.'],
[2036,4,'O Robô Karel chegou às casas. Ele joga, arruma os controles e não aceita perder de propósito.',1,'robo'],[2037,2,'Robôs pedem folga no Dia do Trabalho. Os donos dos estúdios não sabem o que dizer.'],
[2037,9,'Um grupo de robôs abriu o próprio estúdio, sem nenhum humano na equipe.',1,'robo'],[2038,5,'Encontrado no fundo de uma gaveta: um jogo de 1989, pronto e nunca lançado.'],
[2038,10,'A Holomesa Aleph põe um exército em cima da mesa de jantar.',1,'holograma'],[2039,6,'Um campeonato de xadrez em holograma lotou o Maracanã.'],
[2040,0,'Metade dos jogos do ano foi feita por estúdios de até cinco pessoas.'],[2040,7,'Os celulares começam a sumir dos bolsos. As lentes ficaram com os joguinhos.'],
[2041,3,'Uma cidade inteira parou por três dias para terminar o mesmo jogo.'],[2041,10,'O Vega Infinito é o console mais vendido no primeiro dia desde os anos 20.',1,'console'],
[2042,8,'Um museu em Recife expõe códigos de jogos como se fossem poemas.'],[2043,4,'Vento e cheiro nos jogos: o cheiro de terra molhada é o mais pedido.'],
[2044,3,'O Cubo Q calcula mil finais antes de você apertar o botão.',1,'computador'],[2044,9,'Um jogo de estratégia previu o resultado de um campeonato. O autor pediu desculpas.'],
[2045,5,'Um estúdio na Lua lançou o primeiro jogo feito fora da Terra.',1,'espaco'],[2046,1,'Controles antigos viram peça de decoração e brinco.'],
[2046,7,'O Fio lê o pensamento do jogador. O manual pede calma.',1,'mente'],[2047,6,'Nova regra mundial: nenhum jogo pode guardar um pensamento sem pedir.'],
[2048,2,'O primeiro escritório de games em órbita tem vista para dezesseis amanheceres por dia.',1,'espaco'],[2049,3,'Cidade Viva: as ruas viraram fase, e os semáforos marcam o ritmo.',1,'mundo'],
[2050,0,'O jogo mais jogado do meio do século foi feito por uma menina de 12 anos, em Belém.'],[2050,8,'Voltou a moda de jogar no sofá, lado a lado, sem tecnologia nenhuma por perto.'],
[2051,4,'Cientistas conseguem gravar os primeiros segundos de um sonho.'],[2052,9,'O Travesseiro Oneiro chegou. Agora dá para jogar dormindo.',1,'sonho'],
[2053,2,'Sindicato dos personagens: criaturas de jogos pedem descanso entre as fases.'],[2054,6,'Um sonho jogável ganhou prêmio de literatura.'],
[2055,5,'A Rede do Anel liga quem mora na Terra, na Lua e em Marte. O atraso virou regra do jogo.',1,'espaco'],[2056,3,'Crianças de Marte conhecem o mar por um jogo. Várias pediram para visitar.'],
[2057,8,'Os cartuchos dos anos 80 ainda funcionam. Basta soprar.'],[2058,10,'Folha: um computador que precisa de sol, água e carinho.',1,'folha'],
[2059,6,'Uma floresta em Rondônia aprendeu a jogar damas.'],[2060,1,'Já existem mais mundos em jogos do que estrelas visíveis no céu.'],
[2061,7,'Chegou uma resposta do espaço. Parece uma fase de plataforma.',1,'espaco'],[2062,3,'O Coro junta milhares de mentes em um jogo só. Dizem que é como cantar.',1,'mente'],
[2063,9,'Um torneio reuniu humanos, robôs e uma floresta. A floresta ficou em segundo.'],[2064,5,'O jogo mais vendido do ano não tem gráficos, nem som. Tem uma ideia.'],
[2065,2,'Historiadores querem saber como era jogar com as mãos.'],[2066,0,'O mundo comemora: nunca se jogou tanto, nem de tantos jeitos.']);
// fazer jogo grande encarece aos poucos depois de 2026
const caro=(S,size)=>size?1+Math.max(0,yf(S)-2026)*.06:1;
const sedeOk=S=>{const o=OF[S.office+1];return o&&!(o.y>yf(S))?o:null};
const yE=y=>y<=2026?y:2026+(y-2026)*.14;

// nada tem data para acabar depois de 2066
for(const p of Object.values(PL))if(p.z===2099)p.z=9999;for(const m of MK)if(m.z===2099)m.z=9999;
