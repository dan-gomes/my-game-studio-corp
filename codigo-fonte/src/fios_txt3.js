/* ============================================================
   SINAIS, FINAIS, CRÔNICA E EPÍLOGO
   Um fio termina de acordo com o que aconteceu nele. F é a frase que
   vai para o livro da sua vida. "perda" só acontece depois de um sinal.
   ============================================================ */
const SINAL_T=`
@sg_mala|a|c<48|1|quarto;so;mala;triste
T A mala de {A} saiu do armário // Uma mala aberta em cima da cama
D Está vazia. {A} disse que era só para tirar o cheiro de guardado. O tom de voz não combinou com a frase.
> Sentar na cama e perguntar | Agora, e não depois | sg c+16 t-10 r-10 | {A} fechou a mala. Vocês conversaram até o quarto ficar claro.
> Ajudar a tirar o cheiro | E fingir que acreditou | sg r+12 c-4 | A mala ficou três dias na varanda.
> Perguntar para onde | Já que é assim | sg t+14 d+8 | “Ainda não sei”, disse {A}. O “ainda” ficou no quarto.
@sg_janta|a|c>=48|1|cozinha;conversa;prato;
T {A} colocou dois pratos e comeu em pé // Um jantar com pressa
D Vocês estão bem. É outra coisa. {A} olha para {quer1} como quem olha para um relógio.
> Pedir que sente | E desligar o telefone | sg c+12 r-8 | {A} sentou. A comida tinha esfriado, e ninguém ligou.
> Perguntar o que você pode fazer | De verdade | sg d+14 c+8 | {A} disse. Era menos do que você imaginava.
> Comer em pé também | Solidariedade | sg hu+3 r+8 | Riram. O assunto ficou no fogão.
@sg_resp|f|x|1|bar;so;celular;
T {A} respondeu para outra pessoa // Uma mensagem que não era para você
D “Não conta para ninguém ainda, principalmente para…” E o seu nome. {A} apagou em dez segundos. Você leu em três.
> Perguntar na mesma hora | “Principalmente por quê?” | sg t+8 r-14 c+4 | {A} demorou, e contou a metade. Era a metade ruim.
> Fingir que não viu | Muita gente faz isso | sg r+16 ca+2 | {A} ficou uma semana mais gentil do que o normal.
> Responder com uma figurinha | Quebra o gelo | sg hu+4 c+4 r+6 | {A} respondeu com outra. O assunto ficou embaixo das duas.
@sg_conta|f|x|1|porta;entrega;envelope;susto
T {Bn} veio avisar sobre {A} // Um recado que ninguém queria dar
D “Eu não falei nada, tá? Mas abre o olho com {A}.” {Bn} não quis explicar e aceitou um café mesmo assim.
> Procurar {A} no mesmo dia | Antes que cresça | sg c+12 r-12 t+4 | {A} já esperava por você, com a cadeira puxada.
> Agradecer e ficar de olho | De longe | sg r+8 ca+3 c-6 | {A} notou que você notou.
> Defender {A} | Sem saber de quê | sg c+10 r+10 | {Bn} terminou o café. “Depois não diz que eu não avisei.”
@sg_mesa|e|x|1|estudio;so;caixa;triste
T A gaveta de {A} está vazia // A planta de {A} mudou de casa
D Levou a caneca, os retratos e a planta. Continua chegando no horário e respondendo “tudo certo”. Uma mesa assim diz outra coisa.
> Levar uma planta nova | E sentar um pouco | sg c+16 r-12 | {A} colocou a planta no mesmo lugar da outra. Aos poucos, a caneca voltou.
> Perguntar se chegou outra proposta | Direto | sg t+6 r-6 ca+2 | Tinha chegado. {A} ainda não tinha respondido.
> Trocar as senhas | Só por garantia | sg c-18 r-16 | {A} descobriu na segunda-feira, quando não conseguiu trabalhar.
@sg_copia|e|x|1|estudio;aponta;cartucho;susto
T Alguém copiou a pasta do projeto // Uma cópia a mais
D O registro mostra uma cópia feita de madrugada, com a senha de {A}. Pode ser zelo. {A} é de guardar as coisas.
> Perguntar | Com a porta aberta | sg c+6 r-14 t+6 | “Era para trabalhar em casa.” Talvez fosse. A partir daí, foi.
> Não comentar | E anotar o dia | sg r+14 ca+3 | Você passou a olhar para os lados. {A} também.
> Agradecer pelo cuidado | Em público | sg c+12 r-4 gas+2 | {A} ficou vermelh{o/a}. Por um motivo ou por outro.
@sg_cartaz|c|x|1|rua;so;jornal;raiva
T Apareceram cartazes sobre {A} // As paredes amanheceram falando
D De um lado da rua, a favor. Do outro, contra. Alguém escreveu o seu nome nos dois.
> Chamar todo mundo para a praça | Uma conversa só | sg t-16 c+6 fe+1 | Falaram por quatro horas. Os cartazes caíram com a chuva, e ninguém recolocou.
> Mandar tirar os cartazes | Todos | sg t+12 r+8 fe-1 | No dia seguinte, tinha o dobro.
> Ler um por um | Tem erro de português | sg ca+3 c+4 | Em um deles, embaixo, em letra pequena: “{A} já fez a mala”.
@sg_noite|c|x|1|parque;conversa;planta;
T {A} parou de ir à praça // Um banco vazio na praça
D Toda manhã, {A} sentava ali. Faz uma semana que o banco está vazio, e {Bn} disse que tem uma van na frente da casa.
> Bater na porta | Com {com} | sg c+16 r-8 | {A} abriu. As caixas estavam montadas, e ainda vazias.
> Mandar um recado | Bem escrito | sg c+4 | {A} guardou o papel no bolso, junto com as chaves da van.
> Esperar | A cidade é livre | sg r+14 c-6 | A van ligou o motor uma vez, só para testar.
`;
const FIM_T=`
@fa_sim|a|c>=54 d>=52|3|parque;abraco;flor;amor
T {A} conseguiu // No meio da comemoração, {A} procurou você
D Todo mundo queria falar com {A}. {A} atravessou a sala inteira para falar com você primeiro. {reaS}
F {A} {feito}. Você foi a primeira pessoa a saber.
> Abraçar sem dizer nada | Está dito | ok hu+14 c+14 | Ficaram assim até alguém pedir licença para passar.
> [par] Falar de casamento ali mesmo | Já que o dia é bom | ok cas hu+10 c+10 | {A} riu, chorou e respondeu antes do fim da pergunta.
> [paq] Dizer o que sente | Não vai ter hora melhor | ok nam hu+12 | {A} disse que estava esperando desde aquele {cenaF}.
> Perguntar “e agora?” | Sempre tem um agora | ok ca+3 hu+6 rp+4 | “Agora é a sua vez”, disse {A}. E não era brincadeira.
@fa_vai|a|perda d>=50 c<50|3|aero;aceno;mala;choro
T {A} vai embora // Um portão, duas malas, uma pessoa a menos
D {A} conseguiu o que queria, e fica longe daqui. “Eu ia pedir para você vir. Aí percebi que fazia tempo que a gente não pedia nada.”
F {A} {feito}, e foi embora sem você.
> Levar as malas até o portão | Com dignidade | ok sepA hu-6 es+3 volt | {A} olhou para trás uma vez. Uma vez é muito.
? Pedir que fique | Em voz alta, no meio de todo mundo | 38 | c+20 hu+10 | {A} largou a mala. A mala caiu no pé de alguém. | ok sepA hu-12 volt | {A} segurou o seu rosto e disse que não. Devagar, para doer menos.
> Ir junto | Com a roupa do corpo | ok ir g-12 gas-14 hu+12 c+26 | O estúdio ligou onze vezes. Lá, {cos}, e vocês começaram de novo, com dois garfos.
@fa_fica|a|d<52 c>=54|3|sala;abraco;caixa;triste
T {A} guardou o sonho em uma caixa // Não deu, e {A} ficou
D “Não deu. E eu não me arrependo de ter tentado, nem de você ter visto.” A caixa foi para cima do armário, com etiqueta.
F {A} não conseguiu {quer1}, e ficou ao seu lado mesmo assim.
> Deixar a caixa onde está | Um dia, quem sabe | hu+5 c+14 volt | De vez em quando, {A} olha para cima do armário.
> Abrir a caixa todo ano | No mesmo dia | hu+8 c+18 | Virou uma tradição, com {com} e uma vela.
> Prometer que ainda vai dar | Pela segunda vez | c+8 hu+3 prom | {A} sorriu com metade da boca. A outra metade acreditou.
@fa_fim|a|perda c<42|4|porta;so;chave;choro
T A última conversa // {A} deixou a chave em cima da mesa
D Ninguém gritou. {A} fez uma lista do que era de quem, e a lista era curta. No fim, sobrou uma caneca que ninguém quis levar.
F Você e {A} terminaram em uma terça-feira, sem culpa e sem jeito.
> Ficar com a caneca | Alguém precisa | sepA hu-8 | Você toma café nela. Todo dia, por um tempo.
> Pedir desculpas pelo que falta | O que você sabe e o que não sabe | sepA hu-4 ca+4 volt | {A} pediu também. Foi a melhor conversa em meses, e chegou atrasada.
? Propor recomeçar do zero | Com outro nome, em outra mesa | 30 | c+30 hu+12 | “Muito prazer”, disse {A}, estendendo a mão. | sepA hu-14 | “A gente já fez isso”, disse {A}. Era verdade. Duas vezes.
@fa_seg|a|sab r>=52 !rev|4|festa;briga;jornal;susto
T Souberam por outra pessoa // O segredo de {A} chegou antes de {A}
D No meio de um almoço, alguém disse em voz alta: {A} {seg}. {Qn} estava na mesa. {A} olhou para você, para saber se tinha sido você.
F O segredo de {A} apareceu no pior almoço do ano.
> “Não fui eu, e eu sabia” | As duas verdades | rev c+10 t+8 ca+3 | {Qreage} {A} acreditou na primeira parte e demorou na segunda.
> Levantar e tirar {A} dali | Conversa se resolve do lado de fora | rev c+18 hu-2 | Ficaram no carro, com o motor desligado, até o almoço acabar sem vocês.
> Deixar que {A} explique | É a história de {A} | rev c-12 t+10 | {reaD} {Qreage}
@fa_lado|a|ladoB c<56|3|sala;conversa;xicara;
T {A} não esqueceu aquele dia // “Você ficou do lado de {B}”
D Foi há {tempo}. {A} trouxe o assunto como quem traz um prato quente: com cuidado e sem conseguir segurar por muito tempo.
F {A} e você levaram {tempo} para falar daquele dia com {B}.
> Dizer que errou | Sem explicar | c+26 t-20 ca+2 | {A} soltou o prato. Metaforicamente.
> Dizer que faria de novo | É verdade | c-20 t+16 r+12 sg | {A} agradeceu a sinceridade, e dormiu na sala.
> Chamar {B} para a conversa | Três xícaras | AB+24 c+10 ca+3 | {B} chegou com {com}. Levou uma hora para alguém rir.
@fa_calmo|a|x|1|praia;conversa;concha;alegre
T Nada saiu como planejaram // Um domingo comum com {A}
D {A} queria {quer}. A vida deu metade, atrasou a outra e trouxe coisas que não estavam na lista. {A} está dormindo no seu ombro.
F Com {A}, quase nada saiu como o planejado. Foi bom.
> Ficar sem se mexer | O braço já dormiu também | hu+12 c+12 | Vocês perderam a hora do almoço, e não fizeram falta.
> Acordar {A} e propor outra lista | Mais curta | hu+6 c+8 rp+3 | O primeiro item: “dormir mais”.
@ff_feito|f|d>=52 c>=52|3|bar;palmas;taca;alegre
T {A} conseguiu, e pediu a palavra // Um brinde com o seu nome no meio
D {A} bateu com a colher no copo. O discurso tinha três frases, e a segunda era sobre você. {reaS}
F {A} {feito}, e contou para todo mundo que você ajudou.
> Chorar um pouco | Ninguém viu. Todo mundo viu | ok hu+14 c+12 | Alguém tirou uma foto. Está na parede até hoje.
> Devolver o brinde | “Foi você” | ok hu+10 c+14 es+2 | Ficaram nisso por dez minutos, até alguém pedir para comer.
> [est] Chamar para trabalhar com você | Agora que sabe do que é capaz | ok eq hu+6 | {A} pediu uma noite para pensar, e ligou em quarenta minutos.
@ff_sozinho|f|perda d>=50 c<48|3|rua;so;jornal;triste
T {A} conseguiu, e você soube pelo jornal // Uma foto, muita gente, você não
D Na foto, {A} sorri entre pessoas que você não conhece. A legenda agradece a “quem ficou até o fim”.
F {A} {feito}. Você soube pelo jornal.
> Mandar flores | Sem cartão | ok hu-3 c+10 volt | {A} soube de quem eram. Só você manda flores com um cacto no meio.
> Ligar e dar os parabéns | A voz sai estranha | ok hu-2 ca+3 c+14 | {A} ficou em silêncio e disse: “achei que você não vinha mais”.
> Dobrar o jornal | E guardar | ok hu-7 volt | Está em uma gaveta, com a data.
@ff_sofa|f|d<50 c>=50|3|sala;conversa;mala;triste
T {A} perdeu tudo e trouxe uma mochila // O seu sofá tem um novo morador
D “São só uns dias.” Lá se foi {quer1}, e junto foram o aluguel, a geladeira e uma parte da voz.
F {A} dormiu no seu sofá por {tempo2}, e levantou.
> Dar a chave da casa | Os dias que forem precisos | hu+4 c+24 g-3 volt | Foram muitos dias. Um dia, {A} deixou a chave na mesa, com um bilhete e um bolo.
> [est] Arrumar um lugar no estúdio | Começar por baixo | eq c+14 gas+2 | {A} chegou uma hora antes no primeiro dia, e ficou na calçada, esperando abrirem.
> Combinar uma data | Um mês | c-10 g-1 | {A} saiu no vigésimo nono dia.
@ff_sumiu|f|perda r>=50|3|aero;so;foto;triste
T Ninguém sabe de {A} // {A} sumiu na terça-feira
D Sem bilhete, sem mala, sem aviso. A vizinha viu {A} sair às cinco, com {com} em um saco de papel, como quem vai e volta.
F {A} sumiu sem se despedir. Um dia, talvez, volte com a explicação.
> Procurar em {cX} | É para onde {A} olhava | some volt hu-4 g-3 ca+3 | Mostraram uma mesa, ainda com o copo. Tinha saído fazia uma hora.
> Contar o que você sabia | Para a família | some rev volt hu-6 | {Qreage} Ninguém dormiu naquela noite.
> Esperar | {A} tem o seu endereço | some volt hu-5 | O endereço continua o mesmo. Você não quis mudar.
@ff_vendeu|f|perda c<40 !n0|3|bar;briga;jornal;raiva
T {A} contou a sua história para uma revista // Seis páginas sobre você, sem você
D Tem coisa verdadeira, tem coisa aumentada e tem uma frase que você disse chorando. Pagaram bem. {A} disse que precisava, para {quer}.
F {A} vendeu a sua história para uma revista, com uma frase que era só de vocês.
> Não responder | Em uma semana, esquecem | hu-9 fas-.3 c-20 | Esqueceram. Você, não.
> Dar a sua versão | Com calma, na televisão | fas+.5 hu-5 es+3 t+10 | Terminou com você pedindo que deixassem {A} em paz. Isso, sim, virou notícia.
> Ir falar com {A} | Com a revista na mão | c+16 hu-2 ca+4 volt | {A} leu a frase em voz alta, e parou no meio.
@ff_amor|f|c>=66 livre|5|porta;quase;chave;amor
T {A} demorou na despedida // Uma amizade parada na porta
D Já tinham dito tchau três vezes. {A} ficou com a mão na maçaneta e falou de {quer1} mais uma vez, sem ouvir o que estava dizendo.
F Uma amizade com {A} mudou de nome em uma despedida.
> Dizer “fica” | Uma palavra | nam hu+14 | {A} soltou a maçaneta. A porta ficou aberta a noite inteira, e ninguém reparou.
> Dar um abraço comprido | E só | c+6 hu+2 ca+2 | {A} entendeu. Foi a coisa mais delicada que vocês já fizeram.
> Fingir que o telefone tocou | Não tocou | c-10 hu-3 | {A} olhou para o telefone, desligado em cima da mesa.
@ff_casal|f|AB>=32|4|festa;danca;bolo;alegre
T {A} e {B} vão se casar // A culpa é sua
D Está no convite: “culpa de”, e o seu nome. Tudo começou naquele dia em que você se meteu na história dos dois.
F {A} e {B} se casaram, e colocaram o seu nome no convite.
> Fazer um discurso | Curto. Prometido | casaAB hu+13 es+3 c+10 | Durou vinte minutos. Só {B} dormiu.
> Cuidar da música | O seu poder favorito | casaAB hu+11 c+8 | Às três da manhã, a avó de alguém pediu para aumentar.
@ff_dois|f|ladoB AB<0|3|parque;so;bola;triste
T A cadeira do meio ficou vazia // Você escolheu, e os dois sabem
D {A} não vai aonde {B} vai. {B} não vai aonde {A} vai. Você virou uma agenda com dois lados que não se tocam.
F {A} e {B} nunca mais sentaram na mesma mesa.
> Continuar com os dois, em dias diferentes | Cansa, e funciona | c+6 B+6 hu-2 | Terça é de {A}. Quinta é de {B}. Na quarta, você descansa.
? Convidar os dois, sem avisar | Um jantar, uma mentira | 40 | AB+40 c+14 hu+12 | {B} riu primeiro. {A} disse que não tinha graça, rindo. | c-16 B-16 hu-6 | Foram embora em carros diferentes, cada um com metade do bolo.
> Escolher de uma vez | {A} ou {B} | ladoA c+18 B-26 | {A} não comemorou. Só puxou a cadeira.
@ff_calmo|f|x|1|bar;conversa;copos;alegre
T A mesma mesa, anos depois // {A} pediu o de sempre
D Falaram de {quer1} como quem fala de um filme antigo. Parte deu certo, parte virou piada. {A} ainda paga a conta antes de você ver.
F {A} continua na mesma mesa, com a mesma história e um final novo.
> Pedir mais uma rodada | A última, juram | hu+11 c+12 | Foi a antepenúltima.
> Contar o que nunca contou | Agora já pode | hu+5 ca+4 c+18 | {A} disse: “eu sempre soube”. E contou uma também.
@fe_feito|e|d>=52 c>=50|3|estudio;palmas;bolo;alegre
T O estúdio parou para {A} // Hoje ninguém trabalha antes do bolo
D {A} conseguiu {quer1}, sem sair daqui. Alguém pendurou uma faixa com o nome escrito errado. {reaS}
F {A} {feito}, sem deixar o {est}.
> Mandar fazer outra faixa | Com o nome certo | ok tal gas+10 c+12 | {A} guardou a errada.
> Dar um cargo novo | Com sala e janela | ok tal cx-1 c+18 gas+5 | {A} pediu para a sala não ter porta.
> Pedir para ensinar o caminho | Para a equipe toda | ok rp+14 gas+5 c+6 | Três pessoas anotaram tudo. Uma delas já começou.
@fe_abre|e|d>=48 w:abrir,vencer,fama,partir,legado,segundo,crianca|4|estudio;aceno;caixa;
T {A} vai abrir um estúdio em {cA} // Uma caixa, um abraço e um concorrente
D “Eu aprendi tudo aqui. Agora preciso errar em outro lugar.” Vai ser em {cA}, onde {cos}.
F {A} saiu do {est} e abriu um estúdio em {cA}.
> Ajudar no começo | Cadeiras, contatos e conselho | ok abreE c+24 cx-2 hu+5 volt | Na porta nova tem uma placa pequena: “com licença do {est}”.
> Desejar sorte, com sinceridade | E um pouco de medo | ok abreE hu+2 volt | {A} tem talento de sobra. Você sabe, porque estava lá.
? Fazer uma proposta para ficar | A melhor da sua vida | 40 | cx-3 c+10 tal | {A} ficou. O caderno com o nome do estúdio foi para uma gaveta. | ok abreE hu-4 | “Não é dinheiro”, disse {A}. Você já sabia.
@fe_vai|e|perda c<46|3|estudio;aceno;caixa;triste
T {A} pediu demissão // Uma carta de três linhas
D Duas linhas de agradecimento e uma com a data. {A} já tinha ensinado o serviço para outra pessoa, sem ninguém reparar.
F {A} deixou o {est} em uma sexta-feira, com tudo em ordem.
> Pedir uma última conversa | Sem tentar convencer | saiE ca+4 volt | {A} contou o que faltou. Você anotou, e mudou duas coisas.
> Fazer uma festa de despedida | Todo mundo assina a caixa | saiE gas+3 hu+1 g-1 volt | {A} levou a caixa vazia, só pelas assinaturas.
? Rasgar a carta | Um gesto dramático | 34 | c+26 gas+3 | {A} riu pela primeira vez em meses. Ficou, com três condições. | saiE hu-6 gas-6 | {A} tinha uma cópia.
@fe_leva|e|perda r>=48 c<52|4|estudio;so;cartucho;raiva
T Um jogo igual ao seu saiu em {cB2} // A sua ideia chegou às lojas sem você
D O mesmo começo, o mesmo truque da segunda fase, até o erro de digitação. {A} não veio trabalhar hoje.
F {A} levou uma ideia do {est} para {cB2}.
> Procurar a justiça | Pode levar anos | saiE cx-3 ca+3 fas+.2 | Três anos depois, um juiz comparou os dois erros de digitação. Você ganhou.
> Lançar um melhor | A única resposta que presta | saiE rp+16 gas+8 hype+8 | A equipe trabalhou com raiva e com cuidado. É uma mistura rara.
> Ir até {cB2} falar com {A} | Sem gritar | c+18 ca+4 volt saiE | {A} abriu a porta e disse: “eu precisava do dinheiro”. Depois, contou para quê.
@fe_seg|e|sab r>=54|3|estudio;briga;papel;susto
T A equipe descobriu sobre {A} // Todo mundo leu a mesma folha
D Alguém imprimiu e esqueceu na impressora: {A} {seg}. Metade da equipe quer que {A} saia. A outra metade parou de falar com a primeira.
F O estúdio se dividiu por causa de um segredo de {A}.
> Ficar do lado de {A} | Em voz alta, na frente de todos | rev c+28 gas-6 | {A} não disse nada. No outro dia, chegou às seis e consertou tudo o que estava quebrado.
> Pedir que {A} fale com a equipe | De pé, no meio da sala | rev c+4 gas+3 ca+3 | {reaD} Alguém bateu palma no fim. Uma pessoa só. Bastou.
> Afastar {A} | Até a poeira baixar | saiE gas+4 c-24 volt | A poeira baixou. O lugar de {A} ficou limpo demais.
@fe_casal|e|AB>=30|3|estudio;danca;bolo;alegre
T {A} e {B}, quem diria // Um casamento que começou no {est}
D Foram vistos dividindo um pastel. Depois, um guarda-chuva. Agora, um convite, impresso na impressora do estúdio, em modo econômico.
F {A} e {B} se casaram. O convite saiu da impressora do {est}.
> Dar uma semana de folga aos dois | O jogo sobrevive | casaAB gas+7 c+14 hu+6 | Voltaram com {com} para todo mundo.
> Pagar a festa | Merecem | casaAB g-3 gas+10 c+18 hu+8 | Teve bolo em forma de controle. O botão vermelho era de morango.
@fe_fica|e|d<52 c>=50|3|estudio;conversa;planta;
T {A} rasgou a carta de demissão na sua frente // {A} ficou, sem explicar muito
D Nada de {quer1}, no fim das contas. “Eu ia sair hoje. Aí a moça da recepção perguntou se eu queria café, do jeito que eu gosto.”
F {A} pensou em sair do {est}, e ficou por causa de um café.
> Fazer o café amanhã | Você mesmo | c+20 gas+5 hu+4 | Ficou horrível. {A} tomou tudo.
> Dar um projeto só de {A} | Do começo ao fim | tal c+16 rp+6 | {A} colocou nele tudo o que não coube em {quer1}.
@fe_calmo|e|x|1|estudio;trabalha;relogio;
T Mais uma segunda-feira com {A} // Dez anos de bom-dia
D {quer1M} virou conversa de elevador. {A} conhece o barulho de cada máquina, e você conhece o barulho de {A} pensando.
F {A} e você dividiram o mesmo teto por muito tempo, e isso também é uma história.
> Agradecer | Sem motivo nenhum | c+16 gas+4 hu+4 | {A} perguntou se você estava doente.
> Perguntar o que falta | De novo | c+10 d+10 rp+5 | Faltava a mesma coisa. Agora {A} riu ao dizer.
@fc_abriu|c|Z d>=50|4|parque;palmas;bandeira;alegre
T {Z1} abriu as portas // A fita foi cortada com uma tesoura de unha
D {A} conseguiu. {Z2} {vira}. Veio gente de {cX}, e adiantaram {fes} em dois meses só por isso.
F {A} tomou conta {dZ}, que {vira}.
> Cortar a fita junto | Com a tesoura de unha | ok pre fe+4 cu+2 hu+8 c+12 | Levou quatro minutos. Ninguém reclamou.
> Pedir que tenha entrada livre | Uma vez por semana | ok pre fe+6 cx-1 c+6 | A fila das quartas-feiras virou um lugar de namoro.
> Cobrar imposto desde já | Negócio é negócio | ok pre cx+4 fe-2 c-12 | {reaN}
@fc_outro|c|Z B d<54|3|parque;aponta;chave;
T {B} ficou com {Z} // A chave foi para {B}
D {A} chegou tarde, ou com pouco dinheiro, ou com pouca gente. {B} já mandou pintar a porta. {Z2} {viraB}.
F {B} ficou com {Z}. {A} assistiu do outro lado da rua.
> Ir à inauguração | Educação é tudo | zB pre fe+2 B+12 c-10 | {A} viu você na foto do jornal.
> Ficar com {A} do outro lado da rua | Com {com} | zB pre c+22 fe-1 hu+2 | Vocês assistiram a tudo, dividindo o mesmo pacote.
> Convencer {B} a dividir | Uma sala, pelo menos | zB pre AB+18 c+10 B+4 | A sala tem outra porta e outra placa. As duas pessoas usam o mesmo banheiro.
@fc_terceiro|c|Z t>=42|3|parque;so;placa;raiva
T Venderam {Z} enquanto a cidade discutia // Uma placa que ninguém pediu
D Uma empresa de fora comprou. {Z2} {viraN}. {A} e {Bn} pararam de brigar e ficaram olhando para a placa, do mesmo lado.
F Enquanto a cidade brigava, venderam {Z} para gente de fora.
> Comprar de volta | Pelo triplo | zN cx-5 fe+5 c+14 pre | Assinaram a escritura no capô de um carro. A cidade inteira empurrou o carro depois.
> Fazer um protesto com bolo | O bolo é importante | zN fe+3 cu+3 c+8 | Não devolveram. Mas a placa nunca mais ficou reta.
> Aprender a lição | Caro, e eficiente | zN ca+4 te+2 | A assembleia seguinte terminou em onze minutos.
@fc_leva|c|perda c<42|3|estrada;aceno;mala;triste
T {A} foi embora, e não foi só {A} // Uma fila de carros para {cX}
D {A} foi na frente. Atrás, foram vizinhos, primos e a pessoa que fazia o melhor pão. Em {cX}, disseram que cabe todo mundo.
F {A} foi embora para {cX} e levou meia rua junto.
> Ir até a saída da cidade | Acenar | some pop-3 hu-4 volt | {A} parou o carro, desceu e apertou a sua mão. Depois, voltou para o carro.
> Mandar uma carta para {cX} | Pedindo que cuidem deles | some pop-3 fe+1 ca+3 volt | Responderam com {com}. Estão bem.
? Fechar a rua com o próprio carro | Atravessado | 36 | c+26 fe+3 hu+4 | {A} desligou o motor. Conversaram ali, no asfalto, até escurecer. | some pop-4 fe-4 | Deram a volta por trás da padaria.
@fc_racha|c|t>=56|3|rua;briga;bandeira;raiva
T A cidade tem dois lados agora // Uma linha pintada no meio da rua
D De um lado, quem apoia {A}. Do outro, quem não apoia. A padaria ficou bem no meio, e vende para os dois, em horários diferentes.
F A cidade se dividiu por causa de {A}. A padaria ficou no meio.
> Apagar a linha com as próprias mãos | Balde e escova | fe+3 t-20 hu+3 c+6 sa-1 | Na terceira hora, apareceu gente com outros baldes.
> Oficializar os dois bairros | Cada um com a sua festa | cu+4 fe-2 te+1 | Hoje, turista paga para ver a linha.
> Comprar pão dos dois lados | Diplomacia de padaria | fe+2 c+4 hu+2 | Você engordou dois quilos pela paz.
@fc_irmas|c|c>=52 dist|3|reparticao;festa;bandeira;alegre
T {cA} e a sua cidade viraram irmãs // Duas prefeituras, uma chave de papelão
D Trocaram chaves enormes de papelão. {A} chorou na hora do hino, que ninguém sabia inteiro. Lá, {cos}. Aqui, agora, um pouco também.
F {cA} virou cidade irmã, por causa de {A}.
> Copiar um costume de lá | O melhor | ok cu+5 fe+3 c+10 | Escolheram {fes}. Metade veio só para aprender.
> Abrir um ônibus direto | Todo dia, às sete | ok pop+3 cx-1 fe+2 | O das sete sai às sete e vinte. É assim lá também.
@fc_mora|c|c>=48 novo|4|porta;entrega;chave;alegre
T {A} comprou uma casa na sua cidade // Mais uma luz acesa na sua rua
D Era para ser uma visita. {A} desfez a mala, pregou um quadro torto e perguntou o dia do lixo.
F {A} veio de {cA} só por uns dias, e ficou para sempre.
> Levar um bolo | Como se faz | ok mor hu+6 fe+2 c+14 | {A} devolveu o prato cheio de {com}.
> Contar qual é o dia do lixo | Informação valiosa | ok mor c+8 | Terça. {A} coloca na segunda, por garantia.
@fc_calmo|c|x|1|parque;conversa;pao;
T {A} e a cidade fizeram as pazes // O assunto acabou sem ninguém ver
D Ninguém sabe dizer quando pararam de discutir {quer1}. Um dia, {A} estava na praça, falando do tempo, e era só isso.
F Um dia, a cidade parou de discutir por causa de {A}. Ninguém lembra a data.
> Sentar e falar do tempo | Vai chover | hu+7 c+10 fe+2 | Choveu.
> Marcar a data assim mesmo | Dia da Conversa Sobre o Tempo | cu+2 hu+4 fe+1 | Já teve três edições. Todas com chuva.
@fg_ultima|fec|velho|6|sala;le;carta;choro
T A última carta de {A} // {A} deixou um envelope com o seu nome
D Chegou de {cA}, três dias depois da notícia. {A} partiu dormindo, aos {id} anos. A carta fala de {quer1}, de um dia de chuva e de você.
F {A} partiu aos {id} anos. A carta chegou três dias depois.
> Ler em voz alta | Para quem estiver por perto | morre hu-4 ca+5 C+10 | A última frase era uma piada. Demorou para alguém rir, e aí ninguém parou.
> Terminar o que faltou | {quer1M} | morre ok hu+4 ca+3 g-4 | Você colocou uma foto de {A} em um canto, de onde dá para ver tudo.
> Guardar sem abrir | Um dia | morre hu-7 | Está na gaveta de cima. Você sabe exatamente onde.
`;
/* vontade | como se chama | como fica quando dá certo */
const VOK={};for(const l of `
abrir|o estúdio próprio|abriu o próprio estúdio
partir|a mudança para {cX}|foi morar em {cX}
voltar|a volta para {cX}|voltou para {cX}
paz|as pazes com {B}|fez as pazes com {B}
vencer|a vitória sobre {B}|venceu {B}, e mandou flores
achar|a resposta de {B}|descobriu por que {B} tinha ido embora
divida|o fim das dívidas|pagou a última dívida
fama|o nome na capa|viu o próprio nome na capa de um jogo
sossego|uma noite inteira de sono|dormiu onze horas seguidas
ensinar|a primeira turma|deu aula para uma sala cheia
familia|a casa cheia|encheu uma casa de gente
terminar|o jogo de {B}|terminou o jogo que {B} tinha deixado pela metade
verdade|a confissão|contou a verdade, em voz alta
salvar|o futuro de {cA}|não deixou {cA} virar uma cidade vazia
viagem|a viagem pelo mapa|conheceu todas as cidades do mapa
palco|o concerto|tocou com uma orquestra inteira
robo|a máquina que ri|fez uma máquina rir da piada certa
livro|o livro sobre {cA}|escreveu a história de {cA}
perdao|o pedido de desculpas de {B}|ouviu o pedido de desculpas de {B}
prova|a prova|passou na prova, na quinta tentativa
mar|o barco|foi morar em um barco
raiz|a casa da infância|comprou de volta a casa onde nasceu
segundo|o primeiro lugar|ficou em primeiro lugar, em um campeonato de dominó
crianca|o jogo para crianças|fez um jogo que uma criança só largou para dormir
silencio|o ano de silêncio|passou um ano sem ninguém pedir nada
legado|alguma coisa que dure|deixou uma coisa que vai durar mais do que a própria vida`.trim().split('\n')){const p=l.split('|');VOK[p[0]]=[p[1],p[2]]}
/* quem ouviu a verdade: pelo tipo do segredo */
const QRE={culpa:['{Q} ouviu de pé, e só depois sentou.','{Q} disse que já desconfiava, e que esperar foi o pior.','{Q} rasgou uma foto, e guardou a outra metade.'],dinheiro:['{Q} riu, de nervoso, e perguntou de quanto era.','{Q} disse que não queria o dinheiro. Queria ter sabido.'],sangue:['{Q} olhou para as próprias mãos, e depois para as de {A}.','{Q} pediu para ver a foto de novo. E de novo.'],nome:['{Q} perguntou qual era o nome de verdade, e disse em voz alta, para experimentar.'],merito:['{Q} ficou em silêncio, e no outro dia corrigiu o nome na parede.','{Q} negou, com a voz errada.'],saude:['{Q} disse “por que você não me contou?”, e já estava segurando a mão de {A}.'],partida:['{Q} perguntou quando. Não perguntou por quê.'],traicao:['{Q} respirou fundo e disse que um dia ia entender. Hoje, não.'],amor:['{Q} ficou da cor de um tomate, e não foi embora.','{Q} disse “eu também”, ou “eu sei”. Ninguém ouviu direito.'],bondade:['{Q} abraçou {A} por tempo demais. Ninguém reclamou.','{Q} chorou, e quis devolver tudo com juros.']};
/* o que acontece no mundo sem você. {A} e {B} são gente de verdade, {c} é a cidade */
const CRON={
 ok:['{A} {feito}. Aconteceu em {c}, e o jornal deu meia página.','Em {c}, {A} {feito}.','{A}, de {c}, {feito}. {B} soube e não comentou.','Demorou, mas {A} {feito}.','{c} parou por uma tarde: {A} {feito}.'],
 lu:['{A} ficou com {Z}, que agora {vira}.','{Z2} mudou de vida: {vira}. A ideia foi de {A}.','Depois de muita conversa, {A} conseguiu {Z}. {Z2} {vira}.'],
 nao:['{A} desistiu de {quer}. Contou para {B}, e para mais ninguém.','Não deu para {A}. {quer1M} ficou para outra vida.','{A} fechou a porta e deixou a luz acesa. Era {quer1}, e não foi.'],
 seg:['A região inteira ficou sabendo: {A} {seg}.','Um jornal de {c} publicou o que {A} escondia. {seg3}.','{Q} descobriu por acaso: {A} {seg}.'],
 muda:['{A} trocou {c} por {c2}, com duas malas e nenhuma explicação.','{A} foi visitar {c2} e não voltou.'],
 casa:['{A} e {B} se casaram em {c}.','{A} e {B} chegaram de mãos dadas em {c}, e ninguém fingiu surpresa.'],
 briga:['{A} e {B} pararam de se falar. Em {c}, cada pessoa conta um motivo.','{A} e {B} brigaram em plena rua, em {c}. Foi por causa de {quer1}.'],
 nasce:['Chegou gente nova em {c}: {A}. Já quer {quer}.','{c} ganhou uma cara nova. {A} quer {quer}, e não esconde de ninguém.'],
 morre:['{A} partiu, aos {id} anos. {c} fechou as lojas por um dia.','{c} se despediu de {A}, aos {id} anos.'],
 porta:['Chegou primeiro em {c}: {x}. O resto do mapa vai ter de esperar.','{x} desembarcou em {c}. A fila começou na véspera.'],
 longe:['{x} chegou a {c}, {n} depois de todo mundo. Fizeram festa do mesmo jeito.','Em {c}, acabaram de ligar o primeiro {x}. Já faz {n} que o resto do mapa tem.']};
/* como a sua história ficou conhecida. condição, título, primeira e última frase */
const DESTI=[
 ['mesa','A mesa cheia','Quem passava pela rua sabia qual era a sua casa pelo barulho.','Ainda colocam um prato a mais. Ninguém combinou isso.'],
 ['placa','O nome na placa','O seu nome está em prédios, em prêmios e em uma escola que você nunca visitou.','Na gaveta da mesa, acharam uma lista de pessoas para ligar. Nenhuma estava riscada.'],
 ['ficou','Quem ficou','A sua história tem muitas viagens, e uma pessoa que está em todas as fotos.','Na última foto, vocês dois estão olhando para o lado errado, e rindo.'],
 ['favor','O favor que atravessou o mapa','Ninguém sabe exatamente quanta gente você ajudou. As pessoas continuam aparecendo para contar.','No dia seguinte, chegou uma carta de uma cidade que você nem conhecia. Começava com “obrigado”.'],
 ['conta','As contas em aberto','Você ganhou quase tudo o que quis. Alguém sempre soube quanto custou.','Uma dessas pessoas veio, ficou do lado de fora e foi embora antes do fim.'],
 ['segredo','A gaveta trancada','Você sabia coisas demais sobre gente demais, e nunca contou.','Procuraram a chave por uma semana. Acharam a gaveta vazia.'],
 ['estrada','Quem conhecia todas as estradas','Você viu o mar chegar, a serra baixar e o fim da estrada mais longa.','No mapa pendurado na parede, só um lugar ficou sem alfinete.'],
 ['partida','Uma cadeira na estação','Muita gente entrou na sua vida, e muita gente saiu com uma mala. Você levou quase todas até o portão.','Dizem que, no fim, foi a sua vez de acenar.'],
 ['dois','Os dois lados da rua','Metade das pessoas atravessava a rua para abraçar você. A outra metade só atravessava.','As duas metades vieram. Ficaram em lados diferentes, e choraram igual.'],
 ['sonho','Quem emprestava coragem','Os sonhos que você ajudou a terminar eram quase todos de outra pessoa.','Em algum lugar do mapa, tem uma porta aberta que só existe porque você apareceu.'],
 ['quieto','Uma vida sem manchete','Não teve estátua. Teve café, segunda-feira e gente que chamava você pelo apelido.','É disso que as pessoas mais falam.'],
 ['meio','Uma história pela metade','Você deixou jogos, conversas e uma carta sem terminar.','Alguém já começou a continuar.']];
