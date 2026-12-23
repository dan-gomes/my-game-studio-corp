/* HISTÓRIAS DE QUEM MORA LONGE, e de quem voltou */
lerH(String.raw`
@fo_janela | fora w:2.4
T A primeira manhã {nopais}
D A luz entra de outro jeito. O barulho da rua é um barulho que você ainda não sabe separar em pedaços.
> Andar sem mapa até se perder | E voltar para casa pelo cheiro | hu+11 li+5 sa+2 sd-6 | Você achou uma praça, um mercado e um banco com sol. Já são seus.
> Arrumar a casa | A foto da família primeiro | hu+6 sd-9 casa+5 | A foto ficou torta. De propósito, para lembrar a parede de casa.
> Ficar na janela | O dia inteiro | hu-3 sd+4 rp+3 | Do outro lado da rua, alguém também estava na janela. Acenou.

@fo_mercado | fora lin:<45 w:2
T Você comprou o quê?
D A embalagem tinha uma foto de sopa. Não era sopa. Era para lavar o chão.
> Lavar o chão | Pelo menos isso | hu+7 li+2 casa+2 | O chão ficou lindo. Cheira a sopa.
> Voltar e pedir ajuda para a pessoa do caixa | Com gestos | li+9 hu+8 novo:Do_mercado | A pessoa desenhou uma sopa, um chão e um X. Agora vocês conversam em desenhos.
> Só comprar o que tem figura de bicho | Método | hu+5 sa-2 li+1 | Era comida de gato. A segunda também.

@fo_telefone | fora lin:<50
T Ligaram em {lingua}
D A pessoa fala rápido, faz uma pergunta e espera. Você entendeu “terça-feira” e “azul”.
> Dizer sim | Otimismo | hu+7 li+3 es+2 | Na terça-feira, chegou um sofá azul. Você não sabe de onde. É confortável.
> Pedir para falar devagar | Bem devagar | li+9 ca+2 | A pessoa falou tão devagar que vocês dois começaram a rir.
> Desligar com educação | “Tchau” é a única palavra de que você tem certeza | hu-4 li+1 | Ligaram de novo. Era você que tinha ligado antes, por engano.

@fo_saudade | fora sd:>48 w:2.4
T Um cheiro no meio da rua
D Alguém está fritando alho em algum lugar. Por um segundo, você está na cozinha de casa.
> Seguir o cheiro | Três quarteirões | sd-21 hu+12 novo:Do_restaurante | Era um restaurante de seis mesas, de gente que também veio de longe. Agora você tem uma mesa.
> Ligar para {fam} e perguntar a receita | É madrugada lá | sd-15 fam+9 hu+6 | Ninguém reclamou da hora. A receita tem “um punhado” de três coisas.
> Respirar fundo e seguir | Tem que trabalhar amanhã | sd+7 hu-6 | O cheiro ficou no seu casaco até chegar em casa.

@fo_festa | fora w:1.4
T {festap}
D A rua inteira saiu de casa. Tem lanternas, música e uma dança que todo mundo sabe, menos você.
> Entrar na dança | No pé errado | hu+13 li+5 es+4 sd-9 | Na terceira volta, uma senhora pegou a sua mão e contou os passos em voz alta.
> Levar um prato de casa | Pão de queijo improvisado | hu+11 sd-12 li+3 novo:Da_vizinhança | Acabou em quatro minutos. Pediram a receita com a boca cheia.
> Ver pela janela, com chocolate quente | Dá para ouvir | hu+4 sd+3 | Alguém deixou uma lanterna na sua porta. Acesa.

@fo_prato | fora
T O seu primeiro prato de {prato}
D Quem convidou está olhando para você, esperando a primeira reação. A mesa inteira parou.
> Comer tudo e pedir mais | Com um gesto universal | hu+9 li+4 sa-1 sd-5 | Bateram nas suas costas com força. Você virou da família por uma noite.
> Dizer a verdade | “É diferente” | hu+3 li+4 es+2 | Riram muito. “Diferente” virou o seu apelido.
> Colocar pimenta | Muita | hu+10 es+4 | Todo mundo quis provar do seu jeito. Três pessoas choraram.

@fo_piada | fora lin:40-80
T Contaram uma piada
D Todo mundo riu. Você entendeu cada palavra, e nenhuma graça.
> Rir junto | Um segundo depois | hu-1 li+2 | Alguém perguntou de qual parte você gostou mais.
> Pedir para explicar | Uma piada explicada em voz alta | li+8 hu+8 | Levou vinte minutos, com desenho. No fim, a explicação ficou mais engraçada.
? Contar uma sua, traduzida | O papagaio e o padre | 45es | hu+15 li+7 es+7 | O papagaio funciona em qualquer língua. | hu-3 li+4 | Perguntaram se o papagaio estava bem.

@fo_frio | ps:ca,fi,pl,de,gb,fr w:1.8 c:400
T Menos onze
D Você abriu a porta, e o ar tinha dentes. O carro virou um bolo de neve. A vizinha está de camiseta.
> Fazer um boneco de neve | O seu primeiro, com nariz de batata | hu+13 casa+7 sd-6 | De manhã, ele tinha um cachecol. Não era seu.
> Comprar o casaco certo | Pesa mais do que você | c-1 sa+4 hu+4 | Você não sente frio. Nem os braços.
> Voltar para a cama até março | Hibernar é uma opção | hu-5 sa-4 sd+6 | A vizinha bateu na porta com sopa e um olhar de quem já viu isso antes.

@fo_terrem | ps:jp w:1.6
T O chão se mexeu
D O lustre balançou, os copos conversaram entre si. No trabalho, ninguém levantou a cabeça.
> Entrar embaixo da mesa | Como no cartaz | hu+3 ca+2 li+2 | Passou em doze segundos. {colega} ofereceu um chá para você, embaixo da mesa.
> Continuar o que estava fazendo | Como todo mundo | es+5 hu+4 | A sua mão tremeu mais que o prédio.
> Ligar para casa | Antes que vejam na televisão | sd-8 fam+6 | “Que terremoto?”, perguntaram. Agora sabem.

@fo_trem | ps:jp,de,kr
T O trem saiu sem você
D Às 7h14 e zero segundos. Você estava com um pé na plataforma e o outro na dúvida.
> Pedir desculpa para o trem | Parece o certo | hu+7 li+2 es+2 | A pessoa ao lado se curvou também. Para o trem, talvez.
> Esperar o próximo | Vem em quatro minutos | hu+5 sa+1 | Você nunca mais reclamou de ônibus. Nem quando voltar.
> Ir a pé | São nove quilômetros | sa+6 hu+8 sd-3 | Descobriu um rio, um templo ou uma igreja, e a melhor padaria do lado de lá.

@fo_futebol | ps:ar,pt,gb,de,fr w:1.4 c:200
T O jogo é contra o Brasil
D O bar está cheio. Você é a única pessoa de amarelo. Fizeram um círculo em volta da sua cadeira, com carinho e intenções.
> Gritar no gol | O bar inteiro vira | hu+13 es+6 sd-9 f:risco | Silêncio. Aí alguém pagou uma bebida para você, por coragem.
> Comemorar por dentro | Só o pé mexe | hu+6 sd-5 | Perceberam o pé.
> Apostar o jantar | Você confia | hu+7 sd-4 c+1 | Três a dois. Você jantou de graça uma semana, em silêncio respeitoso.

@fo_vizinhab | fora w:1.4
T Alguém fala português no corredor
D Do outro lado da porta, uma voz disse “nossa, que frio”. Você abriu tão rápido que quase caiu.
> Convidar para um café | O seu, coado | sd-19 hu+13 novo:De_longe_também | Vocês descobriram um primo em comum e uma saudade igual. São de estados diferentes.
> Fingir que é daqui | E escutar mais um pouco | hu+6 sd-5 es+2 | A pessoa reclamou do vizinho que cozinha alho. O vizinho é você.
> Fechar a porta devagar | Você não está bem hoje | sd+5 hu-4 | Na manhã seguinte, tinha um pacote de farinha na maçaneta.

@fo_natal | fora m:11 w:3
T O primeiro Natal longe
D Lá em casa, são quarenta graus e trinta pessoas falando ao mesmo tempo. Aqui, uma árvore pequena e um telefone.
> Ligar e deixar no viva-voz a noite inteira | Em cima da mesa, com um prato na frente | sd-19 hu+9 fam+11 | Você ouviu a briga do dominó, o brinde e a sua mãe perguntando se você ainda estava lá. Estava.
> Convidar todo mundo que também está longe | Cabem nove. Vieram vinte | sd-15 hu+15 li+4 novo:Da_ceia | Dezesseis países, um peru e uma pessoa que trouxe pamonha, sabe-se lá como.
> Dormir cedo | É só um dia | hu-9 sd+9 | À meia-noite, alguém cantou na rua. Você sabia a música. Só não sabia a letra.

@fo_filho | fora fil:1 w:1.6
T Corrigiram o seu sotaque, em casa
D Foi na porta da escola, na frente de quem dá aula. Com paciência, e uma mão no seu ombro.
> Pedir aulas | Todo dia, no jantar | li+13 fil+13 hu+9 | A primeira palavra foi “colher”. A segunda foi “paciência”.
> Ensinar português em troca | Uma palavra por uma palavra | fil+15 sd-9 hu+8 f:ens | A preferida virou “cafuné”. Não existe em {lingua}.
> Ficar com vergonha | Um pouco | hu-5 fil+2 ca+1 | À noite, você treinou no espelho. Atrás da porta, alguém ouvia, orgulhoso.

@fo_mae | fora p:mae,pai,avo longe w:1.8 c:900
T {n} aprendeu a fazer chamada de vídeo
D Você vê uma testa, um teto e metade de uma samambaia. A voz está ótima.
> Conversar com a samambaia | Uma hora | re+15 sd-13 hu+11 | “Você emagreceu”, disse a testa. Você está igual.
> Pedir para ver a casa | Cômodo por cômodo | re+13 sd-9 hu+7 | O seu quarto virou sala de costura. Deixaram a sua cama, com uma máquina em cima.
> Comprar uma passagem para {n} vir | Com janela | c-1 re+22 sd-17 hu+13 | {n} trouxe quatro quilos de farinha e a opinião completa da rua sobre você.

@fo_doente | fora p:mae,pai,avo longe pi:60-99 w:1.5 c:1100
T {n} está no hospital, do outro lado do oceano
D São onze horas de avião. A voz no telefone disse “não precisa vir”, do jeito que quer dizer “vem”.
> Ir hoje | Com a roupa do corpo | c-1 re+27 h+13 hu+6 sd-14 dt-3 | Você chegou às seis da manhã, de chinelo. {n} abriu um olho e disse: “eu falei que não precisava”.
> Ligar três vezes por dia | E pagar a conta | c-.5 re+12 h+7 hu-3 sd+5 | As enfermeiras já conhecem a sua voz. Uma delas mandou uma foto escondida.
> Esperar notícia | Talvez não seja nada | re-13 hu-13 sd+9 | Melhorou, sem você. Faltou uma pessoa na foto.

@fo_quarto | fora p:mae,pai longe c:250
T Uma caixa do Brasil
D Pesa oito quilos. Tem café, uma toalha bordada, um vidro quebrado que era goiabada, e um bilhete com cheiro de armário.
> Lamber a goiabada do bilhete | Sem vergonha | sd-17 hu+13 re+7 | O bilhete dizia “cuidado com o vidro”.
> Mandar outra caixa de volta | Com coisas {dopais} | c-.4 re+16 hu+7 sd-6 | {n} usa o sabonete como enfeite. Não deixa ninguém abrir.
> Fazer o café e chamar os vizinhos | O prédio sentiu | sd-11 hu+11 novo:Do_segundo_andar | Eles perguntaram o que você coloca no café. Saudade, você disse. Anotaram.

@fo_par | fora p:conj,amor longe w:2.4 c:900
T Domingo é dia de ligar para {n}
D A imagem congelou com {n} de boca aberta. O som veio depois: “…e eu queria que você estivesse aqui”.
> Comprar a passagem de {n} | Só de ida | c-1 re+20 hu+15 sd-15 | Na alfândega, perguntaram o motivo da viagem. {n} apontou para você, atrás do vidro.
> Jantar juntos pela tela | Mesmo prato, dois fusos | re+13 hu+7 sd-7 | Um tomou café da manhã, o outro sobremesa. Brindaram com xícara e colher.
> Dizer que está difícil | Porque está | re+4 hu-3 ca+2 | Ficaram em silêncio, com a imagem descongelada. Foi a melhor conversa do ano.

@fo_trabalho | fora job lin:<60 w:1.8
T Você falou errado na reunião
D Queria dizer “este projeto me dá esperança”. Disse “este projeto me deu um bebê”. Tem onze pessoas na sala.
> Continuar, sem perceber | Só entendeu à noite | hu+7 dt+3 li+4 es+3 | Fizeram um chá de bebê para o projeto. Tem bolo.
> Rir de si | Antes de todo mundo | hu+10 cc+7 li+5 | {chefe} contou a vez em que pediu um taxista em casamento, na sua língua.
> Falar só por escrito por um mês | Com dicionário | dt+5 li+2 hu-4 ca+2 | As suas mensagens são perfeitas. Acham que você nunca ri.

@fo_comoem | fora job lin:>55
T “Como é lá no Brasil?”
D É a quarta vez esta semana. Perguntaram do macaco, do carnaval e se você sabe sambar.
> Explicar com calma | O país é grande | hu+3 li+4 ca+2 | Você desenhou um mapa. Colocaram na parede, ao lado da máquina de café.
> Dizer que o seu macaco dirige | E paga imposto | hu+13 es+5 | Uma pessoa acreditou. Mandou lembranças para o macaco.
> Ensinar a sambar | Na copa, com uma colher e um prato | hu+12 cc+7 dt+2 sd-7 | {chefe} tem ritmo. Ninguém esperava, nem {chefe}.

@fo_sotaque | fora lin:>70
T “De que cidade você é?”
D Perguntaram em {lingua}, achando que você nasceu ali perto.
> Dizer o nome da sua cidade, devagar | Com todas as vogais | hu+10 sd-6 | Pediram para repetir. Acharam bonito. É.
> Dizer que é da rua de trás | E é verdade | hu+9 es+3 li+2 | Pela primeira vez, ninguém fez outra pergunta.
> Ficar pensando nisso | O caminho inteiro | hu-1 ca+3 sd+5 rp+4 | Você sonhou em duas línguas naquela noite. Nenhuma das duas ganhou.

@fo_irr | irr w:2.4
T Um envelope da prefeitura
D Você não abriu. Está em cima da mesa há três dias. Ninguém fala dele, mas todo mundo desvia.
> Abrir | Com uma colher | hu+9 li+2 ca+2 | Era um convite para a horta comunitária. Você plantou tomates, e um pouco de coragem.
> Levar para a vizinha que entende de papel | Ela cobra em bolo | hu+7 f:bem li+3 | Ela leu, riu e disse: “respira”. Depois anotou um telefone que ajuda gente como você.
> Mudar de rua | De novo | hu-9 sa-2 sd+6 | A caixa de sapatos com os documentos vai sempre por último, no colo.

@fo_amigos | fora sd:<35 w:1.2
T Alguém tem a chave da sua casa
D Você viajou por dois dias e deu a chave para uma pessoa daqui. Foi quando percebeu: aqui já tem “daqui”.
> Fazer uma festa para comemorar a chave | É um motivo ótimo | hu+13 li+5 sd-9 amg+7 | Trouxeram sete chaves de presente. Uma de cada casa.
> Dar uma planta para a pessoa cuidar | Responsabilidade | hu+8 amg+6 | A planta cresceu para o lado da casa dela.
> Pedir a chave de volta | Vai que | hu-3 amg-5 | A pessoa devolveu com um chaveiro novo, em formato de casa.

@fo_decide | fora w:1
T Voltar ou ficar
D Na fila do pão, alguém perguntou “você vai voltar um dia?”, como quem pergunta as horas.
> “Vou” | Saiu antes de pensar | hu+4 sd+8 ca+2 | A palavra ficou com você, como uma pedrinha no sapato.
> “Já voltei. Todo dia, um pouco” | Poesia de padaria | hu+9 es+4 sd-5 hb:escrita+3 | A pessoa pediu para anotar. Está na parede da padaria, escrito a giz.
> “Dois pães, por favor” | Você ainda não sabe | hu+3 li+2 | O pão estava quente. Isso ajuda a não decidir.

@fo_luaq | fora p:amigo longe
T {n} veio de surpresa
D Está na sua porta, com um casaco emprestado, uma mala vazia e um sorriso de quem não avisou ninguém.
> Largar tudo e mostrar a cidade | A sua versão | re+22 hu+15 sd-19 dt-3 | {n} tirou foto do seu supermercado. Da sua janela. Do seu ponto de ônibus. “Quero mostrar onde você mora.”
> Fazer {n} cozinhar | É para isso que servem as visitas | re+15 hu+13 sd-15 casa+4 | O prédio inteiro perguntou se vai ter de novo amanhã.
> Pedir para {n} contar tudo de casa | Do começo | re+14 hu+7 sd+3 | A padaria virou farmácia. O cachorro da esquina morreu. A sua rua está igual, mas menor.

@vo_rua | foiv w:3
T A sua rua encolheu
D Você jurava que ela era comprida. São oito casas. O portão que você pulava bate na sua cintura.
> Andar devagar e cumprimentar todo mundo | Alguns lembram | hu+13 amg+5 fam+5 | “É você?” Era. Você demorou dois segundos para ter certeza também.
> Comparar tudo com lá | Lá o ônibus chega na hora | hu-4 es+1 ca+1 | No terceiro “lá”, alguém disse: “então volta”. Rindo. Quase.
> Comprar um pastel e chorar | De queijo | hu+15 sa-1 | A moça da barraca nem perguntou. Colocou mais um no saquinho.

@vo_palavra | foiv
T Você esqueceu uma palavra em português
D É aquele negócio de abrir garrafa. Você só lembra em outra língua. A mesa inteira espera.
> Fazer o gesto | Abre, puxa, “poc” | hu+9 | Ninguém disse “abridor”. Estavam se divertindo demais.
> Usar a palavra de lá | Com naturalidade | es+5 hu+3 fam-2 | Durante um mês, chamaram você de “visita”, com sotaque.
> Inventar uma | “Destampador” | hu+11 es+3 rp+2 | Pegou. A família inteira fala destampador agora.

@vo_visita | foiv p:amigo longe w:1.6 c:500
T {n} quer conhecer o Brasil
D É a pessoa que segurou a sua mão no pior inverno. Chega na quinta, com protetor solar fator cem.
> Mostrar o Brasil de verdade | A feira, o ônibus, a sua tia | re+20 hu+15 fam+5 | A sua tia e {n} não falam nenhuma língua em comum. Conversaram por seis horas.
> Mostrar o cartão-postal | Praia, sol, foto | re+9 hu+8 c-.3 | {n} ficou da cor de um tomate, e chamou de melhor dia da vida.
> Ensinar “saudade” | Sem dicionário | re+15 hu+10 ca+2 | “Eu já sabia isso”, disse {n}. “Só não sabia que tinha nome.”
`);
for(const h of HIA.slice(HN0))h.k.nov=1;
