/* ============================================================
   ACERVO: gêneros, temas, misturas, combinações especiais,
   estilos, receitas e prioridades de cada fase.
   Para criar mais combinações, basta mexer aqui.
   ============================================================ */
// i: fichas ideais em gráficos, jogabilidade, história e som. u: carreira e nível que abrem o gênero. y: ano em que passa a existir
Object.assign(GE,{
 tiro:{n:'Tiro',i:[4,5,0,1]},plataforma:{n:'Plataforma',i:[3,6,0,1]},furtivo:{n:'Furtividade',i:[2,4,3,1],u:['prog',3]},
 sobrevivencia:{n:'Sobrevivência',i:[2,5,2,1],u:['rote',3]},minigames:{n:'Minigames',i:[3,4,0,3],u:['arte',2]},
 educacao:{n:'Educação',i:[3,3,3,1],u:['rote',2]},historia:{n:'História interativa',i:[3,1,5,1],u:['rote',3]},
 mmo:{n:'Mundo online',i:[3,4,2,1],u:['prog',4],y:1997}});
/* climas: e energia, t tensão, l leveza, p grandeza, r raiz, f futuro */
const GM={acao:'ee',aventura:'lp',esporte:'er',puzzle:'lf',corrida:'ef',rpg:'pp',simulacao:'lr',terror:'tt',luta:'et',ritmo:'er',estrategia:'pf',cartas:'tl',tiro:'et',plataforma:'el',furtivo:'tt',sobrevivencia:'tp',minigames:'ll',educacao:'lr',historia:'tr',mmo:'pf'};
/* todas as 190 misturas de dois gêneros. O asterisco marca as que o público mais ama */
const MISTURAS={
 acao:'*Ação e aventura|Esporte radical|*Quebra-cabeça de ação|*Combate sobre rodas|*RPG de ação|Dublê profissional|*Terror de ação|*Briga de rua|*Pancadaria musical|*Tática em tempo real|Cartas na manga|*Corre e atira|*Plataforma de ação|*Infiltração|*Sobrevivência total|Reflexo relâmpago|Aula em movimento|Filme jogável|*Arena online',
 aventura:'Jornada do atleta|*Aponte e clique|Rali de exploração|*Jornada épica|*Vida virtual|*Casa assombrada|Caminho do lutador|Aventura musical|Expedição|Livro-jogo|*Caçada ao tesouro|*Exploração em labirinto|Espião e ladrão|*Ilha deserta|Gincana maluca|*Enciclopédia viva|*Drama interativo|Mundo compartilhado',
 esporte:'Prancheta tática|*Automobilismo|*Carreira de craque|*Técnico do time|Final dos infernos|*Vale-tudo|Ginástica no ritmo|*Dono do clube|*Álbum de figurinhas|Tiro esportivo|Corrida de telhado|Esconde-esconde|Prova de resistência|*Olimpíada de bolso|Escolinha de esportes|Bastidores do time|*Liga online',
 puzzle:'Trânsito maluco|*Masmorra de peças|Máquinas malucas|*Sala sem saída|Duelo de peças|*Blocos no compasso|*Defesa de torres|*Paciência|Estoura-bolhas|*Plataforma de raciocínio|Roubo calculado|Fuga da ilha|*Passatempo|*Ginástica mental|Mistério por capítulos|Torneio de peças',
 corrida:'Piloto em ascensão|*Simulador de direção|Estrada mal-assombrada|Racha com pancada|*Trio elétrico|Chefe de equipe|Cartas na pista|*Corrida armada|Corrida infinita|Piloto de fuga|Rali do fim do mundo|*Kart de festa|Autoescola|Filme de estrada|Corrida em rede',
 rpg:'*Vida no interior|*RPG sombrio|*Torneio de lendas|Bardo|*RPG tático|*Baralho de heróis|*Tiro com evolução|Herói saltador|*Ladrão de masmorra|*Masmorra sem volta|Taverna|Herói da escola|*RPG de escolhas|*MMORPG',
 simulacao:'*Plantão da noite|Dono da academia|*Banda de garagem|*Construtor de cidades|Negócio em cartas|Simulador militar|Oficina de fases|Vida dupla|*Colônia|Parque de diversões|*Laboratório|*Novela da vida|*Cidade online',
 terror:'Monstros no ringue|Canção maldita|Defesa contra monstros|*Baralho maldito|*Tiro no escuro|Pesadelo saltador|*Esconda-se|*Terror de sobrevivência|Trem fantasma|Ciência assombrada|*Terror psicológico|*Um contra todos',
 luta:'Luta dançada|Luta por turnos|Luta de cartas|Duelo de pistoleiros|*Luta de plataforma|Golpe nas sombras|Último em pé|Queda de braço|Defesa pessoal|Vingança em capítulos|*Campeonato mundial',
 ritmo:'Maestro|Roda de samba|*Tiro no compasso|*Pulo no ritmo|Passos silenciosos|Festival sem fim|*Karaokê|*Aula de música|Musical|Baile online',
 estrategia:'*Duelo de baralho|*Esquadrão tático|Bando de ajudantes|*Rede de espiões|*Último abrigo|Guerra de bolso|*Aula de estratégia|Intriga política|*Guerra de impérios',
 cartas:'Pôquer armado|Castelo de cartas|Blefe|*Baralho contra o mundo|*Mesa de família|Jogo da memória|Cartas do destino|*Cartas colecionáveis',
 tiro:'Tiro lateral|*Atirador de elite|*Ondas sem fim|Tiro ao alvo|Tiro de letras|Campanha de guerra|*Batalha até o último',
 plataforma:'Sombra saltadora|Subida sem fim|*Corrida de obstáculos|*Pulo do saber|Fábula|Plataforma em turma',
 furtivo:'*Presa e caçador|*Quem é o impostor?|Detetive mirim|*Agente duplo|Espionagem online',
 sobrevivencia:'Último da festa|Escoteiros|*Diário do fim|*Servidor selvagem',
 minigames:'*Recreio|Festa em capítulos|*Praça online',educacao:'*Contos para aprender|Sala de aula online',historia:'Novela coletiva'};
GK.splice(0,GK.length,...Object.keys(GE));const HYT={};for(const k of Object.keys(HY))delete HY[k];
GK.forEach((a,i)=>(MISTURAS[a]||'').split('|').forEach((n,j)=>{const b=GK[i+1+j];if(!b||!n)return;HY[a+'+'+b]=n.replace('*','');if(n[0]==='*')HYT[a+'+'+b]=1}));

/* temas. Ordem dos números: ação, aventura, esporte, quebra-cabeça, corrida, RPG, simulação, terror, luta, ritmo, estratégia, cartas,
   tiro, plataforma, furtividade, sobrevivência, minigames, educação, história, online. 0 estranho, 1 funciona, 2 combina muito */
const CAT={brasil:'Brasil',crime:'Crime e mistério',fantasia:'Fantasia e medo',heroi:'Heróis e futuro',mundo:'História e mundo',esporte:'Esporte e velocidade',vida:'Vida e trabalho',festa:'Festa e cultura'};
// temas que já existiam: categoria, público, clima, resto da tabela e palavras para nomes
for(const l of `varzea|brasil|LJA|er|01002111|Chuteira;Várzea;Artilheiro
folclore|brasil|LJA|tr|12111221|Saci;Curupira;Iara
caramelo|brasil|LJA|lr|02211120|Caramelo;Matilha;Totó
espaco|heroi|JLA|pf|22121212|Órbita;Cometa;Estação
boteco|brasil|AJL|lr|00102021|Balcão;Saideira;Sinuca
onibus|vida|LJA|er|11012011|Catraca;Ponto Final;Cobrador
pipa|brasil|LJA|le|02002210|Cerol;Rabiola;Vento
dino|heroi|LJA|te|22121211|Raptor;Fóssil;Era Perdida
escola|vida|LJA|lr|01202221|Recreio;Sinal;Turma
junina|festa|LJA|lr|01002111|Sanfona;Fogueira;Quadrilha
piratas|mundo|LJA|pe|22121122|Caveira;Maré;Baú
detetive|crime|AJL|tt|10200121|Suspeito;Pista;Lupa
cangaco|brasil|AJL|tr|21220121|Mandacaru;Volante;Sertão
fazenda|vida|LJA|lr|01022212|Celeiro;Colheita;Porteira
carnaval|festa|LJA|er|01002111|Confete;Bateria;Alegoria
novela|festa|AJL|tr|00101021|Vilã;Capítulo;Segredo`.split('\n')){const[k,c,p,m,f,w]=l.split('|');Object.assign(TH[k],{k:c,p,m,f:TH[k].f+f,w:w.split(';')})}
TH.espaco.f='210122221021'+TH.espaco.f.slice(12);TH.carnaval.f='111220200210'+TH.carnaval.f.slice(12);
// temas novos: id|nome|categoria|público|clima|tabela|ideias|nomes prontos|palavras
for(const l of `crime|Crime|crime|AJL|te|22012221102120210022|0|Cidade Sem Lei;Rua do Crime;Mão Armada|Beco;Quadrilha;Acerto
mafia|Máfia|crime|AJL|tp|21001220102220200021|18|A Família Bragança;O Chefão do Porto;Sangue na Cantina|Padrinho;Cantina;Lealdade
policia|Polícia|crime|AJL|te|22012121101021200121|14|Plantão 24 Horas;Ronda da Noite;Delegacia Zero|Viatura;Ronda;Sirene
assalto|Grande assalto|crime|AJL|te|21022110002120200022|20|O Último Golpe;Cofre 27;Plano Perfeito|Cofre;Golpe;Máscara
prisao|Fuga da prisão|crime|AJL|tr|22020121201011220021|16|Cela 13;Muro Alto;O Túnel|Muralha;Cela;Túnel
tribunal|Tribunal|crime|AJL|tr|02010120001200001120|12|Com a Palavra, a Defesa;Júri Popular;Réu Confesso|Sentença;Júri;Prova
espiao|Espionagem|crime|AJL|tf|22011100102121200021|22|Agente Sem Nome;Dossiê Vermelho;Código Garoa|Dossiê;Agente;Disfarce
hacker|Hackers|crime|AJL|ft|12020120002100200221|18|Senha Fraca;Acesso Negado;Porta dos Fundos|Senha;Invasão;Terminal
fantasia|Espada e magia|fantasia|JLA|pp|22010210202202110022|0|Reino de Aranel;A Última Runa;Coroa de Vidro|Runa;Reino;Feitiço
masmorra|Masmorras|fantasia|JAL|tp|22020211001211120012|14|Mil Degraus;Fundo do Poço;Abaixo do Castelo|Calabouço;Tocha;Degrau
dragoes|Dragões|fantasia|JLA|pe|22000210102211010012|18|Ninho de Dragão;Escama e Fogo;O Último Ovo|Dragão;Escama;Ninho
mitologia|Mitologia|fantasia|JAL|pp|21010201202201000221|20|Filhos do Trovão;Labirinto;Deuses em Greve|Titã;Oráculo;Olimpo
vampiros|Vampiros|fantasia|AJL|tr|22000212101211210021|16|Hora do Morcego;Sangue Frio;Convite à Meia-Noite|Morcego;Cripta;Presa
lobisomem|Lobisomem|fantasia|AJL|te|21000202200111120020|14|Lua de Sexta;Uivo;Pelo Contra Pelo|Uivo;Lua Cheia;Matilha
zumbis|Zumbis|fantasia|AJL|te|21011112102121221022|18|Cidade Morta;Fome;Todo Mundo Voltou|Horda;Contágio;Quarentena
fantasmas|Assombração|fantasia|JAL|tl|12020112010112111021|12|Casa 66;Quem Bate?;Quarto dos Fundos|Vulto;Corredor;Sussurro
bruxas|Bruxas e poções|fantasia|LJA|lt|12020222000201110021|14|Caldeirão Torto;Vassoura Nova;Poção Errada|Caldeirão;Vassoura;Poção
monstrinhos|Monstrinhos|fantasia|LJA|lp|12010220201201002102|24|Bichos de Bolso;Turma do Ovo;Colecionador|Bichinho;Casulo;Mascote
ninja|Ninjas|heroi|JLA|et|21000200201112201011|0|Sombra Rápida;Mil Kunais;Clã do Bambu|Sombra;Clã;Shuriken
samurai|Samurais|mundo|JAL|tp|22000200202100200121|16|Lâmina e Honra;Cerejeira de Aço;O Último Duelo|Lâmina;Cerejeira;Honra
artes|Artes marciais|esporte|JLA|et|21200210210101001111|12|Faixa Preta;Mestre Garça;Torneio do Dragão|Faixa Preta;Dojô;Mestre
capoeira|Capoeira|brasil|LJA|er|11200110220001001210|10|Roda de Rua;Berimbau de Ouro;Ginga|Ginga;Berimbau;Mandinga
herois|Super-heróis|heroi|LJA|ep|22001200201222101022|24|Capitão Marmita;Liga do Bairro;Capa Rasgada|Capa;Vigilante;Trovão
robos|Robôs gigantes|heroi|JLA|ef|21111110202121000112|20|Titã de Lata;Ferro Velho;Piloto Zero|Titã;Parafuso;Reator
alien|Invasão alienígena|heroi|JLA|ft|21010102102122120011|16|Eles Pousaram em Varginha;Luz no Céu;Não Somos os Únicos|Disco Voador;Abdução;Contato
cyber|Futuro neon|heroi|AJL|ft|22012211112221200022|28|Neon 2099;Chuva Digital;Pele de Cromo|Neon;Implante;Megacidade
apoc|Fim do mundo|heroi|AJL|tp|22002212002120120022|26|Depois de Tudo;Poeira;Último Rádio|Poeira;Ruína;Abrigo
tempo|Viagem no tempo|heroi|JLA|pf|12020200101112100220|22|Ontem de Novo;Relógio Quebrado;Volta para 1986|Relógio;Paradoxo;Ontem
ciencia|Ciência maluca|heroi|LJA|lf|12020121001112012210|14|Laboratório do Tio;Fórmula Errada;Explosão Controlada|Fórmula;Laboratório;Invento
guerra|Guerra|mundo|AJL|tp|21000111002220220122|20|Linha de Frente;Trincheira;Carta para Casa|Trincheira;Pelotão;Fronteira
aviacao|Aviões|mundo|LJA|pe|21102020001020001211|16|Asas do Sul;Torre de Controle;Céu Aberto|Hélice;Cabine;Decolagem
submarino|Fundo do mar|mundo|LJA|tl|12011122001011121210|14|Mil Metros;Coral;Submarino Amarrado|Abismo;Coral;Escafandro
oeste|Velho Oeste|mundo|AJL|tr|22001210101222110022|18|Poeira e Chumbo;Duelo às Cinco;Xerife Cansado|Xerife;Diligência;Revólver
imperios|Grandes impérios|mundo|JAL|pp|11000120002200000212|22|Mapa do Mundo;Muralhas;Trono e Estrada|Império;Trono;Legião
egito|Egito antigo|mundo|LJA|pt|22020121002102100210|14|Pirâmide Trancada;Gato do Faraó;Areia Eterna|Faraó;Esfinge;Pirâmide
amazonia|Amazônia|brasil|LJA|rp|12010121002102120210|14|Rio Sem Fim;Boto;Coração da Mata|Igarapé;Onça;Vitória-Régia
formula|Automobilismo|esporte|JLA|ef|00202120002200001112|16|Curva do Lago;Volta Rápida;Pódio|Boxe;Pódio;Grid
racha|Racha de rua|esporte|AJL|ef|21102110010100101022|18|Asfalto Quente;Madrugada;Motor Falando|Asfalto;Marginal;Nitro
skate|Skate e surfe|esporte|LJA|er|11202110010002002111|12|Corrimão;Onda Grande;Ladeira Abaixo|Ladeira;Manobra;Prancha
basquete|Basquete de rua|esporte|LJA|er|10200120011200002111|12|Quadra Quebrada;Aro Torto;Bola na Laje|Cesta;Garrafão;Enterrada
olimpiada|Olimpíada|esporte|LJA|ep|10201110110111002101|14|Tocha Acesa;Medalha de Lata;Cem Metros|Medalha;Tocha;Recorde
pesca|Pescaria|esporte|LJA|ll|01210120000100012101|8|Peixe Grande;História de Pescador;Isca Viva|Anzol;Isca;Remanso
cozinha|Cozinha|vida|LJA|le|11020120011101002211|12|Panela de Pressão;Mesa Sete;Prato Feito|Panela;Tempero;Fogão
hospital|Hospital|vida|AJL|tl|11020022001000001220|14|Plantão;Sala de Espera;Alta Médica|Plantão;Ambulância;Bisturi
cidade|Cidade grande|vida|LJA|pr|11011120002100100212|16|Meu Prefeito;Asfalto e Praça;Planta Baixa|Avenida;Praça;Prefeitura
trem|Trens|vida|LJA|lr|12021021002101100110|10|Última Estação;Maria-Fumaça;Trilho Torto|Trilho;Locomotiva;Vagão
banda|Banda de rock|festa|JLA|ee|11010120020101002121|14|Garagem Elétrica;Três Acordes;Bis|Guitarra;Turnê;Amplificador
baile|Baile funk|festa|JAL|er|10011010020000002111|14|Paredão;Desce o Morro;Batida 150|Paredão;Batida;Pancadão
moda|Moda|festa|LJA|le|01010120010200002112|10|Agulha e Linha;Passarela;Vitrine|Passarela;Botão;Vitrine
romance|Romance|festa|JAL|lp|02010221010100000021|14|Carta Não Enviada;Verão em Paraty;Dois Cafés|Coração;Bilhete;Encontro
bicho|Bichinho virtual|vida|LJA|ll|01022220010201002202|12|Meu Tatu;Bolinha;Pipoca Quer Colo|Filhote;Ninho;Ração
games|Estúdio de games|vida|JLA|lf|01010120002100001210|20|Garagem 1986;Fazedor de Jogos;Tela Azul|Cartucho;Prazo;Disquete
negocio|Negócio próprio|vida|JAL|lr|00000120002200000211|12|Portas Abertas;Fiado Só Amanhã;Primeiro Milhão|Balança;Lojinha;Lucro
cinema|Cinema|festa|JLA|lp|12000121011100101120|14|Luz, Câmera, Confusão;Sessão das Dez;Dublê|Claquete;Estreia;Pipoca
desastre|Desastres naturais|mundo|JAL|te|22010021002001020210|14|Placa Tectônica;Onda;Alerta Vermelho|Vulcão;Tremor;Alerta
natal|Natal|festa|LJA|ll|01021010010102002110|8|Noel no Calor;Rena Perdida;Peru das Sete|Trenó;Rena;Panetone
circo|Circo|festa|LJA|et|11010022020112002010|10|Lona Rasgada;Corda Bamba;Respeitável Público|Picadeiro;Trapézio;Palhaço
formigas|Mundo dos insetos|mundo|LJA|lt|11011021002002020200|10|Formigueiro;Folha por Folha;Rainha|Formiga;Colmeia;Besouro
palavras|Palavras|vida|LJA|ll|01020100000200002211|8|Forca;Palavra Puxa Palavra;Letra Morta|Letra;Dicionário;Rima
quiz|Perguntas e respostas|festa|LJA|le|00120000010200002202|8|Vale Um Milhão;Na Ponta da Língua;Pergunta Difícil|Pergunta;Plateia;Palpite
cordel|Cordel|brasil|LJA|rl|12010201020202000220|12|A Peleja do Diabo;Cavalo Encantado;Folheto de Feira|Folheto;Peleja;Viola`.split('\n')){const[id,n,k,p,m,f,c,t,w]=l.split('|');TH[id]={n,k,p,m,f,c:+c,t:t.split(';'),w:w.split(';')}}

/* combinações especiais de tema com gênero, com nome próprio. Depois do til, um jogo real que segue essa linha */
const ES={};for(const l of `crime:acao=Ação criminal~Grand Theft Auto,rpg=Submundo,aventura=Drama criminal,simulacao=Império do crime,historia=Crônica policial,furtivo=Ladrão de rua,mmo=Cidade sem lei,estrategia=Guerra de gangues,tiro=Tiroteio urbano,corrida=Carro roubado
mafia:acao=Saga da máfia~Mafia,rpg=RPG de mafioso,estrategia=Negócios de família,cartas=Mesa do chefão,historia=Pacto de sangue
policia:acao=Ação policial,tiro=Esquadrão especial~Rainbow Six,corrida=Perseguição policial~Need for Speed: Hot Pursuit,historia=Interrogatório~Her Story,simulacao=Central de emergência~This Is the Police,aventura=Investigação de rua~L.A. Noire
assalto:furtivo=Golpe perfeito~Thief,tiro=Assalto em equipe~Payday,estrategia=Plano de mestre,puzzle=Segredo do cofre,corrida=Piloto da quadrilha,mmo=Bando online
prisao:furtivo=Fuga silenciosa~The Escapists,simulacao=Diretor do presídio~Prison Architect,puzzle=Parede falsa,sobrevivencia=Pátio perigoso
tribunal:aventura=Drama de tribunal~Ace Attorney,historia=Voto do jurado,simulacao=Escritório de advocacia
espiao:furtivo=Espionagem tática~Metal Gear Solid,tiro=Agente secreto~GoldenEye 007,aventura=Missão no exterior,estrategia=Guerra fria
hacker:simulacao=Simulador de hacker~Uplink,puzzle=Quebra de senha,aventura=Rede proibida,educacao=Aula de programação
detetive:aventura=Caso de detetive~Sherlock Holmes,furtivo=Investigação secreta,historia=Quem matou?,cartas=Dedução
fantasia:rpg=Fantasia épica~The Elder Scrolls,mmo=Reino online~World of Warcraft,cartas=Duelo de magos,estrategia=Guerra dos reinos~Warcraft,luta=Espadas em choque~Soulcalibur
masmorra:rpg=Explorador de masmorras~Diablo,cartas=Descida em cartas~Slay the Spire,puzzle=Masmorra das alavancas,sobrevivencia=Fundo sem volta
dragoes:rpg=Caçador de dragões~Skyrim,acao=Fogo contra aço,estrategia=Domador de dragões,mmo=Ninho dos cem
mitologia:acao=Ira dos deuses~God of War,luta=Deuses no ringue,estrategia=Era dos mitos~Age of Mythology
vampiros:acao=Caça-vampiros~Castlevania,rpg=Corte da noite~Vampire: The Masquerade,furtivo=Sede silenciosa,terror=Castelo sem espelhos
lobisomem:terror=Lua cheia,sobrevivencia=Noite de caça,luta=Garra e presa
zumbis:terror=Cidade dos mortos~Resident Evil,tiro=Horda~Left 4 Dead,sobrevivencia=Mundo zumbi~DayZ,historia=Drama zumbi~The Walking Dead,estrategia=Defesa do quintal~Plants vs. Zombies
fantasmas:terror=Casa mal-assombrada~Phasmophobia,puzzle=Enigma do além,plataforma=Fantasma brincalhão~Luigi's Mansion
bruxas:simulacao=Loja de poções~Potion Craft,rpg=Escola de magia,puzzle=Mistura mágica,cartas=Tarô
monstrinhos:rpg=Treinador de monstrinhos~Pokémon,luta=Arena de monstrinhos,cartas=Cartas de monstrinhos,simulacao=Criador de monstrinhos
ninja:furtivo=Sombra mortal~Tenchu,acao=Ninja veloz~Ninja Gaiden,plataforma=Salto do ninja~Shinobi
samurai:acao=Espada e honra~Ghost of Tsushima,luta=Duelo de lâminas~Samurai Shodown,estrategia=Senhores da guerra~Total War: Shogun
artes:luta=Torneio de artes marciais~Street Fighter II,rpg=Discípulo,acao=Punhos em fúria
capoeira:luta=Roda de capoeira,ritmo=Toque do berimbau,educacao=Mestre de capoeira
herois:acao=Herói da cidade~Marvel's Spider-Man,luta=Heróis em choque,rpg=Liga de heróis,mmo=Cidade dos heróis~City of Heroes
robos:tiro=Guerra de robôs~MechWarrior,luta=Titãs de aço,estrategia=Fábrica de guerra
alien:tiro=Defesa da Terra~Space Invaders,terror=Nave hostil~Alien: Isolation,estrategia=Comando anti-invasão~XCOM
cyber:rpg=Noite neon~Cyberpunk 2077,furtivo=Fantasma na rede~Deus Ex,tiro=Chuva de néon
apoc:rpg=Terra devastada~Fallout,historia=Estrada sem fim,sobrevivencia=O que sobrou,corrida=Guerreiros do asfalto
tempo:rpg=Heróis do tempo~Chrono Trigger,puzzle=Laço temporal~Braid,aventura=Turista temporal~Day of the Tentacle
ciencia:puzzle=Laboratório de testes~Portal,simulacao=Inventor,educacao=Feira de ciências
guerra:tiro=Front de batalha~Call of Duty,estrategia=Comando total~Command & Conquer,historia=Cartas da trincheira~Valiant Hearts
aviacao:simulacao=Simulador de voo~Microsoft Flight Simulator,tiro=Ases do céu~1942,educacao=Escola de pilotos
submarino:sobrevivencia=Abismo~Subnautica,terror=Pressão máxima,simulacao=Comandante de submarino~Silent Hunter
oeste:acao=Faroeste~Red Dead Redemption,tiro=Duelo ao meio-dia,cartas=Pôquer no saloon,rpg=Caçador de recompensas
imperios:estrategia=Grande estratégia~Civilization,simulacao=Construtor de impérios~Caesar,educacao=História viva,mmo=Impérios em rede
egito:puzzle=Enigma da esfinge,plataforma=Maldição do faraó,simulacao=Cidade do Nilo~Pharaoh
amazonia:sobrevivencia=Selva fechada~Green Hell,aventura=Expedição amazônica,educacao=Guardiões da floresta
formula:corrida=Grande prêmio~F1,simulacao=Chefe de escuderia~Motorsport Manager,estrategia=Estratégia de boxes
racha:corrida=Racha ilegal~Need for Speed: Underground,historia=Família no volante,acao=Velocidade e confusão
skate:esporte=Manobra radical~Tony Hawk's Pro Skater,plataforma=Rolimã,corrida=Ladeira abaixo
basquete:esporte=Basquete de rua~NBA Street,simulacao=Técnico de basquete,cartas=Figurinhas da quadra
olimpiada:esporte=Atletismo~Track & Field,minigames=Jogos de verão
pesca:simulacao=Pescaria tranquila,esporte=Torneio de pesca,minigames=Peixe na lata
cozinha:simulacao=Chef de cozinha,minigames=Cozinha maluca~Overcooked,puzzle=Receita secreta
hospital:simulacao=Hospital maluco~Theme Hospital,terror=Ala abandonada,historia=Plantão médico
cidade:simulacao=Prefeito~SimCity,estrategia=Plano diretor,mmo=Vizinhança online
trem:estrategia=Magnata dos trilhos~Railroad Tycoon,simulacao=Maquinista,aventura=Expresso da meia-noite
banda:ritmo=Show de rock~Guitar Hero,simulacao=Empresário da banda,historia=A banda acabou
baile:ritmo=Rei do paredão,minigames=Passinho
moda:simulacao=Ateliê,cartas=Coleção de verão,minigames=Troca de roupa
romance:historia=Romance visual,simulacao=Simulador de namoro~Tokimeki Memorial,rpg=Amor e espada
bicho:simulacao=Bichinho de estimação~Nintendogs,corrida=Corrida de filhotes,educacao=Cuidar é amar
games:simulacao=Magnata dos games~Game Dev Tycoon,educacao=Faça o seu jogo,estrategia=Guerra dos consoles
negocio:simulacao=Do zero ao milhão,estrategia=Monopólio do bairro,cartas=Bolsa de valores
cinema:simulacao=Dono do estúdio de cinema~The Movies,aventura=Mistério nos bastidores,historia=Roteiro aberto
desastre:estrategia=Defesa civil,sobrevivencia=Depois do tremor,simulacao=Equipe de resgate
natal:plataforma=Ajudante do Noel,puzzle=Fábrica de presentes,minigames=Amigo secreto
circo:terror=Palhaço assassino,ritmo=Banda do circo,simulacao=Dono do circo
formigas:estrategia=Formigueiro~SimAnt,sobrevivencia=Quintal gigante~Grounded,plataforma=Joaninha
palavras:puzzle=Caça-palavras~Wordle,educacao=Alfabeto,cartas=Dominó de letras
quiz:minigames=Programa de perguntas~Buzz!,educacao=Sabe-tudo,mmo=Auditório online
cordel:rpg=Peleja encantada,plataforma=Xilogravura viva,ritmo=Repente
varzea:esporte=Pelada de domingo,simulacao=Técnico de várzea,cartas=Bafo de figurinha,minigames=Embaixadinha
folclore:terror=Assombração do mato,rpg=Lendas do Brasil,plataforma=Pulo do Saci,educacao=Contos da mata
caramelo:aventura=Vida de cachorro,plataforma=Caramelo saltador,historia=O dono sumiu
espaco:simulacao=Programa espacial~Kerbal Space Program,tiro=Nave contra todos~Galaga,mmo=Galáxia online~EVE Online,estrategia=Conquista das estrelas~StarCraft
boteco:cartas=Truco,historia=Confidências de balcão~VA-11 Hall-A,minigames=Noite de sinuca
onibus:simulacao=Motorista de ônibus,corrida=Motorista atrasado,minigames=Catraca livre
pipa:esporte=Festival de pipas,minigames=Guerra de pipas,plataforma=Voo da rabiola
dino:sobrevivencia=Ilha dos dinossauros~ARK: Survival Evolved,simulacao=Parque dos dinossauros~Jurassic World Evolution,terror=Caçada pré-histórica~Dino Crisis
escola:aventura=Rebelde da escola~Bully,historia=Drama colegial,furtivo=Matando aula,minigames=Hora do recreio
junina:minigames=Barraca de jogos,ritmo=Quadrilha
piratas:aventura=Ilha dos piratas~The Secret of Monkey Island,mmo=Mar aberto~Sea of Thieves,cartas=Baralho do corsário
cangaco:acao=Faroeste do sertão,estrategia=Bando em fuga,rpg=Lenda do cangaço
fazenda:simulacao=Vida na roça~Stardew Valley,mmo=Vizinhos de fazenda~FarmVille,sobrevivencia=Seca
carnaval:ritmo=Samba-enredo,simulacao=Escola de samba,corrida=Corrida de carros alegóricos
novela:historia=Capítulo de hoje,aventura=Segredo de família`.split('\n')){const i=l.indexOf(':'),t=l.slice(0,i);for(const e of l.slice(i+1).split(/,(?=[a-z]+=)/)){const[g,r]=e.split('='),[n,x]=r.split('~');ES[t+'|'+g]={n,x:x||''}}}

/* estilos: a direção de cada área. O segundo campo é o clima, na mesma escala dos gêneros e temas */
const ST={
 g:{n:'Design',o:{pixel:['Pixel clássico','el'],cartum:['Cartum','lr'],realista:['Realista','tp'],noir:['Preto e branco','tt'],neon:['Neon','ef'],aquarela:['Aquarela','lp'],xilo:['Xilogravura','rp'],anime:['Desenho japonês','ep']}},
 j:{n:'Jogabilidade',o:{frenetico:['Ritmo frenético','ee'],precisao:['Precisão','et'],mundo:['Mundo aberto','pp'],missoes:['Missões curtas','el'],turnos:['Por turnos','pf'],gestao:['Planejar e gerenciar','lf'],junto:['Jogar junto','lr'],escolhas:['Escolhas que pesam','tr']}},
 h:{n:'Tom da história',o:{humor:['Humor','ll'],drama:['Drama','tr'],misterio:['Mistério','tt'],epico:['Épico','pp'],critica:['Crítica social','rt'],amor:['Romance','lp'],semi:['Quase sem palavras','ef'],absurdo:['Absurdo','le']}},
 s:{n:'Som',o:{chip:['Som de videogame antigo','el'],rock:['Rock','et'],orquestra:['Orquestra','pp'],eletronica:['Eletrônica','ef'],samba:['Samba e percussão','er'],viola:['Viola e sanfona','lr'],silencio:['Silêncio e ambiente','tt'],rap:['Rap e funk','rt']}}};
/* receitas: pares de estilos que se completam entre design, jogabilidade, história e som */
const RC=Object.fromEntries(`neon+eletronica=Noite elétrica
neon+frenetico=Velocidade da luz
neon+rap=Baile do futuro
pixel+chip=Fliperama puro
pixel+precisao=Só mais uma tentativa
pixel+absurdo=Cartucho maluco
cartum+humor=Desenho de sábado
cartum+samba=Carnaval de papel
cartum+junto=Sofá cheio
realista+orquestra=Tela de cinema
realista+drama=Digno de prêmio
realista+mundo=Dá para tocar
realista+rap=Retrato da cidade
noir+misterio=Filme noir
noir+silencio=Sombra e silêncio
noir+escolhas=Culpa em preto e branco
aquarela+amor=Carta pintada à mão
aquarela+semi=Poema em movimento
aquarela+viola=Tarde de domingo
xilo+viola=Cordel cantado
xilo+epico=Saga do sertão
xilo+critica=Folheto de protesto
anime+rock=Abertura de anime
anime+epico=Último episódio
anime+turnos=Batalha com discurso
frenetico+rock=Adrenalina
frenetico+eletronica=Transe
frenetico+semi=Puro instinto
precisao+silencio=Respiração presa
precisao+chip=Pulo milimétrico
mundo+orquestra=Horizonte sem fim
mundo+epico=A grande jornada
missoes+rap=Vida na quebrada
missoes+humor=Cinco minutinhos
turnos+orquestra=Tabuleiro de guerra
turnos+epico=Xadrez de reis
gestao+chip=Planilha viciante
gestao+humor=Chefe trapalhão
gestao+viola=Vida sossegada
junto+samba=Bagunça boa
junto+absurdo=Amizade em risco
escolhas+drama=Peso na consciência
escolhas+misterio=Final secreto
escolhas+critica=Dedo na ferida
critica+rap=Voz da rua
misterio+silencio=Medo do escuro
drama+viola=Moda de viola
amor+orquestra=Valsa`.split('\n').map(l=>l.split('=')));

/* prioridades das fases 2 e 3: a equipe escolhe 2 de 6 em cada uma */
const FA={2:{n:'Produção',d:'O protótipo funciona. Em que a equipe capricha agora?',o:[['Desenho de fases','j'],['Inteligência dos personagens','j'],['Diálogos','h'],['Cenários','g'],['Evolução e recompensas','j'],['Variedade de músicas','s']]},
 3:{n:'Acabamento',d:'O jogo está quase pronto. O que não pode ficar para depois?',o:[['Controles precisos','j'],['Dificuldade justa','j'],['Efeitos visuais','g'],['Final marcante','h'],['Efeitos sonoros','s'],['Menus claros','g']]}};
const FI={acao:['220110','212010'],aventura:['102210','011220'],esporte:['020121','220011'],puzzle:['210012','120012'],corrida:['210201','202011'],rpg:['012120','021201'],simulacao:['021120','020112'],terror:['110202','001221'],luta:['020211','221010'],ritmo:['200112','211020'],estrategia:['120120','020112'],cartas:['021021','021012'],tiro:['220101','211020'],plataforma:['200112','221010'],furtivo:['221100','110220'],sobrevivencia:['010221','120012'],minigames:['210102','211002'],educacao:['102120','120012'],historia:['002211','001212'],mmo:['100221','120012']};

/* gêneros novos nos aparelhos, nos rivais e nos sucessos reais */
for(const[g,l]of Object.entries({plataforma:'msx nes ms md gg snes gba n64 wiiu sw sw2',tiro:'c64 pce pc ps2 xbox x360 ps3 ps4 xone xs ps5',historia:'pc vita n3ds cel',mmo:'pc cel ps4 xs',minigames:'n64 gc wii java sw cel sw2',furtivo:'ps1 ps2 xbox ps3 ps4',sobrevivencia:'pc xone ps5 xs',educacao:'msx pc ds'}))for(const k of l.split(' '))PL[k].f.push(g);
const RETAG={plataforma:'Super Mario Bros.|Mega Man|Super Mario Bros. 3|Super Mario World|Sonic the Hedgehog|Donkey Kong Country|Rayman|Super Mario 64|New Super Mario Bros.|Super Mario Galaxy|Super Mario Odyssey|Celeste|Astro Bot|Donkey Kong Bananza','plataforma+acao':'Prince of Persia|Cuphead|Castlevania','aventura+plataforma':'Metroid|Super Metroid|Hollow Knight: Silksong',tiro:'Wolfenstein 3D|Quake|GoldenEye 007|Half-Life|Counter-Strike|Halo: Combat Evolved|Call of Duty|Half-Life 2|Halo 2|Gears of War|Halo 3|Call of Duty 4: Modern Warfare|Call of Duty: Modern Warfare 2|Call of Duty: Black Ops|Call of Duty: Black Ops III|Overwatch|Call of Duty: Modern Warfare|Helldivers 2','terror+tiro':'Doom|BioShock','rpg+tiro':'Borderlands 2','tiro+mmo':'Fortnite','tiro+sobrevivencia':'PUBG: Battlegrounds|Free Fire','rpg+mmo':'World of Warcraft','acao+furtivo':'Metal Gear Solid','aventura+sobrevivencia':'Minecraft|Terraria','furtivo+minigames':'Among Us','sobrevivencia+aventura':'Palworld','acao+historia':'The Last of Us','esporte+minigames':'Wii Sports'};
for(const[g,l]of Object.entries(RETAG))for(const n of l.split('|')){const h=HITS.find(h=>h.n===n);if(h)[h.g,h.g2=null]=g.split('+');else throw Error('sucesso não achado: '+n)}

/* metas do ano: três são sorteadas todo mês de janeiro */
const ANO=[['dois','Lançar dois jogos',(S,a)=>a.length>1],['oito','Conseguir uma nota 8 ou mais',(S,a)=>a.some(g=>g.score>=8)],['especial','Descobrir uma combinação especial',(S,a,o)=>S.esp.length>o.esp],['receita','Descobrir uma receita de estilos',(S,a,o)=>S.rec.length>o.rec],['mistura','Descobrir uma mistura de gêneros',(S,a,o)=>S.hyb.length>o.hyb,S=>S.genres.filter(k=>lvOf(S.gl,k)>1).length>1],
 ['ent','Dar duas entrevistas',(S,a,o)=>S.nent>=o.nent+2],['novo','Lançar um jogo de um gênero que o estúdio nunca fez',(S,a,o)=>Object.keys(S.gl).length>o.gl,S=>Object.keys(S.gl).length<S.genres.length],['topo','Chegar ao primeiro lugar das paradas',(S,a,o)=>S.topo>o.topo],['bug','Lançar um jogo com menos de 1 bug',(S,a)=>a.some(g=>g.bugs!==undefined&&g.bugs<1)],
 ['mes','Ter o jogo do mês',(S,a,o)=>S.mes.length>o.mes],['copa','Chegar à final da Copa dos Estúdios',(S,a,o)=>S.copaF>o.copaF,S=>S.games.length>3],['lucro','Terminar um ano com mais dinheiro do que começou',(S,a,o)=>month(S)===11&&S.cash>o.cash],['grande','Lançar um jogo médio ou grande',(S,a)=>a.some(g=>g.size>0),S=>S.staff.length>1],['serie','Lançar uma continuação',(S,a)=>a.some(g=>g.part>1),S=>Object.values(S.series).some(e=>!e.ended)],['pub','Acertar o público de um jogo em cheio',(S,a)=>a.some(g=>g.pub&&TH[g.theme].p[0]===g.pub)]];
