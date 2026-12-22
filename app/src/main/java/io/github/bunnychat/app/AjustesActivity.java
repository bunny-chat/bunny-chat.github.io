package io.github.bunnychat.app;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.ColorStateList;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.Switch;
import android.widget.TextView;

/** Tela de ajuste da janelinha: permissões, ligar ou desligar, e teste. */
public class AjustesActivity extends Activity {
    private TextView estado, avisos, permitir;
    private String link;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        AvisosService.canais(this);
        link = getIntent().getStringExtra("link");
        int m = Janelinha.px(this, 22);
        LinearLayout l = new LinearLayout(this);
        l.setOrientation(LinearLayout.VERTICAL);
        l.setPadding(m, m, m, m);
        l.setFitsSystemWindows(true);
        ImageView im = new ImageView(this);
        im.setImageResource(R.drawable.abertura);
        LinearLayout.LayoutParams ip = new LinearLayout.LayoutParams(Janelinha.px(this, 116), Janelinha.px(this, 116));
        ip.gravity = Gravity.CENTER_HORIZONTAL;
        l.addView(im, ip);
        l.addView(texto("Janelinha do /bunny", 23, 0xFFFFC4D7, true, 16));
        l.addView(texto("Quando um amigo mandar mensagem, uma janelinha sobe no canto da tela, por cima de qualquer app, como no MSN.", 16, 0xFFFFE9F1, false, 8));

        Switch s = new Switch(this);
        s.setText("Mostrar a janelinha");
        s.setTextSize(17);
        s.setTextColor(0xFFFFFFFF);
        s.setMinHeight(Janelinha.px(this, 56));
        s.setChecked(Prefs.janelinha(this));
        s.setOnCheckedChangeListener((v, on) -> { Prefs.get(this).edit().putBoolean("janelinha", on).apply(); atualiza(); });
        LinearLayout.LayoutParams sp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        sp.topMargin = Janelinha.px(this, 12);
        l.addView(s, sp);

        estado = texto("", 15, 0xFFF3D3DE, false, 6);
        l.addView(estado);
        permitir = botao("Permitir aparecer sobre outros apps", true, v -> pedir());
        l.addView(permitir);
        avisos = botao("Permitir notificações", true, v -> notificacoes());
        l.addView(avisos);
        l.addView(botao("Testar a janelinha", false, v -> testar()));
        l.addView(botao("Abrir o /bunny", false, v -> bunny()));
        ScrollView r = new ScrollView(this);
        r.setFillViewport(true);
        r.addView(l);
        setContentView(r);
        Prefs.get(this).edit().putBoolean("viu_ajustes", true).apply();
        if (Build.VERSION.SDK_INT >= 33 && !podeAvisar()) requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
    }

    @Override
    protected void onResume() { super.onResume(); atualiza(); }

    @Override
    public void onRequestPermissionsResult(int c, String[] p, int[] r) { super.onRequestPermissionsResult(c, p, r); atualiza(); }

    private boolean podeAvisar() {
        return Build.VERSION.SDK_INT < 33 || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
    }

    private void atualiza() {
        boolean on = Prefs.janelinha(this), pode = Settings.canDrawOverlays(this);
        permitir.setVisibility(on && !pode ? View.VISIBLE : View.GONE);
        avisos.setVisibility(podeAvisar() ? View.GONE : View.VISIBLE);
        estado.setText(!on ? "Desligada. As mensagens chegam como notificação comum." : pode ? "Tudo certo, a janelinha está pronta."
                : "Falta uma permissão. Toque no botão abaixo, procure /bunny na lista e ligue.\n\nSe a opção estiver apagada: segure o ícone do /bunny, abra Informações do app, toque nos três pontinhos e em Permitir configurações restritas. Depois volte aqui.");
    }

    private void pedir() {
        try {
            startActivity(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + getPackageName())));
        } catch (ActivityNotFoundException e) {
            startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName())));
        }
    }

    private void notificacoes() {
        startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName()));
    }

    private void testar() {
        if (!Settings.canDrawOverlays(this)) { pedir(); return; }
        estado.setText("Vá para outro app agora. A janelinha sobe em 5 segundos.");
        android.content.Context c = getApplicationContext();
        new Handler(Looper.getMainLooper()).postDelayed(() -> Janelinha.mostrar(c, "Robô de teste", "Bip bop! Estou por cima de tudo \uD83D\uDC30\uD83D\uDC97", null, null, null), 5000);
    }

    private void bunny() {
        Intent i = new Intent(this, MainActivity.class).setAction(Intent.ACTION_VIEW).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        if (link != null) i.setData(Uri.parse(link));
        startActivity(i);
        finish();
    }

    private TextView texto(String t, int sp, int cor, boolean forte, int topo) {
        TextView v = new TextView(this);
        v.setText(t);
        v.setTextSize(sp);
        v.setTextColor(cor);
        v.setLineSpacing(0, 1.15f);
        if (forte) { v.setTypeface(Typeface.DEFAULT_BOLD); v.setGravity(Gravity.CENTER_HORIZONTAL); }
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        p.topMargin = Janelinha.px(this, topo);
        v.setLayoutParams(p);
        return v;
    }

    private TextView botao(String t, boolean forte, View.OnClickListener f) {
        TextView v = new TextView(this);
        v.setText(t);
        v.setTextSize(16);
        v.setTypeface(Typeface.DEFAULT_BOLD);
        v.setTextColor(0xFF2B0B1B);
        v.setGravity(Gravity.CENTER);
        v.setMinHeight(Janelinha.px(this, 52));
        GradientDrawable g = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM,
                forte ? new int[]{0xFFFFC0D5, 0xFFF0709C, 0xFFFF9DBE} : new int[]{0xFFFFFFFF, 0xFFDDB0C0, 0xFFFFF3F7});
        g.setCornerRadius(Janelinha.px(this, 26));
        v.setBackground(new RippleDrawable(ColorStateList.valueOf(0x33000000), g, null));
        v.setOnClickListener(f);
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        p.topMargin = Janelinha.px(this, 12);
        v.setLayoutParams(p);
        return v;
    }
}
