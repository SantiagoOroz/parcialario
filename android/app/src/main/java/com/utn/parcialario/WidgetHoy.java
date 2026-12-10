package com.utn.parcialario;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONObject;

/** Widget "Hoy" (4x2): racha, repasos para hoy, meta del dia, nivel y accesos a Repasar / Plan de hoy. */
public class WidgetHoy extends AppWidgetProvider {
    @Override
    public void onUpdate(Context c, AppWidgetManager awm, int[] ids) {
        for (int id : ids) awm.updateAppWidget(id, vista(c));
    }

    static RemoteViews vista(Context c) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_hoy);
        JSONObject d = Widgets.datos(c);
        v.setOnClickPendingIntent(R.id.w_raiz, Widgets.abrir(c, null, 10));
        v.setOnClickPendingIntent(R.id.w_btn_repasar, Widgets.abrir(c, "rapido", 11));
        v.setOnClickPendingIntent(R.id.w_btn_hoy, Widgets.abrir(c, "hoy", 12));
        if (d == null) {
            v.setTextViewText(R.id.w_nivel, "");
            v.setTextViewText(R.id.w_racha, "–");
            v.setTextViewText(R.id.w_repasos, "–");
            v.setTextViewText(R.id.w_meta, "–");
            v.setProgressBar(R.id.w_meta_barra, 100, 0, false);
            v.setTextViewText(R.id.w_pie, "Abrí Parcialario una vez para ver tu progreso acá.");
            return v;
        }
        int racha = d.optInt("racha"), rep = Widgets.repasosHoy(d), ej = Widgets.ejerciciosHoy(d), meta = d.optInt("meta");
        boolean hecho = Widgets.rachaHoy(d);
        v.setTextViewText(R.id.w_nivel, "Nv " + d.optInt("nivel") + " · " + d.optString("rango") + " · " + d.optInt("xp") + " xp");
        v.setTextViewText(R.id.w_racha, (hecho ? "🔥 " : "") + racha);
        v.setTextViewText(R.id.w_racha_l, (racha == 1 ? "día de racha" : "días de racha") + (hecho ? "" : racha > 0 ? " · hoy falta" : ""));
        v.setTextViewText(R.id.w_repasos, String.valueOf(rep));
        v.setTextViewText(R.id.w_repasos_l, rep == 1 ? "repaso para hoy" : "repasos para hoy");
        v.setTextViewText(R.id.w_meta, meta > 0 ? ej + "/" + meta : String.valueOf(ej));
        v.setTextViewText(R.id.w_meta_l, meta > 0 ? (ej >= meta ? "meta cumplida ✓" : "meta de hoy") : "ejercicios hoy");
        v.setProgressBar(R.id.w_meta_barra, Math.max(1, meta), Math.min(ej, Math.max(1, meta)), false);
        v.setViewVisibility(R.id.w_meta_barra, meta > 0 ? View.VISIBLE : View.GONE);
        v.setTextViewText(R.id.w_pie, Widgets.pie(d));
        v.setTextViewText(R.id.w_btn_repasar, rep > 0 ? "⚡ Repasar (" + rep + ")" : "⚡ Repaso rápido");
        return v;
    }
}
