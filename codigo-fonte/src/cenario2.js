/* ============================================================
   O CENÁRIO DAS PERGUNTAS DO TRABALHO
   Estúdio, escola, revista, causas e cidade. Todo mundo que é citado tem rosto.
   ============================================================ */
for(const l of `w_primo:Seu primo:m:11
w_revista:Da revista:f:34
w_locadora:Dono da locadora:m:51
w_carta:Fã:f:17
w_assist:Da assistência:m:28
w_fa1:Do fã-clube:f:19
w_fa2:Do fã-clube:m:22
w_camelo:Quem vende na esquina:m:43
w_gas:Entregador de gás:m:37
w_helsinque:Fã de Helsinque:f:26
w_voz:A voz da geladeira:m:55
w_cego:Quem joga pelo som:m:24
w_consultor:O consultor:m:39
w_loja:Da loja:f:46
w_estagio:Quem quer estagiar:f:17
w_facul:Da faculdade:f:49
w_investidor:O investidor:m:58
w_c1:Da visita:f:9
w_c2:Da visita:m:8
w_c3:Da visita:f:10
w_fliper:Dono do fliperama:m:66
w_stream:Quem transmite:m:21
w_museu:Do museu:f:52
w_radio:Do programa:m:47
w_carbono:Da Carbono Arcade:m:33
w_vizinho:O vizinho:m:62
w_livro:A autora:f:41
w_filme:O diretor:m:50
w_hospital:Do hospital:f:44
w_fabrica:Da fabricante:m:45
w_menino:Quem não passa do castelo:m:10
w_cliente:O cliente:m:35
w_lan1:Da torcida:m:16
w_lan2:Da torcida:f:18
w_speed:Quem atravessou a parede:m:23
w_noiva:A noiva:f:29
w_emul:Quem guardou tudo:m:38
w_indie1:Da dupla:f:20
w_indie2:Da dupla:m:20
w_time:Do time:f:21
w_mods:Quem trocou tudo:m:27
w_irene:Dona Irene:f:90
w_patente:Da empresa misteriosa:m:54
w_lente:Quem enxerga dragões:m:32
w_heroi:O personagem:m:28
w_her2:A personagem:f:25
w_tempo:O senhor de 2110:m:71
w_leilao:Quem colecionou:m:48
w_parque:Do parque:f:40
w_lembra:Quem lembrou da música:f:79
w_jardineiro:Do jardim:m:57
w_beta1:Quem testou:f:24
w_beta2:Quem testou:m:19
w_imprensa:Da imprensa:f:36
w_festaimp:Do convite:f:33
w_furioso:O leitor furioso:m:44
w_juri:Do Troféu Fliperama:f:60
w_posto:Do posto:m:42
w_avoaluno:O avô:m:73
w_mkt:Do marketing:m:31
w_fcidade:Do cinema:m:52
w_crianca:Quem perguntou:f:7
w_sabio:O senhor da estrada:m:76
w_espiao:O espião:m:36
w_tecla:Quem começou a tocar:f:30
w_avo1:Da liga dos avós:f:74
w_avo2:Da liga dos avós:m:77
w_cr1:Do lado de cá:m:8
w_cr2:Do lado de lá:f:8
w_bombeiro:Do corpo de bombeiros:f:35
w_medico:O médico:m:51
w_marte:Da escola de Marte:f:10
w_neto:Quem escreveu:m:12`.split('\n')){const[k,n,g,a]=l.split(':');NPC[k]={k,n,ge:g,a:+a}}
/* p: a pessoa da pergunta. q: a outra pessoa. pf: quem governa a cidade rival. t: a turma. mor: moradores. equipe: quem trabalha com você */
for(const l of `luz|estudio|assusta|vela|equipe|susto
primo|estudio|toca|controle|w_primo|duvida
revista|estudio|fone|fone|w_revista|susto
locadora|loja|entrega|fita|w_locadora|duvida
ideia|noite2|fone|pc|e1|cansado
mae|estudio|aponta|vassoura|mae|vergonha
rival|estudio|le|jornal|e1|raiva
disco|loja|entrega|pc|w_assist|triste
calor|estudio|trabalha|ventilador|e1|cansado
cansaco|estudio|dorme|cafe|equipe|cansado
fas|parque|aceno|camisa|w_fa1,w_fa2|alegre
pirata|rua|aponta|cartucho|w_camelo|raiva
musica|porta|danca|nota|w_gas|alegre
nome|noite2|carta|jornal|w_helsinque|vergonha
fase3|estudio|toca|controle|equipe|raiva
bugbom|estudio|danca|tv|e1|alegre
dublador|palco|canta|microfone|w_voz|duvida
capa|estudio|conversa|desenho|e1|duvida
vazou|estudio|le|celular|e1|susto
chefao|estudio|toca|tv|e1|vergonha
cego|estudio|carta|carta|w_cego|alegre
traducao|estudio|le|carta|e1|susto
caixinha|estudio|conversa|caixinha|w_consultor|serio
avo|sala|conversa|tv|avo|alegre
natal|loja|conversa|pinheiro|w_loja|duvida
estagio|porta|entrega|carta|w_estagio|duvida
palestra|palco|palmas|microfone|w_facul|vergonha
jam|estudio|trabalha|pc|equipe|cansado
gato|estudio|so||gato|susto
casorio|estudio|abraco|flores|e1,e2|alegre
cafe|estudio|choro|cafeteira|e1|triste
chuva|estudio|trabalha|chuva|e1|susto
investidor|porta|entrega|contrato|w_investidor|duvida
escola|estudio|aceno|mochila|w_c1,w_c2,w_c3|alegre
fliper|fliper|entrega|chave|w_fliper|triste
streamer|estudio|carta|celular|w_stream|alegre
servidor|noite2|fone|pc|e1|susto
museu|estudio|conversa|pc|w_museu|serio
festa|festa|danca|fogo|equipe|alegre
radio|palco|canta|microfone|w_radio|cansado
pelada|parque|corre|bola|w_carbono,e1|serio
vizinho|porta|briga|radio|w_vizinho|vergonha
livro|estudio|conversa|livro|w_livro|vergonha
filme|estudio|conversa|camera|w_filme|duvida
maratona|hospital|toca|controle|w_hospital|alegre
clone|estudio|le|jornal|equipe|raiva
assedio|estudio|conversa|envelope|st|triste
cartaSerie|estudio|carta|carta|fan|alegre
cartaPedido|estudio|carta|carta|fan|alegre
excl|reparticao|entrega|contrato|w_fabrica|duvida
sopro|loja|entrega|cartucho|w_cliente|serio
dica|noite2|fone|fone|w_menino|cansado
senha|estudio|toca|controle|e1|susto
camp90|loja|palmas|trofeu|w_locadora,w_menino|alegre
placamae|estudio|carta|carta|w_fa2|alegre
bonus|reparticao|entrega|livro|editora|duvida
orkut|estudio|le|pc|equipe|vergonha
lan|fliper|palmas|pc|w_lan1,w_lan2|alegre
speed|estudio|toca|controle|w_speed|susto
cosplay|festa|danca|flores|w_noiva|alegre
emul|estudio|entrega|cartucho|w_emul|amor
indie|bar|conversa|pc|w_indie1,w_indie2|serio
meme|estudio|le|celular|e1|duvida
vaquinha|parque|entrega|cofre|w_fa1,w_fa2|susto
copamundo|palco|palmas|trofeu|w_time,e1|alegre
mods|estudio|le|capivara|w_mods|alegre
idade|sala|toca|controle|w_irene|amor
patente|reparticao|briga|contrato|w_patente|raiva
troca|estudio|entrega|copos|e1,e2|duvida
capsula|sitio|le|lata|e1|amor
papagaio|rua|canta|papagaio|w_vizinho|susto
lentecaiu|rua|aponta|dragao|w_lente|susto
vontade|mercado|briga|pao|w_heroi|susto
greve|rua|aceno|placa|w_heroi,w_her2|duvida
tresregras|estudio|conversa|robo|e1|duvida
sonambulo|noite2|dorme|lua|equipe|susto
marciano|estudio|carta|carta|w_marte|alegre
tempoviaj|porta|entrega|relogio|w_tempo|susto
baleia|mar|aponta|baleia|e1|amor
colecao|palco|aponta|cartucho|w_leilao|susto
imposto|parque|conversa|bandeira|w_parque|duvida
satelite|rua|assusta|satelite|e1|susto
lembranca|sala|abraco|som|w_lembra|choro
silencio|estudio|toca|cartucho|equipe|alegre
florpc|estudio|conversa|flores|w_jardineiro|susto
cartuchocheio|estudio|trabalha|cartucho|e1|duvida
cheat|estudio|toca|controle|e1|vergonha
poligono|estudio|aponta|pc|e1|duvida
patch|estudio|conversa|disco|equipe|serio
beta|estudio|le|casa|w_beta1,w_beta2|susto
cachorro|palco|conversa|microfone|w_imprensa,cachorro|vergonha
robojulga|estudio|trabalha|robo|e1|vergonha
enjoo|estudio|choro|balde|w_beta1|vergonha
pensou|estudio|conversa|coracao|w_beta2|vergonha
naoacorda|quarto|cama|controle|w_beta2|duvida
mundovivo|estudio|so|casa|e1|susto
gravid|orbita|danca|pc|e1|susto
atraso|estudio|briga|tinta|e1,e2|raiva
receita|cozinha|entrega|bolo|e1|alegre
proposta|estudio|entrega|desenho|p|duvida
aumento|estudio|conversa|cafe|p|serio
racha|estudio|briga|cachorro|a,q|serio
despede|estudio|entrega|caixa|p|triste
coluna|estudio|entrega|jornal|p|duvida
ensinar|escola|conversa|giz|p|alegre
abrir|garagem|entrega|tinta|p|amor
aposenta|estudio|abraco|planta|p|choro
socio|estudio|entrega|contrato|p|duvida
socorro|noite2|fone|fone|p|susto
crise|estudio|conversa|contrato|p|serio
rv_anuncio|estudio|entrega|jornal|rep|duvida
rv_furo|estudio|le|envelope|cn|susto
rv_leitor|estudio|carta|carta|w_furioso|serio
rv_discorda|estudio|briga|jornal|cn|duvida
rv_festaimp|praia|entrega|prato|w_festaimp|duvida
rv_juri|palco|entrega|trofeu|w_juri|alegre
replica|estudio|briga|carta|p|raiva
es_cola|escola|aponta|carta|p,q|serio
es_trote|escola|aponta|tinta|p,t|serio
es_crush|escola|conversa|coracao|p,q|duvida
es_meme|escola|danca|celular|p|alegre
es_prof|escola|briga|carta|pr,p|serio
es_ideia|escola|briga|caneta|p,q|duvida
es_emprego|escola|entrega|contrato|p|duvida
es_show|palco|toca|panela|p|alegre
es_grana|estrada|conversa|carro|p,w_posto|triste
es_jam|escola|conversa|relogio|p,t|alegre
es_abaixo|escola|entrega|cafe|p|duvida
es_pai|escola|briga|mochila|p,w_avoaluno|serio
es_hack|escola|trabalha|pc|p|susto
es_bicho|escola|conversa|bi|p,bi|susto
es_vota|escola|aponta|placa|p,q|duvida
desiste|porta|choro|mochila|p|triste
ex_ajuda|estudio|carta|carta|p|amor
ex_duvida|sala|fone|contrato|p|duvida
ex_casal|festa|entrega|flores|p,cs|alegre
ex_volta|palco|canta|microfone|p|alegre
ex_reenc|clube|abraco|bolo|tl|amor
og_rumo|parque|conversa|mapa|p|duvida
og_dir|reparticao|conversa|contrato|p|serio
og_visita|parque|aceno|casa|p,w_c2|alegre
og_fama|estudio|conversa|camera|w_mkt|serio
c_talento|parque|conversa|mala|p,pf|triste
c_copia|estudio|le|cartucho|mor|raiva
c_paz|porta|entrega|bolo|pf|duvida
c_sabota|rua|briga|bandeira|pf|raiva
c_agua|parque|aponta|balde|mor|susto
c_greve|rua|aceno|placa|mor|serio
c_incendio|rua|assusta|fogo|w_bombeiro|susto
c_racha|parque|briga|sofa|cp,cq|duvida
c_boato|rua|conversa|celular|mor|vergonha
c_doenca|hospital|cama|panela|cp,w_medico|triste
c_robos|parque|aceno|robo|mor|susto
c_exodo|onibus|abraco|mala|mor|triste
c_trampo|porta|conversa|pc|cp|serio
c_crianca|parque|aponta||w_crianca|amor
c_filme|parque|conversa|camera|w_fcidade|duvida
c_gato|loja|so|livro|gato|susto
c_ruina|fliper|so|ficha|cp|susto
c_sabio|estrada|conversa|violao|w_sabio|serio
c_imposto|reparticao|entrega|cofre|mor|duvida
c_viajante|noite2|le|carta||susto
c_mascote|parque|briga|capivara|cp,cq|duvida
c_espia|bar|conversa|agenda|w_espiao|raiva
c_concerto|parque|toca|piano|w_tecla|amor
c_carta|sala|carta|carta|w_neto|choro
c_colheita|sitio|entrega|tomate|mor|alegre
c_reencontro|parque|abraco|desenho|cp,cq|alegre
c_luz|ceu|so|vela|cp|amor
c_avo|palco|festa|trofeu|w_avo1,w_avo2|alegre
c_neve|parque|festa|neve|mor|alegre
c_cerca|parque|corre|bola|w_cr1,w_cr2|amor`.split('\n')){const[id,lu,ac,ob,qm,ex]=l.split('|');CNQ['w_'+id]={lu,ac,ob,qm:qm?qm.split(','):[],ex:ex||''}}
