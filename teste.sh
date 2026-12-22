#!/bin/bash
set -x
P=io.github.bunnychat.app
mkdir -p /tmp/t
pip install -q websocket-client || pip install -q --break-system-packages websocket-client
B=$(ls -d $ANDROID_HOME/build-tools/3[45]* | sort -V | tail -1)
keytool -genkeypair -keystore /tmp/d.jks -alias a -keyalg RSA -validity 99 -dname CN=t -storepass 123456 -keypass 123456
$B/apksigner sign --ks /tmp/d.jks --ks-pass pass:123456 --out /tmp/teste.apk app/build/outputs/apk/release/app-release-unsigned.apk
adb install -r /tmp/teste.apk
# assinatura de teste: o navegador virtual confia no vinculo sem conferir
adb shell 'echo "_ --disable-fre --no-first-run --no-default-browser-check --disable-digital-asset-link-verification-for-url=\"https://bunny-chat.github.io\"" > /data/local/tmp/chrome-command-line'
adb shell am set-debug-app --persistent com.android.chrome
adb shell pm grant com.android.chrome android.permission.POST_NOTIFICATIONS
adb shell am force-stop com.android.chrome
adb shell dumpsys package com.android.chrome | grep versionName | tee -a /tmp/t/saida.txt
toca() { python3 toca.py "$1" 2>&1 | tee -a /tmp/t/saida.txt; }
foto() { adb exec-out screencap -p > /tmp/t/$1.png; }
adb logcat -c
adb shell am start -W -n $P/.MainActivity
sleep 4
toca "Allow"
adb shell appops set $P SYSTEM_ALERT_WINDOW allow
sleep 2
toca "Testar a janelinha"
adb shell input keyevent HOME
sleep 3; for i in 1 2 3 4; do foto 1-teste$i; sleep 1; done
adb logcat -d | grep -E ' bunny ' | tail -5 | tee -a /tmp/t/saida.txt
sleep 6
adb shell am start -W -n $P/.MainActivity
sleep 15; foto 2-site; adb shell dumpsys activity activities | grep -E 'topResumed' | tee -a /tmp/t/saida.txt; adb shell cat /proc/net/unix | grep devtools | tee -a /tmp/t/saida.txt
adb forward tcp:9222 localabstract:chrome_devtools_remote
python3 aviso.py c-1 "oiee, tá aí? bora marcar o cinema de sábado" 4000 2>&1 | tee -a /tmp/t/saida.txt
adb shell input keyevent HOME
sleep 3; for i in 1 2 3; do foto 3-de-verdade$i; sleep 1; done
adb shell dumpsys notification --noredact | grep -E "pkg=(io.github|com.android.chrome)|channel=" | head -8 | tee -a /tmp/t/saida.txt
adb shell input tap 800 2150
sleep 4; foto 4-tocou
python3 aviso.py ligada "Voce continua online" 3000 2>&1 | tail -1 | tee -a /tmp/t/saida.txt
adb shell input keyevent HOME
sleep 5; foto 5-fixa
adb shell am start -n $P/.MainActivity; sleep 3
python3 aviso.py c-2 "com a tela bloqueada" 5000 2>&1 | tail -1 | tee -a /tmp/t/saida.txt
adb shell input keyevent SLEEP; sleep 7; adb shell input keyevent WAKEUP; sleep 2; foto 6-bloqueada
adb logcat -d | grep -iE "bunnychat|AndroidRuntime: |bunny " | tail -60 > /tmp/t/log.txt
exit 0
