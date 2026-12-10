package com.utn.parcialario;

import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

import java.util.Calendar;

/**
 * Recordatorio diario: la repeticion espaciada solo funciona si se vuelve a abrir la app.
 * Una alarma inexacta (no pide permisos especiales) dispara este receptor una vez al dia a la hora elegida,
 * muestra una notificacion y programa la del dia siguiente. Tambien se reprograma al reiniciar el telefono.
 * Nada sale del telefono: la hora se guarda en SharedPreferences.
 */
public class ReminderReceiver extends BroadcastReceiver {
    static final String CANAL = "repasos";
    static final String PREFS = "recordatorio";

    private static final String[] MENSAJES = {
        "Un repaso corto hoy y lo que estudiaste no se te olvida.",
        "Tus repasos de hoy te esperan: unos minutos alcanzan.",
        "Lo que recordás hoy con esfuerzo es lo que te queda para siempre.",
        "¿Cinco minutos? Un repaso rápido mantiene la memoria firme.",
        "Volver hoy, aunque sea poco, vale más que una sesión larga cada tanto."
    };

    @Override
    public void onReceive(Context c, Intent i) {
        try {
            SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            if (!sp.getBoolean("on", false)) return;
            String accion = i == null ? null : i.getAction();
            if (!Intent.ACTION_BOOT_COMPLETED.equals(accion)) mostrar(c);
            programar(c);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    static void mostrar(Context c) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm == null) return;
        nm.createNotificationChannel(new NotificationChannel(CANAL, "Repasos", NotificationManager.IMPORTANCE_DEFAULT));
        PendingIntent abrir = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        int dia = Calendar.getInstance().get(Calendar.DAY_OF_YEAR);
        String texto = MENSAJES[dia % MENSAJES.length], titulo = "Parcialario";
        org.json.JSONObject d = Widgets.datos(c);
        if (d != null) {
            // con los datos de los widgets: cuantos repasos hay y si la racha de hoy ya esta
            int rep = Widgets.repasosHoy(d), racha = d.optInt("racha");
            if (Widgets.rachaHoy(d)) return; // hoy ya estudiaste: no hace falta recordarlo
            if (rep > 0) titulo = "Tenés " + Widgets.plural(rep, "repaso", "repasos") + " para hoy";
            if (racha > 1) texto = "Hacé uno y mantenés la racha de " + racha + " días. " + texto;
        }
        android.app.Notification n = new android.app.Notification.Builder(c, CANAL)
            .setSmallIcon(R.drawable.ic_notif)
            .setContentTitle(titulo)
            .setContentText(texto)
            .setStyle(new android.app.Notification.BigTextStyle().bigText(texto))
            .setContentIntent(abrir)
            .setAutoCancel(true)
            .build();
        nm.notify(1, n);
    }

    private static PendingIntent intentAlarma(Context c) {
        return PendingIntent.getBroadcast(c, 7, new Intent(c, ReminderReceiver.class), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    /** Programa la proxima alarma: hoy a la hora elegida si todavia no paso, si no manana. */
    static void programar(Context c) {
        SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, sp.getInt("h", 20));
        cal.set(Calendar.MINUTE, sp.getInt("m", 0));
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        if (cal.getTimeInMillis() <= System.currentTimeMillis() + 60000) cal.add(Calendar.DAY_OF_YEAR, 1);
        AlarmManager am = c.getSystemService(AlarmManager.class);
        if (am != null) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), intentAlarma(c));
    }

    static void cancelar(Context c) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        if (am != null) am.cancel(intentAlarma(c));
    }
}
