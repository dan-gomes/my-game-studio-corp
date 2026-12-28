// Abre o programa de verdade no Windows, joga por fora (como um jogador) e confere os arquivos salvos.
import { chromium } from 'playwright-core';
import { spawn, execFileSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';
import fs from 'node:fs';
import path from 'node:path';

const EXE = path.resolve(process.argv[2]), RAIZ = path.join(process.env.LOCALAPPDATA, 'My Game Studio Corp'), JOGO = path.join(RAIZ, 'jogo');
const FOTOS = path.resolve('fotos'), NOME = 'My-Game-Studio-Corp', espera = ms => new Promise(r => setTimeout(r, ms));
fs.mkdirSync(FOTOS, { recursive: true });
let falhas = 0;
const ok = (n, v, x = '') => { console.log(v ? 'OK   ' : 'FALHA', n, x); if (!v) falhas++; };
const ps = c => execFileSync('powershell', ['-NoProfile', '-Command', c], { encoding: 'utf8' }).trim();
const tela = n => ps(`Add-Type -AssemblyName System.Windows.Forms,System.Drawing;$b=[System.Windows.Forms.Screen]::PrimaryScreen.Bounds;$i=New-Object System.Drawing.Bitmap $b.Width,$b.Height;$g=[System.Drawing.Graphics]::FromImage($i);$g.CopyFromScreen(0,0,0,0,$i.Size);$i.Save('${path.join(FOTOS, n)}')`);
const abertos = () => +ps(`@(Get-Process '${NOME}' -ErrorAction SilentlyContinue).Count`);
const erros = [];

async function abre(porta = 9222) {
  const t0 = Date.now(), p = spawn(EXE, [], { env: { ...process.env, MGSC_PORTA_TESTE: String(porta) } });
  p.fim = new Promise(r => p.on('exit', c => r(c)));
  let b, ult; for (let i = 0; i < 50 && !b; i++) { await espera(500); try { b = await chromium.connectOverCDP(`http://127.0.0.1:${porta}`); } catch (e) { ult = e; } }
  if (!b) { tela('sem-janela.png'); console.log(String(ult).slice(0, 900)); console.log(ps(`Get-CimInstance Win32_Process -Filter "name='msedgewebview2.exe'" | Select-Object -First 1 -ExpandProperty CommandLine`)); throw Error('não consegui inspecionar a janela'); }
  let g; for (let i = 0; i < 40 && !g; i++) { g = b.contexts()[0].pages().find(x => x.url().startsWith('https://jogo.invalid/')); if (!g) await espera(250); }
  g.setDefaultTimeout(8000); g.on('pageerror', e => erros.push(String(e))); g.on('console', m => m.type() === 'error' && erros.push(m.text()));
  await g.waitForSelector('#panel button'); console.log('abriu em', Date.now() - t0, 'ms'); await espera(600);
  return { p, b, g };
}
async function fecha(j) {
  const t0 = Date.now(); ps(`(Get-Process '${NOME}').CloseMainWindow()`);
  const c = await Promise.race([j.p.fim, espera(9000).then(() => 'demorou')]); await j.b.close().catch(() => { }); await espera(800); return [c, Date.now() - t0];
}
const salvo = n => { try { return JSON.parse(fs.readFileSync(path.join(JOGO, n + '.json'), 'utf8')); } catch { return null; } };

fs.rmSync(RAIZ, { recursive: true, force: true });
console.log('tela', ps(`Add-Type -AssemblyName System.Windows.Forms;[System.Windows.Forms.Screen]::PrimaryScreen.Bounds.Size`));

// 1. primeira vez: cria a empresa, joga um pouco e fecha
let j = await abre(), g = j.g;
await g.reload(); await g.waitForSelector('#panel button'); await espera(500);
console.log('motor', await g.evaluate(() => navigator.userAgent), await g.evaluate(() => innerWidth + 'x' + innerHeight + ' @' + devicePixelRatio));
ok('o jogo foi carregado uma vez só', await g.evaluate(() => !document.querySelector('#logic') && !!window.IDI && document.scripts.length === 4), await g.evaluate(() => `${document.scripts.length} partes, idioma ${window.IDI}, Windows em ${navigator.language}`));
ok('sem partida, mostra o começo', /1986/.test(await g.innerText('#panel')));
ok('nada de internet é carregado', await g.evaluate(() => fetch('https://example.com/').then(() => false, () => true)));
tela('1-inicio.png');
await g.click('#panel .b'); await espera(300); await g.screenshot({ path: path.join(FOTOS, '2-criar.png') });
for (let i = 0; i < 12 && !(await g.evaluate(() => document.querySelector('.hud')?.offsetParent && !document.querySelector('#app').classList.contains('start'))); i++) {
  if (await g.locator('#nm').isVisible().catch(() => false)) await g.fill('#nm', 'Estúdio Janela Ação');
  await g.evaluate(() => { const d = document.querySelector('dialog[open]') || document.querySelector('#panel'), b = [...d.querySelectorAll('.b:not(:disabled)')]; (b.find(x => /Abrir|Fundar|Começar|Continuar|Próximo|Pronto|Open|Found|Start|Begin|Continue|Next|Done/i.test(x.textContent)) || b.at(-1)).click(); }); await espera(250);
}
for (let i = 0; i < 6; i++) { await g.evaluate(() => { const d = document.querySelector('dialog[open]'); (d?.querySelector('[data-a=vnok][data-x="0"],[data-a=vnp][data-x="1"]') || d?.querySelector('.b'))?.click(); }); await espera(160); }
ok('a vida começa na sua casa', await g.isVisible('#ch')); await g.screenshot({ path: path.join(FOTOS, '2b-casa.png') });
await g.keyboard.press('3'); await espera(6000); await g.screenshot({ path: path.join(FOTOS, '3-garagem.png') });
await g.evaluate(() => document.querySelector('dialog[open] .b')?.click());
await g.keyboard.press('F11'); await espera(900); ok('F11 ocupa a tela inteira', await g.evaluate(() => innerWidth * devicePixelRatio >= screen.width * devicePixelRatio - 2 && innerHeight >= screen.height - 2), await g.evaluate(() => `${innerWidth}x${innerHeight} de ${screen.width}x${screen.height}`)); tela('4-tela-cheia.png');
await g.keyboard.press('F11'); await espera(900); ok('F11 volta ao normal', await g.evaluate(() => innerHeight < screen.height - 10));
await g.keyboard.press('Control+='); await espera(300); const zd = await g.evaluate(() => devicePixelRatio); await g.keyboard.press('Control+0'); await espera(300); ok('Ctrl + aumenta e Ctrl 0 volta', zd > await g.evaluate(() => devicePixelRatio), zd);
const antes = await g.evaluate(() => document.querySelector('[data-v=date]').textContent);
let r = await fecha(j); ok('fecha sozinho e sem erro', r[0] === 0, r.join(' em ') + ' ms');
let s = salvo('estudio-garagem-1'); ok('progresso no disco', !!s?.studio, `${s?.studio}, semana ${s?.week}, na tela ${antes}`);

// 2. abre de novo: continua de onde parou, e a segunda janela não duplica
j = await abre(9223); g = j.g; const t = await g.innerText('#panel'); ok('lembra da empresa', t.includes(s.studio) && /Continuar|Continue/.test(t), t.slice(0, 60).replace(/\n/g, ' | '));
const seg = spawn(EXE, []); const cs = await Promise.race([new Promise(q => seg.on('exit', q)), espera(6000).then(() => 'ficou aberta')]); ok('não abre duas vezes', cs === 0 && abertos() === 1, `${cs}, abertos ${abertos()}`);
// 2a. troca de idioma: a tela muda, a partida continua e a escolha vale na próxima vez
const lin = await g.evaluate(() => window.IDI), outro = lin === 'pt' ? 'en' : 'pt', TIT = { pt: /Nova empresa/, en: /New company/ };
await g.click(`#panel [data-a=idi][data-x=${outro}]`); await g.waitForFunction(x => window.IDI === x && document.querySelector('#panel button'), outro); await espera(600);
const t2 = await g.innerText('#panel'); ok('troca de idioma sem perder a partida', t2.includes(s.studio) && TIT[outro].test(t2) && !TIT[lin].test(t2), `de ${lin} para ${outro}`); await g.screenshot({ path: path.join(FOTOS, '5-idioma.png') });
r = await fecha(j); ok('fecha de novo', r[0] === 0); ok('a escolha do idioma fica guardada', salvo('estudio-garagem-opcoes')?.li === outro);

// 2b. minimizar e voltar, visto sem o robô, que deixaria a página sempre "visível"
{
  const p = spawn(EXE, [], { env: { ...process.env, MGSC_PORTA_TESTE: '9230' } }), fim = new Promise(q => p.on('exit', q)); let alvo; for (let i = 0; i < 40 && !alvo; i++) { await espera(400); try { alvo = (await (await fetch('http://127.0.0.1:9230/json/list')).json()).find(t => t.url.startsWith('https://jogo.invalid')); } catch { } }
  const ws = new WebSocket(alvo.webSocketDebuggerUrl); await new Promise(q => ws.onopen = q); let n = 0;
  const ve = e => new Promise(q => { const id = ++n, f = m => { const d = JSON.parse(m.data); if (d.id === id) { ws.removeEventListener('message', f); q(d.result?.result?.value); } }; ws.addEventListener('message', f); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: e } })); });
  await espera(1500); const a = await ve("document.hidden+' '+innerWidth+'x'+innerHeight"), m0 = fs.statSync(path.join(JOGO, 'estudio-garagem-1.json')).mtimeMs; await ve("document.querySelector('.start [data-a=jogar]').click()");
  ps(`Add-Type 'using System;using System.Runtime.InteropServices;public class W{[DllImport("user32.dll")]public static extern bool ShowWindow(IntPtr h,int c);}';[W]::ShowWindow((Get-Process '${NOME}').MainWindowHandle,6)`); await espera(1200);
  ok('minimizado, o jogo pausa', await ve('document.hidden') === true); ok('minimizado, o jogo salva', fs.statSync(path.join(JOGO, 'estudio-garagem-1.json')).mtimeMs > m0);
  spawn(EXE, []); await espera(2500); const b = await ve("document.hidden+' '+innerWidth+'x'+innerHeight"); ok('abrir de novo traz a janela, do mesmo tamanho', a === b && b.startsWith('false'), `${a} e ${b}`); ws.close();
  ps(`(Get-Process '${NOME}').CloseMainWindow()`); ok('fecha limpo', await Promise.race([fim, espera(8000)]) === 0); await espera(800);
}

// 3. arquivo principal estragado: vale a cópia anterior
const arq = path.join(JOGO, 'estudio-garagem-1.json'); ok('existe cópia anterior', fs.existsSync(arq + '.anterior')); fs.writeFileSync(arq, Buffer.alloc(5000));
j = await abre(9224); ok('abre no idioma escolhido', await j.g.evaluate(() => window.IDI) === outro); ok('recupera um arquivo estragado', (await j.g.innerText('#panel')).includes(s.studio)); await fecha(j);

// 4. partida longa: cidade de 2060, com mapa, atalhos e o tempo correndo
fs.writeFileSync(arq, gunzipSync(fs.readFileSync(new URL('cidade-2060.json.gz', import.meta.url))));
j = await abre(9225); g = j.g; await g.click('.start [data-a=jogar]'); await espera(400);
for (let i = 0; i < 6; i++) { await g.evaluate(() => document.querySelector('dialog[open]')?.querySelector('[data-a=vnok][data-x="0"],[data-a=vnp][data-x="1"],[data-a=vprfok],[data-a=ok]')?.click()); await espera(120); }
await g.keyboard.press('c'); await espera(1500); ok('a tecla C abre a cidade', await g.isVisible('#cc')); for (let i = 0; i < 6; i++) { await g.evaluate(() => document.querySelector('dialog[open]')?.querySelector('[data-a=vnok][data-x="0"],[data-a=vnp][data-x="1"],[data-a=vbok],[data-a=vprfok],[data-a=vlut],[data-a=vher],[data-a=fplok],[data-a=fpula],[data-a=ffim],[data-a=ok],[data-a=ev],[data-a=disp],[data-a=vot],[data-a=prok],[data-a=fs],[data-a=x]')?.click()); await espera(150); } await g.keyboard.press('Space'); await espera(400); tela('5-cidade.png');
await g.keyboard.down('ArrowRight'); await espera(500); await g.keyboard.up('ArrowRight'); await g.mouse.move(300, 300); await g.mouse.wheel(0, -500); await espera(700); await g.screenshot({ path: path.join(FOTOS, '6-cidade-perto.png') });
const q = await g.evaluate(() => new Promise(z => { let n = 0; const a = performance.now(), f = () => { n++; performance.now() - a < 3000 ? requestAnimationFrame(f) : z(Math.round(n / 3)) }; requestAnimationFrame(f) })); console.log('quadros por segundo livres na cidade, sem placa de vídeo:', q);
await g.keyboard.press('3'); for (let i = 0; i < 24; i++) { await espera(400); await g.evaluate(() => { let k = 0; while (document.querySelector('dialog[open]') && k++ < 9) document.querySelector('dialog[open]').querySelector('[data-a=vnok][data-x="0"],[data-a=vnp][data-x="1"],[data-a=vbok],[data-a=vprfok],[data-a=vlut],[data-a=vher],[data-a=fplok],[data-a=fpula],[data-a=ffim],[data-a=ok],[data-a=ev],[data-a=disp],[data-a=vot],[data-a=prok],[data-a=fs],[data-a=x]')?.click(); }); }
const w0 = JSON.parse(gunzipSync(fs.readFileSync(new URL('cidade-2060.json.gz', import.meta.url)))).week;
await g.evaluate(() => document.querySelector('[data-a=menu]').click()); await espera(300); await g.screenshot({ path: path.join(FOTOS, '7-menu.png') }); ok('menu tem os atalhos', await g.isVisible('[data-a=teclas]'));
await g.click('[data-a=exp]'); await g.waitForSelector('#cod'); const cod = await g.inputValue('#cod'); ok('gera o código para levar', cod.startsWith('MGZ'), cod.length + ' letras');
await g.click('[data-a=file]'); await espera(1800); tela('8-salvar-arquivo.png'); const saida = path.join(process.env.TEMP, 'estudio-teste.txt'); fs.rmSync(saida, { force: true });
ps(`Add-Type -AssemblyName System.Windows.Forms;[System.Windows.Forms.SendKeys]::SendWait('${saida.replace(/([+^%~(){}\[\]])/g, '{$1}')}{ENTER}')`); await espera(1500); ok('salva o estúdio em um arquivo', fs.existsSync(saida) && fs.readFileSync(saida, 'utf8') === cod);
await g.evaluate(() => { document.querySelector('dialog[open] [data-a=x]').click(); document.querySelector('[data-a=menu]').click(); document.querySelector('[data-a=imp]').click(); }); await espera(300); await g.click('[data-a=filein]'); await espera(1800);
ps(`Add-Type -AssemblyName System.Windows.Forms;[System.Windows.Forms.SendKeys]::SendWait('${saida.replace(/([+^%~(){}\[\]])/g, '{$1}')}{ENTER}')`); await espera(1500); ok('abre o estúdio de um arquivo', (await g.inputValue('#cod')) === cod); await g.click('[data-a=impgo]'); await espera(900); ok('estúdio trazido', !(await g.locator('#cerr').isVisible().catch(() => false)));
r = await fecha(j); s = salvo('estudio-garagem-1'); ok('a cidade continuou e foi salva', s?.week > w0 && !!s.cid, `semana ${w0} para ${s?.week}, fechou em ${r[1]} ms`);
ok('lugar da janela guardado', fs.existsSync(path.join(RAIZ, 'janela.txt')), fs.readFileSync(path.join(RAIZ, 'janela.txt'), 'utf8'));
ok('nenhum processo sobrou', abertos() === 0);
const re = erros.filter(e => !/example\.com|Failed to fetch|ERR_BLOCKED_BY_CSP|favicon/.test(e)); ok('nenhum erro no jogo', !re.length, [...new Set(re)].slice(0, 6).join(' || '));
console.log(falhas ? `${falhas} FALHAS` : 'TUDO CERTO'); process.exit(falhas ? 1 : 0);
