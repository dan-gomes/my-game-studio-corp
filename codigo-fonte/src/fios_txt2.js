/* Mais cenas do motor: por vontade, por temperamento, por tipo de segredo, por época e por lugar */
const CENA_T2=`
@w_partir|afec|!n0 w:partir,viagem,mar|6|rodov;aceno;mala;
T {A} comprou uma passagem // Uma passagem em cima da geladeira
D Só de ida, para {quer0}. A data está em branco. {A} disse que é só para ter. // {A} ficou meia hora olhando a passagem. Perguntou se você guardaria para não perder.
> Guardar a passagem | Em um lugar seguro | c+16 r+10 | Você colocou dentro de um livro que {A} nunca abriria. ~guardou a passagem de {A}
> Escrever a data | Alguém precisa | c+4 d+22 r+18 sg | {A} leu a data e contou os dias nos dedos.
> Perguntar o que falta aqui | Antes que falte você | c+12 r-14 ca+2 | Era uma lista curta. Você resolveu dois itens no mesmo dia.
@w_voltar|afec|!n0 w:voltar,raiz|6|rua;aponta;foto;choro
T A rua de {A} mudou de nome // Voltar não é igual a lembrar
D {A} foi ver a rua antiga e ligou de lá. A casa está pintada de outra cor, e tem uma criança estranha na janela que era a sua.
> Ficar na linha até {A} querer desligar | Sem falar muito | c+18 hu-1 | Foram quarenta minutos de silêncio e carro passando. ~ficou na linha com {A}
> Procurar quem mora lá agora | Um telefonema | d+20 c+6 | A família atual convidou {A} para um café. O piso da cozinha é o mesmo.
> Sugerir uma casa nova | Com as mesmas janelas | d-6 c+4 hu+2 | {A} desenhou as janelas de memória. Todas.
@w_divida|afec|!n0 w:divida|6|reparticao;so;papel;susto
T A dívida de {A} mudou de dono // Uma carta com carimbo vermelho
D Quem cobrava era paciente. Quem comprou a dívida, não. O nome no carimbo é de alguém de {cB2}.
> Pagar tudo de uma vez | Sem recibo | g-8 d+34 c+8 din | {A} ficou sem dever para o mundo e devendo para você. ~pagou a dívida de {A}
? Negociar no lugar de {A} | Você fala bem | 55 | d+24 c+12 hu+3 | Derrubou metade com uma pergunta sobre a data. | d-4 t+10 r+8 | Aumentou. Descobriram que {A} tem quem pague.
> Ajudar a fazer as contas | Papel e café | d+10 c+12 ca+2 | Sem os juros, já estava pago havia dois anos.
@w_fama|afec|!n0 w:fama,segundo,palco|6|palco;aceno;microfone;alegre
T Reconheceram {A} na rua // A primeira fotografia de {A}
D Pediram um autógrafo. {A} escreveu o nome inteiro, com endereço, e só depois percebeu.
> Ensaiar uma assinatura | Coisa séria | c+12 hu+7 es+1 | Treinaram em um guardanapo até ficar ilegível. Perfeito.
> Avisar que passa depressa | Alguém tem de avisar | c-6 r-10 | {reaN}
> Arrumar mais uma aparição | Aproveitar a onda | d+22 r+14 fas+.3 | Foi bom demais, e um pouco rápido demais. ~colocou {A} na frente das câmeras
@w_sossego|afec|!n0 w:sossego,silencio|6|praia;dorme;livro;
T {A} desligou o telefone // Um dia inteiro sem {A}
D Todo mundo procurou. {A} estava deitad{o/a} na grama, contando nuvens. “Contei onze. Ninguém morreu.” // A porta de {A} tem um bilhete: “estou bem, não estou”.
> Deitar também | Contar a décima segunda | c+18 hu+9 sa+2 | Parecia um controle. Depois, parecia um cachorro.
> Deixar em paz e atender por {A} | Um favor invisível | c+14 d+14 gas-2 | {A} só descobriu uma semana depois. ~atendeu o telefone de {A} por um dia
> Trazer de volta | O mundo continua | c-14 d-10 | {A} voltou. O corpo, pelo menos.
@w_ensinar|afec|!n0 w:ensinar,legado,livro|6|escola;aponta;caderno;alegre
T A primeira aula de {A} // Vieram três pessoas
D {A} preparou para trinta. Vieram três, e uma errou de sala. {A} deu a aula inteira, em pé, como se fosse um estádio.
> Sentar na primeira fila | Ser a quarta pessoa | c+18 d+14 ca+3 | Você aprendeu uma coisa. {A} aprendeu que dava. ~assistiu à primeira aula de {A}
> Encher a segunda aula | Você conhece gente | d+20 t+4 | Vieram vinte e sete. Só cinco sabiam o assunto.
> Gravar | Para quem não veio | d+10 rp+4 | A gravação tremeu. Já foi vista mais do que qualquer aula cheia.
@w_familia|afec|!n0 w:familia|6|cozinha;conversa;bolo;alegre
T A mesa de {A} cresceu // Mais um prato na mesa de {A}
D Um primo de alguém, uma vizinha, duas crianças e um cachorro que não é de ninguém. {A} serviu {com} e disse que ainda cabe mais.
> Levar cadeiras | Sempre faltam | c+14 d+18 hu+6 | Uma delas ficou lá. Virou a sua cadeira. ~deixou uma cadeira na casa de {A}
> Lavar a louça | Muita louça | c+16 hu+2 | Na pia, {A} contou o que não conta na mesa.
> Reparar em quem não veio | Sempre falta alguém | ca+3 c+4 t+6 | O prato vazio era para {Bn}. É assim todo domingo.
@w_verdade|afec|!n0 w:verdade,paz,perdao S|6|parque;conversa;envelope;
T {A} escreveu e não mandou // Sete rascunhos da mesma carta
D A carta é para {Qn}. Você leu só a primeira linha: “eu devia ter contado antes”.
> Colocar no correio | A caixa é na esquina | sab rev d+24 t+10 c-4 | Foi. {Qreage} ~colocou no correio a carta de {A}
> Ajudar a escrever a oitava | Mais curta | c+16 d+14 ca+3 sab | Ficou com três linhas. {A} {seg}. Agora cabe em um envelope.
> Queimar os rascunhos com {A} | Um pequeno fogo | c+10 d-14 r+16 hu+3 | Fez uma luz bonita. O assunto não queimou.
@w_salvar|afec|!n0 w:salvar|7|estrada;aponta;planta;
T Fecharam mais uma escola em {cA} // {cA} está encolhendo
D {A} faz a conta toda noite: quantas luzes acesas. Ontem foram sessenta e uma. Lá, {cos}.
> Levar uma parte do estúdio para lá | Cinco mesas | cx-3 d+28 c+18 gas-2 | Na segunda semana, abriram um café na frente. ~levou cinco mesas do estúdio para {cA}
> Fazer um jogo que se passe lá | As pessoas vão querer ver | hype+6 d+16 c+12 cu+1 | O prefeito colocou uma placa: “sim, é aqui”.
> Dizer que algumas cidades acabam | Também é verdade | c-20 r+10 ca+2 | {A} apagou a luz da sala e contou: sessenta.
@w_robo|afec|!n0 w:robo|7|oficina;aponta;robo;alegre
T A máquina de {A} riu // Uma risada de metal
D Foi da piada errada. {A} está há três dias tentando descobrir qual parte teve graça.
> Contar a sua melhor piada | Para a ciência | hu+8 d+16 c+10 | A máquina ficou em silêncio e pediu para repetir mais devagar. ~contou uma piada para a máquina de {A}
> Olhar o código | De madrugada | d+20 ca+4 rp+5 | Tinha uma linha que ninguém escreveu.
> Desligar por hoje | Já deu | c-4 r-4 | Quando {A} apertou o botão, ela disse “ah”.
@w_prova|afec|!n0 w:prova|7|sala;so;livro;susto
T A quinta prova de {A} // {A} esqueceu o próprio nome na prova
D É amanhã. {A} sabe tudo e tem certeza de que não sabe nada. Já apontou o mesmo lápis onze vezes.
> Tomar a lição até tarde | Capítulo por capítulo | d+22 c+14 sa-1 | Às duas da manhã, {A} acertou uma que você tinha errado.
> Esconder os livros e sair para comer | {comM} | d+14 c+16 hu+5 | {A} dormiu. Era só o que faltava. ~escondeu os livros de {A} na véspera
? Falar com quem corrige | Um favor antigo | 35 | d+36 r+22 sg | A nota veio alta. Alta demais. | d-20 c-18 t+14 sg | Descobriram a conversa. {A} foi riscad{o/a} da lista.
@w_abrir|afec|!n0 w:abrir,vencer|6|porta;aponta;chave;alegre
T A primeira porta de {A} // Uma sala, uma chave, um nome
D {A} alugou um cubículo com cheiro de tinta. Falta o nome. Trouxe uma lista de quarenta, e o seu apelido está nela.
> Escolher o pior nome da lista | De propósito | c+12 hu+6 d+10 | Ficou. Hoje ninguém imagina outro.
> Emprestar as primeiras cadeiras | Vieram do {est} | d+20 c+12 cx-1 | Uma delas é bamba. {A} nunca deixou trocar. ~emprestou as primeiras cadeiras do estúdio de {A}
> Pedir para não usar o seu apelido | Vai que dá errado | c-10 r+4 | {A} riscou, e o risco ficou fundo.
@w_dupla|afec|!n0 B w:vencer,terminar,achar,paz,perdao|7|bar;conversa;xicara;susto
T {A} e {B}, depois de tudo // Dois cafés, uma mesa, muito tempo
D {A} pediu para você ficar na mesa ao lado, só para garantir. {B} {laco} {A}, e chegou vinte minutos antes também.
> Ficar na mesa ao lado | Como combinado | c+14 AB+14 d+18 | Ouviu só três palavras: “eu também achei”. ~ficou na mesa ao lado quando {A} e {B} se encontraram
> Sair de fininho | O assunto é deles | c+6 AB+20 d+12 r+4 | Quando olhou da rua, estavam rindo. Ou chorando.
> Sentar junto | Para ajudar | c-2 AB-8 t+10 | Ajudou a mudar de assunto.
@t_teima|afec|!n0 A:teima|5|chuva;corre;mala;raiva
T {A} não quis esperar a chuva // {A} contra o tempo
D Disseram que não dava. {A} ouviu “tenta”. Saiu a pé, para {quer}, com um guarda-chuva virado do avesso.
> Ir atrás com um casaco | E ficar com frio também | c+16 d+12 sa-2 | Vocês chegaram sem voz e com a coisa resolvida.
> Assistir pela janela | Dá para ver bem | c+2 r+6 | {A} caiu, levantou e fez um sinal de positivo para ninguém.
@t_pavio|afec|!n0 A:pavio|5|estudio;briga;papel;raiva
T {A} gritou com a pessoa errada // Um estouro de {A}
D Era alguém que podia ajudar com {quer1}. Agora está do outro lado da porta, ofendido e com razão.
> Pedir desculpas no lugar de {A} | Diplomacia de corredor | t-14 d+8 c+4 | Funcionou, e {A} não gostou de precisar.
> Fazer {A} pedir | Leva dois dias | c+8 d+14 t-8 ca+2 | Foram quatro palavras e um aperto de mão que doeu nos dois. ~fez {A} pedir desculpas
> Gritar junto | Solidariedade | c+12 t+22 hu+2 | O corredor inteiro fechou a porta.
@t_medo|afec|!n0 A:medo d>40|6|porta;so;chave;susto
T {A} parou na porta // Um passo antes do fim
D Está tudo pronto para {quer}. {A} está há quarenta minutos do lado de fora, conferindo se trouxe a chave.
> Contar até três e entrar junto | Um, dois | c+18 d+22 | {A} entrou no dois. ~entrou com {A} pela porta
> Dizer que pode ser amanhã | A porta não foge | c+8 d-8 r+8 | {A} concordou depressa demais.
> Empurrar de leve | Bem de leve | d+26 c-10 t+8 | {A} entrou. Está decidindo se perdoa.
@t_vaca|afec|!n0 A:vaca|5|mercado;conversa;moeda;
T {A} achou caro // {A} dividiu a conta por letra
D Para {quer} falta comprar uma coisa só. {A} já pesquisou em nove lugares e quer esperar uma promoção que talvez não exista.
> Comprar escondido e dizer que ganhou | Uma mentira útil | d+20 r+8 g-2 c+6 | {A} ficou feliz e perguntou se tinha dois.
> Procurar o décimo lugar com {A} | Um sábado inteiro | c+14 d+10 hu+4 | Acharam pela metade do preço, do outro lado do mapa.
@t_mao|afec|!n0 A:mao|5|rua;entrega;envelope;
T {A} deu tudo o que tinha juntado // O pote de {A} está vazio
D Era para {quer}. Alguém contou uma história triste, e {A} entregou o pote inteiro. “Eu junto de novo.”
> Encher um terço | Em silêncio | d+14 c+14 g-3 din | {A} contou três vezes, achou que tinha errado na soma e ficou quiet{o/a}.
> Ir ver se a história era verdade | Alguém precisa | ca+3 t+6 c+2 | Era. Pior do que tinham contado.
> Aprender com isso | Dói um pouco | hu+4 es+1 c+6 | Você saiu com menos dinheiro no bolso também.
@t_nuvem|afec|!n0 A:nuvem|5|onibus;so;foto;
T {A} desceu no ponto errado // {A} foi parar em outra cidade
D Estava pensando em {quer1} e só percebeu quando o motorista desligou o motor. Ligou de um telefone emprestado.
> Buscar | De carro, à noite | c+16 g-1 d+4 | Na volta, {A} disse que lá, no ponto errado, tinha achado a parte que faltava. ~buscou {A} no ponto errado
> Dizer para aproveitar | Já que está lá | d+18 r+6 hu+3 | Voltou dois dias depois, com um chapéu e uma solução.
@t_timidez|afec|!n0 A:timidez|5|palco;so;microfone;susto
T {A} teria de falar em público // Um microfone para {A}
D Para {quer}, é preciso subir em um palco e dizer três frases. {A} ensaiou com o espelho, com a planta e com você.
> Subir junto e ficar do lado | Sem falar | c+20 d+18 | Foram três frases. A terceira saiu quase alta. ~subiu ao palco para {A} não ficar só
> Falar por {A} | Você não se importa | d+14 c-6 | Aplaudiram você. {A} aplaudiu também.
> Trocar o palco por uma carta | Outro jeito | d+10 c+10 ca+2 | Leram em voz alta. Teve gente que pediu cópia.
@t_curioso|afec|!n0 A:curioso S|5|porao;aponta;caixa;susto
T {A} abriu o que não devia // Uma curiosidade cara
D Era a sua gaveta. {A} achou uma coisa antiga e agora tem nove perguntas, todas boas.
> Responder às nove | Do começo | c+20 sab ca+3 | Na décima, foi a vez de {A} responder: {seg}. Ficaram quites.
> Trocar uma resposta por uma resposta | Jogo justo | c+12 sab? t+4 | {quase}
> Trancar a gaveta | E ficar com raiva | c-14 t+12 | {A} pediu desculpas. Pela gaveta, não pelas perguntas.
@t_lider|afec|!n0 A:lider B|5|parque;aponta;planta;
T {A} juntou gente // De repente, eram trinta
D Começou como uma conversa. Agora tem reunião, ata e um lema. Tudo para {quer}. {B} foi eleit{o/a:B} para tomar conta do dinheiro.
> Entrar para o grupo | Número trinta e um | d+16 c+10 hu+3 | Você ficou com a parte do café. É a mais importante.
> Conferir quem guarda o dinheiro | Só por garantia | ca+3 r-12 t+8 B-6 | Estava tudo certo, menos o clima.
> Usar o grupo para divulgar o jogo | Trinta e um clientes | hype+5 c-12 fas+.2 | {reaN}
@t_elefante|afec|!n0 A:elefante n>1|5|cozinha;conversa;caderno;raiva
T {A} lembra // A memória de {A}
D No meio de uma discussão boba, {A} citou uma frase sua de {anoF}. Com a data, a roupa e o tom de voz.
> Pedir desculpas pela frase | Mesmo atrasado | c+18 t-10 | {A} riscou alguma coisa em uma lista que só existe na cabeça. ~pediu desculpas por uma frase antiga
> Dizer que não foi assim | Foi assim | c-10 t+14 | {A} citou mais duas.
@t_crenca|afec|!n0 A:crenca|5|ceu;aponta;estrela;
T {A} viu um sinal // Os búzios, o café e uma pomba
D Tudo aponta para a mesma coisa: hoje é o dia de {A} conseguir {quer1}. Ou o pior dia possível. A pomba foi ambígua.
> Seguir o sinal | Por que não | d+18 r+10 hu+3 | Deu certo por um motivo que não tinha nada a ver.
> Mostrar os números | Bem impressos | c-6 d+6 ca+2 | {A} olhou para os números e viu um sinal neles.
@s_culpa|afec|!n0 sab sk:culpa|6|chuva;so;envelope;choro
T {A} não consegue dormir // A culpa bateu na porta às três
D {A} {seg}. Agora que você sabe, {A} fala disso toda semana, com outras palavras.
> Ouvir de novo | Quantas vezes for preciso | c+16 sa-1 r-8 | Na quinta vez, saiu mais leve.
> Levar {A} até {Qn} | Sem avisar ninguém | t+14 d+8 c+6 rev | {Qreage} ~levou {A} até quem precisava ouvir
> Dizer que já passou | Para quem fez, passou | c+2 r+16 | Para {Qn}, não. Você viu isso na cara de {A}.
@s_dinheiro|afec|!n0 sab sk:dinheiro|6|loja;so;moeda;susto
T {A} vendeu uma coisa que amava // Um lugar vazio na parede de {A}
D Você sabe por quê: {A} {seg}. Ninguém mais entendeu. Disseram que era faxina.
> Comprar de volta escondido | Está em uma vitrine | g-6 c+20 hu+4 | {A} encontrou na porta, embrulhado, sem cartão. Sabe que foi você. ~comprou de volta o que {A} vendeu
> Oferecer trabalho extra | Com dignidade | d+10 c+12 cx-1 | {A} fez em metade do tempo e cobrou metade.
@s_sangue|afec|!n0 sab sk:sangue|7|cozinha;abraco;foto;choro
T Duas fotos, o mesmo queixo // {A} e {Qn} na mesma sala
D {A} {seg}. Você colocou as duas pessoas para conversar sobre outra coisa, e ficou esperando alguém reparar.
> Mostrar as fotos | As duas, lado a lado | rev d+10 t+12 c+8 | {Qreage} ~mostrou duas fotos para {A}
> Deixar que descubram sozinhos | Está na cara | r+10 c+6 | Falaram duas horas sobre um tio. O mesmo tio.
@s_nome|afec|!n0 sab sk:nome|6|reparticao;so;papel;susto
T Pediram os documentos de {A} // Um nome que não aparece em lugar nenhum
D Coisa simples, só um carimbo para {quer}. {A} ficou da cor da parede. Você sabe o motivo: {A} {seg}.
> Distrair o balcão | Uma pergunta comprida | r+16 c+16 d+14 hu+2 | Você perguntou sobre a história do prédio. A pessoa do balcão adorava o assunto.
> Convencer {A} a resolver de vez | Dá trabalho e acaba | c+8 d-6 r-22 ca+3 | Foram quatro meses de fila. Agora existe um papel. ~ajudou {A} a usar o próprio nome
@s_amor|afec|!n0 sab sk:amor|7|festa;danca;flor;
T {Qn} sorriu para {A} // Um segredo dançando
D Você sabe o que {A} esconde: {seg}. {Qn} não sabe. Ou sabe, e está esperando há anos também.
? Dar um empurrão | Uma música, uma cadeira vazia | 52 | rev hu+7 c+14 d+8 | {Qn} disse: “eu achei que você nunca ia falar”. ~fez {A} dançar com quem amava | c-14 t+12 | {Qn} riu, sem maldade. Foi pior.
> Ficar quieto | Não é seu | c+10 r+4 | {A} olhou para você com gratidão e um pouco de raiva.
@s_saude|afec|!n0 sab sk:saude|7|hospital;conversa;flor;choro
T {A} tem consulta amanhã // Um cartão com hora marcada
D {A} {seg}. Pediu para você não olhar “com essa cara”. Você está tentando fazer outra cara.
> Ir junto | Sala de espera, revista velha | c+22 sa+1 hu-1 | Disseram “vamos acompanhar”. {A} respirou pela primeira vez no dia. ~foi à consulta com {A}
> Agir como se não soubesse | Foi o que {A} pediu | c+12 r+10 | {A} agradeceu com {com}.
> Contar para {Bn} | Mais gente para cuidar | c-14 t+10 r-10 | {Bn} chegou com malas. {A} ficou sem falar com você por um mês.
@s_partida|afec|!n0 sab sk:partida|7|aero;aceno;mala;susto
T O prazo de {A} termina amanhã // Uma resposta que não pode mais esperar
D {A} {seg}. Amanhã a proposta vence. {A} perguntou o que você faria.
> “Eu iria” | De verdade | c+16 r+26 d+12 sg | {A} esperava outra resposta, e agradeceu por esta. ~disse para {A} ir embora
> “Eu ficaria” | De verdade também | c+10 r-18 | {A} rasgou a proposta em pedaços bem pequenos. Guardou um.
> Não responder | A escolha não é sua | r+12 ca+3 | {A} disse que essa também era uma resposta.
@s_traicao|afec|!n0 sab sk:traicao|8|chuva;briga;envelope;raiva
T Não dá para fingir que nada aconteceu // Você e {A}, frente a frente
D Você sabe: {A} {seg}. Desde então, toda gentileza parece ter outra coisa dentro.
> Perdoar em voz alta | E sentir depois | c+26 t-12 hu+3 | {A} não acreditou. Você também não, por uns dias. ~perdoou {A}
> Pedir que conserte | Perdão tem preço | c+4 d-10 cx+2 t+6 | {A} trabalhou nisso por meses. Consertou quase tudo.
> Usar isso quando precisar | Uma carta na manga | r+28 c-10 sg | Está guardada. Você pensa nela mais do que queria.
@s_bondade|afec|!n0 sab sk:bondade|6|rua;entrega;envelope;alegre
T {Qn} quer agradecer e não sabe a quem // Um favor sem assinatura
D Só você sabe: {A} {seg}. {Qn} passou o dia perguntando pela cidade.
> Apontar para {A} | Sem dizer nada | rev c-4 hu+6 fe+1 | {Qreage} {A} ficou sem saber onde colocar as mãos. ~apontou para {A} quando ninguém sabia
> Inventar uma história | Um tio distante | c+16 r+4 | {Qn} acreditou no tio. Mandou um cartão para o tio.
@y_fita|afec|!n0 y1986-1996|4|quarto;so;disquete;
T {A} gravou por cima // Uma fita, um engano
D Era a única cópia de uma parte de {quer1}. Agora tem quarenta minutos de rádio e um locutor animado.
> Refazer de memória | Uma noite inteira | d+10 c+14 sa-1 rp+4 | Ficou diferente. Ficou melhor. ~refez com {A} o que tinha se perdido
> Rir | O que mais dá para fazer | hu+5 c+6 d-8 | O locutor virou personagem.
@y_lan|afec|!n0 y1998-2008|4|loja;aponta;tela;alegre
T {A} mora em uma lan house // Vinte computadores e um ventilador
D {A} descobriu que ali tem gente de {cB2} que pode ajudar com {quer1}. Paga por hora e fala por dia.
> Pagar a madrugada inteira | Com {com} incluso | d+16 c+10 g-1 sa-1 | Às seis, tinham um plano e nenhum sono.
> Instalar internet na casa de {A} | Demora três semanas | c+12 d+10 g-2 | O modem cantou. {A} aplaudiu.
@y_rede|afec|!n0 y2006-2024|4|quarto;so;celular;susto
T {A} apagou tudo // O perfil de {A} sumiu
D Ontem tinha fotos, planos e {quer1} escrito no topo. Hoje, “este usuário não existe”.
> Ir até a casa de {A} | O endereço ainda existe | c+18 r-8 | {A} só queria saber quem ia perceber. Foram três. ~foi à casa de {A} quando o perfil sumiu
> Mandar um e-mail | Assunto: oi | c+8 | Respondeu com um link para uma música.
> Deixar | Moda de detox | r+14 c-6 | Voltou em dois meses, com outro nome e outra foto.
@y_video|afec|!n0 y2009-2030|4|rua;aponta;celular;alegre
T {A} apareceu em um vídeo sem querer // Onze segundos de {A}
D Passando atrás, tropeçando em nada. Já são quatro milhões. Isso ajuda, ou atrapalha, quem quer {quer}.
> Aproveitar | A internet esquece na quinta | d+18 fas+.3 r+8 | {A} deu entrevista tropeçando de propósito. Não funcionou igual.
> Pedir para tirarem do ar | Demora | c+12 d-4 | Saiu do ar. {A} salvou uma cópia.
@y_casa|afec|!n0 y2020-2034|4|sala;conversa;tela;
T {A} só aparece na tela // Uma reunião de duas pessoas
D Vocês se falam todo dia e não se veem há oito meses. Atrás de {A}, a parede mudou. Aquela casa não é a de sempre.
> Perguntar onde {A} está | A parede entregou | c+8 sab? r-6 | {quase}
> Marcar ao vivo, na metade do caminho | Um banco de praça | c+16 hu+5 d+4 | {A} é mais alt{o/a} do que você lembrava. ~atravessou metade do mapa para ver {A}
@y_robo|afec|!n0 y2035-|5|laborat;conversa;robo;susto
T O robô de {A} pediu demissão // Uma máquina com opinião sobre {A}
D Deixou um bilhete bem escrito: não concorda com {quer1}. {A} não sabe se fica com raiva ou com orgulho.
> Conversar com o robô | De igual para igual | ca+4 d+12 c+8 te+1 | Ele tinha um ponto. Dois, na verdade.
> Pedir que {A} reprograme | É só uma máquina | c-6 d+10 r+10 | A máquina voltou educada. {A} sentiu falta da outra. ~mandou calar uma máquina que tinha razão
@y_lua|afec|!n0 y2046-|5|lua;aceno;mala;
T {A} foi sortead{o/a} para a Lua // Uma vaga na colônia
D Seis meses, com janela para a Terra. Não combina com {quer1}. Ou combina, visto de longe.
> Ajudar a fazer a mala | Vinte quilos | c+18 r+14 d+8 | Coube tudo, menos o cachorro. {A} acenou até virar um ponto. ~fez a mala de {A} para a Lua
> Pedir para trocar com outra pessoa | Seis meses é muito | c-8 r-10 | {A} trocou. De vez em quando, olha para cima.
@z_chave|afec|!n0 Z|5|porta;entrega;chave;susto
T Duas pessoas têm a chave {dZ} // Trocaram a fechadura {dZ}
D {A} chegou cedo e não conseguiu entrar. Dentro, a luz estava acesa. Quem quer {quer} não gosta de surpresa.
> Bater na porta | Com educação | c+6 t+4 ca+2 d+6 | Abriram. Era uma família, com fogão e tudo. Ninguém tinha contado que alguém morava ali.
? Entrar pela janela | Você ainda cabe | 50 | d+20 c+12 hu+5 r+8 | Não tinha ninguém. Só a luz, um rádio e um bilhete para {A}. | t+16 r+10 es-1 sg | Tinha gente. Tinha um cachorro também.
> Chamar um chaveiro de {cZ} | Quarenta anos de profissão | d+10 g-1 | Ele abriu em nove segundos e perguntou por {Bn}.
@z_leilao|afec|!n0 Z d>25|5|reparticao;aponta;papel;susto
T {Z1} vai a leilão // Um martelo no caminho de {A}
D Saiu no jornal, em letra miúda. {Bq2} Se outra pessoa levar, acabou para quem quer {quer}.
> Dar um lance em nome de {A} | Até onde dá | g-7 d+30 c+14 din | Venceu por uma diferença de um cafezinho. ~comprou {Z} em um leilão, para {A}
? Assustar os outros interessados | Uma história de fantasma | 46 | d+24 hu+5 r+8 | Três pessoas foram embora. Uma perguntou se o fantasma vinha junto. | c-6 t+12 d-10 | Um colecionador de fantasmas dobrou o lance.
> Deixar ir | Era só um lugar | d-22 c-12 ca+2 | {reaN}
@z_escola|afec|!n0 Z|4|escola;aponta;foto;alegre
T Uma turma de crianças foi visitar {Z} // Quarenta crianças {nZ}
D Alguém prometeu uma visita guiada, e a pessoa guia é {A}. As crianças têm perguntas ótimas e mãos sujas.
> Ajudar a contar a história | Metade é verdade | c+12 hu+6 d+8 cu+1 | A metade inventada fez mais sucesso.
> Ficar contando cabeças | Trinta e nove, quarenta | c+8 ca+2 | No fim, eram quarenta e uma. ~levou quarenta crianças para ver {Z}
@z_fogo|afec|!n0 Z t>35|6|chuva;corre;balde;susto
T Fogo {nZ} // Uma fumaça para os lados {dZ}
D Foi de noite, e não parece acidente. {A} chegou antes dos bombeiros. {Bq2}
> Entrar para salvar alguma coisa | Trinta segundos | c+22 sa-4 d+6 sg | Saiu com uma caixa e sem sobrancelhas. ~entrou no fogo por {A}
> Segurar {A} do lado de fora | Com força | c+10 d-16 t+6 sg | {A} lutou, desistiu e encostou a testa no seu ombro.
> Procurar quem começou | O cheiro de gasolina é recente | ca+4 t+18 r+10 sg | Você achou um isqueiro com iniciais. Guardou.
@z_fantasma|afec|!n0 Z|4|porao;so;vela;susto
T Ouviram passos {nZ} // {Z2} tem visita à noite
D Três pessoas ouviram. {A} diz que é o vento. O vento, pelo jeito, usa salto.
> Dormir lá uma noite | Com {A} e duas lanternas | hu+6 c+16 d+8 | Era uma goteira, um gato e, às quatro da manhã, uma coisa que vocês combinaram de não comentar.
> Vender ingresso | Todo fantasma tem público | g+3 fa+1 d-4 t+4 | Esgotou. O fantasma faltou.
@a_cachorro|a|!n0|3|parque;carinho;bola;alegre
T {A} trouxe alguém para casa // Quatro patas na porta
D Estava na chuva, perto de {cA}. {A} jurou que é só até amanhã. O nome já está escolhido.
> Deixar ficar | Só até amanhã | hu+9 c+14 | Amanhã foi em outra vida. ~deixou ficar um cachorro que era só até amanhã
> Procurar um lar | Vocês mal param em casa | c+2 ca+2 | Acharam uma família ótima. {A} visita aos domingos.
@a_carta|a|!n0 n>1|3|cozinha;so;bilhete;alegre
T {A} deixou um bilhete na geladeira // Cinco linhas embaixo de um ímã
D As quatro primeiras são sobre {com} e a conta de luz. A quinta: “obrigad{o/a} por não rir quando eu falei de {quer1}”.
> Responder no mesmo papel | Letra pequena | c+18 hu+7 | Já tem onze respostas. A geladeira está ilegível.
> Guardar na carteira | Para dias ruins | c+10 hu+9 | Vai durar mais que a carteira. ~guardou um bilhete de {A} na carteira
@a_silencio|a|!n0 t>45|5|sala;so;xicara;raiva
T O silêncio da casa mudou // Três dias de “tudo bem”
D Não teve briga. Teve uma porta fechada devagar. {A} lava a louça como quem escreve uma carta.
> Bater na porta com dois cafés | Um com açúcar | c+20 t-22 hu+2 | {A} bebeu metade antes de falar. Falou por duas horas.
> Esperar passar | Costuma passar | t+8 r+16 c-8 sg | Passou para outro cômodo.
> Dizer a frase que está evitando | Aquela | t-10 r-14 c+4 ca+4 | Era a mesma frase que {A} estava evitando. ~disse em voz alta o que os dois evitavam
@a_dinheiro|a|!n0 g|3|cozinha;conversa;papel;susto
T A conta conjunta e {quer1} // Uma planilha entre dois pratos
D {A} usou o dinheiro da viagem para {quer}. Ia contar. Estava esperando a hora certa, e a hora certa era ontem.
> Rir do absurdo | A viagem era para uma praia feia | c+16 d+14 hu+4 | Foram para a praia feia três anos depois. É linda.
> Pedir metade de volta | Combinado é combinado | c-4 t+8 g+3 | {A} devolveu em parcelas, com juros de abraço.
> Contas separadas a partir de hoje | Cada um com a sua | c-10 t+4 r+12 ca+2 | Ficou tudo mais claro e um pouco mais frio.
@f_aniver|f|!n0|3|festa;abraco;bolo;alegre
T Ninguém lembrou do aniversário de {A} // Um dia comum para quase todo mundo
D {A} comentou de passagem, às nove da noite. Disse que nem gosta de aniversário. Quem não gosta não comenta.
> Fazer uma festa em uma hora | Com o que tiver na geladeira | c+22 hu+8 | Uma vela de emergência em cima de {com}. {A} fez um pedido demorado. ~fez uma festa para {A} em uma hora
> Dar os parabéns | Já é alguma coisa | c+6 | {A} disse “magina” e sorriu até a porta.
> Fingir que é surpresa para sábado | Agora tem de fazer | c+12 r+6 hu+3 | Você teve quatro dias. Deu certo, e quase contaram.
@f_filho|f|!n0 y1990|3|porta;conversa;bola;
T {A} pediu para você cuidar de uma criança // Dois dias com a criança de {A}
D {A} precisa viajar para {quer}. A criança tem sete anos, uma mochila e uma lista de regras que ela mesma escreveu.
> Seguir as regras | A quarta é sobre picolé | c+18 d+16 hu+6 | Na volta, ela perguntou se podia ficar mais um dia. ~cuidou da criança de {A}
> Pedir ajuda a quem entende | {par2} entende | c+10 hu+3 | Vocês todos aprenderam a quinta regra: “sem beijo de despedida na frente da escola”.
@f_emprestimo|f|din|6|bar;conversa;moeda;susto
T O dinheiro que você emprestou // {A} atravessou a rua
D {A} viu você e fingiu olhar uma vitrine. Era uma vitrine de botões. Ainda não pagou, e isso está pesando mais do que o valor.
> Perdoar a dívida | Em voz alta | c+20 t-8 hu+3 | {A} disse que não aceitava. Aceitou na semana seguinte. ~perdoou uma dívida de {A}
> Cobrar, com carinho | É justo | g+4 c-4 ca+2 | {A} pagou em três vezes, com {com} de juros.
> Olhar os botões também | Lado a lado | c+12 hu+5 | Compraram um cada. Ninguém falou de dinheiro, e {A} pagou no mês seguinte.
@f_carta|f|!n0 dist|3|porta;so;carta;alegre
T Chegou uma caixa de {cA} // Coisas de {A} pelo correio
D Dentro: {com}, um desenho, uma pedra e uma lista do que já deu certo para {quer}. A lista é curta e tem confete.
> Mandar uma caixa de volta | Regras do jogo | c+16 hu+6 g-1 | Já são nove caixas. A pedra foi e voltou quatro vezes. ~trocou caixas pelo correio com {A}
> Ligar para agradecer | Na mesma hora | c+10 hu+3 | {A} atendeu com barulho de fita adesiva.
@e_festa|e|!n0|3|festa;danca;copo;alegre
T {A} cantou na festa do {est} // Um lado de {A} que ninguém conhecia
D Era para ser só um brinde. {A} pegou o microfone, dedicou a {Bn} e cantou uma música de {cA} do começo ao fim.
> Fazer coro | Você só sabe o refrão | gas+8 c+12 hu+5 | O refrão foi repetido onze vezes.
> Gravar para a trilha | Aquela voz | rp+6 hype+4 c+6 | Entrou no jogo, com o som dos copos no fundo. ~colocou a voz de {A} em um jogo
@e_erro|e|!n0|3|estudio;so;papel;susto
T Foi {A} // Um erro que custou uma semana
D Apagou a pasta errada. Ninguém percebeu ainda. {A} veio contar para você primeiro, com a cara de quem não dormiu.
> Assumir junto | “Foi a gente” | c+24 gas-3 hype-2 | A equipe reclamou por dez minutos e trouxe pizza. ~assumiu um erro de {A}
> Pedir que conte à equipe | Agora, de manhã | c+4 ca+2 gas-2 t+4 | {A} contou. Metade confessou que já tinha feito igual.
> Resolver sem contar | Só vocês sabem | c+12 r+20 gas-4 | Refizeram em três noites. A versão nova ficou melhor, e isso levantou perguntas.
@e_janela|e|!n0|3|estudio;conversa;planta;
T {A} trocou de mesa // A mesa de {A} ficou vazia
D Foi para o canto, de costas para todo mundo. Diz que é a luz. A luz ali é péssima.
> Levar uma luminária e sentar um pouco | Sem perguntar | c+16 r-8 | No terceiro dia, {A} virou a cadeira. ~levou uma luminária para {A}
> Perguntar quem foi | Alguém foi | ca+3 t+8 c+6 | Foi uma piada sobre {quer1}. Quem fez nem lembrava.
@e_visita|e|!n0 B|3|estudio;aponta;foto;
T {B} veio conhecer o {est} // Uma visita olhando tudo
D {B} {laco} {A} e fez perguntas boas demais para quem só estava de passagem. Tirou uma foto do quadro.
> Mostrar tudo | Não tem segredo | B+14 r+12 hype+2 | {B} saiu com um adesivo e muitas informações.
> Pedir a foto | Com um sorriso | ca+2 t+8 r-10 | {B} apagou. Depois lembrou, em voz alta, de tudo o que tinha no quadro.
> Oferecer uma vaga | Já que gostou | AB+10 c+4 rp+4 fio | {B} pediu uma semana para pensar. {A} pediu para você não fazer mais isso sem avisar.
@c_placa|c|!n0|3|rua;aponta;planta;
T Querem dar o nome de {A} a uma rua // Uma placa com o nome de {A}
D {A} ainda está viv{o/a} e acha isso estranho. {Bq2} A rua, por enquanto, tem um terreno e um varal.
> Inaugurar | Com banda | c+14 fe+2 cu+1 d+6 | O varal participou. ~deu o nome de {A} a uma rua
> Perguntar o que {A} prefere | Pode ser outra coisa | c+18 ca+2 | Preferiu um banco. Com sombra.
@c_agua|c|!n0|4|parque;briga;balde;raiva
T {cA} e a sua cidade disputam a mesma água // O rio não sabe de quem é
D {A} veio falar em nome de lá. Se a sua cidade puxar mais, falta embaixo. Se não puxar, falta aqui.
> Dividir pela metade | E medir todo mês | c+14 fe-1 te+1 d+8 | Ninguém ficou contente do mesmo jeito. É um bom sinal. ~dividiu a água com {cA}
> Puxar primeiro | Os seus vêm antes | fe+2 c-24 t+20 r+14 sg | {A} foi embora sem terminar a água do copo.
> Bancar um reservatório para as duas | Caro e bonito | cx-3 c+20 te+1 | As crianças das duas cidades aprenderam a nadar nele.
@c_jogo|c|!n0|3|parque;aponta;tela;alegre
T {A} fez um jogo sobre a sua cidade // Você é um personagem
D É gentil e um pouco cruel. O seu personagem promete coisas e tem um chapéu ridículo. Todo mundo já jogou.
> Usar o chapéu na rua | Entrar na brincadeira | fe+3 fa+2 c+14 hu+6 | Agora vendem o chapéu. ~usou o chapéu que {A} inventou
> Pedir um final melhor | Para o personagem | c+6 ca+2 cu+1 | {A} fez um final secreto. Você ainda não achou.
@c_noite|c|!n0 S|3|sombras;so;chave;susto
T Uma luz acesa na prefeitura // {A} às três da manhã
D A segurança encontrou {A} no arquivo da cidade, com uma lanterna na boca. Procurava um nome: {Qn}.
> Ajudar a procurar | Mais uma lanterna | sab c+18 r+6 | Acharam. {A} {seg}. A pasta tinha uma foto. ~procurou um nome no arquivo com {A}
> Mandar para casa | E trocar a fechadura | c-10 r+10 | {A} deixou a lanterna. Tinha as suas iniciais.
@c_torneio|c|!n0 B|3|festa;aponta;trofeu;alegre
T A final é entre {A} e {B} // Um torneio que era para ser brincadeira
D O prêmio é um troféu de lata. {B} {laco} {A}, e metade da cidade apostou alguma coisa.
> Torcer por {A} | Com faixa | ladoA c+14 B-6 fe+1 | {A} ganhou por um ponto e chorou no troféu de lata.
> Torcer pelos dois | Uma faixa de cada lado | AB+10 c+4 B+4 fe+2 | Empataram. Cortaram o troféu ao meio. ~torceu pelos dois lados
> Aumentar o prêmio | Lata não paga conta | cx-1 t+12 fa+2 | Ficou sério. Ninguém riu na final.
`;
