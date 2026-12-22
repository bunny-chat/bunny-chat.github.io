package io.github.bunnychat.app;

import android.content.Intent;
import android.os.Bundle;

import com.google.androidbrowserhelper.trusted.LauncherActivity;

/** Abre o /bunny em tela cheia, usando o navegador do aparelho. */
public class MainActivity extends LauncherActivity {
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (primeira() && !isFinishing()) {
            startActivity(new Intent(this, AjustesActivity.class).putExtra("primeira", true).setData(null)
                    .putExtra("link", getIntent().getDataString()));
            finish();
        }
    }

    private boolean primeira() { return !Prefs.get(this).getBoolean("viu_ajustes", false); }

    @Override
    protected boolean shouldLaunchImmediately() { return !primeira(); }
}
