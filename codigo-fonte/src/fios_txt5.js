/* Quarto lote: o dia a dia do estúdio, dos amigos e do amor, visto pelas pessoas deste mundo */
const CENA_T4=`
@v_porta|f|n0 volta|9|porta;abraco;mala;choro
T {A} voltou // A campainha tocou, e era {A}
D Anos sem notícia. Na porta, a mesma cara com mais linhas, e uma mala menor. “Eu ia explicar na carta. Aí a carta ficou com nove páginas.”
> Abrir a porta inteira | A explicação pode esperar | c+22 hu+8 | {A} entrou, olhou em volta e disse: “você mudou a mesa de lugar”. ~abriu a porta para {A}, depois de tanto tempo
> Pedir as nove páginas | Uma por uma | c+8 sab? ca+3 | {quase}
> Ficar na porta | Doeu, e ainda dói | c-10 t+14 | Conversaram ali mesmo, em pé, até a luz do corredor apagar três vezes.
@v_foto|f|n0 volta|9|aero;aceno;retrato;susto
T {A} estava na fila ao lado // Um rosto que você achou que não ia ver de novo
D Você demorou para ter certeza. {A} teve certeza antes. “Eu passei em {cA} três vezes, só para ver se você aparecia.” Agora quer {quer}, {pq}.
> Perder a viagem | O resto espera | c+20 hu+6 g-1 | Vocês sentaram no chão, no meio das malas, e ninguém pediu licença. ~perdeu uma viagem para ouvir {A}
> Perguntar por que foi embora daquele jeito | Alguém precisa | t+10 c+6 sab? | {quase}
> Acenar de longe | Hoje, só isso | c-8 r+6 | {A} acenou também, com o papel do embarque na mão.
@x_sotaque|ef|!n0 dist|3|estudio;conversa;cafe;alegre
T Imitaram o sotaque de {A} // Uma piada que não teve graça
D Em {cA}, {cos}, e as pessoas falam cantado. Alguém imitou na copa. {A} riu primeiro, e parou de rir primeiro também.
> Pedir que {A} ensine uma frase de lá | Para todo mundo | c+16 hu+4 | Hoje a equipe inteira usa a frase, no lugar errado. {A} corrige com carinho. ~aprendeu a falar como {A}
> Chamar a atenção de quem imitou | Em particular | c+10 t+4 ca+2 | Pediu desculpas com {com}. Funcionou melhor do que palavras.
> Deixar passar | Foi só uma piada | c-14 r+8 | {A} passou a falar menos. Ninguém reparou, e isso foi o pior.
@x_noite|e|!n0|3|estudio;trabalha;tv;cansado
T A luz de {A} ainda está acesa // Duas da manhã no {est}
D O prédio inteiro escuro, e uma janela. {A} não está trabalhando no jogo. Está trabalhando em {quer1}, com o computador daqui.
> Levar um café e perguntar como vai | Sem falar do computador | c+20 d+12 | {A} mostrou tudo. Você ficou até as quatro. ~levou café para {A} às duas da manhã
> Oferecer o computador para levar para casa | É um dos velhos | c+14 d+16 cx-1 | {A} carregou no colo, no ônibus, como se fosse um filho.
> Apagar a luz geral | Sem querer querendo | c-18 t+12 r+8 | Perdeu três horas de trabalho. Não disse nada. Você viu a cara.
@x_nota|e|!n0|3|estudio;le;jornal;raiva
T Uma crítica citou {A} pelo nome // Três linhas cruéis no jornal
D “Quem fez isto devia tentar outra profissão.” E o nome de {A}. O jornal é de {cB2}, e a pessoa que escreveu nunca fez um jogo.
> Ligar para o jornal | Com calma. Mais ou menos | c+14 fas+.1 t+6 | Desligaram na segunda frase. {A} ouviu a primeira do corredor. ~brigou com um jornal por causa de {A}
> Ler em voz alta, com voz de vilão | Até perder a força | c+16 hu+6 gas+4 | Na quarta leitura, {A} fez a voz melhor do que você.
> Dizer que tem um fundo de verdade | Pequeno | c-16 ca+3 d-4 | Tinha. {A} consertou exatamente aquilo, e não falou com você por um mês.
@x_crianca|e|!n0|3|estudio;aponta;bola;alegre
T Uma criança testou o jogo e só falou de {A} // O teste mais sincero do ano
D Jogou quarenta minutos sem piscar. Quando perguntaram do que mais gostou, apontou para uma parte pequena, feita por {A} em uma tarde, sem ninguém pedir.
> Aumentar essa parte | A criança manda | c+16 rp+8 hype+4 | Virou a melhor fase. A criança está nos créditos, com o apelido. ~deixou uma criança escolher a parte de {A}
> Contar para {A}, palavra por palavra | Inclusive o “uau” | c+20 | {A} pediu para repetir o “uau”.
> Anotar e seguir o plano | O plano é o plano | c-6 gas+2 | Você guardou o papel. Ele aparece toda vez que você procura outra coisa.
@x_elevador|ef|!n0 B|3|estudio;briga;relogio;susto
T O elevador parou com {A} e {B} lá dentro // Quarenta minutos entre dois andares
D {B} {laco} {A}. Entraram sem se olhar. Do lado de fora, dava para ouvir: primeiro nada, depois tudo ao mesmo tempo, depois risada.
> Demorar para chamar ajuda | Está indo bem | AB+22 hu+6 r+4 | Saíram com um apelido cada, e ninguém explica de onde veio. ~demorou para tirar {A} e {B} do elevador
> Chamar logo | Pode faltar ar | AB+6 c+4 | Saíram no meio de uma frase. Estão devendo o resto.
> Mandar um bilhete pela fresta | “Aproveitem” | AB+16 hu+5 c+4 | Responderam no verso. Não dá para repetir aqui.
@x_emprestimo2|ef|!n0 r<60|3|porta;conversa;dinheiro;susto
T {A} pediu um dinheiro e não olhou para você // Um pedido olhando para o sapato
D “É pouco, e é a última vez.” Não disse para quê. {pistam2}
> Dar, sem perguntar | O sapato já disse bastante | g-3 c+16 r+8 din | {A} agradeceu ao sapato. ~emprestou dinheiro para {A} sem fazer pergunta
> Dar, e perguntar | As duas coisas | g-3 c+8 sab? r-8 | {quase}
> Oferecer trabalho em vez de dinheiro | Um fim de semana | c+6 d+8 cx-1 | {A} fez tudo no sábado, para ter o domingo.
@x_aniversario2|e|!n0|2|festa;palmas;bolo;alegre
T Erraram a idade de {A} no bolo // Um bolo com o número errado
D Colocaram dez anos a mais. {A} olhou para o número por tempo demais. “Quando eu tiver isso, já vou ter {quer1}?”
> Dizer que sim | Olhando nos olhos | c+14 d+12 prom | {A} guardou a vela com o número. É um prazo. ~prometeu a {A} uma coisa em cima de um bolo
> Comer o número | Problema resolvido | hu+7 c+8 | Era de chocolate branco. {A} disse que o futuro tem gosto de sabonete.
> Trocar por um número menor | Vinte anos a menos | hu+5 c+6 | {A} fez um discurso de dezoito anos de idade. Foi muito bom.
@x_vizinhop|f|!n0|3|porta;aponta;violao;
T {A} aprendeu a tocar uma música só // A mesma música, há três semanas
D É a sua favorita. Era. {A} diz que faz parte do plano para {quer}. Os vizinhos estão com uma lista de assinaturas.
> Ensinar a segunda música | Por todos nós | c+14 hu+5 ca+1 | Agora são duas. Alternadas.
> Assinar a lista | Em letra pequena | c-8 hu+3 r+6 | {A} reconheceu a letra pequena.
> Cantar junto na janela | Rendição completa | c+18 hu+8 | A rua aplaudiu, de alívio ou de emoção. ~cantou na janela com {A}
@x_mentira|f|!n0 B|3|bar;conversa;copos;susto
T {A} mentiu por você // Uma história que você não conhecia
D {B} perguntou onde você estava na quinta-feira. {A} respondeu antes: “comigo”. Não era verdade, e você não tinha pedido.
> Confirmar | Agora já foi | c+18 r+14 | {B} olhou para os dois, um de cada vez. {A} pagou a conta. ~sustentou uma mentira de {A}
> Corrigir na hora | Com cuidado | c-10 B+12 ca+3 | {A} riu sem graça. {B} anotou alguma coisa mentalmente.
> Perguntar depois por que mentiu | A sós | c+12 r-4 sab? | {quase}
@x_livro|f|!n0|3|livraria;le;livro;
T {A} sublinhou um livro inteiro para você // Um livro usado com recados na margem
D Na página quarenta: “isto é você”. Na página noventa: “isto sou eu”. Na última, só uma data e uma palavra: {cX}.
> Ler com um lápis na mão | E responder nas margens | c+20 ca+4 hu+3 | O livro já foi e voltou quatro vezes. Quase não dá para ler o original. ~respondeu a {A} nas margens de um livro
> Perguntar da última página | Que data é essa? | sab? t+4 c+6 | {quase}
> Colocar na estante | Um dia | c-6 r+4 | {A} viu na estante, na mesma posição, no mês seguinte e no outro.
@x_corrida|f|!n0|2|parque;corre;tenis;cansado
T {A} inscreveu você em uma corrida // Dez quilômetros no domingo
D Sem avisar. Já pagou, já pegou a camiseta e já escolheu o nome da equipe: “Quase Lá”. {A} diz que é um treino para {quer}.
> Correr | O corpo é seu, a ideia não | sa+3 c+16 hu+5 | Chegaram em penúltimo. Fizeram questão de esperar o último. ~correu dez quilômetros porque {A} inscreveu
> Ir de bicicleta, do lado | Apoio moral | c+10 hu+6 | Você levou uma desclassificação em uma corrida que não estava correndo.
> Dormir | É domingo | c-10 sa+1 | {A} chegou com duas medalhas. Deu uma para o porteiro.
@x_vidro|af|!n0 t>30|4|sala;briga;copos;raiva
T Um copo no chão // Uma discussão sobre outra coisa
D Começou com a janela aberta e terminou com um copo quebrado. Ninguém jogou. Caiu, do jeito que as coisas caem quando duas pessoas gesticulam sobre {quer1}.
> Varrer junto | Os dois agachados | t-18 c+12 | Acharam um caco embaixo do sofá, meses depois. Riram. ~varreu os cacos de uma briga com {A}
> Terminar a frase | Falta a parte importante | t+10 r-14 ca+2 | A parte importante era curta. {A} ouviu com a vassoura na mão.
> Sair para respirar | Vinte minutos | t-6 c-6 r+6 | Foram três horas. O chão já estava limpo.
@x_doente|af|!n0|3|quarto;conversa;remedio;triste
T {A} apareceu com sopa // Você com febre, {A} com uma panela
D Trinta e nove de febre, e {A} na porta com {com} e uma lista de coisas que a avó fazia. A lista tem cebola na meia.
> Aceitar a cebola na meia | A avó sabia | c+16 sa+4 hu+4 | Funcionou, ou foi o remédio. {A} conta que foi a cebola. ~deixou {A} colocar uma cebola na meia
> Aceitar só a sopa | A cebola, não | c+8 sa+3 | {A} deixou a cebola na mesa, “por garantia”.
> Pedir para {A} não pegar também | E ir embora | c-4 r+4 | {A} deixou a panela no corredor e sentou do outro lado da porta.
@x_sonhopais|a|!n0 B|3|cozinha;conversa;retrato;
T {A} achou uma carta da família // Uma caixa de sapato cheia de cartas
D As cartas são de {cA}, de antes de {A} nascer. Em uma delas, alguém da família queria a mesma coisa: {quer1}. Não conseguiu.
> Ler todas em voz alta | Uma noite inteira | c+18 d+10 hu+2 | Às cinco, {A} disse: “então é de família”. Era a melhor notícia do ano. ~leu cartas antigas com {A} até as cinco
> Procurar o que aconteceu com essa pessoa | Deve ter sobrado alguém | ca+4 AB+10 r+6 d+6 | {B} sabia. {B} sempre soube, e achava que todo mundo sabia.
> Guardar a caixa | Já passou | c-8 r+10 | {A} pegou a caixa de volta, de madrugada.
@x_danca2|a|!n0|2|sala;danca;radio;alegre
T A luz acabou, e {A} chamou você para dançar // Uma música que só tinha na cabeça
D Sem luz, sem rádio e sem vizinho. {A} cantarolou uma música de {cA} e errou o passo de propósito, para você errar também.
> Errar junto | Com convicção | hu+9 c+14 t-10 | Quando a luz voltou, ninguém foi ligar nada. ~dançou no escuro com {A}
> Procurar as velas | Alguém precisa enxergar | hu+3 c+4 | Você achou uma. Ela durou exatamente uma música.
> Ligar para a companhia de luz | Protocolo na mão | c-6 ca+1 | A luz voltou em dez minutos. A música, não.
@x_futuro|a|!n0 d>30|3|sitio;aponta;casa;alegre
T {A} desenhou uma casa // Uma planta baixa em papel de pão
D Tem uma sala grande, uma janela para o lado certo e um quarto com um ponto de interrogação. No canto, bem pequeno: {quer1}.
> Desenhar por cima | O seu lado também | c+18 d+8 hu+6 | A casa ficou com onze quartos e um escorregador. ~desenhou uma casa com {A} em papel de pão
> Perguntar do ponto de interrogação | Coragem | c+12 t+4 | “É para quem chegar”, disse {A}. Não explicou se era gente, bicho ou visita.
> Calcular o preço | Com caneta | ca+2 c-8 | A conta deu. A graça saiu um pouco do papel.
@x_atraso|a|!n0|3|restau;so;relogio;triste
T Uma hora e dez esperando {A} // Uma mesa para dois, por enquanto
D O garçom já trouxe pão três vezes, com pena. {A} chega correndo, com tinta na mão e um pedaço de {quer1} para mostrar.
> Olhar primeiro o que {A} trouxe | Depois a gente briga | c+18 d+8 t-4 | Vocês esqueceram de brigar. O garçom lembrou. ~perdoou um atraso de {A}
> Dizer que está triste | Porque está | t+6 r-10 ca+2 c+6 | {A} limpou a mão na toalha e pediu desculpas direito.
> Já ter pedido a conta | Uma hora e dez é uma hora e dez | c-14 t+12 | {A} comeu o pão. Sem nada.
@x_porto|c|!n0|3|parque;conversa;caixa;
T {A} abriu uma barraca com coisas de {cA} // Um pedaço de {cA} na esquina
D Vende {com}, discos riscados e histórias. As histórias são de graça e fazem mais fila do que o resto.
> Dar um ponto fixo | Com toldo | cx-1 fe+2 c+14 cu+1 | O toldo virou referência. “Vira à direita na barraca.” ~deu um toldo para a barraca de {A}
> Comprar uma história | {A} não cobra. Insista | g-1 hu+5 c+10 | Foi a do cavalo. É verdade, dizem.
> Pedir a licença | Tem um formulário | c-12 te+1 r+6 | {A} preencheu no balcão, contando uma história para a fila.
@x_escolac|c|!n0 B|3|escola;briga;giz;raiva
T {A} e {B} querem dar nome à escola // Dois nomes, uma placa
D {A} quer homenagear alguém de {cA}. {B} quer o próprio avô. {B} {laco} {A}. As crianças já chamam de “Escola do Portão Verde”.
> Ficar com o portão verde | As crianças ganharam | fe+4 AB+8 c+4 hu+4 | {A} e {B} pintaram o portão juntos, para garantir. ~deixou as crianças darem nome à escola
> Escolher {A} | A placa já está pronta | ladoA c+14 B-12 fe-1 | {B} passa em frente e lê em voz alta, errado, de propósito.
> Escolher {B} | O avô merecia | ladoB B+14 c-12 | O avô de {B}, descobriram depois, nunca foi à escola.
@x_radio|c|!n0|3|redacao;fone;microfone;alegre
T {A} tem um programa de rádio na madrugada // Uma voz para quem não dorme
D Lê cartas, toca músicas de {cA} e às vezes fica em silêncio por um minuto inteiro. A cidade inteira ouve e diz que não ouve.
> Mandar uma carta sem assinar | Com um segredo pequeno | hu+6 c+12 | {A} leu devagar e, no fim, disse: “boa noite para quem escreveu, eu sei quem é”. ~mandou uma carta para o programa de {A}
> Dar uma antena melhor | Alcança mais longe | cx-2 fa+2 cu+2 c+10 | Agora ligam de {cB2}. Ligam chorando, às vezes, e às vezes para pedir forró.
> Ocupar o horário com avisos | É de utilidade pública | fe-2 c-14 | Os avisos passaram a ser lidos com muita, muita calma.
@x_cheia|c|!n0|4|parque;corre;balde;susto
T A água subiu na rua de {A} // Dois dias de chuva sem parar
D {A} colocou os móveis em cima da mesa, e a mesa em cima de tijolos. A vizinhança formou uma fila com baldes sem ninguém organizar.
> Entrar na fila | Com a prefeitura inteira | fe+4 c+16 sa-1 cx-1 | Na terceira hora, alguém puxou uma música. ~entrou na fila dos baldes na rua de {A}
> Abrir o ginásio e a cozinha | Para todo mundo | cx-2 fe+5 c+12 pop+1 | Ficaram quatro noites. Teve um casamento na terceira.
> Contratar uma bomba | Resolve em uma hora | cx-2 te+2 c+4 | Resolveu. A fila ficou parada, olhando a bomba, com os baldes na mão.
@x_mapa2|ec|!n0 dist|3|reparticao;aponta;mapa;
T O mapa oficial esqueceu {cA} // Uma cidade que não aparece no mapa
D Foi impresso com capricho e sem {cA}. {A} levou uma caneta e desenhou por cima, em todos os exemplares da sala de espera.
> Mandar refazer | Com {cA} em letra grande | cx-1 c+18 cu+1 | {A} pendurou um em cada parede. Em {cA}, pendurou dois. ~colocou {cA} no mapa
> Comprar mais canetas | É mais rápido | c+14 hu+6 | Já são quatro mil mapas corrigidos à mão. Cada um com {cA} em um lugar um pouco diferente.
> Esperar a próxima edição | Em cinco anos | c-12 r+6 | {A} já comprou a caneta para daqui a cinco anos.
@x_teste|e|!n0 B|3|estudio;aponta;controle;alegre
T {B} jogou o que {A} fez e não disse nada // Um silêncio de vinte minutos
D {B} {laco} {A}. Veio só para uma visita, sentou, pegou o controle e esqueceu que era visita. No fim, limpou os olhos e culpou a poeira.
> Perguntar o que achou | A poeira pode falar | AB+16 c+8 rp+5 | “Eu não sabia que era sobre isso”, disse {B}. {A} também não sabia. ~viu {B} chorar com um jogo de {A}
> Deixar os dois a sós | Com o jogo pausado | AB+20 c+6 | Quando você voltou, estavam jogando de novo. Em dupla.
> Pedir uma frase para a capa | Já que gostou | hype+6 AB-6 c-4 | {B} deu a frase. É boa. {A} preferia ter ouvido em outro lugar.
@x_mudou|afe|!n0 n>2|3|onibus;conversa;mapa;
T {A} mudou de ideia sobre você // “Eu achava que você era outra pessoa”
D Foi dito sem raiva, no meio de outra conversa. Desde {anoF}, {A} foi trocando uma opinião por outra, e hoje resolveu contar as duas.
> Perguntar qual era a primeira | Se tiver coragem | ca+4 c+12 r-6 | Era pior do que você imaginava, e {A} riu contando. ~quis saber o que {A} pensava antes
> Contar o que você achava de {A} | É justo | c+16 r-8 hu+3 | Empataram. Os dois estavam errados pelo mesmo motivo.
> Dizer que você também mudou | Os dois | c+12 hu+4 | “É”, disse {A}. “Deu para ver.”
@x_telefoneq|af|!n0 y1986-2004|3|rua;fone;fone;
T O orelhão tocou, e era {A} // Uma ligação no telefone da rua
D Você estava passando. O orelhão tocou, você atendeu por instinto, e era {A}, que tinha discado errado. “Não acredito.” Nem você.
> Conversar até acabar a ficha | Dá tempo | c+16 hu+8 | Acabou no meio de uma frase boa. Vocês nunca mais acharam o resto. ~atendeu {A} em um orelhão
> Dizer que é um sinal | Pode ser | c+10 d+10 | {A} levou a sério e resolveu tentar {quer1} naquela semana.
> Contar para todo mundo | Ninguém acredita | hu+6 c+6 | Já é a sua história de festa. O número de testemunhas aumenta a cada ano.
@x_grupo|af|!n0 y2009-2032|3|quarto;so;celular;susto
T {A} escreveu no grupo errado // Uma mensagem no lugar errado
D Era para uma pessoa e foi para quarenta. Fala de {quer1}, fala de você, e tem um áudio de três minutos. {A} apagou. Trinta e uma pessoas já tinham visto.
> Mandar uma mensagem pior no mesmo grupo | Para dividir a vergonha | c+22 hu+6 fas-.1 | A sua foi tão pior que ninguém lembra mais da de {A}. ~passou vergonha no lugar de {A}
> Ouvir o áudio | Você também estava no grupo | sab? c-4 r+6 | {quase}
> Fingir que não viu | Com um joinha | c+4 r+4 | O joinha foi a única resposta. {A} ainda pensa no joinha.
@x_drone|ef|!n0 y2016-2045|3|parque;aponta;drone;susto
T O drone de {A} fugiu // Um ponto pequeno em cima de {cA}
D Era para filmar uma coisa simples para {quer}. O vento levou. A última imagem mostra um telhado, um cachorro surpreso e o litoral.
> Seguir pelo sinal | De carro, com a janela aberta | c+16 hu+7 g-1 d+6 | Estava em uma árvore de {cB2}. A dona da árvore pediu para ver o filme. ~perseguiu um drone com {A}
> Publicar as últimas imagens | São lindas | fas+.2 c+4 hype+3 | O cachorro ficou famoso antes do jogo.
> Comprar outro | Mais pesado | g-2 c+8 d+4 | Esse não foge. Também quase não voa.
@x_ia|e|!n0 y2023-2050|3|estudio;aponta;robo;susto
T Uma máquina fez em um segundo o que {A} levou um mês // {A} olhou para a tela e fechou o caderno
D Não ficou igual. Ficou quase. É o “quase” que está incomodando. {A} perguntou se ainda precisa vir amanhã.
> Colocar os dois lado a lado para a equipe | E perguntar a diferença | c+18 rp+6 | Levou dez minutos para alguém achar. Quando achou, ninguém mais conseguiu não ver. ~mostrou à equipe o que só {A} faz
> Pedir que {A} ensine a máquina | Com salário maior | c+4 rp+12 cx-1 r+6 | Hoje ela erra do jeito de {A}. É um elogio, provavelmente.
> Dizer que é o futuro | É mesmo | c-24 r+14 gas-3 | {A} veio no dia seguinte. E no outro, mais tarde.
@x_marte|af|!n0 y2048-|4|ceu;carta;foguete;
T Um recado de {A} chegou com vinte minutos de atraso // Uma voz atravessando o escuro
D De Marte até aqui, uma frase leva vinte minutos. {A} disse “oi” e ficou esperando. Quando o seu “oi” chegou, já tinha anoitecido lá.
> Contar a semana inteira de uma vez | Sem esperar resposta | c+18 hu+4 | A resposta veio no outro dia, com a semana de {A}. Virou um diário a dois. ~trocou recados de vinte minutos com {A}
> Ficar em silêncio junto | Quarenta minutos, ida e volta | c+16 hu+5 | Foi o melhor silêncio da sua vida.
> Mandar um relatório | Mais eficiente | c-8 | {A} respondeu com outro relatório. Tinha um desenho no rodapé.
@x_memoria|f|!n0 y2030|3|parque;conversa;retrato;choro
T {A} esqueceu o seu nome por um segundo // Um segundo comprido
D Olhou para você, sorriu e ficou procurando. Achou. Os dois fingiram que não aconteceu. Depois, {A} disse: “preciso andar logo com {quer1}”.
> Escrever o seu nome na mão de {A} | De brincadeira. Mais ou menos | c+20 d+10 hu-1 | {A} pediu para fazer todo dia. Você faz. ~escreveu o próprio nome na mão de {A}
> Ajudar a gravar as histórias | Enquanto estão frescas | c+16 ca+3 d+12 | Já são cem horas. Em trinta delas, vocês estão rindo.
> Mudar de assunto | Os dois precisam | c-4 r+8 | O assunto novo durou pouco.
`;
