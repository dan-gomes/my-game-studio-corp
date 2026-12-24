import java.util.Properties

plugins {
    id("com.android.application")
}

// Assinatura: lê o arquivo chave.properties (no seu computador) ou as variáveis do GitHub.
// Sem nenhum dos dois, o app é montado sem assinatura.
val chave = Properties().apply {
    val f = rootProject.file("chave.properties")
    if (f.exists()) f.inputStream().use { load(it) }
}
fun segredo(nome: String): String? = chave.getProperty(nome) ?: System.getenv(nome)?.takeIf { it.isNotBlank() }

android {
    namespace = "com.gamesdani.mygamestudiocorp"
    compileSdk = 36

    defaultConfig {
        // Depois do primeiro envio para a Play Store, este identificador não pode mais mudar.
        applicationId = "com.gamesdani.mygamestudiocorp"
        minSdk = 24
        targetSdk = 36
        // A cada envio novo para a loja, aumente o versionCode em 1.
        versionCode = 16
        versionName = "4.4.0"
    }

    signingConfigs {
        // Chave só do app de teste, com a senha padrão do Android. Fica fixa para que
        // uma versão nova instale por cima da antiga sem apagar o progresso.
        getByName("debug") {
            storeFile = file("teste.jks")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
        if (segredo("CHAVE_ARQUIVO") != null) {
            create("loja") {
                storeFile = rootProject.file(segredo("CHAVE_ARQUIVO")!!)
                storePassword = segredo("CHAVE_SENHA")
                keyAlias = segredo("CHAVE_APELIDO")
                keyPassword = segredo("CHAVE_SENHA_APELIDO") ?: segredo("CHAVE_SENHA")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.findByName("loja")
        }
        debug {
            applicationIdSuffix = ".teste"
            versionNameSuffix = "-teste"
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
