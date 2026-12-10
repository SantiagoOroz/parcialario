plugins {
    id("com.android.application")
}

// Parcialario para Android: el mismo juego web empaquetado en un WebView.
// Todo corre en el telefono; lo unico que sale a internet es la consulta a Groq
// cuando la persona guarda su clave en el cuadro de IA.
android {
    namespace = "com.utn.parcialario"
    compileSdk = 36
    buildToolsVersion = "36.0.0"

    defaultConfig {
        applicationId = "com.utn.parcialario"
        minSdk = 30
        targetSdk = 36
        versionCode = 7
        versionName = "4.3"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
