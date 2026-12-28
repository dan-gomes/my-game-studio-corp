# My Game Studio Corp para Android e Windows

> **Este é o guia técnico.** A apresentação do projeto está em [README.md](README.md).

> **Nomes reais.** O jogo cita empresas, consoles e jogos de verdade, só em texto, para contar a história dos games. É um projeto pessoal e gratuito, sem ligação com as marcas. Por isso, ele não vai para a Play Store nem para nenhuma loja: elas têm regras próprias sobre marcas de terceiros. Para uma versão sem nomes reais, troque os textos em `codigo-fonte/src/mercado_mundial.js` e na lista de sucessos de `codigo-fonte/src/futuro.js`, e monte de novo.

O jogo inteiro está em `app/src/main/assets/index.html`. O resto é o app que abre esse arquivo, guarda o progresso no aparelho e cuida do botão voltar, das bordas da tela e do exportar e importar.

- Identificador: `com.gamesdani.mygamestudiocorp`. **Depois do primeiro envio para a Play Store ele não muda mais.** Se quiser outro, troque agora em `app/build.gradle.kts`, na linha `applicationId`.
- Android 7 ou mais novo (`minSdk 24`), com alvo no Android 16 (`targetSdk 36`), que a Play Store exige desde agosto de 2026.
- Nenhuma permissão, nem internet. Só três endereços abrem fora do jogo: os trailers no YouTube, este código no GitHub e o LinkedIn de quem criou.

## Caminho 1: pelo computador, com o Android Studio

1. Descompacte a pasta e abra no Android Studio em **File > Open**. Espere a sincronização terminar.
2. Ligue o celular no cabo, com a depuração USB ativada, e aperte **Run**. Ele instala uma versão de teste, separada da versão da loja.
3. Para mandar a outras pessoas do teste: **Build > Build App Bundle(s) / APK(s) > Build APK(s)**. O `.apk` fica em `app/build/outputs/apk/debug/`.

## Caminho 2: só pelo celular ou navegador, com o GitHub

1. Crie um repositório no GitHub e envie todos os arquivos desta pasta, inclusive a pasta `.github`. O ramo principal precisa se chamar `main`.
2. Abra a aba **Actions**. O fluxo **Montar o app** roda sozinho a cada envio.
3. No fim, troque o ramo de `main` para `instalador` na página do repositório, abra **My-Game-Studio-Corp.apk** e baixe. Toque no arquivo para instalar.
4. Para atualizar, instale a versão nova por cima da antiga, sem desinstalar. O progresso continua.

## Windows

O programa fica pronto no ramo `instalador-windows`: abra **My-Game-Studio-Corp.exe**, baixe e dê dois cliques. É um arquivo só, sem instalação e sem senha de administrador. Funciona no Windows 10 e no 11, sem internet.

- O programa não tem assinatura digital paga. Na primeira vez, o Windows pode mostrar **O Windows protegeu o computador**: escolha **Mais informações** e **Executar assim mesmo**.
- O progresso fica em `%LOCALAPPDATA%\My Game Studio Corp\jogo`, com uma cópia anterior de cada arquivo. Trocar o `.exe` por uma versão nova não apaga nada.
- O código está em `windows/`. O fluxo **Montar para Windows** monta o programa, abre em um Windows de verdade, joga sozinho e só guarda o arquivo se tudo passar. As fotos do teste ficam no ramo quando a montagem não é do `main`.
- Atalhos: Espaço pausa, 1 e 3 mudam o tempo, Q e E trocam de aba, V vai para a sua vida, C vai para a cidade, M abre o mapa do mundo, L abre as cartas, setas ou WASD andam no mapa, F11 é tela cheia. A lista está no menu do jogo.

## Levar o seu estúdio da página para o app

Vale para o celular e para o Windows.

1. Na página do jogo: botão de menu, **Levar para outro aparelho**, **Copiar o código**.
2. No app: **Trazer um estúdio de outro aparelho**, cole e confirme.

## Idiomas

O jogo é escrito em português e tem uma versão completa em inglês. A pessoa escolhe na tela inicial, em **Opções** ou no menu, e a partida continua. Na primeira vez, vale o idioma do aparelho. Os endereços com `#pt` e `#en` no fim já abrem no idioma certo.

- `codigo-fonte/idiomas/en/*.tsv`: as traduções, um arquivo por parte do jogo, com o original e o inglês separados por uma tabulação
- `codigo-fonte/idiomas/en/_codigo.js`: palavras soltas, trechos de código que mudam em inglês (datas, números, ordem das palavras) e os rótulos fixos da página
- `src/arranque.js`: escolhe o idioma e aplica o pacote antes de o jogo começar

Quando um texto em português muda ou nasce, `montar.py` avisa o que ficou sem tradução. O caminho, dentro de `codigo-fonte/idiomas`:

1. `node mostra.js vida` lista, com um número, o que falta traduzir em `vida.js`
2. Escreva em um arquivo uma linha por texto, no formato `número|English text`, com os mesmos `§0`, `§1` do original
3. `node guarda.js vida arquivo.txt 0` confere e guarda
4. `node limpa.js` tira as traduções que não são mais usadas

A troca não recarrega a página, porque o app de Android recusa: o jogo recomeça no outro idioma com a mesma partida.

Para conferir: `python3 teste/idioma.py` troca de idioma no navegador, `python3 teste/ingles.py 1 600` aperta botões ao acaso em inglês, e `node -r ./teste/ingles.js teste/vida.js` roda qualquer teste de regras em inglês e mostra o português que sobrou.

`node app/teste/celular.mjs fotos` faz a conferência no app de Android, em um emulador ou em um aparelho com depuração USB: abre, troca o idioma tocando na tela, cria uma empresa, fecha, abre de novo e fotografa cada passo. A montagem no GitHub roda esse teste antes de guardar o instalador.

## Mudar o jogo

O código fica em `codigo-fonte/`, separado em partes:

- `src/mercado_mundial.js`: consoles, sucessos e notícias
- `src/futuro.js`: aparelhos, jogos, rivais, técnicas e notícias de 2027 a 2066, todos inventados, e a estante de livros de ficção científica
- `src/eventos.js`: acontecimentos aleatórios de cada época e datas marcadas do futuro
- `src/mundo_dados.js`: as peças do mundo: 27 regiões, 21 lugares raros, vontades, segredos, laços e reações por temperamento. É aqui que se criam regiões e lugares novos
- `src/mundo.js`: o gerador do mapa por palavra (relevo, mar, rios, regiões, cidades, estradas, lugares) e o terreno da cidade do jogador. **Mudar este arquivo muda o mapa de quem já está jogando**: `teste/semente.js` avisa quando isso acontece
- `src/fios_txt.js` a `src/fios_txt5.js`: as cenas, os sinais e os finais do motor de histórias, em texto simples. É aqui que se escrevem cenas novas
- `src/fios.js`: o motor de histórias: gente do mundo, fios com quatro medidas (confiança, tensão, andamento e risco), escolha da próxima cena, consequências que voltam anos depois, o mundo que anda sozinho, viagens e o epílogo
- `src/mundo_ui.js`: o desenho do mapa e as telas Mapa, Histórias, Gente e Livro
- `src/planta.js`: o estúdio visto de cima
- `src/mente.js`: a mente dos bots: necessidades, manias, sonhos, amizades, memória e como cada um decide
- `src/estudios.js`: estúdios de bots, sociedade, negócios do grupo e direção do estúdio
- `src/revista.js`: revistas de análise
- `src/central.js`, `src/central_ui.js`: a central de avisos: o que chega até você, o que a equipe resolve sozinha, a lista do sino e a retrospectiva de janeiro
- `src/rua_txt.js`: os 49 acontecimentos da rua, as 18 fases da cidade, as metas e as surpresas do estúdio e de casa, em texto simples. É aqui que se escrevem novos
- `src/rua.js`, `src/rua_ui.js`: o motor e o desenho do que acontece no mapa da cidade
- `src/estudio_vivo.js`: a equipe andando pelo estúdio, as falas, a comemoração e as surpresas
- `src/correio_txt.js`: as cartas, em texto simples: 25 histórias que voltam ao longo dos anos, as cartas soltas, as pistas do gosto do público e os golpes. É aqui que se escrevem cartas novas
- `src/correio.js`, `src/correio_ui.js`: quem escreve, quando, em que papel e com que letra, a resposta e o que ela muda, a caixa de correio, os selos, os desenhos e o mural
- `src/gosto.js`: o gosto do público, que muda com a época e com o mundo
- `src/salas.js`, `src/andar.js`: as 12 salas do estúdio, a rotina da equipe (férias, gripe, cursos, jornada) e o desenho do andar das salas
- `src/frentes.js`: outras equipes com direção própria, motor da casa, publicadoras, teste com jogadores, defeitos depois do lançamento e encomendas
- `src/estudio5_ui.js`: as telas de tudo isso
- `src/novo15.js`: o que uma partida antiga ganha ao abrir na 5.2
- `src/vida.js`: a sua vida: salário, bens, tempo livre, família, saúde, acontecimentos e herdeiros
- `src/casa.js`, `src/vida_ui.js`: o desenho da sua casa e as telas da vida
- `src/historias.js`: o motor dos acontecimentos da vida: condições, efeitos, continuações, ritmo, habilidades, saúde e redes
- `src/hist_a.js`, `src/hist_b.js`, `src/hist_c.js`: os acontecimentos de gente grande, em texto simples. É aqui que se escrevem histórias novas
- `src/hist_i.js`, `src/infancia.js`, `src/infancia_ui.js`: a infância jogável, com regras, textos e cenários
- `src/titulos.js`: títulos de vida e conquistas
- `src/cenario.js`, `src/cenario2.js`: quem aparece, onde e com que objeto em cada pergunta da vida e do trabalho, e o rosto fixo de cada nome
- `src/cenario_ui.js`: o desenho animado dessas cenas: lugares, objetos, poses e a reação depois da escolha
- `src/rumo.js`: a vida sem estúdio: 15 profissões, vagas, entrevistas, promoção, demissão, faculdade, aposentadoria, e abrir, comprar ou vender o estúdio em qualquer idade
- `src/crime.js`: o que sai da linha, polícia, julgamento, cadeia, fuga e vida depois
- `src/paises.js`: os 12 países, vistos, língua, saudade e o que muda para o estúdio
- `src/hist_d.js`, `src/hist_e.js`, `src/hist_f.js`: os acontecimentos do trabalho, da cadeia e de quem mora fora
- `src/cenario3.js`, `src/rumo_cena.js`, `src/rumo_ui.js`: as cenas, os lugares e as telas desses caminhos
- `src/amor.js`: preferência, paquera em fases, carinho, paixão e confiança, pedido, casamento, segredos, separação e volta com ex
- `src/hist_g.js`: as histórias de amor, com ritmo próprio
- `src/cenario4.js`, `src/amor_ui.js`: as cenas, os lugares e as telas do amor
- `src/escola.js`: escola de devs, acontecimentos da turma, vida de quem se formou e ONGs
- `src/formatura.js`, `src/formatura_ui.js`: a noite da formatura, o álbum e os desenhos das cenas
- `src/cidade.js`: a Cidade dos Jogos: moradores, construções, poderes, narrador, cidades rivais, disputas e assembleias
- `src/vila.js`: o desenho da cidade e o toque no mapa
- `src/grupo_ui.js`, `src/cidade_ui.js`: telas do grupo e da cidade
- `src/acervo.js`: gêneros, temas, misturas, combinações especiais, estilos e receitas. É aqui que se criam combinações novas
- `src/novidades.js`: preço, fases, nomes, entrevistas e competições
- `src/logic.js`: regras gerais, notas, rivais, prêmios e acontecimentos
- `src/inicio.js`: menu inicial, criação da empresa e reinício
- `src/sede.js`: símbolos, cores, temáticas e a sede vista de longe
- `src/cola.js`, `src/cheater.js`: contas e telas do modo cheater
- `src/auto.js`: respostas automáticas do modo cheater
- `src/trapaca.js`: o painel do cheater: dicas, respostas e trapaças de cada área, cada uma com a sua chave
- `src/capas.js`: símbolos dos temas e desenho das capas
- `src/telas.js`, `src/telas2.js`, `src/acoes.js`, `src/head.html`: telas, botões e visual
- `src/cena.js`, `src/tv.js`, `src/som.js`: desenho do estúdio, TV e som
- `teste/todos.js`: roda os testes de regras e resume. É o que `npm test` chama, e também o fluxo **Testar as regras**
- `teste/sim3.js`, `teste/grupo.js`, `teste/cidade.js`: robôs que jogam partidas inteiras para medir o equilíbrio
- `teste/textos.js`: joga 70 anos e procura textos quebrados
- `teste/rumo.js`, `teste/tarde.js`, `teste/rumo.py`: vidas inteiras por outros caminhos, estúdio aberto tarde e as telas novas
- `teste/amor.js`, `teste/amor.py`: vidas amorosas inteiras, no motor e na tela
- `teste/avisos.js`, `teste/ritmo_cid.js`: contam quantas vezes por ano o jogo interrompe quem joga e em que ano cada fase da cidade chega
- `teste/fios.js`: joga vidas inteiras em mundos diferentes e confere cada frase, cada fio e cada final
- `teste/semente.js`: a mesma palavra precisa criar sempre o mesmo mundo, também entre versões
- `teste/mapa.py`, `teste/terreno.py`: abrem o mapa, viajam, respondem às histórias e fotografam as cidades em terrenos diferentes
- `teste/rua.py`: toca no que acontece na rua, nas surpresas e no sino
- `teste/macaco.py`: aperta tudo ao acaso, procurando erro e texto quebrado
- `teste/cenasE.py`, `teste/cenasW.py`, `teste/casa.py`, `teste/expr.py`, `teste/idades.py`: fotografam cenas, casa, expressões e idades

Para montar, com Python e Node: `python3 src/montar.py` dentro de `codigo-fonte`. A página sai em `web/index.html`, e a versão dos apps vai sozinha para `app/src/main/assets/index.html`. As duas são um pouco diferentes: não copie uma por cima da outra. Depois, aumente o `versionCode` em `app/build.gradle.kts` e a `Version` em `windows/MyGameStudioCorp.csproj`.

## Página pública

O fluxo **Colocar o jogo no ar** monta a página com `src/site.py` e a envia para o GitHub Pages. Ele só age com o repositório público e com **Settings > Pages > Source** em **GitHub Actions**. As imagens da apresentação ficam em `vitrine/`.

## Fontes de letra

Pixelify Sans, Instrument Sans e Silkscreen, com licença livre (OFL). As letras das cartas são Indie Flower, Caveat, Kalam e Cedarville Cursive (OFL), e Schoolbell e Special Elite (Apache 2.0). Os textos das licenças estão em `app/src/main/assets/licencas/`.
