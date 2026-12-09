// Dijalankan setelah "npx cap add android": pasang izin, landscape, layar penuh.
const fs = require('fs');
const path = require('path');

// 1) AndroidManifest: izin kamera + lokasi, landscape
const mf = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(mf, 'utf8');
const perms = [
  'android.permission.CAMERA',
  'android.permission.ACCESS_FINE_LOCATION',
  'android.permission.ACCESS_COARSE_LOCATION',
  'android.permission.INTERNET',
  'android.permission.ACCESS_NETWORK_STATE'
];
let add = '';
for (const p of perms) if (!x.includes(p)) add += `    <uses-permission android:name="${p}" />\n`;
add += '    <uses-feature android:name="android.hardware.camera" android:required="false" />\n';
add += '    <uses-feature android:name="android.hardware.location.gps" android:required="false" />\n';
add += '    <uses-feature android:name="android.hardware.sensor.compass" android:required="false" />\n';
x = x.replace('</manifest>', add + '</manifest>');
if (!x.includes('screenOrientation')) x = x.replace('<activity', '<activity android:screenOrientation="sensorLandscape"');
fs.writeFileSync(mf, x);

// 2) Tema layar penuh
const st = 'android/app/src/main/res/values/styles.xml';
if (fs.existsSync(st)) {
  let s = fs.readFileSync(st, 'utf8');
  s = s.replace(/(<style name="AppTheme\.NoActionBar"[^>]*>)/,
    '$1\n        <item name="android:windowFullscreen">true</item>\n        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>');
  fs.writeFileSync(st, s);
}

// 3) MainActivity: sembunyikan bar sistem (immersive)
const dir = 'android/app/src/main/java/com/aldi/kartuastral';
if (fs.existsSync(dir)) {
  fs.writeFileSync(path.join(dir, 'MainActivity.java'), `package com.aldi.kartuastral;

import android.os.Bundle;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  private void hideBars() {
    WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
    c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    c.hide(WindowInsetsCompat.Type.systemBars());
  }
  @Override public void onCreate(Bundle b) { super.onCreate(b); hideBars(); }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hideBars(); }
}
`);
}
console.log('Android dipatch: izin kamera/lokasi, landscape, fullscreen');
