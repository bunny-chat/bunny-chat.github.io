package io.github.bunnychat.app;

import android.annotation.SuppressLint;
import android.app.ActivityOptions;
import android.app.Notification;
import android.app.PendingIntent;
import android.content.Context;
import android.graphics.Color;
import android.graphics.Outline;
import android.graphics.PixelFormat;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.Icon;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.text.TextUtils;
import android.view.Gravity;
import android.view.View;
import android.view.ViewOutlineProvider;
import android.view.WindowManager;
import android.view.animation.DecelerateInterpolator;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

/** A janelinha do MSN: sobe pelo canto de baixo, por cima de qualquer app, e desce sozinha. */
final class Janelinha {
    private static final Handler H = new Handler(Looper.getMainLooper());
    private static final int DURA = 7000, MAX = 3;
    @SuppressLint("StaticFieldLeak")
    private static LinearLayout pilha;

    private Janelinha() {}

    static void mostrar(Context c, Notification n, Runnable aoAbrir) {
        CharSequence t = n.extras.getCharSequence(Notification.EXTRA_TITLE), x = n.extras.getCharSequence(Notification.EXTRA_TEXT);
        mostrar(c, t, x, n.getLargeIcon(), n.contentIntent, aoAbrir);
    }

    static void mostrar(Context ctx, CharSequence titulo, CharSequence texto, Icon foto, PendingIntent abrir, Runnable aoAbrir) {
        Context c = ctx.getApplicationContext();
        H.post(() -> {
            try {
                Drawable rosto = null;
                try { if (foto != null) rosto = foto.loadDrawable(c); } catch (RuntimeException ignored) { }
                por(c, titulo, texto, rosto != null ? rosto : c.getDrawable(R.drawable.icone_fundo), abrir, aoAbrir);
            } catch (RuntimeException e) {
                android.util.Log.w("bunny", "janelinha", e); // sem permissao no meio do caminho: a notificacao comum continua la
                pilha = null;
            }
        });
    }

    private static void por(Context c, CharSequence titulo, CharSequence texto, Drawable rosto, PendingIntent abrir, Runnable aoAbrir) {
        WindowManager wm = c.getSystemService(WindowManager.class);
        if (pilha == null) {
            LinearLayout p = new LinearLayout(c);
            p.setOrientation(LinearLayout.VERTICAL);
            WindowManager.LayoutParams lp = new WindowManager.LayoutParams(px(c, 276), WindowManager.LayoutParams.WRAP_CONTENT,
                    WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                    WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL, PixelFormat.TRANSLUCENT);
            lp.gravity = Gravity.BOTTOM | Gravity.END;
            lp.x = px(c, 8);
            lp.y = px(c, 8);
            lp.setTitle("/bunny");
            wm.addView(p, lp);
            pilha = p;
        }
        while (pilha.getChildCount() >= MAX) pilha.removeViewAt(0);
        View j = cartao(c, titulo, texto, rosto, abrir, aoAbrir);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.topMargin = px(c, 6);
        pilha.addView(j, lp);
        j.setTranslationY(px(c, 190));
        j.animate().translationY(0).setDuration(600).setInterpolator(new DecelerateInterpolator(2f)).start();
        H.postDelayed(() -> descer(c, j), DURA);
    }

    private static void descer(Context c, View j) {
        if (j.getParent() == null || j.getTag() != null) return;
        j.setTag("saindo");
        j.animate().translationY(px(c, 190)).setDuration(300).withEndAction(() -> tirar(c, j)).start();
        H.postDelayed(() -> tirar(c, j), 600); // garantia, se a animacao estiver desligada
    }

    private static void tirar(Context c, View j) {
        LinearLayout p = pilha;
        if (p == null || j.getParent() != p) return;
        p.removeView(j);
        if (p.getChildCount() == 0) {
            pilha = null;
            try { c.getSystemService(WindowManager.class).removeView(p); } catch (RuntimeException ignored) { }
        }
    }

    private static View cartao(Context c, CharSequence titulo, CharSequence texto, Drawable rosto, PendingIntent abrir, Runnable aoAbrir) {
        LinearLayout j = new LinearLayout(c);
        j.setOrientation(LinearLayout.VERTICAL);
        GradientDrawable f = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{0xFF2A1420, 0xFF120A10});
        f.setCornerRadius(px(c, 14));
        f.setStroke(px(c, 1), 0xFFE0A0B8);
        j.setBackground(f);
        redondo(j, px(c, 14));
        j.setElevation(px(c, 8));

        LinearLayout barra = new LinearLayout(c);
        barra.setGravity(Gravity.CENTER_VERTICAL);
        barra.setPadding(px(c, 10), 0, 0, 0);
        barra.setBackground(new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{0xFFFFFFFF, 0xFFFFE3EC, 0xFFDDA8BA, 0xFFFFF0F5}));
        ImageView ic = new ImageView(c);
        ic.setImageResource(R.drawable.icone_fundo);
        redondo(ic, px(c, 5));
        barra.addView(ic, new LinearLayout.LayoutParams(px(c, 20), px(c, 20)));
        TextView nome = letra(c, "/bunny", 14, 0xFF2B0B1B, true);
        nome.setPadding(px(c, 7), 0, 0, 0);
        barra.addView(nome, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1));
        TextView fechar = letra(c, "\u2715", 15, 0xFF2B0B1B, true);
        fechar.setGravity(Gravity.CENTER);
        fechar.setContentDescription("Fechar aviso");
        fechar.setOnClickListener(v -> descer(c, j));
        barra.addView(fechar, new LinearLayout.LayoutParams(px(c, 44), px(c, 36)));
        j.addView(barra, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, px(c, 36)));

        LinearLayout corpo = new LinearLayout(c);
        corpo.setGravity(Gravity.CENTER_VERTICAL);
        corpo.setPadding(px(c, 10), px(c, 10), px(c, 12), px(c, 12));
        FrameLayout moldura = new FrameLayout(c);
        GradientDrawable m = new GradientDrawable();
        m.setColor(0xFFB6FF3D);
        m.setCornerRadius(px(c, 13));
        moldura.setBackground(m);
        moldura.setPadding(px(c, 2), px(c, 2), px(c, 2), px(c, 2));
        ImageView r = new ImageView(c);
        r.setImageDrawable(rosto);
        r.setScaleType(ImageView.ScaleType.CENTER_CROP);
        redondo(r, px(c, 11));
        moldura.addView(r, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        corpo.addView(moldura, new LinearLayout.LayoutParams(px(c, 56), px(c, 56)));
        LinearLayout tx = new LinearLayout(c);
        tx.setOrientation(LinearLayout.VERTICAL);
        tx.setPadding(px(c, 11), 0, 0, 0);
        TextView a = letra(c, TextUtils.isEmpty(titulo) ? "/bunny" : titulo, 15, Color.WHITE, true);
        a.setMaxLines(1);
        TextView b = letra(c, texto == null ? "" : texto, 14, 0xFFF3D3DE, false);
        b.setMaxLines(3);
        tx.addView(a);
        tx.addView(b);
        corpo.addView(tx, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1));
        corpo.setOnClickListener(v -> {
            abrir(c, abrir);
            if (aoAbrir != null && abrir != null) aoAbrir.run();
            descer(c, j);
        });
        j.addView(corpo);
        return j;
    }

    private static void abrir(Context c, PendingIntent p) {
        if (p == null) return;
        try {
            Bundle o = null;
            if (Build.VERSION.SDK_INT >= 34) {
                o = ActivityOptions.makeBasic().setPendingIntentBackgroundActivityStartMode(ActivityOptions.MODE_BACKGROUND_ACTIVITY_START_ALLOWED).toBundle();
            }
            p.send(c, 0, null, null, null, null, o);
        } catch (PendingIntent.CanceledException e) {
            android.util.Log.w("bunny", "aviso antigo", e);
        }
    }

    private static TextView letra(Context c, CharSequence s, int sp, int cor, boolean forte) {
        TextView t = new TextView(c);
        t.setText(s);
        t.setTextSize(sp);
        t.setTextColor(cor);
        t.setEllipsize(TextUtils.TruncateAt.END);
        if (forte) t.setTypeface(Typeface.DEFAULT_BOLD);
        return t;
    }

    private static void redondo(View v, int raio) {
        v.setOutlineProvider(new ViewOutlineProvider() {
            @Override public void getOutline(View w, Outline o) { o.setRoundRect(0, 0, w.getWidth(), w.getHeight(), raio); }
        });
        v.setClipToOutline(true);
    }

    static int px(Context c, int dp) { return Math.round(dp * c.getResources().getDisplayMetrics().density); }
}
