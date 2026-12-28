[🇧🇷 Português](README.md) · **🇺🇸 English**

# My Game Studio Corp

**A management game in English and Portuguese, built by directing an AI from the first file to the last.**
You start in a garage in 1986, make games for decades, found a city, and still have a life to look after.

![The game running: the headquarters grows from a garage to orbit, the team at work, three different worlds, the city and the home](vitrine/jogo.webp)

### [▶ Play in the browser](https://dan-gomes.github.io/my-game-studio-corp/#en)

[Android](https://github.com/dan-gomes/my-game-studio-corp/blob/instalador/My-Game-Studio-Corp.apk) · [Windows](https://github.com/dan-gomes/my-game-studio-corp/blob/instalador-windows/My-Game-Studio-Corp.exe) · [Talk to me on LinkedIn](https://www.linkedin.com/in/daniel-sg/)

**Game language:** [English](https://dan-gomes.github.io/my-game-studio-corp/#en) or [Portuguese](https://dan-gomes.github.io/my-game-studio-corp/#pt). It starts in your device’s language, and you can switch on the title screen or in the menu without losing your game.

## The question behind it

How much of a product can you build by directing an AI without losing control of quality?

I did not write the lines of code. I wrote the requests, the rules and the corrections. The history shows it: the commits are signed by Claude, from Anthropic. Going from version 1.1 to 5.2 took five days, December 21 to 25, 2026.

| Me | Claude |
|---|---|
| The idea and the references | The code, the artwork and the writing |
| The rules and what came first | The analysis before each large change |
| Playing it and saying what was wrong | Turning the complaint into a change and a test |
| Deciding when to stop | Building the Android and Windows versions |

## What I learned directing the AI

**Ask for the analysis before the code.** For large changes I asked for the plan first. Fixing a plan costs a sentence. Fixing a finished system costs a release.

**Turn complaints into numbers.** I complained that the game interrupted me too often. That became a test that plays whole years and counts the interruptions: about 37 per game year today, and the test fails above 45.

**Lock down what must not change.** The same word must always create the same map, even in newer versions. And 25 games saved in older versions must open in the current one.

**Put a robot to play.** Some robots live through 70 game years looking for broken text, some press buttons at random, and one opens the program on a real Windows machine before every release.

**Not everything works.** I tried to give the characters a 3D animated film look. Two samples came out badly and the idea was dropped. Knowing what to discard is also direction.

## How it works

- **82 JavaScript modules and no external libraries.** The whole game fits in one 3.6 MB file, works offline and collects no data.
- **Two languages, one codebase.** The original is in Portuguese. About 16 thousand English texts live in a patch pack that is applied when the game opens. A robot plays hundreds of years in English looking for leftover Portuguese. See [`idiomas`](codigo-fonte/idiomas).
- **The characters do not use a language model.** Each person has six needs, traits, tastes, a dream, friendships and memory. They score every option, draw among the best ones and remember why. See [`mente.js`](codigo-fonte/src/mente.js).
- **The stories have no written ending.** Each one is a thread with four measures: trust, tension, progress and risk. The engine picks the next scene from them. See [`fios.js`](codigo-fonte/src/fios.js).
- **The world grows from a word.** Terrain, sea, cities, roads, people and secrets all come from it, with 27 possible regions. See [`mundo.js`](codigo-fonte/src/mundo.js).

![Four phone screens: the studio, an event at the school, a letter from a child and the open stories on the map](vitrine/telas.en.png)

## Run and test

You need Python 3 with `pip install fonttools`, and Node.

```bash
cd codigo-fonte
python3 src/montar.py    # builds web/index.html
npm test                 # plays hundreds of years and checks the rules
```

## Trademarks mentioned

Real companies, consoles and games appear only as text, to tell the history of video games from 1972 to 2026. The trademarks belong to their owners. This is a free personal project with no connection to, sponsorship from or approval by any of them. Scores, awards, weekly sales and everything from 2027 on are fictional. If you represent one of the brands and want to talk about it, [reach me on LinkedIn](https://www.linkedin.com/in/daniel-sg/).

## Using the code

The code is here to be read and studied. I have not chosen a license yet, so please talk to me before reusing it. The fonts have their own licenses, OFL or Apache, in [`codigo-fonte/fontes`](codigo-fonte/fontes).
