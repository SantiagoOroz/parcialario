package com.utn.parcialario;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.widget.RemoteViews;

import org.json.JSONObject;

/** Widget chico (2x1): racha y repasos de hoy. Tocarlo abre el plan de hoy. */
public class WidgetMini extends AppWidgetProvider {
    @Override
    public void onUpdate(Context c, AppWidgetManager awm, int[] ids) {
        for (int id : ids) awm.updateAppWidget(id, vista(c));
    }

    static RemoteViews vista(Context c) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_mini);
        v.setOnClickPendingIntent(R.id.w_raiz, Widgets.abrir(c, "hoy", 20));
        JSONObject d = Widgets.datos(c);
        if (d == null) {
            v.setTextViewText(R.id.w_racha, "Parcialario");
            v.setTextViewText(R.id.w_repasos, "Tocá para empezar");
            return v;
        }
        int racha = d.optInt("racha"), rep = Widgets.repasosHoy(d);
        boolean hecho = Widgets.rachaHoy(d);
        v.setTextViewText(R.id.w_racha, (hecho ? "🔥 " : "🕯 ") + Widgets.plural(racha, "día", "días"));
        v.setTextViewText(R.id.w_repasos, rep == 0 ? (hecho ? "Al día ✓" : "Sin repasos hoy") : Widgets.plural(rep, "repaso", "repasos") + " hoy");
        return v;
    }
}
