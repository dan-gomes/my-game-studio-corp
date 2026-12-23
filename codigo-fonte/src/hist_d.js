/* HISTÓRIAS DO TRABALHO: chefe, colegas, crachá e cada profissão por dentro */
const HN0=HIA.length;
lerH(String.raw`
@tr_cafe | job w:1.3
T A garrafa de café acabou
D Existe uma regra: quem toma o último gole faz o próximo. Seis pessoas olham para a garrafa vazia. Você também.
> Fazer o café sem dizer nada | Alguém tem que ser grande | cc+4 hu+4 dt+1 | Ficou forte. {colega} disse que dava para ver o futuro na xícara.
> Abrir uma investigação | Com lista de suspeitos | hu+8 es+3 dt-2 | O culpado era {chefe}. Arquivaram o caso.
> Comprar uma garrafa só para você | Com o seu nome | hu-2 sa+2 cc-2 | No dia seguinte, o nome estava riscado, e a garrafa, vazia.

@tr_ideiar | job w:1.4
T Apresentaram a sua ideia
D {colega} mostrou o seu plano na reunião, com os seus desenhos e o seu exemplo do caminhão de melancia. Aplaudiram.
> Perguntar, na frente de todos, sobre a parte que só você sabe | Sem levantar a voz | dt+9 cc+5 hu+4 es+3 | {colega} abriu a boca, fechou, e olhou para você. Todo mundo olhou para você.
> Conversar a sós, depois | Porta fechada | hu+3 dt+3 ca+2 >tr_ideia2@0.5-1.5 | {colega} pediu desculpa para o chão. Depois, para você.
> Guardar as próximas ideias no caderno | Da gaveta para a vida | rp+9 hu-4 | O caderno engordou. Um dia, ele vai ser útil.

@tr_ideia2 | seg job
T {colega} devolveu
D Na reunião de hoje, antes de começar, {colega} disse: “isto quem inventou não fui eu”. E apontou.
> Levantar e explicar o plano inteiro | A melancia incluída | dt+13 cc+8 hu+8 | Aprovaram. A melancia virou o símbolo do projeto.
> Dizer que foi trabalho dos dois | Generosidade também é estratégia | hu+7 dt+7 cc+4 f:bem | {colega} trouxe almoço para você por um mês.
> Só acenar | Você estava com a boca cheia | dt+5 hu+5 | Foi o aceno mais elegante da história da empresa.

@tr_festa | job m:11 w:1.6
T A festa da firma
D Tem um karaokê, um amigo secreto e uma pessoa do financeiro dançando em cima da mesa de som.
> Cantar com {chefe} | Dueto, sem ensaio | cc+13 hu+8 es+4 | {chefe} desafina do mesmo jeito que você. Virou um pacto.
> Sair cedo, sem se despedir | A arte de sumir | sa+4 hu+4 cc-3 | No dia seguinte, todo mundo jurava que você ficou até o fim.
? Dizer o que você pensa do salário | O microfone estava ali | 40es | sx+9 es+7 hu+6 | Riram, aplaudiram, e na segunda o assunto virou pauta. | cc-15 hu-5 | O microfone estava ligado no prédio inteiro.

@tr_elev | job
T Trinta andares com {chefe}
D O elevador parou entre o nono e o décimo. São vocês dois, uma planta e um silêncio.
> Falar do que melhoraria no trabalho | Você tem uma lista | cc+8 dt+6 ca+2 | {chefe} pediu para repetir o item quatro. Depois, anotou na mão.
> Perguntar da vida | Família, bicho, time | cc+12 hu+3 | {chefe} mostrou uma foto de um peixe chamado Roberto. Agora vocês têm um assunto.
> Conversar com a planta | Alguém precisa | hu+6 es+2 cc-2 | A planta é de plástico. {chefe} contou, com cuidado.

@tr_hora | job
T Pediram para você ficar até mais tarde
D De novo. São sete da noite, e a sua janta está a quarenta minutos daqui.
> Ficar, e resolver tudo | Só hoje. Como ontem | dt+9 cc+5 sa-5 hu-4 casa-4 f:trab | Às onze, apagaram a luz com você dentro.
> Dizer que hoje não dá | Com um sorriso | hu+6 casa+6 cc-5 | O mundo não acabou. A planilha também não.
> Combinar de trocar por uma folga | Por escrito | ca+3 dt+4 hu+3 ho+1 | {chefe} assinou sem ler. Você tirou a folga em uma terça de sol.

@tr_estag | job njob:1
T Chegou gente nova
D Tem vinte anos, uma mochila enorme e medo da impressora. Alguém precisa ensinar.
> Ensinar com calma | Como você queria que tivessem feito | f:ens*2 hu+6 dt+2 cc+3 >tr_estag2@4-9 | No fim da semana, a pessoa consertou a impressora. Ninguém nunca tinha conseguido.
> Dar o manual de duzentas páginas | Boa leitura | ca+1 dt+2 hu-2 | Leram o manual. Acharam onze erros. Todos seus.
> Mandar buscar a chave do estoque de vento | Tradição | hu+7 es+2 | Voltou com uma chave. Até hoje ninguém sabe o que ela abre.

@tr_estag2 | seg
T Quem você ensinou virou chefia
D A pessoa da mochila enorme agora tem sala com janela. Mandou uma mensagem: “lembra da impressora?”.
> Almoçar juntos | Você paga. Não, você | hu+10 ca+2 novo:Da_impressora | Brigaram pela conta, e a conta perdeu.
> Pedir uma indicação | É para isso que serve o tempo | hu+4 dt+6 cc+6 | O seu nome circulou em uma sala importante, na mesma frase que a palavra “confiança”.
> Mandar uma foto da impressora | Ela ainda existe | hu+8 es+2 | Está na sala nova, em um quadro.

@tr_greve | job
T Cruzaram os braços
D Metade das pessoas está na calçada, com cartazes escritos na pressa. {colega} guardou um cartaz para você.
> Ir para a calçada | O cartaz diz “preço da coxinha subiu, o salário não” | hu+7 f:bem*2 cc-9 sx+7 | Três dias de sol e violão. No quarto, assinaram um acordo.
> Entrar para trabalhar | Você precisa do salário | dt+6 cc+8 hu-7 | {colega} não jogou nada em você. Só olhou.
? Tentar juntar os dois lados | Uma mesa, café e uma lista | 45ca | dt+10 cc+8 sx+6 hu+8 es+3 | Saiu às três da manhã. Os dois lados reclamaram igual, então ficou justo. | hu-5 dt-2 | Os dois lados concordaram em uma coisa: que você não devia estar ali.

@tr_erro | job w:1.3
T O erro foi seu
D Ninguém percebeu ainda. Você percebeu às quatro da manhã, sentando na cama de uma vez.
> Contar logo cedo | Antes de alguém achar | cc+9 dt+3 hu+3 ca+2 | {chefe} ouviu, respirou e disse: “ainda bem que não fui eu que descobri”.
? Consertar sem ninguém ver | Você tem duas horas | 50ca | dt+7 hu+4 | Às oito e cinquenta, estava tudo no lugar. Suas mãos tremeram até o almoço. | cc-12 dt-6 hu-5 | {chefe} estava atrás de você fazia dez minutos.
> Esperar para ver | Talvez não seja nada | hu-6 dt-5 | Era alguma coisa. Virou uma reunião com o seu nome no título.

@tr_ferias | job c:700
T As suas férias venceram
D São trinta dias. {chefe} perguntou se você não quer “vender” a metade.
> Tirar os trinta | E desligar o telefone | hu+14 sa+9 casa+9 dt-3 f:via | No décimo dia, você parou de sonhar com o trabalho. No vigésimo, esqueceu a senha.
> Vender a metade | O dinheiro cai bem | c+1 hu+4 cc+4 | Quinze dias de rede, e uma geladeira nova.
> Adiar mais uma vez | Tem muita coisa para entregar | dt+5 sa-6 hu-6 casa-4 | Ninguém agradeceu. Nem perceberam que você podia ter ido.

@tr_rival | job njob:<4
T A vaga é uma só
D {colega} também quer. Vocês almoçam juntos há dois anos. Hoje, o almoço foi quieto.
> Disputar, limpo e de frente | Que ganhe o melhor trabalho | dt+10 hu+3 ca+2 | Vocês apertaram as mãos antes da reunião. Apertaram depois também.
> Torcer por {colega} | Precisa mais do que você | hu+8 f:bem*2 cc-2 | {colega} chorou no corredor. Você ganhou uma amizade maior que uma sala.
? Contar para {chefe} um defeito de {colega} | É verdade. Ainda assim | 40es | dt+9 cc+4 hu-9 | Funcionou. O almoço agora é em outra mesa, sem companhia. | cc-13 hu-8 | {chefe} respondeu: “e o que você diz de mim?”.

@tr_nome | job
T Erram o seu nome há seis meses
D {chefe} chama você por um nome parecido. Já está no crachá, no e-mail e em um bolo de aniversário.
> Corrigir, com educação | Meio ano depois | cc+4 hu+5 | {chefe} ficou da cor de uma uva. Agora acerta, com uma pausa antes.
> Aceitar o nome novo | Duas identidades, um salário | hu+8 es+4 | A outra pessoa que você virou é ótima em reunião.
> Errar o nome de {chefe} também | Olho por olho | es+6 hu+7 cc-5 | {chefe} entendeu na quinta vez. Riu por dentro, você acha.

@tr_dorme | job sa:<50
T Você dormiu na reunião
D Acordou com catorze pessoas olhando e uma pergunta no ar. A pergunta era para você.
? Responder “depende” | Funciona em 60% dos casos | 55es | hu+7 dt+3 | Concordaram com a cabeça. Decidiram o que você supostamente disse. | cc-9 dt-4 | A pergunta era: “você está bem?”.
> Pedir desculpa e contar que não anda dormindo | A verdade, bocejando | cc+4 sa+6 hu+4 | {chefe} mandou você para casa. De táxi, por conta da empresa.
> Fingir que estava rezando | Amém | hu+8 cc-4 es+3 | {colega} disse amém junto. Isso é amizade.

@tr_cliente | job:loja,cozi,mecn,publ,advo
T A pior pessoa da fila
D Quer falar com quem manda, gravou tudo, e segura uma nota fiscal de 1987.
> Ouvir até o fim | São onze minutos | dt+7 cc+5 hu-3 ca+1 | No minuto dez, a pessoa contou que perdeu alguém na semana passada. Vocês ficaram em silêncio juntos.
? Resolver com humor | A fila está olhando | 50es | dt+9 hu+8 es+3 | A pessoa riu sem querer. A fila aplaudiu. | cc-8 hu-6 | A piada foi parar em uma carta de reclamação, entre aspas.
> Chamar {chefe} | Quem manda que mande | cc-4 hu+4 | {chefe} apareceu, ouviu quatro segundos e deu um desconto. Você teria dado também.

@tr_premio | job des:>66
T Funcionário do mês, sem foto
D Escolheram você. Na parede, colocaram uma moldura vazia, porque ninguém tinha uma foto sua.
> Tirar a foto com a pose mais séria possível | Para a posteridade | es+6 hu+7 cc+4 dt+3 | Ficou parecendo procurado. Todo mundo adorou.
> Colocar a foto da equipe inteira | Cabe | hu+8 cc+4 f:bem dt+4 | {colega} saiu de olho fechado. É a melhor parte.
> Pedir o prêmio em dinheiro | Moldura não paga aluguel | sx+5 cc-3 hu+3 | Deram um vale para a padaria. Durou até o fim do ano.

@tr_antigo | job njob:2
T O arquivo morto
D No porão da empresa, em uma caixa molhada, você achou a carta de demissão de quem ocupava a sua cadeira antes. Nunca foi entregue.
> Ler | Só a primeira página | hu-2 ca+4 rp+5 | “Eu ia sair para fazer uma coisa minha”, dizia. A data era de trinta anos atrás.
> Procurar a pessoa | Talvez ainda dê tempo | hu+9 f:bem*2 ca+2 >tr_antigo2@0.5-2 | Ela mora a seis quarteirões. Pediu a carta de volta, e riu até tossir.
> Guardar no mesmo lugar | Não é sua | hu+1 | Você subiu a escada pensando na sua própria gaveta.

@tr_antigo2 | seg
T A pessoa da carta fez a coisa dela
D Aos setenta e quatro anos, abriu uma loja de pipas. Convidou você para a inauguração. A carta está emoldurada.
> Ir, e soltar uma pipa | A sua subiu torta | hu+13 rp+7 sa+2 | “Não espera trinta anos”, ela disse, olhando para cima.
> Mandar flores e pensar na vida | A sua gaveta continua lá | hu+5 rp+8 ca+2 | Você abriu o caderno de ideias naquela noite. Escreveu até as duas.
> Comprar todas as pipas de peixe | Eram doze | hu+9 es+4 fam+4 | A rua inteira virou aquário no domingo.

@tr_teleg | job chef:<30
T {chefe} não gosta de você
D Não disse. Mas a sua mesa agora fica ao lado do banheiro, virada para a parede.
> Perguntar o que aconteceu | Com calma, de frente | cc+13 hu+3 ca+2 | Era um mal-entendido de 2 anos atrás, sobre um guarda-chuva.
> Trabalhar o dobro | Para ninguém ter o que dizer | dt+12 sa-5 hu-4 | {chefe} não disse nada. O que, nesse caso, é um elogio.
> Decorar a parede | Se é para olhar, que seja bonita | hu+9 es+6 cc-2 | Virou o lugar mais visitado do andar. {chefe} pediu para mudar para lá.

@tr_convite | job njob:1 des:>55
T Outra empresa ligou
D Falaram baixo, como em filme. Pagam mais. A sala tem uma máquina de sorvete.
> Usar o convite para pedir aumento | Pôquer | dt+2 sx+12 cc-6 | {chefe} cobriu a oferta, sem sorrir. Falou da máquina de sorvete também.
> Ir conhecer | Só olhar | hu+5 ca+2 rp+3 | O sorvete era de creme. Só de creme. Você ficou onde estava.
> Agradecer e contar para {chefe} | Lealdade, com testemunha | cc+12 dt+3 | {chefe} guardou essa informação em um lugar bom.

@tr_janela | job hu:<45
T Segunda-feira, oito e quinze
D Você parou na calçada, em frente ao prédio, e não conseguiu entrar. O porteiro acenou. Você acenou de volta.
> Dar uma volta no quarteirão e entrar | Um passo, depois outro | hu+4 sa+2 ca+1 | Na segunda volta, o porteiro trouxe um café. Vocês não falaram nada.
> Ligar, e dizer que hoje não vai | Verdade, sem inventar febre | hu+11 sa+5 cc-3 | Você passou a manhã em um banco de praça. Um pombo fez companhia, sem fazer perguntas.
> Escrever a carta de demissão, e guardar no bolso | Só para saber que ela existe | hu+7 rp+4 | O bolso ficou mais pesado, e você, mais leve.

@tr_reuniao | job
T Uma reunião para marcar uma reunião
D São nove pessoas, um quadro branco e uma caneta que não escreve. Já se passaram duas horas.
> Desenhar um jogo no canto do caderno | Discretamente | rp+8 hu+6 dt-1 tg+.05 | {colega} viu, pegou outra caneta e colocou um inimigo na sua fase.
> Levantar e resumir tudo em três frases | Alguém precisa | dt+9 cc+6 ca+2 | Silêncio. Depois, nove pessoas se levantaram ao mesmo tempo, com gratidão.
> Concordar com tudo | Hum-hum | hu-2 cc+3 | Você agora é responsável por três comissões. Não sabe de quê.

@tr_chuvac | job
T O teto caiu em cima da sua mesa
D Foi de noite, ninguém se machucou. O seu computador agora tem um pedaço de gesso no lugar da tela.
> Trabalhar no corredor | Com a cadeira de rodinhas | dt+6 hu+4 cc+4 | Todo mundo que passa conversa. Você nunca soube tanto sobre a empresa.
> Trabalhar de casa por um mês | De meia | hu+9 sa+3 casa+7 dt+2 | O cachorro do vizinho participou de todas as reuniões.
> Pedir uma sala nova | Já que caiu | cc-2 dt+2 es+4 hu+5 | Deram a sala do depósito. Tem uma janela. Ninguém sabia que tinha uma janela.

@tr_familiaj | job fil:1
T Leve os filhos para o trabalho
D Hoje pode. {chefe} preparou um discurso. Ninguém preparou os filhos.
> Mostrar tudo, e deixar perguntar | Inclusive a sala do cofre | fil+14 hu+9 cc+3 | “Você passa o dia inteiro aqui?” A pergunta ficou com você a semana toda.
> Deixar com {colega} e ir à reunião | Quinze minutos | dt+4 fil+3 hu+2 | {colega} aprendeu três jogos e perdeu os três.
> Passar o dia na cantina | Bolo, suco e desenho em guardanapo | fil+17 hu+10 dt-5 | O melhor dia de trabalho da sua vida. Você não trabalhou.

@tr_aposc | job a:50-70
T Quem senta ao lado vai se aposentar
D Trinta e um anos na mesma cadeira. {colega2} está guardando tudo em uma caixa de sapato, e a caixa está quase vazia.
> Pedir para contar as histórias | Uma tarde inteira | hu+7 ca+4 rp+5 f:bem | A melhor era a do cavalo que entrou na recepção em 1974.
> Organizar uma despedida | Com lista de assinaturas | hu+10 cc+5 f:bem | Todo mundo assinou, inclusive gente de outras empresas.
> Ficar com a planta | Alguém tem que cuidar | hu+5 hb:jardim+5 | A planta tem trinta e um anos também. Ela não aceitou bem a mudança de mesa.

@tr_segredoc | job
T {colega} contou um segredo
D Está indo embora na sexta, para abrir uma sorveteria. Pediu para você não falar para ninguém. {chefe} acabou de perguntar se está tudo bem com a equipe.
> “Está tudo ótimo” | Sua boca é um túmulo | hu+5 cc-1 f:bem >tr_sorvete@1-3 | {colega} mandou um bilhete: “devo um sorvete”.
> Contar, para {chefe} se preparar | A empresa agradece | cc+9 dt+3 hu-8 | {colega} soube. Na sexta, abraçou todo mundo, menos você.
> Derrubar o café na mesa | Mudar de assunto é uma arte | hu+7 es+2 >tr_sorvete@1-3 | {chefe} foi buscar um pano. O segredo ficou seco.

@tr_sorvete | seg
T A sorveteria abriu
D Fica em uma esquina, tem fila, e um sabor com o seu nome. É de limão com alguma coisa que ninguém adivinha.
> Provar todos | Por pesquisa | hu+13 sa-2 | São vinte e dois sabores. O melhor é o seu, claro.
> Perguntar como foi largar tudo | De verdade | ca+4 rp+8 hu+5 | “Os seis primeiros meses são horríveis. O sétimo é seu.”
> Pedir emprego | Vai que | hu+6 es+2 cc-2 | Riram os dois. Depois, ficaram em silêncio um segundo a mais do que uma piada pede.

@tr_madrug | sem job hu:<70 w:1.4
T O caderno na gaveta
D Você foi procurar uma pilha e achou o caderno de jogos. Ele abriu sozinho na página de uma fase que você tinha esquecido.
> Terminar a fase agora | Só cinco minutos | rp+11 hu+9 sa-3 | Amanheceu. A fase ficou difícil, justa e com um pato.
> Mostrar para {colega} no almoço | Entre um prato e outro | rp+6 hu+7 cc+1 | {colega} parou de comer. “E o que acontece se a pessoa for pela esquerda?”
> Fechar a gaveta | Ainda não | hu-4 rp+2 | A gaveta ficou meio aberta. Gavetas são assim.

@tr_anunc | sem a:22-60 w:1.2
T Você jogou o jogo que tinha imaginado
D Outra pessoa fez. Está nas lojas, tem o castelo, o peixe com asas e o final que você escreveu em um guardanapo.
> Jogar até o fim | Com um nó na garganta | rp+9 hu-2 ca+2 | O final deles era pior. O seu ainda está no guardanapo.
> Escrever para quem fez | Uma carta longa | rp+7 hu+7 | Responderam: “a gente também teve a ideia em um guardanapo. O que você está esperando?”
> Usar a raiva | Ela serve para alguma coisa | rp+13 sa-2 | Em um mês, você encheu quarenta páginas.

@tr_vizinhog | sem a:20-55
T Uma criança do prédio quer aprender a fazer jogos
D Ouviu dizer que você entende. Trouxe um caderno, um lápis sem ponta e uma ideia com setenta e quatro inimigos.
> Ensinar aos sábados | Na mesa da cozinha | f:ens*2 rp+7 hu+9 >tr_vizinhog2@6-11 | No terceiro sábado, eram quatro crianças. No quinto, faltou cadeira.
> Fazer o jogo juntos, em papel | Setenta e quatro peças de botão | rp+9 hu+8 | Vocês testaram no corredor. A síndica ficou em segundo lugar.
> Dar o seu livro antigo | Com as anotações | rp+3 hu+5 f:bem | O livro voltou anos depois, com outras anotações. Melhores.

@tr_vizinhog2 | seg
T Quem aprendeu na sua cozinha fez um jogo de verdade
D Está na televisão, em uma entrevista. Perguntaram onde aprendeu. A resposta foi o seu endereço.
> Ligar para dar parabéns | Você tem o número de cor | hu+14 f:ens rp+6 | “Os inimigos são setenta e quatro”, disse a voz. “Eu nunca tirei nenhum.”
> Comprar dez cópias | Para dar no Natal | hu+10 fam+4 amg+4 | No fim do jogo tem uma mesa de cozinha. É a sua.
> Limpar a mesa e pegar o caderno | A inveja boa | rp+15 hu+7 | O lápis estava com ponta desta vez.

@tr_desemp | sem !job !apo !fac w:2.4
T Terça-feira, dez da manhã
D Todo mundo está no trabalho. Você está no parque, com um jornal aberto na página de vagas e um sanduíche.
> Mandar dez currículos | Hoje mesmo | hu+4 ca+2 ho-1 | Três voltaram. Um deles tinha uma mancha de café que não era sua.
> Aproveitar o sol | Ele também está de graça | hu+9 sa+4 | Um senhor ensinou você a jogar bocha. Amanhã tem revanche.
> Aceitar um trabalho de um dia | Fantasia de pastel, na porta da pastelaria | hu+6 es-2 hb:cozinha+2 vaga:cozi | Você foi o melhor pastel que eles já tiveram. Chamaram para ficar, sem a fantasia.

@tr_apo1 | apo w:1.6
T Segunda-feira, e nada para fazer
D Você acordou às seis, vestiu a roupa de trabalho e só percebeu na porta.
> Ir até lá, para tomar um café | Só visita | hu+7 amg+4 | Já tem outra pessoa na sua cadeira. Ela ajustou a altura.
> Voltar para a cama | Um luxo novo | hu+8 sa+4 | Você dormiu até as nove, e acordou com culpa. A culpa passou na quarta.
> Fazer uma lista de tudo o que ficou para depois | São quatro folhas | rp+9 ca+3 hu+6 | O item um está sublinhado três vezes. É um jogo.

@tr_apo2 | apo a:62-90 c:1400
T Pediram para você voltar por um mês
D O sistema antigo quebrou, e só você sabe onde ele guarda as coisas.
> Voltar, com horário e preço seus | Doce | c+1 hu+10 ca+3 | Você resolveu em dois dias. Passou os outros vinte e oito contando histórias.
> Ensinar pelo telefone | De pijama | hu+7 f:ens ca+2 | “Tem um botão atrás do armário.” Silêncio. “Achei”, disseram, emocionados.
> Dizer que esqueceu | Você lembra de tudo | hu+9 es+2 | Desligou, sorriu e voltou para a rede.

@fc_grupo | fac w:1.6
T Trabalho em grupo
D São cinco nomes na capa. Um trabalhou. Adivinhe qual.
> Fazer tudo sem reclamar | De novo | ca+5 hu-5 sa-2 | Nota nove. Os outros quatro comemoraram muito.
> Tirar os nomes da capa | Coragem | es+4 hu+5 ca+3 | Três ficaram sem falar com você. O quarto disse “justo”, e fez o próximo inteiro.
> Dividir por talento, com prazo | Você organiza, eles fazem | ca+4 hu+6 f:ens | Ficou melhor do que se você tivesse feito. Doeu admitir.

@fc_prova | fac
T A prova é amanhã
D Você tem doze capítulos, uma garrafa térmica e nove horas.
> Virar a noite | Capítulo por capítulo | ca+5 sa-6 hu-2 | Caiu o capítulo doze. Você tinha dormido no onze.
> Dormir e confiar | O cérebro também estuda dormindo | sa+4 hu+4 ca+2 | Passou raspando, com cara de quem dormiu bem.
> Estudar com a pessoa mais inteligente da sala | E levar bolo | ca+6 hu+7 novo:Da_faculdade | Ela explicou tudo em uma hora. Vocês passaram o resto comendo e falando da vida.

@fc_velho | fac a:35-80 w:1.6
T Confundiram você com quem dá aula
D Primeira aula. A turma inteira levantou quando você entrou. Alguém pegou o caderno.
> Dar cinco minutos de aula | Por que não? | es+6 hu+11 | Anotaram tudo. Quem dá aula de verdade chegou, sentou no fundo e gostou.
> Explicar e sentar na primeira fila | Com caneta nova | hu+7 ca+4 | No fim do ano, metade da turma estudava na sua casa.
> Sentar atrás, com vergonha | Era para ser discreto | hu-2 ca+3 | Perguntaram a sua opinião em toda aula. Você tinha uma.

@pr_prog | job:prog w:1.7
T Funciona, e ninguém sabe por quê
D Tem uma linha no código com um aviso: “não apague”. Quem escreveu saiu há onze anos.
? Apagar | Sexta-feira, cinco da tarde | 35ca | dt+14 hu+9 ca+4 | Nada quebrou. O sistema ficou três vezes mais rápido. Bateram palma de pé. | dt-12 cc-8 sa-4 hu-6 | A folha de pagamento virou uma receita de bolo. Literalmente.
> Entender primeiro | Um mês de detetive | ca+6 dt+5 tj+.1 rp+4 | A linha guardava a data de aniversário de alguém. O sistema inteiro dependia disso.
> Escrever outro aviso embaixo | “É sério” | hu+6 dt+1 | Agora são dois avisos. Daqui a onze anos, serão três.

@pr_prog2 | job:prog
T A máquina pediu ajuda
D Às três da manhã, o servidor ligou para você. Só para você. Diz que está com febre.
> Ir até lá, de pijama | Heroísmo com pantufa | dt+11 cc+7 sa-4 | Era o ventilador. Você assoprou. Voltou a funcionar.
> Resolver pelo telefone | Com {colega}, que chora | dt+6 ca+3 hu+2 | “Aperta o botão vermelho.” “Todos são vermelhos.”
> Desligar o telefone | Até às oito, o mundo espera | sa+5 hu+5 dt-7 cc-4 | O mundo esperou. {chefe}, não.

@pr_dese | job:dese w:1.7
T “Deixa o logotipo maior”
D É a nona vez. O logotipo já ocupa a página, a mesa e uma parte da sua alma.
> Fazer do tamanho de um prédio | Literalmente | es+8 hu+8 dt+6 tg+.1 | Pintaram no prédio. Ganhou prêmio. O cliente pediu um pouco maior.
> Explicar por que está certo assim | Com três exemplos | ca+3 dt+5 cc+3 | Entenderam. Pediram para trocar a cor por “um azul mais feliz”.
> Aumentar e ir para casa | A vida é curta | hu+4 dt+2 sa+2 | No jantar, você colocou o prato bem no centro da mesa, sem pensar.

@pr_dese2 | job:dese
T O papel em branco ganhou
D Três dias olhando para ele. Ele não piscou.
> Desenhar com a outra mão | Fica torto, e vivo | tg+.15 rp+6 hu+7 dt+3 | Escolheram o torto. Agora você tem um estilo.
> Sair para desenhar gente no ônibus | Linha circular, o dia inteiro | tg+.12 hu+8 es+3 | Um menino pediu o desenho dele. Você ficou com a cópia.
> Copiar o seu próprio trabalho antigo | Tecnicamente, não é crime | dt+3 hu-4 | {chefe} disse que lembrava alguma coisa. Lembrava você, há cinco anos.

@pr_musi | job:musi w:1.7
T Casamento, terceira música
D A noiva pediu uma que ninguém da banda conhece. O avô dela já está no meio da pista, esperando.
? Tocar de ouvido | Ela cantarola, vocês seguem | 48es | hu+12 dt+9 ts+.12 es+4 | O avô dançou com os olhos fechados. Era a música do casamento dele. | hu-4 dt-3 | Saiu uma marcha. O avô marchou, com muita dignidade.
> Pedir para o avô cantar | Vocês acompanham | hu+13 dt+7 f:bem | A voz falhou no refrão. Cento e vinte pessoas completaram.
> Tocar a de sempre | Todo mundo gosta | dt+2 hu+1 | Gostaram. O avô voltou para a cadeira.

@pr_musi2 | job:musi
T O ônibus da turnê quebrou
D No meio do nada, com um sol enorme. Faltam seis horas para o show e trezentos quilômetros.
> Fazer o show ali mesmo | Para quem parar | hu+13 es+7 dt+5 sg+15 | Pararam quarenta carros, um padre e um circo. Foi o melhor show do ano.
> Pedir carona, um em cada carro | Com o instrumento no colo | hu+8 dt+8 | Chegaram em seis caminhões diferentes, na ordem da formação.
> Consertar o ônibus | Você viu isso em um filme | hb:mecanica+6 dt+3 sa-2 | Era a correia. Você usou uma corda de violão.

@pr_jorn | job:jorn w:1.7
T Uma pista
D Um envelope por baixo da porta: três fotos, um recibo e a frase “olha com calma”. O nome do recibo é o de quem paga os anúncios do jornal.
? Investigar, e publicar | Quatro meses, em silêncio | 50ca | dt+16 es+7 hu+8 ca+4 cc-3 f:bem*2 | Primeira página. Três pessoas renunciaram. Alguém deixou outro envelope na semana seguinte. | dt-6 cc-10 hu-5 | Faltava uma prova. A matéria morreu na mesa de {chefe}.
> Levar para {chefe} | Quem decide é a chefia | cc+7 dt+2 hu-3 | {chefe} trancou na gaveta, disse “vamos ver”. A gaveta continua trancada.
> Queimar | Você tem família | hu-10 sa+1 | O cheiro do papel ficou na cozinha por uma semana.

@pr_jorn2 | job:jorn
T Entrevista com uma vaca
D Ela ganhou um concurso. O dono não quer falar. A vaca olha para você.
> Publicar as respostas da vaca | “Mu”, disse, depois de pensar | hu+12 es+6 dt+7 th+.1 | Foi a matéria mais lida do ano. Mandaram cartas para ela.
> Entrevistar a veterinária | Alguém fala | dt+4 ca+2 | Ela tinha uma história ótima sobre outra vaca.
> Devolver a pauta | Você estudou para isso? | cc-6 hu+3 | Mandaram {colega}. {colega} ganhou um prêmio com a vaca.

@pr_ator | job:ator w:1.7
T Você esqueceu a fala
D Seiscentas pessoas. Um silêncio que tem peso. A outra pessoa em cena olha para você com carinho e pânico.
? Inventar | Alguma coisa vai sair | 52es | es+9 hu+10 dt+10 | Saiu uma frase tão boa que entrou no texto. O autor diz que sempre esteve lá. | dt-7 hu-5 | Você disse a fala de outra peça. Com muita emoção.
> Chorar | Serve para quase tudo | dt+5 es+4 hu+3 | A crítica chamou de “a pausa mais corajosa da temporada”.
> Sair de cena com calma | Pela porta errada | hu+4 dt-3 | Era o armário do cenário. Você ficou lá até o fim do ato.

@pr_ator2 | job:ator
T O papel é de árvore
D É uma árvore importante. Ela fica no palco as duas horas inteiras, e no fim cai.
> Aceitar, e estudar árvores | Três semanas no parque | dt+10 es+5 hu+7 ca+2 | Na queda, a plateia gritou. Uma senhora levou um galho para casa.
> Pedir uma fala | Uma só | es+4 cc-2 dt+3 | Deram um suspiro. Você ensaiou quarenta suspiros.
> Recusar | Você tem o seu orgulho | hu+2 dt-5 | Quem fez a árvore está em uma novela agora.

@pr_cozi | job:cozi w:1.7
T A crítica gastronômica está na mesa sete
D De peruca, com um caderno no colo. Pediu o prato que acabou.
? Inventar um prato com o que sobrou | Você tem quatro ingredientes e nove minutos | 48ca | hb:cozinha+9 dt+14 hu+10 es+4 | “Não sei o que era. Quero de novo.” Está emoldurado na cozinha. | dt-8 hu-6 cc-5 | Ela escreveu uma palavra só. A palavra foi “corajoso”.
> Contar a verdade e oferecer a comida da equipe | Arroz, ovo e farofa | dt+9 hu+8 hb:cozinha+3 | Ela comeu na cozinha, em pé, sem a peruca. Ficou até fechar.
> Mandar o garçom resolver | A sua mão está tremendo | cc-4 hu-3 | O garçom resolveu. Hoje ele é o dono do restaurante em frente.

@pr_cozi2 | job:cozi
T Onde está o sal?
D Sexta-feira, casa cheia, e alguém trocou os potes. Já saíram onze pratos doces que deviam ser salgados.
> Dizer que é o prato do dia | Peixe caramelado | es+6 hu+9 dt+4 | Virou o mais pedido da casa. Ninguém conta a verdade.
> Refazer tudo | Onze desculpas | dt+7 cc+5 sa-3 | A última mesa esperou uma hora, e deixou a maior gorjeta.
> Descobrir quem foi | Agora | cc+2 hu-5 dt-2 | Foi você. Às sete da manhã, com sono.

@pr_loja | job:loja w:1.7
T A loja está vazia
D Quinta-feira, chuva, e o manequim parece mais animado do que você.
> Trocar a vitrine inteira | Com o que tiver no estoque | dt+11 es+6 hu+6 | Um manequim lendo para outro. As pessoas param, e algumas entram.
> Ligar para quem não vem há tempo | Uma por uma | dt+8 cc+5 hu+4 | Dona Marlene chorou. Achava que ninguém lembrava dela. Comprou quatro lençóis.
> Conversar com o manequim | Ele ouve bem | hu+7 rp+3 | {chefe} viu pela câmera. Mandou um bilhete: “ele também gosta de você”.

@pr_loja2 | job:loja
T Um menino quer comprar um presente com moedas
D São quarenta e três centavos. O presente é para a mãe. Ele aponta para o vaso mais caro.
> Completar do seu bolso | E fazer um laço | hu+13 f:bem*2 dt+1 | Ele voltou dez anos depois, de terno, e comprou outro vaso. Sem pedir desconto.
> Mostrar o que cabe em quarenta e três centavos | Um botão dourado | hu+9 dt+3 es+2 | Ela usa como broche. Você viu, na feira.
> Explicar o valor do dinheiro | É importante | hu-7 dt+2 | Ele agradeceu, contou as moedas e saiu. O vaso ficou.

@pr_mecn | job:mecn w:1.7
T O barulho que só aparece com o dono
D Na oficina, o motor canta. Basta o dono sentar, e ele faz “tac”.
> Andar com o dono por uma tarde | O “tac” vai aparecer | hb:mecanica+8 dt+9 hu+6 | Era a chave dele batendo no painel. Você cobrou um café.
> Trocar tudo | Alguma peça é | dt+2 cc+4 hu-3 | O “tac” continua. O carro agora é novo.
> Dizer que o carro gosta de atenção | Diagnóstico | hu+8 es+4 dt+3 | O dono passou a conversar com o carro. O barulho parou.

@pr_mecn2 | job:mecn
T Um carro de 1951
D Estava em um galpão, embaixo de galinhas. A neta quer que ele ande no casamento dela, em um mês.
? Aceitar | Trinta noites | 52ca | hb:mecanica+13 dt+12 hu+13 sa-4 | Ele andou. Uma galinha foi junto, no banco de trás, por decisão própria. | hb:mecanica+8 dt+2 hu+2 sa-4 | Ele parou na porta da igreja. Exatamente na porta. Disseram que foi de propósito.
> Ensinar a neta a consertar com você | O casamento e o carro, no mesmo mês | hb:mecanica+9 f:ens hu+11 dt+6 | Ela casou com graxa na unha. Fez questão.
> Recusar, com sinceridade | Um mês não dá | hu-2 ca+1 | Ela agradeceu. O carro voltou para as galinhas.

@pr_prof | job:prof w:1.8
T A última carteira
D Alguém dorme todo dia, na última carteira, desde o começo do ano. Hoje, desenhou uma coisa linda enquanto dormia, ou quase.
> Sentar ao lado, sem falar de nota | No recreio | f:ens*2 hu+9 dt+3 >pr_prof3@5-10 | Trabalha de madrugada, na padaria do tio. Vocês combinaram outro jeito de entregar as tarefas.
> Pendurar o desenho na parede | Sem perguntar | hu+7 f:ens dt+4 | No dia seguinte, tinha outro desenho embaixo da sua porta.
> Seguir a matéria | São quarenta na sala | dt+3 hu-5 | Em junho, a última carteira ficou vazia.

@pr_prof3 | seg
T “Lembra de mim?”
D Era a pessoa da última carteira. Tem uma padaria com três filiais e uma parede coberta de desenhos.
> Lembrar do desenho exato | Era um navio | hu+17 f:ens | O navio está lá, no centro da parede, com o durex daquela época.
> Não conseguir falar | A garganta fechou | hu+15 | Trouxeram um sonho recheado. Os dois sentidos valem.
> Perguntar se ainda dorme pouco | Você, com a mesma preocupação | hu+13 fam+2 ca+2 | “Agora durmo”, foi a resposta. “Contratei o meu tio.”

@pr_prof2 | job:prof
T O diário de classe sumiu
D Com todas as notas do bimestre. A turma está quieta demais.
> Fazer uma caça ao tesouro | Quem achar ganha um ponto | hu+10 f:ens dt+5 rp+4 | Estava dentro do piano. Com as notas arrumadas para cima, todas.
> Aplicar outra prova | Surpresa | dt+4 hu-3 cc+2 | O diário apareceu em onze segundos.
> Deixar a turma dar as próprias notas | Um experimento | hu+7 ca+4 f:ens es+2 | Foram mais duros do que você. Duas pessoas se reprovaram.

@pr_bomb | job:bomb w:1.8
T Um gato no telhado
D Não é uma emergência. Mas tem uma menina na calçada segurando uma caixa de areia e a esperança inteira.
> Subir | A escada range | f:bem*2 hu+12 dt+5 sa+1 | O gato desceu sozinho quando você chegou lá em cima. Você, não.
> Ensinar a chamar com sardinha | Técnica oficial | f:bem hu+8 ca+2 | Desceram seis gatos. Um era o dela.
> Seguir para o próximo chamado | A cidade é grande | dt+4 hu-4 | O gato passou a noite lá. De manhã, a menina mandou um desenho para o quartel mesmo assim.

@pr_bomb2 | job:bomb w:1.4
T Fumaça no quarto andar
D Alguém gritou que tem um senhor no 42. A escada está quente. {colega} olhou para você.
> Entrar com {colega} | Um segura o ombro do outro | f:bem*3 dt+13 sa-7 hu+9 cc+6 | O senhor saiu enrolado em um cobertor, com um passarinho na gaiola. O passarinho cantou na calçada.
> Usar a escada de fora | Mais lento, mais seguro | f:bem*2 dt+9 hu+7 sa-1 | Ele estava na janela, muito calmo. Tinha feito a mala.
> Esperar o reforço | É o que o manual manda | dt+5 hu-4 ca+2 | O reforço chegou em quatro minutos. Foram os mais longos da sua vida. Todo mundo saiu bem.

@pr_publ | job:publ w:1.7
T Falta um carimbo
D Um senhor espera há sete meses por um papel. O papel está pronto. Falta o carimbo da sala 9. A sala 9 não existe desde a reforma.
> Inventar a sala 9 | Uma placa, uma porta, um carimbo | f:bem*2 hu+13 es+5 dt+6 | Hoje a sala 9 atende às quartas. Tem fila, e funciona melhor que as outras.
> Subir até a direção | Oito andares, sem elevador | dt+8 cc+4 sa+2 f:bem | “Quem criou essa regra?” Ninguém sabia. Acabaram com ela.
> Pedir para voltar amanhã | É o que está escrito | hu-7 dt+1 | Ele agradeceu com educação. Foi o pior de tudo.

@pr_publ2 | job:publ
T O sistema está fora do ar
D Desde terça. São cento e doze senhas na mão de cento e doze pessoas.
> Atender à mão, no caderno | Letra bonita | dt+10 f:bem*2 sa-2 hu+6 cc+4 | Às seis, faltavam três. Vocês comeram bolo juntos, os quatro.
> Organizar uma roda de histórias na fila | Tempo é o que não falta | hu+10 es+4 f:bem | Saíram dois namoros e uma sociedade de lanchonete.
> Colocar um aviso na porta | “Voltamos já” | hu-3 dt-3 sa+3 | Alguém escreveu embaixo: “desde quando?”.

@pr_espo | job:espo w:1.9
T Pênalti, aos quarenta e sete
D O estádio inteiro prendeu a respiração. A bola está no lugar. Quem bate é você.
? No canto, com força | O treino de sempre | 58sa | dt+16 hu+15 es+8 sg+20 | O barulho veio antes de você ver a rede balançar. | dt-11 hu-13 | Na trave. O som da trave mora em você até hoje.
? De cavadinha | No meio do gol, devagar | 42es | dt+20 hu+18 es+14 sg+35 | O goleiro pulou para o futuro. A bola entrou andando. | dt-17 hu-15 es-4 | O goleiro ficou parado. Segurou a bola como quem segura um bebê.
> Dar a bola para {colega} | É a despedida dos campos | hu+10 f:bem*2 cc+4 | {colega} chorou antes, durante e depois. A bola entrou.

@pr_espo2 | job:espo
T O joelho estalou
D No treino, sem ninguém por perto. Um som pequeno, como o de um galho.
> Parar e tratar direito | Seis meses fora | sa+8 dt-7 hu-4 | Você aprendeu a andar de novo, a cozinhar e a perder no dominó.
? Jogar assim mesmo | É a final | 38sa | dt+13 hu+11 sa-10 | Noventa minutos de dor, e uma medalha que pesa mais que as outras. | sa-22 dt-10 hu-8 dz:joelho | Você saiu de maca, acenando.
> Contar só para {colega} | E pedir para cobrir | dt+1 sa-2 hu+2 | {colega} correu por duas pessoas. Ninguém percebeu, menos quem entende.

@pr_cien | job:cien w:1.7
T O resultado deu errado de um jeito interessante
D Era para ficar azul. Ficou azul, e começou a cantarolar.
> Anotar tudo e repetir | Trezentas vezes | ca+6 dt+12 rp+8 hu+6 | Na trezentos e um, cantarolou de novo. Vão dar o seu nome para isso.
> Mostrar para {colega} | Antes de lavar o tubo | dt+7 hu+8 rp+4 | {colega} afinou o violão pelo tubo de ensaio.
> Jogar fora e recomeçar | O projeto era sobre a cor | dt+2 hu-5 | Dois anos depois, alguém ganhou um prêmio com um líquido que canta.

@pr_cien2 | job:cien
T Cortaram a verba
D Sobrou dinheiro para três meses, ou para três meses sem café.
> Ficar sem café | A ciência em primeiro lugar | dt+8 hu-6 sa+2 rp+3 | Descobriram uma coisa enorme. Ninguém teve forças para comemorar.
> Abrir o laboratório para crianças, aos domingos | Com ingresso | f:ens*3 hu+10 dt+6 cc+5 | O vulcão pagou o ano inteiro. Uma menina de sete anos achou um erro no cálculo.
> Escrever para uma fundação do outro lado do mundo | Quarenta páginas | ca+4 dt+7 | Responderam sim, com um selo de baleia.

@pr_medi | job:medi w:1.8
T Plantão, quatro da manhã
D Uma mulher segura a sua mão e pergunta se vai ficar tudo bem. Você ainda não tem o exame.
> “Eu vou ficar aqui até a gente saber” | É a verdade | f:bem*2 hu+9 dt+7 | O exame chegou às seis. Estava tudo bem. Ela já tinha dormido, sem soltar a sua mão.
> “Vai, sim” | Ela precisa ouvir | f:bem hu+3 dt+3 | Ela acreditou. Você passou as duas horas seguintes torcendo.
> Chamar outra pessoa | Tem mais nove na fila | dt+5 hu-6 sa-1 | A fila andou. A pergunta ficou.

@pr_medi2 | job:medi
T Um paciente pagou com uma galinha
D Viva. Com um laço. Ele mora longe e não tinha outra coisa.
> Aceitar, com honra | Ela já tem nome | pet:galinha hu+14 f:bem | Ela dorme na sala dos médicos. A pressão da equipe baixou.
> Agradecer e dizer que já está pago | Ele vai precisar dela | hu+10 f:bem*2 | Ele voltou um mês depois. Com ovos.
> Pedir para {colega} ficar com ela | Você mora em apartamento | hu+6 cc+1 | {colega} manda fotos toda semana. A galinha está ótima, e tem opiniões.

@pr_advo | job:advo w:1.7
T A pessoa que você defende contou a verdade
D Agora você sabe. Amanhã tem que levantar e falar por ela, diante de todo mundo.
> Defender com tudo o que a lei permite | É o seu trabalho | dt+13 cc+7 hu-8 ca+3 | Ganhou. Ninguém comemorou no carro.
> Convencer a pessoa a contar também para o juiz | A noite inteira | dt+6 hu+9 f:bem*2 ca+3 | A pena foi menor. A pessoa mandou um cartão de Natal, todos os anos.
> Sair do caso | Tem outro nome na lista | hu+4 dt-7 cc-7 | {chefe} não perguntou o motivo. Só trocou a pasta de mão.

@pr_advo2 | job:advo
T A causa da árvore
D Dona Ofélia quer processar a prefeitura em nome de uma mangueira. Trouxe a mangueira em fotos, desde 1939.
> Aceitar, de graça | Nome da cliente: Mangueira | f:bem*2 hu+14 es+5 dt+3 | O juiz foi visitar a cliente. Comeu uma manga. Causa ganha.
> Encaminhar para um acordo | Uma placa e uma cerca | dt+7 ca+2 hu+5 | A placa diz “não cortar”. Dona Ofélia dorme melhor.
> Explicar que árvore não é gente | Com o código na mão | dt+2 hu-5 | “Nem empresa”, respondeu dona Ofélia. Você pensou nisso a semana inteira.
`);
