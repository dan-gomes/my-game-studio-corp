**🇧🇷 Português** · [🇺🇸 English](README.en.md)

# My Game Studio Corp

**Um jogo de gestão em português e em inglês, feito dirigindo uma IA do primeiro ao último arquivo.**
Você começa numa garagem em 1986, cria jogos por décadas, funda uma cidade e ainda precisa dar conta da própria vida.

![O jogo rodando: a sede cresce da garagem até a órbita, a equipe trabalha, três mundos diferentes, a cidade e a casa](vitrine/jogo.webp)

### [▶ Jogar agora no navegador](https://dan-gomes.github.io/my-game-studio-corp/#pt)

[Android](https://github.com/dan-gomes/my-game-studio-corp/blob/instalador/My-Game-Studio-Corp.apk) · [Windows](https://github.com/dan-gomes/my-game-studio-corp/blob/instalador-windows/My-Game-Studio-Corp.exe) · [Falar comigo no LinkedIn](https://www.linkedin.com/in/daniel-sg/)

**Idioma do jogo:** [português](https://dan-gomes.github.io/my-game-studio-corp/#pt) ou [inglês](https://dan-gomes.github.io/my-game-studio-corp/#en). Ele começa no idioma do aparelho e dá para trocar na tela inicial ou no menu, sem perder a partida.

![Testes](https://github.com/dan-gomes/my-game-studio-corp/actions/workflows/testes.yml/badge.svg) ![Android](https://github.com/dan-gomes/my-game-studio-corp/actions/workflows/android.yml/badge.svg) ![Windows](https://github.com/dan-gomes/my-game-studio-corp/actions/workflows/windows.yml/badge.svg)

## A pergunta por trás do projeto

Quanto de um produto dá para construir dirigindo uma IA, sem perder o controle da qualidade?

Eu não escrevi as linhas de código. Escrevi os pedidos, as regras e as correções. O histórico mostra isso: os envios estão assinados pelo Claude, da Anthropic. Da versão 1.1 à 5.2 foram cinco dias, de 21 a 25 de dezembro de 2026.

| Eu | Claude |
|---|---|
| A ideia e as referências | O código, os desenhos e os textos |
| As regras e o que vinha primeiro | A análise antes de cada mudança grande |
| Jogar e dizer o que estava ruim | Transformar a reclamação em mudança e em teste |
| Decidir quando parar | Montar as versões de Android e Windows |

## O que aprendi dirigindo a IA

**Peça a análise antes do código.** Nas mudanças grandes, eu pedia primeiro o plano. Corrigir um plano custa uma frase. Corrigir um sistema pronto custa uma versão.

**Transforme reclamação em número.** Eu reclamei que o jogo interrompia demais. Virou um teste que joga anos inteiros e conta as interrupções: hoje são cerca de 37 por ano de jogo, e o teste falha acima de 45.

**Trave o que não pode mudar.** A mesma palavra precisa criar sempre o mesmo mapa, mesmo em versões novas. E 25 partidas salvas em versões antigas precisam abrir na atual.

**Coloque um robô para jogar.** Há robôs que vivem 70 anos de jogo atrás de texto quebrado, que apertam botões ao acaso e um que abre o programa em um Windows de verdade antes de cada entrega.

**Nem tudo dá certo.** Tentei trocar os personagens por um estilo de filme 3D. Duas amostras ficaram ruins e a ideia saiu do projeto. Saber descartar também é direção.

## Como funciona por dentro

```mermaid
flowchart LR
  R["Regras<br/>rodam sem tela"] --> P["Um único index.html"]
  T["Telas<br/>desenhadas em canvas"] --> P
  X["Histórias, cartas e cenas<br/>em texto simples"] --> P
  P --> N["Navegador"]
  P --> A["Android"]
  P --> W["Windows"]
  R --> S["Robôs de teste"]
```

- **82 módulos de JavaScript e nenhuma biblioteca externa.** O jogo inteiro cabe em um arquivo de 3,6 MB, funciona sem internet e não coleta dados.
- **Dois idiomas, um código só.** O original é em português. Os cerca de 16 mil textos em inglês ficam em um pacote de trocas, aplicado quando o jogo abre. Um robô joga centenas de anos em inglês atrás de português que tenha sobrado. Está em [`idiomas`](codigo-fonte/idiomas).
- **Os personagens não usam modelo de linguagem.** Cada pessoa tem seis necessidades, traços, gostos, um sonho, amizades e memória. Ela dá valor a cada opção, sorteia entre as melhores e guarda o motivo. Está em [`mente.js`](codigo-fonte/src/mente.js).
- **As histórias não têm final escrito.** Cada uma é um fio com quatro medidas: confiança, tensão, andamento e risco. O motor escolhe a próxima cena a partir delas. Está em [`fios.js`](codigo-fonte/src/fios.js).
- **O mundo nasce de uma palavra.** Relevo, mar, cidades, estradas, gente e segredos saem dela, com 27 regiões possíveis. Está em [`mundo.js`](codigo-fonte/src/mundo.js).

![Quatro telas no celular: o estúdio, um acontecimento na escola, a carta de uma criança e as histórias abertas no mapa](vitrine/telas.png)

## Rodar e testar

Precisa de Python 3, com `pip install fonttools`, e de Node.

```bash
cd codigo-fonte
python3 src/montar.py    # gera web/index.html
npm test                 # joga centenas de anos e confere as regras
```

São 40 roteiros de teste em [`codigo-fonte/teste`](codigo-fonte/teste). Os que terminam em `.py` abrem o jogo no Chrome e precisam também do Playwright. O guia completo, com o mapa dos arquivos e a montagem de Android e Windows, está em [LEIA-ME.md](LEIA-ME.md).

## Marcas citadas

Empresas, consoles e jogos reais aparecem só em texto, para contar a história dos games de 1972 a 2026. As marcas são dos seus donos. Este é um projeto pessoal e gratuito, sem ligação, patrocínio ou aprovação de nenhuma delas. Notas, prêmios, vendas da semana e tudo a partir de 2027 são inventados. Representa uma das marcas e quer falar sobre isso? [Me avise pelo LinkedIn](https://www.linkedin.com/in/daniel-sg/).

## Uso do código

O código está aqui para leitura e estudo. Ainda não escolhi uma licença, então fale comigo antes de reutilizar. As letras usadas no jogo têm licença própria, OFL ou Apache, em [`codigo-fonte/fontes`](codigo-fonte/fontes).
