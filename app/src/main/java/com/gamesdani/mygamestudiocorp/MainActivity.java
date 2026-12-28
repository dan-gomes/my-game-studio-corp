package com.gamesdani.mygamestudiocorp;

import android.annotation.TargetApi;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.AtomicFile;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.List;

/**
 * Abre o jogo, que fica inteiro em assets/index.html, e faz a ponte com o aparelho:
 * guardar o progresso, exportar e importar o estúdio, botão voltar e bordas da tela.
 */
public class MainActivity extends Activity {

    private static final int EXPORTAR = 1;
    private static final int IMPORTAR = 2;
    private static final int TAMANHO_MAXIMO = 4 * 1024 * 1024;
    private static final List<String> FORA = Arrays.asList("www.youtube.com", "github.com", "www.linkedin.com");

    private FrameLayout raiz;
    private WebView web;
    private String textoParaExportar;

    @Override
    protected void onCreate(Bundle estado) {
        super.onCreate(estado);
        raiz = new FrameLayout(this);
        raiz.setBackgroundColor(Color.rgb(8, 63, 66));
        respeitarBordas();
        setContentView(raiz);
        abrirJogo();
        if (Build.VERSION.SDK_INT >= 33) {
            registrarVoltar();
        }
    }

    private void abrirJogo() {
        // Só na montagem de teste: deixa o robô do teste ler a página pelo cabo.
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) {
            WebView.setWebContentsDebuggingEnabled(true);
        }
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(11, 85, 88));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);

        WebSettings ajustes = web.getSettings();
        ajustes.setJavaScriptEnabled(true);
        ajustes.setDomStorageEnabled(true);
        // Nada fora do próprio app pode ser aberto por aqui.
        ajustes.setAllowFileAccess(false);
        ajustes.setAllowContentAccess(false);
        ajustes.setTextZoom(Math.min(ajustes.getTextZoom(), 120));

        web.addJavascriptInterface(new Ponte(), "Nativo");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest pedido) {
                // Só abrem fora do jogo os trailers no YouTube, o código no GitHub e o perfil de quem criou.
                Uri endereco = pedido.getUrl();
                if ("https".equals(endereco.getScheme()) && FORA.contains(endereco.getHost())) {
                    abrirFora(endereco);
                }
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail detalhe) {
                // O Android fechou a página para liberar memória: abre de novo no último salvamento.
                raiz.removeAllViews();
                v.destroy();
                abrirJogo();
                return true;
            }
        });

        raiz.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        web.loadUrl("file:///android_asset/index.html");
    }

    /** Mantém o jogo fora da barra de status, do recorte da câmera, dos gestos e do teclado. */
    private void respeitarBordas() {
        raiz.setOnApplyWindowInsetsListener((v, bordas) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                Insets b = bordas.getInsets(WindowInsets.Type.systemBars()
                        | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(b.left, b.top, b.right, b.bottom);
                return WindowInsets.CONSUMED;
            }
            v.setPadding(bordas.getSystemWindowInsetLeft(), bordas.getSystemWindowInsetTop(),
                    bordas.getSystemWindowInsetRight(), bordas.getSystemWindowInsetBottom());
            return bordas.consumeSystemWindowInsets();
        });
    }

    /* ---------- botão voltar ---------- */

    @TargetApi(33)
    private void registrarVoltar() {
        getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::voltar);
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        // Usado até o Android 12. Do 13 em diante vale o registrarVoltar().
        voltar();
    }

    /** O jogo decide primeiro: fecha uma janela ou volta para o estúdio. Se não houver nada, minimiza. */
    private void voltar() {
        web.evaluateJavascript("!!(window.voltar && window.voltar())", resposta -> {
            if (!"true".equals(resposta)) {
                moveTaskToBack(true);
            }
        });
    }

    /* ---------- pausar e voltar ao jogo ---------- */

    @Override
    protected void onPause() {
        web.evaluateJavascript("window.pausar && window.pausar()", null);
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        web.evaluateJavascript("window.voltarAoJogo && window.voltarAoJogo()", null);
    }

    @Override
    protected void onDestroy() {
        raiz.removeAllViews();
        web.destroy();
        super.onDestroy();
    }

    /* ---------- arquivos escolhidos pelo jogador ---------- */

    @Override
    protected void onActivityResult(int pedido, int resultado, Intent dados) {
        super.onActivityResult(pedido, resultado, dados);
        if (resultado != RESULT_OK || dados == null || dados.getData() == null) {
            return;
        }
        Uri arquivo = dados.getData();
        try {
            if (pedido == EXPORTAR && textoParaExportar != null) {
                try (OutputStream saida = getContentResolver().openOutputStream(arquivo)) {
                    if (saida == null) throw new IOException("sem acesso");
                    saida.write(textoParaExportar.getBytes(StandardCharsets.UTF_8));
                }
                textoParaExportar = null;
                Toast.makeText(this, R.string.arquivo_salvo, Toast.LENGTH_SHORT).show();
            } else if (pedido == IMPORTAR) {
                String texto;
                try (InputStream entrada = getContentResolver().openInputStream(arquivo)) {
                    if (entrada == null) throw new IOException("sem acesso");
                    texto = lerTudo(entrada);
                }
                web.evaluateJavascript("window.receberArquivo(" + JSONObject.quote(texto) + ")", null);
            }
        } catch (IOException | SecurityException e) {
            Toast.makeText(this, R.string.arquivo_erro, Toast.LENGTH_LONG).show();
        }
    }

    private static String lerTudo(InputStream entrada) throws IOException {
        ByteArrayOutputStream tudo = new ByteArrayOutputStream();
        byte[] parte = new byte[8192];
        int lidos;
        while ((lidos = entrada.read(parte)) != -1) {
            tudo.write(parte, 0, lidos);
            if (tudo.size() > TAMANHO_MAXIMO) throw new IOException("arquivo grande demais");
        }
        return new String(tudo.toByteArray(), StandardCharsets.UTF_8);
    }

    /* ---------- o que o jogo pode pedir ao aparelho ---------- */

    private final class Ponte {

        private AtomicFile arquivo(String nome) {
            File pasta = new File(getFilesDir(), "jogo");
            if (!pasta.exists() && !pasta.mkdirs()) return null;
            return new AtomicFile(new File(pasta, nome.replaceAll("[^a-z0-9-]", "") + ".json"));
        }

        @JavascriptInterface
        public synchronized String ler(String nome) {
            AtomicFile a = arquivo(nome);
            if (a == null) return "";
            try (InputStream entrada = a.openRead()) {
                return lerTudo(entrada);
            } catch (IOException e) {
                return "";
            }
        }

        /** Grava por inteiro ou não grava: uma queda no meio não estraga o progresso anterior. */
        @JavascriptInterface
        public synchronized void gravar(String nome, String texto) {
            AtomicFile a = arquivo(nome);
            if (a == null) return;
            if (texto == null || texto.isEmpty()) {
                a.delete();
                return;
            }
            FileOutputStream saida = null;
            try {
                saida = a.startWrite();
                saida.write(texto.getBytes(StandardCharsets.UTF_8));
                a.finishWrite(saida);
            } catch (IOException e) {
                if (saida != null) a.failWrite(saida);
            }
        }

        @JavascriptInterface
        public void exportar(String nome, String texto) {
            runOnUiThread(() -> {
                textoParaExportar = texto;
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("text/plain");
                i.putExtra(Intent.EXTRA_TITLE, nome);
                abrirEscolha(i, EXPORTAR);
            });
        }

        @JavascriptInterface
        public void importar() {
            runOnUiThread(() -> {
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                abrirEscolha(i, IMPORTAR);
            });
        }

        /** Pinta as bordas da tela com a cor da época em que o jogo está. */
        @JavascriptInterface
        public void cor(String hexadecimal) {
            runOnUiThread(() -> {
                try {
                    raiz.setBackgroundColor(Color.parseColor(hexadecimal));
                } catch (IllegalArgumentException e) {
                    // Cor desconhecida: fica a anterior.
                }
            });
        }
    }

    private void abrirFora(Uri endereco) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, endereco));
        } catch (android.content.ActivityNotFoundException e) {
            Toast.makeText(this, R.string.sem_navegador, Toast.LENGTH_LONG).show();
        }
    }

    private void abrirEscolha(Intent i, int pedido) {
        try {
            startActivityForResult(i, pedido);
        } catch (android.content.ActivityNotFoundException e) {
            Toast.makeText(this, R.string.arquivo_erro, Toast.LENGTH_LONG).show();
        }
    }
}
