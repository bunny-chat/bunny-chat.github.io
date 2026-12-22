#!/bin/bash
set -x
P=io.github.bunnychat.app
mkdir -p /tmp/t
B=$(ls -d $ANDROID_HOME/build-tools/3[45]* | sort -V | tail -1)
keytool -genkeypair -keystore /tmp/d.jks -alias a -keyalg RSA -validity 99 -dname CN=t -storepass 123456 -keypass 123456
$B/apksigner sign --ks /tmp/d.jks --ks-pass pass:123456 --out /tmp/teste.apk app/build/outputs/apk/release/app-release-unsigned.apk
adb install -r /tmp/teste.apk
toca() { python3 toca.py "$1" | tee -a /tmp/t/saida.txt; }
foto() { adb exec-out screencap -p > /tmp/t/$1.png; }
adb logcat -c
adb shell am start -W -n $P/.MainActivity
sleep 5; foto 1-primeira
toca "Allow"
sleep 2; foto 2-ajustes
adb shell appops set $P SYSTEM_ALERT_WINDOW allow
adb shell input keyevent HOME
sleep 1
adb shell am start -W -n $P/.AjustesActivity
sleep 2; foto 3-permitida
toca "Testar a janelinha"
adb shell am start -a android.settings.SETTINGS
sleep 5; foto 4-subindo
sleep 1; foto 5-por-cima
sleep 9; foto 6-sumiu
adb logcat -d | grep -iE "bunnychat|AndroidRuntime|bunny " | tail -60 > /tmp/t/log.txt
exit 0
