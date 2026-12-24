/* Terceiro lote: as voltas do passado e mais cenas para todas as áreas */
const CENA_T3=`
@eb_carta|af|eco+|9|porta;le;carta;alegre
T Uma carta de {cC} sem remetente // Um envelope com selo de {cC}
D A letra é de {C}, que {lacoC} {E}. Diz só isto: “em {anoE}, você {eco}. Eu era criança e estava no corredor, ouvindo”.
F Em {anoE}, você {eco}. {C} ouviu do corredor, e escreveu anos depois.
> Responder no mesmo dia | Uma página inteira | hu+7 ca+2 C+16 | {C} respondeu à resposta. Já são quatro cartas.
> Mostrar para {E} | É a outra metade da história | hu+6 C+8 | {E} leu duas vezes e pediu para ficar com o envelope.
> Guardar com as importantes | A caixa é pequena | hu+8 | Foi para cima de tudo.
@eb_porta2|afec|eco+|9|loja;entrega;dinheiro;alegre
T Não deixaram você pagar // A conta já estava paga
D A pessoa do caixa apontou para {C}, na mesa do fundo. {C} {lacoC} {E}, e levantou o copo: “{anoE}”. Só isso. Foi quando você {eco}.
F {C} pagou a sua conta por causa de {anoE}, quando você {eco}.
> Sentar com {C} | Tem uma cadeira vazia | hu+8 C+18 | {C} contou o que aconteceu depois daquele dia. Você nunca tinha perguntado.
> Levantar o copo de volta | Está dito | hu+6 es+2 | A mesa inteira levantou também, sem saber por quê.
> Pagar a conta de outra pessoa | E passar adiante | hu+7 g-1 C+8 | A pessoa olhou em volta, procurando. Você olhou para o teto.
@eb_nome|afec|eco+|7|parque;carinho;bola;alegre
T A criança tem o seu nome // Alguém gritou o seu nome no parque
D Não era com você. Era com a criança de {C}, que {lacoC} {E}. “É por causa de {anoE}”, explicou, sem jeito. Você {eco}, e essa família nunca esqueceu.
F Tem uma criança com o seu nome, por causa de {anoE}. Você {eco}.
> Ensinar um truque para a criança | O da moeda | hu+12 C+14 | Ela já faz melhor do que você.
> Prometer ir à festa de aniversário | É em março | hu+9 C+18 g-1 | Você foi. Tinha dois bolos, um para cada nome.
@eb_porta3|ec|eco+|7|estudio;entrega;caixa;alegre
T {C} abriu uma porta para você // Um telefonema que resolveu tudo
D Fazia semanas que ninguém atendia. {C}, que {lacoC} {E}, trabalha lá e reconheceu o seu nome na lista. Em {anoE}, você {eco}. Agora foi a vez de {C}.
F {C} abriu uma porta fechada, porque em {anoE} você {eco}.
> Aceitar, e agradecer | Sem perguntar o tamanho do favor | hype+8 rp+8 C+10 | Eram duas assinaturas e uma chave. Estava tudo em cima da mesa no outro dia.
> Perguntar se vai dar problema | Para {C} | ca+3 C+20 rp+4 | “Vai”, disse {C}. “Um problema bom.”
@em_porta|af|eco-|9|festa;conversa;taca;raiva
T {C} contou a história de {anoE} no meio da festa // Alguém fez um brinde torto
D “Um brinde a quem {eco}.” {C} {lacoC} {E}, e a sala inteira entendeu que não era um elogio.
F {C} fez um brinde no meio da festa: “a quem {eco}”.
> Levantar o copo também | É verdade | hu-3 es+3 C+10 | {C} não esperava por isso. Bebeu sem tirar os olhos do copo.
> Explicar para a sala toda | Com começo, meio e fim | hu-4 ca+2 C-10 | Teve gente que entendeu. Teve gente que foi pegar gelo.
> Pedir para conversar lá fora | Está frio | hu-1 ca+3 C+16 | Lá fora, sem plateia, {C} falou mais baixo. E melhor.
@em_muro|c|eco-|9|rua;so;tinta;raiva
T Pintaram uma frase no muro da prefeitura // O muro amanheceu escrito
D “{anoE}: não esquecemos.” Todo mundo sabe do que se trata: você {eco}. A tinta ainda estava na mão de {C}, que {lacoC} {E}.
F O muro da prefeitura amanheceu com uma data: {anoE}.
> Deixar lá | A cidade é de quem escreve também | fe+1 cu+2 C+14 | Virou ponto de encontro. “Me espera no 'não esquecemos'.”
> Pintar por cima | De branco | fe-2 C-16 | Dá para ler, quando chove.
> Escrever embaixo | “Nem eu” | fe+3 hu+3 C+20 | {C} emprestou o pincel.
@em_preco|e|eco-|9|reparticao;entrega;papel;raiva
T {C} atendeu o seu pedido por último // Uma assinatura que não sai
D Falta um carimbo, e quem carimba é {C}, que {lacoC} {E}. “Volte amanhã.” Já é o quinto amanhã. Em {anoE}, você {eco}.
F Um carimbo levou meses, porque em {anoE} você {eco}.
> Falar de {anoE} | Alguém tem de começar | ca+4 C+18 | {C} tirou os óculos. Carimbou no fim da conversa, sem ninguém pedir.
> Esperar o sexto amanhã | Paciência | gas-4 rp-3 | No nono, carimbou. De cabeça para baixo.
> Procurar outro caminho | Mais longo e mais caro | cx-2 C-8 | Deu certo. {C} ficou sabendo, e sorriu.
@em_volta|afec|eco-|6|onibus;conversa;mala;choro
T {C} sentou do seu lado no ônibus // Quatro horas até {cC}
D Nenhuma cadeira livre, e {C} {lacoC} {E}. Depois de uma hora de silêncio: “foi você que {eco}, não foi?”. Era {anoE}. Faltavam três horas de estrada.
F Foram quatro horas de ônibus ao lado de {C}, falando de {anoE}.
> Contar tudo, do começo | Tem tempo | hu+2 ca+4 C+24 | Na chegada, {C} pegou as duas malas. Sem querer, ou por querer.
> Dizer que se arrepende | São duas palavras | ca+3 C+18 es+1 | {C} olhou pela janela até a placa de {cC}. “Tá bom”, disse, na descida.
> Fingir que dormiu | Por três horas | hu-4 C-14 | {C} sabia. Cobriu você com um casaco assim mesmo.
@el_lista|afec|eco|5|cozinha;le;lista;
T {C} faz uma lista de quem ajudou e de quem não ajudou // O seu nome está em uma lista
D A lista fica na porta da geladeira de {C}, que {lacoC} {E}. Do lado do seu nome está escrito “{anoE}”, e um ponto de interrogação.
F Na geladeira de {C}, o seu nome tem um ponto de interrogação desde {anoE}.
> Tirar a dúvida | Contar o que aconteceu de verdade | ca+3 C+12 | {C} apagou o ponto de interrogação. Ficou só a data.
> Perguntar quem mais está na lista | Por curiosidade | hu+4 ca+2 fio | Era uma lista ótima. Tinha até um cavalo.
@n_mudanca|af|!n0 dist|3|porta;entrega;caixa;
T {A} mandou uma caixa para você guardar // “Não abre, tá?”
D A caixa veio de {cA}, pesa pouco e faz barulho de madeira. {A} disse que explica quando conseguir {quer1}.
> Guardar sem abrir | Palavra é palavra | c+18 r+6 | Está no alto do armário. De vez em quando, você olha para ela. Ela parece olhar também. ~guardou uma caixa de {A} sem abrir
> Balançar um pouco | Isso não é abrir | hu+4 r+4 c+4 | Fez um barulho diferente. Agora é pior.
> Abrir | Só um canto | sab? c-10 r+14 | {quase} Você fechou com a mesma fita. {A} vai saber.
@n_chuva|af|!n0|3|rua;corre;chuva;
T Uma marquise, você, {A} e muita chuva // A chuva pegou você e {A}
D Trinta minutos, uma marquise e nenhum telefone funcionando. {A} começou falando do tempo e terminou falando de {quer1}.
> Deixar chover | Que demore | c+16 hu+6 | Parou de chover, e ninguém saiu do lugar. ~ficou na chuva ouvindo {A}
> Correr até o carro | São duas quadras | hu+7 c+6 sa-1 | O carro estava trancado. A chave, na marquise.
> Dividir o guarda-chuva quebrado | Metade para cada | c+12 hu+5 | Os dois chegaram molhados do mesmo lado.
@n_receita|af|!n0|3|cozinha;aponta;panela;alegre
T {A} quer fazer {com} // Uma receita de {cA} na sua cozinha
D É a receita da família de {A}, e falta um ingrediente que só existe lá. “Não é a mesma coisa”, disse, chorando de rir com a colher na mão.
> Inventar um substituto | Com coragem | hu+8 c+12 | Ficou estranho. Virou a versão oficial da casa.
> Buscar o ingrediente em {cA} | São só algumas horas | g-2 c+18 hu+6 d+4 | Trouxeram três pacotes e uma história para cada um. ~foi até {cA} buscar um ingrediente
> Pedir comida | Rápido e honesto | hu+3 c-2 | {A} comeu olhando para a panela.
@n_foto|af|!n0 B|3|sala;aponta;retrato;
T Uma foto cortada ao meio // Falta alguém na foto de {A}
D {A} mostrou as fotos antigas. Em uma delas, falta um pedaço, bem cortado, com tesoura. O braço que sobrou tem o relógio de {B}.
> Perguntar o que aconteceu | Com a foto na mão | sab? t+4 c+6 | {quase}
> Virar a página | Devagar | c+10 r+6 | {A} agradeceu com os olhos e contou outra história.
> Procurar a outra metade | {B} deve ter | AB+16 ca+3 r+6 | {B} tinha, dentro da carteira, dobrada para o outro lado. ~achou a outra metade de uma foto de {A}
@n_sonhou|af|!n0|3|quarto;fone;telefone;susto
T {A} ligou às quatro da manhã // Um sonho com hora marcada
D “Sonhei que você esquecia o meu nome.” Silêncio. “Bobagem, dorme.” Mais silêncio. {A} não desligou.
> Dizer o nome de {A}, devagar | Três vezes | c+20 hu+3 | {A} riu na segunda e dormiu na terceira. ~disse três vezes o nome de {A}, de madrugada
> Contar um sonho pior | Tem um com um pato | c+10 hu+7 | O pato virou assunto por anos.
> Dizer que é tarde | É tarde | c-10 | {A} disse que sabia.
@n_presente|af|!n0|3|festa;entrega;caixa;alegre
T {A} deu um presente sem motivo // Um embrulho feito com jornal
D Dentro, uma coisa que você tinha comentado uma vez, há anos, sem importância. {A} guardou a frase até achar.
> Perguntar como lembrou | Nem você lembrava | c+14 hu+8 | {A} encolheu os ombros. {A} guarda tudo. ~ganhou de {A} uma coisa que nem lembrava de querer
> Procurar um à altura | Vai levar meses | c+10 g-2 ca+2 | Você achou em {cB2}. {A} ficou sem palavras, e isso quase nunca acontece.
@n_hospital|af|!n0 B|3|hospital;conversa;flores;susto
T {B} precisou de {A}, e de você // Um corredor e três cadeiras
D {B} {laco} {A}. Nessa hora, isso não importou. {A} não largou a sua mão, e você não largou a máquina de café.
> Ficar até de manhã | As três cadeiras | c+18 B+14 AB+16 hu-2 | {B} acordou e perguntou quem tinha comido a gelatina. ~passou a noite no hospital com {A} e {B}
> Cuidar da papelada | Alguém tem de fazer | c+12 B+10 ca+2 | Você assinou onze folhas. Nenhuma era a certa. A décima segunda era.
> Buscar gente para ajudar | Rápido | AB+10 c+6 | Em uma hora, eram nove no corredor. A enfermeira contou duas vezes.
@n_aposta|af|!n0 d<70|3|bar;conversa;dinheiro;alegre
T {A} apostou com você // Um aperto de mão com testemunhas
D “Se eu conseguir {quer1} até o ano que vem, você raspa a cabeça. Se não, quem raspa sou eu.” O bar inteiro ouviu.
> Apertar a mão | O cabelo cresce | d+20 hu+7 c+8 | O dono do bar anotou na parede, com data. ~apostou o próprio cabelo com {A}
> Trocar o prêmio | Um jantar já está bom | d+10 c+6 | O bar vaiou.
> Apostar contra, em segredo | O bar aceita | g+2 c-8 r+14 | Alguém viu o seu nome no caderno.
@a_banho|a|!n0|2|banheiro;canta;microfone;alegre
T {A} canta no banho // Um show no banheiro
D É sempre a mesma música, com a letra errada no mesmo lugar. Hoje a letra errada tinha {quer1} no meio.
> Aplaudir do corredor | De pé | hu+8 c+12 | Teve bis. Teve sabonete no olho.
> Corrigir a letra | Uma vida inteira ouvindo errado | hu+4 c-2 | {A} disse que a versão do banheiro era melhor. Era.
> Gravar escondido | Só para você | hu+6 r+4 c+6 | Você ouve nos dias ruins. ~gravou {A} cantando no banho
@a_mapa|a|!n0 dist|3|cozinha;aponta;mapa;
T {A} marcou um caminho no mapa // Uma linha vermelha entre duas cidades
D Começa aqui, passa por {cB2} e termina em {cA}. “São nove dias. A gente nunca teve nove dias.”
> Achar nove dias | Em algum lugar tem | g-3 gas-4 hu+12 c+20 | Foram onze. Ninguém sentiu falta de vocês do jeito que vocês imaginavam. ~achou nove dias para {A}
> Fazer em pedaços | Um fim de semana por vez | g-1 hu+6 c+12 | Já fizeram quatro. A linha vermelha está quase inteira.
> Pendurar o mapa na parede | Para lembrar | c-4 r+8 | Ficou bonito. {A} passa por ele todo dia.
@a_visita|a|!n0 B|3|jantav;conversa;taca;
T {B} jantou com vocês pela primeira vez // Três taças e um assunto proibido
D Combinaram de não falar de {quer1}. {B} falou antes do pão chegar.
> Rir | O combinado durou quatro minutos | hu+6 AB+8 c+8 | A noite melhorou depois que não tinha mais nada para esconder.
> Mudar de assunto com classe | “E o pão?” | es+2 c+10 t-4 | Falaram de pão por quarenta minutos. Foi interessante, inclusive.
> Perguntar o que {B} acha | Já que começou | ca+3 t+8 AB-4 d+6 | {B} achava muita coisa. Duas serviam.
@a_medo2|a|!n0 r>30|4|noite;conversa;xicara;susto
T {A} acordou e perguntou se você ia embora // Uma pergunta no escuro
D “Todo mundo que eu gostei acabou indo.” Falou sem virar para o seu lado. A luz do corredor estava acesa.
> “Eu estou aqui” | Três palavras | c+20 r-14 | {A} virou para o seu lado. ~disse “eu estou aqui” no escuro
> Contar um medo seu | Tem um parecido | c+16 r-10 ca+2 | Empataram. Dormiram com a luz do corredor acesa.
> Dizer que ninguém sabe o futuro | É honesto | c-12 r+12 t+6 | {A} apagou a luz do corredor.
@f_velho|f|!n0 y2000|3|parque;senta;xadrez;
T {A} quer comprar o banco da praça // Uma amizade antiga e um banco
D Não o banco de dinheiro. O de sentar. “É onde a gente resolveu tudo.” A prefeitura disse que não está à venda.
> Fazer um abaixo-assinado | Só vocês dois assinam | hu+6 c+14 | Um cachorro carimbou com a pata. Foi aceito como terceira assinatura.
> Levar o banco à noite | Pesa mais do que parece | c+16 hu+9 r+10 | Está na sua garagem. Na praça, colocaram outro, e ele é horrível. ~roubou um banco de praça com {A}
> Sentar mais vezes | Enquanto ele está lá | c+16 hu+5 | Terças e quintas. O banco range no mesmo lugar.
@f_segredo2|f|!n0 sab|4|bar;conversa;copos;
T Trocaram segredos em um guardanapo // Um por um
D Você sabe o de {A}. {A} disse que é injusto, empurrou um guardanapo e uma caneta e ficou esperando.
> Escrever um de verdade | O que você nunca contou | c+24 r-10 hu+3 | {A} leu, dobrou e comeu o guardanapo. ~escreveu um segredo em um guardanapo para {A}
> Escrever um pequeno | O do vaso quebrado | c+8 hu+4 | {A} riu. Sabia que tinha um maior.
> Empurrar de volta | Hoje não | c-8 r+8 | {A} guardou o guardanapo em branco.
@f_carro|f|!n0 y1990|3|estrada;aponta;carro;alegre
T {A} comprou um carro que não anda // “Só falta a parte de andar”
D É lindo. Tem dois donos anteriores e uma família de gatos no porta-malas. {A} vai para {cA} com ele, um dia.
> Empurrar | Até a oficina, pelo menos | c+14 hu+8 sa+1 | Os gatos foram junto, na janela.
> Aprender a consertar | Com {A}, aos sábados | c+20 ca+3 d+6 | Levou dois anos. Anda. Só para a esquerda. ~consertou um carro com {A} por dois anos
> Ficar com um gato | O cinza | hu+9 c+8 | O gato mora na sua casa. O carro continua no mesmo lugar.
@f_plateia|f|!n0 d>30|3|teatro;palmas;cortina;alegre
T {A} contou a sua história em um palco // Você estava na terceira fila
D Trocou os nomes, mas trocou mal. A plateia riu nos lugares certos. No fim, a personagem que era você fez uma coisa que você não fez.
> Perguntar por que mudou | Na saída | c+12 ca+3 | “Porque eu queria que tivesse sido assim”, disse {A}.
> Fazer o que a personagem fez | Ainda dá tempo | c+22 hu+8 d+6 | {A} viu, e não disse de quem era a ideia. ~fez na vida o que {A} inventou em um palco
> Aplaudir e ir embora | Com as mãos doendo | hu+4 c-4 | {A} procurou você no camarim.
@e_fila|e|!n0|3|estudio;aponta;cartao;alegre
T Alguém veio de {cA} só para conhecer {A} // Uma pessoa na porta do {est}
D Trouxe um jogo seu e pediu o autógrafo de {A}, não o seu. Joga desde criança. Sabe até qual fase foi {A} quem fez.
> Chamar {A} e deixar os dois | Sem interromper | c+18 gas+4 hu+3 | {A} voltou com os olhos vermelhos e trabalhou até tarde, de propósito. ~deixou {A} receber o próprio aplauso
> Pedir uma foto dos três | Para a parede | c+10 hype+4 | Você ficou com os olhos fechados.
> Autografar também | Já que está aqui | es+1 c-6 | A pessoa agradeceu, por educação.
@e_ferias|e|!n0 t>25|3|estudio;so;relogio;cansado
T {A} não tira férias há {tempo2} // Alguém deixou um calendário na sua mesa
D Está marcado em vermelho: nenhum dia de {A}. {Bn} disse que ligou três vezes, e que {A} atendeu falando de prazo.
> Mandar {A} para casa | Hoje, agora | c+16 t-18 gas-3 | {A} ligou duas vezes no primeiro dia. No terceiro, esqueceu. ~mandou {A} descansar à força
> Pagar uma viagem para {cX} | Só de ida e volta | cx-1 c+18 t-20 d+6 | Voltou com cor, histórias e menos pressa.
> Agradecer a dedicação | É raro | c-8 t+12 gas+3 r+8 | {A} agradeceu o agradecimento, digitando.
@e_reuniao|e|!n0 B|3|estudio;briga;planta;
T {A} e {B} discordam sobre o final do jogo // Dois finais para o mesmo jogo
D {A} quer que doa. {B} quer que as pessoas durmam. {B} {laco} {A}, e o argumento já passou do jogo faz tempo.
> Ficar com o final que dói | O de {A} | ladoA c+14 B-10 rp+6 | Chegaram cartas. Muitas. Uma dizia “obrigado, eu precisava”.
> Ficar com o final que abraça | O de {B} | ladoB B+14 c-8 rp+6 | Chegaram cartas também. Desenhadas.
> Fazer os dois | E esconder um | AB+18 c+10 rp+10 gas-5 | Levaram um ano para achar o segundo. {A} e {B} comemoraram na mesma mesa. ~deixou {A} e {B} fazerem dois finais
@e_planta|e|!n0|2|estudio;aponta;planta;alegre
T A planta de {A} deu flor // Uma flor em cima do monitor
D Fazia seis anos que ninguém sabia que aquilo era uma planta. {A} pediu silêncio para mostrar.
> Parar tudo por cinco minutos | A flor dura pouco | gas+7 c+12 hu+4 | Foram os cinco minutos mais produtivos do mês.
> Colocar a flor no jogo | Em um canto, sem avisar | c+16 rp+5 hype+2 | Só três pessoas no mundo acharam. {A} respondeu às três. ~escondeu a flor de {A} em um jogo
@c_ponte2|c|!n0|3|parque;aponta;cano;
T Acharam um túnel embaixo da praça // Um buraco que não estava na planta
D {A} desceu primeiro. O túnel é antigo, está seco e vai na direção de {cA}. Ninguém sabe quem fez, e todo mundo tem um palpite.
> Descer também | Com capacete | hu+7 cu+2 c+14 r+8 | No meio do caminho, tinha uma mesa posta para dois, coberta de pó.
> Abrir para visita | Com luz e corrimão | cx-2 cu+4 fa+2 | A fila dá a volta. Um guia inventa uma história nova a cada grupo.
> Tapar | Vai que cai | fe-1 c-10 te+1 | {A} pediu para deixar um cano, só para ouvir. ~tapou o túnel que {A} achou
@c_cancao|c|!n0|3|festa;canta;violao;alegre
T Fizeram uma música sobre {A} // A cidade inteira canta o nome de {A}
D Não é um elogio, nem uma ofensa. É uma música boa, com um refrão sobre {quer1}. {A} já ouviu na padaria, no ônibus e no próprio telefone.
> Pedir que toquem na praça | Com {A} na primeira fila | c+12 fe+3 cu+2 hu+4 | Na terceira vez, {A} cantou junto.
> Pedir para mudar o refrão | Com jeito | c+6 cu-1 | Mudaram. Ficou pior, e mais popular.
> Lançar em disco | Já que todo mundo canta | cx+2 fa+2 c-4 t+6 | Vendeu bem. {A} pediu a parte de quem é o assunto.
@c_heranca|c|!n0 B|3|reparticao;le;papel;susto
T Um testamento citou {A} e a cidade // {B} abriu o testamento em voz alta
D Alguém de {cB2} deixou metade de tudo para {A}, e metade para a sua cidade, com uma condição: que os dois se entendam em um ano. {B} é quem vai julgar.
> Começar hoje | Um ano passa rápido | c+16 d+10 B+6 | {B} apareceu todo mês, com uma prancheta. Na décima visita, esqueceu a prancheta. ~cumpriu com {A} a condição de um testamento
> Dividir sem condição | E deixar {B} sem função | cx+3 B-12 c+4 r+10 | {B} guardou a prancheta. “Por enquanto.”
> Doar a parte da cidade para {A} | Faz mais falta lá | c+24 fe+1 cx-1 | {A} não soube o que dizer, e disse isso por meia hora.
@c_frio|c|!n0|3|nevasca;abraco;casaco;
T O inverno chegou com {A} na rua // A noite mais fria do ano
D {A} estava dormindo no carro. Não era falta de dinheiro. Era falta de coragem de voltar para {cA} sem ter conseguido {quer1}.
> Abrir o teatro para quem precisar | A noite toda | fe+4 cu+1 c+16 cx-1 | Dormiram quarenta pessoas no palco. De manhã, alguém fez café para todas. ~abriu o teatro na noite mais fria
> Levar {A} para a sua casa | O sofá é bom | c+20 hu+3 | {A} dormiu doze horas e deixou a casa mais arrumada do que achou.
> Pagar um hotel | Quarto com aquecedor | g-2 c+8 | {A} mandou o cartão do hotel de volta, com um desenho.
@c_carta|c|!n0|3|escola;le;carta;alegre
T Uma turma de {cA} escreveu para a cidade // Trinta e duas cartas com desenho
D {A} trouxe em uma sacola. Querem saber como é aqui, se tem mar, se tem robô e se vocês conhecem {quer1}.
> Responder uma por uma | Trinta e duas | c+16 cu+2 hu+6 ca+2 | A última resposta levou quatro meses. A criança já tinha mudado de letra. ~respondeu a trinta e duas crianças de {cA}
> Convidar a turma | Ônibus, lanche e bagunça | cx-1 fe+3 pop+1 c+14 | Um menino perguntou se podia ficar. A professora olhou para o lado, pensando na mesma coisa.
@c_estatua2|c|!n0 B|3|parque;aponta;estatua;raiva
T A estátua parece {B} // Inauguraram a estátua errada
D Era para ser {A}. O escultor trabalhou com uma foto trocada. {B} está adorando. {A}, não.
> Trocar a placa | E pedir desculpas a {A} | c+12 B-8 fe+1 | A placa diz {A}. O nariz diz {B}.
> Deixar assim | Ninguém repara | B+12 c-14 hu+3 | Todo mundo repara. Virou ponto de encontro: “na estátua errada”.
> Fazer outra, do lado | Os dois | cx-1 c+10 B+8 cu+2 | O escultor trocou as fotos de novo. ~deixou a cidade com duas estátuas trocadas
`;
