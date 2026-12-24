/* ============================================================
   AS CENAS DO MOTOR DE HISTÓRIAS
   Nenhuma história está escrita inteira aqui. São cenas soltas, que o
   motor escolhe conforme a situação de cada fio.
   @id | áreas (a amor, f amizade, e estúdio, c cidade) | condições | peso | lugar;ação;objeto;cara
   T título // outro título
   D texto // outro texto
   > resposta | detalhe | efeitos | resultado ~frase que volta anos depois
   ? resposta | detalhe | chance | efeitos | deu certo | efeitos | deu errado
   Do fio: c confiança em você, t tensão, d andamento da vontade, r risco.
   ============================================================ */
const CENA_T=`
@ab_conta|a|n0|3|bar;conversa;xicara;
T {A} contou o que quer da vida // Uma conversa que ficou séria
D Vocês falavam de outra coisa. {A} parou no meio e disse que quer {quer}, {pq}. Depois mudou de assunto depressa. // Foi depois da sobremesa. {A} quer {quer}. Falou olhando para a janela, {pq}.
> “Eu ajudo” | Uma promessa é uma promessa | c+16 d+10 prom hu+4 | {A} guardou a frase. Dá para ver, porque ficou em silêncio o resto da noite. ~prometeu ajudar {A}
> “E nós dois, onde ficamos nisso?” | Pergunta justa, hora difícil | t+14 c+4 ca+2 | {A} não tinha pensado nisso. Agora tem. {reaD}
> Mudar de assunto também | Fica para depois | c-8 r+8 | O assunto ficou na mesa, junto com a conta.
@ab_familia|a|n0 B|3|cozinha;conversa;bolo;
T {B} apareceu para o almoço // Você conheceu {B}
D {B} {laco} {A}, e a mesa inteira sabia de alguma coisa que você não sabia. Serviram {com}. // {cA}, domingo. {B} {laco} {A} e fez onze perguntas para você. A última foi: “e vocês já conversaram sobre {quer1}?”
> Responder com sinceridade | Você não sabia de nada | c+8 t+8 ca+3 | {B} olhou para {A}. {A} olhou para o prato. ~descobriu na mesa o que {A} queria
> Fingir que sabia | Para ninguém ficar mal | c+12 r+12 | Funcionou. No carro, {A} agradeceu e não explicou.
> Elogiar a comida três vezes | Uma estratégia antiga | hu+4 c+2 | Ganhou repetição e nenhuma resposta.
@ab_origem|a|n0 dist|3|onibus;conversa;mala;
T Uma viagem até {cA} // {A} quis mostrar de onde veio
D Lá, {cos}. {A} andou na frente o tempo todo e parou diante de uma casa. “Era aqui.” Quer {quer}. // {A} levou você para conhecer {cA}. É verdade o que contam: {cos}. No fim do dia, na frente de uma casa, disse que quer {quer}, {pq}.
> Perguntar da casa | Tem história ali | c+14 hu+5 sab? | {A} contou metade. A outra metade ficou no portão.
> Dizer que faria isso com {A} | Mesmo sem saber como | c+18 prom r+6 hu+7 | {A} segurou a sua mão na volta inteira. ~disse que iria até o fim com {A}
> Tirar uma foto e voltar cedo | A estrada é longa | c-4 ca+2 | A foto ficou boa. A volta, um pouco quieta.
@ab_bilhete|a|n0 S|2|cozinha;so;bilhete;susto
T Um papel no bolso errado // Você achou uma coisa sem querer
D {pista}. {A} ainda não chegou em casa. // Era para ser só a roupa de lavar. {pista}.
> Colocar de volta e perguntar depois | A confiança vem primeiro | c+6 r+10 ca+3 | Você colocou exatamente no mesmo lugar. {A} percebeu do mesmo jeito.
> Perguntar assim que {A} entrar | Sem rodeio | t+16 c+4 sab | {A} largou as chaves. A verdade: {seg}. {reaD} ~perguntou o que ninguém tinha coragem de perguntar
> Procurar mais | Agora já começou | r+18 c-6 ca+4 sab | Você não gostou de achar, e achou: {A} {seg}.
@ab_ex|a|n0 B tie0|2|bar;conversa;taca;susto
T {B} sentou na mesa de vocês // Uma cadeira a mais
D {B} {laco} {A}. Foi educado, foi longo e teve três silêncios. Na saída, disse a {A}: “você ainda quer {quer}?”
> Convidar {B} para voltar outro dia | Gente do passado também come | c+10 AB+12 hu+2 | {A} estranhou, depois agradeceu. {B} trouxe vinho.
> Perguntar tudo no caminho | Tudo mesmo | t+12 c-4 ca+3 | {A} respondeu a primeira, a segunda e, na sexta, pediu para parar.
> Rir da situação | O humor segura muita coisa | c+8 hu+5 | {A} riu junto. No meio da risada, ficou com uma cara séria por um segundo.
@ab_sonho|a|n0 Z|3|parque;conversa;foto;
T {A} não para de falar {dZ} // Um lugar entrou na relação
D Fica perto de {cZ}. {A} quer {quer}, e já fez um desenho em guardanapo. {pq2} // Toda conversa termina {nZ}. {A} quer {quer}. Tem até lista de compras.
> Ir até lá ver | Fim de semana diferente | d+16 c+12 g-1 hu+6 | É pior do que na foto e melhor do que você esperava. {A} já via tudo pronto. ~foi ver {Z} com {A}
> Perguntar quanto custa | Alguém precisa perguntar | c-2 d+6 ca+4 | {A} tinha a planilha. Você olhou a última linha duas vezes.
> Dizer que é loucura | Pode ser que seja | c-14 t+12 | {reaN}
@fb_volta|f|n0|3|bar;abraco;caneca;alegre
T {A} apareceu depois de muito tempo // Um rosto conhecido em {cA}
D Continua igual, com mais histórias. Quer {quer}, {pq}. Pagou a conta antes de você ver. // Vocês falaram até fecharem o lugar. No fim, {A} contou que quer {quer}. Falou rindo, mas não era piada.
> Oferecer ajuda | Amizade é verbo | c+16 d+8 prom | {A} aceitou depressa, com medo de você mudar de ideia. ~ofereceu ajuda para {A} em uma noite de bar
> Contar o seu lado também | Fazia tempo | c+12 hu+7 | Você também estava precisando. {A} ouviu tudo. O garçom também, e trouxe guardanapos.
> Ficar só no passado | O presente dá trabalho | c+2 r+6 hu+4 | Foi uma noite boa. Faltou uma pergunta.
@fb_pede|f|n0|3|porta;entrega;envelope;susto
T {A} bateu na sua porta às onze da noite // Uma visita fora de hora
D Não quis entrar. Quer {quer}, e alguém disse que você era a pessoa certa para perguntar. // Trouxe {com} e uma cara de quem ensaiou no caminho. Quer {quer}, {pq}.
> Mandar entrar e fazer um café | O começo de tudo | c+14 d+6 | Saiu às três da manhã. Você já sabia o nome dos pais, dos irmãos e do cachorro.
> Combinar para outro dia | Amanhã você acorda cedo | c-4 r+4 | {A} disse que tudo bem. O outro dia demorou.
> Emprestar um dinheiro na hora | Às vezes é só isso | c+10 din d+14 g-4 | {A} anotou em um papel, com data. ~emprestou dinheiro para {A} sem perguntar
@fb_briga|f|n0 B|3|parque;briga;bola;raiva
T {A} e {B} pararam de se falar // Alguém pediu para você escolher
D {B} {laco} {A}. Agora os dois lados contam a mesma briga, com culpados diferentes. O motivo, dizem, é {quer1}. // Você recebeu duas mensagens no mesmo minuto, uma de {A}, outra de {B}. As duas começam com “não fala que eu contei”.
> Ouvir {A} primeiro | {A} chegou antes | c+10 ladoA t+6 B-8 | {A} contou tudo. Você ficou sem saber onde guardar.
> Ouvir {B} primeiro | {B} parecia pior | ladoB c-8 B+12 t+6 | {B} tinha razão em uma coisa, e errou em duas. ~ouviu {B} antes de {A}
? Trancar os dois na mesma sala | Com café e uma janela | 42 | t-22 c+12 AB+30 hu+8 | Saíram rindo de uma história de anos atrás. Ninguém agradeceu. | t+20 c-8 AB-20 | Saíram antes do café. Agora são três pessoas sem se falar.
@fb_lugar|f|n0 Z|3|estrada;aponta;mala;
T {A} quer companhia para uma ideia ruim // Uma ideia no meio da estrada
D “É perto de {cZ}, você vai ver.” {Z2}. {A} quer {quer}, e trouxe uma lanterna para cada pessoa. // Chegaram de noite. {Z2} é maior de perto. {A} explicou o plano: {quer}. Faltavam todas as partes difíceis.
> Entrar junto | O que pode dar errado | c+14 d+14 r+10 hu+6 | Muita coisa, e nada deu. Desta vez. ~entrou {nZ} de noite com {A}
> Segurar a lanterna do lado de fora | Alguém precisa contar a história | c+4 ca+2 | Você ouviu um barulho e uma risada. Nessa ordem.
> Convencer {A} a voltar | De dia parece menos boa ideia | c-6 r-10 | {reaN}
@fb_segredo|f|n0 S|2|onibus;conversa;xicara;
T {A} quase contou uma coisa // Uma frase pela metade
D “Se eu te contar uma coisa…” O ônibus chegou, e {A} subiu sem terminar. Você ficou com um detalhe na cabeça: {pistam}.
> Subir no ônibus também | Não era a sua linha | c+16 sab hu+2 | Três pontos depois, {A} contou: {seg}. {reaD} ~subiu no ônibus errado para ouvir {A}
> Mandar uma mensagem à noite | Sem pressão | c+8 r+4 | A resposta foi um ponto. Depois, um “obrigado por perguntar”.
> Deixar para lá | Cada pessoa sabe a hora | r+10 | {A} pareceu aliviar os ombros. E, um pouco, se decepcionar.
@eb_corredor|e|n0|3|estudio;conversa;caneca;
T {A} pediu cinco minutos // Uma conversa no corredor do {est}
D Os cinco viraram trinta. {A} trabalha com você e quer {quer}, {pq}. Não era um pedido. Ainda. // “Não é sobre o trabalho.” Era um pouco. {A} quer {quer} e não sabia para quem contar.
> Perguntar como o estúdio pode ajudar | Gente feliz trabalha melhor | c+16 d+8 prom | {A} voltou para a mesa com outra cara. ~perguntou a {A} como podia ajudar
> Lembrar do prazo | O jogo sai em breve | c-10 gas+3 | {reaN}
> Dar uma tarde livre por semana | Custa pouco | c+12 d+14 gas-3 | Na primeira tarde, {A} trabalhou mais do que na semana toda.
@eb_vizinho|e|n0 B|3|estudio;entrega;envelope;susto
T {B} telefonou para o estúdio // Um recado para {A}
D Você atendeu por engano. {B} {laco} {A} e disse só uma frase: “fala que eu ainda estou com aquilo”. // {B} esperou na porta do {est} por duas horas, desistiu e deixou uma frase com você: “fala que eu ainda estou com aquilo”. {B} {laco} {A}.
> Passar o recado, palavra por palavra | Sem comentar | c+8 r+6 | {A} sentou devagar. Pediu para sair mais cedo.
> Perguntar o que é “aquilo” | Curiosidade tem preço | ca+3 c+2 t+8 | {A} disse que era um guarda-chuva. Fazia sol.
> Não passar o recado | Pode ser pior | r+18 c-4 | Você esqueceu, de propósito. Vai lembrar. ~escondeu de {A} um recado de {B}
@eb_ideia|e|n0|3|estudio;aponta;planta;alegre
T {A} trouxe uma ideia de {cA} // Um caderno em cima da sua mesa
D Lá, {cos}, e {A} acha que isso é um jogo. Tem quarenta páginas e um título ruim. // A ideia vem de onde {A} nasceu: {cos}. No fim do caderno, uma frase riscada: “eu quero {quer}”.
> Colocar uma parte no próximo jogo | A melhor parte | c+14 hype+5 rp+6 d+6 | {A} reconheceu a própria rua na tela e teve de sair da sala. ~colocou a rua de {A} em um jogo
> Pedir para mostrar à equipe | Vai dar medo | c+6 rp+4 gas+4 | A voz falhou no começo. No final, tinha fila para perguntar.
> Guardar para depois | A gaveta é funda | c-10 | {A} viu você fechar a gaveta. {reaN}
@eb_proposta|e|n0|2|estudio;entrega;envelope;susto
T Ofereceram outro emprego para {A} // Uma proposta em cima da mesa
D O salário é maior. {A} mostrou a carta em vez de esconder, e isso já diz alguma coisa. O que quer mesmo é {quer}.
> Cobrir a oferta | Dinheiro responde uma parte | c+8 cx-2 d+4 | {A} ficou. O assunto também.
> Perguntar o que falta aqui | Demora mais | c+16 ca+3 | Faltava alguém perguntar. E uma janela.
> Dizer para ir, se for melhor | De verdade | c+12 r+16 | {A} não esperava. Guardou a carta, sem rasgar. ~disse a {A} que podia ir
@eb_segredo|e|n0 S|2|estudio;so;papel;susto
T Uma coisa não bate // Alguém deixou uma gaveta aberta
D Você procurava um cabo na mesa de {A}, que estava em reunião. {pista}.
> Fechar a gaveta | Você não viu nada | r+12 ca+2 | Você viu. {A} viu que você viu.
> Chamar para uma conversa | Porta fechada, café quente | c+8 sab t+6 | {A} contou, olhando para o cabo: {seg}. {reaD} ~ouviu {A} antes de julgar
> Comentar com a equipe | Assim, por alto | c-20 t+18 sab gas-6 | À tarde, todo mundo sabia: {A} {seg}. O silêncio ficou pesado.
@cb_vizinha|c|n0|3|reparticao;aponta;planta;
T {cX2} quer conversar // Uma visita de outra cidade
D {A} veio de {cA} com um mapa enrolado. Lá, {cos}. Quer {quer}, e precisa que a sua cidade olhe para o outro lado, ou para o mesmo. // {A} mora em {cA}. Trouxe {com} para quebrar o gelo e um mapa para derreter o resto. Quer {quer}, {pq}.
> Abrir o mapa junto | Vizinhos ficam para sempre | c+14 d+10 fe+1 | Tinha uma mancha de café bem em cima da fronteira. Vocês riram. ~abriu o mapa com {A}, de {cA}
> Pedir alguma coisa em troca | Política | c+2 te+2 d+6 | {A} já tinha pensado nisso. Na segunda dobra do mapa.
> Agradecer e não prometer nada | A arte de sorrir | c-6 r+4 | {A} enrolou o mapa devagar.
@cb_disputa|c|n0 B Z|4|parque;briga;planta;raiva
T Duas pessoas, um lugar // {A} contra {B}
D O assunto é {Z1}. {A} quer {quer}. {B} quer {querB}. {B} {laco} {A}, o que não ajuda. // {A} chegou com um abaixo-assinado. {B} chegou com outro. Os dois são sobre {Z1}, e tem gente que assinou os dois.
> Apoiar {A} | Fica registrado | ladoA d+18 c+14 t+12 B-14 | {B} dobrou o papel em quatro e guardou no bolso de dentro. ~ficou do lado de {A} contra {B}
> Apoiar {B} | Fica registrado também | ladoB d-10 c-14 t+12 B+16 | {A} agradeceu a sinceridade. Não parecia agradecimento. ~ficou do lado de {B} contra {A}
? Propor que dividam | Metade do lugar para cada | 38 | t-18 c+10 AB+20 d+10 fe+2 | Discutiram a linha do meio por um mês. No fim, plantaram uma árvore nela. | t+18 c-6 AB-14 | Os dois lados concordaram em uma coisa: a ideia era sua, e era ruim.
@cb_morador|c|n0|3|parque;conversa;bolo;
T {A} está na praça desde cedo // Um banco, uma pessoa, uma ideia
D Quer {quer}, {pq}. Desenhou tudo no chão, com giz, e já explicou para quatro pessoas e um pombo. // {A} desenhou no chão da praça, com giz, o que quer: {quer1}. Ninguém pisou em cima.
> Sentar do lado | Cidade é isto | c+14 d+8 fe+1 | Quando você levantou, tinha mais gente sentada no chão, dando palpite.
> Oferecer um espaço da prefeitura | Uma sala vazia | d+16 cx-1 c+8 | A sala tinha goteira. {A} colocou um balde e disse que era perfeita. ~emprestou uma sala para {A}
> Pedir para apagar o giz | Regulamento | c-14 fe-2 | {reaN}
@cb_boato|c|n0 S|2|parque;conversa;jornal;susto
T Falam de {A} pela cidade // O que dizem na fila do pão
D Ninguém tem certeza. O que se sabe é isto: {pistam}. // Contaram três versões até o meio-dia. Todas começam igual: {pistam}.
> Ir perguntar para {A} | Direto na fonte | c+10 sab t+4 | {A} serviu dois cafés antes de responder. {Segm}. {reaD} ~foi perguntar a {A} em vez de acreditar na fila do pão
> Pedir para pararem de falar | Boato odeia isso | c+4 t+8 fe-1 | Pararam na sua frente.
> Contar para o jornal | Informação é pública | sab c-20 t+20 fa+2 | Saiu na capa: {A} {seg}. A edição esgotou, e você não dormiu bem.
@m_ajuda|afec|!n0 d<75|4|sala;conversa;planta;
T {A} travou // Falta uma parte
D Para {quer} ainda falta o mais difícil, e {A} não quer pedir. Está pedindo com o silêncio. // {A} refez as contas três vezes. Não é dinheiro. É coragem, ou companhia, ou as duas.
> Dar um dia inteiro seu | Sem olhar o relógio | d+20 c+12 hu+3 gas-3 | No fim do dia, faltava menos. {reaS}
> Pagar a parte que falta | Resolve rápido | d+24 din g-5 c+4 | {A} aceitou, depois de recusar duas vezes. ~pagou a parte que faltava para {A}
> Dizer que talvez não seja a hora | Alguém precisa dizer | d-8 c-6 r-8 ca+3 | {reaN}
@m_avanca|afec|!n0 d>35|3|sala;aponta;foto;alegre
T {A} chegou com uma novidade // Deu certo, em parte
D Metade do caminho para {quer}. Trouxe uma foto tremida e um sorriso que não cabia na foto. // “Olha isso.” Era pequeno e era de verdade. Agora falta a outra metade.
> Comemorar direito | Merece | c+12 hu+7 d+6 g-1 | {reaS}
> Perguntar pelo próximo passo | Já que está quente | d+14 c+2 r+4 | Já tinha. Estava anotado na mão.
> Contar para as pessoas certas | Uma mão ajuda | d+10 fas+.2 t+6 | A notícia correu. Nem todo mundo gostou.
@m_barreira|afec|!n0 B|4|sala;briga;envelope;raiva
T {B} entrou no caminho // Um não de {B}
D {A} precisava de uma assinatura para {quer}. {B} {laco} {A} e disse que não assina. // Era quase certo, até {B} descobrir. {B} {laco} {A}, e isso explica a metade.
> Falar com {B} | Com calma | ladoA t-6 c+10 B-4 d+8 | {B} ouviu com os braços cruzados. No fim, descruzou um.
> Dizer que {B} tem um ponto | Tem mesmo | ladoB B+12 c-12 t+6 | {A} ficou olhando para você como quem conta até dez. ~deu razão para {B}
? Resolver pelas costas | Um telefonema, um favor | 48 | d+24 r+16 c+4 | Ninguém percebeu. {A} achou que foi sorte. | t+24 c-14 B-20 r+10 sg | {B} descobriu na mesma tarde, e contou para {A} antes de você.
@m_pista|afec|!n0 S !sab|5|sala;so;papel;susto
T Mais uma peça // Você reparou em uma coisa
D {pista}. Sozinho, não quer dizer nada. Com o resto, começa a querer. // De novo. {pista}. Desta vez, {A} viu você olhando.
> Perguntar | Agora | sab c+4 t+10 | Demorou, e veio inteiro: {A} {seg}. {reaD} ~perguntou a {A} na hora difícil
> Esperar que {A} conte | Pode demorar anos | r+14 c+6 | Você esperou. {A} quase contou, duas vezes.
? Investigar por conta própria | Três telefonemas | 60 | sab r+14 ca+4 | Descobriu: {A} {seg}. Agora você também tem um segredo: saber. | c-16 t+12 sg | {A} soube dos telefonemas. {reaN}
@m_usar|afec|!n0 sab|4|sala;conversa;envelope;
T O que fazer com o que você sabe // Um segredo pesa no bolso
D {A} {seg}. Você sabe, e {A} sabe que você sabe. {Bq} // Faz semanas que o assunto não aparece. {A} {seg}. O silêncio está ficando com forma de móvel.
> Guardar com {A} | Peso dividido | c+20 r+8 hu+2 | {A} dormiu a noite inteira. Você, um pouco menos. ~guardou o segredo de {A}
> Pedir que conte a quem precisa saber | O certo costuma doer | c-4 t+14 r-16 ca+4 rev | {A} contou. {Qreage}
> Contar você | Antes que apareça sozinho | c-26 t+18 r-20 sg rev | Você contou. {Qreage} {A} soube em minutos.
@m_bom|afec|!n0|3|parque;aponta;foguete;alegre
T {bomT} // Notícia boa em {cA}
D {bomD} {A} telefonou no mesmo minuto. Isso muda tudo para quem quer {quer}. // Aconteceu em {cA}. {bomD} {A} acha que é um sinal.
> Ir para lá com {A} | Hoje mesmo | c+12 d+16 hu+6 g-2 | {fesm} já tinha começado quando vocês chegaram. ~foi a {cA} no dia em que tudo mudou
> Aproveitar para fechar negócio | A hora é esta | d+20 cx+2 c-2 | Fechou. {A} achou que você falou de dinheiro cedo demais.
> Mandar um abraço | Está corrido | c-4 | {A} mandou uma foto. Tinha muita gente nela.
@m_mau|afec|!n0|4|estrada;corre;mala;susto
T {mauT} // Notícia ruim de {cA}
D {mauD} {A} tem gente lá. Já estava com a mala na mão. // Foi em {cA}. {mauD} {A} leu a notícia duas vezes e sentou.
> Ir junto | Largar tudo por uns dias | c+22 g-2 gas-5 hu-2 sg | Vocês carregaram caixas, água e gente. {A} não vai esquecer disso. ~foi com {A} para {cA} no pior dia
> Mandar dinheiro | Chega antes de você | c+8 g-5 d-4 sg | Chegou. Alguém assinou o recibo com um desenho.
> Ficar cuidando das coisas daqui | Alguém precisa | c-10 r+10 sg | {A} disse que entendia. Voltou diferente.
@m_lugar|afec|!n0 Z|4|porao;aponta;planta;
T Alguma coisa {nZ} // {Z2} não estava tão vazio
D {A} bateu em uma parede, e ela soava oca. Atrás, uma caixa com o nome de {cA} e uma data de antes de vocês nascerem. // Uma parede caiu sozinha. Atrás dela, uma caixa fechada a prego. Para quem quer {quer}, isso é um problema ou uma resposta.
> Abrir | Já que chegou até aqui | d+16 r+12 rp+6 c+4 | Tinha plantas, uma foto e uma conta para pagar. ~abriu a caixa que estava {nZ}
> Chamar alguém que entenda | Sem pressa | d+10 r-6 ca+3 | A pessoa olhou, assobiou e cobrou o dobro.
> Fechar e não contar | Nem todo buraco quer companhia | r+16 c-2 | Vocês combinaram. Só uma das partes cumpriu.
@m_dois|afec|!n0 B AB>0|3|cozinha;conversa;xicara;
T {B} quer ajudar também // Três pessoas, uma ideia
D {B} {laco} {A} e apareceu com as mangas arregaçadas. {A} não sabe se é ajuda ou se é outra coisa.
> Juntar todo mundo | Muita mão, muito palpite | d+16 AB+12 c+6 t+4 | Funcionou em três dias dos cinco.
> Perguntar a {B} o que quer em troca | Sempre tem | ca+3 t+6 B-4 | {B} disse que nada. Depois disse o quê.
> Deixar que se entendam | Não é com você | r+6 AB+6 | Entenderam-se. Você ficou sabendo pelo cheiro de {com}.
@m_oferta|afec|!n0 c>30|3|sala;entrega;envelope;susto
T Alguém quer comprar a sua ajuda // Uma proposta estranha
D Chegou uma carta de {cB2}, com um bom dinheiro para você parar de ajudar {A}. Não dizia o motivo. Dizia “por enquanto”. // Um envelope sem nome. Dentro, um valor e uma frase: “deixe {A} resolver sem você”.
> Rasgar | E guardar um pedaço | c+10 r+8 hu+4 | O pedaço tinha metade de um carimbo. ~recusou dinheiro para abandonar {A}
> Aceitar | Dinheiro é dinheiro | g+9 c-10 r+26 hu-6 sg | Ninguém ficou sabendo. Você ficou. ~aceitou dinheiro para se afastar de {A}
> Mostrar para {A} | Antes de qualquer coisa | c+18 t+10 | {A} reconheceu a letra. Ficou sem cor por um segundo.
@m_distancia|af|!n0 c<55|4|aero;aceno;mala;choro
T {A} anda longe // As respostas ficaram curtas
D Antes eram páginas. Agora é “tudo certo”. {A} ainda quer {quer}, só parou de contar para você. // Três semanas sem notícia. Depois, uma foto de {cA}, sem legenda.
> Aparecer sem avisar | Com {com} na mão | c+18 hu+4 g-1 | {A} abriu a porta de pijama, no meio da tarde. Vocês ficaram até anoitecer. ~apareceu sem avisar na casa de {A}
> Escrever uma carta de verdade | Daquelas com selo | c+12 ca+3 | A resposta veio em onze dias, com o dobro de páginas.
> Respeitar o silêncio | Pode ser só cansaço | r+12 c-6 | Era cansaço. E era você.
@m_vitrine|afec|!n0 d>50 B|3|festa;conversa;taca;
T Todo mundo quer um pedaço // A fila de amigos novos
D Desde que ficou perto de {quer1}, {A} tem dezessete amigos novos. {B} avisou: “cuidado com os que sorriem primeiro”.
> Ficar por perto | Sem dar conselho | c+12 r-8 | {A} notou quem ficou para lavar os copos.
> Apontar quem não presta | Você conhece dois | t+10 r-14 c+2 | Você acertou um e errou o outro. {A} já gostava do outro.
> Aproveitar a festa | Também é gente | hu+7 r+8 fas+.2 | A festa foi ótima. Do resto, você não lembra bem.
@a_plano|a|!n0 c>45|4|sala;conversa;planta;
T Um futuro com duas portas // Onde vocês querem estar daqui a dez anos
D {A} quer {quer}. Você quer continuar o que começou aqui. Dá para fazer os dois, com sono, ou um de cada vez, com medo. // Fizeram uma lista. A sua e a de {A} têm quatro itens iguais e um que não cabe na mesma casa.
> Riscar um item da sua | Por enquanto | c+18 d+12 hu-3 | {A} viu você riscar, e não disse nada. Guardou a caneta. ~riscou um sonho da lista por {A}
> Pedir que {A} espere | Um ano, talvez dois | c-6 t+10 r+12 | {A} disse que esperava. Marcou no calendário.
> Rasgar as duas listas | E recomeçar do zero | c+12 t-8 ca+3 hu+4 | A terceira lista tinha só três itens. Um era “cachorro”.
@a_ciume|a|!n0 B|3|festa;conversa;taca;raiva
T {B} fez {A} rir alto // Uma risada do outro lado da sala
D Era a risada que você achava que era só sua. {B} {laco} {A}. Provavelmente não é nada. // {A} e {B} conversaram a festa inteira. Quando você chegou perto, mudaram de assunto, sem disfarçar bem.
> Entrar na conversa | Com naturalidade ensaiada | c+6 t-4 AB+4 | O assunto era o seu aniversário. Você estragou a surpresa.
> Perguntar em casa | Direto | t+14 c-2 r-6 | {A} respondeu tudo, e no fim perguntou: “e você?”
> Rir mais alto ainda | De nada | es-2 t+8 hu-2 | Todo mundo olhou. {A} perguntou se você estava bem.
@a_cuida|a|!n0|3|hospital;conversa;flor;choro
T {A} passou mal // Uma noite no hospital
D Não era grave. Foi o suficiente para {A} falar de {quer1} como quem conta o que faltou fazer. // Exame, espera, exame. Às quatro da manhã, {A} disse: “promete que eu ainda vou conseguir {quer1}”.
> Prometer | Nessa hora, a gente promete | c+20 prom d+6 hu-2 | {A} dormiu na hora. Você ficou com a promessa acordada. ~prometeu uma coisa para {A} no hospital
> Contar uma piada ruim | A pior que você sabe | c+14 hu+3 | {A} riu, doeu, riu de novo. A enfermeira pediu silêncio, rindo.
> Chamar alguém para ficar junto | Você precisa respirar | c+2 AB+8 sa+2 | {Bv} chegou em vinte minutos. Vocês se revezaram.
@a_casa2|a|!n0 dist|3|mudanca;entrega;caixa;
T Morar em {cA}? // Uma casa com quintal em {cA}
D {A} achou um anúncio. Lá, {cos}. É longe do estúdio e perto de tudo o que {A} quer.
> Passar um mês lá para ver | Sem compromisso | c+16 g-2 hu+5 d+6 | No décimo dia, você já cumprimentava os vizinhos pelo nome. ~passou um mês em {cA} por {A}
> Comprar para o futuro | Um terreno espera | g-9 c+14 d+8 | A placa de vendido ficou meio torta. Vocês tiraram foto assim mesmo.
> Dizer que não | A sua vida é aqui | c-14 t+12 r+10 | {reaN}
@a_festa|a|!n0|3|festa;danca;balao;alegre
T {fesm} // Uma noite em {cA}
D A cidade inteira na rua, {com} em toda barraca, e {A} dançando como se ninguém conhecesse. // Vocês foram para ficar uma hora. Eram duas da manhã, e {A} quis contar uma coisa no meio do barulho.
> Dançar | Mesmo sem saber | hu+9 c+12 t-8 | Você pisou no pé de quatro pessoas e em um de {A}. Ninguém reclamou.
> Pedir para contar em um lugar quieto | O barulho protege, às vezes | c+8 sab? r-4 | Atrás de uma barraca, {A} contou. {quase}
> Ir embora no auge | Antes de estragar | c+4 sa+2 | {A} olhou para trás três vezes no caminho.
@a_pressao|a|!n0 B|3|porta;conversa;flor;susto
T {B} não aprova vocês dois // Uma opinião que ninguém pediu
D {B} {laco} {A} e disse na sua frente: “isso não vai durar”. A sala inteira começou a olhar para os quadros.
? Responder com uma piada | Se der certo, fica na história | 55 | c+14 AB+4 hu+5 | Até {B} riu, contra a própria vontade. | t+14 c-4 B-10 | Ninguém riu. {B} repetiu a frase, mais devagar.
> Deixar {A} responder | É a família de {A} | c+4 AB-10 t+6 | {A} respondeu em quatro palavras. {B} foi embora antes da sobremesa.
> Convidar {B} para jantar | Só vocês | B+16 c+8 ca+2 g-1 | {B} contou por que pensa assim. Não era sobre você. ~convidou {B} para jantar depois de uma ofensa
@f_ausente|f|!n0|3|onibus;so;foto;
T {A} faltou no dia combinado // Uma cadeira vazia
D Você esperou uma hora. No dia seguinte veio a explicação: estava tentando {quer}, e perdeu a noção do tempo. {A} nunca perde a noção do tempo.
> Acreditar | Amizade também é isso | c+8 r+8 | {A} pareceu mais triste por você ter acreditado.
> Dizer que doeu | Porque doeu | c+4 t+8 ca+3 | {A} ficou em silêncio, depois disse a frase certa. ~disse a {A} que tinha doído
> Faltar no próximo | Empate | c-14 t+10 es+1 | {A} esperou duas horas. Contou isso para outra pessoa.
@f_negocio|f|!n0 y1988|4|bar;aponta;planta;
T {A} quer abrir uma coisa com você // Sociedade entre amigos
D “Você entra com o nome, eu entro com o sono.” Serviria para {quer}. Todo mundo já ouviu histórias que começam assim.
> Topar, com contrato | Papel protege amizade | d+22 c+8 g-6 din r-4 | O advogado perguntou há quanto tempo vocês se conheciam, e anotou. ~assinou uma sociedade com {A}
> Topar no aperto de mão | Como antigamente | d+22 c+16 g-6 din r+20 | Foi um aperto de mão longo.
> Dizer que prefere a amizade | Verdade incômoda | c+2 t+6 ca+2 | {reaN}
@f_defende|f|!n0 B|3|bar;briga;jornal;raiva
T Falaram mal de {A} perto de você // Uma conversa atravessada
D Foi {B}. Disse que {A} nunca vai conseguir {quer1}, e que você está perdendo tempo. Alguém filmou, ou parecia.
> Defender {A} na hora | Em voz alta | c+16 t+14 B-16 hu+3 | {A} soube à noite, por três pessoas. Mandou só um coração. ~defendeu {A} na frente de todo mundo
> Falar com {B} em particular | Menos plateia | B+6 t-6 ca+3 | {B} tinha medo por {A}. Não sabia dizer de outro jeito.
> Ficar em silêncio | Não era a sua conversa | c-16 r+10 | O silêncio também foi contado para {A}.
@f_viagem|f|!n0|3|estrada;corre;mala;alegre
T Três dias na estrada com {A} // Sem mapa até {cA}
D O carro é emprestado, a música é ruim e {A} fala sem parar de {quer1}. No segundo dia, parou de falar.
> Perguntar do silêncio | Quilômetro 212 | c+18 sab? ca+2 | {quase} O resto da viagem foi mais leve.
> Aumentar a música | Pior música, mais alto | hu+8 c+6 | Vocês cantaram errado até acabar a gasolina.
> Deixar dirigir | Confiança pura | c+10 r+6 sa-1 | {A} errou a saída. Vocês acharam {com} no lugar errado.
@f_novo|f|!n0 par|3|parque;abraco;flor;
T {A} e {par} ficaram amigos // Um grupo novo sem você
D Descobriram um assunto em comum. Você ouviu a risada da cozinha. É bom. É um pouco estranho.
> Achar ótimo | É ótimo | c+12 hu+4 | Agora vocês são três, e a mesa ficou pequena.
> Perguntar qual é o assunto | Casualmente | ca+2 t+4 | O assunto era você. Coisas boas, quase todas.
> Inventar um compromisso para os três | Dono da agenda | c+4 hu+5 g-1 | Foi divertido, e um pouco organizado demais.
@e_prazo|e|!n0|4|estudio;corre;relogio;susto
T A vontade de {A} bateu no prazo // Duas urgências no mesmo dia
D {A} precisa sair por uma semana para {quer}. O jogo precisa de {A} nesta semana. As duas coisas são verdade.
> Liberar | O jogo espera | c+20 d+18 hype-3 gas+4 | A equipe segurou as pontas, e segurou bem. ~liberou {A} na pior semana
> Pedir que espere | Só até sexta | c-10 r+12 gas-2 | Sexta virou terça. A chance de {A} não esperou.
? Dividir a semana no meio | Metade para cada coisa | 50 | c+10 d+10 | Deu certo por milagre e café. | c-4 d+4 hype-3 gas-4 | Os dois lados saíram pela metade.
@e_rival|e|!n0 B|3|estudio;briga;caneca;raiva
T {A} e {B} no mesmo projeto // Duas pessoas, uma ideia, nenhuma paciência
D {B} {laco} {A}. Um dia a equipe riu. No outro, alguém apagou o quadro do outro.
> Colocar os dois na mesma mesa | Ou vai ou racha | t+8 AB+10 rp+6 gas-3 | Rachou a mesa. O protótipo ficou incrível.
> Separar por salas | Paz de corredor | t-12 rp-2 c+4 | Passaram a se comunicar por bilhetes. Os bilhetes eram ótimos.
> Perguntar quem apagou | Tribunal de café | t+12 c-4 ca+3 | Os dois confessaram. Era para proteger um ao outro, de um jeito torto.
@e_credito|e|!n0|3|estudio;aponta;jornal;susto
T O nome de {A} não saiu na matéria // Um crédito esquecido
D A revista falou do seu jogo e não citou quem fez a melhor parte. {A} recortou a página mesmo assim.
> Escrever para a revista | Correção na próxima edição | c+18 fas+.1 | Saiu pequeno, na página quarenta. {A} emoldurou o pequeno. ~corrigiu um crédito por {A}
> Pedir desculpas à equipe | Na frente de todos | c+12 gas+4 | {reaS}
> Dizer que é assim mesmo | É assim mesmo | c-18 r+12 | {reaN}
@e_dinheiro|e|!n0 S|2|estudio;so;papel;susto
T Falta um pagamento // A conta não fecha
D A diferença é pequena e se repete todo mês. {pista}. Pode ser coincidência.
> Perguntar a {A} | Antes de qualquer um | sab c+10 t+6 | Não tinha a ver com o dinheiro, e tinha: {A} {seg}. {reaD}
> Pedir uma auditoria | Tudo no papel | cx-1 c-8 r-10 ca+3 | Era um erro de sistema. {A} ficou sabendo da auditoria.
> Pagar do seu bolso e esquecer | Um mês só | g-3 r+14 | No mês seguinte, de novo.
@e_mentor|e|!n0|3|estudio;aponta;caderno;
T {A} está ensinando gente nova // Uma fila na mesa de {A}
D Três pessoas da equipe aprenderam com {A} mais do que na escola. Agora {A} acha que {quer1} pode esperar. Ou diz que acha.
> Reconhecer com um cargo | E um aumento pequeno | c+16 cx-1 gas+4 d-4 | {A} ganhou uma placa. Alguém colou um adesivo na placa.
> Lembrar do que {A} queria | Para não esquecer | c+12 d+14 r+4 | {A} ficou em silêncio. Depois disse: “eu tinha guardado”. ~lembrou {A} do próprio sonho
> Pedir mais aulas | A equipe precisa | rp+8 c-6 gas+3 | A equipe cresceu. {A} diminuiu um pouco.
@e_porta|e|!n0 c>50|3|sala;conversa;taca;
T {A} chamou você para jantar em casa // Um convite fora do expediente
D Lá, {cos2}. Na estante, uma foto de {Bn} virada para a parede.
> Desvirar a foto | Com jeito | sab? c+6 t+4 ca+2 | {quase}
> Falar só do jogo | Terreno conhecido | rp+5 c+2 | Foi uma reunião com sobremesa.
> Levar {par2} junto | Mesa cheia | c+12 hu+5 | Terminou com alguém ensinando uma dança no tapete. ~jantou na casa de {A}
@c_obra|c|!n0 Z|4|parque;aponta;planta;
T Começou a obra {nZ} // Poeira {nZ}
D {A} botou a mão na massa para {quer}. Metade da cidade ajuda, a outra metade dá palpite. {Bq}
> Mandar máquinas | E gente | d+22 cx-2 c+10 fe+1 | Em três dias fizeram o trabalho de um mês. ~mandou máquinas para a obra de {A}
> Deixar que façam sozinhos | É deles | c+4 te+1 r+6 | Demorou mais. Ficou torto de um jeito que ninguém deixa arrumar.
> Pedir a papelada | Tudo dentro da lei | d-8 c-8 r-10 | {A} trouxe a papelada em uma caixa de sapato.
@c_fuga|c|!n0|3|onibus;aceno;mala;choro
T Tem gente trocando {cA} pela sua cidade // Seis vans na entrada
D {A} veio na primeira e disse que são quarenta famílias. Lá, {cos}, mas não dá mais para viver só disso.
> Receber todo mundo | Aperta e cabe | c+16 pop+3 fe-1 | Dormiram no teatro na primeira noite. Na terceira, já tinha gente vendendo {com}. ~recebeu as famílias de {cA}
> Ajudar {cA} a segurar as pessoas | Mais caro, mais longe | cx-3 c+14 d+10 | Metade voltou. {A} foi junto, dirigindo.
> Receber só quem tem emprego | Regra é regra | c-14 fe-2 te+1 | {A} contou as vans que deram meia-volta.
@c_estrada|c|!n0 dist|3|estrada;aponta;planta;
T Uma estrada até {cA} // Metade do asfalto
D {A} calculou: com uma estrada decente, {cA} fica a quarenta minutos. Lá, {cos}. Aqui, tem gente com medo do que vem pela estrada.
> Pagar a metade | A outra é de lá | cx-3 pop+2 d+12 c+12 cu+1 | As duas equipes se encontraram no meio, com quatro centímetros de diferença. ~abriu uma estrada até {cA}
> Fazer um trem pequeno | Mais lento, mais bonito | cx-2 cu+3 c+8 | Vai devagar. As pessoas namoram na janela.
> Deixar como está | O caminho de terra tem charme | c-8 | O charme ficou. {A} também, do lado de lá.
@c_prefeito|c|!n0 B|3|reparticao;briga;envelope;raiva
T {B} foi à prefeitura contra {A} // Um pedido para expulsar {A}
D Trouxe sessenta assinaturas. {B} {laco} {A} e jura que é pelo bem da cidade.
> Ler as assinaturas em voz alta | Uma por uma | ladoA c+14 t+10 fe+1 | Onze pessoas disseram que assinaram outra coisa. ~leu em voz alta as assinaturas contra {A}
> Abrir uma votação | A cidade decide | t+6 cu+1 r+8 | Deu empate. Contaram de novo: empate.
> Pedir que {A} dê um tempo | Só até esfriar | ladoB c-18 t-8 B+8 sg | {A} arrumou as coisas em silêncio. A cidade ficou mais quieta, e não foi melhor.
@c_tradicao|c|!n0|3|festa;danca;balao;alegre
T {A} trouxe {fes} // Uma festa de {cA} na sua praça
D Ninguém daqui conhecia. Às dez da noite, ninguém daqui queria ir embora. {A} chorou atrás de uma barraca de {com}.
> Colocar no calendário | Todo ano | c+18 cu+3 fe+2 | A segunda edição já tem comissão, brigas e camiseta. ~colocou a festa de {cA} no calendário
> Cobrar entrada no ano que vem | É muita gente | cx+2 c-8 | {reaN}
> Perguntar por que chorou | Atrás da barraca | c+14 sab? | {quase}
@eco_bom|afec|eco+|9|porta;abraco;envelope;alegre
T Alguém lembrou de {anoE} // {C} veio agradecer
D {C} {lacoC} {E}. Veio de {cC} só para isto: em {anoE}, você {eco}. “Isso mudou uma coisa lá em casa que você nem sabe.” // Uma pessoa que você nunca viu sabia o seu nome. É {C}, que {lacoC} {E}. Em {anoE}, você {eco}. A conta chegou, e era boa.
F Em {anoE}, você {eco}. {C} veio de {cC} só para agradecer.
> Aceitar o presente | Trouxe um embrulho | hu+8 g+4 C+20 | Era dinheiro dentro de um pote de {comC}. E um bilhete.
> Perguntar como está {E} | Faz tempo | hu+5 ca+3 C+14 fio | {C} demorou a responder. “Está precisando de você de novo.”
> Pedir um favor em troca | Já que ofereceu | rp+9 hype+4 C+4 | {C} resolveu em dois telefonemas. Agora estão quites.
@eco_mau|afec|eco-|9|porta;briga;envelope;raiva
T A conta de {anoE} chegou // {C} não esqueceu
D {C} {lacoC} {E}. Esperou anos para dizer: em {anoE}, você {eco}. “E ninguém daqui esqueceu.” // Um rosto desconhecido, uma raiva antiga. {C} {lacoC} {E}. O assunto é de {anoE}, quando você {eco}.
F Em {anoE}, você {eco}. {C} esperou anos para cobrar.
> Pedir desculpas | Sem “mas” | hu-2 ca+4 C+18 es+2 | {C} tinha ensaiado uma briga. Não sabia o que fazer com um pedido de desculpas.
> Explicar o seu lado | Tem um lado | ca+2 C+2 t+4 | {C} ouviu até o fim. Disse que entendia, e que não mudava nada.
> Mandar embora | Já passou | hu-3 C-24 fas-.3 r+10 | {C} foi. Antes, deixou um bilhete no seu portão, virado para a rua.
@eco_lugar|afec|eco Z|5|porao;conversa;foto;
T O seu nome está escrito {nZ} // Voltaram a falar de {anoE}
D Alguém riscou na parede uma frase sobre o dia em que você {eco}. Com data e tudo. {C}, que {lacoC} {E}, jura que não foi.
F Escreveram o seu nome {nZ}, por causa de {anoE}.
> Deixar a frase lá | Faz parte | cu+1 hu+3 ca+2 | Hoje tem gente tirando foto.
> Corrigir um detalhe | Não foi bem assim | es+2 hu+4 | Você riscou uma palavra. No outro dia, riscaram a sua correção.
> Procurar quem escreveu | A letra é conhecida | ca+4 fio | Você achou. Não era quem pensava.
`;
