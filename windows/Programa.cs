using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Globalization;
using System.IO;
using System.Reflection;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace MyGameStudioCorp
{
    /// <summary>
    /// Abre o jogo, que fica inteiro dentro do programa, e faz a ponte com o computador:
    /// guardar o progresso, exportar e importar o estúdio, tela cheia e cor da janela.
    /// </summary>
    internal static class Programa
    {
        internal const string Nome = "My Game Studio Corp";

        /// <summary>Os avisos do programa seguem o idioma escolhido no jogo ou, antes disso, o do Windows.</summary>
        internal static bool Ingles = !CultureInfo.CurrentUICulture.Name.StartsWith("pt", StringComparison.OrdinalIgnoreCase);
        internal static string T(string portugues, string ingles) => Ingles ? ingles : portugues;

        [STAThread]
        private static void Main()
        {
            // As bibliotecas estão guardadas dentro do próprio .exe.
            AppDomain.CurrentDomain.AssemblyResolve += (s, e) =>
            {
                byte[] dll = Recurso(new AssemblyName(e.Name).Name + ".dll");
                return dll == null ? null : Assembly.Load(dll);
            };
            Iniciar();
        }

        [MethodImpl(MethodImplOptions.NoInlining)]
        private static void Iniciar()
        {
            // Dois jogos abertos ao mesmo tempo gravariam um por cima do outro.
            using (var unico = new Mutex(true, @"Local\MyGameStudioCorp", out bool primeiro))
            {
                if (!primeiro)
                {
                    Nativo.AllowSetForegroundWindow(-1);
                    Nativo.PostMessage((IntPtr)0xffff, Nativo.Mostrar, IntPtr.Zero, IntPtr.Zero);
                    return;
                }
                Application.EnableVisualStyles();
                Application.SetCompatibleTextRenderingDefault(false);
                Application.Run(new Janela());
                GC.KeepAlive(unico);
            }
        }

        internal static byte[] Recurso(string nome)
        {
            using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(nome))
            {
                if (s == null) return null;
                using (var m = new MemoryStream())
                {
                    s.CopyTo(m);
                    return m.ToArray();
                }
            }
        }
    }

    internal static class Nativo
    {
        internal static readonly int Mostrar = RegisterWindowMessage("MyGameStudioCorp.Mostrar");

        [DllImport("user32.dll", CharSet = CharSet.Unicode)] private static extern int RegisterWindowMessage(string nome);
        [DllImport("user32.dll")] internal static extern bool PostMessage(IntPtr janela, int msg, IntPtr w, IntPtr l);
        [DllImport("user32.dll")] internal static extern bool AllowSetForegroundWindow(int processo);
        [DllImport("user32.dll")] internal static extern bool ShowWindow(IntPtr janela, int modo);
        [DllImport("dwmapi.dll")] private static extern int DwmSetWindowAttribute(IntPtr janela, int atributo, ref int valor, int tamanho);

        /// <summary>Pinta a barra de título. Só o Windows 11 tem cor; no 10, ela fica escura.</summary>
        internal static void Pintar(IntPtr janela, Color c)
        {
            try
            {
                int escuro = 1, cor = c.R | c.G << 8 | c.B << 16, branco = 0xffffff;
                DwmSetWindowAttribute(janela, 20, ref escuro, 4);
                DwmSetWindowAttribute(janela, 35, ref cor, 4);
                DwmSetWindowAttribute(janela, 36, ref branco, 4);
            }
            catch (Exception e) when (e is DllNotFoundException || e is EntryPointNotFoundException) { }
        }
    }

    /// <summary>O progresso: um arquivo por assunto, em AppData\Local\My Game Studio Corp\jogo.</summary>
    internal sealed class Cofre
    {
        private readonly string pasta;
        private readonly Dictionary<string, string> dados = new Dictionary<string, string>();
        private static readonly UTF8Encoding Utf8 = new UTF8Encoding(false);

        internal Cofre(string raiz)
        {
            pasta = Path.Combine(raiz, "jogo");
            Directory.CreateDirectory(pasta);
            foreach (string a in Directory.GetFiles(pasta, "*.json"))
            {
                // Se o arquivo se estragou, por falta de luz, por exemplo, vale a cópia anterior.
                string t = Ler(a) ?? Ler(a + ".anterior");
                if (t != null) dados[Path.GetFileNameWithoutExtension(a)] = t;
            }
            VerIdioma();
        }

        /// <summary>O jogo guarda a escolha como "li":"pt" ou "li":"en" nas opções.</summary>
        private void VerIdioma()
        {
            if (!dados.TryGetValue("estudio-garagem-opcoes", out string opcoes)) return;
            Match m = Regex.Match(opcoes, "\"li\":\"(pt|en)\"");
            if (m.Success) Programa.Ingles = m.Groups[1].Value == "en";
        }

        private static string Ler(string arquivo)
        {
            try
            {
                string t = File.ReadAllText(arquivo, Utf8);
                return t.Trim().Length == 0 || t.IndexOf('\0') >= 0 ? null : t;
            }
            catch (IOException) { return null; }
            catch (UnauthorizedAccessException) { return null; }
        }

        /// <summary>Grava por inteiro ou não grava: uma queda no meio não estraga o progresso anterior.</summary>
        internal void Gravar(string nome, string texto)
        {
            nome = Regex.Replace(nome, "[^a-z0-9-]", "");
            if (nome.Length == 0) return;
            string destino = Path.Combine(pasta, nome + ".json"), novo = destino + ".novo";
            if (texto.Length == 0)
            {
                dados.Remove(nome);
                File.Delete(destino);
                File.Delete(destino + ".anterior");
                return;
            }
            dados[nome] = texto;
            VerIdioma();
            byte[] b = Utf8.GetBytes(texto);
            using (var f = new FileStream(novo, FileMode.Create, FileAccess.Write, FileShare.None))
            {
                f.Write(b, 0, b.Length);
                f.Flush(true);
            }
            if (File.Exists(destino)) File.Replace(novo, destino, destino + ".anterior", true);
            else File.Move(novo, destino);
        }

        /// <summary>Tudo o que está guardado, escrito como um objeto de JavaScript.</summary>
        internal string ComoScript()
        {
            var s = new StringBuilder("{");
            foreach (var d in dados) s.Append(s.Length > 1 ? "," : "").Append(Texto(d.Key)).Append(':').Append(Texto(d.Value));
            return s.Append('}').ToString();
        }

        internal static string Texto(string t)
        {
            var s = new StringBuilder(t.Length + 16).Append('"');
            foreach (char c in t)
            {
                if (c == '"' || c == '\\') s.Append('\\').Append(c);
                else if (c < ' ' || c == '<' || c == '\u2028' || c == '\u2029') s.Append("\\u").Append(((int)c).ToString("x4"));
                else s.Append(c);
            }
            return s.Append('"').ToString();
        }
    }

    internal sealed class Janela : Form
    {
        private const string Origem = "https://jogo.invalid/";
        private const int TamanhoMaximo = 4 * 1024 * 1024;
        // O jogo não carrega nada de fora, e esta regra garante isso.
        private const string Regras = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; form-action 'none'; base-uri 'none'";

        private readonly string raiz = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), Programa.Nome);
        private readonly WebView2 web = new WebView2 { Dock = DockStyle.Fill, DefaultBackgroundColor = Color.FromArgb(11, 85, 88) };
        private Cofre cofre;
        private bool pronto, fechando, telaCheia, avisouDisco;
        private FormWindowState estadoAntes;
        private Rectangle lugarAntes;
        private double zoom = 1;

        internal Janela()
        {
            Text = Programa.Nome;
            BackColor = Color.FromArgb(8, 63, 66);
            Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
            AutoScaleMode = AutoScaleMode.None;
            StartPosition = FormStartPosition.Manual;
            LembrarLugar();
            Controls.Add(web);
        }

        protected override void OnHandleCreated(EventArgs e)
        {
            base.OnHandleCreated(e);
            Nativo.Pintar(Handle, BackColor);
        }

        protected override async void OnLoad(EventArgs e)
        {
            base.OnLoad(e);
            try
            {
                Directory.CreateDirectory(raiz);
                cofre = new Cofre(raiz);
                await AbrirJogo();
            }
            catch (WebView2RuntimeNotFoundException)
            {
                if (MessageBox.Show(this, Programa.T("Falta o WebView2, uma peça gratuita da Microsoft que o Windows usa para mostrar o jogo.\n\nQuer abrir a página oficial para baixar? Depois de instalar, abra o jogo de novo.", "WebView2 is missing. It is a free Microsoft component that Windows uses to show the game.\n\nOpen the official download page? After installing it, open the game again."), Programa.Nome, MessageBoxButtons.YesNo, MessageBoxIcon.Information) == DialogResult.Yes)
                    AbrirFora(Programa.T("https://developer.microsoft.com/pt-br/microsoft-edge/webview2/", "https://developer.microsoft.com/en-us/microsoft-edge/webview2/"));
                fechando = true;
                Close();
            }
            catch (Exception erro)
            {
                MessageBox.Show(this, Programa.T("Não consegui abrir o jogo.\n\n", "I couldn’t open the game.\n\n") + erro.Message, Programa.Nome, MessageBoxButtons.OK, MessageBoxIcon.Error);
                fechando = true;
                Close();
            }
        }

        private async Task AbrirJogo()
        {
            CoreWebView2Environment.SetLoaderDllFolderPath(PrepararCarregador());
            var opcoes = new CoreWebView2EnvironmentOptions { Language = Programa.T("pt-BR", "en-US") };
            // Só para o teste automático (windows/teste): deixa um robô deste mesmo computador jogar pela janela.
            string porta = Environment.GetEnvironmentVariable("MGSC_PORTA_TESTE") ?? "";
            if (Regex.IsMatch(porta, "^[0-9]{4,5}$")) opcoes.AdditionalBrowserArguments = "--remote-debugging-port=" + porta;
            var ambiente = await CoreWebView2Environment.CreateAsync(null, Path.Combine(raiz, "WebView2"), opcoes);
            await web.EnsureCoreWebView2Async(ambiente);
            CoreWebView2 n = web.CoreWebView2;
            CoreWebView2Settings a = n.Settings;
            a.AreDevToolsEnabled = false;
            a.AreBrowserAcceleratorKeysEnabled = false;
            a.IsStatusBarEnabled = false;
            a.IsPasswordAutosaveEnabled = false;
            a.IsGeneralAutofillEnabled = false;
            a.IsSwipeNavigationEnabled = false;
            a.IsReputationCheckingRequired = false;

            n.AddWebResourceRequestedFilter("*", CoreWebView2WebResourceContext.All);
            n.WebResourceRequested += (s, e) => e.Response = Responder(ambiente, e.Request.Uri);
            n.NavigationStarting += (s, e) =>
            {
                if (e.Uri.StartsWith(Origem, StringComparison.Ordinal)) return;
                e.Cancel = true;
                AbrirFora(e.Uri);
            };
            n.NewWindowRequested += (s, e) =>
            {
                e.Handled = true;
                AbrirFora(e.Uri);
            };
            n.DownloadStarting += (s, e) => e.Cancel = true;
            n.PermissionRequested += (s, e) => e.State = CoreWebView2PermissionState.Deny;
            // Botão direito só onde se digita, para copiar e colar.
            n.ContextMenuRequested += (s, e) => e.Handled = !e.ContextMenuTarget.IsEditable;
            n.WebMessageReceived += Receber;
            n.ProcessFailed += (s, e) =>
            {
                if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.RenderProcessExited) web.Reload();
                else if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.BrowserProcessExited)
                {
                    fechando = true;
                    MessageBox.Show(this, Programa.T("O jogo parou de responder. O progresso está salvo: é só abrir de novo.", "The game stopped responding. Your progress is saved: just open it again."), Programa.Nome, MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    Close();
                }
            };
            n.NavigationCompleted += (s, e) =>
            {
                pronto = true;
                web.ZoomFactor = zoom;
                web.Focus();
            };
            n.Navigate(Origem);
        }

        private CoreWebView2WebResourceResponse Responder(CoreWebView2Environment ambiente, string endereco)
        {
            if (endereco != Origem) return ambiente.CreateWebResourceResponse(null, 404, "Nada aqui", "");
            string jogo = Encoding.UTF8.GetString(Programa.Recurso("index.html"));
            // O primeiro script só confere a versão do Android. Aqui, a ponte entra no lugar dele.
            int i = jogo.IndexOf("<script>", StringComparison.Ordinal), j = jogo.IndexOf("<script type=\"text/plain\" id=\"logic\">", StringComparison.Ordinal);
            if (i < 0 || i > j) i = j; // sem esse primeiro script, a ponte entra logo antes das regras
            jogo = jogo.Substring(0, i) + "<script>" + Ponte.Replace("/*DADOS*/", cofre.ComoScript()) + "</script>\n" + jogo.Substring(j);
            return ambiente.CreateWebResourceResponse(new MemoryStream(Encoding.UTF8.GetBytes(jogo)), 200, "OK",
                "Content-Type: text/html; charset=utf-8\r\nCache-Control: no-store\r\nContent-Security-Policy: " + Regras);
        }

        /// <summary>O mesmo objeto "Nativo" que o app de Android oferece ao jogo.</summary>
        private const string Ponte = @"(()=>{const d=/*DADOS*/,p=(...a)=>chrome.webview.postMessage(a.join('\n'));
window.Nativo={ler:k=>d[k]||'',gravar(k,v){if(v)d[k]=v;else delete d[k];p('gravar',k,v||'')},exportar(n,t){p('exportar',n,t)},importar(){p('importar')},cor(c){p('cor',c)}};
window.fecharJogo=()=>{try{window.pausar&&window.pausar()}finally{p('fim')}};
addEventListener('keydown',e=>{if(e.key==='F11'||e.altKey&&e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)p('tela')}else if(e.ctrlKey&&['+','=','-','0'].includes(e.key)){e.preventDefault();p('zoom',e.key)}},true)})()";

        private void Receber(object s, CoreWebView2WebMessageReceivedEventArgs e)
        {
            if (!e.Source.StartsWith(Origem, StringComparison.Ordinal)) return;
            string[] m = e.TryGetWebMessageAsString().Split(new[] { '\n' }, 3);
            switch (m[0])
            {
                case "gravar" when m.Length == 3: Gravar(m[1], m[2]); break;
                case "exportar" when m.Length == 3: BeginInvoke((Action)(() => Exportar(m[1], m[2]))); break;
                case "importar": BeginInvoke((Action)Importar); break;
                case "cor" when m.Length == 2: Pintar(m[1]); break;
                case "zoom" when m.Length == 2: Aproximar(m[1]); break;
                case "tela": AlternarTelaCheia(); break;
                case "fim": Encerrar(); break;
            }
        }

        private void Gravar(string nome, string texto)
        {
            try
            {
                cofre.Gravar(nome, texto);
                avisouDisco = false;
            }
            catch (Exception erro) when (erro is IOException || erro is UnauthorizedAccessException)
            {
                if (avisouDisco) return;
                avisouDisco = true;
                BeginInvoke((Action)(() => MessageBox.Show(this, Programa.T("Não consegui salvar o progresso. Veja se há espaço livre no disco.\n\n", "I couldn’t save your progress. Check whether the disk has free space.\n\n") + erro.Message, Programa.Nome, MessageBoxButtons.OK, MessageBoxIcon.Warning)));
            }
        }

        /* ---------- arquivos escolhidos pelo jogador ---------- */

        private static string Documentos => Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments);

        private void Exportar(string nome, string texto)
        {
            using (var d = new SaveFileDialog { FileName = nome, Filter = Programa.T("Código do estúdio (*.txt)|*.txt", "Studio code (*.txt)|*.txt"), Title = Programa.T("Salvar o estúdio em um arquivo", "Save the studio to a file"), InitialDirectory = Documentos })
            {
                if (d.ShowDialog(this) != DialogResult.OK) return;
                try { File.WriteAllText(d.FileName, texto, new UTF8Encoding(false)); }
                catch (Exception erro) when (erro is IOException || erro is UnauthorizedAccessException) { ErroArquivo(erro); }
            }
        }

        private void Importar()
        {
            using (var d = new OpenFileDialog { Filter = Programa.T("Código do estúdio (*.txt)|*.txt|Todos os arquivos|*.*", "Studio code (*.txt)|*.txt|All files|*.*"), Title = Programa.T("Abrir um estúdio salvo", "Open a saved studio"), InitialDirectory = Documentos })
            {
                if (d.ShowDialog(this) != DialogResult.OK) return;
                try
                {
                    if (new FileInfo(d.FileName).Length > TamanhoMaximo) throw new IOException(Programa.T("O arquivo é grande demais para ser um estúdio.", "The file is too large to be a studio."));
                    string t = File.ReadAllText(d.FileName, Encoding.UTF8);
                    _ = web.CoreWebView2.ExecuteScriptAsync("window.receberArquivo(" + Cofre.Texto(t) + ")");
                }
                catch (Exception erro) when (erro is IOException || erro is UnauthorizedAccessException) { ErroArquivo(erro); }
            }
        }

        private void ErroArquivo(Exception erro) => MessageBox.Show(this, Programa.T("Não deu para usar esse arquivo.\n\n", "That file couldn’t be used.\n\n") + erro.Message, Programa.Nome, MessageBoxButtons.OK, MessageBoxIcon.Warning);

        /// <summary>Só abrem no navegador os trailers no YouTube, o código no GitHub e o perfil de quem criou.</summary>
        private static readonly string[] Fora = { "www.youtube.com", "github.com", "www.linkedin.com", "developer.microsoft.com" };

        private static void AbrirFora(string endereco)
        {
            if (!Uri.TryCreate(endereco, UriKind.Absolute, out Uri u) || u.Scheme != "https" || Array.IndexOf(Fora, u.Host) < 0) return;
            try { Process.Start(new ProcessStartInfo(u.AbsoluteUri) { UseShellExecute = true }); }
            catch (System.ComponentModel.Win32Exception) { }
        }

        /* ---------- janela ---------- */

        private void Pintar(string hexadecimal)
        {
            if (!Regex.IsMatch(hexadecimal, "^#[0-9a-fA-F]{6}$")) return;
            BackColor = ColorTranslator.FromHtml(hexadecimal);
            Nativo.Pintar(Handle, BackColor);
        }

        private void Aproximar(string tecla)
        {
            double z = tecla == "0" ? 1 : web.ZoomFactor * (tecla == "-" ? 1 / 1.1 : 1.1);
            web.ZoomFactor = Math.Max(.6, Math.Min(2, z));
        }

        private void AlternarTelaCheia()
        {
            if (!telaCheia)
            {
                estadoAntes = WindowState;
                lugarAntes = WindowState == FormWindowState.Normal ? Bounds : RestoreBounds;
                telaCheia = true;
                WindowState = FormWindowState.Normal;
                FormBorderStyle = FormBorderStyle.None;
                Bounds = Screen.FromRectangle(lugarAntes).Bounds;
            }
            else
            {
                telaCheia = false;
                FormBorderStyle = FormBorderStyle.Sizable;
                Bounds = lugarAntes;
                WindowState = estadoAntes == FormWindowState.Maximized ? FormWindowState.Maximized : FormWindowState.Normal;
                Nativo.Pintar(Handle, BackColor);
            }
        }

        protected override void OnResize(EventArgs e)
        {
            base.OnResize(e);
            // Minimizado, o jogo pausa, salva e para a música.
            bool ver = WindowState != FormWindowState.Minimized;
            if (web.Visible != ver) web.Visible = ver;
        }

        protected override void WndProc(ref Message m)
        {
            if (m.Msg == Nativo.Mostrar)
            {
                // Volta do jeito que estava: maximizada ou no tamanho escolhido.
                if (WindowState == FormWindowState.Minimized) Nativo.ShowWindow(Handle, 9);
                Activate();
            }
            base.WndProc(ref m);
        }

        private string ArquivoLugar => Path.Combine(raiz, "janela.txt");

        private void LembrarLugar()
        {
            Rectangle tela = Screen.PrimaryScreen.WorkingArea;
            float k;
            using (Graphics g = Graphics.FromHwnd(IntPtr.Zero)) k = g.DpiX / 96f;
            MinimumSize = new Size(Math.Min((int)(380 * k), tela.Width), Math.Min((int)(560 * k), tela.Height));
            int w = Math.Min((int)(1280 * k), tela.Width * 9 / 10), h = Math.Min((int)(800 * k), tela.Height * 9 / 10);
            Rectangle r = new Rectangle(tela.X + (tela.Width - w) / 2, tela.Y + (tela.Height - h) / 2, w, h);
            bool cheia = true;
            try
            {
                string[] p = File.ReadAllText(ArquivoLugar).Split(' ');
                var salvo = new Rectangle(int.Parse(p[0]), int.Parse(p[1]), int.Parse(p[2]), int.Parse(p[3]));
                foreach (Screen t in Screen.AllScreens)
                {
                    Rectangle visivel = Rectangle.Intersect(t.WorkingArea, salvo);
                    if (visivel.Width > 200 && visivel.Height > 200) r = salvo;
                }
                cheia = p[4] == "1";
                zoom = Math.Max(.6, Math.Min(2, double.Parse(p[5], CultureInfo.InvariantCulture)));
            }
            catch (Exception e) when (e is IOException || e is UnauthorizedAccessException || e is FormatException || e is OverflowException || e is IndexOutOfRangeException) { }
            Bounds = r;
            if (cheia) WindowState = FormWindowState.Maximized;
        }

        private void GuardarLugar()
        {
            Rectangle r = telaCheia ? lugarAntes : WindowState == FormWindowState.Normal ? Bounds : RestoreBounds;
            bool cheia = (telaCheia ? estadoAntes : WindowState) == FormWindowState.Maximized;
            try { File.WriteAllText(ArquivoLugar, string.Format(CultureInfo.InvariantCulture, "{0} {1} {2} {3} {4} {5:0.###}", r.X, r.Y, r.Width, r.Height, cheia ? 1 : 0, pronto ? web.ZoomFactor : zoom)); }
            catch (Exception e) when (e is IOException || e is UnauthorizedAccessException) { }
        }

        /* ---------- fechar: primeiro o jogo salva, depois a janela some ---------- */

        protected override void OnFormClosing(FormClosingEventArgs e)
        {
            if (!fechando && pronto)
            {
                GuardarLugar();
                if (e.CloseReason != CloseReason.WindowsShutDown)
                {
                    e.Cancel = true;
                    PedirFim();
                }
            }
            base.OnFormClosing(e);
        }

        private async void PedirFim()
        {
            try
            {
                _ = web.CoreWebView2.ExecuteScriptAsync("window.fecharJogo()");
                // Se o jogo travou, fecha mesmo assim. O último salvamento está no disco.
                await Task.Delay(2500);
            }
            catch (Exception e) when (e is COMException || e is InvalidOperationException) { }
            Encerrar();
        }

        private void Encerrar()
        {
            if (fechando) return;
            fechando = true;
            Close();
        }

        /// <summary>A peça que liga o programa ao WebView2 precisa estar em um arquivo para o Windows carregar.</summary>
        private string PrepararCarregador()
        {
            string tipo = RuntimeInformation.ProcessArchitecture == Architecture.Arm64 ? "arm64" : Environment.Is64BitProcess ? "x64" : "x86";
            byte[] dll = Programa.Recurso("WebView2Loader." + tipo + ".dll");
            string pasta = Path.Combine(raiz, "bin", tipo), arquivo = Path.Combine(pasta, "WebView2Loader.dll");
            Directory.CreateDirectory(pasta);
            if (!File.Exists(arquivo) || new FileInfo(arquivo).Length != dll.Length) File.WriteAllBytes(arquivo, dll);
            return pasta;
        }
    }
}
