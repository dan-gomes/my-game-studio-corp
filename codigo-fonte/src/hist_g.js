/* HISTÓRIAS DE AMOR: quem aparece, a paquera, a vida a dois, o ciúme, o ex e a velhice */
const HG0=HIA.length;
lerH(String.raw`
@a_fila | enc w:1.2
T O último sonho da padaria
D Você e {n} apontaram para o mesmo doce, no mesmo segundo. A moça do balcão cruzou os braços e esperou.
> Dividir no meio, ali mesmo | Duas metades, dois cafés | paq:na_padaria,_por_causa_do_último_sonho re+10 hu+7 | O creme caiu na sua roupa. {n} riu, pediu desculpa por rir, e riu de novo.
? Disputar no par ou ímpar | Com plateia | 55es | paq:na_padaria,_no_par_ou_ímpar re+14 hu+8 | {n} ganhou, comeu metade e entregou a outra em um guardanapo, com um telefone escrito. | hu-3 | {n} ganhou, comeu tudo e foi embora. Você olhou o guardanapo, por via das dúvidas.
> Deixar o doce para {n} | E pedir um pão na chapa | hu+2 es+1 | {n} agradeceu com a boca cheia. O pão na chapa estava ótimo.

@a_chuva | enc
T Um guarda-chuva para duas pessoas
D Temporal, ponto de ônibus, nenhum lugar seco. {n} abriu um guarda-chuva com desenho de sapo e olhou para você.
> Entrar embaixo do sapo | Ombro com ombro | paq:embaixo_de_um_guarda-chuva_de_sapo re+11 hu+7 | Os dois ficaram com um ombro molhado. O ônibus passou, e ninguém fez sinal.
? Propor correr até a banca de jornal | No três | 58sa | paq:correndo_na_chuva re+14 hu+9 sa+1 | Chegaram pingando. O jornaleiro emprestou uma toalha e cobrou uma revista. | hu+1 sa-3 | Você escorregou no um. {n} ajudou, e o ônibus de {n} chegou na hora.
> Dizer que a chuva faz bem | E ficar firme | sa-3 hu+2 | {n} deu de ombros. Você espirrou por quatro dias, com dignidade.

@a_vizinha | enc lar
T A furadeira das sete da manhã
D É sábado. Você subiu a escada com uma frase pronta. {n} abriu a porta com pó de gesso no cabelo e um quadro torto na mão.
> Esquecer a frase e segurar o quadro | Um pouco mais para a esquerda | paq:segurando_um_quadro_torto re+12 hu+6 | Ficou torto. Vocês decidiram que era o prédio.
> Dizer a frase | Ela era boa | hu+3 es+2 amz:1 | {n} pediu desculpa com um bolo. Começou uma amizade de escada.
? Emprestar o seu martelo | Com segundas intenções | 52es | paq:por_causa_de_um_martelo re+14 hu+7 | {n} devolveu no domingo, com um laço. Pediu emprestado de novo na segunda. | hu-1 | {n} devolveu o martelo, agradeceu e apresentou o namorado, que segurava o quadro.

@a_elev | enc job w:1.2
T Entre o quinto e o sexto andar
D O elevador parou. Lá dentro, só você e {n}, que começou no prédio hoje e carrega uma planta maior que o próprio corpo.
> Contar a história do prédio, inventando metade | Para passar o tempo | paq:em_um_elevador_parado re+12 hu+7 cc+1 | Quando a porta abriu, {n} já sabia o nome falso de todo mundo.
> Dividir a barra de chocolate do bolso | Ração de emergência | paq:em_um_elevador_parado re+10 hu+6 | Dividiram em oito partes, para durar. Durou quatro minutos.
> Apertar todos os botões, em ordem | Método | dt+3 hu-1 | No décimo segundo botão, voltou a andar. {n} desceu no andar errado, com pressa.

@a_colega | enc job
T Gente nova na mesa ao lado
D {n} chegou hoje. Já trocou a cadeira que rangia, já fez amizade com a senhora do café, e agora quer saber onde se almoça bem.
? Levar ao lugar bom de verdade | Aquele que você não conta para ninguém | 56es | paq:no_almoço_do_primeiro_dia re+13 hu+7 dt-1 | Voltaram uma hora atrasados. {chefe} olhou para o relógio e depois para vocês, e não disse nada. | hu+1 | {n} é alérgic{o/a} a quase tudo. Comeu alface, e agradeceu muito.
> Desenhar um mapa em um guardanapo | Com legenda | amz:1 hu+4 es+1 | {n} guardou o mapa na carteira. Vocês almoçam juntos toda quinta, sem complicação.
> Explicar que no trabalho você só trabalha | Regra pessoal | dt+4 hu-1 | {n} entendeu, e almoçou com o resto da equipe. Ouviu-se muita risada.

@a_grupo | enc fac w:1.6
T Trabalho em grupo, a dois
D O grupo tinha cinco pessoas. No dia da entrega, sobraram você, {n}, uma cartolina e nove horas.
> Virar a noite na biblioteca | Com café de máquina | paq:em_um_trabalho_de_faculdade re+14 hu+6 sa-2 ca+3 | Às cinco da manhã, {n} dormiu em cima da conclusão. A nota foi nove e meio.
> Dividir ao meio, cada um na sua casa | Eficiência | ca+3 re+2 amz:1 | Uma metade era azul e a outra, verde. A professora achou proposital.
? Trocar o tema por um que vocês gostem | Sem avisar ninguém | 54ca | paq:em_um_trabalho_de_faculdade re+16 hu+10 ca+2 | A professora disse que foi a melhor aula do semestre, e que o tema era outro. | hu-3 ca+1 | Tiraram quatro. {n} pendurou a nota na parede e nunca mais fez grupo com você.

@a_livro | enc
T O mesmo livro, a mesma página
D Na livraria, {n} puxou um livro da estante. Do outro lado do buraco, estava o seu olho.
> Perguntar o que {n} achou do final | Sem ter lido | paq:pelo_buraco_de_uma_estante re+11 hu+6 ca+1 | {n} contou o final. Você comprou o livro mesmo assim, para ter assunto.
> Escrever um bilhete e colocar na página trinta | Romance à moda antiga | paq:por_um_bilhete_na_página_trinta re+15 hu+8 | Três semanas depois, o livro voltou para a estante. O bilhete tinha uma resposta.
> Devolver o livro e fugir pela seção de culinária | Vergonha é um músculo | hu-2 rp+2 | Você comprou um livro de sopas. As sopas são boas.

@a_voo | enc a:20-75
T Voo atrasado, portão 14
D Três horas de espera. {n} está sentad{o/a} no chão, montando um quebra-cabeça de mil peças em cima da mala.
> Achar a peça do canto | Ela estava embaixo do seu pé | paq:no_portão_14,_com_mil_peças re+13 hu+8 | Faltou uma peça no fim. Estava no bolso de {n} desde o começo, para o jogo não acabar.
> Oferecer metade do sanduíche | Moeda de aeroporto | paq:em_um_aeroporto re+9 hu+5 | {n} aceitou, e ofereceu a janela no avião. Os lugares nem eram vizinhos. Deram um jeito.
> Colocar o fone e dormir | Acordar no portão certo | sa+3 | Quando você acordou, havia uma peça azul no seu colo, e o portão estava vazio.

@a_rua2 | enc fora w:1.5
T Um caminho em outra língua
D Você perguntou o caminho em um idioma que ainda está aprendendo. {n} respondeu, riu, e respondeu de novo, bem devagar.
> Pedir para {n} mostrar o caminho | Apontando para o próprio pé | paq:perguntando_um_caminho_na_rua re+13 hu+8 li+3 sd-6 | Era na próxima esquina. Vocês deram a volta no bairro inteiro para chegar lá.
? Contar uma piada na língua de {n} | Você ensaiou esta | 48ca | paq:por_causa_de_uma_piada_traduzida re+17 hu+10 li+2 sd-6 | {n} riu tanto que uma senhora parou para ouvir também. | hu-2 li+2 | A piada virou outra coisa na tradução. {n} apontou a delegacia.
> Agradecer com a mão no peito | E abrir o mapa | li+1 hu+2 | O mapa era de outra cidade.

@a_curso | enc fora
T A turma dos recém-chegados
D Curso de língua, terça à noite. O exercício pede um diálogo em um restaurante. {n} já fez cara de garçom.
> Pedir o prato mais difícil de pronunciar | Coragem | paq:no_curso_de_língua re+13 hu+8 li+5 sd-5 | Vocês repetiram a cena quatro vezes. Na quinta, foi em um restaurante mesmo.
> Reclamar da conta, com muita gramática | Papel de cliente bravo | paq:no_curso_de_língua re+10 hu+6 li+6 | A turma aplaudiu. A professora anotou: “subjuntivo perfeito”.
> Fazer dupla com o senhor da primeira fila | Ele não falta | li+6 ca+2 | Ele tem oitenta anos e está aprendendo para falar com a neta. Você nunca mais faltou.

@a_feira2 | enc est a:20-65
T Do estande da frente
D Terceiro dia de feira de jogos. {n}, que trabalha em outro estúdio, atravessou o corredor para jogar o seu. Já é a quarta vez.
> Atravessar também, e jogar o de {n} | Justiça | paq:em_uma_feira_de_jogos re+14 hu+7 rp+4 | O jogo de {n} era melhor em uma coisa. Você disse qual. {n} ficou olhando.
? Desafiar para uma partida valendo o jantar | Na frente das duas equipes | 55es | paq:em_uma_feira_de_jogos re+16 hu+9 fas+1 | Empate. Dois jantares, então. | hu-2 | {n} ganhou, jantou com a própria equipe e mandou a conta para o seu estande.
> Oferecer uma vaga | Talento é talento | rp+3 imp+1 | {n} recusou, com educação. No dia seguinte, ofereceu uma vaga para você.

@a_critica2 | enc jogo est a:22-70
T A nota três
D {n} deu nota três para um jogo seu, anos atrás. Agora está na mesma mesa que você, em um casamento, e já sabe quem é você.
> Perguntar o que faltou para o quatro | Sem ironia | paq:discutindo_uma_nota_três re+15 hu+6 rp+6 | Foram duas horas de resposta. No fim, {n} disse que hoje daria três e meio.
> Recitar a crítica de cor | Você sabe de cor | paq:discutindo_uma_nota_três re+11 hu+8 es+3 | {n} não acreditou. No segundo parágrafo, começou a rir. No terceiro, pediu desculpa pela vírgula.
> Pedir para trocar de mesa | Com o tio do bigode | hu+2 | O tio do bigode também tinha jogado. Dava dois.

@a_pata | enc tem:pet
T As coleiras fizeram um nó
D {pet} e o cachorro de {n} deram três voltas em um poste, em sentidos opostos. Vocês dois estão no meio.
> Desfazer o nó com calma | Uma volta de cada vez | paq:no_meio_de_duas_coleiras re+12 hu+7 | Demorou vinte minutos. Os cachorros dormiram. Vocês continuaram conversando, amarrados.
> Deixar os dois decidirem | Democracia | paq:no_meio_de_duas_coleiras re+9 hu+8 | {pet} escolheu o caminho da sorveteria. Tinha bom gosto.
> Cortar a coleira | Decisão rápida | hu-1 amz:1 | {n} achou exagero, e contou a história para o parque inteiro. Hoje vocês passeiam em grupo.

@a_mesa9 | enc a:23-50
T A mesa nove
D Todo casamento tem uma mesa onde colocam quem veio sem ninguém. Nesta, são sete tios e {n}.
> Convidar {n} para dançar a música ruim | A pista está vazia por um motivo | paq:na_mesa_nove_de_um_casamento re+13 hu+9 es+2 | Vocês inventaram uma coreografia. Na terceira música, os sete tios sabiam os passos.
? Roubar dois pedaços de bolo antes da hora | {n} vigia, você corta | 57es | paq:roubando_bolo_de_casamento re+17 hu+11 | Ninguém viu. Só o fotógrafo. A foto ficou ótima. | hu+2 es-3 | A noiva viu. Fez vocês dois segurarem o bolo na foto, de castigo.
> Conversar com os tios | Eles têm histórias | hu+4 ca+1 | Um deles viu um disco voador em 1974. Trouxe o desenho.

@a_show | enc a:18-55
T Na grade do show
D {n} chegou às seis da manhã, como você. São nove da noite. Dividiram água, bolacha e a capa de chuva. A banda ainda não entrou.
> Cantar juntos, bem alto | A primeira música é a melhor | paq:na_grade_de_um_show re+14 hu+11 sa-1 | Vocês saíram sem voz e continuaram a conversa por gestos, até o ônibus.
> Levantar {n} nos ombros no refrão | Confiança | paq:na_grade_de_um_show re+13 hu+9 sa-2 | {n} viu o palco inteiro. Você viu dois joelhos. Valeu a pena.
> Trocar de lugar por uma palheta | Negócio da China | es+4 hu+5 | A palheta está na sua gaveta. De {n}, só ficou a bolacha.

@a_anuncio | enc y:-1996
T A carta que não era para você
D O carteiro errou de número. Você abriu sem olhar. É uma carta de {n}, linda, para alguém que se mudou há dois anos.
> Responder, contando do engano | Com letra caprichada | paq:por_uma_carta_no_endereço_errado re+16 hu+8 th+.05 | {n} respondeu na mesma semana. A quarta carta já vinha com o seu nome.
> Devolver em mãos, com um pão de queijo | É no bairro vizinho | paq:entregando_uma_carta re+12 hu+7 | {n} leu a própria carta em voz alta, fez uma careta e rasgou. Ficou com o pão de queijo.
> Colocar de volta no correio | Com fita adesiva | hu+1 ca+1 | A carta voltou três vezes. Na quarta, o carteiro fez cara de quem sabe das coisas.

@a_chat | enc y:1997-2009
T O apelido era estranho
D Duas da manhã, internet discada. Na sala “só insônia”, {n} usa o nome de um peixe e escreve sem abreviar nada.
> Conversar até o galo cantar | A conta de telefone que lute | paq:em_uma_sala_de_bate-papo re+14 hu+8 sa-2 | Alguém levantou o telefone às seis, e a conexão caiu no meio de uma frase. Você passou o dia pensando no fim da frase.
> Marcar em um lugar cheio, de dia | Com uma flor no bolso | paq:em_uma_sala_de_bate-papo re+12 hu+7 | Havia quatro pessoas com flor no bolso. {n} era a quinta, atrasada, correndo.
> Desligar o computador e dormir | Radical | sa+4 | Você sonhou com o peixe.

@a_app | enc y:2013-2045
T Três quilômetros de distância
D O aplicativo mostrou {n}. Na foto, está com um violão. Na segunda, com um peixe. Na terceira, com o violão dentro do peixe.
> Perguntar sobre a terceira foto | É a única pergunta possível | paq:por_uma_foto_estranha_no_aplicativo re+15 hu+8 | A resposta tinha quatorze áudios. Você ouviu todos. Duas vezes.
> Marcar um café antes que a conversa esfrie | Regra dos três dias | paq:em_um_aplicativo re+11 hu+5 | {n} era igual à foto. Vocês dois comentaram isso, com alívio.
> Apagar o aplicativo | De novo | sa+2 hu+2 ca+1 | Você baixou de novo no domingo. {n} já não aparecia.

@a_algo | enc y:2046-
T Compatibilidade: 41 por cento
D O sistema que escolhe tudo por todos avisou que você e {n} não combinam. Os dois receberam o aviso na mesma fila.
> Mostrar o seu aviso para {n} | “Olha isso” | paq:desobedecendo_a_um_algoritmo re+15 hu+9 es+3 | Vocês passaram a tarde fazendo coisas incompatíveis. O sistema pediu para vocês avaliarem o erro.
> Pedir uma segunda conta ao sistema | Ele fica nervoso | paq:desobedecendo_a_um_algoritmo re+11 hu+6 rp+4 | Quarenta e dois por cento. {n} disse que já era motivo para um jantar.
> Seguir a recomendação | Ela costuma acertar | hu+1 ca+2 | O sistema recomendou uma planta. A planta vai bem.

@a_baile | enc a:58- w:2.2
T O baile de quinta-feira
D Salão do clube, quatro da tarde, chá e orquestra. {n} tirou você para dançar sem perguntar o nome.
> Dançar a tarde inteira | O joelho reclama amanhã | paq:no_baile_de_quinta-feira re+17 hu+13 sa+2 | No fim, {n} disse: “semana que vem, mesma cadeira”. Você chegou uma hora antes.
> Mostrar o passo que você inventou em outra década | Ele ainda funciona | paq:no_baile_de_quinta-feira re+14 hu+11 es+4 | A orquestra parou para olhar. Uma senhora pediu aula.
> Dançar uma e sentar | Com o chá | hu+5 sa+1 amz:1 | {n} sentou também. Falaram dos netos dos outros até escurecer.

@a_viuvez | enc viu a:45- w:2
T As flores da fileira de trás
D Todo domingo, você troca as flores. Na fileira de trás, {n} também. Hoje faltou água no seu regador, e {n} ofereceu o dele.
> Aceitar, e perguntar de quem são as flores | Devagar | paq:em_um_domingo_de_flores re+13 hu+8 | Conversaram sobre quem foi embora. Pela primeira vez em muito tempo, contar não doeu tanto.
> Trocar mudas | As suas são amarelas | hu+7 amz:1 hb:jardim+4 | As fileiras ficaram com as mesmas cores. Ninguém mais sabe onde começa uma e termina a outra.
> Agradecer e ficar em silêncio | O silêncio também é bom | hu+4 | {n} respeitou. Deixou o regador cheio, para a próxima semana.

@a_carta2 | enc pri w:1.8
T Uma carta de alguém que você não conhece
D {n} dá aula em uma escola, leu o seu nome em uma lista de quem gosta de receber cartas, e escreveu três páginas sobre uma árvore.
> Responder sobre a árvore que você vê daqui | É meia árvore | paq:por_carta,_com_uma_grade_no_meio re+14 hu+11 th+.05 | {n} colocou o desenho da meia árvore na sala de aula. A turma completou a outra metade.
> Contar o que você fez, sem enfeitar | Antes que alguém conte | paq:por_carta,_com_uma_grade_no_meio re+10 hu+6 cp+3 | A resposta demorou um mês. Começava assim: “obrigad{o/a} por dizer”.
> Passar a carta para {cela} | Que nunca recebe nada | ce+16 hu+4 | {cela} respondeu com ajuda de um dicionário. Está aprendendo palavras difíceis.

@a_praca2 | enc apo a:55- w:1.4
T O banco da sombra
D O banco da sombra é seu às dez da manhã. Hoje, {n} está nele, com um jornal, um cachorro velho e duas balas.
> Sentar, e aceitar a bala | Era de café | paq:no_banco_da_sombra re+14 hu+9 | No dia seguinte, você levou as balas. No outro, {n} levou almofadas.
> Explicar a regra do banco | Com bom humor | paq:disputando_um_banco_de_praça re+10 hu+7 es+2 | {n} mostrou um papel dobrado: “banco reservado, terças e quintas”. Tinha acabado de escrever.
> Ir para o banco do sol | Um boné resolve | sa+2 | O cachorro velho veio atrás de você. Alguém percebeu.

@a_volunt2 | enc
T Trezentas marmitas
D No mutirão do bairro, {n} coloca o arroz e você coloca o feijão. São trezentas marmitas, e uma concha só.
> Combinar um ritmo | Arroz, feijão, arroz, feijão | paq:em_um_mutirão re+13 hu+8 f:bem | Na marmita duzentos, vocês já não precisavam falar. Na trezentos, falaram a noite toda.
> Cantar para a fila andar | Todo mundo ajuda no refrão | paq:em_um_mutirão re+10 hu+9 f:bem es+2 | {n} faz a segunda voz. A fila pediu bis.
> Trabalhar em silêncio, e bem | Fome tem pressa | hu+6 f:bem ca+1 amz:1 | {n} apertou a sua mão no fim. Vocês fazem isso todo mês, desde então.

@a_escolaant | enc a:25-60 !fora
T “Você sentava na terceira fila”
D No caixa do mercado, {n} olhou para você duas vezes. Estudaram na mesma escola, e {n} lembra do seu lanche.
> Perguntar do que mais {n} lembra | Prepare-se | paq:na_fila_do_mercado,_anos_depois_da_escola re+14 hu+8 | {n} lembrava do dia em que você caiu no pátio, e do que você disse depois. Achava bonito desde aquela época.
> Fingir que lembra também | Com um sorriso | hu+2 es-1 | {n} perguntou o nome da professora. Você disse “Marlene”. Era Ivone.
> Trocar telefone para o reencontro da turma | São trinta pessoas | hu+4 amz:1 | O reencontro teve nove. {n} organizou tudo, e levou o lanche.

@a_tentajanta | enc par job w:1.1
T O jantar da equipe acabou, e sobraram dois
D Todo mundo foi embora. {n} pediu mais uma sobremesa e duas colheres. {par} está em casa.
> Pedir a conta e mostrar a foto de {par} | Rápido | par+3 cf+4 hu+2 | {n} disse que {par} tem sorte. Dividiram o táxi até a esquina, com a janela aberta.
> Ficar para a sobremesa | É só um doce | paq:em_um_jantar_da_equipe re+12 hu+5 | Era de limão. Falaram de tudo, menos de {par}. Você notou isso no caminho de volta.
> Contar para {par} quando chegar | Sem drama | par+4 cf+7 hu+1 | {par} riu, perguntou se o doce era bom, e dormiu com a mão na sua.

@a_tentarede | enc par y:2005-
T “Lembra de mim?”
D A mensagem é de {n}, de um tempo em que tudo era possível. Tem uma foto antiga, com você no canto.
> Responder com carinho, e falar de {par} | Logo na primeira linha | cf+4 hu+3 amz:1 | {n} contou dos filhos. Hoje as duas famílias trocam receitas.
> Responder só com carinho | E guardar o telefone virado para baixo | paq:por_uma_mensagem_antiga re+14 hu+6 | Você respondeu às onze e dez. A resposta veio às onze e onze.
> Apagar | Sem ler de novo | cf+2 hu-1 | Você lembra da foto inteira, mesmo assim.

@a_tentavia | enc par est a:24-65
T O hotel da feira tem um piano
D {n} toca mal e canta bem. São duas da manhã em uma cidade que não é a sua, e só vocês dois estão no saguão.
> Subir, e ligar para {par} | O fuso ajuda | par+6 cf+6 hu+3 | {par} atendeu com voz de sono e pediu para você cantar. Você cantou, baixinho, no corredor.
> Pedir mais uma música | Só mais uma | paq:em_um_piano_de_hotel re+15 hu+7 | Foram onze. O porteiro da noite aplaudiu e desviou o olhar.
> Tocar também, com o grupo todo | Chamar a equipe | gas+4 hu+7 fas+1 | O saguão virou festa. O hotel pediu para vocês voltarem no ano que vem.

@a_resposta | p:paq fs:0-1 !par
T “Oi. Desculpa a demora.”
D {n} demorou três dias para responder. Você já tinha escrito, na cabeça, quatro finais para a história.
> Responder na hora | Orgulho é para os fracos | re+8 hu+4 | {n} tinha perdido o telefone dentro do freezer. Mandou uma foto do freezer.
> Esperar três dias também | Justiça poética | re-6 es+2 | No terceiro dia, você esqueceu por que estava esperando.
? Aparecer com um pastel | De surpresa | 46re | re+18 hu+9 | {n} estava de pijama, com fome e com saudade. Nessa ordem, segundo {n}. | re-9 hu-3 | {n} estava no meio de uma reunião de condomínio. O síndico ficou com o pastel.

@a_desastre | p:paq fs:0-1 c:90
T O encontro em que tudo deu errado
D O restaurante fechou, começou a chover, o seu sapato abriu, e {n} acabou de sentar em um chiclete.
> Declarar que este é o pior encontro da história | E fazer uma lista | re+14 hu+8 qi+4 | Chegaram a quatorze itens. {n} plastificou a lista.
> Comprar dois cachorros-quentes na esquina | O plano B é o melhor plano | c-.3 re+12 hu+7 | O molho caiu no item quinze.
> Chamar um táxi para cada um | Salvar o que resta | c-1 re-5 hu-2 | {n} acenou do banco de trás. O chiclete foi junto.

@a_beijochuva | p:paq fs:1 re:>44
T A chuva começou, e ninguém correu
D {n} está com o cabelo grudado na testa e uma frase pela metade. A rua inteira se escondeu. Vocês dois, não.
? Beijar {n} | Agora | 66re | bj:1 re+13 hu+13 qi+3 | A água entrou no sapato, no bolso e no relógio. O relógio parou às 21h14, e você não quis consertar. | re-6 hu-5 | {n} espirrou bem na hora. Vocês dois fingiram que era isso que ia acontecer.
> Oferecer o casaco | Ele já está encharcado | re+8 hu+5 | {n} vestiu, torceu a manga e disse que nunca mais devolve.
> Correr até a marquise | Saúde primeiro | sa+2 re-2 | Vocês ficaram secos, e olhando para a chuva.

@a_amigosp | p:paq fs:1-2
T {n} vai conhecer a sua turma
D São seis pessoas, uma mesa de bar, e todas sabem histórias suas que você não contou.
> Deixar contarem tudo | Inclusive a do caiaque | re+13 hu+8 amg+4 | {n} pediu a do caiaque duas vezes. Riu mais na segunda.
> Interromper a do caiaque | Diplomacia | re+3 amg-3 hu+1 | Contaram quando você foi ao banheiro.
? Apostar que {n} ganha de todo mundo na sinuca | Você nunca viu {n} jogar | 50 | re+15 hu+10 | {n} ganhou de olhos fechados. Passou a adolescência no bar do tio. | re+4 hu+3 | {n} rasgou o pano da mesa. Vocês dois pagaram, e a turma adorou {n} para sempre.

@a_febre | p:paq fs:1-2 c:60
T {n} está de cama
D A voz no telefone parece de um pato. {n} diz que não precisa de nada. Duas vezes.
> Levar sopa | Na garrafa térmica | c-1 re+15 hu+5 | {n} abriu a porta enrolad{o/a} em um cobertor. Pediu para você não olhar. Você olhou.
> Ligar a cada três horas | Boletim médico | re+8 hu+2 | Às três da manhã, {n} atendeu e disse: “ainda vivo, volta a dormir”.
> Acreditar que não precisa de nada | Foi o que {n} disse | re-10 | {n} sarou. O assunto, não.

@a_fitag | p:paq y:-2003 fs:0-2
T Lado A, lado B
D Uma fita com doze músicas gravadas da rádio. Em três delas, dá para ouvir o locutor. É para {n}.
> Escrever o nome de cada música, à mão | Com caneta azul | re+14 hu+6 ts+.04 | {n} gastou o lado A. O lado B, guardou para quando você não estivesse perto.
> Gravar um recado no fim | Depois de dois minutos de silêncio | re+17 hu+7 | {n} quase desligou antes. Ligou para você às onze da noite, sem dizer nada, com a fita tocando no fundo.
> Ficar com a fita | Ela é boa demais | hu+4 ts+.05 | Você ouviu tanto que a fita enroscou. {n} emprestou o lápis.

@a_lista2 | p:paq y:2008- fs:0-2
T A lista de músicas
D {n} mandou uma lista chamada “sem motivo”. São vinte músicas, e todas têm motivo.
> Ouvir tudo, na ordem | E responder uma por uma | re+15 hu+7 ts+.04 | {n} disse que ninguém nunca tinha notado que as iniciais formavam uma frase. Você também não tinha. Agora notou.
> Responder com a sua | Chamada “também não” | re+13 hu+6 | Hoje existem onze listas. A última tem só uma música, repetida.
> Dizer que gostou da terceira | Você ouviu três | re-4 | “Todo mundo gosta da terceira”, respondeu {n}.

@a_duasp | paqs:2 p:paq fs:1-2 !par
T O mesmo café, a mesma hora
D Você marcou com duas pessoas no mesmo lugar, sem querer. {n} já chegou. A outra acabou de entrar.
> Contar a verdade para as duas pessoas | Em pé, no meio do café | re-4 es-3 hu+2 ca+3 | As duas riram, pediram um bolo e passaram a tarde falando mal de você. Continuam amigas.
? Fingir que era um encontro de amigos | Improviso | 42es | re+5 hu+6 es+4 | Funcionou tão bem que marcaram o próximo. Ninguém chamou você. Você foi, de penetra. // Funcionou por duas horas. O garçom não aguentou, e contou tudo depois, na conta. | re-20 hu-6 es-4 | “Que horas você marcou comigo?”, perguntou {n}, com muita calma.
> Sair pela cozinha | O cozinheiro entende | re-14 es-2 hu-2 | O cozinheiro guardou o seu casaco. {n} também viu.

@a_exdela | p:paq fs:1-2
T O ex de {n} está na festa
D É alto, toca bateria, e cumprimentou você pelo nome. {n} apertou o seu braço.
> Perguntar da bateria | Curiosidade real | re+10 hu+5 es+3 | Ele é gente boa. Vocês três fecharam a festa.
> Levar {n} para dançar | Bem no meio | re+13 hu+8 | {n} esqueceu quem mais estava na festa. Você também.
? Dizer que você também toca bateria | Você não toca | 34es | re+9 hu+8 ts+.05 | Você assumiu a bateria por uma música. Ela tinha uma batida só. Era a sua. | re-3 hu-6 es-4 | A banda parou. Alguém tirou as baquetas da sua mão, com cuidado.

@a_maeliga | p:paq fs:0-2 tem:mae
T A sua mãe ligou no meio do encontro
D Ela quer saber se você jantou. E com quem. {n} está ouvindo tudo.
> Passar o telefone para {n} | Coragem | re+14 mae+8 hu+7 | Conversaram por vinte minutos. A sua mãe agora pergunta primeiro por {n}.
> Dizer que está em reunião | De novo | mae-4 re+2 | “Reunião com violino?”, perguntou a sua mãe.
> Prometer ligar depois | E ligar mesmo | mae+4 re+5 hu+2 | {n} reparou que você ligou mesmo. Guardou essa informação.

@a_declara | p:paq fs:1-2 re:>64 !par w:2.4
T “Eu preciso falar uma coisa”
D {n} ensaiou a semana inteira. Dá para ver, porque a mão está cheia de tinta de caneta, e a cola sumiu com o suor.
> “Eu também” | Antes da frase terminar | nam:1 hu+6 | {n} pediu para você deixar terminar mesmo assim. Tinha ficado bonito.
> Pedir para ir mais devagar | Com carinho | re-3 hu+1 | “Devagar em que velocidade?”, perguntou {n}, já com a caneta na mão.
> Dizer que é só amizade | Olhando nos olhos | amz:1 hu-3 | {n} lavou a mão, voltou e pediu uma porção de batata. “Amizade tem batata?” Tinha.

@a_teamo | p:amor anos:0-2 w:1.6
T Escapou
D {n} estava falando de um vazamento no banheiro e terminou com “te amo”. Continuou falando do vazamento por três segundos, e parou.
> “Eu também te amo” | O encanador que espere | re+16 px+9 cf+5 hu+12 | Vocês dois ficaram parados. O banheiro alagou.
> “Pode repetir a parte do meio?” | Fingindo que não ouviu | re+10 px+7 hu+8 | {n} repetiu. Bem mais devagar, e sem o vazamento.
> “Valeu” | A palavra saiu sozinha | re-10 cf-4 hu-5 | O encanador chegou. Olhou para vocês dois e disse que voltava outro dia.

@a_sogra2 | p:amor anos:0-3 c:60
T A mãe de {n} abriu o álbum
D Quatrocentas fotos. {n} sem dente, {n} de abacaxi, {n} com um corte de cabelo feito em casa. {n} quer sumir dentro do sofá.
> Pedir para ver de novo a do abacaxi | E elogiar | re+9 hu+8 px+3 | A foto do abacaxi está na sua geladeira. É o preço do amor.
> Levar as suas na próxima visita | Uma troca justa | re+13 cf+5 hu+5 | A mãe de {n} chorou de rir com a sua fantasia de tomate. Hoje as duas fotos estão no mesmo porta-retratos.
> Salvar {n} e puxar outro assunto | “E esse vaso?” | re+12 hu+1 | O vaso era das cinzas do tio. O assunto mudou bastante.

@a_senha | p:amor,conj y:2011-
T A senha
D {n} perguntou a senha do seu telefone, para trocar a música. Você demorou dois segundos a mais.
> Dizer a senha | É a data em que se conheceram | cf+9 re+6 | {n} trocou a música e devolveu sem olhar mais nada. Isso valeu mais do que a senha.
> Trocar a música com a própria mão | Normal | cf-5 | A música era boa. O silêncio, comprido.
> “Me fala a sua também?” | Pacto | cf+5 re+3 hu+3 | A senha de {n} era a palavra “senha”. Vocês precisam conversar sobre outra coisa.

@a_viagem1 | p:amor anos:0-4 c:700
T A primeira viagem de vocês
D Dizem que não se conhece ninguém antes de viajar junto. {n} apareceu com três malas para dois dias.
> Carregar as malas sem perguntar | Amor é isso | c-1 re+10 px+12 hu+7 sa-2 | Uma das malas tinha uma chaleira. Fez falta no segundo dia, e {n} avisou que faria.
> Acampar no quintal de uma amiga e chamar de viagem | Com lanterna | re+6 px+7 hu+6 | A amiga passou de madrugada, cobrando a diária do parque.
> Fazer um roteiro de hora em hora | Com cores | c-1 re-3 ca+2 hu+3 | Às 14h10, {n} rasgou o roteiro. Às 14h11, a viagem começou.
? Deixar o acaso escolher as estradas | Cara ou coroa em cada esquina | 62 | c-1 px+18 re+14 hu+12 | Descobriram uma cachoeira que não está em nenhum mapa. Prometeram não contar. | c-1 px+5 re+2 hu+2 | A moeda levou vocês até uma fábrica de parafusos. A visita guiada durou quatro horas.

@a_ganhou | p:amor,conj !dev
T {n} é melhor do que você
D Naquele jogo. O seu. O que você treinou por anos. {n} pegou o controle “só para ver” e bateu o recorde da casa.
> Pedir para ensinar | Com um caderno | re+12 px+7 rp+4 hu+4 | “Você pula cedo demais”, disse {n}. Valia para o jogo, e para outras coisas.
> Pedir revanche | Até as quatro da manhã | px+11 hu+6 sa-2 | Placar final: 31 a 4. Você tem orgulho dos quatro.
> Dizer que o controle estava ruim | Estava mesmo | re-4 es-2 | {n} trocou de controle com você e bateu o recorde de novo.

@a_bichoj | p:amor,conj !tem:pet c:80
T Um latido na área de serviço
D {n} jura que ele só vai passar a noite. Ele já tem nome, prato e um chinelo seu.
> Aceitar a visita | Só esta noite | c-1 pet:1 re+13 px+5 hu+10 | Já faz onze anos que ele vai embora amanhã.
> Procurar um lar para ele, juntos | Com cartaz e tudo | re+7 hu+4 f:bem | Uma menina apareceu com uma coleira feita de crochê. {n} chorou no portão, e fotografou.
> Dizer que a casa é pequena | É verdade | re-8 | {n} concordou. O chinelo ficou na área, no mesmo lugar, por um mês.

@a_convites | noiv p:amor
T A lista de convidados
D Cabem oitenta pessoas. A lista tem duzentas e doze, e a sua mãe mandou um anexo.
> Cortar por sorteio | Papelzinho e chapéu | re+7 hu+7 fam-4 | O padre foi sorteado para fora. Tiveram que negociar.
> Deixar {n} decidir | Confiança | cf+8 re+6 px-2 | {n} cortou todo mundo que já tinha esquecido o seu nome uma vez. Ficaram setenta e nove.
> Convidar só quem ajudou vocês a chegar até aqui | Nem precisa de lista | re+13 px+6 fam+3 | Eram dezenove pessoas. A décima nona foi o dono da padaria.

@a_frio | noiv p:amor
T Três da manhã, véspera de tudo
D {n} está na cozinha, com a luz apagada. “E se a gente estragar isso?”
> “A gente conserta” | Você já consertou coisa pior | cf+11 re+10 hu+5 | {n} encostou a cabeça no seu ombro. Ficaram ali até o pão do café chegar.
> Fazer uma lista de tudo que já deu errado | E que vocês riram depois | re+13 px+7 hu+7 | Eram trinta e um itens. O trigésimo segundo foi a lista, que pegou fogo na vela.
> “Também pensei nisso” | Sinceridade | cf+6 px-4 hu-2 | Pensaram em voz alta até amanhecer. No fim, mantiveram a data, e com mais motivos.

@a_tiodj | noiv p:amor c:300
T O tio quer ser o DJ
D Ele tem duas caixas de som, uma luz roxa e uma opinião muito firme sobre lambada.
> Contratar o tio | É de graça | re+4 hu+8 es-2 fam+6 | Ele tocou lambada na entrada. Ninguém esperava, e todo mundo entrou dançando.
> Contratar uma banda | E dar ao tio um microfone sem fio | c-1 re+9 px+4 hu+5 | O microfone não estava ligado. Ele cantou a noite inteira, feliz.
> Fazer uma lista de músicas proibidas | São onze lambadas | re+6 fam-3 | Ele achou a décima segunda.

@a_conta2 | p:conj
T Uma conta ou duas?
D {n} colocou os dois extratos na mesa, com uma caneta no meio. Tem uma compra sua ali que você não ia comentar.
> Juntar tudo | O que é meu é nosso | cf+10 re+4 | A compra apareceu. Era um boneco de um metro. {n} pediu para ele ficar na sala.
> Uma conta para a casa, e uma para cada um | Engenharia | cf+7 ca+2 | A conta da casa é a mais vigiada do país. As outras duas têm segredos pequenos, e todo mundo dorme bem.
> Esconder o extrato embaixo da fruteira | Clássico | cf-11 re-5 hu-2 | A fruteira é de vidro.

@a_controler | p:conj
T O lado da cama
D Vocês dormem do mesmo lado há anos. Hoje, sem aviso, {n} deitou no seu.
> Deitar no outro lado | Ver o quarto de outro ângulo | px+8 re+6 hu+4 | Tinha uma rachadura no teto que parece um coelho. {n} olhava para ela esse tempo todo, e nunca contou.
> Reivindicar o território | Com travesseiro | px+10 hu+8 re+4 | A guerra durou até as duas da manhã. As penas ainda aparecem.
> Dormir no meio | Fronteira | hu+3 sa-2 | Ninguém dormiu. Mas ninguém perdeu.

@a_reforma2 | p:conj lar c:1400
T A parede tem que cair
D {n} desenhou a casa sem a parede da sala. Ficou lindo. A parede discorda.
> Derrubar com as próprias mãos | Com marreta alugada | c-.5 px+13 hu+10 sa-3 hb:mecanica+4 | Era uma parede importante. O vizinho de cima avisou, pelo buraco.
> Contratar quem entende | E sair de casa por um mês | c-1 re+8 cf+3 hu+4 | O mês virou três. A sala ficou enorme, e vocês sentam no mesmo cantinho de sempre.
> Colocar um espelho | Dá quase no mesmo | re+1 es+2 | {n} olhou para o espelho. Depois, olhou para você, através do espelho.

@a_promo2 | p:conj
T {n} foi promovid{o/a}
D Chegou em casa com o crachá novo na boca e uma garrafa na mão. Hoje, pela primeira vez, {n} ganha mais do que esperava.
> Fazer uma faixa e pendurar na janela | Letras tortas | re+15 px+7 hu+8 | O prédio inteiro deu parabéns, sem saber para quem.
> Perguntar o que muda na rotina de vocês | Pés no chão | cf+6 re+2 ca+1 | Muda a quinta-feira. Vocês trocaram a quinta pela terça, e deu certo.
> Dizer que você também teve um dia bom | Foi médio | re-9 px-4 | {n} guardou o crachá no bolso. A garrafa ficou para outro dia.

@a_demit2 | p:conj c:500
T {n} chegou cedo, com uma caixa
D Planta, porta-retratos, caneca. {n} colocou a caixa no chão e disse que está tudo bem. A planta não concorda.
> Sentar no chão, ao lado da caixa | Sem dizer nada | re+15 cf+10 hu-1 | Depois de uma hora, {n} riu: tinha levado o grampeador da chefia.
> Segurar as contas por um tempo | “Procura com calma” | c-1 cf+12 re+9 | {n} procurou por três meses e achou uma coisa melhor. A planta hoje bate no teto.
> Perguntar o que {n} fez de errado | Era para ajudar | re-13 cf-9 | Não ajudou. {n} foi regar a planta, por muito tempo.

@a_sonho1 | p:conj,amor anos:1- c:1800 w:1.5
T O sonho de {n}
D Você achou um caderno na gaveta. {n} quer {sonho}. Tem contas, desenhos e uma data riscada três vezes.
> Pagar o começo | E riscar a data de vez | c-1 re+18 cf+8 px+8 hu+7 >a_sonho2@1-3 | {n} leu o seu bilhete no caderno: “vai”. Leu quatro vezes.
> Ajudar nas horas vagas | Dinheiro não sobra, vontade sim | ho-1 re+13 cf+6 px+5 >a_sonho2@2-4 | Vocês fizeram a primeira parte com fita adesiva. {n} guardou a fita.
> Devolver o caderno na gaveta | E esperar {n} contar | re+1 cf-3 | {n} percebeu que o caderno estava de cabeça para baixo. Esperou você contar.

@a_sonho2 | seg p:conj,amor
T Lembra do caderno?
D {sonhof}. {n} entregou o caderno para você. Na última página, tem uma dedicatória.
> Ler em voz alta | Se a voz deixar | re+16 px+11 cf+6 hu+13 | A voz não deixou. {n} leu para você.
> Perguntar qual é o próximo | Sempre tem um próximo | re+12 px+8 hu+9 rp+4 | {n} abriu outra gaveta. Tinha mais seis cadernos.
> Emoldurar a página da data riscada | A terceira riscada | re+14 px+7 hu+9 es+2 | Está no corredor. As visitas acham que é arte moderna.

@a_rotina | p:conj pax:<50 w:2.2
T Terça-feira, de novo
D O mesmo prato, a mesma novela, a mesma pergunta: “apagou a luz do banheiro?”. {n} suspirou no mesmo segundo que você.
> Sair agora, de pijama | Qualquer lugar serve | px+19 re+9 hu+10 | Acabaram em uma lanchonete de estrada, às duas da manhã. O garçom perguntou se era lua de mel.
> Trocar tudo de lugar por uma semana | Jantar no café da manhã | px+12 hu+6 | Na quinta-feira, {n} dormiu na rede e você tomou banho de mangueira. Funcionou, sem explicação.
> Apagar a luz do banheiro | E perguntar da novela | px-5 re+2 | A vilã foi presa. A luz estava apagada.

@a_lugar | p:conj,amor anos:3- w:1.2
T O lugar onde tudo começou
D Vocês se conheceram {orig}. Hoje, sem querer, passaram por ali. Mudou a cor, mudou o nome. {n} parou de andar.
> Repetir a primeira conversa | Palavra por palavra | px+15 re+10 hu+9 | Vocês discordam em tudo: quem falou primeiro, quem riu, e que roupa era. Concordam no fim.
> Deixar um bilhete escondido | Para quem vier depois | px+11 re+8 hu+7 es+2 | O bilhete dizia: “funciona”.
> Tirar uma foto e seguir | A reunião é às três | px+2 re+1 | {n} ficou na foto. Você ficou com o dedo na frente.

@a_ferias2 | p:conj c:600
T Praia ou montanha?
D {n} fez a mala com casaco. Você fez a sua com nadadeira. O carro está ligado.
> Ir para a montanha | De nadadeira | c-1 re+12 px+7 hu+6 | Tinha um lago. Você foi a única pessoa preparada.
> Uma semana cada, em lugares diferentes | Com cartão-postal | c-1 px+5 cf+4 hu+5 re+3 | Os cartões chegaram depois de vocês. O de {n} dizia: “aqui é lindo, e falta alguém fazendo barulho”.
> Desligar o carro e acampar na sala | Nem casaco, nem nadadeira | px+13 re+9 hu+9 | A barraca ficou montada até o inverno. {n} usou o casaco. Você usou a nadadeira, para fazer graça.

@a_telefone | p:conj y:2010-
T Jantar com quatro telas
D Dois telefones, a televisão e o relógio que avisa para respirar. {n} mandou uma mensagem para você. Do outro lado da mesa.
> Responder em voz alta | “Também” | px+9 re+9 hu+5 | A mensagem dizia “saudade”. {n} apagou as telas, uma por uma.
> Trancar tudo no forno | Desligado | re+11 px+8 hu+6 | Funcionou muito bem até alguém resolver assar um bolo.
> Responder por mensagem | Com um coração | px-3 re+1 | Vocês trocaram onze corações e nenhuma palavra.

@a_ninho | p:conj anos:17- fil a:42-
T A casa ficou grande
D Os quartos estão arrumados. Ninguém bate porta, ninguém acaba com o leite. {n} comprou leite demais.
> Transformar um quarto em qualquer coisa | Vocês votam | px+13 re+10 hu+8 | Virou uma sala de dança com um tapete. O tapete já conhece os seus dois pés esquerdos.
> Ligar para os filhos, no viva-voz | Para perguntar do tempo | fil+8 re+5 hu+4 | Eles atenderam. Falaram do tempo, e do leite.
> Fazer arroz-doce com o leite todo | Dezoito potes | re+8 px+4 hu+5 | O prédio inteiro comeu. A síndica pediu a receita, e chorou um pouco também.

@a_bodasp | p:conj anos:25-26 c:900 w:9
T Vinte e cinco anos
D Prata. {n} acordou antes, arrumou a mesa com a louça que ninguém pode usar, e quebrou um prato no caminho.
> Quebrar outro | Para fazer par | px+15 re+14 hu+13 | Colaram os dois juntos. Virou o prato mais feio e mais importante da casa.
> Repetir a festa do casamento | Com quem ainda está aqui | c-1 re+16 px+10 hu+14 fam+6 | A roupa não fechou. {n} usou aberta. O tio pediu a palavra, e desta vez foi curto.
> Escrever o que vocês aprenderam | Uma linha para cada ano | re+13 cf+9 px+7 th+.08 | A linha dezessete diz: “a toalha não era importante”.

@a_bodaso | p:conj anos:50-51 w:20
T Cinquenta anos, a mesma mão
D {n} ainda procura a sua mão antes de atravessar a rua. Hoje, quem atravessa devagar são vocês dois, e os carros esperam.
> Parar no meio e dançar | O semáforo entende | px+20 re+14 hu+18 | Ninguém buzinou. Uma menina perguntou à mãe se aquilo era um filme.
> Voltar para casa e abrir a caixa de fotos | Ela não fecha mais | re+15 px+12 hu+14 | Na primeira foto, vocês têm medo de tudo. Na última, só de tropeçar.
> Dizer o que falta dizer | Sempre falta | cf+12 re+17 hu+15 | {n} ouviu e respondeu: “eu sei, você fala dormindo”.

@a_cuida | p:conj h:<48 c:400
T {n} esqueceu a panela no fogo
D Foi a terceira vez neste mês. {n} fez piada. Você riu, e ficou olhando para a mão de {n}, que tremia um pouco.
> Cozinhar juntos, a partir de hoje | Quatro mãos | re+15 cf+8 h+6 hu+3 ho-1 | {n} corta, você mexe. O arroz melhorou, e as histórias também.
> Procurar uma médica, sem susto | Para os dois fazerem | c-1 h+16 re+8 | Era a pressão, e um remédio trocado. A panela foi perdoada.
> Rir também, e desligar o fogo | Todas as noites | re+5 h-4 | Você aprendeu a escutar a cozinha do quarto.

@a_banco | p:conj a:65-
T Dois cafés, um banco
D {n} diz que já contou essa história. Você diz que não. Ela é boa, e fica diferente a cada vez.
> Pedir para contar de novo | Desde o começo | re+14 px+7 hu+10 | Desta vez, o cavalo era seu.
> Contar a sua versão | O cavalo era branco | re+9 px+9 hu+9 | Um rapaz no banco ao lado perdeu o ônibus, de propósito, para ouvir o final.
> Ficar em silêncio, os dois | O sol faz o resto | re+11 hu+11 sa+2 | Foi uma das melhores conversas do ano.

@a_ciumep | p:conj,amor paqs:1 w:2.4
T “Quem é?”
D {n} perguntou sem olhar, passando manteiga no pão. O seu telefone tinha acendido pela terceira vez.
> Mostrar a conversa | Inteira | cf+6 re-4 hu-2 | {n} leu, devolveu e disse: “agora apaga”. Você apagou. Vocês dois sabem que não era só a conversa.
> “É do trabalho” | E virar o telefone | cf-13 re-3 | {n} passou manteiga no mesmo pedaço por um minuto.
> Terminar de vez aquela conversa | Antes que ela vire outra coisa | cf+9 re+3 hu-2 | Você mandou uma mensagem honesta. Doeu do outro lado, e acabou.

@a_ciumes2 | p:conj,amor conf:<58
T {n} seguiu você até a padaria
D De óculos escuros, atrás de um poste, com o cachorro. O cachorro acenou primeiro.
> Rir e comprar três pães | Convidar os dois | cf+8 re+9 hu+5 | {n} tirou os óculos e pediu desculpa para o poste. A conversa do caminho valeu por um mês.
> Perguntar do que {n} tem medo | Ali, na calçada | cf+15 re+7 hu-1 | “De ser a última pessoa a saber.” Você nunca tinha ouvido essa frase com aquela voz.
> Ficar com raiva | “Você não confia em mim?” | cf-8 re-10 hu-4 | O padeiro embrulhou o pão devagar, para ouvir tudo.

@a_sinais | seg p:conj,amor
T Um perfume que não é de ninguém da casa
D {n} chegou tarde pela quarta vez no mês. O casaco tem um cheiro novo, e {n} tomou banho antes de dizer boa noite.
> Perguntar, de frente | Com a luz acesa | cf-4 hu-5 >a_verdade@0-.1 | {n} abriu a boca, fechou, e sentou na beira da cama. “Amanhã a gente conversa?” Você passou a noite olhando o coelho do teto.
? Olhar o bolso do casaco | Você nunca fez isso | 60 | hu-8 cf-10 >a_verdade@0-.1 | Dois ingressos de cinema, de uma terça em que {n} “trabalhou até tarde”. Você guardou de volta, na mesma dobra. | hu-3 cf-6 >a_verdade@.2-.6 | Só um papel de bala. Você sentiu vergonha, e continuou sem dormir.
> Fingir que não percebeu | E apagar a luz | hu-9 px-8 >a_verdade@.3-1 | Vocês dois ficaram de olhos abertos, no escuro, fingindo.

@a_verdade | seg p:conj,amor c:300
T {n} contou
D O nome é {outro}. Começou em um curso, durou quatro meses, e acabou ontem. {n} não pediu nada. Só ficou ali, com as mãos em cima da mesa.
> Pedir para {n} ir embora | Hoje | sepe:1 hu-4 es+3 | {n} fez a mala chorando. Você dobrou uma camisa, por hábito, e depois parou.
> Perdoar, com ajuda | Terapia, toda quinta | c-1 perd:1 re-6 cf-16 px-4 mk:perdao hu-6 f:ter >a_cicatriz@2-4 | Foram quarenta quintas-feiras. Na trigésima, vocês riram de alguma coisa, e ninguém fingiu.
? Pedir um tempo | Cada um em uma casa | 58re | perd:1 re+8 cf-12 px+12 hu-3 mk:perdao >a_cicatriz@2-4 | Na terceira semana, {n} apareceu com o seu guarda-chuva. Não estava chovendo. | sepe:1 hu-5 | O tempo passou, e virou outra vida.

@a_cicatriz | seg p:conj,amor
T A quinta-feira
D Já faz anos. {n} passou a mão no seu rosto e perguntou, do nada: “você ainda pensa naquilo?”
> “Às vezes. E fico.” | A frase inteira | cf+20 re+13 px+8 hu+7 | {n} não respondeu. Segurou a sua mão até o sinal abrir, e depois dele também.
> “Não. E você?” | Quase verdade | cf+9 re+7 | “Todo dia”, disse {n}. “E escolho você todo dia também.”
> “Penso. E não passou.” | Sinceridade que custa | cf+5 re-8 hu-4 ca+2 | Voltaram para as quintas-feiras. Dessa vez, foi {n} quem marcou.

@a_exmerc | exs p:ex a:20-
T Corredor sete, molhos e massas
D {n} está comparando dois molhos de tomate. O seu carrinho tem um pacote de macarrão, uma vela e ração. Não dá para fugir.
> Recomendar o da esquerda | Vocês sempre usaram o da esquerda | re+12 hu+4 | {n} riu. Falaram por três minutos, e foi bom que fossem só três.
> Perguntar como {n} está | E esperar a resposta | re+15 hu+2 ca+1 | {n} contou do trabalho, da mudança e do joelho. No fim: “e você, está comendo direito?”
> Se esconder atrás do papel toalha | A pilha é alta | hu+3 es-3 | A pilha caiu. {n} ajudou a arrumar, sem comentar nada. Isso foi elegante.

@a_excasa | exs p:ex c:120 a:23-
T {n} vai se casar
D O convite tem letra bonita e um bilhete à mão: “se for estranho, tudo bem não vir”.
> Ir, com um presente bom | E sentar na mesa nove | c-1 re+18 hu+3 es+4 | {n} dançou uma música com você. Falaram uma frase cada. Foram as frases certas.
> Mandar flores e uma carta | Curta | c-.4 re+13 hu+4 th+.04 | {n} respondeu meses depois, com uma foto e um “obrigad{o/a} por tudo, até pelo fim”.
> Rasgar, colar e guardar | Nessa ordem | hu-5 | A fita ficou em cima do nome. Melhor assim.

@a_exmsg | exs p:ex y:2002- solt a:18-70
T Duas da manhã
D “Já dormiu?” A mensagem é de {n}. O teto do seu quarto não tem nada para sugerir.
? Responder | Só “oi” | 50re | re+18 hu+6 | Conversaram até clarear. Ninguém falou em voltar. Ninguém falou em outra coisa. | re-8 hu-6 | {n} respondeu ao meio-dia: “desculpa, era para outra pessoa”.
> Responder ao meio-dia | Hora de gente | re+8 hu+3 ca+1 | A conversa do meio-dia foi melhor do que seria a das duas.
> Virar o telefone e dormir | O futuro agradece | sa+3 hu+2 | No dia seguinte, você nem lembrou. Só à tarde, um pouco.

@a_exvolta | exs p:ex solt re:>42 w:1.8
T {n} está na sua porta
D Tem uma mala, um guarda-chuva e a sua blusa azul, que você deu como perdida. “Eu ensaiei no elevador”, diz {n}. “Esqueci tudo.”
> Abrir a porta inteira | A blusa ainda serve | vol:1 re+6 | {n} entrou, olhou em volta e disse que o sofá estava no lugar errado. Estava mesmo.
> Tomar um café antes | Na cozinha, com calma | re+12 hu+4 ca+2 | Três cafés. {n} levou a mala de volta e deixou a blusa. “Sem pressa”, disse, na escada.
> Ficar com a blusa | E fechar a porta com cuidado | re-10 hu-3 es+2 | Você ouviu os passos descendo. A blusa ficou uma semana na cadeira.

@a_exfilho | exs p:ex fil a:24-70
T A festa, com vocês dois na mesma cozinha
D É aniversário na família. Você e {n} estão cortando o mesmo bolo, no mesmo ritmo de antes, e todo mundo reparou.
> Fazer a foto com todo mundo | Inclusive vocês dois | re+12 fil+12 hu+7 | Na foto, a pessoa mais feliz é quem soprou as velas. Era o que importava.
> Combinar as próximas datas | No calendário da geladeira | re+9 fil+8 ca+2 | Natal com você, Ano-Novo com {n}. A Páscoa ficou em disputa, por causa do chocolate.
> Discutir sobre a vela | Azul ou verde | re-12 fil-10 hu-5 | Apagaram a luz. Ninguém cantou muito alto.

@a_excaixa | exs p:ex a:20-75
T A caixa em cima do armário
D Um chaveiro, sete fotos, uma pedra de praia e um bilhete de {n} que você nunca leu. Estava no fundo.
> Ler | Com a janela aberta | hu+3 re+5 ca+2 | Era uma lista de compras. Atrás, em letra pequena: “obrigad{o/a} por hoje”. Hoje quando?
> Devolver a caixa para {n} | Metade é de {n} | re+11 hu+2 | {n} ficou com as fotos e devolveu a pedra. “Essa foi você que achou.”
> Guardar de novo, mais alto | Precisa de escada | hu-1 | Você desceu com cuidado. Algumas coisas moram bem no alto.

@a_exvelho | exs p:ex a:60-
T {n}, depois de tudo
D Vocês se encontraram na sala de espera do mesmo médico. O cabelo mudou, e o jeito de balançar o pé é idêntico.
> Contar o que nunca contou | Já não faz mal a ninguém | re+16 hu+8 ca+2 | {n} ouviu e disse que sempre soube. Riram até a enfermeira pedir silêncio.
> Trocar remédios e receitas | Assuntos sérios | re+10 hu+5 sa+2 | A sopa de {n} continua sem sal. Agora, por ordem médica.
> Só balançar o pé também | No mesmo ritmo | re+8 hu+6 | Chamaram o nome de {n}. Antes de entrar, {n} virou e acenou.

@a_boatoex | p:conj,amor exs conf:<72
T O seu passado ligou para o presente
D {ex} mandou lembranças por uma amiga em comum. {n} quis saber que tipo de lembranças.
> Contar a história inteira | Com o final | cf+11 re+5 | {n} fez onze perguntas. A décima primeira foi se tinha bolo na geladeira.
> Dizer que nem lembra direito | Foi há tanto tempo | cf-7 re-1 | {n} lembra. Você contou uma vez, dormindo.
> Mandar lembranças de vocês dois | Em papel timbrado | cf+7 re+8 hu+5 es+2 | {ex} respondeu com uma receita. É ótima. Vocês fazem todo inverno.

@a_solteiro | solt a:27-60 w:.8
T “E esse coração, como vai?”
D A pergunta da tia chegou antes da sobremesa. A mesa inteira parou de mastigar.
> “Batendo. Por sete pessoas.” | Com a cara mais séria do mundo | hu+10 es+5 fam-1 | A tia engasgou. O seu avô levantou o copo.
> Dizer que está bem assim | Porque está | hu+6 ca+3 fam+2 | A mesa ficou quieta, e uma prima disse, baixinho: “eu também”.
> Perguntar dos boletos da tia | Fogo contra fogo | hu+5 fam-5 | A sobremesa foi servida em tempo recorde.

@a_domingo | solt a:30-
T Domingo é o dia mais comprido
D Pão na chapa para uma pessoa, jornal inteiro, sol na sala. A casa está em silêncio, e o silêncio está bom. Ou quase.
> Dançar na sala, de meia | Volume no doze | hu+10 es+2 sa+1 | O vizinho da frente aplaudiu da janela. Vocês nunca se falaram.
> Chamar os amigos para o almoço | O macarrão rende | hu+8 amg+7 | Chegaram seis, cada um com uma cadeira. A casa ficou do tamanho certo.
> Escrever uma carta para daqui a dez anos | E esconder | ca+3 hu+4 th+.05 | “Se você ainda estiver só, tudo bem. Se não estiver, conte a história do dia em que escreveu isto.”

@a_carnavalp | enc m:1 !fora a:18-55 w:1.6
T Um beijo no nariz de palhaço
D No meio do bloco, {n} confundiu você com outra pessoa e entregou um sorvete, um chapéu e um segredo.
> Devolver o segredo | E ficar com o sorvete | paq:em_um_bloco_de_carnaval re+13 hu+10 | {n} ficou vermelh{o/a} por baixo da tinta. Vocês seguiram o bloco até ele acabar, e depois mais um pouco.
? Fingir que é a outra pessoa | Por três quarteirões | 44es | paq:em_um_bloco_de_carnaval re+17 hu+12 es+3 | “Eu sabia desde o primeiro quarteirão”, disse {n}, no terceiro. | hu+3 es-2 | A outra pessoa apareceu, com a mesma fantasia. Uma das duas ficou sem chapéu.
> Dançar e se perder na multidão | Carnaval é isso | hu+11 sa-1 | Você nunca soube o fim do segredo.

@a_festaj | enc m:5,6 !fora a:18-70 w:1.5
T Correio elegante
D Chegou um bilhete em papel de bala, na festa junina: “gostei do seu chapéu”. Assinado: “a barraca da pamonha”. {n} está na barraca da pamonha.
> Comprar nove pamonhas | Uma por vez | paq:na_barraca_da_pamonha re+14 hu+9 | Na sétima, {n} disse que você não precisava comprar para conversar. Você comeu as outras duas, por educação.
> Responder por bilhete | “O chapéu é do meu tio” | paq:por_um_correio_elegante re+13 hu+8 th+.03 | Trocaram onze bilhetes. O menino do correio pediu aumento.
> Entregar o chapéu | Ele gostou, ele merece | hu+6 amz:1 | {n} usa até hoje. O seu tio também gosta de {n}.

@a_medico2 | enc a:22-80
T Sala de espera, número 87
D Estão chamando o 31. {n} é o 86. Já leram todas as revistas, inclusive a de 1998.
> Inventar a vida das pessoas da sala | Baixinho | paq:em_uma_sala_de_espera re+13 hu+8 | O senhor do canto era um espião aposentado. Quando chamaram o nome dele, vocês dois levantaram e bateram continência.
> Trocar de senha com {n} | {n} está com mais pressa | paq:trocando_senhas_no_hospital re+11 hu+4 | {n} saiu da consulta e ficou esperando você. Disse que era para devolver a caneta.
> Dormir na cadeira | Técnica avançada | sa+2 | Você acordou no 92.

@a_curso3 | enc a:18-75
T Aula experimental de dança
D A professora mandou formar pares. Todo mundo já tinha par. Sobraram você, {n} e uma coluna.
> Dançar com {n} | A coluna que se vire | paq:em_uma_aula_de_dança re+13 hu+9 sa+1 | Vocês pisaram um no outro com respeito. No fim da aula, a professora pediu para não desistirem. De nada.
> Dançar com a coluna | Para fazer {n} rir | paq:em_uma_aula_de_dança re+15 hu+9 es+3 | Funcionou. A coluna conduz muito bem.
> Assistir desta vez | Com um copo de água | sa+1 hu+1 | {n} dançou com a coluna. Formaram um belo par.
`);
/* ritmo próprio, separado das outras histórias */
for(const h of HIA.slice(HG0))h.k.am=1;
