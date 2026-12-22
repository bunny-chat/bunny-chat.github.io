package io.github.bunnychat.app;

import android.app.KeyguardManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.PowerManager;
import android.provider.Settings;

import androidx.annotation.NonNull;

import com.google.androidbrowserhelper.trusted.DelegationService;

/** O navegador entrega aqui as notificações do /bunny; esta classe decide como mostrar cada uma. */
public class AvisosService extends DelegationService {
    static final String ALTO = "mensagens", COM_JANELA = "mensagens_janelinha", LIGADA = "conectada";

    static void canais(android.content.Context c) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        Uri som = Uri.parse("android.resource://" + c.getPackageName() + "/" + R.raw.aviso);
        AudioAttributes at = new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build();
        NotificationChannel a = new NotificationChannel(ALTO, "Mensagens", NotificationManager.IMPORTANCE_HIGH);
        NotificationChannel j = new NotificationChannel(COM_JANELA, "Mensagens com janelinha", NotificationManager.IMPORTANCE_DEFAULT);
        for (NotificationChannel x : new NotificationChannel[]{a, j}) {
            x.setSound(som, at);
            x.enableVibration(true);
            x.setVibrationPattern(new long[]{0, 120, 60, 120});
            x.enableLights(true);
            x.setLightColor(0xFFFF86B0);
            x.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(x);
        }
        NotificationChannel l = new NotificationChannel(LIGADA, "Conectada", NotificationManager.IMPORTANCE_LOW);
        l.setShowBadge(false);
        nm.createNotificationChannel(l);
    }

    @Override
    public boolean onNotifyNotificationWithChannel(@NonNull String tag, int id, @NonNull Notification n, @NonNull String canal) {
        NotificationManager nm = getSystemService(NotificationManager.class);
        if (!nm.areNotificationsEnabled()) return false;
        canais(this);
        boolean fixa = tag.endsWith("ligada");
        boolean janela = !fixa && podeJanela(nm);
        Notification pronta = Notification.Builder.recoverBuilder(this, n)
                .setChannelId(fixa ? LIGADA : janela ? COM_JANELA : ALTO)
                .setVisibility(Notification.VISIBILITY_PUBLIC).build();
        nm.notify(tag, id, pronta);
        if (janela) Janelinha.mostrar(this, n, () -> nm.cancel(tag, id));
        return true;
    }

    /** Só com permissão, tela acesa e desbloqueada, e fora do Não perturbe. */
    private boolean podeJanela(NotificationManager nm) {
        return Prefs.janelinha(this) && Settings.canDrawOverlays(this)
                && getSystemService(PowerManager.class).isInteractive()
                && !getSystemService(KeyguardManager.class).isKeyguardLocked()
                && nm.getCurrentInterruptionFilter() <= NotificationManager.INTERRUPTION_FILTER_ALL;
    }
}
