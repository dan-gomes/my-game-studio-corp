/* ============================================================
   AS PEÇAS DO MUNDO
   Tudo o que o gerador usa para montar uma partida nova: regiões,
   lugares raros, vontades, motivos, segredos, laços e reações.
   ============================================================ */
// k | artigo | nome | técnica,arte,dinheiro | cor clara,cor escura | gêneros | enfeites do mapa | festa | comida | descrição
// ~ jeito de viver (três) + virada boa: título > texto - virada ruim: título > texto
const REG_T=`
garagens|o|Vale das Garagens|.86,.42,.22|#9cc26a,#7fa653|simulacao,estrategia|casa:#e9dcc6,arv|a Noite dos Protótipos|pastel frio|Em toda casa tem alguém programando de madrugada. Falta dinheiro, sobra protótipo.
~a luz das garagens só apaga às quatro da manhã|os carros dormem na rua, porque a garagem é do computador|todo mundo empresta cabo, e ninguém devolve
+Um protótipo ganhou o mundo>Um jogo feito em uma garagem virou assunto no país inteiro. A rua amanheceu com câmeras.
-A luz caiu no vale inteiro>Quarenta protótipos se perderam na mesma noite. Ninguém tinha cópia.
vidro|o|Distrito de Vidro|.86,.34,.88|#b7cdd6,#8fabb8|esporte,corrida|torre:#6fb0d0,bloco:#dfe7ea|o Coquetel do Trimestre|sanduíche de nome comprido|O dinheiro aparece rápido e cobra mais rápido ainda.
~as reuniões têm nome em outra língua e terminam sem decisão|todo elevador tem alguém ensaiando um discurso de trinta segundos|os prédios são tão limpos que os pássaros pedem licença
+Chegou uma mala de investimento>Um fundo resolveu apostar na região inteira. Até a padaria recebeu proposta.
-Os investidores foram embora>Saíram todos na mesma terça-feira. Sobraram as cadeiras caras.
atelies|as|Colinas dos Ateliês|.36,.92,.34|#e3b377,#c4925a|aventura,historia|casa:#c94f7c,casa:#3b8f9c,arv:#d0803a|a Semana das Portas Abertas|bolo de laranja|Tudo vira desenho, até a conta de luz. Os jogos saem lindos e atrasados.
~as pessoas discutem tons de azul como quem discute futebol|toda parede é uma tela, e toda tela já tem dono|ninguém entrega nada no prazo, e todo mundo pede desculpas com uma aquarela
+Um museu grande quis comprar tudo>Levaram noventa quadros e um guardanapo. O guardanapo foi o mais caro.
-Pintaram por cima do mural antigo>Era o mural que todo mundo amava. Foi um engano, com tinta que não sai.
fliper|a|Costa dos Fliperamas|.62,.78,.72|#f0d48c,#d6b566|luta,acao|neon,palm|o Torneio da Maré Alta|pipoca com sal do mar|Aqui se joga em pé, na rua, até fechar. O fliperama nunca sai de moda.
~as fichas valem mais do que troco|dá para ouvir as máquinas da praia, por cima das ondas|cada esquina tem um recorde, e cada recorde tem uma história
+Trouxeram uma máquina que só existe aqui>A fila deu a volta na praia. Tem gente dormindo de pé, segurando a vez.
-A maresia comeu as placas>Metade das máquinas parou na mesma semana. O silêncio assustou até os cachorros.
fabricas|o|Cinturão das Fábricas|.62,.1,.5|#b3a58f,#8f836f|tiro,plataforma|fab,bloco:#a5604a|o Dia do Apito|feijoada de marmita|Montam qualquer coisa em uma semana. Inventar é que dá trabalho.
~o apito das seis acorda até quem está de férias|as pessoas medem tudo duas vezes, inclusive os abraços|tudo tem etiqueta, número de série e garantia
+Uma linha de montagem voltou a rodar>Chamaram de volta quem tinha saído há dez anos. Muita gente chorou no refeitório.
-O portão amanheceu com cadeado>Não avisaram ninguém. O apito das seis tocou mesmo assim.
campo|o|Campo Quieto|.1,.3,.16|#86c06a,#69a251|plataforma,puzzle|arv,plant|a Festa da Colheita|bolo de milho|A novidade chega tarde e fica mais tempo. Ninguém joga cartucho fora.
~a novidade mais recente tem três anos e ainda rende conversa|as visitas ficam para o almoço, o café e o jantar|dá para ouvir uma porteira bater a dois quilômetros
+A colheita foi a melhor em trinta anos>Sobrou milho, dinheiro e vontade. Tem gente falando em comprar um computador para a escola.
-Não chove há quatro meses>O poço baixou, e as famílias começaram a fazer as contas em silêncio.
feiras|a|Terra das Feiras|.16,.4,.78|#d9a06f,#b98052|cartas,estrategia|tenda,arv:#7f9a45|a Feira dos Mil Trocos|pastel de quatro queijos|Tudo se troca: cartucho por galinha, ideia por almoço.
~todo preço é o começo de uma conversa|ninguém compra nada sem antes elogiar a família de quem vende|as barracas mudam de lugar, e as brigas também
+Uma caravana parou aqui>Trouxeram coisas de sete cidades. Levaram o dobro.
-Apareceu dinheiro falso na feira>Ninguém sabe de quem veio. Todo mundo desconfia de quem está do lado.
palcos|a|Baixada dos Palcos|.2,.9,.82|#c79ac2,#a578a0|ritmo,luta|palco,arv:#8a5ac0|o Carnaval Fora de Hora|caldo de madrugada|Tem música em toda esquina. Jogo sem trilha boa não vende.
~a conversa mais séria tem batucada no fundo|as pessoas marcam encontro pelo refrão|até o caminhão de lixo toca uma música decente
+Uma música daqui tocou no mundo todo>Foi gravada em um quintal. Dá para ouvir um galo no segundo refrão.
-Proibiram som depois das dez>A cidade dormiu cedo pela primeira vez. Ninguém gostou do que ouviu no silêncio.
boatos|o|Brejo dos Boatos|.44,.58,.06|#7fa58c,#5f8570|terror,furtivo|poca,arv:#3f7a63|a Noite das Histórias Mal Contadas|sopa de nome suspeito|Todo mundo sabe de tudo, e metade é invenção.
~as notícias chegam antes de acontecer|cada pessoa conta a mesma história com um final diferente|a neblina baixa às cinco, e os segredos sobem
+Um boato era verdade>Aquele, que ninguém levava a sério. A região inteira está com cara de “eu avisei”.
-Inventaram uma história sobre alguém>Não era verdade. Quando desmentiram, já tinha virado música.
antenas|a|Chapada das Antenas|.95,.62,.5|#c9c48a,#a9a268|mmo,estrategia|ante,pedra|o Domingo Sem Interferência|queijo na chapa|O sinal pega melhor do que em qualquer lugar, e as pessoas têm mania de escutar.
~dá para sintonizar três países em um rádio de brinquedo|as pessoas falam baixo, porque alguém pode estar gravando|toda casa tem uma antena torta e uma explicação para ela
+Captaram um sinal que ninguém entendeu>Dura onze segundos e se repete toda noite. Já vieram cientistas de quatro lugares.
-Uma tempestade derrubou as antenas>Três dias sem rádio, sem telefone e sem desculpa para não conversar.
livros|o|Morro das Bibliotecas|.5,.76,.2|#b7a27a,#94805a|historia,rpg|casa:#8a5a34,arv|a Vigília da Última Página|chá com biscoito|Tem mais livro do que gente. As histórias saem compridas e boas.
~as brigas terminam em nota de rodapé|as pessoas emprestam livros e cobram com juros de um capítulo|todo degrau tem alguém sentado lendo
+Acharam um manuscrito dentro de uma parede>Conta a história de uma cidade que ninguém conhece. Todo mundo quer fazer o jogo.
-A chuva entrou no arquivo>Perderam-se onze mil fichas. As pessoas estão reescrevendo de memória.
redes|a|Enseada das Redes|.12,.55,.4|#e8cf9a,#c9ad74|aventura,sobrevivencia|barco,palm|a Bênção dos Barcos|peixe na telha|Quem mora aqui aprende a esperar. Os jogos têm mar, silêncio e recompensa.
~os barcos têm nome de gente, e as pessoas têm apelido de peixe|o relógio de todo mundo é a maré|as redes são remendadas em roda, junto com a vida alheia
+Voltou um barco dado como perdido>Dez anos depois, com a mesma pessoa no leme e uma história impossível.
-O mar levou o cais>Foi de madrugada, sem barulho. De manhã, faltava metade da rua.
relogios|o|Planalto dos Relógios|.75,.2,.62|#c2c7b0,#9aa088|puzzle,ritmo|torrinha,bloco:#cfc2a0|a Contagem Regressiva|pão das seis em ponto|Nada atrasa. Os jogos saem na data, mesmo quando ainda não deviam.
~as pessoas chegam cinco minutos antes e pedem desculpas pela demora|o ônibus não espera nem o prefeito|todo mundo sabe quanto tempo leva para fritar um ovo
+O relógio da praça voltou a funcionar>Estava parado desde antes de todo mundo nascer. Agora a cidade discute que horas eram.
-Todos os relógios atrasaram juntos>Onze minutos. Ninguém sabe o que fazer com onze minutos sem dono.
cinemas|o|Vale dos Cinemas|.45,.96,.65|#c98a7a,#a86a5c|historia,terror|neon,casa:#8a3a3a|a Sessão da Meia-Noite|amendoim doce|Todo mundo fala como em filme, e os jogos têm mais cena do que botão.
~as despedidas demoram, porque alguém sempre volta para dizer mais uma coisa|a chuva começa nas horas certas|todo garçom já foi figurante
+Vieram filmar aqui>Pagaram bem e trataram mal. A cidade adorou.
-O cinema mais antigo pegou fogo>Salvaram o projetor e a primeira fila. Fizeram uma sessão na calçada.
minas|a|Boca da Mina|.35,.06,.25|#a89a90,#857a72|sobrevivencia,acao|pedra,casa:#8f8378|a Missa do Primeiro Turno|angu com linguiça|Gente que cava. Quando alguém daqui começa uma coisa, vai até o fundo.
~as pessoas olham para o chão e enxergam o que tem embaixo|o silêncio aqui tem peso|ninguém conta vantagem, porque todo mundo sabe o tamanho do buraco
+Acharam um veio novo>Não é ouro. É um minério que todo fabricante de chip procura.
-Uma galeria cedeu>Não tinha ninguém dentro, por oito minutos.
jardins|os|Jardins Suspensos|.3,.8,.94|#9fd08a,#7cb368|simulacao,puzzle|flor,torre:#d8e8c8|a Abertura das Varandas|salada com flor dentro|Tudo é bonito e caro. Os jogos daqui parecem perfume.
~as varandas competem entre si, com educação e veneno|até o carteiro combina as cores|as pessoas regam as plantas e as próprias opiniões
+Uma flor que ninguém plantou>Nasceu no telhado da prefeitura. Já tem seguro, segurança e fã-clube.
-Uma praga chegou às varandas>Começou pelas rosas. As famílias estão culpando o prédio da frente.
automatos|as|Oficinas do Autômato|.99,.14,.3|#a9b7b0,#85948c|simulacao,tiro|robo,bloco:#8a97a0|o Desfile dos Que Andam Sozinhos|sopa servida por uma máquina|Constroem gente de metal e tratam bem. Às vezes, melhor do que gente de gente.
~as máquinas têm nome, aniversário e opinião|alguém sempre está procurando um parafuso que sobrou|as portas abrem sozinhas, nem sempre na hora certa
+Uma máquina antiga acordou>Foi ligada por engano e terminou uma conta que tinha começado há vinte anos.
-As máquinas pararam ao mesmo tempo>Não é defeito. Parece decisão.
correio|a|Encruzilhada do Correio|.3,.26,.5|#c7b48c,#a5926a|cartas,educacao|casa:#ffcb3d,arv|o Dia da Carta Atrasada|sonho recheado|Todas as estradas passam por aqui. As notícias também, e nem sempre em ordem.
~as cartas chegam abertas, com um pedido de desculpas|todo mundo conhece alguém em todo lugar|quem está de passagem acaba ficando para o almoço, e depois para sempre
+Entregaram uma carta de trinta anos atrás>Estava presa atrás de um armário. A pessoa certa ainda mora na mesma casa.
-A estrada nova desviou daqui>Os caminhões não param mais. Sobrou café para quarenta pessoas.
acucar|a|Serra do Açúcar|.15,.66,.58|#e9b9b0,#cf968c|minigames,ritmo|casa:#ff9ab8,arv|o Concurso do Bolo Mais Alto|doce de tudo|Todo problema se resolve com sobremesa. Os jogos são curtos e viciam.
~o ar cheira a calda, e as pessoas falam sorrindo|as reuniões têm mais bolo do que assunto|as crianças mandam em metade da cidade
+Inventaram um doce que ninguém consegue explicar>Tem fila de quatro horas. Quem prova fica em silêncio e volta para o fim da fila.
-O açúcar acabou>Três dias de mau humor. Gente que nunca brigou, brigou.
sombras|o|Bairro das Sombras|.7,.64,.34|#8f86a8,#6f6688|furtivo,terror|neon,casa:#4a3f6a|a Noite Mais Comprida|pão com ovo às três da manhã|Vive de noite. O que acontece aqui, só se comenta em voz baixa.
~o comércio abre às dez da noite e fecha quando dá sono|as pessoas usam óculos escuros, e ninguém pergunta|toda porta tem outra porta atrás
+Abriram um mercado secreto>Funciona uma noite por mês, e o endereço muda. Você ouviu falar por engano.
-Alguém acendeu todas as luzes>Foi por dois minutos. Muita coisa que estava bem escondida apareceu.
estadios|a|Planície dos Estádios|.4,.2,.92|#a8cf6a,#88b04e|esporte,corrida|bloco:#e8e2d2,arv|a Final das Finais|espetinho de arquibancada|Tudo vira placar. As pessoas torcem até para fila de banco.
~as famílias se dividem por time e se juntam no churrasco|todo mundo foi quase profissional|o grito de gol chega antes do gol
+O time pequeno ganhou de todo mundo>Tinha onze jogadores e nenhum reserva. A cidade não trabalha há três dias.
-Descobriram que a final foi comprada>Ninguém sabe por quem. O troféu apareceu no rio.
ventos|as|Dunas do Vento|.22,.62,.04|#efdfae,#d4c088|aventura,sobrevivencia|pedra,palm|a Corrida das Areias|tapioca com vento|Nada fica no lugar. Quem é daqui viaja leve e promete pouco.
~a rua muda de endereço a cada estação|as pessoas se despedem todo dia, por via das dúvidas|a areia entra em tudo, inclusive nas conversas
+A areia descobriu uma casa inteira>Com a mesa posta e o rádio ligado. Ninguém lembra de quem era.
-A duna engoliu a última rua>Andou quarenta metros em uma semana. As famílias estão levando as portas.
termas|as|Termas de Cima|.06,.46,.96|#d8cfc0,#b8ad9a|imersao,simulacao|bloco:#f0e6d6,poca|o Banho de Ano-Novo|caldo de pedra|Gente rica descansando, gente esperta trabalhando. Os jogos daqui não têm pressa.
~os contratos são assinados dentro da água|ninguém tem telefone, e todo mundo tem quem atenda|o vapor esconde quem está conversando com quem
+Uma celebridade se hospedou aqui>Veio por um fim de semana e está há sete meses. O hotel mudou de nome.
-A água esfriou de um dia para o outro>Os hóspedes foram embora de roupão. As malas ficaram.
cabos|a|Ponta dos Cabos|.93,.1,.72|#9fc0c4,#7a9da2|mmo,estrategia|torrinha,barco|a Emenda do Grande Cabo|camarão no copo|É por aqui que o país conversa com o mundo. Quem controla o cabo, controla o assunto.
~dá para sentir a rede tremer se você encostar no chão|as pessoas sabem de tudo com dois segundos de vantagem|os mergulhadores são mais famosos que os cantores
+Ligaram um cabo novo>A cidade ganhou quatro milissegundos. Parece pouco. Já vieram três bancos.
-Um cabo foi cortado no fundo do mar>O corte é reto. Tubarão não faz corte reto.
circos|o|Largo dos Circos|.26,.98,.14|#e6a65a,#c98440|minigames,plataforma|tenda,palco|a Queda Mais Bonita|algodão-doce amassado|Ninguém tem um emprego só. Todo mundo sabe cair.
~as crianças aprendem a andar na corda antes de andar de bicicleta|toda lona tem um remendo com história|as pessoas riem primeiro e perguntam depois
+Dois circos brigados fizeram um espetáculo só>Não se falavam há quarenta anos. O número final foi uma queda, de propósito.
-O elefante de pano sumiu>Era o símbolo da cidade. Deixaram um bilhete pedindo desculpas.
trens|o|Pátio dos Trens|.56,.36,.46|#b79a86,#957a68|corrida,puzzle|trilho,fab|a Última Partida|lanche de estação|Tudo aqui está indo ou voltando. Ninguém desfaz a mala.
~as casas são vagões, e os vizinhos mudam de lugar|as despedidas têm horário e plataforma|todo mundo tem uma passagem que nunca usou
+Um trem fora do horário parou aqui>Desceram doze pessoas que não sabiam para onde iam. Ficaram onze.
-A linha foi desativada>O aviso tinha quatro linhas. A última locomotiva apitou por seis minutos.
sementes|a|Terra das Sementes|.6,.3,.03|#a8c98a,#86ab68|simulacao,educacao|plant,torrinha|a Troca das Mudas|pão de trigo inventado|Plantam de tudo, inclusive ideias. Nem sempre nasce o que foi plantado.
~as pessoas anotam o tempo de tudo, até do luto|toda gaveta tem um envelope com alguma coisa que vai brotar|ninguém arranca nada sem antes perguntar o nome
+Uma semente de mil anos brotou>É uma planta que não existe em nenhum livro. Cheira a chuva.
-O vento trocou as plantações>Nasceu tomate no trigal e trigo no telhado. Ninguém sabe mais o que é de quem.
`;
const REG={};{let r=null;for(const l of REG_T.split('\n')){if(!l.trim())continue;if(l[0]==='~')r.cos=l.slice(1).split('|');else if(l[0]==='+'||l[0]==='-'){const[t,d]=l.slice(1).split('>');r[l[0]==='+'?'bom':'mau']=[t,d]}else{const p=l.split('|');r=REG[p[0]]={k:p[0],a:p[1],n:p[2],c:p[3].split(',').map(Number),f:p[4].split(','),g:p[5].split(','),e:p[6].split(',').map(x=>x.split(':')),fes:p[7],com:p[8],d:p[9]}}}}
const REGK=Object.keys(REG),artN=a=>({o:'no',a:'na',os:'nos',as:'nas'}[a]),artD=a=>({o:'do',a:'da',os:'dos',as:'das'}[a]);
/* lugares raros. onde nascem, e três destinos: vontade | como fica | o que o lugar passa a dar (t técnica, a arte, g dinheiro) */
const LUG_T=`
farol|o farol apagado|costa|abrir uma escola de jogos|virou uma escola de jogos|t|projetar jogos na parede, para a praia inteira|projeta jogos para a praia inteira|a|vender para um hotel|virou um hotel caro|g
antena|a antena da serra|alto|transmitir um programa só sobre jogos|transmite um programa só sobre jogos|a|alugar para uma rede grande|foi alugada para uma rede grande|g|ligar as cidades em rede|ligou as cidades em rede|t
fabrica|a fábrica parada|rio|montar computadores baratos|monta computadores baratos|t|fazer um estúdio enorme|abriga um estúdio enorme|a|lotear o terreno|virou um condomínio|g
fliper|o fliperama enterrado|plano|reabrir para todo mundo|reabriu, com as máquinas originais|a|vender as máquinas para colecionadores|foi vendido, máquina por máquina|g|copiar as placas antigas|virou uma oficina de placas|t
aterro|o aterro de cartuchos|longe|fazer um museu a céu aberto|virou um museu a céu aberto|a|achar o protótipo perdido|revelou um protótipo que ninguém conhecia|t|fazer um estacionamento por cima|está debaixo de um estacionamento|g
trem|o trem parado|plano|levar jogos de cidade em cidade|leva jogos de cidade em cidade|a|voltar a carregar mercadoria|voltou a carregar mercadoria|g|fazer um laboratório que anda|virou um laboratório que anda|t
torre|o observatório vazio|alto|calcular mundos inteiros por computador|calcula mundos por computador|t|fazer sessões de jogo sob as estrelas|faz sessões de jogo sob as estrelas|a|cobrar ingresso pela vista|cobra ingresso pela vista|g
cinema|o cinema fechado|plano|passar jogos na tela grande|passa jogos na tela grande, com a sala cheia|a|fazer um centro de dublagem|virou um centro de dublagem|t|transformar em mercado|virou um mercado, com a tela ainda lá|g
moinho|o moinho torto|alto|gerar energia para a região|gera energia para a região|t|escrever lá dentro|virou casa de quem escreve|a|vender cartão-postal|virou cartão-postal, com loja embaixo|g
navio|o navio encalhado|costa|abrir um cassino de fichas|virou um cassino de fichas|g|fazer um palco no convés|tem show no convés todo sábado|a|montar uma central de dados no porão|guarda uma central de dados no porão|t
mina|a mina alagada|alto|procurar o que ficou lá embaixo|foi aberta de novo, e saiu coisa de lá|t|gravar trilhas com o eco|virou o melhor estúdio de som da região|a|vender a água|vende água mineral com nome de jogo|g
escola|a escola abandonada|plano|reabrir com aula de programação|reabriu, com aula de programação|t|fazer uma casa para quem não tem|virou casa para quem não tinha|a|construir um prédio novo no lugar|deu lugar a um prédio novo|g
ponte|a ponte inacabada|rio|terminar a obra|foi terminada, e encurtou a região|g|fazer uma praça no meio do ar|virou uma praça no meio do ar|a|testar robôs nela|virou pista de teste de robôs|t
hotel|o hotel do último hóspede|longe|descobrir quem mora no último andar|abriu o último andar para visita|a|reformar do porão ao telhado|foi reformado, e o hóspede continuou|g|fazer um retiro para quem cria|recebe quem precisa terminar um jogo|t
cofre|o cofre do banco falido|plano|abrir, custe o que custar|foi aberto|g|guardar o arquivo da cidade|guarda a memória da cidade|a|fazer um servidor à prova de tudo|virou um servidor à prova de tudo|t
casarao|o casarão dos espelhos|longe|morar lá com muita gente|virou uma casa cheia|a|fazer uma casa do terror de verdade|virou uma casa do terror, com fila|g|estudar os espelhos|virou um laboratório de luz|t
estufa|a estufa esquecida|longe|plantar comida para todo mundo|planta comida para a região|a|criar plantas que respondem a música|tem plantas que respondem a música|t|vender flor rara|vende flor rara pelo correio|g
estadio|o estádio vazio|plano|fazer a maior final de todas|recebe as maiores finais da região|g|plantar uma floresta no campo|tem uma floresta no meio do campo|a|montar a maior tela do país|tem a maior tela do país|t
posto|o posto da estrada velha|longe|fazer um ponto de encontro de caminhoneiros que jogam|virou ponto de encontro de quem viaja e joga|a|cobrar pedágio|cobra pedágio, com educação|g|consertar carros elétricos|conserta carro elétrico antes de todo mundo|t
sinal|a cabine telefônica que toca|longe|anotar tudo o que disserem|tem alguém atendendo, dia e noite|a|achar de onde vem a ligação|ajudou a achar de onde vinha a ligação|t|vender a história para um jornal|foi parar em um jornal, e depois em um museu|g
ruina|o estúdio em ruínas|plano|reabrir com o mesmo nome|reabriu, com o mesmo nome na porta|a|procurar os jogos que ficaram lá|devolveu os jogos que estavam esquecidos|t|vender os tijolos como lembrança|foi vendido, tijolo por tijolo|g
`;
const LUG={};for(const l of LUG_T.trim().split('\n')){const p=l.split('|');LUG[p[0]]={k:p[0],n:p[1],on:p[2],u:[0,1,2].map(i=>[p[3+i*3],p[4+i*3],p[5+i*3]])}}
/* vontades que não dependem de um lugar. (B) precisa de outra pessoa */
const VON_T=`
abrir|abrir o próprio estúdio
partir|ir embora para {cX} e começar de novo
voltar|voltar para {cX}, de onde nunca devia ter saído
paz|fazer as pazes com {B}|B
vencer|provar que é melhor do que {B}|B
achar|descobrir por que {B} foi embora daquele jeito|B
divida|pagar tudo o que deve, até o último centavo
fama|ver o próprio nome na capa de um jogo
sossego|trabalhar menos e dormir uma noite inteira
ensinar|ensinar tudo o que sabe antes de esquecer
familia|encher uma casa de gente
terminar|terminar um jogo que {B} deixou pela metade|B
verdade|contar uma verdade que guarda há muito tempo
salvar|impedir que {cA} vire uma cidade vazia
viagem|conhecer todas as cidades do mapa, uma por uma
palco|tocar ao vivo a trilha de um jogo, com orquestra
robo|construir uma máquina que ria de piada boa
livro|escrever a história de {cA}, com os nomes verdadeiros
perdao|ouvir um pedido de desculpas de {B}|B
prova|passar em uma prova que já perdeu quatro vezes
mar|morar em um barco, com um computador à prova d’água
raiz|comprar de volta a casa onde nasceu
segundo|ganhar alguma coisa, qualquer uma, em primeiro lugar
crianca|fazer um jogo que uma criança só consiga largar para dormir
silencio|passar um ano sem ninguém pedir nada
legado|deixar alguma coisa que dure mais do que a própria vida
`;
const VON={};for(const l of VON_T.trim().split('\n')){const p=l.split('|');VON[p[0]]=[p[1],p[2]||'']}
const MOT=['porque prometeu isso para a avó','porque ninguém acreditou da primeira vez','porque sonhou com isso três noites seguidas','porque perdeu uma aposta em {ano0}','porque o tempo está passando, e dá para ouvir','porque alguém disse que não dava','porque já tentou esquecer e não conseguiu','porque encontrou uma foto antiga','porque um médico pediu para pensar no que importa','porque a família já desistiu de perguntar','porque leu o próprio diário de quando tinha doze anos','porque está com raiva, e a raiva rende','porque viu {B} conseguir','porque acordou diferente em uma terça-feira'];
/* segredos: o que a pessoa fez (com {Q}, outra pessoa do mundo) | a pista | tipo */
const SEG_T=`
copiou o primeiro jogo de {Q}|O nome de {Q} aparece riscado no verso de um disquete antigo|culpa
deve dinheiro a {Q} desde {ano0}|Tem um envelope que volta do correio todo mês, com o nome de {Q}|dinheiro
é da família de {Q}, e só uma das partes sabe|A foto na carteira tem o mesmo queixo de {Q}|sangue
foi quem denunciou {Q}|Uma carta sem assinatura tem a letra que você já viu em outro lugar|culpa
usa um nome que não é o seu|O carteiro perguntou por um nome que ninguém ali conhecia|nome
escreveu as falas que deram fama a {Q}|Uma frase famosa de {Q} estava em um caderno, com data anterior|merito
já teve muito dinheiro e perdeu tudo em uma noite|Sabia exatamente quanto custava o relógio de outra pessoa|dinheiro
está em tratamento e não contou para ninguém|Tem um cartão de consulta marcando páginas de um livro|saude
abandonou {Q} quando mais precisava|Muda de calçada quando alguém diz o nome de {Q}|culpa
tem uma proposta para ir embora e ainda não respondeu|Tem uma passagem sem data, dobrada em quatro|partida
vendeu uma ideia sua antes de conhecer você|Um folheto antigo tem uma ideia que você jurava ser nova|traicao
nunca terminou o curso que diz ter|O diploma na parede tem um erro no nome da cidade|nome
ama {Q} em silêncio há anos|Sabe a hora em que {Q} passa, todos os dias|amor
estava no carro na noite do acidente de {Q}|Não senta no banco da frente, e nunca explicou|culpa
manda dinheiro para {Q} sem dizer de quem é|Um recibo de depósito, sem nome, todo dia cinco|bondade
sabe onde está o que {Q} procura|Ficou em silêncio na hora em que {Q} perguntou, e só naquela hora|culpa
joga de noite com {Q}, sem dizer quem é|O apelido na tela é o mesmo escrito em um guardanapo|amor
perdeu de propósito para {Q}|Errou um lance que nunca erra|bondade
recebeu dinheiro para se aproximar de você|Um cheque antigo, de alguém que você conhece|traicao
guardou uma carta de {Q} para você, e nunca entregou|Um envelope com o seu nome, amarelado, dentro de um livro|traicao
`;
const SEG=SEG_T.trim().split('\n').map(l=>{const p=l.split('|');return{t:p[0],p:p[1],k:p[2]}});
/* laços entre pessoas: B ... A */
const LAC=[['é da família de',1],['estudou com',1],['já teve sociedade com',0],['trocava cartas com',1],['deve um favor a',1],['aprendeu tudo com',1],['namorou',0],['dividiu um quarto por dois anos com',1],['perdeu um campeonato para',-1],['não fala com',-1],['trabalhou no mesmo turno de',1],['salvou a vida de',2],['foi demitido no mesmo dia que',1],['cresceu na mesma rua de',1],['escreveu uma crítica ruim sobre',-1],['ficou com o cachorro de',0]];LAC[12][0]='saiu do emprego no mesmo dia que';
/* reações por temperamento: ao ouvir um não, ao conseguir, ao ser descoberto */
const REA_T=`
teima|{A} disse que tudo bem, e tentou de novo no dia seguinte.|{A} não comemorou. Já estava pensando no próximo passo.|{A} negou até a prova cair na mesa, e depois mais um pouco.
coracao|{A} sorriu, e chorou no elevador.|{A} abraçou até quem estava só passando.|{A} pediu desculpas antes de alguém terminar a frase.
capricho|{A} quis saber em qual parte tinha errado, com número de página.|{A} achou um defeito, e ficou feliz assim mesmo.|{A} corrigiu dois detalhes da acusação, e confirmou o resto.
pavio|{A} bateu a porta. A porta não tinha culpa.|{A} gritou tão alto que um vizinho veio ver.|{A} explodiu, saiu, voltou e explodiu mais baixo.
gente|{A} disse que entendia, e entendia mesmo.|{A} pagou uma rodada para todo mundo.|{A} contou para todo mundo antes que alguém contasse.
ambicao|{A} anotou o seu nome em uma lista. Você não sabe qual.|{A} já estava pedindo o dobro.|{A} perguntou quanto custava o silêncio.
curioso|{A} quis entender o motivo, com nove perguntas.|{A} desmontou a conquista para ver como funcionava.|{A} quis saber como você descobriu, com admiração.
timidez|{A} disse “tá” e sumiu por uma semana.|{A} agradeceu por escrito, com letra miúda.|{A} não disse nada. Era resposta suficiente.
piada|{A} fez uma piada. Ninguém riu, nem {A}.|{A} fez um discurso com três piadas boas e uma verdade.|{A} riu, e a risada foi acabando.
madruga|{A} foi embora cedo, como sempre, e não voltou no outro dia.|{A} acordou a rua às cinco para contar.|{A} já estava de mala pronta quando amanheceu.
coruja|{A} mandou uma resposta às quatro da manhã. Era só um ponto final.|{A} passou a noite na rua, andando de um lado para o outro, sorrindo.|{A} apagou a luz e ficou ali, no escuro, conversando.
elefante|{A} lembrou de outra vez em que você tinha dito não. Com data.|{A} disse que nunca vai esquecer. É verdade.|{A} contou tudo, do começo, com as roupas que cada pessoa usava.
nuvem|{A} achou que você tinha dito sim.|{A} só percebeu dois dias depois.|{A} tinha esquecido que era segredo.
chao|{A} fez as contas e disse que você tinha razão.|{A} guardou uma parte para o caso de dar errado.|{A} perguntou o que dava para fazer agora, na prática.
rebelde|{A} fez exatamente o contrário, na sua frente.|{A} disse que não devia nada a ninguém, e devia.|{A} disse que faria tudo de novo.
lider|{A} juntou seis pessoas e pediu de novo, em grupo.|{A} dividiu o crédito com quem nem tinha ajudado.|{A} reuniu todo mundo e contou de pé.
mestre|{A} usou a sua resposta como exemplo em uma aula.|{A} ensinou o caminho para quem vinha atrás.|{A} transformou o assunto em lição, e a lição doeu.
pressa|{A} já tinha ido falar com outra pessoa.|{A} saiu correndo antes de ouvir o final.|{A} confessou rápido, para acabar logo.
calma|{A} respirou, agradeceu e continuou regando a planta.|{A} sorriu com um canto da boca. Para essa pessoa, é uma festa.|{A} disse que já esperava por esse dia, e serviu um café.
coragem|{A} disse que ia tentar sem ninguém, e foi.|{A} olhou para baixo só depois de ter pulado.|{A} assumiu tudo, em voz alta, olhando nos olhos.
medo|{A} pareceu aliviado, e triste por estar aliviado.|{A} conferiu a porta três vezes antes de acreditar.|{A} ficou da cor de papel.
crenca|{A} disse que o sonho já tinha avisado.|{A} jogou sal por cima do ombro, e só depois sorriu.|{A} disse que sabia, desde que o copo quebrou.
mao|{A} disse que não fazia mal, e pagou a conta.|{A} deu metade para quem estava do lado.|{A} se ofereceu para devolver em dobro.
vaca|{A} pediu ao menos o dinheiro da passagem.|{A} guardou o recibo.|{A} quis negociar.
`;
const REA={};for(const l of REA_T.trim().split('\n')){const p=l.split('|');REA[p[0]]=p.slice(1)}REA.medo[0]='{A} fez uma cara de alívio, e depois de tristeza pelo alívio.';
