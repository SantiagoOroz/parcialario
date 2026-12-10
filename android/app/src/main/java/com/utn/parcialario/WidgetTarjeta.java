package com.utn.parcialario;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Widget "Tarjeta de repaso" (4x2): una pregunta de los temas que ya estudiaste (primero los que toca repasar).
 * "Ver respuesta" la da vuelta, "Siguiente" pasa a otra y "Abrir tema" lleva al repaso de ese tema en la app.
 * Intentar recordar antes de ver la respuesta es lo que fija la memoria: por eso la respuesta arranca oculta.
 */
public class WidgetTarjeta extends AppWidgetProvider {
    static final String VER = "com.utn.parcialario.TARJETA_VER";
    static final String SIG = "com.utn.parcialario.TARJETA_SIG";

    @Override
    public void onReceive(Context c, Intent i) {
        String a = i == null ? null : i.getAction();
        if (VER.equals(a) || SIG.equals(a)) {
            SharedPreferences sp = Widgets.prefs(c);
            if (VER.equals(a)) sp.edit().putBoolean("t_ver", !sp.getBoolean("t_ver", false)).apply();
            else sp.edit().putInt("t_idx", sp.getInt("t_idx", 0) + 1).putBoolean("t_ver", false).apply();
            Widgets.refrescar(c);
            return;
        }
        super.onReceive(c, i);
    }

    @Override
    public void onUpdate(Context c, AppWidgetManager awm, int[] ids) {
        for (int id : ids) awm.updateAppWidget(id, vista(c));
    }

    private static PendingIntent accion(Context c, String a, int req) {
        Intent i = new Intent(c, WidgetTarjeta.class).setAction(a);
        return PendingIntent.getBroadcast(c, req, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static RemoteViews vista(Context c) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_tarjeta);
        v.setOnClickPendingIntent(R.id.w_btn_ver, accion(c, VER, 30));
        v.setOnClickPendingIntent(R.id.w_pregunta, accion(c, VER, 30));
        v.setOnClickPendingIntent(R.id.w_btn_sig, accion(c, SIG, 31));
        JSONObject d = Widgets.datos(c);
        JSONArray ts = d == null ? null : d.optJSONArray("tarjetas");
        if (ts == null || ts.length() == 0) {
            v.setTextViewText(R.id.w_tema, "Tarjeta de repaso");
            v.setTextViewText(R.id.w_cuenta, "");
            v.setTextViewText(R.id.w_pregunta, "Estudiá un tema en Parcialario y acá te van a aparecer preguntas para repasarlo.");
            v.setViewVisibility(R.id.w_respuesta_caja, View.GONE);
            v.setViewVisibility(R.id.w_botones, View.GONE);
            v.setOnClickPendingIntent(R.id.w_raiz, Widgets.abrir(c, null, 32));
            v.setOnClickPendingIntent(R.id.w_pregunta, Widgets.abrir(c, null, 32));
            return v;
        }
        SharedPreferences sp = Widgets.prefs(c);
        int n = ts.length(), idx = ((sp.getInt("t_idx", 0) % n) + n) % n;
        boolean ver = sp.getBoolean("t_ver", false);
        JSONObject t = ts.optJSONObject(idx);
        if (t == null) t = new JSONObject();
        v.setViewVisibility(R.id.w_botones, View.VISIBLE);
        String mat = t.optString("m"), tema = t.optString("t");
        v.setTextViewText(R.id.w_tema, mat.isEmpty() ? tema : mat + " · " + tema);
        v.setTextViewText(R.id.w_cuenta, (idx + 1) + "/" + n);
        v.setTextViewText(R.id.w_pregunta, t.optString("p"));
        v.setTextViewText(R.id.w_respuesta, "→ " + t.optString("r"));
        String e = t.optString("e");
        v.setTextViewText(R.id.w_explica, e);
        v.setViewVisibility(R.id.w_explica, e.isEmpty() ? View.GONE : View.VISIBLE);
        v.setViewVisibility(R.id.w_respuesta_caja, ver ? View.VISIBLE : View.GONE);
        v.setTextViewText(R.id.w_btn_ver, ver ? "Ocultar" : "Ver respuesta");
        String st = t.optString("st");
        v.setOnClickPendingIntent(R.id.w_btn_tema, Widgets.abrir(c, st.isEmpty() ? null : "tema:" + st, 33));
        return v;
    }
}
