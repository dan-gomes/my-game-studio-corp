/* ============================================================
   MERCADO MUNDIAL, 1972 a 2026: consoles, sucessos e notícias
   Nomes e datas reais, só em texto. Este arquivo concentra todos
   eles: para trocar por nomes inventados, basta mexer aqui.
   ============================================================ */
// alcance no jogo, a partir dos milhões de aparelhos vendidos no mundo e do ano de lançamento
const ALC=(u,a)=>Math.round(u**.6*34*Math.exp(.058*(a-1986)));
// c: empresa, a: chegada, z: fim dos jogos novos, u: milhões vendidos na vida real, l: licença, f: o que o público prefere
const RAW={
 c64:{n:'Commodore 64',c:'Commodore',d:'computador',a:1982.6,z:1993.5,p:150,l:0,ab:1,f:['aventura','puzzle','estrategia']},
 msx:{n:'MSX',c:'Gradiente e Sharp, no Brasil',d:'computador',a:1984.9,z:1993,p:130,l:0,ab:1,f:['aventura','acao','puzzle']},
 pc:{n:'PC',c:'',d:'computador',a:1981.6,z:2099,p:0,l:0,ab:1,f:['simulacao','aventura','rpg','estrategia']},
 nes:{n:'NES',c:'Nintendo',d:'console',a:1985.8,z:1995,u:61.9,l:2500,f:['acao','aventura','esporte']},
 ms:{n:'Master System',c:'Sega',d:'console',a:1986.7,z:1997,u:13,l:1500,f:['acao','rpg','esporte']},
 pce:{n:'PC Engine',c:'NEC',d:'console',a:1987.8,z:1994.9,u:10,l:2500,f:['acao','luta']},
 md:{n:'Mega Drive',c:'Sega',d:'console',a:1988.8,z:1997.9,u:30.8,l:6000,f:['acao','esporte','luta']},
 gb:{n:'Game Boy',c:'Nintendo',d:'portátil',a:1989.3,z:2003.2,u:118.7,l:4000,f:['puzzle','rpg','cartas']},
 gg:{n:'Game Gear',c:'Sega',d:'portátil',a:1990.8,z:1997.3,u:14,l:3500,f:['acao','puzzle']},
 snes:{n:'Super Nintendo',c:'Nintendo',d:'console',a:1990.9,z:1999,u:49.1,l:9000,f:['rpg','acao','luta','corrida']},
 sat:{n:'Sega Saturn',c:'Sega',d:'console',a:1994.9,z:2000,u:9.3,l:13000,f:['luta','corrida']},
 ps1:{n:'PlayStation',c:'Sony',d:'console',a:1994.9,z:2006.2,u:102.5,l:16000,f:['rpg','terror','corrida','ritmo']},
 n64:{n:'Nintendo 64',c:'Nintendo',d:'console',a:1996.5,z:2002.3,u:32.9,l:22000,f:['acao','aventura','corrida']},
 dc:{n:'Dreamcast',c:'Sega',d:'console',a:1998.9,z:2001.9,u:9.1,l:18000,f:['luta','ritmo','esporte']},
 ps2:{n:'PlayStation 2',c:'Sony',d:'console',a:2000.2,z:2013,u:160,l:42000,f:['acao','esporte','rpg','ritmo']},
 gba:{n:'Game Boy Advance',c:'Nintendo',d:'portátil',a:2001.2,z:2009,u:81.5,l:18000,f:['rpg','puzzle','cartas']},
 gc:{n:'GameCube',c:'Nintendo',d:'console',a:2001.7,z:2007.2,u:21.7,l:32000,f:['acao','luta','corrida']},
 xbox:{n:'Xbox',c:'Microsoft',d:'console',a:2001.9,z:2007.5,u:24,l:38000,f:['acao','corrida']},
 java:{n:'Celular com Java',c:'',d:'celular',a:2002,z:2011,p:1100,l:3000,mob:1,f:['puzzle','esporte']},
 ds:{n:'Nintendo DS',c:'Nintendo',d:'portátil',a:2004.9,z:2014,u:154,l:40000,f:['puzzle','simulacao','rpg','cartas']},
 psp:{n:'PSP',c:'Sony',d:'portátil',a:2004.95,z:2014.5,u:80,l:42000,f:['acao','esporte','rpg']},
 x360:{n:'Xbox 360',c:'Microsoft',d:'console',a:2005.9,z:2016.3,u:84,l:80000,f:['acao','corrida','rpg']},
 ps3:{n:'PlayStation 3',c:'Sony',d:'console',a:2006.9,z:2017.3,u:87.4,l:95000,f:['acao','terror','aventura']},
 wii:{n:'Wii',c:'Nintendo',d:'console',a:2006.9,z:2013.8,u:101.6,l:60000,f:['esporte','ritmo','simulacao']},
 cel:{n:'Smartphone',c:'Apple e Google',d:'celular',a:2008.6,z:2099,p:5200,l:8000,mob:1,f:['puzzle','simulacao','cartas']},
 n3ds:{n:'Nintendo 3DS',c:'Nintendo',d:'portátil',a:2011.2,z:2020.7,u:75.9,l:65000,f:['rpg','aventura','simulacao']},
 vita:{n:'PS Vita',c:'Sony',d:'portátil',a:2011.95,z:2019.2,u:16,l:45000,f:['rpg','ritmo']},
 wiiu:{n:'Wii U',c:'Nintendo',d:'console',a:2012.9,z:2017.1,u:13.6,l:55000,f:['acao','corrida']},
 ps4:{n:'PlayStation 4',c:'Sony',d:'console',a:2013.9,z:2025.5,u:117.2,l:120000,f:['acao','rpg','aventura','terror']},
 xone:{n:'Xbox One',c:'Microsoft',d:'console',a:2013.9,z:2022,u:58,l:105000,f:['acao','corrida','esporte']},
 vr:{n:'Realidade virtual',c:'Oculus, Sony e HTC',d:'realidade virtual',a:2016.2,z:2099,p:430,l:20000,f:['simulacao','terror','ritmo']},
 sw:{n:'Nintendo Switch',c:'Nintendo',d:'console',a:2017.2,z:2099,u:156.6,l:90000,f:['aventura','rpg','luta','simulacao']},
 ps5:{n:'PlayStation 5',c:'Sony',d:'console',a:2020.9,z:2099,u:95.3,l:185000,f:['acao','rpg','aventura','terror']},
 xs:{n:'Xbox Series X e S',c:'Microsoft',d:'console',a:2020.9,z:2099,u:35,l:150000,f:['acao','corrida','rpg']},
 sw2:{n:'Nintendo Switch 2',c:'Nintendo',d:'console',a:2025.45,z:2099,u:23.7,p:3300,l:160000,f:['corrida','aventura','luta']}};
const PL=RAW;for(const k in PL)if(PL[k].p===undefined)PL[k].p=ALC(PL[k].u,PL[k].a);
// aparelhos inventados das versões antigas do jogo e o equivalente de cada um
const TROCA={curumim:'msx',faisca:'nes',bolsinho:'gb',trovao:'snes',disco:'ps1',caixote:'ps2',tijolao:'java',lumen:'x360',telinha:'cel',lumen2:'ps4',orbita:'vr',lumen3:'ps5',vaivem:'sw'},
 NOMES_ANTIGOS={'Micro Curumim':'MSX','Faísca 8':'NES','Bolsinho':'Game Boy','Trovão 16':'Super Nintendo','Disco Zero':'PlayStation','Caixote':'PlayStation 2','Celular Tijolão':'Celular com Java','Lumen HD':'Xbox 360','Lumen Ultra':'PlayStation 4','Lumen Max':'PlayStation 5','Órbita VR':'Realidade virtual','Vaivém':'Nintendo Switch'};

/* ano-mês | jogo | empresa | gêneros | aparelho | milhões (com * quando o número aparece na linha do tempo) | nota | moda */
const HITS=`1985-09|Super Mario Bros.|Nintendo|acao|nes|58*|9.6
1986-02|The Legend of Zelda|Nintendo|aventura|nes|6.5|9.4
1986-05|Dragon Quest|Enix|rpg|nes|2|9
1986-08|Metroid|Nintendo|acao|nes|2.7|8.8
1986-09|Castlevania|Konami|acao|nes|1.2|8.8
1987-08|Street Fighter|Capcom|luta|pce|1|7.4
1987-10|Punch-Out!!|Nintendo|luta+esporte|nes|3|9
1987-12|Final Fantasy|Square|rpg|nes|2|8.9
1987-12|Mega Man|Capcom|acao|nes|1|8.5
1988-10|Super Mario Bros. 3|Nintendo|acao|nes|17|9.7
1989-02|SimCity|Maxis|simulacao+estrategia|pc|1.5|9.2|moda
1989-06|Tetris|Nintendo|puzzle|gb|35|9.6|moda
1989-10|Prince of Persia|Brøderbund|acao+aventura|pc|2|9.1
1990-10|The Secret of Monkey Island|Lucasfilm Games|aventura+puzzle|pc|0.8|9.2
1990-11|Super Mario World|Nintendo|acao|snes|20|9.6
1991-02|Street Fighter II|Capcom|luta|snes|6.3|9.6|moda
1991-06|Sonic the Hedgehog|Sega|acao|md|40*|9.3
1991-09|Civilization|MicroProse|estrategia|pc|1.5|9.4
1991-11|The Legend of Zelda: A Link to the Past|Nintendo|aventura|snes|4.6|9.6
1992-05|Wolfenstein 3D|id Software|acao|pc|1|9
1992-08|Super Mario Kart|Nintendo|corrida|snes|8.8|9.3|moda
1992-10|Mortal Kombat|Midway|luta|md|6|8.7
1993-09|Myst|Cyan|aventura+puzzle|pc|6|8.9
1993-12|Doom|id Software|acao+terror|pc|3.5|9.6|moda
1993-12|FIFA International Soccer|EA|esporte|md|3|8.8
1994-03|Super Metroid|Nintendo|acao+aventura|snes|1.4|9.6
1994-11|Donkey Kong Country|Nintendo|acao|snes|9.3|9.3
1994-11|Warcraft|Blizzard|estrategia|pc|1|8.6
1994-12|Ridge Racer|Namco|corrida|ps1|2|8.6
1995-03|Chrono Trigger|Square|rpg|snes|2.6|9.6
1995-09|Rayman|Ubisoft|acao|ps1|4|8.7
1996-02|Pokémon Red e Green|Nintendo|rpg|gb|47.4*|9.4|moda
1996-03|Resident Evil|Capcom|terror|ps1|5|9.1|moda
1996-06|Super Mario 64|Nintendo|acao|n64|11.9|9.7
1996-06|Quake|id Software|acao|pc|2.5|9.3
1996-10|Tomb Raider|Eidos|aventura+acao|ps1|7|9.1
1996-12|Diablo|Blizzard|rpg+acao|pc|2.5|9.4
1997-01|Final Fantasy VII|Square|rpg|ps1|14|9.5|moda
1997-08|GoldenEye 007|Nintendo|acao|n64|8|9.6
1997-10|Age of Empires|Microsoft|estrategia|pc|3|8.9|moda
1997-10|Grand Theft Auto|DMA Design|acao|pc|3|8.1
1997-12|Gran Turismo|Sony|corrida+simulacao|ps1|10.9|9.5|moda
1998-03|StarCraft|Blizzard|estrategia|pc|11|9.4|moda
1998-09|Metal Gear Solid|Konami|acao+aventura|ps1|7|9.5
1998-11|The Legend of Zelda: Ocarina of Time|Nintendo|aventura|n64|7.6|9.9
1998-11|Half-Life|Valve|acao|pc|9.3|9.6
1999-02|Silent Hill|Konami|terror|ps1|2|8.9
1999-04|Dance Dance Revolution|Konami|ritmo|ps1|3|8.6|moda
1999-11|Pokémon Gold e Silver|Nintendo|rpg|gb|30.1*|9.3
2000-02|The Sims|Maxis|simulacao|pc|11|9.3|moda
2000-06|Diablo II|Blizzard|rpg+acao|pc|4|9.2
2000-09|Tony Hawk's Pro Skater 2|Activision|esporte|ps1|5|9.7
2000-11|Counter-Strike|Valve|acao|pc|4|9.1|moda
2001-10|Grand Theft Auto III|Rockstar|acao+aventura|ps2|14.5|9.7|moda
2001-11|Halo: Combat Evolved|Microsoft|acao|xbox|5.5|9.6
2001-11|Super Smash Bros. Melee|Nintendo|luta|gc|7.4|9.2
2002-10|Grand Theft Auto: Vice City|Rockstar|acao|ps2|17.5|9.5
2003-10|Call of Duty|Activision|acao|pc|4.5|9.1
2003-11|Need for Speed: Underground|EA|corrida|ps2|15|8.5|moda
2004-08|Winning Eleven 8|Konami|esporte|ps2|6|9.2|moda
2004-10|Grand Theft Auto: San Andreas|Rockstar|acao+aventura|ps2|27.5*|9.6
2004-11|Half-Life 2|Valve|acao|pc|12|9.6
2004-11|Halo 2|Microsoft|acao|xbox|8.5|9.5
2004-11|World of Warcraft|Blizzard|rpg|pc|14|9.4|moda
2005-03|God of War|Sony|acao|ps2|4.6|9.4
2005-04|Nintendogs|Nintendo|simulacao|ds|24|8.4
2005-11|Guitar Hero|RedOctane|ritmo|ps2|2|9.1|moda
2006-05|New Super Mario Bros.|Nintendo|acao|ds|30.8*|8.9
2006-11|Wii Sports|Nintendo|esporte|wii|82.9*|8.5|moda
2006-11|Gears of War|Microsoft|acao|x360|5|9.4
2007-08|BioShock|2K|acao+terror|x360|4|9.6
2007-09|Halo 3|Microsoft|acao|x360|14.5|9.4
2007-10|Portal|Valve|puzzle|pc|4|9.3
2007-11|Call of Duty 4: Modern Warfare|Activision|acao|x360|15.7|9.4|moda
2007-11|Super Mario Galaxy|Nintendo|acao|wii|12.8|9.7
2007-12|Wii Fit|Nintendo|esporte|wii|43.8*|8.2
2008-04|Grand Theft Auto IV|Rockstar|acao|ps3|25|9.6
2008-04|Mario Kart Wii|Nintendo|corrida|wii|37.4*|8.6
2009-06|FarmVille|Zynga|simulacao|pc|10|7.8|moda
2009-10|League of Legends|Riot Games|estrategia|pc|20|9|moda
2009-11|Call of Duty: Modern Warfare 2|Activision|acao|x360|22.7|9.4
2009-12|Angry Birds|Rovio|puzzle|cel|30|8.5|moda
2010-05|Red Dead Redemption|Rockstar|acao+aventura|ps3|23|9.5
2010-11|Call of Duty: Black Ops|Activision|acao|x360|26.2*|8.8
2011-05|Terraria|Re-Logic|aventura|pc|70*|8.6
2011-09|Dark Souls|FromSoftware|rpg|ps3|8|9.2|moda
2011-11|The Elder Scrolls V: Skyrim|Bethesda|rpg|x360|65*|9.6
2011-11|Minecraft|Mojang|aventura+simulacao|pc|425*|9.5|moda
2012-04|Candy Crush Saga|King|puzzle|cel|40|8|moda
2012-09|Borderlands 2|2K|acao+rpg|x360|31*|9
2013-06|The Last of Us|Sony|acao+terror|ps3|17|9.6|moda
2013-09|Grand Theft Auto V|Rockstar|acao+aventura|ps3|235*|9.8
2014-03|Hearthstone|Blizzard|cartas|pc|10|9|moda
2014-05|Mario Kart 8|Nintendo|corrida|wiiu|80.5*|9.2
2015-05|The Witcher 3: Wild Hunt|CD Projekt Red|rpg|ps4|65*|9.6|moda
2015-07|Rocket League|Psyonix|esporte+corrida|ps4|10|8.9
2015-09|Undertale|Toby Fox|rpg|pc|5|9.3
2015-11|Fallout 4|Bethesda|rpg|ps4|35*|8.9
2015-11|Call of Duty: Black Ops III|Activision|acao|ps4|43*|8.5
2016-02|Stardew Valley|ConcernedApe|simulacao|pc|50*|9.2|moda
2016-05|Overwatch|Blizzard|acao|ps4|50*|9.3
2016-07|Pokémon GO|Niantic|aventura|cel|60|8.3|moda
2017-03|The Legend of Zelda: Breath of the Wild|Nintendo|aventura|sw|36*|9.8
2017-03|PUBG: Battlegrounds|Krafton|acao|pc|80*|8.8|moda
2017-09|Fortnite|Epic Games|acao|pc|60|8.9
2017-09|Cuphead|Studio MDHR|acao|xone|6|9
2017-10|Super Mario Odyssey|Nintendo|acao|sw|31.1*|9.7
2017-12|Free Fire|Garena|acao|cel|60|8.2
2018-01|Celeste|Matt Makes Games|acao|sw|1|9.4
2018-01|Monster Hunter: World|Capcom|acao+rpg|ps4|30.8*|9.1
2018-04|God of War|Sony|acao+aventura|ps4|23|9.6
2018-10|Red Dead Redemption 2|Rockstar|acao+aventura|ps4|89*|9.8
2018-12|Super Smash Bros. Ultimate|Nintendo|luta|sw|38.5*|9.3|moda
2019-03|Sekiro: Shadows Die Twice|FromSoftware|acao|ps4|10|9.1
2019-10|Call of Duty: Modern Warfare|Activision|acao|ps4|41*|8.6
2019-11|Pokémon Sword e Shield|Nintendo|rpg|sw|27.4*|8.5
2020-03|Animal Crossing: New Horizons|Nintendo|simulacao|sw|50.6*|9.2|moda
2020-09|Among Us|Innersloth|estrategia|cel|50|8.6|moda
2020-09|Hades|Supergiant Games|acao+rpg|sw|5|9.5
2020-12|Cyberpunk 2077|CD Projekt Red|rpg|pc|40*|8.4
2021-03|It Takes Two|Hazelight|aventura+puzzle|ps5|30*|9.2|moda
2022-02|Elden Ring|FromSoftware|rpg+acao|ps5|30*|9.8|moda
2022-11|Pokémon Scarlet e Violet|Nintendo|rpg|sw|28.7*|7.9
2023-02|Hogwarts Legacy|Warner Bros. Games|aventura+rpg|ps5|40*|8.6
2023-05|The Legend of Zelda: Tears of the Kingdom|Nintendo|aventura|sw|22|9.7
2023-08|Baldur's Gate 3|Larian|rpg+estrategia|pc|15|9.8|moda
2024-01|Palworld|Pocketpair|aventura+simulacao|pc|20|8
2024-02|Helldivers 2|Arrowhead|acao|ps5|12|8.8
2024-02|Balatro|LocalThunk|cartas|pc|5|9.3|moda
2024-08|Black Myth: Wukong|Game Science|acao+rpg|pc|30*|8.8
2024-09|Astro Bot|Sony|acao|ps5|2|9.5
2025-04|Clair Obscur: Expedition 33|Sandfall|rpg|ps5|6|9.5|moda
2025-06|Mario Kart World|Nintendo|corrida|sw2|16.5*|8.8
2025-07|Donkey Kong Bananza|Nintendo|acao|sw2|4|9.3
2025-09|Hollow Knight: Silksong|Team Cherry|acao+aventura|pc|7*|9.2
2026-02|Resident Evil Requiem|Capcom|terror|ps5|7|9.1|moda
2026-05|Forza Horizon 6|Microsoft|corrida|xs|5|9.2
2026-11|The Legend of Zelda: Ocarina of Time, nova versão|Nintendo|aventura|sw2|6|9.6
2026-11|Grand Theft Auto VI|Rockstar|acao+aventura|ps5|60|9.9|moda`.split('\n').map(l=>{const[d,n,c,g,pl,u,s,m]=l.split('|'),[y,mo]=d.split('-').map(Number),[g1,g2]=g.split('+');return{y,m:mo-1,n,c,g:g1,g2:g2||null,pl,u:parseFloat(u),real:u.endsWith('*'),s:+s,moda:m==='moda'}});

/* antes de o jogo começar: aparece só na linha do tempo */
const MUSEU=[[1972,8,'A Magnavox lançou o Odyssey, o primeiro console para jogar em casa.'],[1972,10,'A Atari colocou Pong em um bar na Califórnia. É o primeiro grande sucesso comercial dos games.'],[1977,8,'O Atari 2600 chegou às lojas dos Estados Unidos. Os jogos agora vêm em cartuchos.'],[1978,5,'Space Invaders, da Taito, lotou os fliperamas do Japão.'],[1980,4,'Pac-Man, da Namco, estreou nos fliperamas e virou o primeiro personagem famoso dos games.'],[1981,6,'A Nintendo lançou Donkey Kong. O herói que pula barris vai se chamar Mario.'],[1982,7,'O Commodore 64 chegou às lojas.'],[1983,4,'A Philips lançou o Odyssey no Brasil.'],[1983,6,'A Nintendo lançou o Famicom no Japão.'],[1983,7,'Amazônia, de Renato Degiovani, saiu na revista Micro Sistemas. É um dos primeiros jogos brasileiros.'],[1983,8,'A Polyvox lançou o Atari 2600 no Brasil.'],[1983,11,'O mercado de games dos Estados Unidos entrou em colapso, com jogo demais e qualidade de menos.'],[1984,5,'Alexey Pajitnov criou Tetris, em Moscou.'],[1984,9,'O Brasil aprovou a reserva de mercado de informática. Computador importado fica quase impossível.'],[1985,8,'A Nintendo lançou Super Mario Bros. no Japão.'],[1985,9,'O NES chegou a Nova York, e o mercado americano voltou a respirar.'],[1985,11,'Os primeiros MSX brasileiros, o Expert e o Hotbit, chegaram às lojas.']];

/* ano, mês (0 a 11), notícia, 1 quando merece aviso na tela */
const NEWS=[
 [1986,1,'A Nintendo lançou The Legend of Zelda no Japão. Dá para salvar a partida.'],[1986,4,'Dragon Quest virou febre no Japão.'],[1986,8,'A Sega levou o Master System para os Estados Unidos.',1],
 [1987,7,'Street Fighter estreou nos fliperamas.'],[1987,8,'Nasceu a Tectoy, em São Paulo.'],[1987,9,'A NEC lançou o PC Engine no Japão.',1],[1987,11,'Mega Man e Final Fantasy saíram no Japão com um dia de diferença.'],
 [1988,9,'A Sega lançou o Mega Drive no Japão, com 16 bits.',1],[1988,9,'Super Mario Bros. 3 chegou às lojas japonesas.'],
 [1989,1,'SimCity mostrou que dá para se divertir sem vencer ninguém.'],[1989,3,'A Nintendo lançou o Game Boy no Japão.',1],[1989,8,'A Tectoy lançou o Master System no Brasil.',1],
 [1990,3,'O Neo Geo, da SNK, levou o fliperama para casa. O preço também é de fliperama.'],[1990,9,'A Sega lançou o Game Gear, um portátil com tela colorida.'],[1990,10,'O Super Famicom chegou ao Japão, com Super Mario World.',1],[1990,11,'O Mega Drive chegou ao Brasil pela Tectoy.'],
 [1991,1,'Street Fighter II faz fila nos fliperamas do mundo todo.',1],[1991,5,'A Sega apresentou Sonic, o ouriço que corre.',1],[1991,7,'O Super Nintendo chegou aos Estados Unidos.'],[1991,9,'Phantasy Star saiu em português pela Tectoy.'],
 [1992,4,'Wolfenstein 3D colocou o jogador dentro do corredor.'],[1992,9,'Mortal Kombat estreou nos fliperamas. Os pais não gostaram.'],
 [1993,2,'Gradiente e Estrela criaram a Playtronic para representar a Nintendo no Brasil.',1],[1993,8,'Mortal Kombat chegou aos consoles, e o assunto foi parar no Congresso americano.'],[1993,11,'A id Software distribuiu Doom pela internet. O servidor da universidade caiu de tanto acesso.',1],
 [1994,8,'Os Estados Unidos criaram a ESRB, que dá classificação por idade aos jogos.'],[1994,10,'A Sega lançou o Saturn no Japão.'],[1994,11,'A Sony estreou nos games com o PlayStation, no Japão.',1],
 [1995,4,'A primeira E3 aconteceu em Los Angeles.'],[1995,8,'O PlayStation chegou aos Estados Unidos.'],
 [1996,1,'Pokémon saiu no Japão para o Game Boy.',1],[1996,2,'Resident Evil deu nome a um gênero inteiro de sustos.'],[1996,5,'O Nintendo 64 chegou com Super Mario 64.',1],[1996,9,'Lara Croft estreou em Tomb Raider.'],[1996,10,'O Tamagotchi foi lançado no Japão. Ele morre se você esquecer.'],
 [1997,0,'Final Fantasy VII levou os RPGs japoneses para o mundo.'],[1997,8,'Ultima Online reuniu milhares de pessoas no mesmo mundo.'],[1997,11,'Gran Turismo fez o jogador se importar com pneu.'],
 [1998,2,'StarCraft saiu. Na Coreia do Sul, vai virar esporte.'],[1998,10,'Ocarina of Time e Half-Life saíram no mesmo mês.',1],[1998,10,'A Sega lançou o Dreamcast no Japão.'],
 [1999,5,'Saiu a primeira versão de Counter-Strike, feita por fãs.'],[1999,8,'O Dreamcast chegou aos Estados Unidos em 9/9/99.'],
 [2000,1,'The Sims chegou, e ninguém consegue largar a casinha.'],[2000,2,'A Sony lançou o PlayStation 2 no Japão.',1],[2000,10,'Counter-Strike lota as lan houses.'],
 [2001,0,'A Sega anunciou que vai parar de fabricar consoles.',1],[2001,2,'O Game Boy Advance chegou ao Japão.'],[2001,8,'A Nintendo lançou o GameCube no Japão.'],[2001,9,'Grand Theft Auto III abriu uma cidade inteira.'],[2001,10,'A Microsoft entrou na briga com o Xbox e Halo.',1],
 [2002,0,'Celulares com Java começam a rodar joguinhos.'],[2002,10,'A Microsoft lançou o Xbox Live, para jogar on-line no console.'],
 [2003,8,'A Valve lançou o Steam. Muita gente reclamou.',1],[2003,9,'Saiu o primeiro Call of Duty.'],
 [2004,7,'Winning Eleven 8 é o dono dos sábados no Brasil.'],[2004,10,'World of Warcraft e Half-Life 2 saíram no mesmo mês.'],[2004,10,'O Nintendo DS chegou com duas telas.',1],[2004,11,'A Sony lançou o PSP no Japão.'],
 [2005,10,'O Xbox 360 abriu a geração em alta definição.',1],[2005,10,'Guitar Hero colocou uma guitarra de plástico na sala.'],
 [2006,8,'O Roblox abriu para o público.'],[2006,10,'O Wii e o PlayStation 3 chegaram com dias de diferença.',1],
 [2007,5,'A Apple lançou o iPhone.'],[2007,10,'Call of Duty 4 mudou o jogo de tiro on-line.'],
 [2008,3,'Grand Theft Auto IV bateu recordes de estreia.'],[2008,6,'A Apple abriu a App Store. Qualquer estúdio pode vender para celular.',1],[2008,7,'Braid provou que jogo pequeno também emociona.'],
 [2009,0,'A Ubisoft comprou a Southlogic, estúdio de Porto Alegre.'],[2009,4,'Um programador sueco publicou a primeira versão de Minecraft.'],[2009,5,'FarmVille fez todo mundo plantar morango no computador do trabalho.'],[2009,9,'League of Legends foi lançado de graça.'],[2009,11,'Angry Birds saiu para iPhone.'],
 [2010,3,'A Apple lançou o iPad.'],[2010,10,'A Microsoft lançou o Kinect: o controle é o seu corpo.'],
 [2011,1,'O Nintendo 3DS chegou ao Japão, com 3D sem óculos.',1],[2011,3,'A rede do PlayStation foi invadida e ficou semanas fora do ar.',1],[2011,10,'Skyrim e a versão final de Minecraft saíram com uma semana de diferença.',1],
 [2012,1,'A Double Fine arrecadou milhões no Kickstarter para fazer um jogo.'],[2012,10,'A Nintendo lançou o Wii U.'],
 [2013,8,'Grand Theft Auto V faturou US$ 1 bilhão em três dias.',1],[2013,10,'O PlayStation 4 e o Xbox One chegaram. No Brasil, o PS4 estreou por quase R$ 4 mil.',1],
 [2014,1,'O criador de Flappy Bird tirou o jogo do ar, no auge do sucesso.'],[2014,7,'A Amazon comprou o Twitch.'],[2014,8,'A Microsoft anunciou a compra da Mojang, dona de Minecraft, por US$ 2,5 bilhões.',1],
 [2015,0,'A Nintendo deixou de vender oficialmente no Brasil. Ela culpou os impostos.',1],[2015,8,'Undertale, feito quase por uma pessoa só, conquistou o mundo.'],
 [2016,1,'Stardew Valley, também de uma pessoa só, vende mais que jogo de estúdio grande.'],[2016,2,'Os óculos Oculus Rift chegaram às lojas.'],[2016,6,'Pokémon GO tirou todo mundo de casa.',1],
 [2017,2,'A Nintendo lançou o Switch, com Breath of the Wild.',1],[2017,8,'Fortnite ganhou o modo battle royale.'],[2017,11,'Free Fire saiu para celular. No Brasil, vai virar febre.'],
 [2018,0,'Celeste saiu, com arte de brasileiros, e ganhou prêmios no mundo todo.'],[2018,9,'Red Dead Redemption 2 levou anos e milhares de pessoas para ficar pronto.'],
 [2019,4,'O Oculus Quest saiu: realidade virtual sem fio.'],[2019,10,'O mundial de Free Fire aconteceu no Rio de Janeiro.'],[2019,11,'A Wildlife, de São Paulo, passou de US$ 1 bilhão em valor.',1],
 [2020,2,'Animal Crossing: New Horizons virou ponto de encontro.'],[2020,8,'Among Us explodiu, dois anos depois de lançado.'],[2020,8,'A Nintendo voltou ao Brasil com o Switch.',1],[2020,10,'O PlayStation 5 e o Xbox Series chegaram, e acabaram em minutos.',1],[2020,11,'Cyberpunk 2077 saiu com tantos problemas que foi retirado da loja do PlayStation.'],
 [2022,0,'A Microsoft anunciou a compra da Activision Blizzard.',1],[2022,1,'A Valve lançou o Steam Deck.'],[2022,1,'Elden Ring é o assunto do mundo.'],
 [2023,7,'Baldur\'s Gate 3 mostrou que RPG de turno também vende milhões.'],[2023,9,'A Microsoft concluiu a compra da Activision Blizzard.'],[2023,11,'A E3 acabou de vez.',1],
 [2024,0,'Palworld vendeu milhões em poucos dias.'],[2024,1,'Balatro, um jogo de cartas de uma pessoa só, virou vício mundial.'],[2024,7,'Black Myth: Wukong é o primeiro grande sucesso mundial chinês de PC e console.'],
 [2025,4,'A Rockstar adiou Grand Theft Auto VI para 2026.'],[2025,5,'A Nintendo lançou o Switch 2.',1],[2025,8,'Silksong saiu depois de anos de espera.'],[2025,8,'A EA aceitou ser vendida por US$ 55 bilhões.',1],[2025,10,'A Rockstar adiou Grand Theft Auto VI de novo.'],[2025,11,'Clair Obscur: Expedition 33 foi o jogo do ano no The Game Awards.'],
 [2026,5,'A Valve começou a vender a Steam Machine, por US$ 1.049.'],[2026,6,'A Sony anunciou que vai parar de fabricar jogos em disco em 2028.',1],[2026,7,'A venda da EA, por US$ 55 bilhões, foi concluída.'],[2026,10,'Grand Theft Auto VI faturou US$ 3,79 bilhões no primeiro dia. É a maior estreia da história.',1]];
