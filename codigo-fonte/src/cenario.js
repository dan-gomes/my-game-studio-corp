/* ============================================================
   O CENÁRIO DE CADA ACONTECIMENTO
   Quem aparece, onde, fazendo o quê e com que objeto.
   ============================================================ */
/* o mesmo nome tem sempre o mesmo rosto */
const PLK=[['#f1c49c','#d99a68','#b06f42','#7d4a2b','#5e3620'],['#1d1412','#3b2314','#6b3d1c','#c98a34','#8c2f1f'],['#d23a20','#3457c9','#ffcb3d','#7a3fa0','#f5f0e6','#2f9e5b','#e87fa5']];
function lookN(n,ge,a=30){let h=7;for(const c of n||'x')h=(h*31+c.charCodeAt(0))%99991;h=Math.imul(h^h>>>7,2246822519)>>>0;h=(h^h>>>13)>>>1;const f=ge||(NFE.includes(n)?'f':'m');return barbaV({sk:PLK[0][h%5],hc:PLK[1][(h>>3)%5],hs:f==='f'?[1,2,0,1][(h>>5)%4]:[0,4,2,3,0][(h>>5)%5],sh:PLK[2][(h>>2)%7]},f,a)}
/* gente que aparece nas histórias: nome, gênero, idade */
const NPC=Object.fromEntries(`alzira:Dona Alzira:f:71
corneta:O vizinho da corneta:m:44
prova:Quem avalia a prova:f:52
gerente:O gerente do banco:m:47
obra:Quem comanda a obra:m:50
empresa:Da empresa grande:f:45
achada:Quem perdeu a carteira:m:51
enfer:Quem cuida da doação:f:38
dino:Quem gosta de dinossauros:m:9
imob:Da imobiliária:m:40
dona_chuva:Dona Alzira:f:71
taxista:Quem dirige o táxi:m:58
investe:O investidor:m:49
bancaf:Da banca:f:55
djs:Quem estava na festa:f:22
dirige:Quem comanda o time:m:33
cantor:Quem segura o microfone:f:29
medica:A médica:f:48
sitiante:O dono do sítio:m:67
maestro:O maestro:m:80
aprendiz:Quem quer aprender:f:20
editora:Da editora:f:43
leitora:Na fila de autógrafos:f:8
diretora:A diretora:f:57
jovens:A turma do telhado:m:24
dentista:O dentista:m:53
leao:Da Receita:m:46
campea:O campeão da praça:m:9
farma:O farmacêutico:m:39
curioso:Quem faz a pergunta:f:19
fa1:Fã do seu jogo:f:16
fa2:Fã do seu jogo:m:15
sosia:Quem tem o seu nome:m:45
reporter:Quem entrevista:f:31
roteiro:Do cinema:m:41
morador:De casa em casa:f:39
aluno:Quem mora longe:m:19
politico:Do partido:m:56
tvgente:Do programa:f:36
marca:Da marca de chá:f:30
revanche:Quem jogava contra você:m:48
bebado:Quem estava na praça:m:59
vizinha:A senhora do acidente:f:73
leiloeiro:O leiloeiro:m:60
cunhado:O cunhado:m:42
afina:Quem afina o piano:m:80
crianca:Da vizinhança:m:8
familia2:Do carro ao lado:f:7
primo:Um primo:m:36
emb:O embaixador:m:61
antigo:Quem está há mais tempo:m:66
aviaop:Da poltrona ao lado:f:50
padeiro:Da padaria:m:46
tia:Uma tia distante:f:78
banho:Alguém que passa:f:26
golpista:Um conhecido:m:38
telhado:Quem entende de telhado:m:55
bruxo:O vizinho misterioso:m:62
chefe:O chefe:m:44
cliente:Quem trabalha na locadora:f:25`.split('\n').map(l=>{const[k,n,g,a]=l.split(':');return[k,{k,n,ge:g,a:+a}]}));
const npcL=k=>lookN('npc_'+k,NPC[k].ge,NPC[k].a);
/* acontecimento|lugar|ação|objeto|com quem|como você está. "p" é a pessoa da pergunta */
const CNQ={};for(const l of `quarto|quarto|conversa|caixa|fam|susto
carta|carro|conversa|cone|prova|susto
facul|escola|so|livro||duvida
tcc|noite2|trabalha|livro||cansado
beca|festa|palmas|diploma|fam|alegre
sofa|porta|entrega|mala|p|susto
sofa2|bar|entrega|prato|p|alegre
tatu|loja|conversa|agulha|turma|susto
tatu2|parque|conversa|controle|crianca|
tatu3|banheiro|so|espelho||vergonha
emprego|reparticao|entrega|contrato|empresa|duvida
bico_dj|clube|danca|disco|djs|susto
multa|porta|so|envelope||raiva
banco|reparticao|conversa|dinheiro|gerente|susto
carteira|rua|so|carteira||duvida
carteira2|estudio|abraco|cachorro|achada|alegre
sangue|hospital|senta|sangue|enfer|
sangue2|sala|le|dino|dino|amor
loteria|estudio|conversa|bilhete|equipe|duvida
fiador|reparticao|entrega|contrato|p|duvida
fiador2|sala|fone|contrato|imob|susto
vizinho|porta|toca|corneta|corneta|cansado
sindico|sala|palmas|chave|povo|susto
obra|sala|trabalha|martelo|obra|raiva
ladrao|sala|so|tenis||susto
chuva|rua|entrega|chuva|dona_chuva|susto
show|palco|danca|violao|turma|alegre
correio|sala|fone|fone||susto
turma10|clube|conversa|copos|turma|duvida
fiobranco|banheiro|so|espelho||susto
cupido|bar|conversa|flores|p|duvida
sogros|cozinha|conversa|mesa|par|vergonha
morarjunto|quarto|entrega|planta|p|amor
louca|cozinha|briga|pratos|par|cansado
aniver|sala|conversa|flores|par|susto
ronco|quarto|briga|som|par|cansado
oferta|sala|conversa|mala|par|triste
oferta2|onibus|abraco|mala|par|alegre
cartaantiga|sala|le|carta|p|amor
terapiac|sala|conversa|cartao|par|triste
danca2|mercado|danca|carrinho|par|amor
dente|cozinha|entrega|dente|p|alegre
escuro|quarto|abraco|monstro|p|
imagin|cozinha|conversa|prato|p|duvida
febre|quarto|cama|termometro|p|susto
bici|rua|corre|bike|p|alegre
peca|palco|palmas|planta|p|alegre
castelo|estudio|conversa|controle|p|alegre
vulcao|escola|assusta|vulcao|p|susto
mentira|sala|choro|vaso|p|serio
irmaos|carro|briga|bola|fil|cansado
celular|sala|aponta|celular|p|duvida
video|quarto|aceno|camera|p|duvida
premio_f|quarto|entrega|carta|p|susto
namorof|porta|conversa|flores|p|susto
dirigir|porta|entrega|chave|p|susto
sairf|quarto|abraco|caixa|p|triste
visita|cozinha|entrega|panela|p|amor
filhojogo|quarto|assusta|pc|p|susto
gemeos|praia|conversa|barco|p|susto
vela|praia|aceno|carta|p|alegre
parto|carro|corre|bebe|p|susto
grana_a|bar|conversa|dinheiro|p|duvida
briga_a|bar|briga|copos|p|raiva
futebol|parque|corre|bola|dirige|alegre
karaoke|bar|entrega|microfone|cantor|susto
cachorro_r|rua|corre|cachorro||susto
taxi|carro|conversa|carro|taxista|alegre
elevador|reparticao|senta|bolo|investe|susto
ninho|sala|so|prato||triste
cinquenta|festa|festa|bolo|fam|alegre
lista|sala|le|carta||duvida
leitura|bar|so|cardapio||duvida
irmaoperdido|sala|so|retrato|p|triste
cuidar|cozinha|abraco|fogo|p|susto
memoria_p|sala|conversa|retrato|p|triste
gravacao|sala|so|fita|fam|choro
sitio|sitio|aponta|galo|sitiante|alegre
sitio2|sitio|festa|manga|fam|susto
corrida|parque|corre|numero|dirige|cansado
coral|palco|canta|nota|maestro|
bagunca|sala|so|caixa||
chave|onibus|so|armario||susto
mentor|estudio|conversa|livro|aprendiz|
pupilo|palco|palmas|trofeu|aprendiz|choro
livro|sala|fone|livro|editora|alegre
livro2|mercado|entrega|livro|leitora|alegre
doacao|escola|choro|escola|diretora|triste
telhado|estudio|abraco|planta|jovens|alegre
acao|hospital|conversa|dinheiro|dentista|duvida
malha|reparticao|entrega|envelope|leao|susto
casapais|porta|so|chave|irm|triste
volta_f|porta|abraco|mala|p|
casaf|clube|festa|flores|p|choro
avos|sala|senta|bebe|p|amor
netocel|sala|aponta|celular|p|duvida
baile|clube|danca|nota|povo|alegre
bengala|hospital|entrega|bengala|medica|raiva
xadrezp|parque|senta|xadrez|campea|serio
capsula60|parque|entrega|lata|politico|
direcao|sala|entrega|chave|fam|triste
vidainteira|palco|palmas|trofeu|equipe|choro
remedio|cozinha|so|remedio|farma|duvida
perdaomaior|sala|fone|fone|ex|susto
garagem|garagem|so|placa||amor
nomerua|rua|palmas|placa|politico|alegre
ultimabanda|sala|fone|agenda||triste
futuropra|sala|entrega|microfone|curioso|duvida
hit1|festa|festa|bolo|fam|alegre
hit2|porta|aceno|carta|fa1|alegre
flop1|cozinha|conversa|prato|fam|triste
flop2|quarto|abraco|livro|par|triste
parecido|porta|entrega|caixa|sosia|susto
entrev_rua|rua|entrega|microfone|reporter|susto
biogr|estudio|entrega|camera|roteiro|duvida
noticia_ruim|sala|le|jornal|fam|raiva
cidade1|porta|entrega|bolo|morador|
cidade2|parque|aponta|estatua|povo|vergonha
escola_v|escola|conversa|onibus|aluno|
hospede|porta|abraco|chave|aluno|alegre
ano90|rua|conversa|jornal|povo|susto
ano94|rua|festa|tv|turma|susto
ano99|festa|conversa|vela|fam|susto
ano02|rua|festa|tv|turma|alegre
ano14|bar|so|tv|turma|susto
ano20|sala|aceno|pc|fam|triste
internet|quarto|so|pc||alegre
grupof|sala|so|celular||cansado
fotosn|quarto|so|pc||choro
robocasa|sala|conversa|robo||duvida
clone|estudio|conversa|holo|empresa|duvida
lua1|ceu|conversa|lua|p|susto
lua2|ceu|aceno|lua||amor
imersao|estudio|so|holo||duvida
bugpessoal|estudio|dorme|cafe|equipe|cansado
academia|parque|so|peso||vergonha
costas|sala|cai|caneta||susto
insonia1|quarto|cama|relogio||cansado
rival1|estudio|entrega|envelope|rival|susto
rival2|festa|entrega|bolo|rival|susto
prof1|sala|le|carta|prof|amor
dono1|fliper|abraco|placa|dono|triste
capsula|sitio|so|lata||alegre
banda1|garagem|toca|violao|turma|alegre
segredo|sala|fone|vaso|mae|susto
amgmuda|mercado|assusta|nota|amg|susto
caderno|quarto|le|livro||amor
campeao|rua|conversa|trofeu|revanche|susto
arvore|rua|abraco|arvore|povo|susto
radio|noite2|so|radio||susto
ficha|fliper|entrega|ficha|dono|vergonha
fuga|quarto|so|mochila|fam|amor
prefeito|reparticao|entrega|bandeira|politico|cansado
reality|estudio|entrega|camera|tvgente|duvida
verif|estudio|entrega|cha|marca|duvida
hater|quarto|cama|celular||raiva
pet_v|sala|so|sofa|p|triste
pet_f|estudio|assusta|contrato|p|susto
caixinha|quarto|so|caixinha||triste
foguete|escola|conversa|foguete|diretora|vergonha
anonovo|praia|festa|fogos|fam|alegre
carnaval|rua|danca|confete|turma|alegre
junina|festa|danca|bandeira|par|alegre
niver|bar|so|bolo|padeiro|triste
diamae|bar|conversa|flores|mae|
diapai|sala|entrega|meia|pai|
pascoa|sitio|corre|ovo|fil|alegre
horario|estudio|assusta|relogio|equipe|susto
falta_luz|noite2|conversa|vela|fam|
aviao|aviao|senta|nuvem|aviaop|susto
mala|quarto|so|mala||susto
receita|cozinha|conversa|panela|avo|
fila_banco|parque|senta|carta|bebado|triste
testemunha|estrada|conversa|carro|vizinha|susto
testem2|porta|entrega|caixa|vizinha|alegre
leilao|palco|aponta|cartucho|leiloeiro|duvida
cassino_n|bar|conversa|dinheiro|cunhado|duvida
tr_teima|estrada|briga|placa|fam|raiva
tr_timid|palco|so|microfone|povo|vergonha
tr_nuvem|onibus|so|onibus||duvida
tr_mao|porta|entrega|martelo|povo|
tr_ambi|estudio|conversa|bolo|equipe|serio
tr_cora|sala|so|tv||choro
tr_piada|palco|so|vela|povo|vergonha
be_piano|sala|toca|piano|afina|amor
be_barco|mar|so||fam|susto
be_cons|sala|conversa|controle|crianca|
be_mansao|sala|so|mapa||duvida
be_carro|estrada|aceno|carro|familia2|alegre
aperto1|cozinha|so|cebola||triste
aperto2|sala|fone|fone||triste
rica1|porta|aceno|dinheiro|primo|duvida
rica2|clube|conversa|copos|emb|cansado
ger2a|estudio|choro|retrato|antigo|
ger2b|estudio|le|carta||amor
ger2c|estudio|conversa|cartucho|equipe|
ditado|sala|aponta|fone|fil|susto
sonho|quarto|cama|porta||duvida
mudanca_a|aero|abraco|mala|p|choro
amigolonge|aero|aceno|mapa|p|alegre
boato|rua|conversa|sorvete|par|susto
segundalua|sala|le|carta|par|amor
parc_proj|garagem|so|martelo|p|duvida
crise_f|quarto|so|porta|p|triste
bully_f|porta|choro|mochila|p|triste
vestib|quarto|cama|carta|p|triste
filho_estilo|cozinha|conversa|pao|p|susto
neto_nome|sala|abraco|bebe|p|choro
prazo|estudio|conversa|barraca|fil|cansado
premio_p|sala|conversa|trofeu|fam|duvida
homenag|escola|aponta|livro|povo|
horta2|sitio|conversa|tomate|gato|alegre
oculos_n|escola|le|desenho|crianca|choro
ultimaficha|bar|so|ficha|crianca|amor
almoco|cozinha|conversa|mesa|p|alegre
festinha|festa|festa|bolo|p|susto
diretoria|escola|conversa|livro|p|vergonha
boletim|quarto|entrega|carta|p|serio
sincero|sala|conversa|controle|p|susto
irmao|bar|conversa|pastel|p|duvida
hospital|hospital|cama|flores|p|triste
ciume|cozinha|briga|pratos|p|triste
noites|quarto|cama|bebe|p|cansado
carro|estrada|so|carro||raiva
pressao|hospital|conversa|coracao|medica|susto
golpe|bar|conversa|dinheiro|golpista|duvida
fama|mercado|aceno|pao|padeiro|vergonha
meia|quarto|so|espelho||triste
bicho|porta|so|cachorro||amor
vojoga|sala|conversa|controle|p|alegre
natal|sala|festa|pinheiro|fam|alegre
banda|garagem|toca|violao|p|alegre
carta12|quarto|le|carta||amor
goteira|quarto|so|balde||cansado
padrinho|sala|abraco|bebe|p|alegre
adol|banheiro|assusta|tinta|p|susto
parar|sitio|conversa|rede|equipe|duvida
heranca|porta|so|caixa||susto
morarla|parque|abraco|mala|p|alegre
neto|sala|conversa|cartucho|p|amor
18|festa|festa|bolo|p|choro
i_nascer|berco|abraco||mae,pai|choro
i_passos|sala|aceno|caixa|mae,pai|
i_primeirapal|sala|aponta||mae,pai|
i_parede|sala|so|giz|mae|alegre
i_medoescuro|quarto|cama|monstro||susto
i_avocolo|sala|le|livro|avo|alegre
i_irmaozinho|sala|so|bebe|mae|raiva
i_vaso|sala|assusta|vaso|gato|susto
i_primeirodia|escola|abraco|mochila|mae,amg|susto
i_foco6|rua|corre|bola|amg|alegre
i_arvore|rua|so|muda|amg|alegre
i_rival|escola|briga|mochila|rival,amg|triste
i_prof|escola|entrega|carta|prof|susto
i_capsula|sitio|so|lata|amg|alegre
i_caderno|quarto|conversa|livro|amg|alegre
i_fuga|rua|anda|mochila||raiva
i_dono|fliper|conversa|ficha|dono,amg|alegre
i_ficha|fliper|so|ficha|dono|duvida
i_campeao|fliper|festa|trofeu|amg,dono|serio
i_amgmuda|rua|abraco|caminhao|amg|choro
i_radio|garagem|so|radio|pai|duvida
i_banda|garagem|toca|violao|amg,rival|alegre
i_foco11|quarto|so|espelho||duvida
i_boletim|sala|entrega|carta|mae,pai|vergonha
i_vendas|rua|aceno|limao|amg|
i_travessura|rua|corre|campainha|alzira,amg|alegre
i_animal|rua|so|gatos|avo|amor
i_doenca|quarto|cama|termometro|avo|cansado
i_feira|escola|aponta|vulcao|prof,amg|
i_peca_i|palco|aceno|dragao|amg,rival|susto
i_tv|sala|senta|tv|mae,pai|alegre
i_tela|sala|conversa|celular|avo|alegre
i_telejogo|sala|senta|tv|pai,amg|alegre
i_micro|quarto|trabalha|pc||alegre
i_locadora|loja|entrega|fita|cliente,amg|duvida
i_lan|fliper|trabalha|pc|amg,rival|alegre
i_mundo|quarto|trabalha|pc|amg|susto
i_foco15|cozinha|conversa|mesa|avo,pai|serio
i_trabalho1|mercado|entrega|carrinho|chefe|
i_fimsemana|praia|corre|onibus|amg,rival|alegre
i_fama_i|escola|aponta||amg,rival|vergonha
i_protesto|escola|aceno|placa|amg,prof|serio
i_cola_i|escola|senta|carta|amg,prof|duvida
i_paiemprego|cozinha|choro|cofre|pai,mae|triste
i_separacao|quarto|cama|raio||triste
i_viagem_i|carro|senta|carro|mae,irm|alegre
i_mar|praia|corre|bola|mae,pai|alegre
i_invencao|garagem|so|vassoura|cachorro|alegre
i_noite_acamp|noite|conversa|vela|amg,alzira|susto
i_heroi|quarto|le|livro||amor
i_esporte|parque|corre|bola|amg,rival|serio
i_natal_i|sala|so|pinheiro|mae|alegre
i_verdade|sala|so|carta|irm|susto
i_vizinhomudo|ceu|so|casa|bruxo|susto
i_bailei|clube|danca|nota|amg,rival|vergonha
i_despedida|sala|entrega|caixinha|avo|
i_ultimoano|escola|abraco|camisa|amg,prof|choro`.split('\n')){const[id,lu,ac,ob,qm,ex]=l.split('|');CNQ[id]={lu,ac,ob,qm:qm?qm.split(','):[],ex:ex||''}}
/* o objeto de quem tem um rosto só para aquele acontecimento */
const npcEv=id=>{const c=CNQ[id],k=c?.qm.find(q=>NPC[q]);return k?NPC[k]:null};
