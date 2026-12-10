package com.utn.parcialario;

import android.annotation.SuppressLint;
import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;

/**
 * Sincronizacion diaria en segundo plano (aunque no abras la app).
 * Android lo corre cada ~12 h cuando hay internet. Abre el mismo juego en un WebView invisible con #fondo:
 * js/nube.js baja lo que hiciste en la compu, lo suma, sube lo del celu y js/android.js actualiza los widgets.
 * Asi se usa exactamente la misma logica de mezcla que en la app (nada duplicado en Java).
 */
public class SyncJob extends JobService {
    static final int ID = 4201;
    private static final String TAG = "ParcialarioSync";
    private static final long LIMITE_MS = 90_000;

    private WebView web;
    private JobParameters trabajo;
    private final Handler h = new Handler(Looper.getMainLooper());

    /** Programa la corrida periodica (una sola vez: si ya esta programada no hace nada). */
    static void programar(Context c) {
        JobScheduler js = c.getSystemService(JobScheduler.class);
        if (js == null || js.getPendingJob(ID) != null) return;
        JobInfo info = new JobInfo.Builder(ID, new ComponentName(c, SyncJob.class))
            .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
            .setPeriodic(12 * 3600_000L, 3 * 3600_000L)
            .setPersisted(true)
            .build();
        js.schedule(info);
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    public boolean onStartJob(JobParameters p) {
        if (MainActivity.visible) {
            // la app esta abierta: ya sincroniza sola
            Widgets.refrescar(this);
            return false;
        }
        trabajo = p;
        try {
            web = new WebView(this);
            WebSettings s = web.getSettings();
            s.setJavaScriptEnabled(true);
            s.setDomStorageEnabled(true);
            s.setAllowFileAccess(true);
            web.addJavascriptInterface(new Puente(), "AndroidBridge");
            web.loadUrl("file:///android_asset/parcialario.html#fondo");
            h.postDelayed(() -> terminar("tiempo agotado"), LIMITE_MS);
        } catch (Throwable e) {
            Log.w(TAG, "no se pudo abrir el juego en segundo plano", e);
            trabajo = null;
            Widgets.refrescar(this);
            return false;
        }
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters p) {
        h.removeCallbacksAndMessages(null);
        destruir();
        trabajo = null;
        return true; // que lo reintente
    }

    private void terminar(String resultado) {
        if (trabajo == null) return;
        Log.i(TAG, "sincronizacion en segundo plano: " + resultado);
        Widgets.prefs(this).edit().putLong("fondo_ts", System.currentTimeMillis()).putString("fondo_res", resultado).apply();
        h.removeCallbacksAndMessages(null);
        destruir();
        Widgets.refrescar(this);
        JobParameters p = trabajo;
        trabajo = null;
        jobFinished(p, false);
    }

    private void destruir() {
        if (web == null) return;
        WebView w = web;
        web = null;
        try {
            w.stopLoading();
            w.removeJavascriptInterface("AndroidBridge");
            w.destroy();
        } catch (Throwable ignored) {
        }
    }

    /** El puente minimo que usa el juego en segundo plano. */
    class Puente {
        @JavascriptInterface
        public boolean isAndroidApp() {
            return true;
        }

        @JavascriptInterface
        public boolean enFondo() {
            return true;
        }

        @JavascriptInterface
        public void widgets(String json) {
            Widgets.guardar(SyncJob.this, json);
        }

        @JavascriptInterface
        public String tomarConfig() {
            return MainActivity.tomarConfig(SyncJob.this);
        }

        @JavascriptInterface
        public void fondoListo(String json) {
            // un segundo de margen para que termine de guardar en localStorage
            h.postDelayed(() -> terminar(json), 1000);
        }
    }
}
