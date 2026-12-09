# Kartu Astral (AR kartu berbasis lokasi)

Taruh kartu di dunia nyata lewat GPS + arah kompas. Teman datang ke area itu, buka kamera di game, kartunya muncul melayang, ketuk untuk mengambil.

## Upload ke GitHub
1. Buat repo baru, upload SEMUA isi folder ini (termasuk folder `.github`).
2. Tab **Actions** > **Build APK** > **Run workflow** (atau otomatis jalan saat push ke `main`).
3. Selesai build, buka run-nya > bagian **Artifacts** > unduh `KartuAstral-debug-apk`, ekstrak, install `app-debug.apk`.

## Izin yang dipasang otomatis (scripts/patch-android.js)
CAMERA, ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION, INTERNET. Layar landscape + fullscreen.
Saat pertama dibuka, Android akan menampilkan dialog izin kamera dan lokasi.

## Biar teman bisa melihat kartumu (Firebase)
Tanpa Firebase, game jalan mode LOKAL (kartu hanya terlihat di HP sendiri).
1. Firebase Console > Build > **Realtime Database** > Create (mode test).
2. Rules: `{ "rules": { "drops": { ".read": true, ".write": true } } }`
3. Isi `www/firebase-config.js` dengan `firebaseConfig` (harus ada `databaseURL`), lalu push lagi.
4. Pasang APK yang sama di HP temanmu.

## Cara main
- Koleksi: pilih kartu > "Taruh 4 m di depanku".
- Kamera: arahkan HP ke arah kartu. Jarak <= 20 m baru bisa diambil. Panah emas di tepi layar menunjukkan arah kartu.
- Peta: titik kartu + posisimu.

## Catatan
GPS akurat sekitar 5-20 m, jadi kartu muncul di sekitar titik itu, bukan persis di meja yang sama.
Kalau kamera gagal, layar awal menampilkan nama error dan penyebabnya.
