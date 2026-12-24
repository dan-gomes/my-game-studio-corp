/* ============================================================
   O QUE ACONTECE NA RUA, NO ESTÚDIO E EM CASA
   # id | cena | condição | semanas | título | texto
   > resposta | efeito | o que aconteceu
   ~ efeito se ninguém aparecer | o que fica na crônica
   Efeitos: fe fa te cu i (cidade), $ (dinheiro), pop% (gente), qN (necessidade
   de todos), pj (projetos), rv (rivais), je:g/p (como veem você), mo (morador
   novo), hu sa re (vida), gas rp fas hy (estúdio), tp:id (temporada)
   ============================================================ */
const RUA_T=`
# feira | feira | | 9 | Feira de cartucho usado | Vinte barracas, trinta caixas de papelão e uma pessoa jurando que tem a edição rara no fundo da última.
> Garimpar até achar | $-1 cu+2 i+5 | Você achou um protótipo de 1984 debaixo de um liquidificador. A cidade quer expor.
> Montar uma barraca sua | $+3 fa+1 | Você vendeu tudo, inclusive a mesa da barraca.
~ cu+1 | A feira de cartuchos usados terminou com fila
# show | palco | | 7 | Show na esquina | {n} ligou um teclado em uma tomada que não era de ninguém. Já tem duzentas pessoas.
> Subir e cantar | fe+3 fa+1 | Você errou a letra. A plateia inteira corrigiu, cantando junto.
> Emprestar um palco de verdade | $-1 cu+3 q1+14 | Com luz, som e uma máquina de fumaça que não desliga mais.
~ fe+1 | {n} tocou na esquina até acabar a bateria
# fogo | fogo | b | 5 | Fumaça saindo da janela | É na cozinha. Alguém deixou uma pizza no forno e entrou em uma partida on-line.
> Chamar todo mundo com balde | fe+3 q4+12 | Apagaram em seis minutos. A pizza foi declarada monumento.
> Mandar uma chuva só para essa rua | i-5 fe+4 je:g+1 | Choveu em um quarteirão. Ninguém comentou, todo mundo olhou para cima.
~ fe-2 $-1 | Um incêndio pequeno assustou a rua
# balao | balao | | 8 | Um balão perdeu o vento | Está parado em cima da praça. Quem pilota pergunta, aos gritos, se alguém tem uma escada muito grande.
> Soprar | i-3 fe+3 je:g+1 | O balão saiu devagar, e a pessoa acenou o tempo todo.
> Convidar para ficar | mo+1 cu+1 | {m} desceu por uma corda e perguntou quanto custa o aluguel.
~ fa+1 | Um balão passou o dia parado sobre {c}
# ovni | ovni | noite | 5 | Luzes redondas no céu | Três luzes, um zumbido e nenhum satélite marcado para hoje. Os cachorros sentaram para ver.
> Acenar com uma lanterna | te+3 i+6 | As luzes piscaram de volta, no mesmo ritmo. Ninguém dormiu.
> Dizer que foi um teste do estúdio | fa+4 | A imprensa acreditou. Os cachorros, não.
~ fa+1 cu+1 | Metade da cidade viu luzes no céu, e a outra metade está com inveja
# passeata | passeata | | 7 | Passeata por mais bancos | Os cartazes dizem “Sentar é um direito”. Estão todos de pé há três horas.
> Prometer vinte bancos | $-1 fe+4 | Vinte bancos novos. O primeiro já tem dono, e o dono é um gato.
> Marchar junto | fe+2 q1+10 je:a+.5 | Você ficou com bolha no pé e com a simpatia de todo mundo.
~ fe-2 | A passeata dos bancos terminou sem resposta
# casorio | casorio | | 6 | Casamento na praça | {n} e {o} esqueceram de avisar a prefeitura, a banda e, por pouco, um ao outro.
> Fazer chover pétalas | i-4 fe+4 q1+16 je:g+1 | Caíram pétalas por nove minutos. O padrinho espirrou em todos eles.
> Pagar o bolo | $-1 fe+3 | O bolo tinha quatro andares e um controle no topo.
~ fe+2 | Teve casamento na praça, com bolo para quem passasse
# filme | filme | era1 | 8 | Estão gravando uma série | A equipe fechou a rua. O roteiro diz “cidade do interior, 1950”, e pediram para esconder os robôs.
> Esconder os robôs | $+3 fa+2 | Os robôs ficaram atrás de uma lona, comentando a atuação.
> Deixar os robôs no fundo da cena | fa+4 te+1 | A série virou ficção científica no segundo episódio. Foi renovada.
~ fa+1 | Gravaram uma série em {c}
# corrida | corrida | | 6 | Corrida de carrinho de rolimã | A ladeira é curta, os freios são os sapatos e {n} trouxe um carrinho com aerofólio.
> Correr também | fe+3 q2+10 | Você chegou em quarto, de costas.
> Dar um troféu enorme | $-1 fe+2 cu+1 | O troféu é maior que o carrinho que venceu. Voltaram a pé.
~ fe+1 | {n} ganhou a corrida de rolimã
# cano | agua | | 5 | O cano da rua estourou | Virou um chafariz de quatro metros. As crianças já trouxeram toalha.
> Consertar agora | $-1 te+1 fe+1 | Arrumaram em uma hora. As crianças vaiaram.
> Deixar até o fim da tarde | fe+4 $-1 q1+10 | A conta de água veio com um ponto de exclamação.
~ fe-1 $-1 | Um cano estourado virou piscina por dois dias
# inflavel | inflavel | era1 | 7 | A capivara inflável escapou | Ela tem doze metros, sorri o tempo todo e está presa entre dois prédios.
> Puxar com a rua inteira | fe+4 q4+10 | Quarenta pessoas, uma corda e uma capivara muito calma.
> Transformar em atração | fa+4 $+2 | Tem visita guiada às dez, às duas e às quatro.
~ fa+1 fe+1 | Uma capivara inflável passou a noite entre dois prédios
# circo | circo | | 9 | O circo chegou sem avisar | Uma lona, dois trapézios e um mágico que perdeu a própria cartola.
> Ajudar a achar a cartola | cu+3 fe+2 | Estava dentro de outra cartola.
> Contratar para a temporada toda | $-2 tp:circo | O circo ficou. A cidade inteira está aprendendo a fazer malabarismo.
~ fe+2 | O circo passou por {c} e deixou serragem
# fila | fila | | 6 | Fila que dá a volta no quarteirão | É para um lançamento. Quem está em primeiro chegou há quatro dias e já recebe cartas naquele endereço.
> Levar café para a fila | $-1 fe+3 fa+1 | A fila aplaudiu. Dois furaram para pegar bolo.
> Abrir a loja mais cedo | $+3 | Venderam tudo em quarenta minutos. A pessoa do primeiro lugar chorou.
~ $+2 | Teve gente dormindo na fila de um lançamento
# tesouro | tesouro | | 7 | Acharam um baú na obra | A escavadeira parou. Tem um baú, um cadeado e quatorze pessoas dizendo que era do avô delas.
> Abrir na frente de todo mundo | $+4 i+4 | Moedas, um mapa e uma fita gravada: “se você achou isto, parabéns, era o nível secreto”.
> Doar para o museu, fechado | cu+5 | O baú fechado virou a peça mais visitada. Todo mundo tem uma teoria.
~ $+1 | Um baú antigo apareceu em uma obra
# mercador | mercador | | 8 | Vendem uma ideia na praça | “Ideia usada, pouco rodada, único dono.” A pessoa só aceita à vista.
> Comprar | $-2 pj+16 i+8 | Era boa. Três projetos da cidade já estão usando.
> Trocar por uma ideia sua | i-4 rp+12 | As duas partes acham que saíram ganhando.
~ cu+1 | Uma pessoa vendeu ideias na praça e foi embora com a mala vazia
# drones | drones | noite y2016 | 5 | Os drones escreveram errado | Era para ser “{c}, minha casa”. Saiu “{c}, minha calça”.
> Consertar depressa | te+2 fa+1 | Consertaram para “minha causa”. Ficou até bonito.
> Vender camiseta com o erro | $+3 fa+3 | Esgotou. A cidade ganhou um lema.
~ fa+2 | Os drones escreveram uma frase errada no céu, e a foto rodou o mundo
# robo | robo | te35 y2010 | 8 | Um robô perdido | Ele faz a mesma pergunta para todo mundo: “você viu a minha tomada?”.
> Adotar o robô | te+3 fe+2 | Agora ele varre a praça e guarda lugar na fila do café.
> Achar quem construiu | te+2 mo+1 | Era de {m}, que veio buscar e resolveu ficar.
~ te+1 | Um robô perdido passou a semana perguntando por uma tomada
# mural | mural | b | 8 | Pintaram um mural de madrugada | Ninguém assumiu. Tem três andares de altura e um personagem que ninguém conhece.
> Proteger com vidro | $-1 cu+4 | Uma semana depois, pintaram o vidro.
> Chamar para pintar o resto da rua | cu+3 fe+2 q3+12 | Hoje é a rua mais fotografada da cidade.
~ cu+2 | Um mural apareceu de madrugada em {c}
# pipas | pipas | | 7 | Guerra de pipas | O céu está cheio. {n} fez uma pipa em forma de disquete, e ela voa surpreendentemente bem.
> Dar um vento | i-3 fe+4 je:g+.6 | Um vento perfeito, a tarde inteira.
> Entrar na disputa | fe+2 q2+8 | Você perdeu para uma criança de sete anos. Ela apertou a sua mão.
~ fe+1 | O domingo foi das pipas
# vagalume | vagalume | noite | 5 | Vaga-lumes na praça | Milhares. Piscam juntos, como se tivessem combinado.
> Apagar as luzes da rua | cu+2 fe+3 q3+14 | Ficou escuro e bonito. Alguém pediu alguém em casamento.
> Estudar o ritmo deles | te+3 rp+6 | Um projeto da cidade agora pisca no mesmo compasso.
~ fe+1 cu+1 | Os vaga-lumes voltaram para a praça
# arvore | gatoarv | | 6 | Um gato na árvore mais alta | Subiu para olhar. Continua olhando. Já tem torcida organizada embaixo.
> Mandar uma escada | fe+2 je:g+.4 | O gato desceu sozinho no segundo em que a escada chegou.
> Abrir uma lata de sardinha | fe+3 | Desceram sete gatos. Ninguém sabia dos outros seis.
~ fe+1 | O gato desceu quando quis
# capivara | capivara | | 7 | Capivaras atravessando a rua | São onze, em fila, sem pressa nenhuma. O trânsito parou, e uma buzina pediu desculpa.
> Pintar uma faixa só para elas | $-1 fe+3 fa+2 | A faixa tem quatro patinhas. As capivaras aprovaram, ou não ligaram.
> Dar carona até o rio | fe+2 q4+10 | Couberam nove na van. As outras duas foram de táxi.
~ fe+1 | Onze capivaras pararam o trânsito
# sorvete | sorvete | | 6 | O carrinho de sorvete endoidou | A musiquinha não para, e está na velocidade errada. O sorvete está saindo de graça.
> Entrar na fila | fe+3 $-1 | Sabor “chefão final”. Era limão.
> Consertar a música | te+1 cu+2 | {n} aproveitou e compôs uma nova. Grudou na cabeça da cidade.
~ fe+1 | O carrinho de sorvete tocou a mesma música por três dias
# fogos | fogos | noite | 4 | Fogos sem motivo nenhum | Não é feriado. {n} só achou que a terça-feira merecia.
> Decretar feriado | fe+5 $-1 | O Dia da Terça Merecida entrou no calendário.
> Pedir para avisar os cachorros antes | fe+2 q5+10 | Agora os fogos são de luz, sem barulho. Os cachorros mandaram uma lambida.
~ fe+1 | Teve fogos em uma terça-feira qualquer
# nave | nave | porto | 7 | Turistas de Marte | Vieram ver chuva. Trouxeram guarda-chuvas de tamanho errado.
> Fazer chover | i-6 fa+5 $+3 | Eles tiraram foto de cada pingo.
> Levar ao parque | $+4 cu+1 | Andaram na roda-gigante nove vezes. “Que gravidade boa.”
~ fa+2 | Uma nave de turistas de Marte pousou por três dias
# xadrez | xadrez | | 8 | A partida de xadrez que não acaba | Duas pessoas, um tabuleiro e nenhuma pressa. O jogo começou na primavera. Já tem gente apostando pastel.
> Sentar e assistir | cu+2 q0+8 | Você saiu de lá sem saber quem está ganhando. Eles também não sabem.
> Transmitir ao vivo | fa+3 $+1 | Quarenta mil pessoas viram um cavalo andar.
~ cu+1 | A partida de xadrez da praça terminou empatada
# telao | telao | | 6 | Final na praça | Um telão, trezentas cadeiras e {n} explicando as regras para quem não perguntou.
> Aumentar a tela | $-1 fe+4 fa+1 | Dá para ver da outra cidade. A outra cidade reclamou.
> Trazer pipoca para todos | $-1 fe+3 q1+14 | Acabou o milho da região.
~ fe+2 | A praça inteira viu a final no telão
# cosplay | fantasia | era1 | 7 | Encontro de fantasias | Contaram doze cavaleiros, sete robôs e uma pessoa que veio de disquete e não consegue sentar.
> Desfilar com a turma | fe+3 fa+2 | Você foi de chefão. Pediram autógrafo achando que era de verdade.
> Dar um prêmio para a melhor | $-1 cu+3 | Ganhou o disquete. Subiu ao palco de lado.
~ fa+2 | O encontro de fantasias lotou {c}
# granizo | chuva | | 4 | Chuva de granizo | Pedras do tamanho de fichas de fliperama. Alguém tentou usar.
> Abrir todos os prédios | fe+4 q5+14 | Desconhecidos passaram duas horas no mesmo saguão. Três viraram sócios.
> Parar a chuva | i-8 fe+3 je:g+1.2 | Parou no meio do ar, por um segundo. Muita gente viu.
~ $-2 fe-1 | O granizo quebrou duzentas janelas
# escuro | apaga | noite | 4 | A rua ficou sem luz | A usina diz que volta em uma hora. Disse isso há cinco horas.
> Distribuir velas | $-1 fe+3 q1+14 | Contaram histórias na calçada. Teve gente triste quando a luz voltou.
> Ligar os geradores do estúdio | te+2 $-1 | O estúdio acendeu a rua. O jogo atrasou um dia, com orgulho.
~ fe-2 | Uma rua inteira ficou no escuro
# ladrao | bici | | 5 | Levaram a bicicleta de {n} | A pessoa que levou não sabe andar. Está indo muito devagar, em zigue-zague.
> Correr atrás | fe+3 je:g+.5 | Alcançaram em meia quadra, andando. A pessoa pediu desculpas e umas aulas.
> Dar uma bicicleta para cada | $-1 fe+2 q4+10 | As duas pedalam juntas aos domingos agora.
~ fe-1 | A bicicleta de {n} foi levada, bem devagar
# feirac | xadrez | | 7 | Oficina de conserto na calçada | {n} conserta controles antigos por um café. Já tem dívida de quarenta cafés.
> Levar o seu controle velho | cu+2 fe+1 | Voltou melhor que novo, com o seu nome gravado.
> Dar uma sala para a oficina | $-1 te+3 q4+14 | Virou curso. Os alunos já consertaram a porta da sala.
~ cu+1 te+1 | {n} consertou controles na calçada o mês inteiro
# mudanca | mudanca | | 7 | Caminhão de mudança | Uma família de {r} parou na placa de entrada e está discutindo se vira ou não vira.
> Mostrar a melhor rua | pop+2 mo+1 rv-3 | Viraram. {m} já perguntou onde fica o fliperama.
> Deixar decidirem | pop+1 | Viraram na terceira tentativa.
~ pop+.6 | Uma família de {r} quase veio morar aqui
# excursao | fila | era1 | 6 | Seis ônibus de excursão | Trezentas pessoas de boné igual querem ver “a sala onde tudo começou”.
> Guiar a visita | fa+4 $+2 | Na loja de lembranças, a caneca acabou primeiro.
> Mandar para o café da esquina | $+4 | O café vendeu a parede. Literalmente, um pedaço.
~ $+2 fa+1 | Seis ônibus de turistas passaram por {c}
# inventor | garagem | te25 | 7 | Barulho na garagem de {n} | Faísca, fumaça roxa e um “funcionou!” seguido de um “não funcionou”.
> Entrar para ver | te+4 i+4 | É uma máquina que faz pipoca com as notas dos jogos. Só estoura acima de oito.
> Pagar as peças | $-1 te+3 pj+8 | O que ainda não funcionava agora funciona, de outro jeito.
~ te+1 | {n} fez barulho na garagem o mês inteiro
# poeta | ponto | | 6 | Alguém escreve poemas nos pontos de ônibus | O de hoje é sobre um botão que ninguém aperta. As pessoas estão perdendo o ônibus de propósito.
> Publicar um livro | $-1 cu+5 | Esgotou. A autoria continua sendo um mistério.
> Responder com outro poema | cu+2 i+4 | Agora o ponto tem um diálogo. Dá para ler em voz alta.
~ cu+2 | Os pontos de ônibus de {c} amanheceram com poemas
# cachorro | gatoarv | | 5 | Um cachorro entrou no ônibus | Desceu na praça, cumprimentou três pessoas e esperou a linha da volta.
> Dar um cartão de transporte | fe+4 | Tem foto e tudo. Ele não gostou do ângulo.
> Seguir para ver aonde vai | cu+1 q4+10 | Ele visita uma senhora todos os dias às três.
~ fe+1 | Um cachorro aprendeu a usar o ônibus
# robotica | robo | te50 y2018 | 7 | Futebol de robôs na rua | O placar é zero a zero. Um dos goleiros está atualizando desde ontem.
> Torcer alto | fe+3 te+1 | Saiu gol. Foi contra, e teve comemoração dos dois lados.
> Trocar a bola | te+3 | A nova tem sensor. Agora a bola foge.
~ te+1 | Os robôs jogaram bola até acabar a bateria
# memoria | xadrez | gs3 | 7 | Uma roda conta a história da cidade | Já chegaram na parte em que você apareceu. Aumentaram bastante.
> Corrigir os detalhes | cu+2 | Preferiram a versão deles. É melhor mesmo.
> Ouvir escondido | i+7 je:a+.4 | Você descobriu que uma vez parou um meteoro.
~ cu+2 | Contaram a história de {c} na praça, com exageros
# greve | passeata | era1 fe<60 | 7 | Os ateliês cruzaram os braços | A faixa diz “Queremos dormir”. Metade já está dormindo na calçada.
> Dar uma semana de folga | pj-8 fe+5 q0+30 | A cidade ficou em silêncio. Voltaram com ideias novas.
> Trazer colchões | $-1 fe+2 q0+14 | A greve mais confortável da história.
~ fe-3 pj-6 | Os ateliês pararam por cansaço
# boato | passeata | fe<55 | 6 | Um boato corre pela cidade | “Vão trocar a praça por um estacionamento.” Ninguém sabe quem começou.
> Aparecer e desmentir | fe+4 | Você plantou uma árvore no meio da praça, na frente de todo mundo.
> Descobrir quem começou | fe+1 rv-6 | Veio de {r}. O assunto rendeu uma semana.
~ fe-3 | O boato do estacionamento tirou o sono de muita gente
# visita | famoso | fa30 | 6 | Uma lenda dos games está na cidade | Sem avisar, de boné, comendo pastel. Só {n} percebeu.
> Convidar para uma palestra | cu+4 te+2 pj+8 | Era para durar uma hora. Terminou de madrugada, com o pastel frio.
> Respeitar o pastel | fa+2 fe+2 | Antes de ir, deixou um desenho no guardanapo. O guardanapo está em um cofre.
~ fa+1 | Dizem que uma lenda dos games comeu pastel em {c}
# estatuav | estatuav | | 6 | Uma estátua viva espirrou | Era a primeira vez em onze anos. A plateia não soube o que fazer.
> Aplaudir de pé | fe+3 cu+1 | O espirro entrou no espetáculo.
> Oferecer um lenço | fe+2 je:g+.4 | A estátua piscou para agradecer. Isso também foi inédito.
~ fe+1 | A estátua viva da praça espirrou
# chuvap | sorvete | | 5 | Choveu na feira de livros | Todo mundo correu para salvar os livros antes de se salvar.
> Abrir o teatro para guardar tudo | cu+4 fe+1 | Nenhum livro se perdeu. Um sapato, sim.
> Afastar as nuvens | i-6 cu+3 je:g+1 | Abriu um círculo de sol exatamente em cima da feira.
~ cu-1 | A chuva molhou a feira de livros
# neon | mural | era2 b | 7 | Um prédio acendeu sozinho | As janelas estão jogando um jogo de blocos. Alguém controla do outro lado da rua.
> Pedir para jogar | fe+3 te+2 | Você caiu na segunda fase, com a cidade inteira vendo.
> Fazer um campeonato | fa+4 $+1 | A final foi vista de avião.
~ te+1 fa+1 | Um prédio inteiro virou tela de jogo por uma noite
# lua | nave | porto | 7 | Encomenda da Lua | O pacote chegou flutuando e se recusa a encostar no chão.
> Amarrar com uma corda | te+3 fe+1 | Passeia na coleira, a dois metros de altura.
> Abrir com cuidado | te+4 i+5 | Dentro tinha poeira, um bilhete e um jogo feito por crianças da colônia.
~ te+1 | Uma encomenda da Lua flutuou pela cidade
# eco | eco | era2 | 6 | A rua responde | Quem grita em uma esquina ouve a resposta em outra, com quatro segundos de atraso e outra voz.
> Gravar para um jogo | te+2 cu+2 pj+8 | O som virou a trilha de três projetos.
> Mandar um recado | fe+3 | A rua respondeu “bom dia”. Era noite.
~ cu+1 | Uma esquina de {c} aprendeu a responder
# olimpiada | corrida | | 7 | Olimpíada dos avós | Tem arremesso de chinelo e revezamento de fofoca. {n} treina todo mundo.
> Competir | fe+4 | Você levou bronze no chinelo. A prata tem 91 anos.
> Bancar as medalhas | $-1 fe+2 cu+2 | As medalhas são de chocolate. Nenhuma sobreviveu ao pódio.
~ fe+2 | A olimpíada dos avós teve recorde de público
# cheiro | sorvete | | 5 | Um cheiro de pão tomou a cidade | Ninguém consegue trabalhar. Todo mundo está andando na mesma direção.
> Seguir o cheiro | fe+3 q0+10 | Era {n}, que só queria assar um. Assou quatrocentos.
> Abrir uma padaria ali | $-1 fe+2 $+3 | Abriu ao meio-dia. À uma, já era tradição.
~ fe+1 | Um cheiro de pão parou a cidade por uma tarde
`;
/* fases da cidade que mudam o clima por meses */
// id: nome, texto, efeito por mês, meses, condição, enfeite no mapa
const TEMP={
 turismo:['Ano do turismo','Um guia de viagem colocou a cidade na capa. Tem câmera em todo lugar.','fa+1.1 $+1.4 q0-3',7,S=>S.cid.fa>18,'turista'],
 bebes:['Primavera dos bebês','Alguém fez as contas: tem mais carrinho de bebê do que carro.','pop+2.6 fe+.5',8,null,'flor'],
 artistas:['Verão dos artistas','Chegaram com tinta, violão e nenhum plano.','cu+1.3 pop+1.2 q3+5',7,null,'nota'],
 startup:['Febre das garagens','Toda garagem virou empresa. Os carros dormem na rua.','te+1.3 pj+5 q0-4',7,S=>yf(S)>1990,'faisca'],
 circo:['Temporada do circo','A lona continua de pé, e o mágico abriu uma escola.','fe+1 cu+.8 $+.5',5,null,'nota'],
 calor:['Onda de calor','Dá para fritar ovo no console. Já fritaram.','fe-.7 $+.6 q0-5',4,S=>month(S)<3||month(S)>9,'sol'],
 chuvas:['Chuva que não acaba','Os sapos fundaram um bairro.','fe-.6 cu+1 pj+6',4,null,'chuva'],
 nostalgia:['Febre dos jogos antigos','Todo mundo quer jogar o que o avô jogava.','cu+1.2 $+1.2',6,S=>yf(S)>1998,'nota'],
 emprego:['Uma fábrica nova na estrada','Abriram quatro mil vagas. A van passa a cada dez minutos.','pop+3.4 $+1 q0-2',7,S=>S.cid.era>0,'fumaca'],
 paz:['Ano sem brigas','Ninguém sabe explicar. As pessoas se cumprimentam até no elevador.','fe+1.4 q1+6 q5+5',6,S=>S.cid.fe>50,'flor'],
 olhos:['O mundo está olhando','Um documentário escolheu a cidade. Todo mundo arrumou o cabelo.','fa+1.6 q2+4 q0-3',5,S=>S.cid.fa>30,'turista'],
 saudade:['Inverno comprido','Escurece às quatro. As luzes das janelas demoram a apagar.','fe-.7 cu+.9 q1-4',4,S=>month(S)>4&&month(S)<8,'neve'],
 borboletas:['Invasão de borboletas','São azuis, são muitas e adoram teclado.','fe+1 fa+.6',4,null,'flor'],
 greve:['O transporte parou','Todo mundo está a pé, e descobrindo ruas novas.','fe-.5 $-.6 q1+6 cu+.7',3,S=>S.cid.era>0,''],
 lua:['Noites de lua gigante','Ela parece mais perto. Os poemas aumentaram.','cu+1.3 q3+5 i+3',4,S=>yf(S)>2005,'lua'],
 gelo:['A cidade congelou, só um pouco','Dá para patinar na rua principal, e já tem trânsito.','fe+.8 $-.5 q0-3',3,S=>month(S)>4&&month(S)<8,'neve'],
 ouro:['Um jogo da cidade virou febre','Vendem até o pão com o rosto do personagem.','$+2.6 fa+1.2 pop+1.6',6,S=>S.cid.gs.some(g=>g.s>=8),'faisca'],
 imigra:['Portas abertas','As vans chegam cheias, e ninguém volta.','pop+4 q1+4 fe-.3',6,S=>S.cid.fe>45,'turista']};
/* metas da cidade: o próximo passo está sempre à vista */
// id: texto, [quanto tem, quanto precisa], recompensa, a partir de qual fase
const METC=[
 ['p150','Chegar a 150 pessoas',S=>[S.cid.pop,150],'$3 i+15',0],['cafe','Ter um café e um parque',S=>[tC(S,'cafe')+tC(S,'parque'),2],'$2 fe+4',0],['at2','Ter dois ateliês',S=>[tC(S,'atelie'),2],'$3 pj+10',0],['j1','Lançar o primeiro jogo feito na cidade',S=>[S.cid.gs.length,1],'fa+4 i+20',0],['fe55','Levar a felicidade a 55',S=>[S.cid.fe,55],'pop+8 i+15',0],['r3','Aparecer em três acontecimentos da rua',S=>[S.cid.nac||0,3],'$3 i+15',0],['p300','Chegar a 300 pessoas',S=>[S.cid.pop,300],'$4 fa+3',0],['b14','Ter 14 construções',S=>[S.cid.b.length,14],'$4 i+20',0],
 ['bib','Ter uma biblioteca',S=>[tC(S,'biblio'),1],'cu+5 i+15',1],['p700','Chegar a 700 pessoas',S=>[S.cid.pop,700],'$6 fa+3',1],['j5','Lançar cinco jogos na cidade',S=>[S.cid.gs.length,5],'fa+5 $5',1],['cu30','Levar a cultura a 30',S=>[S.cid.cu,30],'pop+7 $4',1],['m16','Ter 16 moradores conhecidos',S=>[S.cid.mo.length,16],'i+30 fe+3',1],['r10','Aparecer em dez acontecimentos da rua',S=>[S.cid.nac||0,10],'$6 fe+4',1],['l6','Subir para o 6º lugar',S=>[lugar(S),6,1],'fa+5 $6',1],['n8','Um jogo da cidade com nota 8',S=>[Math.max(0,...S.cid.gs.map(g=>g.s)),8],'fa+6 pop+6',1],['p1200','Chegar a 1.200 pessoas',S=>[S.cid.pop,1200],'$8 i+30',1],['b24','Ter 24 construções',S=>[S.cid.b.length,24],'$7 fa+3',1],
 ['te40','Levar a tecnologia a 40',S=>[S.cid.te,40],'pop+7 $9',2],['v1','Vencer uma disputa entre cidades',S=>[S.cid.nvi||0,1],'fa+8 i+40',2],['al1','Ter uma cidade aliada',S=>[S.cid.riv.filter(r=>r.al&&!r.sua).length,1],'$9 fe+4',2],['p3000','Chegar a 3.000 pessoas',S=>[S.cid.pop,3000],'$12 fa+4',2],['l4','Subir para o 4º lugar',S=>[lugar(S),4,1],'fa+6 $10',2],['fe65','Levar a felicidade a 65',S=>[S.cid.fe,65],'pop+8 i+30',2],['r25','Aparecer em 25 acontecimentos da rua',S=>[S.cid.nac||0,25],'$12 fe+5',2],['e2','Ter uma arena e um teatro',S=>[Math.min(1,tC(S,'arena'))+Math.min(1,tC(S,'teatro')),2],'fa+6 cu+4',2],['p5000','Chegar a 5.000 pessoas',S=>[S.cid.pop,5000],'$14 i+40',2],['nv5','Ter um prédio no nível máximo',S=>[Math.max(...S.cid.b.map(b=>b.l)),5],'$12 te+3',2],
 ['tor','Ter uma torre',S=>[tC(S,'torre'),1],'fa+7 $16',3],['l2','Subir para o 2º lugar',S=>[lugar(S),2,1],'$20 i+50',3],['p10','Chegar a 10.000 pessoas',S=>[S.cid.pop,1e4],'$20 fa+4',3],['fa70','Levar a fama a 70',S=>[S.cid.fa,70],'pop+8 $18',3],['porto','Ter um porto espacial',S=>[tC(S,'porto'),1],'te+6 fa+6',3],['le3','Ter três tradições',S=>[S.cid.le.length,3],'cu+6 i+50',3],['l1','Chegar ao 1º lugar',S=>[lugar(S),1,1],'$30 fa+5',3],
 ['p30','Chegar a 30.000 pessoas',S=>[S.cid.pop,3e4],'$40 fa+4',4],['col3','Levar a colônia da Lua ao nível 3',S=>[S.cid.col?.l||0,3],'te+6 $40',4],['r60','Aparecer em 60 acontecimentos da rua',S=>[S.cid.nac||0,60],'fe+8 i+60',4]];
/* surpresas no estúdio: aparecem na sala, um toque resolve */
// id: desenho, título, condição, [resultado, efeito] sorteado
const SURP={
 pizza:['pizza','Chegou uma pizza que ninguém pediu',null,[['Metade calabresa, metade código. A equipe agradece.','gas+9'],['Era do estúdio do lado. Agora é prova de crime.','gas+7']]],
 caixa:['caixa','Uma caixa sem remetente',null,[['Dentro tinha um jogo antigo e uma carta de fã.','rp+6 fas+.2'],['Dentro tinha outra caixa. Dentro dela, uma boa ideia.','rp+8'],['Plástico bolha. O estúdio parou por vinte minutos.','gas+8']]],
 fone:['telefone','O telefone não para de tocar',S=>yf(S)<2025,[['Era engano, mas a conversa rendeu um personagem.','rp+5'],['Uma rádio queria uma palavra sua. Você deu quarenta.','hy+4 fas+.3'],['Era a sua família, perguntando se você já comeu.','hu+3']]],
 visita:['visita','Tem uma criança na porta com um desenho',null,[['É um chefão com sete braços. Está na parede da sala.','gas+6 rp+4'],['Ela perguntou se podia testar o jogo. Achou três defeitos.','bug-3 rp+3']]],
 gato:['bicho','Um gato entrou e sentou no teclado',null,[['Escreveu “jjjjjjjk”. Virou o nome de uma fase.','rp+5'],['Apagou uma pasta. Era a pasta certa para apagar.','bug-3']]],
 fumaca:['fumaca','Está saindo fumaça da copa',null,[['Era pipoca, há doze minutos. O alarme é ótimo.','gas+3'],['Salvaram a torradeira. Ela não merecia.','gas+4 rp+2']]],
 quadro:['quadro','Alguém rabiscou o quadro inteiro',null,[['No meio dos rabiscos tem uma mecânica genial.','rp+9'],['É um mapa do estúdio com monstros. Batizaram o corredor.','gas+5 rp+3']]],
 aniver:['bolo','É aniversário de alguém da equipe',S=>S.staff.length>1,[['Cantaram desafinado e com vontade.','gas+10 q1'],['Esqueceram a vela. Usaram a luz do celular.','gas+8 q1']]],
 planta:['planta','A planta da entrada deu flor',null,[['Ninguém regava. Ela é a pessoa mais resistente do time.','gas+5'],['Tiraram foto. Virou o ícone da próxima fase.','rp+4 gas+3']]],
 vento:['papel','O vento levou o roteiro pela janela',S=>!!S.dev,[['Voltou fora de ordem. Ficou melhor.','rp+5 hy+3'],['Um vizinho devolveu com anotações. Boas anotações.','rp+7']]],
 estag:['visita','Uma pessoa quer mostrar um protótipo',null,[['Funciona pela metade. A outra metade ensinou alguma coisa.','rp+7'],['Você deu três conselhos e ouviu dois.','rp+5 fas+.1']]],
 passaro:['bicho2','Um passarinho entrou na sala',null,[['Pousou no monitor e viu uma partida inteira. Torceu contra.','gas+7'],['Gravaram o canto. Entrou na trilha.','rp+5']]],
 troca:['caixa','Trocaram a sua encomenda',null,[['Vieram quarenta bolas de borracha. Ninguém trabalhou à tarde.','gas+11'],['Veio um monitor melhor. Ninguém ligou para devolver.','rp+5']]],
 luz:['lampada','A lâmpada está piscando no ritmo da música',null,[['Gravaram. É o novo efeito da tela de título.','rp+6'],['Era um inseto, dançando.','gas+4 bug-2']]],
 fita:['disquete','Acharam uma fita atrás do armário',S=>yf(S)>1996,[['Tinha o seu primeiro protótipo. Todo mundo ficou quieto.','rp+8 hu+2'],['Tinha uma receita de bolo. Fizeram o bolo.','gas+8']]],
 carteiro:['carta','Um saco de cartas chegou',S=>S.games.length>2,[['Uma delas dizia só “obrigado”, com letra de criança.','gas+7 fas+.3'],['Doze pedem a mesma continuação. Doze.','rp+4 hy+4']]],
 cafe:['pizza','A cafeteira fez um som novo',null,[['O café saiu com gosto de vitória. Ou de plástico.','gas+7'],['Desmontaram, limparam e sobrou uma peça. Funciona melhor.','gas+6 rp+2']]],
 bug:['fumaca','Um defeito novo, e lindo',S=>!!S.dev,[['O personagem anda no teto. Virou recurso.','rp+7 hy+3'],['Todo inimigo pede desculpas. Deixaram em uma fase.','rp+6']]],
 premio:['trofeu','Alguém poliu os troféus',S=>S.troph.length>1,[['Um deles era de boliche. Ninguém joga boliche.','gas+5'],['Dá para se ver no reflexo. A equipe se arrumou.','gas+6']]],
 sorte:['bicho2','Uma borboleta azul pousou no seu ombro',null,[['Ficou o dia inteiro. Você não quis atender o telefone.','hu+4 rp+3'],['Dizem que dá sorte. O jogo rodou de primeira.','bug-3 gas+3']]],
 robo:['robozinho','Um robô de entrega errou de andar',S=>yf(S)>2020,[['Deixou o almoço de outra pessoa e pediu cinco estrelas.','gas+7'],['Ficou preso no tapete. Adotaram por uma tarde.','gas+5 rp+3']]],
 holo:['lampada','O holograma da recepção sorriu para alguém',S=>yf(S)>2040,[['Ninguém programou isso.','rp+9'],['Era só atualização. O sorriso continuou.','rp+6 gas+3']]]};
/* surpresas em casa */
const SURC={
 porta:['campainha','Tocaram a campainha',null,[['Era a vizinhança, com um bolo ainda quente.','hu+5'],['Era uma encomenda sua que você tinha esquecido. Presente de você para você.','hu+4 es+1'],['Ninguém. Só um bilhete: “gosto da sua música”.','hu+4']]],
 tel:['telefone','O telefone está tocando',S=>yf(S)<2020,[['Era alguém da família, sem motivo nenhum. O melhor motivo.','hu+3 re+3'],['Era uma pesquisa. Você respondeu vinte minutos sobre sabonete.','hu+1'],['Desligaram. Três vezes. A quarta era a sua avó, aprendendo.','hu+4 re+2']]],
 forno:['fumaca','Tem alguma coisa no forno',null,[['Um pão que deu certo pela primeira vez na história desta casa.','hu+5 sa+1'],['Carvão. Pediram pizza e deram risada.','hu+4 re+2']]],
 desenho:['quadro','Apareceu um desenho na parede',S=>S.vi.pa.some(p=>p.k==='filho'&&p.v&&idV(S,p)<9),[['É você, com uma cabeça enorme e uma coroa. Ninguém vai apagar.','hu+6 re+4'],['É de caneta. Você emoldurou a parede.','hu+5 re+4']]],
 foto:['foto','Uma foto caiu de dentro de um livro',null,[['É de um dia que você tinha esquecido. Agora não esquece mais.','hu+4 ca+1'],['No verso, uma data e uma piada que só você entende.','hu+5']]],
 goteira:['goteira','Uma goteira no meio da sala',null,[['Você colocou uma panela. O som virou um ritmo.','hu+2 ca+1'],['Era o vizinho de cima dando banho no cachorro.','hu+3']]],
 planta:['planta','A planta da janela acordou diferente',null,[['Abriu uma flor às três da manhã. Você viu.','hu+4'],['Ela virou para o outro lado. Você também.','hu+3 ca+1']]],
 presente:['presente','Um pacote em cima do sofá',null,[['Meias. As melhores meias da sua vida.','hu+4 es+1'],['Um jogo que você queria aos dez anos.','hu+7']]],
 brinq:['brinquedo','Alguém pisou em um brinquedo',S=>S.vi.pa.some(p=>['filho','irm'].includes(p.k)&&p.v&&idV(S,p)<11),[['Foi você, sem chinelo. O silêncio que veio depois foi heroico.','hu-1 re+2'],['Desmontaram juntos e fizeram outro, com asas.','hu+5 re+3']]],
 passa:['bicho2','Um passarinho entrou pela janela',null,[['Deu uma volta, olhou a sala e aprovou.','hu+5'],['Pousou na sua cabeça. Ninguém se mexeu por um minuto.','hu+6']]],
 tv:['carta','A sua cidade apareceu na televisão',null,[['Mostraram a rua, e você atrás, de pijama.','hu+4'],['Erraram o nome da rua. Você mandou uma carta.','hu+2']]],
 musica:['musica','Tocou aquela música',null,[['Todo mundo parou o que estava fazendo e dançou mal.','hu+5 re+3'],['Você lembrou a letra inteira, menos o nome.','hu+4 ca+1']]],
 lixo:['caixa','Uma caixa que não abria desde a mudança',S=>idadeV(S)>20,[['Dentro, um controle, uma chave e um bilhete seu.','hu+4 ca+1'],['Dentro, os cabos. Todos os cabos.','hu+2']]],
 bicho:['bicho','Tem um gato na sua cadeira',null,[['Não é seu. Ele discorda.','hu+5'],['Foi embora às seis, como quem bate o ponto.','hu+4']]],
 luz:['lampada','A luz piscou três vezes',null,[['Acabou a energia. Contaram histórias com uma lanterna.','hu+5 re+3'],['Era o interruptor, com um dedo pequeno em cima.','hu+3 re+2']]],
 carta:['carta','Uma carta escrita à mão',null,[['De alguém que estudou com você e nunca esqueceu o seu lanche.','hu+5'],['Era para a casa do lado. A amizade com a vizinhança começou por causa dela.','hu+4']]],
 cozinha:['pizza','Está cheirando bem',null,[['Fizeram o seu prato preferido, e não é seu aniversário.','hu+6 re+2'],['Era só torrada. Torrada também conta.','hu+3 sa+1']]],
 meia:['presente','Você achou dinheiro em um bolso antigo',S=>idadeV(S)>16,[['O suficiente para um lanche e uma alegria.','hu+4 $v'],['Era de outro país. Você já pode sonhar com a viagem.','hu+4']]]};
