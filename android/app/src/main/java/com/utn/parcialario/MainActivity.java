package com.utn.parcialario;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ContentValues;
import android.Manifest;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebViewClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.File;
import java.io.OutputStream;
import java.nio.file.Files;
import java.nio.charset.StandardCharsets;

public class MainActivity extends Activity {
    private static final int REQUEST_FILE_CHOOSER = 1001;

    private WebView web;
    private ValueCallback<Uri[]> fileUploadCallback;
    /** true mientras la app esta en pantalla (la sincronizacion de fondo no corre en ese momento). */
    static volatile boolean visible = false;
    private boolean cargada = false;
    private String irPendiente = null;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        // El progreso, el tema y la clave de Groq se guardan con localStorage.
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);

        // Puente nativo para descargar y compartir backups
        web.addJavascriptInterface(new AndroidBridge(), "AndroidBridge");

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> filePathCallback, FileChooserParams fileChooserParams) {
                if (fileUploadCallback != null) {
                    fileUploadCallback.onReceiveValue(null);
                    fileUploadCallback = null;
                }
                fileUploadCallback = filePathCallback;

                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                String[] mimes = new String[] { "application/json", "text/plain", "application/octet-stream", "*/*" };
                intent.putExtra(Intent.EXTRA_MIME_TYPES, mimes);

                try {
                    startActivityForResult(Intent.createChooser(intent, "Seleccionar backup"), REQUEST_FILE_CHOOSER);
                    return true;
                } catch (Exception e) {
                    if (fileUploadCallback != null) {
                        fileUploadCallback.onReceiveValue(null);
                        fileUploadCallback = null;
                    }
                    return false;
                }
            }
        });

        // Android 15+ dibuja de borde a borde: el juego tiene que dejar libres
        // la barra de estado, la de navegacion y el teclado.
        FrameLayout root = new FrameLayout(this);
        root.addView(web);
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            int mask = WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout();
            var bars = insets.getInsets(mask);
            var ime = insets.getInsets(WindowInsets.Type.ime());
            v.setPadding(bars.left, bars.top, bars.right, Math.max(bars.bottom, ime.bottom));
            return WindowInsets.CONSUMED;
        });
        setContentView(root);

        // al terminar de cargar: si se abrio desde un widget, ir a esa pantalla.
        // Los enlaces a internet (documentacion, etc.) se abren en el navegador, no adentro del juego.
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                String esq = u.getScheme();
                if ("http".equals(esq) || "https".equals(esq) || "mailto".equals(esq)) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, u));
                    } catch (Exception ignored) {
                    }
                    return true;
                }
                return false;
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                cargada = true;
                irA(irPendiente);
                irPendiente = null;
            }
        });

        irPendiente = getIntent() == null ? null : getIntent().getStringExtra("ir");
        web.loadUrl("file:///android_asset/parcialario.html");
        SyncJob.programar(this);
    }

    /** Abierta desde un widget con la app ya abierta. */
    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        String ir = intent == null ? null : intent.getStringExtra("ir");
        if (cargada) irA(ir);
        else irPendiente = ir;
    }

    private void irA(String dest) {
        if (dest == null || web == null || !dest.matches("[a-z]+(:[A-Za-z0-9_.-]+)?")) return;
        web.evaluateJavascript("try{UTN.android&&UTN.android.ir('" + dest + "')}catch(e){}", null);
    }

    @Override
    protected void onResume() {
        super.onResume();
        visible = true;
        if (cargada) web.evaluateJavascript("try{UTN.nube&&UTN.nube.alVolver()}catch(e){}", null);
    }

    @Override
    protected void onPause() {
        visible = false;
        // al salir: sube el progreso a la nube y deja los widgets al dia
        if (cargada) web.evaluateJavascript("try{UTN.nube&&UTN.nube.alPausar();UTN.android&&UTN.android.actualizarWidgets(true)}catch(e){}", null);
        super.onPause();
    }

    /**
     * Configuracion cargada por cable (sin que viaje dentro del APK):
     *   adb shell run-as com.utn.parcialario sh -c 'cat > files/config.json'  <  {"syncToken":"...","iaKey":"..."}
     * Solo se puede escribir ahi desde la compu con la app de depuracion. Se lee una vez y se borra.
     */
    static synchronized String tomarConfig(android.content.Context c) {
        File f = new File(c.getFilesDir(), "config.json");
        if (!f.exists()) return "{}";
        try {
            String s = new String(Files.readAllBytes(f.toPath()), StandardCharsets.UTF_8);
            new org.json.JSONObject(s);
            return s;
        } catch (Exception e) {
            return "{}";
        } finally {
            //noinspection ResultOfMethodCallIgnored
            f.delete();
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == REQUEST_FILE_CHOOSER) {
            if (fileUploadCallback != null) {
                Uri[] results = null;
                if (resultCode == RESULT_OK && data != null) {
                    if (data.getData() != null) {
                        results = new Uri[] { data.getData() };
                    } else if (data.getClipData() != null) {
                        int count = data.getClipData().getItemCount();
                        results = new Uri[count];
                        for (int i = 0; i < count; i++) {
                            results[i] = data.getClipData().getItemAt(i).getUri();
                        }
                    }
                }
                fileUploadCallback.onReceiveValue(results);
                fileUploadCallback = null;
            }
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    public class AndroidBridge {
        @JavascriptInterface
        public boolean isAndroidApp() {
            return true;
        }

        /** Datos para los widgets (los calcula js/android.js). */
        @JavascriptInterface
        public void widgets(String json) {
            Widgets.guardar(MainActivity.this, json);
        }

        @JavascriptInterface
        public String tomarConfig() {
            return MainActivity.tomarConfig(MainActivity.this);
        }

        @JavascriptInterface
        public void fondoListo(String json) {
            // solo se usa en la sincronizacion de fondo (SyncJob)
        }

        /** Recordatorio diario de repasos: hora elegida en Ajustes. */
        @JavascriptInterface
        public void setReminder(int hour, int minute) {
            getSharedPreferences(ReminderReceiver.PREFS, MODE_PRIVATE).edit().putBoolean("on", true).putInt("h", hour).putInt("m", minute).apply();
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                runOnUiThread(() -> requestPermissions(new String[] { Manifest.permission.POST_NOTIFICATIONS }, 2001));
            }
            ReminderReceiver.programar(MainActivity.this);
        }

        @JavascriptInterface
        public void cancelReminder() {
            getSharedPreferences(ReminderReceiver.PREFS, MODE_PRIVATE).edit().putBoolean("on", false).apply();
            ReminderReceiver.cancelar(MainActivity.this);
        }

        /** JSON con el estado del recordatorio: {"on":bool,"h":int,"m":int,"perm":bool} */
        @JavascriptInterface
        public String reminderState() {
            SharedPreferences sp = getSharedPreferences(ReminderReceiver.PREFS, MODE_PRIVATE);
            boolean perm = Build.VERSION.SDK_INT < 33 || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
            return "{\"on\":" + sp.getBoolean("on", false) + ",\"h\":" + sp.getInt("h", 20) + ",\"m\":" + sp.getInt("m", 0) + ",\"perm\":" + perm + "}";
        }

        @JavascriptInterface
        public boolean saveBackup(String json, String filename) {
            try {
                ContentValues values = new ContentValues();
                values.put(MediaStore.MediaColumns.DISPLAY_NAME, filename);
                values.put(MediaStore.MediaColumns.MIME_TYPE, "application/json");
                values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);

                Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                if (uri != null) {
                    try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                        if (os != null) {
                            os.write(json.getBytes(StandardCharsets.UTF_8));
                            os.flush();
                            runOnUiThread(() -> Toast.makeText(MainActivity.this, "Guardado en Descargas:\n" + filename, Toast.LENGTH_LONG).show());
                            return true;
                        }
                    }
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
            runOnUiThread(() -> Toast.makeText(MainActivity.this, "No se pudo guardar en Descargas", Toast.LENGTH_SHORT).show());
            return false;
        }

        @JavascriptInterface
        public boolean shareBackup(String json, String filename) {
            try {
                ContentValues values = new ContentValues();
                values.put(MediaStore.MediaColumns.DISPLAY_NAME, filename);
                values.put(MediaStore.MediaColumns.MIME_TYPE, "application/json");
                values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);

                Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                if (uri != null) {
                    try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                        if (os != null) {
                            os.write(json.getBytes(StandardCharsets.UTF_8));
                            os.flush();
                        }
                    }
                    runOnUiThread(() -> {
                        try {
                            Intent sendIntent = new Intent(Intent.ACTION_SEND);
                            sendIntent.setType("application/json");
                            sendIntent.putExtra(Intent.EXTRA_STREAM, uri);
                            sendIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                            startActivity(Intent.createChooser(sendIntent, "Compartir backup"));
                        } catch (Exception ex) {
                            Toast.makeText(MainActivity.this, "Guardado en Descargas:\n" + filename, Toast.LENGTH_LONG).show();
                        }
                    });
                    return true;
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
            return false;
        }
    }
}
