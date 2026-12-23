/* ============================================================
   O CENÁRIO DO TRABALHO, DA CADEIA E DE OUTROS PAÍSES
   "trab" é o lugar da sua profissão, e "pais" é a rua onde você mora.
   ============================================================ */
for(const l of `juiza:Quem julga:f:58
policial:Quem anota tudo:m:44
policial2:Da polícia:f:37
defensora:Da defensoria:f:33
advcaro:Do escritório famoso:m:55
guarda:Da guarda:m:41
guarda2:Da guarda:f:36
museu1:Quem abre cofre:f:46
museu2:Quem só olha:m:52
consul:Do consulado:f:49
vizpol:O vizinho novo:m:67
biblio:Da biblioteca:f:34
crianc1:Quem quer aprender:m:9
crianc2:Do prédio:f:8
pipa:Quem escreveu a carta:f:74
alunogr:Quem aprendeu a escrever:m:60
profv:Da turma de teatro:f:29
enferm:Da enfermaria:f:42
rei:Quem manda por aqui:m:57
conhec:Um conhecido de antes:m:40
senhora:Quem mudou de calçada:f:72
caixam:Do caixa:f:31
senhorad:Quem conhece os passos:f:69
vizcam:A vizinha de camiseta:f:45
menina1:A dona do gato:f:7
senhor42:Do 42:m:81
senhorc:Quem espera há sete meses:m:70
noiva2:A noiva:f:28
avonoiva:O avô da noiva:m:82
critica:Da mesa sete:f:51
menmoeda:Quem trouxe moedas:m:8
donocar:Dono do carro:m:53
netacar:A neta:f:30
dormia:Da última carteira:m:14
padeiro2:Quem dormia na última carteira:m:29
pacient:Quem segura a sua mão:f:64
pacgal:Quem trouxe a galinha:m:59
cliente1:Quem você defende:m:39
ofelia:Dona Ofélia:f:83
goleiro:O goleiro:m:27
estag:Da mochila enorme:m:20
estag2:Quem você ensinou:m:28
financ:Do financeiro:f:39
turmaf1:Da turma:f:21
turmaf2:Da turma:m:20
cienc1:Uma menina de sete anos:f:7
vaca1:A dona da vaca:f:48`.split('\n')){const[k,n,g,a]=l.split(':');NPC[k]={k,n,ge:g,a:+a}}
for(const l of `entrev|trab|conversa|curric|ent|duvida
promo|trab|entrega|cracha|chefe|alegre
demit|trab|entrega|caixa|chefe|triste
aposent|trab|entrega|contrato|chefe|amor
pendura|campo|palmas|bola|povo|choro
canudo|escola|palmas|diploma|fam,turmaf1|alegre
rumo|rua|so|mochila||duvida
deleg|delegac|conversa|algema|policial|susto
advog|reparticao|conversa|contrato|defensora,advcaro|serio
julg|tribunal|aponta|martelinho|juiza|susto
solto|muro|abraco|mala|p|choro
cond|reparticao|conversa|contrato|guarda2,consul|serio
fugir|patiop|so|colher||susto
pego|porta|assusta|campainha|policial,policial2|susto
golpe1|garagem|conversa|mapa|museu1,museu2|serio
golpe2|museu|anda|quadro|guarda|susto
golpe3|museu|entrega|quadro||susto
visto|consul|entrega|passaporte|consul|duvida
estmuda|estudio|conversa|mala|equipe|duvida
deport|aero|conversa|passaporte|policial2|triste
tr_cafe|trab|conversa|termica|colega,colega2|duvida
tr_ideiar|trab|aponta|desenho|colega,chefe|raiva
tr_ideia2|trab|palmas|desenho|colega,chefe|alegre
tr_festa|clube|canta|microfone|chefe,financ|alegre
tr_elev|elev|conversa|planta|chefe|vergonha
tr_hora|trab|trabalha|relogio|chefe|cansado
tr_estag|trab|conversa|mochila|estag|alegre
tr_estag2|estudio|abraco|celular|estag2|alegre
tr_greve|rua|aceno|placa|colega,colega2|serio
tr_erro|quarto|cama|relogio||susto
tr_ferias|praia|so|rede||alegre
tr_rival|cozinha|conversa|prato|colega|serio
tr_nome|trab|conversa|cracha|chefe|raiva
tr_dorme|trab|dorme|cafe|chefe,colega|cansado
tr_cliente|trab|briga|contrato|cliente|cansado
tr_premio|trab|palmas|retrato|chefe,colega|alegre
tr_antigo|porao|le|carta||susto
tr_antigo2|parque|aceno|pipa|pipa|alegre
tr_teleg|trab|briga|mesa|chefe|triste
tr_convite|trab|fone|celular|empresa|duvida
tr_janela|rua|so|mochila||triste
tr_reuniao|trab|conversa|desenho|colega,chefe|cansado
tr_chuvac|trab|assusta|balde|colega|susto
tr_familiaj|trab|conversa|mochila|fil|alegre
tr_aposc|trab|abraco|planta|colega2|choro
tr_segredoc|trab|conversa|sorvete|colega,chefe|vergonha
tr_sorvete|loja|entrega|sorvete|colega|alegre
tr_madrug|quarto|le|livro||amor
tr_anunc|sala|so|tv||triste
tr_vizinhog|cozinha|conversa|tabul|crianc1,crianc2|alegre
tr_vizinhog2|sala|so|tv|crianc1|choro
tr_desemp|parque|le|jornal||cansado
tr_apo1|porta|so|mala||duvida
tr_apo2|sala|fone|fone|colega|alegre
fc_grupo|escola|dorme|livro|turmaf1,turmaf2|cansado
fc_prova|noite2|trabalha|termica||cansado
fc_velho|escola|aceno|livro|turmaf1,turmaf2|susto
pr_prog|estudio|trabalha|pc|colega|duvida
pr_prog2|noite2|fone|pc|colega|cansado
pr_dese|atelie|conversa|desenho|cliente|cansado
pr_dese2|atelie|so|desenho||triste
pr_musi|festa|toca|violao|noiva2,avonoiva|duvida
pr_musi2|estrada|toca|onibus|colega,colega2|alegre
pr_jorn|redacao|le|envelope|chefe|susto
pr_jorn2|sitio|conversa|vaca|vaca1|vergonha
pr_ator|palco|assusta|flores|colega|susto
pr_ator2|palco|so|arvore|colega|vergonha
pr_cozi|restau|entrega|prato|critica|susto
pr_cozi2|restau|assusta|sal|chefe|susto
pr_loja|loja|so|manequim||cansado
pr_loja2|loja|entrega|dinheiro|menmoeda|amor
pr_mecn|oficina|conversa|carro|donocar|duvida
pr_mecn2|oficina|trabalha|carroa|netacar|duvida
pr_prof|escola|conversa|desenho|dormia|triste
pr_prof3|padaria|abraco|pao|padeiro2|choro
pr_prof2|escola|aponta|livro|crianc1,crianc2|duvida
pr_bomb|rua|aponta|gato|menina1|duvida
pr_bomb2|quartel|corre|mangueira|colega,senhor42|susto
pr_publ|reparticao|entrega|carimbo|senhorc|triste
pr_publ2|reparticao|conversa|bilhete|senhorc,cliente|cansado
pr_espo|campo|corre|bola|goleiro|serio
pr_espo2|campo|choro|coracao|colega|susto
pr_cien|laborat|toca|tubo|colega|susto
pr_cien2|laborat|conversa|tubo|cienc1,colega|triste
pr_medi|hospital|cama|esteto|pacient|serio
pr_medi2|hospital|entrega|galo|pacgal|alegre
pr_advo|reparticao|conversa|contrato|cliente1|serio
pr_advo2|parque|aponta|arvore|ofelia|alegre
pi_primeira|cela|conversa|lua|cela|triste
pi_visita|visita|conversa|fone|p|choro
pi_poste|cela|aponta|poster|cela|duvida
pi_comida|refeit|entrega|panela|cela|triste
pi_briga|refeit|briga|prato|rei|raiva
pi_livro|cela|le|livro|cela|duvida
pi_jogo|refeit|conversa|tabul|cela,rei|alegre
pi_janela|cela|aponta|flores|cela|amor
pi_cela2|cela|conversa|mapa|cela|amor
pi_radio|cela|canta|radio|cela|alegre
pi_doenca|hospital|conversa|termometro|enferm|cansado
pi_natal|refeit|canta|pinheiro|cela,guarda|choro
pi_oferta|patiop|conversa|caixinha|rei|susto
pi_teatro|refeit|festa|trofeu|profv,cela|alegre
pi_mae|visita|le|carta|p|triste
pi_aluno|cela|entrega|carta|alunogr|choro
fg_cartaz|padaria|aponta|cartazp|caixam|susto
fg_vizinho|porta|entrega|bolo|vizpol|susto
fg_casa|cozinha|abraco|bolo|p|choro
fg_doc|loja|conversa|cartao|biblio|vergonha
ex_porta|reparticao|entrega|contrato|empresa|serio
ex_vizinha|rua|conversa|flores|senhora|triste
ex_volta|escola|conversa|microfone|turmaf1,dormia|serio
ex_amigo|rua|conversa|carro|conhec|serio
ex_carta|sala|carta|carta|cela1|amor
cr_cons|quarto|cama|envelope||susto
cr_poli|rua|conversa|cafe|policial,policial2|susto
fo_janela|pais|aceno|mala|senhorad|duvida
fo_mercado|mercado|conversa|caixa|caixam|duvida
fo_telefone|sala|fone|fone|consul|susto
fo_saudade|pais|so|panela||choro
fo_festa|pais|danca|lanterna|senhorad,vizcam|alegre
fo_prato|restau|entrega|prato|povo|duvida
fo_piada|bar|conversa|copos|povo|duvida
fo_frio|nevasca|conversa|boneco|vizcam|susto
fo_terrem|trab|assusta|cafe|colega|susto
fo_trem|onibus|so|mala|caixam|susto
fo_futebol|bar|festa|tv|povo|alegre
fo_vizinhab|porta|conversa|cafe|vizcam|alegre
fo_natal|sala|so|pinheiro|fam|triste
fo_filho|sala|conversa|livro|fil|vergonha
fo_mae|sala|telona|samambaia|p|amor
fo_doente|aero|fone|mala|p|susto
fo_quarto|sala|carta|caixa|p|amor
fo_par|sala|telona|copos|p|triste
fo_trabalho|trab|conversa|bebe|colega,chefe|vergonha
fo_comoem|trab|conversa|macaco|colega,colega2|cansado
fo_sotaque|pais|conversa|mapa|caixam|alegre
fo_irr|sala|so|envelope||susto
fo_amigos|porta|entrega|chave|vizcam|amor
fo_decide|padaria|conversa|pao|caixam|duvida
fo_luaq|porta|abraco|mala|p|alegre
vo_rua|rua|aceno|casa|dona_chuva|amor
vo_palavra|cozinha|conversa|garrafa|fam|vergonha
vo_visita|praia|aceno|mala|p|alegre`.split('\n')){const[id,lu,ac,ob,qm,ex]=l.split('|');CNQ[id]={lu,ac,ob,qm:qm?qm.split(','):[],ex:ex||''}}
