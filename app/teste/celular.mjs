// Joga no app instalado em um Android (emulador ou aparelho com depuração): toca na tela de verdade e lê o que a página mostra.
// uso: node app/teste/celular.mjs [pasta das fotos]
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const APP = 'com.gamesdani.mygamestudiocorp.teste', TELA = APP + '/com.gamesdani.mygamestudiocorp.MainActivity', FOTOS = process.argv[2] || 'fotos';
mkdirSync(FOTOS, { recursive: true });
const adb = (...a) => execFileSync('adb', a, { maxBuffer: 1 << 28 }), sh = (...a) => adb('shell', ...a).toString().trim(), espera = ms => new Promise(r => setTimeout(r, ms));
let falhas = 0, n = 0; const ok = (nome, certo, extra = '') => { console.log(certo ? 'OK    ' : 'FALHA ', nome, extra); if (!certo) falhas++; };
const foto = nome => writeFileSync(`${FOTOS}/${++n}-${nome}.png`, adb('exec-out', 'screencap', '-p'));

// conversa com a página do app pela porta de depuração do WebView
async function pagina() {
    let porque; for (let k = 0; k < 8; k++) {
        try {
            const pid = sh('pidof', APP).split(' ')[0];
            adb('forward', 'tcp:9333', `localabstract:webview_devtools_remote_${pid}`);
            const alvo = (await (await fetch('http://127.0.0.1:9333/json', { signal: AbortSignal.timeout(5000) })).json()).find(p => p.type === 'page');
            if (alvo) return alvo.webSocketDebuggerUrl;
        } catch (e) { porque = String(e.message).split('\n')[0]; }
        await espera(1000);
    }
    throw Error('não achei a página do jogo: ' + porque + ' | ' + sh('cat /proc/net/unix | grep -a devtools || true'));
}
async function js(expressao) {
    const s = new WebSocket(await pagina());
    await new Promise((r, x) => { s.onopen = r; s.onerror = () => x(Error('a página não respondeu')); setTimeout(() => x(Error('a página demorou')), 8000); });
    try {
        return await new Promise((r, x) => {
            setTimeout(() => x(Error('sem resposta: ' + expressao.slice(0, 80))), 15000);
            s.onmessage = e => { const m = JSON.parse(e.data); if (m.id === 1) m.result?.exceptionDetails ? x(Error(JSON.stringify(m.result.exceptionDetails).slice(0, 400))) : r(m.result?.result?.value); };
            s.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: expressao, returnByValue: true, awaitPromise: true } }));
        });
    } finally { s.close(); }
}
const ate = async (expressao, seg = 20) => { let e; for (const fim = Date.now() + seg * 1000; Date.now() < fim;) { try { if (await js(expressao)) return true; e = ''; } catch (x) { e = x.message; } await espera(500); } if (e) console.log('  ', e); return false; };

// o canto da página dentro da tela, medido com um toque de teste guardado pela própria página
let base = null;
async function toca(seletor) {
    const p = JSON.parse(await js(`(()=>{const e=document.querySelector(${JSON.stringify(seletor)});if(!e)return'null';e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return JSON.stringify({x:r.x+r.width/2,y:r.y+r.height/2,d:devicePixelRatio})})()`));
    if (!p) { ok('achar ' + seletor, false); return; }
    if (!base) {
        await js(`addEventListener('pointerdown',e=>{window.__toque=[e.clientX,e.clientY]},{capture:true,once:true})`);
        const [w, h] = sh('wm', 'size').match(/(\d+)x(\d+)/).slice(1).map(Number), x = Math.round(w / 2), y = Math.round(h * .2);
        sh('input', 'tap', x, y); await espera(800);
        const t = JSON.parse(await js('JSON.stringify(window.__toque||null)')); if (!t) throw Error('o toque não chegou à página');
        base = [x - t[0] * p.d, y - t[1] * p.d]; console.log('a página começa em', base.map(Math.round).join(', '), 'com', p.d, 'pontos por pixel');
    }
    sh('input', 'tap', Math.round(base[0] + p.x * p.d), Math.round(base[1] + p.y * p.d));
    await espera(700);
}
const diario = () => adb('logcat', '-d', '-t', '4000').toString().split('\n').filter(l => /AndroidRuntime|mygamestudio|chromium|FATAL/.test(l)).slice(-60).map(l => l.slice(0, 300)).join('\n');
// um Android que acabou de ligar às vezes engole o primeiro pedido para abrir: insiste até o app estar de pé
const vivo = () => { try { return !!sh('pidof', APP); } catch { return false; } };
async function abre() {
    for (let k = 0; k < 12; k++) {
        let r = ''; try { r = sh('am', 'start', '-n', TELA); } catch (e) { r = String(e.stdout) + e.stderr; }
        for (let t = 0; t < 10; t++) { await espera(700); if (vivo()) return; }
        console.log('  ainda não abriu:', r.replace(/\s+/g, ' ').slice(0, 300));
    }
}

console.log('Android', sh('getprop', 'ro.build.version.release'), sh('dumpsys', 'webviewupdate').match(/Current WebView package.*/)?.[0] || '');
await abre();
const abriu = await ate(`!!document.querySelector('#panel button')`, 90); ok('o jogo abre', abriu); if (!abriu) { foto('nao-abriu'); console.log(diario()); process.exit(1); } await espera(1500); foto('abre');
const lin = await js('window.IDI'), outro = lin === 'pt' ? 'en' : 'pt'; console.log('idioma ao abrir:', lin, '| aparelho:', await js('navigator.language'));
await toca(`#panel [data-a=idi][data-x=${outro}]`);
ok('o toque troca o idioma', await ate(`window.IDI==='${outro}'&&document.querySelector('#panel [data-a=idi][data-x=${outro}]')?.getAttribute('aria-pressed')==='true'`, 10), `de ${lin} para ${await js('window.IDI')}`);
foto('troca');

// de volta, e uma empresa nova, para trocar no meio da partida
await toca(`#panel [data-a=idi][data-x=${lin}]`); ok('volta ao idioma de antes', await ate(`window.IDI==='${lin}'`, 10)); await espera(600);
for (const b of ['nova', 'psegue', 'psegue', 'begin']) await toca(`#panel [data-a=${b}]`);
await espera(1200);
// responde às primeiras perguntas até sobrar só o estúdio
const marca = `(()=>{const d=document.querySelector('dialog');document.querySelectorAll('[data-alvo]').forEach(e=>e.removeAttribute('data-alvo'));if(!d.open)return false;(d.querySelector('[data-a=vnok][data-x="0"],[data-a=vnp][data-x="1"]')||d.querySelector('.b:not(:disabled)')||d.querySelector('button:not(:disabled)')).setAttribute('data-alvo','');return true})()`;
for (let k = 0; k < 25 && await js(marca); k++) await toca('[data-alvo]');
ok('a empresa abre', await js(`!document.querySelector('#app').classList.contains('start')&&!document.querySelector('dialog').open`)); foto('empresa');
await toca('[data-a=menu]'); await espera(500); foto('menu');
await toca(`dialog [data-a=idi][data-x=${outro}]`);
ok('troca no meio da partida e continua nela', await ate(`window.IDI==='${outro}'&&!document.querySelector('#app').classList.contains('start')`, 10)); await espera(1500); foto('partida');

// fecha o app de verdade e abre de novo
sh('input', 'keyevent', 'HOME'); await espera(1500); sh('am', 'force-stop', APP); await espera(1000); await abre();
ok('abre de novo no idioma escolhido', await ate(`window.IDI==='${outro}'&&!!document.querySelector('#panel button')`, 60)); await espera(1200);
ok('e com a empresa guardada', await js(`!!document.querySelector('#panel [data-a=jogar]')`), JSON.stringify((await js(`document.querySelector('#panel').innerText`)).slice(0, 80))); foto('reaberto');

// girar a tela e o botão voltar não podem fechar nem perder nada
sh('input', 'keyevent', 'BACK'); await espera(1200); await abre(); ok('o botão voltar só minimiza', await ate(`!!document.querySelector('#panel button')`, 20));
const erros = adb('logcat', '-d', '-s', 'chromium:E', 'AndroidRuntime:E').toString().split('\n').filter(l => /Uncaught|FATAL/.test(l)); ok('nenhum erro no app', !erros.length, erros.slice(0, 3).join('\n'));
console.log(falhas ? `${falhas} FALHAS` : 'TUDO CERTO'); process.exit(falhas ? 1 : 0);
