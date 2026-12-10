package com.utn.parcialario;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;

/**
 * Datos compartidos por los tres widgets. El juego (js/android.js) los calcula y los manda con
 * AndroidBridge.widgets(json); aca se guardan y se refrescan los widgets.
 * Como pueden pasar dias sin abrir la app, lo que depende de la fecha se corrige aca:
 * repasos de hoy = carga de los dias que ya pasaron, la meta del dia vuelve a 0, etc.
 */
final class Widgets {
    static final String PREFS = "widgets";
    private static final Class<?>[] PROVEEDORES = { WidgetHoy.class, WidgetMini.class, WidgetTarjeta.class };

    private Widgets() {}

    static void guardar(Context c, String json) {
        try {
            new JSONObject(json); // solo se guarda si es JSON valido
        } catch (Exception e) {
            return;
        }
        c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString("datos", json).apply();
        refrescar(c);
    }

    static JSONObject datos(Context c) {
        String s = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString("datos", null);
        if (s == null) return null;
        try {
            return new JSONObject(s);
        } catch (Exception e) {
            return null;
        }
    }

    /** Redibuja todos los widgets que esten puestos en la pantalla de inicio. */
    static void refrescar(Context c) {
        AppWidgetManager awm = AppWidgetManager.getInstance(c);
        if (awm == null) return;
        for (Class<?> cls : PROVEEDORES) {
            int[] ids = awm.getAppWidgetIds(new ComponentName(c, cls));
            if (ids == null || ids.length == 0) continue;
            Intent i = new Intent(c, cls).setAction(AppWidgetManager.ACTION_APPWIDGET_UPDATE);
            i.putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids);
            c.sendBroadcast(i);
        }
    }

    /** Abre la app (y, si dest no es null, una pantalla: hoy, rapido, pendientes, errores, tema:ID). */
    static PendingIntent abrir(Context c, String dest, int req) {
        Intent i = new Intent(c, MainActivity.class);
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        if (dest != null) i.putExtra("ir", dest);
        return PendingIntent.getActivity(c, req, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    /** Dias completos entre la fecha de los datos (YYYY-MM-DD, local) y hoy. */
    static int diasDesde(JSONObject d) {
        try {
            SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
            Date dia = f.parse(d.optString("hoy"));
            Date hoy = f.parse(f.format(new Date()));
            if (dia == null || hoy == null) return 0;
            return (int) Math.max(0, Math.round((hoy.getTime() - dia.getTime()) / 86400000.0));
        } catch (Exception e) {
            return 0;
        }
    }

    /** Repasos para hoy: los vencidos el dia del calculo mas los que vencieron desde entonces. */
    static int repasosHoy(JSONObject d) {
        JSONArray carga = d.optJSONArray("carga");
        if (carga == null) return 0;
        int k = Math.min(diasDesde(d), carga.length() - 1), n = 0;
        for (int i = 0; i <= k; i++) n += carga.optInt(i);
        return n;
    }

    static int ejerciciosHoy(JSONObject d) {
        return diasDesde(d) == 0 ? d.optInt("hoyEj") : 0;
    }

    static boolean rachaHoy(JSONObject d) {
        return diasDesde(d) == 0 && d.optBoolean("rachaHoy");
    }

    static String plural(int n, String uno, String varios) {
        return n + " " + (n == 1 ? uno : varios);
    }

    /** Pie de los widgets: la proxima fecha (parcial, entrega) o el estado de la sincronizacion. */
    static String pie(JSONObject d) {
        JSONObject f = d.optJSONObject("fecha");
        if (f != null) {
            int dias = f.optInt("dias") - diasDesde(d);
            if (dias >= 0) return "📅 " + f.optString("t") + ": " + (dias == 0 ? "hoy" : dias == 1 ? "mañana" : "en " + dias + " días");
        }
        return sync(d);
    }

    static String sync(JSONObject d) {
        long t = d.optLong("sync");
        if (t <= 0) return d.optString("syncErr").isEmpty() ? "☁ sin sincronizar todavía" : "☁ sin conexión";
        Calendar c = Calendar.getInstance();
        Calendar s = Calendar.getInstance();
        s.setTimeInMillis(t);
        boolean hoy = c.get(Calendar.YEAR) == s.get(Calendar.YEAR) && c.get(Calendar.DAY_OF_YEAR) == s.get(Calendar.DAY_OF_YEAR);
        String cuando = new SimpleDateFormat(hoy ? "HH:mm" : "d/M HH:mm", Locale.getDefault()).format(new Date(t));
        return "☁ sincronizado " + (hoy ? "hoy " : "el ") + cuando;
    }

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }
}
