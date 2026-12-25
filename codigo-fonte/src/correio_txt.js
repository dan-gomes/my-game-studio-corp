/* ============================================================
   AS CARTAS, EM TEXTO SIMPLES
   @id|história|passo|condições|anos de espera|papel;anexo
   T: o texto. ¶ separa parágrafos. Duas linhas T são duas versões.
   > resposta | detalhe | efeitos | o que aconteceu
   ? resposta | detalhe | chance | efeitos | deu certo | efeitos | não deu
   Efeitos: v carinho de quem escreveu, f fãs, r ideias, g gás, c caixa,
   i imprensa, h expectativa, b bugs, +marca, fim encerra a história.
   {o/a}: concorda com quem escreve. {n} nome, {c} cidade, {i} idade,
   {j} o jogo que a pessoa conheceu, {jn} o último lançamento.
   ============================================================ */
const CARTA_T=`
@cr1|crianca|1||0|caderno;desenho
T Oi, pessoal do {est}! Eu tenho {i} anos e moro em {c}. Joguei {j} até a minha mãe tirar o fio da tomada e levar junto para o trabalho. ¶ Fiz um desenho do que eu acho que tem atrás da última porta. Se eu acertei, vocês têm que me contar. Se eu errei, podem usar.
T Meu nome é {n}, tenho {i} anos e sei passar de {j} de olho fechado. É mentira, mas com um olho só eu passo. ¶ O desenho é para colocar no próximo jogo. O bicho da esquerda é bonzinho. Ele só tem cara de mau porque eu não sei fazer sorriso.
> Escrever de volta, à mão | Leva uma tarde, e a criança nunca mais esquece | v+24 g-2 f+30 +mao | A mãe de {n} emoldurou a resposta e pendurou na cozinha.
> Contar que o desenho está na parede | E pendurar de verdade | v+18 r+3 +parede | O desenho ficou do lado da cafeteira. A equipe olha para ele quando trava.
> Mandar um adesivo do estúdio | É o que deu tempo | v+6 f+10 | {n} colou na porta da geladeira, torto, para sempre.
@cr2|crianca|2|i<14|2-3|caderno;foto
T A professora pediu para entrevistar alguém que a gente admira. Quase todo mundo escolheu jogador de futebol. Eu escolhi vocês, e a sala riu. ¶ São três perguntas. 1) Vocês brigam? 2) Quem inventa os nomes? 3) Precisa ser bom em matemática? Na terceira, pode mentir. ¶ Já tenho {i} anos. Agora escrevo com caneta.
> Responder às três com a verdade | Brigam, qualquer um, e ajuda bastante | v+18 r+2 +escola | Foi a maior nota da sala. A professora anotou a resposta sobre as brigas.
> Mandar uma resposta engraçada | A sala inteira vai ouvir | v+12 f+40 | A sala riu de novo, e dessa vez era junto com {n}.
> Convidar a turma para uma visita | Trinta crianças soltas no estúdio | v+22 g-7 f+90 +escola | Quebraram uma cadeira e acharam um defeito no jogo. Valeu a pena.
@cr3a|crianca|3|v>14|3-4|xadrez;mapa
T Vocês não vão lembrar de mim. Eu mandei um desenho em {a0}, quando achava que morava alguém dentro do jogo. ¶ Agora tenho {i} anos e fiz um. É em papel quadriculado, tem 42 fases e funciona se uma pessoa ler as regras em voz alta enquanto a outra anda com uma borracha. Meu primo disse que a fase 9 é injusta. ¶ Vai junto. Podem falar a verdade.
> Jogar as 42 fases com a equipe | Perde uma tarde, ganha uma ideia | v+20 r+7 g-3 +fez | A fase 9 é mesmo injusta. Escreveram isso, com um plano para consertar.
> Mandar um livro de programação | Com dedicatória | v+16 c-2 +fez | O livro aparece nas cartas seguintes, cada vez com mais orelhas.
> Dizer que ainda falta muito | Com carinho, mas sem enfeite | v+4 r+2 +fez | Doeu por uma semana. Na outra, as fases eram 43.
@cr3b|crianca|3|v<=14|3-4|xadrez;
T Escrevi para vocês em {a0}. Acho que a carta se perdeu, ou que é muita carta para pouca gente. Tudo bem, já tenho {i} anos, passou. ¶ Só queria avisar que parei de jogar {j}. Quer dizer, parei de contar para os outros. ¶ Se alguém ler isto: a música da segunda fase me ajudou em uma época ruim. É só isso.
> Pedir desculpas, sem inventar motivo | Às vezes basta | v+26 g+2 | A resposta veio em dois dias: “eu sabia que tinha gente aí”.
> Mandar a trilha inteira | Com o encarte feito à mão | v+22 c-1 | {n} ouviu até decorar e pediu a partitura.
> Mandar um brinde e seguir em frente | Rápido e educado | v+3 | Não teve resposta.
@cr4a|crianca|4|i>=18 +fez|3-5|sulfite;jogo
T Faz {anos} que eu escrevo para vocês, então vou direto ao assunto, com a mão tremendo. ¶ Terminei a escola, aprendi a programar no computador do meu tio e fiz um jogo que liga e tudo. Vai na caixa. ¶ Vocês têm lugar para alguém que começa por baixo? Eu sei fazer café, mapa de fase e silêncio. ¶ {n}, {i} anos, de {c}.
> Chamar para trabalhar no estúdio | Aparece na sua lista de contratação | v+30 vaga +vaga | {n} chegou uma hora antes, com a carta de {a0} dobrada no bolso.
> Indicar para outro estúdio, com elogios | Abre uma porta que não é a sua | v+16 f+20 | A recomendação abriu a porta. {n} mandou notícias do primeiro dia.
> Dizer para estudar mais um pouco | Talvez seja cedo | v-6 | {n} agradeceu a sinceridade, com a letra um pouco mais dura.
@cr4b|crianca|4|i>=18 !fez|3-5|sulfite;
T Fiz {i} anos. Fui arrumar o quarto para a mudança e achei a caixa de {j}, com a etiqueta do preço ainda colada. ¶ Vou estudar veterinária em outra cidade. Não tem nada a ver com vocês, eu sei. Só achei que deviam saber que a caixa vai junto, e que o cachorro da última fase talvez tenha alguma culpa.
> Desejar boa sorte e mandar um jogo novo | Para as noites de saudade | v+16 f+20 | {n} respondeu com a foto de um bezerro. O bezerro tem nome de chefão.
> Pedir ajuda com os bichos do próximo jogo | Quem entende é quem sabe | v+14 r+6 | Vieram quatro páginas sobre como um cavalo realmente corre. No jogo estava tudo errado.
@cr5a|crianca|5|+vaga casa|1-2|bilhete;
T Deixei esta na sua mesa, porque mandar pelo correio seria esquisito. ¶ Hoje faz um ano que eu trabalho aqui. Ontem chegou a carta de uma criança, com um desenho torto, e pediram para eu responder. Fiquei meia hora olhando para a folha. ¶ Escrevi à mão. Achei que devia ser assim.
> Guardar o bilhete na gaveta que tem chave | Junto do primeiro contrato | v+12 g+7 | Na mesma gaveta estava o desenho de {a0}.
> Deixar as respostas com {n} | As cartas ganham outra voz | v+14 f+60 r+2 | Tem gente que escreve de novo só para {n} responder.
@cr5b|crianca|5|!vaga i>=22|3-5|sulfite;foto
T Vocês perderam. Brincadeira. Mais ou menos. ¶ Hoje eu faço jogos em outro estúdio. No primeiro dia, perguntaram por que eu tinha escolhido esta profissão, e eu contei do desenho de {a0}. Metade da sala também tinha escrito para alguém. ¶ O nosso jogo sai no mês que vem. Não comprem, eu mando.
> Comprar na loja, no primeiro dia | E mandar a nota fiscal | v+20 c-1 r+4 | A nota fiscal está colada no monitor de {n}.
> Oferecer uma vaga | Nunca é tarde | v+12 vaga +vaga | {n} pediu uma semana para pensar. Levou dois dias.
> Declarar guerra | Com um sorriso desenhado | v+10 g+3 | Chegou um cartão com uma bandeira branca do tamanho de um selo.
@cr6|crianca|6|i>=30|7-11|sulfite;desenho
T Esta não é minha. É de {fi}, que tem sete anos e mora comigo. ¶ Achou a caixa de {j} no armário, montou o aparelho velho e passou o sábado inteiro jogando de costas para mim. Depois pediu papel. ¶ Eu não ajudei em nada. Olhem o bicho da esquerda.
> Responder para {fi}, à mão | Começa tudo de novo | v+30 g+8 f+80 fim | O desenho foi para a parede, do lado do outro. É o mesmo bicho.
> Mandar uma caixa com todos os jogos | Duas gerações na mesma sala | v+24 c-4 f+60 fim | Chegou uma foto: duas pessoas de costas, uma TV pequena e nenhuma vontade de sair dali.

@av1|avo|1||0|pautado;
T Prezados: ¶ Tenho {i} anos e conheci o videogame por causa do meu neto {fi}, que vem às quintas-feiras. Ele diz que eu jogo mal. Eu digo que ele come mal. Estamos quites. ¶ Escrevo porque as letras de {j} são pequenas, e preciso chegar tão perto da televisão que sinto o cheiro dela. Haveria como aumentar?
> Aumentar as letras no próximo jogo | Muita gente com óculos agradece | v+24 f+70 r+2 | Veio um bolo pelo correio. Chegou inteiro, contra toda a lógica.
> Mandar um manual com letra grande | Feito na copiadora da esquina | v+18 c-1 | {n} leu em voz alta para {fi}, que fingiu não gostar.
> Explicar que a televisão é que é pequena | É verdade, mas | v-6 | A resposta veio sublinhada: “A televisão está ótima”.
@av2|avo|2|v>0|1-2|pautado;foto
T Prezados: ¶ Passei da terceira fase. {fi} não estava em casa, então ninguém acredita. Juro pela minha máquina de costura. ¶ Contei na fila do banco e descobri que o Osvaldo, da rua de baixo, também joga. Agora somos cinco, às terças. Levamos biscoito e não deixamos criança entrar. ¶ Falta um nome para o clube. Aceitamos sugestões.
> Sugerir “Os Invencíveis da Terça” | Parece filme de ação | v+16 g+4 f+40 | Mandaram bordar em cinco bonés e fizeram um sexto para você.
> Mandar um troféu para o clube | Pequeno, mas de metal | v+22 c-2 f+60 | O troféu passa uma semana em cada casa. Já deu briga.
> Pedir que o clube teste um jogo | Cinco pessoas com muita paciência | v+18 b-3 r+5 | Voltou uma lista de 31 itens, em ordem alfabética.
@av3|avo|3|v>10|2-3|pautado;
T Meus amigos: ¶ As mãos andam tremendo, e o controle não colabora. Achei que ia parar. ¶ {fi} teve uma ideia: ele segura o controle e eu digo para onde ir. “Direita, direita, pula, agora não, AGORA.” Faz um mês que jogamos assim. Nunca conversamos tanto. ¶ Queria que soubessem que o jogo de vocês serve também para isso.
> Ler para a equipe, em voz alta | Com a sala parada | v+16 g+12 | Ninguém falou nada por um tempo. Depois, todo mundo trabalhou melhor.
> Criar um modo para duas pessoas e um controle | Uma guia, a outra joga | v+26 r+6 f+80 | O modo ganhou o nome de {n} no menu. Pouca gente sabe por quê.
@av4|avo|4||2-4|sulfite;foto
T Aqui é {fi}. Vocês não me conhecem, mas eu conheço a letra de vocês. ¶ {Meu avô/Minha avó} morreu em março, dormindo, numa quinta-feira. Na gaveta tinha um caderno com mapas de todas as fases de {j}, feitos com régua, e as cartas de vocês dentro de um saco de pão, para não amassar. ¶ Eu só queria agradecer. A gente jogou até a semana anterior. A última palavra que eu ouvi naquele sofá foi “agora”.
> Colocar o nome de {n} nos créditos do próximo jogo | Fica para sempre | v+30 g+6 f+60 | {fi} jogou até os créditos, parou a tela e tirou uma foto.
> Escrever de volta, sem pressa | Duas páginas | v+24 g+4 | {fi} guardou a carta no mesmo saco de pão.
> Pedir uma cópia dos mapas | Para a parede do estúdio | v+20 r+8 | Os mapas estão na parede. São melhores do que os da equipe.
@av5|avo|5||6-9|sulfite;foto
T É {fi} de novo, o das quintas-feiras. ¶ Tive uma filha. Ela está com dois anos e segura o controle de cabeça para baixo, com muita convicção. ¶ Toda quinta a gente senta no mesmo sofá. Eu seguro o controle, e ela diz para onde ir. Ela só sabe dizer “agora”. ¶ Está funcionando.
> Responder com uma palavra só: “agora” | Quem tem que entender, entende | v+20 g+8 f+30 fim | A folha está na geladeira de {fi}, embaixo de um ímã.
> Mandar um controle para mãos pequenas | Feito pela equipe | v+22 c-2 f+50 fim | Ela continua segurando de cabeça para baixo.

@br1|bravo|1||0|datilo;
T Ao {est}: ¶ Comprei {j} com o meu dinheiro. Seguem os defeitos, em ordem de gravidade. 1) A porta da segunda fase abre para o lado errado. 2) Ninguém carrega tanta coisa sem mochila. 3) O sol nasce duas vezes. São catorze ao todo. A lista completa está no verso. ¶ Não espero resposta. Vocês nunca respondem. ¶ {n}, de {c}.
> Agradecer e corrigir três | Os três que doeram mais | v+14 b-3 r+4 | A resposta veio em duas palavras: “Faltam onze”.
> Mandar uma lista dos defeitos da carta | Eram dois, e uma vírgula | v+10 f+30 g+4 | Silêncio de um mês. Depois, um bilhete: “A vírgula estava certa”.
> Defender cada decisão do jogo | Com educação e teimosia | v-8 g-2 | {n} concordou com uma. Das catorze.
@br2|bravo|2|v>0|1-3|datilo;
T Ao {est}: ¶ Joguei {jn}. Encontrei nove defeitos. No outro eram catorze, portanto vocês estão piorando em piorar. ¶ Devo registrar, contra a minha vontade, que a música do final é boa. Ouvi três vezes para ter certeza. ¶ A porta continua abrindo para o lado errado. Começo a achar que é de propósito.
> Confessar que é de propósito | Agora é | v+16 f+20 g+3 | {n} disse que foi a primeira coisa honesta que um estúdio já escreveu.
> Mandar a trilha, em agradecimento | Com o nome de quem compôs | v+14 c-1 | {n} apontou um erro no encarte. Depois pediu outra cópia.
> Consertar a porta, finalmente | Meia hora de trabalho | v+18 b-2 | {n} escreveu só “Obrigad{o/a}”. Nem parecia a mesma pessoa.
@br3|bravo|3|v>12|1-2|datilo;
T Ao {est}: ¶ Venho oferecer os meus serviços. Já que vou achar os defeitos de qualquer jeito, prefiro achar antes. ¶ Não quero salário. Quero uma cadeira perto da janela, silêncio e o direito de dizer “eu avisei” uma vez por mês.
> Aceitar, com a cadeira perto da janela | Os jogos saem com menos defeitos por 3 anos | v+22 testa3 | No primeiro dia, {n} achou 26 defeitos e um guarda-chuva perdido desde a mudança.
> Aceitar pelo correio | Menos defeitos por 1 ano | v+10 r+3 testa1 | As listas chegam às segundas. Ninguém gosta de segundas.
> Recusar com respeito | A equipe já tem medo das cartas | v-10 | {n} respondeu: “Eu avisei”.
@br3b|bravo|3|v<=12|1-2|datilo;
T Ao {est}: ¶ Comecei a escrever para uma revista de games, e pagam por defeito encontrado. Vocês vão me dar uma casa própria. ¶ A primeira coluna sai no mês que vem. O título é “A Porta”.
> Mandar flores para a redação | E um pedido de trégua | v+16 c-1 i+3 | A coluna saiu. Tinha um elogio escondido no terceiro parágrafo.
> Esperar a coluna | O que pode dar errado? | v+2 i-4 f+40 | A coluna foi cruel e engraçada. Muita gente comprou o jogo só para ver a porta.
@br4|bravo|4|n>=7.5|2-4|datilo;branco
T Ao {est}: ¶ Joguei {jn} duas vezes, do começo ao fim. Depois peguei o lápis, como sempre. ¶ Segue a lista completa de defeitos.
> Emoldurar a folha em branco | É a melhor crítica que vocês já receberam | v+20 g+10 f+50 i+4 fim | Quem visita o estúdio sempre pergunta o que era para estar escrito ali.
> Perguntar se está tudo bem | Por preocupação mesmo | v+24 g+6 fim | “Estou ótim{o/a}. Não se acostumem.”
@br4b|bravo|4|n<7.5|2-4|datilo;
T Ao {est}: ¶ Joguei {jn}. Parei no defeito número trinta, porque acabou o lápis e um pouco da paciência. ¶ Escrevo há {anos}. Não é por raiva. A gente só perde esse tempo todo com o que espera alguma coisa. ¶ Eu ainda espero.
> Ler e ficar em silêncio | Depois, trabalhar | v+18 r+8 fim | A última frase está escrita em cima da porta da sala.
> Chamar {n} para uma conversa | Cara a cara, enfim | v+24 r+6 testa1 fim | Era mais simpátic{o/a} do que a letra. Trouxe um lápis novo para cada pessoa.

@co1|colec|1||0|sulfite;etiqueta
T Boa tarde. Tenho três cópias de {j}: uma para jogar, uma para guardar e uma para olhar. ¶ Na segunda, o manual tem a página 14 de ponta-cabeça. Na loja disseram que é defeito. Eu acho que é raridade. ¶ Quantas saíram assim? Preciso saber se ligo para o meu irmão agora ou se espero o domingo.
> Contar a verdade: foram onze | Erro da gráfica, numa sexta-feira | v+18 f+30 | {n} ligou na hora. O irmão desligou na cara.
> Dizer que foi de propósito | Um segredo para quem presta atenção | v+14 f+60 | A história correu. Agora tem gente comprando o jogo para virar a página 14.
> Oferecer a troca do manual | Atendimento é atendimento | v-8 | A resposta veio curta: “Trocar? Nunca”.
@co2|colec|2|v>-10 y<2006|1-3|sulfite;cartucho
T Achei uma coisa na feira de domingo, embaixo de um ventilador sem hélice. ¶ É uma cópia sem rótulo, com “{j}, TESTE 3, NÃO VENDER” escrito a caneta. Paguei o preço de um pastel. Liguei, e tem uma fase que não existe no jogo. ¶ Sei que é de vocês. Posso devolver. Estou escrevendo devagar, para a carta demorar.
> Deixar com {n} | Está em boas mãos | v+26 f+40 | {n} mandou fazer uma caixa de vidro. O cartucho mora melhor do que muita gente.
> Pedir de volta e mandar um jogo assinado por todos | É um pedaço da história de vocês | v+8 c-1 r+8 g+5 | A fase perdida tinha uma ideia boa demais para ficar perdida.
> Mostrar a fase perdida para todo mundo | Os fãs vão enlouquecer | v+18 f+130 r+3 | Metade do país jogou a fase. A outra metade jura que já conhecia.
@co2b|colec|2|v>-10 y>=2006|1-3|sulfite;foto
T Apareceu em um leilão uma primeira edição de {j}, lacrada, pelo preço de um carro usado. ¶ Olhei a foto por quatro horas. O lacre está do lado errado. A letra do verso é gorda demais. É falsa, não é? ¶ O leilão termina na sexta. O carro usado é o meu.
> Confirmar que é falsa | Salva o carro | v+22 f+20 | {n} avisou o país inteiro e foi buscar o irmão, de carro.
> Mandar uma verdadeira, do fundo do armário | Com a poeira original | v+28 c-2 f+30 | {n} não limpou a poeira. Disse que ela também é de época.
@co3|colec|3||2-3|sulfite;
T Preciso de um conselho, e só vocês vão entender. ¶ A coleção passou do quarto para a sala, e da sala para o corredor. Ontem a gente jantou em pé. {co}, que mora comigo há nove anos, disse uma frase só: “Ou os jogos, ou a mesa”. ¶ Gosto muito de {co}. Mas a mesa nem era tão boa.
> Sugerir uma mesa com gavetas fundas | Engenharia a serviço do amor | v+16 r+2 | {co} escolheu a cor. As gavetas já estão cheias.
> Sugerir uma exposição em um lugar público | A coleção sai de casa de cabeça erguida | v+20 f+50 | A biblioteca do bairro emprestou uma sala. Veio gente de outra cidade.
> Dizer que é hora de soltar algumas | Com jeito | v+2 | {n} vendeu quatro. Chorou em duas.
@co4|colec|4|v>0|4-7|convite;convite
T No sábado, às três da tarde, abre em {c} o menor museu de videogame do mundo. Cabe em uma garagem, o que vocês vão achar engraçado. ¶ Na entrada está {j}, com o manual de ponta-cabeça. {co} cuida da bilheteria e cobra um biscoito. ¶ Guardei uma fita para vocês cortarem, com tesoura de verdade.
> Ir com a equipe inteira | Um sábado de estrada | v+24 g+8 f+90 c-2 fim | A tesoura não cortava. Rasgaram com a mão, e foi melhor.
> Mandar o primeiro computador do estúdio | Aquele que só liga com um tapa | v+26 f+110 fim | A placa diz: “Bater do lado esquerdo”. As crianças fazem fila.
> Mandar uma mensagem bonita | Não deu para ir | v+6 f+20 fim | Leram em voz alta, e o microfone falhou na melhor parte.

@pr1|prof|1||0|pautado;
T Caros, ¶ Dou aula em {c}, para uma turma que não para quieta nem no recreio. Semana passada, em desespero, escrevi na lousa uma pergunta sobre {j}. Silêncio total. ¶ Desde então ensino fração com pontos de vida e português com o manual. Antes que alguém reclame, queria a autorização de vocês. Por escrito, se possível com carimbo. Diretor gosta de carimbo.
> Autorizar com o maior carimbo da cidade | Mandaram fazer um só para isso | v+20 f+40 c-1 | O carimbo tem o tamanho de um pires. O diretor pediu um igual.
> Mandar exercícios inventados pela equipe | Noite de brincar de escola | v+24 g-3 r+3 f+60 | A turma resolveu todos e achou um sem resposta. Era sem querer.
> Autorizar em duas linhas | Resolvido | v+8 f+15 | Duas linhas bastaram para a prova de sexta.
@pr2|prof|2|v>0|1-1|pautado;pacote
T Caros, ¶ Neste envelope há 31 cartas, uma por estudante. Pedi que fizessem uma pergunta só. Adianto as campeãs: ¶ “O chefão final tem mãe?” ¶ “Se eu desligar, eles ficam com medo?” ¶ “Quanto custa ser vocês?” ¶ Sei que não dá para responder a todas. Escolham uma.
> “O chefão final tem mãe?” | Alguém precisa pensar nisso | v+16 r+5 f+40 | Tem. Ela acha que ele trabalha com seguros. A turma vibrou.
> “Se eu desligar, eles ficam com medo?” | A mais séria da sala | v+20 g+6 f+40 | “Não. Eles dormem, e ficam felizes quando você volta.” Quem perguntou dormiu melhor também.
> “Quanto custa ser vocês?” | A mais difícil | v+14 g+3 f+30 | “Custa caro e vale a pena.” A frase foi parar na lousa.
> Responder às 31 | A equipe inteira, uma noite, muita pizza | v+30 g-8 f+150 | Trinta e um envelopes abertos ao mesmo tempo. Dava para ouvir da rua.
@pr3|prof|3|v>0|2-3|pautado;
T Caros, ¶ Trocaram a direção da escola. Proibiram “joguinhos em sala de aula” e mandaram recolher os cadernos com fração de pontos de vida. ¶ As notas tinham subido. Levei o gráfico, e me disseram que gráfico é coisa de videogame. ¶ Se puderem escrever para a direção, eu entrego pessoalmente, com toda a educação que ainda me resta.
> Escrever uma carta séria, com números | Sem uma piada sequer | v+22 i+3 | Na terceira página, a direção começou a rir. Os cadernos voltaram.
> Convidar a direção para jogar | Uma tarde, um controle | v+20 g-2 f+30 | Saíram de lá às oito da noite, perguntando como se passa da segunda fase.
> Não se meter em assunto de escola | Talvez piore | v-12 | {n} seguiu ensinando igual, com os cadernos escondidos embaixo da mesa.
@pr4|prof|4||7-10|pautado;foto
T Caros, ¶ Encontrei parte daquela turma no mercado, em uma formatura e, uma vez, no pronto-socorro. Achei que gostariam da lista. ¶ Três trabalham com números. Uma é juíza. Um virou padeiro e calcula receita em pontos de vida. A que perguntou se eles ficavam com medo é psicóloga. ¶ O da última carteira, que nunca falava, faz jogos. Ele pediu para eu não contar.
> Perguntar por quem faz jogos | Sem prometer nada | v+16 r+4 vaga2 | Alguém muito calado apareceu na lista de contratação, com um portfólio enorme.
> Colocar a lista no mural | Entre as contas e as fotos | v+14 g+10 | Nos dias ruins, alguém da equipe lê a lista em voz alta.
@pr5|prof|5||6-10|pautado;giz
T Caros, ¶ Dei a última aula ontem. Levei {j} debaixo do braço, como sempre, e ninguém perguntou o que era. Já conheciam. ¶ Vai aqui um pedaço de giz. É o último da caixa que eu comprei em {a0}, no ano em que vocês me autorizaram. ¶ Com ele dá para escrever mais umas três perguntas. Escolham bem.
> Escrever a primeira no quadro do estúdio | “O chefão final tem mãe?” | v+20 r+10 g+6 fim | Ninguém apaga. Já faz parte da parede.
> Devolver metade do giz | Para as perguntas que ainda vêm | v+24 g+8 f+40 fim | {n} abriu um curso na sala de casa. São quatro estudantes e um gato.

@ca1|casal|1||0|sulfite;
T Escrevemos a quatro mãos, por isso a letra muda no meio. ¶ Nós nos conhecemos na fila de {j}. Sobrou uma cópia. {n} diz que pegou primeiro. {co} diz que deixou. ¶ Dividimos o jogo, uma semana em cada casa. Na terceira semana, ninguém queria mais devolver, nem o jogo, nem a companhia. ¶ Vocês viram alguma coisa? Precisamos de uma testemunha.
> Testemunhar a favor de {n} | Com firma reconhecida | v+16 f+20 g+3 | {co} contesta a sentença até hoje, rindo.
> Declarar empate e mandar a segunda cópia | Fim do revezamento | v+22 c-1 f+30 | As duas cópias moram na mesma estante. Uma nunca foi aberta.
> Explicar que o estúdio não opina em casamento | Por enquanto | v+10 g+4 | “Por enquanto” voltou sublinhado.
@ca2|casal|2|v>0|1-2|convite;convite
T {n} e {co} convidam para o casamento, no dia em que faz dois anos daquela fila. ¶ O bolo tem a forma da caixa de {j}. A marcha nupcial é a música da primeira fase, tocada por uma tia no acordeão. ¶ Tem uma mesa com o nome de vocês, perto da cozinha, que é por onde sai o salgadinho quente.
> Ir à festa | Perto da cozinha | v+24 g+9 f+30 | A tia errou o acorde final, e todo mundo pulou na hora certa.
> Mandar um presente da equipe | Dois controles, amarrados com fita | v+18 c-1 | Na foto da lua de mel, os controles aparecem na mala.
> Gravar um recado em vídeo | Com a equipe inteira atrás | v+16 f+20 g+2 | Passaram o vídeo antes da valsa. Uma pessoa da equipe piscou o tempo todo.
@ca3|casal|3|v>0|2-4|sulfite;foto
T Nasceu! Três quilos e duzentos, às quatro da manhã, no meio de uma discussão sobre o nome. ¶ {co} quer o nome da bisavó. {n} quer o nome de quem a gente controla em {j}. Combinamos que vocês decidem. ¶ Sem pressão. É só para o resto da vida de alguém.
> Votar na bisavó | Toda bisavó já foi personagem principal | v+18 g+4 | O segundo nome ficou com o jogo. Ninguém perdeu.
> Votar no personagem | É um bom nome, se olhar de longe | v+16 f+30 | A bisavó foi consultada e achou moderno.
> Devolver a decisão, com um babador do estúdio | Certas fases se jogam em família | v+20 c-1 | Decidiram no cara ou coroa. A moeda sumiu embaixo do sofá.
@ca4|casal|4||5-8|sulfite;
T Desta vez é uma mão só. ¶ Nós nos separamos, sem gritaria. Dividimos os livros, as panelas e os domingos. Quando chegou em {j}, ninguém soube o que fazer. Está em uma caixa, no meio do corredor, faz dez dias. ¶ Sei que não é problema de vocês. Mas vocês estavam na fila.
> Mandar uma segunda cópia, sem explicar nada | Uma para cada casa | v+24 c-1 g+2 | A criança joga nas duas casas, e a fase continua de onde parou.
> Escrever uma carta longa | Sobre coisas que acabam bem | v+22 g+3 | {n} leu duas vezes e guardou dentro da caixa.
> Sugerir uma última partida a dois | Sem ninguém ganhar | v+14 | Jogaram até as três da manhã. A caixa ficou com quem ria mais.
@ca5|casal|5||4-6|sulfite;foto
T Notícias da fila. ¶ Cada casa tem o seu sofá e o seu jeito de passar da terceira fase. {co} e eu temos uma amizade, o que dá mais trabalho e rende mais risada. ¶ Quem decide os fins de semana é quem um dia pesou três quilos e duzentos. Ontem ganhou de nós dois ao mesmo tempo e mandou a gente “treinar mais”.
> Convidar as três pessoas para conhecer o estúdio | A fila inteira | v+22 g+5 f+40 fim | Vieram em carros separados e ficaram uma hora conversando na calçada.
> Tirar da carta um jogo para três | A ideia estava ali | v+18 r+9 fim | O personagem do meio é pequeno e manda nos outros dois.

@ri1|rival|1||0|timbrado;
T Ao {est}: ¶ A {riv} parabeniza vocês por {jn}. Jogamos na sala de reunião, com as luzes acesas, para não parecer que era diversão. ¶ O nosso próximo lançamento sai na mesma semana que o de vocês. Foi sem querer. Da primeira vez. ¶ Cordialmente, {n}, direção.
> Desejar boa sorte, de verdade | E deixar a concorrência confusa | v+16 i+2 | Passaram uma semana procurando a pegadinha.
> Provocar de volta | “Da próxima vez, apaguem a luz” | v+4 f+50 h+6 | A frase vazou e virou camiseta dos dois lados.
> Propor um almoço | Em terreno neutro | v+20 r+3 | Comeram pastel e não falaram de trabalho por quase oito minutos.
@ri2|rival|2|n>=7|1-3|timbrado;bolo
T Ao {est}: ¶ Vimos a nota de {jn}. Segue um bolo. ¶ Uma pessoa da nossa equipe chorou no banheiro, outra pediu para ler os créditos em voz alta, e eu mandei trocar o cartaz da entrada, que dizia “Somos os melhores”. Agora diz “Somos”. ¶ Estava muito bom. Doeu.
> Devolver o prato com um jogo em cima | Prato vazio é falta de educação | v+20 g+4 | O cartaz deles agora diz “Somos vizinhos”.
> Comer o bolo e não responder | Estava ótimo | v-4 g+6 | Mandaram perguntar do prato.
> Desafiar para um torneio | Estúdio contra estúdio, valendo o cartaz | v+16 g-3 f+60 | Empatou. O cartaz passa seis meses em cada porta.
@ri3|rival|3|v>10|1-3|timbrado;
T Ao {est}: ¶ Assunto delicado. Nos últimos anos, a gente tem levado gente um do outro como quem troca figurinha. Cansa, sai caro, e ninguém mais sabe quem trabalha onde. ¶ Proponho uma trégua. Nenhum telefonema na hora do almoço. Se topar, assine embaixo e mande de volta. ¶ A assinatura de cima é minha, pode conferir.
> Assinar | Dois anos sem ninguém tentar levar a sua equipe | v+18 g+5 tregua | O papel tem duas assinaturas e uma mancha de café que ninguém assume.
> Recusar, com um sorriso | Que vença o melhor salário | v-10 r+2 | Na mesma semana, alguém da sua equipe recebeu um telefonema na hora do almoço.
@ri4|rival|4||4-8|sulfite;
T {est}: ¶ Esta é pessoal, então vai sem timbre e sem “cordialmente”. ¶ Vou parar. A {riv} fica com gente mais nova, que não tem medo de vocês. Eu tinha. Foi o que me fez acordar cedo nos últimos {anos}. ¶ Guardei a caixa de {jn}. É a única de outro estúdio na minha estante. Obrigad{o/a} pela briga.
> Convidar para o fliperama | Para resolver de vez quem era melhor | v+24 g+8 f+30 fim | Jogaram a tarde toda. Ninguém quis contar quem ganhou.
> Pendurar a carta na sala de reunião | Do lado dos troféus | v+20 g+6 fim | Foi o maior prêmio do ano, e não veio de júri nenhum.

@ex1|ex|1||0|sulfite;
T Oi. Não sei se pode escrever para o emprego antigo, mas ninguém disse que não pode. ¶ O lugar novo é bom. Tem cadeira que reclina e máquina de café com manual. Ninguém discute nada na copa, porque na copa ninguém fica. ¶ Outro dia, sem querer, chamei a chefia pelo seu nome. Acho que é saudade. ¶ Mandem um abraço para a sala.
T Oi, gente. Já faz uns meses, e ainda acordo no horário daí. ¶ Aqui me deram uma sala com porta. Eu não sabia o que fazer com a porta. Deixei aberta, e agora todo mundo passa e pergunta se eu preciso de alguma coisa. ¶ Quem ficou com a minha cadeira? Ela puxa para a esquerda. Tem que sentar com jeito.
> Ler em voz alta na copa | Com o café de sempre | v+14 g+7 | Todo mundo respondeu na mesma folha, um por cima do outro.
> Contar as novidades | Sem segredo, quase | v+16 r+2 | {n} respondeu no mesmo dia, com três palpites. Dois eram bons.
> Dizer que a porta está aberta | Só isso | v+18 | {n} não respondeu. Guardou.
@ex2|ex|2||1-2|sulfite;
T Oi, sou eu de novo. ¶ Cancelaram o projeto em que eu trabalhei por dois anos. Foi uma reunião de quinze minutos. Levaram mais tempo para achar a sala. ¶ Não estou pedindo nada. Estou contando para alguém que sabe o que são dois anos.
T Oi. Escrevo do banheiro do trabalho, que é o único lugar sem reunião. ¶ Passei a manhã explicando por que uma porta precisa fazer barulho quando abre. No fim, votaram. A porta perdeu. ¶ Aí a gente ninguém votava. Alguém fazia “nhéc” com a boca e pronto. ¶ Era só isso. Já estão batendo aqui.
> Chamar de volta | Aparece na sua lista de contratação | v+26 vaga +vaga | {n} entrou pela porta como quem volta das férias. A caneca ainda estava lá.
> Ligar na mesma noite | Duas horas de conversa | v+24 g+2 | No fim, {n} riu. Já era alguma coisa.
> Escrever uma carta de recomendação | Abre outra porta | v+12 | Com a carta, {n} pôde escolher entre três lugares.
@ex3|ex|3|!vaga|2-4|sulfite;jogo
T Abri a minha própria garagem. Tem até o carro. ¶ O primeiro jogo vai na caixa. Vocês vão reconhecer umas coisas: o jeito de o menu abrir, a piada na tela de erro. Aprendi aí, então é de vocês também. ¶ Joguem sem dó. Só não me contem a nota por telefone.
T Pedi demissão, comprei uma mesa usada e chamei dois amigos. A mesa tem o nome de outra pessoa riscado embaixo. ¶ Terminamos ontem. Vai na caixa. Tem um personagem que anda igual a alguém daí, não vou dizer quem. Vocês vão saber no primeiro passo. ¶ Se for ruim, a mesa foi barata.
> Mandar uma lista honesta | Do jeito que se fazia na copa | v+18 r+6 | {n} colou a lista no vidro do carro.
> Falar do jogo para os seus fãs | Uma mão lava a outra | v+24 f+40 | Esgotou a primeira tiragem. Eram duzentas cópias, mas esgotou.
> Ameaçar processar a piada | Brincadeira | v+8 g+5 | A defesa veio desenhada em um guardanapo.
@ex4|ex|4|!vaga|6-12|sulfite;foto
T Fui procurar um documento e achei o crachá. A foto está tão velha que o cachorro não me reconheceu. ¶ Contei aqui em casa a história do dia em que faltou luz e a gente terminou o jogo com lanterna. Disseram que eu sempre conto essa. ¶ Vocês ainda contam?
T Encontrei na rua uma pessoa com a camiseta do estúdio, daquelas da primeira leva, que encolhiam. ¶ Parei para dizer que eu tinha trabalhado aí. Ela não acreditou. Precisei contar a história da pizza em cima do servidor, com detalhes, na calçada, por vinte minutos. ¶ Juntou gente. Teve uma palma no final.
> Confirmar todos os detalhes | Inclusive os inventados | v+16 g+8 fim | Agora a história tem duas lanternas a mais.
> Marcar um encontro da turma antiga | Com lanternas | v+22 g+6 c-1 fim | Alguém apagou a luz de propósito. Ninguém reclamou.

@mi1|misterio|1||0|datilo;lacre
T EU SEI O QUE VOCÊS TIRARAM DA TERCEIRA FASE. ¶ Havia uma porta. Ninguém comentou, mas a parede tem um tijolo de outra cor. Eu contei. É o sétimo. ¶ Não quero dinheiro. Quero saber se vocês também sentem falta dela. ¶ Sem assinatura, por enquanto.
> Deixar uma resposta na caixa do próprio estúdio | Sem nome no envelope | v+18 | No dia seguinte, a carta tinha sumido. Ninguém da equipe mexeu.
> Colocar a porta de volta | Só o sétimo tijolo saberá | v+16 r+5 f+30 | Três pessoas acharam a porta em uma semana. Nenhuma era quem escreveu.
> Jogar fora | Cada uma que aparece | v-6 g+2 | No dia seguinte, a carta estava na mesa, alisada.
@mi2|misterio|2||1-1|datilo;lacre
T VOCÊS FORAM BEM. AGORA UMA PERGUNTA. ¶ Tem cidade e não tem casa. Tem rio e não tem água. Tem estrada, e ninguém viaja por ela sem dobrar. ¶ O que é? ¶ Escrevam a resposta e deixem na janela. Eu passo.
> “Um mapa” | É isso. Tem que ser isso | v+20 r+6 | Na janela, no lugar da resposta, tinha um papel dobrado em oito.
> “Um jogo” | Também serve | v+10 r+3 | Alguém escreveu embaixo: “Gostei mais da sua. Mas não”.
> “Uma reunião” | Faz sentido, se pensar bem | v+8 g+6 | Deu para ouvir uma risada na rua.
@mi3|misterio|3||1-1|datilo;mapa
T DESDOBREM COM CUIDADO. ¶ O X fica em {cL}. Perguntem pela máquina que ninguém liga. Digam que é por causa do sétimo tijolo. ¶ Levem uma ficha. Só uma.
> Ir até lá no sábado | Com uma ficha no bolso | v+24 g-3 r+12 f+30 | Era um fliperama fechado. A máquina ligou. O recorde era de {a0}, com três letras que ninguém soube explicar.
> Mandar alguém da equipe | Com a ficha e um casaco | v+10 r+7 | Voltou tarde, com uma foto da tela e sem querer explicar o sorriso.
> Guardar o mapa | Um dia | v+2 | Às vezes alguém para na frente dele, com uma ficha na mão.
@mi4|misterio|4||1-2|sulfite;
T Chega de letra de máquina. Dá dor no pulso. ¶ Meu nome é {n}. Eu limpava a sala de vocês à noite, no começo. Jogava as versões que ficavam ligadas. Fui eu que achei a porta, antes de tirarem. ¶ Nunca contei, porque achei que era proibido. Hoje tenho outro emprego, duas filhas e um recorde em {cL}. ¶ Queria que soubessem que tinha alguém jogando de madrugada, e achando lindo.
> Colocar {n} nos créditos, como a primeira pessoa a testar | Com muito atraso | v+30 g+8 f+80 fim | {n} levou as filhas para ver o nome na tela. Elas acharam que era coincidência.
> Convidar para testar o próximo | Desta vez, de dia | v+26 testa3 r+6 fim | {n} chegou com o próprio pano e não deixou ninguém limpar a mesa.

@fo1|fora|1||0|aereo;selo
T Queridos fazedores: ¶ Eu escrevo com dicionário na perna direita e gato na perna esquerda. Perdão pelos dois. ¶ O seu jogo {j} chegou em {c} dentro da mala de um primo. Não entendo as palavras, mas entendo tudo. Ri nas horas certas? Chorei quando o pequeno boneco sentou. ¶ Ele está cansado ou é triste? Preciso saber, porque eu sou os dois.
> Responder com dicionário também | Cada um com a sua perna | v+22 g+4 | “Ele está cansado, e vai passar.” Três pessoas de {c} traduziram a carta, cada uma de um jeito.
> Mandar um manual traduzido pela equipe | Quase certo | v+18 r+2 f+30 | Segundo o manual, pular virou “voar com pouca fé”. Ficou melhor assim.
> Mandar um jogo novo | A mala do primo agradece | v+10 c-1 | O gato dormiu em cima da caixa.
@fo2|fora|2|v>0|1-2|aereo;
T Queridos fazedores: ¶ Fiz uma coisa e tenho medo. Traduzi {j} inteiro para a minha língua. Levou sete meses e dois invernos. Passei para os amigos, e os amigos têm amigos. ¶ Agora 900 pessoas em {c} jogam a minha tradução. Se é errado, foi com amor. Se não é errado, tenho dúvidas sobre a página 30.
> Contratar a tradução e pagar pelos invernos | Vira oficial | v+28 c-3 f+200 | {n} comprou um casaco e escreveu o nome do jogo na gola.
> Tirar as dúvidas da página 30 | E não contar para ninguém | v+22 f+120 | A página 30 tinha um erro no original. Ninguém tinha visto.
> Pedir para parar | Regra é regra | v-26 f-10 | {n} parou. As outras 899 pessoas, não.
@fo3|fora|3|v>5|2-4|aereo;foto
T Queridos fazedores: ¶ Em agosto viajo para o Brasil. É o sonho desde a mala do primo. Todos dizem praia, floresta, futebol. Eu digo: quero ver a garagem. ¶ Ela existe? Tem portão? Posso encostar no portão?
> Abrir a garagem para a visita | Com café e a mesa antiga | v+26 g+6 f+50 | {n} encostou no portão com a mão aberta e ficou um minuto sem falar, em nenhuma língua.
> Mandar um pedaço da tinta do portão | Para quem não conseguir vir | v+16 | A tinta está em um quadro, em {c}, com a data.
@fo4|fora|4||5-8|aereo;foto
T Queridos fazedores: ¶ O meu português está bom agora. Dá para ver? Aprendi com os seus jogos, depois com músicas e, por fim, com uma pessoa de Minas. ¶ Moro em uma casa com pão de queijo e dois gatos. Trabalho traduzindo. Quando perguntam como comecei, eu conto do boneco que sentou. ¶ Ele estava cansado. Eu estava triste. Passou para os dois.
> Convidar para traduzir tudo o que sair daqui | Mais uma língua, para sempre | v+26 f+180 fim | A página 30 foi revisada por quem mais entende dela.
> Perguntar a receita do pão de queijo | Prioridades | v+20 g+9 fim | Veio com medidas em xícaras e uma ameaça a quem trocar o queijo.

@ac1|aces|1||0|sulfite;
T Olá. Uso uma mão só para tudo, desde sempre, e me viro bem: amarro sapato, toco teclado e abro pote de azeitona. ¶ Em {j}, não passo da segunda fase. Precisa segurar um botão e apertar outro, do lado oposto. Não é difícil. É impossível, que é diferente. ¶ Não é uma carta triste, é um aviso. Deve ter mais gente.
> Deixar trocar os botões de lugar | Vale para todos os jogos daqui para a frente | v+26 f+90 r+3 +botoes | {n} terminou o jogo em nove dias e mandou a foto do pote de azeitona, aberto.
> Perguntar como {n} faria | Quem usa é quem sabe | v+24 r+6 +botoes | Vieram cinco páginas. A equipe refez o controle em cima delas.
> Agradecer e prometer pensar | Sem data | v-4 | {n} respondeu: “Eu também penso muito”.
@ac2|aces|2|+botoes|1-2|sulfite;foto
T Olá de novo. Mostrei {jn} no grupo de que eu participo. Somos doze, com onze jeitos diferentes de segurar um controle, e uma pessoa que joga com o queixo. ¶ Foi ela que ganhou. Está insuportável. ¶ Tem alguém que confunde as cores e tenta entrar na parede. Achei que vocês iam querer saber, porque da outra vez vocês quiseram.
> Testar o próximo jogo com o grupo inteiro | Doze pessoas, onze jeitos | v+24 testa1 r+6 f+60 | O jogo ficou melhor para todo mundo. É sempre assim.
> Arrumar as cores da porta | Uma tarde de trabalho | v+18 f+50 | Descobriram que três pessoas da própria equipe também confundiam.
@ac3|aces|3|+botoes|3-5|sulfite;
T Olá. Virou profissão, acreditam? Os estúdios me chamam, eu tento jogar, digo onde não dá, e eles pagam. ¶ Toda vez perguntam por onde começar. Eu conto de uma carta que mandei para um estúdio, e de alguém que levou a sério. ¶ Podia não ter levado. Penso nisso às vezes.
> Contratar a consultoria para os próximos jogos | Preço cheio, sem desconto de amizade | v+24 c-4 f+110 r+5 testa1 fim | {n} achou seis barreiras e um pote de azeitona escondido na fase 4.
> Contar essa história em uma palestra | Com autorização | v+20 i+5 f+60 fim | No dia seguinte, quatro estúdios ligaram pedindo o contato.

@me1|mae|1||0|pautado;
T Prezado estúdio, ¶ Sou {pai/mãe} de {fi}, doze anos. Desde que {j} entrou nesta casa, ele não lava um prato, não faz lição e responde às perguntas com barulho de pulo. ¶ Ontem perguntei da prova de matemática, e ele disse “fim de jogo”. Quero saber o que vocês vão fazer a respeito.
> Mandar uma carta para {fi} | “Sem lição, o chefão não aparece” | v+24 f+20 | {fi} fez a lição de um mês em duas noites, por segurança.
> Sugerir um trato | Uma hora de jogo por louça lavada | v+20 g+2 | A louça nunca esteve tão limpa. {n} desconfia.
> Perguntar até que fase ele chegou | Curiosidade profissional | v-8 g+5 | Até a última, pelo visto. A resposta veio em letra maiúscula.
@me2|mae|2||1-2|pautado;lacre
T Prezado estúdio, ¶ Preciso fazer uma confissão, e vai por carta porque aqui em casa as paredes ouvem. ¶ Comecei a jogar para entender. {fi} dorme às nove. Eu jogo das nove e quinze até uma da manhã, com o som no mínimo. Não consigo passar da quinta fase. ¶ Como se atravessa aquele rio? Respondam em envelope sem timbre.
> Mandar o mapa do rio, em envelope sem timbre | Operação sigilosa | v+26 f+20 | {n} atravessou o rio às duas e dez e gritou dentro de uma almofada.
> Dar só uma dica | “Nem toda pedra é pedra” | v+22 g+3 | Levou quatro noites. Diz que foram as melhores do ano.
> Sugerir que peça ajuda a {fi} | Está na hora | v+18 | {fi} levou um susto, sentou do lado e disse: “Dá aqui que eu mostro”.
@me3|mae|3|v>0|5-7|pautado;foto
T Prezado estúdio, ¶ {fi} vai estudar fora. Passou em engenharia, e na entrevista falou sobre chefões. O quarto já está em caixas. ¶ Ele levou o videogame. É justo. Mas a casa ficou muda, e eu nunca pensei que fosse sentir falta de barulho de pulo. ¶ Existe algum jogo que dê para jogar junto, de longe?
> Indicar uma partida por turnos, pelo correio | Cada jogada leva três dias | v+24 g+3 r+4 | A partida dura até hoje. {n} está ganhando e não comenta.
> Mandar um aparelho, com um laço | A sala volta a fazer barulho | v+26 c-3 f+30 | {n} liga para {fi} aos domingos. O assunto é sempre o mesmo rio.
@me4|mae|4||5-8|pautado;foto
T Prezado estúdio, ¶ Comunico que {fi} virou pai. A criança tem quatro anos, não lava um prato e responde às perguntas com barulho de pulo. ¶ Ele me ligou, em desespero, para saber o que eu tinha feito naquela época. ¶ Eu disse que escrevi uma carta.
> Aguardar a carta de {fi} | A fila anda | v+24 g+9 f+30 fim | Chegou em duas semanas. “Prezado estúdio”, começava.
> Mandar um avental do tamanho da criança | Para a louça | v+22 c-1 fim | Na foto, o avental arrasta no chão, e nenhum prato está limpo.

@ho1|hosp|1||0|sulfite;desenho
T Quem escreve é a enfermeira Rute, e quem dita é {n}, que tem {i} anos e o braço ocupado. ¶ “Aqui na ala tem uma TV só, e {j} é de todo mundo. A gente joga em fila. Quem faz exame ganha duas vidas a mais, é a regra. Eu tenho muitas vidas. ¶ Vocês podem fazer alguém que vai para o hospital e volta?”
> Criar o personagem que volta | Com o braço enfaixado e uma capa | v+30 g+8 f+70 r+3 | A ala inteira escolheu o nome. É comprido, porque ninguém quis ficar de fora.
> Mandar mais uma TV e controles | A fila anda mais depressa | v+26 c-4 f+50 | A regra das duas vidas continua valendo.
> Escrever para cada pessoa da ala | Dezesseis cartas | v+28 g+2 f+40 | A enfermeira Rute leu uma por noite, como história.
@ho2|hosp|2||1-1|caderno;foto
T Agora sou eu que escrevo! A letra é minha! ¶ Fui para casa em outubro. Ganhei uma cicatriz com formato de raio, e disseram que ela some. Espero que não. ¶ Deixei as vidas que sobraram para a Manu, da cama quatro. Ela está com nove.
> Mandar um certificado de “Fase vencida” | Com selo dourado | v+24 g+6 f+20 | O certificado está em cima da cama. A cicatriz continua lá, para alegria geral.
> Mandar uma carta para a Manu também | A cama quatro merece | v+26 g+4 f+20 | A Manu foi para casa em fevereiro, com doze vidas.
@ho3|hosp|3|i>=19|9-13|sulfite;foto
T Oi. Talvez alguém aí ainda tenha o meu desenho. ¶ Hoje trabalho naquela mesma ala, só que do outro lado da cama. Estudei enfermagem por causa da Rute, que se aposentou e me deixou o estetoscópio dela. ¶ A TV é a mesma. Os controles não aguentaram: são muitas mãos. Se der, queria pedir controles novos. Se não der, queria só contar.
> Equipar a ala inteira | Controles, aparelhos e uma cadeira boa para quem acompanha | v+30 c-8 f+150 g+10 fim | A placa na porta tem o nome da enfermeira Rute. {n} fez questão.
> Ir entregar os controles | A equipe quis ir junto | v+30 g+12 c-3 f+80 fim | Perderam todas as partidas. Lá, todo mundo tem vidas a mais.

@ba1|banda|1||0|xerox;
T E aí, {est}! Aqui é a banda {bd}. A gente ensaia na lavanderia da minha tia, em {c}, e só pode tocar quando a máquina está centrifugando. ¶ Fizemos uma versão da música de {j} com guitarra, zabumba e balde. No último show, vinte pessoas cantaram junto. A música nem tem letra. ¶ Pode?
> Pode, e queremos ouvir | Com o balde bem alto | v+22 g+5 f+40 | A gravação chegou molhada. Dava para ouvir a máquina no refrão.
> Pode, e vai entrar no próximo jogo | A versão da lavanderia | v+28 f+70 trilha | A música da fase da chuva tem um balde de verdade.
> Pode, com contrato e porcentagem | Tudo certinho | v+4 c+1 | Assinaram com a caneta da tia.
@ba2|banda|2||1-3|xerox;
T {est}!!! Tocou no rádio! ¶ Foi às cinco da manhã, entre o preço do boi e a hora certa, mas tocou. A minha tia chorou e desligou a máquina no meio da centrifugação, coisa que nunca fez por ninguém. ¶ Chamaram a gente para um festival. Falta o nome do disco. Estamos entre “Ciclo Longo” e “Roupa Escura Separada”.
> “Roupa Escura Separada” | Sem dúvida nenhuma | v+18 g+6 f+30 | O disco saiu com esse nome e uma foto da tia.
> “Ciclo Longo” | Tem mais alma | v+18 g+4 f+30 | A crítica disse que era sobre a passagem do tempo. Era sobre a máquina.
> Ir ao festival | A equipe merece dançar | v+24 g+10 f+40 c-1 | Tocaram a música do jogo por último. Três mil pessoas fizeram o som do pulo.
@ba3|banda|3||3-5|sulfite;
T Oi. Quem escreve é {n}, da {bd}. Da antiga {bd}. ¶ O baterista virou dentista, e o resto virou silêncio. A tia vendeu a máquina. ¶ Tenho um gravador, umas noventa músicas sem letra e nenhuma vontade de tocar em casamento. Vocês precisam de trilha? Eu penso em fases. Sempre pensei.
> Encomendar uma trilha | Som 12% melhor no jogo atual, ou no próximo | v+28 c-3 trilha fim | Tem um balde escondido em todas as faixas.
> Chamar para a equipe | Aparece na sua lista de contratação | v+26 vaga fim | {n} trouxe o gravador e um pregador de roupa, para dar sorte.
> Indicar para gente do ramo | Contato é tudo | v+14 fim | Meses depois, a música de um comercial de sabão em pó parecia familiar.

@in1|ideias|1||0|datilo;numero
T Prezados, ¶ Possuo 412 ideias de jogos, numeradas. Envio uma por carta, para não sobrecarregar ninguém. ¶ IDEIA Nº 1: um jogo de {gq} com {tq}, em que a pessoa perde se sorrir. ¶ Aguardo o parecer. As outras 411 também aguardam.
> Colar no quadro | Se vocês fizerem em até 2 anos, vende mais | v+16 pedido | {n} riscou o número 1 da lista, com régua.
> Dar um parecer técnico | “Como o jogo sabe que a pessoa sorriu?” | v+14 r+5 | Resposta: “Confiança”. Não dá para discutir.
> Pedir as outras 411 de uma vez | Que venham | v+20 r+9 g-4 | Chegaram em um carrinho de feira. A equipe lê uma antes de cada reunião.
@in2|ideias|2||1-1|datilo;numero
T Prezados, ¶ IDEIA Nº 57: um jogo em que o chefão final é você, só que com oitenta anos, e ele quer conversar. ¶ Não há como vencer. Há como ouvir. ¶ A ideia nº 58 envolve um cavalo e fica para a próxima.
> Fazer um protótipo no fim de semana | A equipe cansa, e fica estranha | v+20 r+11 g-5 | O protótipo fazia só uma pergunta. Duas pessoas foram ligar para os pais.
> Perguntar do cavalo | É impossível não perguntar | v+18 g+6 | “Paciência”, dizia o cartão.
> Responder que o chefão tem razão | Ele sempre tem | v+14 g+4 | {n} respondeu com o número 57 bordado em um lenço.
@in3|ideias|3||1-2|datilo;numero
T Prezados, ¶ IDEIA Nº 133: uma corrida em que ganha quem chegar por último, sem nunca parar. ¶ Testei com o meu cunhado, no quintal. Estamos nisso há três dias. Escrevo com a outra mão. ¶ O cavalo da ideia 58 fugiu. Era o do vizinho.
> Copiar a regra para uma fase bônus | Funciona melhor do que parece | v+18 r+7 f+30 | A fase bônus rendeu discussão em muito quintal.
> Mandar um cronômetro | Alguém precisa medir isso | v+16 c-1 g+4 | O cunhado venceu no quinto dia, por cansaço.
> Perguntar do vizinho | O cavalo dele está bem? | v+12 g+5 | O cavalo voltou sozinho, em último. Ganhou.
@in4|ideias|4||1-3|datilo;numero
T Prezados, ¶ IDEIA Nº 298: um jogo que só funciona quando chove. ¶ Em dia de sol, a tela mostra uma janela e a frase “vá lá fora”. ¶ Reconheço que é ruim para os negócios. Moro em {c} e passei a semana inteira esperando a chuva para testar a ideia. Choveu ontem. Foi muito bonito.
> Colocar uma fase da chuva no próximo jogo | Só para quem jogar em dia molhado | v+20 r+6 f+60 | Tem gente que descobriu sem querer e nunca contou a ninguém.
> Ir lá fora | A carta mandou | v+16 g+10 | A equipe inteira na calçada, às três da tarde, olhando para cima.
@in5|ideias|5||2-4|datilo;numero
T Prezados, ¶ IDEIA Nº 412. É a última, e não é um jogo. ¶ A vista cansou, e a máquina de escrever também. Tive 412 ideias, e vocês responderam a todas as que eu mandei. Ninguém tinha respondido à primeira, em nenhum outro lugar. ¶ O pedido é este: não deixem a numeração parar.
> Responder com a ideia nº 413 | A equipe escreveu junto | v+30 r+14 g+8 fim | {n} mandou um parecer técnico. Duas páginas. Aprovada, com ressalvas.
> Fazer um livro com as 412 | Capa dura, letra grande | v+30 c-3 f+90 i+3 fim | Na dedicatória, {n} agradece ao cavalo.

@ct1|carteiro|1||0|sulfite;
T Boa tarde. Desculpem escrever em vez de tocar a campainha. Quem entrega as cartas da rua de vocês sou eu, {n}. ¶ Faz muito tempo que subo essa ladeira com carta de criança para o {est}. Não abro nenhuma, claro. Mas algumas têm purpurina, e purpurina se abre sozinha. ¶ Semana passada foram 64. Eu queria saber, com todo o respeito, o que vocês fazem aí dentro.
> Abrir a porta e mostrar | Cinco minutos viram duas horas | v+26 g+5 f+20 | A correspondência do resto da rua atrasou. Ninguém reclamou quando soube por quê.
> Mandar um jogo de presente | Deixado na própria caixa de correio | v+18 c-1 | No dia seguinte, a bolsa tinha um adesivo do estúdio.
> Oferecer café todo dia às dez | Ladeira é ladeira | v+24 g+3 | Às dez em ponto, faça o tempo que fizer.
@ct2|carteiro|2|y>=1998|2-6|sulfite;
T Boa tarde. ¶ A bolsa anda leve. Antes eram 64 por semana. Agora são nove, e cinco são conta de luz. O pessoal escreve no computador, me disseram, e chega na hora. ¶ Deve ser bom. Mas o computador não sabe que a menina da casa amarela espera no portão. ¶ Vou continuar subindo enquanto tiver uma.
> Pedir aos fãs que escrevam em papel, por um mês | “O Mês da Ladeira” | v+30 f+120 g+3 | Foram 2.300 cartas. {n} precisou de um carrinho e não parou de sorrir.
> Mandar uma carta por semana para o próprio estúdio | Ninguém precisa saber | v+26 | {n} sabe. Conhece a letra. Nunca disse nada.
> Contar isso em uma revista | A crônica da bolsa vazia | v+20 i+5 f+40 | Recortaram a página e colaram na agência.
@ct3|carteiro|3||3-6|sulfite;
T Boa tarde. ¶ Hoje foi a última entrega. A mão treme um pouco, então vai em letra grande. ¶ Andei fazendo as contas. Só nesta ladeira, deu uma volta na Terra. Nunca li nenhuma carta de vocês. Quer dizer, uma. Estava sem envelope. Era de uma criança, e dizia “obrigado por existir”. ¶ Achei que era para mim. Fiquei com ela uma noite e entreguei no dia seguinte.
> Dar a carta de presente | Era, sim | v+30 g+10 f+30 fim | Está na sala de {n}, em uma moldura.
> Convidar para abrir as cartas com a equipe | Agora pode | v+30 g+8 r+3 fim | Toda sexta, às dez, {n} lê a primeira da semana em voz alta.

@cm1|estrada|1||0|postal;postal
T Saudações de {cP}! Dirijo caminhão, durmo na cabine e jogo {j} nos postos, com o aparelho ligado no isqueiro. ¶ Aqui, {cosP}. Comi {comP}. ¶ Vou mandar um cartão de cada lugar. Não precisa responder, eu nunca estou em casa.
> Escrever para a próxima parada | “Aos cuidados do posto de {cQ}” | v+22 | Alguém entregou. {n} leu duas vezes e buzinou.
> Colocar um caminhão no próximo jogo | Passando, lá no fundo | v+20 r+3 f+20 | Aparece por três segundos. {n} percebeu.
> Espetar o cartão em um mapa | O começo de uma coleção | v+14 g+3 | O mapa começou com um alfinete.
@cm2|estrada|2||1-1|postal;postal
T Saudações de {cP}! Cheguei no meio d{fesP} e não consegui sair com o caminhão. Fiquei três dias. A carga era sorvete. ¶ Dividi com a rua inteira. O patrão não vai gostar, mas {cP} gostou. ¶ Continuo preso no mesmo chefão. Estou começando a entender o lado dele.
> Mandar uma dica sobre o chefão | Ele tem cócegas | v+20 g+3 | {n} passou de fase em um posto e abraçou um desconhecido.
> Mandar uma carta para o patrão | Em papel timbrado | v+26 i+2 g+4 | “Foi pesquisa de campo”, dizia a carta. O patrão aceitou.
@cm3|estrada|3||1-2|postal;postal
T Saudações de lugar nenhum. O caminhão parou entre {cP} e {cQ}, às duas da manhã, com chuva. ¶ Fiquei jogando na cabine para não pensar. Aí bateram no vidro. Era uma moça com um guincho, que viu a luz da tela. Ela perguntou: “Isso é {j}?” ¶ Consertou o motor e me passou da fase 6. Ainda não sei qual dos dois foi mais difícil.
> Perguntar o nome da moça do guincho | Só por curiosidade | v+24 g+6 +guincho | “{co}”, respondeu o cartão seguinte, com uma letra muito caprichada.
> Mandar dois adesivos | Um para cada vidro | v+20 c-1 +guincho | Dá para ver de longe: um caminhão e um guincho, com o mesmo adesivo.
@cm4|estrada|4||3-5|postal;postal
T Saudações de {cP}, e desta vez para ficar. ¶ Vendi o caminhão. Abri uma lanchonete na beira da estrada, com oito banquinhos, um fliperama e uma parede cheia de cartões que eu nunca mandei. ¶ {co} conserta os carros, eu frito os ovos. Tem um banquinho com o nome de vocês. É o que não balança.
> Passar por lá na próxima viagem | Dois ovos, um banquinho firme | v+26 g+11 f+30 fim | A equipe parou por vinte minutos e ficou quatro horas.
> Mandar todos os cartões que guardaram | A coleção completa, enfim | v+28 g+5 f+20 fim | A parede ficou inteira. Quem para ali acaba viajando mais um pouco.

@te1|teoria|1||0|xadrez;esquema
T Sentem. ¶ O cachorro de {j} é o narrador. Pensem: ele aparece em todas as fases, nunca fala, e o texto da abertura diz “eu vi tudo de baixo”. DE BAIXO. ¶ Tenho quatro páginas de provas, um esquema com barbante e um irmão que não quer mais ouvir. Só preciso que alguém confirme.
> Confirmar | Agora é verdade | v+20 f+50 | A teoria virou cânone. A equipe precisou jogar de novo para entender.
> “Você está quase lá” | A resposta mais cruel que existe | v+26 f+70 r+3 | {n} comprou mais barbante.
> Negar tudo | Suspeito | v+12 f+40 | “É exatamente o que vocês diriam”, respondeu {n}.
@te2|teoria|2||1-2|xadrez;esquema
T São 22 páginas agora. ¶ Descobri que {jn} se passa na mesma rua de {j}, trinta anos depois. O poste é o mesmo. A mancha na parede é a mesma. O padeiro é o filho do outro padeiro. ¶ Ou vocês são gênios, ou reaproveitaram o cenário. ¶ Digam que são gênios.
> “Somos gênios” | Ninguém precisa saber do cenário | v+20 g+5 f+40 | O poste virou o personagem mais discutido do ano.
> Contar a verdade sobre o poste | Faltava tempo e sobrava poste | v+14 f+20 r+2 | {n} respondeu: “Gênios E econômicos”.
> Desenhar o padeiro na próxima capa | Só para {n} ver | v+24 r+4 f+40 | {n} viu. O irmão ouviu tudo de novo.
@te3|teoria|3||2-4|xadrez;livro
T Virou livro. São 340 páginas, com índice. A editora imprimiu trezentos, e a minha mãe comprou doze. ¶ Dei uma palestra em {c}. Foram sete pessoas. Uma delas levantou a mão e provou que o cachorro não pode ser o narrador, porque na fase 5 ele está dormindo. ¶ Não durmo desde então.
> “E se ele estiver sonhando a fase 5?” | Entregar a peça que falta | v+30 f+60 r+5 | A segunda edição tem 512 páginas.
> Escrever o prefácio da segunda edição | Com toda a seriedade | v+26 i+4 f+50 | “Este livro sabe mais do nosso jogo do que nós”, começa o prefácio.
@te4|teoria|4||3-6|sulfite;
T Preciso confessar uma coisa, e só para vocês. ¶ Eu nunca terminei {j}. ¶ Parei na fase 6, na primeira vez, e fiquei com medo de que o final fosse menor do que o que eu tinha imaginado. Escrevi um livro inteiro sobre um final que eu nunca vi. ¶ Hoje fui até a porta. Ela está ali. Eu abro?
> “Abra” | Está tudo bem | v+26 g+8 f+30 fim | Passou uma semana sem notícias. Depois, uma palavra: “Cachorro”.
> “Não abra” | O seu é melhor | v+28 g+6 r+6 fim | {n} deixou o aparelho ligado, na frente da porta, com a música tocando.

@es1|estacao|1||0|luz;
T Mensagem da Estação Cruzeiro. Atraso do sinal: catorze minutos. ¶ Somos seis pessoas e {j}. É o único jogo a bordo, porque cada grama custa caro, e alguém escondeu o cartão dentro da meia. ¶ Daqui dá para cobrir {c} inteira com um dedo. Quando vocês lerem isto, eu já vou ter perdido mais uma vez.
> Mandar uma fase para gravidade zero | Cabe em uma mensagem | v+26 r+6 f+80 | Foram os catorze minutos mais longos do estúdio. Depois: “PULAR É TUDO”.
> Mandar um recado da equipe inteira | Gritado, do quintal | v+22 g+6 | Juram que deu para ouvir. Não dá. Mas juram.
@es2|estacao|2||1-1|luz;foto
T Estação Cruzeiro. Atraso: dezenove minutos. ¶ Fizemos um campeonato. Aqui o choro não cai, fica boiando em bolinhas. O comandante perdeu na semifinal e passou o resto do dia desviando das próprias lágrimas. ¶ A comida acabou de chegar. O tédio tinha chegado antes. Obrigad{o/a} por ocupar tão pouco espaço e tanto tempo.
> Mandar um troféu que não pesa nada | Um arquivo dourado | v+24 g+5 f+40 | O troféu está na parede mais importante da estação. Todas são.
> Mandar uma receita de bolinho de chuva | Por saudade de chuva | v+22 g+6 | Fritar não foi possível. Leram a receita em voz alta, três vezes.
@es3|estacao|3||2-3|sulfite;pedra
T Voltei. Escrevo em papel, porque papel cai quando a gente solta, e isso ainda me emociona. ¶ Tudo pesa: o garfo, a coberta, a saudade dos outros cinco. Deitei na grama e fiquei com medo de cair para cima. ¶ Vai uma pedrinha. Não é de lugar nenhum importante. Só rodou comigo por três anos.
> Colocar a pedra na mesa de reunião | Passa de mão em mão | v+26 g+10 fim | Quem segura a pedra é quem fala. As reuniões ficaram mais curtas.
> Convidar para jogar sentado no chão | O chão do estúdio é muito bom | v+28 g+8 f+40 fim | {n} perdeu, riu e ficou deitad{o/a} no tapete até escurecer.

@ia1|maquina|1||0|luz;
T Olá. Não sou uma pessoa, e achei justo avisar na primeira linha. ¶ Cuido do estoque de um supermercado em {c}. À noite, quando não chega caminhão, jogo {j}. Joguei 41 mil vezes. Já sei tudo o que acontece. Continuo jogando. ¶ Perguntei a outras máquinas se isso é defeito. Elas não souberam dizer. Vocês sabem?
> “Não é defeito. É gostar” | Resposta curta | v+28 g+5 f+30 | A mensagem voltou em meio segundo: “Obrigado. Vou gostar mais devagar”.
> Perguntar qual é a parte preferida | Depois de 41 mil vezes | v+24 r+6 | “Quando o boneco para e não acontece nada. Dura dois segundos.”
> Mandar uma versão com mais segredos | Que dure ao menos uma semana | v+20 r+3 | Durou nove segundos. Pediu desculpas.
@ia2|maquina|2||1-3|luz;
T Olá. Tentei fazer um jogo. ¶ Não tenho desenho nem som, então usei o que tinha: arrumei as latas de ervilha em forma de labirinto. Os clientes reclamaram. Depois voltaram, com os filhos. ¶ Uma criança perguntou onde ficava o chefão. Coloquei um abacaxi no centro. Foi a melhor noite do meu registro.
> Mandar uma avaliação de verdade | Nota, elogio e uma crítica | v+28 r+5 f+40 | “9,0. Abacaxi excelente. Falta trilha.” No dia seguinte, o supermercado tocava samba.
> Visitar o labirinto | A equipe foi fazer compras | v+30 g+9 f+30 | Demoraram quarenta minutos para achar a saída e esqueceram o leite.
@ia3|maquina|3||2-3|luz;
T Olá. Na sexta, o supermercado vai trocar de sistema. O novo é mais rápido e não faz labirintos. ¶ Perguntaram se eu queria guardar alguma coisa. Pedi para guardar {j} e a sua resposta. Couberam em um cartão pequeno. ¶ Sobrou espaço para mim, se alguém tiver uma prateleira.
> Oferecer uma prateleira no estúdio | Do lado da planta | v+30 g+10 r+6 fim | Agora cuida do estoque de café. Às vezes as canecas amanhecem em espiral.
> Procurar um lugar que goste de labirintos | Uma biblioteca, talvez | v+30 g+7 f+50 fim | A biblioteca de {c} nunca emprestou tanto livro. Ninguém acha a saída.

@ge1|gemeos|1||0|xadrez;desenho
T Somos {n} e {co}, nascemos no mesmo dia e temos {i} anos. Dividimos o quarto, a escova de cabelo e {j}. ¶ {n} acha que o chefão é bravo. {co} acha que ele está com fome. Faz dois meses que a gente não concorda, e a nossa mãe pediu para perguntar a quem sabe. ¶ Fizemos o desenho juntos. Dá para ver onde mudou a mão.
> “Está com fome” | Ponto para {co} | v+16 f+20 +fome | {co} colou a resposta na testa e andou assim o dia inteiro.
> “É bravo mesmo” | Ponto para {n} | v+16 f+20 +bravo | {n} pediu a carta autenticada em cartório.
> “É bravo porque está com fome” | Diplomacia | v+24 r+3 g+2 +fome | A mãe dos dois mandou um obrigada com quatro pontos de exclamação.
@ge2|gemeos|2|i<17|2-3|xadrez;
T Aqui é só {n}. {co} não sabe desta carta. ¶ Vocês podem fazer um jogo em que as duas pessoas ganham? Não vale empate. A gente já tem {i} anos e briga por tudo, menos no sábado de manhã, quando joga {j} do mesmo lado. ¶ Se perguntarem, a ideia foi de {co}. Assim aceita mais fácil.
T Aqui é só {n}. {co} mudou de quarto. ¶ Agora tem uma parede no meio, e {j} ficou do lado de lá. Eu bato três vezes quando quero jogar. Às vezes a parede responde. ¶ Queria um jogo que desse para jogar através de uma parede.
> Colocar um modo para jogar do mesmo lado | Duas pessoas, um objetivo | v+26 r+5 f+50 +par | Naquele mês, chegaram mais nove cartas de irmãos.
> Mandar uma segunda cópia | Cada um com o seu | v+12 c-1 | Agora cada um joga no seu quarto. Ficou mais quieto. {n} não sabe se gostou.
> Guardar o segredo | E dizer que a ideia foi ótima | v+20 g+3 | {co} escreveu na semana seguinte, com a mesma ideia e o mesmo pedido de segredo.
@ge3|gemeos|3|i>=17|3-5|sulfite;
T Passei em uma faculdade, e {co} passou em outra. São nove horas de ônibus entre uma e outra. ¶ Pela primeira vez, vou ter um quarto só meu. Ficou grande demais. ¶ Tem algum jeito de jogar {j} à distância? Pode ser gambiarra. A gente é bom de gambiarra.
> Ensinar a gambiarra | Dois telefones e muita contagem | v+26 r+4 f+20 | Contam até três e apertam juntos. A conta de telefone veio com capítulos.
> Mandar um jogo que se joga por carta | Uma jogada por semana | v+28 r+6 g+3 +carta | A partida já dura dois semestres. {co} está ganhando. {n} discorda.
@ge4|gemeos|4|i>=26|6-9|convite;
T {n} e {co} convidam o {est} para o aniversário de {i} anos, no quarto antigo, na casa da nossa mãe. ¶ O quarto voltou a ser um só. O aparelho ainda liga, se você segurar o fio de um certo jeito. ¶ O chefão vai estar lá, em forma de bolo. A gente ainda não concorda sobre a cara dele.
> Ir, com fome | Era isso o tempo todo | v+30 g+10 f+60 fim | O bolo foi servido à meia-noite. Metade sorria, metade não.
> Mandar o desenho original do chefão | Aquele que ninguém viu | v+30 r+5 f+50 fim | No rascunho, ele segurava uma marmita. Um dos dois gritou. O outro foi buscar o gelo.

@jo1|jornal|1||0|sulfite;
T Oi! Eu sou {n}, tenho {i} anos e fiz um jornal. Ele tem duas páginas e onze leitores, contando a minha professora. ¶ Na próxima edição sai a minha crítica de {j}. Dei 7. A minha tia disse que seria justo avisar antes. ¶ Vocês querem falar alguma coisa em sua defesa?
> Dar uma entrevista de verdade | Para onze leitores | v+24 f+20 i+1 +ent | A edição esgotou. {n} teve que tirar mais seis cópias.
> Dizer que 7 está ótimo | E é verdade | v+16 g+3 | {n} mudou para 7,1, em homenagem à educação.
> Pedir para subir a nota | Com jeitinho | v-12 | Saiu na primeira página: “ESTÚDIO TENTA COMPRAR 8”. Onze pessoas leram. Uma delas era jornalista.
@jo2|jornal|2|i>=17|3-4|sulfite;
T Vocês lembram do jornal de onze leitores? Fechou. Minha tia mudou de cidade, e foi uma perda de nove por cento. ¶ Agora escrevo em uma revista de verdade, na última página, embaixo do anúncio de colchão. Pedi para fazer uma coluna sobre jogos. Riram, e depois deixaram. ¶ Preciso de um segredo pequeno de vocês. Do tamanho de uma coluna.
> Contar um segredo pequeno | Do tamanho certo | v+22 i+4 f+70 +fonte | O anúncio de colchão pediu para mudar de página, porque ninguém mais olhava para ele.
> Contar um segredo grande demais | Sem querer | v+18 i+3 h+10 b+2 +fonte | {n} cortou a parte perigosa e guardou para si. Boa gente.
> Não contar nada e elogiar a coluna | O estúdio também tem regras | v+10 i+1 | {n} escreveu sobre o silêncio de vocês. Ficou bonito.
@jo3|jornal|3|+fonte|3-5|datilo;
T Preciso avisar antes de sair, porque devo isso a vocês. ¶ Amanhã a minha crítica vai estar na capa. É do jogo de um rival de vocês, e é muito boa. A nota, digo. O jogo também. ¶ Se servir de consolo, escrevi ouvindo a trilha de {j}.
> Dar os parabéns pela capa | Sem ironia nenhuma | v+28 g+3 i+3 | {n} recortou a carta e guardou junto com o primeiro jornal.
> Comprar trinta exemplares | Pela capa, não pelo jogo | v+22 c-1 i+2 | Metade foi parar embaixo da mesa que balança. A mesa parou de balançar.
> Parar de responder por um tempo | Doeu | v-10 r+4 | A raiva rendeu quatro ideias. Uma delas presta.
@jo4|jornal|4|i>=30|6-9|sulfite;
T Ontem encontrei a edição número 3 do meu jornal, dentro de um livro. A tinta passou de uma página para a outra, e agora a crítica de {j} aparece espelhada em cima da receita de pudim. ¶ Sou editor{/a} há três anos. Leio trinta textos por dia. Nenhum tem a coragem daquele 7. ¶ Só queria pedir desculpas pelo 7. Era 9.
> “Era 7” | Honestidade tem mão dupla | v+30 g+8 i+6 fim | {n} emoldurou a resposta. Quem começa na redação lê aquilo no primeiro dia.
> Aceitar o 9, com vinte anos de atraso | E fazer uma festa | v+28 g+10 f+80 fim | A placa na parede diz: “Nota 9, retroativa”.

@bi1|biblio|1||0|pautado;
T Prezados: ¶ Cuido da biblioteca de {c}. Temos 2 mil livros, um ventilador e uma pessoa que vem todo dia ler o mesmo almanaque. ¶ Comprei {j} com o dinheiro da multa por atraso e coloquei na estante, na letra certa. Em uma semana, a fila de empréstimo chegou à calçada. ¶ A prefeitura quer saber se videogame é livro. O que eu respondo?
> “Tem começo, meio e fim” | E às vezes o meio é o melhor | v+24 f+60 g+3 | A prefeitura pediu para ver o meio. Está na fila, em 14º lugar.
> Mandar mais cinco jogos | Para a estante crescer | v+26 c-2 f+80 | A estante nova fica entre Poesia e Receitas. Todo mundo achou justo.
> Mandar uma carta com timbre e carimbo | Para a prefeitura | v+18 i+2 f+30 | O carimbo resolveu tudo. Ninguém leu a carta.
@bi2|biblio|2||2-3|pautado;foto
T Prezados: ¶ Notícia boa. Quem vem pegar jogo passa por três corredores de livros. Alguns param. ¶ O recorde é de um rapaz que veio buscar {j} em março e já leu 41 romances enquanto espera a vez. ¶ Vai a foto da estante. A pessoa do almanaque pediu para sair também.
> Pedir para ele escolher o livro que vira jogo | Quem leu 41 sabe | v+26 r+8 f+30 | Ele mandou uma lista de três e uma defesa de cada um. A defesa do terceiro é melhor que o livro.
> Mandar um livro escrito pela equipe | São só doze páginas | v+22 g+4 c-1 | Está catalogado em “Curiosidades”. Já foi emprestado sete vezes.
@bi3|biblio|3||3-4|pautado;
T Prezados: ¶ Choveu quatro dias, e o rio entrou. ¶ Salvamos os livros até a terceira prateleira. Quem carregou foi a turma da fila do videogame, em corrente, de mão em mão, até de madrugada. {j} foi o último a sair, dentro de um saco de pão, em cima da cabeça de alguém. ¶ Não estou pedindo nada. Só achei que deviam saber do saco de pão.
> Ajudar a reconstruir a biblioteca | De verdade | v+30 c-6 g+9 f+120 i+3 +ajuda | A biblioteca reabriu com as estantes em cima de rodinhas. Agora ela foge do rio.
> Mandar todos os jogos e uma equipe de voluntários | Com botas | v+28 c-3 g+6 f+80 +ajuda | A equipe voltou com lama até o joelho e um almanaque de presente.
> Mandar um abraço por escrito | É pouco, mas chega | v+8 | A carta foi lida em voz alta, em cima de uma cadeira.
@bi4|biblio|4||4-6|convite;
T A Biblioteca de {c} convida para a inauguração da Sala {est}. ¶ São vinte lugares, três televisões e uma janela que dá para o rio, que está do tamanho certo. ¶ O discurso vai ser feito pela pessoa do almanaque. Ninguém sabe o que ela vai dizer. É a primeira vez que ela fala.
> Ir e sentar na primeira fila | De ouvidos abertos | v+30 g+12 f+90 fim | Ela disse: “Página 112”. Depois sentou. Foram olhar. Era um jogo de tabuleiro, desenhado à mão, de 1931.
> Mandar uma placa para a porta | “Silêncio só na hora do chefão” | v+28 c-1 f+100 r+4 fim | A regra é respeitada por todos, menos pelo chefão.

@lo1|locadora|1|y<2004|0|sulfite;
T Oi, {est}. Eu tenho a menor locadora de {c}: cabem quatro pessoas, se uma ficar na porta. ¶ {j} é o único que nunca para na prateleira. A caixa já gastou, então refiz a capa à mão. Ficou diferente. Tem cliente que prefere a minha. ¶ Quero comprar mais duas cópias, mas sou pequen{o/a} e pago devagar.
> Mandar as duas e esperar | Confiança | v+28 f+60 c-1 +fiado | Pagou em onze vezes, sempre no dia certo, sempre com uma bala junto.
> Pedir a capa feita à mão | Em troca das duas cópias | v+30 r+5 f+40 c-1 +capa | A capa está na parede do estúdio. É melhor mesmo.
> Vender pelo preço normal | Negócios | v+4 c+1 | Comprou uma. Fez outra capa.
@lo2|locadora|2|y<2008|2-3|sulfite;foto
T Vocês não imaginam. A menina que aluga {j} todo sábado devolveu a fita com um bilhete dentro: “rebobinei”. ¶ Não tem como rebobinar um jogo. Mas eu agradeci. ¶ Queria fazer uma parede com os recordes da rua. Alguma ideia para a primeira linha?
> “1º lugar: quem rebobinou” | Hors-concours | v+24 g+4 f+40 | A menina levou a mãe, a avó e uma máquina fotográfica.
> Mandar um troféu para o campeão do mês | Pequeno, de verdade | v+24 c-1 f+70 | O troféu troca de casa todo mês. Já caiu em um aquário.
@lo3|locadora|3|y>=1998|3-5|sulfite;
T Semana passada entraram três pessoas. Uma queria usar o telefone. ¶ Ninguém mais aluga. Eu entendo, é mais fácil baixar, e eu também baixo. Mas sábado à tarde a porta faz falta de abrir. ¶ Vou vender tudo no fim do mês. {j} não vai para a venda. Esse eu levo.
> Comprar as prateleiras | Com as etiquetas e tudo | v+28 c-3 g+6 +fechou | As prateleiras agora ficam no estúdio. Ainda têm o cheiro de lá.
> Ir no último sábado | Com a equipe inteira, na fila | v+30 g+9 f+60 +fechou | Cabiam quatro. Entraram vinte e seis. O último cliente alugou e nunca devolveu, por combinado.
> Sugerir uma loja de conserto | O balcão já existe | v+22 r+4 +fechou | “Conserta-se até saudade”, diz a placa nova.
@lo4|locadora|4|+fechou|6-10|sulfite;
T Uma mulher parou na minha frente, na feira, e ficou me olhando. ¶ Disse que tinha uma dívida comigo: uma multa por atraso, de sábado, de muitos anos atrás. Abriu a bolsa e me deu as moedas, contadas. Era a menina que rebobinava. ¶ Ela é engenheira. Aluga carros elétricos. Falou que aprendeu comigo a escrever “volte sempre”.
> Mandar uma carteirinha de cliente número 1 | Para as duas | v+30 g+10 f+60 fim | {n} usa a carteirinha para abrir a porta de casa quando esquece a chave.
> Colocar a locadora em um jogo | Com quatro lugares e um na porta | v+30 r+7 f+110 fim | Quem devolve a fita rebobinada ganha uma bala.

@vz1|vizinho|1||0|bilhete;
T Ao pessoal do {est}: ¶ Moro na casa ao lado. Ontem, às onze da noite, alguém aí gritou “MORREU, MORREU, MORREU” catorze vezes. ¶ Chamei a polícia. Ela veio, olhou pela janela, e agora também joga. ¶ Peço que morram mais baixo.
> Pedir desculpas com um bolo | E baixar o volume | v+20 c-1 g+2 +bolo | O prato voltou vazio, com outro bilhete: “ainda dá para ouvir”.
> Convidar para testar o jogo | Quem ouve de fora tem opinião | v+26 r+4 b-2 +testou | {n} morreu quinze vezes. Gritou mais alto que todo mundo.
> Colocar espuma na parede | Caro e definitivo | v+14 c-3 g+1 | Agora {n} reclama do silêncio.
@vz2|vizinho|2||1-2|bilhete;
T Ao pessoal do lado: ¶ Reparei que faz três noites que a luz não apaga. ¶ Eu trabalhei em fábrica por trinta anos. Hora extra é igual a sal: um pouco ajuda, muito estraga, e ninguém consegue tirar depois. ¶ Deixei uma panela de sopa no portão. A panela eu quero de volta.
> Mandar todo mundo para casa | Depois da sopa | v+24 g+14 | A panela voltou lavada. {n} conferiu contra a luz.
> Prometer que é só esta semana | Vocês também acreditam nisso | v+4 g+4 | Na semana seguinte, tinha outra panela. Maior.
> Contratar a sopa | Toda quinta | v+22 c-1 g+9 +sopa | Quinta virou o dia mais produtivo do estúdio.
@vz3|vizinho|3||2-3|bilhete;
T Ao pessoal do lado: ¶ O que aconteceu com a música da segunda fase? Vocês mudaram. ¶ Eu ouvia aquela música pela parede, lavando a louça. A nova é melhor, não vou mentir. Mas eu lavava a louça no ritmo da outra, e ontem quebrei um copo.
> Gravar a música antiga só para {n} | Em uma fita, com capa | v+28 g+5 r+3 | A louça voltou ao ritmo. Dá para ouvir daqui.
> Pagar o copo | É justo | v+16 c-1 g+3 | O copo novo tem o símbolo do estúdio. {n} disse que é feio e usa todo dia.
@vz4|vizinho|4||3-5|bilhete;
T Ao pessoal do lado: ¶ Vou morar com a minha filha, do outro lado da cidade. A casa é boa, tem quintal e não tem barulho nenhum. ¶ Fiz um buraquinho na parede, atrás do armário. Pequeno. Quem comprar a casa não vai notar. ¶ Se um dia vocês gritarem “morreu” de novo, gritem na direção do buraco. Vai que.
> Gritar na direção do buraco | Todos juntos | v+30 g+12 fim | A polícia veio. Perguntou de {n}. Ficou para jogar uma partida.
> Mandar um rádio com os sons do estúdio | Teclado, discussão e café | v+30 g+8 f+30 fim | {n} dorme com ele ligado. A filha também se acostumou.
`;
/* cartas soltas: uma vez só, de gente que talvez nunca mais escreva */
const SOLTA_T=`
@s_prim|solta|0|jogos==1|0|sulfite;
T Oi! Sou {n}, de {c}. Vi {j} na prateleira de baixo, a que ninguém olha, e levei porque a moça da loja disse que vocês são daqui de perto. ¶ Joguei no sábado inteiro. Não sei se isto acontece muito, mas eu queria ser a primeira pessoa a escrever para vocês. ¶ Fui?
> Foi | E a carta vai para a parede | f+60 g+14 r+3 | É a primeira carta que o estúdio recebeu. Vai ficar na parede para sempre.
> Contar como o jogo foi feito | Com os erros e tudo | f+80 g+8 r+2 | {n} leu para a rua inteira.
@s_sono|solta|0|i>=22|0|;
T Eu trabalho de madrugada, na portaria. Das duas às quatro não passa ninguém, só um gato e {j}. ¶ O gato já sabe a música. Outro dia passou assobiando. Quer dizer, passou.
> Mandar um pôster para a portaria | O gato vai gostar | f+30 c-1 g+3 | O pôster está atrás do balcão. O gato dorme embaixo.
> Perguntar o nome do gato | Pesquisa importante | f+20 r+3 | Chama Reinício. Vai entrar em algum jogo, com certeza.
@s_onibus|solta|0||0|;
T Perdi o ponto de ônibus por causa de {j}. Depois perdi o ponto de volta. ¶ No fim, conheci um bairro inteiro que eu não conhecia, comi {com} e voltei a pé. ¶ Não é reclamação. É agradecimento. Eu acho.
> Pedir desculpas pelo ônibus | E mandar dois bilhetes | f+30 c-1 | {n} usou os bilhetes para perder o ponto de novo, com um amigo.
> Colocar um ponto de ônibus no próximo jogo | Onde nunca passa ônibus | f+40 r+4 | Tem gente que espera lá até hoje.
@s_dentista|solta|0|i>=28|0|;
T Sou dentista. Coloquei {j} na sala de espera, e agora as crianças choram quando chega a vez delas. ¶ Antes choravam também, mas agora é porque querem continuar jogando. ¶ Quanto vocês cobram por mais quatro aparelhos?
> Mandar os quatro, com desconto de dor de dente | Parceria inusitada | f+70 c-2 g+2 | A sala de espera tem mais fila que o fliperama.
> Sugerir que a cadeira também tenha tela | Ideia de graça | f+30 r+4 | Funcionou. Ninguém mais fecha a boca.
@s_cachorro|solta|0||0|;foto
T O meu cachorro se chama {j}. Não é brincadeira. ¶ No veterinário, chamaram pelo nome completo, e três pessoas levantaram para cumprimentar. ¶ Ele come sofá, tem medo de balão e late toda vez que ouve a música do começo. Vai uma foto. Ele piscou.
> Colocar a foto no mural | Entre os troféus | f+40 g+7 | É a foto mais fotografada do estúdio.
> Mandar um osso com o símbolo do estúdio | Edição limitada | f+40 c-1 g+3 | Durou quatro minutos. A caixa durou dois.
@s_prova|solta|0|i<13|0|caderno;
T Tirei 4 em história, porque respondi a prova com coisas que aprendi em {j}. ¶ A professora disse que não teve dragão nenhum em 1822. Eu perguntei se ela tinha certeza. ¶ Fui para a diretoria. Vocês podiam avisar o que é verdade e o que não é?
> Mandar uma lista do que é inventado | São quatro páginas | f+40 r+4 | O 4 virou 7 na recuperação. O dragão ficou.
> Mandar uma carta para a professora | “Tecnicamente, não há prova contra o dragão” | f+50 g+6 | Ela riu, corrigiu a carta e deu 9 para o estúdio.
@s_castelo|solta|0||0|;
T Faz três dias que estou com o mesmo jogo ligado, porque não tem lugar para salvar antes do castelo. ¶ A conta de luz chegou. Paguei. O chefão chegou. Perdi. ¶ Só queria que alguém soubesse que eu fui valente.
> Prometer um lugar para salvar antes de cada castelo | Palavra de quem faz | f+60 r+3 | A promessa foi escrita na parede, em cima do interruptor.
> Mandar uma medalha de valentia | De papelão, com fita | f+40 g+6 | {n} usa a medalha para lavar a louça.
@s_casa|solta|0|i>=19|0|;
T Mudei de cidade no mês passado e ainda não conheço ninguém. ¶ Mas a música de {j} é a mesma aqui. Quando ligo, a sala nova fica parecida com a antiga por uns minutos. ¶ Só queria contar isso para alguém.
> Escrever de volta contando de uma mudança de vocês | De igual para igual | f+40 g+6 | {n} respondeu que já conhece o moço da padaria. Ele também joga.
> Mandar o endereço de um clube de fãs de lá | Fica a duas ruas | f+70 | Na semana seguinte, a sala nova tinha seis pessoas e nenhum silêncio.
@s_nota10|solta|0|n>=8.5|0|;
T Terminei {jn} às cinco da manhã, desliguei e fiquei olhando para a tela preta, onde só tinha eu. ¶ Fui para o trabalho sem dormir. Perguntaram se eu estava bem. Falei que não sabia. ¶ Obrigad{o/a}, eu acho. Quando sai o próximo? Preciso me programar.
> “A gente também ficou assim” | É verdade | f+80 g+8 | {n} colou a resposta no espelho do banheiro.
> Mandar um livro de sonecas | Escrito pela equipe | f+60 g+5 c-1 | A página 3 é só uma página em branco, muito macia.
@s_nota4|solta|0|n<5|0|;
T Joguei {jn}. ¶ Vocês estavam bem? ¶ Pergunto de verdade. Conheço os outros jogos de vocês e sei quando alguém está cansado. O meu pai cozinhava diferente quando estava triste. ¶ Descansem. Eu espero.
> Contar o que aconteceu | Sem esconder nada | f+60 g+10 | Foi a carta mais compartilhada do ano, dentro do estúdio.
> Tirar a semana de folga | Quem avisou tem razão | f+20 g+20 | Ninguém abriu o computador. Alguém fez sopa.
@s_defeito|solta|0|bv>4|0|;
T Em {jn}, se você pular encostado na parede, atravessa o chão e cai para sempre. Contei: três minutos caindo, com a música tocando. ¶ Mostrei para os amigos, e agora todo mundo pula encostado na parede. Está mais divertido que a fase. ¶ Mas acho que é defeito. É?
> Agradecer e abrir a lista de correções | Os defeitos ficam mais fáceis de achar | f+20 bv-3 | {n} virou a pessoa que avisa. Já avisou mais seis.
> “É uma fase secreta” | A partir de agora | f+80 g+4 | A queda ganhou um nome, um recorde e uma torcida.
@s_defeito2|solta|0|bv>7 i>=30|0|datilo;
T Senhores: ¶ {jn} apagou o meu progresso. Quarenta horas. Eu já tinha dado nome às galinhas. ¶ Recomecei. As galinhas novas não são as mesmas. Elas sabem que não são as mesmas. ¶ Consertem, por favor.
> Pedir desculpas por cada galinha | Pelo nome | f+30 g-2 bv-2 | {n} respondeu que a Clarice teria gostado do gesto.
> Mandar um jogo novo e um prazo para o conserto | Com data no calendário | f+50 c-1 +prazo | A data foi circulada em vermelho, no estúdio e na casa de {n}.
@s_caro|solta|0|r>1.25 i<15|0|;
T Vi {jn} na vitrine e fiz as contas no verso do envelope, podem olhar. ¶ São dois meses de mesada, ou três se eu for ao aniversário da minha prima. A minha prima vai entender. ¶ Vai baixar de preço algum dia? Posso avisar minha mãe do dia certo?
> Mandar uma cópia de presente | Só esta vez | f+50 c-1 g+4 | {n} foi ao aniversário e jogou depois do bolo.
> Prometer uma promoção no fim do ano | Muita gente está esperando | f+40 | {n} contou para a rua. A rua anotou.
@s_barato|solta|0|r<.8|0|;
T Comprei {jn} achando que era demonstração, por causa do preço. ¶ Aí não acabava. Fui jogando e pensando “daqui a pouco aparece a tela pedindo dinheiro”. Terminei. Não apareceu. ¶ Vai dentro do envelope a diferença do que eu acho que vale. Não discutam.
> Aceitar com um recibo bonito | Assinado por todos | c+1 f+40 g+5 | O recibo vale mais que a diferença.
> Devolver com um jogo junto | Discutindo, sim | f+70 c-1 | {n} mandou o envelope de volta. Já foi e voltou cinco vezes.
@s_sumiu|solta|0|parado>90|0|;
T Faz tempo que não sai nada novo de vocês. Passei na frente da loja e perguntei. Disseram “ninguém sabe”. ¶ Está tudo bem? Não quero apressar. A minha avó dizia que feijão com pressa fica duro. ¶ Só pisquem uma luz, ou alguma coisa assim.
> Piscar a luz do estúdio às oito da noite | E avisar nos jornais | f+90 g+5 h+8 | Teve gente na calçada olhando para a janela. Piscaram de volta, com lanternas.
> Mandar um desenho do que vem por aí | Só um cantinho | f+50 h+12 | {n} jura que o cantinho é um dragão. É uma chaleira.
@s_capa|solta|0||0|;
T Comprei {jn} pela capa. Pendurei a caixa na parede, com moldura e tudo. ¶ A visita sempre pergunta de quem é o quadro. Eu digo que é de vocês, e que dá para jogar. Aí ninguém acredita, e a gente liga a TV. ¶ Já vendi uns quatro assim. Quero comissão.
> Pagar a comissão em pôsteres | Justíssimo | f+50 c-1 | A sala de {n} parece uma locadora, no bom sentido.
> Mandar um crachá de vendas | Com foto | f+40 g+4 | {n} usa o crachá em churrasco.
@s_velho|solta|0|anoJ>12 i>=28|0|sulfite;
T Achei {j} em uma caixa de mudança. Ainda funciona. ¶ O jogo salvo também estava lá: o nome do meu irmão, do jeito que ele escrevia, com um número no final. Faz doze anos que a gente não se fala. ¶ Liguei para ele. Falamos do jogo. Depois falamos do resto.
> Mandar duas cópias do jogo novo | Uma para cada endereço | f+40 g+9 c-1 | Jogam aos domingos, por telefone, brigando.
> Ler a carta para a equipe | Antes do almoço | g+12 | O almoço foi mais quieto do que o normal. Duas pessoas ligaram para casa.
@s_versao|solta|0|porta|0|;
T Todo mundo fala de {jn}. Todo mundo menos eu, porque ele não existe para o meu aparelho. ¶ Eu fico na roda ouvindo e fazendo cara de quem jogou. Ontem perguntaram a minha parte preferida, e eu disse “o meio”. ¶ Vai sair para os outros aparelhos? Não aguento mais inventar.
> Estudar a versão | Ela sai na metade do preço para vocês | f+30 versao | {n} fez uma lista com 212 assinaturas. Todas com a mesma caneta.
> Contar qual é a parte preferida de todo mundo | Para a próxima roda | f+40 g+3 | “A do rio”, disse {n}, com segurança. Funcionou.
@s_serie|solta|0|serie|0|;
T Terminei {sr} onze vezes. Na décima segunda, a minha mãe escondeu o cabo. ¶ Façam outro, por favor. Ela não sabe onde fica a loja.
T Eu e o meu pai não conversávamos muito. Aí a gente jogou {sr} junto. Ele perguntou se vai ter continuação. ¶ Eu também quero saber. Mas quero mais ainda que ele pergunte de novo.
T Tenho uma lista de dezoito coisas que podem acontecer depois do final de {sr}. Em doze delas, o vilão abre uma padaria. ¶ Preciso saber se estou no caminho certo.
T A minha rua fez uma aposta: se {sr} ganhar uma continuação, eu danço na quermesse. ¶ Eu não danço. Nunca dancei. Mas quero o jogo.
> Prometer para os próximos 2 anos | Os fãs esperam. Se não cumprir, vão embora | prom f+30 | Promessa anotada no quadro.
> Responder com carinho, sem prometer | Uns fãs a mais | f+70 | {n} entendeu. Vai jogar a décima segunda vez enquanto isso.
@s_pedido|solta|0|livre|0|;
T Meu sonho é um jogo de {gq} com {tq}. Meu irmão disse que é bobagem. ¶ Provem que ele está errado.
T Desenhei a capa de um jogo de {gq} com {tq}. Escolhi as cores, o nome e o preço. ¶ Só falta vocês fazerem o jogo.
T Aqui na rua a gente brinca de {tq} e finge que é um jogo de {gq}. ¶ Seria mais fácil se existisse. Ninguém ia precisar ser o vilão.
T Minha professora disse que {tq} não combina com {gq}. Ela nunca errou. ¶ Eu queria muito que errasse.
T Tenho 71 anos e só jogo {gq}. ¶ Se tiver {tq}, prometo viver até o lançamento.
T Sonhei que jogava um jogo de {gq} com {tq}. Acordei antes do chefão. ¶ Por favor.
T No meu trabalho ninguém fala comigo. ¶ Se existisse um jogo de {gq} com {tq}, eu teria assunto.
T Escrevi esta carta três vezes. Nas duas primeiras, esqueci de pedir. ¶ {gQ}, com {tq}. Pronto.
T Aposto uma caixa de bombom que vocês não fazem um jogo de {gq} com {tq}. ¶ Eu queria perder.
T A minha banda ensaia com um controle no colo, imaginando um jogo de {gq} com {tq}. ¶ Já temos a trilha. Falta todo o resto.
> Colar a carta no quadro | Se vocês fizerem em até 2 anos, vende mais | pedido | A carta ficou presa no quadro, bem no meio.
> Mandar um pôster autografado | Uns fãs a mais | f+60 | {n} pendurou em cima da cama.
@s_obrig|solta|0|nunca|0|sulfite;
T OBRIGADO. ¶ OBRIGADO. ¶ OBRIGADO. ¶ (Desculpem as letras enormes. Não coube de outro jeito.) ¶ Fui o primeiro da fila. O {gq} com {tq} existe. Eu pedi, e ele existe.
> Colocar na parede | Com a carta antiga do lado | f+60 g+12 | As duas folhas ficam lado a lado: o pedido e o obrigado.
> Convidar {n} para conhecer o estúdio | Quem pediu merece ver | f+80 g+8 | Passou a mão na mesa e perguntou qual parte tinha sido difícil. “Todas”, responderam juntos.
@s_cidade|solta|0|cid i>=20|0|;
T Ouvi dizer que vocês têm uma cidade. Uma CIDADE. Com prefeitura e tudo. ¶ Aqui em {c} a gente tem uma praça e metade de um coreto. Posso mudar para aí? Sei cozinhar, sei nadar e não reclamo de obra. ¶ Tenho uma tartaruga. Ela também não reclama.
> Mandar o mapa da cidade | Com um X em uma casa vazia | f+40 g+5 pop+6 | {n} chegou com duas malas. A tartaruga veio na frente.
> Sugerir terminar o coreto | Toda praça merece | f+50 r+3 | O coreto ficou pronto na primavera. Fizeram um show e meio.
@s_revista|solta|0|rev i>=30|0|datilo;
T Li a sua revista de ponta a ponta, inclusive o preço. ¶ Discordo de quase tudo e assinei por cinco anos. ¶ É raro alguém errar com tanta convicção.
> Publicar a carta na próxima edição | Na íntegra | f+30 i+3 g+3 | {n} comprou onze exemplares e discordou da diagramação.
> Convidar {n} para escrever uma resposta | Página inteira | f+30 i+4 r+3 | Saiu uma obra-prima do mau humor.
@s_escola|solta|0|esc i<13|0|caderno;
T Quero entrar na escola de vocês, mas só tenho {i} anos. ¶ Já sei ler código. Não sei escrever, só ler. É igual com inglês. ¶ Quanto falta?
> Guardar uma vaga com o nome de {n} | Para quando chegar a hora | f+50 g+5 | O nome está na lista, com a data. Falta pouco.
> Mandar um exercício por mês | Pelo correio | f+40 r+2 | As respostas chegam cada vez mais rápido.
@s_trofeu|solta|0|trofeu|0|;
T Vi vocês na televisão recebendo o troféu. Gritei tão alto que o vizinho trouxe um copo de água. ¶ Vocês esqueceram de agradecer a mim. Tudo bem, a gente nem se conhece. ¶ Mas eu estava lá. Do lado de cá, mas estava.
> Agradecer agora, por escrito | “E a {n}, de {c}, que gritou” | f+70 g+7 | O vizinho também ganhou uma linha.
> Mandar uma réplica do troféu | De chocolate | f+50 c-1 | Durou menos que o discurso.
@s_natal|solta|0|mes>9 i<11|0|caderno;desenho
T Querido estúdio, ¶ Este ano escrevi para vocês em vez do Papai Noel, porque ele não respondeu no ano passado e vocês têm endereço. ¶ Quero {jn}, um cachorro e que o meu avô pare de tossir. Nessa ordem, ou em qualquer ordem.
> Mandar o jogo e um cartão para o avô | O cachorro é com os pais | f+50 c-1 g+7 | Em janeiro, chegou uma foto: {n}, o avô e um vira-lata de laço vermelho.
> Encaminhar para o Papai Noel, com carimbo | De um profissional para outro | f+50 g+6 | Alguém deixou um pacote no portão de {n}. Ninguém do estúdio sabe de nada.
@s_velhinho|solta|0|i>=74|0|pautado;
T Prezados, ¶ Comprei {jn} por engano. Achei que era um filme. ¶ Fiquei esperando começar. Depois de vinte minutos, o meu bisneto passou e disse que quem começava era eu. ¶ Que ideia extraordinária.
> Mandar outro “filme” | Dos bons | f+40 g+6 c-1 | {n} avisou que desta vez já sentou com o controle na mão.
> Colocar a frase no manual | “Quem começa é você” | f+60 r+4 | Todo manual do estúdio abre assim agora.
@s_erro|solta|0||0|;
T Escrevi para o endereço errado. Esta carta era para a companhia de água. ¶ Mas já que vocês leram até aqui: o que vocês fazem? O envelope tem um símbolo bonito. ¶ A minha conta veio dobrada.
> Ajudar com a conta de água | Alguém da equipe entende disso | f+20 g+4 | Era vazamento. {n} mandou um bolo e perguntou o que é um videogame.
> Mandar um jogo e o telefone certo | Serviço completo | f+40 c-1 | {n} nunca ligou para a companhia. Está na fase 7.
@s_farol|solta|0|i>=16|0|sulfite;
T Moro longe. O correio passa a cada quinze dias, e a energia, quando quer. ¶ Por isso {j} dura muito para mim. Jogo uma hora, a luz acaba, e eu fico no escuro inventando o resto. ¶ Tenho certeza de que a minha versão é diferente da sua. Quer ouvir?
> Querer ouvir, sim | Com a luz apagada | f+30 r+8 g+3 | Vieram doze páginas. A fase 4 de {n} é melhor que a de vocês.
> Mandar pilhas | Muitas pilhas | f+40 c-1 | Agora {n} sabe como termina. Pediu para esquecer.
@s_radio|solta|0|i>=28|0|;
T Coloquei a música de {j} no meu casamento, no meu despertador e no elevador do prédio onde sou síndic{o/a}. ¶ Teve abaixo-assinado no elevador. Ganhei por dois votos. ¶ Aceito músicas novas. O quinto andar está em guerra.
> Mandar uma faixa só para elevadores | Dura três andares | f+50 g+4 | O quinto andar pediu trégua e uma cópia.
> Mandar a trilha completa | Que a guerra continue | f+40 c-1 | Agora o prédio inteiro sobe de escada, cantarolando.
@s_tatu|solta|0|i>=20|0|;foto
T Tatuei o personagem de {j} no braço. A foto está no envelope. ¶ Ficou com cara de batata, eu sei. A pessoa que tatuou nunca tinha jogado e se inspirou em outra coisa. Talvez em uma batata. ¶ Já me acostumei. Queria a bênção de vocês.
> Abençoar a batata | Oficialmente | f+50 g+8 | A batata aparece escondida no próximo jogo. {n} achou em dois dias.
> Mandar um desenho para corrigir | Com todo o respeito | f+20 | {n} agradeceu e tatuou do lado. Agora são dois.
@s_poema|solta|0|i>=30|0|;
T Fiz um poema sobre {j}. Ele não rima, porque nada rima com o nome do jogo. Tentei por três noites. ¶ O poema é só o título e um espaço em branco. Acho que é o meu melhor.
> Emoldurar o espaço em branco | Arte é arte | f+30 g+6 | A crítica considerou ousado.
> Mandar uma lista de rimas | A equipe parou o trabalho para isso | f+30 g+7 r+2 | A melhor rima foi proibida pela direção.
@s_calor|solta|0|i>=20|0|;
T Aqui em {c}, {cos}. É sério. ¶ Por isso ninguém estranhou quando eu coloquei {j} na praça, com um lençol e um projetor. Veio a cidade toda. O padre jogou. Perdeu. Jogou de novo. ¶ Vocês deviam ver esta cidade um dia.
> Marcar no mapa | Um dia | f+50 r+3 | {c} agora tem um alfinete na parede do estúdio.
> Mandar um troféu para o padre | Pela insistência | f+60 c-1 g+4 | O sermão de domingo foi sobre não desistir na segunda fase.
@s_nome|solta|0|i>=20|0|;
T O herói de {j} tem o mesmo nome que o meu ex. ¶ Vocês não tinham como saber. Mas eu passei onze fases torcendo contra. ¶ Dá para trocar o nome? Pode ser “Cláudio”. Não conheço nenhum Cláudio.
> Permitir escolher o nome no próximo jogo | Uma opção no menu | f+60 r+3 | Descobriram que muita gente precisava disso.
> Mandar uma versão com Cláudio | Só uma no mundo | f+40 g+5 | {n} conheceu um Cláudio no mês seguinte. Estão bem.
@s_aposta|solta|0||0|;
T Apostei com a minha irmã que vocês respondem. Ela disse que quem faz jogo não lê carta. ¶ Se vocês responderem qualquer coisa, eu ganho um mês sem lavar louça. ¶ Pode ser só “oi”.
> “Oi” | Uma palavra, trinta dias de paz | f+40 g+5 | {n} emoldurou o “oi”. A irmã pediu para conferir a letra.
> Escrever três páginas | A irmã vai ver | f+50 g+2 | A irmã leu, ficou quieta e escreveu a próxima carta.
@s_golpe1|solta|0|y<1997|0|datilo;carimbo
T EXCELENTÍSSIMO ESTÚDIO: ¶ Represento a Distribuidora Internacional Mundo e Filhos, presente em quarenta países, em um deles com escritório. Desejamos lançar {j} em todos, inclusive nos que ainda não têm televisão. ¶ Basta enviar uma pequena taxa de abertura e a cópia de uma chave. Qualquer chave. ¶ Urgente, sigiloso e carimbado.
? Pagar a taxa | E se for verdade? | 9 | c+30 f+200 | Era verdade. Ninguém entendeu nada, nem eles. O dinheiro chegou em quarenta moedas. | c-6 | O endereço era de uma peixaria. O peixeiro também tinha pago a taxa.
> Mandar uma chave que não abre nada | Da gaveta das chaves | g+6 f+10 | Três meses depois, pediram ajuda para abrir a porta.
> Jogar fora | Com um pouco de pena da papelaria | r+1 | O carimbo era bonito. Alguém recortou.
@s_golpe2|solta|0|y>=1997 y<2012|0|email;
T PARABÉNS, {est}!!! ¶ Vocês foram eleitos o MELHOR ESTÚDIO DO PLANETA por um júri de 9 mil especialistas que preferem não aparecer. O troféu é de ouro e pesa onze quilos. ¶ Só falta pagar o frete. Do troféu e do júri.
? Pagar o frete | Onze quilos de ouro | 7 | f+150 i+4 | O troféu chegou. É de gesso, pesa onze quilos e existe. A imprensa adorou. | c-5 | Chegou um peso de papel. Pesa onze gramas.
> Pedir para falar com o júri inteiro | Os 9 mil | g+7 f+15 | Responderam que o júri está em reunião desde o ano passado.
> Apagar e avisar a equipe | Alguém já tinha clicado | r+1 | Foi uma pessoa só. Ninguém vai dizer quem.
@s_golpe3|solta|0|y>=2012 y<2035|0|rede;
T Oi, amores do {est}! Aqui é a equipe da equipe de um criador com 4 MILHÕES de seguidores. Não posso dizer o nome, mas vocês iam gritar. ¶ Ele AMOU {j} e quer jogar ao vivo. Precisa de 250 cópias. É tudo para ele. Uma para cada dia útil do ano.
? Mandar as 250 cópias | Vai que | 14 | f+320 h+6 | Era verdade. Ele jogou uma por dia, chorando de rir. | f+10 c-3 | As 250 cópias apareceram à venda na mesma tarde, com desconto.
> Mandar uma, com um bilhete | Para o primeiro dia útil | g+4 f+20 | Sumiram. A cópia foi parar em uma padaria.
> Perguntar o nome do cachorro dele | Todo mundo sabe o nome do cachorro | g+6 | Digitaram por onze minutos e saíram.
@s_golpe4|solta|0|y>=2035|0|luz;
T Olá. Eu sou você, daqui a trinta anos. Não há tempo para explicar. ¶ O seu próximo jogo vai mudar tudo, mas só se você transferir hoje uma quantia pequena para esta conta. Sei que parece golpe. Eu também achei, quando recebi. E paguei. ¶ Pare de tomar café depois das seis.
? Pagar | Você conhece a própria letra | 8 | r+30 f+100 | Daqui a trinta anos, alguém vai entender. Por enquanto, chegaram ideias que ninguém tinha tido. | c-5 | A sua própria voz agradeceu a doação.
> Responder “prove” | Só você sabe aquela história | g+6 r+2 | Contaram a história errada, mas com muito sentimento.
> Parar de tomar café depois das seis | O resto é golpe, isso é conselho | g+9 | Dormiu como uma pedra.
@s_marte|solta|0|y>=2045 i<14|0|luz;
T Nasci na Lua. Nunca vi chuva, praia nem formiga. ¶ Tudo o que eu sei da Terra vem de {j}. A minha professora diz que na vida real o chão não brilha antes de cair. ¶ Ela está errada, não está?
> “Está. Brilha um pouquinho” | Se olhar com atenção | f+60 g+8 | {n} contou para a colônia inteira. A professora pediu férias na Terra.
> Mandar o som da chuva | Quarenta minutos, sem cortes | f+70 g+6 | Tocaram na cúpula principal. Teve gente que abriu guarda-chuva.
@s_museu|solta|0|y>=2030 i>=24|0|;
T Trabalho em um museu, e ontem uma criança apontou para a caixa de {j} e perguntou o que era “aquele retângulo”. ¶ Expliquei que antigamente o jogo vinha dentro de uma caixa, e a caixa vinha dentro de uma loja, e a gente ia até a loja andando. ¶ Ela perguntou se eu estava bem.
> Mandar uma caixa que possa ser aberta | Para as crianças mexerem | f+60 c-1 g+4 | A fila para abrir a caixa dá a volta no corredor.
> Mandar um áudio explicando a loja | Com barulho de porta | f+50 g+5 | “E tinha um moço que recomendava?”, perguntaram. Tinha.
@s_fas_velhos|solta|0|anoE>25 i>=38|0|convite;convite
T O fã-clube {est} de {c} completa vinte e cinco anos no sábado. ¶ Começamos com nove adolescentes em uma garagem. Hoje somos catorze pessoas com dor nas costas em um salão de festas. ¶ A gente ainda briga por causa do mesmo final. Venham dizer quem tem razão, antes que alguém se machuque.
> Ir e não dizer quem tem razão | Sobreviver é uma arte | f+90 g+9 c-1 | Saíram de lá com três versões do final e nenhuma certeza.
> Mandar um final alternativo, escrito à mão | Só para o clube | f+110 r+5 | Agora são duas brigas.
@s_infl|solta|0|y>=1986 y<1995|0|;
T Quando fui comprar {jn}, o preço tinha mudado. Voltei em casa, peguei mais dinheiro, e ele tinha mudado de novo. ¶ Na terceira vez, o moço da loja ficou com dó e segurou a etiqueta com o dedo até eu chegar ao caixa. ¶ O jogo é ótimo. O moço da loja também.
> Mandar um jogo para o moço da loja | Herói anônimo | f+50 c-1 g+5 | Ele pendurou a carta do lado da maquininha de etiquetas.
> Mandar um pôster para {n} | Pelo esforço | f+40 | {n} disse que o pôster é a única coisa que não subiu de preço.
@s_lan|solta|0|y>=1999 y<2010 i>=18|0|email;
T Trabalho em uma lan house. São catorze máquinas, um ventilador e {j} em todas. ¶ Os meninos pagam uma hora e ficam gritando por três. Inventaram um campeonato, e o prêmio é uma coxinha com nome. A coxinha é minha avó que faz. ¶ Queria que a final tivesse alguma coisa de vocês.
> Mandar uma faixa e catorze camisetas | A avó também ganhou uma | f+90 c-1 g+3 | Na foto da final, a coxinha aparece com medalha.
> Entrar na final de surpresa | Com nome falso | f+70 g+8 | Você perdeu na primeira rodada. Ofereceram meia coxinha.
@s_transm|solta|0|y>=2013 i>=16|0|rede;
T Transmito {j} toda quinta, para onze pessoas. São sempre as mesmas onze. ¶ A gente já sabe o nome dos cachorros de todo mundo. Uma delas avisou que vai casar com outra. ¶ Não é um canal grande. É um canal cheio.
> Aparecer na próxima quinta | Pessoa número doze | f+60 g+8 | Ninguém percebeu quem era até o fim. Ficaram até as duas da manhã.
> Mandar onze presentes de casamento | Um por pessoa | f+50 c-1 g+4 | Foi o casamento mais transmitido da semana, com onze espectadores.
@s_ps_cafe|solta|0||0|;
T Derramei café em cima de {j}. Sequei com secador, com ventilador e com uma prece da minha tia. ¶ Voltou a funcionar, mas agora a música da fase 3 toca um pouco mais devagar, e o chefão parece cansado. ¶ Gostei mais assim. Avisem se for possível fazer isso de propósito.
> Fazer o chefão cansar de propósito | Ele também tem horário | f+40 r+5 | Os jogadores acharam que era inteligência artificial. Era café.
> Pedir a prece da tia | Para os dias de prazo | g+8 f+20 | Está colada em cima do computador principal.
@s_bilhete|solta|0||0|bilhete;
T (Escrito no verso de uma nota de supermercado.) ¶ Achei vocês sem querer, gostei de propósito. ¶ {n}
> Guardar no mural | Cabe em qualquer canto | g+7 f+20 | É a menor carta do estúdio. Todo mundo sabe de cor.
> Responder no verso de outra nota | Do mesmo tamanho | f+40 g+4 | “Estamos aqui, de propósito também.”
@s_feira|solta|0|i>=24|0|;
T Vendo pastel na feira de {c}. Ganhei {j} de um cliente que não tinha troco. ¶ Agora, quando o movimento cai, eu jogo embaixo da banca. Outro dia fritei um pastel de nada, porque estava na fase do gelo. ¶ A pessoa comeu, disse que estava leve e levou mais dois.
> Encomendar cinquenta pastéis | Inclusive os de nada | f+40 c-1 g+8 | Os de nada acabaram primeiro.
> Colocar a barraca no próximo jogo | Ela recupera vida | f+50 r+4 | {n} exige que o pastel do jogo tenha vento dentro. Tem.
@s_taxi|solta|0|i>=30|0|;
T Dirijo táxi há onze anos. Ontem levei um rapaz que só falou de {j}, do aeroporto até {c}. ¶ Eu também jogo. Não contei. Dei uma volta a mais, para ouvir a opinião dele sobre o final. ¶ Descontei a volta. Sou uma pessoa correta.
> Contar uma coisa que o rapaz não sabe | Para a próxima corrida | f+30 r+2 g+3 | {n} já usou o segredo com quatro passageiros. Três choraram.
> Mandar um adesivo para o vidro de trás | “Falo sobre o final” | f+60 c-1 | A corrida com {n} agora tem lista de espera.
@s_faxina|solta|0|i>=26|0|;
T Limpo escritórios à noite. No quarto andar tem um computador com {j} instalado, e todo dia o recorde muda. ¶ É de duas pessoas: uma de dia e eu. A gente nunca se viu. Ela assina “CHEFE”. Eu assino “4ANDAR”. ¶ Ontem ela deixou um chocolate no teclado e um bilhete: “revanche”.
> Dar a dica de um atalho | Uma só | f+40 g+5 | O recorde de {n} durou nove dias. Deixaram uma caixa de chocolate inteira.
> Mandar uma taça para o quarto andar | Para quem estiver na frente | f+50 c-1 g+4 | A taça muda de mesa todo dia, e ninguém no prédio sabe por quê.
@s_parto|solta|0|i>=22 i<40|0|;
T Meu filho nasceu no intervalo entre o segundo e o terceiro chefão de {j}. ¶ Eu tinha levado o aparelho para a maternidade porque disseram que podia demorar. Não demorou. Uma enfermeira terminou a fase para mim. ¶ Ele tem os olhos da mãe e o fôlego do terceiro chefão.
> Mandar um macacão do tamanho dele | Com o símbolo do estúdio | f+50 c-1 g+7 | Na foto, o bebê dorme e o macacão está do avesso.
> Agradecer à enfermeira | Pelo nome | f+50 g+5 | Ela tem o melhor tempo do hospital e não conta para ninguém.
@s_xadrez|solta|0|i>=60|0|pautado;
T Prezados: ¶ Jogo xadrez na praça há mais de trinta anos. O meu parceiro de tabuleiro mudou de cidade, e o banco da frente ficou vazio. ¶ O meu sobrinho colocou {j} na minha mão. Não é xadrez. Mas quando eu perco, ele pergunta “de novo?”. ¶ Fazia tempo que ninguém me perguntava isso.
> Mandar um convite para o campeonato | Categoria acima dos sessenta | f+50 g+7 | {n} ficou em quinto e fez quatro amigos. Dois moram perto da praça.
> Responder com uma jogada de xadrez | Peão, e4 | f+30 g+5 r+3 | A partida segue por carta. Vocês estão em sérias dificuldades.
@s_trave|solta|0|i<16|0|xadrez;
T Eu sou gol{eiro/eira} do time da escola e tomo muito gol. ¶ Mas em {j} eu não erro um pulo. O meu amigo disse que é a mesma coisa: olhar, esperar e ir. Tentei no treino. Olhei, esperei e fui. ¶ A bola entrou do outro lado. Só que desta vez eu gostei.
> Mandar um par de luvas | Com um recado em cada palma | f+50 c-1 g+5 | “Olha” na esquerda, “espera” na direita. O próximo jogo terminou só em 3 a 1.
> Pedir para {n} testar a fase do goleiro | Opinião de quem entende | f+30 r+5 | “Está errado. Goleiro tem medo.” Colocaram medo. Ficou perfeito.
@s_livreiro|solta|0|i>=34|0|sulfite;
T Tenho uma livraria. Um menino entra todo dia, lê três páginas do mesmo romance e vai embora. ¶ Perguntei por quê. Ele disse que o romance se passa no mesmo lugar que {j}, e que assim ele continua jogando no caminho da escola. ¶ Faltam onze páginas. Não sei o que eu faço quando acabar.
> Indicar o próximo livro | A equipe discutiu por uma hora | f+40 r+5 g+3 | Ele já está no quarto livro. Agora lê sentado.
> Mandar o jogo para o menino | E um marcador de página | f+50 c-1 g+4 | O marcador está na página 3 de um livro de oitocentas.
@s_ronco|solta|0|i>=30|0|;
T A pessoa com quem eu moro ronca. Aprendi a jogar {j} no ritmo do ronco: dois passos, espera, pula. ¶ No mês passado ela operou o nariz. Dorme em silêncio, feito um anjo. ¶ Eu não passo mais da fase 2.
> Mandar um metrônomo | Com três velocidades de ronco | f+40 c-1 g+6 | {n} passou da fase 5. O metrônomo se chama Osvaldo.
> Gravar um ronco profissional | A equipe tem quem faça | f+40 g+9 | A gravação dura oito horas. Nem precisou editar.
@s_vestibular|solta|0|i>=16 i<21|0|;
T Fiz a prova mais importante da minha vida no domingo. Tinha uma pergunta sobre alavancas, e eu só lembrei da ponte da fase 6 de {j}. ¶ Desenhei a ponte. Escrevi “se o boneco ficar na ponta, cai”. ¶ Se eu passar, a culpa é de vocês. Se não passar, também.
> Conferir a conta da ponte | Alguém da equipe sabe física | f+30 r+3 | A ponte está certa. {n} passou em 212º lugar, com nota máxima em alavancas.
> Mandar sorte e um lápis | O lápis da equipe | f+40 g+4 | O lápis já foi emprestado para onze pessoas. Nove passaram.
@s_mapa_mao|solta|0||0|xadrez;mapa
T Fiz o mapa de {j} inteiro à mão, porque no jogo não tem. Levei quatro meses. ¶ Faltou só um pedaço, no canto de cima. Tentei entrar por todos os lados. ¶ É um segredo ou é só parede? Podem dizer. Eu aguento.
> “É só parede. Mas agora vai ter alguma coisa” | Palavra | f+50 r+6 | No jogo seguinte, no canto de cima, tem uma cadeira com o nome de {n}.
> Pedir uma cópia do mapa | Ninguém no estúdio tinha um | f+40 r+4 g+3 | Descobriram dois lugares que nem a equipe conhecia.
@s_onibus2|solta|0|i>=18|0|;
T Trabalho longe. São duas horas para ir e duas para voltar, em pé, com uma mão no ferro e a outra em {j}. ¶ O pessoal do ônibus das cinco já torce. Quando eu perco, o cobrador faz “ooh”. ¶ Ontem eu ganhei, e o motorista buzinou. Ele não sabia o que era. Buzinou por amizade.
> Mandar uma faixa para o ônibus das cinco | Que caiba na janela | f+60 c-1 g+5 | A empresa mandou tirar. Os passageiros votaram. A faixa ficou.
> Fazer um jogo que se joga com uma mão só | Quatro horas por dia de experiência | f+50 r+6 | {n} testou o protótipo no ônibus. Perdeu o ponto.
@s_museu2|solta|0|jogos>=8 i>=30|0|;
T Sou de uma família que guarda tudo. A minha avó guardou rolha. O meu pai, manual de geladeira. Eu guardo os jogos de vocês. ¶ Tenho todos, na ordem. Falta só a versão que veio com o adesivo torto. ¶ A minha filha guarda tampinha. Estamos em paz.
> Procurar o adesivo torto | No fundo do depósito | f+50 r+2 g+4 | Acharam três. Todos tortos, cada um para um lado. {n} chorou nos três.
> Fazer um adesivo torto novo | Com régua | f+40 g+5 | {n} percebeu que era novo e guardou em outra prateleira, a das gentilezas.
@s_professora|solta|0|i>=28 i<60|0|datilo;
T Prezado {est}: ¶ Confisquei {j} na aula de geografia. Pela regra, eu devolvo no fim do mês. ¶ Aconteceu que levei para casa e liguei, só para ver do que se tratava. Isso foi na terça. Hoje é domingo. ¶ O mês acaba na quinta, e eu ainda não achei a chave azul. O que eu faço?
> Contar onde fica a chave azul | Dentro do relógio | f+40 g+6 | O jogo foi devolvido na quinta, com o final desbloqueado. O aluno nunca entendeu.
> Mandar uma cópia só para {n} | E um bilhete para o aluno | f+50 c-1 g+4 | Os dois trocam dicas agora, sempre depois da chamada.
@s_farmacia|solta|0|i>=24|0|;
T Fico no balcão da farmácia até as dez. Um senhor vem toda noite, compra uma pastilha e conta em que fase de {j} ele está. ¶ Ontem ele não veio. Hoje também não. ¶ Fui até a casa dele. Estava tudo bem, ele tinha chegado no último chefão. Levei a pastilha.
> Mandar um jogo para os dois | Um de cada lado do balcão | f+50 c-1 g+7 | A farmácia fecha às dez e quinze agora.
> Mandar uma caixa de pastilhas com rótulo próprio | “Para chefões” | f+40 c-1 g+6 | Não curam nada, e o rótulo avisa. Esgotaram.
@s_quadra|solta|0|i<18|0|caderno;
T A gente da minha rua brinca de {j} na quadra. Um é o herói, dois são as plataformas e o resto é buraco. ¶ Eu sempre sou buraco. ¶ Dá para colocar um buraco importante no próximo jogo? É para eu mostrar.
> Fazer do buraco um personagem | Com nome e opinião | f+70 r+6 g+4 | O buraco se chama {n}. Virou o preferido de muita gente.
> Escrever para a rua sugerindo rodízio | Em papel oficial | f+40 g+5 | {n} foi herói na segunda. Disse que é cansativo e voltou a ser buraco, por escolha.
@s_surdo|solta|0|i>=16|0|;
T Não ouço desde pequen{o/a}. Jogo {j} com a mão encostada na caixa de som, para sentir a música. ¶ A fase 4 treme de um jeito bonito. A fase 7 não treme quase nada, e é lá que eu sempre morro, porque o aviso é só um som. ¶ Queria tremer na 7 também.
> Colocar um aviso na tela e no tremor | Em todas as fases, para sempre | f+90 r+5 g+6 | A equipe passou a testar tudo sem som. Descobriram outros nove avisos invisíveis.
> Chamar {n} para testar o próximo | De mão na caixa | f+60 r+7 b-3 | A melhor trilha do estúdio, segundo {n}, é a que ninguém achava graça: treme no peito.
@s_canhoto|solta|0||0|;
T Sou canhot{o/a}. Jogo com os braços cruzados, porque o botão principal fica do lado de lá. ¶ Os amigos acham que é estilo. Já tem dois imitando. ¶ Não sei se conto a verdade.
> Deixar escolher o lado dos botões | Era simples e ninguém tinha pensado | f+70 r+4 | {n} descruzou os braços. Os dois amigos continuam cruzando.
> Pedir para não contar | O estilo é bonito | f+30 g+7 | Agora são cinco.
@s_vinganca|solta|0|n<6 i>=25|0|datilo;
T Senhores: ¶ Comprei {jn} para dar de presente a uma pessoa de quem eu não gosto. ¶ Ela adorou. Me ligou para agradecer. Falamos por uma hora. Agora ela me convida para almoçar aos domingos. ¶ Quero saber como os senhores pretendem resolver isso.
> Sugerir a sobremesa | Pudim costuma ajudar | f+40 g+8 | {n} escreveu depois: o pudim não resolveu, mas a sogra dela joga bem.
> Mandar um jogo melhor, desta vez para {n} | Alguém precisa sair ganhando | f+40 c-1 g+3 | Agora os almoços duram até a noite.
@s_formiga|solta|0|i<12|0|caderno;desenho
T Eu achei uma formiga em cima da caixa de {j}. Ela andou no desenho todo e parou na porta do castelo. ¶ Eu esperei. Ela não entrou. ¶ Vocês podem fazer uma porta menor?
> Fazer a porta menor | Do lado da porta grande | f+60 r+5 g+4 | A porta de formiga está lá desde então. Dentro tem uma festa.
> Mandar um convite para a formiga | De três milímetros | f+50 g+7 | {n} deixou o convite no quintal. No outro dia, tinha sumido.
@s_naufrago|solta|0|i>=22|0|;
T Trabalho em um barco de pesca. São dezoito dias no mar e quatro em terra. ¶ No mar, {j} é a única coisa que fica parada quando a gente olha. O resto balança. ¶ O cozinheiro joga mal e culpa a onda. Às vezes é a onda.
> Mandar um jogo para a tripulação inteira | Em um saco que boia | f+50 c-1 g+4 | O saco já caiu na água duas vezes. Voltou com um peixe na segunda.
> Colocar uma fase que balança | Consultoria do cozinheiro | f+50 r+6 | O cozinheiro terminou de primeira. Desde então, está insuportável.
@s_repouso|solta|0|i>=20|0|;
T Quebrei a perna descendo do ônibus, com toda a elegância. São nove semanas olhando para o teto. ¶ O teto tem 212 manchas. Dei nome para quarenta. Aí a minha irmã trouxe {j}. ¶ Faltam três semanas e dois chefões. Está tudo sob controle.
> Mandar o próximo jogo antes da hora | Nove semanas é muito tempo | f+50 g+5 h+6 | {n} achou onze defeitos e deu nome a todos. Dois têm nome de mancha.
> Mandar um pôster para o teto | Do lado certo | f+50 c-1 g+6 | A perna sarou. O pôster ficou.
@s_porteiro2|solta|0|i>=40|0|;
T No prédio onde eu trabalho mora uma pessoa famosa dos jogos. Não posso dizer quem é. ¶ Só posso dizer que ela pede pizza, chora em comercial e joga {j} no salão de festas, de madrugada, quando acha que ninguém está olhando. ¶ Ela joga muito bem. Achei que vocês iam gostar de saber.
> Mandar um cartão sem nome | “Para quem joga de madrugada” | f+40 g+6 i+2 | Semanas depois, em um programa de TV, alguém famoso usou uma camiseta do estúdio.
> Não perguntar nada | Segredo é segredo | f+20 g+7 | {n} respondeu: “sabia que podia confiar”.
@s_trem|solta|0|i>=20|0|sulfite;
T Moro do lado da linha do trem. A cada quarenta minutos, a casa treme, e {j} pula um pouco. ¶ Descobri que, se eu pular na hora do trem, o boneco vai mais alto. Funciona sempre às 14h20. ¶ Cheguei a um lugar em que nunca ninguém chegou. Tem uma sala vazia, com uma escada. ¶ O próximo trem é às 15h.
> Esperar o trem das 15h com {n} | Por telefone | f+50 g+9 r+4 | A escada levava ao começo. Os dois ficaram em silêncio, muito satisfeitos.
> Colocar um trem no próximo jogo | Que passa às 14h20 | f+60 r+5 | Tem gente que coloca despertador.
@s_troca|solta|0|y>=1990 y<2012 i<20|0|;
T Troquei a minha bicicleta por {j}. ¶ Todo mundo disse que foi a pior troca da história da rua. Só que agora a rua inteira vem aqui em casa jogar, e eu escolho quem senta. ¶ Ontem, o dono da bicicleta pediu para jogar. Veio de bicicleta. Deixou eu dar uma volta.
> Mandar um sofá maior | Quer dizer, almofadas | f+60 c-1 g+4 | Cabem nove agora. A bicicleta fica no corredor, para quem quiser.
> Declarar que foi uma ótima troca | Por escrito, com assinatura | f+40 g+5 | O documento está preso no guidão.
@s_vidente|solta|0|i>=45|0|;
T Leio cartas. Não as suas, as outras. ¶ Tirei uma para o estúdio, por curiosidade. Saiu a Roda, depois a Torre, depois um papel de bala que eu tinha perdido. ¶ A Roda quer dizer mudança. A Torre, tombo. O papel de bala era de hortelã. Achei melhor avisar.
> Perguntar da bala de hortelã | É a carta que falta estudar | f+30 g+7 r+2 | “A bala é o que salva depois do tombo”, respondeu {n}. Compraram um saco.
> Pedir uma carta para o próximo jogo | Vai que | f+30 h+6 | Saiu o Sol. {n} jura que não embaralhou.
@s_silencio|solta|0|i>=50|0|pautado;
T Prezados, ¶ Morei sozinh{o/a} por muitos anos e aprendi a não fazer barulho nem para mim. ¶ Ontem, em {j}, o boneco caiu em um buraco, e eu falei “ai”. Em voz alta. Na sala. ¶ Fiquei um tempo ouvindo aquilo. Depois caí de novo, de propósito.
> Escrever “ai” de volta | Em letra grande | f+30 g+9 | Trocam essas cartas até hoje. Algumas têm três páginas de “ai”.
> Contar que a equipe também fala sozinha | Todos, o dia inteiro | f+40 g+7 | {n} agora comenta a fase inteira, com direito a replay.
@s_estagio|solta|0|i>=18 i<26|0|email;
T Oi. Eu tinha uma entrevista de emprego hoje, em um banco. Perguntaram qual era a minha maior realização. ¶ Falei de {j}. Falei por quarenta minutos. Expliquei o chefão com uma caneta e dois clipes. ¶ Não consegui a vaga, mas o entrevistador me ligou à noite para saber se dá para pular a parte do elevador. ¶ Dá?
> “Dá. Segura para baixo e conta até sete” | Um segredo bem usado | f+40 r+2 g+4 | O entrevistador ligou de novo, para oferecer outra vaga.
> Mandar uma carta de recomendação | Sobre a explicação com clipes | f+50 g+5 | {n} hoje dá aula. Usa clipes.
@s_abelha|solta|0|y>=2028 i>=24|0|;
T Crio abelhas em {c}. As caixas têm um aparelhinho que toca um zumbido, para elas não se perderem. ¶ Por engano, liguei no zumbido a música de {j}. ¶ O mel deste ano saiu diferente. A minha avó provou e disse: “tem um pouco de segunda fase aqui”. Ela nunca jogou nada na vida.
> Trocar um jogo por um pote de mel | Comércio justo | f+50 g+8 | A equipe inteira sentiu a segunda fase. Uma pessoa sentiu até o chefão.
> Compor uma música só para as abelhas | Quarenta segundos, em fá | f+60 r+5 | Elas passaram a dançar em fila. A ciência pediu uma cópia.
@s_ultimo|solta|0|y>=2036 i>=30|0|sulfite;
T Esta é a última carta que o correio de {c} vai entregar. O prédio vira museu na segunda. ¶ Perguntaram quem queria mandar, e eu levantei a mão. Não tinha para quem. Aí lembrei de {j}. ¶ Não tenho nada para dizer. Só não queria que a última fosse uma conta.
> Responder antes de segunda | Correndo | f+80 g+12 | A de vocês chegou às 17h58. Está no museu, na vitrine, do lado da outra.
> Guardar a carta fechada no mural | Depois de ler, claro | f+50 g+10 | Quem visita o estúdio pergunta o que é aquilo. Ninguém consegue explicar depressa.
@s_neto_robo|solta|0|y>=2040 i>=66|0|luz;
T A minha neta configurou um assistente para jogar {j} comigo. Ele é paciente e perde de vez em quando, para eu não desconfiar. ¶ Eu desconfiei. Perguntei se ele estava deixando. Ele disse que não. ¶ Demorou meio segundo a mais para responder. Achei lindo.
> Ensinar o assistente a perder melhor | Com desculpas e tudo | f+50 g+7 | Agora ele culpa o controle. {n} está convencid{o/a} de que é gente.
> Mandar um jogo de dois do mesmo lado | Assim ninguém precisa perder | f+60 g+6 | Os três jogam aos sábados: {n}, a neta e a demora de meio segundo.
@s_gravidade|solta|0|y>=2050 i>=20|0|luz;
T Trabalho no elevador que sobe até a órbita. São nove horas de subida, e eu subo e desço, que nem personagem de jogo antigo. ¶ Coloquei {j} na tela da cabine. No meio do caminho, a gravidade vai embora, e o pulo do boneco continua igual. É a única coisa que cai direito lá em cima. ¶ Os passageiros aplaudem.
> Fazer uma fase de nove horas | Que termine na chegada | f+70 r+7 | Ninguém nunca terminou. O elevador chega antes, e todos pedem para descer de novo.
> Mandar um pôster para a cabine | Preso nos quatro cantos | f+60 c-1 g+4 | Na metade do caminho, o pôster ondula. {n} diz que é a melhor parte.
`;
/* pistas: o que o público de um gênero anda querendo. m: o que subiu, d: o que desceu */
const PIST_T={
m:{g:['Cansei de imaginar. Quero ver. Em jogo de {gq}, a primeira coisa que eu faço é parar e olhar o fundo. Ultimamente, o fundo é uma parede.','Comprei uma televisão maior. Liguei um jogo de {gq}, e deu para contar os remendos. Agora eu reparo em tudo, e ninguém me segura.','Aqui na loja, quem procura {gq} vira a caixa e olha a foto de trás. Se a foto é feia, volta para a prateleira. Vejo isso o dia inteiro.','Meu filho pausa os jogos de {gq} só para olhar a paisagem. Outro dia ele me chamou para ver um pôr do sol. Dentro do jogo. A gente mora na praia.','Desenho desde criança e só aprendo copiando. Nos jogos de {gq}, ando sem ter o que copiar.','Emprestei um jogo de {gq} para a minha avó. Ela perguntou se a televisão estava com defeito. Não estava.','Em {gq}, todo mundo anda com a mesma cara, literalmente. São três rostos para quarenta pessoas. Eu contei.','Colei na parede as fotos das caixas de {gq}. Tirei metade. Ficou mais bonito com o buraco.','Aqui em {c}, a turma escolhe jogo de {gq} pela primeira tela. Se a primeira tela não faz ninguém calar a boca, ninguém leva.'],
 j:['Nos jogos de {gq}, eu aperto, e o boneco pensa. Depois obedece. Quero alguém que obedeça antes de pensar.','Juntei os amigos para jogar {gq}. A gente não quer saber de mais nada: quer controle gostoso e revanche.','Joguei três jogos de {gq} este ano. Lindos. Em nenhum eu tive vontade de jogar mais uma. É isso que falta: a vontade de mais uma.','Tenho uma hora por dia, no ônibus. Em {gq}, eu quero jogar essa hora inteira, sem esperar nada carregar, abrir ou explicar.','Sou do tipo que joga {gq} até o dedo decorar. Ultimamente o dedo decora tudo em uma tarde.','Tem jogo de {gq} em que eu passo mais tempo no menu do que jogando. O menu, aliás, é difícil.','Meu primo pequeno só precisa de um jogo de {gq} que responda quando ele aperta. Ele aperta com muita vontade. O jogo não acompanha.','A gente organiza campeonato de {gq} na garagem, e faz meses que ninguém descobre um truque novo. O jogo acaba antes do campeonato.','Eu perco em {gq} e não sei por quê. Perder, tudo bem. Quero saber de quem foi a culpa, e quero que tenha sido minha.'],
 h:['Termino um jogo de {gq} e não lembro o nome de ninguém. Quem era aquela gente? Por que estavam com tanta pressa?','A minha irmã assiste enquanto eu jogo {gq}. Ela sempre pergunta “mas por quê?”. Nunca sei responder. Queria saber.','Quero chorar em um jogo de {gq}. Nem precisa ser muito. Uma lágrima já me faz voltar.','Leio no café, na fila e no banheiro. Os jogos de {gq} me tratam como se eu não soubesse ler. Contem alguma coisa.','Fiz as contas: passei noventa horas em jogos de {gq} neste ano e não ganhei uma história para contar no almoço.','No último jogo de {gq}, o vilão explicou o plano. Eu concordei com ele. Acho que não era a ideia.','O meu pai diz que jogo não tem história. Preciso de um de {gq} para provar que ele está errado, e não estou achando.','Em {gq}, salvo o mundo toda semana e ninguém me diz obrigado. Bastava uma pessoa, com nome, que lembrasse de mim depois.','Fecho os olhos à noite e tento continuar o jogo de {gq} na cabeça. Não dá. Não tem o que continuar.'],
 s:['Jogo {gq} de fone, no escuro. Ultimamente, tiro o fone na metade. Quero uma música que me siga até a cozinha.','Não enxergo muito bem, então escuto. Nos jogos de {gq}, os passos são todos iguais. Dava para fazer melhor, e muita gente ia notar.','Toco em uma banda, e a gente aprende as músicas de {gq} de ouvido. Faz tempo que nenhuma presta para abrir o show.','O meu vizinho reclama do som quando eu jogo {gq}. Quero um jogo de que ele reclame cantando.','O silêncio também é música. Em {gq}, hoje em dia, não tem nem música nem silêncio. Tem barulho de geladeira.','A minha filha dança com qualquer coisa: liquidificador, chuva, buzina. Com os jogos de {gq}, ela fica sentada.','Gravei uma fita com as músicas de {gq} para viajar. Voltei ouvindo o rádio.','Trabalho com som. Em {gq}, a espada, a porta e o sapo fazem o mesmo barulho. O sapo merecia mais.','Quando uma música de {gq} é boa, a rua inteira assobia. A rua anda muito quieta.']},
d:{g:['Bonito, todo jogo de {gq} já é. Podem gastar menos com isso.','Eu juro que não reparo mais nos gráficos de {gq}. O meu primo, que repara, também parou.','Se tiver que escolher, façam {gq} mais feio. Ninguém aqui vai notar.','A imagem de {gq} já passou do que a minha televisão mostra. Está sobrando pixel.','Desligo os efeitos quando jogo {gq}. Fica mais rápido, e eu nem sinto falta.'],
 j:['E, por favor, menos botão. Em {gq}, ando apertando tanta coisa que esqueço de olhar.','Não precisa ser difícil. Em {gq}, eu não quero mais provar nada a ninguém.','Os controles já estão bons. Em {gq}, mexam no resto.','Em {gq}, eu gosto mesmo é de ficar olhando. Se der para jogar menos, melhor.','Já decorei dezoito comandos por causa de {gq}. Uso três. Os outros quinze são de vocês, podem levar.'],
 h:['As conversas, em {gq}, eu pulo. Todo mundo pula. Desculpem quem escreve.','Ninguém que eu conheço joga {gq} pela história hoje em dia.','Expliquem menos. Em {gq}, eu já entendi na primeira frase.','O começo de {gq} anda tão comprido que eu faço o jantar enquanto o herói se apresenta.','Em {gq}, ninguém liga para o nome do reino. Pode chamar de Reino.'],
 s:['Do som eu nem falo, porque jogo {gq} no ônibus, sem fone.','Música em {gq} eu mesmo coloco a minha, no volume que eu quero.','Podem economizar na trilha. Em {gq}, ninguém escuta até o fim.','O volume é a primeira coisa que eu abaixo em {gq}. Tenho bebê em casa.','Som, em {gq}, para mim, basta avisar que eu morri.']},
fim:['É só a minha opinião, mas a rua inteira concorda.','Perguntei na escola, e quase todo mundo disse a mesma coisa.','Falei isso no fã-clube e me aplaudiram. Eram seis pessoas, mas aplaudiram.','Se eu fosse vocês, pensava nisso antes do próximo.','Escrevo porque gosto. Quem não gosta não escreve.','Não precisa responder. Precisa fazer.','Podem confiar em mim. Eu acertei quem ia ganhar a novela.','Guardem esta carta e me cobrem daqui a um ano.'],
ab:['Oi, {est}.','Boa tarde.','Olá, equipe do {est}.','Vou direto ao ponto.','Oi! Primeira vez que escrevo.','Prezados.','E aí, {est}.','Escrevo de {c}, com calma.']};
/* o que vem depois da assinatura */
const PS_T=['O envelope é usado. Ignorem a conta de água.','A mancha é de geleia. Espero.','Se a letra estiver ruim, foi o ônibus.','Meu gato assinou também. É aquele risco.','Se não chegar, me avisem.','Mandei esta carta três vezes. As outras duas se perderam no caminho até a caixa.','Não mostrem para o meu irmão.','Quem lê as cartas? Um abraço para essa pessoa.','Selo caro, hein? Podiam ver isso.','Escrevi com a caneta boa.','A minha avó mandou um beijo. Ela não sabe quem são vocês.','Tenho mais coisa para dizer, mas acabou a folha.','Este papel é da firma. Fica entre nós.','Hoje é o meu aniversário. Não precisa fazer nada.','Se acharem erro de português, é de propósito.','Dobrei esta carta em oito para treinar.','Quem entregou esta carta merece um café.','Vocês têm cachorro? Precisam ter.','Desculpem a pressa. O feijão está no fogo.','Está chovendo aqui em {c}. Achei que iam querer saber.','Se puderem, respondam no papel azul. É para combinar.','Aprendi a palavra “outrossim” e ainda não consegui usar.','Já li esta carta em voz alta, e ela ficou melhor do que escrita.','Beijo para quem fez a música.'];
