// Menyalin library ke www/lib supaya APK tetap jalan tanpa CDN.
const fs = require('fs');
fs.mkdirSync('www/lib', { recursive: true });
const files = [
  ['node_modules/leaflet/dist/leaflet.js', 'leaflet.js'],
  ['node_modules/leaflet/dist/leaflet.css', 'leaflet.css'],
  ['node_modules/firebase/firebase-app-compat.js', 'firebase-app-compat.js'],
  ['node_modules/firebase/firebase-database-compat.js', 'firebase-database-compat.js']
];
for (const [src, name] of files) {
  if (fs.existsSync(src)) { fs.copyFileSync(src, 'www/lib/' + name); console.log('ok', name); }
  else console.warn('lewati (pakai CDN):', name);
}
