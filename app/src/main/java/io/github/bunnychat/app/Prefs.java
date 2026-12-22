package io.github.bunnychat.app;

import android.content.Context;
import android.content.SharedPreferences;

final class Prefs {
    private Prefs() {}

    static SharedPreferences get(Context c) { return c.getSharedPreferences("bunny", Context.MODE_PRIVATE); }

    static boolean janelinha(Context c) { return get(c).getBoolean("janelinha", true); }
}
